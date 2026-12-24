var e;
var i;
var t;
module.exports = exports =
    ((i = (e = require('./c.js')).lib.Base),
    (t = e.enc.Utf8),
    void (e.algo.HMAC = i.extend({
        init: function (e, i) {
            e = this._hasher = new e.init();
            if ('string' == typeof i) {
                i = t.parse(i);
            }
            var s = e.blockSize;
            var r = 4 * s;
            if (i.sigBytes > r) {
                i = e.finalize(i);
            }
            i.clamp();
            for (var n = (this._oKey = i.clone()), a = (this._iKey = i.clone()), o = n.words, h = a.words, c = 0; c < s; c++) {
                o[c] ^= 1549556828;
                h[c] ^= 909522486;
            }
            n.sigBytes = a.sigBytes = r;
            this.reset();
        },
        reset: function () {
            var e = this._hasher;
            e.reset();
            e.update(this._iKey);
        },
        update: function (e) {
            this._hasher.update(e);
            return this;
        },
        finalize: function (e) {
            var i = this._hasher;
            var t = i.finalize(e);
            i.reset();
            return i.finalize(this._oKey.clone().concat(t));
        }
    })));
