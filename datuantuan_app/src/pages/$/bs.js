Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var a = {};
var o = {
    cU(e, a, o) {
        var t;
        if (void 0 === e) {
            e = '';
        }
        if (void 0 === a) {
            a = '';
        }
        if (void 0 === o) {
            o = '';
        }
        var { displayType: i } = this;
        if (i === r.bG.localLifeServer) {
            null === (t = this.$currentPage) ||
                void 0 === t ||
                t.$prepareShare(
                    {
                        cardMsgFromServer: {
                            path: r.L.localLivingActivity,
                            shareScene: 95,
                            parentOrderSn: o,
                            owner_user_no: a,
                            params: {
                                goods_id: e,
                                owner_user_no: a,
                                paramsFromServer: ['ticket']
                            }
                        }
                    },
                    95
                );
        }
    }
};
exports.c = e(
    {
        data: a
    },
    o
);
exports.a = (0, r.b$)({
    d: a,
    m: o
});
