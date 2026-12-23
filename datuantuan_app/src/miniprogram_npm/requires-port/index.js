var t;
var e;
module.exports =
    ((e = function (e, r) {
        if (!t[e]) {
            return require(r);
        }
        if (!t[e].status) {
            var s = t[e].m;
            s._exports = s._tempexports;
            var o = Object.getOwnPropertyDescriptor(s, 'exports');
            if (o && o.configurable) {
                Object.defineProperty(s, 'exports', {
                    set: function (t) {
                        if ('object' == typeof t && t !== s._exports) {
                            s._exports.__proto__ = t.__proto__;
                            Object.keys(t).forEach(function (e) {
                                s._exports[e] = t[e];
                            });
                        }
                        s._tempexports = t;
                    },
                    get: function () {
                        return s._tempexports;
                    }
                });
            }
            t[e].status = 1;
            t[e].func(t[e].req, s, s.exports);
        }
        return t[e].m.exports;
    }),
    ((t = {})[1796697910414] = {
        status: 0,
        func: function (t, e, r) {
            e.exports = function (t, e) {
                e = e.split(':')[0];
                if (!(t = +t)) {
                    return false;
                }
                switch (e) {
                    case 'http':
                    case 'ws':
                        return 80 !== t;
                    case 'https':
                    case 'wss':
                        return 443 !== t;
                    case 'ftp':
                        return 21 !== t;
                    case 'gopher':
                        return 70 !== t;
                    case 'file':
                        return false;
                }
                return 0 !== t;
            };
        },
        req: function (t) {
            return e({}[t], t);
        },
        m: {
            exports: {},
            _tempexports: {}
        }
    }),
    e(1796697910414));
