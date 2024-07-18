from __future__ import with_statement
from fabric.api import *
from contextlib import contextmanager as _contextmanager
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
print(BASE_DIR)
if BASE_DIR == "/srv/cmdserver":
    lpath = "cmdserver"

else:
    # lpath = "cmdserver-test"
    lpath = "cmdserver"

@_contextmanager
def virtualenv(path='..'):
    with prefix('/bin/bash '+path+'/venvs/'+lpath+'/bin/activate'):
        yield

def commit(msg="..."):
    local('git add .; git commit -m msg')

def push():
    commit()
    local('git push')

def freeze():
    with virtualenv():
        local('../venvs/'+lpath+'/bin/pip freeze > requirements.txt', shell="/bin/bash")

def pip():
    with virtualenv():
        local('../venvs/'+lpath+'/bin/pip install -r requirements.txt')

def deploy(branch='master'):
    print(BASE_DIR)
    if branch == 'testing':
        with lcd('/srv/cmdserver-test'):
            local('git pull')
            pip()
            run()
    elif branch == 'master':
        with lcd('/srv/cmdserver'):
            local('git pull')
            pip()
            run()

def get_pid():
    with open(BASE_DIR+'/twistd.pid') as f:
	pid = f.readline()
	return pid.strip()

def kill():
    try:
        pid = get_pid()
        local('kill -9 '+pid)
    except:
        pass

def run():
    kill()
    local("sleep 2")
    with virtualenv():
        local('../venvs/'+lpath+'/bin/twistd -y CMD.tac')

def merge_testing(branch="testing"):
    local('git checkout '+branch)
    local('git merge dev')
    local('git push')
    local('git checkout dev')

def merge_master(branch="master"):
    local('git checkout '+branch)
    local('git merge testing')
    local('git push')
    local('git checkout testing')

def merge(branch="testing"):
    if branch == "testing":
        merge_testing()
    elif branch == "master":
        merge_master()
    elif branch == "all":
        push()
        merge_testing()
        merge_master()
    else:
        pass
