Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.f = function (r) {
    if (!r) {
        return {};
    }
    var { mallActivityNo: t = '', mallEntranceEnable: a = false, mallEntranceLayout: i = 0 } = r;
    var [o, n] = [0, 1];
    return e(
        e({}, r),
        {},
        {
            mallActivityNo: t,
            topShow: a && i === o,
            bottomShow: a && i === n
        }
    );
};
exports.g = void 0;
var e = require('../../@babel/runtime/w');
var r = require('./e6.js');
var t = require('./fi.js');
exports.g = (a) => {
    var { waterMarkText: i, waterMarkEnable: o, waterMarkType: n } = a || {};
    if (o && i) {
        var l = e(
            e(
                {
                    text: ''
                },
                r.B
            ),
            {},
            {
                batch: 0,
                gravity: 'center',
                degree: 0
            }
        );
        l.text = i;
        if (n === t.W.BATCH_RATATE) {
            l.dissolve = 16;
            l.batch = 1;
            l.degree = 325;
        }
        return l;
    }
    return {};
};
