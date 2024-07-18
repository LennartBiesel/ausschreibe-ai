# -*- test-case-name: test.test_cmd_client -*-
from twisted.python import log
import struct, codecs
from cmd_client.commands_base import ModelBase
from .svfields import *
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR == "/srv/cmdserver":
    VNC_PORT = 5901
    VNC_HOST = b'my.iqtouch.de'
elif BASE_DIR == "/srv/cmdserver-test":
    VNC_PORT = 5902
    VNC_HOST = b'test.solarvent.de'
elif BASE_DIR == "/srv/cmdserver-dev":
    VNC_PORT = 5901
    VNC_HOST = b'iqdev.gipp-it.de'
else:
    VNC_PORT = 5901
    VNC_HOST = b'192.168.0.251'

cmd_list = globals()

class CMD(ModelBase):
    cmd_id = UIntField(prnt_fmt='08x', default=0x00000)
    cmd_len = UIntField()
    err_flags = UShortField(prnt_fmt='016b', default=0b0)
    reserved1 = ReservedField()
    is_resp = UCharField(fmt_func=lambda x: True if x else False, default=False)
    cmd_uid = UIntField()
    reserved2 = ReservedField(width=4)
    def get_response_cls(self):
        try:
            return cmd_list.get(self.__class__.__name__+'_RESP',
                            type(self.__class__.__name__+'_RESP', (CMD_RESP,), {'cmd_id':self.cmd_id}))
        except:
            self._proto.log.msg('error in get_response_cls')

class CMD_RESP(CMD):
    def process(self):
        if self.err:
            self._proto.log.msg('close connection because of errors({0:b})'.format(self.err))
            self._proto.loseConnection()
            return False
        self._proto.next_state()
        return True

    def send(self):
#        self._proto.log.msg('send:',self.__class__.__name__)
        self._proto.sendMessage(self.get_raw_string())


class CMD_S_CONNECTION_INITIATE(CMD):
    cmd_id = default=0x00010001
    proto = UIntField(prnt_fmt='08x', default=int("{0:02x}{1:02x}{2:02x}{3:02x}".format(1,0,0,0),16))
    min_proto = UIntField(prnt_fmt='08x', default=int("{0:02x}{1:02x}{2:02x}{3:02x}".format(1,0,0,0),16))
    max_proto = UIntField(prnt_fmt='08x', default=int("{0:02x}{1:02x}{2:02x}{3:02x}".format(2,0,0,0),16))
    is_enc = BooleanField(default=False)
    enc = UCharField(default=0)
    reserved3 = ReservedField(width=2)
    client_id = UIntField(prnt_fmt='08x', default=0xAABBCCDD)
    checksum = StringField(width=16, default=b'0000000000000000')

class CMD_S_CONNECTION_APPROVE(CMD):
    cmd_id = 0x00010002
    connection_status_client = UIntField(prnt_fmt='08x', default=0xADF5BCE4)

class CMD_S_CONNECTION_APPROVE_RESP(CMD_RESP):
    def process(self):
        self._proto.initiated = True
    cmd_id = 0x00010002
    connection_status_server = UIntField(prnt_fmt='08x', default=0xA3275C9f)

class CMD_S_INITIATE_VNC_CONNECTION_RESP(CMD_RESP):
    cmd_id = 0x00010003
    def process(self):
        return 'OK'

class CMD_S_INITIATE_VNC_CONNECTION(CMD):
    cmd_id = 0x00010003
    vnc_port = UIntField(default=VNC_PORT)
    server_name = StringField(width=64, default=VNC_HOST)

class CMD_S_ALLOW_SERVER_REQUESTS(CMD):
    cmd_id = default=0x00010004
    enable_server_requests = BooleanField(default=True)

class CMD_C_CONNECTION_PARAM(CMD):
    cmd_id = 0x00020001
    selected_proto = UIntField(prnt_fmt='08x', default=0x100000)
    is_enc = BooleanField(default=False)
    enc = UCharField(default=0)
    reserved = ReservedField(width=2)
    checksum = StringField(width=16, default=b'00000000000000')
    sno = StringField(width=16, default=b'0000000000000000')
    birth = UIntField(default=2013)
    version = StringField(width=16, default=b'0000000000000000')
    type = UIntField(default=30)
    power = UIntField(default=30)

    def process(self):
        self._proto.log.msg("version", codecs.encode(self.version, "hex"), self.version)
        hz = self._proto.register_heizung(self.sno, "{0}.{1}.{2}.{3}".format(*struct.unpack("4I", self.version)))
        if hz == True:
            if self._proto.approve_enc(self.enc):
                super(CMD_C_CONNECTION_PARAM,self).process(is_ok=True)
            else:
                super(CMD_C_CONNECTION_PARAM,self).process(is_ok=False)
                self._proto.loseConnection("mit verschluesselung nicht einverstanden")
        else:
            super(CMD_C_CONNECTION_PARAM,self).process(is_ok=False)
            self__proto.log.msg("hz == False")
            self._proto.loseConnection(hz)

class CMD_X_NOOP(CMD):
    cmd_id = 0x00040002

class CMD_X_NOOP_RESP(CMD_RESP):
    cmd_id = 0x00040002
