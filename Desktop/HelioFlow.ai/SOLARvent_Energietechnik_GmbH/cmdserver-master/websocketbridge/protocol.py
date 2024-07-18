# -*- test-case-name: test.test_websocketbridge -*-
import re
import binascii, struct
from twisted.internet import protocol, reactor, defer,interfaces
from twisted.internet.error import AlreadyCancelled, AlreadyCalled
from twisted.python import log, components

from autobahn.twisted.websocket import WrappingWebSocketServerProtocol

from django.contrib.sessions.models import Session
from management.models import BaseUser, heizungsanlage, freigabe, zugriff
import http.cookies
import django.db
import datetime
from django.utils.timezone import utc
from django.utils import timezone

from zope.interface import implementer

class MyProtoWrapper(WrappingWebSocketServerProtocol):
    def onConnect(self, req):
        cookie = http.cookies.SimpleCookie(str(req.headers.get('cookie')))
        if not cookie:
            log.msg("cookie not found")
            return
        target = cookie['target'].value
        self._proto.sno = target

        session_key = cookie['sessionid'].value
        session = Session.objects.get(session_key=session_key)
        uid = session.get_decoded().get('_auth_user_id')
        user = BaseUser.objects.get(pk=uid)
        self.uid = uid
        log.msg("uid",uid,"target",target)
        if not user.is_staff:
            hz = heizungsanlage.objects.filter(betreiber__id=uid, seriennummer=target)
            if hz:
                log.msg('is Betreiber')
                typ = "Betreiber"
            else:
                hz = heizungsanlage.objects.filter(freigabe__user__id=uid, seriennummer=target)
                log.msg('is invited', hz)
                if hz:
                    typ = freigabe.objects.get(heizungsanlage=hz[0], user__id=uid).type
                    log.msg('found freigabe', typ)
                else:
                    log.msg('freigabe nicht gefunden')
        else:
            log.msg("is SOLARvent")
            hz = heizungsanlage.objects.filter(seriennummer=target)
            typ = "SOLARvent"
        self.hz = hz[0]
        if hz:
            if not uid == 926:
                zugriff.objects.filter(user__id=uid)
                z=zugriff.objects.create(user_id=uid, anfang=timezone.now(),
                                         ende=timezone.now(), heizungsanlage=self.hz,
                                         type=typ)
                z.save()
            farbtiefe = cookie.get('truecolor', False)
            self._proto.farbtiefe = farbtiefe == "true"
            existing_connections = self._proto.factory.registry.get(target, False)
            if existing_connections:
                print(existing_connections[0])
                print(existing_connections[0].farbtiefe)
                self._proto.farbtiefe = existing_connections[0].farbtiefe
            farbtiefe = "true" if self._proto.farbtiefe else "false"
            return (WrappingWebSocketServerProtocol.onConnect(self, req),
                    {'Set-Cookie': 'farbtiefe={};max-age=60'.format(farbtiefe)})
        log.msg("keine berechtigung oder serienummer nicht gefunden",target)

    def onClose(self, wasClean, code, reason):
        if hasattr(self, 'uid') and not self.uid == 992:
            z = zugriff.objects.filter(user__id=self.uid,
        	                           heizungsanlage=self.hz).latest('id')
            if z:
                z.ende = timezone.now()
                z.save()
        return WrappingWebSocketServerProtocol.onClose(self, wasClean, code, reason)

class WebsocketBridgeProto(protocol.Protocol, object):
    def __init__(self, factory, sno=None):
        self.factory = factory
        self.sno = sno
        self.connected = False
        self.disconnectTimeout = None
        self.targets = []
        self.buffer = ''
        self.d_connectionMade = defer.Deferred()
        self.log = log

    def connectionMade(self):
        self.connected = True
        self.d_connectionMade.callback("connection Made")
        log.msg('connection made, buffer:', str(self), self.buffer, self.buffer)
        if "RFB" in self.buffer:
            self._write(self.buffer[self.buffer.find("RFB"):].encode('utf-8'))
        self.buffer = ''

    def connectionLost(self, reason=""):
        self.factory.unregisterAddress(self)
        log.msg("connection ended: {reason}".format(reason=reason))
        self.connected = False
        self.clearTargets()
        try:
            self.disconnectTimeout.cancel()
        except (AlreadyCalled, AlreadyCancelled, AttributeError):
            pass

    def loseConnection(self, abort=False, reason=''):
        if self.connected:
            if abort:
                log.msg('abort connection', self)
                if hasattr(self.transport, 'abortConnection'):
                    self.transport.abortConnection()
                elif hasattr(self.transport, '_closeConnection'):
                    self.transport._closeConnection(abort=abort)
                else:
                    self.transport.loseConnection()
            else:
                log.msg('lose connection', self, reason)
                self.disconnectTimeout = reactor.callLater(2, self.loseConnection, abort=True, reason='disc timeout')
                self.transport.loseConnection()
        else:
            log.msg('only remove', self, reason)
            try:
                self.d_connectionMade.cancel()
            except (AlreadyCalled, AlreadyCancelled, AttributeError):
                pass
            self.connectionLost()

    def _write(self, data):
        if not isinstance(data, bytes):
            data = data.encode('utf-8')
        self.transport.write(data)

    def write(self, data):
        if data:
            if self.connected:
                self._write(data)
            else:
                if not isinstance(data, str):
                    data = str(data)
                self.buffer += data

    def addTarget(self, target):
        log.msg('add Target', target, "to", self.targets)
        if target:
            log.msg(target)
            self.targets.append(target)

    def delTarget(self, target):
        log.msg('del Target', target, "from", self.targets)
        if target in self.targets:
            self.targets.remove(target)
        if not self.targets:
            log.msg('no targets lose connection')
            self.loseConnection()

    def clearTargets(self):
        for target in self.targets:
            self.delTarget(target)

    def dataReceived(self, data):
        for target in self.targets:
            target(data)


@implementer(interfaces.ILoggingContext)
class ProtocolToMultiConsumerAdapter(components.Adapter):
    def __init__(self, orig):
        self.original = orig
        self.producers = {}
        self.loseConnection = orig.loseConnection
        self.write = orig.write
        self._connectionLost = orig.connectionLost
        orig.connectionLost = self.connectionLost

    def connectionLost(self, reason=""):
        self.original.log.msg('adapter connection lost {0}'.format(self))
        self._connectionLost(reason)
        self.unregisterAllProducers()

    def registerProducer(self, producer, target=None):
        if hasattr(producer, 'addTarget'):
            self.producers[producer] = target if target else self.write
            producer.addTarget(self.producers[producer])
            log.msg("self.producers:")
            for i in self.producers:
                log.msg(i)
        else:
            producer.dataReceived = self.write

    def unregisterAllProducers(self):
        self.original.log.msg('unregister all producers {0}, {1}'.format(self, self.producers))
        if self.producers:
            producer, target = self.producers.popitem()
            self.unregisterProducer(producer, target)
            self.unregisterAllProducers()

    def unregisterProducer(self, producer, target=None):
        if hasattr(producer, 'delTarget'):
            if target:
                producer.delTarget(target)
            elif producer in self.producers:
                self.original.log.msg('remove producer', producer)
                target = self.producers.pop(producer)
                producer.delTarget(target)
        else:
            producer.loseConnection()


@implementer(interfaces.ILoggingContext)      
class MultiplexedAdapter(ProtocolToMultiConsumerAdapter):
    connected = True
    set_pixel_format = r"\x01\x00\x00\x00\x00\xd8\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00"
    fbu = r"\x00\x00\x00\x01\x00\x00\x00\x00\x02\x80\x01\xe0\x00\x00\x00\x05"
    regex = re.compile(r"\x01\x00\x00\x00\x00\xd8\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00|\x00\x00\x00\x01\x00\x00\x00\x00\x02\x80\x01\xe0\x00\x00\x00\x05")

    def __init__(self, novnc):
        self.cmd = [
        "\x52\x46\x42\x20\x30\x30\x33\x2e\x30\x30\x38\x0a",
        b"\x01\x02",
        b"\x20\xe2\x7c\x91\xa0\x26\x2a\xc6\x43\x84\x0d\xb9\xd4\xcf\x89\x32",
        "\x00\x00\x00\x00",
        b"\x02\x80\x01\xe0\x10\x10\x00\x01\x00\x1f\x00\x3f\x00\x1f\x0b\x05\x00\x00\x00\x00\x00\x00\x00\x08\x4c\x61\x73\x61\x6c\x20\x4f\x53",
        ]
        ProtocolToMultiConsumerAdapter.__init__(self, novnc)
        ProtocolToMultiConsumerAdapter.registerProducer(self, novnc, self.dataReceived)
        self.buffer = ''

    def state(self, data=''):
        if self.cmd:
            dat = self.cmd.pop(0)
            self.original.write(dat)
            if not self.cmd:
                log.msg("not cmd")
                ProtocolToMultiConsumerAdapter.registerProducer(self, self.tcp_producer, self.write)
#                ProtocolToMultiConsumerAdapter.registerProducer(self, self.original, self.waitforFbu)
#                ProtocolToMultiConsumerAdapter.registerProducer(self, self.tcp_producer, self.waitforFbu)
#                reactor.callLater(1, self.tcp_producer.write, b"030000000000028001e0")#.decode("hex"))
        elif data:
            self.tcp_producer.write(data)

    def waitforFbu(self, data):
        self.buffer += str(data)
        match = self.regex.search(self.buffer)
        if match:
            self.original.log.msg("match")
            self.original.write(self.buffer[match.start():])
            self.buffer = ''
            ProtocolToMultiConsumerAdapter(self.tcp_producer).registerProducer(self.original)
            ProtocolToMultiConsumerAdapter.registerProducer(self, self.tcp_producer, self.original.write)
            self.unregisterProducer(self.tcp_producer, self.waitforFbu) 
            self.unregisterProducer(self.original, self.dataReceived)

    def dataReceived(self, data):
        self.state(data)

    def registerProducer(self, producer):
        self.original.log.msg("fire ...")
        self.tcp_producer = producer
        self.state()

class NovncProto(WebsocketBridgeProto):
    def connectionMade(self):
        log.msg('novnc connection made')
        novnc_consumer = self.factory.registerAddress(self.sno, self)
        if novnc_consumer:
            tcp_consumer = self.factory.requestTcp(self.sno)
            if tcp_consumer:
                novnc_consumer.registerProducer(tcp_consumer.original)
                if not tcp_consumer.original.connected:
                    tcp_consumer.registerProducer(novnc_consumer.original)
                WebsocketBridgeProto.connectionMade(self)
            else:
                self.loseConnection(reason="target steuerung not registered")                
        else:
           self.loseConnection(reason="target steuerung not registered")
    
class TcpProto(WebsocketBridgeProto):
    def __init__(self, factory, sno, addr, true_color):
        self.addr = addr
        WebsocketBridgeProto.__init__(self, factory, sno)


