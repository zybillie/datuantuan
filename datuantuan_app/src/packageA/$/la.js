Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = function (e) {
    var r = e.imgUrl || '';
    var { watermark: n } = e;
    var i = e.width || '750';
    var t = e.quality || '50';
    r.indexOf('!') >= 0 ||
        r.indexOf('@') >= 0 ||
        r.indexOf('?') >= 0 ||
        (r.indexOf('msproductionimg.yangkeduo.com') >= 0 || r.indexOf('shanghai.aliyuncs.com') >= 0
            ? ((r += '?x-oss-process=image/resize,q_' + t + ',w_' + i), n && (0 !== n.indexOf('/') && (n = '/' + n), (r += n)))
            : (r.match('t[0-9]*img.yangkeduo.com') || r.indexOf('funimg.pddpic.com') >= 0 || r.indexOf('xcxcdn.yangkeduo.com') >= 0) &&
              r.indexOf('watermark') < 0 &&
              (n ? (r = r + '?' + n + '|imageMogr2') : (r += '?imageView2'), (r += '/2/q/' + t + '/w/' + i)));
    return r;
};
exports.f = function (e) {
    return e.length > 4 ? e.substring(0, 4) + '...' : e;
};
exports.g = function (e, r) {
    if (void 0 === e) {
        e = '';
    }
    if (void 0 === r) {
        r = 18;
    }
    for (var n = '', i = 0, t = 0; t < e.length; t++) {
        if (i >= r) {
            n += '...';
            break;
        }
        n += e[t];
        (e.charCodeAt(t) >= 97 && e.charCodeAt(t) <= 122) || (e.charCodeAt(t) >= 48 && e.charCodeAt(t) <= 57) ? (i += 1) : (i += 2);
    }
    return n;
};
exports.t = function (e, r) {
    if (void 0 === r) {
        r = null;
    }
    try {
        var n = e();
        return null == n ? r : n;
    } catch (e) {
        console.log('CatchClause', e);
        console.log('CatchClause', e);
        return r;
    }
};
