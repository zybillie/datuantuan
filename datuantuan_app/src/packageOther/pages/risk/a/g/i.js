var e;
var s;
var t;
var r;
var a;
var o;
var i;
var h;
module.exports = exports =
    ((s = (e = h = require('./c.js')).lib),
    (t = s.WordArray),
    (r = s.Hasher),
    (a = e.algo),
    (o = []),
    (i = a.SHA1 =
        r.extend({
            _doReset: function () {
                this._hash = new t.init([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
            },
            _doProcessBlock: function (e, s) {
                for (var t = this._hash.words, r = t[0], a = t[1], i = t[2], h = t[3], n = t[4], c = 0; c < 80; c++) {
                    if (c < 16) {
                        o[c] = 0 | e[s + c];
                    } else {
                        var l = o[c - 3] ^ o[c - 8] ^ o[c - 14] ^ o[c - 16];
                        o[c] = (l << 1) | (l >>> 31);
                    }
                    var _ = ((r << 5) | (r >>> 27)) + n + o[c];
                    _ +=
                        c < 20
                            ? 1518500249 + ((a & i) | (~a & h))
                            : c < 40
                            ? 1859775393 + (a ^ i ^ h)
                            : c < 60
                            ? ((a & i) | (a & h) | (i & h)) - 1894007588
                            : (a ^ i ^ h) - 899497514;
                    n = h;
                    h = i;
                    i = (a << 30) | (a >>> 2);
                    a = r;
                    r = _;
                }
                t[0] = (t[0] + r) | 0;
                t[1] = (t[1] + a) | 0;
                t[2] = (t[2] + i) | 0;
                t[3] = (t[3] + h) | 0;
                t[4] = (t[4] + n) | 0;
            },
            _doFinalize: function () {
                var e = this._data;
                var s = e.words;
                var t = 8 * this._nDataBytes;
                var r = 8 * e.sigBytes;
                s[r >>> 5] |= 128 << (24 - (r % 32));
                s[14 + (((r + 64) >>> 9) << 4)] = Math.floor(t / 4294967296);
                s[15 + (((r + 64) >>> 9) << 4)] = t;
                e.sigBytes = 4 * s.length;
                this._process();
                return this._hash;
            },
            clone: function () {
                var e = r.clone.call(this);
                e._hash = this._hash.clone();
                return e;
            }
        })),
    (e.SHA1 = r._createHelper(i)),
    (e.HmacSHA1 = r._createHmacHelper(i)),
    h.SHA1);
