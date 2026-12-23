<template>
    <view>
        <r style="display: contents">
            <el usePlace title="金额详情"></el>
            <v class="amount-page">
                <v class="cvt">
                    <v class="cvu">
                        <v class="cvv">总金额</v>
                        <v class="cvw">
                            <block v-if="availableBalanceYuan === '*'">*</block>
                            <block v-else>
                                ¥
                                <text class="g5">{{ availableBalanceYuan }}</text>
                            </block>
                        </v>
                    </v>
                    <v class="cvu">
                        <v class="cvv">可提现余额</v>
                        <v class="cvw">
                            <block v-if="withdrawableAmtYuan === '*'">*</block>
                            <block v-else>
                                ¥
                                <text class="g5">{{ withdrawableAmtYuan }}</text>
                            </block>
                        </v>
                    </v>
                </v>
                <v class="bki" v-if="limitedBalanceYuan !== '0' && limitedBalanceYuan !== '*'">
                    <v class="baf">
                        <v class="dl">资金限制</v>
                        <v class="g5">
                            ¥
                            <text class="cvz">{{ limitedBalanceYuan }}</text>
                        </v>
                    </v>
                    <v class="bkj">限制金额为各项限制记录的总和，若您的账户总金额少于限制金额，您账户的全部金额暂时无法提现</v>
                </v>
                <v class="cvx" v-if="amountList.length || feedBackOrderList.length">
                    <block v-if="amountList.length">
                        <v class="aiy" v-for="(item, index) in amountList" :key="index">
                            <v class="dl">
                                {{ item.desc }}
                                <g
                                    @tap.native="clickDetailBtn($event, { item })"
                                    :data-item="item"
                                    externalClass="cmk"
                                    src="https://promotion.pddpic.com/promo/ktt/wx/4948.png.slim.png"
                                    v-if="amountWxs.showDetailBtn(ACCOUNT_TYPE, item.type)"
                                ></g>
                                <v
                                    @tap.native="changeShowRulePopup($event, { path: 'showRulePopup', type: item.type })"
                                    class="cvy"
                                    data-path="showRulePopup"
                                    :data-type="item.type"
                                    v-if="amountWxs.showRuleIcon(ACCOUNT_TYPE, item.type)"
                                ></v>
                            </v>

                            <v class="g5">
                                ¥
                                <text class="cvz">{{ item.amountYuan }}</text>
                            </v>
                        </v>
                    </block>
                    <v class="cv0" v-if="feedBackOrderList.length > 0">
                        <v class="cv1">
                            <v class="dl">
                                服务投诉
                                <v @tap.native="toggleFeedBackExplainDialog" class="cv2"></v>
                            </v>
                            <v class="g5" v-if="feedBackOrderListAmount">
                                ¥
                                <text class="cvz">{{ feedBackOrderListAmount }}</text>
                            </v>
                        </v>
                        <s
                            @loadMore="loadFeedBackOrderList"
                            :hasMore="feedBackHasMore"
                            :loadMoreError="feedBackLoadError"
                            :loading="feedBackLoading"
                            noMoreBgColor="transparent"
                            noMoreText=""
                            :rootMargin="200"
                        >
                            <v class="complaint-order-list">
                                <v
                                    @tap.native="goToOrderDetailB($event, { orderSn: item })"
                                    class="cv3"
                                    :data-order-sn="item"
                                    v-for="(item, index) in feedBackOrderList"
                                    :key="index"
                                >
                                    <v class="w2">{{ item }}</v>

                                    <v class="aot">
                                        查看
                                        <v class="ev"></v>
                                    </v>
                                </v>
                            </v>
                        </s>
                    </v>
                </v>
                <v class="dd">
                    <v>如有疑问，可</v>
                    <v @tap.native="openContact" class="ct3">联系客服</v>
                </v>
                <t></t>
            </v>
            <jb @close="toggleFeedBackExplainDialog" v-if="showFeedBackExplainDialog"></jb>
            <jc @close="switchShowFreezePanel" :freeze="currentFreeze" v-if="showFreezePanel"></jc>
            <je @close="switchShowHighRiskFreezePanel" :freeze="currentFreeze" v-if="showHighRiskFreezePanel"></je>
            <jd @close="switchShowRelatedShopPanel" v-if="showRelatedShopPanel"></jd>
            <jf @close="closeInstallmentsFreezePanel" v-if="showInstallmentsFreezePanel"></jf>
            <c @close="setDataBooleanChange($event, { path: 'showRulePopup' })" closeType="inner" data-path="showRulePopup" v-if="showRulePopup">
                <v class="b53">
                    <block v-if="accountType === ACCOUNT_TYPE.ACCPUNT_1">
                        <v class="t">订单保护期冻结规则</v>
                        <v class="dl">
                            <v class="ciu">
                                为保障团员权益及交易安全，快团团将对您的订单设立订单保护期。订单保护期内该笔订单资金暂不可提现，但可用于团员订单售后及快团团余额支付。
                            </v>
                            <v class="ciu">
                                <text class="a5d">【快递订单】满足以下任一条件解除限制：</text>
                                1.订单发货满7天(部分发货订单以最迟发货时间计算) ；2.团员支付满15天；3.保护期内团员确认收货。
                            </v>
                            <v class="ciu">
                                <text class="a5d">【同城配送/顾客自提/无需物流订单】满足以下任一条件解除限制：</text>
                                1.团员支付满7天；2.保护期内团员确认收货。
                            </v>
                        </v>
                    </block>
                    <block v-else-if="accountType === ACCOUNT_TYPE.ACCPUNT_2">
                        <v class="t">资金保护期冻结规则</v>
                        <v class="dl">
                            <v class="ciu">
                                为了保障您及团员的交易资金安全，快团团将对您的订单设立资金保护期，保护期内您的资金不可提现，但可用于团员订单售后，团员订单满足条件后即可解除限制。
                            </v>
                            <v class="ciu">
                                <text class="a5d">满足以下任一条件解除限制：</text>
                                1.团员支付满180天；2.保护期内团员确认收货。
                            </v>
                        </v>
                    </block>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../$/a5');
var r = require('../../c');
var s = {
    ORDER_PROTECT: 1,
    COMPLAINT: 6,
    FUND_PROTECT: 9,
    ACCPUNT_1: 5,
    ACCPUNT_2: 7,
    RELATED_SHOP: 10,
    HIGH_RISK: 11,
    INSTALLMENT: 12
};
(0, t.p)({
    pageProperties: r.n,
    mixins: [a.gl],
    data: {
        $gray: {
            kttOfficalCustomerServiceUserNo: ''
        },
        withdrawableAmtYuan: '*',
        availableBalanceYuan: '*',
        limitedBalanceYuan: '*',
        amountList: [],
        feedBackHasMore: false,
        feedBackLoading: false,
        feedBackLoadError: false,
        feedBackOrderList: [],
        feedBackOrderListAmount: '',
        showFeedBackExplainDialog: false,
        showRulePopup: false,
        ACCOUNT_TYPE: s,
        accountType: null,
        showFreezePanel: false,
        showRelatedShopPanel: false,
        currentFreeze: {
            desc: '',
            type: 0
        },
        showHighRiskFreezePanel: false
    },
    feedBackPage: 1,
    onLoad() {
        this.getAmount();
        this.queryRiskAccount();
        this.loadFeedBackOrderList();
    },
    openContact() {
        (0, a.es)();
    },
    getAmount: (0, a._)(function () {
        var that = this;
        return (0, a.f)(that.$baseRequest(a.fW).catch(a.e), function (t) {
            if (t && t.result) {
                var { withdrawableAmt: r = 0, availableBalance: s = 0 } = t.result;
                that.setData({
                    withdrawableAmtYuan: a.N.price(r, 100) || '0',
                    availableBalanceYuan: a.N.price(s, 100) || '0'
                });
            }
        });
    }),
    queryRiskAccount: (0, a._)(function () {
        var that = this;
        return (0, a.f)(that.$baseRequest(r.o).catch(a.e), function (t) {
            if (t) {
                var r = '';
                var { mallAccountVOList: s, limitedBalance: i } = t;
                var n = (s || []).map((e) => ((e.amountYuan = a.N.price(e.amount, 100)), e.hasOrder && (r = e.amountYuan), e)).filter((e) => !e.hasOrder);
                that.setData({
                    amountList: n,
                    limitedBalanceYuan: a.N.price(i, 100) || '0',
                    feedBackOrderListAmount: r
                });
            }
        });
    }),
    loadFeedBackOrderList: (0, a._)(function () {
        var that = this;
        that.setData({
            feedBackLoading: true
        });
        return (0, a.G)(
            (0, a.o)(
                function () {
                    return (0, a.f)(
                        that.$baseRequest(
                            e(
                                e({}, r.p),
                                {},
                                {
                                    data: {
                                        page: that.feedBackPage++,
                                        pageSize: 20
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var { parentOrderSns: a } = e || {};
                            that.setData({
                                feedBackLoading: false,
                                feedBackHasMore: (a || []).length > 0,
                                feedBackLoadError: false,
                                feedBackOrderList: that.feedBackOrderList.concat(a || [])
                            });
                        }
                    );
                },
                function () {
                    that.setData({
                        feedBackLoading: false,
                        feedBackLoadError: true,
                        feedBackHasMore: true
                    });
                }
            )
        );
    }),
    goToOrderDetailB(e) {
        var { orderSn: t } = (0, a.g)(e);
        if (t) {
            (0, a.O)({
                url: a.L.orderDetailB,
                params: {
                    order_sn: t
                }
            });
        }
    },
    toggleFeedBackExplainDialog() {
        this.setData({
            showFeedBackExplainDialog: !this.showFeedBackExplainDialog
        });
    },
    changeShowRulePopup(e) {
        var { type: t } = (0, a.g)(e);
        this.setData({
            showRulePopup: true,
            accountType: t
        });
    },
    switchShowFreezePanel() {
        this.setData({
            showFreezePanel: !this.showFreezePanel
        });
    },
    switchShowHighRiskFreezePanel() {
        this.setData({
            showHighRiskFreezePanel: !this.showHighRiskFreezePanel
        });
    },
    switchShowRelatedShopPanel() {
        this.setData({
            showRelatedShopPanel: !this.showRelatedShopPanel
        });
    },
    closeInstallmentsFreezePanel() {
        this.setData({
            showInstallmentsFreezePanel: false
        });
    },
    clickDetailBtn(e) {
        var { item: t } = (0, a.g)(e);
        var { type: r } = t || {};
        if (r === s.COMPLAINT) {
            (0, a.O)({
                url: a.L.complaintsList
            });
        } else {
            if (r === s.RELATED_SHOP) {
                this.setData({
                    showRelatedShopPanel: true
                });
            } else {
                r === s.HIGH_RISK
                    ? this.setData({
                          showHighRiskFreezePanel: true,
                          currentFreeze: t
                      })
                    : r === s.INSTALLMENT
                    ? this.setData({
                          showInstallmentsFreezePanel: true
                      })
                    : this.setData({
                          currentFreeze: t || {},
                          showFreezePanel: true
                      });
            }
        }
    }
});
</script>
<style>
.cvt {
    background-color: #fff;
    display: flex;
    height: 166rpx;
    margin-bottom: 24rpx;
    position: relative;
    width: 100%;
}
.cvt:after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 86rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 1px;
}
.cvt .cvu {
    height: 100%;
    padding: 40rpx 0 40rpx 32rpx;
    width: 50%;
}
.cvt .cvu .cvv {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 32rpx;
    margin-bottom: 16rpx;
}
.cvt .cvu .cvw {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
    line-height: 1;
}
.cvt .cvu .cvw .g5 {
    font-size: 44rpx;
    margin-left: 4rpx;
}
.cvx {
    background-color: #fff;
}
.cvx .aiy:last-child {
    border-bottom: none;
}
.aiy {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 94rpx;
    justify-content: space-between;
    margin-left: 32rpx;
    padding-right: 32rpx;
}
.aiy,
.aiy .dl {
    align-items: center;
    display: flex;
}
.aiy .dl {
    color: #151516;
    font-size: 28rpx;
}
.aiy .dl .cmk {
    display: block;
    height: 36rpx;
    margin-left: 8rpx;
    width: 84rpx;
}
.aiy .cvy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6d79.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-left: 8rpx;
    width: 34rpx;
}
.aiy .g5 {
    color: #151516;
    font-family: ktt-number;
    font-size: 26rpx;
}
.aiy .g5 .cvz {
    margin-left: 4rpx;
}
.bki {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 40rpx 32rpx 24rpx;
}
.bki .baf {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 500;
    justify-content: space-between;
    line-height: 32rpx;
}
.bki .baf .g5 {
    font-family: ktt-number;
    font-size: 28rpx;
    line-height: 1;
}
.bki .baf .cvz {
    font-size: 36rpx;
    margin-left: 4rpx;
}
.bki .bkj {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 20rpx;
}
.cv0 {
    margin-left: 32rpx;
    padding-bottom: 24rpx;
}
.cv0 .cv1 {
    color: #151516;
    font-family: ktt-number;
    font-size: 26rpx;
    height: 92rpx;
    justify-content: space-between;
    margin-bottom: -14rpx;
    padding-right: 32rpx;
}
.cv0 .cv1,
.cv0 .cv1 .dl {
    align-items: center;
    display: flex;
}
.cv0 .cv1 .dl .cv2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f844.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-left: 8rpx;
    width: 34rpx;
}
.cv0 .cv1 .cvz {
    margin-left: 4rpx;
}
.cv0 .cv3 {
    color: #58595b;
    font-size: 26rpx;
    height: 60rpx;
    justify-content: space-between;
    padding-right: 32rpx;
    position: relative;
    width: 100%;
}
.cv0 .cv3,
.cv0 .cv3 .aot {
    align-items: center;
    display: flex;
}
.cv0 .cv3 .aot {
    justify-content: right;
}
.cv0 .cv3 .aot .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    margin-left: 8rpx;
    width: 19rpx;
}
.dd {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    margin-top: 32rpx;
}
.dd .ct3 {
    color: var(--theme-color-green, #07c160);
}
.b53 {
    background: #fff;
    border-radius: 16rpx;
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 40rpx;
    width: 580rpx;
}
.b53 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.b53 .dl {
    margin: 32rpx 0 8rpx;
}
.b53 .dl .ciu {
    margin-top: 16rpx;
}
.b53 .dl .a5d {
    color: #151516;
    font-weight: 700;
}
</style>
