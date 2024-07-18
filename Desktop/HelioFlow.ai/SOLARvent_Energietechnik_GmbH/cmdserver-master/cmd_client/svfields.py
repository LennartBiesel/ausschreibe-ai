class BaseField(object):
    counter = 0
    def __init__(self, width='', to_string=None, fmt='', prnt_fmt='', fmt_func=lambda x: x, default=None, forced=None):
        self.forced = forced
        self.counter = BaseField.counter
        BaseField.counter += 1
        self.width = width
        self.to_string = to_string
        if fmt:
            self.fmt = fmt
        self.fmt_func = fmt_func
        self.prnt_fmt = prnt_fmt
        self.default = default

class UIntField(BaseField):
    fmt = 'I'

class UShortField(BaseField):
    fmt = 'H'

class ReservedField(BaseField):
    fmt = 'x'

class UCharField(BaseField):
    fmt = 'B'

class BooleanField(BaseField):
    fmt = '?'

class StringField(BaseField):
    fmt = 's'
    
