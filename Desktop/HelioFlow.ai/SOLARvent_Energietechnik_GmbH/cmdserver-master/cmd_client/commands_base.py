import struct
from collections import namedtuple, OrderedDict

from twisted.python import log
from twisted.internet import interfaces
from .svfields import BaseField, ReservedField
from zope.interface import implementer

from elasticapm import Client
apm = Client({'SERVICE_NAME': 'sv-cmdserver-live', 'SERVER_URL': 'http://apm1.gipp-it.de:8200'})

@implementer(interfaces.ILoggingContext)
class ModelMeta(type):
    @staticmethod
    def str_gen(fields):
        def __str__(self):
            vals = [ v.fmt_func(getattr(self,k)) for k,v in fields.items()]
            tmp = ['{0}: @{1:{prnt_fmt}}'.format(k, v, prnt_fmt=v2.prnt_fmt)
                   for v,k,v2 in zip(vals,list(fields.keys()),list(fields.values()))]
            tmp = [e.replace('@',v.prnt_fmt) for e,v in zip(tmp,list(fields.values()))]
            return self.__class__.__name__+'\n'+'\n'.join(tmp)
        return __str__

    @classmethod
    def from_param_gen(cls, fields):
        dct = {k: v.default for k,v in fields.items() if v.default != None}
        dct.update({k: v.forced for k,v in fields.items() if v.forced != None})
        def from_param(cls, *args, **kwargs):
            tmp = OrderedDict(dct)
            for k in list(kwargs.keys()):
                if k in tmp:
                    tmp[k] = kwargs.pop(k)
            tmp['is_resp'] = 0x80 if tmp['is_resp'] else 0x00
            tmp['cmd_len'] = cmd_len=cls.struct.size-20
            tmp['cmd_uid'] = kwargs.pop('cmd_uid', None) or kwargs['_proto'].get_new_uid()
            msg = cls(**tmp)
            for k,v in kwargs.items():
                setattr(msg, k, v)
#            log.msg("msg: "+str(msg))
            return msg
        return from_param

    def __new__(cls, clsname, bases, dct):
        fields = OrderedDict(sorted(
            [(name, dct.pop(name)) for name, field in list(dct.items()) if issubclass(field.__class__, BaseField)],
            key=lambda t: t[1].counter
        ))
        if object not in bases and ModelBase not in bases:
            fields = OrderedDict(list(bases[0].fields.items()) + list(fields.items()))
        for k,v in dct.items():
            if k in fields:
                fields[k].forced = v
        fmt = '<'+''.join([str(v.width)+v.fmt for k,v in fields.items()])
        real_fields =  OrderedDict([(k,v) for k,v in fields.items() if not isinstance(v, ReservedField)])
        field_names = ' '.join([k for k in list(real_fields.keys())])
        cls_new = namedtuple(clsname, field_names)
        dct['fmt'] = fmt
        dct['fields'] = fields
        dct['struct'] = struct.Struct(fmt)
        dct['__str__'] = cls.str_gen(real_fields)
        dct['from_param'] = classmethod(cls.from_param_gen(real_fields))
        return super(ModelMeta, cls).__new__(cls, clsname, (cls_new,)+bases, dct)

@implementer(interfaces.ILoggingContext)
class ModelBase(object, metaclass=ModelMeta):
    err = 0b0
    def send(self):
        self._proto.sendMessage(self.get_raw_string())
        d = self._proto.set_next_state_wait(self.response_from_string)
        return d

    @classmethod
    def from_string(cls, _proto, msg_string, cmd_uid=None, is_resp=False):
        try:
            msg = cls(*cls.struct.unpack(msg_string))
            try:
                for n, i in msg:
                    if isinstance(i, bytes):
                        msg[n] = str(i, 'utf-8')
            except:
                pass
        except struct.error:
            raise Exception("Data not well formed")
            return None
 #       log.msg("from_string:"+str(msg))
        msg._proto = _proto
        is_resp = 0x80 if is_resp else 0x00
        if cmd_uid and cmd_uid != msg.cmd_uid:
            log.msg("given cmd_uid(={uid1}) and recieved cmd_uid(={uid2})" \
                    "do not match.".format(uid1=cmd_uid,
                                           uid2=msg.cmd_uid))
            msg.err |= 0b1
        if cls.cmd_id != struct.unpack('<I', msg_string[:4])[0]:
            log.msg("given cmd_id(={id1:08x}) and recieved cmd_id(={id2:08x})" \
                    "do not match.".format(id1=cls.cmd_id,
                                           id2=struct.unpack('<I', msg_string[:4])[0]))
            msg.err |= 0b10
        if is_resp != msg.is_resp:
            log.msg("given is_resp(={resp1}) and recieved is_resp(={resp2})" \
                    "bit do not match.".format(resp1=is_resp,
                                               resp2=msg.is_resp))
            msg.err |= 0b100
        if len(msg_string[20:]) != msg.cmd_len:
            log.msg("given cmd_len(={len1}) and length of recieved body(={len2}" \
                    "do not match.".format(len1=len(msg_string[:20]),
                                           len2=msg.cmd_len))
            msg.err |= 0b1000
        if msg.err:
            log.msg('msg with errors:', cls.__name__, _proto.sno, 'errors', msg.err)
        if msg.err_flags:
            _proto.factory.log_error(_proto.sno, _proto.addr, msg.err_flags)
            log.msg('resp with errors:', cls.__name__, _proto.sno, 'errors', msg.err_flags)
        msg.process()

        return msg

    def process(self, **kwargs):
        resp = self.response_from_param(err_flags=self.err, **kwargs)
        resp.send()
        return True

    def response_from_string(self, _proto, msg_string):
        RESP = self.get_response_cls()
        return RESP.from_string(_proto, msg_string, cmd_uid=self.cmd_uid, is_resp=True)

    def response_from_param(self, err_flags=0, **kwargs):
        RESP = self.get_response_cls()
        return RESP.from_param(_proto=self._proto, cmd_uid=self.cmd_uid, err_flags=err_flags, is_resp=True)

    def print_hex(self):
        hex_string = self.get_raw_string().encode('hex')
        tmp = []
        while len(hex_string)>=8:
            tmp.append(hex_string[0:8]+('\n' if (len(tmp)+1)%8==0 else '  '))
            hex_string = hex_string[8:]
        return ''.join(tmp)

    def get_err(self):
        return self.err

    def is_resp(self):
        return self.is_resp

    def get_raw_string(self):
         return self.struct.pack(*self)
         
    def get_len(self):
        return len(self.get_raw_string()) - 20
