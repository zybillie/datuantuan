<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="backDialog" :title="showBroadcast && bubbleList.length > 0 ? '' : pageDisplayInfo.title">
                <b :bubbleList="bubbleList" v-if="showBroadcast && bubbleList.length > 0"></b>
            </el>
            <v class="gk" :style="style.attachCssVars({ isAcgTheme: subActivityType === 9, kttFontScale: kttFontScale })">
                <fz
                    :addressInfoVo="addressInfoVo"
                    @removeRelativesAddress="removeRelativesAddress"
                    @change="c4"
                    @changeMentionAddress="changeMentionAddress"
                    @changeRelativesAddress="changeRelativesAddress"
                    @chooseAddress="chooseAddress"
                    :cityDeliveryDesc="cityDeliveryDesc"
                    :expressList="expressList"
                    :expressType="expressType"
                    :gapHeightRpx="0"
                    :intraCityDeliveryCostDesc="intraCityDeliveryCostDesc"
                    :relativesAddressInfo="relativesAddressInfo"
                    :selfAddressInfo="selfAddressInfo"
                    :showAddressSelector="showAddressSelector"
                    :subActivityType="subActivityType"
                    :supportBuyForRelatives="supportBuyForRelatives"
                ></fz>
                <fv @update="dP" :realNameCardInfo="realNameCardInfo" v-if="needIdCard"></fv>
                <v class="bj5">
                    <v class="bjw" v-if="followTips">团长温馨提示：{{ followTips }}</v>
                    <v @tap.native="openFirstOrderPanel" class="bj7" v-else-if="firstOrderServicePromiseText && expressType === EXPRESS_TYPE.express">
                        <v class="left">
                            <g src="https://promotion.pddpic.com/promo/ktt/wx/2c47.png.slim.png"></g>
                            <text>首单无忧：{{ firstOrderServicePromiseText }}</text>
                        </v>
                        <g externalClass="d" src="https://promotion.pddpic.com/promo/ktt/wx/b64f.png.slim.png"></g>
                    </v>
                    <v class="bj6" v-else-if="util.getPromiseContent(promiseList, expressType)">
                        <g src="https://promotion.pddpic.com/promo/ktt/wx/2c47.png.slim.png"></g>
                        <text>团长承诺：{{ util.getPromiseContent(promiseList, expressType) }}</text>
                    </v>
                </v>
                <v class="bju" v-if="subActivityType === 9">
                    <v class="j">
                        团内昵称
                        <text>*</text>
                    </v>
                    <f3
                        customInput
                        focus
                        @blur="handleStandardBlur($event, { maxlength: 8, maxlengthMessage: '最多不能超过8个字', path: 'acgGroupNickname' })"
                        @input="L($event, { maxlength: 8, maxlengthMessage: '最多不能超过8个字', path: 'acgGroupNickname' })"
                        :data-maxlength="8"
                        data-maxlength-message="最多不能超过8个字"
                        data-path="acgGroupNickname"
                        :inputValue="acgGroupNickname"
                        inputareaClass="bjv"
                        placeholder="请输入团内昵称，将展示在排表中"
                        placeholderStyle="color:#9c9c9c"
                    ></f3>
                </v>
                <fl
                    :addressInfo="selfAddressInfo"
                    @chooseAddress="chooseAddress"
                    @customImgChange="handleCustomImgChange"
                    @inputChange="handleInput"
                    @openCustomSelectPanel="openCustomSelectPanel"
                    :displayCustomList="displayCustomList"
                    :expressType="expressType"
                    :showAddressSelector="showAddressSelector"
                ></fl>
                <f0
                    :acgExpressInfo="acgExpressInfoWithGroup.acgExpressInfo"
                    :addrName="'名称'"
                    @countBlur="handleCountBlur"
                    @countDecrease="handleCountDecrease"
                    @countIncrease="handleCountIncrease"
                    :couponInfoText="couponInfoText"
                    :displayPromotionList="displayPromotionList"
                    :displayType="displayType"
                    :goodsMap="goodsMap"
                    :groupBuyParams="groupBuyParams"
                    :isZeroSignUpActivity="isZeroSignUpActivity"
                    :mallCouponText="mallCouponText"
                    :multiDiscountText="multiDiscountText"
                    :numberSum="numberSum"
                    :orderAmountVO="orderAmountVO"
                    :orderingSkuGivingGoodsMap="orderingSkuGivingGoodsMap"
                    :relativesAddressInfo="relativesAddressInfo"
                    :relativesSkuGoodsList="relativesSkuGoodsList"
                    :shipAmountDesc="shipAmountDesc"
                    :skuGoodsList="skuGoodsList"
                    :subActivityType="subActivityType"
                    :useOrderAmountVO="useOrderAmountVO"
                    :vipInfoText="vipInfoText"
                ></f0>
                <fw @change="dv" :signUpCustomList="signUpCustomList" :signUpCustomValMap="signUpCustomValMap" v-if="signUpCustomList && signUpCustomList.length"></fw>
                <v class="am1" v-if="!pageDisplayInfo.disableRemark">
                    <text>备注</text>
                    <f3
                        adjustPosition
                        customInput
                        focus
                        @blur="handleBuyerMemoBlur"
                        @input="dS"
                        @onTap="handleBuyerMemoTap"
                        :cursorSpacing="200"
                        :inputValue="buyerMemo"
                        inputareaClass="y4"
                        placeholder="请输入您需要备注的内容"
                        placeholderStyle="color:#9c9c9c"
                    ></f3>
                </v>
                <v class="bjj" v-if="customPaymentList.length > 0 && subActivityType !== 9">
                    <f2 @change="bN" :paymentList="customPaymentList" :trackingInfo="tracking"></f2>
                </v>
                <v class="bjk">
                    <bn :checked="kttIsAgree" :isB="false" wrapStyle="padding: 24rpx"></bn>
                </v>
                <v class="bis">
                    <v class="bjx" v-if="util.hasBottomBarTip(expressType, selfAddressInfo, relativesAddressInfo, ADDRESS_INVALID_TYPE, EXPRESS_TYPE, hasLadderPriceGoods)"></v>
                    <v class="bjy" v-else-if="subActivityType === 9"></v>
                </v>
                <v :class="'ha ' + (buyerMemoFocus ? 't6' : '')">
                    <v class="bj2" v-if="subActivityType === 9">下单无需支付，后续收款方式请与团长自行沟通，商品和服务由团长独立提供并承担全部责任</v>
                    <v class="gr" v-if="util.showNoExpressTip(expressType, selfAddressInfo, ADDRESS_INVALID_TYPE, EXPRESS_TYPE) && expressType === EXPRESS_TYPE.express">
                        该商品不支持配送到当前地址
                    </v>
                    <v class="gr" v-else-if="util.showNoExpressTip(expressType, relativesAddressInfo, ADDRESS_INVALID_TYPE, EXPRESS_TYPE) && expressType === EXPRESS_TYPE.express">
                        该商品不支持配送到当前地址
                    </v>
                    <v class="gr" v-else-if="hasLadderPriceGoods">本订单含参与阶梯价优惠商品，截团后为您退还阶梯价差价</v>
                    <v class="bj3" v-else-if="showLocalLifeTips">
                        <g externalClass="aio" src="https://promotion.pddpic.com/promo/ktt/wx/a04d.png.slim.png"></g>
                        <v>下单后请及时和团长确认卡券使用时间。若未退款，卡券使用时间到后的第三天团长可提现对应资金</v>
                    </v>
                    <bn @checkboxChange="checkboxChange" :checked="kttIsAgree" :isB="false" wrapStyle="padding: 24rpx"></bn>
                    <v @tap.native="submit" class="bj4" v-if="subActivityType === 9">确认下单</v>
                    <v class="bjo az0" v-else>
                        <v class="avd az0">
                            <block v-if="(useOrderAmountVO && orderAmountVO.orderAmount) || isZeroSignUpActivity">
                                <v class="bjp">
                                    <text>实际支付：</text>
                                    <text class="di">¥</text>
                                    <text class="g5">{{ orderAmountVO.orderAmount || 0 }}</text>
                                </v>
                                <v class="bjq" v-if="orderAmountVO.couponPriceYuan > 0">
                                    <text>已优惠¥{{ orderAmountVO.couponPriceYuan }}</text>
                                </v>
                            </block>
                        </v>
                        <v
                            @tap.native="submit"
                            :class="
                                'lf ' +
                                ((needIdCard && !realNameCardInfo.cardSnapshotId) ||
                                (!isZeroSignUpActivity && (!useOrderAmountVO || !orderAmountVO.orderAmount)) ||
                                (expressType === EXPRESS_TYPE.express &&
                                    (selfAddressInfo.invalidType !== ADDRESS_INVALID_TYPE.VALID || relativesAddressInfo.invalidType !== ADDRESS_INVALID_TYPE.VALID))
                                    ? 'bjs'
                                    : '') +
                                ' az0'
                            "
                        >
                            {{ selectedPaymentInfo.payMethod === PAY_TYPES.FRIEND_PAY ? '找好友代付' : pageDisplayInfo.payBtn }}
                        </v>
                    </v>
                    <v class="bjz" v-if="orderAmountVO.couponPrice > 0">
                        <v class="gp bj0"></v>
                        <text class="j0">已优惠¥{{ orderAmountVO.couponPriceYuan }}</text>
                    </v>
                    <block v-else-if="payBtnLabelTag">
                        <v class="bjz" v-if="payBtnLabelTag.oneSkuQuantity && payBtnLabelTag.oneSkuQuantity <= 20">
                            <v class="gp bag"></v>
                            <text class="j0">最后{{ payBtnLabelTag.oneSkuQuantity }}件</text>
                        </v>
                        <v class="bjz" v-else-if="payBtnLabelTag.oneSkuQuantity > 20 && payBtnLabelTag.oneSkuQuantity <= 50">
                            <v class="gp bj1"></v>
                            <text class="j0">马上卖完</text>
                        </v>
                        <v class="bjz" v-else-if="payBtnLabelTag.closeTag">
                            <v class="gp bj1"></v>
                            <text class="j0">即将截团</text>
                        </v>
                        <v class="bjz" v-else-if="payBtnLabelTag.nhourDeliveryTag">
                            <v class="gp bj0"></v>
                            <text class="j0">{{ payBtnLabelTag.nhourDeliveryTag }}内发货</text>
                        </v>
                        <v class="bjz" v-else-if="payBtnLabelTag.orderPersonGroupTag">
                            <v class="gp bag"></v>
                            <text class="j0">{{ payBtnLabelTag.orderPersonGroupTag }}人在抢</text>
                        </v>
                    </block>
                    <t></t>
                </v>
                <t></t>
                <v @tap.native.stop.prevent="cX" class="bjt" v-if="showDisableOperateMask"></v>
            </v>
            <v :style="style.attachCssVars({ isAcgTheme: subActivityType === 9 })">
                <fx
                    :activityNo="activityNo"
                    :addressInfoVo="addressInfoVo"
                    @back="back"
                    @close="dr"
                    :cmShareData="cmShareData"
                    :createOrderRes="createOrderRes"
                    :displayType="displayType"
                    :goodsInfo="firstLadderPriceGoods"
                    :hasLadderPriceGoods="hasLadderPriceGoods"
                    :ownerUserNo="ownerUserNo"
                    :subActivityType="subActivityType"
                    :subPopExtra="subPopExtra"
                    :sucPopConfig="sucPopConfig"
                    :wheelStyle="wheelStyle"
                    v-if="paySuccessVisible"
                ></fx>
                <an id="_wxModal"></an>
            </v>
            <fr @close="closePayTimeoutPop" v-if="payTimeoutVisible"></fr>
            <fy @cancel="c2" @confirm="chooseAddress" v-if="showChangeAddress"></fy>
            <ft
                @closeOrder="closeOrderToPay"
                @goDetail="goDetailToPay"
                @reCheckout="reCheckoutToPay"
                @rePay="rePayToPay"
                :defaultAvatarList="waitToPaySaleTipMap[activityNo].avatarList"
                :endTime="waitToPayEndTime"
                :salesTip="waitToPaySaleTipMap[activityNo].salesTip"
                v-if="showWaitToPayPop"
            ></ft>
            <fs
                @close="closeCustomSelectPanel"
                @selectOptionItem="selectOptionItem"
                :curCustomIndex="curCustomIndex"
                :optionList="curOptionList"
                :show="isShowCustomSelectPanel"
                :title="displayCustomList[curCustomIndex].name"
                :value="displayCustomList[curCustomIndex].value"
                v-if="isShowCustomSelectPanel"
            ></fs>
            <f1 :ownerUserNo="ownerUserNo" v-if="showWholesalerProtocolModal"></f1>
            <fu id="riskBigAmountPanel" :totalAmountYuan="orderAmountVO.orderAmount"></fu>
            <a1 @close="hideAuthSignProtocol" @success="X" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <f4 @close="close" :firstOrderPromiseInfo="firstOrderPromiseInfo" :show="showFirstOrderPanel"></f4>
            <f5
                :backDialogType="backDialogType"
                @close="changeCheckoutBackDialog"
                :couponInfoText="couponInfoText"
                :defaultAvatarList="defaultAvatarList"
                :endTime="endTime"
                :isMulti="isMulti"
                :mallCouponText="mallCouponText"
                :multiDiscountText="multiDiscountText"
                :orderAmountVO="orderAmountVO"
                :participateCount="participateCount"
                :vipInfoText="vipInfoText"
                v-if="showCheckoutBackDialog"
            ></f5>
        </r>
    </view>
</template>

<script>
var e = require('../$/a5');
var a = require('../../c');
var t = require('../$/fy');
var i = require('../$/av');
var r = require('../$/b3');
var s = require('../$/bq');
var o = require('../$/br');
var u = require('../$/lv');
var l = require('../$/lo');
var h = require('../$/bt');
var c = require('../$/bn');
var n = require('../$/bp');
var d = require('../$/bu');
var b = require('../$/u');
var m = require('../$/ls');
var g = require('../$/lr');
var p = require('../$/y');
var k = require('../c');
(0, e.p)({
    mixins: [
        {
            data: {
                bubbleList: [],
                showBroadcast: false
            },
            loadBubble() {
                r.l.call(this, this.activityNo, {
                    bubbleScene: r.a.ORDER_CHECKOUT
                });
                this.bubbleTimer = setTimeout(() => {
                    this.setData({
                        showBroadcast: true
                    });
                }, 4000);
            },
            cancelBubbleTimer() {
                if (this.bubbleTimer) {
                    clearTimeout(this.bubbleTimer);
                }
            }
        },
        s.a,
        o.a,
        u.a,
        d.a,
        m.a,
        l.a,
        h.a,
        n.o,
        b.a,
        c.a,
        g.a,
        p.a,
        a.g0,
        k.a7,
        a.hm
    ],
    pageProperties: t.O,
    data: {
        tracking: i.t,
        buyerMemoFocus: false,
        customValue: '',
        acgGroupNickname: '',
        showFirstOrderPanel: false,
        showCheckoutBackDialog: false,
        backDialogType: 0
    },
    handleInput2(e) {
        var { value: t } = (0, a.g)(e);
        this.setData({
            customValue: t
        });
    },
    onShow() {
        if (this.hasShow) {
            this.ax();
        }
    },
    onLoad() {
        var e;
        this.initFontScale();
        this.init();
        null === (e = this.loadBubble) || void 0 === e || e.call(this);
        var { sub_activity_type: t } = this.$query;
        if (9 === Number(t)) {
            this.setData({
                subActivityType: Number(t)
            });
            (0, a.b5)((0, a.eN)(true));
        }
    },
    onUnload() {
        var e;
        this.destroy();
        null === (e = this.cancelBubbleTimer) || void 0 === e || e.call(this);
    },
    onShareAppMessage(e) {
        this.onShareOrderReport();
        return this.getShareInfo(e);
    },
    backDialog() {
        if ((this.isZeroSignUpActivity || (this.useOrderAmountVO && this.orderAmountVO.orderAmount)) && !this.hasShowBackDialog) {
            this.hasShowBackDialog = true;
            var { orderAmountVO: e = {}, skuGoodsList: t = [], goodsMap: r = {}, soldQuantityOverThreshold: s, subActivityType: o, endTime: u } = this;
            var l =
                t.filter((e) => {
                    var { goodsId: a, skuId: t, goodsNum: i } = e;
                    return !r[a].skuMap[t].isSoldOut && i;
                }).length > 1;
            var h = '';
            var c = '';
            var n = 0;
            var d = 0;
            if (e.couponPrice && e.couponPrice > 0) {
                (h = '已享受优惠，确认要放弃付款吗？'), (c = '喜欢的商品可能会被抢空哦'), (n = 1), (d = 1);
            } else {
                t.some((e) => r[e.goodsId].skuMap[e.skuId].quantity <= 50)
                    ? ((h = '确定要放弃付款吗？'), (c = (l ? '部分' : '') + '商品库存不足50，即将售罄'), (n = 2), (d = 2))
                    : u && u - Date.now() < 172800000
                    ? (d = 3)
                    : s
                    ? ((h = '确定要放弃付款吗？'), (c = '有99+位社群好友购买，推荐试试'), (n = 3))
                    : ((h = '确认要放弃付款吗？'), (c = '跟团火热进行中，请尽快支付。'), (n = 0), (d = 4));
            }
            if (d > 0) {
                return void this.setData({
                    backDialogType: d,
                    showCheckoutBackDialog: true,
                    isMulti: l
                });
            }
            if (h) {
                var b = {
                    tanchuang_id: n
                };
                this.$impr({
                    page_el_sn: i.t.backDialogImpr,
                    extParams: b
                });
                var m = '继续支付';
                if (9 === o) {
                    [
                        ['付款', '下单'],
                        ['支付', '下单']
                    ].forEach((e) => {
                        var [a, t] = e;
                        h = h.replace(a, t);
                        c = c.replace(a, t);
                        m = m.replace(a, t);
                    });
                }
                return void this.$showModal({
                    title: h,
                    content: c,
                    showCancel: true,
                    cancelText: '残忍离开',
                    confirmText: m
                }).then((e) => {
                    var { confirm: t, cancel: r } = e;
                    t
                        ? this.$click({
                              page_el_sn: i.t.backDialogConfirm,
                              extParams: b
                          })
                        : r &&
                          (this.$click({
                              page_el_sn: i.t.backDialogCancel,
                              extParams: b
                          }),
                          (0, a.dy)());
                });
            }
        }
        (0, a.dy)();
    },
    handleBuyerMemoTap() {
        this.setData({
            buyerMemoFocus: true
        });
    },
    handleBuyerMemoBlur() {
        this.setData({
            buyerMemoFocus: false
        });
    },
    openFirstOrderPanel() {
        this.setData({
            showFirstOrderPanel: true
        });
    },
    close() {
        this.setData({
            showFirstOrderPanel: false
        });
    },
    changeCheckoutBackDialog() {
        this.setData({
            showCheckoutBackDialog: !this.showCheckoutBackDialog
        });
    }
});
</script>
<style>
v,
view {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
.bju {
    align-items: center;
    background: #fff;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 1;
    margin-bottom: 16rpx;
    padding: 0 32rpx;
}
.bju text {
    color: #fa5151;
}
.bju .bjv {
    align-items: center;
    color: #58595b;
    display: flex;
    height: 80rpx;
    margin-left: 32rpx;
    width: 500rpx;
}
.bjw {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 1.5;
    overflow: hidden;
    padding: 18rpx 32rpx;
}
.bis {
    padding-top: 138rpx;
    width: 100%;
}
.bis .bjx {
    height: 70rpx;
    width: 100%;
}
.bis .bjy {
    height: 98rpx;
    width: 100%;
}
.am1 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: calc(100rpx * var(--ktt-font-scale, 1));
    justify-content: flex-start;
    padding-left: 30rpx;
    width: 100%;
}
.am1,
.am1 text {
    line-height: calc(100rpx * var(--ktt-font-scale, 1));
}
.am1 text {
    color: #151516;
}
.am1 .y4,
.am1 text {
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
}
.am1 .y4 {
    color: #58595b;
    line-height: calc(50rpx * var(--ktt-font-scale, 1));
    margin-left: 30rpx;
    width: 548rpx;
}
.bjj {
    margin-top: 16rpx;
}
.bjk {
    opacity: 0;
    pointer-events: none;
}
.ha {
    background: #fff;
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 90;
}
.ha.t6 {
    display: none;
}
.ha .bjz {
    align-items: center;
    background: #ffef85;
    border-radius: 0 20rpx 20rpx 0;
    display: flex;
    height: 40rpx;
    position: absolute;
    right: 24rpx;
    top: -12rpx;
    z-index: 9;
}
.ha .bjz .j0 {
    color: #ff6722;
    font-family: PingFangSC-Medium;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    padding-left: 4rpx;
    padding-right: 8rpx;
}
.ha .bjz .gp {
    height: 40rpx;
    left: -36rpx;
    position: absolute;
    top: 0;
    width: 40rpx;
    z-index: 2;
}
.ha .bjz .gp.bj0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c54a.png.slim.png');
}
.ha .bjz .gp.bag,
.ha .bjz .gp.bj0 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 40rpx;
}
.ha .bjz .gp.bag {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/511a.png.slim.png');
}
.ha .bjz .gp.bj1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cf8b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 40rpx;
}
.ha .gr {
    height: 58rpx;
    line-height: 58rpx;
    padding-left: 32rpx;
}
.ha .bj2,
.ha .gr {
    background-color: rgba(255, 243, 206, 0.98);
    color: #ff6722;
    font-size: 26rpx;
    font-weight: 400;
}
.ha .bj2 {
    line-height: 1.5;
    padding: 16rpx 24rpx;
}
.ha .bj3 {
    align-items: flex-start;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 32rpx;
}
.ha .bj3 .aio {
    flex-shrink: 0;
    height: 34rpx;
    margin-right: 4rpx;
    width: 34rpx;
}
.ha .bjo {
    align-items: center;
    display: flex;
    font-size: 20rpx;
    justify-content: space-between;
    line-height: 1;
    margin: 12rpx 24rpx 12rpx 32rpx;
}
.ha .bjo.az0 {
    margin: 0;
}
.ha .bjo .avd.az0 {
    margin: 12rpx 0 12rpx 32rpx;
}
.ha .bjo .avd {
    align-items: flex-start;
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
    font-weight: 400;
    justify-content: center;
}
.ha .bjo .avd .bjp {
    align-items: baseline;
    color: #151516;
    display: flex;
    font-family: ktt-number;
    font-size: 28rpx;
}
.ha .bjo .avd .bjp .di {
    color: #ff6722;
    font-size: 34rpx;
    text-indent: -8rpx;
}
.ha .bjo .avd .bjp .g5 {
    color: #ff6722;
    font-size: 44rpx;
}
.ha .bjo .avd .bjq {
    color: #58595b;
    font-size: 22rpx;
    line-height: 22rpx;
    margin-top: 8rpx;
}
.ha .bjo .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 45px;
    color: #fff;
    font-size: 34rpx;
    font-weight: 500;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 234rpx;
}
.ha .bjo .lf.bjs {
    opacity: 0.5;
}
.ha .bjo .lf.az0 {
    border-radius: 0rpx;
    height: 108rpx;
    line-height: 108rpx;
    width: 292rpx;
}
.bjt {
    background-color: initial;
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    z-index: 91;
}
.bj4 {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-left: auto;
    margin-right: auto;
    margin-top: 20rpx;
    text-align: center;
    width: 702rpx;
}
.bj5 {
    margin-bottom: 16rpx;
}
.bj6 {
    align-items: center;
    background-color: #fff9e4;
    display: flex;
    height: 70rpx;
    padding-left: 30rpx;
    padding-right: 24rpx;
}
.bj6 image {
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.bj6 text {
    color: #ff6722;
    font-size: 26rpx;
}
.bj6 .d {
    height: 26rpx;
    width: 26rpx;
}
.bj7 {
    background-color: #fff9e4;
    height: 70rpx;
    justify-content: space-between;
    padding-left: 30rpx;
    padding-right: 24rpx;
}
.bj7,
.bj7 .left {
    align-items: center;
    display: flex;
}
.bj7 .left image {
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.bj7 .left text {
    color: #ff6722;
    font-size: 26rpx;
    max-width: 628rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bj7 .d {
    height: 26rpx;
    width: 26rpx;
}
</style>
