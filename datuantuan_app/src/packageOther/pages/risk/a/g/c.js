var t;
module.exports =
    exports =
    t =
        t ||
        (function (t, n) {
            var i =
                Object.create ||
                (function () {
                    function t() {}
                    return function (n) {
                        var i;
                        t.prototype = n;
                        i = new t();
                        t.prototype = null;
                        return i;
                    };
                })();
            var r = {};
            var e = (r.lib = {});
            var s = (e.Base = {
                extend: function (t) {
                    var n = i(this);
                    if (t) {
                        n.mixIn(t);
                    }
                    (n.hasOwnProperty('init') && this.init !== n.init) ||
                        (n.init = function () {
                            n.$super.init.apply(this, arguments);
                        });
                    n.init.prototype = n;
                    n.$super = this;
                    return n;
                },
                create: function () {
                    var t = this.extend();
                    t.init.apply(t, arguments);
                    return t;
                },
                init: function () {},
                mixIn: function (t) {
                    for (var n in t) {
                        if (t.hasOwnProperty(n)) {
                            this[n] = t[n];
                        }
                    }
                    if (t.hasOwnProperty('toString')) {
                        this.toString = t.toString;
                    }
                },
                clone: function () {
                    return this.init.prototype.extend(this);
                }
            });
            var o = (e.WordArray = s.extend({
                init: function (t, n) {
                    t = this.words = t || [];
                    this.sigBytes = null != n ? n : 4 * t.length;
                },
                toString: function (t) {
                    return (t || c).stringify(this);
                },
                concat: function (t) {
                    var n = this.words;
                    var i = t.words;
                    var r = this.sigBytes;
                    var e = t.sigBytes;
                    this.clamp();
                    if (r % 4) {
                        for (var s = 0; s < e; s++) {
                            var o = (i[s >>> 2] >>> (24 - (s % 4) * 8)) & 255;
                            n[(r + s) >>> 2] |= o << (24 - ((r + s) % 4) * 8);
                        }
                    } else {
                        for (s = 0; s < e; s += 4) {
                            n[(r + s) >>> 2] = i[s >>> 2];
                        }
                    }
                    this.sigBytes += e;
                    return this;
                },
                clamp: function () {
                    var n = this.words;
                    var i = this.sigBytes;
                    n[i >>> 2] &= 4294967295 << (32 - (i % 4) * 8);
                    n.length = t.ceil(i / 4);
                },
                clone: function () {
                    var t = s.clone.call(this);
                    t.words = this.words.slice(0);
                    return t;
                },
                random: function (n) {
                    for (
                        var i,
                            r = [],
                            e = function (n) {
                                n = n;
                                var i = 987654321;
                                var r = 4294967295;
                                return function () {
                                    var e = (((i = (36969 * (65535 & i) + (i >> 16)) & r) << 16) + (n = (18000 * (65535 & n) + (n >> 16)) & r)) & r;
                                    e /= 4294967296;
                                    return (e += 0.5) * (t.random() > 0.5 ? 1 : -1);
                                };
                            },
                            s = 0;
                        s < n;
                        s += 4
                    ) {
                        var a = e(4294967296 * (i || t.random()));
                        i = 987654071 * a();
                        r.push((4294967296 * a()) | 0);
                    }
                    return new o.init(r, n);
                }
            }));
            var a = (r.enc = {});
            var c = (a.Hex = {
                stringify: function (t) {
                    for (var n = t.words, i = t.sigBytes, r = [], e = 0; e < i; e++) {
                        var s = (n[e >>> 2] >>> (24 - (e % 4) * 8)) & 255;
                        r.push((s >>> 4).toString(16));
                        r.push((15 & s).toString(16));
                    }
                    return r.join('');
                },
                parse: function (t) {
                    for (var n = t.length, i = [], r = 0; r < n; r += 2) {
                        i[r >>> 3] |= parseInt(t.substr(r, 2), 16) << (24 - (r % 8) * 4);
                    }
                    return new o.init(i, n / 2);
                }
            });
            var u = (a.Latin1 = {
                stringify: function (t) {
                    for (var n = t.words, i = t.sigBytes, r = [], e = 0; e < i; e++) {
                        var s = (n[e >>> 2] >>> (24 - (e % 4) * 8)) & 255;
                        r.push(String.fromCharCode(s));
                    }
                    return r.join('');
                },
                parse: function (t) {
                    for (var n = t.length, i = [], r = 0; r < n; r++) {
                        i[r >>> 2] |= (255 & t.charCodeAt(r)) << (24 - (r % 4) * 8);
                    }
                    return new o.init(i, n);
                }
            });
            var f = (a.Utf8 = {
                stringify: function (t) {
                    try {
                        return decodeURIComponent(escape(u.stringify(t)));
                    } catch (t) {
                        console.log('CatchClause', t);
                        console.log('CatchClause', t);
                        throw new Error('Malformed UTF-8 data');
                    }
                },
                parse: function (t) {
                    return u.parse(unescape(encodeURIComponent(t)));
                }
            });
            var h = (e.BufferedBlockAlgorithm = s.extend({
                reset: function () {
                    this._data = new o.init();
                    this._nDataBytes = 0;
                },
                _append: function (t) {
                    if ('string' == typeof t) {
                        t = f.parse(t);
                    }
                    this._data.concat(t);
                    this._nDataBytes += t.sigBytes;
                },
                _process: function (n) {
                    var i = this._data;
                    var r = i.words;
                    var e = i.sigBytes;
                    var s = this.blockSize;
                    var a = e / (4 * s);
                    var c = (a = n ? t.ceil(a) : t.max((0 | a) - this._minBufferSize, 0)) * s;
                    var u = t.min(4 * c, e);
                    if (c) {
                        for (var f = 0; f < c; f += s) {
                            this._doProcessBlock(r, f);
                        }
                        var h = r.splice(0, c);
                        i.sigBytes -= u;
                    }
                    return new o.init(h, u);
                },
                clone: function () {
                    var t = s.clone.call(this);
                    t._data = this._data.clone();
                    return t;
                },
                _minBufferSize: 0
            }));
            var p =
                ((e.Hasher = h.extend({
                    cfg: s.extend(),
                    init: function (t) {
                        this.cfg = this.cfg.extend(t);
                        this.reset();
                    },
                    reset: function () {
                        h.reset.call(this);
                        this._doReset();
                    },
                    update: function (t) {
                        this._append(t);
                        this._process();
                        return this;
                    },
                    finalize: function (t) {
                        if (t) {
                            this._append(t);
                        }
                        return this._doFinalize();
                    },
                    blockSize: 16,
                    _createHelper: function (t) {
                        return function (n, i) {
                            return new t.init(i).finalize(n);
                        };
                    },
                    _createHmacHelper: function (t) {
                        return function (n, i) {
                            return new p.HMAC.init(t, i).finalize(n);
                        };
                    }
                })),
                (r.algo = {}));
            return r;
        })(Math);
