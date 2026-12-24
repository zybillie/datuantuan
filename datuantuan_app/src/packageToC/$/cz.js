module.exports = (function (e) {
    var t = {};
    function r(n) {
        if (t[n]) {
            return t[n].exports;
        }
        var o = (t[n] = {
            i: n,
            l: false,
            exports: {}
        });
        e[n].call(o.exports, o, o.exports, r);
        o.l = true;
        return o.exports;
    }
    r.m = e;
    r.c = t;
    r.d = function (e, t, n) {
        r.o(e, t) ||
            Object.defineProperty(e, t, {
                enumerable: true,
                get: n
            });
    };
    r.r = function (e) {
        if ('undefined' != typeof Symbol && Symbol.toStringTag) {
            Object.defineProperty(e, Symbol.toStringTag, {
                value: 'Module'
            });
        }
        Object.defineProperty(e, '__esModule', {
            value: true
        });
    };
    r.t = function (e, t) {
        if (1 & t) {
            e = r(e);
        }
        if (8 & t) {
            return e;
        }
        if (4 & t && 'object' == typeof e && e && e.__esModule) {
            return e;
        }
        var n = Object.create(null);
        r.r(n);
        Object.defineProperty(n, 'default', {
            enumerable: true,
            value: e
        });
        if (2 & t && 'string' != typeof e) {
            for (var o in e) {
                r.d(
                    n,
                    o,
                    function (t) {
                        return e[t];
                    }.bind(null, o)
                );
            }
        }
        return n;
    };
    r.n = function (e) {
        var t =
            e && e.__esModule
                ? function () {
                      return e.default;
                  }
                : function () {
                      return e;
                  };
        r.d(t, 'a', t);
        return t;
    };
    r.o = function (e, t) {
        return Object.prototype.hasOwnProperty.call(e, t);
    };
    r.p = '';
    return r((r.s = 0));
})([
    function (e, t, r) {
        e.exports = {
            getPayMethodInfo: function () {
                return JSON.stringify({
                    version: '0.0.2'
                });
            },
            getVersion: function () {
                return '0.0.2';
            }
        };
    }
]);
