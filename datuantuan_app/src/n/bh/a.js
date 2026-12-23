!(function (e, t) {
    if ('object' == typeof exports && 'undefined' != typeof module) {
        module.exports = t(e);
    } else {
        if ('function' == typeof define && define.amd) {
            define(t);
        } else {
            t(e);
        }
    }
})('undefined' != typeof self ? self : 'undefined' != typeof window ? window : 'undefined' != typeof global ? global : void 0, function (e) {
    var t = e.Base64;
    if ('undefined' != typeof module) {
        module.exports;
    }
    var n = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    var r = (function (e) {
        for (var t = {}, n = 0, r = e.length; n < r; n++) {
            t[e.charAt(n)] = n;
        }
        return t;
    })(n);
    var o = String.fromCharCode;
    var u = function (e) {
        if (e.length < 2) {
            return (t = e.charCodeAt(0)) < 128 ? e : t < 2048 ? o(192 | (t >>> 6)) + o(128 | (63 & t)) : o(224 | ((t >>> 12) & 15)) + o(128 | ((t >>> 6) & 63)) + o(128 | (63 & t));
        }
        var t = 65536 + 1024 * (e.charCodeAt(0) - 55296) + (e.charCodeAt(1) - 56320);
        return o(240 | ((t >>> 18) & 7)) + o(128 | ((t >>> 12) & 63)) + o(128 | ((t >>> 6) & 63)) + o(128 | (63 & t));
    };
    var a = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g;
    var c = function (e) {
        return e.replace(a, u);
    };
    var i = function (e) {
        var t = [0, 2, 1][e.length % 3];
        var r = (e.charCodeAt(0) << 16) | ((e.length > 1 ? e.charCodeAt(1) : 0) << 8) | (e.length > 2 ? e.charCodeAt(2) : 0);
        return [n.charAt(r >>> 18), n.charAt((r >>> 12) & 63), t >= 2 ? '=' : n.charAt((r >>> 6) & 63), t >= 1 ? '=' : n.charAt(63 & r)].join('');
    };
    var f = e.btoa
        ? function (t) {
              return e.btoa(t);
          }
        : function (e) {
              return e.replace(/[\s\S]{1,3}/g, i);
          };
    var d = function (e) {
        return f(c(e));
    };
    var h = function (e, t) {
        return t
            ? d(String(e))
                  .replace(/[+\/]/g, function (e) {
                      return '+' == e ? '-' : '_';
                  })
                  .replace(/=/g, '')
            : d(String(e));
    };
    var l = new RegExp(['[À-ß][-¿]', '[à-ï][-¿]{2}', '[ð-÷][-¿]{3}'].join('|'), 'g');
    var p = function (e) {
        switch (e.length) {
            case 4:
                var t = (((7 & e.charCodeAt(0)) << 18) | ((63 & e.charCodeAt(1)) << 12) | ((63 & e.charCodeAt(2)) << 6) | (63 & e.charCodeAt(3))) - 65536;
                return o(55296 + (t >>> 10)) + o(56320 + (1023 & t));
            case 3:
                return o(((15 & e.charCodeAt(0)) << 12) | ((63 & e.charCodeAt(1)) << 6) | (63 & e.charCodeAt(2)));
            default:
                return o(((31 & e.charCodeAt(0)) << 6) | (63 & e.charCodeAt(1)));
        }
    };
    var s = function (e) {
        return e.replace(l, p);
    };
    var g = function (e) {
        var t = e.length;
        var n = t % 4;
        var u = (t > 0 ? r[e.charAt(0)] << 18 : 0) | (t > 1 ? r[e.charAt(1)] << 12 : 0) | (t > 2 ? r[e.charAt(2)] << 6 : 0) | (t > 3 ? r[e.charAt(3)] : 0);
        var a = [o(u >>> 16), o((u >>> 8) & 255), o(255 & u)];
        a.length -= [0, 0, 2, 1][n];
        return a.join('');
    };
    var A = e.atob
        ? function (t) {
              return e.atob(t);
          }
        : function (e) {
              return e.replace(/[\s\S]{1,4}/g, g);
          };
    var C = function (e) {
        return (function (e) {
            return s(A(e));
        })(
            String(e)
                .replace(/[-_]/g, function (e) {
                    return '-' == e ? '+' : '/';
                })
                .replace(/[^A-Za-z0-9\+\/]/g, '')
        );
    };
    e.Base64 = {
        VERSION: '2.4.5',
        atob: A,
        btoa: f,
        fromBase64: C,
        toBase64: h,
        utob: c,
        encode: h,
        encodeURI: function (e) {
            return h(e, true);
        },
        btou: s,
        decode: C,
        noConflict: function () {
            var n = e.Base64;
            e.Base64 = t;
            return n;
        }
    };
    if ('function' == typeof Object.defineProperty) {
        var b = function (e) {
            return {
                value: e,
                enumerable: false,
                writable: true,
                configurable: true
            };
        };
        e.Base64.extendString = function () {
            Object.defineProperty(
                String.prototype,
                'fromBase64',
                b(function () {
                    return C(this);
                })
            );
            Object.defineProperty(
                String.prototype,
                'toBase64',
                b(function (e) {
                    return h(this, e);
                })
            );
            Object.defineProperty(
                String.prototype,
                'toBase64URI',
                b(function () {
                    return h(this, true);
                })
            );
        };
    }
    if (e.Meteor) {
        Base64 = e.Base64;
    }
    'undefined' != typeof module && module.exports
        ? (module.exports.Base64 = e.Base64)
        : 'function' == typeof define &&
          define.amd &&
          define([], function () {
              return e.Base64;
          });
    return {
        Base64: e.Base64
    };
});
