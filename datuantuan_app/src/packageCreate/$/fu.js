Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.W = void 0;
var e = require('../../@babel/runtime/a');
var r = require('./fr.js');
var o = require('../../c');
exports.W = e(
    e({}, r.W.wheel, {
        name: '幸运大转盘',
        logo: (0, o.u)('wx/e16d'),
        tip: '建议设置3-5个奖品活动效果最好',
        payPopIcon: (0, o.u)('wx/64da')
    }),
    r.W.machine,
    {
        name: '幸运大抽奖',
        logo: (0, o.u)('wx/ebdd'),
        tip: '建议至少设置2个奖品效果最好',
        payPopIcon: (0, o.u)('wx/c569')
    }
);
