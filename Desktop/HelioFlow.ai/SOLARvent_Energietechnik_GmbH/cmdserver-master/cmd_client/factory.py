# -*- test-case-name: test.test_cmd_client -*-
from twisted.internet.protocol import Factory
from twisted.python import log

from cmd_client.protocol import IQtouchStateProto
from .commands import CMD_S_INITIATE_VNC_CONNECTION
from django.utils.timezone import now

class IQtouchFactory(Factory):
    """
    Returns a query, that is a combination of Q objects.
    That combination aims to search keywords within a model by testing the given search fields.
    """
    def __init__(self, get_heizungsanlage, log_error, timeout=0):
        """
        init
        """
        self.get_heizungsanlage = get_heizungsanlage
        self.log_error = log_error
        self.steuerungen = {}
        self.timeout = timeout

    def buildProtocol(self, addr):
        log.msg('build proto: {0}'.format(addr))
        proto = IQtouchStateProto(self, self.timeout,addr.host)
        return proto

    def register_heizung(self, proto, sw_version):
#        log.msg('Register heizung ' +proto.sno)
        heizung = self.get_heizungsanlage(proto.sno)
        if type(heizung) != str:
            log.msg('try register heizung: {0}'.format(proto.sno))
            heizung.online = True
            heizung.softwareversion = sw_version
            heizung.ip = proto.addr
            heizung.unregistered = None
            heizung.registered = now()
            heizung.save()
            self.steuerungen[proto.sno] = proto
            return True
        else:
            return heizung

    def unregister_heizung(self, proto):
        log.msg('unregister heizung: ', proto.sno)
        sno = None
        for k,v in list(self.steuerungen.items()):
            if v == proto:
                sno=k
                break
        if sno:
            self.steuerungen.pop(sno)
            heizung = self.get_heizungsanlage(sno)
            heizung.online = False
            heizung.unregistered = now()
            heizung.save()

    def initVnc(self, sno):
        log.msg('initVnc', sno)
#        proto = self.steuerungen.get('00'+sno+'\'', None)
        proto = self.steuerungen.get(sno, None)
        if proto:
            d_resp = CMD_S_INITIATE_VNC_CONNECTION.from_param(_proto=proto).send()
            log.msg('addr',proto.addr)
            return proto.addr
