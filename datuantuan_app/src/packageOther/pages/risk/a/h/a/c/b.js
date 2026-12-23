var t;
var a = require('../../../../../../../n/bh/b').crc32;
var e = require('../b/a');
var s = require('./d.js');
var i = require('./a.js');
var r = require('./c.js');
function n(t, a) {
    t.msg = r[a];
    return a;
}
function h(t) {
    return (t << 1) - (t > 4 ? 9 : 0);
}
function l(t) {
    for (var a = t.length; --a >= 0; ) {
        t[a] = 0;
    }
}
function _(t) {
    var a = t.state;
    var s = a.pending;
    if (s > t.avail_out) {
        s = t.avail_out;
    }
    if (0 !== s) {
        e.arraySet(t.output, a.pending_buf, a.pending_out, s, t.next_out);
        t.next_out += s;
        a.pending_out += s;
        t.total_out += s;
        t.avail_out -= s;
        a.pending -= s;
        if (0 === a.pending) {
            a.pending_out = 0;
        }
    }
}
function d(t, a) {
    s._tr_flush_block(t, t.block_start >= 0 ? t.block_start : -1, t.strstart - t.block_start, a);
    t.block_start = t.strstart;
    _(t.strm);
}
function o(t, a) {
    t.pending_buf[t.pending++] = a;
}
function u(t, a) {
    t.pending_buf[t.pending++] = (a >>> 8) & 255;
    t.pending_buf[t.pending++] = 255 & a;
}
function g(t, a) {
    var e;
    var s;
    var i = t.max_chain_length;
    var r = t.strstart;
    var n = t.prev_length;
    var h = t.nice_match;
    var l = t.strstart > t.w_size - 262 ? t.strstart - (t.w_size - 262) : 0;
    var _ = t.window;
    var d = t.w_mask;
    var o = t.prev;
    var u = t.strstart + 258;
    var g = _[r + n - 1];
    var f = _[r + n];
    if (t.prev_length >= t.good_match) {
        i >>= 2;
    }
    if (h > t.lookahead) {
        h = t.lookahead;
    }
    do {
        if (_[(e = a) + n] === f && _[e + n - 1] === g && _[e] === _[r] && _[++e] === _[r + 1]) {
            r += 2;
            e++;
            do {} while (
                _[++r] === _[++e] &&
                _[++r] === _[++e] &&
                _[++r] === _[++e] &&
                _[++r] === _[++e] &&
                _[++r] === _[++e] &&
                _[++r] === _[++e] &&
                _[++r] === _[++e] &&
                _[++r] === _[++e] &&
                r < u
            );
            s = 258 - (u - r);
            r = u - 258;
            if (s > n) {
                t.match_start = a;
                n = s;
                if (s >= h) {
                    break;
                }
                g = _[r + n - 1];
                f = _[r + n];
            }
        }
    } while ((a = o[a & d]) > l && 0 != --i);
    return n <= t.lookahead ? n : t.lookahead;
}
function f(t) {
    var s;
    var r;
    var n;
    var h;
    var l;
    var _;
    var d;
    var o;
    var u;
    var g;
    var f = t.w_size;
    do {
        h = t.window_size - t.lookahead - t.strstart;
        if (t.strstart >= f + (f - 262)) {
            e.arraySet(t.window, t.window, f, f, 0);
            t.match_start -= f;
            t.strstart -= f;
            t.block_start -= f;
            s = r = t.hash_size;
            do {
                n = t.head[--s];
                t.head[s] = n >= f ? n - f : 0;
            } while (--r);
            s = r = f;
            do {
                n = t.prev[--s];
                t.prev[s] = n >= f ? n - f : 0;
            } while (--r);
            h += f;
        }
        if (0 === t.strm.avail_in) {
            break;
        }
        _ = t.strm;
        d = t.window;
        o = t.strstart + t.lookahead;
        u = h;
        g = void 0;
        if ((g = _.avail_in) > u) {
            g = u;
        }
        r =
            0 === g
                ? 0
                : ((_.avail_in -= g),
                  e.arraySet(d, _.input, _.next_in, g, o),
                  1 === _.state.wrap ? (_.adler = i(_.adler, d, g, o)) : 2 === _.state.wrap && (_.adler = a(_.adler, d, g, o)),
                  (_.next_in += g),
                  (_.total_in += g),
                  g);
        t.lookahead += r;
        if (t.lookahead + t.insert >= 3) {
            for (
                l = t.strstart - t.insert, t.ins_h = t.window[l], t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[l + 1]) & t.hash_mask;
                t.insert &&
                ((t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[l + 3 - 1]) & t.hash_mask),
                (t.prev[l & t.w_mask] = t.head[t.ins_h]),
                (t.head[t.ins_h] = l),
                l++,
                t.insert--,
                !(t.lookahead + t.insert < 3));

            ) {}
        }
    } while (t.lookahead < 262 && 0 !== t.strm.avail_in);
}
function c(t, a) {
    for (var e, i; ; ) {
        if (t.lookahead < 262) {
            f(t);
            if (t.lookahead < 262 && 0 === a) {
                return 1;
            }
            if (0 === t.lookahead) {
                break;
            }
        }
        e = 0;
        if (t.lookahead >= 3) {
            t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[t.strstart + 3 - 1]) & t.hash_mask;
            e = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h];
            t.head[t.ins_h] = t.strstart;
        }
        if (0 !== e && t.strstart - e <= t.w_size - 262) {
            t.match_length = g(t, e);
        }
        if (t.match_length >= 3) {
            t.lookahead -= t.match_length;
            {
                i = s._tr_tally(t, t.strstart - t.match_start, t.match_length - 3);
                if (t.match_length <= t.max_lazy_match && t.lookahead >= 3) {
                    t.match_length--;
                    do {
                        t.strstart++;
                        t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[t.strstart + 3 - 1]) & t.hash_mask;
                        e = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h];
                        t.head[t.ins_h] = t.strstart;
                    } while (0 != --t.match_length);
                    t.strstart++;
                } else {
                    t.strstart += t.match_length;
                    t.match_length = 0;
                    t.ins_h = t.window[t.strstart];
                    t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[t.strstart + 1]) & t.hash_mask;
                }
            }
        } else {
            i = s._tr_tally(t, 0, t.window[t.strstart]);
            t.lookahead--;
            t.strstart++;
        }
        if (i && (d(t, false), 0 === t.strm.avail_out)) {
            return 1;
        }
    }
    t.insert = t.strstart < 2 ? t.strstart : 2;
    return 4 === a ? (d(t, true), 0 === t.strm.avail_out ? 3 : 4) : t.last_lit && (d(t, false), 0 === t.strm.avail_out) ? 1 : 2;
}
function p(t, a) {
    for (var e, i, r; ; ) {
        if (t.lookahead < 262) {
            f(t);
            if (t.lookahead < 262 && 0 === a) {
                return 1;
            }
            if (0 === t.lookahead) {
                break;
            }
        }
        e = 0;
        if (t.lookahead >= 3) {
            t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[t.strstart + 3 - 1]) & t.hash_mask;
            e = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h];
            t.head[t.ins_h] = t.strstart;
        }
        t.prev_length = t.match_length;
        t.prev_match = t.match_start;
        t.match_length = 2;
        if (0 !== e && t.prev_length < t.max_lazy_match && t.strstart - e <= t.w_size - 262) {
            t.match_length = g(t, e);
            if (t.match_length <= 5 && (1 === t.strategy || (3 === t.match_length && t.strstart - t.match_start > 4096))) {
                t.match_length = 2;
            }
        }
        if (t.prev_length >= 3 && t.match_length <= t.prev_length) {
            r = t.strstart + t.lookahead - 3;
            i = s._tr_tally(t, t.strstart - 1 - t.prev_match, t.prev_length - 3);
            t.lookahead -= t.prev_length - 1;
            t.prev_length -= 2;
            do {
                if (++t.strstart <= r) {
                    t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[t.strstart + 3 - 1]) & t.hash_mask;
                    e = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h];
                    t.head[t.ins_h] = t.strstart;
                }
            } while (0 != --t.prev_length);
            t.match_available = 0;
            t.match_length = 2;
            t.strstart++;
            if (i && (d(t, false), 0 === t.strm.avail_out)) {
                return 1;
            }
        } else if (t.match_available) {
            if ((i = s._tr_tally(t, 0, t.window[t.strstart - 1]))) {
                d(t, false);
            }
            t.strstart++;
            t.lookahead--;
            if (0 === t.strm.avail_out) {
                return 1;
            }
        } else {
            t.match_available = 1;
            t.strstart++;
            t.lookahead--;
        }
    }
    if (t.match_available) {
        i = s._tr_tally(t, 0, t.window[t.strstart - 1]);
        t.match_available = 0;
    }
    t.insert = t.strstart < 2 ? t.strstart : 2;
    return 4 === a ? (d(t, true), 0 === t.strm.avail_out ? 3 : 4) : t.last_lit && (d(t, false), 0 === t.strm.avail_out) ? 1 : 2;
}
function m(t, a, e, s, i) {
    this.good_length = t;
    this.max_lazy = a;
    this.nice_length = e;
    this.max_chain = s;
    this.func = i;
}
function w() {
    this.strm = null;
    this.status = 0;
    this.pending_buf = null;
    this.pending_buf_size = 0;
    this.pending_out = 0;
    this.pending = 0;
    this.wrap = 0;
    this.gzhead = null;
    this.gzindex = 0;
    this.method = 8;
    this.last_flush = -1;
    this.w_size = 0;
    this.w_bits = 0;
    this.w_mask = 0;
    this.window = null;
    this.window_size = 0;
    this.prev = null;
    this.head = null;
    this.ins_h = 0;
    this.hash_size = 0;
    this.hash_bits = 0;
    this.hash_mask = 0;
    this.hash_shift = 0;
    this.block_start = 0;
    this.match_length = 0;
    this.prev_match = 0;
    this.match_available = 0;
    this.strstart = 0;
    this.match_start = 0;
    this.lookahead = 0;
    this.prev_length = 0;
    this.max_chain_length = 0;
    this.max_lazy_match = 0;
    this.level = 0;
    this.strategy = 0;
    this.good_match = 0;
    this.nice_match = 0;
    this.dyn_ltree = new e.Buf16(1146);
    this.dyn_dtree = new e.Buf16(122);
    this.bl_tree = new e.Buf16(78);
    l(this.dyn_ltree);
    l(this.dyn_dtree);
    l(this.bl_tree);
    this.l_desc = null;
    this.d_desc = null;
    this.bl_desc = null;
    this.bl_count = new e.Buf16(16);
    this.heap = new e.Buf16(573);
    l(this.heap);
    this.heap_len = 0;
    this.heap_max = 0;
    this.depth = new e.Buf16(573);
    l(this.depth);
    this.l_buf = 0;
    this.lit_bufsize = 0;
    this.last_lit = 0;
    this.d_buf = 0;
    this.opt_len = 0;
    this.static_len = 0;
    this.matches = 0;
    this.insert = 0;
    this.bi_buf = 0;
    this.bi_valid = 0;
}
function v(t) {
    var a;
    return t && t.state
        ? ((t.total_in = t.total_out = 0),
          (t.data_type = 2),
          ((a = t.state).pending = 0),
          (a.pending_out = 0),
          a.wrap < 0 && (a.wrap = -a.wrap),
          (a.status = a.wrap ? 42 : 113),
          (t.adler = 2 === a.wrap ? 0 : 1),
          (a.last_flush = 0),
          s._tr_init(a),
          0)
        : n(t, -2);
}
function k(a) {
    var e;
    var s = v(a);
    if (0 === s) {
        (e = a.state).window_size = 2 * e.w_size;
        l(e.head);
        e.max_lazy_match = t[e.level].max_lazy;
        e.good_match = t[e.level].good_length;
        e.nice_match = t[e.level].nice_length;
        e.max_chain_length = t[e.level].max_chain;
        e.strstart = 0;
        e.block_start = 0;
        e.lookahead = 0;
        e.insert = 0;
        e.match_length = e.prev_length = 2;
        e.match_available = 0;
        e.ins_h = 0;
    }
    return s;
}
function z(t, a, s, i, r, h) {
    if (!t) {
        return -2;
    }
    var l = 1;
    if (-1 === a) {
        a = 6;
    }
    i < 0 ? ((l = 0), (i = -i)) : i > 15 && ((l = 2), (i -= 16));
    if (r < 1 || r > 9 || 8 !== s || i < 8 || i > 15 || a < 0 || a > 9 || h < 0 || h > 4) {
        return n(t, -2);
    }
    if (8 === i) {
        i = 9;
    }
    var _ = new w();
    t.state = _;
    _.strm = t;
    _.wrap = l;
    _.gzhead = null;
    _.w_bits = i;
    _.w_size = 1 << _.w_bits;
    _.w_mask = _.w_size - 1;
    _.hash_bits = r + 7;
    _.hash_size = 1 << _.hash_bits;
    _.hash_mask = _.hash_size - 1;
    _.hash_shift = ~~((_.hash_bits + 3 - 1) / 3);
    _.window = new e.Buf8(2 * _.w_size);
    _.head = new e.Buf16(_.hash_size);
    _.prev = new e.Buf16(_.w_size);
    _.lit_bufsize = 1 << (r + 6);
    _.pending_buf_size = 4 * _.lit_bufsize;
    _.pending_buf = new e.Buf8(_.pending_buf_size);
    _.d_buf = 1 * _.lit_bufsize;
    _.l_buf = 3 * _.lit_bufsize;
    _.level = a;
    _.strategy = h;
    _.method = s;
    return k(t);
}
t = [
    new m(0, 0, 0, 0, function (t, a) {
        var e = 65535;
        for (e > t.pending_buf_size - 5 && (e = t.pending_buf_size - 5); ; ) {
            if (t.lookahead <= 1) {
                f(t);
                if (0 === t.lookahead && 0 === a) {
                    return 1;
                }
                if (0 === t.lookahead) {
                    break;
                }
            }
            t.strstart += t.lookahead;
            t.lookahead = 0;
            var s = t.block_start + e;
            if ((0 === t.strstart || t.strstart >= s) && ((t.lookahead = t.strstart - s), (t.strstart = s), d(t, false), 0 === t.strm.avail_out)) {
                return 1;
            }
            if (t.strstart - t.block_start >= t.w_size - 262 && (d(t, false), 0 === t.strm.avail_out)) {
                return 1;
            }
        }
        t.insert = 0;
        return 4 === a ? (d(t, true), 0 === t.strm.avail_out ? 3 : 4) : (t.strstart > t.block_start && (d(t, false), t.strm.avail_out), 1);
    }),
    new m(4, 4, 8, 4, c),
    new m(4, 5, 16, 8, c),
    new m(4, 6, 32, 32, c),
    new m(4, 4, 16, 16, p),
    new m(8, 16, 32, 32, p),
    new m(8, 16, 128, 128, p),
    new m(8, 32, 128, 256, p),
    new m(32, 128, 258, 1024, p),
    new m(32, 258, 258, 4096, p)
];
exports.deflateInit = function (t, a) {
    return z(t, a, 8, 15, 8, 0);
};
exports.deflateInit2 = z;
exports.deflateReset = k;
exports.deflateResetKeep = v;
exports.deflateSetHeader = function (t, a) {
    return t && t.state ? (2 !== t.state.wrap ? -2 : ((t.state.gzhead = a), 0)) : -2;
};
exports.deflate = function (e, i) {
    var r;
    var g;
    var c;
    var p;
    if (!e || !e.state || i > 5 || i < 0) {
        return e ? n(e, -2) : -2;
    }
    g = e.state;
    if (!e.output || (!e.input && 0 !== e.avail_in) || (666 === g.status && 4 !== i)) {
        return n(e, 0 === e.avail_out ? -5 : -2);
    }
    g.strm = e;
    r = g.last_flush;
    g.last_flush = i;
    if (42 === g.status) {
        if (2 === g.wrap) {
            e.adler = 0;
            o(g, 31);
            o(g, 139);
            o(g, 8);
            g.gzhead
                ? (o(g, (g.gzhead.text ? 1 : 0) + (g.gzhead.hcrc ? 2 : 0) + (g.gzhead.extra ? 4 : 0) + (g.gzhead.name ? 8 : 0) + (g.gzhead.comment ? 16 : 0)),
                  o(g, 255 & g.gzhead.time),
                  o(g, (g.gzhead.time >> 8) & 255),
                  o(g, (g.gzhead.time >> 16) & 255),
                  o(g, (g.gzhead.time >> 24) & 255),
                  o(g, 9 === g.level ? 2 : g.strategy >= 2 || g.level < 2 ? 4 : 0),
                  o(g, 255 & g.gzhead.os),
                  g.gzhead.extra && g.gzhead.extra.length && (o(g, 255 & g.gzhead.extra.length), o(g, (g.gzhead.extra.length >> 8) & 255)),
                  g.gzhead.hcrc && (e.adler = a(e.adler, g.pending_buf, g.pending, 0)),
                  (g.gzindex = 0),
                  (g.status = 69))
                : (o(g, 0), o(g, 0), o(g, 0), o(g, 0), o(g, 0), o(g, 9 === g.level ? 2 : g.strategy >= 2 || g.level < 2 ? 4 : 0), o(g, 3), (g.status = 113));
        } else {
            var m = (8 + ((g.w_bits - 8) << 4)) << 8;
            m |= (g.strategy >= 2 || g.level < 2 ? 0 : g.level < 6 ? 1 : 6 === g.level ? 2 : 3) << 6;
            if (0 !== g.strstart) {
                m |= 32;
            }
            m += 31 - (m % 31);
            g.status = 113;
            u(g, m);
            if (0 !== g.strstart) {
                u(g, e.adler >>> 16);
                u(g, 65535 & e.adler);
            }
            e.adler = 1;
        }
    }
    if (69 === g.status) {
        if (g.gzhead.extra) {
            for (
                c = g.pending;
                g.gzindex < (65535 & g.gzhead.extra.length) &&
                (g.pending !== g.pending_buf_size ||
                    (g.gzhead.hcrc && g.pending > c && (e.adler = a(e.adler, g.pending_buf, g.pending - c, c)), _(e), (c = g.pending), g.pending !== g.pending_buf_size));

            ) {
                o(g, 255 & g.gzhead.extra[g.gzindex]);
                g.gzindex++;
            }
            if (g.gzhead.hcrc && g.pending > c) {
                e.adler = a(e.adler, g.pending_buf, g.pending - c, c);
            }
            if (g.gzindex === g.gzhead.extra.length) {
                g.gzindex = 0;
                g.status = 73;
            }
        } else {
            g.status = 73;
        }
    }
    if (73 === g.status) {
        if (g.gzhead.name) {
            c = g.pending;
            do {
                if (
                    g.pending === g.pending_buf_size &&
                    (g.gzhead.hcrc && g.pending > c && (e.adler = a(e.adler, g.pending_buf, g.pending - c, c)), _(e), (c = g.pending), g.pending === g.pending_buf_size)
                ) {
                    p = 1;
                    break;
                }
                p = g.gzindex < g.gzhead.name.length ? 255 & g.gzhead.name.charCodeAt(g.gzindex++) : 0;
                o(g, p);
            } while (0 !== p);
            if (g.gzhead.hcrc && g.pending > c) {
                e.adler = a(e.adler, g.pending_buf, g.pending - c, c);
            }
            if (0 === p) {
                g.gzindex = 0;
                g.status = 91;
            }
        } else {
            g.status = 91;
        }
    }
    if (91 === g.status) {
        if (g.gzhead.comment) {
            c = g.pending;
            do {
                if (
                    g.pending === g.pending_buf_size &&
                    (g.gzhead.hcrc && g.pending > c && (e.adler = a(e.adler, g.pending_buf, g.pending - c, c)), _(e), (c = g.pending), g.pending === g.pending_buf_size)
                ) {
                    p = 1;
                    break;
                }
                p = g.gzindex < g.gzhead.comment.length ? 255 & g.gzhead.comment.charCodeAt(g.gzindex++) : 0;
                o(g, p);
            } while (0 !== p);
            if (g.gzhead.hcrc && g.pending > c) {
                e.adler = a(e.adler, g.pending_buf, g.pending - c, c);
            }
            if (0 === p) {
                g.status = 103;
            }
        } else {
            g.status = 103;
        }
    }
    if (103 === g.status) {
        g.gzhead.hcrc
            ? (g.pending + 2 > g.pending_buf_size && _(e),
              g.pending + 2 <= g.pending_buf_size && (o(g, 255 & e.adler), o(g, (e.adler >> 8) & 255), (e.adler = 0), (g.status = 113)))
            : (g.status = 113);
    }
    if (0 !== g.pending) {
        _(e);
        if (0 === e.avail_out) {
            g.last_flush = -1;
            return 0;
        }
    } else if (0 === e.avail_in && h(i) <= h(r) && 4 !== i) {
        return n(e, -5);
    }
    if (666 === g.status && 0 !== e.avail_in) {
        return n(e, -5);
    }
    if (0 !== e.avail_in || 0 !== g.lookahead || (0 !== i && 666 !== g.status)) {
        var w =
            2 === g.strategy
                ? (function (t, a) {
                      for (var e; ; ) {
                          if (0 === t.lookahead && (f(t), 0 === t.lookahead)) {
                              if (0 === a) {
                                  return 1;
                              }
                              break;
                          }
                          t.match_length = 0;
                          e = s._tr_tally(t, 0, t.window[t.strstart]);
                          t.lookahead--;
                          t.strstart++;
                          if (e && (d(t, false), 0 === t.strm.avail_out)) {
                              return 1;
                          }
                      }
                      t.insert = 0;
                      return 4 === a ? (d(t, true), 0 === t.strm.avail_out ? 3 : 4) : t.last_lit && (d(t, false), 0 === t.strm.avail_out) ? 1 : 2;
                  })(g, i)
                : 3 === g.strategy
                ? (function (t, a) {
                      for (var e, i, r, n, h = t.window; ; ) {
                          if (t.lookahead <= 258) {
                              f(t);
                              if (t.lookahead <= 258 && 0 === a) {
                                  return 1;
                              }
                              if (0 === t.lookahead) {
                                  break;
                              }
                          }
                          t.match_length = 0;
                          if (t.lookahead >= 3 && t.strstart > 0 && (i = h[(r = t.strstart - 1)]) === h[++r] && i === h[++r] && i === h[++r]) {
                              n = t.strstart + 258;
                              do {} while (i === h[++r] && i === h[++r] && i === h[++r] && i === h[++r] && i === h[++r] && i === h[++r] && i === h[++r] && i === h[++r] && r < n);
                              t.match_length = 258 - (n - r);
                              if (t.match_length > t.lookahead) {
                                  t.match_length = t.lookahead;
                              }
                          }
                          t.match_length >= 3
                              ? ((e = s._tr_tally(t, 1, t.match_length - 3)), (t.lookahead -= t.match_length), (t.strstart += t.match_length), (t.match_length = 0))
                              : ((e = s._tr_tally(t, 0, t.window[t.strstart])), t.lookahead--, t.strstart++);
                          if (e && (d(t, false), 0 === t.strm.avail_out)) {
                              return 1;
                          }
                      }
                      t.insert = 0;
                      return 4 === a ? (d(t, true), 0 === t.strm.avail_out ? 3 : 4) : t.last_lit && (d(t, false), 0 === t.strm.avail_out) ? 1 : 2;
                  })(g, i)
                : t[g.level].func(g, i);
        (3 !== w && 4 !== w) || (g.status = 666);
        if (1 === w || 3 === w) {
            if (0 === e.avail_out) {
                g.last_flush = -1;
            }
            return 0;
        }
        if (
            2 === w &&
            (1 === i
                ? s._tr_align(g)
                : 5 !== i && (s._tr_stored_block(g, 0, 0, false), 3 === i && (l(g.head), 0 === g.lookahead && ((g.strstart = 0), (g.block_start = 0), (g.insert = 0)))),
            _(e),
            0 === e.avail_out)
        ) {
            g.last_flush = -1;
            return 0;
        }
    }
    return 4 !== i
        ? 0
        : g.wrap <= 0
        ? 1
        : (2 === g.wrap
              ? (o(g, 255 & e.adler),
                o(g, (e.adler >> 8) & 255),
                o(g, (e.adler >> 16) & 255),
                o(g, (e.adler >> 24) & 255),
                o(g, 255 & e.total_in),
                o(g, (e.total_in >> 8) & 255),
                o(g, (e.total_in >> 16) & 255),
                o(g, (e.total_in >> 24) & 255))
              : (u(g, e.adler >>> 16), u(g, 65535 & e.adler)),
          _(e),
          g.wrap > 0 && (g.wrap = -g.wrap),
          0 !== g.pending ? 0 : 1);
};
exports.deflateEnd = function (t) {
    var a;
    return t && t.state
        ? 42 !== (a = t.state.status) && 69 !== a && 73 !== a && 91 !== a && 103 !== a && 113 !== a && 666 !== a
            ? n(t, -2)
            : ((t.state = null), 113 === a ? n(t, -3) : 0)
        : -2;
};
exports.deflateSetDictionary = function (t, a) {
    var s;
    var r;
    var n;
    var h;
    var _;
    var d;
    var o;
    var u;
    var g = a.length;
    if (!t || !t.state) {
        return -2;
    }
    if (2 === (h = (s = t.state).wrap) || (1 === h && 42 !== s.status) || s.lookahead) {
        return -2;
    }
    for (
        1 === h && (t.adler = i(t.adler, a, g, 0)),
            s.wrap = 0,
            g >= s.w_size &&
                (0 === h && (l(s.head), (s.strstart = 0), (s.block_start = 0), (s.insert = 0)),
                (u = new e.Buf8(s.w_size)),
                e.arraySet(u, a, g - s.w_size, s.w_size, 0),
                (a = u),
                (g = s.w_size)),
            _ = t.avail_in,
            d = t.next_in,
            o = t.input,
            t.avail_in = g,
            t.next_in = 0,
            t.input = a,
            f(s);
        s.lookahead >= 3;

    ) {
        r = s.strstart;
        n = s.lookahead - 2;
        do {
            s.ins_h = ((s.ins_h << s.hash_shift) ^ s.window[r + 3 - 1]) & s.hash_mask;
            s.prev[r & s.w_mask] = s.head[s.ins_h];
            s.head[s.ins_h] = r;
            r++;
        } while (--n);
        s.strstart = r;
        s.lookahead = 2;
        f(s);
    }
    s.strstart += s.lookahead;
    s.block_start = s.strstart;
    s.insert = s.lookahead;
    s.lookahead = 0;
    s.match_length = s.prev_length = 2;
    s.match_available = 0;
    t.next_in = d;
    t.input = o;
    t.avail_in = _;
    s.wrap = h;
    return 0;
};
exports.deflateInfo = 'pako deflate (from Nodeca project)';
