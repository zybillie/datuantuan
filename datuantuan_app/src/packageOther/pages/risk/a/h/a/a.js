var t = require('./c/b');
var i = require('./b/a');
var e = require('./b/b');
var n = require('./c/c');
var r = require('./c/e');
var s = Object.prototype.toString;
function o(a) {
    if (!(this instanceof o)) {
        return new o(a);
    }
    this.options = i.assign(
        {
            level: -1,
            method: 8,
            chunkSize: 16384,
            windowBits: 15,
            memLevel: 8,
            strategy: 0,
            to: ''
        },
        a || {}
    );
    var u = this.options;
    if (u.raw && u.windowBits > 0) {
        u.windowBits = -u.windowBits;
    } else {
        if (u.gzip && u.windowBits > 0 && u.windowBits < 16) {
            u.windowBits += 16;
        }
    }
    this.err = 0;
    this.msg = '';
    this.ended = false;
    this.chunks = [];
    this.strm = new r();
    this.strm.avail_out = 0;
    var h = t.deflateInit2(this.strm, u.level, u.method, u.windowBits, u.memLevel, u.strategy);
    if (0 !== h) {
        throw new Error(n[h]);
    }
    if (u.header) {
        t.deflateSetHeader(this.strm, u.header);
    }
    if (u.dictionary) {
        var d;
        d = 'string' == typeof u.dictionary ? e.string2buf(u.dictionary) : '[object ArrayBuffer]' === s.call(u.dictionary) ? new Uint8Array(u.dictionary) : u.dictionary;
        if (0 !== (h = t.deflateSetDictionary(this.strm, d))) {
            throw new Error(n[h]);
        }
        this._dict_set = true;
    }
}
function a(t, i) {
    var e = new o(i);
    e.push(t, true);
    if (e.err) {
        throw e.msg || n[e.err];
    }
    return e.result;
}
o.prototype.push = function (n, r) {
    var o;
    var a;
    var u = this.strm;
    var h = this.options.chunkSize;
    if (this.ended) {
        return false;
    }
    a = r === ~~r ? r : true === r ? 4 : 0;
    'string' == typeof n ? (u.input = e.string2buf(n)) : '[object ArrayBuffer]' === s.call(n) ? (u.input = new Uint8Array(n)) : (u.input = n);
    u.next_in = 0;
    u.avail_in = u.input.length;
    do {
        if (0 === u.avail_out) {
            u.output = new i.Buf8(h);
            u.next_out = 0;
            u.avail_out = h;
        }
        if (1 !== (o = t.deflate(u, a)) && 0 !== o) {
            this.onEnd(o);
            this.ended = true;
            return false;
        }
        (0 !== u.avail_out && (0 !== u.avail_in || (4 !== a && 2 !== a))) ||
            ('string' === this.options.to ? this.onData(e.buf2binstring(i.shrinkBuf(u.output, u.next_out))) : this.onData(i.shrinkBuf(u.output, u.next_out)));
    } while ((u.avail_in > 0 || 0 === u.avail_out) && 1 !== o);
    return 4 === a ? ((o = t.deflateEnd(this.strm)), this.onEnd(o), (this.ended = true), 0 === o) : 2 !== a || (this.onEnd(0), (u.avail_out = 0), true);
};
o.prototype.onData = function (t) {
    this.chunks.push(t);
};
o.prototype.onEnd = function (t) {
    if (0 === t) {
        'string' === this.options.to ? (this.result = this.chunks.join('')) : (this.result = i.flattenChunks(this.chunks));
    }
    this.chunks = [];
    this.err = t;
    this.msg = this.strm.msg;
};
exports.Deflate = o;
exports.deflate = a;
exports.deflateRaw = function (t, i) {
    (i = i || {}).raw = true;
    return a(t, i);
};
exports.gzip = function (t, i) {
    (i = i || {}).gzip = true;
    return a(t, i);
};
