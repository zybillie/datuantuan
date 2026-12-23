<template>
    <view>
        <r style="display: contents">
            <el usePlace title="创建优惠券"></el>
            <v class="c1_">
                <v class="tab-wrap">
                    <v
                        @tap.native="handleChangeTab($event, { type: item.type })"
                        :class="'tab-item ' + (eventType === item.type ? 'a0l' : '')"
                        :data-type="item.type"
                        v-for="(item, index) in TAB_LIST"
                        :key="index"
                    >
                        {{ item.name }}
                    </v>
                </v>
                <v class="item" v-if="eventType === INPUT_COUPON_TYPE.normal">
                    <v class="dl">单个金额(元)</v>
                    <input
                        @blur="handleAmountBlur"
                        @input="handleChangeValue"
                        class="ash ctk"
                        data-type="couponAmount"
                        placeholder="请输入金额"
                        placeholderClass="c"
                        type="digit"
                        :value="couponAmount"
                    />
                </v>
                <v class="item item-wrap" v-else>
                    <v class="dl">单个金额(元)</v>
                    <v class="ah4">
                        <v class="gn">满</v>
                        <input
                            @blur="handleThresholdBlur"
                            @input="handleChangeValue"
                            class="ash ctk"
                            data-type="couponThreshold"
                            placeholder="请输入"
                            placeholderClass="c"
                            type="digit"
                            :value="couponThreshold"
                        />
                        <v class="gn">元</v>
                    </v>
                    <v class="ah4">
                        <v class="gn">减</v>
                        <input
                            @blur="handleAmountBlur"
                            @input="handleChangeValue"
                            class="ash ctk"
                            data-type="couponAmount"
                            placeholder="请输入"
                            placeholderClass="c"
                            type="digit"
                            :value="couponAmount"
                        />
                        <v class="gn">元</v>
                    </v>
                </v>
                <v class="item">
                    <v class="dl">有效期(天)</v>
                    <input
                        @blur="hanldePeriodBlur"
                        @input="handleChangeValue"
                        class="ash"
                        data-type="couponPeriod"
                        placeholder="请输入天数(领取后开始算)"
                        placeholderClass="c"
                        type="number"
                        :value="couponPeriod"
                    />
                </v>
                <v class="item">
                    <v class="dl">券库存(张)</v>
                    <input
                        @blur="handleNumBlur"
                        @input="handleChangeValue"
                        class="ash"
                        data-type="couponNum"
                        placeholder="请输入数量"
                        placeholderClass="c"
                        type="number"
                        :value="couponNum"
                    />
                </v>
                <!-- parse <include src="../../a/d/a.wxml"></include> -->
                <block>
                    <v class="ctl">
                        <v class="item">
                            <v class="dl">适用范围</v>
                            <v @tap.native="handleChangeRange($event, { option: 'all' })" class="ctm" data-option="all">
                                <m :select="couponRange === COUPON_RANGE.ALL"></m>
                                <v class="bw_">全部团购可用</v>
                            </v>
                            <v @tap.native="handleChangeRange($event, { option: 'part' })" class="ctn" data-option="part">
                                <m :select="couponRange === COUPON_RANGE.PART"></m>
                                <v class="bw_">指定团购可用</v>
                            </v>
                        </v>
                        <v class="item" v-if="couponRange === COUPON_RANGE.PART">
                            <v class="dl">适用团购</v>
                            <v @tap.native="handleSelectActivity" class="cto">
                                <v class="h7" v-if="couponActivity">{{ couponActivity.activityTitle }}</v>
                                <block v-else>请选择团购</block>
                            </v>
                        </v>
                    </v>
                </block>
                <v class="c1-">
                    <v class="ck9">说明:</v>
                    <v class="cni">
                        <v class="ly"></v>
                        <v>超值优惠券成本由团长自行承担；</v>
                    </v>
                    <v class="cni">
                        <v class="ly"></v>
                        <v>收到领券链接的用户均可领取优惠券；</v>
                    </v>
                    <v class="cni">
                        <v class="ly"></v>
                        <v>默认每个券批次每个团员只能领取一张。</v>
                    </v>
                </v>
                <v class="s-">
                    <v @tap.native="handleSubmit" class="btn">立即创建</v>
                    <t></t>
                </v>
            </v>
            <an id="_wxModal"></an>
            <ca @cancel="handleContinue" @confirm="aQ" v-if="showCouponControlModal"></ca>
            <c @close="handleCloseShareModal" closeType="inner" exClsBgClass="c2a" v-if="showShareModal">
                <v class="buq">
                    <v class="t">创建成功，快分享给团员吧</v>
                    <v class="jn">
                        <v class="akf">
                            <v :class="'akg ' + (couponAmount.length > 2 ? 'c2b' : '')">
                                <text>¥</text>
                                {{ couponAmount }}
                            </v>
                            <v class="ko">
                                <block v-if="eventType === INPUT_COUPON_TYPE.normal">无门槛</block>
                                <block v-else>满{{ couponThreshold }}可用</block>
                            </v>
                        </v>
                        <v class="akm">
                            <v class="jq">{{ couponRange === COUPON_RANGE.ALL ? '团长所有团可用' : '指定团购可用' }}</v>
                            <v class="c2c">领取后{{ couponPeriod }}天内有效</v>
                        </v>
                    </v>
                    <v @tap.native="handleShare" class="btn b-">立即分享</v>
                </v>
            </c>
            <eu canShowShortLink @close="u" :preLoad="false" :shareParams="$shareInfoPosterMap[SERVER_SHARE_SCENE.INPUT_COUPON]" :show="$shareConfig.show"></eu>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var o = require('../../$/a5');
var n = require('../../c');
var r = require('../../$/g');
var u = [
    {
        type: n.ak.normal,
        name: '无门槛券'
    },
    {
        type: n.ak.reduce,
        name: '满减券'
    }
];
(0, o.p)({
    pageProperties: n.al,
    mixins: [r.a, t.gZ, n.am, n.an],
    data: {
        eventType: n.ak.normal,
        TAB_LIST: u,
        couponAmount: '',
        couponThreshold: '',
        couponPeriod: '',
        couponNum: '',
        INPUT_COUPON_TYPE: n.ak,
        $gray: {
            inputCouponAmount: {
                packetMinAmount: 1,
                packetMaxAmount: 5000,
                maxCouponPeriod: 30,
                maxCouponNum: 1000
            },
            dcRedPacket: false
        },
        freqShowStore: {
            couponControlModal: false
        },
        showShareModal: false,
        eventNo: ''
    },
    onLoad() {
        var { is_create_new: e } = this.$query;
        this.isCreateNew = !!e;
        (0, t.g2)();
    },
    checkInValid() {
        var { couponRange: e, couponActivity: a, COUPON_RANGE: t } = this;
        return e !== t.PART || a
            ? !(this.validateAmount() && this.validateThreshold() && this.validatePeriod() && this.validateNum())
            : (this.$showToast({
                  title: '请至少选择一个团购'
              }),
              true);
    },
    handleSubmit: (0, t._)(function () {
        var that = this;
        var { couponAmount: o, couponRange: r, couponActivity: u, couponThreshold: i, couponPeriod: d, couponNum: h, eventType: l, COUPON_RANGE: s } = that;
        if (!that.checkInValid()) {
            var c = l === n.ak.reduce && !that.noNeedCheckRate;
            return (0, t.f)(
                c && that.aP(i, o),
                function (p) {
                    if (!c || p) {
                        return (0, t.f)(
                            that.$showModal({
                                title: '确认创建优惠券吗？',
                                content: '收到领券链接的用户均可领取一张优惠券，券成本由团长承担',
                                cancelText: '再想想',
                                confirmText: '确认'
                            }),
                            function (c) {
                                if (c.confirm) {
                                    var p = {};
                                    if (l === n.ak.reduce) {
                                        p.coupon_threshold = Math.round(100 * parseFloat(i)) || 0;
                                    }
                                    if (r === s.PART) {
                                        Object.assign(p, {
                                            activity_no: u.activityNo
                                        });
                                    }
                                    return (0, t.f)(
                                        that
                                            .$baseRequest(
                                                a(
                                                    a({}, n.ao),
                                                    {},
                                                    {
                                                        data: a(
                                                            {
                                                                event_type: l,
                                                                coupon_amount: Math.round(100 * parseFloat(o)) || 0,
                                                                coupon_period: parseFloat(d) || 0,
                                                                coupon_num: parseFloat(h) || 0
                                                            },
                                                            p
                                                        )
                                                    }
                                                )
                                            )
                                            .catch(t.e),
                                        function (a) {
                                            var { result: t } = a || {};
                                            if (t && t.eventNo) {
                                                that.setData({
                                                    showShareModal: true,
                                                    eventNo: t.eventNo
                                                });
                                            }
                                        }
                                    );
                                }
                            }
                        );
                    }
                },
                !c
            );
        }
    }),
    handleContinue: (0, t._)(function () {
        var that = this;
        that.noNeedCheckRate = true;
        return (0, t.f)(that.handleSubmit(), function () {
            that.noNeedCheckRate = false;
        });
    }),
    handleChangeTab(e) {
        var { type: a } = (0, t.g)(e);
        this.setData({
            eventType: a
        });
    },
    handleValidate(e) {
        var a = e.validate();
        return (
            !a ||
            (this.$showToast({
                title: a
            }),
            false)
        );
    },
    validateAmount() {
        var { couponThreshold: e, $gray: a, eventType: o, couponAmount: r } = this;
        var { packetMinAmount: u, packetMaxAmount: i } = a.inputCouponAmount;
        var d = new t.bN();
        var h = t.N.price(u, 100);
        var l = t.N.price(i, 100);
        d.add('required', r, '请输入优惠券面额');
        d.add('shouldBePrice', r, '请输入正确的优惠券面额');
        d.add('minValue', r, u / 100, '优惠券面额不能低于' + h + '元');
        d.add('maxValue', r, i / 100, '优惠券面额不能高于' + l + '元');
        if (o === n.ak.reduce && parseFloat(e) >= 0) {
            d.add('maxValue', parseFloat(r), parseFloat(e), '优惠券金额不能大于用券使用门槛');
        }
        return this.handleValidate(d);
    },
    validateThreshold() {
        var { couponAmount: e, eventType: a, couponThreshold: o } = this;
        var r = new t.bN();
        if (a === n.ak.reduce) {
            r.add('required', o, '请输入优惠券使用门槛');
            r.add('shouldBePrice', o, '请输入正确的优惠券使用门槛');
            r.add('maxValue', parseFloat(e) || 0, parseFloat(o), '优惠券金额不能大于用券使用门槛');
        }
        return this.handleValidate(r);
    },
    validatePeriod() {
        var {
            couponPeriod: e,
            $gray: {
                inputCouponAmount: { maxCouponPeriod: a }
            }
        } = this;
        var o = new t.bN();
        o.add('required', e, '请输入优惠券有效期');
        o.add('onlyPositiveNumber', e, '请输入正确的优惠券有效期');
        o.add('maxValue', e, a, '优惠券有效期不能超过' + a + '天');
        return this.handleValidate(o);
    },
    validateNum() {
        var {
            couponNum: e,
            $gray: {
                inputCouponAmount: { maxCouponNum: a }
            }
        } = this;
        var o = new t.bN();
        o.add('required', e, '请输入优惠券库存');
        o.add('onlyPositiveNumber', e, '请输入正确的优惠券库存');
        o.add('maxValue', e, a, '优惠券最大库存不能超过' + a + '张');
        return this.handleValidate(o);
    },
    handleChangeValue(a) {
        var { value: o, type: n } = (0, t.g)(a);
        this.setData(e({}, n, o));
    },
    handleAmountBlur(e) {
        var { value: a } = (0, t.g)(e);
        this.setData({
            couponAmount: a
        });
        this.validateAmount();
    },
    handleThresholdBlur(e) {
        var { value: a } = (0, t.g)(e);
        this.setData({
            couponThreshold: a
        });
        this.validateThreshold();
    },
    hanldePeriodBlur(e) {
        var { value: a } = (0, t.g)(e);
        this.setData({
            couponPeriod: a
        });
        this.validatePeriod();
    },
    handleNumBlur(e) {
        var { value: a } = (0, t.g)(e);
        this.setData({
            couponNum: a
        });
        this.validateNum();
    },
    handleCloseShareModal() {
        this.setData({
            showShareModal: false
        });
        this.isCreateNew
            ? (0, t.dy)()
            : (0, t.dz)({
                  url: t.L.inputCoupon,
                  params: {
                      is_first: 1
                  }
              });
    },
    handleShare: (0, t._)(function () {
        var { eventNo: e, couponPeriod: a, couponRange: o, COUPON_RANGE: n, couponActivity: r } = this;
        this._handleShare({
            period: a,
            eventNo: e,
            activityNo: o === n.PART ? r.activityNo : ''
        });
        return (0, t.f)();
    })
});
</script>
<style>
.bw_ {
    margin-left: 8rpx;
}
.item {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    padding-left: 32rpx;
}
.item.item-wrap {
    height: 114rpx;
}
.item .dl {
    line-height: 1;
    width: 210rpx;
}
.item .ash,
.item .dl {
    color: #151516;
    font-size: 30rpx;
}
.item .ash {
    height: 96rpx;
    line-height: 96rpx;
    max-width: 480rpx;
}
.item .ash.ctk {
    color: #ff6722;
}
.item .c {
    color: #9c9c9c;
}
.item .ah4 {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 66rpx;
    margin-right: 16rpx;
    padding: 0 16rpx;
}
.item .ah4 .ash {
    height: 66rpx;
    line-height: 66rpx;
    margin-left: 16rpx;
    width: 122rpx;
}
.ctl {
    font-size: 30rpx;
    margin: 24rpx 0;
}
.ctl .dl {
    font-size: 32rpx;
    font-weight: 700;
}
.ctl .ctm,
.ctl .ctn {
    flex-wrap: nowrap;
    margin-right: 32rpx;
    white-space: nowrap;
}
.ctl .ctm,
.ctl .ctn,
.ctl .cto {
    align-items: center;
    display: flex;
}
.ctl .cto {
    color: #9c9c9c;
    flex: 1;
    justify-content: flex-end;
    padding-right: 32rpx;
}
.ctl .cto .h7 {
    color: #58595b;
    flex: 1;
    overflow: hidden;
    text-align: right;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 1rpx;
}
.ctl .cto::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4c48.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.c1_ .tab-wrap {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    padding: 0 140rpx 0 124rpx;
}
.c1_ .tab-wrap .tab-item {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
}
.c1_ .tab-wrap .tab-item.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.c1_ .tab-wrap .tab-item.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.c1_ .c1- {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.c1_ .c1- .ck9 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-bottom: 12rpx;
}
.c1_ .c1- .cni {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 36rpx;
}
.c1_ .c1- .cni .ly {
    background: rgba(0, 0, 0, 0.16);
    border-radius: 50%;
    height: 8rpx;
    margin-right: 14rpx;
    width: 8rpx;
}
.c1_ .s- {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 9;
}
.btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.btn.b- {
    margin-top: 56rpx;
    width: 516rpx;
}
.c2a {
    z-index: 99 !important;
}
.buq {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 0;
    width: 580rpx;
}
.buq .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.buq .jn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/14d0.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    color: #ff3535;
    display: flex;
    height: 172rpx;
    margin-top: 56rpx;
    padding: 12rpx;
    width: 500rpx;
}
.buq .jn .akf {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 174rpx;
}
.buq .jn .akf .akg {
    font-family: ktt-number;
    font-size: 66rpx;
    line-height: 1;
}
.buq .jn .akf .akg.c2b {
    font-size: 42rpx;
}
.buq .jn .akf .akg text {
    font-size: 36rpx;
    margin-right: 4rpx;
}
.buq .jn .akf .ko {
    font-size: 24rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.buq .jn .akm {
    padding: 32rpx 24rpx 0;
}
.buq .jn .akm .jq {
    font-size: 28rpx;
    font-weight: 700;
    line-height: 40rpx;
}
.buq .jn .akm .c2c {
    font-size: 22rpx;
    line-height: 32rpx;
    margin-top: 10rpx;
}
</style>
