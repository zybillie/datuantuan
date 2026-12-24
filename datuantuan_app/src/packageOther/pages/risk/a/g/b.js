var e;
var t;
var r;
var i;
var c;
var n;
var s;
var o;
var a;
var f;
var p;
var h;
var d;
var u;
var l;
var _;
var v;
var y;
var g;
module.exports = exports =
    ((e = require('./c.js')),
    require('./f.js'),
    void (
        e.lib.Cipher ||
        ((t = e),
        (r = t.lib),
        (i = r.Base),
        (c = r.WordArray),
        (n = r.BufferedBlockAlgorithm),
        (s = t.enc),
        s.Utf8,
        (o = s.Base64),
        (a = t.algo.EvpKDF),
        (f = r.Cipher =
            n.extend({
                cfg: i.extend(),
                createEncryptor: function (e, t) {
                    return this.create(this._ENC_XFORM_MODE, e, t);
                },
                createDecryptor: function (e, t) {
                    return this.create(this._DEC_XFORM_MODE, e, t);
                },
                init: function (e, t, r) {
                    this.cfg = this.cfg.extend(r);
                    this._xformMode = e;
                    this._key = t;
                    this.reset();
                },
                reset: function () {
                    n.reset.call(this);
                    this._doReset();
                },
                process: function (e) {
                    this._append(e);
                    return this._process();
                },
                finalize: function (e) {
                    if (e) {
                        this._append(e);
                    }
                    return this._doFinalize();
                },
                keySize: 4,
                ivSize: 4,
                _ENC_XFORM_MODE: 1,
                _DEC_XFORM_MODE: 2,
                _createHelper: (function () {
                    function e(e) {
                        return 'string' == typeof e ? g : v;
                    }
                    return function (t) {
                        return {
                            encrypt: function (r, i, c) {
                                return e(i).encrypt(t, r, i, c);
                            },
                            decrypt: function (r, i, c) {
                                return e(i).decrypt(t, r, i, c);
                            }
                        };
                    };
                })()
            })),
        (r.StreamCipher = f.extend({
            _doFinalize: function () {
                return this._process(true);
            },
            blockSize: 1
        })),
        (p = t.mode = {}),
        (h = r.BlockCipherMode =
            i.extend({
                createEncryptor: function (e, t) {
                    return this.Encryptor.create(e, t);
                },
                createDecryptor: function (e, t) {
                    return this.Decryptor.create(e, t);
                },
                init: function (e, t) {
                    this._cipher = e;
                    this._iv = t;
                }
            })),
        (d = p.CBC =
            (function () {
                var e = h.extend();
                function t(e, t, r) {
                    var i = this._iv;
                    if (i) {
                        var c = i;
                        this._iv = void 0;
                    } else {
                        c = this._prevBlock;
                    }
                    for (var n = 0; n < r; n++) {
                        e[t + n] ^= c[n];
                    }
                }
                e.Encryptor = e.extend({
                    processBlock: function (e, r) {
                        var i = this._cipher;
                        var c = i.blockSize;
                        t.call(this, e, r, c);
                        i.encryptBlock(e, r);
                        this._prevBlock = e.slice(r, r + c);
                    }
                });
                e.Decryptor = e.extend({
                    processBlock: function (e, r) {
                        var i = this._cipher;
                        var c = i.blockSize;
                        var n = e.slice(r, r + c);
                        i.decryptBlock(e, r);
                        t.call(this, e, r, c);
                        this._prevBlock = n;
                    }
                });
                return e;
            })()),
        (u = (t.pad = {}).Pkcs7 =
            {
                pad: function (e, t) {
                    for (var r = 4 * t, i = r - (e.sigBytes % r), n = (i << 24) | (i << 16) | (i << 8) | i, s = [], o = 0; o < i; o += 4) {
                        s.push(n);
                    }
                    var a = c.create(s, i);
                    e.concat(a);
                },
                unpad: function (e) {
                    var t = 255 & e.words[(e.sigBytes - 1) >>> 2];
                    e.sigBytes -= t;
                }
            }),
        (r.BlockCipher = f.extend({
            cfg: f.cfg.extend({
                mode: d,
                padding: u
            }),
            reset: function () {
                f.reset.call(this);
                var e = this.cfg;
                var t = e.iv;
                var r = e.mode;
                if (this._xformMode == this._ENC_XFORM_MODE) {
                    var i = r.createEncryptor;
                } else {
                    i = r.createDecryptor;
                    this._minBufferSize = 1;
                }
                this._mode && this._mode.__creator == i ? this._mode.init(this, t && t.words) : ((this._mode = i.call(r, this, t && t.words)), (this._mode.__creator = i));
            },
            _doProcessBlock: function (e, t) {
                this._mode.processBlock(e, t);
            },
            _doFinalize: function () {
                var e = this.cfg.padding;
                if (this._xformMode == this._ENC_XFORM_MODE) {
                    e.pad(this._data, this.blockSize);
                    var t = this._process(true);
                } else {
                    t = this._process(true);
                    e.unpad(t);
                }
                return t;
            },
            blockSize: 4
        })),
        (l = r.CipherParams =
            i.extend({
                init: function (e) {
                    this.mixIn(e);
                },
                toString: function (e) {
                    return (e || this.formatter).stringify(this);
                }
            })),
        (_ = (t.format = {}).OpenSSL =
            {
                stringify: function (e) {
                    var t = e.ciphertext;
                    var r = e.salt;
                    if (r) {
                        var i = c.create([1398893684, 1701076831]).concat(r).concat(t);
                    } else {
                        i = t;
                    }
                    return i.toString(o);
                },
                parse: function (e) {
                    var t = o.parse(e);
                    var r = t.words;
                    if (1398893684 == r[0] && 1701076831 == r[1]) {
                        var i = c.create(r.slice(2, 4));
                        r.splice(0, 4);
                        t.sigBytes -= 16;
                    }
                    return l.create({
                        ciphertext: t,
                        salt: i
                    });
                }
            }),
        (v = r.SerializableCipher =
            i.extend({
                cfg: i.extend({
                    format: _
                }),
                encrypt: function (e, t, r, i) {
                    i = this.cfg.extend(i);
                    var c = e.createEncryptor(r, i);
                    var n = c.finalize(t);
                    var s = c.cfg;
                    return l.create({
                        ciphertext: n,
                        key: r,
                        iv: s.iv,
                        algorithm: e,
                        mode: s.mode,
                        padding: s.padding,
                        blockSize: e.blockSize,
                        formatter: i.format
                    });
                },
                decrypt: function (e, t, r, i) {
                    i = this.cfg.extend(i);
                    t = this._parse(t, i.format);
                    return e.createDecryptor(r, i).finalize(t.ciphertext);
                },
                _parse: function (e, t) {
                    return 'string' == typeof e ? t.parse(e, this) : e;
                }
            })),
        (y = (t.kdf = {}).OpenSSL =
            {
                execute: function (e, t, r, i) {
                    i || (i = c.random(8));
                    var n = a
                        .create({
                            keySize: t + r
                        })
                        .compute(e, i);
                    var s = c.create(n.words.slice(t), 4 * r);
                    n.sigBytes = 4 * t;
                    return l.create({
                        key: n,
                        iv: s,
                        salt: i
                    });
                }
            }),
        (g = r.PasswordBasedCipher =
            v.extend({
                cfg: v.cfg.extend({
                    kdf: y
                }),
                encrypt: function (e, t, r, i) {
                    var c = (i = this.cfg.extend(i)).kdf.execute(r, e.keySize, e.ivSize);
                    i.iv = c.iv;
                    var n = v.encrypt.call(this, e, t, c.key, i);
                    n.mixIn(c);
                    return n;
                },
                decrypt: function (e, t, r, i) {
                    i = this.cfg.extend(i);
                    t = this._parse(t, i.format);
                    var c = i.kdf.execute(r, e.keySize, e.ivSize, t.salt);
                    i.iv = c.iv;
                    return v.decrypt.call(this, e, t, c.key, i);
                }
            })))
    ));
