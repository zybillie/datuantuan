Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = void 0;
var e = require('./hm.js');
var r = require('./hn.js');
exports.g = (t) => {
    var s = [10, 20, 30, 40, 50, 60, 70, 31, 90, 100];
    if (t === e.R.RETURN) {
        s = [10, 70, 30, 31, 32, 40, 90, 81, 82, 83, 84, 100];
    }
    if (t === e.R.ACG) {
        s = [10, 20, 50, 60, 70, 100];
    }
    return s.map((e) => ({
        id: e,
        desc: r.R[e]
    }));
};
