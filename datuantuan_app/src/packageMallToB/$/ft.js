Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.E = void 0;
var e = require('../../@babel/runtime/a');
var s = require('../../c');
exports.E = e(
    e(
        e(
            e({}, s.bE.express, {
                expressType: s.bE.express,
                expressValue: '快递'
            }),
            s.bE.mention,
            {
                expressType: s.bE.mention,
                expressValue: '顾客自提'
            }
        ),
        s.bE.local,
        {
            expressType: s.bE.local,
            expressValue: '同城配送'
        }
    ),
    s.bE.noLogistics,
    {
        expressType: s.bE.noLogistics,
        expressValue: '无需物流'
    }
);
