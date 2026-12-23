var r = 'undefined' != typeof Uint8Array && 'undefined' != typeof Uint16Array && 'undefined' != typeof Int32Array;
function t(r, t) {
    return Object.prototype.hasOwnProperty.call(r, t);
}
exports.assign = function (r) {
    for (var e = Array.prototype.slice.call(arguments, 1); e.length; ) {
        var n = e.shift();
        if (n) {
            if ('object' != typeof n) {
                throw new TypeError(n + 'must be non-object');
            }
            for (var a in n) {
                if (t(n, a)) {
                    r[a] = n[a];
                }
            }
        }
    }
    return r;
};
exports.shrinkBuf = function (r, t) {
    return r.length === t ? r : r.subarray ? r.subarray(0, t) : ((r.length = t), r);
};
var e = {
    arraySet: function (r, t, e, n, a) {
        if (t.subarray && r.subarray) {
            r.set(t.subarray(e, e + n), a);
        } else {
            for (var o = 0; o < n; o++) {
                r[a + o] = t[e + o];
            }
        }
    },
    flattenChunks: function (r) {
        var t;
        var e;
        var n;
        var a;
        var o;
        var s;
        for (n = 0, t = 0, e = r.length; t < e; t++) {
            n += r[t].length;
        }
        for (s = new Uint8Array(n), a = 0, t = 0, e = r.length; t < e; t++) {
            o = r[t];
            s.set(o, a);
            a += o.length;
        }
        return s;
    }
};
var n = {
    arraySet: function (r, t, e, n, a) {
        for (var o = 0; o < n; o++) {
            r[a + o] = t[e + o];
        }
    },
    flattenChunks: function (r) {
        return [].concat.apply([], r);
    }
};
exports.setTyped = function (r) {
    r
        ? ((exports.Buf8 = Uint8Array), (exports.Buf16 = Uint16Array), (exports.Buf32 = Int32Array), exports.assign(exports, e))
        : ((exports.Buf8 = Array), (exports.Buf16 = Array), (exports.Buf32 = Array), exports.assign(exports, n));
};
exports.setTyped(r);
