var r = (function () {
    for (var r, o = [], n = 0; n < 256; n++) {
        r = n;
        for (var t = 0; t < 8; t++) {
            r = 1 & r ? 3988292384 ^ (r >>> 1) : r >>> 1;
        }
        o[n] = r;
    }
    return o;
})();
module.exports = {
    crc32: function (o, n) {
        o = (function (r) {
            r = r.replace(/\r\n/g, '\n');
            for (var o = '', n = 0; n < r.length; n++) {
                var t = r.charCodeAt(n);
                t < 128
                    ? (o += String.fromCharCode(t))
                    : t > 127 && t < 2048
                    ? ((o += String.fromCharCode((t >> 6) | 192)), (o += String.fromCharCode((63 & t) | 128)))
                    : ((o += String.fromCharCode((t >> 12) | 224)), (o += String.fromCharCode(((t >> 6) & 63) | 128)), (o += String.fromCharCode((63 & t) | 128)));
            }
            return o;
        })(o.toString());
        ('undefined' !== n && null !== n) || (n = 0);
        n ^= -1;
        for (var t = 0; t < o.length; t++) {
            n = (n >>> 8) ^ r[255 & (n ^ o.charCodeAt(t))];
        }
        return (-1 ^ n) >>> 0;
    }
};
