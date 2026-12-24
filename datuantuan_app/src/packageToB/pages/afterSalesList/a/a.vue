<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="orderStatus" v-if="false">
            <v class="h17">
                <b4 pureText :content="item.supplyAndPurchaseStatus">
                    <c0 :status="item.aggregateStatus"></c0>
                </b4>
            </v>
        </block>
        <v class="h1r">
            <e useNew @tap.native="UR" :log="tracking.afterSalesCardImpr">
                <v class="h1s" v-if="item.displayType === DISPLAY_TYPE.localLifeServer">
                    <v class="left">
                        <v class="fqc">
                            <j externalClass="g3" mode="aspectFill" :src="item.avatar"></j>
                        </v>
                        <v class="g4">{{ item.nickName }}</v>
                        <v class="c2f" v-if="item.helpSellNickName">
                            (
                            <v class="e7_">{{ item.helpSellNickName }}</v>
                            的帮卖订单)
                        </v>
                        <v class="hx9" v-if="item.userNo">
                            <g @tap.native.stop.prevent="n7" externalClass="e5" :src="imgUtil.getCDNImgURL('wx/130b')"></g>
                        </v>
                    </v>
                    <v class="awm">
                        <!-- parse <template is="orderStatus" :data="{item:item}"></template> -->
                        <block name="orderStatus">
                            <v class="h17">
                                <b4 pureText :content="item.supplyAndPurchaseStatus">
                                    <c0 :status="item.aggregateStatus"></c0>
                                </b4>
                            </v>
                        </block>
                    </v>
                </v>
                <block v-else>
                    <v class="fo">
                        <v class="awl">
                            <v class="h1t">跟团号：</v>
                            <v class="h1u">{{ item.participateNo }}</v>
                            <v class="c2f" v-if="item.helpSellNickName">
                                (
                                <v class="e7_">{{ item.helpSellNickName }}</v>
                                的帮卖订单)
                            </v>
                        </v>
                        <v class="awm">
                            <!-- parse <template is="orderStatus" :data="{item:item}"></template> -->
                            <block name="orderStatus" v-if="false">
                                <v class="h17">
                                    <b4 pureText :content="item.supplyAndPurchaseStatus">
                                        <c0 :status="item.aggregateStatus"></c0>
                                    </b4>
                                </v>
                            </block>
                        </v>
                    </v>
                    <v class="fjl">
                        <v class="fqc">
                            <j externalClass="g3" mode="aspectFill" :src="item.avatar"></j>
                        </v>
                        <v class="fpf">{{ item.nickName }}</v>
                        <v class="h1v" v-if="vipTagUrl">
                            <g externalClass="ado" :src="vipTagUrl"></g>
                        </v>
                        <v class="hx9" v-if="item.userNo">
                            <g @tap.native.stop.prevent="n7" externalClass="e5" :src="imgUtil.getCDNImgURL('wx/130b')"></g>
                        </v>
                    </v>
                    <v @tap.native.stop.prevent="n8" class="ef" v-if="isAll">
                        <v class="h1q" v-if="item.starInfo && item.starInfo.isStar"></v>
                        <v class="ek">{{ item.activityTitle }}</v>
                        <v class="h1w">
                            查看
                            <v class="ev"></v>
                        </v>
                    </v>
                    <v class="fl">
                        <v class="h9"></v>
                    </v>
                </block>
                <v class="h1x">
                    <v class="h1z" v-if="applyInfo.subExtensions.length">
                        <v class="f1p" v-for="(subItem, index) in applyInfo.subExtensions" :key="index">
                            <v class="f1q">
                                <v class="h1q" v-if="item.starInfo && item.starInfo.isStar && !isAll && index === 0"></v>
                                {{ subItem.goodsName }}
                            </v>

                            <v class="f1r" v-if="item.subActivityType === 9">取消{{ subItem.acgCancelNumber }}件</v>

                            <v class="f1r" v-else>退款￥{{ subItem.refundAmountStr }}</v>
                        </v>
                    </v>
                    <v class="h10">
                        <v class="hsx">申请时间：{{ applyInfo.applyTimeStr }}</v>
                        <v class="f-5" v-if="item.subActivityType !== 9">
                            <text class="g5">{{ applyInfo.refundAmountStr }}</text>
                        </v>
                    </v>
                    <v class="alo">下单时间：{{ item.payTimeStr }}</v>
                </v>
                <v class="gdb">
                    <v class="h11">
                        <text class="h12">申请原因：</text>
                        <text>{{ applyInfo.reason }}</text>
                    </v>
                </v>
            </e>
            <v class="h13" v-if="item.displayType !== DISPLAY_TYPE.localLifeServer">
                <wx @showRemarkDialog="showRemarkDialog" :canEditRemark="operationControl.canEditRemark" :item="item"></wx>
            </v>
            <v class="f2x">
                <v class="h14">
                    <ul @end="iK" externalClass="gr0" :parentOrderSn="item.parentOrderSn" :starInfo="item.starInfo" v-if="item.starInfo && item.starInfo.showChatEntrance"></ul>
                    <v @tap.native.stop.prevent="UO" class="btn">
                        <v class="a1u">订单详情</v>
                    </v>
                    <v @tap.native.stop.prevent="handleAfterSales" class="btn h15" v-if="operationControl.handleAfterSales">
                        <v class="a1u">处理售后</v>
                        <v class="hea" v-if="operationControl.refundDescInteractive && orderDescText"></v>
                    </v>
                    <v @tap.native.stop.prevent="UQ" class="btn" v-else>
                        <e useNew :log="tracking.afterSaleDetailBtn" observerClass="a1u">售后详情</e>
                        <v class="hea" v-if="operationControl.refundDescInteractive && orderDescText"></v>
                    </v>
                </v>
                <v @tap.native.stop.prevent="oq" :class="'hd- ' + (operationControl.handleAfterSales ? 'lz' : '')" v-if="orderDescText">
                    <e useNew :log="tracking.afterSaleDesc" observerClass="h16">
                        <text>{{ orderDescText }}</text>
                        <v class="am8" v-if="operationControl.refundDescInteractive"></v>
                    </e>
                </v>
            </v>
        </v>
        <ct
            @close="hideRemarkDialog"
            @submit="submitRemark"
            :businessRemarkMediaList="item.businessRemarkMediaList"
            :canEditPrivateRemark="operationControl.canEditPrivateRemark"
            :isModify="!!item.businessNote"
            :isSelectPrivateRemark="isSelectPrivateRemark"
            :privateRemark="item.secretRemark"
            :remark="item.businessNote"
            v-if="remarkDialogVisible"
        ></ct>
    </view>
</template>

<script>
import b4 from '../../../../e/p/a';
import j from '../../../../e/b6/b';
import __wtu_imp_e from '../../../../e/b1/b';
import c0 from '../../../../e/c0/a';
import wx from './b/a';
import ct from '../../../../mainAsy/a/b8';
import ul from '../../../a/i/a';
import g from '../../../../e/bz/d';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
var a = {
    afterSalesCardImpr: 5407037,
    afterSaleCardClick: 8527638,
    dealWithAfterSales: 5407045,
    afterSaleDetailBtn: 8527635,
    moreOperateBtn: 5407044,
    afterSaleDesc: 8527639
};
(0, e.p)({
    b: [e.d1],
    p: {
        isAll: Boolean,
        item: [
            3,
            {},
            function () {
                if (this.hasAttached) {
                    this.update();
                }
            }
        ],
        isSiteCommission: [2, false],
        index: [1, 0]
    },
    hasAttached: false,
    d: {
        DISPLAY_TYPE: e.bG,
        orderDescText: '',
        btnList: [],
        tracking: a
    },
    lifetimes: {
        attached() {
            this.hasAttached = true;
            this.update();
        }
    },
    m: {
        update() {
            var t;
            this.UN();
            this.UM();
            null === (t = this.eo) || void 0 === t || t.call(this);
            this.UL();
        },
        UL() {
            var { item: t } = this;
            this.s({
                orderDescText: e.jl[t.afterSalesStatus]
            });
        },
        UM() {
            var { item: a } = this;
            if (a.applyExtension) {
                var i = t({}, a.applyExtension);
                i.refundAmountStr = e.N.price(i.refundAmount, 100);
                i.subExtensions = (i.subExtensions || []).map(
                    (t) => ((t.refundAmountStr = e.N.price(t.refundGoodsAmount, 100)), (t.goodsName = t.goodsName + (t.spec ? '(' + t.spec + ')' : '')), t)
                );
                if (i.refundShippingAmount) {
                    var s = e.N.price(i.refundShippingAmount, 100);
                    i.subExtensions.push({
                        goodsName: '运费',
                        refundAmountStr: s
                    });
                }
                var r = t(
                    t({}, i),
                    {},
                    {
                        applyTimeStr: e.N.formatTime(a.applyTime / 1000, 'YYYY/M/d hh:mm:ss')
                    }
                );
                this.s({
                    applyInfo: r
                });
            }
        },
        UN() {
            var { item: t } = this;
            var a = (0, e.h4)(null == t ? void 0 : t.vipLevel);
            this.s({
                vipTagUrl: a ? (0, e.u)(a) : ''
            });
        },
        n7() {
            var { item: t } = this;
            var { userNo: a } = t;
            (0, e.Y)({
                toUserNo: a
            });
        },
        n8() {
            var { activityNo: t } = this.item;
            (0, e.bK)(t);
        },
        UO() {
            var { item: t } = this;
            this.$click({
                page_el_sn: a.moreOperateBtn
            });
            (0, e.O)({
                url: e.L.orderDetailB,
                params: {
                    order_sn: t.parentOrderSn
                }
            });
            this.US();
        },
        UP() {
            var { item: t } = this;
            (0, e.O)({
                url: e.L.orderAfterSales,
                params: {
                    order_sn: t.parentOrderSn,
                    is_b: 1
                }
            });
            this.US();
        },
        handleAfterSales() {
            this.$click({
                page_el_sn: a.dealWithAfterSales
            });
            this.UP();
        },
        UQ() {
            this.$click({
                page_el_sn: a.afterSaleDetailBtn
            });
            this.UP();
        },
        UR() {
            this.$click({
                page_el_sn: a.afterSaleCardClick
            });
            this.UP();
        },
        oq() {
            this.$click({
                page_el_sn: a.afterSaleDesc
            });
            var { operationControl: t } = this;
            if (t.refundDescInteractive) {
                this.UP();
            }
        },
        US() {
            if (this.$addNextShowCallback) {
                this.$addNextShowCallback(() => {
                    this.UT();
                });
            }
        },
        UT() {
            var that = this;
            var { item: i } = this;
            this.$baseRequest(
                t(
                    t({}, e.fj),
                    {},
                    {
                        noErrorToast: true,
                        data: {
                            parentOrderSn: i.parentOrderSn,
                            afterSalesBizSn: i.parentOrderSn
                        }
                    }
                )
            )
                .then(function (t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var e = t.result;
                    if (e && !e.displayable) {
                        that.t('remove', {
                            item: i
                        });
                    }
                })
                .catch(e.e);
        },
        iK() {
            this.updateListItemWithData({
                starInfo: t(
                    t({}, this.item.starInfo),
                    {},
                    {
                        chatEntranceCountDown: 0
                    }
                )
            });
        }
    }
});
</script>
<style>
.h1q {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ad8b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 28rpx;
    margin-right: 8rpx;
    width: 80rpx;
}
.h1r {
    background: #fff;
    border-radius: 16rpx;
    min-height: 200px;
}
.h1r .h1s {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 102rpx;
    justify-content: space-between;
    padding: 0 24rpx;
    position: relative;
    white-space: nowrap;
}
.h1r .h1s,
.h1r .h1s .left {
    align-items: center;
    display: flex;
    overflow: hidden;
}
.h1r .h1s .left {
    margin-right: 74rpx;
}
.h1r .h1s .left .fqc {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 56rpx;
    overflow: hidden;
    width: 56rpx;
}
.h1r .h1s .left .fqc .g3 {
    height: 100%;
    width: 100%;
}
.h1r .h1s .left .g4 {
    color: #151516;
    font-size: 28rpx;
    margin-left: 16rpx;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .h1s .left .c2f {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    margin-left: 12rpx;
    overflow: hidden;
    white-space: nowrap;
}
.h1r .h1s .left .c2f .e7_ {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .h1s .left .hx9 {
    flex-shrink: 0;
    height: 44rpx;
    margin-left: 12rpx;
    width: 44rpx;
}
.h1r .h1s .left .hx9 .e5 {
    height: 100%;
    width: 100%;
}
.h1r .h1s .awm {
    flex-shrink: 0;
}
.h1r .fo {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    height: 108rpx;
    justify-content: space-between;
    padding: 0 24rpx;
    white-space: nowrap;
}
.h1r .fo,
.h1r .fo .awl {
    align-items: center;
    display: flex;
}
.h1r .fo .awl {
    color: #9c9c9c;
    overflow: hidden;
}
.h1r .fo .awl .h1t {
    color: #151516;
    font-weight: 700;
}
.h1r .fo .awl .h1u {
    color: #ff6722;
    font-family: ktt-number;
    font-weight: 400;
    margin-right: 6rpx;
}
.h1r .fo .awl .c2f {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    overflow: hidden;
    white-space: nowrap;
}
.h1r .fo .awl .e7_ {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .fo .awm {
    flex-shrink: 0;
    margin-left: 12rpx;
}
.h1r .fjl {
    align-items: center;
    display: flex;
    overflow: hidden;
    padding: 24rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .fjl .fqc {
    border-radius: 8rpx;
    flex-shrink: 0;
    margin-right: 12rpx;
    overflow: hidden;
}
.h1r .fjl .fqc,
.h1r .fjl .fqc .g3 {
    height: 64rpx;
    width: 64rpx;
}
.h1r .fjl .fpf {
    color: #151516;
    font-size: 32rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .fjl .fpf,
.h1r .fjl .h1v {
    margin-right: 12rpx;
    overflow: hidden;
}
.h1r .fjl .h1v {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 28rpx;
    width: 56rpx;
}
.h1r .fjl .h1v .ado {
    display: block;
    height: 28rpx;
    width: 56rpx;
}
.h1r .fjl .hx9 {
    flex-shrink: 0;
}
.h1r .fjl .hx9,
.h1r .fjl .hx9 .e5 {
    height: 44rpx;
    width: 44rpx;
}
.h1r .ef {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    justify-content: space-between;
    padding: 0 24rpx 28rpx;
}
.h1r .ef,
.h1r .ef .ek {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .ef .ek {
    color: #151519;
    flex-grow: 1;
}
.h1r .ef .h1w {
    align-items: center;
    color: #9c9c9c;
    display: flex;
}
.h1r .ef .h1w .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 26rpx;
    width: 26rpx;
}
.h1r .fl {
    padding-left: 24rpx;
}
.h1r .fl .h9 {
    border-bottom: 1px solid #f7f7f7;
    width: 100%;
}
.h1r .h1x {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    padding: 28rpx 24rpx 32rpx;
}
.h1r .h1x .h1z {
    line-height: 40rpx;
}
.h1r .h1x .h1z .f1p {
    display: flex;
    margin-bottom: 24rpx;
}
.h1r .h1x .h1z .f1p:last-child {
    margin-bottom: 0;
}
.h1r .h1x .h1z .f1p .f1q {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    flex-grow: 1;
    max-height: 80rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.h1r .h1x .h1z .f1p .f1q .h1q {
    display: inline-block;
    margin-top: 6rpx;
    vertical-align: top;
}
.h1r .h1x .h1z .f1p .f1r {
    flex-shrink: 0;
    margin-left: 50rpx;
}
.h1r .h1x .h10 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 40rpx;
}
.h1r .h1x .h10 .hsx {
    color: #9c9c9c;
    font-size: 24rpx;
}
.h1r .h1x .h10 .g5 {
    font-weight: 700;
}
.h1r .h1x .alo {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 14rpx;
}
.h1r .gdb {
    font-size: 28rpx;
    padding: 0 24rpx;
}
.h1r .gdb .h11 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    height: 92rpx;
    overflow: hidden;
    padding: 0 24rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h1r .gdb .h11 .h12 {
    color: #58595b;
}
.h1r .h13 {
    margin-top: 24rpx;
    padding: 0 24rpx;
}
.h1r .f2x {
    font-size: 28rpx;
    line-height: 1;
    padding: 32rpx 24rpx;
}
.h1r .f2x .h14 {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.h1r .f2x .btn {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    position: relative;
}
.h1r .f2x .btn .a1u {
    align-items: center;
    display: flex;
    height: 60rpx;
    overflow: hidden;
    padding: 0 16rpx;
}
.h1r .f2x .btn .hea {
    border-bottom: 14rpx solid #f7f7f7;
    border-left: 14rpx solid transparent;
    border-right: 14rpx solid transparent;
    bottom: -20rpx;
    height: 0;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 0;
}
.h1r .f2x .btn:not(:last-child) {
    margin-right: 16rpx;
}
.h1r .f2x .btn.h15 {
    background: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
}
.h1r .f2x .gr0 {
    margin-right: 16rpx;
}
.h1r .hd- {
    background: #f7f7f7;
    border-radius: 10rpx;
    color: #585950;
    font-size: 24rpx;
    margin-top: 18rpx;
    position: relative;
    word-break: break-all;
}
.h1r .hd- .h16 {
    align-items: center;
    display: flex;
    height: 60rpx;
    justify-content: space-between;
    overflow: hidden;
    padding: 0 24rpx;
}
.h1r .hd- .am8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 22rpx;
    width: 22rpx;
}
.h1r .hd-.lz {
    color: #ff6722;
}
.h1r .hd-.lz .am8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/34b9.png.slim.png');
}
.h17 {
    position: relative;
}
@import '@/packageToB/pages/afterSalesList/a/a.css';
</style>
