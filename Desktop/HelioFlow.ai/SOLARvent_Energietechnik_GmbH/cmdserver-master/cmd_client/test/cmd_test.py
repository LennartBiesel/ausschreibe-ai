import sys
from twisted.python import log
from twisted.internet import reactor,ssl,protocol
import requests
from autobahn.twisted.websocket import WebSocketClientProtocol, WebSocketClientFactory,\
    WrappingWebSocketClientProtocol,WrappingWebSocketClientFactory
import time

t_con = 600
t_han = 600
t_dis = 600
t_req = 15
t_del = (0,0,0,10)
t_rep = t_del

class MyClientProtocol(protocol.Protocol):
    t = None
    t_del = t_del[0]

    def __init__(self):
        log.msg('init')
        self.d = reactor.callLater(t_con, self.timeout, 'connection timeout')

    def connectionMade(self):
        log.msg('connection made', 'time', self.d.getTime() - time.time())
        if not self.d.called:
            self.d.cancel()
        self.d = reactor.callLater(t_han, self.timeout, 'handshake timeout')
        
    def dataReceived(self, data):
        if data:
            log.msg('dataReceived', 'time', self.d.getTime() - time.time())
            if not self.d.called:
                self.d.cancel()
            if 'RFB' in data:
                self.loseConnection('success, time since last: {0:2f}'.format(time.time() - self.factory.last))
                self.factory.last = time.time()
            else:
                self.loseConnection('wrong data')
                
    def connectionLost(self, reason="normal"):
        if self.d and not self.d.called and not self.d.cancelled:
            self.d.cancel()
        log.msg("connection lost: {0}".format(reason), 'time', self.d.getTime() - time.time())
        self.next(t_del[self.factory.cnt%len(t_del)])

    def timeout(self, kind):
        self.factory.ws_error += 1
        self.t = t_rep
        # self.last += t_del[self.factory.cnt%len(t_del)]
        self.loseConnection(kind)
        
    def loseConnection(self, reason=''):
        log.msg("lose connection: {0}".format(reason))        
        self.d = reactor.callLater(t_del[self.factory.cnt%len(t_del)], self.abortConnection, 'disconnection timeout')
        try:
            self.transport.loseConnection()
        except:
            pass

    def abortConnection(self, reason=''):
        self.factory.ws_error += 1
        log.msg('abort', 'time', self.d.getTime() - time.time())
        if not self.d.called:
            self.d.cancel()
        self.transport.transport.abortConnection()

class fac(protocol.ServerFactory):
    last = time.time()
    protocol = MyClientProtocol
    cnt = 0
    http_error = 0
    ws_error = 0
    critical = 0

    def run2(self, time=t_del[0]):
        reactor.callLater(time, self.run)

    def run(self):
        self.cnt += 1
        log.msg('\nnumber: {0}, http errors: {1} ({2}), ws errors: {3} ({4}), other: {5}'.format(self.cnt,
                                                         self.http_error,
                                                         100* self.http_error/self.cnt,
                                                         self.ws_error,
                                                         100 * self.ws_error/self.cnt,
                                                         self.critical))
        cookie = {'sessionid': 'm5zdzkeflex2h68nbyg8hhvkdqgj98np'}
        t = time.time()
        try:
            r = requests.get('https://my.iqtouch.de/anfang?steuerung_id=87', cookies = cookie, timeout=t_req)
        except Excpetion as e:
            log.msg('http timeout'+str(e))
            self.http_error += 1
            self.run()
            return
        log.msg('http requ:',time.time() - t)
        if r.text == 'OK':
            log.msg('req ok')
            d = reactor.connectSSL("my.iqtouch.de", 10001, self.factory2, ssl.ClientContextFactory())
        else:
            log.msg('r.text',r.text)
            self.run2(time=1)

    def clientConnectionFailed(self,x,y):
        log.msg(x,y)
        log.msg('timeout connection failed')
        self.critical += 1
        self.run2()

    def buildProtocol(self, addr):
        proto = self.protocol()
        proto.factory = self
        proto.next = self.run2
        return proto

if __name__ == '__main__':

    log.startLogging(sys.stdout)
    fact = fac()
    factory = WrappingWebSocketClientFactory(fact, "wss://my.iqtouch.de:10001")
    factory.clientConnectionFailed = fact.clientConnectionFailed
    fact.factory2 = factory
    fact.run()

            
    reactor.run()

