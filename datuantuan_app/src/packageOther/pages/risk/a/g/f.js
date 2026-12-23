var e;
var r;
var t;
var i;
var a;
var n;
var s;
var c;
module.exports = exports =
    ((c = require('./c.js')),
    require('./i.js'),
    require('./g.js'),
    (t = (r = (e = c).lib).Base),
    (i = r.WordArray),
    (n = (a = e.algo).MD5),
    (s = a.EvpKDF =
        t.extend({
            cfg: t.extend({
                keySize: 4,
                hasher: n,
                iterations: 1
            }),
            init: function (e) {
                this.cfg = this.cfg.extend(e);
            },
            compute: function (e, r) {
                for (var t = this.cfg, a = t.hasher.create(), n = i.create(), s = n.words, c = t.keySize, o = t.iterations; s.length < c; ) {
                    if (u) {
                        a.update(u);
                    }
                    var u = a.update(e).finalize(r);
                    a.reset();
                    for (var f = 1; f < o; f++) {
                        u = a.finalize(u);
                        a.reset();
                    }
                    n.concat(u);
                }
                n.sigBytes = 4 * c;
                return n;
            }
        })),
    (e.EvpKDF = function (e, r, t) {
        return s.create(t).compute(e, r);
    }),
    c.EvpKDF);
