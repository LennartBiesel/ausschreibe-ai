import sys,os
sys.path.append(os.path.dirname(__file__)+"/../../")
from collections import namedtuple

from mock import MagicMock,patch
from twisted.internet import task
from twisted.test import proto_helpers
from twisted.trial import unittest

from cmd_client.factory import IQtouchFactory
from websocketbridge.factory import WebsocketbridgeFactory
from websocketbridge.protocol import VncTcp, VncNovnc


clock = task.Clock()
addr = namedtuple('addr', 'host port')

@patch('twisted.internet.reactor.callLater', clock.callLater)
class IQtouchTestCase(unittest.TestCase):
    cmd_s_connection_initiate =            "010001002400000000000000010000000000000000000001000000010000000200000000ddccbbaa00000000000000000000000000000000".decode('hex')
    cmd_s_connection_initiate_resp =       "0100010000000000000000800100000000000000".decode('hex')
    cmd_c_connection_param =               "010002004400000000000000010001000000000001000000000000000000000000000000000000000000000030303132333030303030303030303030dd0700000100000008000000020000005c0100001e00000078690000".decode('hex')
    cmd_c_connection_param_resp =          "0100020000000000000000800100010000000000".decode('hex')
    cmd_s_connection_approve =             "0200010004000000000000000200000000000000e4bcf5ad".decode('hex')
    cmd_s_connection_approve_resp =        "02000100040000000000008002000000000000009f5c27a3".decode('hex')
    cmd_x_noop =                           "0200040000000000000000000300000000000000".decode('hex')
    cmd_x_noop_resp =                      "0200040000000000000000800300000000000000".decode('hex')
    cmd_s_initiate_vnc_connection =        "03000100440000000000000004000000000000000d1700006d792e6971746f7563682e6465000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000".decode('hex')
    cmd_s_initiate_vnc_connection_resp =   "0300010000000000000000800400000000000000".decode('hex')
    wrong_server_req =                     "0400040000000000000000000300000000000000".decode('hex')
    wrong_state =                          "02000100040000000000008002000000000000009f5c27a3".decode('hex')
    wrong_id =                             "0300010000000000000000800100000000000000".decode('hex')
    wrong_len =                            "01000110000000000000008003000000000000".decode('hex')
    wrong_no_resp =                        "0100010000000000000000000100000000000000".decode('hex')
    wrong_not_req =                        "010002104400000000000000010001000000000001000000000000000000000000000000000000000000000030303132333030303030303030303030dd0700000100000008000000020000005c0100001e00000078690000".decode('hex')
    wrong_uid =                            "0100010000000000000000800000000000000000".decode('hex')

    def _recv(self, proto, *cmd):
        self.assertEqual(proto.transport.connected, True)
        string = ''.join([getattr(self, e) if hasattr(self,e) else e for e in cmd])
        proto.dataReceived(string)

    def _has_send(self, proto, *cmd):
        string = ''.join([getattr(self, e) if hasattr(self,e) else e for e in cmd])
        self._has_send_string(proto, string)

    def _has_send_string(self, proto, string):
        self.assertEqual(proto.transport.connected, True)
        self.assertEqual(proto.transport.value(), string)
        proto.transport.clear()

    def _has_nothing_send(self):
        self.assertEqual(self.tr.value(), '')

    def _has_quit(self):
        self.assertEqual(self.tr.connected, False)
        # self.cmd.unregister_heizung.assert_called_once_with(self.proto)
        
    @patch('twisted.internet.reactor.callLater', clock.callLater)
    def setUp(self):
        self.timeout = 10
        factory = IQtouchFactory(MagicMock(), self.timeout)
        self.proto = factory.buildProtocol(('192.168.1.1', 0))
        self.tr = proto_helpers.StringTransportWithDisconnection()
        self.proto.makeConnection(self.tr)
        self.tr.protocol = self.proto
        VncNovnc.max_connections = 2
        self.TcpFactory = WebsocketbridgeFactory(VncTcp, waiting_timeout=0)
        self.NovncFactory = WebsocketbridgeFactory(VncNovnc, waiting_timeout=0)

    @patch('twisted.internet.reactor.callLater', clock.callLater)
    def connect(self, Factory, addr):
        proto = Factory.buildProtocol(addr)
        tr = proto_helpers.StringTransportWithDisconnection()
        tr.protocol = proto
        proto.makeConnection(tr)
        return proto

    def _has_send2(self, proto, *cmd):
        cmds = [getattr(self, e).encode('hex') for e in cmd]
        cmds = "".join([e[:25]+'[0-9]'+e[26:] for e in cmds])
        self.assertEqual(self.tr.connected, True)
        self.assertRegexpMatches(self.tr.value().encode("hex"), cmds) 
        self.tr.clear()

    def tearDown(self):
        self.tr.loseConnection()
        VncTcp._dict = {}
        VncNovnc._dict = {}

@patch('twisted.internet.reactor.callLater', clock.callLater)
class CommandsTestCase(IQtouchTestCase):
    test1 = 'RFB1234567890'
    test2 = 'RFB9876543210'    
    spf = "\x01\x00\x00\x00\x00\xd8\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00"
    fbu = "\x00\x00\x00\x01\x00\x00\x00\x00\x02\x80\x01\xe0\x00\x00\x00\x05"
    multiplex_cmds = [
        "\x52\x46\x42\x20\x30\x30\x33\x2e\x30\x30\x38\x0a",
        "\x01\x02",
        "\x20\xe2\x7c\x91\xa0\x26\x2a\xc6\x43\x84\x0d\xb9\xd4\xcf\x89\x32",
        "\x00\x00\x00\x00",
        "\x02\x80\x01\xe0\x10\x10\x00\x01\x00\x1f\x00\x3f\x00\x1f\x0b\x05\x00\x00\x00\x00\x00\x00\x00\x08\x4c\x61\x73\x61\x6c\x20\x4f\x53",
        ]

    def test_init(self):
        self._has_send2(self.proto, 'cmd_s_connection_initiate')
        self._recv(self.proto, 'cmd_s_connection_initiate_resp')
        self._recv(self.proto, 'cmd_c_connection_param')
        self._has_send2(self.proto, 'cmd_c_connection_param_resp','cmd_s_connection_approve')
        self._recv(self.proto, 'cmd_s_connection_approve_resp')
        # self.cmd.register_heizung.assert_called_once_with('0012300000000000', '192.168.1.1', self.proto)

    def test_vnc_success(self):
        self.test_init()
        self._recv(self.proto, 'cmd_x_noop_resp')
        d = self.proto.initiate_vnc(5, "127.0.0.0", 'false')
        self._has_send2(self.proto, 'cmd_s_initiate_vnc_connection')
        self._recv(self.proto, 'cmd_s_initiate_vnc_connection_resp')
        
    def test_lost_connection_late(self):
        self.test_init()
        self.tr.loseConnection()
        self._has_quit()

    def test_lost_connection_early(self):
        self.test_init()
        self.tr.loseConnection()
        self._has_quit()

    def test_send_noop(self):
        self.test_init()
        self._has_send2(self.proto, 'cmd_x_noop')
        self._recv(self.proto, 'cmd_x_noop_resp')
        clock.advance(self.timeout-1)
        self._has_send2(self.proto, 'cmd_x_noop')
        
    def test_timeout(self):
        self.test_init()
        clock.advance(self.timeout)
        self._has_quit()
        
    def test_recv_noop(self):
        self.test_init()
        self._recv(self.proto, 'cmd_x_noop_resp')
        self._recv(self.proto, 'cmd_x_noop')
        self._has_send2(self.proto, 'cmd_x_noop_resp')

    def test_delay_send(self):
        self.test_init()
        self._has_send2(self.proto, 'cmd_x_noop')
        self.proto.initiate_vnc(1,1,"true")
        self._has_nothing_send()
        self._recv(self.proto, 'cmd_x_noop_resp')
        self._has_send2(self.proto, 'cmd_s_initiate_vnc_connection')

    def test_wrong_server_req(self):
        self.test_init()
        self._recv(self.proto, 'cmd_x_noop_resp')
        self._recv(self.proto, 'wrong_server_req')
        self._has_quit()

    def test_wrong_state(self):
        self._recv(self.proto, 'cmd_s_connection_initiate_resp')
        self._recv(self.proto, 'wrong_state')
        self._has_quit()

    def test_wrong_id(self):
        self._recv(self.proto, 'wrong_id')
        self._has_quit()

    def test_wrong_uid(self):
        self._recv(self.proto, 'wrong_uid')
        self._has_quit()

    def test_wrong_len(self):
        self._recv(self.proto, 'wrong_len')
        self._has_quit()

    def test_wrong_not_resp(self):
        self._recv(self.proto, 'wrong_no_resp')
        self._has_quit()

    def test_wrong_not_req(self):
        self._recv(self.proto, 'wrong_not_req')
        self._has_quit()

    def test_send(self):
        self.test_init()
        self.proto.initiate_vnc(5, "127.0.0.0", 'false')
        proto1 = self.connect(self.TcpFactory, addr('192.168.1.1', 1))
        proto2 = self.connect(self.NovncFactory, addr('127.0.0.0', 2))
        self._recv(proto1, 'test1')
        self._has_send(proto2, 'test1')
        self._recv(proto2, 'test2')
        self._has_send(proto1, 'test2')
        proto1.loseConnection()

    def start_multiplexed(self):
        self.test_init()
        self.proto.initiate_vnc(5, "127.0.0.0", 'false')
        proto1 = self.connect(self.TcpFactory, addr('192.168.1.1', 1))
        proto2 = self.connect(self.NovncFactory, addr('127.0.0.0', 2))
        self._recv(proto1, 'test1')
        self._has_send(proto2, 'test1')
        self._recv(proto2, 'test1')
        self._has_send(proto1, 'test1')
        self.proto.initiate_vnc(6, "127.0.0.1", 'false')
        self._recv(proto1, 'test1')
        self._has_send(proto2, 'test1')
        self._recv(proto2, 'test1')
        self._has_send(proto1, 'test1')
        proto3 = self.connect(self.NovncFactory, addr('127.0.0.1', 2))
        self._recv(proto1, 'test1')
        self._has_send(proto2, 'test1')
        self._recv(proto2, 'test1')
        self._has_send(proto1, 'test1')
        self._has_send_string(proto3, self.multiplex_cmds[0])
        self._recv(proto3, '1')
        self._has_send_string(proto3, self.multiplex_cmds[1])
        self._recv(proto3, '2')
        self._has_send_string(proto3, self.multiplex_cmds[2])
        self._recv(proto3, '3')
        self._has_send_string(proto3, self.multiplex_cmds[3])
        self._recv(proto3, '4')
        self._has_send_string(proto3, self.multiplex_cmds[4])
        self._has_send(proto1, '1234')
        return proto1, proto2, proto3

    def test_fbu(self):
        proto1, proto2, proto3 = self.start_multiplexed()
        self._recv(proto1, 'fbu')
        self._has_send(proto2, 'fbu')
        self._has_send(proto3, 'fbu')
        self._recv(proto1, 'test2')
        self._has_send(proto2, 'test2')
        self._has_send(proto3, 'test2')
        proto1.loseConnection()
        proto2.loseConnection()
        proto3.loseConnection()
        self.assertEqual(proto1.transport.connected, False)
        self.assertEqual(proto2.transport.connected, False)
        self.assertEqual(proto3.transport.connected, False)

    def test_multiplexed_tcp_lose(self):
        proto1, proto2, proto3 = self.start_multiplexed()
        self._recv(proto1, 'fbu')
        self._has_send(proto2, 'fbu')
        self._has_send(proto3, 'fbu')
        proto1.loseConnection()
        self.assertEqual(proto1.transport.connected, False)
        self.assertEqual(proto2.transport.connected, False)
        self.assertEqual(proto3.transport.connected, False)

    def test_multiplexed_vnc_lose1(self):
        proto1, proto2, proto3 = self.start_multiplexed()
        self._recv(proto1, 'fbu')
        self._has_send(proto2, 'fbu')
        self._has_send(proto3, 'fbu')
        proto2.loseConnection()
        self.assertEqual(proto2.transport.connected, False)
        self._recv(proto1, 'test1')
        self._has_send(proto3, 'test1')
        self._recv(proto3, 'test2')
        self._has_send(proto1, 'test2')
        
    def test_multiplexed_vnc_lose2(self):
        proto1, proto2, proto3 = self.start_multiplexed()
        self._recv(proto1, 'fbu')
        self._has_send(proto2, 'fbu')
        self._has_send(proto3, 'fbu')
        proto3.loseConnection()
        self.assertEqual(proto3.transport.connected, False)
        self._recv(proto1, 'test1')
        self._has_send(proto2, 'test1')
        self._recv(proto2, 'test2')
        self._has_send(proto1, 'test2')

    def test_connection_lost(self):
        self.proto.initiate_vnc(5, "127.0.0.0", 'false')
        proto1 = self.connect(self.TcpFactory, addr('192.168.1.1', 1))
        proto2 = self.connect(self.NovncFactory, addr('127.0.0.0', 2))
        proto1.transport.loseConnection()
        self.assertEqual(proto1.transport.connected, False)
        self.assertEqual(proto2.transport.connected, False)

    def test_lose_connection(self):
        self.proto.initiate_vnc(5, "127.0.0.0", 'false')
        proto1 = self.connect(self.TcpFactory, addr('192.168.1.1', 1))
        proto2 = self.connect(self.NovncFactory, addr('127.0.0.0', 2))
        proto1.loseConnection()
        self.assertEqual(proto1.transport.connected, False)
        self.assertEqual(proto2.transport.connected, False)

    def test_decline_connection(self):
        proto = self.connect(self.TcpFactory, addr('123.0.0.0', 0))
        self.assertEqual(proto.transport.connected, False)

    def test_connect_send_connect1(self):
        self.proto.initiate_vnc(5, "127.0.0.0", 'false')
        proto1 = self.connect(self.TcpFactory, addr('192.168.1.1', 1))
        self._recv(proto1, 'test1')
        proto2 = self.connect(self.NovncFactory, addr('127.0.0.0', 2))
        self._has_send(proto2, 'test1')
        proto1.loseConnection()
        proto2.loseConnection()
        
    def test_connect_send_connect2(self):
        self.test_init()
        self._recv(self.proto, 'cmd_x_noop_resp')
        self.proto.initiate_vnc(6, "127.0.0.0", 'false')
        proto1 = self.connect(self.NovncFactory, addr('127.0.0.0', 2))
        self._recv(proto1, 'test1')
        proto2 = self.connect(self.TcpFactory, addr('192.168.1.1', 1))
        self._has_send(proto2, 'test1')
        proto1.loseConnection()
        proto2.loseConnection()

