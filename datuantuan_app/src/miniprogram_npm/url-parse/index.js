var __wtu_querystringify = require('../querystringify');
var __wtu_requires_port = require('../requires-port');
var e;
var o;
module.exports =
    ((o = function (o, t) {
        if (!e[o]) {
            return require(t);
        }
        if (!e[o].status) {
            var s = e[o].m;
            s._exports = s._tempexports;
            var r = Object.getOwnPropertyDescriptor(s, 'exports');
            if (r && r.configurable) {
                Object.defineProperty(s, 'exports', {
                    set: function (e) {
                        if ('object' == typeof e && e !== s._exports) {
                            s._exports.__proto__ = e.__proto__;
                            Object.keys(e).forEach(function (o) {
                                s._exports[o] = e[o];
                            });
                        }
                        s._tempexports = e;
                    },
                    get: function () {
                        return s._tempexports;
                    }
                });
            }
            e[o].status = 1;
            e[o].func(e[o].req, s, s.exports);
        }
        return e[o].m.exports;
    }),
    ((e = {})[1796697910415] = {
        status: 0,
        func: function (e, o, t) {
            var s = __wtu_requires_port;
            var r = __wtu_querystringify;
            var n = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/;
            var a = /[\n\r\t]/g;
            var p = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//;
            var c = /:\d+$/;
            var l = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i;
            var i = /^[a-zA-Z]:/;
            function u(e) {
                return (e || '').toString().replace(n, '');
            }
            var h = [
                ['#', 'hash'],
                ['?', 'query'],
                function (e, o) {
                    return d(o.protocol) ? e.replace(/\\/g, '/') : e;
                },
                ['/', 'pathname'],
                ['@', 'auth', 1],
                [NaN, 'host', void 0, 1, 1],
                [/:(\d*)$/, 'port', void 0, 1],
                [NaN, 'hostname', void 0, 1, 1]
            ];
            var f = {
                hash: 1,
                query: 1
            };
            function m(e) {
                var o;
                var t = ('undefined' != typeof window ? window : 'undefined' != typeof global ? global : 'undefined' != typeof self ? self : {}).location || {};
                var s = {};
                var r = typeof (e = e || t);
                if ('blob:' === e.protocol) s = new g(unescape(e.pathname), {});
                else if ('string' === r)
                    for (o in ((s = new g(e, {})), f)) {
                        delete s[o];
                    }
                else if ('object' === r) {
                    for (o in e) {
                        o in f || (s[o] = e[o]);
                    }
                    if (void 0 === s.slashes) {
                        s.slashes = p.test(e.href);
                    }
                }
                return s;
            }
            function d(e) {
                return 'file:' === e || 'ftp:' === e || 'http:' === e || 'https:' === e || 'ws:' === e || 'wss:' === e;
            }
            function w(e, o) {
                e = (e = u(e)).replace(a, '');
                o = o || {};
                var t;
                var s = l.exec(e);
                var r = s[1] ? s[1].toLowerCase() : '';
                var n = !!s[2];
                var p = !!s[3];
                var c = 0;
                n
                    ? p
                        ? ((t = s[2] + s[3] + s[4]), (c = s[2].length + s[3].length))
                        : ((t = s[2] + s[4]), (c = s[2].length))
                    : p
                    ? ((t = s[3] + s[4]), (c = s[3].length))
                    : (t = s[4]);
                'file:' === r ? c >= 2 && (t = t.slice(2)) : d(r) ? (t = s[4]) : r ? n && (t = t.slice(2)) : c >= 2 && d(o.protocol) && (t = s[4]);
                return {
                    protocol: r,
                    slashes: n || d(r),
                    slashesCount: c,
                    rest: t
                };
            }
            function g(e, o, t) {
                e = (e = u(e)).replace(a, '');
                if (!(this instanceof g)) {
                    return new g(e, o, t);
                }
                var n;
                var p;
                var c;
                var l;
                var f;
                var y;
                var x = h.slice();
                var b = typeof o;
                var that = this;
                var C = 0;
                for (
                    'object' !== b && 'string' !== b && ((t = o), (o = null)),
                        t && 'function' != typeof t && (t = r.parse),
                        n = !(p = w(e || '', (o = m(o)))).protocol && !p.slashes,
                        that.slashes = p.slashes || (n && o.slashes),
                        that.protocol = p.protocol || o.protocol || '',
                        e = p.rest,
                        (('file:' === p.protocol && (2 !== p.slashesCount || i.test(e))) || (!p.slashes && (p.protocol || p.slashesCount < 2 || !d(that.protocol)))) &&
                            (x[3] = [/(.*)/, 'pathname']);
                    C < x.length;
                    C++
                ) {
                    'function' != typeof (l = x[C])
                        ? ((c = l[0]),
                          (y = l[1]),
                          c != c
                              ? (that[y] = e)
                              : 'string' == typeof c
                              ? ~(f = '@' === c ? e.lastIndexOf(c) : e.indexOf(c)) &&
                                ('number' == typeof l[2] ? ((that[y] = e.slice(0, f)), (e = e.slice(f + l[2]))) : ((that[y] = e.slice(f)), (e = e.slice(0, f))))
                              : (f = c.exec(e)) && ((that[y] = f[1]), (e = e.slice(0, f.index))),
                          (that[y] = that[y] || (n && l[3] && o[y]) || ''),
                          l[4] && (that[y] = that[y].toLowerCase()))
                        : (e = l(e, that));
                }
                if (t) {
                    that.query = t(that.query);
                }
                if (n && o.slashes && '/' !== that.pathname.charAt(0) && ('' !== that.pathname || '' !== o.pathname)) {
                    that.pathname = (function (e, o) {
                        if ('' === e) {
                            return o;
                        }
                        for (var t = (o || '/').split('/').slice(0, -1).concat(e.split('/')), s = t.length, r = t[s - 1], n = false, a = 0; s--; ) {
                            '.' === t[s] ? t.splice(s, 1) : '..' === t[s] ? (t.splice(s, 1), a++) : a && (0 === s && (n = true), t.splice(s, 1), a--);
                        }
                        if (n) {
                            t.unshift('');
                        }
                        ('.' !== r && '..' !== r) || t.push('');
                        return t.join('/');
                    })(that.pathname, o.pathname);
                }
                if ('/' !== that.pathname.charAt(0) && d(that.protocol)) {
                    that.pathname = '/' + that.pathname;
                }
                s(that.port, that.protocol) || ((that.host = that.hostname), (that.port = ''));
                that.username = that.password = '';
                if (that.auth) {
                    ~(f = that.auth.indexOf(':'))
                        ? ((that.username = that.auth.slice(0, f)),
                          (that.username = encodeURIComponent(decodeURIComponent(that.username))),
                          (that.password = that.auth.slice(f + 1)),
                          (that.password = encodeURIComponent(decodeURIComponent(that.password))))
                        : (that.username = encodeURIComponent(decodeURIComponent(that.auth)));
                    that.auth = that.password ? that.username + ':' + that.password : that.username;
                }
                that.origin = 'file:' !== that.protocol && d(that.protocol) && that.host ? that.protocol + '//' + that.host : 'null';
                that.href = that.toString();
            }
            g.prototype = {
                set: function (e, o, t) {
                    var that = this;
                    switch (e) {
                        case 'query':
                            if ('string' == typeof o && o.length) {
                                o = (t || r.parse)(o);
                            }
                            that[e] = o;
                            break;
                        case 'port':
                            that[e] = o;
                            s(o, that.protocol) ? o && (that.host = that.hostname + ':' + o) : ((that.host = that.hostname), (that[e] = ''));
                            break;
                        case 'hostname':
                            that[e] = o;
                            if (that.port) {
                                o += ':' + that.port;
                            }
                            that.host = o;
                            break;
                        case 'host':
                            that[e] = o;
                            c.test(o) ? ((o = o.split(':')), (that.port = o.pop()), (that.hostname = o.join(':'))) : ((that.hostname = o), (that.port = ''));
                            break;
                        case 'protocol':
                            that.protocol = o.toLowerCase();
                            that.slashes = !t;
                            break;
                        case 'pathname':
                        case 'hash':
                            if (o) {
                                var a = 'pathname' === e ? '/' : '#';
                                that[e] = o.charAt(0) !== a ? a + o : o;
                            } else {
                                that[e] = o;
                            }
                            break;
                        case 'username':
                        case 'password':
                            that[e] = encodeURIComponent(o);
                            break;
                        case 'auth':
                            var p = o.indexOf(':');
                            ~p
                                ? ((that.username = o.slice(0, p)),
                                  (that.username = encodeURIComponent(decodeURIComponent(that.username))),
                                  (that.password = o.slice(p + 1)),
                                  (that.password = encodeURIComponent(decodeURIComponent(that.password))))
                                : (that.username = encodeURIComponent(decodeURIComponent(o)));
                    }
                    for (var l = 0; l < h.length; l++) {
                        var i = h[l];
                        if (i[4]) {
                            that[i[1]] = that[i[1]].toLowerCase();
                        }
                    }
                    that.auth = that.password ? that.username + ':' + that.password : that.username;
                    that.origin = 'file:' !== that.protocol && d(that.protocol) && that.host ? that.protocol + '//' + that.host : 'null';
                    that.href = that.toString();
                    return that;
                },
                toString: function (e) {
                    (e && 'function' == typeof e) || (e = r.stringify);
                    var o;
                    var that = this;
                    var s = that.host;
                    var n = that.protocol;
                    if (n && ':' !== n.charAt(n.length - 1)) {
                        n += ':';
                    }
                    var a = n + ((that.protocol && that.slashes) || d(that.protocol) ? '//' : '');
                    that.username
                        ? ((a += that.username), that.password && (a += ':' + that.password), (a += '@'))
                        : that.password
                        ? ((a += ':' + that.password), (a += '@'))
                        : 'file:' !== that.protocol && d(that.protocol) && !s && '/' !== that.pathname && (a += '@');
                    if (':' === s[s.length - 1] || (c.test(that.hostname) && !that.port)) {
                        s += ':';
                    }
                    a += s + that.pathname;
                    if ((o = 'object' == typeof that.query ? e(that.query) : that.query)) {
                        a += '?' !== o.charAt(0) ? '?' + o : o;
                    }
                    if (that.hash) {
                        a += that.hash;
                    }
                    return a;
                }
            };
            g.extractProtocol = w;
            g.location = m;
            g.trimLeft = u;
            g.qs = r;
            o.exports = g;
        },
        req: function (e) {
            return o({}[e], e);
        },
        m: {
            exports: {},
            _tempexports: {}
        }
    }),
    o(1796697910415));
