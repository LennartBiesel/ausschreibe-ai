from twisted.internet import reactor, defer
from twisted.internet.protocol import ServerFactory
from twisted.python import log, components
from twisted.internet.protocol import Protocol
from websocketbridge.protocol import NovncProto, TcpProto, ProtocolToMultiConsumerAdapter, MultiplexedAdapter, MyProtoWrapper

from autobahn.twisted.websocket import WrappingWebSocketServerFactory


class MyFactoryWrapper(WrappingWebSocketServerFactory):
    def buildProtocol(self, addr):
        proto = MyProtoWrapper()
        proto.factory = self
        proto._proto = self._factory.buildProtocol(addr)
        proto._proto.transport = proto
        return proto


class NovncFactory(ServerFactory):
    registry = {}

    def __init__(self, waiting_timeout, max_connections):
        self.waiting_timeout = waiting_timeout
        self.max_connections = max_connections

    def buildProtocol(self, addr):
        return NovncProto(self)

    def registerAddress(self, sno, proto):
        try:
            for (k, v) in self.registry.items():
                print("not connected protos:", k, filter(
                    lambda x: not x.connected, v))
                print("transport not connected:", k, filter(
                    lambda x: not x.transport.connected, v))
        except Exception as e:
            print(e)
        registered = list(filter(lambda x: x.connected,
                                 self.registry.get(sno, [])))
        log.msg("novnc registered: ", len(registered), registered)
        if len(registered) < self.max_connections:
            registered.append(proto)
            self.registry[sno] = registered
            if len(registered) > 1:
                log.msg("register multiplexed proto")
                return MultiplexedAdapter(proto)
            else:
                log.msg("register normal proto")
                return ProtocolToMultiConsumerAdapter(proto)
        else:
            log.msg("zu viel verbindungen zu dieser steuerung",
                    self.registry, sno)
            proto.loseConnection()
            return False

    def unregisterAddress(self, proto):
        log.msg("unregister novnc:", proto, self.registry)
        for e in self.registry.get(proto.sno, []):
            print("connected?", proto.sno, e == proto, e.connected)
            if e == proto or not e.connected:
                self.registry[proto.sno].remove(e)
                if not self.registry[proto.sno]:
                    self.registry.pop(proto.sno)


class TcpFactory(NovncFactory):
    def __init__(self, initVnc, *args, **kwargs):
        NovncFactory.__init__(self, *args, **kwargs)
        self.initVnc = initVnc
        self.registry = {}

    def requestConnection(self, sno):
        if sno not in self.registry:
            log.msg('create new connection')
            expected_addr = self.initVnc(sno)
        else:
            log.msg('use existing connection')
            expected_addr = self.registry[sno][0].addr
        if expected_addr:
            consumer = self.registerAddress(sno, expected_addr)
            return consumer
        log.msg('no expected addr')

    def buildProtocol(self, addr):
        log.msg('check if expected', self.registry)
        for k, v in self.registry.items():
            for e in v:
                if e.addr == addr.host and not e.connected:
                    return e
        log.msg("""ip ({0}) nicht in Freigabeliste oder breits zu viele Verbindungen,
                attach a callback to close the connection""".format(addr), self.registry)
        proto = Protocol()
        proto.connectionMade = lambda: proto.transport.loseConnection()
        return proto

    def registerAddress(self, sno, addr, true_color='false'):
        log.msg('registry', self.registry)
        if not self.registry.get(sno, False):
            proto = TcpProto(self, sno, addr, true_color)
            timeout = reactor.callLater(self.waiting_timeout,
                                        proto.loseConnection,
                                        reason="Connection Timeout")
            proto.d_connectionMade.addCallback(lambda ignore: timeout.cancel())
            self.registry[sno] = [proto]
            log.msg("first conection", self.registry)
            return ProtocolToMultiConsumerAdapter(proto)
        else:
            log.msg("another connection")
            log.msg(str(self.registry[sno][0]))
            return ProtocolToMultiConsumerAdapter(self.registry[sno][0])

    def unregisterAddress(self, proto):
        try:
            self.registry.pop(proto.sno)
            log.msg('deleted from dict', self.registry)
        except KeyError:
            log.msg('not found in dict', self.registry)
