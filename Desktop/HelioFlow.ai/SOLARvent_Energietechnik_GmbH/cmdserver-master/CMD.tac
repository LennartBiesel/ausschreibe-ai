"""

"""

import sys,os
import elasticapm
elasticapm.instrument()
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
#HTTPS_KEY = "/etc/dehydrated/certs/test.solarvent.de/privkey.pem"
#HTTPS_CRT = "/etc/dehydrated/certs/test.solarvent.de/fullchain.pem"
HTTPS_KEY = "/etc/apache2/sectigo_privkey.pem"
HTTPS_CRT = "/etc/apache2/sectigo_fullchain.pem"

if BASE_DIR == "/srv/cmdserver":
    sys.path.append('../webservice')
    mlogfile= "cmd.log"
    VNC_PORT = 10001
    client = elasticapm.Client({'SERVIC_NAME': 'sv-cmdserver-live', 'SERVER_URL':'http://apm1.gipp-it.de:8200'})
elif BASE_DIR == "/srv/cmdserver-test":
    sys.path.append('../webservice-test')
    mlogfile= "cmd-test.log"
    VNC_PORT = 10002
    client = elasticapm.Client({'SERVIC_NAME': 'sv-cmdserver-test', 'SERVER_URL':'http://apm1.gipp-it.de:8200'})
sys.path.append('./')
print(sys.path)
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "webservice.settings")

import django
django.setup()
import django.db
from django.db import connection
from django.conf import settings
from management.models import heizungsanlage, errors

from autobahn.twisted.websocket import WrappingWebSocketServerFactory
from twisted.application import service, internet, strports
from twisted.internet import ssl, task
from twisted.python import log
from twisted.python.log import ILogObserver, FileLogObserver
from twisted.python.logfile import DailyLogFile, LogFile
from twisted.web.server import Site

from cmd_client.factory import IQtouchFactory
from websocketbridge.factory import NovncFactory, TcpFactory, MyFactoryWrapper

def reset_db():
    try:
        connection.connect()
    except Exception as e:
        log.msg("Reconnect DB Error: "+e)

def zero_heizungen():
    log.msg("start zero heizungen")
    heizungen = heizungsanlage.objects.all().update(online=False)
    log.msg("done zero heizungen")

def get_heizungsanlage(sno):
    heizung = heizungsanlage.objects.get(seriennummer=sno)
    try:
        heizung = heizungsanlage.objects.get(seriennummer=sno)
    except heizungsanlage.DoesNotExist:
        #client.capture_exception()
        return "Heizung nicht in Datenbank ({0})".format(sno)
    if heizung.is_active:
        return heizung
    return 'heizung noch nicht freigebegeben ({0})'.format(sno)

def log_error(sno, ip, error=0):
    hz = heizungsanlage.objects.get(seriennummer=sno)
    errors.objects.create(hz=hz, ip=ip, error=error)

application = service.Application("CMD Server")
logfile = DailyLogFile(mlogfile, settings.LOG_DIR+"CMD/")
application.setComponent(ILogObserver, FileLogObserver(logfile).emit)
#client.capture_message('Starte Services')
#zero_heizungen()

refresh_db_conection = task.LoopingCall(reset_db)
refresh_db_conection.start(300.0)

iqtouch_factory = IQtouchFactory(get_heizungsanlage, log_error, settings.CMD_CLIENT_TIMEOUT)
tcp_factory = TcpFactory(iqtouch_factory.initVnc,
                         settings.CMD_WAITING_TIMEOUT,
                         settings.MAX_VNC_CONNECTIONS)

novnc_factory = NovncFactory(settings.CMD_WAITING_TIMEOUT,
                             settings.MAX_VNC_CONNECTIONS)
novnc_factory.requestTcp = tcp_factory.requestConnection

contextFactory = ssl.DefaultOpenSSLContextFactory(HTTPS_KEY,
                                                  HTTPS_CRT)
novncEndFactory = MyFactoryWrapper(novnc_factory,
                                   settings.CMD_NOVNC_URI,
                                   enableCompression = True)

# internet.TCPServer(settings.CMD_VNC_STEUERUNGEN_PORT,
#                    tcp_factory).setServiceParent(application)
# internet.TCPServer(settings.CMD_CLIENT_PORT,
#                    iqtouch_factory).setServiceParent(application)
# internet.SSLServer(10001,
#                    novncEndFactory,
#                    contextFactory).setServiceParent(application)


strports.service("tcp:" +
                 str(settings.CMD_VNC_STEUERUNGEN_PORT) +
                 ":interface=\:\:", tcp_factory).setServiceParent(application)
strports.service("tcp:" +
                 str(settings.CMD_CLIENT_PORT) +
                 ":interface=\:\:", iqtouch_factory).setServiceParent(application)
strports.service("ssl:" +
                 str(VNC_PORT) +
                 ":interface=\:\::privateKey=" + HTTPS_KEY +
                 ":certKey=" + HTTPS_CRT,
                 novncEndFactory).setServiceParent(application)
