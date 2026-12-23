var r;
module.exports = exports =
    ((r = require('./c.js')),
    (function (t) {
        var a = r;
        var e = a.lib;
        var n = e.WordArray;
        var s = e.Hasher;
        var o = a.algo;
        var i = [];
        !(function () {
            for (var r = 0; r < 64; r++) {
                i[r] = (4294967296 * t.abs(t.sin(r + 1))) | 0;
            }
        })();
        var c = (o.MD5 = s.extend({
            _doReset: function () {
                this._hash = new n.init([1732584193, 4023233417, 2562383102, 271733878]);
            },
            _doProcessBlock: function (r, t) {
                for (var a = 0; a < 16; a++) {
                    var e = t + a;
                    var n = r[e];
                    r[e] = (16711935 & ((n << 8) | (n >>> 24))) | (4278255360 & ((n << 24) | (n >>> 8)));
                }
                var s = this._hash.words;
                var o = r[t + 0];
                var c = r[t + 1];
                var l = r[t + 2];
                var _ = r[t + 3];
                var d = r[t + 4];
                var p = r[t + 5];
                var D = r[t + 6];
                var H = r[t + 7];
                var M = r[t + 8];
                var g = r[t + 9];
                var w = r[t + 10];
                var y = r[t + 11];
                var B = r[t + 12];
                var m = r[t + 13];
                var x = r[t + 14];
                var b = r[t + 15];
                var k = s[0];
                var q = s[1];
                var z = s[2];
                var A = s[3];
                k = h(k, q, z, A, o, 7, i[0]);
                A = h(A, k, q, z, c, 12, i[1]);
                z = h(z, A, k, q, l, 17, i[2]);
                q = h(q, z, A, k, _, 22, i[3]);
                k = h(k, q, z, A, d, 7, i[4]);
                A = h(A, k, q, z, p, 12, i[5]);
                z = h(z, A, k, q, D, 17, i[6]);
                q = h(q, z, A, k, H, 22, i[7]);
                k = h(k, q, z, A, M, 7, i[8]);
                A = h(A, k, q, z, g, 12, i[9]);
                z = h(z, A, k, q, w, 17, i[10]);
                q = h(q, z, A, k, y, 22, i[11]);
                k = h(k, q, z, A, B, 7, i[12]);
                A = h(A, k, q, z, m, 12, i[13]);
                z = h(z, A, k, q, x, 17, i[14]);
                k = u(k, (q = h(q, z, A, k, b, 22, i[15])), z, A, c, 5, i[16]);
                A = u(A, k, q, z, D, 9, i[17]);
                z = u(z, A, k, q, y, 14, i[18]);
                q = u(q, z, A, k, o, 20, i[19]);
                k = u(k, q, z, A, p, 5, i[20]);
                A = u(A, k, q, z, w, 9, i[21]);
                z = u(z, A, k, q, b, 14, i[22]);
                q = u(q, z, A, k, d, 20, i[23]);
                k = u(k, q, z, A, g, 5, i[24]);
                A = u(A, k, q, z, x, 9, i[25]);
                z = u(z, A, k, q, _, 14, i[26]);
                q = u(q, z, A, k, M, 20, i[27]);
                k = u(k, q, z, A, m, 5, i[28]);
                A = u(A, k, q, z, l, 9, i[29]);
                z = u(z, A, k, q, H, 14, i[30]);
                k = v(k, (q = u(q, z, A, k, B, 20, i[31])), z, A, p, 4, i[32]);
                A = v(A, k, q, z, M, 11, i[33]);
                z = v(z, A, k, q, y, 16, i[34]);
                q = v(q, z, A, k, x, 23, i[35]);
                k = v(k, q, z, A, c, 4, i[36]);
                A = v(A, k, q, z, d, 11, i[37]);
                z = v(z, A, k, q, H, 16, i[38]);
                q = v(q, z, A, k, w, 23, i[39]);
                k = v(k, q, z, A, m, 4, i[40]);
                A = v(A, k, q, z, o, 11, i[41]);
                z = v(z, A, k, q, _, 16, i[42]);
                q = v(q, z, A, k, D, 23, i[43]);
                k = v(k, q, z, A, g, 4, i[44]);
                A = v(A, k, q, z, B, 11, i[45]);
                z = v(z, A, k, q, b, 16, i[46]);
                k = f(k, (q = v(q, z, A, k, l, 23, i[47])), z, A, o, 6, i[48]);
                A = f(A, k, q, z, H, 10, i[49]);
                z = f(z, A, k, q, x, 15, i[50]);
                q = f(q, z, A, k, p, 21, i[51]);
                k = f(k, q, z, A, B, 6, i[52]);
                A = f(A, k, q, z, _, 10, i[53]);
                z = f(z, A, k, q, w, 15, i[54]);
                q = f(q, z, A, k, c, 21, i[55]);
                k = f(k, q, z, A, M, 6, i[56]);
                A = f(A, k, q, z, b, 10, i[57]);
                z = f(z, A, k, q, D, 15, i[58]);
                q = f(q, z, A, k, m, 21, i[59]);
                k = f(k, q, z, A, d, 6, i[60]);
                A = f(A, k, q, z, y, 10, i[61]);
                z = f(z, A, k, q, l, 15, i[62]);
                q = f(q, z, A, k, g, 21, i[63]);
                s[0] = (s[0] + k) | 0;
                s[1] = (s[1] + q) | 0;
                s[2] = (s[2] + z) | 0;
                s[3] = (s[3] + A) | 0;
            },
            _doFinalize: function () {
                var r = this._data;
                var a = r.words;
                var e = 8 * this._nDataBytes;
                var n = 8 * r.sigBytes;
                a[n >>> 5] |= 128 << (24 - (n % 32));
                var s = t.floor(e / 4294967296);
                var o = e;
                a[15 + (((n + 64) >>> 9) << 4)] = (16711935 & ((s << 8) | (s >>> 24))) | (4278255360 & ((s << 24) | (s >>> 8)));
                a[14 + (((n + 64) >>> 9) << 4)] = (16711935 & ((o << 8) | (o >>> 24))) | (4278255360 & ((o << 24) | (o >>> 8)));
                r.sigBytes = 4 * (a.length + 1);
                this._process();
                for (var i = this._hash, c = i.words, h = 0; h < 4; h++) {
                    var u = c[h];
                    c[h] = (16711935 & ((u << 8) | (u >>> 24))) | (4278255360 & ((u << 24) | (u >>> 8)));
                }
                return i;
            },
            clone: function () {
                var r = s.clone.call(this);
                r._hash = this._hash.clone();
                return r;
            }
        }));
        function h(r, t, a, e, n, s, o) {
            var i = r + ((t & a) | (~t & e)) + n + o;
            return ((i << s) | (i >>> (32 - s))) + t;
        }
        function u(r, t, a, e, n, s, o) {
            var i = r + ((t & e) | (a & ~e)) + n + o;
            return ((i << s) | (i >>> (32 - s))) + t;
        }
        function v(r, t, a, e, n, s, o) {
            var i = r + (t ^ a ^ e) + n + o;
            return ((i << s) | (i >>> (32 - s))) + t;
        }
        function f(r, t, a, e, n, s, o) {
            var i = r + (a ^ (t | ~e)) + n + o;
            return ((i << s) | (i >>> (32 - s))) + t;
        }
        a.MD5 = s._createHelper(c);
        a.HmacMD5 = s._createHmacHelper(c);
    })(Math),
    r.MD5);
