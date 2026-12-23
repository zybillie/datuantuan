var t;
var e;
var a;
t = {
    981: (t, e, a) => {
        var r;
        var n = a(409);
        var i = a(196);
        var s = a(52);
        var o = a(291);
        var h = -2;
        var l = 258;
        var f = 262;
        var d = 103;
        var u = 113;
        var c = 666;
        function _(t, e) {
            t.msg = o[e];
            return e;
        }
        function g(t) {
            return (t << 1) - (t > 4 ? 9 : 0);
        }
        function p(t) {
            for (var e = t.length; --e >= 0; ) {
                t[e] = 0;
            }
        }
        function v(t) {
            var e = t.state;
            var a = e.pending;
            if (a > t.avail_out) {
                a = t.avail_out;
            }
            if (0 !== a) {
                n.arraySet(t.output, e.pending_buf, e.pending_out, a, t.next_out);
                t.next_out += a;
                e.pending_out += a;
                t.total_out += a;
                t.avail_out -= a;
                e.pending -= a;
                if (0 === e.pending) {
                    e.pending_out = 0;
                }
            }
        }
        function b(t, e) {
            i._tr_flush_block(t, t.block_start >= 0 ? t.block_start : -1, t.strstart - t.block_start, e);
            t.block_start = t.strstart;
            v(t.strm);
        }
        function m(t, e) {
            t.pending_buf[t.pending++] = e;
        }
        function y(t, e) {
            t.pending_buf[t.pending++] = (e >>> 8) & 255;
            t.pending_buf[t.pending++] = 255 & e;
        }
        function w(t, e) {
            var a;
            var r;
            var n = t.max_chain_length;
            var i = t.strstart;
            var s = t.prev_length;
            var o = t.nice_match;
            var h = t.strstart > t.w_size - f ? t.strstart - (t.w_size - f) : 0;
            var d = t.window;
            var u = t.w_mask;
            var c = t.prev;
            var _ = t.strstart + l;
            var g = d[i + s - 1];
            var p = d[i + s];
            if (t.prev_length >= t.good_match) {
                n >>= 2;
            }
            if (o > t.lookahead) {
                o = t.lookahead;
            }
            do {
                if (d[(a = e) + s] === p && d[a + s - 1] === g && d[a] === d[i] && d[++a] === d[i + 1]) {
                    i += 2;
                    a++;
                    do {} while (
                        d[++i] === d[++a] &&
                        d[++i] === d[++a] &&
                        d[++i] === d[++a] &&
                        d[++i] === d[++a] &&
                        d[++i] === d[++a] &&
                        d[++i] === d[++a] &&
                        d[++i] === d[++a] &&
                        d[++i] === d[++a] &&
                        i < _
                    );
                    r = l - (_ - i);
                    i = _ - l;
                    if (r > s) {
                        t.match_start = e;
                        s = r;
                        if (r >= o) {
                            break;
                        }
                        g = d[i + s - 1];
                        p = d[i + s];
                    }
                }
            } while ((e = c[e & u]) > h && 0 != --n);
            return s <= t.lookahead ? s : t.lookahead;
        }
        function k(t) {
            var e;
            var a;
            var r;
            var i;
            var o;
            var h;
            var l;
            var d;
            var u;
            var c;
            var _ = t.w_size;
            do {
                i = t.window_size - t.lookahead - t.strstart;
                if (t.strstart >= _ + (_ - f)) {
                    n.arraySet(t.window, t.window, _, _, 0);
                    t.match_start -= _;
                    t.strstart -= _;
                    t.block_start -= _;
                    e = a = t.hash_size;
                    do {
                        r = t.head[--e];
                        t.head[e] = r >= _ ? r - _ : 0;
                    } while (--a);
                    e = a = _;
                    do {
                        r = t.prev[--e];
                        t.prev[e] = r >= _ ? r - _ : 0;
                    } while (--a);
                    i += _;
                }
                if (0 === t.strm.avail_in) {
                    break;
                }
                h = t.strm;
                l = t.window;
                d = t.strstart + t.lookahead;
                u = i;
                c = void 0;
                if ((c = h.avail_in) > u) {
                    c = u;
                }
                a =
                    0 === c
                        ? 0
                        : ((h.avail_in -= c),
                          n.arraySet(l, h.input, h.next_in, c, d),
                          1 === h.state.wrap ? (h.adler = s(h.adler, l, c, d)) : h.state.wrap,
                          (h.next_in += c),
                          (h.total_in += c),
                          c);
                t.lookahead += a;
                if (t.lookahead + t.insert >= 3) {
                    for (
                        o = t.strstart - t.insert, t.ins_h = t.window[o], t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[o + 1]) & t.hash_mask;
                        t.insert &&
                        ((t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[o + 3 - 1]) & t.hash_mask),
                        (t.prev[o & t.w_mask] = t.head[t.ins_h]),
                        (t.head[t.ins_h] = o),
                        o++,
                        t.insert--,
                        !(t.lookahead + t.insert < 3));

                    ) {}
                }
            } while (t.lookahead < f && 0 !== t.strm.avail_in);
        }
        function x(t, e) {
            for (var a, r; ; ) {
                if (t.lookahead < f) {
                    k(t);
                    if (t.lookahead < f && 0 === e) {
                        return 1;
                    }
                    if (0 === t.lookahead) {
                        break;
                    }
                }
                a = 0;
                if (t.lookahead >= 3) {
                    t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[t.strstart + 3 - 1]) & t.hash_mask;
                    a = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h];
                    t.head[t.ins_h] = t.strstart;
                }
                if (0 !== a && t.strstart - a <= t.w_size - f) {
                    t.match_length = w(t, a);
                }
                if (t.match_length >= 3) {
                    t.lookahead -= t.match_length;
                    {
                        r = i._tr_tally(t, t.strstart - t.match_start, t.match_length - 3);
                        if (t.match_length <= t.max_lazy_match && t.lookahead >= 3) {
                            t.match_length--;
                            do {
                                t.strstart++;
                                t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[t.strstart + 3 - 1]) & t.hash_mask;
                                a = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h];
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
                    r = i._tr_tally(t, 0, t.window[t.strstart]);
                    t.lookahead--;
                    t.strstart++;
                }
                if (r && (b(t, false), 0 === t.strm.avail_out)) {
                    return 1;
                }
            }
            t.insert = t.strstart < 2 ? t.strstart : 2;
            return 4 === e ? (b(t, true), 0 === t.strm.avail_out ? 3 : 4) : t.last_lit && (b(t, false), 0 === t.strm.avail_out) ? 1 : 2;
        }
        function z(t, e) {
            for (var a, r, n; ; ) {
                if (t.lookahead < f) {
                    k(t);
                    if (t.lookahead < f && 0 === e) {
                        return 1;
                    }
                    if (0 === t.lookahead) {
                        break;
                    }
                }
                a = 0;
                if (t.lookahead >= 3) {
                    t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[t.strstart + 3 - 1]) & t.hash_mask;
                    a = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h];
                    t.head[t.ins_h] = t.strstart;
                }
                t.prev_length = t.match_length;
                t.prev_match = t.match_start;
                t.match_length = 2;
                if (0 !== a && t.prev_length < t.max_lazy_match && t.strstart - a <= t.w_size - f) {
                    t.match_length = w(t, a);
                    if (t.match_length <= 5 && (1 === t.strategy || (3 === t.match_length && t.strstart - t.match_start > 4096))) {
                        t.match_length = 2;
                    }
                }
                if (t.prev_length >= 3 && t.match_length <= t.prev_length) {
                    n = t.strstart + t.lookahead - 3;
                    r = i._tr_tally(t, t.strstart - 1 - t.prev_match, t.prev_length - 3);
                    t.lookahead -= t.prev_length - 1;
                    t.prev_length -= 2;
                    do {
                        if (++t.strstart <= n) {
                            t.ins_h = ((t.ins_h << t.hash_shift) ^ t.window[t.strstart + 3 - 1]) & t.hash_mask;
                            a = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h];
                            t.head[t.ins_h] = t.strstart;
                        }
                    } while (0 != --t.prev_length);
                    t.match_available = 0;
                    t.match_length = 2;
                    t.strstart++;
                    if (r && (b(t, false), 0 === t.strm.avail_out)) {
                        return 1;
                    }
                } else if (t.match_available) {
                    if ((r = i._tr_tally(t, 0, t.window[t.strstart - 1]))) {
                        b(t, false);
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
                r = i._tr_tally(t, 0, t.window[t.strstart - 1]);
                t.match_available = 0;
            }
            t.insert = t.strstart < 2 ? t.strstart : 2;
            return 4 === e ? (b(t, true), 0 === t.strm.avail_out ? 3 : 4) : t.last_lit && (b(t, false), 0 === t.strm.avail_out) ? 1 : 2;
        }
        function S(t, e, a, r, n) {
            this.good_length = t;
            this.max_lazy = e;
            this.nice_length = a;
            this.max_chain = r;
            this.func = n;
        }
        function C() {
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
            this.dyn_ltree = new n.Buf16(1146);
            this.dyn_dtree = new n.Buf16(122);
            this.bl_tree = new n.Buf16(78);
            p(this.dyn_ltree);
            p(this.dyn_dtree);
            p(this.bl_tree);
            this.l_desc = null;
            this.d_desc = null;
            this.bl_desc = null;
            this.bl_count = new n.Buf16(16);
            this.heap = new n.Buf16(573);
            p(this.heap);
            this.heap_len = 0;
            this.heap_max = 0;
            this.depth = new n.Buf16(573);
            p(this.depth);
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
        function A(t) {
            var e;
            var a = (function (t) {
                var e;
                return t && t.state
                    ? ((t.total_in = t.total_out = 0),
                      (t.data_type = 2),
                      ((e = t.state).pending = 0),
                      (e.pending_out = 0),
                      e.wrap < 0 && (e.wrap = -e.wrap),
                      (e.status = e.wrap ? 42 : u),
                      (t.adler = 2 === e.wrap ? 0 : 1),
                      (e.last_flush = 0),
                      i._tr_init(e),
                      0)
                    : _(t, h);
            })(t);
            if (0 === a) {
                (e = t.state).window_size = 2 * e.w_size;
                p(e.head);
                e.max_lazy_match = r[e.level].max_lazy;
                e.good_match = r[e.level].good_length;
                e.nice_match = r[e.level].nice_length;
                e.max_chain_length = r[e.level].max_chain;
                e.strstart = 0;
                e.block_start = 0;
                e.lookahead = 0;
                e.insert = 0;
                e.match_length = e.prev_length = 2;
                e.match_available = 0;
                e.ins_h = 0;
            }
            return a;
        }
        r = [
            new S(0, 0, 0, 0, function (t, e) {
                var a = 65535;
                for (a > t.pending_buf_size - 5 && (a = t.pending_buf_size - 5); ; ) {
                    if (t.lookahead <= 1) {
                        k(t);
                        if (0 === t.lookahead && 0 === e) {
                            return 1;
                        }
                        if (0 === t.lookahead) {
                            break;
                        }
                    }
                    t.strstart += t.lookahead;
                    t.lookahead = 0;
                    var r = t.block_start + a;
                    if ((0 === t.strstart || t.strstart >= r) && ((t.lookahead = t.strstart - r), (t.strstart = r), b(t, false), 0 === t.strm.avail_out)) {
                        return 1;
                    }
                    if (t.strstart - t.block_start >= t.w_size - f && (b(t, false), 0 === t.strm.avail_out)) {
                        return 1;
                    }
                }
                t.insert = 0;
                return 4 === e ? (b(t, true), 0 === t.strm.avail_out ? 3 : 4) : (t.strstart > t.block_start && (b(t, false), t.strm.avail_out), 1);
            }),
            new S(4, 4, 8, 4, x),
            new S(4, 5, 16, 8, x),
            new S(4, 6, 32, 32, x),
            new S(4, 4, 16, 16, z),
            new S(8, 16, 32, 32, z),
            new S(8, 16, 128, 128, z),
            new S(8, 32, 128, 256, z),
            new S(32, 128, 258, 1024, z),
            new S(32, 258, 258, 4096, z)
        ];
        e.deflateInit2 = function (t, e, a, r, i, s) {
            if (!t) {
                return h;
            }
            var o = 1;
            if (-1 === e) {
                e = 6;
            }
            r < 0 ? ((o = 0), (r = -r)) : r > 15 && ((o = 2), (r -= 16));
            if (i < 1 || i > 9 || 8 !== a || r < 8 || r > 15 || e < 0 || e > 9 || s < 0 || s > 4) {
                return _(t, h);
            }
            if (8 === r) {
                r = 9;
            }
            var l = new C();
            t.state = l;
            l.strm = t;
            l.wrap = o;
            l.gzhead = null;
            l.w_bits = r;
            l.w_size = 1 << l.w_bits;
            l.w_mask = l.w_size - 1;
            l.hash_bits = i + 7;
            l.hash_size = 1 << l.hash_bits;
            l.hash_mask = l.hash_size - 1;
            l.hash_shift = ~~((l.hash_bits + 3 - 1) / 3);
            l.window = new n.Buf8(2 * l.w_size);
            l.head = new n.Buf16(l.hash_size);
            l.prev = new n.Buf16(l.w_size);
            l.lit_bufsize = 1 << (i + 6);
            l.pending_buf_size = 4 * l.lit_bufsize;
            l.pending_buf = new n.Buf8(l.pending_buf_size);
            l.d_buf = 1 * l.lit_bufsize;
            l.l_buf = 3 * l.lit_bufsize;
            l.level = e;
            l.strategy = s;
            l.method = a;
            return A(t);
        };
        e.deflateSetHeader = function (t, e) {
            return t && t.state ? (2 !== t.state.wrap ? h : ((t.state.gzhead = e), 0)) : h;
        };
        e.deflate = function (t, e) {
            var a;
            var n;
            var s;
            if (!t || !t.state || e > 5 || e < 0) {
                return t ? _(t, h) : h;
            }
            n = t.state;
            if (!t.output || (!t.input && 0 !== t.avail_in) || (n.status === c && 4 !== e)) {
                return _(t, 0 === t.avail_out ? -5 : h);
            }
            n.strm = t;
            a = n.last_flush;
            n.last_flush = e;
            if (42 === n.status) {
                if (2 === n.wrap) {
                    t.adler = 0;
                    m(n, 31);
                    m(n, 139);
                    m(n, 8);
                    n.gzhead
                        ? (m(n, (n.gzhead.text ? 1 : 0) + (n.gzhead.hcrc ? 2 : 0) + (n.gzhead.extra ? 4 : 0) + (n.gzhead.name ? 8 : 0) + (n.gzhead.comment ? 16 : 0)),
                          m(n, 255 & n.gzhead.time),
                          m(n, (n.gzhead.time >> 8) & 255),
                          m(n, (n.gzhead.time >> 16) & 255),
                          m(n, (n.gzhead.time >> 24) & 255),
                          m(n, 9 === n.level ? 2 : n.strategy >= 2 || n.level < 2 ? 4 : 0),
                          m(n, 255 & n.gzhead.os),
                          n.gzhead.extra && n.gzhead.extra.length && (m(n, 255 & n.gzhead.extra.length), m(n, (n.gzhead.extra.length >> 8) & 255)),
                          n.gzhead.hcrc,
                          (n.gzindex = 0),
                          (n.status = 69))
                        : (m(n, 0), m(n, 0), m(n, 0), m(n, 0), m(n, 0), m(n, 9 === n.level ? 2 : n.strategy >= 2 || n.level < 2 ? 4 : 0), m(n, 3), (n.status = u));
                } else {
                    var o = (8 + ((n.w_bits - 8) << 4)) << 8;
                    o |= (n.strategy >= 2 || n.level < 2 ? 0 : n.level < 6 ? 1 : 6 === n.level ? 2 : 3) << 6;
                    if (0 !== n.strstart) {
                        o |= 32;
                    }
                    o += 31 - (o % 31);
                    n.status = u;
                    y(n, o);
                    if (0 !== n.strstart) {
                        y(n, t.adler >>> 16);
                        y(n, 65535 & t.adler);
                    }
                    t.adler = 1;
                }
            }
            if (69 === n.status) {
                if (n.gzhead.extra) {
                    for (
                        n.pending;
                        n.gzindex < (65535 & n.gzhead.extra.length) &&
                        (n.pending !== n.pending_buf_size || (n.gzhead.hcrc && n.pending, v(t), n.pending, n.pending !== n.pending_buf_size));

                    ) {
                        m(n, 255 & n.gzhead.extra[n.gzindex]);
                        n.gzindex++;
                    }
                    if (n.gzhead.hcrc) {
                        n.pending;
                    }
                    if (n.gzindex === n.gzhead.extra.length) {
                        n.gzindex = 0;
                        n.status = 73;
                    }
                } else {
                    n.status = 73;
                }
            }
            if (73 === n.status) {
                if (n.gzhead.name) {
                    n.pending;
                    do {
                        if (n.pending === n.pending_buf_size && (n.gzhead.hcrc && n.pending, v(t), n.pending, n.pending === n.pending_buf_size)) {
                            s = 1;
                            break;
                        }
                        s = n.gzindex < n.gzhead.name.length ? 255 & n.gzhead.name.charCodeAt(n.gzindex++) : 0;
                        m(n, s);
                    } while (0 !== s);
                    if (n.gzhead.hcrc) {
                        n.pending;
                    }
                    if (0 === s) {
                        n.gzindex = 0;
                        n.status = 91;
                    }
                } else {
                    n.status = 91;
                }
            }
            if (91 === n.status) {
                if (n.gzhead.comment) {
                    n.pending;
                    do {
                        if (n.pending === n.pending_buf_size && (n.gzhead.hcrc && n.pending, v(t), n.pending, n.pending === n.pending_buf_size)) {
                            s = 1;
                            break;
                        }
                        s = n.gzindex < n.gzhead.comment.length ? 255 & n.gzhead.comment.charCodeAt(n.gzindex++) : 0;
                        m(n, s);
                    } while (0 !== s);
                    if (n.gzhead.hcrc) {
                        n.pending;
                    }
                    if (0 === s) {
                        n.status = d;
                    }
                } else {
                    n.status = d;
                }
            }
            if (n.status === d) {
                n.gzhead.hcrc
                    ? (n.pending + 2 > n.pending_buf_size && v(t),
                      n.pending + 2 <= n.pending_buf_size && (m(n, 255 & t.adler), m(n, (t.adler >> 8) & 255), (t.adler = 0), (n.status = u)))
                    : (n.status = u);
            }
            if (0 !== n.pending) {
                v(t);
                if (0 === t.avail_out) {
                    n.last_flush = -1;
                    return 0;
                }
            } else if (0 === t.avail_in && g(e) <= g(a) && 4 !== e) {
                return _(t, -5);
            }
            if (n.status === c && 0 !== t.avail_in) {
                return _(t, -5);
            }
            if (0 !== t.avail_in || 0 !== n.lookahead || (0 !== e && n.status !== c)) {
                var f =
                    2 === n.strategy
                        ? (function (t, e) {
                              for (var a; ; ) {
                                  if (0 === t.lookahead && (k(t), 0 === t.lookahead)) {
                                      if (0 === e) {
                                          return 1;
                                      }
                                      break;
                                  }
                                  t.match_length = 0;
                                  a = i._tr_tally(t, 0, t.window[t.strstart]);
                                  t.lookahead--;
                                  t.strstart++;
                                  if (a && (b(t, false), 0 === t.strm.avail_out)) {
                                      return 1;
                                  }
                              }
                              t.insert = 0;
                              return 4 === e ? (b(t, true), 0 === t.strm.avail_out ? 3 : 4) : t.last_lit && (b(t, false), 0 === t.strm.avail_out) ? 1 : 2;
                          })(n, e)
                        : 3 === n.strategy
                        ? (function (t, e) {
                              for (var a, r, n, s, o = t.window; ; ) {
                                  if (t.lookahead <= l) {
                                      k(t);
                                      if (t.lookahead <= l && 0 === e) {
                                          return 1;
                                      }
                                      if (0 === t.lookahead) {
                                          break;
                                      }
                                  }
                                  t.match_length = 0;
                                  if (t.lookahead >= 3 && t.strstart > 0 && (r = o[(n = t.strstart - 1)]) === o[++n] && r === o[++n] && r === o[++n]) {
                                      s = t.strstart + l;
                                      do {} while (
                                          r === o[++n] &&
                                          r === o[++n] &&
                                          r === o[++n] &&
                                          r === o[++n] &&
                                          r === o[++n] &&
                                          r === o[++n] &&
                                          r === o[++n] &&
                                          r === o[++n] &&
                                          n < s
                                      );
                                      t.match_length = l - (s - n);
                                      if (t.match_length > t.lookahead) {
                                          t.match_length = t.lookahead;
                                      }
                                  }
                                  t.match_length >= 3
                                      ? ((a = i._tr_tally(t, 1, t.match_length - 3)), (t.lookahead -= t.match_length), (t.strstart += t.match_length), (t.match_length = 0))
                                      : ((a = i._tr_tally(t, 0, t.window[t.strstart])), t.lookahead--, t.strstart++);
                                  if (a && (b(t, false), 0 === t.strm.avail_out)) {
                                      return 1;
                                  }
                              }
                              t.insert = 0;
                              return 4 === e ? (b(t, true), 0 === t.strm.avail_out ? 3 : 4) : t.last_lit && (b(t, false), 0 === t.strm.avail_out) ? 1 : 2;
                          })(n, e)
                        : r[n.level].func(n, e);
                (3 !== f && 4 !== f) || (n.status = c);
                if (1 === f || 3 === f) {
                    if (0 === t.avail_out) {
                        n.last_flush = -1;
                    }
                    return 0;
                }
                if (
                    2 === f &&
                    (1 === e
                        ? i._tr_align(n)
                        : 5 !== e && (i._tr_stored_block(n, 0, 0, false), 3 === e && (p(n.head), 0 === n.lookahead && ((n.strstart = 0), (n.block_start = 0), (n.insert = 0)))),
                    v(t),
                    0 === t.avail_out)
                ) {
                    n.last_flush = -1;
                    return 0;
                }
            }
            return 4 !== e
                ? 0
                : n.wrap <= 0
                ? 1
                : (2 === n.wrap
                      ? (m(n, 255 & t.adler),
                        m(n, (t.adler >> 8) & 255),
                        m(n, (t.adler >> 16) & 255),
                        m(n, (t.adler >> 24) & 255),
                        m(n, 255 & t.total_in),
                        m(n, (t.total_in >> 8) & 255),
                        m(n, (t.total_in >> 16) & 255),
                        m(n, (t.total_in >> 24) & 255))
                      : (y(n, t.adler >>> 16), y(n, 65535 & t.adler)),
                  v(t),
                  n.wrap > 0 && (n.wrap = -n.wrap),
                  0 !== n.pending ? 0 : 1);
        };
        e.deflateEnd = function (t) {
            var e;
            return t && t.state
                ? 42 !== (e = t.state.status) && 69 !== e && 73 !== e && 91 !== e && e !== d && e !== u && e !== c
                    ? _(t, h)
                    : ((t.state = null), e === u ? _(t, -3) : 0)
                : h;
        };
        e.deflateSetDictionary = function (t, e) {
            var a;
            var r;
            var i;
            var o;
            var l;
            var f;
            var d;
            var u;
            var c = e.length;
            if (!t || !t.state) {
                return h;
            }
            if (2 === (o = (a = t.state).wrap) || (1 === o && 42 !== a.status) || a.lookahead) {
                return h;
            }
            for (
                1 === o && (t.adler = s(t.adler, e, c, 0)),
                    a.wrap = 0,
                    c >= a.w_size &&
                        (0 === o && (p(a.head), (a.strstart = 0), (a.block_start = 0), (a.insert = 0)),
                        (u = new n.Buf8(a.w_size)),
                        n.arraySet(u, e, c - a.w_size, a.w_size, 0),
                        (e = u),
                        (c = a.w_size)),
                    l = t.avail_in,
                    f = t.next_in,
                    d = t.input,
                    t.avail_in = c,
                    t.next_in = 0,
                    t.input = e,
                    k(a);
                a.lookahead >= 3;

            ) {
                r = a.strstart;
                i = a.lookahead - 2;
                do {
                    a.ins_h = ((a.ins_h << a.hash_shift) ^ a.window[r + 3 - 1]) & a.hash_mask;
                    a.prev[r & a.w_mask] = a.head[a.ins_h];
                    a.head[a.ins_h] = r;
                    r++;
                } while (--i);
                a.strstart = r;
                a.lookahead = 2;
                k(a);
            }
            a.strstart += a.lookahead;
            a.block_start = a.strstart;
            a.insert = a.lookahead;
            a.lookahead = 0;
            a.match_length = a.prev_length = 2;
            a.match_available = 0;
            t.next_in = f;
            t.input = d;
            t.avail_in = l;
            a.wrap = o;
            return 0;
        };
    },
    52: (t) => {
        t.exports = function (t, e, a, r) {
            for (var n = (65535 & t) | 0, i = ((t >>> 16) & 65535) | 0, s = 0; 0 !== a; ) {
                a -= s = a > 2000 ? 2000 : a;
                do {
                    i = (i + (n = (n + e[r++]) | 0)) | 0;
                } while (--s);
                n %= 65521;
                i %= 65521;
            }
            return n | (i << 16) | 0;
        };
    },
    409: (t, e) => {
        var a = 'undefined' != typeof Uint8Array && 'undefined' != typeof Uint16Array && 'undefined' != typeof Int32Array;
        function r(t, e) {
            return Object.prototype.hasOwnProperty.call(t, e);
        }
        e.assign = function (t) {
            for (var e = Array.prototype.slice.call(arguments, 1); e.length; ) {
                var a = e.shift();
                if (a) {
                    if ('object' != typeof a) {
                        throw new TypeError(a + 'must be non-object');
                    }
                    for (var n in a) {
                        if (r(a, n)) {
                            t[n] = a[n];
                        }
                    }
                }
            }
            return t;
        };
        e.shrinkBuf = function (t, e) {
            return t.length === e ? t : t.subarray ? t.subarray(0, e) : ((t.length = e), t);
        };
        var n = {
            arraySet: function (t, e, a, r, n) {
                if (e.subarray && t.subarray) {
                    t.set(e.subarray(a, a + r), n);
                } else {
                    for (var i = 0; i < r; i++) {
                        t[n + i] = e[a + i];
                    }
                }
            },
            flattenChunks: function (t) {
                var e;
                var a;
                var r;
                var n;
                var i;
                var s;
                for (r = 0, e = 0, a = t.length; e < a; e++) {
                    r += t[e].length;
                }
                for (s = new Uint8Array(r), n = 0, e = 0, a = t.length; e < a; e++) {
                    i = t[e];
                    s.set(i, n);
                    n += i.length;
                }
                return s;
            }
        };
        var i = {
            arraySet: function (t, e, a, r, n) {
                for (var i = 0; i < r; i++) {
                    t[n + i] = e[a + i];
                }
            },
            flattenChunks: function (t) {
                return [].concat.apply([], t);
            }
        };
        e.setTyped = function (t) {
            t ? ((e.Buf8 = Uint8Array), (e.Buf16 = Uint16Array), (e.Buf32 = Int32Array), e.assign(e, n)) : ((e.Buf8 = Array), (e.Buf16 = Array), (e.Buf32 = Array), e.assign(e, i));
        };
        e.setTyped(a);
    },
    32: (t, e, a) => {
        var r = a(981);
        var n = a(409);
        var i = a(726);
        var s = a(291);
        var o = a(81);
        var h = Object.prototype.toString;
        function l(t) {
            if (!(this instanceof l)) {
                return new l(t);
            }
            this.options = n.assign(
                {
                    level: -1,
                    method: 8,
                    chunkSize: 16384,
                    windowBits: 15,
                    memLevel: 8,
                    strategy: 0,
                    to: ''
                },
                t || {}
            );
            var e = this.options;
            e.raw && e.windowBits > 0 ? (e.windowBits = -e.windowBits) : e.gzip && e.windowBits > 0 && e.windowBits < 16 && (e.windowBits += 16);
            this.err = 0;
            this.msg = '';
            this.ended = false;
            this.chunks = [];
            this.strm = new o();
            this.strm.avail_out = 0;
            var a = r.deflateInit2(this.strm, e.level, e.method, e.windowBits, e.memLevel, e.strategy);
            if (0 !== a) {
                throw new Error(s[a]);
            }
            if (e.header) {
                r.deflateSetHeader(this.strm, e.header);
            }
            if (e.dictionary) {
                var f;
                f = 'string' == typeof e.dictionary ? i.string2buf(e.dictionary) : '[object ArrayBuffer]' === h.call(e.dictionary) ? new Uint8Array(e.dictionary) : e.dictionary;
                if (0 !== (a = r.deflateSetDictionary(this.strm, f))) {
                    throw new Error(s[a]);
                }
                this._dict_set = true;
            }
        }
        l.prototype.push = function (t, e) {
            var a;
            var s;
            var o = this.strm;
            var l = this.options.chunkSize;
            if (this.ended) {
                return false;
            }
            s = e === ~~e ? e : true === e ? 4 : 0;
            'string' == typeof t ? (o.input = i.string2buf(t)) : '[object ArrayBuffer]' === h.call(t) ? (o.input = new Uint8Array(t)) : (o.input = t);
            o.next_in = 0;
            o.avail_in = o.input.length;
            do {
                if (0 === o.avail_out) {
                    o.output = new n.Buf8(l);
                    o.next_out = 0;
                    o.avail_out = l;
                }
                if (1 !== (a = r.deflate(o, s)) && 0 !== a) {
                    this.onEnd(a);
                    this.ended = true;
                    return false;
                }
                (0 !== o.avail_out && (0 !== o.avail_in || (4 !== s && 2 !== s))) ||
                    ('string' === this.options.to ? this.onData(i.buf2binstring(n.shrinkBuf(o.output, o.next_out))) : this.onData(n.shrinkBuf(o.output, o.next_out)));
            } while ((o.avail_in > 0 || 0 === o.avail_out) && 1 !== a);
            return 4 === s ? ((a = r.deflateEnd(this.strm)), this.onEnd(a), (this.ended = true), 0 === a) : 2 !== s || (this.onEnd(0), (o.avail_out = 0), true);
        };
        l.prototype.onData = function (t) {
            this.chunks.push(t);
        };
        l.prototype.onEnd = function (t) {
            if (0 === t) {
                'string' === this.options.to ? (this.result = this.chunks.join('')) : (this.result = n.flattenChunks(this.chunks));
            }
            this.chunks = [];
            this.err = t;
            this.msg = this.strm.msg;
        };
        t.exports.deflate = function (t, e) {
            var a = new l(e);
            a.push(t, true);
            if (a.err) {
                throw a.msg || s[a.err];
            }
            return a.result;
        };
    },
    291: (t) => {
        t.exports = {
            2: 'need dictionary',
            1: 'stream end',
            0: '',
            '-1': 'file error',
            '-2': 'stream error',
            '-3': 'data error',
            '-4': 'insufficient memory',
            '-5': 'buffer error',
            '-6': 'incompatible version'
        };
    },
    726: (t, e, a) => {
        var r = a(409);
        var n = true;
        var i = true;
        try {
            String.fromCharCode.apply(null, [0]);
        } catch (t) {
            console.log('CatchClause', t);
            console.log('CatchClause', t);
            n = false;
        }
        try {
            String.fromCharCode.apply(null, new Uint8Array(1));
        } catch (t) {
            console.log('CatchClause', t);
            console.log('CatchClause', t);
            i = false;
        }
        for (var s = new r.Buf8(256), o = 0; o < 256; o++) {
            s[o] = o >= 252 ? 6 : o >= 248 ? 5 : o >= 240 ? 4 : o >= 224 ? 3 : o >= 192 ? 2 : 1;
        }
        function h(t, e) {
            if (e < 65534 && ((t.subarray && i) || (!t.subarray && n))) {
                return String.fromCharCode.apply(null, r.shrinkBuf(t, e));
            }
            for (var a = '', s = 0; s < e; s++) {
                a += String.fromCharCode(t[s]);
            }
            return a;
        }
        s[254] = s[254] = 1;
        e.string2buf = function (t) {
            var e;
            var a;
            var n;
            var i;
            var s;
            var o = t.length;
            var h = 0;
            for (i = 0; i < o; i++) {
                if (55296 == (64512 & (a = t.charCodeAt(i))) && i + 1 < o && 56320 == (64512 & (n = t.charCodeAt(i + 1)))) {
                    a = 65536 + ((a - 55296) << 10) + (n - 56320);
                    i++;
                }
                h += a < 128 ? 1 : a < 2048 ? 2 : a < 65536 ? 3 : 4;
            }
            for (e = new r.Buf8(h), s = 0, i = 0; s < h; i++) {
                if (55296 == (64512 & (a = t.charCodeAt(i))) && i + 1 < o && 56320 == (64512 & (n = t.charCodeAt(i + 1)))) {
                    a = 65536 + ((a - 55296) << 10) + (n - 56320);
                    i++;
                }
                a < 128
                    ? (e[s++] = a)
                    : a < 2048
                    ? ((e[s++] = 192 | (a >>> 6)), (e[s++] = 128 | (63 & a)))
                    : a < 65536
                    ? ((e[s++] = 224 | (a >>> 12)), (e[s++] = 128 | ((a >>> 6) & 63)), (e[s++] = 128 | (63 & a)))
                    : ((e[s++] = 240 | (a >>> 18)), (e[s++] = 128 | ((a >>> 12) & 63)), (e[s++] = 128 | ((a >>> 6) & 63)), (e[s++] = 128 | (63 & a)));
            }
            return e;
        };
        e.buf2binstring = function (t) {
            return h(t, t.length);
        };
        e.binstring2buf = function (t) {
            for (var e = new r.Buf8(t.length), a = 0, n = e.length; a < n; a++) {
                e[a] = t.charCodeAt(a);
            }
            return e;
        };
        e.buf2string = function (t, e) {
            var a;
            var r;
            var n;
            var i;
            var o = e || t.length;
            var l = new Array(2 * o);
            for (r = 0, a = 0; a < o; ) {
                if ((n = t[a++]) < 128) l[r++] = n;
                else if ((i = s[n]) > 4) {
                    l[r++] = 65533;
                    a += i - 1;
                } else {
                    for (n &= 2 === i ? 31 : 3 === i ? 15 : 7; i > 1 && a < o; ) {
                        n = (n << 6) | (63 & t[a++]);
                        i--;
                    }
                    i > 1 ? (l[r++] = 65533) : n < 65536 ? (l[r++] = n) : ((n -= 65536), (l[r++] = 55296 | ((n >> 10) & 1023)), (l[r++] = 56320 | (1023 & n)));
                }
            }
            return h(l, r);
        };
        e.utf8border = function (t, e) {
            var a;
            for ((e = e || t.length) > t.length && (e = t.length), a = e - 1; a >= 0 && 128 == (192 & t[a]); ) {
                a--;
            }
            return a < 0 || 0 === a ? e : a + s[t[a]] > e ? a : e;
        };
    },
    196: (t, e, a) => {
        var r = a(409);
        function n(t) {
            for (var e = t.length; --e >= 0; ) {
                t[e] = 0;
            }
        }
        var i = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
        var s = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
        var o = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7];
        var h = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
        var l = new Array(576);
        n(l);
        var f = new Array(60);
        n(f);
        var d = new Array(512);
        n(d);
        var u = new Array(256);
        n(u);
        var c = new Array(29);
        n(c);
        var _;
        var g;
        var p;
        var v = new Array(30);
        function b(t, e, a, r, n) {
            this.static_tree = t;
            this.extra_bits = e;
            this.extra_base = a;
            this.elems = r;
            this.max_length = n;
            this.has_stree = t && t.length;
        }
        function m(t, e) {
            this.dyn_tree = t;
            this.max_code = 0;
            this.stat_desc = e;
        }
        function y(t) {
            return t < 256 ? d[t] : d[256 + (t >>> 7)];
        }
        function w(t, e) {
            t.pending_buf[t.pending++] = 255 & e;
            t.pending_buf[t.pending++] = (e >>> 8) & 255;
        }
        function k(t, e, a) {
            t.bi_valid > 16 - a
                ? ((t.bi_buf |= (e << t.bi_valid) & 65535), w(t, t.bi_buf), (t.bi_buf = e >> (16 - t.bi_valid)), (t.bi_valid += a - 16))
                : ((t.bi_buf |= (e << t.bi_valid) & 65535), (t.bi_valid += a));
        }
        function x(t, e, a) {
            k(t, a[2 * e], a[2 * e + 1]);
        }
        function z(t, e) {
            var a = 0;
            do {
                a |= 1 & t;
                t >>>= 1;
                a <<= 1;
            } while (--e > 0);
            return a >>> 1;
        }
        function S(t, e, a) {
            var r;
            var n;
            var i = new Array(16);
            var s = 0;
            for (r = 1; r <= 15; r++) {
                i[r] = s = (s + a[r - 1]) << 1;
            }
            for (n = 0; n <= e; n++) {
                var o = t[2 * n + 1];
                if (0 !== o) {
                    t[2 * n] = z(i[o]++, o);
                }
            }
        }
        function C(t) {
            var e;
            for (e = 0; e < 286; e++) {
                t.dyn_ltree[2 * e] = 0;
            }
            for (e = 0; e < 30; e++) {
                t.dyn_dtree[2 * e] = 0;
            }
            for (e = 0; e < 19; e++) {
                t.bl_tree[2 * e] = 0;
            }
            t.dyn_ltree[512] = 1;
            t.opt_len = t.static_len = 0;
            t.last_lit = t.matches = 0;
        }
        function A(t) {
            t.bi_valid > 8 ? w(t, t.bi_buf) : t.bi_valid > 0 && (t.pending_buf[t.pending++] = t.bi_buf);
            t.bi_buf = 0;
            t.bi_valid = 0;
        }
        function I(t, e, a, r) {
            var n = 2 * e;
            var i = 2 * a;
            return t[n] < t[i] || (t[n] === t[i] && r[e] <= r[a]);
        }
        function T(t, e, a) {
            for (var r = t.heap[a], n = a << 1; n <= t.heap_len && (n < t.heap_len && I(e, t.heap[n + 1], t.heap[n], t.depth) && n++, !I(e, r, t.heap[n], t.depth)); ) {
                t.heap[a] = t.heap[n];
                a = n;
                n <<= 1;
            }
            t.heap[a] = r;
        }
        function N(t, e, a) {
            var r;
            var n;
            var o;
            var h;
            var l = 0;
            if (0 !== t.last_lit) {
                do {
                    r = (t.pending_buf[t.d_buf + 2 * l] << 8) | t.pending_buf[t.d_buf + 2 * l + 1];
                    n = t.pending_buf[t.l_buf + l];
                    l++;
                    0 === r
                        ? x(t, n, e)
                        : (x(t, (o = u[n]) + 256 + 1, e), 0 !== (h = i[o]) && k(t, (n -= c[o]), h), x(t, (o = y(--r)), a), 0 !== (h = s[o]) && k(t, (r -= v[o]), h));
                } while (l < t.last_lit);
            }
            x(t, 256, e);
        }
        function B(t, e) {
            var a;
            var r;
            var n;
            var i = e.dyn_tree;
            var s = e.stat_desc.static_tree;
            var o = e.stat_desc.has_stree;
            var h = e.stat_desc.elems;
            var l = -1;
            for (t.heap_len = 0, t.heap_max = 573, a = 0; a < h; a++) {
                0 !== i[2 * a] ? ((t.heap[++t.heap_len] = l = a), (t.depth[a] = 0)) : (i[2 * a + 1] = 0);
            }
            for (; t.heap_len < 2; ) {
                i[2 * (n = t.heap[++t.heap_len] = l < 2 ? ++l : 0)] = 1;
                t.depth[n] = 0;
                t.opt_len--;
                if (o) {
                    t.static_len -= s[2 * n + 1];
                }
            }
            for (e.max_code = l, a = t.heap_len >> 1; a >= 1; a--) {
                T(t, i, a);
            }
            n = h;
            do {
                a = t.heap[1];
                t.heap[1] = t.heap[t.heap_len--];
                T(t, i, 1);
                r = t.heap[1];
                t.heap[--t.heap_max] = a;
                t.heap[--t.heap_max] = r;
                i[2 * n] = i[2 * a] + i[2 * r];
                t.depth[n] = (t.depth[a] >= t.depth[r] ? t.depth[a] : t.depth[r]) + 1;
                i[2 * a + 1] = i[2 * r + 1] = n;
                t.heap[1] = n++;
                T(t, i, 1);
            } while (t.heap_len >= 2);
            t.heap[--t.heap_max] = t.heap[1];
            (function (t, e) {
                var a;
                var r;
                var n;
                var i;
                var s;
                var o;
                var h = e.dyn_tree;
                var l = e.max_code;
                var f = e.stat_desc.static_tree;
                var d = e.stat_desc.has_stree;
                var u = e.stat_desc.extra_bits;
                var c = e.stat_desc.extra_base;
                var _ = e.stat_desc.max_length;
                var g = 0;
                for (i = 0; i <= 15; i++) {
                    t.bl_count[i] = 0;
                }
                for (h[2 * t.heap[t.heap_max] + 1] = 0, a = t.heap_max + 1; a < 573; a++) {
                    if ((i = h[2 * h[2 * (r = t.heap[a]) + 1] + 1] + 1) > _) {
                        i = _;
                        g++;
                    }
                    h[2 * r + 1] = i;
                    r > l || (t.bl_count[i]++, (s = 0), r >= c && (s = u[r - c]), (o = h[2 * r]), (t.opt_len += o * (i + s)), d && (t.static_len += o * (f[2 * r + 1] + s)));
                }
                if (0 !== g) {
                    do {
                        for (i = _ - 1; 0 === t.bl_count[i]; ) {
                            i--;
                        }
                        t.bl_count[i]--;
                        t.bl_count[i + 1] += 2;
                        t.bl_count[_]--;
                        g -= 2;
                    } while (g > 0);
                    for (i = _; 0 !== i; i--) {
                        for (r = t.bl_count[i]; 0 !== r; ) {
                            (n = t.heap[--a]) > l || (h[2 * n + 1] !== i && ((t.opt_len += (i - h[2 * n + 1]) * h[2 * n]), (h[2 * n + 1] = i)), r--);
                        }
                    }
                }
            })(t, e);
            S(i, l, t.bl_count);
        }
        function F(t, e, a) {
            var r;
            var n;
            var i = -1;
            var s = e[1];
            var o = 0;
            var h = 7;
            var l = 4;
            for (0 === s && ((h = 138), (l = 3)), e[2 * (a + 1) + 1] = 65535, r = 0; r <= a; r++) {
                n = s;
                s = e[2 * (r + 1) + 1];
                (++o < h && n === s) ||
                    (o < l ? (t.bl_tree[2 * n] += o) : 0 !== n ? (n !== i && t.bl_tree[2 * n]++, t.bl_tree[32]++) : o <= 10 ? t.bl_tree[34]++ : t.bl_tree[36]++,
                    (o = 0),
                    (i = n),
                    0 === s ? ((h = 138), (l = 3)) : n === s ? ((h = 6), (l = 3)) : ((h = 7), (l = 4)));
            }
        }
        function O(t, e, a) {
            var r;
            var n;
            var i = -1;
            var s = e[1];
            var o = 0;
            var h = 7;
            var l = 4;
            for (0 === s && ((h = 138), (l = 3)), r = 0; r <= a; r++) {
                s = e[2 * (r + 1) + 1];
                {
                    n = s;
                    if (!(++o < h && n === s)) {
                        if (o < l) {
                            do {
                                x(t, n, t.bl_tree);
                            } while (0 != --o);
                        } else {
                            0 !== n
                                ? (n !== i && (x(t, n, t.bl_tree), o--), x(t, 16, t.bl_tree), k(t, o - 3, 2))
                                : o <= 10
                                ? (x(t, 17, t.bl_tree), k(t, o - 3, 3))
                                : (x(t, 18, t.bl_tree), k(t, o - 11, 7));
                        }
                        o = 0;
                        i = n;
                        0 === s ? ((h = 138), (l = 3)) : n === s ? ((h = 6), (l = 3)) : ((h = 7), (l = 4));
                    }
                }
            }
        }
        n(v);
        var j = false;
        function M(t, e, a, n) {
            k(t, 0 + (n ? 1 : 0), 3);
            (function (t, e, a, n) {
                A(t);
                w(t, a);
                w(t, ~a);
                r.arraySet(t.pending_buf, t.window, e, a, t.pending);
                t.pending += a;
            })(t, e, a);
        }
        e._tr_init = function (t) {
            j ||
                ((function () {
                    var t;
                    var e;
                    var a;
                    var r;
                    var n;
                    var h = new Array(16);
                    for (a = 0, r = 0; r < 28; r++) {
                        for (c[r] = a, t = 0; t < 1 << i[r]; t++) {
                            u[a++] = r;
                        }
                    }
                    for (u[a - 1] = r, n = 0, r = 0; r < 16; r++) {
                        for (v[r] = n, t = 0; t < 1 << s[r]; t++) {
                            d[n++] = r;
                        }
                    }
                    for (n >>= 7; r < 30; r++) {
                        for (v[r] = n << 7, t = 0; t < 1 << (s[r] - 7); t++) {
                            d[256 + n++] = r;
                        }
                    }
                    for (e = 0; e <= 15; e++) {
                        h[e] = 0;
                    }
                    for (t = 0; t <= 143; ) {
                        l[2 * t + 1] = 8;
                        t++;
                        h[8]++;
                    }
                    for (; t <= 255; ) {
                        l[2 * t + 1] = 9;
                        t++;
                        h[9]++;
                    }
                    for (; t <= 279; ) {
                        l[2 * t + 1] = 7;
                        t++;
                        h[7]++;
                    }
                    for (; t <= 287; ) {
                        l[2 * t + 1] = 8;
                        t++;
                        h[8]++;
                    }
                    for (S(l, 287, h), t = 0; t < 30; t++) {
                        f[2 * t + 1] = 5;
                        f[2 * t] = z(t, 5);
                    }
                    _ = new b(l, i, 257, 286, 15);
                    g = new b(f, s, 0, 30, 15);
                    p = new b(new Array(0), o, 0, 19, 7);
                })(),
                (j = true));
            t.l_desc = new m(t.dyn_ltree, _);
            t.d_desc = new m(t.dyn_dtree, g);
            t.bl_desc = new m(t.bl_tree, p);
            t.bi_buf = 0;
            t.bi_valid = 0;
            C(t);
        };
        e._tr_stored_block = M;
        e._tr_flush_block = function (t, e, a, r) {
            var n;
            var i;
            var s = 0;
            t.level > 0
                ? (2 === t.strm.data_type &&
                      (t.strm.data_type = (function (t) {
                          var e;
                          var a = 4093624447;
                          for (e = 0; e <= 31; e++, a >>>= 1) {
                              if (1 & a && 0 !== t.dyn_ltree[2 * e]) {
                                  return 0;
                              }
                          }
                          if (0 !== t.dyn_ltree[18] || 0 !== t.dyn_ltree[20] || 0 !== t.dyn_ltree[26]) {
                              return 1;
                          }
                          for (e = 32; e < 256; e++) {
                              if (0 !== t.dyn_ltree[2 * e]) {
                                  return 1;
                              }
                          }
                          return 0;
                      })(t)),
                  B(t, t.l_desc),
                  B(t, t.d_desc),
                  (s = (function (t) {
                      var e;
                      for (F(t, t.dyn_ltree, t.l_desc.max_code), F(t, t.dyn_dtree, t.d_desc.max_code), B(t, t.bl_desc), e = 18; e >= 3 && 0 === t.bl_tree[2 * h[e] + 1]; e--) {}
                      t.opt_len += 3 * (e + 1) + 5 + 5 + 4;
                      return e;
                  })(t)),
                  (n = (t.opt_len + 3 + 7) >>> 3),
                  (i = (t.static_len + 3 + 7) >>> 3) <= n && (n = i))
                : (n = i = a + 5);
            a + 4 <= n && -1 !== e
                ? M(t, e, a, r)
                : 4 === t.strategy || i === n
                ? (k(t, 2 + (r ? 1 : 0), 3), N(t, l, f))
                : (k(t, 4 + (r ? 1 : 0), 3),
                  (function (t, e, a, r) {
                      var n;
                      for (k(t, e - 257, 5), k(t, a - 1, 5), k(t, r - 4, 4), n = 0; n < r; n++) {
                          k(t, t.bl_tree[2 * h[n] + 1], 3);
                      }
                      O(t, t.dyn_ltree, e - 1);
                      O(t, t.dyn_dtree, a - 1);
                  })(t, t.l_desc.max_code + 1, t.d_desc.max_code + 1, s + 1),
                  N(t, t.dyn_ltree, t.dyn_dtree));
            C(t);
            if (r) {
                A(t);
            }
        };
        e._tr_tally = function (t, e, a) {
            t.pending_buf[t.d_buf + 2 * t.last_lit] = (e >>> 8) & 255;
            t.pending_buf[t.d_buf + 2 * t.last_lit + 1] = 255 & e;
            t.pending_buf[t.l_buf + t.last_lit] = 255 & a;
            t.last_lit++;
            0 === e ? t.dyn_ltree[2 * a]++ : (t.matches++, e--, t.dyn_ltree[2 * (u[a] + 256 + 1)]++, t.dyn_dtree[2 * y(e)]++);
            return t.last_lit === t.lit_bufsize - 1;
        };
        e._tr_align = function (t) {
            k(t, 2, 3);
            x(t, 256, l);
            (function (t) {
                16 === t.bi_valid
                    ? (w(t, t.bi_buf), (t.bi_buf = 0), (t.bi_valid = 0))
                    : t.bi_valid >= 8 && ((t.pending_buf[t.pending++] = 255 & t.bi_buf), (t.bi_buf >>= 8), (t.bi_valid -= 8));
            })(t);
        };
    },
    81: (t) => {
        t.exports = function () {
            this.input = null;
            this.next_in = 0;
            this.avail_in = 0;
            this.total_in = 0;
            this.output = null;
            this.next_out = 0;
            this.avail_out = 0;
            this.total_out = 0;
            this.msg = '';
            this.state = null;
            this.data_type = 2;
            this.adler = 0;
        };
    },
    793: (t, e, a) => {
        var r = a(836);
        e.__esModule = true;
        e.GetSceneAndTicket = e.GetNetworkType = e.Collector = void 0;
        var n = r(a(156));
        var i = a(11);
        var s = {
            sysInfoCache: null,
            init: () =>
                (0, n.default)(function* () {
                    return i.ff9 ? yield s.exe() : {};
                })(),
            exe: () =>
                new i.P((t) => {
                    if (s.sysInfoCache) {
                        return t(s.sysInfoCache);
                    }
                    (0, i.ff9)({
                        success: function (e) {
                            var {
                                brand: a,
                                model: r,
                                pixelRatio: n,
                                screenWidth: i,
                                screenHeight: o,
                                windowWidth: h,
                                windowHeight: l,
                                statusBarHeight: f,
                                language: d,
                                version: u,
                                system: c,
                                platform: _,
                                fontSizeSetting: g,
                                SDKVersion: p,
                                benchmarkLevel: v,
                                albumAuthorized: b,
                                cameraAuthorized: m,
                                locationAuthorized: y,
                                microphoneAuthorized: w,
                                notificationAuthorized: k,
                                notificationAlertAuthorized: x,
                                notificationBadgeAuthorized: z,
                                notificationSoundAuthorized: S,
                                bluetoothEnabled: C,
                                locationEnabled: A,
                                wifiEnabled: I,
                                safeArea: T,
                                theme: N
                            } = e;
                            var B = {
                                brand: a,
                                model: r,
                                pixelRatio: n,
                                screenWidth: i,
                                screenHeight: o,
                                windowWidth: h,
                                windowHeight: l,
                                statusBarHeight: f,
                                language: d,
                                version: u,
                                system: c,
                                platform: _,
                                fontSizeSetting: g,
                                SDKVersion: p,
                                benchmarkLevel: v,
                                albumAuthorized: b,
                                cameraAuthorized: m,
                                locationAuthorized: y,
                                microphoneAuthorized: w,
                                notificationAuthorized: k,
                                notificationAlertAuthorized: x,
                                notificationBadgeAuthorized: z,
                                notificationSoundAuthorized: S,
                                bluetoothEnabled: C,
                                locationEnabled: A,
                                wifiEnabled: I,
                                safeAreaStr: JSON.stringify(T),
                                theme: N
                            };
                            s.sysInfoCache = B;
                            t(B);
                        },
                        fail: function (e) {
                            t({});
                        }
                    });
                })
        };
        var o = {
            batteryInfoCache: null,
            init: () =>
                (0, n.default)(function* () {
                    return i.ff10 ? yield o.exe() : {};
                })(),
            exe: () =>
                new i.P((t) => {
                    if (o.batteryInfoCache) {
                        return t(o.batteryInfoCache);
                    }
                    var e = {};
                    (0, i.ff10)({
                        success(a) {
                            var r = a.level;
                            var n = a.isCharging;
                            if (r) {
                                e = {
                                    level: r
                                };
                            }
                            if (n) {
                                e = Object.assign({}, e, {
                                    isCharging: n
                                });
                            }
                            o.batteryInfoCache = e;
                            t(e);
                        },
                        fail(a) {
                            t(e);
                        }
                    });
                })
        };
        var h = {
            networkTypeCache: null,
            init: () =>
                (0, n.default)(function* () {
                    return i.ff12 ? yield h.exe() : {};
                })(),
            exe: () =>
                new i.P((t) => {
                    if (h.networkTypeCache) {
                        return t(h.networkTypeCache);
                    }
                    var e = {};
                    (0, i.ff12)({
                        success(a) {
                            var { networkType: r, signalStrength: n, hasSystemProxy: i } = a;
                            e = {
                                data: r,
                                signalStrength: n,
                                hasSystemProxy: i
                            };
                            h.networkTypeCache = e;
                            t(e);
                        },
                        fail() {
                            t(e);
                        }
                    });
                })
        };
        e.GetNetworkType = h;
        var l = {
            sceneAndTicketCache: null,
            init: () =>
                i.ff13
                    ? l.exe()
                    : {
                          scene: '',
                          shareTicket: ''
                      },
            exe() {
                if (l.sceneAndTicketCache) {
                    return l.sceneAndTicketCache;
                }
                var { scene: t = '', shareTicket: e = '' } = (0, i.ff13)();
                var a = {
                    scene: (t += ''),
                    shareTicket: e
                };
                l.sceneAndTicketCache = a;
                return a;
            }
        };
        e.GetSceneAndTicket = l;
        var f = {
            deviceInfoCache: null,
            init: () => (i.ff22 ? f.exe() : {}),
            exe() {
                if (f.deviceInfoCache) {
                    return f.deviceInfoCache;
                }
                var t = (0, i.ff22)();
                var { abi: e = '', deviceAbi: a = '', benchmarkLevel: r = -1, brand: n, model: s, system: o, platform: h, cpuType: l, memorySize: d } = t;
                var u = {
                    abi: e,
                    deviceAbi: a,
                    benchmarkLevel: r,
                    brand: n,
                    model: s,
                    system: o,
                    platform: h,
                    cpuType: l,
                    memorySize: d
                };
                f.deviceInfoCache = u;
                return u;
            }
        };
        var d = {
            localIpCache: null,
            init: () =>
                (0, n.default)(function* () {
                    return i.ff23 ? yield d.exe() : {};
                })(),
            exe: () =>
                new i.P((t) => {
                    if (d.localIpCache) {
                        return t(d.localIpCache);
                    }
                    (0, i.ff23)({
                        success(e) {
                            var { localip: a = '', netmask: r = '' } = e;
                            d.localIpCache = {
                                localip: a,
                                netmask: r
                            };
                            t(d.localIpCache);
                        },
                        fail() {
                            t({});
                        }
                    });
                })
        };
        var u = {
            init: () =>
                (0, n.default)(function* () {
                    return i.ff24 ? yield u.exe() : '';
                })(),
            exe: () =>
                new i.P((t) => {
                    (0, i.ff24)({
                        success(e) {
                            t(e.value + '');
                        },
                        fail(e) {
                            t('');
                        }
                    });
                })
        };
        var c = (t) => (t ? '' : t);
        var _ = {
            data: {},
            status: false,
            init: (t, e, a, r, i, g) =>
                (0, n.default)(function* () {
                    a = c(c);
                    r = c(r);
                    i = c(i);
                    g = c(g);
                    if (_.status) {
                        return _.data;
                    }
                    var t = {};
                    var n = yield s.init();
                    t.sys = n;
                    var p = yield o.init();
                    t.batteryInfo = p;
                    var v = yield h.init();
                    t.networkType = v;
                    var b = yield d.init();
                    t.localip = b;
                    var m = yield u.init();
                    t.brightness = m;
                    var y = l.init();
                    var w = f.init();
                    t.deviceInfo = w;
                    t = Object.assign({}, t, y, {
                        app: e,
                        isvPageCode: a,
                        isvScene: r,
                        loginFlag: i,
                        apiLoginFlag: g
                    });
                    _.data = t;
                    _.status = true;
                    return _.data;
                })()
        };
        e.Collector = _;
    },
    305: (t, e, a) => {
        var r = a(836);
        e.__esModule = true;
        e.Touchmove = e.GetLocal = e.FingerIns = void 0;
        var n = r(a(156));
        var i = a(11);
        var s = (t) => {
            try {
                (0, i.F2)({
                    key: i.fingerANDfkgjKey,
                    data: t
                });
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
        };
        var o = {
            fingerANDfkgjKeyCache: null,
            exe: () =>
                new i.P((t) =>
                    o.fingerANDfkgjKeyCache
                        ? t(o.fingerANDfkgjKeyCache)
                        : i.F3
                        ? void (0, i.F3)({
                              key: i.fingerANDfkgjKey,
                              success(e) {
                                  if (!e || !e.data) {
                                      return t('');
                                  }
                                  o.fingerANDfkgjKeyCache = e.data;
                                  t(e.data);
                              },
                              fail(e) {
                                  t('');
                              }
                          })
                        : t('')
                )
        };
        function h() {
            return (h = (0, n.default)(function* (t) {
                var e = yield o.exe();
                if (e) {
                    var a = JSON.parse(e);
                    if (a) {
                        var { a: r = '', b: n = '' } = a;
                        n || (n = parseInt(Math.random() * (Math.pow(2, 52) + 1), 10) + parseInt(String(Math.random() * (Math.pow(2, 30) + 1)), 10) + t);
                        s(
                            JSON.stringify({
                                a: r,
                                b: n
                            })
                        );
                        return {
                            a: r,
                            b: n
                        };
                    }
                }
                var i = parseInt(Math.random() * (Math.pow(2, 52) + 1), 10) + parseInt(String(Math.random() * (Math.pow(2, 30) + 1)), 10) + t;
                s(
                    JSON.stringify({
                        a: r,
                        b: n
                    })
                );
                return {
                    a: '',
                    b: i
                };
            })).apply(this, arguments);
        }
        e.GetLocal = o;
        var l = {
            singleTrace: [],
            move: [],
            exe(t) {
                var { clientX: e, clientY: a, force: r, ts: n = Date.now(), type: i } = t;
                var s = {
                    x: e,
                    y: a,
                    ts: n,
                    type: i
                };
                if ('number' == typeof r) {
                    s.f = r;
                }
                l.move.length >= 3
                    ? (l.singleTrace = [])
                    : l.singleTrace.length > 9
                    ? (l.move.push(l.singleTrace), (l.singleTrace = []))
                    : 'touchend' === i
                    ? (l.singleTrace.push(s), l.move.push(l.singleTrace), (l.singleTrace = []))
                    : l.singleTrace.push(s);
            }
        };
        e.Touchmove = l;
        var f = {
            status: false,
            touchSwitch: false,
            data: {},
            clsEvent() {
                f.data.accelerometerData = [];
                f.data.deviceMotionData = [];
                f.data.gyroscopeData = [];
                f.data.pages = [];
                f.data.move = [];
                l.move = [];
            },
            compositeAndEncrypt: (t, e, a, r, s) =>
                (0, n.default)(function* () {
                    var o;
                    var d;
                    var u = {};
                    var c = (function () {
                        var e = (0, n.default)(function* () {
                            f.data.pages = i.F1 ? ((0, i.F1)() || []).map((t) => (t && t.route) || '').slice(-3) : [];
                            var e = yield new i.P((t) => {
                                if (!i.ff21) {
                                    return t('');
                                }
                                (0, i.ff21)({
                                    success(e) {
                                        t(e.state);
                                    },
                                    fail() {
                                        t('');
                                    }
                                });
                            });
                            f.data.record = e;
                            if (f.status) {
                                if (a) {
                                    f.data.uid = a;
                                }
                                f.data.move = l.move;
                                f.data.reportTimestamp = Date.now() + '';
                                return s(f.data);
                            }
                            var { a: n, b: c } = yield (function (t) {
                                return h.apply(this, arguments);
                            })(r);
                            o = n;
                            d = c;
                            f.status = true;
                            f.data = Object.assign({}, f.data, t, {
                                move: l.move,
                                jsCode: u,
                                FKGJ: d,
                                cookie: o,
                                reportVersion: i.REPORT_VERSION,
                                uid: a,
                                reportTimestamp: Date.now() + ''
                            });
                            return s(f.data);
                        });
                        return function () {
                            return e.apply(this, arguments);
                        };
                    })();
                    f.touchSwitch ||
                        ((f.touchSwitch = true),
                        setInterval(
                            (0, n.default)(function* () {
                                if (l.move.length > 0) {
                                    var t = yield c();
                                    f.exe(e, t);
                                }
                            }),
                            10000
                        ));
                    var _ = yield c();
                    f.exe(e, _);
                })(),
            exe(t, e) {
                t(e);
                f.clsEvent();
            }
        };
        e.FingerIns = f;
    },
    631: (t, e, a) => {
        var r = a(836);
        var n = r(a(156));
        var i = a(793);
        var s = a(305);
        var o = r(a(930));
        var h = r(a(350));
        var l = a(348);
        var f = r(a(868));
        var d = r(a(863));
        var u = '';
        var c = {};
        function _(t) {
            return g.apply(this, arguments);
        }
        function g() {
            return (g = (0, n.default)(function* (t) {
                if (t) {
                    var e = (0, f.default)(
                        JSON.stringify({
                            u: t
                        }),
                        true
                    );
                    var a = yield (0, l.getInjectRecordConfig)({
                        data: e
                    });
                    if (a) {
                        try {
                            c = JSON.parse((0, f.default)(a, false));
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                        }
                    }
                }
            })).apply(this, arguments);
        }
        function p() {
            return v.apply(this, arguments);
        }
        function v() {
            return (v = (0, n.default)(function* () {
                if (wx) {
                    var t = yield s.GetLocal.exe();
                    var e = '';
                    if (t) {
                        try {
                            var a = JSON.parse(t);
                            if ((e = (a && a.a) || '')) {
                                u = e;
                            }
                        } catch (t) {
                            console.log('CatchClause', t);
                            console.log('CatchClause', t);
                        }
                    }
                    return e;
                }
            })).apply(this, arguments);
        }
        function b(t, e, a, r) {
            return m.apply(this, arguments);
        }
        function m() {
            return (m = (0, n.default)(function* (t, e, a, r) {
                t ? (t += '') : (t = '');
                _(t);
                if (!e) {
                    e = 'wx-app';
                }
                if (!a) {
                    a = '';
                }
                if (!r) {
                    r = '';
                }
                var o = Date.now();
                var h = yield i.Collector.init(() => {}, e, '', '', a, r);
                yield s.FingerIns.compositeAndEncrypt(
                    h,
                    (function () {
                        var e = (0, n.default)(function* (e) {
                            _(t);
                            var a = s.FingerIns.data.reportTimestamp;
                            var r = yield (0, l.wxMiniAppUplaod)(e, a);
                            u = r;
                        });
                        return function (t) {
                            return e.apply(this, arguments);
                        };
                    })(),
                    t,
                    o,
                    d.default
                );
                p();
            })).apply(this, arguments);
        }
        function y() {
            this.uid = '';
            this.app = '';
            this.loginFlag = '';
            this.apiLoginFlag = '';
            p();
        }
        y.prototype = {
            constructor: y,
            getFinger(t) {
                if (!this.uid && t) {
                    this.uid = t;
                    b(this.uid, this.app, this.loginFlag, this.apiLoginFlag);
                }
                p();
                return u;
            },
            setUid(t) {
                this.uid = t;
                b(this.uid, this.app, this.loginFlag, this.apiLoginFlag);
            },
            setLoginFlag(t) {
                if (void 0 !== t && (t || (t + '').trim())) {
                    this.loginFlag = t + '';
                    b(this.uid, this.app, this.loginFlag, this.apiLoginFlag);
                }
            },
            setApiLoginFlag(t) {
                if (void 0 !== t && (t || (t + '').trim())) {
                    this.apiLoginFlag = t + '';
                    b(this.uid, this.app, this.loginFlag, this.apiLoginFlag);
                }
            },
            startTime: void 0,
            touchHandler(t) {
                var { touches: e = [], type: a } = t || {};
                var { clientX: r = -1, clientY: n = -1, force: i } = e[0] || {};
                s.Touchmove.exe({
                    clientX: r,
                    clientY: n,
                    force: i,
                    type: a
                });
            },
            getISR: () => c
        };
        var w = new y();
        o.default.setEncodeUtil(h.default);
        t.exports = {
            turtlemirror: o.default.getInstance,
            dragonmirror: function (t, e) {
                b(t, e, void 0, void 0);
                w.app = e;
                w.uid = t;
                return w;
            }
        };
    },
    930: (t, e, a) => {
        var r = a(836);
        e.__esModule = true;
        e.default = void 0;
        var n;
        var i;
        var s;
        var o = r(a(32));
        var h = a(793);
        var l = 0;
        var f = '';
        var d = Math;
        var u = Date;
        function c() {
            return new Promise((t) => {
                (wx && uni.getStorage) || t('');
                uni.getStorage({
                    key: 'e488cb9fe650282',
                    success: (e) => {
                        if (!e || !e.data) {
                            return '';
                        }
                        var a = JSON.parse(e.data);
                        f = (a && a.a) || '';
                        t(f);
                    },
                    fail: (e) => {
                        t('');
                    }
                });
            }).catch((t) => '');
        }
        var _;
        var g = {
            init: () => {
                g.data = h.GetNetworkType.networkTypeCache || {};
            },
            packN: () => [].concat(s.ek(18, JSON.stringify(g.data)))
        };
        var p = {
            init: () => {
                p.data = (function () {
                    var t = 'undefined' == typeof process ? null : process;
                    var e = [];
                    e[0] = t && t.versions && t.versions.modules ? 1 : 0;
                    for (var a = 0, r = 0; r < e.length; r++) {
                        a += e[r] << r;
                    }
                    return a;
                })();
            },
            packN: () => [].concat(s.ek(1), s.va(p.data))
        };
        var v = {
            init: () => {
                v.data = 0;
            },
            packN: () => [].concat(s.ek(4, v.data))
        };
        var b = {
            init: () => {
                b.data = ''.concat(parseInt(d.random() * (d.pow(2, 52) + 1), 10) + parseInt(String(d.random() * (d.pow(2, 30) + 1)), 10), '-').concat(n);
            },
            packN: () => (b.init(), [].concat(s.ek(6, b.data)))
        };
        var m = {
            init: (t) => {
                m.data = t;
            },
            packN: () => [].concat(s.ek(9, m.data))
        };
        var y = {
            init: () => {
                y.data = u.now() - i;
            },
            packN: () => (y.init(), [].concat(s.ek(10, y.data)))
        };
        var w = {
            data: {},
            idx: {
                platform: 14,
                version: 12,
                scene: 7,
                fingerprint: 17
            },
            init: (t) => {
                w.data = Object.assign(w.data, t);
            },
            packN: (t, e) => (e && w.init(e), 0 === (w.data[t] || '').length ? [] : [].concat(s.ek(w.idx[t], w.data[t])))
        };
        function k() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            this.updateServerTime(t.serverTime || 879609302220);
            l = u.now();
            c().then((t) => {
                f = t;
            });
            (function (t) {
                [p, m, v, g].forEach((e) => {
                    e.init(t);
                });
                var { scene: e } = h.GetSceneAndTicket.init() || {};
                w.init({
                    scene: e
                });
            })(l);
        }
        k.prototype.updateServerTime = function (t) {
            i = u.now();
            n = t;
        };
        k.prototype.messageDepacketize = function () {
            c();
            v.data++;
            return (function (t) {
                for (
                    var e = 'packN',
                        { systemInfoAsync: a, fingerprintAsync: r } = {},
                        n =
                            a ||
                            (function () {
                                try {
                                    return wx && uni.getSystemInfoSync ? uni.getSystemInfoSync() : {};
                                } catch (t) {
                                    console.log('CatchClause', t);
                                    console.log('CatchClause', t);
                                    return {};
                                }
                            })(),
                        i =
                            r ||
                            (function () {
                                try {
                                    if (!wx || !uni.getStorageSync) {
                                        return '';
                                    }
                                    var t = uni.getStorageSync('e488cb9fe650282');
                                    if (!t || !t.data) {
                                        return '';
                                    }
                                    var e = JSON.parse(t.data);
                                    return (e && e.a) || '';
                                } catch (t) {
                                    console.log('CatchClause', t);
                                    console.log('CatchClause', t);
                                    return '';
                                }
                            })() ||
                            f,
                        { version: h, platform: l } = n,
                        d = [].concat(
                            p[e](),
                            v[e](),
                            b[e](),
                            w[e]('scene'),
                            m[e](),
                            y[e](),
                            w[e]('version', {
                                version: h
                            }),
                            w[e]('platform', {
                                platform: l
                            }),
                            w[e]('fingerprint', {
                                fingerprint: i
                            }),
                            g[e]()
                        ),
                        u = d.length.toString(2).split(''),
                        c = 0;
                    u.length < 16;
                    c += 1
                ) {
                    u.unshift('0');
                }
                u = u.join('');
                var _ = [];
                0 === d.length
                    ? _.push(0, 0)
                    : d.length > 0 && d.length <= 255
                    ? _.push(0, d.length)
                    : d.length > 255 && _.push(parseInt(u.substring(0, 8), 2), parseInt(u.substring(8, 16), 2));
                d = [].concat([3], [3, 0, 0], _, d);
                var k = o.default.deflate(d);
                var x = [].map.call(k, (t) => String.fromCharCode(t));
                return '3ak' + s.encode(x.join(''), s.budget);
            })();
        };
        var x = {
            setEncodeUtil(t) {
                s = t;
                _ = new k();
            },
            getInstance: (t) => (t.serverTime && _.updateServerTime(t.serverTime), _)
        };
        e.default = x;
    },
    868: (t, e) => {
        e.__esModule = true;
        e.default = function (t, e) {
            if (!t) {
                return t;
            }
            for (var a = '', r = 0; r < t.length; r++) {
                a += String.fromCharCode(((n = t[r].charCodeAt()), e ? n + 30 : n - 30));
            }
            var n;
            return a;
        };
    },
    863: (t, e, a) => {
        var r = a(836);
        e.__esModule = true;
        e.default = function (t) {
            var {
                sys: e = {},
                batteryInfo: a = {},
                networkType: r = {},
                jsCode: o = {},
                FKGJ: h = '',
                cookie: l = '',
                reportVersion: f = '',
                uid: d = '',
                reportTimestamp: u = '',
                scene: c = '',
                shareTicket: _ = '',
                app: g = '',
                loginFlag: p = '',
                apiLoginFlag: v = '',
                accelerometerData: b = [],
                deviceMotionData: m = [],
                gyroscopeData: y = [],
                location: w = '{}',
                pages: k = [],
                _hooks: x = [],
                move: z = [],
                record: S,
                deviceInfo: C,
                localip: A,
                brightness: I
            } = t;
            var T = x.reduce((t, e) => (t.push(n.default.hashCrc32(e)), t), []);
            var N = [].concat(
                n.default.es(s.f_s),
                n.default.es(JSON.stringify(e)),
                n.default.es(s.f_b),
                n.default.es(JSON.stringify(a)),
                n.default.es(s.f_n),
                n.default.es(JSON.stringify(r)),
                n.default.es(s.f_j),
                n.default.es(JSON.stringify(o)),
                n.default.es(s.f_F),
                n.default.es(h + ''),
                n.default.es(s.f_c),
                n.default.es(l),
                n.default.es(s.f_r),
                n.default.es(f),
                n.default.es(s.f_u),
                n.default.es(d),
                n.default.es(s.f_re),
                n.default.es(u),
                n.default.es(s.f_se),
                n.default.es(c),
                n.default.es(s.f_sh),
                n.default.es(_),
                n.default.es(s.f_jk),
                n.default.es(g),
                n.default.es(s.f_hk),
                n.default.es(p),
                n.default.es(s.f_ak),
                n.default.es(v),
                n.default.es(s.f_acc),
                n.default.es(JSON.stringify(b)),
                n.default.es(s.f_dev),
                n.default.es(JSON.stringify(m)),
                n.default.es(s.f_gyr),
                n.default.es(JSON.stringify(y)),
                n.default.es(s.f_ghj),
                n.default.es(w),
                n.default.es(s.f_ghk),
                n.default.es(JSON.stringify(k)),
                n.default.es(s.f_ghl),
                n.default.es(JSON.stringify(T)),
                n.default.es(s.f_ghm),
                n.default.es(JSON.stringify(z)),
                n.default.es(s.f_gho),
                n.default.es(JSON.stringify(C)),
                n.default.es(s.f_ghp),
                n.default.es(JSON.stringify(A)),
                n.default.es(s.f_ghq),
                n.default.es(I)
            );
            if (S) {
                N = N.concat(n.default.es(s.f_ghn), n.default.es(S));
            }
            return '0a' + n.default.base64(i.default.deflate(N));
        };
        var n = r(a(350));
        var i = r(a(32));
        var s = a(568);
    },
    568: (t, e) => {
        e.__esModule = true;
        e.f_yk =
            e.f_u =
            e.f_sh =
            e.f_se =
            e.f_s =
            e.f_re =
            e.f_r =
            e.f_om =
            e.f_n =
            e.f_jk =
            e.f_j =
            e.f_hk =
            e.f_gyr =
            e.f_ghq =
            e.f_ghp =
            e.f_gho =
            e.f_ghn =
            e.f_ghm =
            e.f_ghl =
            e.f_ghk =
            e.f_ghj =
            e.f_dev =
            e.f_c =
            e.f_b =
            e.f_ak =
            e.f_acc =
            e.f_F =
                void 0;
        e.f_s = 'sys';
        e.f_b = 'batteryInfo';
        e.f_n = 'networkType';
        e.f_j = 'jsCode';
        e.f_F = 'FKGJ';
        e.f_c = 'cookie';
        e.f_r = 'reportVersion';
        e.f_u = 'uid';
        e.f_re = 'reportTimestamp';
        e.f_se = 'scene';
        e.f_sh = 'shareTicket';
        e.f_jk = 'app';
        e.f_om = 'isvPageCode';
        e.f_yk = 'isvScene';
        e.f_hk = 'loginFlag';
        e.f_ak = 'apiLoginFlag';
        e.f_acc = 'accelerometerData';
        e.f_dev = 'deviceMotionData';
        e.f_gyr = 'gyroscopeData';
        e.f_ghj = 'location';
        e.f_ghk = 'pages';
        e.f_ghl = 'hooks';
        e.f_ghm = 'move';
        e.f_ghn = 'record';
        e.f_gho = 'deviceInfo';
        e.f_ghp = 'localip';
        e.f_ghq = 'brightness';
    },
    11: (t, e) => {
        e.__esModule = true;
        e.fingerANDfkgjKey =
            e.ff9 =
            e.ff24 =
            e.ff23 =
            e.ff22 =
            e.ff21 =
            e.ff20 =
            e.ff19 =
            e.ff18 =
            e.ff17 =
            e.ff16 =
            e.ff14 =
            e.ff13 =
            e.ff12 =
            e.ff10 =
            e.REPORT_VERSION =
            e.P =
            e.F3 =
            e.F2 =
            e.F1 =
                void 0;
        var a = Promise;
        e.P = a;
        e.REPORT_VERSION = '1.1.11';
        e.fingerANDfkgjKey = 'e488cb9fe650282';
        var r = uni.getSystemInfo;
        e.ff9 = r;
        var n = uni.getBatteryInfo;
        e.ff10 = n;
        var i = uni.getNetworkType;
        e.ff12 = i;
        var s = uni.getLaunchOptionsSync;
        e.ff13 = s;
        var o = uni.getSetting;
        e.ff14 = o;
        var h = uni.request;
        e.ff16 = h;
        var l = uni.setStorage;
        e.ff17 = l;
        var f = uni.getStorageInfo;
        e.ff18 = f;
        var d = uni.getStorage;
        e.ff19 = d;
        var u = uni.login;
        e.ff20 = u;
        var c = uni.getDeviceInfo;
        e.ff22 = c;
        var _ = uni.getLocalIPAddress;
        e.ff23 = _;
        var g = getCurrentPages;
        e.F1 = g;
        var p = uni.setStorage;
        e.F2 = p;
        var v = uni.getStorage;
        e.F3 = v;
        var b = uni.getScreenRecordingState;
        e.ff21 = b;
        var m = uni.getScreenBrightness;
        e.ff24 = m;
    },
    436: (t, e) => {
        e.__esModule = true;
        e.default = function (t) {
            var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            t = (function (t) {
                for (var e = '', a = 0; a < t.length; a++) {
                    var r = t.charCodeAt(a);
                    r < 128
                        ? (e += String.fromCharCode(r))
                        : r < 2048
                        ? (e += String.fromCharCode(192 | (r >> 6)) + String.fromCharCode(128 | (63 & r)))
                        : r < 55296 || r >= 57344
                        ? (e += String.fromCharCode(224 | (r >> 12)) + String.fromCharCode(128 | ((r >> 6) & 63)) + String.fromCharCode(128 | (63 & r)))
                        : ((r = 65536 + (((1023 & r) << 10) | (1023 & t.charCodeAt(++a)))),
                          (e +=
                              String.fromCharCode(240 | (r >> 18)) +
                              String.fromCharCode(128 | ((r >> 12) & 63)) +
                              String.fromCharCode(128 | ((r >> 6) & 63)) +
                              String.fromCharCode(128 | (63 & r))));
                }
                return e;
            })(t);
            e ^= -1;
            for (var r = 0; r < t.length; r++) {
                e = (e >>> 8) ^ a[255 & (e ^ t.charCodeAt(r))];
            }
            return (-1 ^ e) >>> 0;
        };
        var a = (function () {
            for (var t, e = [], a = 0; a < 256; a++) {
                t = a;
                for (var r = 0; r < 8; r++) {
                    t = 1 & t ? 3988292384 ^ (t >>> 1) : t >>> 1;
                }
                e[a] = t;
            }
            return e;
        })();
    },
    362: (t, e) => {
        e.__esModule = true;
        e.default = void 0;
        var a = (function () {
            var t = 'object' == typeof window ? window : {};
            var e = '0123456789abcdef'.split('');
            var a = [-2147483648, 8388608, 32768, 128];
            var r = [24, 16, 8, 0];
            var n = ['hex', 'array', 'digest', 'arrayBuffer'];
            var i = [];
            var s = function (t) {
                return function (e) {
                    return new o(true).update(e)[t]();
                };
            };
            function o(t) {
                t
                    ? ((i[0] = i[16] = i[1] = i[2] = i[3] = i[4] = i[5] = i[6] = i[7] = i[8] = i[9] = i[10] = i[11] = i[12] = i[13] = i[14] = i[15] = 0), (this.blocks = i))
                    : (this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
                this.h0 = 1732584193;
                this.h1 = 4023233417;
                this.h2 = 2562383102;
                this.h3 = 271733878;
                this.h4 = 3285377520;
                this.block = this.start = this.bytes = this.hBytes = 0;
                this.finalized = this.hashed = false;
                this.first = true;
            }
            o.prototype.update = function (e) {
                if (!this.finalized) {
                    var a = 'string' != typeof e;
                    if (a && e.constructor === t.ArrayBuffer) {
                        e = new Uint8Array(e);
                    }
                    for (var n, i, s = 0, o = e.length || 0, h = this.blocks; s < o; ) {
                        if (this.hashed) {
                            this.hashed = false;
                            h[0] = this.block;
                            h[16] = h[1] = h[2] = h[3] = h[4] = h[5] = h[6] = h[7] = h[8] = h[9] = h[10] = h[11] = h[12] = h[13] = h[14] = h[15] = 0;
                        }
                        if (a) {
                            for (i = this.start; s < o && i < 64; ++s) {
                                h[i >> 2] |= e[s] << r[3 & i++];
                            }
                        } else {
                            for (i = this.start; s < o && i < 64; ++s) {
                                (n = e.charCodeAt(s)) < 128
                                    ? (h[i >> 2] |= n << r[3 & i++])
                                    : n < 2048
                                    ? ((h[i >> 2] |= (192 | (n >> 6)) << r[3 & i++]), (h[i >> 2] |= (128 | (63 & n)) << r[3 & i++]))
                                    : n < 55296 || n >= 57344
                                    ? ((h[i >> 2] |= (224 | (n >> 12)) << r[3 & i++]),
                                      (h[i >> 2] |= (128 | ((n >> 6) & 63)) << r[3 & i++]),
                                      (h[i >> 2] |= (128 | (63 & n)) << r[3 & i++]))
                                    : ((n = 65536 + (((1023 & n) << 10) | (1023 & e.charCodeAt(++s)))),
                                      (h[i >> 2] |= (240 | (n >> 18)) << r[3 & i++]),
                                      (h[i >> 2] |= (128 | ((n >> 12) & 63)) << r[3 & i++]),
                                      (h[i >> 2] |= (128 | ((n >> 6) & 63)) << r[3 & i++]),
                                      (h[i >> 2] |= (128 | (63 & n)) << r[3 & i++]));
                            }
                        }
                        this.lastByteIndex = i;
                        this.bytes += i - this.start;
                        i >= 64 ? ((this.block = h[16]), (this.start = i - 64), this.hash(), (this.hashed = true)) : (this.start = i);
                    }
                    if (this.bytes > 4294967295) {
                        this.hBytes += (this.bytes / 4294967296) << 0;
                        this.bytes = this.bytes % 4294967296;
                    }
                    return this;
                }
            };
            o.prototype.finalize = function () {
                if (!this.finalized) {
                    this.finalized = true;
                    var t = this.blocks;
                    var e = this.lastByteIndex;
                    t[16] = this.block;
                    t[e >> 2] |= a[3 & e];
                    this.block = t[16];
                    if (e >= 56) {
                        this.hashed || this.hash();
                        t[0] = this.block;
                        t[16] = t[1] = t[2] = t[3] = t[4] = t[5] = t[6] = t[7] = t[8] = t[9] = t[10] = t[11] = t[12] = t[13] = t[14] = t[15] = 0;
                    }
                    t[14] = (this.hBytes << 3) | (this.bytes >>> 29);
                    t[15] = this.bytes << 3;
                    this.hash();
                }
            };
            o.prototype.hash = function () {
                var t;
                var e;
                var a = this.h0;
                var r = this.h1;
                var n = this.h2;
                var i = this.h3;
                var s = this.h4;
                var o = this.blocks;
                for (t = 16; t < 80; ++t) {
                    e = o[t - 3] ^ o[t - 8] ^ o[t - 14] ^ o[t - 16];
                    o[t] = (e << 1) | (e >>> 31);
                }
                for (t = 0; t < 20; t += 5) {
                    a =
                        ((e =
                            ((r =
                                ((e =
                                    ((n =
                                        ((e =
                                            ((i =
                                                ((e = ((s = ((e = (a << 5) | (a >>> 27)) + ((r & n) | (~r & i)) + s + 1518500249 + o[t]) << 0) << 5) | (s >>> 27)) +
                                                    ((a & (r = (r << 30) | (r >>> 2))) | (~a & n)) +
                                                    i +
                                                    1518500249 +
                                                    o[t + 1]) <<
                                                0) <<
                                                5) |
                                            (i >>> 27)) +
                                            ((s & (a = (a << 30) | (a >>> 2))) | (~s & r)) +
                                            n +
                                            1518500249 +
                                            o[t + 2]) <<
                                        0) <<
                                        5) |
                                    (n >>> 27)) +
                                    ((i & (s = (s << 30) | (s >>> 2))) | (~i & a)) +
                                    r +
                                    1518500249 +
                                    o[t + 3]) <<
                                0) <<
                                5) |
                            (r >>> 27)) +
                            ((n & (i = (i << 30) | (i >>> 2))) | (~n & s)) +
                            a +
                            1518500249 +
                            o[t + 4]) <<
                        0;
                    n = (n << 30) | (n >>> 2);
                }
                for (; t < 40; t += 5) {
                    a =
                        ((e =
                            ((r =
                                ((e =
                                    ((n =
                                        ((e =
                                            ((i =
                                                ((e = ((s = ((e = (a << 5) | (a >>> 27)) + (r ^ n ^ i) + s + 1859775393 + o[t]) << 0) << 5) | (s >>> 27)) +
                                                    (a ^ (r = (r << 30) | (r >>> 2)) ^ n) +
                                                    i +
                                                    1859775393 +
                                                    o[t + 1]) <<
                                                0) <<
                                                5) |
                                            (i >>> 27)) +
                                            (s ^ (a = (a << 30) | (a >>> 2)) ^ r) +
                                            n +
                                            1859775393 +
                                            o[t + 2]) <<
                                        0) <<
                                        5) |
                                    (n >>> 27)) +
                                    (i ^ (s = (s << 30) | (s >>> 2)) ^ a) +
                                    r +
                                    1859775393 +
                                    o[t + 3]) <<
                                0) <<
                                5) |
                            (r >>> 27)) +
                            (n ^ (i = (i << 30) | (i >>> 2)) ^ s) +
                            a +
                            1859775393 +
                            o[t + 4]) <<
                        0;
                    n = (n << 30) | (n >>> 2);
                }
                for (; t < 60; t += 5) {
                    a =
                        ((e =
                            ((r =
                                ((e =
                                    ((n =
                                        ((e =
                                            ((i =
                                                ((e = ((s = ((e = (a << 5) | (a >>> 27)) + ((r & n) | (r & i) | (n & i)) + s - 1894007588 + o[t]) << 0) << 5) | (s >>> 27)) +
                                                    ((a & (r = (r << 30) | (r >>> 2))) | (a & n) | (r & n)) +
                                                    i -
                                                    1894007588 +
                                                    o[t + 1]) <<
                                                0) <<
                                                5) |
                                            (i >>> 27)) +
                                            ((s & (a = (a << 30) | (a >>> 2))) | (s & r) | (a & r)) +
                                            n -
                                            1894007588 +
                                            o[t + 2]) <<
                                        0) <<
                                        5) |
                                    (n >>> 27)) +
                                    ((i & (s = (s << 30) | (s >>> 2))) | (i & a) | (s & a)) +
                                    r -
                                    1894007588 +
                                    o[t + 3]) <<
                                0) <<
                                5) |
                            (r >>> 27)) +
                            ((n & (i = (i << 30) | (i >>> 2))) | (n & s) | (i & s)) +
                            a -
                            1894007588 +
                            o[t + 4]) <<
                        0;
                    n = (n << 30) | (n >>> 2);
                }
                for (; t < 80; t += 5) {
                    a =
                        ((e =
                            ((r =
                                ((e =
                                    ((n =
                                        ((e =
                                            ((i =
                                                ((e = ((s = ((e = (a << 5) | (a >>> 27)) + (r ^ n ^ i) + s - 899497514 + o[t]) << 0) << 5) | (s >>> 27)) +
                                                    (a ^ (r = (r << 30) | (r >>> 2)) ^ n) +
                                                    i -
                                                    899497514 +
                                                    o[t + 1]) <<
                                                0) <<
                                                5) |
                                            (i >>> 27)) +
                                            (s ^ (a = (a << 30) | (a >>> 2)) ^ r) +
                                            n -
                                            899497514 +
                                            o[t + 2]) <<
                                        0) <<
                                        5) |
                                    (n >>> 27)) +
                                    (i ^ (s = (s << 30) | (s >>> 2)) ^ a) +
                                    r -
                                    899497514 +
                                    o[t + 3]) <<
                                0) <<
                                5) |
                            (r >>> 27)) +
                            (n ^ (i = (i << 30) | (i >>> 2)) ^ s) +
                            a -
                            899497514 +
                            o[t + 4]) <<
                        0;
                    n = (n << 30) | (n >>> 2);
                }
                this.h0 = (this.h0 + a) << 0;
                this.h1 = (this.h1 + r) << 0;
                this.h2 = (this.h2 + n) << 0;
                this.h3 = (this.h3 + i) << 0;
                this.h4 = (this.h4 + s) << 0;
            };
            o.prototype.hex = function () {
                this.finalize();
                var t = this.h0;
                var a = this.h1;
                var r = this.h2;
                var n = this.h3;
                var i = this.h4;
                return (
                    e[(t >> 28) & 15] +
                    e[(t >> 24) & 15] +
                    e[(t >> 20) & 15] +
                    e[(t >> 16) & 15] +
                    e[(t >> 12) & 15] +
                    e[(t >> 8) & 15] +
                    e[(t >> 4) & 15] +
                    e[15 & t] +
                    e[(a >> 28) & 15] +
                    e[(a >> 24) & 15] +
                    e[(a >> 20) & 15] +
                    e[(a >> 16) & 15] +
                    e[(a >> 12) & 15] +
                    e[(a >> 8) & 15] +
                    e[(a >> 4) & 15] +
                    e[15 & a] +
                    e[(r >> 28) & 15] +
                    e[(r >> 24) & 15] +
                    e[(r >> 20) & 15] +
                    e[(r >> 16) & 15] +
                    e[(r >> 12) & 15] +
                    e[(r >> 8) & 15] +
                    e[(r >> 4) & 15] +
                    e[15 & r] +
                    e[(n >> 28) & 15] +
                    e[(n >> 24) & 15] +
                    e[(n >> 20) & 15] +
                    e[(n >> 16) & 15] +
                    e[(n >> 12) & 15] +
                    e[(n >> 8) & 15] +
                    e[(n >> 4) & 15] +
                    e[15 & n] +
                    e[(i >> 28) & 15] +
                    e[(i >> 24) & 15] +
                    e[(i >> 20) & 15] +
                    e[(i >> 16) & 15] +
                    e[(i >> 12) & 15] +
                    e[(i >> 8) & 15] +
                    e[(i >> 4) & 15] +
                    e[15 & i]
                );
            };
            o.prototype.toString = o.prototype.hex;
            o.prototype.digest = function () {
                this.finalize();
                var t = this.h0;
                var e = this.h1;
                var a = this.h2;
                var r = this.h3;
                var n = this.h4;
                return [
                    (t >> 24) & 255,
                    (t >> 16) & 255,
                    (t >> 8) & 255,
                    255 & t,
                    (e >> 24) & 255,
                    (e >> 16) & 255,
                    (e >> 8) & 255,
                    255 & e,
                    (a >> 24) & 255,
                    (a >> 16) & 255,
                    (a >> 8) & 255,
                    255 & a,
                    (r >> 24) & 255,
                    (r >> 16) & 255,
                    (r >> 8) & 255,
                    255 & r,
                    (n >> 24) & 255,
                    (n >> 16) & 255,
                    (n >> 8) & 255,
                    255 & n
                ];
            };
            o.prototype.array = o.prototype.digest;
            o.prototype.arrayBuffer = function () {
                this.finalize();
                var t = new ArrayBuffer(20);
                var e = new DataView(t);
                e.setUint32(0, this.h0);
                e.setUint32(4, this.h1);
                e.setUint32(8, this.h2);
                e.setUint32(12, this.h3);
                e.setUint32(16, this.h4);
                return t;
            };
            return (function () {
                var t = s('hex');
                t.create = function () {
                    return new o();
                };
                t.update = function (e) {
                    return t.create().update(e);
                };
                for (var e = 0; e < n.length; ++e) {
                    var a = n[e];
                    t[a] = s(a);
                }
                return t;
            })();
        })();
        e.default = a;
    },
    350: (t, e, a) => {
        var r = a(836);
        e.__esModule = true;
        e.default = void 0;
        var n = r(a(619));
        var i = r(a(436));
        var s = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'.split('');
        var o = {
            '+': '-',
            '/': '_',
            '=': ''
        };
        var h = 'undefined' != typeof window && window.parseInt ? window.parseInt : parseInt;
        var l = {
            base64: function (t) {
                for (var e, a, r, n = '', i = t.length, h = 0, l = 3 * parseInt(i / 3); h < l; ) {
                    e = t[h++];
                    a = t[h++];
                    r = t[h++];
                    n += s[e >>> 2] + s[63 & ((e << 4) | (a >>> 4))] + s[63 & ((a << 2) | (r >>> 6))] + s[63 & r];
                }
                var f = i - l;
                1 === f
                    ? ((e = t[h]), (n += s[e >>> 2] + s[(e << 4) & 63] + '=='))
                    : 2 === f && ((e = t[h++]), (a = t[h]), (n += s[e >>> 2] + s[63 & ((e << 4) | (a >>> 4))] + s[(a << 2) & 63] + '='));
                return n.replace(/[+\/=]/g, (t) => o[t]);
            },
            charCode: function (t) {
                for (var e = [], a = 0, r = 0; r < t.length; r += 1) {
                    var n = t.charCodeAt(r);
                    n >= 0 && n <= 127
                        ? (e.push(n), (a += 1))
                        : ((n >= 2048 && n <= 55295) || (n >= 57344 && n <= 65535)) &&
                          ((a += 3), e.push(224 | (15 & (n >> 12))), e.push(128 | (63 & (n >> 6))), e.push(128 | (63 & n)));
                }
                for (var i = 0; i < e.length; i += 1) {
                    e[i] &= 255;
                }
                return a <= 255 ? [0, a].concat(e) : [a >> 8, 255 & a].concat(e);
            },
            es: function (t) {
                t || (t = 'undefined');
                var e = this.charCode(t).slice(2);
                var a = this.enn(e.length);
                return [].concat(this.enn(241), a, e);
            },
            enn: function (t) {
                t || (t = 0);
                for (
                    var e = parseInt(t), a = (e << 1) ^ (e >> 31), r = a.toString(2), i = [], s = (r = (0, n.default)(r, 7 * Math.ceil(r.length / 7), '0')).length;
                    s >= 0;
                    s -= 7
                ) {
                    var o = r.substring(s - 7, s);
                    if (0 == (-128 & a)) {
                        i.push('0' + o);
                        break;
                    }
                    i.push('1' + o);
                    a >>>= 7;
                }
                return i.map((t) => parseInt(t, 2));
            },
            nc: function (t) {
                t || (t = 0);
                var e = Math.abs(h(t)).toString(2);
                var a = Math.ceil(e.length / 8);
                e = (0, n.default)(e, 8 * a, '0');
                for (var r = [], i = 0; i < a; i += 1) {
                    var s = e.substring(8 * i, 8 * (i + 1));
                    r.push(h(s, 2));
                }
                return r;
            },
            ek: function (t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : '';
                if (!t) {
                    return [];
                }
                var a = [];
                var r = 0;
                if ('' !== e) {
                    if ('[object Array]' === Object.prototype.toString.call(e)) {
                        r = e.length;
                    }
                    if ('string' == typeof e) {
                        r = (a = l.scAnti(e)).length;
                    }
                    if ('number' == typeof e) {
                        r = (a = l.nc(e)).length;
                    }
                }
                var i = Math.abs(t).toString(2);
                var s = '';
                s = r > 0 && r <= 7 ? i + (0, n.default)(r.toString(2), 3, '0') : i + '000';
                var o = [h(s.slice(Math.max(s.length - 8, 0)), 2)];
                return r > 7 ? o.concat(l.va(r), a) : o.concat(a);
            },
            va: function (t) {
                t || (t = 0);
                for (var e = Math.abs(h(t)), a = e.toString(2), r = [], i = (a = (0, n.default)(a, 7 * Math.ceil(a.length / 7), '0')).length; i >= 0; i -= 7) {
                    var s = a.substring(i - 7, i);
                    if (0 == (-128 & e)) {
                        r.push('0' + s);
                        break;
                    }
                    r.push('1' + s);
                    e >>>= 7;
                }
                return r.map((t) => h(t, 2));
            },
            scAnti: function (t) {
                t || (t = '');
                var e = t.length > 255 ? t.substring(0, 255) : t;
                return this.charCode(e).slice(2);
            },
            hashCrc32: function () {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                return (0, i.default)(t.replace(/\s/g, ''));
            },
            encode: function (t, e) {
                for (
                    var a,
                        r,
                        n,
                        i,
                        s = {
                            _bÇ: t,
                            _bK: 0,
                            _bf: function () {
                                return t.charCodeAt(s._bK++);
                            }
                        },
                        o = {
                            _ê: [],
                            _bÌ: -1,
                            _á: function (t) {
                                o._bÌ++;
                                o._ê[o._bÌ] = t;
                            },
                            _bÝ: (function (t) {
                                function e() {
                                    return t.apply(this, arguments);
                                }
                                e.toString = function () {
                                    return t.toString();
                                };
                                return e;
                            })(function () {
                                _bÝ._bÌ--;
                                if (_bÝ._bÌ < 0) {
                                    _bÝ._bÌ = 0;
                                }
                                return _bÝ._ê[_bÝ._bÌ];
                            })
                        },
                        h = '',
                        l = '9240gsB6PftGXnlQTw_pdvz7EekDmuAWCVZ5UF-MSK1IHOchoaxqYyj8Jb3LrNiR',
                        f = 0;
                    f < 64;
                    f++
                ) {
                    o._á(l.charAt(f));
                }
                o._á('=');
                var d = void 0 !== e ? Math.floor(64 * Math.random()) : -1;
                for (f = 0; f < t.length; f = s._bK) {
                    o._á(s._bf());
                    o._á(s._bf());
                    o._á(s._bf());
                    a = o._ê[o._bÌ - 2] >> 2;
                    r = ((3 & o._ê[o._bÌ - 2]) << 4) | (o._ê[o._bÌ - 1] >> 4);
                    n = ((15 & o._ê[o._bÌ - 1]) << 2) | (o._ê[o._bÌ] >> 6);
                    i = 63 & o._ê[o._bÌ];
                    isNaN(o._ê[o._bÌ - 1]) ? (n = i = 64) : isNaN(o._ê[o._bÌ]) && (i = 64);
                    if (void 0 !== e) {
                        a = e(a, d);
                        r = e(r, d);
                        n = e(n, d);
                        i = e(i, d);
                    }
                    o._bÌ -= 3;
                    h = h + o._ê[a] + o._ê[r] + o._ê[n] + o._ê[i];
                }
                return h.replace(/=/g, '') + (l[d] || '');
            },
            budget: function (t, e) {
                return 64 === t ? 64 : 63 === t ? e : t >= e ? t + 1 : t;
            }
        };
        var f = l;
        e.default = f;
    },
    348: (t, e, a) => {
        var r = a(836);
        e.__esModule = true;
        e.getInjectRecordConfig = function (t) {
            return new Promise((e) => {
                uni.request({
                    url: ''.concat(i).concat(h),
                    data: JSON.stringify(t),
                    method: s,
                    success: function (t) {
                        var a;
                        var r;
                        if (200 === t.statusCode && null !== (a = t.data) && void 0 !== a && null !== (r = a.result) && void 0 !== r && r.data) {
                            e(t.data.result.data);
                        }
                    },
                    fail: function (t) {
                        e(void 0);
                    }
                });
            });
        };
        e.wxMiniAppUplaod = function (t, e) {
            var a = (0, n.default)('feJDRTPWEGD5623DSL' + e.toString() + t);
            var r = {
                data: t,
                timestamp: e,
                appKey: 'fe',
                sign: a
            };
            return new Promise((t) => {
                uni.request({
                    url: ''.concat(i).concat(o),
                    data: JSON.stringify(r),
                    method: s,
                    success: function (e) {
                        if (200 === e.statusCode) {
                            var a = e.data;
                            if (a.success) {
                                var { a: r = '', b: n = '' } = a.result;
                                try {
                                    if (r && n) {
                                        uni.setStorage({
                                            key: l,
                                            data: JSON.stringify({
                                                a: r,
                                                b: n
                                            })
                                        });
                                    }
                                } catch (t) {
                                    console.log('CatchClause', t);
                                    console.log('CatchClause', t);
                                } finally {
                                    t(r);
                                }
                            } else {
                                t('');
                            }
                        } else {
                            t('');
                        }
                    },
                    fail: function (e) {
                        t('');
                    }
                });
            }).catch((t) => '');
        };
        var n = r(a(362));
        var i = 'https://xg.pinduoduo.com';
        var s = 'POST';
        var o = '/xg/pfb/wxapp';
        var h = '/xg/pfb/ae4';
        var l = 'e488cb9fe650282';
    },
    619: (t) => {
        t.exports = function (t, a, r) {
            if ((a -= (t += '').length) <= 0) {
                return t;
            }
            r || 0 === r || (r = ' ');
            if (' ' == (r += '') && a < 10) {
                return e[a] + t;
            }
            for (var n = ''; 1 & a && (n += r), (a >>= 1); ) {
                r += r;
            }
            return n + t;
        };
        var e = ['', ' ', '  ', '   ', '    ', '     ', '      ', '       ', '        ', '         '];
    },
    156: (t) => {
        function e(t, e, a, r, n, i, s) {
            try {
                var o = t[i](s);
                var h = o.value;
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                return void a(t);
            }
            o.done ? e(h) : Promise.resolve(h).then(r, n);
        }
        t.exports = function (t) {
            return function () {
                var that = this;
                var r = arguments;
                return new Promise(function (n, i) {
                    var s = t.apply(that, r);
                    function o(t) {
                        e(s, n, i, o, h, 'next', t);
                    }
                    function h(t) {
                        e(s, n, i, o, h, 'throw', t);
                    }
                    o(void 0);
                });
            };
        };
        t.exports.__esModule = true;
        t.exports.default = t.exports;
    },
    836: (t) => {
        t.exports = function (t) {
            return t && t.__esModule
                ? t
                : {
                      default: t
                  };
        };
        t.exports.__esModule = true;
        t.exports.default = t.exports;
    }
};
e = {};
a = (function a(r) {
    var n = e[r];
    if (void 0 !== n) {
        return n.exports;
    }
    var i = (e[r] = {
        exports: {}
    });
    t[r](i, i.exports, a);
    return i.exports;
})(631);
module.exports = a;
