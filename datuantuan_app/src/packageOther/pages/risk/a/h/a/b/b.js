var r = require('./a.js');
var n = true;
var t = true;
try {
    String.fromCharCode.apply(null, [0]);
} catch (r) {
    console.log('CatchClause', r);
    console.log('CatchClause', r);
    n = false;
}
try {
    String.fromCharCode.apply(null, new Uint8Array(1));
} catch (r) {
    console.log('CatchClause', r);
    console.log('CatchClause', r);
    t = false;
}
for (var e = new r.Buf8(256), o = 0; o < 256; o++) {
    e[o] = o >= 252 ? 6 : o >= 248 ? 5 : o >= 240 ? 4 : o >= 224 ? 3 : o >= 192 ? 2 : 1;
}
function f(e, o) {
    if (o < 65534 && ((e.subarray && t) || (!e.subarray && n))) {
        return String.fromCharCode.apply(null, r.shrinkBuf(e, o));
    }
    for (var f = '', u = 0; u < o; u++) {
        f += String.fromCharCode(e[u]);
    }
    return f;
}
e[254] = e[254] = 1;
exports.string2buf = function (n) {
    var t;
    var e;
    var o;
    var f;
    var u;
    var a = n.length;
    var i = 0;
    for (f = 0; f < a; f++) {
        if (55296 == (64512 & (e = n.charCodeAt(f))) && f + 1 < a && 56320 == (64512 & (o = n.charCodeAt(f + 1)))) {
            e = 65536 + ((e - 55296) << 10) + (o - 56320);
            f++;
        }
        i += e < 128 ? 1 : e < 2048 ? 2 : e < 65536 ? 3 : 4;
    }
    for (t = new r.Buf8(i), u = 0, f = 0; u < i; f++) {
        if (55296 == (64512 & (e = n.charCodeAt(f))) && f + 1 < a && 56320 == (64512 & (o = n.charCodeAt(f + 1)))) {
            e = 65536 + ((e - 55296) << 10) + (o - 56320);
            f++;
        }
        e < 128
            ? (t[u++] = e)
            : e < 2048
            ? ((t[u++] = 192 | (e >>> 6)), (t[u++] = 128 | (63 & e)))
            : e < 65536
            ? ((t[u++] = 224 | (e >>> 12)), (t[u++] = 128 | ((e >>> 6) & 63)), (t[u++] = 128 | (63 & e)))
            : ((t[u++] = 240 | (e >>> 18)), (t[u++] = 128 | ((e >>> 12) & 63)), (t[u++] = 128 | ((e >>> 6) & 63)), (t[u++] = 128 | (63 & e)));
    }
    return t;
};
exports.buf2binstring = function (r) {
    return f(r, r.length);
};
exports.binstring2buf = function (n) {
    for (var t = new r.Buf8(n.length), e = 0, o = t.length; e < o; e++) {
        t[e] = n.charCodeAt(e);
    }
    return t;
};
exports.buf2string = function (r, n) {
    var t;
    var o;
    var u;
    var a;
    var i = n || r.length;
    var h = new Array(2 * i);
    for (o = 0, t = 0; t < i; ) {
        if ((u = r[t++]) < 128) h[o++] = u;
        else if ((a = e[u]) > 4) {
            h[o++] = 65533;
            t += a - 1;
        } else {
            for (u &= 2 === a ? 31 : 3 === a ? 15 : 7; a > 1 && t < i; ) {
                u = (u << 6) | (63 & r[t++]);
                a--;
            }
            a > 1 ? (h[o++] = 65533) : u < 65536 ? (h[o++] = u) : ((u -= 65536), (h[o++] = 55296 | ((u >> 10) & 1023)), (h[o++] = 56320 | (1023 & u)));
        }
    }
    return f(h, o);
};
exports.utf8border = function (r, n) {
    var t;
    for ((n = n || r.length) > r.length && (n = r.length), t = n - 1; t >= 0 && 128 == (192 & r[t]); ) {
        t--;
    }
    return t < 0 || 0 === t ? n : t + e[r[t]] > n ? t : n;
};
