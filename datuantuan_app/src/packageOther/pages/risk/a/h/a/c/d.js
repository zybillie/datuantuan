var e = require('../b/a');
function t(e) {
    for (var t = e.length; --t >= 0; ) {
        e[t] = 0;
    }
}
var _ = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
var n = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
var r = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7];
var a = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
var i = new Array(576);
t(i);
var l = new Array(60);
t(l);
var d = new Array(512);
t(d);
var f = new Array(256);
t(f);
var o = new Array(29);
t(o);
var b;
var s;
var u;
var c = new Array(30);
function p(e, t, _, n, r) {
    this.static_tree = e;
    this.extra_bits = t;
    this.extra_base = _;
    this.elems = n;
    this.max_length = r;
    this.has_stree = e && e.length;
}
function h(e, t) {
    this.dyn_tree = e;
    this.max_code = 0;
    this.stat_desc = t;
}
function v(e) {
    return e < 256 ? d[e] : d[256 + (e >>> 7)];
}
function y(e, t) {
    e.pending_buf[e.pending++] = 255 & t;
    e.pending_buf[e.pending++] = (t >>> 8) & 255;
}
function x(e, t, _) {
    e.bi_valid > 16 - _
        ? ((e.bi_buf |= (t << e.bi_valid) & 65535), y(e, e.bi_buf), (e.bi_buf = t >> (16 - e.bi_valid)), (e.bi_valid += _ - 16))
        : ((e.bi_buf |= (t << e.bi_valid) & 65535), (e.bi_valid += _));
}
function g(e, t, _) {
    x(e, _[2 * t], _[2 * t + 1]);
}
function w(e, t) {
    var _ = 0;
    do {
        _ |= 1 & e;
        e >>>= 1;
        _ <<= 1;
    } while (--t > 0);
    return _ >>> 1;
}
function m(e, t, _) {
    var n;
    var r;
    var a = new Array(16);
    var i = 0;
    for (n = 1; n <= 15; n++) {
        a[n] = i = (i + _[n - 1]) << 1;
    }
    for (r = 0; r <= t; r++) {
        var l = e[2 * r + 1];
        if (0 !== l) {
            e[2 * r] = w(a[l]++, l);
        }
    }
}
function A(e) {
    var t;
    for (t = 0; t < 286; t++) {
        e.dyn_ltree[2 * t] = 0;
    }
    for (t = 0; t < 30; t++) {
        e.dyn_dtree[2 * t] = 0;
    }
    for (t = 0; t < 19; t++) {
        e.bl_tree[2 * t] = 0;
    }
    e.dyn_ltree[512] = 1;
    e.opt_len = e.static_len = 0;
    e.last_lit = e.matches = 0;
}
function k(e) {
    e.bi_valid > 8 ? y(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf);
    e.bi_buf = 0;
    e.bi_valid = 0;
}
function q(e, t, _, n) {
    var r = 2 * t;
    var a = 2 * _;
    return e[r] < e[a] || (e[r] === e[a] && n[t] <= n[_]);
}
function z(e, t, _) {
    for (var n = e.heap[_], r = _ << 1; r <= e.heap_len && (r < e.heap_len && q(t, e.heap[r + 1], e.heap[r], e.depth) && r++, !q(t, n, e.heap[r], e.depth)); ) {
        e.heap[_] = e.heap[r];
        _ = r;
        r <<= 1;
    }
    e.heap[_] = n;
}
function S(e, t, r) {
    var a;
    var i;
    var l;
    var d;
    var b = 0;
    if (0 !== e.last_lit) {
        do {
            a = (e.pending_buf[e.d_buf + 2 * b] << 8) | e.pending_buf[e.d_buf + 2 * b + 1];
            i = e.pending_buf[e.l_buf + b];
            b++;
            0 === a ? g(e, i, t) : (g(e, (l = f[i]) + 256 + 1, t), 0 !== (d = _[l]) && x(e, (i -= o[l]), d), g(e, (l = v(--a)), r), 0 !== (d = n[l]) && x(e, (a -= c[l]), d));
        } while (b < e.last_lit);
    }
    g(e, 256, t);
}
function j(e, t) {
    var _;
    var n;
    var r;
    var a = t.dyn_tree;
    var i = t.stat_desc.static_tree;
    var l = t.stat_desc.has_stree;
    var d = t.stat_desc.elems;
    var f = -1;
    for (e.heap_len = 0, e.heap_max = 573, _ = 0; _ < d; _++) {
        0 !== a[2 * _] ? ((e.heap[++e.heap_len] = f = _), (e.depth[_] = 0)) : (a[2 * _ + 1] = 0);
    }
    for (; e.heap_len < 2; ) {
        a[2 * (r = e.heap[++e.heap_len] = f < 2 ? ++f : 0)] = 1;
        e.depth[r] = 0;
        e.opt_len--;
        if (l) {
            e.static_len -= i[2 * r + 1];
        }
    }
    for (t.max_code = f, _ = e.heap_len >> 1; _ >= 1; _--) {
        z(e, a, _);
    }
    r = d;
    do {
        _ = e.heap[1];
        e.heap[1] = e.heap[e.heap_len--];
        z(e, a, 1);
        n = e.heap[1];
        e.heap[--e.heap_max] = _;
        e.heap[--e.heap_max] = n;
        a[2 * r] = a[2 * _] + a[2 * n];
        e.depth[r] = (e.depth[_] >= e.depth[n] ? e.depth[_] : e.depth[n]) + 1;
        a[2 * _ + 1] = a[2 * n + 1] = r;
        e.heap[1] = r++;
        z(e, a, 1);
    } while (e.heap_len >= 2);
    e.heap[--e.heap_max] = e.heap[1];
    (function (e, t) {
        var _;
        var n;
        var r;
        var a;
        var i;
        var l;
        var d = t.dyn_tree;
        var f = t.max_code;
        var o = t.stat_desc.static_tree;
        var b = t.stat_desc.has_stree;
        var s = t.stat_desc.extra_bits;
        var u = t.stat_desc.extra_base;
        var c = t.stat_desc.max_length;
        var p = 0;
        for (a = 0; a <= 15; a++) {
            e.bl_count[a] = 0;
        }
        for (d[2 * e.heap[e.heap_max] + 1] = 0, _ = e.heap_max + 1; _ < 573; _++) {
            if ((a = d[2 * d[2 * (n = e.heap[_]) + 1] + 1] + 1) > c) {
                a = c;
                p++;
            }
            d[2 * n + 1] = a;
            n > f || (e.bl_count[a]++, (i = 0), n >= u && (i = s[n - u]), (l = d[2 * n]), (e.opt_len += l * (a + i)), b && (e.static_len += l * (o[2 * n + 1] + i)));
        }
        if (0 !== p) {
            do {
                for (a = c - 1; 0 === e.bl_count[a]; ) {
                    a--;
                }
                e.bl_count[a]--;
                e.bl_count[a + 1] += 2;
                e.bl_count[c]--;
                p -= 2;
            } while (p > 0);
            for (a = c; 0 !== a; a--) {
                for (n = e.bl_count[a]; 0 !== n; ) {
                    (r = e.heap[--_]) > f || (d[2 * r + 1] !== a && ((e.opt_len += (a - d[2 * r + 1]) * d[2 * r]), (d[2 * r + 1] = a)), n--);
                }
            }
        }
    })(e, t);
    m(a, f, e.bl_count);
}
function B(e, t, _) {
    var n;
    var r;
    var a = -1;
    var i = t[1];
    var l = 0;
    var d = 7;
    var f = 4;
    for (0 === i && ((d = 138), (f = 3)), t[2 * (_ + 1) + 1] = 65535, n = 0; n <= _; n++) {
        r = i;
        i = t[2 * (n + 1) + 1];
        (++l < d && r === i) ||
            (l < f ? (e.bl_tree[2 * r] += l) : 0 !== r ? (r !== a && e.bl_tree[2 * r]++, e.bl_tree[32]++) : l <= 10 ? e.bl_tree[34]++ : e.bl_tree[36]++,
            (l = 0),
            (a = r),
            0 === i ? ((d = 138), (f = 3)) : r === i ? ((d = 6), (f = 3)) : ((d = 7), (f = 4)));
    }
}
function C(e, t, _) {
    var n;
    var r;
    var a = -1;
    var i = t[1];
    var l = 0;
    var d = 7;
    var f = 4;
    for (0 === i && ((d = 138), (f = 3)), n = 0; n <= _; n++) {
        i = t[2 * (n + 1) + 1];
        {
            r = i;
            if (!(++l < d && r === i)) {
                if (l < f) {
                    do {
                        g(e, r, e.bl_tree);
                    } while (0 != --l);
                } else {
                    0 !== r
                        ? (r !== a && (g(e, r, e.bl_tree), l--), g(e, 16, e.bl_tree), x(e, l - 3, 2))
                        : l <= 10
                        ? (g(e, 17, e.bl_tree), x(e, l - 3, 3))
                        : (g(e, 18, e.bl_tree), x(e, l - 11, 7));
                }
                l = 0;
                a = r;
                0 === i ? ((d = 138), (f = 3)) : r === i ? ((d = 6), (f = 3)) : ((d = 7), (f = 4));
            }
        }
    }
}
t(c);
var D = false;
function E(t, _, n, r) {
    x(t, 0 + (r ? 1 : 0), 3);
    (function (t, _, n, r) {
        k(t);
        y(t, n);
        y(t, ~n);
        e.arraySet(t.pending_buf, t.window, _, n, t.pending);
        t.pending += n;
    })(t, _, n);
}
exports._tr_init = function (e) {
    D ||
        ((function () {
            var e;
            var t;
            var a;
            var h;
            var v;
            var y = new Array(16);
            for (a = 0, h = 0; h < 28; h++) {
                for (o[h] = a, e = 0; e < 1 << _[h]; e++) {
                    f[a++] = h;
                }
            }
            for (f[a - 1] = h, v = 0, h = 0; h < 16; h++) {
                for (c[h] = v, e = 0; e < 1 << n[h]; e++) {
                    d[v++] = h;
                }
            }
            for (v >>= 7; h < 30; h++) {
                for (c[h] = v << 7, e = 0; e < 1 << (n[h] - 7); e++) {
                    d[256 + v++] = h;
                }
            }
            for (t = 0; t <= 15; t++) {
                y[t] = 0;
            }
            for (e = 0; e <= 143; ) {
                i[2 * e + 1] = 8;
                e++;
                y[8]++;
            }
            for (; e <= 255; ) {
                i[2 * e + 1] = 9;
                e++;
                y[9]++;
            }
            for (; e <= 279; ) {
                i[2 * e + 1] = 7;
                e++;
                y[7]++;
            }
            for (; e <= 287; ) {
                i[2 * e + 1] = 8;
                e++;
                y[8]++;
            }
            for (m(i, 287, y), e = 0; e < 30; e++) {
                l[2 * e + 1] = 5;
                l[2 * e] = w(e, 5);
            }
            b = new p(i, _, 257, 286, 15);
            s = new p(l, n, 0, 30, 15);
            u = new p(new Array(0), r, 0, 19, 7);
        })(),
        (D = true));
    e.l_desc = new h(e.dyn_ltree, b);
    e.d_desc = new h(e.dyn_dtree, s);
    e.bl_desc = new h(e.bl_tree, u);
    e.bi_buf = 0;
    e.bi_valid = 0;
    A(e);
};
exports._tr_stored_block = E;
exports._tr_flush_block = function (e, t, _, n) {
    var r;
    var d;
    var f = 0;
    e.level > 0
        ? (2 === e.strm.data_type &&
              (e.strm.data_type = (function (e) {
                  var t;
                  var _ = 4093624447;
                  for (t = 0; t <= 31; t++, _ >>>= 1) {
                      if (1 & _ && 0 !== e.dyn_ltree[2 * t]) {
                          return 0;
                      }
                  }
                  if (0 !== e.dyn_ltree[18] || 0 !== e.dyn_ltree[20] || 0 !== e.dyn_ltree[26]) {
                      return 1;
                  }
                  for (t = 32; t < 256; t++) {
                      if (0 !== e.dyn_ltree[2 * t]) {
                          return 1;
                      }
                  }
                  return 0;
              })(e)),
          j(e, e.l_desc),
          j(e, e.d_desc),
          (f = (function (e) {
              var t;
              for (B(e, e.dyn_ltree, e.l_desc.max_code), B(e, e.dyn_dtree, e.d_desc.max_code), j(e, e.bl_desc), t = 18; t >= 3 && 0 === e.bl_tree[2 * a[t] + 1]; t--) {}
              e.opt_len += 3 * (t + 1) + 5 + 5 + 4;
              return t;
          })(e)),
          (r = (e.opt_len + 3 + 7) >>> 3),
          (d = (e.static_len + 3 + 7) >>> 3) <= r && (r = d))
        : (r = d = _ + 5);
    _ + 4 <= r && -1 !== t
        ? E(e, t, _, n)
        : 4 === e.strategy || d === r
        ? (x(e, 2 + (n ? 1 : 0), 3), S(e, i, l))
        : (x(e, 4 + (n ? 1 : 0), 3),
          (function (e, t, _, n) {
              var r;
              for (x(e, t - 257, 5), x(e, _ - 1, 5), x(e, n - 4, 4), r = 0; r < n; r++) {
                  x(e, e.bl_tree[2 * a[r] + 1], 3);
              }
              C(e, e.dyn_ltree, t - 1);
              C(e, e.dyn_dtree, _ - 1);
          })(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, f + 1),
          S(e, e.dyn_ltree, e.dyn_dtree));
    A(e);
    if (n) {
        k(e);
    }
};
exports._tr_tally = function (e, t, _) {
    e.pending_buf[e.d_buf + 2 * e.last_lit] = (t >>> 8) & 255;
    e.pending_buf[e.d_buf + 2 * e.last_lit + 1] = 255 & t;
    e.pending_buf[e.l_buf + e.last_lit] = 255 & _;
    e.last_lit++;
    0 === t ? e.dyn_ltree[2 * _]++ : (e.matches++, t--, e.dyn_ltree[2 * (f[_] + 256 + 1)]++, e.dyn_dtree[2 * v(t)]++);
    return e.last_lit === e.lit_bufsize - 1;
};
exports._tr_align = function (e) {
    x(e, 2, 3);
    g(e, 256, i);
    (function (e) {
        16 === e.bi_valid
            ? (y(e, e.bi_buf), (e.bi_buf = 0), (e.bi_valid = 0))
            : e.bi_valid >= 8 && ((e.pending_buf[e.pending++] = 255 & e.bi_buf), (e.bi_buf >>= 8), (e.bi_valid -= 8));
    })(e);
};
