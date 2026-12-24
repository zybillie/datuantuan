var _objectSpread2 = require('../../../@babel/runtime/w');
var _asyncToGenerator2 = require('../../../@babel/runtime/g');
var __wtu_urlparse = require('../../url-parse');
module.exports = (function () {
    var __MODS__ = {};
    var __DEFINE__ = function (t, e, i) {
        __MODS__[t] = {
            status: 0,
            func: e,
            req: i,
            m: {
                exports: {},
                _tempexports: {}
            }
        };
    };
    var __REQUIRE__ = function (t, e) {
        if (!__MODS__[t]) {
            return require(e);
        }
        if (!__MODS__[t].status) {
            var i = __MODS__[t].m;
            i._exports = i._tempexports;
            var n = Object.getOwnPropertyDescriptor(i, 'exports');
            if (n && n.configurable) {
                Object.defineProperty(i, 'exports', {
                    set: function (t) {
                        if ('object' == typeof t && t !== i._exports) {
                            i._exports.__proto__ = t.__proto__;
                            Object.keys(t).forEach(function (e) {
                                i._exports[e] = t[e];
                            });
                        }
                        i._tempexports = t;
                    },
                    get: function () {
                        return i._tempexports;
                    }
                });
            }
            __MODS__[t].status = 1;
            __MODS__[t].func(__MODS__[t].req, i, i.exports);
        }
        return __MODS__[t].m.exports;
    };
    __DEFINE__(
        1796697910412,
        function (require, module, exports) {
            Object.defineProperty(exports, '__esModule', {
                value: true
            });
            var UrlParse = __wtu_urlparse;
            var commonjsGlobal =
                'undefined' != typeof globalThis
                    ? globalThis
                    : 'undefined' != typeof window
                    ? window
                    : 'undefined' != typeof global
                    ? global
                    : 'undefined' != typeof self
                    ? self
                    : {};
            function getDefaultExportFromCjs(t) {
                return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, 'default') ? t.default : t;
            }
            function commonjsRequire(t) {
                throw new Error(
                    'Could not dynamically require "' +
                        t +
                        '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.'
                );
            }
            var eventemitter3_min = {
                exports: {}
            };
            var t;
            var e;
            t = eventemitter3_min;
            e = eventemitter3_min.exports;
            (function (i) {
                var n;
                'object' ==
                ((n = e),
                'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
                    ? typeof n
                    : n && 'function' == typeof Symbol && n.constructor === Symbol && n !== Symbol.prototype
                    ? 'symbol'
                    : typeof n)
                    ? (t.exports = i())
                    : (('undefined' != typeof window ? window : void 0 !== commonjsGlobal ? commonjsGlobal : 'undefined' != typeof self ? self : this).EventEmitter3 = i());
            })(function () {
                return (function t(e, i, n) {
                    function r(s, a) {
                        if (!i[s]) {
                            if (!e[s]) {
                                var u = 'function' == typeof commonjsRequire && commonjsRequire;
                                if (!a && u) {
                                    return u(s, true);
                                }
                                if (o) {
                                    return o(s, true);
                                }
                                var f = new Error("Cannot find module '" + s + "'");
                                throw ((f.code = 'MODULE_NOT_FOUND'), f);
                            }
                            var l = (i[s] = {
                                exports: {}
                            });
                            e[s][0].call(
                                l.exports,
                                function (t) {
                                    return r(e[s][1][t] || t);
                                },
                                l,
                                l.exports,
                                t,
                                e,
                                i,
                                n
                            );
                        }
                        return i[s].exports;
                    }
                    for (var o = 'function' == typeof commonjsRequire && commonjsRequire, s = 0; s < n.length; s++) {
                        r(n[s]);
                    }
                    return r;
                })(
                    {
                        1: [
                            function (t, e, i) {
                                var n = Object.prototype.hasOwnProperty;
                                var r = '~';
                                function o() {}
                                function s(t, e, i) {
                                    this.fn = t;
                                    this.context = e;
                                    this.once = i || false;
                                }
                                function a(t, e, i, n, o) {
                                    if ('function' != typeof i) {
                                        throw new TypeError('The listener must be a function');
                                    }
                                    var a = new s(i, n || t, o);
                                    var u = r ? r + e : e;
                                    t._events[u] ? (t._events[u].fn ? (t._events[u] = [t._events[u], a]) : t._events[u].push(a)) : ((t._events[u] = a), t._eventsCount++);
                                    return t;
                                }
                                function u(t, e) {
                                    0 == --t._eventsCount ? (t._events = new o()) : delete t._events[e];
                                }
                                function f() {
                                    this._events = new o();
                                    this._eventsCount = 0;
                                }
                                if (Object.create) {
                                    o.prototype = Object.create(null);
                                    new o().__proto__ || (r = false);
                                }
                                f.prototype.eventNames = function () {
                                    var t;
                                    var e;
                                    var i = [];
                                    if (0 === this._eventsCount) {
                                        return i;
                                    }
                                    for (e in (t = this._events)) {
                                        if (n.call(t, e)) {
                                            i.push(r ? e.slice(1) : e);
                                        }
                                    }
                                    return Object.getOwnPropertySymbols ? i.concat(Object.getOwnPropertySymbols(t)) : i;
                                };
                                f.prototype.listeners = function (t) {
                                    var e = r ? r + t : t;
                                    var i = this._events[e];
                                    if (!i) {
                                        return [];
                                    }
                                    if (i.fn) {
                                        return [i.fn];
                                    }
                                    for (var n = 0, o = i.length, s = new Array(o); n < o; n++) {
                                        s[n] = i[n].fn;
                                    }
                                    return s;
                                };
                                f.prototype.listenerCount = function (t) {
                                    var e = r ? r + t : t;
                                    var i = this._events[e];
                                    return i ? (i.fn ? 1 : i.length) : 0;
                                };
                                f.prototype.emit = function (t, e, i, n, o, s) {
                                    var a = r ? r + t : t;
                                    if (!this._events[a]) {
                                        return false;
                                    }
                                    var u;
                                    var f;
                                    var l = this._events[a];
                                    var c = arguments.length;
                                    if (l.fn) {
                                        switch ((l.once && this.removeListener(t, l.fn, void 0, true), c)) {
                                            case 1:
                                                l.fn.call(l.context);
                                                return true;
                                            case 2:
                                                l.fn.call(l.context, e);
                                                return true;
                                            case 3:
                                                l.fn.call(l.context, e, i);
                                                return true;
                                            case 4:
                                                l.fn.call(l.context, e, i, n);
                                                return true;
                                            case 5:
                                                l.fn.call(l.context, e, i, n, o);
                                                return true;
                                            case 6:
                                                l.fn.call(l.context, e, i, n, o, s);
                                                return true;
                                        }
                                        for (f = 1, u = new Array(c - 1); f < c; f++) {
                                            u[f - 1] = arguments[f];
                                        }
                                        l.fn.apply(l.context, u);
                                    } else {
                                        var h;
                                        var d = l.length;
                                        for (f = 0; f < d; f++) {
                                            switch ((l[f].once && this.removeListener(t, l[f].fn, void 0, true), c)) {
                                                case 1:
                                                    l[f].fn.call(l[f].context);
                                                    break;
                                                case 2:
                                                    l[f].fn.call(l[f].context, e);
                                                    break;
                                                case 3:
                                                    l[f].fn.call(l[f].context, e, i);
                                                    break;
                                                case 4:
                                                    l[f].fn.call(l[f].context, e, i, n);
                                                    break;
                                                default:
                                                    if (!u) {
                                                        for (h = 1, u = new Array(c - 1); h < c; h++) {
                                                            u[h - 1] = arguments[h];
                                                        }
                                                    }
                                                    l[f].fn.apply(l[f].context, u);
                                            }
                                        }
                                    }
                                    return true;
                                };
                                f.prototype.on = function (t, e, i) {
                                    return a(this, t, e, i, false);
                                };
                                f.prototype.once = function (t, e, i) {
                                    return a(this, t, e, i, true);
                                };
                                f.prototype.removeListener = function (t, e, i, n) {
                                    var o = r ? r + t : t;
                                    if (!this._events[o]) {
                                        return this;
                                    }
                                    if (!e) {
                                        u(this, o);
                                        return this;
                                    }
                                    var s = this._events[o];
                                    if (s.fn) {
                                        s.fn !== e || (n && !s.once) || (i && s.context !== i) || u(this, o);
                                    } else {
                                        for (var a = 0, f = [], l = s.length; a < l; a++) {
                                            if (s[a].fn !== e || (n && !s[a].once) || (i && s[a].context !== i)) {
                                                f.push(s[a]);
                                            }
                                        }
                                        f.length ? (this._events[o] = 1 === f.length ? f[0] : f) : u(this, o);
                                    }
                                    return this;
                                };
                                f.prototype.removeAllListeners = function (t) {
                                    var e;
                                    t ? ((e = r ? r + t : t), this._events[e] && u(this, e)) : ((this._events = new o()), (this._eventsCount = 0));
                                    return this;
                                };
                                f.prototype.off = f.prototype.removeListener;
                                f.prototype.addListener = f.prototype.on;
                                f.prefixed = r;
                                f.EventEmitter = f;
                                if (void 0 !== e) {
                                    e.exports = f;
                                }
                            },
                            {}
                        ]
                    },
                    {},
                    [1]
                )(1);
            });
            var eventemitter3_minExports = eventemitter3_min.exports;
            var EventEmitter = getDefaultExportFromCjs(eventemitter3_minExports);
            var protobuf_min = {
                exports: {}
            };
            var long_min = {
                exports: {}
            };
            if ('undefined' != typeof self) {
                self;
            }
            long_min.exports = (function (t) {
                function e(n) {
                    if (i[n]) {
                        return i[n].exports;
                    }
                    var r = (i[n] = {
                        i: n,
                        l: false,
                        exports: {}
                    });
                    t[n].call(r.exports, r, r.exports, e);
                    r.l = true;
                    return r.exports;
                }
                var i = {};
                e.m = t;
                e.c = i;
                e.d = function (t, i, n) {
                    e.o(t, i) ||
                        Object.defineProperty(t, i, {
                            configurable: false,
                            enumerable: true,
                            get: n
                        });
                };
                e.n = function (t) {
                    var i =
                        t && t.__esModule
                            ? function () {
                                  return t.default;
                              }
                            : function () {
                                  return t;
                              };
                    e.d(i, 'a', i);
                    return i;
                };
                e.o = function (t, e) {
                    return Object.prototype.hasOwnProperty.call(t, e);
                };
                e.p = '';
                return e((e.s = 0));
            })([
                function (t, e) {
                    function i(t, e, i) {
                        this.low = 0 | t;
                        this.high = 0 | e;
                        this.unsigned = !!i;
                    }
                    function n(t) {
                        return true === (t && t.__isLong__);
                    }
                    function r(t, e) {
                        var i;
                        var n;
                        var r;
                        return e
                            ? (r = 0 <= (t >>>= 0) && t < 256) && (n = c[t])
                                ? n
                                : ((i = s(t, (0 | t) < 0 ? -1 : 0, true)), r && (c[t] = i), i)
                            : (r = -128 <= (t |= 0) && t < 128) && (n = l[t])
                            ? n
                            : ((i = s(t, t < 0 ? -1 : 0, false)), r && (l[t] = i), i);
                    }
                    function o(t, e) {
                        if (isNaN(t)) {
                            return e ? b : y;
                        }
                        if (e) {
                            if (t < 0) {
                                return b;
                            }
                            if (t >= p) {
                                return S;
                            }
                        } else {
                            if (t <= -m) {
                                return k;
                            }
                            if (t + 1 >= m) {
                                return T;
                            }
                        }
                        return t < 0 ? o(-t, e).neg() : s(t % d | 0, (t / d) | 0, e);
                    }
                    function s(t, e, n) {
                        return new i(t, e, n);
                    }
                    function a(t, e, i) {
                        if (0 === t.length) {
                            throw Error('empty string');
                        }
                        if ('NaN' === t || 'Infinity' === t || '+Infinity' === t || '-Infinity' === t) {
                            return y;
                        }
                        'number' == typeof e ? ((i = e), (e = false)) : (e = !!e);
                        if ((i = i || 10) < 2 || 36 < i) {
                            throw RangeError('radix');
                        }
                        var n;
                        if ((n = t.indexOf('-')) > 0) {
                            throw Error('interior hyphen');
                        }
                        if (0 === n) {
                            return a(t.substring(1), e, i).neg();
                        }
                        for (var r = o(h(i, 8)), s = y, u = 0; u < t.length; u += 8) {
                            var f = Math.min(8, t.length - u);
                            var l = parseInt(t.substring(u, u + f), i);
                            if (f < 8) {
                                var c = o(h(i, f));
                                s = s.mul(c).add(o(l));
                            } else {
                                s = (s = s.mul(r)).add(o(l));
                            }
                        }
                        s.unsigned = e;
                        return s;
                    }
                    function u(t, e) {
                        return 'number' == typeof t ? o(t, e) : 'string' == typeof t ? a(t, e) : s(t.low, t.high, 'boolean' == typeof e ? e : t.unsigned);
                    }
                    t.exports = i;
                    var f = null;
                    try {
                        f = new WebAssembly.Instance(
                            new WebAssembly.Module(
                                new Uint8Array([
                                    0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11,
                                    7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114,
                                    101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173,
                                    66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32,
                                    1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0,
                                    173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126,
                                    32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1,
                                    1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11
                                ])
                            ),
                            {}
                        ).exports;
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                    }
                    i.prototype.__isLong__;
                    Object.defineProperty(i.prototype, '__isLong__', {
                        value: true
                    });
                    i.isLong = n;
                    var l = {};
                    var c = {};
                    i.fromInt = r;
                    i.fromNumber = o;
                    i.fromBits = s;
                    var h = Math.pow;
                    i.fromString = a;
                    i.fromValue = u;
                    var d = 4294967296;
                    var p = d * d;
                    var m = p / 2;
                    var g = r(16777216);
                    var y = r(0);
                    i.ZERO = y;
                    var b = r(0, true);
                    i.UZERO = b;
                    var v = r(1);
                    i.ONE = v;
                    var _ = r(1, true);
                    i.UONE = _;
                    var w = r(-1);
                    i.NEG_ONE = w;
                    var T = s(-1, 2147483647, false);
                    i.MAX_VALUE = T;
                    var S = s(-1, -1, true);
                    i.MAX_UNSIGNED_VALUE = S;
                    var k = s(0, -2147483648, false);
                    i.MIN_VALUE = k;
                    var A = i.prototype;
                    A.toInt = function () {
                        return this.unsigned ? this.low >>> 0 : this.low;
                    };
                    A.toNumber = function () {
                        return this.unsigned ? (this.high >>> 0) * d + (this.low >>> 0) : this.high * d + (this.low >>> 0);
                    };
                    A.toString = function (t) {
                        if ((t = t || 10) < 2 || 36 < t) {
                            throw RangeError('radix');
                        }
                        if (this.isZero()) {
                            return '0';
                        }
                        if (this.isNegative()) {
                            if (this.eq(k)) {
                                var e = o(t);
                                var i = this.div(e);
                                var n = i.mul(e).sub(this);
                                return i.toString(t) + n.toInt().toString(t);
                            }
                            return '-' + this.neg().toString(t);
                        }
                        for (var r = o(h(t, 6), this.unsigned), that = this, a = ''; ; ) {
                            var u = that.div(r);
                            var f = (that.sub(u.mul(r)).toInt() >>> 0).toString(t);
                            if ((that = u).isZero()) {
                                return f + a;
                            }
                            for (; f.length < 6; ) {
                                f = '0' + f;
                            }
                            a = '' + f + a;
                        }
                    };
                    A.getHighBits = function () {
                        return this.high;
                    };
                    A.getHighBitsUnsigned = function () {
                        return this.high >>> 0;
                    };
                    A.getLowBits = function () {
                        return this.low;
                    };
                    A.getLowBitsUnsigned = function () {
                        return this.low >>> 0;
                    };
                    A.getNumBitsAbs = function () {
                        if (this.isNegative()) {
                            return this.eq(k) ? 64 : this.neg().getNumBitsAbs();
                        }
                        for (var t = 0 != this.high ? this.high : this.low, e = 31; e > 0 && 0 == (t & (1 << e)); e--) {}
                        return 0 != this.high ? e + 33 : e + 1;
                    };
                    A.isZero = function () {
                        return 0 === this.high && 0 === this.low;
                    };
                    A.eqz = A.isZero;
                    A.isNegative = function () {
                        return !this.unsigned && this.high < 0;
                    };
                    A.isPositive = function () {
                        return this.unsigned || this.high >= 0;
                    };
                    A.isOdd = function () {
                        return 1 == (1 & this.low);
                    };
                    A.isEven = function () {
                        return 0 == (1 & this.low);
                    };
                    A.equals = function (t) {
                        n(t) || (t = u(t));
                        return (this.unsigned === t.unsigned || this.high >>> 31 != 1 || t.high >>> 31 != 1) && this.high === t.high && this.low === t.low;
                    };
                    A.eq = A.equals;
                    A.notEquals = function (t) {
                        return !this.eq(t);
                    };
                    A.neq = A.notEquals;
                    A.ne = A.notEquals;
                    A.lessThan = function (t) {
                        return this.comp(t) < 0;
                    };
                    A.lt = A.lessThan;
                    A.lessThanOrEqual = function (t) {
                        return this.comp(t) <= 0;
                    };
                    A.lte = A.lessThanOrEqual;
                    A.le = A.lessThanOrEqual;
                    A.greaterThan = function (t) {
                        return this.comp(t) > 0;
                    };
                    A.gt = A.greaterThan;
                    A.greaterThanOrEqual = function (t) {
                        return this.comp(t) >= 0;
                    };
                    A.gte = A.greaterThanOrEqual;
                    A.ge = A.greaterThanOrEqual;
                    A.compare = function (t) {
                        n(t) || (t = u(t));
                        if (this.eq(t)) {
                            return 0;
                        }
                        var e = this.isNegative();
                        var i = t.isNegative();
                        return e && !i
                            ? -1
                            : !e && i
                            ? 1
                            : this.unsigned
                            ? t.high >>> 0 > this.high >>> 0 || (t.high === this.high && t.low >>> 0 > this.low >>> 0)
                                ? -1
                                : 1
                            : this.sub(t).isNegative()
                            ? -1
                            : 1;
                    };
                    A.comp = A.compare;
                    A.negate = function () {
                        return !this.unsigned && this.eq(k) ? k : this.not().add(v);
                    };
                    A.neg = A.negate;
                    A.add = function (t) {
                        n(t) || (t = u(t));
                        var e = this.high >>> 16;
                        var i = 65535 & this.high;
                        var r = this.low >>> 16;
                        var o = 65535 & this.low;
                        var a = t.high >>> 16;
                        var f = 65535 & t.high;
                        var l = t.low >>> 16;
                        var c = 0;
                        var h = 0;
                        var d = 0;
                        var p = 0;
                        d += (p += o + (65535 & t.low)) >>> 16;
                        h += (d += r + l) >>> 16;
                        c += (h += i + f) >>> 16;
                        c += e + a;
                        return s(((d &= 65535) << 16) | (p &= 65535), ((c &= 65535) << 16) | (h &= 65535), this.unsigned);
                    };
                    A.subtract = function (t) {
                        n(t) || (t = u(t));
                        return this.add(t.neg());
                    };
                    A.sub = A.subtract;
                    A.multiply = function (t) {
                        if (this.isZero()) {
                            return y;
                        }
                        n(t) || (t = u(t));
                        if (f) {
                            return s(f.mul(this.low, this.high, t.low, t.high), f.get_high(), this.unsigned);
                        }
                        if (t.isZero()) {
                            return y;
                        }
                        if (this.eq(k)) {
                            return t.isOdd() ? k : y;
                        }
                        if (t.eq(k)) {
                            return this.isOdd() ? k : y;
                        }
                        if (this.isNegative()) {
                            return t.isNegative() ? this.neg().mul(t.neg()) : this.neg().mul(t).neg();
                        }
                        if (t.isNegative()) {
                            return this.mul(t.neg()).neg();
                        }
                        if (this.lt(g) && t.lt(g)) {
                            return o(this.toNumber() * t.toNumber(), this.unsigned);
                        }
                        var e = this.high >>> 16;
                        var i = 65535 & this.high;
                        var r = this.low >>> 16;
                        var a = 65535 & this.low;
                        var l = t.high >>> 16;
                        var c = 65535 & t.high;
                        var h = t.low >>> 16;
                        var d = 65535 & t.low;
                        var p = 0;
                        var m = 0;
                        var b = 0;
                        var v = 0;
                        b += (v += a * d) >>> 16;
                        m += (b += r * d) >>> 16;
                        b &= 65535;
                        m += (b += a * h) >>> 16;
                        p += (m += i * d) >>> 16;
                        m &= 65535;
                        p += (m += r * h) >>> 16;
                        m &= 65535;
                        p += (m += a * c) >>> 16;
                        p += e * d + i * h + r * c + a * l;
                        return s(((b &= 65535) << 16) | (v &= 65535), ((p &= 65535) << 16) | (m &= 65535), this.unsigned);
                    };
                    A.mul = A.multiply;
                    A.divide = function (t) {
                        n(t) || (t = u(t));
                        if (t.isZero()) {
                            throw Error('division by zero');
                        }
                        if (f) {
                            return this.unsigned || -2147483648 !== this.high || -1 !== t.low || -1 !== t.high
                                ? s((this.unsigned ? f.div_u : f.div_s)(this.low, this.high, t.low, t.high), f.get_high(), this.unsigned)
                                : this;
                        }
                        if (this.isZero()) {
                            return this.unsigned ? b : y;
                        }
                        var e;
                        var i;
                        var r;
                        if (this.unsigned) {
                            t.unsigned || (t = t.toUnsigned());
                            if (t.gt(this)) {
                                return b;
                            }
                            if (t.gt(this.shru(1))) {
                                return _;
                            }
                            r = b;
                        } else {
                            if (this.eq(k)) {
                                return t.eq(v) || t.eq(w)
                                    ? k
                                    : t.eq(k)
                                    ? v
                                    : (e = this.shr(1).div(t).shl(1)).eq(y)
                                    ? t.isNegative()
                                        ? v
                                        : w
                                    : ((i = this.sub(t.mul(e))), (r = e.add(i.div(t))));
                            }
                            if (t.eq(k)) {
                                return this.unsigned ? b : y;
                            }
                            if (this.isNegative()) {
                                return t.isNegative() ? this.neg().div(t.neg()) : this.neg().div(t).neg();
                            }
                            if (t.isNegative()) {
                                return this.div(t.neg()).neg();
                            }
                            r = y;
                        }
                        for (i = this; i.gte(t); ) {
                            e = Math.max(1, Math.floor(i.toNumber() / t.toNumber()));
                            for (var a = Math.ceil(Math.log(e) / Math.LN2), l = a <= 48 ? 1 : h(2, a - 48), c = o(e), d = c.mul(t); d.isNegative() || d.gt(i); ) {
                                d = (c = o((e -= l), this.unsigned)).mul(t);
                            }
                            if (c.isZero()) {
                                c = v;
                            }
                            r = r.add(c);
                            i = i.sub(d);
                        }
                        return r;
                    };
                    A.div = A.divide;
                    A.modulo = function (t) {
                        n(t) || (t = u(t));
                        return f ? s((this.unsigned ? f.rem_u : f.rem_s)(this.low, this.high, t.low, t.high), f.get_high(), this.unsigned) : this.sub(this.div(t).mul(t));
                    };
                    A.mod = A.modulo;
                    A.rem = A.modulo;
                    A.not = function () {
                        return s(~this.low, ~this.high, this.unsigned);
                    };
                    A.and = function (t) {
                        n(t) || (t = u(t));
                        return s(this.low & t.low, this.high & t.high, this.unsigned);
                    };
                    A.or = function (t) {
                        n(t) || (t = u(t));
                        return s(this.low | t.low, this.high | t.high, this.unsigned);
                    };
                    A.xor = function (t) {
                        n(t) || (t = u(t));
                        return s(this.low ^ t.low, this.high ^ t.high, this.unsigned);
                    };
                    A.shiftLeft = function (t) {
                        if (n(t)) {
                            t = t.toInt();
                        }
                        return 0 == (t &= 63)
                            ? this
                            : t < 32
                            ? s(this.low << t, (this.high << t) | (this.low >>> (32 - t)), this.unsigned)
                            : s(0, this.low << (t - 32), this.unsigned);
                    };
                    A.shl = A.shiftLeft;
                    A.shiftRight = function (t) {
                        if (n(t)) {
                            t = t.toInt();
                        }
                        return 0 == (t &= 63)
                            ? this
                            : t < 32
                            ? s((this.low >>> t) | (this.high << (32 - t)), this.high >> t, this.unsigned)
                            : s(this.high >> (t - 32), this.high >= 0 ? 0 : -1, this.unsigned);
                    };
                    A.shr = A.shiftRight;
                    A.shiftRightUnsigned = function (t) {
                        if (n(t)) {
                            t = t.toInt();
                        }
                        if (0 == (t &= 63)) {
                            return this;
                        }
                        var e = this.high;
                        return t < 32 ? s((this.low >>> t) | (e << (32 - t)), e >>> t, this.unsigned) : s(32 === t ? e : e >>> (t - 32), 0, this.unsigned);
                    };
                    A.shru = A.shiftRightUnsigned;
                    A.shr_u = A.shiftRightUnsigned;
                    A.toSigned = function () {
                        return this.unsigned ? s(this.low, this.high, false) : this;
                    };
                    A.toUnsigned = function () {
                        return this.unsigned ? this : s(this.low, this.high, true);
                    };
                    A.toBytes = function (t) {
                        return t ? this.toBytesLE() : this.toBytesBE();
                    };
                    A.toBytesLE = function () {
                        var t = this.high;
                        var e = this.low;
                        return [255 & e, (e >>> 8) & 255, (e >>> 16) & 255, e >>> 24, 255 & t, (t >>> 8) & 255, (t >>> 16) & 255, t >>> 24];
                    };
                    A.toBytesBE = function () {
                        var t = this.high;
                        var e = this.low;
                        return [t >>> 24, (t >>> 16) & 255, (t >>> 8) & 255, 255 & t, e >>> 24, (e >>> 16) & 255, (e >>> 8) & 255, 255 & e];
                    };
                    i.fromBytes = function (t, e, n) {
                        return n ? i.fromBytesLE(t, e) : i.fromBytesBE(t, e);
                    };
                    i.fromBytesLE = function (t, e) {
                        return new i(t[0] | (t[1] << 8) | (t[2] << 16) | (t[3] << 24), t[4] | (t[5] << 8) | (t[6] << 16) | (t[7] << 24), e);
                    };
                    i.fromBytesBE = function (t, e) {
                        return new i((t[4] << 24) | (t[5] << 16) | (t[6] << 8) | t[7], (t[0] << 24) | (t[1] << 16) | (t[2] << 8) | t[3], e);
                    };
                }
            ]);
            protobuf_min.exports;
            (function (module) {
                function _typeof(t) {
                    return 'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
                        ? typeof t
                        : t && 'function' == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype
                        ? 'symbol'
                        : typeof t;
                }
                !(function (b) {
                    var r;
                    var u;
                    var t;
                    var n;
                    r = {
                        1: [
                            function (t, e) {
                                e.exports = function (t, e) {
                                    for (var i = Array(arguments.length - 1), n = 0, r = 2, o = true; r < arguments.length; ) {
                                        i[n++] = arguments[r++];
                                    }
                                    return new Promise(function (r, s) {
                                        i[n] = function (t) {
                                            if (o) {
                                                o = false;
                                                if (t) {
                                                    s(t);
                                                } else {
                                                    for (var e = Array(arguments.length - 1), i = 0; i < e.length; ) {
                                                        e[i++] = arguments[i];
                                                    }
                                                    r.apply(null, e);
                                                }
                                            }
                                        };
                                        try {
                                            t.apply(e || null, i);
                                        } catch (t) {
                                            console.log('CatchClause', t);
                                            console.log('CatchClause', t);
                                            if (o) {
                                                o = false;
                                                s(t);
                                            }
                                        }
                                    });
                                };
                            },
                            {}
                        ],
                        2: [
                            function (t, e, i) {
                                var n = i;
                                n.length = function (t) {
                                    var e = t.length;
                                    if (!e) {
                                        return 0;
                                    }
                                    for (var i = 0; 1 < --e % 4 && '=' === t.charAt(e); ) {
                                        ++i;
                                    }
                                    return Math.ceil(3 * t.length) / 4 - i;
                                };
                                for (var r = Array(64), o = Array(123), s = 0; s < 64; ) {
                                    o[(r[s] = s < 26 ? s + 65 : s < 52 ? s + 71 : s < 62 ? s - 4 : (s - 59) | 43)] = s++;
                                }
                                n.encode = function (t, e, i) {
                                    for (var n, o = null, s = [], a = 0, u = 0; e < i; ) {
                                        var f = t[e++];
                                        switch (u) {
                                            case 0:
                                                s[a++] = r[f >> 2];
                                                n = (3 & f) << 4;
                                                u = 1;
                                                break;
                                            case 1:
                                                s[a++] = r[n | (f >> 4)];
                                                n = (15 & f) << 2;
                                                u = 2;
                                                break;
                                            case 2:
                                                s[a++] = r[n | (f >> 6)];
                                                s[a++] = r[63 & f];
                                                u = 0;
                                        }
                                        if (8191 < a) {
                                            (o || (o = [])).push(String.fromCharCode.apply(String, s));
                                            a = 0;
                                        }
                                    }
                                    if (u) {
                                        s[a++] = r[n];
                                        s[a++] = 61;
                                        if (1 === u) {
                                            s[a++] = 61;
                                        }
                                    }
                                    return o ? (a && o.push(String.fromCharCode.apply(String, s.slice(0, a))), o.join('')) : String.fromCharCode.apply(String, s.slice(0, a));
                                };
                                var a = 'invalid encoding';
                                n.decode = function (t, e, i) {
                                    for (var n, r = i, s = 0, u = 0; u < t.length; ) {
                                        var f = t.charCodeAt(u++);
                                        if (61 === f && 1 < s) {
                                            break;
                                        }
                                        if ((f = o[f]) === b) {
                                            throw Error(a);
                                        }
                                        switch (s) {
                                            case 0:
                                                n = f;
                                                s = 1;
                                                break;
                                            case 1:
                                                e[i++] = (n << 2) | ((48 & f) >> 4);
                                                n = f;
                                                s = 2;
                                                break;
                                            case 2:
                                                e[i++] = ((15 & n) << 4) | ((60 & f) >> 2);
                                                n = f;
                                                s = 3;
                                                break;
                                            case 3:
                                                e[i++] = ((3 & n) << 6) | f;
                                                s = 0;
                                        }
                                    }
                                    if (1 === s) {
                                        throw Error(a);
                                    }
                                    return i - r;
                                };
                                n.test = function (t) {
                                    return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(t);
                                };
                            },
                            {}
                        ],
                        3: [
                            function (t, e) {
                                function i() {
                                    this.t = {};
                                }
                                (e.exports = i).prototype.on = function (t, e, i) {
                                    (this.t[t] || (this.t[t] = [])).push({
                                        fn: e,
                                        ctx: i || this
                                    });
                                    return this;
                                };
                                i.prototype.off = function (t, e) {
                                    if (t === b) this.t = {};
                                    else if (e === b) {
                                        this.t[t] = [];
                                    } else {
                                        for (var i = this.t[t], n = 0; n < i.length; ) {
                                            i[n].fn === e ? i.splice(n, 1) : ++n;
                                        }
                                    }
                                    return this;
                                };
                                i.prototype.emit = function (t) {
                                    var e = this.t[t];
                                    if (e) {
                                        for (var i = [], n = 1; n < arguments.length; ) {
                                            i.push(arguments[n++]);
                                        }
                                        for (n = 0; n < e.length; ) {
                                            e[n].fn.apply(e[n++].ctx, i);
                                        }
                                    }
                                    return this;
                                };
                            },
                            {}
                        ],
                        4: [
                            function (t, e) {
                                function i(t) {
                                    'undefined' != typeof Float32Array
                                        ? (function () {
                                              var e = new Float32Array([-0]);
                                              var i = new Uint8Array(e.buffer);
                                              var n = 128 === i[3];
                                              function r(t, n, r) {
                                                  e[0] = t;
                                                  n[r] = i[0];
                                                  n[r + 1] = i[1];
                                                  n[r + 2] = i[2];
                                                  n[r + 3] = i[3];
                                              }
                                              function o(t, n, r) {
                                                  e[0] = t;
                                                  n[r] = i[3];
                                                  n[r + 1] = i[2];
                                                  n[r + 2] = i[1];
                                                  n[r + 3] = i[0];
                                              }
                                              function s(t, n) {
                                                  i[0] = t[n];
                                                  i[1] = t[n + 1];
                                                  i[2] = t[n + 2];
                                                  i[3] = t[n + 3];
                                                  return e[0];
                                              }
                                              function a(t, n) {
                                                  i[3] = t[n];
                                                  i[2] = t[n + 1];
                                                  i[1] = t[n + 2];
                                                  i[0] = t[n + 3];
                                                  return e[0];
                                              }
                                              t.writeFloatLE = n ? r : o;
                                              t.writeFloatBE = n ? o : r;
                                              t.readFloatLE = n ? s : a;
                                              t.readFloatBE = n ? a : s;
                                          })()
                                        : (function () {
                                              function e(t, e, i, n) {
                                                  var r = e < 0 ? 1 : 0;
                                                  if (r) {
                                                      e = -e;
                                                  }
                                                  if (0 === e) t(0 < 1 / e ? 0 : 2147483648, i, n);
                                                  else if (isNaN(e)) t(2143289344, i, n);
                                                  else if (3.4028234663852886e38 < e) t(((r << 31) | 2139095040) >>> 0, i, n);
                                                  else if (e < 1.1754943508222875e-38) {
                                                      t(((r << 31) | Math.round(e / 1.401298464324817e-45)) >>> 0, i, n);
                                                  } else {
                                                      var o = Math.floor(Math.log(e) / Math.LN2);
                                                      t(((r << 31) | ((o + 127) << 23) | (8388607 & Math.round(e * Math.pow(2, -o) * 8388608))) >>> 0, i, n);
                                                  }
                                              }
                                              function i(t, e, i) {
                                                  var n = t(e, i);
                                                  var r = 2 * (n >> 31) + 1;
                                                  var o = (n >>> 23) & 255;
                                                  var s = 8388607 & n;
                                                  return 255 === o ? (s ? NaN : r * (1 / 0)) : 0 === o ? 1.401298464324817e-45 * r * s : r * Math.pow(2, o - 150) * (s + 8388608);
                                              }
                                              t.writeFloatLE = e.bind(null, n);
                                              t.writeFloatBE = e.bind(null, r);
                                              t.readFloatLE = i.bind(null, o);
                                              t.readFloatBE = i.bind(null, s);
                                          })();
                                    'undefined' != typeof Float64Array
                                        ? (function () {
                                              var e = new Float64Array([-0]);
                                              var i = new Uint8Array(e.buffer);
                                              var n = 128 === i[7];
                                              function r(t, n, r) {
                                                  e[0] = t;
                                                  n[r] = i[0];
                                                  n[r + 1] = i[1];
                                                  n[r + 2] = i[2];
                                                  n[r + 3] = i[3];
                                                  n[r + 4] = i[4];
                                                  n[r + 5] = i[5];
                                                  n[r + 6] = i[6];
                                                  n[r + 7] = i[7];
                                              }
                                              function o(t, n, r) {
                                                  e[0] = t;
                                                  n[r] = i[7];
                                                  n[r + 1] = i[6];
                                                  n[r + 2] = i[5];
                                                  n[r + 3] = i[4];
                                                  n[r + 4] = i[3];
                                                  n[r + 5] = i[2];
                                                  n[r + 6] = i[1];
                                                  n[r + 7] = i[0];
                                              }
                                              function s(t, n) {
                                                  i[0] = t[n];
                                                  i[1] = t[n + 1];
                                                  i[2] = t[n + 2];
                                                  i[3] = t[n + 3];
                                                  i[4] = t[n + 4];
                                                  i[5] = t[n + 5];
                                                  i[6] = t[n + 6];
                                                  i[7] = t[n + 7];
                                                  return e[0];
                                              }
                                              function a(t, n) {
                                                  i[7] = t[n];
                                                  i[6] = t[n + 1];
                                                  i[5] = t[n + 2];
                                                  i[4] = t[n + 3];
                                                  i[3] = t[n + 4];
                                                  i[2] = t[n + 5];
                                                  i[1] = t[n + 6];
                                                  i[0] = t[n + 7];
                                                  return e[0];
                                              }
                                              t.writeDoubleLE = n ? r : o;
                                              t.writeDoubleBE = n ? o : r;
                                              t.readDoubleLE = n ? s : a;
                                              t.readDoubleBE = n ? a : s;
                                          })()
                                        : (function () {
                                              function e(t, e, i, n, r, o) {
                                                  var s = n < 0 ? 1 : 0;
                                                  if (s) {
                                                      n = -n;
                                                  }
                                                  if (0 === n) {
                                                      t(0, r, o + e);
                                                      t(0 < 1 / n ? 0 : 2147483648, r, o + i);
                                                  } else if (isNaN(n)) {
                                                      t(0, r, o + e);
                                                      t(2146959360, r, o + i);
                                                  } else if (1.7976931348623157e308 < n) {
                                                      t(0, r, o + e);
                                                      t(((s << 31) | 2146435072) >>> 0, r, o + i);
                                                  } else {
                                                      var a;
                                                      if (n < 2.2250738585072014e-308) {
                                                          t((a = n / 5e-324) >>> 0, r, o + e);
                                                          t(((s << 31) | (a / 4294967296)) >>> 0, r, o + i);
                                                      } else {
                                                          var u = Math.floor(Math.log(n) / Math.LN2);
                                                          if (1024 === u) {
                                                              u = 1023;
                                                          }
                                                          t((4503599627370496 * (a = n * Math.pow(2, -u))) >>> 0, r, o + e);
                                                          t(((s << 31) | ((u + 1023) << 20) | ((1048576 * a) & 1048575)) >>> 0, r, o + i);
                                                      }
                                                  }
                                              }
                                              function i(t, e, i, n, r) {
                                                  var o = t(n, r + e);
                                                  var s = t(n, r + i);
                                                  var a = 2 * (s >> 31) + 1;
                                                  var u = (s >>> 20) & 2047;
                                                  var f = 4294967296 * (1048575 & s) + o;
                                                  return 2047 === u ? (f ? NaN : a * (1 / 0)) : 0 === u ? 5e-324 * a * f : a * Math.pow(2, u - 1075) * (f + 4503599627370496);
                                              }
                                              t.writeDoubleLE = e.bind(null, n, 0, 4);
                                              t.writeDoubleBE = e.bind(null, r, 4, 0);
                                              t.readDoubleLE = i.bind(null, o, 0, 4);
                                              t.readDoubleBE = i.bind(null, s, 4, 0);
                                          })();
                                    return t;
                                }
                                function n(t, e, i) {
                                    e[i] = 255 & t;
                                    e[i + 1] = (t >>> 8) & 255;
                                    e[i + 2] = (t >>> 16) & 255;
                                    e[i + 3] = t >>> 24;
                                }
                                function r(t, e, i) {
                                    e[i] = t >>> 24;
                                    e[i + 1] = (t >>> 16) & 255;
                                    e[i + 2] = (t >>> 8) & 255;
                                    e[i + 3] = 255 & t;
                                }
                                function o(t, e) {
                                    return (t[e] | (t[e + 1] << 8) | (t[e + 2] << 16) | (t[e + 3] << 24)) >>> 0;
                                }
                                function s(t, e) {
                                    return ((t[e] << 24) | (t[e + 1] << 16) | (t[e + 2] << 8) | t[e + 3]) >>> 0;
                                }
                                e.exports = i(i);
                            },
                            {}
                        ],
                        5: [
                            function (t, n, i) {
                                function r(t) {
                                    try {
                                        var n = eval('require')(t);
                                        if (n && (n.length || Object.keys(n).length)) {
                                            return n;
                                        }
                                    } catch (t) {
                                        console.log('CatchClause', t);
                                        console.log('CatchClause', t);
                                    }
                                    return null;
                                }
                                n.exports = r;
                            },
                            {}
                        ],
                        6: [
                            function (t, e) {
                                e.exports = function (t, e, i) {
                                    var n = i || 8192;
                                    var r = n >>> 1;
                                    var o = null;
                                    var s = n;
                                    return function (i) {
                                        if (i < 1 || r < i) {
                                            return t(i);
                                        }
                                        if (n < s + i) {
                                            o = t(n);
                                            s = 0;
                                        }
                                        var a = e.call(o, s, (s += i));
                                        if (7 & s) {
                                            s = 1 + (7 | s);
                                        }
                                        return a;
                                    };
                                };
                            },
                            {}
                        ],
                        7: [
                            function (t, e, i) {
                                var n = i;
                                n.length = function (t) {
                                    for (var e = 0, i = 0, n = 0; n < t.length; ++n) {
                                        (i = t.charCodeAt(n)) < 128
                                            ? (e += 1)
                                            : i < 2048
                                            ? (e += 2)
                                            : 55296 == (64512 & i) && 56320 == (64512 & t.charCodeAt(n + 1))
                                            ? (++n, (e += 4))
                                            : (e += 3);
                                    }
                                    return e;
                                };
                                n.read = function (t, e, i) {
                                    if (i - e < 1) {
                                        return '';
                                    }
                                    for (var n, r = null, o = [], s = 0; e < i; ) {
                                        (n = t[e++]) < 128
                                            ? (o[s++] = n)
                                            : 191 < n && n < 224
                                            ? (o[s++] = ((31 & n) << 6) | (63 & t[e++]))
                                            : 239 < n && n < 365
                                            ? ((n = (((7 & n) << 18) | ((63 & t[e++]) << 12) | ((63 & t[e++]) << 6) | (63 & t[e++])) - 65536),
                                              (o[s++] = 55296 + (n >> 10)),
                                              (o[s++] = 56320 + (1023 & n)))
                                            : (o[s++] = ((15 & n) << 12) | ((63 & t[e++]) << 6) | (63 & t[e++]));
                                        if (8191 < s) {
                                            (r || (r = [])).push(String.fromCharCode.apply(String, o));
                                            s = 0;
                                        }
                                    }
                                    return r ? (s && r.push(String.fromCharCode.apply(String, o.slice(0, s))), r.join('')) : String.fromCharCode.apply(String, o.slice(0, s));
                                };
                                n.write = function (t, e, i) {
                                    for (var n, r, o = i, s = 0; s < t.length; ++s) {
                                        (n = t.charCodeAt(s)) < 128
                                            ? (e[i++] = n)
                                            : (n < 2048
                                                  ? (e[i++] = (n >> 6) | 192)
                                                  : (55296 == (64512 & n) && 56320 == (64512 & (r = t.charCodeAt(s + 1)))
                                                        ? ((n = 65536 + ((1023 & n) << 10) + (1023 & r)), ++s, (e[i++] = (n >> 18) | 240), (e[i++] = ((n >> 12) & 63) | 128))
                                                        : (e[i++] = (n >> 12) | 224),
                                                    (e[i++] = ((n >> 6) & 63) | 128)),
                                              (e[i++] = (63 & n) | 128));
                                    }
                                    return i - o;
                                };
                            },
                            {}
                        ],
                        8: [
                            function (t, e, i) {
                                var n = i;
                                function r() {
                                    n.Reader.n(n.BufferReader);
                                    n.util.n();
                                }
                                n.build = 'minimal';
                                n.Writer = t(16);
                                n.BufferWriter = t(17);
                                n.Reader = t(9);
                                n.BufferReader = t(10);
                                n.util = t(15);
                                n.rpc = t(12);
                                n.roots = t(11);
                                n.configure = r;
                                n.Writer.n(n.BufferWriter);
                                r();
                            },
                            {
                                10: 10,
                                11: 11,
                                12: 12,
                                15: 15,
                                16: 16,
                                17: 17,
                                9: 9
                            }
                        ],
                        9: [
                            function (t, e) {
                                e.exports = a;
                                var i;
                                var n = t(15);
                                var r = n.LongBits;
                                var o = n.utf8;
                                function s(t, e) {
                                    return RangeError('index out of range: ' + t.pos + ' + ' + (e || 1) + ' > ' + t.len);
                                }
                                function a(t) {
                                    this.buf = t;
                                    this.pos = 0;
                                    this.len = t.length;
                                }
                                var u;
                                var f =
                                    'undefined' != typeof Uint8Array
                                        ? function (t) {
                                              if (t instanceof Uint8Array || Array.isArray(t)) {
                                                  return new a(t);
                                              }
                                              throw Error('illegal buffer');
                                          }
                                        : function (t) {
                                              if (Array.isArray(t)) {
                                                  return new a(t);
                                              }
                                              throw Error('illegal buffer');
                                          };
                                function l() {
                                    var t = new r(0, 0);
                                    var e = 0;
                                    if (!(4 < this.len - this.pos)) {
                                        for (; e < 3; ++e) {
                                            if (this.pos >= this.len) {
                                                throw s(this);
                                            }
                                            t.lo = (t.lo | ((127 & this.buf[this.pos]) << (7 * e))) >>> 0;
                                            if (this.buf[this.pos++] < 128) {
                                                return t;
                                            }
                                        }
                                        t.lo = (t.lo | ((127 & this.buf[this.pos++]) << (7 * e))) >>> 0;
                                        return t;
                                    }
                                    for (; e < 4; ++e) {
                                        t.lo = (t.lo | ((127 & this.buf[this.pos]) << (7 * e))) >>> 0;
                                        if (this.buf[this.pos++] < 128) {
                                            return t;
                                        }
                                    }
                                    t.lo = (t.lo | ((127 & this.buf[this.pos]) << 28)) >>> 0;
                                    t.hi = (t.hi | ((127 & this.buf[this.pos]) >> 4)) >>> 0;
                                    if (this.buf[this.pos++] < 128) {
                                        return t;
                                    }
                                    e = 0;
                                    if (4 < this.len - this.pos) {
                                        for (; e < 5; ++e) {
                                            t.hi = (t.hi | ((127 & this.buf[this.pos]) << (7 * e + 3))) >>> 0;
                                            if (this.buf[this.pos++] < 128) {
                                                return t;
                                            }
                                        }
                                    } else {
                                        for (; e < 5; ++e) {
                                            if (this.pos >= this.len) {
                                                throw s(this);
                                            }
                                            t.hi = (t.hi | ((127 & this.buf[this.pos]) << (7 * e + 3))) >>> 0;
                                            if (this.buf[this.pos++] < 128) {
                                                return t;
                                            }
                                        }
                                    }
                                    throw Error('invalid varint encoding');
                                }
                                function c(t, e) {
                                    return (t[e - 4] | (t[e - 3] << 8) | (t[e - 2] << 16) | (t[e - 1] << 24)) >>> 0;
                                }
                                function h() {
                                    if (this.pos + 8 > this.len) {
                                        throw s(this, 8);
                                    }
                                    return new r(c(this.buf, (this.pos += 4)), c(this.buf, (this.pos += 4)));
                                }
                                a.create = n.Buffer
                                    ? function (t) {
                                          return (a.create = function (t) {
                                              return n.Buffer.isBuffer(t) ? new i(t) : f(t);
                                          })(t);
                                      }
                                    : f;
                                a.prototype.i = n.Array.prototype.subarray || n.Array.prototype.slice;
                                a.prototype.uint32 =
                                    ((u = 4294967295),
                                    function () {
                                        u = (127 & this.buf[this.pos]) >>> 0;
                                        if (this.buf[this.pos++] < 128) {
                                            return u;
                                        }
                                        u = (u | ((127 & this.buf[this.pos]) << 7)) >>> 0;
                                        if (this.buf[this.pos++] < 128) {
                                            return u;
                                        }
                                        u = (u | ((127 & this.buf[this.pos]) << 14)) >>> 0;
                                        if (this.buf[this.pos++] < 128) {
                                            return u;
                                        }
                                        u = (u | ((127 & this.buf[this.pos]) << 21)) >>> 0;
                                        if (this.buf[this.pos++] < 128) {
                                            return u;
                                        }
                                        u = (u | ((15 & this.buf[this.pos]) << 28)) >>> 0;
                                        if (this.buf[this.pos++] < 128) {
                                            return u;
                                        }
                                        if ((this.pos += 5) > this.len) {
                                            throw ((this.pos = this.len), s(this, 10));
                                        }
                                        return u;
                                    });
                                a.prototype.int32 = function () {
                                    return 0 | this.uint32();
                                };
                                a.prototype.sint32 = function () {
                                    var t = this.uint32();
                                    return ((t >>> 1) ^ -(1 & t)) | 0;
                                };
                                a.prototype.bool = function () {
                                    return 0 !== this.uint32();
                                };
                                a.prototype.fixed32 = function () {
                                    if (this.pos + 4 > this.len) {
                                        throw s(this, 4);
                                    }
                                    return c(this.buf, (this.pos += 4));
                                };
                                a.prototype.sfixed32 = function () {
                                    if (this.pos + 4 > this.len) {
                                        throw s(this, 4);
                                    }
                                    return 0 | c(this.buf, (this.pos += 4));
                                };
                                a.prototype.float = function () {
                                    if (this.pos + 4 > this.len) {
                                        throw s(this, 4);
                                    }
                                    var t = n.float.readFloatLE(this.buf, this.pos);
                                    this.pos += 4;
                                    return t;
                                };
                                a.prototype.double = function () {
                                    if (this.pos + 8 > this.len) {
                                        throw s(this, 4);
                                    }
                                    var t = n.float.readDoubleLE(this.buf, this.pos);
                                    this.pos += 8;
                                    return t;
                                };
                                a.prototype.bytes = function () {
                                    var t = this.uint32();
                                    var e = this.pos;
                                    var i = this.pos + t;
                                    if (i > this.len) {
                                        throw s(this, t);
                                    }
                                    this.pos += t;
                                    return Array.isArray(this.buf) ? this.buf.slice(e, i) : e === i ? new this.buf.constructor(0) : this.i.call(this.buf, e, i);
                                };
                                a.prototype.string = function () {
                                    var t = this.bytes();
                                    return o.read(t, 0, t.length);
                                };
                                a.prototype.skip = function (t) {
                                    if ('number' == typeof t) {
                                        if (this.pos + t > this.len) {
                                            throw s(this, t);
                                        }
                                        this.pos += t;
                                    } else {
                                        do {
                                            if (this.pos >= this.len) {
                                                throw s(this);
                                            }
                                        } while (128 & this.buf[this.pos++]);
                                    }
                                    return this;
                                };
                                a.prototype.skipType = function (t) {
                                    switch (t) {
                                        case 0:
                                            this.skip();
                                            break;
                                        case 1:
                                            this.skip(8);
                                            break;
                                        case 2:
                                            this.skip(this.uint32());
                                            break;
                                        case 3:
                                            for (; 4 != (t = 7 & this.uint32()); ) {
                                                this.skipType(t);
                                            }
                                            break;
                                        case 5:
                                            this.skip(4);
                                            break;
                                        default:
                                            throw Error('invalid wire type ' + t + ' at offset ' + this.pos);
                                    }
                                    return this;
                                };
                                a.n = function (t) {
                                    i = t;
                                    var e = n.Long ? 'toLong' : 'toNumber';
                                    n.merge(a.prototype, {
                                        int64: function () {
                                            return l.call(this)[e](false);
                                        },
                                        uint64: function () {
                                            return l.call(this)[e](true);
                                        },
                                        sint64: function () {
                                            return l.call(this).zzDecode()[e](false);
                                        },
                                        fixed64: function () {
                                            return h.call(this)[e](true);
                                        },
                                        sfixed64: function () {
                                            return h.call(this)[e](false);
                                        }
                                    });
                                };
                            },
                            {
                                15: 15
                            }
                        ],
                        10: [
                            function (t, e) {
                                e.exports = r;
                                var i = t(9);
                                (r.prototype = Object.create(i.prototype)).constructor = r;
                                var n = t(15);
                                function r(t) {
                                    i.call(this, t);
                                }
                                if (n.Buffer) {
                                    r.prototype.i = n.Buffer.prototype.slice;
                                }
                                r.prototype.string = function () {
                                    var t = this.uint32();
                                    return this.buf.utf8Slice(this.pos, (this.pos = Math.min(this.pos + t, this.len)));
                                };
                            },
                            {
                                15: 15,
                                9: 9
                            }
                        ],
                        11: [
                            function (t, e) {
                                e.exports = {};
                            },
                            {}
                        ],
                        12: [
                            function (t, e, i) {
                                i.Service = t(13);
                            },
                            {
                                13: 13
                            }
                        ],
                        13: [
                            function (t, e) {
                                e.exports = n;
                                var i = t(15);
                                function n(t, e, n) {
                                    if ('function' != typeof t) {
                                        throw TypeError('rpcImpl must be a function');
                                    }
                                    i.EventEmitter.call(this);
                                    this.rpcImpl = t;
                                    this.requestDelimited = !!e;
                                    this.responseDelimited = !!n;
                                }
                                ((n.prototype = Object.create(i.EventEmitter.prototype)).constructor = n).prototype.rpcCall = function t(e, n, r, o, s) {
                                    if (!o) {
                                        throw TypeError('request must be specified');
                                    }
                                    var that = this;
                                    if (!s) {
                                        return i.asPromise(t, that, e, n, r, o);
                                    }
                                    if (!that.rpcImpl) {
                                        setTimeout(function () {
                                            s(Error('already ended'));
                                        }, 0);
                                        return b;
                                    }
                                    try {
                                        return that.rpcImpl(e, n[that.requestDelimited ? 'encodeDelimited' : 'encode'](o).finish(), function (t, i) {
                                            if (t) {
                                                that.emit('error', t, e);
                                                return s(t);
                                            }
                                            if (null === i) {
                                                that.end(true);
                                                return b;
                                            }
                                            if (!(i instanceof r)) {
                                                try {
                                                    i = r[that.responseDelimited ? 'decodeDelimited' : 'decode'](i);
                                                } catch (t) {
                                                    console.log('CatchClause', t);
                                                    console.log('CatchClause', t);
                                                    that.emit('error', t, e);
                                                    return s(t);
                                                }
                                            }
                                            that.emit('data', i, e);
                                            return s(null, i);
                                        });
                                    } catch (t) {
                                        console.log('CatchClause', t);
                                        console.log('CatchClause', t);
                                        that.emit('error', t, e);
                                        setTimeout(function () {
                                            s(t);
                                        }, 0);
                                        return b;
                                    }
                                };
                                n.prototype.end = function (t) {
                                    if (this.rpcImpl) {
                                        t || this.rpcImpl(null, null, null);
                                        this.rpcImpl = null;
                                        this.emit('end').off();
                                    }
                                    return this;
                                };
                            },
                            {
                                15: 15
                            }
                        ],
                        14: [
                            function (t, e) {
                                e.exports = n;
                                var i = t(15);
                                function n(t, e) {
                                    this.lo = t >>> 0;
                                    this.hi = e >>> 0;
                                }
                                var r = (n.zero = new n(0, 0));
                                r.toNumber = function () {
                                    return 0;
                                };
                                r.zzEncode = r.zzDecode = function () {
                                    return this;
                                };
                                r.length = function () {
                                    return 1;
                                };
                                var o = (n.zeroHash = '\0\0\0\0\0\0\0\0');
                                n.fromNumber = function (t) {
                                    if (0 === t) {
                                        return r;
                                    }
                                    var e = t < 0;
                                    if (e) {
                                        t = -t;
                                    }
                                    var i = t >>> 0;
                                    var o = ((t - i) / 4294967296) >>> 0;
                                    if (e) {
                                        o = ~o >>> 0;
                                        i = ~i >>> 0;
                                        if (4294967295 < ++i) {
                                            (i = 0), 4294967295 < ++o && (o = 0);
                                        }
                                    }
                                    return new n(i, o);
                                };
                                n.from = function (t) {
                                    if ('number' == typeof t) {
                                        return n.fromNumber(t);
                                    }
                                    if (i.isString(t)) {
                                        if (!i.Long) {
                                            return n.fromNumber(parseInt(t, 10));
                                        }
                                        t = i.Long.fromString(t);
                                    }
                                    return t.low || t.high ? new n(t.low >>> 0, t.high >>> 0) : r;
                                };
                                n.prototype.toNumber = function (t) {
                                    if (!t && this.hi >>> 31) {
                                        var e = (1 + ~this.lo) >>> 0;
                                        var i = ~this.hi >>> 0;
                                        e || (i = (i + 1) >>> 0);
                                        return -(e + 4294967296 * i);
                                    }
                                    return this.lo + 4294967296 * this.hi;
                                };
                                n.prototype.toLong = function (t) {
                                    return i.Long
                                        ? new i.Long(0 | this.lo, 0 | this.hi, !!t)
                                        : {
                                              low: 0 | this.lo,
                                              high: 0 | this.hi,
                                              unsigned: !!t
                                          };
                                };
                                var s = String.prototype.charCodeAt;
                                n.fromHash = function (t) {
                                    return t === o
                                        ? r
                                        : new n(
                                              (s.call(t, 0) | (s.call(t, 1) << 8) | (s.call(t, 2) << 16) | (s.call(t, 3) << 24)) >>> 0,
                                              (s.call(t, 4) | (s.call(t, 5) << 8) | (s.call(t, 6) << 16) | (s.call(t, 7) << 24)) >>> 0
                                          );
                                };
                                n.prototype.toHash = function () {
                                    return String.fromCharCode(
                                        255 & this.lo,
                                        (this.lo >>> 8) & 255,
                                        (this.lo >>> 16) & 255,
                                        this.lo >>> 24,
                                        255 & this.hi,
                                        (this.hi >>> 8) & 255,
                                        (this.hi >>> 16) & 255,
                                        this.hi >>> 24
                                    );
                                };
                                n.prototype.zzEncode = function () {
                                    var t = this.hi >> 31;
                                    this.hi = (((this.hi << 1) | (this.lo >>> 31)) ^ t) >>> 0;
                                    this.lo = ((this.lo << 1) ^ t) >>> 0;
                                    return this;
                                };
                                n.prototype.zzDecode = function () {
                                    var t = -(1 & this.lo);
                                    this.lo = (((this.lo >>> 1) | (this.hi << 31)) ^ t) >>> 0;
                                    this.hi = ((this.hi >>> 1) ^ t) >>> 0;
                                    return this;
                                };
                                n.prototype.length = function () {
                                    var t = this.lo;
                                    var e = ((this.lo >>> 28) | (this.hi << 4)) >>> 0;
                                    var i = this.hi >>> 24;
                                    return 0 === i
                                        ? 0 === e
                                            ? t < 16384
                                                ? t < 128
                                                    ? 1
                                                    : 2
                                                : t < 2097152
                                                ? 3
                                                : 4
                                            : e < 16384
                                            ? e < 128
                                                ? 5
                                                : 6
                                            : e < 2097152
                                            ? 7
                                            : 8
                                        : i < 128
                                        ? 9
                                        : 10;
                                };
                            },
                            {
                                15: 15
                            }
                        ],
                        15: [
                            function (t, e, i) {
                                var n = i;
                                function r(t, e, i) {
                                    for (var n = Object.keys(e), r = 0; r < n.length; ++r) {
                                        (t[n[r]] !== b && i) || (t[n[r]] = e[n[r]]);
                                    }
                                    return t;
                                }
                                function o(t) {
                                    function e(t, i) {
                                        if (!(this instanceof e)) {
                                            return new e(t, i);
                                        }
                                        Object.defineProperty(this, 'message', {
                                            get: function () {
                                                return t;
                                            }
                                        });
                                        Error.captureStackTrace
                                            ? Error.captureStackTrace(this, e)
                                            : Object.defineProperty(this, 'stack', {
                                                  value: Error().stack || ''
                                              });
                                        if (i) {
                                            r(this, i);
                                        }
                                    }
                                    (e.prototype = Object.create(Error.prototype)).constructor = e;
                                    Object.defineProperty(e.prototype, 'name', {
                                        get: function () {
                                            return t;
                                        }
                                    });
                                    e.prototype.toString = function () {
                                        return this.name + ': ' + this.message;
                                    };
                                    return e;
                                }
                                n.asPromise = t(1);
                                n.base64 = t(2);
                                n.EventEmitter = t(3);
                                n.float = t(4);
                                n.inquire = t(5);
                                n.utf8 = t(7);
                                n.pool = t(6);
                                n.LongBits = t(14);
                                n.global =
                                    ('undefined' != typeof window && window) || (void 0 !== commonjsGlobal && commonjsGlobal) || ('undefined' != typeof self && self) || this;
                                n.emptyArray = Object.freeze ? Object.freeze([]) : [];
                                n.emptyObject = Object.freeze ? Object.freeze({}) : {};
                                n.isNode = !!(n.global.process && n.global.process.versions && n.global.process.versions.node);
                                n.isInteger =
                                    Number.isInteger ||
                                    function (t) {
                                        return 'number' == typeof t && isFinite(t) && Math.floor(t) === t;
                                    };
                                n.isString = function (t) {
                                    return 'string' == typeof t || t instanceof String;
                                };
                                n.isObject = function (t) {
                                    return t && 'object' == _typeof(t);
                                };
                                n.isset = n.isSet = function (t, e) {
                                    var i = t[e];
                                    return !(null == i || !t.hasOwnProperty(e)) && ('object' != _typeof(i) || 0 < (Array.isArray(i) ? i.length : Object.keys(i).length));
                                };
                                n.Buffer = (function () {
                                    try {
                                        var t = n.inquire('buffer').Buffer;
                                        return t.prototype.utf8Write ? t : null;
                                    } catch (t) {
                                        console.log('CatchClause', t);
                                        console.log('CatchClause', t);
                                        return null;
                                    }
                                })();
                                n.r = null;
                                n.u = null;
                                n.newBuffer = function (t) {
                                    return 'number' == typeof t
                                        ? n.Buffer
                                            ? n.u(t)
                                            : new n.Array(t)
                                        : n.Buffer
                                        ? n.r(t)
                                        : 'undefined' == typeof Uint8Array
                                        ? t
                                        : new Uint8Array(t);
                                };
                                n.Array = 'undefined' != typeof Uint8Array ? Uint8Array : Array;
                                n.Long = (n.global.dcodeIO && n.global.dcodeIO.Long) || n.global.Long || n.inquire('long');
                                n.key2Re = /^true|false|0|1$/;
                                n.key32Re = /^-?(?:0|[1-9][0-9]*)$/;
                                n.key64Re = /^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/;
                                n.longToHash = function (t) {
                                    return t ? n.LongBits.from(t).toHash() : n.LongBits.zeroHash;
                                };
                                n.longFromHash = function (t, e) {
                                    var i = n.LongBits.fromHash(t);
                                    return n.Long ? n.Long.fromBits(i.lo, i.hi, e) : i.toNumber(!!e);
                                };
                                n.merge = r;
                                n.lcFirst = function (t) {
                                    return t.charAt(0).toLowerCase() + t.substring(1);
                                };
                                n.newError = o;
                                n.ProtocolError = o('ProtocolError');
                                n.oneOfGetter = function (t) {
                                    for (var e = {}, i = 0; i < t.length; ++i) {
                                        e[t[i]] = 1;
                                    }
                                    return function () {
                                        for (var t = Object.keys(this), i = t.length - 1; -1 < i; --i) {
                                            if (1 === e[t[i]] && this[t[i]] !== b && null !== this[t[i]]) {
                                                return t[i];
                                            }
                                        }
                                    };
                                };
                                n.oneOfSetter = function (t) {
                                    return function (e) {
                                        for (var i = 0; i < t.length; ++i) {
                                            if (t[i] !== e) {
                                                delete this[t[i]];
                                            }
                                        }
                                    };
                                };
                                n.toJSONOptions = {
                                    longs: String,
                                    enums: String,
                                    bytes: String,
                                    json: true
                                };
                                n.n = function () {
                                    var t = n.Buffer;
                                    t
                                        ? ((n.r =
                                              (t.from !== Uint8Array.from && t.from) ||
                                              function (e, i) {
                                                  return new t(e, i);
                                              }),
                                          (n.u =
                                              t.allocUnsafe ||
                                              function (e) {
                                                  return new t(e);
                                              }))
                                        : (n.r = n.u = null);
                                };
                            },
                            {
                                1: 1,
                                14: 14,
                                2: 2,
                                3: 3,
                                4: 4,
                                5: 5,
                                6: 6,
                                7: 7
                            }
                        ],
                        16: [
                            function (t, e) {
                                e.exports = l;
                                var i;
                                var n = t(15);
                                var r = n.LongBits;
                                var o = n.base64;
                                var s = n.utf8;
                                function a(t, e, i) {
                                    this.fn = t;
                                    this.len = e;
                                    this.next = b;
                                    this.val = i;
                                }
                                function u() {}
                                function f(t) {
                                    this.head = t.head;
                                    this.tail = t.tail;
                                    this.len = t.len;
                                    this.next = t.states;
                                }
                                function l() {
                                    this.len = 0;
                                    this.head = new a(u, 0, 0);
                                    this.tail = this.head;
                                    this.states = null;
                                }
                                function c(t, e, i) {
                                    e[i] = 255 & t;
                                }
                                function h(t, e) {
                                    this.len = t;
                                    this.next = b;
                                    this.val = e;
                                }
                                function d(t, e, i) {
                                    for (; t.hi; ) {
                                        e[i++] = (127 & t.lo) | 128;
                                        t.lo = ((t.lo >>> 7) | (t.hi << 25)) >>> 0;
                                        t.hi >>>= 7;
                                    }
                                    for (; 127 < t.lo; ) {
                                        e[i++] = (127 & t.lo) | 128;
                                        t.lo = t.lo >>> 7;
                                    }
                                    e[i++] = t.lo;
                                }
                                function p(t, e, i) {
                                    e[i] = 255 & t;
                                    e[i + 1] = (t >>> 8) & 255;
                                    e[i + 2] = (t >>> 16) & 255;
                                    e[i + 3] = t >>> 24;
                                }
                                l.create = n.Buffer
                                    ? function () {
                                          return (l.create = function () {
                                              return new i();
                                          })();
                                      }
                                    : function () {
                                          return new l();
                                      };
                                l.alloc = function (t) {
                                    return new n.Array(t);
                                };
                                if (n.Array !== Array) {
                                    l.alloc = n.pool(l.alloc, n.Array.prototype.subarray);
                                }
                                l.prototype.e = function (t, e, i) {
                                    this.tail = this.tail.next = new a(t, e, i);
                                    this.len += e;
                                    return this;
                                };
                                (h.prototype = Object.create(a.prototype)).fn = function (t, e, i) {
                                    for (; 127 < t; ) {
                                        e[i++] = (127 & t) | 128;
                                        t >>>= 7;
                                    }
                                    e[i] = t;
                                };
                                l.prototype.uint32 = function (t) {
                                    this.len += (this.tail = this.tail.next = new h((t >>>= 0) < 128 ? 1 : t < 16384 ? 2 : t < 2097152 ? 3 : t < 268435456 ? 4 : 5, t)).len;
                                    return this;
                                };
                                l.prototype.int32 = function (t) {
                                    return t < 0 ? this.e(d, 10, r.fromNumber(t)) : this.uint32(t);
                                };
                                l.prototype.sint32 = function (t) {
                                    return this.uint32(((t << 1) ^ (t >> 31)) >>> 0);
                                };
                                l.prototype.int64 = l.prototype.uint64 = function (t) {
                                    var e = r.from(t);
                                    return this.e(d, e.length(), e);
                                };
                                l.prototype.sint64 = function (t) {
                                    var e = r.from(t).zzEncode();
                                    return this.e(d, e.length(), e);
                                };
                                l.prototype.bool = function (t) {
                                    return this.e(c, 1, t ? 1 : 0);
                                };
                                l.prototype.sfixed32 = l.prototype.fixed32 = function (t) {
                                    return this.e(p, 4, t >>> 0);
                                };
                                l.prototype.sfixed64 = l.prototype.fixed64 = function (t) {
                                    var e = r.from(t);
                                    return this.e(p, 4, e.lo).e(p, 4, e.hi);
                                };
                                l.prototype.float = function (t) {
                                    return this.e(n.float.writeFloatLE, 4, t);
                                };
                                l.prototype.double = function (t) {
                                    return this.e(n.float.writeDoubleLE, 8, t);
                                };
                                var m = n.Array.prototype.set
                                    ? function (t, e, i) {
                                          e.set(t, i);
                                      }
                                    : function (t, e, i) {
                                          for (var n = 0; n < t.length; ++n) {
                                              e[i + n] = t[n];
                                          }
                                      };
                                l.prototype.bytes = function (t) {
                                    var e = t.length >>> 0;
                                    if (!e) {
                                        return this.e(c, 1, 0);
                                    }
                                    if (n.isString(t)) {
                                        var i = l.alloc((e = o.length(t)));
                                        o.decode(t, i, 0);
                                        t = i;
                                    }
                                    return this.uint32(e).e(m, e, t);
                                };
                                l.prototype.string = function (t) {
                                    var e = s.length(t);
                                    return e ? this.uint32(e).e(s.write, e, t) : this.e(c, 1, 0);
                                };
                                l.prototype.fork = function () {
                                    this.states = new f(this);
                                    this.head = this.tail = new a(u, 0, 0);
                                    this.len = 0;
                                    return this;
                                };
                                l.prototype.reset = function () {
                                    this.states
                                        ? ((this.head = this.states.head), (this.tail = this.states.tail), (this.len = this.states.len), (this.states = this.states.next))
                                        : ((this.head = this.tail = new a(u, 0, 0)), (this.len = 0));
                                    return this;
                                };
                                l.prototype.ldelim = function () {
                                    var t = this.head;
                                    var e = this.tail;
                                    var i = this.len;
                                    this.reset().uint32(i);
                                    if (i) {
                                        this.tail.next = t.next;
                                        this.tail = e;
                                        this.len += i;
                                    }
                                    return this;
                                };
                                l.prototype.finish = function () {
                                    for (var t = this.head.next, e = this.constructor.alloc(this.len), i = 0; t; ) {
                                        t.fn(t.val, e, i);
                                        i += t.len;
                                        t = t.next;
                                    }
                                    return e;
                                };
                                l.n = function (t) {
                                    i = t;
                                };
                            },
                            {
                                15: 15
                            }
                        ],
                        17: [
                            function (t, e) {
                                e.exports = o;
                                var i = t(16);
                                (o.prototype = Object.create(i.prototype)).constructor = o;
                                var n = t(15);
                                var r = n.Buffer;
                                function o() {
                                    i.call(this);
                                }
                                o.alloc = function (t) {
                                    return (o.alloc = n.u)(t);
                                };
                                var s =
                                    r && r.prototype instanceof Uint8Array && 'set' === r.prototype.set.name
                                        ? function (t, e, i) {
                                              e.set(t, i);
                                          }
                                        : function (t, e, i) {
                                              if (t.copy) {
                                                  t.copy(e, i, 0, t.length);
                                              } else {
                                                  for (var n = 0; n < t.length; ) {
                                                      e[i++] = t[n++];
                                                  }
                                              }
                                          };
                                function a(t, e, i) {
                                    t.length < 40 ? n.utf8.write(t, e, i) : e.utf8Write(t, i);
                                }
                                o.prototype.bytes = function (t) {
                                    if (n.isString(t)) {
                                        t = n.r(t, 'base64');
                                    }
                                    var e = t.length >>> 0;
                                    this.uint32(e);
                                    if (e) {
                                        this.e(s, e, t);
                                    }
                                    return this;
                                };
                                o.prototype.string = function (t) {
                                    var e = r.byteLength(t);
                                    this.uint32(e);
                                    if (e) {
                                        this.e(a, e, t);
                                    }
                                    return this;
                                };
                            },
                            {
                                15: 15,
                                16: 16
                            }
                        ]
                    };
                    u = {};
                    t = [8];
                    n = (function t(e) {
                        var i = u[e];
                        i ||
                            r[e][0].call(
                                (i = u[e] =
                                    {
                                        exports: {}
                                    }),
                                t,
                                i,
                                i.exports
                            );
                        return i.exports;
                    })(t[0]);
                    n.util.global.protobuf = n;
                    if ('object' == _typeof(module) && module && module.exports) {
                        module.exports = n;
                    }
                })();
            })(protobuf_min);
            var protobuf_minExports = protobuf_min.exports;
            var $root = protobuf_minExports.roots;
            var $wires = protobuf_minExports.types
                ? protobuf_minExports.types.basic
                : {
                      double: 1,
                      float: 5,
                      int32: 0,
                      uint32: 0,
                      sint32: 0,
                      fixed32: 5,
                      sfixed32: 5,
                      int64: 0,
                      uint64: 0,
                      sint64: 0,
                      fixed64: 1,
                      sfixed64: 1,
                      bool: 0,
                      string: 2,
                      bytes: 2
                  };
            var $packed = protobuf_minExports.types
                ? protobuf_minExports.types.packed
                : {
                      double: 1,
                      float: 5,
                      int32: 0,
                      uint32: 0,
                      sint32: 0,
                      fixed32: 5,
                      sfixed32: 5,
                      int64: 0,
                      uint64: 0,
                      sint64: 0,
                      fixed64: 1,
                      sfixed64: 1,
                      bool: 0
                  };
            var $types = Object.keys($wires);
            function invalid(t, e) {
                var { name: i, repeated: n, map: r, keyType: o } = t;
                return i + ': ' + e + (n && 'array' !== e ? '[]' : r && 'object' !== e ? '{k:' + o + '}' : '') + ' expected';
            }
            var keyVerifyMap = {
                int32: 'key32Re',
                uint32: 'key32Re',
                sint32: 'key32Re',
                fixed32: 'key32Re',
                sfixed32: 'key32Re',
                int64: 'key64Re',
                uint64: 'key64Re',
                sint64: 'key64Re',
                fixed64: 'key64Re',
                sfixed64: 'key64Re',
                bool: 'key2Re'
            };
            function verifyKey(t, e, i) {
                return !keyVerifyMap[t] || protobuf_minExports.util[keyVerifyMap[t]].test(e) ? null : ((i.keyType = t), invalid(i, 'key'));
            }
            for (
                var type32Map = {
                        int32: 1,
                        uint32: 1,
                        sint32: 1,
                        fixed32: 1,
                        sfixed32: 1
                    },
                    type64Map = {
                        int64: 1,
                        uint64: 1,
                        sint64: 1,
                        fixed64: 1,
                        sfixed64: 1
                    },
                    floatOrDoubleMap = {
                        float: 1,
                        double: 1
                    },
                    util = protobuf_minExports.util,
                    $verifier = {
                        $: function (t, e, i, n) {
                            if ('$1' === n) {
                                i.map = true;
                                return verifyKey(t, e, i);
                            }
                            if (void 0 === $wires[t]) {
                                return $root[t].resolvedType ? ($root[t].resolvedType[e] ? null : invalid(i, 'enum value')) : $root[t].verify(e);
                            }
                            if (type32Map[t]) {
                                if ('number' != typeof e) {
                                    return invalid(i, 'number');
                                }
                            } else if (type64Map[t]) {
                                if (!(util.isInteger(e) || (e && util.isInteger(e.low) && util.isInteger(e.high)))) {
                                    return invalid(i, 'integer|Long');
                                }
                            } else if (floatOrDoubleMap[t]) {
                                if ('number' != typeof e) {
                                    return invalid(i, 'float|double');
                                }
                            } else if ('bool' === t) {
                                if ('boolean' != typeof e) {
                                    return invalid(i, 'boolean');
                                }
                            } else if ('string' === t) {
                                if (!util.isString(e)) {
                                    return invalid(i, 'string');
                                }
                            } else if ('bytes' === t && !((e && 'number' == typeof e.length) || util.isString(e))) {
                                return invalid(i, 'invalid bytes');
                            }
                            return null;
                        }
                    },
                    $reader = {
                        $: function (t) {
                            return $reader[t] ? $reader[t].call(this) : $root[t].decode(this, this.uint32());
                        }
                    },
                    $writer = {
                        $: function (t, e, i) {
                            var n = $wires[t];
                            return void 0 === n ? (this.uint32(((i << 3) | 2) >> 0).fork(), $root[t].encode(e, this).ldelim()) : $writer[t].call(this.uint32((i << 3) | n), e);
                        }
                    },
                    i = 0;
                i < $types.length;
                i++
            ) {
                $reader[$types[i]] = protobuf_minExports.Reader.prototype[$types[i]];
                $writer[$types[i]] = protobuf_minExports.Writer.prototype[$types[i]];
            }
            !(function t(e, i, n, r) {
                for (var o = 0, s = Object.keys(e); o < s.length; o++) {
                    var a = s[o];
                    if (
                        e[a].$ &&
                        Object.keys(e[a].$).every(function (t) {
                            return Number(t);
                        })
                    ) {
                        if (n[a]) {
                            throw Error('field ' + i + '.' + a + ' has already existed');
                        }
                        n[a] = (function (e, r) {
                            function o(t) {
                                for (var i in e) {
                                    '{' === (i = e[i])[1].charAt(0) ? (this[i[0]] = {}) : ('[' !== i[1].charAt(0) && '<' !== i[1].charAt(0)) || (this[i[0]] = []);
                                }
                                if (t) {
                                    for (var n = Object.keys(t), r = 0; r < n.length; ++r) {
                                        if (null != t[n[r]]) {
                                            this[n[r]] = t[n[r]];
                                        }
                                    }
                                }
                            }
                            var s;
                            var a = {};
                            for (s in e) {
                                var u = e[s];
                                var f = u[1];
                                '{' === f.charAt(0)
                                    ? ((o.prototype[u[0]] = protobuf_minExports.util.emptyObject),
                                      (a[f] = {
                                          $: f
                                              .substring(1)
                                              .split(',')
                                              .map(function (t, e) {
                                                  return ['$' + (e + 1), t, null];
                                              })
                                              .reduce(function (t, e, i) {
                                                  t[i + 1] = e;
                                                  return t;
                                              }, {})
                                      }))
                                    : '[' === f.charAt(0) || '<' === f.charAt(0)
                                    ? (o.prototype[u[0]] = protobuf_minExports.util.emptyArray)
                                    : 'bytes' === f
                                    ? (o.prototype[u[0]] = protobuf_minExports.util.newBuffer([]))
                                    : u[2] && u[2].hasOwnProperty('low') && u[2].hasOwnProperty('high')
                                    ? (o.prototype[u[0]] = protobuf_minExports.util.Long.fromBits(u[2].low, u[2].high, u[2].unsigned))
                                    : (o.prototype[u[0]] = u[2]);
                            }
                            o.create = function (t) {
                                return new n[r](t);
                            };
                            o.decode = function (t, i) {
                                t instanceof protobuf_minExports.Reader || (t = protobuf_minExports.Reader.create(t));
                                for (var o = void 0 === i ? t.len : t.pos + i, s = new n[r](); t.pos < o; ) {
                                    var a = t.uint32();
                                    var u = a >>> 3;
                                    if (0 < u && e[u]) {
                                        var f = e[u][0];
                                        var l = e[u][1];
                                        if ('{' === l.charAt(0)) {
                                            if (s[f] === protobuf_minExports.util.emptyObject) {
                                                s[f] = {};
                                            }
                                            u = n[r].$namespace[l].decode(t, t.uint32());
                                            s[f][u.$1] = u.$2;
                                        } else if ('[' === l.charAt(0) || '<' === l.charAt(0)) {
                                            (s[f] && s[f].length) || (s[f] = []);
                                            {
                                                l = l.substring(1);
                                                if (void 0 !== $packed[l] && 2 == (7 & a)) {
                                                    for (var c = t.uint32() + t.pos; t.pos < c; ) {
                                                        s[f].push($reader.$.call(t, l));
                                                    }
                                                } else {
                                                    s[f].push($reader.$.call(t, l));
                                                }
                                            }
                                        } else {
                                            s[f] = $reader.$.call(t, l);
                                        }
                                    } else {
                                        t.skipType(7 & a);
                                    }
                                }
                                return s;
                            };
                            o.encode = function (t, i) {
                                for (var o in ((i = i || protobuf_minExports.Writer.create()), e)) {
                                    var s = e[o][0];
                                    if ('{' === (l = e[o][1]).charAt(0)) {
                                        if (null != t[s] && t.hasOwnProperty(s)) {
                                            for (var a = 0, u = Object.keys(t[s]); a < u.length; ++a) {
                                                i.uint32(((o << 3) | 2) >> 0).fork();
                                                n[r].$namespace[l]
                                                    .encode(
                                                        {
                                                            $1: u[a],
                                                            $2: t[s][u[a]]
                                                        },
                                                        i
                                                    )
                                                    .ldelim();
                                            }
                                        }
                                    } else if ('[' === l.charAt(0) || '<' === l.charAt(0)) {
                                        var f = '<' === l.charAt(0);
                                        var l = l.substring(1);
                                        var c = t[s];
                                        if (null != c && c.length) {
                                            if (f && void 0 !== $packed[l]) {
                                                for (i.uint32(((o << 3) | 2) >> 0).fork(), a = 0; a < c.length; a++) {
                                                    $writer[l].call(i, c[a]);
                                                }
                                                i.ldelim();
                                            } else {
                                                for (a = 0; a < c.length; a++) {
                                                    $writer.$.call(i, l, c[a], o);
                                                }
                                            }
                                        }
                                    } else {
                                        if (null != t[s] && t.hasOwnProperty(s)) {
                                            $writer.$.call(i, l, t[s], o);
                                        }
                                    }
                                }
                                return i;
                            };
                            o.verify = function (t) {
                                if ('object' != typeof t || null === t) {
                                    return 'object expected';
                                }
                                for (var o in e) {
                                    var s = e[o][0];
                                    var a = e[o][1];
                                    var u = i + '.' + r + '.' + s;
                                    if ('{' === a.charAt(0)) {
                                        if (null != t[s] && t.hasOwnProperty(s)) {
                                            if (!protobuf_minExports.util.isObject(t[s])) {
                                                return invalid(
                                                    {
                                                        name: u,
                                                        map: true
                                                    },
                                                    'object'
                                                );
                                            }
                                            for (var f = Object.keys(t[s]), l = 0; l < f.length; ++l) {
                                                n[r].$namespace[a].$fieldName = u;
                                                if (
                                                    (c = n[r].$namespace[a].verify({
                                                        $1: f[l],
                                                        $2: t[s][f[l]]
                                                    }))
                                                ) {
                                                    return c;
                                                }
                                            }
                                        }
                                    } else if ('[' === a.charAt(0) || '<' === a.charAt(0)) {
                                        a = a.substring(1);
                                        var c;
                                        var h = t[s];
                                        if (!Array.isArray(h)) {
                                            return invalid(
                                                {
                                                    name: u,
                                                    repeated: true
                                                },
                                                'array'
                                            );
                                        }
                                        for (l = 0; l < h.length; l++) {
                                            if (
                                                (c = $verifier.$(a, h[l], {
                                                    name: u + '[' + l + ']',
                                                    repeated: true
                                                }))
                                            ) {
                                                return c;
                                            }
                                        }
                                    } else {
                                        ('$1' !== s && '$2' !== s) || (u = this.$fieldName);
                                        if (
                                            null != t[s] &&
                                            t.hasOwnProperty(s) &&
                                            (c = $verifier.$(
                                                a,
                                                t[s],
                                                {
                                                    name: u
                                                },
                                                s
                                            ))
                                        ) {
                                            return c;
                                        }
                                    }
                                }
                                return null;
                            };
                            if (Object.keys(a).length) {
                                o.$namespace = t(a, i + '.' + r, o.$namespace || {}, true);
                            }
                            return o;
                        })(e[a].$, a);
                        r || ($root[i + '.' + a] = n[a]);
                    } else {
                        if (
                            e[a]['@'] &&
                            Object.values(e[a]['@']).every(function (t) {
                                return Number(t) === t;
                            })
                        ) {
                            n[a] = (function (t) {
                                for (var e = Object.keys(t), i = {}, n = 0; n < e.length; n++) {
                                    i[(i[e[n]] = t[e[n]])] = e[n];
                                }
                                var r = {};
                                e.forEach(function (t) {
                                    r[i[t]] = 1;
                                });
                                i.resolvedType = r;
                                return i;
                            })(e[a]['@']);
                            r || ($root[i + '.' + a] = n[a]);
                        }
                    }
                    delete e[a].$;
                    delete e[a]['@'];
                    n[a] = t(e[a], i ? i + '.' + a : a, n[a] || {});
                }
                return n;
            })(
                {
                    default: {
                        base: {
                            msg: {
                                $: {},
                                AppInfo: {
                                    $: {
                                        1: ['titanid', 'string', ''],
                                        3: ['ua', 'string', ''],
                                        4: ['os', 'uint32', 0],
                                        5: ['uid', 'string', ''],
                                        11: ['repackage', 'bool', false],
                                        12: ['accesstoken', 'string', ''],
                                        13: ['customPayload', '{string,bytes', null],
                                        17: ['authType', 'uint32', 0],
                                        19: ['sceneType', 'uint32', 0]
                                    }
                                },
                                ExtensionMap: {
                                    $: {
                                        1: ['info', '{string,bytes', null]
                                    }
                                },
                                MulticastGroupKeyInfo: {
                                    $: {
                                        1: ['appId', 'uint32', 0],
                                        2: ['bizType', 'uint32', 0],
                                        3: ['groupId', 'string', '']
                                    }
                                },
                                ReconnectInfo: {
                                    $: {
                                        1: ['version', 'uint32', 0],
                                        2: ['delaySecond', 'uint32', 0]
                                    }
                                },
                                TitanDownstream: {
                                    $: {
                                        1: ['command', 'string', ''],
                                        2: ['protocol', 'uint32', 0],
                                        3: ['errorCode', 'uint32', 0],
                                        4: ['bizCode', 'uint32', 0],
                                        5: ['bizErrorMsg', 'string', ''],
                                        6: ['compress', 'uint32', 0],
                                        9: ['extension', 'bytes', []],
                                        10: ['body', 'bytes', []],
                                        11: ['downstreamSeq', 'uint64', 0],
                                        12: ['conId', 'uint64', 0],
                                        13: ['ctxId', 'uint64', 0]
                                    }
                                },
                                TitanSessionRequest: {
                                    $: {
                                        7: ['encryptedAppInfo', 'bytes', []],
                                        10: ['requestType', 'uint32', 0],
                                        11: ['protocolVersion', 'uint32', 0],
                                        12: ['isPushConn', 'bool', false]
                                    }
                                },
                                TitanUpstream: {
                                    $: {
                                        1: ['appId', 'uint32', 0],
                                        2: ['command', 'string', ''],
                                        3: ['protocol', 'uint32', 0],
                                        4: ['compress', 'uint32', 0],
                                        6: ['host', 'string', ''],
                                        7: ['appinfo', 'bytes', []],
                                        8: ['sessionResumptionReq', 'bytes', []],
                                        9: ['body', 'bytes', []],
                                        11: ['upstreamSeq', 'uint64', 0],
                                        12: ['conId', 'uint64', 0],
                                        13: ['ctxId', 'uint64', 0],
                                        14: ['keyInfo', 'default.base.msg.MulticastGroupKeyInfo', null]
                                    }
                                },
                                UpdateAppInfoRequest: {
                                    $: {
                                        1: ['appInfo', 'bytes', []]
                                    }
                                }
                            }
                        },
                        multicast: {
                            msg: {
                                $: {},
                                MulticastBindGroupReq: {
                                    $: {
                                        1: ['groupList', '<default.multicast.msg.MulticastGroupItem', null]
                                    }
                                },
                                MulticastGroupItem: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['groupId', 'string', '']
                                    }
                                },
                                MulticastHttpSyncReq: {
                                    $: {
                                        1: ['appId', 'uint32', 0],
                                        2: ['req', 'default.multicast.msg.MulticastSyncReq', null]
                                    }
                                },
                                MulticastLite: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['groupId', 'string', ''],
                                        3: ['msgId', 'string', ''],
                                        4: ['payload', 'bytes', []],
                                        5: ['needAck', 'bool', false]
                                    }
                                },
                                MulticastLiteAck: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['groupId', 'string', ''],
                                        3: ['msgId', 'string', ''],
                                        4: ['errCode', 'uint32', 0]
                                    }
                                },
                                MulticastNotify: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['groupId', 'string', ''],
                                        3: ['offset', 'uint64', 0],
                                        4: ['ts', 'uint64', 0],
                                        5: ['minInterval', 'uint32', 0],
                                        6: ['maxInterval', 'uint32', 0],
                                        7: ['payload', 'bytes', []],
                                        8: ['needAck', 'bool', false]
                                    }
                                },
                                MulticastNotifyAck: {
                                    $: {
                                        1: ['ackInfo', 'default.multicast.msg.MulticastSyncAckItem', null]
                                    }
                                },
                                MulticastSyncAck: {
                                    $: {
                                        1: ['ackList', '<default.multicast.msg.MulticastSyncAckItem', null]
                                    }
                                },
                                MulticastSyncAckItem: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['groupId', 'string', ''],
                                        3: ['offset', 'uint64', 0],
                                        4: ['ts', 'uint64', 0],
                                        5: ['errCode', 'uint32', 0]
                                    }
                                },
                                MulticastSyncReq: {
                                    $: {
                                        1: ['syncList', '<default.multicast.msg.MulticastSyncReqItem', null]
                                    }
                                },
                                MulticastSyncReqItem: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['groupId', 'string', ''],
                                        3: ['offset', 'uint64', 0]
                                    }
                                },
                                MulticastSyncResp: {
                                    $: {
                                        1: ['resList', '<default.multicast.msg.MulticastSyncRespItem', null],
                                        2: ['minInterval', 'uint32', 0],
                                        3: ['maxInterval', 'uint32', 0],
                                        4: ['needAck', 'bool', false]
                                    }
                                },
                                MulticastSyncRespItem: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['groupId', 'string', ''],
                                        3: ['forceUpdate', 'bool', false],
                                        4: ['payList', '<default.multicast.msg.MulticastSyncRespMsg', null]
                                    }
                                },
                                MulticastSyncRespMsg: {
                                    $: {
                                        1: ['offset', 'uint64', 0],
                                        2: ['payload', 'bytes', []],
                                        3: ['ts', 'uint64', 0]
                                    }
                                },
                                MulticastUnBindGroupReq: {
                                    $: {
                                        1: ['groupList', '<default.multicast.msg.MulticastGroupItem', null]
                                    }
                                }
                            }
                        },
                        unicast: {
                            msg: {
                                $: {},
                                Ack: {
                                    $: {
                                        1: ['uidMap', '{uint32,default.unicast.msg.AckGroupItem', null],
                                        2: ['titanidMap', '{uint32,default.unicast.msg.AckGroupItem', null],
                                        3: ['additionalMap', '{string,string', null]
                                    }
                                },
                                AckGroupItem: {
                                    $: {
                                        1: ['clientOffset', 'uint64', 0],
                                        2: ['msgMap', '{uint64,uint32', null],
                                        3: ['msgDetailMap', '{uint64,default.unicast.msg.AckItemDetailInfo', null]
                                    }
                                },
                                AckItemDetailInfo: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['subType', 'uint32', 0],
                                        3: ['msgId', 'string', ''],
                                        4: ['timestamp', 'uint64', 0]
                                    }
                                },
                                Notify: {
                                    $: {
                                        1: ['uid', 'string', ''],
                                        2: ['titanid', 'string', ''],
                                        3: ['os', 'uint32', 0],
                                        4: ['uidGroupList', '<uint32', null],
                                        5: ['titanidGroupList', '<uint32', null]
                                    }
                                },
                                NotifyData: {
                                    $: {
                                        1: ['uid', 'string', ''],
                                        2: ['titanid', 'string', ''],
                                        3: ['os', 'uint32', 0],
                                        4: ['uidMap', '{uint32,default.unicast.msg.NotifyGroupMsgList', null],
                                        5: ['titanidMap', '{uint32,default.unicast.msg.NotifyGroupMsgList', null],
                                        6: ['additionalMap', '{string,string', null]
                                    }
                                },
                                NotifyDataLite: {
                                    $: {
                                        1: ['uid', 'string', ''],
                                        2: ['titanid', 'string', ''],
                                        3: ['os', 'uint32', 0],
                                        4: ['bizType', 'uint32', 0],
                                        5: ['msgId', 'string', ''],
                                        6: ['payload', 'bytes', []],
                                        7: ['additionalMap', '{string,string', null],
                                        8: ['subType', 'uint32', 0],
                                        9: ['timestamp', 'uint64', 0]
                                    }
                                },
                                NotifyDataLiteAck: {
                                    $: {
                                        1: ['msgId', 'string', ''],
                                        2: ['bizType', 'uint32', 0],
                                        3: ['additionalMap', '{string,string', null],
                                        4: ['subType', 'uint32', 0],
                                        5: ['timestamp', 'uint64', 0]
                                    }
                                },
                                NotifyGroupMsgList: {
                                    $: {
                                        1: ['msgList', '<default.unicast.msg.NotifyMsg', null]
                                    }
                                },
                                NotifyInner: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['body', 'bytes', []]
                                    }
                                },
                                NotifyMsg: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['isExpired', 'bool', false],
                                        3: ['offset', 'uint64', 0],
                                        4: ['startOffset', 'uint64', 0],
                                        5: ['endOffset', 'uint64', 0],
                                        6: ['payload', 'bytes', []],
                                        7: ['msgId', 'string', ''],
                                        8: ['subType', 'uint32', 0],
                                        9: ['timestamp', 'uint64', 0],
                                        10: ['expiredTs', 'uint64', 0]
                                    }
                                },
                                Sync: {
                                    $: {
                                        1: ['uidOffsetMap', '{uint32,uint64', null],
                                        2: ['titanidOffsetMap', '{uint32,uint64', null],
                                        3: ['syncAll', 'bool', false],
                                        4: ['accept', 'uint32', 0]
                                    }
                                },
                                SyncGroupMsgList: {
                                    $: {
                                        1: ['msgList', '<default.unicast.msg.SyncMsg', null],
                                        2: ['forceUpdate', 'bool', false],
                                        3: ['hasMore', 'uint32', 0]
                                    }
                                },
                                SyncMsg: {
                                    $: {
                                        1: ['bizType', 'uint32', 0],
                                        2: ['isExpired', 'bool', false],
                                        3: ['offset', 'uint64', 0],
                                        4: ['startOffset', 'uint64', 0],
                                        5: ['endOffset', 'uint64', 0],
                                        6: ['payload', 'bytes', []],
                                        7: ['msgId', 'string', ''],
                                        8: ['subType', 'uint32', 0],
                                        9: ['timestamp', 'uint64', 0],
                                        10: ['expiredTs', 'uint64', 0]
                                    }
                                },
                                SyncResponse: {
                                    $: {
                                        1: ['uid', 'string', ''],
                                        2: ['titanid', 'string', ''],
                                        3: ['os', 'uint32', 0],
                                        4: ['uidMap', '{uint32,default.unicast.msg.SyncGroupMsgList', null],
                                        5: ['titanidMap', '{uint32,default.unicast.msg.SyncGroupMsgList', null],
                                        6: ['additionalMap', '{string,string', null],
                                        7: ['needAck', 'bool', false],
                                        8: ['interval', 'uint32', 0]
                                    }
                                },
                                TokenFail: {
                                    $: {
                                        1: ['errCode', 'uint32', 0],
                                        2: ['accesstoken', 'bytes', []]
                                    }
                                }
                            }
                        }
                    }
                },
                '',
                $root,
                false
            );
            var pb = $root.default;
            var utf8$1 = {};
            !(function (t) {
                var e;
                var i;
                var n;
                var r = String.fromCharCode;
                function o(t) {
                    for (var e, i, n = [], r = 0, o = t.length; r < o; ) {
                        (e = t.charCodeAt(r++)) >= 55296 && e <= 56319 && r < o
                            ? 56320 == (64512 & (i = t.charCodeAt(r++)))
                                ? n.push(((1023 & e) << 10) + (1023 & i) + 65536)
                                : (n.push(e), r--)
                            : n.push(e);
                    }
                    return n;
                }
                function s(t) {
                    if (t >= 55296 && t <= 57343) {
                        throw Error('Lone surrogate U+' + t.toString(16).toUpperCase() + ' is not a scalar value');
                    }
                }
                function a(t, e) {
                    return r(((t >> e) & 63) | 128);
                }
                function u(t) {
                    if (0 == (4294967168 & t)) {
                        return r(t);
                    }
                    var e = '';
                    0 == (4294965248 & t)
                        ? (e = r(((t >> 6) & 31) | 192))
                        : 0 == (4294901760 & t)
                        ? (s(t), (e = r(((t >> 12) & 15) | 224)), (e += a(t, 6)))
                        : 0 == (4292870144 & t) && ((e = r(((t >> 18) & 7) | 240)), (e += a(t, 12)), (e += a(t, 6)));
                    return e + r((63 & t) | 128);
                }
                function f() {
                    if (n >= i) {
                        throw Error('Invalid byte index');
                    }
                    var t = 255 & e[n];
                    n++;
                    if (128 == (192 & t)) {
                        return 63 & t;
                    }
                    throw Error('Invalid continuation byte');
                }
                function l() {
                    var t;
                    var r;
                    if (n > i) {
                        throw Error('Invalid byte index');
                    }
                    if (n == i) {
                        return false;
                    }
                    t = 255 & e[n];
                    n++;
                    if (0 == (128 & t)) {
                        return t;
                    }
                    if (192 == (224 & t)) {
                        if ((r = ((31 & t) << 6) | f()) >= 128) {
                            return r;
                        }
                        throw Error('Invalid continuation byte');
                    }
                    if (224 == (240 & t)) {
                        if ((r = ((15 & t) << 12) | (f() << 6) | f()) >= 2048) {
                            s(r);
                            return r;
                        }
                        throw Error('Invalid continuation byte');
                    }
                    if (240 == (248 & t) && (r = ((7 & t) << 18) | (f() << 12) | (f() << 6) | f()) >= 65536 && r <= 1114111) {
                        return r;
                    }
                    throw Error('Invalid UTF-8 detected');
                }
                t.version = '3.0.0';
                t.encode = function (t) {
                    for (var e = o(t), i = e.length, n = -1, r = ''; ++n < i; ) {
                        r += u(e[n]);
                    }
                    return r;
                };
                t.decode = function (t) {
                    e = o(t);
                    i = e.length;
                    n = 0;
                    for (var s, a = []; false !== (s = l()); ) {
                        a.push(s);
                    }
                    return (function (t) {
                        for (var e, i = t.length, n = -1, o = ''; ++n < i; ) {
                            if ((e = t[n]) > 65535) {
                                o += r((((e -= 65536) >>> 10) & 1023) | 55296);
                                e = 56320 | (1023 & e);
                            }
                            o += r(e);
                        }
                        return o;
                    })(a);
                };
            })(utf8$1);
            var utf8 = getDefaultExportFromCjs(utf8$1);
            var pako_inflate_min = {
                exports: {}
            };
            !(function (t, e) {
                function i(t) {
                    return 'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
                        ? typeof t
                        : t && 'function' == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype
                        ? 'symbol'
                        : typeof t;
                }
                !(function (n) {
                    'object' == i(e)
                        ? (t.exports = n())
                        : (('undefined' != typeof window ? window : void 0 !== commonjsGlobal ? commonjsGlobal : 'undefined' != typeof self ? self : this).pako = n());
                })(function () {
                    return (function t(e, i, n) {
                        function r(s, a) {
                            if (!i[s]) {
                                if (!e[s]) {
                                    var u = 'function' == typeof commonjsRequire && commonjsRequire;
                                    if (!a && u) {
                                        return u(s, true);
                                    }
                                    if (o) {
                                        return o(s, true);
                                    }
                                    var f = new Error("Cannot find module '" + s + "'");
                                    throw ((f.code = 'MODULE_NOT_FOUND'), f);
                                }
                                var l = (i[s] = {
                                    exports: {}
                                });
                                e[s][0].call(
                                    l.exports,
                                    function (t) {
                                        return r(e[s][1][t] || t);
                                    },
                                    l,
                                    l.exports,
                                    t,
                                    e,
                                    i,
                                    n
                                );
                            }
                            return i[s].exports;
                        }
                        for (var o = 'function' == typeof commonjsRequire && commonjsRequire, s = 0; s < n.length; s++) {
                            r(n[s]);
                        }
                        return r;
                    })(
                        {
                            1: [
                                function (t, e, n) {
                                    function r(t, e) {
                                        return Object.prototype.hasOwnProperty.call(t, e);
                                    }
                                    var o = 'undefined' != typeof Uint8Array && 'undefined' != typeof Uint16Array && 'undefined' != typeof Int32Array;
                                    n.assign = function (t) {
                                        for (var e = Array.prototype.slice.call(arguments, 1); e.length; ) {
                                            var n = e.shift();
                                            if (n) {
                                                if ('object' != i(n)) {
                                                    throw new TypeError(n + 'must be non-object');
                                                }
                                                for (var o in n) {
                                                    if (r(n, o)) {
                                                        t[o] = n[o];
                                                    }
                                                }
                                            }
                                        }
                                        return t;
                                    };
                                    n.shrinkBuf = function (t, e) {
                                        return t.length === e ? t : t.subarray ? t.subarray(0, e) : ((t.length = e), t);
                                    };
                                    var s = {
                                        arraySet: function (t, e, i, n, r) {
                                            if (e.subarray && t.subarray) {
                                                t.set(e.subarray(i, i + n), r);
                                            } else {
                                                for (var o = 0; o < n; o++) {
                                                    t[r + o] = e[i + o];
                                                }
                                            }
                                        },
                                        flattenChunks: function (t) {
                                            var e;
                                            var i;
                                            var n;
                                            var r;
                                            var o;
                                            var s;
                                            for (n = 0, e = 0, i = t.length; e < i; e++) {
                                                n += t[e].length;
                                            }
                                            for (s = new Uint8Array(n), r = 0, e = 0, i = t.length; e < i; e++) {
                                                o = t[e];
                                                s.set(o, r);
                                                r += o.length;
                                            }
                                            return s;
                                        }
                                    };
                                    var a = {
                                        arraySet: function (t, e, i, n, r) {
                                            for (var o = 0; o < n; o++) {
                                                t[r + o] = e[i + o];
                                            }
                                        },
                                        flattenChunks: function (t) {
                                            return [].concat.apply([], t);
                                        }
                                    };
                                    n.setTyped = function (t) {
                                        t
                                            ? ((n.Buf8 = Uint8Array), (n.Buf16 = Uint16Array), (n.Buf32 = Int32Array), n.assign(n, s))
                                            : ((n.Buf8 = Array), (n.Buf16 = Array), (n.Buf32 = Array), n.assign(n, a));
                                    };
                                    n.setTyped(o);
                                },
                                {}
                            ],
                            2: [
                                function (t, e, i) {
                                    function n(t, e) {
                                        if (e < 65537 && ((t.subarray && s) || (!t.subarray && o))) {
                                            return String.fromCharCode.apply(null, r.shrinkBuf(t, e));
                                        }
                                        for (var i = '', n = 0; n < e; n++) {
                                            i += String.fromCharCode(t[n]);
                                        }
                                        return i;
                                    }
                                    var r = t('./common');
                                    var o = true;
                                    var s = true;
                                    try {
                                        String.fromCharCode.apply(null, [0]);
                                    } catch (t) {
                                        console.log('CatchClause', t);
                                        console.log('CatchClause', t);
                                        o = false;
                                    }
                                    try {
                                        String.fromCharCode.apply(null, new Uint8Array(1));
                                    } catch (t) {
                                        console.log('CatchClause', t);
                                        console.log('CatchClause', t);
                                        s = false;
                                    }
                                    for (var a = new r.Buf8(256), u = 0; u < 256; u++) {
                                        a[u] = u >= 252 ? 6 : u >= 248 ? 5 : u >= 240 ? 4 : u >= 224 ? 3 : u >= 192 ? 2 : 1;
                                    }
                                    a[254] = a[254] = 1;
                                    i.string2buf = function (t) {
                                        var e;
                                        var i;
                                        var n;
                                        var o;
                                        var s;
                                        var a = t.length;
                                        var u = 0;
                                        for (o = 0; o < a; o++) {
                                            if (55296 == (64512 & (i = t.charCodeAt(o))) && o + 1 < a && 56320 == (64512 & (n = t.charCodeAt(o + 1)))) {
                                                i = 65536 + ((i - 55296) << 10) + (n - 56320);
                                                o++;
                                            }
                                            u += i < 128 ? 1 : i < 2048 ? 2 : i < 65536 ? 3 : 4;
                                        }
                                        for (e = new r.Buf8(u), s = 0, o = 0; s < u; o++) {
                                            if (55296 == (64512 & (i = t.charCodeAt(o))) && o + 1 < a && 56320 == (64512 & (n = t.charCodeAt(o + 1)))) {
                                                i = 65536 + ((i - 55296) << 10) + (n - 56320);
                                                o++;
                                            }
                                            i < 128
                                                ? (e[s++] = i)
                                                : i < 2048
                                                ? ((e[s++] = 192 | (i >>> 6)), (e[s++] = 128 | (63 & i)))
                                                : i < 65536
                                                ? ((e[s++] = 224 | (i >>> 12)), (e[s++] = 128 | ((i >>> 6) & 63)), (e[s++] = 128 | (63 & i)))
                                                : ((e[s++] = 240 | (i >>> 18)), (e[s++] = 128 | ((i >>> 12) & 63)), (e[s++] = 128 | ((i >>> 6) & 63)), (e[s++] = 128 | (63 & i)));
                                        }
                                        return e;
                                    };
                                    i.buf2binstring = function (t) {
                                        return n(t, t.length);
                                    };
                                    i.binstring2buf = function (t) {
                                        for (var e = new r.Buf8(t.length), i = 0, n = e.length; i < n; i++) {
                                            e[i] = t.charCodeAt(i);
                                        }
                                        return e;
                                    };
                                    i.buf2string = function (t, e) {
                                        var i;
                                        var r;
                                        var o;
                                        var s;
                                        var u = e || t.length;
                                        var f = new Array(2 * u);
                                        for (r = 0, i = 0; i < u; ) {
                                            if ((o = t[i++]) < 128) f[r++] = o;
                                            else if ((s = a[o]) > 4) {
                                                f[r++] = 65533;
                                                i += s - 1;
                                            } else {
                                                for (o &= 2 === s ? 31 : 3 === s ? 15 : 7; s > 1 && i < u; ) {
                                                    o = (o << 6) | (63 & t[i++]);
                                                    s--;
                                                }
                                                s > 1
                                                    ? (f[r++] = 65533)
                                                    : o < 65536
                                                    ? (f[r++] = o)
                                                    : ((o -= 65536), (f[r++] = 55296 | ((o >> 10) & 1023)), (f[r++] = 56320 | (1023 & o)));
                                            }
                                        }
                                        return n(f, r);
                                    };
                                    i.utf8border = function (t, e) {
                                        var i;
                                        for ((e = e || t.length) > t.length && (e = t.length), i = e - 1; i >= 0 && 128 == (192 & t[i]); ) {
                                            i--;
                                        }
                                        return i < 0 || 0 === i ? e : i + a[t[i]] > e ? i : e;
                                    };
                                },
                                {
                                    './common': 1
                                }
                            ],
                            3: [
                                function (t, e, i) {
                                    e.exports = function (t, e, i, n) {
                                        for (var r = (65535 & t) | 0, o = ((t >>> 16) & 65535) | 0, s = 0; 0 !== i; ) {
                                            i -= s = i > 2000 ? 2000 : i;
                                            do {
                                                o = (o + (r = (r + e[n++]) | 0)) | 0;
                                            } while (--s);
                                            r %= 65521;
                                            o %= 65521;
                                        }
                                        return r | (o << 16) | 0;
                                    };
                                },
                                {}
                            ],
                            4: [
                                function (t, e, i) {
                                    e.exports = {
                                        Z_NO_FLUSH: 0,
                                        Z_PARTIAL_FLUSH: 1,
                                        Z_SYNC_FLUSH: 2,
                                        Z_FULL_FLUSH: 3,
                                        Z_FINISH: 4,
                                        Z_BLOCK: 5,
                                        Z_TREES: 6,
                                        Z_OK: 0,
                                        Z_STREAM_END: 1,
                                        Z_NEED_DICT: 2,
                                        Z_ERRNO: -1,
                                        Z_STREAM_ERROR: -2,
                                        Z_DATA_ERROR: -3,
                                        Z_BUF_ERROR: -5,
                                        Z_NO_COMPRESSION: 0,
                                        Z_BEST_SPEED: 1,
                                        Z_BEST_COMPRESSION: 9,
                                        Z_DEFAULT_COMPRESSION: -1,
                                        Z_FILTERED: 1,
                                        Z_HUFFMAN_ONLY: 2,
                                        Z_RLE: 3,
                                        Z_FIXED: 4,
                                        Z_DEFAULT_STRATEGY: 0,
                                        Z_BINARY: 0,
                                        Z_TEXT: 1,
                                        Z_UNKNOWN: 2,
                                        Z_DEFLATED: 8
                                    };
                                },
                                {}
                            ],
                            5: [
                                function (t, e, i) {
                                    var n = (function () {
                                        for (var t, e = [], i = 0; i < 256; i++) {
                                            t = i;
                                            for (var n = 0; n < 8; n++) {
                                                t = 1 & t ? 3988292384 ^ (t >>> 1) : t >>> 1;
                                            }
                                            e[i] = t;
                                        }
                                        return e;
                                    })();
                                    e.exports = function (t, e, i, r) {
                                        var o = n;
                                        var s = r + i;
                                        t ^= -1;
                                        for (var a = r; a < s; a++) {
                                            t = (t >>> 8) ^ o[255 & (t ^ e[a])];
                                        }
                                        return -1 ^ t;
                                    };
                                },
                                {}
                            ],
                            6: [
                                function (t, e, i) {
                                    e.exports = function () {
                                        this.text = 0;
                                        this.time = 0;
                                        this.xflags = 0;
                                        this.os = 0;
                                        this.extra = null;
                                        this.extra_len = 0;
                                        this.name = '';
                                        this.comment = '';
                                        this.hcrc = 0;
                                        this.done = false;
                                    };
                                },
                                {}
                            ],
                            7: [
                                function (t, e, i) {
                                    e.exports = function (t, e) {
                                        var i;
                                        var n;
                                        var r;
                                        var o;
                                        var s;
                                        var a;
                                        var u;
                                        var f;
                                        var l;
                                        var c;
                                        var h;
                                        var d;
                                        var p;
                                        var m;
                                        var g;
                                        var y;
                                        var b;
                                        var v;
                                        var _;
                                        var w;
                                        var T;
                                        var S;
                                        var k;
                                        var A;
                                        var x;
                                        i = t.state;
                                        n = t.next_in;
                                        A = t.input;
                                        r = n + (t.avail_in - 5);
                                        o = t.next_out;
                                        x = t.output;
                                        s = o - (e - t.avail_out);
                                        a = o + (t.avail_out - 257);
                                        u = i.dmax;
                                        f = i.wsize;
                                        l = i.whave;
                                        c = i.wnext;
                                        h = i.window;
                                        d = i.hold;
                                        p = i.bits;
                                        m = i.lencode;
                                        g = i.distcode;
                                        y = (1 << i.lenbits) - 1;
                                        b = (1 << i.distbits) - 1;
                                        t: do {
                                            if (p < 15) {
                                                d += A[n++] << p;
                                                p += 8;
                                                d += A[n++] << p;
                                                p += 8;
                                            }
                                            v = m[d & y];
                                            e: for (;;) {
                                                d >>>= _ = v >>> 24;
                                                p -= _;
                                                if (0 == (_ = (v >>> 16) & 255)) {
                                                    x[o++] = 65535 & v;
                                                } else {
                                                    if (!(16 & _)) {
                                                        if (0 == (64 & _)) {
                                                            v = m[(65535 & v) + (d & ((1 << _) - 1))];
                                                            continue e;
                                                        }
                                                        if (32 & _) {
                                                            i.mode = 12;
                                                            break t;
                                                        }
                                                        t.msg = 'invalid literal/length code';
                                                        i.mode = 30;
                                                        break t;
                                                    }
                                                    w = 65535 & v;
                                                    if ((_ &= 15)) {
                                                        if (p < _) {
                                                            (d += A[n++] << p), (p += 8);
                                                        }
                                                        w += d & ((1 << _) - 1);
                                                        d >>>= _;
                                                        p -= _;
                                                    }
                                                    if (p < 15) {
                                                        d += A[n++] << p;
                                                        p += 8;
                                                        d += A[n++] << p;
                                                        p += 8;
                                                    }
                                                    v = g[d & b];
                                                    i: for (;;) {
                                                        d >>>= _ = v >>> 24;
                                                        p -= _;
                                                        if (!(16 & (_ = (v >>> 16) & 255))) {
                                                            if (0 == (64 & _)) {
                                                                v = g[(65535 & v) + (d & ((1 << _) - 1))];
                                                                continue i;
                                                            }
                                                            t.msg = 'invalid distance code';
                                                            i.mode = 30;
                                                            break t;
                                                        }
                                                        T = 65535 & v;
                                                        if (p < (_ &= 15)) {
                                                            d += A[n++] << p;
                                                            if ((p += 8) < _) {
                                                                (d += A[n++] << p), (p += 8);
                                                            }
                                                        }
                                                        if ((T += d & ((1 << _) - 1)) > u) {
                                                            t.msg = 'invalid distance too far back';
                                                            i.mode = 30;
                                                            break t;
                                                        }
                                                        d >>>= _;
                                                        p -= _;
                                                        if (T > (_ = o - s)) {
                                                            if ((_ = T - _) > l && i.sane) {
                                                                t.msg = 'invalid distance too far back';
                                                                i.mode = 30;
                                                                break t;
                                                            }
                                                            S = 0;
                                                            k = h;
                                                            if (0 === c) {
                                                                S += f - _;
                                                                if (_ < w) {
                                                                    w -= _;
                                                                    do {
                                                                        x[o++] = h[S++];
                                                                    } while (--_);
                                                                    S = o - T;
                                                                    k = x;
                                                                }
                                                            } else if (c < _) {
                                                                S += f + c - _;
                                                                if ((_ -= c) < w) {
                                                                    w -= _;
                                                                    do {
                                                                        x[o++] = h[S++];
                                                                    } while (--_);
                                                                    S = 0;
                                                                    if (c < w) {
                                                                        w -= _ = c;
                                                                        do {
                                                                            x[o++] = h[S++];
                                                                        } while (--_);
                                                                        S = o - T;
                                                                        k = x;
                                                                    }
                                                                }
                                                            } else {
                                                                S += c - _;
                                                                if (_ < w) {
                                                                    w -= _;
                                                                    do {
                                                                        x[o++] = h[S++];
                                                                    } while (--_);
                                                                    S = o - T;
                                                                    k = x;
                                                                }
                                                            }
                                                            for (; w > 2; ) {
                                                                x[o++] = k[S++];
                                                                x[o++] = k[S++];
                                                                x[o++] = k[S++];
                                                                w -= 3;
                                                            }
                                                            if (w) {
                                                                x[o++] = k[S++];
                                                                if (w > 1) {
                                                                    x[o++] = k[S++];
                                                                }
                                                            }
                                                        } else {
                                                            S = o - T;
                                                            do {
                                                                x[o++] = x[S++];
                                                                x[o++] = x[S++];
                                                                x[o++] = x[S++];
                                                                w -= 3;
                                                            } while (w > 2);
                                                            if (w) {
                                                                x[o++] = x[S++];
                                                                if (w > 1) {
                                                                    x[o++] = x[S++];
                                                                }
                                                            }
                                                        }
                                                        break;
                                                    }
                                                }
                                                break;
                                            }
                                        } while (n < r && o < a);
                                        n -= w = p >> 3;
                                        d &= (1 << (p -= w << 3)) - 1;
                                        t.next_in = n;
                                        t.next_out = o;
                                        t.avail_in = n < r ? r - n + 5 : 5 - (n - r);
                                        t.avail_out = o < a ? a - o + 257 : 257 - (o - a);
                                        i.hold = d;
                                        i.bits = p;
                                    };
                                },
                                {}
                            ],
                            8: [
                                function (t, e, i) {
                                    function n(t) {
                                        return ((t >>> 24) & 255) + ((t >>> 8) & 65280) + ((65280 & t) << 8) + ((255 & t) << 24);
                                    }
                                    function r() {
                                        this.mode = 0;
                                        this.last = false;
                                        this.wrap = 0;
                                        this.havedict = false;
                                        this.flags = 0;
                                        this.dmax = 0;
                                        this.check = 0;
                                        this.total = 0;
                                        this.head = null;
                                        this.wbits = 0;
                                        this.wsize = 0;
                                        this.whave = 0;
                                        this.wnext = 0;
                                        this.window = null;
                                        this.hold = 0;
                                        this.bits = 0;
                                        this.length = 0;
                                        this.offset = 0;
                                        this.extra = 0;
                                        this.lencode = null;
                                        this.distcode = null;
                                        this.lenbits = 0;
                                        this.distbits = 0;
                                        this.ncode = 0;
                                        this.nlen = 0;
                                        this.ndist = 0;
                                        this.have = 0;
                                        this.next = null;
                                        this.lens = new d.Buf16(320);
                                        this.work = new d.Buf16(288);
                                        this.lendyn = null;
                                        this.distdyn = null;
                                        this.sane = 0;
                                        this.back = 0;
                                        this.was = 0;
                                    }
                                    function o(t) {
                                        var e;
                                        return t && t.state
                                            ? ((e = t.state),
                                              (t.total_in = t.total_out = e.total = 0),
                                              (t.msg = ''),
                                              e.wrap && (t.adler = 1 & e.wrap),
                                              (e.mode = T),
                                              (e.last = 0),
                                              (e.havedict = 0),
                                              (e.dmax = 32768),
                                              (e.head = null),
                                              (e.hold = 0),
                                              (e.bits = 0),
                                              (e.lencode = e.lendyn = new d.Buf32(A)),
                                              (e.distcode = e.distdyn = new d.Buf32(x)),
                                              (e.sane = 1),
                                              (e.back = -1),
                                              _)
                                            : w;
                                    }
                                    function s(t) {
                                        var e;
                                        return t && t.state ? (((e = t.state).wsize = 0), (e.whave = 0), (e.wnext = 0), o(t)) : w;
                                    }
                                    function a(t, e) {
                                        var i;
                                        var n;
                                        return t && t.state
                                            ? ((n = t.state),
                                              e < 0 ? ((i = 0), (e = -e)) : ((i = 1 + (e >> 4)), e < 48 && (e &= 15)),
                                              e && (e < 8 || e > 15) ? w : (null !== n.window && n.wbits !== e && (n.window = null), (n.wrap = i), (n.wbits = e), s(t)))
                                            : w;
                                    }
                                    function u(t, e) {
                                        var i;
                                        var n;
                                        return t ? ((n = new r()), (t.state = n), (n.window = null), (i = a(t, e)) !== _ && (t.state = null), i) : w;
                                    }
                                    function f(t) {
                                        if (O) {
                                            var e;
                                            for (c = new d.Buf32(512), h = new d.Buf32(32), e = 0; e < 144; ) {
                                                t.lens[e++] = 8;
                                            }
                                            for (; e < 256; ) {
                                                t.lens[e++] = 9;
                                            }
                                            for (; e < 280; ) {
                                                t.lens[e++] = 7;
                                            }
                                            for (; e < 288; ) {
                                                t.lens[e++] = 8;
                                            }
                                            for (
                                                y(b, t.lens, 0, 288, c, 0, t.work, {
                                                    bits: 9
                                                }),
                                                    e = 0;
                                                e < 32;

                                            ) {
                                                t.lens[e++] = 5;
                                            }
                                            y(v, t.lens, 0, 32, h, 0, t.work, {
                                                bits: 5
                                            });
                                            O = false;
                                        }
                                        t.lencode = c;
                                        t.lenbits = 9;
                                        t.distcode = h;
                                        t.distbits = 5;
                                    }
                                    function l(t, e, i, n) {
                                        var r;
                                        var o = t.state;
                                        if (null === o.window) {
                                            o.wsize = 1 << o.wbits;
                                            o.wnext = 0;
                                            o.whave = 0;
                                            o.window = new d.Buf8(o.wsize);
                                        }
                                        n >= o.wsize
                                            ? (d.arraySet(o.window, e, i - o.wsize, o.wsize, 0), (o.wnext = 0), (o.whave = o.wsize))
                                            : ((r = o.wsize - o.wnext) > n && (r = n),
                                              d.arraySet(o.window, e, i - n, r, o.wnext),
                                              (n -= r)
                                                  ? (d.arraySet(o.window, e, i - n, n, 0), (o.wnext = n), (o.whave = o.wsize))
                                                  : ((o.wnext += r), o.wnext === o.wsize && (o.wnext = 0), o.whave < o.wsize && (o.whave += r)));
                                        return 0;
                                    }
                                    var c;
                                    var h;
                                    var d = t('../utils/common');
                                    var p = t('./adler32');
                                    var m = t('./crc32');
                                    var g = t('./inffast');
                                    var y = t('./inftrees');
                                    var b = 1;
                                    var v = 2;
                                    var _ = 0;
                                    var w = -2;
                                    var T = 1;
                                    var S = 12;
                                    var k = 30;
                                    var A = 852;
                                    var x = 592;
                                    var O = true;
                                    i.inflateReset = s;
                                    i.inflateReset2 = a;
                                    i.inflateResetKeep = o;
                                    i.inflateInit = function (t) {
                                        return u(t, 15);
                                    };
                                    i.inflateInit2 = u;
                                    i.inflate = function (t, e) {
                                        var i;
                                        var r;
                                        var o;
                                        var s;
                                        var a;
                                        var u;
                                        var c;
                                        var h;
                                        var A;
                                        var x;
                                        var O;
                                        var M;
                                        var E;
                                        var I;
                                        var N;
                                        var C;
                                        var R;
                                        var L;
                                        var D;
                                        var $;
                                        var j;
                                        var B;
                                        var U;
                                        var P;
                                        var q = 0;
                                        var z = new d.Buf8(4);
                                        var F = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
                                        if (!t || !t.state || !t.output || (!t.input && 0 !== t.avail_in)) {
                                            return w;
                                        }
                                        if ((i = t.state).mode === S) {
                                            i.mode = 13;
                                        }
                                        a = t.next_out;
                                        o = t.output;
                                        c = t.avail_out;
                                        s = t.next_in;
                                        r = t.input;
                                        u = t.avail_in;
                                        h = i.hold;
                                        A = i.bits;
                                        x = u;
                                        O = c;
                                        B = _;
                                        t: for (;;) {
                                            switch (i.mode) {
                                                case T:
                                                    if (0 === i.wrap) {
                                                        i.mode = 13;
                                                        break;
                                                    }
                                                    for (; A < 16; ) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        u--;
                                                        h += r[s++] << A;
                                                        A += 8;
                                                    }
                                                    if (2 & i.wrap && 35615 === h) {
                                                        i.check = 0;
                                                        z[0] = 255 & h;
                                                        z[1] = (h >>> 8) & 255;
                                                        i.check = m(i.check, z, 2, 0);
                                                        h = 0;
                                                        A = 0;
                                                        i.mode = 2;
                                                        break;
                                                    }
                                                    i.flags = 0;
                                                    if (i.head) {
                                                        i.head.done = false;
                                                    }
                                                    if (!(1 & i.wrap) || (((255 & h) << 8) + (h >> 8)) % 31) {
                                                        t.msg = 'incorrect header check';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    if (8 != (15 & h)) {
                                                        t.msg = 'unknown compression method';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    A -= 4;
                                                    j = 8 + (15 & (h >>>= 4));
                                                    if (0 === i.wbits) i.wbits = j;
                                                    else if (j > i.wbits) {
                                                        t.msg = 'invalid window size';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    i.dmax = 1 << j;
                                                    t.adler = i.check = 1;
                                                    i.mode = 512 & h ? 10 : S;
                                                    h = 0;
                                                    A = 0;
                                                    break;
                                                case 2:
                                                    for (; A < 16; ) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        u--;
                                                        h += r[s++] << A;
                                                        A += 8;
                                                    }
                                                    i.flags = h;
                                                    if (8 != (255 & i.flags)) {
                                                        t.msg = 'unknown compression method';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    if (57344 & i.flags) {
                                                        t.msg = 'unknown header flags set';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    if (i.head) {
                                                        i.head.text = (h >> 8) & 1;
                                                    }
                                                    if (512 & i.flags) {
                                                        z[0] = 255 & h;
                                                        z[1] = (h >>> 8) & 255;
                                                        i.check = m(i.check, z, 2, 0);
                                                    }
                                                    h = 0;
                                                    A = 0;
                                                    i.mode = 3;
                                                case 3:
                                                    for (; A < 32; ) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        u--;
                                                        h += r[s++] << A;
                                                        A += 8;
                                                    }
                                                    if (i.head) {
                                                        i.head.time = h;
                                                    }
                                                    if (512 & i.flags) {
                                                        z[0] = 255 & h;
                                                        z[1] = (h >>> 8) & 255;
                                                        z[2] = (h >>> 16) & 255;
                                                        z[3] = (h >>> 24) & 255;
                                                        i.check = m(i.check, z, 4, 0);
                                                    }
                                                    h = 0;
                                                    A = 0;
                                                    i.mode = 4;
                                                case 4:
                                                    for (; A < 16; ) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        u--;
                                                        h += r[s++] << A;
                                                        A += 8;
                                                    }
                                                    if (i.head) {
                                                        i.head.xflags = 255 & h;
                                                        i.head.os = h >> 8;
                                                    }
                                                    if (512 & i.flags) {
                                                        z[0] = 255 & h;
                                                        z[1] = (h >>> 8) & 255;
                                                        i.check = m(i.check, z, 2, 0);
                                                    }
                                                    h = 0;
                                                    A = 0;
                                                    i.mode = 5;
                                                case 5:
                                                    if (1024 & i.flags) {
                                                        for (; A < 16; ) {
                                                            if (0 === u) {
                                                                break t;
                                                            }
                                                            u--;
                                                            h += r[s++] << A;
                                                            A += 8;
                                                        }
                                                        i.length = h;
                                                        if (i.head) {
                                                            i.head.extra_len = h;
                                                        }
                                                        if (512 & i.flags) {
                                                            z[0] = 255 & h;
                                                            z[1] = (h >>> 8) & 255;
                                                            i.check = m(i.check, z, 2, 0);
                                                        }
                                                        h = 0;
                                                        A = 0;
                                                    } else {
                                                        if (i.head) {
                                                            i.head.extra = null;
                                                        }
                                                    }
                                                    i.mode = 6;
                                                case 6:
                                                    if (
                                                        1024 & i.flags &&
                                                        ((M = i.length) > u && (M = u),
                                                        M &&
                                                            (i.head &&
                                                                ((j = i.head.extra_len - i.length),
                                                                i.head.extra || (i.head.extra = new Array(i.head.extra_len)),
                                                                d.arraySet(i.head.extra, r, s, M, j)),
                                                            512 & i.flags && (i.check = m(i.check, r, M, s)),
                                                            (u -= M),
                                                            (s += M),
                                                            (i.length -= M)),
                                                        i.length)
                                                    ) {
                                                        break t;
                                                    }
                                                    i.length = 0;
                                                    i.mode = 7;
                                                case 7:
                                                    if (2048 & i.flags) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        M = 0;
                                                        do {
                                                            j = r[s + M++];
                                                            if (i.head && j && i.length < 65536) {
                                                                i.head.name += String.fromCharCode(j);
                                                            }
                                                        } while (j && M < u);
                                                        if (512 & i.flags) {
                                                            i.check = m(i.check, r, M, s);
                                                        }
                                                        u -= M;
                                                        s += M;
                                                        if (j) {
                                                            break t;
                                                        }
                                                    } else {
                                                        if (i.head) {
                                                            i.head.name = null;
                                                        }
                                                    }
                                                    i.length = 0;
                                                    i.mode = 8;
                                                case 8:
                                                    if (4096 & i.flags) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        M = 0;
                                                        do {
                                                            j = r[s + M++];
                                                            if (i.head && j && i.length < 65536) {
                                                                i.head.comment += String.fromCharCode(j);
                                                            }
                                                        } while (j && M < u);
                                                        if (512 & i.flags) {
                                                            i.check = m(i.check, r, M, s);
                                                        }
                                                        u -= M;
                                                        s += M;
                                                        if (j) {
                                                            break t;
                                                        }
                                                    } else {
                                                        if (i.head) {
                                                            i.head.comment = null;
                                                        }
                                                    }
                                                    i.mode = 9;
                                                case 9:
                                                    if (512 & i.flags) {
                                                        for (; A < 16; ) {
                                                            if (0 === u) {
                                                                break t;
                                                            }
                                                            u--;
                                                            h += r[s++] << A;
                                                            A += 8;
                                                        }
                                                        if (h !== (65535 & i.check)) {
                                                            t.msg = 'header crc mismatch';
                                                            i.mode = k;
                                                            break;
                                                        }
                                                        h = 0;
                                                        A = 0;
                                                    }
                                                    if (i.head) {
                                                        i.head.hcrc = (i.flags >> 9) & 1;
                                                        i.head.done = true;
                                                    }
                                                    t.adler = i.check = 0;
                                                    i.mode = S;
                                                    break;
                                                case 10:
                                                    for (; A < 32; ) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        u--;
                                                        h += r[s++] << A;
                                                        A += 8;
                                                    }
                                                    t.adler = i.check = n(h);
                                                    h = 0;
                                                    A = 0;
                                                    i.mode = 11;
                                                case 11:
                                                    if (0 === i.havedict) {
                                                        t.next_out = a;
                                                        t.avail_out = c;
                                                        t.next_in = s;
                                                        t.avail_in = u;
                                                        i.hold = h;
                                                        i.bits = A;
                                                        return 2;
                                                    }
                                                    t.adler = i.check = 1;
                                                    i.mode = S;
                                                case S:
                                                    if (5 === e || 6 === e) {
                                                        break t;
                                                    }
                                                case 13:
                                                    if (i.last) {
                                                        h >>>= 7 & A;
                                                        A -= 7 & A;
                                                        i.mode = 27;
                                                        break;
                                                    }
                                                    for (; A < 3; ) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        u--;
                                                        h += r[s++] << A;
                                                        A += 8;
                                                    }
                                                    switch (((i.last = 1 & h), (A -= 1), 3 & (h >>>= 1))) {
                                                        case 0:
                                                            i.mode = 14;
                                                            break;
                                                        case 1:
                                                            f(i);
                                                            i.mode = 20;
                                                            if (6 === e) {
                                                                h >>>= 2;
                                                                A -= 2;
                                                                break t;
                                                            }
                                                            break;
                                                        case 2:
                                                            i.mode = 17;
                                                            break;
                                                        case 3:
                                                            t.msg = 'invalid block type';
                                                            i.mode = k;
                                                    }
                                                    h >>>= 2;
                                                    A -= 2;
                                                    break;
                                                case 14:
                                                    for (h >>>= 7 & A, A -= 7 & A; A < 32; ) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        u--;
                                                        h += r[s++] << A;
                                                        A += 8;
                                                    }
                                                    if ((65535 & h) != ((h >>> 16) ^ 65535)) {
                                                        t.msg = 'invalid stored block lengths';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    i.length = 65535 & h;
                                                    h = 0;
                                                    A = 0;
                                                    i.mode = 15;
                                                    if (6 === e) {
                                                        break t;
                                                    }
                                                case 15:
                                                    i.mode = 16;
                                                case 16:
                                                    if ((M = i.length)) {
                                                        if (M > u) {
                                                            M = u;
                                                        }
                                                        if (M > c) {
                                                            M = c;
                                                        }
                                                        if (0 === M) {
                                                            break t;
                                                        }
                                                        d.arraySet(o, r, s, M, a);
                                                        u -= M;
                                                        s += M;
                                                        c -= M;
                                                        a += M;
                                                        i.length -= M;
                                                        break;
                                                    }
                                                    i.mode = S;
                                                    break;
                                                case 17:
                                                    for (; A < 14; ) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        u--;
                                                        h += r[s++] << A;
                                                        A += 8;
                                                    }
                                                    i.nlen = 257 + (31 & h);
                                                    h >>>= 5;
                                                    A -= 5;
                                                    i.ndist = 1 + (31 & h);
                                                    h >>>= 5;
                                                    A -= 5;
                                                    i.ncode = 4 + (15 & h);
                                                    h >>>= 4;
                                                    A -= 4;
                                                    if (i.nlen > 286 || i.ndist > 30) {
                                                        t.msg = 'too many length or distance symbols';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    i.have = 0;
                                                    i.mode = 18;
                                                case 18:
                                                    for (; i.have < i.ncode; ) {
                                                        for (; A < 3; ) {
                                                            if (0 === u) {
                                                                break t;
                                                            }
                                                            u--;
                                                            h += r[s++] << A;
                                                            A += 8;
                                                        }
                                                        i.lens[F[i.have++]] = 7 & h;
                                                        h >>>= 3;
                                                        A -= 3;
                                                    }
                                                    for (; i.have < 19; ) {
                                                        i.lens[F[i.have++]] = 0;
                                                    }
                                                    i.lencode = i.lendyn;
                                                    i.lenbits = 7;
                                                    U = {
                                                        bits: i.lenbits
                                                    };
                                                    B = y(0, i.lens, 0, 19, i.lencode, 0, i.work, U);
                                                    i.lenbits = U.bits;
                                                    if (B) {
                                                        t.msg = 'invalid code lengths set';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    i.have = 0;
                                                    i.mode = 19;
                                                case 19:
                                                    for (; i.have < i.nlen + i.ndist; ) {
                                                        for (; (C = ((q = i.lencode[h & ((1 << i.lenbits) - 1)]) >>> 16) & 255), (R = 65535 & q), !((N = q >>> 24) <= A); ) {
                                                            if (0 === u) {
                                                                break t;
                                                            }
                                                            u--;
                                                            h += r[s++] << A;
                                                            A += 8;
                                                        }
                                                        if (R < 16) {
                                                            h >>>= N;
                                                            A -= N;
                                                            i.lens[i.have++] = R;
                                                        } else {
                                                            if (16 === R) {
                                                                for (P = N + 2; A < P; ) {
                                                                    if (0 === u) {
                                                                        break t;
                                                                    }
                                                                    u--;
                                                                    h += r[s++] << A;
                                                                    A += 8;
                                                                }
                                                                h >>>= N;
                                                                A -= N;
                                                                if (0 === i.have) {
                                                                    t.msg = 'invalid bit length repeat';
                                                                    i.mode = k;
                                                                    break;
                                                                }
                                                                j = i.lens[i.have - 1];
                                                                M = 3 + (3 & h);
                                                                h >>>= 2;
                                                                A -= 2;
                                                            } else if (17 === R) {
                                                                for (P = N + 3; A < P; ) {
                                                                    if (0 === u) {
                                                                        break t;
                                                                    }
                                                                    u--;
                                                                    h += r[s++] << A;
                                                                    A += 8;
                                                                }
                                                                A -= N;
                                                                j = 0;
                                                                M = 3 + (7 & (h >>>= N));
                                                                h >>>= 3;
                                                                A -= 3;
                                                            } else {
                                                                for (P = N + 7; A < P; ) {
                                                                    if (0 === u) {
                                                                        break t;
                                                                    }
                                                                    u--;
                                                                    h += r[s++] << A;
                                                                    A += 8;
                                                                }
                                                                A -= N;
                                                                j = 0;
                                                                M = 11 + (127 & (h >>>= N));
                                                                h >>>= 7;
                                                                A -= 7;
                                                            }
                                                            if (i.have + M > i.nlen + i.ndist) {
                                                                t.msg = 'invalid bit length repeat';
                                                                i.mode = k;
                                                                break;
                                                            }
                                                            for (; M--; ) {
                                                                i.lens[i.have++] = j;
                                                            }
                                                        }
                                                    }
                                                    if (i.mode === k) {
                                                        break;
                                                    }
                                                    if (0 === i.lens[256]) {
                                                        t.msg = 'invalid code -- missing end-of-block';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    i.lenbits = 9;
                                                    U = {
                                                        bits: i.lenbits
                                                    };
                                                    B = y(b, i.lens, 0, i.nlen, i.lencode, 0, i.work, U);
                                                    i.lenbits = U.bits;
                                                    if (B) {
                                                        t.msg = 'invalid literal/lengths set';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    i.distbits = 6;
                                                    i.distcode = i.distdyn;
                                                    U = {
                                                        bits: i.distbits
                                                    };
                                                    B = y(v, i.lens, i.nlen, i.ndist, i.distcode, 0, i.work, U);
                                                    i.distbits = U.bits;
                                                    if (B) {
                                                        t.msg = 'invalid distances set';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    i.mode = 20;
                                                    if (6 === e) {
                                                        break t;
                                                    }
                                                case 20:
                                                    i.mode = 21;
                                                case 21:
                                                    if (u >= 6 && c >= 258) {
                                                        t.next_out = a;
                                                        t.avail_out = c;
                                                        t.next_in = s;
                                                        t.avail_in = u;
                                                        i.hold = h;
                                                        i.bits = A;
                                                        g(t, O);
                                                        a = t.next_out;
                                                        o = t.output;
                                                        c = t.avail_out;
                                                        s = t.next_in;
                                                        r = t.input;
                                                        u = t.avail_in;
                                                        h = i.hold;
                                                        A = i.bits;
                                                        if (i.mode === S) {
                                                            i.back = -1;
                                                        }
                                                        break;
                                                    }
                                                    for (i.back = 0; (C = ((q = i.lencode[h & ((1 << i.lenbits) - 1)]) >>> 16) & 255), (R = 65535 & q), !((N = q >>> 24) <= A); ) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        u--;
                                                        h += r[s++] << A;
                                                        A += 8;
                                                    }
                                                    if (C && 0 == (240 & C)) {
                                                        for (
                                                            L = N, D = C, $ = R;
                                                            (C = ((q = i.lencode[$ + ((h & ((1 << (L + D)) - 1)) >> L)]) >>> 16) & 255),
                                                                (R = 65535 & q),
                                                                !(L + (N = q >>> 24) <= A);

                                                        ) {
                                                            if (0 === u) {
                                                                break t;
                                                            }
                                                            u--;
                                                            h += r[s++] << A;
                                                            A += 8;
                                                        }
                                                        h >>>= L;
                                                        A -= L;
                                                        i.back += L;
                                                    }
                                                    h >>>= N;
                                                    A -= N;
                                                    i.back += N;
                                                    i.length = R;
                                                    if (0 === C) {
                                                        i.mode = 26;
                                                        break;
                                                    }
                                                    if (32 & C) {
                                                        i.back = -1;
                                                        i.mode = S;
                                                        break;
                                                    }
                                                    if (64 & C) {
                                                        t.msg = 'invalid literal/length code';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    i.extra = 15 & C;
                                                    i.mode = 22;
                                                case 22:
                                                    if (i.extra) {
                                                        for (P = i.extra; A < P; ) {
                                                            if (0 === u) {
                                                                break t;
                                                            }
                                                            u--;
                                                            h += r[s++] << A;
                                                            A += 8;
                                                        }
                                                        i.length += h & ((1 << i.extra) - 1);
                                                        h >>>= i.extra;
                                                        A -= i.extra;
                                                        i.back += i.extra;
                                                    }
                                                    i.was = i.length;
                                                    i.mode = 23;
                                                case 23:
                                                    for (; (C = ((q = i.distcode[h & ((1 << i.distbits) - 1)]) >>> 16) & 255), (R = 65535 & q), !((N = q >>> 24) <= A); ) {
                                                        if (0 === u) {
                                                            break t;
                                                        }
                                                        u--;
                                                        h += r[s++] << A;
                                                        A += 8;
                                                    }
                                                    if (0 == (240 & C)) {
                                                        for (
                                                            L = N, D = C, $ = R;
                                                            (C = ((q = i.distcode[$ + ((h & ((1 << (L + D)) - 1)) >> L)]) >>> 16) & 255),
                                                                (R = 65535 & q),
                                                                !(L + (N = q >>> 24) <= A);

                                                        ) {
                                                            if (0 === u) {
                                                                break t;
                                                            }
                                                            u--;
                                                            h += r[s++] << A;
                                                            A += 8;
                                                        }
                                                        h >>>= L;
                                                        A -= L;
                                                        i.back += L;
                                                    }
                                                    h >>>= N;
                                                    A -= N;
                                                    i.back += N;
                                                    if (64 & C) {
                                                        t.msg = 'invalid distance code';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    i.offset = R;
                                                    i.extra = 15 & C;
                                                    i.mode = 24;
                                                case 24:
                                                    if (i.extra) {
                                                        for (P = i.extra; A < P; ) {
                                                            if (0 === u) {
                                                                break t;
                                                            }
                                                            u--;
                                                            h += r[s++] << A;
                                                            A += 8;
                                                        }
                                                        i.offset += h & ((1 << i.extra) - 1);
                                                        h >>>= i.extra;
                                                        A -= i.extra;
                                                        i.back += i.extra;
                                                    }
                                                    if (i.offset > i.dmax) {
                                                        t.msg = 'invalid distance too far back';
                                                        i.mode = k;
                                                        break;
                                                    }
                                                    i.mode = 25;
                                                case 25:
                                                    if (0 === c) {
                                                        break t;
                                                    }
                                                    M = O - c;
                                                    if (i.offset > M) {
                                                        if ((M = i.offset - M) > i.whave && i.sane) {
                                                            t.msg = 'invalid distance too far back';
                                                            i.mode = k;
                                                            break;
                                                        }
                                                        M > i.wnext ? ((M -= i.wnext), (E = i.wsize - M)) : (E = i.wnext - M);
                                                        if (M > i.length) {
                                                            M = i.length;
                                                        }
                                                        I = i.window;
                                                    } else {
                                                        I = o;
                                                        E = a - i.offset;
                                                        M = i.length;
                                                    }
                                                    if (M > c) {
                                                        M = c;
                                                    }
                                                    c -= M;
                                                    i.length -= M;
                                                    do {
                                                        o[a++] = I[E++];
                                                    } while (--M);
                                                    if (0 === i.length) {
                                                        i.mode = 21;
                                                    }
                                                    break;
                                                case 26:
                                                    if (0 === c) {
                                                        break t;
                                                    }
                                                    o[a++] = i.length;
                                                    c--;
                                                    i.mode = 21;
                                                    break;
                                                case 27:
                                                    if (i.wrap) {
                                                        for (; A < 32; ) {
                                                            if (0 === u) {
                                                                break t;
                                                            }
                                                            u--;
                                                            h |= r[s++] << A;
                                                            A += 8;
                                                        }
                                                        O -= c;
                                                        t.total_out += O;
                                                        i.total += O;
                                                        if (O) {
                                                            t.adler = i.check = i.flags ? m(i.check, o, O, a - O) : p(i.check, o, O, a - O);
                                                        }
                                                        O = c;
                                                        if ((i.flags ? h : n(h)) !== i.check) {
                                                            t.msg = 'incorrect data check';
                                                            i.mode = k;
                                                            break;
                                                        }
                                                        h = 0;
                                                        A = 0;
                                                    }
                                                    i.mode = 28;
                                                case 28:
                                                    if (i.wrap && i.flags) {
                                                        for (; A < 32; ) {
                                                            if (0 === u) {
                                                                break t;
                                                            }
                                                            u--;
                                                            h += r[s++] << A;
                                                            A += 8;
                                                        }
                                                        if (h !== (4294967295 & i.total)) {
                                                            t.msg = 'incorrect length check';
                                                            i.mode = k;
                                                            break;
                                                        }
                                                        h = 0;
                                                        A = 0;
                                                    }
                                                    i.mode = 29;
                                                case 29:
                                                    B = 1;
                                                    break t;
                                                case k:
                                                    B = -3;
                                                    break t;
                                                case 31:
                                                    return -4;
                                                default:
                                                    return w;
                                            }
                                        }
                                        t.next_out = a;
                                        t.avail_out = c;
                                        t.next_in = s;
                                        t.avail_in = u;
                                        i.hold = h;
                                        i.bits = A;
                                        return (i.wsize || (O !== t.avail_out && i.mode < k && (i.mode < 27 || 4 !== e))) && l(t, t.output, t.next_out, O - t.avail_out)
                                            ? ((i.mode = 31), -4)
                                            : ((x -= t.avail_in),
                                              (O -= t.avail_out),
                                              (t.total_in += x),
                                              (t.total_out += O),
                                              (i.total += O),
                                              i.wrap && O && (t.adler = i.check = i.flags ? m(i.check, o, O, t.next_out - O) : p(i.check, o, O, t.next_out - O)),
                                              (t.data_type = i.bits + (i.last ? 64 : 0) + (i.mode === S ? 128 : 0) + (20 === i.mode || 15 === i.mode ? 256 : 0)),
                                              ((0 === x && 0 === O) || 4 === e) && B === _ && (B = -5),
                                              B);
                                    };
                                    i.inflateEnd = function (t) {
                                        if (!t || !t.state) {
                                            return w;
                                        }
                                        var e = t.state;
                                        if (e.window) {
                                            e.window = null;
                                        }
                                        t.state = null;
                                        return _;
                                    };
                                    i.inflateGetHeader = function (t, e) {
                                        var i;
                                        return t && t.state ? (0 == (2 & (i = t.state).wrap) ? w : ((i.head = e), (e.done = false), _)) : w;
                                    };
                                    i.inflateSetDictionary = function (t, e) {
                                        var i;
                                        var n = e.length;
                                        return t && t.state
                                            ? 0 !== (i = t.state).wrap && 11 !== i.mode
                                                ? w
                                                : 11 === i.mode && p(1, e, n, 0) !== i.check
                                                ? -3
                                                : l(t, e, n, n)
                                                ? ((i.mode = 31), -4)
                                                : ((i.havedict = 1), _)
                                            : w;
                                    };
                                    i.inflateInfo = 'pako inflate (from Nodeca project)';
                                },
                                {
                                    '../utils/common': 1,
                                    './adler32': 3,
                                    './crc32': 5,
                                    './inffast': 7,
                                    './inftrees': 9
                                }
                            ],
                            9: [
                                function (t, e, i) {
                                    var n = t('../utils/common');
                                    var r = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0];
                                    var o = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78];
                                    var s = [
                                        1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385,
                                        24577, 0, 0
                                    ];
                                    var a = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
                                    e.exports = function (t, e, i, u, f, l, c, h) {
                                        var d;
                                        var p;
                                        var m;
                                        var g;
                                        var y;
                                        var b;
                                        var v;
                                        var _;
                                        var w;
                                        var T = h.bits;
                                        var S = 0;
                                        var k = 0;
                                        var A = 0;
                                        var x = 0;
                                        var O = 0;
                                        var M = 0;
                                        var E = 0;
                                        var I = 0;
                                        var N = 0;
                                        var C = 0;
                                        var R = null;
                                        var L = 0;
                                        var D = new n.Buf16(16);
                                        var $ = new n.Buf16(16);
                                        var j = null;
                                        var B = 0;
                                        for (S = 0; S <= 15; S++) {
                                            D[S] = 0;
                                        }
                                        for (k = 0; k < u; k++) {
                                            D[e[i + k]]++;
                                        }
                                        for (O = T, x = 15; x >= 1 && 0 === D[x]; x--) {}
                                        if (O > x) {
                                            O = x;
                                        }
                                        if (0 === x) {
                                            f[l++] = 20971520;
                                            f[l++] = 20971520;
                                            h.bits = 1;
                                            return 0;
                                        }
                                        for (A = 1; A < x && 0 === D[A]; A++) {}
                                        for (O < A && (O = A), I = 1, S = 1; S <= 15; S++) {
                                            I <<= 1;
                                            if ((I -= D[S]) < 0) {
                                                return -1;
                                            }
                                        }
                                        if (I > 0 && (0 === t || 1 !== x)) {
                                            return -1;
                                        }
                                        for ($[1] = 0, S = 1; S < 15; S++) {
                                            $[S + 1] = $[S] + D[S];
                                        }
                                        for (k = 0; k < u; k++) {
                                            if (0 !== e[i + k]) {
                                                c[$[e[i + k]]++] = k;
                                            }
                                        }
                                        0 === t ? ((R = j = c), (b = 19)) : 1 === t ? ((R = r), (L -= 257), (j = o), (B -= 257), (b = 256)) : ((R = s), (j = a), (b = -1));
                                        C = 0;
                                        k = 0;
                                        S = A;
                                        y = l;
                                        M = O;
                                        E = 0;
                                        m = -1;
                                        g = (N = 1 << O) - 1;
                                        if ((1 === t && N > 852) || (2 === t && N > 592)) {
                                            return 1;
                                        }
                                        for (;;) {
                                            v = S - E;
                                            c[k] < b ? ((_ = 0), (w = c[k])) : c[k] > b ? ((_ = j[B + c[k]]), (w = R[L + c[k]])) : ((_ = 96), (w = 0));
                                            d = 1 << (S - E);
                                            A = p = 1 << M;
                                            do {
                                                f[y + (C >> E) + (p -= d)] = (v << 24) | (_ << 16) | w | 0;
                                            } while (0 !== p);
                                            for (d = 1 << (S - 1); C & d; ) {
                                                d >>= 1;
                                            }
                                            0 !== d ? ((C &= d - 1), (C += d)) : (C = 0);
                                            k++;
                                            if (0 == --D[S]) {
                                                if (S === x) {
                                                    break;
                                                }
                                                S = e[i + c[k]];
                                            }
                                            if (S > O && (C & g) !== m) {
                                                for (0 === E && (E = O), y += A, I = 1 << (M = S - E); M + E < x && !((I -= D[M + E]) <= 0); ) {
                                                    M++;
                                                    I <<= 1;
                                                }
                                                N += 1 << M;
                                                if ((1 === t && N > 852) || (2 === t && N > 592)) {
                                                    return 1;
                                                }
                                                f[(m = C & g)] = (O << 24) | (M << 16) | (y - l) | 0;
                                            }
                                        }
                                        if (0 !== C) {
                                            f[y + C] = ((S - E) << 24) | 4194304 | 0;
                                        }
                                        h.bits = O;
                                        return 0;
                                    };
                                },
                                {
                                    '../utils/common': 1
                                }
                            ],
                            10: [
                                function (t, e, i) {
                                    e.exports = {
                                        2: 'need dictionary',
                                        1: 'stream end',
                                        0: '',
                                        '-1': 'file error',
                                        '-2': 'stream error',
                                        '-3': 'data error',
                                        '-4': 'insufficient memory',
                                        '-5': 'buffer error',
                                        '-6': 'incompatible version'
                                    };
                                },
                                {}
                            ],
                            11: [
                                function (t, e, i) {
                                    e.exports = function () {
                                        this.input = null;
                                        this.next_in = 0;
                                        this.avail_in = 0;
                                        this.total_in = 0;
                                        this.output = null;
                                        this.next_out = 0;
                                        this.avail_out = 0;
                                        this.total_out = 0;
                                        this.msg = '';
                                        this.state = null;
                                        this.data_type = 2;
                                        this.adler = 0;
                                    };
                                },
                                {}
                            ],
                            '/lib/inflate.js': [
                                function (t, e, i) {
                                    function n(t) {
                                        if (!(this instanceof n)) {
                                            return new n(t);
                                        }
                                        this.options = s.assign(
                                            {
                                                chunkSize: 16384,
                                                windowBits: 0,
                                                to: ''
                                            },
                                            t || {}
                                        );
                                        var e = this.options;
                                        if (e.raw && e.windowBits >= 0 && e.windowBits < 16) {
                                            e.windowBits = -e.windowBits;
                                            if (0 === e.windowBits) {
                                                e.windowBits = -15;
                                            }
                                        }
                                        !(e.windowBits >= 0 && e.windowBits < 16) || (t && t.windowBits) || (e.windowBits += 32);
                                        if (e.windowBits > 15 && e.windowBits < 48 && 0 == (15 & e.windowBits)) {
                                            e.windowBits |= 15;
                                        }
                                        this.err = 0;
                                        this.msg = '';
                                        this.ended = false;
                                        this.chunks = [];
                                        this.strm = new l();
                                        this.strm.avail_out = 0;
                                        var i = o.inflateInit2(this.strm, e.windowBits);
                                        if (i !== u.Z_OK) {
                                            throw new Error(f[i]);
                                        }
                                        this.header = new c();
                                        o.inflateGetHeader(this.strm, this.header);
                                    }
                                    function r(t, e) {
                                        var i = new n(e);
                                        i.push(t, true);
                                        if (i.err) {
                                            throw i.msg || f[i.err];
                                        }
                                        return i.result;
                                    }
                                    var o = t('./zlib/inflate');
                                    var s = t('./utils/common');
                                    var a = t('./utils/strings');
                                    var u = t('./zlib/constants');
                                    var f = t('./zlib/messages');
                                    var l = t('./zlib/zstream');
                                    var c = t('./zlib/gzheader');
                                    var h = Object.prototype.toString;
                                    n.prototype.push = function (t, e) {
                                        var i;
                                        var n;
                                        var r;
                                        var f;
                                        var l;
                                        var c;
                                        var d = this.strm;
                                        var p = this.options.chunkSize;
                                        var m = this.options.dictionary;
                                        var g = false;
                                        if (this.ended) {
                                            return false;
                                        }
                                        n = e === ~~e ? e : true === e ? u.Z_FINISH : u.Z_NO_FLUSH;
                                        'string' == typeof t
                                            ? (d.input = a.binstring2buf(t))
                                            : '[object ArrayBuffer]' === h.call(t)
                                            ? (d.input = new Uint8Array(t))
                                            : (d.input = t);
                                        d.next_in = 0;
                                        d.avail_in = d.input.length;
                                        do {
                                            if (0 === d.avail_out) {
                                                d.output = new s.Buf8(p);
                                                d.next_out = 0;
                                                d.avail_out = p;
                                            }
                                            if ((i = o.inflate(d, u.Z_NO_FLUSH)) === u.Z_NEED_DICT && m) {
                                                c = 'string' == typeof m ? a.string2buf(m) : '[object ArrayBuffer]' === h.call(m) ? new Uint8Array(m) : m;
                                                i = o.inflateSetDictionary(this.strm, c);
                                            }
                                            if (i === u.Z_BUF_ERROR && true === g) {
                                                i = u.Z_OK;
                                                g = false;
                                            }
                                            if (i !== u.Z_STREAM_END && i !== u.Z_OK) {
                                                this.onEnd(i);
                                                this.ended = true;
                                                return false;
                                            }
                                            if (d.next_out) {
                                                (0 !== d.avail_out && i !== u.Z_STREAM_END && (0 !== d.avail_in || (n !== u.Z_FINISH && n !== u.Z_SYNC_FLUSH))) ||
                                                    ('string' === this.options.to
                                                        ? ((r = a.utf8border(d.output, d.next_out)),
                                                          (f = d.next_out - r),
                                                          (l = a.buf2string(d.output, r)),
                                                          (d.next_out = f),
                                                          (d.avail_out = p - f),
                                                          f && s.arraySet(d.output, d.output, r, f, 0),
                                                          this.onData(l))
                                                        : this.onData(s.shrinkBuf(d.output, d.next_out)));
                                            }
                                            if (0 === d.avail_in && 0 === d.avail_out) {
                                                g = true;
                                            }
                                        } while ((d.avail_in > 0 || 0 === d.avail_out) && i !== u.Z_STREAM_END);
                                        if (i === u.Z_STREAM_END) {
                                            n = u.Z_FINISH;
                                        }
                                        return n === u.Z_FINISH
                                            ? ((i = o.inflateEnd(this.strm)), this.onEnd(i), (this.ended = true), i === u.Z_OK)
                                            : n !== u.Z_SYNC_FLUSH || (this.onEnd(u.Z_OK), (d.avail_out = 0), true);
                                    };
                                    n.prototype.onData = function (t) {
                                        this.chunks.push(t);
                                    };
                                    n.prototype.onEnd = function (t) {
                                        if (t === u.Z_OK) {
                                            'string' === this.options.to ? (this.result = this.chunks.join('')) : (this.result = s.flattenChunks(this.chunks));
                                        }
                                        this.chunks = [];
                                        this.err = t;
                                        this.msg = this.strm.msg;
                                    };
                                    i.Inflate = n;
                                    i.inflate = r;
                                    i.inflateRaw = function (t, e) {
                                        (e = e || {}).raw = true;
                                        return r(t, e);
                                    };
                                    i.ungzip = r;
                                },
                                {
                                    './utils/common': 1,
                                    './utils/strings': 2,
                                    './zlib/constants': 4,
                                    './zlib/gzheader': 6,
                                    './zlib/inflate': 8,
                                    './zlib/messages': 10,
                                    './zlib/zstream': 11
                                }
                            ]
                        },
                        {},
                        []
                    )('/lib/inflate.js');
                });
            })(pako_inflate_min, pako_inflate_min.exports);
            var pako_inflate_minExports = pako_inflate_min.exports;
            var pako = getDefaultExportFromCjs(pako_inflate_minExports);
            var STATUS = {
                WAIT_RECONNECT: 'wait_reconnect',
                CLOSED: 'closed',
                CONNECTING: 'connecting',
                RECONNECTING: 'reconnecting',
                OPEN: 'open'
            };
            var MAX_RECONNECT_TIMES = 5;
            var MAX_TIMEOUT_COMBO = 3;
            var MAX_SESSION_RETRY_TIMES = 1;
            var TIMEOUT = 5000;
            var HEARTBEAT_RATE = 45000;
            var MAGIC = {
                HEARTBEAT: 0,
                TITAN: 10
            };
            var CMD = {
                HEARTBEAT: 0,
                TITAN: 102,
                API: 101
            };
            var RESERVE = 1;
            var COMMAND$2 = {
                SESSION: 'titan.session'
            };
            var PROTOCOL$3 = {
                SESSION: 1,
                API: 2
            };
            var COMPRESS = {
                GZIP: 1,
                UNGZIP: 0
            };
            var TOKEN_ERROR_CODE = [622, 623, 624, 626, 627, 716];
            var { TitanDownstream: TitanDownstream } = pb.base.msg;
            var url = 'bjectSymhasOwnProp-0123456789ABCDEFGHIJKLMNQRTUVWXYZ_dfgiklquvxz';
            var encodeContent = (t) => {
                var { magic: e, cmd: i, ctx: n, reserve: r, payload: o } = t;
                var s = (o && o.byteLength) || 0;
                var a = new ArrayBuffer(16 + s);
                var u = new DataView(a);
                u.setInt16(0, e, false);
                u.setInt16(2, i, false);
                u.setInt32(4, n, false);
                u.setInt32(8, r, false);
                u.setInt32(12, s, false);
                for (var f = 0; f < s; f++) {
                    u.setUint8(16 + f, o[f], false);
                }
                return a;
            };
            var decodeContent = (t) => {
                var e = new DataView(t, 0, t.byteLength);
                var i = e.getInt16(0, false);
                var n = e.getInt16(2, false);
                var r = e.getInt32(4, false);
                var o = e.getInt32(8, false);
                var s = e.getInt32(12, false);
                var a = new Uint8Array(t, 16);
                try {
                    a = TitanDownstream.decode(a);
                    var { compress: u, body: f, extension: l } = a;
                    if (u === COMPRESS.GZIP) {
                        if (f instanceof Uint8Array && f.byteLength) {
                            a.body = pako.ungzip(f);
                        }
                        if (l instanceof Uint8Array && l.byteLength) {
                            a.extension = pako.ungzip(l);
                        }
                    }
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                    throw t;
                }
                return {
                    magic: i,
                    cmd: n,
                    ctx: r,
                    reserve: o,
                    bodyLen: s,
                    payload: a
                };
            };
            var getTitanStorage = function (t) {
                if (void 0 === t) {
                    t = '';
                }
                return {
                    deviceId: '' + t + Date.now() + '_' + nanoid()
                };
            };
            var tryDo = function (t, e) {
                if (void 0 === e) {
                    e = null;
                }
                try {
                    var i = t();
                    return null == i ? e : i;
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                    return e;
                }
            };
            var jsonParse = (t, e) => {
                if ('string' != typeof t) {
                    return e;
                }
                var i;
                try {
                    i = JSON.parse(t) || e;
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                    i = e;
                }
                return i;
            };
            var nanoid = (t) => {
                t = t || 21;
                for (var e = ''; t-- > 0; ) {
                    e += url[(64 * Math.random()) | 0];
                }
                return e;
            };
            var escapeValue = (t) => (t = (t = (t = t.replace(/\n/g, '\\\\n')).replace(/\r/g, '\\\\r')).replace(/\t/g, '\\\\t')).replace(/\u2028/g, '');
            var parsePayload = function (t, e) {
                if (void 0 === e) {
                    e = true;
                }
                for (var i = t.byteLength, n = '', r = 0; r < i; r++) {
                    n += String.fromCharCode(t[r]);
                }
                if (e) {
                    n = utf8.decode(n);
                    n = escapeValue(n);
                }
                return jsonParse(n, n);
            };
            var getProtoData = (t, e) => t.encode(t.create(e)).finish();
            var mixin = (t, e) => {
                var i;
                for (i in e) {
                    Array.isArray(t[i]) ? t[i].push(e[i]) : (t[i] = [e[i]]);
                }
            };
            var noReport = () => {
                var t = {
                    1: 1,
                    2: 0.5,
                    4: 0.25,
                    5: 0.2,
                    10: 0.1
                };
                var e = 1;
                if (window.__CMT_AMPLIFY_RATE__) {
                    var i = window.__CMT_AMPLIFY_RATE__;
                    if (t[i]) {
                        e = t[i];
                    }
                }
                return Math.random() > e;
            };
            var hasWindow = 'undefined' != typeof window;
            var cmtvLog = (function () {
                var t = _asyncToGenerator2(function* (t) {
                    var { isWxApp: e, cancelLog: i } = t.fields || {};
                    if (!i) {
                        var n = 'https://cmtw.pinduoduo.com/api/cmt/cmtc_h5';
                        if (e || !hasWindow || (location.hostname.indexOf('hutaojie.com') >= 0 && (n = 'https://cmtw.hutaojie.com/api/cmt/cmtc_h5'), !noReport())) {
                            var { type: r, fields: o, longFields: s } = t;
                            var a = {
                                mutipleKvList: [
                                    {
                                        tags: {
                                            type: r,
                                            groupId: '10257',
                                            version: '0.2.4-rc.1'
                                        },
                                        fields: o,
                                        longFields: s
                                    }
                                ]
                            };
                            var u = JSON.stringify(a);
                            var f = {
                                method: 'POST',
                                body: u,
                                data: u,
                                headers: {
                                    'Content-Type': 'application/json;charset=UTF-8'
                                },
                                credentials: 'include'
                            };
                            e
                                ? uni.request(
                                      _objectSpread2(
                                          {
                                              url: n
                                          },
                                          f
                                      )
                                  )
                                : hasWindow && fetch(n, f).catch((t) => {});
                        }
                    }
                });
                return function (e) {
                    return t.apply(this, arguments);
                };
            })();
            var encode = (t) => {
                for (var e = t.length, i = -1, n = 'undefined' == typeof Uint8Array ? new Array(1.5 * e) : new Uint8Array(3 * e), r = 0, o = 0, s = 0; s !== e; ) {
                    r = t.charCodeAt(s);
                    s += 1;
                    if (r >= 55296 && r <= 56319) {
                        if (s === e) {
                            n[(i += 1)] = 239;
                            n[(i += 1)] = 191;
                            n[(i += 1)] = 189;
                            break;
                        }
                        if (!((o = t.charCodeAt(s)) >= 56320 && o <= 57343)) {
                            n[(i += 1)] = 239;
                            n[(i += 1)] = 191;
                            n[(i += 1)] = 189;
                            continue;
                        }
                        s += 1;
                        if ((r = 1024 * (r - 55296) + o - 56320 + 65536) > 65535) {
                            n[(i += 1)] = 240 | (r >>> 18);
                            n[(i += 1)] = 128 | ((r >>> 12) & 63);
                            n[(i += 1)] = 128 | ((r >>> 6) & 63);
                            n[(i += 1)] = 128 | (63 & r);
                            continue;
                        }
                    }
                    r <= 127
                        ? (n[(i += 1)] = 0 | r)
                        : r <= 2047
                        ? ((n[(i += 1)] = 192 | (r >>> 6)), (n[(i += 1)] = 128 | (63 & r)))
                        : ((n[(i += 1)] = 224 | (r >>> 12)), (n[(i += 1)] = 128 | ((r >>> 6) & 63)), (n[(i += 1)] = 128 | (63 & r)));
                }
                return 'undefined' != typeof Uint8Array ? n.subarray(0, i + 1) : ((n.length = i + 1), n);
            };
            function byteToStr(t) {
                for (var e = '', i = 0; i < t.length; ) {
                    var n = t[i];
                    var r = 0;
                    n >>> 7 == 0
                        ? ((e += String.fromCharCode(t[i])), (i += 1))
                        : 252 == (252 & n)
                        ? ((r = (3 & t[i]) << 30),
                          (r |= (63 & t[i + 1]) << 24),
                          (r |= (63 & t[i + 2]) << 18),
                          (r |= (63 & t[i + 3]) << 12),
                          (r |= (63 & t[i + 4]) << 6),
                          (r |= 63 & t[i + 5]),
                          (e += String.fromCharCode(r)),
                          (i += 6))
                        : 248 == (248 & n)
                        ? ((r = (7 & t[i]) << 24),
                          (r |= (63 & t[i + 1]) << 18),
                          (r |= (63 & t[i + 2]) << 12),
                          (r |= (63 & t[i + 3]) << 6),
                          (r |= 63 & t[i + 4]),
                          (e += String.fromCharCode(r)),
                          (i += 5))
                        : 240 == (240 & n)
                        ? ((r = (15 & t[i]) << 18), (r |= (63 & t[i + 1]) << 12), (r |= (63 & t[i + 2]) << 6), (r |= 63 & t[i + 3]), (e += String.fromCharCode(r)), (i += 4))
                        : 224 == (224 & n)
                        ? ((r = (31 & t[i]) << 12), (r |= (63 & t[i + 1]) << 6), (r |= 63 & t[i + 2]), (e += String.fromCharCode(r)), (i += 3))
                        : 192 == (192 & n)
                        ? ((r = (63 & t[i]) << 6), (r |= 63 & t[i + 1]), (e += String.fromCharCode(r)), (i += 2))
                        : ((e += String.fromCharCode(t[i])), (i += 1));
                }
                return e;
            }
            var convertHeaders = (t) => {
                var e = [];
                for (var i in t) {
                    e.push(i + ': ' + t[i]);
                }
                return e;
            };
            var {
                TitanUpstream: TitanUpstream,
                AppInfo: AppInfo,
                UpdateAppInfoRequest: UpdateAppInfoRequest,
                TitanSessionRequest: TitanSessionRequest,
                ExtensionMap: ExtensionMap,
                ReconnectInfo: ReconnectInfo
            } = pb.base.msg;
            class Titan extends EventEmitter {
                constructor(t) {
                    super(t);
                    if (!t.projectName) {
                        throw new Error('projectName参数不能为空');
                    }
                    this.isWxApp = !!t.isWxApp;
                    this.isSupportUnbind = !!t.isWxApp || !!t.isSupportUnbind;
                    this.os = t.os || (this.isWxApp ? 6 : 5);
                    this.url = t.url;
                    this.appId = t.appId;
                    this.maxReconnectTimes = void 0 !== t.maxReconnectTimes ? t.maxReconnectTimes : MAX_RECONNECT_TIMES;
                    this.status = STATUS.CLOSED;
                    this.sendMsgList = [];
                    this.toSendMsgList = [];
                    this.socket = null;
                    this.ctx = 100;
                    this.uid = t.uid || '';
                    this.accesstoken = t.accesstoken || '';
                    this.needAuth = !!t.needAuth;
                    this.host = !this.isWxApp && hasWindow ? window.location.hostname : '';
                    this.ua = !this.isWxApp && hasWindow ? window.navigator.userAgent : '';
                    this.customPayload = t.customPayload;
                    this.titanId = t.titanId || getTitanStorage(t.titanIdPrefix).deviceId;
                    this.appOriginInfo = {
                        titanid: this.titanId,
                        ua: this.ua,
                        os: this.os,
                        uid: this.uid + '',
                        repackage: false,
                        accesstoken: this.accesstoken
                    };
                    if (this.customPayload) {
                        for (var e in this.customPayload) {
                            this.customPayload[e] = encode(this.customPayload[e] + '');
                        }
                        this.appOriginInfo.customPayload = this.customPayload;
                    }
                    if (t.authType) {
                        this.appOriginInfo.authType = t.authType;
                    }
                    if (t.sceneType) {
                        this.appOriginInfo.sceneType = t.sceneType;
                    }
                    this.appInfo = getProtoData(AppInfo, this.appOriginInfo);
                    this.reconnectCount = -1;
                    this.apiTimeout = t.apiTimeout || 3000;
                    this.maxTimeoutCombo = t.maxTimeoutCombo || MAX_TIMEOUT_COMBO;
                    this.responseTimeoutCount = 0;
                    this.checkTimeoutMsgTimer = null;
                    this.heartBeatTimer = null;
                    this.sessionRetryCount = 0;
                    this.retrySessionTimer = null;
                    this.needRestart = true;
                    this.commonHeaders = t.headers;
                    this.baseOptions = _objectSpread2(
                        _objectSpread2(_objectSpread2({}, t), t.logParams || {}),
                        {},
                        {
                            logParams: void 0,
                            accesstoken: void 0,
                            titanId: this.titanId
                        }
                    );
                    this._hooks = this.constructor.hooks;
                    this.callHooks('init', t);
                }
                callHooks(t, e) {
                    var i = this._hooks[t];
                    if (Array.isArray(i)) {
                        i.forEach((t) => {
                            if ('function' == typeof t) {
                                t(this, e);
                            }
                        });
                    }
                }
                connect() {
                    this.reconnectCount++;
                    this.changeStatus(this.reconnectCount < 1 ? STATUS.CONNECTING : STATUS.RECONNECTING);
                    this.checkTimeoutMsg();
                    this.isWxApp
                        ? (this.socket = uni.connectSocket({
                              header: {
                                  'content-type': 'application/json'
                              },
                              protocols: [],
                              method: 'POST',
                              tcpNoDelay: false,
                              url: this.url,
                              timeout: 10000
                          }))
                        : (this.socket = new WebSocket(this.url));
                    var t = this.socket;
                    t.binaryType = 'arraybuffer';
                    var e = Date.now();
                    var i = (t) => {
                        if (this.isWxApp) {
                            this.ua = (t && t.header && t.header['User-Agent']) || '';
                        }
                        cmtvLog({
                            type: 'connect',
                            fields: this.baseOptions,
                            longFields: {
                                code: 0,
                                delayTime: this.delayTime,
                                reconnectCount: this.reconnectCount,
                                timeCost: Date.now() - e
                            }
                        });
                        this.sendSession();
                    };
                    var n = (t) => {
                        try {
                            if (!t.data) {
                                return void cmtvLog({
                                    type: 'error',
                                    fields: _objectSpread2(
                                        _objectSpread2({}, this.baseOptions),
                                        {},
                                        {
                                            event: JSON.stringify(t)
                                        }
                                    ),
                                    longFields: {
                                        connectTime: Date.now() - e
                                    }
                                });
                            }
                            var i = decodeContent(t.data);
                            this.responseTimeoutCount = 0;
                            this.handleSystemMsg(i);
                            this.handleResponse(i);
                            this.callHooks('onMessage', i);
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                            throw (
                                (cmtvLog({
                                    type: 'error',
                                    fields: _objectSpread2(
                                        _objectSpread2({}, this.baseOptions),
                                        {},
                                        {
                                            err: t.stack || 'socket.onmessage error'
                                        }
                                    ),
                                    longFields: {
                                        code: -1,
                                        connectTime: Date.now() - e,
                                        responseTimeoutCount: this.responseTimeoutCount
                                    }
                                }),
                                t)
                            );
                        }
                    };
                    var r = (t) => {
                        this.status === STATUS.CONNECTING
                            ? (cmtvLog({
                                  type: 'connect',
                                  fields: _objectSpread2(
                                      _objectSpread2({}, this.baseOptions),
                                      {},
                                      {
                                          err: JSON.stringify(t)
                                      }
                                  ),
                                  longFields: {
                                      code: -1,
                                      delayTime: this.delayTime,
                                      reconnectCount: this.reconnectCount,
                                      timeCost: Date.now() - e,
                                      responseTimeoutCount: this.responseTimeoutCount
                                  }
                              }),
                              this.close(),
                              this.handleClose())
                            : (cmtvLog({
                                  type: 'error',
                                  fields: _objectSpread2(
                                      _objectSpread2({}, this.baseOptions),
                                      {},
                                      {
                                          err: JSON.stringify(t)
                                      }
                                  ),
                                  longFields: {
                                      connectTime: Date.now() - e,
                                      responseTimeoutCount: this.responseTimeoutCount
                                  }
                              }),
                              this.close());
                    };
                    var o = (t) => {
                        cmtvLog({
                            type: 'close',
                            fields: _objectSpread2(
                                _objectSpread2({}, this.baseOptions),
                                {},
                                {
                                    err: JSON.stringify(t)
                                }
                            ),
                            longFields: {
                                connectTime: Date.now() - e,
                                responseTimeoutCount: this.responseTimeoutCount
                            }
                        });
                        this.handleClose();
                    };
                    this.isWxApp ? (t.onOpen(i), t.onMessage(n), t.onError(r), t.onClose(o)) : ((t.onopen = i), (t.onmessage = n), (t.onerror = r), (t.onclose = o));
                }
                handleSystemMsg(t) {
                    if (t.cmd === CMD.TITAN) {
                        var { command: e, extension: i } = t.payload;
                        if ('titan.ping' === e) {
                            var n = this.buildTitanData({
                                command: 'titan.pong',
                                protocol: 1
                            });
                            this.send(n);
                        }
                        if (i && i.byteLength) {
                            var r = ExtensionMap.decode(i);
                            var o = r && r.info && r.info.reconnection;
                            if (o) {
                                var s = ReconnectInfo.decode(o);
                                var { delaySecond: a = 0, version: u } = s;
                                (this.version && this.version === u) ||
                                    ((this.version = u),
                                    this.forceReconnectTimer ||
                                        (this.forceReconnectTimer = setTimeout(() => {
                                            this.forceReconnectTimer = null;
                                            this.close();
                                        }, 1000 * a)));
                            }
                        }
                    }
                }
                handleClose() {
                    this.wxOnClosed = true;
                    if (!this.handleClosing) {
                        this.handleClosing = true;
                        this.responseTimeoutCount = 0;
                        this.sessionRetryCount = 0;
                        this.socket = null;
                        this.sendMsgList = [];
                        var t = this.reconnectCount >= this.maxReconnectTimes;
                        var e = this.needRestart && !t;
                        e ? this.changeStatus(STATUS.WAIT_RECONNECT, this.closeErrorMsg) : this.changeStatus(STATUS.CLOSED, this.closeErrorMsg);
                        if (e) {
                            var i = Math.floor(5 * Math.random()) + 2 * this.reconnectCount;
                            this.delayTime = i > 15 ? 15 : i;
                            this.reconnectTimer = setTimeout(() => {
                                this.handleClosing = false;
                                this.connect();
                            }, 1000 * this.delayTime);
                        }
                    }
                }
                handleResponse(t) {
                    for (var e = Object.assign({}, t), i = 0; i < this.sendMsgList.length; i++) {
                        var n = this.sendMsgList[i].msg;
                        if ('' + n.ctx == '' + e.ctx) {
                            this.sendMsgList.splice(i, 1);
                            if (e.payload) {
                                var { errorCode: r } = e.payload;
                                try {
                                    if (n.complete) {
                                        n.complete({
                                            statusCode: r,
                                            data: e.payload
                                        });
                                    }
                                } catch (t) {
                                    console.log('CatchClause', t);
                                    console.log('CatchClause', t);
                                    if (n.complete) {
                                        n.complete({
                                            errMsg: 'socket response:fail - ' + t
                                        });
                                    }
                                }
                            } else {
                                if (n.complete) {
                                    n.complete({
                                        errMsg: 'socket response:fail - no payload'
                                    });
                                }
                            }
                            break;
                        }
                    }
                }
                send(t, e, i, n) {
                    if (void 0 === t) {
                        t = {};
                    }
                    if (void 0 === i) {
                        i = false;
                    }
                    if (void 0 === n) {
                        n = false;
                    }
                    var { ctx: r } = t;
                    var o = {
                        ctx: r,
                        ts: Date.now(),
                        data: t,
                        complete: e,
                        isApi: n
                    };
                    if (this.socket) {
                        if (this.status === STATUS.OPEN || i) {
                            var s = encodeContent(t);
                            this.isWxApp
                                ? this.socket.send({
                                      data: s
                                  })
                                : this.socket.send(s);
                            if (e) {
                                this.sendMsgList.push({
                                    msg: o
                                });
                            }
                            this.refreshHeartBeatTimer();
                        } else {
                            n
                                ? e({
                                      errCode: -50000,
                                      errMsg: 'socket is closed'
                                  })
                                : this.toSendMsgList.push({
                                      msg: o
                                  });
                        }
                    } else {
                        this.toSendMsgList.push({
                            msg: o
                        });
                        this.cleanLists('socket request:fail without task');
                    }
                }
                buildTitanData(t) {
                    var { body: e, sessionResumptionReq: i, command: n, protocol: r, MessageType: o, isApi: s, host: a } = t;
                    this.ctx++;
                    var u = {
                        command: n,
                        protocol: r,
                        appId: this.appId,
                        compress: COMPRESS.UNGZIP,
                        host: a || this.host,
                        upstreamSeq: this.ctx
                    };
                    if (i) {
                        u.sessionResumptionReq = getProtoData(o, i);
                    }
                    if (e) {
                        u.body = s ? encode(e) : getProtoData(o, e);
                    }
                    return {
                        magic: MAGIC.TITAN,
                        cmd: CMD.TITAN,
                        ctx: this.ctx,
                        reserve: RESERVE,
                        payload: getProtoData(TitanUpstream, u)
                    };
                }
                refreshHeartBeatTimer() {
                    if (this.heartBeatTimer) {
                        clearTimeout(this.heartBeatTimer);
                    }
                    this.heartBeatTimer = setTimeout(() => {
                        this.ctx++;
                        this.send(
                            {
                                magic: MAGIC.HEARTBEAT,
                                cmd: CMD.HEARTBEAT,
                                ctx: this.ctx,
                                reserve: RESERVE,
                                payload: null
                            },
                            () => {}
                        );
                    }, HEARTBEAT_RATE);
                }
                sendSession() {
                    var t = {
                        requestType: 4,
                        protocolVersion: 1,
                        isPushConn: true,
                        encryptedAppInfo: this.appInfo
                    };
                    var e = this.buildTitanData({
                        sessionResumptionReq: t,
                        MessageType: TitanSessionRequest,
                        command: COMMAND$2.SESSION,
                        protocol: PROTOCOL$3.SESSION
                    });
                    this.sendSessionStart = Date.now();
                    this.send(e, this.handleSessionResponse.bind(this), true);
                }
                updateInfo(t) {
                    if (t.uid && t.accesstoken) {
                        this.uid = t.uid || '';
                        this.accesstoken = t.accesstoken || '';
                        this.appOriginInfo.uid = this.uid + '';
                        this.appOriginInfo.accesstoken = this.accesstoken;
                        this.appInfo = getProtoData(AppInfo, this.appOriginInfo);
                        var e = this.buildTitanData({
                            MessageType: UpdateAppInfoRequest,
                            command: 'titan.updateAppInfo',
                            protocol: 1,
                            body: {
                                appInfo: this.appInfo
                            }
                        });
                        this.send(e, (t) => {
                            this.handleUpdateRes(t);
                        });
                    }
                }
                handleUpdateRes(t) {
                    cmtvLog({
                        type: 'updateInfo',
                        fields: _objectSpread2(
                            _objectSpread2({}, this.baseOptions),
                            {},
                            {
                                newId: this.uid,
                                newToken: this.accesstoken
                            }
                        ),
                        longFields: {
                            code: t.statusCode
                        }
                    });
                    0 !== t.statusCode
                        ? this.emit('error', {
                              error_code: 1002,
                              error_msg: '更新token信息失败'
                          })
                        : this.callHooks('onUpdateInfo');
                }
                handleSessionResponse(t) {
                    var { statusCode: e } = t;
                    cmtvLog({
                        type: 'sendSession',
                        fields: this.baseOptions,
                        longFields: {
                            code: e,
                            retryCount: this.sessionRetryCount,
                            timeCost: Date.now() - this.sendSessionStart
                        }
                    });
                    if (0 === e) {
                        this.sessionRetryCount = 0;
                        this.reconnectCount = -1;
                        this.changeStatus(
                            STATUS.OPEN,
                            _objectSpread2(
                                _objectSpread2({}, this.appOriginInfo),
                                {},
                                {
                                    sessionData: t.data
                                }
                            )
                        );
                        this.toSendMsgList.forEach((t) => {
                            var { msg: e } = t;
                            this.send(e.data, e.complete);
                        });
                        this.toSendMsgList = [];
                        this.refreshHeartBeatTimer();
                        this.callHooks('onSessionSuccess');
                    } else if (-1 !== TOKEN_ERROR_CODE.indexOf(e)) {
                        var i = {
                            error_code: 1001,
                            error_msg: 'token过期或异常'
                        };
                        this.needAuth
                            ? ((this.closeErrorMsg = i), this.close(true))
                            : (this.emit('error', i),
                              (this.appInfo = getProtoData(AppInfo, {
                                  titanid: this.titanId,
                                  ua: this.ua,
                                  os: this.os,
                                  uid: '',
                                  repackage: false,
                                  accesstoken: '',
                                  customPayload: this.customPayload
                              })),
                              this.sendSession());
                    } else {
                        this.sessionRetryCount >= MAX_SESSION_RETRY_TIMES ? this.close() : this.retrySendSession();
                    }
                }
                retrySendSession() {
                    this.sessionRetryCount++;
                    var t = Math.floor(5 * Math.random() * 1000);
                    this.retrySessionTimer = setTimeout(() => {
                        this.sendSession();
                        this.retrySessionTimer = null;
                    }, t);
                }
                checkTimeoutMsg() {
                    this.checkTimeoutMsgTimer = setInterval(() => {
                        this.cleanLists('socket request:fail timeout');
                        if (this.responseTimeoutCount >= this.maxTimeoutCombo) {
                            this.close();
                        }
                    }, 1000);
                }
                close(t) {
                    this.status !== STATUS.CLOSED
                        ? ((this.needRestart = !t),
                          this.retrySessionTimer && clearTimeout(this.retrySessionTimer),
                          (this.retrySessionTimer = null),
                          this.heartBeatTimer && clearTimeout(this.heartBeatTimer),
                          (this.heartBeatTimer = null),
                          this.checkTimeoutMsgTimer && clearInterval(this.checkTimeoutMsgTimer),
                          (this.checkTimeoutMsgTimer = null),
                          this.socket && this.socket.close(),
                          this.isWxApp &&
                              ((this.wxOnClosed = false),
                              setTimeout(() => {
                                  this.wxOnClosed ||
                                      (cmtvLog({
                                          type: 'forceClose',
                                          fields: this.baseOptions
                                      }),
                                      this.handleClose());
                              }, 5000)))
                        : t && this.reconnectTimer && clearTimeout(this.reconnectTimer);
                }
                cleanLists(t) {
                    var e = (e) => {
                        for (var i = 0; i < e.length; i++) {
                            var { msg: n } = e[i];
                            var r = Math.abs(Date.now() - n.ts);
                            if (n.isApi ? r > this.apiTimeout : r > TIMEOUT) {
                                e.splice(i, 1);
                                if (n.complete) {
                                    n.complete({
                                        errMsg: t
                                    });
                                }
                                this.responseTimeoutCount++;
                                i--;
                            }
                        }
                    };
                    e(this.sendMsgList);
                    e(this.toSendMsgList);
                }
                changeStatus(t, e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    if (t !== this.status) {
                        this.status = t;
                        this.baseOptions.status = t;
                        this.emit(t.toLowerCase(), e);
                    }
                }
            }
            Titan.hooks = {};
            Titan.installedPlugins = [];
            Titan.usePlugin = function (t) {
                this.installedPlugins.indexOf(t) > -1 || (t && 'function' == typeof t.install && t.install(this), this.installedPlugins.push(t));
            };
            class BackOff {
                constructor(t) {
                    t = t || {};
                    this.ms = t.min || 100;
                    this.max = t.max || 10000;
                    this.factor = t.factor || 2;
                    this.jitter = t.jitter > 0 && t.jitter <= 1 ? t.jitter : 0;
                    this.attempts = 0;
                }
                duration() {
                    var t = this.ms * Math.pow(this.factor, this.attempts++);
                    if (this.jitter) {
                        var e = Math.random();
                        var i = Math.floor(e * this.jitter * t);
                        t = 0 == (1 & Math.floor(10 * e)) ? t - i : t + i;
                    }
                    return (t = 0 | Math.min(t, this.max)) > 1 ? 1000 * t : 1000;
                }
                reset(t, e, i) {
                    if (void 0 === i) {
                        i = true;
                    }
                    if (i) {
                        this.attempts = 0;
                    }
                    this.ms = t || this.ms;
                    this.max = e || this.max;
                }
                setMin(t) {
                    this.ms = t;
                }
                setMax(t) {
                    this.max = t;
                }
                setJitter(t) {
                    this.jitter = t;
                }
            }
            var COMMAND$1 = {
                BIND_GROUP: 'titan.bdgrp',
                UNBIND_BIND_GROUP: 'titan.unbdgrp',
                SYNC: 'titan.mSync',
                SYNC_ACK: 'titan.mSyncAck',
                LITE: 'titan.mLite',
                LITE_ACK: 'titan.mLiteAck',
                NOTIFY: 'titan.mNotify',
                NOTIFY_ACK: 'titan.mNotifyAck'
            };
            var PROTOCOL$2 = {
                SYNC: 1,
                SYNC_ACK: 1,
                TITAN: 1
            };
            var MAX_BIND_RETRY_NUM = 2;
            var {
                MulticastSyncReq: MulticastSyncReq,
                MulticastSyncResp: MulticastSyncResp,
                MulticastSyncAck: MulticastSyncAck,
                MulticastBindGroupReq: MulticastBindGroupReq,
                MulticastLite: MulticastLite,
                MulticastLiteAck: MulticastLiteAck,
                MulticastNotify: MulticastNotify,
                MulticastNotifyAck: MulticastNotifyAck,
                MulticastUnBindGroupReq: MulticastUnBindGroupReq
            } = pb.multicast.msg;
            var offsetList = {};
            var init$1 = (t, e) => {
                initOptions(t, e);
                initFunction(t);
            };
            var initOptions = (t, e) => {
                var i = t.groupList;
                var n = offsetList[e.groupId] || 0;
                if (e.bizType && e.groupId) {
                    i
                        ? i.push({
                              bizType: e.bizType,
                              groupId: e.groupId,
                              offset: n
                          })
                        : (t.groupList = [
                              {
                                  bizType: e.bizType,
                                  groupId: e.groupId,
                                  offset: n
                              }
                          ]);
                }
                t.groupBinded = false;
                t.disableMulticastSync = e.disableMulticastSync;
                t.bindRetryNum = 0;
                t.unbindRetryNum = 0;
                t.backoff = new BackOff({
                    min: 1,
                    max: 16
                });
            };
            var initFunction = (t) => {
                t.unbindGroup = (e) => {
                    unbindGroup(t, e);
                };
                t.bindGroup = (e) => {
                    initOptions(t, e);
                    bindGroup(t);
                };
            };
            var unbindGroup = (t, e) => {
                var i = t.groupList;
                var n = i.findIndex((t) => t.bizType === e.bizType && t.groupId === e.groupId);
                if (-1 !== n) {
                    var r = (i.splice(n, 1) || [])[0];
                    var o = t.buildTitanData({
                        body: {
                            groupList: [
                                {
                                    bizType: e.bizType,
                                    groupId: e.groupId
                                }
                            ]
                        },
                        MessageType: MulticastUnBindGroupReq,
                        command: COMMAND$1.UNBIND_BIND_GROUP,
                        protocol: PROTOCOL$2.TITAN
                    });
                    t.send(o, (n) => {
                        cmtvLog({
                            type: 'unbindGroup',
                            fields: _objectSpread2(
                                _objectSpread2({}, t.baseOptions),
                                {},
                                {
                                    res: JSON.stringify(n)
                                }
                            ),
                            longFields: {
                                code: n.statusCode
                            }
                        });
                        0 !== n.statusCode ? t.unbindRetryNum <= MAX_BIND_RETRY_NUM && (t.unbindRetryNum++, i.unshift(r), unbindGroup(t, e)) : (t.unbindRetryNum = 0);
                    });
                } else {
                    cmtvLog({
                        type: 'log',
                        fields: _objectSpread2(
                            _objectSpread2({}, t.baseOptions),
                            {},
                            {
                                logMsg: 'unbind findIndex error'
                            }
                        )
                    });
                }
            };
            var bindGroup = (t) => {
                if (t.groupList && 0 !== t.groupList.length) {
                    var e = t.buildTitanData({
                        body: {
                            groupList: t.groupList
                        },
                        MessageType: MulticastBindGroupReq,
                        command: COMMAND$1.BIND_GROUP,
                        protocol: PROTOCOL$2.TITAN
                    });
                    t.bindStart = Date.now();
                    var i = t.groupList.map((t) => t.groupId);
                    t.send(e, (e) => {
                        0 === e.statusCode
                            ? (t.sendTimer && (clearTimeout(t.sendTimer), (t.sendTimer = null)),
                              cmtvLog({
                                  type: 'bindGroup',
                                  fields: _objectSpread2(
                                      _objectSpread2({}, t.baseOptions),
                                      {},
                                      {
                                          groupList: JSON.stringify(i),
                                          res: JSON.stringify(e)
                                      }
                                  ),
                                  longFields: {
                                      code: 0,
                                      timeCost: Date.now() - t.bindStart,
                                      bindRetryNum: t.bindRetryNum,
                                      lastCode: t.lastCode
                                  }
                              }),
                              sendSync$1(t))
                            : t.bindRetryNum > MAX_BIND_RETRY_NUM
                            ? cmtvLog({
                                  type: 'bindGroup',
                                  fields: _objectSpread2(
                                      _objectSpread2({}, t.baseOptions),
                                      {},
                                      {
                                          groupList: JSON.stringify(i),
                                          res: JSON.stringify(e)
                                      }
                                  ),
                                  longFields: {
                                      code: e.statusCode,
                                      timeCost: Date.now() - t.bindStart,
                                      bindRetryNum: t.bindRetryNum,
                                      lastCode: t.lastCode
                                  }
                              })
                            : ((t.lastCode = e.statusCode), t.bindRetryNum++, bindGroup(t));
                    });
                }
            };
            var getGroupInfo = (t, e) => t.groupList.find((t) => t.groupId === e.groupId && t.bizType === e.bizType);
            var getMessageEventName = (t, e) => (t ? 'message_' + e.bizType + e.groupId : 'message');
            var getHistoryEventName = (t, e) => (t ? 'history_' + e.bizType + e.groupId : 'history');
            var onMessage$1 = (t, e) => {
                var i = tryDo(() => e.payload.body);
                if (i) {
                    e.payload.command === COMMAND$1.LITE ? handleLite(t, i) : e.payload.command === COMMAND$1.NOTIFY && handleNotify$1(t, i);
                }
            };
            var handleLite = (t, e) => {
                var i = MulticastLite.decode(e);
                var { bizType: n, groupId: r, msgId: o, payload: s, needAck: a } = i;
                t.emit(getMessageEventName(t.isSupportUnbind, i), parsePayload(s), r);
                if (a) {
                    var u = t.buildTitanData({
                        body: {
                            bizType: n,
                            groupId: r,
                            msgId: o
                        },
                        MessageType: MulticastLiteAck,
                        command: COMMAND$1.LITE_ACK,
                        protocol: PROTOCOL$2.TITAN
                    });
                    t.send(u);
                }
            };
            var handleNotify$1 = (t, e) => {
                var i = MulticastNotify.decode(e);
                var { offset: n, ts: r, minInterval: o, maxInterval: s, payload: a, needAck: u, groupId: f } = i;
                var l = getGroupInfo(t, i);
                if (l) {
                    if (l.offset && l.offset.add) {
                        var c = l.offset.add(1);
                        if (c.lessThan(n)) {
                            return void sendSync$1(t);
                        }
                        if (c.greaterThan(n)) {
                            return;
                        }
                    }
                    l.offset = n;
                    offsetList[f] = n;
                    resetSync(t, o, s);
                    t.emit(getMessageEventName(t.isSupportUnbind, i), parsePayload(a), f);
                    if (u) {
                        var h = t.buildTitanData({
                            body: {
                                ackInfo: _objectSpread2(
                                    _objectSpread2({}, l),
                                    {},
                                    {
                                        ts: r
                                    }
                                )
                            },
                            MessageType: MulticastNotifyAck,
                            command: COMMAND$1.NOTIFY_ACK,
                            protocol: PROTOCOL$2.TITAN
                        });
                        t.send(h);
                    }
                }
            };
            var resetSync = (t, e, i) => {
                if (e && i) {
                    t.backoff.reset(e, i);
                }
                if (t.sendTimer) {
                    clearTimeout(t.sendTimer);
                    t.sendTimer = null;
                }
                var n = t.backoff.duration();
                t.sendTimer = setTimeout(() => {
                    sendSync$1(t);
                }, n);
            };
            var sendSync$1 = (t) => {
                if (!t.disableMulticastSync && 0 !== t.groupList.length) {
                    var e = t.buildTitanData({
                        body: {
                            syncList: t.groupList
                        },
                        MessageType: MulticastSyncReq,
                        command: COMMAND$1.SYNC,
                        protocol: PROTOCOL$2.TITAN
                    });
                    t.send(e, (e) => {
                        handleSyncRes$1(t, e);
                    });
                    resetSync(t);
                }
            };
            var handleSyncRes$1 = (t, e) => {
                var i = tryDo(() => e.data.body);
                if (i) {
                    var n = MulticastSyncResp.decode(i);
                    if (n) {
                        var { minInterval: r, maxInterval: o, needAck: s, resList: a } = n;
                        t.backoff.reset(r, o, false);
                        a.forEach((e) => {
                            var i = e.payList || [];
                            if (i.length) {
                                var n = getGroupInfo(t, e);
                                i.sort((t, e) => tryDo(() => (t.offset.greaterThan(e.offset) ? 1 : -1), t.offset - e.offset));
                                var a = i[i.length - 1];
                                var u = a.offset;
                                var f = a.ts;
                                if (tryDo(() => n.offset.greaterThanOrEqual(u), n.offset >= u)) {
                                    return;
                                }
                                if (0 === n.offset) {
                                    var l = i.map((t) => ({
                                        ts: t.ts,
                                        data: parsePayload(t.payload)
                                    }));
                                    t.emit(getHistoryEventName(t.isSupportUnbind, e), l);
                                } else {
                                    i.forEach((i) => {
                                        if (tryDo(() => i.offset.greaterThan(n.offset), i.offset > n.offset)) {
                                            var r = parsePayload(i.payload);
                                            t.emit(getMessageEventName(t.isSupportUnbind, e), r);
                                        }
                                    });
                                }
                                n.offset = u;
                                offsetList[n.groupId] = u;
                                resetSync(t, r, o);
                                if (s) {
                                    sendSyncAck(
                                        t,
                                        _objectSpread2(
                                            _objectSpread2({}, n),
                                            {},
                                            {
                                                ts: f
                                            }
                                        )
                                    );
                                }
                            }
                        });
                    }
                }
            };
            var sendSyncAck = (t, e) => {
                var i = t.buildTitanData({
                    body: {
                        ackList: [e]
                    },
                    MessageType: MulticastSyncAck,
                    command: COMMAND$1.SYNC_ACK,
                    protocol: PROTOCOL$2.SYNC_ACK
                });
                t.send(i);
            };
            var Multicast = {
                install: (t) => {
                    mixin(t.hooks, {
                        init: init$1,
                        onMessage: onMessage$1,
                        onSessionSuccess: bindGroup
                    });
                }
            };
            var COMMAND = {
                NOTIFY_DATA_LITE: 'titan.notifyDataLite',
                NOTIFY_DATA_LITE_ACK: 'titan.notifyDataLite.ack'
            };
            var PROTOCOL$1 = {
                NOTIFY_DATA_LITE: 1,
                NOTIFY_DATA_LITE_ACK: 1
            };
            var {
                NotifyDataLite: NotifyDataLite,
                NotifyDataLiteAck: NotifyDataLiteAck,
                Notify: Notify,
                NotifyData: NotifyData,
                Sync: Sync,
                SyncResponse: SyncResponse,
                Ack: Ack,
                TokenFail: TokenFail,
                NotifyInner: NotifyInner
            } = pb.unicast.msg;
            function onMessage(t, e) {
                if (e.cmd === CMD.TITAN) {
                    var { command: i, protocol: n, body: r } = e.payload;
                    i === COMMAND.NOTIFY_DATA_LITE && n === PROTOCOL$1.NOTIFY_DATA_LITE
                        ? handleUnicastResponse(t, NotifyDataLite.decode(r))
                        : 'titan.notify' === i
                        ? handleNotify(t, Notify.decode(r))
                        : 'titan.notifyData' === i
                        ? handleNotifyData(t, NotifyData.decode(r))
                        : 'titan.notify.inner' === i && handleNotifyInner(t, NotifyInner.decode(r));
                }
            }
            function onUpdateInfo(t) {
                t.msgOffsetMap = {};
            }
            function onSessionSuccess(t) {
                t.msgOffsetMap = t.msgOffsetMap || {};
                sendSync(t, {
                    syncAll: true
                });
            }
            function handleNotifyInner(t, e) {
                var { bizType: i, body: n } = e || {};
                if (5001 === i) {
                    var r = TokenFail.decode(n);
                    var { errCode: o, accesstoken: s } = r;
                    var a = parsePayload(s);
                    cmtvLog({
                        type: 'handleNotifyInner',
                        fields: _objectSpread2(
                            _objectSpread2({}, t.baseOptions),
                            {},
                            {
                                errCode: o,
                                errToken: a
                            }
                        )
                    });
                    t.emit('error', {
                        error_code: 1001,
                        error_msg: 622 === o ? 'token过期' : '多端登录toekn踢下线'
                    });
                }
            }
            function handleNotify(t, e) {
                var { uidGroupList: i = [], titanidGroupList: n = [] } = e || {};
                var r = {};
                var o = {};
                i.forEach((e) => {
                    r[e] = t.msgOffsetMap[e] || 0;
                });
                n.forEach((e) => {
                    o[e] = t.msgOffsetMap[e] || 0;
                });
                sendSync(t, {
                    uidOffsetMap: r,
                    titanidOffsetMap: o
                });
            }
            function sendSync(t, e) {
                var i = t.buildTitanData({
                    body: e,
                    MessageType: Sync,
                    command: 'titan.sync',
                    protocol: 1
                });
                t.send(i, (e) => {
                    handleSyncRes(t, e);
                });
            }
            function handleSyncRes(t, e) {
                if (e && e.data && e.data.body) {
                    var i = SyncResponse.decode(e.data.body);
                    if (i) {
                        var { uidMap: n, titanidMap: r, needAck: o } = i;
                        var s = {
                            uidMap: processNotifyMap(t, n, o),
                            titanidMap: processNotifyMap(t, r, o)
                        };
                        if (o) {
                            sendAck(t, s);
                        }
                    }
                }
            }
            function processNotifyMap(t, e, i) {
                var n = {};
                var r = function (r) {
                    var o = e[r] && e[r].msgList;
                    if (o && o.length) {
                        var s = o[o.length - 1].offset;
                        var a = t.msgOffsetMap[r];
                        if (a) {
                            if (tryDo(() => a.greaterThanOrEqual(s))) {
                                cmtvLog({
                                    type: 'unicastOffsetError',
                                    fields: _objectSpread2(
                                        _objectSpread2({}, t.baseOptions),
                                        {},
                                        {
                                            msgOffsetMap: JSON.stringify(t.msgOffsetMap),
                                            maxOffset: s
                                        }
                                    )
                                });
                                return 1;
                            }
                            if (tryDo(() => a.add(1).lessThan(s.add(1)))) {
                                console.log('error', JSON.stringify(t.msgOffsetMap), s);
                                cmtvLog({
                                    type: 'unicastOffsetError',
                                    fields: _objectSpread2(
                                        _objectSpread2({}, t.baseOptions),
                                        {},
                                        {
                                            msgOffsetMap: JSON.stringify(t.msgOffsetMap),
                                            maxOffset: s
                                        }
                                    )
                                });
                            }
                        }
                        t.msgOffsetMap[r] = s;
                        if (i) {
                            n[r] = {
                                clientOffset: s,
                                msgDetailMap: {}
                            };
                        }
                        o.forEach((e) => {
                            var { isExpired: o, payload: s, bizType: u, subType: f, msgId: l, timestamp: c, offset: h } = e || {};
                            if ((!a || !tryDo(() => a.greaterThanOrEqual(h))) && s) {
                                var d = parsePayload(s);
                                if (i) {
                                    n[r].msgDetailMap[h] = {
                                        bizType: u,
                                        subType: f,
                                        msgId: l,
                                        timestamp: c
                                    };
                                }
                                o ||
                                    t.emit('message', {
                                        actionId: u,
                                        payload: d
                                    });
                            }
                        });
                    }
                };
                for (var o in e) {
                    r(o);
                }
                return n;
            }
            function sendAck(t, e) {
                var i = t.buildTitanData({
                    body: e,
                    MessageType: Ack,
                    command: 'titan.ack',
                    protocol: 1
                });
                t.send(i);
            }
            function handleNotifyData(t, e) {
                var { uidMap: i = {}, titanidMap: n = {} } = e || {};
                sendAck(t, {
                    uidMap: processNotifyMap(t, i, true),
                    titanidMap: processNotifyMap(t, n, true)
                });
            }
            function handleUnicastResponse(t, e) {
                var { payload: i, bizType: n, msgId: r, additionalMap: o } = e || {};
                var s = parsePayload(i);
                t.emit('message', {
                    actionId: n,
                    payload: s
                });
                sendUnicastAck(t, {
                    msgId: r,
                    bizType: n,
                    additionalMap: o
                });
            }
            function sendUnicastAck(t, e) {
                var { msgId: i, bizType: n, additionalMap: r } = e;
                var o = {
                    msgId: i,
                    bizType: n,
                    additionalMap: r
                };
                var s = t.buildTitanData({
                    body: o,
                    MessageType: NotifyDataLiteAck,
                    command: COMMAND.NOTIFY_DATA_LITE_ACK,
                    protocol: PROTOCOL$1.NOTIFY_DATA_LITE_ACK
                });
                t.send(s);
            }
            var index$2 = {
                install: (t) => {
                    mixin(t.hooks, {
                        onMessage: onMessage,
                        onSessionSuccess: onSessionSuccess,
                        onUpdateInfo: onUpdateInfo
                    });
                }
            };
            var PROTOCOL = {
                API: 2
            };
            function init(t) {
                t.setHeaders = (e) => {
                    t.commonHeaders = e;
                };
                t.api = (e) => {
                    var { url: i = '', method: n = 'POST', params: r = {}, headers: o = {} } = e;
                    return new Promise((e, s) => {
                        if (!i) {
                            throw new Error('必须提供url');
                        }
                        var a = 'GET' === (n = n.toUpperCase());
                        var u = new UrlParse(i, a);
                        var { hostname: f, pathname: l, query: c } = u;
                        var h = l;
                        if (a) {
                            for (var d in c) {
                                if (c.hasOwnProperty(d)) {
                                    c[d] = encodeURIComponent(c[d]);
                                }
                            }
                            r = Object.assign(c, r);
                            u.set('query', r);
                            h += '?';
                            var p = [];
                            for (var m in r) {
                                if (r.hasOwnProperty(m)) {
                                    p.push(m + '=' + r[m]);
                                }
                            }
                            h += p.join('&');
                            i = u.toString();
                        } else {
                            h += c;
                        }
                        var g = convertHeaders(_objectSpread2(_objectSpread2({}, t.commonHeaders), o));
                        var y = [
                            n + ' ' + h + ' HTTP/1.1',
                            'Host: ' + f,
                            'Connection: keep-alive',
                            'AccessToken: ' + t.accesstoken,
                            'Content-Type: application/json;charset=UTF-8',
                            'Accept: */*',
                            'Accept-Encoding: *',
                            'Accept-Language: zh-CN,zh;q=0.9,en;q=0.8,ja;q=0.7,pt;q=0.6'
                        ].concat(g);
                        !t.isWxApp && hasWindow
                            ? (y = y.concat([
                                  'Origin: ' + window.location.protocol + '//' + window.location.hostname,
                                  'User-Agent: ' + window.navigator.userAgent,
                                  'Referer: ' + window.location.href
                              ]))
                            : t.isWxApp && t.ua && (y = y.concat(['User-Agent: ' + t.ua]));
                        y = y.concat('\r\n');
                        if (!a) {
                            var b = JSON.stringify(r);
                            y.splice(3, 0, 'Content-Length: ' + encode(b).byteLength);
                            y.splice(-1, 1, '', b);
                        }
                        var v = y.join('\r\n');
                        var _ = t.buildTitanData({
                            body: v,
                            command: l,
                            host: f,
                            protocol: PROTOCOL.API,
                            isApi: true
                        });
                        t.send(
                            _,
                            (t) => {
                                handleApiResponse(t, e, s);
                            },
                            false,
                            true
                        );
                    });
                };
            }
            function handleApiResponse(t, e, i) {
                if (t.errMsg) {
                    i({
                        error_code: t.errCode,
                        error_msg: t.errMsg
                    });
                } else {
                    var n = t.data.body;
                    var r = (n = (n = Array.from(n)).join(',').split(',13,10,13,10,'))[1];
                    var o = (r = r.split(',13,10,')).length;
                    if (o > 1) {
                        if (o >= 4 && '13,10' === r[o - 1]) {
                            r = r.slice(0, -2);
                        }
                        var s = [];
                        r.forEach((t, e) => {
                            if (1 & e) {
                                s.push(t);
                            }
                        });
                        r = s.join(',');
                    } else {
                        r = r[0];
                    }
                    var a = byteToStr((r = r.split(',')));
                    e(jsonParse(a, a));
                }
            }
            var index$1 = {
                install: (t) => {
                    mixin(t.hooks, {
                        init: init
                    });
                }
            };
            var index = {
                instance: null,
                getInstance: function (t) {
                    this.instance || (Titan.usePlugin(Multicast), (this.instance = new Titan(t)));
                    return this.instance;
                }
            };
            exports.Api = index$1;
            exports.Multicast = Multicast;
            exports.Titan = Titan;
            exports.Unicast = index$2;
            exports.default = index;
        },
        function (t) {
            return __REQUIRE__({}[t], t);
        }
    );
    return __REQUIRE__(1796697910412);
})();
