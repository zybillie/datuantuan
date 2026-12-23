var e;
module.exports = exports =
    ((e = require('./c.js')),
    require('./d.js'),
    require('./h.js'),
    require('./f.js'),
    require('./b.js'),
    (function () {
        var r = e;
        var i = r.lib.BlockCipher;
        var t = r.algo;
        var o = [];
        var s = [];
        var n = [];
        var c = [];
        var u = [];
        var h = [];
        var d = [];
        var _ = [];
        var a = [];
        var l = [];
        !(function () {
            for (var e = [], r = 0; r < 256; r++) {
                e[r] = r < 128 ? r << 1 : (r << 1) ^ 283;
            }
            var i = 0;
            var t = 0;
            for (r = 0; r < 256; r++) {
                var v = t ^ (t << 1) ^ (t << 2) ^ (t << 3) ^ (t << 4);
                v = (v >>> 8) ^ (255 & v) ^ 99;
                o[i] = v;
                s[v] = i;
                var y = e[i];
                var f = e[y];
                var k = e[f];
                var p = (257 * e[v]) ^ (16843008 * v);
                n[i] = (p << 24) | (p >>> 8);
                c[i] = (p << 16) | (p >>> 16);
                u[i] = (p << 8) | (p >>> 24);
                h[i] = p;
                p = (16843009 * k) ^ (65537 * f) ^ (257 * y) ^ (16843008 * i);
                d[v] = (p << 24) | (p >>> 8);
                _[v] = (p << 16) | (p >>> 16);
                a[v] = (p << 8) | (p >>> 24);
                l[v] = p;
                i ? ((i = y ^ e[e[e[k ^ y]]]), (t ^= e[e[t]])) : (i = t = 1);
            }
        })();
        var v = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
        var y = (t.AES = i.extend({
            _doReset: function () {
                if (!this._nRounds || this._keyPriorReset !== this._key) {
                    for (
                        var e = (this._keyPriorReset = this._key), r = e.words, i = e.sigBytes / 4, t = 4 * ((this._nRounds = i + 6) + 1), s = (this._keySchedule = []), n = 0;
                        n < t;
                        n++
                    ) {
                        if (n < i) {
                            s[n] = r[n];
                        } else {
                            var c = s[n - 1];
                            n % i
                                ? i > 6 && n % i == 4 && (c = (o[c >>> 24] << 24) | (o[(c >>> 16) & 255] << 16) | (o[(c >>> 8) & 255] << 8) | o[255 & c])
                                : ((c = (o[(c = (c << 8) | (c >>> 24)) >>> 24] << 24) | (o[(c >>> 16) & 255] << 16) | (o[(c >>> 8) & 255] << 8) | o[255 & c]),
                                  (c ^= v[(n / i) | 0] << 24));
                            s[n] = s[n - i] ^ c;
                        }
                    }
                    for (var u = (this._invKeySchedule = []), h = 0; h < t; h++) {
                        n = t - h;
                        c = h % 4 ? s[n] : s[n - 4];
                        u[h] = h < 4 || n <= 4 ? c : d[o[c >>> 24]] ^ _[o[(c >>> 16) & 255]] ^ a[o[(c >>> 8) & 255]] ^ l[o[255 & c]];
                    }
                }
            },
            encryptBlock: function (e, r) {
                this._doCryptBlock(e, r, this._keySchedule, n, c, u, h, o);
            },
            decryptBlock: function (e, r) {
                var i = e[r + 1];
                e[r + 1] = e[r + 3];
                e[r + 3] = i;
                this._doCryptBlock(e, r, this._invKeySchedule, d, _, a, l, s);
                i = e[r + 1];
                e[r + 1] = e[r + 3];
                e[r + 3] = i;
            },
            _doCryptBlock: function (e, r, i, t, o, s, n, c) {
                for (var u = this._nRounds, h = e[r] ^ i[0], d = e[r + 1] ^ i[1], _ = e[r + 2] ^ i[2], a = e[r + 3] ^ i[3], l = 4, v = 1; v < u; v++) {
                    var y = t[h >>> 24] ^ o[(d >>> 16) & 255] ^ s[(_ >>> 8) & 255] ^ n[255 & a] ^ i[l++];
                    var f = t[d >>> 24] ^ o[(_ >>> 16) & 255] ^ s[(a >>> 8) & 255] ^ n[255 & h] ^ i[l++];
                    var k = t[_ >>> 24] ^ o[(a >>> 16) & 255] ^ s[(h >>> 8) & 255] ^ n[255 & d] ^ i[l++];
                    var p = t[a >>> 24] ^ o[(h >>> 16) & 255] ^ s[(d >>> 8) & 255] ^ n[255 & _] ^ i[l++];
                    h = y;
                    d = f;
                    _ = k;
                    a = p;
                }
                y = ((c[h >>> 24] << 24) | (c[(d >>> 16) & 255] << 16) | (c[(_ >>> 8) & 255] << 8) | c[255 & a]) ^ i[l++];
                f = ((c[d >>> 24] << 24) | (c[(_ >>> 16) & 255] << 16) | (c[(a >>> 8) & 255] << 8) | c[255 & h]) ^ i[l++];
                k = ((c[_ >>> 24] << 24) | (c[(a >>> 16) & 255] << 16) | (c[(h >>> 8) & 255] << 8) | c[255 & d]) ^ i[l++];
                p = ((c[a >>> 24] << 24) | (c[(h >>> 16) & 255] << 16) | (c[(d >>> 8) & 255] << 8) | c[255 & _]) ^ i[l++];
                e[r] = y;
                e[r + 1] = f;
                e[r + 2] = k;
                e[r + 3] = p;
            },
            keySize: 8
        }));
        r.AES = i._createHelper(y);
    })(),
    e.AES);
