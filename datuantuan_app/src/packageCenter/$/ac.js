Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.s = exports.a = void 0;
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var i = {
    supplyCnt: 0,
    cntLimit: 0,
    canSupplyCnt: 0,
    showSupplyLimitModal: false
};
var a = {
    loadRelaCntWithLimit: (0, e._)(function (t) {
        if (void 0 === t) {
            t = true;
        }
        var that = this;
        return (0, e.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/help_sell/query_rela_cnt_with_limit',
                    $c: true,
                    $s: true
                })
                .catch(e.e),
            function (e) {
                var { result: a } = e || {};
                if (a) {
                    var { auditOwnerCnt: r = 0, ownerCnt: s = 0, cntLimit: l = 0 } = a;
                    var n = r + s;
                    that.setData({
                        supplyCnt: n,
                        cntLimit: l,
                        canSupplyCnt: Math.max(l - n, 0),
                        showSupplyLimitModal: !!t && l && n >= l
                    });
                }
            }
        );
    }),
    C() {
        this.setData({
            showSupplyLimitModal: false
        });
    }
};
exports.a = t(
    {
        data: i
    },
    a
);
exports.s = (0, e.b$)({
    d: i,
    m: a
});
