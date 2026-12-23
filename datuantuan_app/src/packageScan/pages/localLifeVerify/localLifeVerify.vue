<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="pageMode === PAGE_MODE.CAN_VERIFY ? '确认核销信息' : '卡券核销'"></el>
            <v class="tt" v-if="pageMode === PAGE_MODE.LOAD_FAILED">
                <bw hintText="页面加载失败，请刷新" type="network">
                    <v @tap.native="reLoadData" class="aix">刷新</v>
                </bw>
            </v>
            <v class="fpt" v-else-if="pageMode === PAGE_MODE.INVALID_CODE">
                <v class="fpu">
                    <v class="b2u fpv"></v>
                    <v class="b2v">无效券码</v>
                </v>
                <e useNew @tap.native="handleBack($event, { elSn: tracking.backBtn })" :data-el-sn="tracking.backBtn" :log="tracking.backBtn" observerClass="ck4">返回</e>
            </v>
            <v class="fpt" v-else-if="pageMode === PAGE_MODE.HAS_AFTER_SALE">
                <v class="fpu">
                    <v class="b2u fpv"></v>
                    <v class="b2v">
                        <v>该订单存在售后情况</v>
                        <v>暂无法核销</v>
                    </v>
                    <v class="fpw">
                        <text>售后状态：</text>
                        <text class="b2w">{{ afterSaleStatusStr }}</text>
                    </v>
                </v>
                <e useNew @tap.native="handleBack($event, { elSn: tracking.backBtn })" :data-el-sn="tracking.backBtn" :log="tracking.backBtn" observerClass="ck4">返回</e>
            </v>
            <v class="fpt" v-else-if="pageMode === PAGE_MODE.CODE_TIME_OUT">
                <v class="fpu">
                    <v class="b2u cqp"></v>
                    <v class="b2v">券码已过期</v>
                    <v class="fpx fpz">
                        <v class="fp0">过期记录</v>
                        <v class="adq">
                            <v class="d0">{{ goodsName }}</v>
                            <v class="fp1">¥{{ payAmountStr }}</v>
                        </v>
                        <v class="fp2">
                            <v class="beq">
                                <text class="lj">订单编号：</text>
                                <text class="dd">{{ parentOrderSn }}</text>
                            </v>
                            <v class="beq">
                                <text class="lj">过期时间：</text>
                                <text class="dd">{{ expiredTimeStr }}</text>
                            </v>
                        </v>
                    </v>
                </v>
                <e useNew @tap.native="handleBack($event, { elSn: tracking.backBtn })" :data-el-sn="tracking.backBtn" :log="tracking.backBtn" observerClass="ck4">返回</e>
            </v>
            <v class="fpt" v-else-if="pageMode === PAGE_MODE.VERIFY_SUCCESS">
                <v class="fpu">
                    <v class="b2u apm"></v>
                    <v class="b2v">核销成功</v>
                </v>
                <e useNew @tap.native="handleBack($event, { elSn: tracking.continueBtn })" :data-el-sn="tracking.continueBtn" :log="tracking.continueBtn" observerClass="fp3">
                    继续核销
                </e>
                <e useNew @tap.native="handleBack($event, { elSn: tracking.backBtn })" :data-el-sn="tracking.backBtn" :log="tracking.backBtn" observerClass="ck4 fp4">返回</e>
            </v>
            <v class="fpt" v-else-if="pageMode === PAGE_MODE.HAS_VERIFY">
                <v class="fpu">
                    <v class="b2u cqp"></v>
                    <v class="b2v">券码已使用</v>
                    <v class="fpx fpy">
                        <v class="fp0">使用记录</v>
                        <v class="adq">
                            <v class="d0">{{ goodsName }}</v>
                            <v class="fp1">¥{{ payAmountStr }}</v>
                        </v>
                        <v class="fp2">
                            <v class="beq">
                                <text class="lj">订单编号：</text>
                                <text class="dd">{{ parentOrderSn }}</text>
                            </v>
                            <v class="beq">
                                <text class="lj">核销门店：</text>
                                <text class="dd">{{ verifyRecord.storeName }}</text>
                            </v>
                            <v class="beq">
                                <text class="lj">核销时间：</text>
                                <text class="dd">{{ verifyRecord.verifyDateStr }}</text>
                            </v>
                        </v>
                    </v>
                </v>
                <e useNew @tap.native="handleBack($event, { elSn: tracking.backBtn })" :data-el-sn="tracking.backBtn" :log="tracking.backBtn" observerClass="ck4">返回</e>
            </v>
            <v class="fp5" v-else-if="pageMode === PAGE_MODE.CAN_VERIFY">
                <e useNew :log="tracking.goodsCard" observerClass="r5">
                    <v class="adg">
                        <v class="fj">
                            <j :src="thumbUrl"></j>
                        </v>
                        <v class="fp6">
                            <v class="d0">{{ goodsName }}</v>
                            <v class="ep">
                                <text>¥</text>
                                {{ payAmountStr }}
                            </v>
                        </v>
                    </v>
                    <v class="fp7">
                        <v class="lj">核销数量</v>
                        <v class="fp8">{{ goodsNumber }}张可用</v>
                        <v class="fp9">
                            <e
                                useNew
                                @tap.native="decreaseCount($event, { disabled: goodsNumber <= 1 || verifyNumInput <= 1 })"
                                :data-disabled="goodsNumber <= 1 || verifyNumInput <= 1"
                                :log="tracking.decreaseBtn"
                                :observerClass="'gp aan __' + (goodsNumber <= 1 || verifyNumInput <= 1 ? 'disabled' : '')"
                            ></e>
                            <input @blur="handleCountChange" class="y4" confirmType="done" :disabled="goodsNumber <= 1" maxlength="4" type="number" :value="verifyNumInput" />
                            <e
                                useNew
                                @tap.native="increaseCount($event, { disabled: goodsNumber <= 1 || verifyNumInput >= goodsNumber })"
                                :data-disabled="goodsNumber <= 1 || verifyNumInput >= goodsNumber"
                                :log="tracking.increaseBtn"
                                :observerClass="'gp aar __' + (goodsNumber <= 1 || verifyNumInput >= goodsNumber ? 'disabled' : '')"
                            ></e>
                        </v>
                    </v>
                </e>
                <ow isLocalLiving isVerifyView externalClass="fp_" :goodsId="goodsId" id="store-card" :trackingInfo="tracking" v-if="isLocalLifeServerOrder"></ow>
                <ow isVerifyView :activityNo="activityNo" externalClass="fp_" id="store-card" :trackingInfo="tracking" v-else></ow>
                <e useNew @tap.native="handleVerify" :log="tracking.confirmBtn" observerClass="fp-">确认核销</e>
            </v>
        </r>
    </view>
</template>

<script>
var e;
var r;
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var o = require('../../c');
var n = require('../../$/ld');
var d = {
    url: '/api/ktt_order/business/verification/query_order_by_voucher',
    $c: true,
    $s: true
};
var s = {
    url: '/api/ktt_order/business/verification/verify_voucher',
    $c: true,
    $s: true
};
var u = t(
    t({}, a.jl),
    {},
    {
        1: '退款中',
        2: '已退款'
    }
);
var c = {
    goodsCard: 7885313,
    decreaseBtn: 7885435,
    increaseBtn: 7885314,
    confirmBtn: 7885309,
    continueBtn: 7885311,
    backBtn: 7885310,
    verifyStoreCard: 7885304,
    verifyStoreMoreBtn: 7885306,
    verifyStoreSelectBtn: 7885305
};
(r = e || (e = {}))[(r.TO_BE_USED = 1)] = 'TO_BE_USED';
r[(r.USED = 2)] = 'USED';
r[(r.EXPIRED = 3)] = 'EXPIRED';
r[(r.REFUNDING = 4)] = 'REFUNDING';
r[(r.REFUNDED = 5)] = 'REFUNDED';
var l = {
    CAN_VERIFY: 'CAN_VERIFY',
    HAS_VERIFY: 'HAS_VERIFY',
    VERIFY_SUCCESS: 'VERIFY_SUCCESS',
    CODE_TIME_OUT: 'CODE_TIME_OUT',
    HAS_AFTER_SALE: 'HAS_AFTER_SALE',
    INVALID_CODE: 'INVALID_CODE',
    LOAD_FAILED: 'LOAD_FAILED'
};
var v = /^\d+$/;
(0, i.p)({
    pageProperties: o.k,
    data: {
        parentOrderSn: '',
        pageMode: null,
        PAGE_MODE: l,
        goodsId: '',
        thumbUrl: '',
        goodsName: '',
        goodsNumber: 0,
        payAmountStr: '',
        afterSaleStatusStr: '',
        verifyRecord: {},
        expiredTimeStr: '',
        verifyNumInput: 1,
        tracking: c,
        isLocalLifeServerOrder: false,
        activityNo: ''
    },
    voucherId: '',
    onSignIn: (0, a._)(function () {
        var that = this;
        var { voucher_id: r } = that.$query;
        that.voucherId = r;
        return (0, a.D)(function () {
            if (r) {
                return (0, a.a8)(that.reLoadData());
            }
            that.setData({
                pageMode: l.INVALID_CODE
            });
        });
    }),
    reLoadData: (0, a._)(function () {
        var r;
        var i;
        var that = this;
        that.$showLoading({
            delay: 500
        });
        return (0, a.f)(
            that
                .$baseRequest(
                    t(
                        t({}, d),
                        {},
                        {
                            data: {
                                voucherId: that.voucherId
                            }
                        }
                    )
                )
                .catch(a.e),
            function (t) {
                that.$hideLoading();
                if (null == t ? void 0 : t.result) {
                    var { proxyNo: n, parentOrder: d, verificationLogList: s } = null == t ? void 0 : t.result;
                    var { parentOrderSn: c = '', payAmount: v = 0, subOrderList: E = [], afterSalesStatusV2: S, displayType: f, activityNo: _ } = d || {};
                    var {
                        goodsId: h = '',
                        goodsName: D = '',
                        goodsNumber: I = 0,
                        goodsSpecification: p = '',
                        thumbUrl: N = '',
                        voucherList: g
                    } = (null == E ? void 0 : E[0]) || {};
                    var { aggregateVoucherStatus: m, expireDate: y } = (null == g ? void 0 : g[0]) || {};
                    var L = {
                        parentOrderSn: c,
                        goodsId: h,
                        goodsName: D,
                        goodsSpecification: p,
                        goodsNumber: I,
                        thumbUrl: N,
                        payAmountStr: v ? a.N.price(v, 100) : '',
                        isLocalLifeServerOrder: f === a.bG.localLifeServer,
                        activityNo: _
                    };
                    [1, 2, 3, 5, 6, 7].includes(S) || [e.REFUNDED, e.REFUNDING].indexOf(m) > -1
                        ? ((L.pageMode = l.HAS_AFTER_SALE), (L.afterSaleStatusStr = u[S] || ''))
                        : m === e.USED
                        ? ((L.pageMode = l.HAS_VERIFY),
                          (L.verifyRecord = {
                              verifyDateStr: (null === (r = null == s ? void 0 : s[0]) || void 0 === r ? void 0 : r.verifyDate)
                                  ? a.N.formatTime(s[0].verifyDate, 'YYYY-MM-dd hh:mm:ss')
                                  : '',
                              storeName: (null === (i = null == s ? void 0 : s[0]) || void 0 === i ? void 0 : i.storeName) || ''
                          }))
                        : m === e.EXPIRED
                        ? ((L.pageMode = l.CODE_TIME_OUT), (L.expiredTimeStr = y ? a.N.formatTime(y, 'YYYY-MM-dd hh:mm:ss') : ''))
                        : m === e.TO_BE_USED
                        ? (L.pageMode = l.CAN_VERIFY)
                        : (L.pageMode = l.INVALID_CODE);
                    that.setData(L);
                    if (n && that.$getCurrentProxyUserNo() !== n) {
                        that.$switchUserNo(n);
                    }
                } else {
                    that.setData({
                        pageMode: l.LOAD_FAILED
                    });
                }
            }
        );
    }),
    handleVerify: (0, a._)(function () {
        var e;
        var r;
        var i;
        var that = this;
        that.$click({
            page_el_sn: c.confirmBtn
        });
        var { parentOrderSn: n, verifyNumInput: d } = that;
        var u =
            null ===
                (i = null === (r = null === (e = that.zpSelectComponent('#store-card')) || void 0 === e ? void 0 : e.getCurrentStoreInfo) || void 0 === r ? void 0 : r.call(e)) ||
            void 0 === i
                ? void 0
                : i.storeNo;
        if (that.checkBeforeVerify()) {
            that.$showLoading({
                mask: true
            });
            return (0, a.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s),
                            {},
                            {
                                data: {
                                    voucherId: that.voucherId,
                                    parentOrderSn: n,
                                    verificationTimes: d,
                                    storeNo: u
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (e) {
                    that.$hideLoading();
                    if (null == e ? void 0 : e.success) {
                        that.setData({
                            pageMode: l.VERIFY_SUCCESS
                        });
                    }
                }
            );
        }
    }),
    checkBeforeVerify() {
        var { parentOrderSn: e, verifyNumInput: r } = this;
        return this.voucherId && e
            ? r >= 1 ||
                  (this.$showToast({
                      title: '请填写核销数量'
                  }),
                  false)
            : (this.$showToast({
                  title: '无效券码'
              }),
              false);
    },
    handleBack(e) {
        var { elSn: r } = (0, a.g)(e);
        if (r) {
            this.$click({
                page_el_sn: r
            });
        }
        (0, n.a)({
            url: a.L.localLifeScan
        });
    },
    decreaseCount(e) {
        this.$click({
            page_el_sn: c.decreaseBtn
        });
        var { disabled: r } = (0, a.g)(e);
        r ||
            this.setData({
                verifyNumInput: this.verifyNumInput + 1
            });
    },
    increaseCount(e) {
        this.$click({
            page_el_sn: c.increaseBtn
        });
        var { disabled: r } = (0, a.g)(e);
        r ||
            this.setData({
                verifyNumInput: this.verifyNumInput - 1
            });
    },
    handleCountChange(e) {
        var { value: r } = (0, a.g)(e);
        var t = Math.max(v.test(r) ? +r : this.verifyNumInput, 1);
        this.setData({
            verifyNumInput: t
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    background-color: #fff;
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.tt .aix {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 48rpx;
    width: 176rpx;
}
.fpt {
    background-color: #fff;
    flex-grow: 1;
}
.fpt .fpu {
    align-items: center;
    display: flex;
    flex-direction: column;
    min-height: 730rpx;
    padding-top: 100rpx;
}
.fpt .fpu .b2u {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 128rpx;
    width: 128rpx;
}
.fpt .fpu .b2u.fpv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/80e6.png.slim.png');
}
.fpt .fpu .b2u.cqp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/624a.png.slim.png');
}
.fpt .fpu .b2u.apm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/355c.png.slim.png');
}
.fpt .fpu .b2v {
    color: #151516;
    font-size: 40rpx;
    font-weight: 700;
    line-height: 56rpx;
    margin-top: 40rpx;
    text-align: center;
}
.fpt .fpu .fpw {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 32rpx;
}
.fpt .fpu .fpw .b2w {
    color: #ff6722;
}
.fpt .fpu .fpx {
    margin-top: 64rpx;
    overflow: hidden;
    width: 686rpx;
}
.fpt .fpu .fpx.fpy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8174.png.slim.png');
    height: 294rpx;
}
.fpt .fpu .fpx.fpy,
.fpt .fpu .fpx.fpz {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    width: 686rpx;
}
.fpt .fpu .fpx.fpz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3649.png.slim.png');
    height: 252rpx;
}
.fpt .fpu .fpx .fp0 {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 700;
    line-height: 74rpx;
    text-align: center;
}
.fpt .fpu .fpx .adq {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    margin-top: 24rpx;
    overflow: hidden;
    padding: 0 24rpx;
}
.fpt .fpu .fpx .adq .d0 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fpt .fpu .fpx .adq .fp1 {
    flex-shrink: 0;
    margin-left: 48rpx;
}
.fpt .fpu .fpx .fp2 {
    margin-top: 24rpx;
    padding: 0 24rpx;
}
.fpt .fpu .fpx .fp2 .beq {
    font-size: 26rpx;
    line-height: 1;
}
.fpt .fpu .fpx .fp2 .beq:not(:first-child) {
    margin-top: 16rpx;
}
.fpt .fpu .fpx .fp2 .beq .lj {
    color: #9c9c9c;
}
.fpt .fpu .fpx .fp2 .beq .dd {
    color: #151516;
}
.fpt .ck4,
.fpt .fp3 {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 90rpx !important;
    justify-content: center;
    line-height: 1;
    margin: 0 auto;
    width: 686rpx !important;
}
.fpt .ck4.fp4,
.fpt .fp3.fp4 {
    background-color: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
    margin-top: 32rpx;
}
.fp5 .r5 {
    background-color: #fff;
    overflow: hidden;
    padding: 32rpx 32rpx 0;
    width: 100%;
}
.fp5 .r5 .adg {
    align-items: stretch;
    display: flex;
}
.fp5 .r5 .adg .fj {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 168rpx;
    margin-right: 16rpx;
    overflow: hidden;
    width: 168rpx;
}
.fp5 .r5 .adg .fj image {
    display: block;
}
.fp5 .r5 .adg .fp6 {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
}
.fp5 .r5 .adg .fp6 .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 42rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.fp5 .r5 .adg .fp6 .ep {
    color: #151515;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 1;
}
.fp5 .r5 .adg .fp6 .ep text {
    font-size: 28rpx;
    margin-right: 4rpx;
}
.fp5 .r5 .fp7 {
    align-items: center;
    display: flex;
    height: 100rpx;
    width: 100%;
}
.fp5 .r5 .fp7 .lj {
    color: #151516;
    flex-grow: 1;
    font-size: 32rpx;
    font-weight: 700;
}
.fp5 .r5 .fp7 .fp8 {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-right: 16rpx;
}
.fp5 .r5 .fp7 .fp9 {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-items: center;
}
.fp5 .r5 .fp7 .fp9 .y4 {
    text-align: center;
    width: 72rpx;
}
.fp5 .r5 .fp7 .fp9 .gp {
    box-sizing: initial;
    height: 68rpx;
    position: relative;
    width: 48rpx;
}
.fp5 .r5 .fp7 .fp9 .gp::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f648.png.slim.png');
    background-position: 0;
    background-repeat: no-repeat;
    background-size: 48rpx 44rpx;
    content: '';
    display: block;
    height: 100%;
    width: 100%;
}
.fp5 .r5 .fp7 .fp9 .gp.aan {
    padding-right: 10rpx;
}
.fp5 .r5 .fp7 .fp9 .gp.aan::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d82c.png.slim.png');
    background-position: 100%;
}
.fp5 .r5 .fp7 .fp9 .gp.aan.__disabled::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f3ef.png.slim.png');
}
.fp5 .r5 .fp7 .fp9 .gp.aar {
    padding-left: 10rpx;
}
.fp5 .r5 .fp7 .fp9 .gp.aar.__disabled::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/df37.png.slim.png');
}
.fp5 .fp_ {
    margin-top: 24rpx;
    width: 100%;
}
.fp5 .fp- {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 90rpx !important;
    justify-content: center;
    line-height: 1;
    margin: 48rpx auto 0;
    width: 686rpx !important;
}
</style>
