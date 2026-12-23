Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.m = void 0;
var s = require('../../@babel/runtime/a');
var e = require('./e2.js');
var t = require('../../c');
var i = require('./ai.js');
exports.m = s(
    s(
        s(
            s({}, t.bE.mention, {
                expressType: t.bE.mention,
                expressStatus: e.E.INVALID,
                customList: [],
                isCustomEmpty: 0,
                collectionSiteList: [],
                isDefault: false
            }),
            t.bE.local,
            {
                expressType: t.bE.local,
                expressStatus: e.E.INVALID,
                customList: [],
                isCustomEmpty: 0,
                intraCityCostInfo: {},
                isDefault: false
            }
        ),
        t.bE.express,
        {
            expressType: t.bE.express,
            expressStatus: e.E.INVALID,
            customList: [],
            isCustomEmpty: 0,
            costTemplateId: 0,
            isDefault: false,
            shippingCostType: i.S.PIECE_CHARGE
        }
    ),
    t.bE.noLogistics,
    {
        expressType: t.bE.noLogistics,
        expressStatus: e.E.INVALID,
        customList: [],
        isCustomEmpty: 0
    }
);
