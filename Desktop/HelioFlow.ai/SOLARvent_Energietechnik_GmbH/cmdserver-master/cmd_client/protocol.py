# -*- test-case-name: test.test_cmd_client -*-
from struct import unpack
from random import random
from twisted.internet import reactor,defer,interfaces
from twisted.internet.defer import setDebugging
from twisted.internet.error import AlreadyCancelled, AlreadyCalled
from twisted.internet.protocol import Protocol
from twisted.python import log,components
setDebugging(True)

from cmd_client.commands import *
from websocketbridge.factory import NovncFactory, TcpFactory

from zope.interface import implementer

from elasticapm import Client
client = Client({'SERVICE_NAME': 'sv-cmdserver-live', 'SERVER_URL': 'http://apm1.gipp-it.de:8200'})

def command_die(err):
    log.msg(err.printTraceback())

class IQtouchProtoBase(Protocol):
    recv_buffer = b''
    to_recv = None
    pending = None
    cur_uid = 0

    def get_length(self):
        if len(self.recv_buffer) > 7:
            return unpack('<4xI',self.recv_buffer[0:8])[0] + 20

    def dataReceived(self, data):
        if data:
#            log.msg("dataReceived: "+str(data))
            self.recv_buffer += data
            to_recv = self.get_length()
#            if to_recv and to_recv >= len(self.recv_buffer):
#            log.msg("to mssage")
            self.msgReceived(self.recv_buffer[:to_recv])
            self.recv_buffer = self.recv_buffer[to_recv:]
            self.dataReceived('')


    def msgReceived(self, msg_string):
        self.state(msg_string)

    def get_new_uid(self):
        self.cur_uid += 1
        return self.cur_uid

    def sendMessage(self, msg):
        return self.transport.write(msg)

    def loseConnection(self, reason=''):
        log.msg('close Connection ({0})'.format(reason))
        self.transport.loseConnection()

    def connectionLost(self, reason):
	       pass

class IQtouchProto(IQtouchProtoBase):
    sno = None
    connected = False

    def __init__(self, factory, timeout, addr):
        self.factory = factory
        self.timeout = timeout
        self.addr = addr
        self.log = log
        self.log.msg(timeout)

    def register_heizung(self, heizung_sno, sw_version):
        heizung_sno = heizung_sno[2:]
#        log.msg("SNO1:"+str(heizung_sno))
        self.sno = heizung_sno.decode("utf-8")
#        self.sno = str(heizung_sno)[2:]
        log.msg("SNO: "+self.sno)
#        log.msg("register sw version", sw_version)
        return self.factory.register_heizung(self, sw_version)

    def unregister_heizung(self):
        return self.factory.unregister_heizung(self)

    def approve_enc(self, enc):
        return True

    def connectionLost(self, reason):
        self.connected = False
        log.msg('connection lost({0} , {1})'.format(self.sno, reason))
        self.unregister_heizung()
        IQtouchProtoBase.connectionLost(self, reason)

class IQtouchStateProto(IQtouchProto):
    initiated = False

    def connectionMade(self):
        self.initiated = False
        self.connected = True
        self.states = []
        d = CMD_S_CONNECTION_INITIATE.from_param(_proto=self).send()
        d.addCallback(lambda ignore: self.set_next_state_wait(CMD_C_CONNECTION_PARAM.from_string))
        d.addCallback(lambda res: CMD_S_CONNECTION_APPROVE.from_param(_proto=self, is_ok=res).send())
        if self.timeout:
            d.addCallback(lambda ignore: AdaptNoopTimeout(self.timeout, self))
#        d.addErrback(command_die)
        d.addErrback(self.loseConnection)
        self.d = d

    def sendMessage(self, msg):
        if self.initiated and self.states:
            log.msg("delay send till resp has arrived")
            self.states.append(lambda ignore: IQtouchProto.sendMessage(self, msg))
        else:
            IQtouchProto.sendMessage(self, msg)

    def next_state(self):
        if self.states:
            self.states.pop(0)('')

    def state(self, msg_string):
        if self.states:
            self.states.pop(0)(msg_string)
        else:
            for MSG in [CMD_X_NOOP.from_string]:
                try:
                    msg = MSG(self, msg_string)
                    return
                except Exception as e:
                    log.msg("Error:" + e)
                    next
            log.msg('This Server Request is not well formed or allowed, closing connection\
                    formed ({0}))'.format(msg_string.encode('hex')))
            self.loseConnection("data not ok")

    def set_next_state(self, state):
        if self.initiated:
            self.states.append(state)
        else:
            self.states.insert(0, state)

    def set_next_state_wait(self, cmd_gen):
        try:
            d = defer.Deferred()
            d.addCallback(lambda x: cmd_gen(self, x))
#            log.msg("Deferred: "+str(d))
            d.addErrback(self.loseConnection)
            self.set_next_state(d.callback)
        except Exception as e:
            log.msg("error: "+e)
        return d


@implementer(interfaces.ILoggingContext)
class AdaptNoopTimeout(components.Adapter):
    def __init__(self, timeout, *args, **kwargs):
        components.Adapter.__init__(self, *args, **kwargs)
        self.original.initiated = True
        self.timeoutDeferred = None
        self.timeout = timeout
        self._msgReceived = self.original.msgReceived
        self.original.msgReceived = self.msgReceived
        self._connectionLost, self.original.connectionLost = self.original.connectionLost, self.connectionLost
        # self.resetTimeout()
        self.noopDeferred = reactor.callLater(random() * self.timeout, self.sendNoop)

    def msgReceived(self, data):
        self._msgReceived(data)
        self.resetTimeout()

    def resetTimeout(self):
        try:
            self.timeoutDeferred.cancel()
        except (AlreadyCancelled, AlreadyCalled, AttributeError) as e:
            log.msg("Error:" + str(e))
        finally:
            self.timeoutDeferred = reactor.callLater(self.timeout, self.doTimeout)

    def doTimeout(self):
        if self.original.connected:
            self.original.factory.log_error(self.original.sno, self.original.addr, 0)
            log.msg('do timeout', self.original.sno,
                    system=str(self.original.addr))
            self.loseConnection(reason='timeout')

    def sendNoop(self):
        if not self.original.states:
            CMD_X_NOOP.from_param(_proto=self.original).send()
        self.noopDeferred = reactor.callLater(self.timeout/2, self.sendNoop)

    def connectionLost(self, reason):
        if self.timeoutDeferred and \
           not self.timeoutDeferred.called and \
           not self.timeoutDeferred.cancelled:
            self.timeoutDeferred.cancel()
        # if self.noopDeferred and \
        #    not self.noopDeferred.called and \
        #    not self.noopDeferred.cancelled:
        #     self.noopDeferred.cancel()
        self._connectionLost(reason)

    def loseConnection(self, reason=''):
        log.msg('original lose Connection({0})'.format(reason),
                system="{0},{1}".format(self.original.__class__.__name__, self.original.addr))
        self.original.loseConnection(reason)
