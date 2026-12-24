var r;
var e;
var a;
module.exports = exports =
    ((a = require('./c.js')),
    (e = (r = a).lib.WordArray),
    (r.enc.Base64 = {
        stringify: function (r) {
            var e = r.words;
            var a = r.sigBytes;
            var t = this._map;
            r.clamp();
            for (var i = [], s = 0; s < a; s += 3) {
                for (
                    var n =
                            (((e[s >>> 2] >>> (24 - (s % 4) * 8)) & 255) << 16) |
                            (((e[(s + 1) >>> 2] >>> (24 - ((s + 1) % 4) * 8)) & 255) << 8) |
                            ((e[(s + 2) >>> 2] >>> (24 - ((s + 2) % 4) * 8)) & 255),
                        o = 0;
                    o < 4 && s + 0.75 * o < a;
                    o++
                ) {
                    i.push(t.charAt((n >>> (6 * (3 - o))) & 63));
                }
            }
            var c = t.charAt(64);
            if (c) {
                for (; i.length % 4; ) {
                    i.push(c);
                }
            }
            return i.join('');
        },
        parse: function (r) {
            var a = r.length;
            var t = this._map;
            var i = this._reverseMap;
            if (!i) {
                i = this._reverseMap = [];
                for (var s = 0; s < t.length; s++) {
                    i[t.charCodeAt(s)] = s;
                }
            }
            var n = t.charAt(64);
            if (n) {
                var o = r.indexOf(n);
                if (-1 !== o) {
                    a = o;
                }
            }
            return (function (r, a, t) {
                for (var i = [], s = 0, n = 0; n < a; n++) {
                    if (n % 4) {
                        var o = t[r.charCodeAt(n - 1)] << ((n % 4) * 2);
                        var c = t[r.charCodeAt(n)] >>> (6 - (n % 4) * 2);
                        i[s >>> 2] |= (o | c) << (24 - (s % 4) * 8);
                        s++;
                    }
                }
                return e.create(i, s);
            })(r, a, i);
        },
        _map: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='
    }),
    a.enc.Base64);
