Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var a = require('./gh.js');
require('../../n/bh/a');
var r = require('./h3.js');
var i = require('./j2.js');
exports.a = (0, t.b$)({
    d: {
        pointShareData: {}
    },
    m: {
        formatAllPromoInfo(r, i) {
            if (void 0 === r) {
                r = [];
            }
            if (void 0 === i) {
                i = false;
            }
            var o = r || [];
            var n = o.filter((e) => {
                var { canReceiveCoupon: r, popUps: i, globalDiscountPopUp: o, globalDiscountCanReceive: n, aidBuyDetail: s } = (0, t.k)(e || {}, 'aggregateResult') || {};
                return (r && i) || (o && n) || (s && s.status === a.A.CAN_REDEEM);
            });
            var s = (0, t.k6)(o);
            var c = !i;
            var l = n.length > 1 && c;
            if (s.canReceiveFirstCoupon && c) {
                this.$impr({
                    page_el_sn: 3771189
                });
            }
            return e(
                e({}, s),
                {},
                {
                    canReceiveFirstCoupon: !(n.length > 1 || !c) && s.canReceiveFirstCoupon,
                    showRedPacketPop: !(n.length > 1 || !c) && s.showRedPacketPop,
                    globalFirstCouponPop: !(n.length > 1 || !c) && s.globalFirstCouponPop,
                    aggregationList: n,
                    aggregationDialog: l
                }
            );
        },
        ag(e) {
            if (e) {
                this.setData(e);
            }
        },
        ah(e) {
            var a = '';
            switch (e) {
                case t.M.NOT_STARTED:
                    a = '团购未开始';
                    break;
                case t.M.STOPPED:
                    a = '团购已结束';
                    break;
                default:
                    a = '暂无法购买';
            }
            return a;
        },
        forwardToArticle() {
            (0, t.O)({
                url: t.L.web,
                params: {
                    src: this.riskManagementArticle || 'https://mp.weixin.qq.com/s/_nclryt0YJywdw35Xn869Q'
                }
            });
            (0, t.K)({
                type: 'risk_error_msg',
                tags: {
                    riskErrorMsg: 'toArticle'
                }
            });
            this.$click({
                page_el_sn: 6862632
            });
        },
        getRefShareSrc(e) {
            if (void 0 === e) {
                e = {};
            }
            var { sharePosition: a = '', shareWay: i } = (0, t.g)(e);
            var o = i || 'card';
            var n = a;
            if ('menu' === e.from) {
                n = 'menu';
            } else {
                if ('sharepanel' === a && 8 === this.scene) {
                    n = r.S.SHARE_PANEL_SINGLE_GOODS;
                }
            }
            return (0, t.k)(this, '$currentPage.pageProperties.page_sn') + '_' + (n || 'sharepanel') + '_' + o;
        },
        ai: (0, t._)(function () {
            var that = this;
            var { checkoutTicket: r, ticket: o } = that.$query;
            if ((r || o) && t.ki.call(that)) {
                return (0, t.f)(
                    (0, t.b)(
                        e(
                            e({}, i.s),
                            {},
                            {
                                data: {
                                    ticket: r || o,
                                    clickShare: false
                                }
                            }
                        )
                    ),
                    function (e) {
                        var { role: r, content: i, incrPoint: o, receivePoint: n } = (0, t.k)(e || {}, 'result') || {};
                        r > 2 ||
                            !n ||
                            !(null == e ? void 0 : e.result) ||
                            that.setData({
                                pointShareData: {
                                    show: true,
                                    content: i,
                                    role: r,
                                    incrPoint: o
                                }
                            });
                    }
                );
            }
        }),
        aj() {
            var { pointShareData: e } = this;
            if (1 === (null == e ? void 0 : e.role) && e.content) {
                (0, t.P)({
                    data: e.content
                });
            }
            this.setData({
                pointShareData: {
                    show: false
                }
            });
        },
        ak() {
            this.setData({
                pointShareData: {
                    show: false
                }
            });
        }
    }
});
