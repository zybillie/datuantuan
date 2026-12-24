Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = function (t, d) {
    if (void 0 === d) {
        d = false;
    }
    var i = parseInt((0, a.dC)() / 1000, 10);
    var o = i - 86400;
    var [c, M] = [a.N.formatTime(i, 'MM.dd').replace('.', '-'), a.N.formatTime(o, 'MM.dd').replace('.', '-')];
    var [m, p] = [t * (d ? 1 : 1000), parseInt(t / (d ? 1000 : 1))];
    var [u, f] = [(0, a.cX)().year, (0, a.cX)(new Date(m)).year];
    var n = f >= u ? a.N.formatTime(p, 'MM.dd').replace('.', '-') : a.N.formatTime(p, 'YYYY-MM-dd');
    return n === c ? e.T : n === M ? r.Y : n;
};
var e = require('./hz.js');
var r = require('./h0.js');
var a = require('../../c');
