<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团员专属红包"></el>
            <v class="g1">
                <v class="c3i">
                    <v class="ctq">
                        <v class="a8x">
                            <v class="t">创建团员专属红包</v>
                            <v class="dl">红包定向发送给团员，下单立减</v>
                        </v>
                        <v @tap.native.stop.prevent="lookDetail" class="b9s">
                            <v class="c3j">历史记录</v>
                            <v class="c3k"></v>
                        </v>
                    </v>
                    <v class="h5">
                        <v class="tab-wrap">
                            <v @tap.native.stop.prevent="changeTab($event, { type: EXCLUSIVE_COUPON_TYPE.normal })" class="tab-item" :data-type="EXCLUSIVE_COUPON_TYPE.normal">
                                <v :class="'a1f ' + (couponType === EXCLUSIVE_COUPON_TYPE.normal ? 'a0l' : '')">无门槛红包</v>
                            </v>
                            <v @tap.native.stop.prevent="changeTab($event, { type: EXCLUSIVE_COUPON_TYPE.reduce })" class="tab-item" :data-type="EXCLUSIVE_COUPON_TYPE.reduce">
                                <v :class="'a1f ' + (couponType === EXCLUSIVE_COUPON_TYPE.reduce ? 'a0l' : '')">满减红包</v>
                            </v>
                        </v>
                        <v class="af-">
                            <v class="ash">
                                <v class="j2">选择团员</v>
                                <v @tap.native.stop.prevent="navToSelect" class="b0c">
                                    <v class="gn c3n" v-if="packetUserList.length">已选择{{ packetUserList.length }}人</v>
                                    <v class="gn" v-else>请选择</v>
                                    <v class="gu"></v>
                                </v>
                            </v>
                            <v class="ash">
                                <v class="j2">红包个数</v>
                                <v class="ckq">
                                    <text class="c3p">每人</text>
                                    <input
                                        @blur="changeUserLimitBlur"
                                        @input="changeUserLimit"
                                        class="ctk"
                                        placeholder="请输入"
                                        placeholderClass="c"
                                        type="number"
                                        :value="userLimit"
                                    />
                                    <text>个</text>
                                </v>
                            </v>
                            <v class="ash" v-if="couponType === EXCLUSIVE_COUPON_TYPE.normal">
                                <v class="j2">单个金额(元)</v>
                                <input
                                    @blur="changeAmountBlur"
                                    @input="changeAmount"
                                    class="dd c3l"
                                    placeholder="请输入金额"
                                    placeholderClass="c"
                                    type="digit"
                                    :value="componAmount"
                                />
                            </v>
                            <v class="ash" v-else>
                                <v class="j2">单个金额(元)</v>
                                <v class="ah4">
                                    <v class="ckq">
                                        <text class="kn">满</text>
                                        <input
                                            @blur="changeThresholdBlur"
                                            @input="changeThreshold"
                                            class="ctk"
                                            placeholder="请输入"
                                            placeholderClass="c"
                                            type="digit"
                                            :value="couponThreshold"
                                        />
                                        <text>元</text>
                                    </v>
                                    <v class="ckq c3o">
                                        <text class="kn">减</text>
                                        <input
                                            @blur="changeAmountBlur"
                                            @input="changeAmount"
                                            class="ctk"
                                            placeholder="请输入"
                                            placeholderClass="c"
                                            type="digit"
                                            :value="componAmount"
                                        />
                                        <text>元</text>
                                    </v>
                                </v>
                            </v>
                            <v class="ash">
                                <v class="j2">有效期(天)</v>
                                <input
                                    @blur="changePeriodBlur"
                                    @input="changePeriod"
                                    class="dd c3m"
                                    placeholder="请输入天数(领取后开始算)"
                                    placeholderClass="c"
                                    type="number"
                                    :value="couponPeriod"
                                />
                            </v>
                        </v>
                        <v class="c3q">
                            共{{ packetUserList.length }}个，总计：
                            <text>¥</text>
                            <text class="dj">{{ payAmount }}</text>
                        </v>
                    </v>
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
                <v class="ctv">
                    <!-- parse <include src="../../a/h/a.wxml"></include> -->
                    <block>
                        <v class="ctw">成本来源</v>
                        <v
                            @tap.native.stop.prevent="changeAccountType($event, { type: RED_TYPE.LIMITED_TIME })"
                            class="ctx"
                            :data-type="RED_TYPE.LIMITED_TIME"
                            v-if="remainBudgetAmount && !noKttPacket"
                        >
                            <v class="cty">
                                <v class="ctz">
                                    <v class="azy">红包余额</v>
                                    <v class="ka">(￥{{ remainBudgetAmountDesc || 0 }})</v>
                                </v>
                                <v class="gn">成本由官方承担，红包金额从余额中扣除</v>
                            </v>
                            <m :select="type === RED_TYPE.LIMITED_TIME"></m>
                        </v>
                        <v @tap.native.stop.prevent="changeAccountType($event, { type: RED_TYPE.MALL })" class="ctx" :data-type="RED_TYPE.MALL">
                            <v class="cty">
                                <v class="ctz">
                                    <v class="azy">订单扣除</v>
                                </v>
                                <v class="gn">成本由团长承担，团员使用红包后，你收到的订单金额=原金额-红包金额</v>
                            </v>
                            <a src="/static/packageCenter/a/h/wx/3545.png" vClass="vr" v-if="isExclusive"></a>
                            <m :select="type === RED_TYPE.MALL" v-else></m>
                        </v>
                    </block>
                </v>
                <v class="c3r">
                    <v @tap.native="handleSendPacket" class="btn">发送红包</v>
                    <t></t>
                </v>
            </v>
            <j7
                isExclusivePacket
                @cancel="cancelPacketModal"
                @submit="lS"
                :couponRange="couponRange"
                :everyNumber="userLimit"
                :oneAmount="componAmount"
                :packetNum="packetUserList.length"
                :totalAmount="payAmount"
                v-if="showConfirmRedPacketModal"
            ></j7>
            <ca @cancel="openPacketModal" @confirm="aQ" v-if="showCouponControlModal"></ca>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var a = require('../../$/a5');
var t = require('../../c');
var o = require('../../$/cj');
var i = require('../../$/i');
var r = require('../../$/gb');
var s = require('../../$/ga');
require('../../../n/bh/a');
var n = require('../../$/g');
(0, a.p)({
    pageProperties: t.aA,
    mixins: [o.c, t.aB, i.a, n.a, e.gZ, t.an],
    data: {
        componAmount: '',
        couponThreshold: '',
        couponPeriod: '',
        packetUserList: [],
        payAmount: 0,
        couponType: r.E.normal,
        EXCLUSIVE_COUPON_TYPE: r.E,
        noKttPacket: true,
        isExclusive: true,
        userLimit: '',
        totalRedNum: 0,
        showConfirmRedPacketModal: false,
        freqShowStore: {
            couponControlModal: false
        },
        sceneType: s.E.normal
    },
    onLoad() {
        this.$impr({
            page_el_sn: t.az.normalPacketImpr
        });
    },
    changeTab(a) {
        var { type: o } = (0, e.g)(a);
        if (this.couponType !== o) {
            this.$impr({
                page_el_sn: o === r.E.normal ? t.az.normalPacketImpr : t.az.reducePacketImpr
            });
            this.setData({
                couponType: o
            });
        }
    },
    handleAmount() {
        var { packetUserList: e, componAmount: a, userLimit: t } = this;
        var o = e.length * (parseFloat(t) || 0);
        var i = Math.round(o * (parseFloat(a) || 0) * 100) / 100;
        this.setData({
            payAmount: i,
            totalRedNum: o
        });
    },
    changeUserLimit(a) {
        var { value: t } = (0, e.g)(a);
        this.setData({
            userLimit: t
        });
    },
    changeUserLimitBlur(a) {
        var { value: t } = (0, e.g)(a);
        var o = new e.bN();
        o.add('required', t, '请输入红包个数');
        o.add('onlyNumber', t, '请输入整数个红包');
        o.add('minValue', t, 1, '每人最少1个');
        o.add('maxValue', t, 10, '每人最多10个');
        var i = o.validate();
        if (i) {
            this.$showToast({
                title: i
            });
        }
        this.setData({
            userLimit: t
        });
        this.handleAmount();
    },
    changeAmount(e) {
        this.setData({
            componAmount: e.detail.value
        });
    },
    changeAmountBlur(a) {
        var { value: t } = (0, e.g)(a);
        if (this.lP(t)) {
            this.setData({
                componAmount: t
            });
            this.handleAmount();
        }
    },
    changeThreshold(e) {
        this.setData({
            couponThreshold: e.detail.value
        });
    },
    changeThresholdBlur(a) {
        var { value: t } = (0, e.g)(a);
        if (this.lQ(t)) {
            this.setData({
                couponThreshold: t
            });
        }
    },
    changePeriod(e) {
        var { value: a } = e.detail;
        this.setData({
            couponPeriod: a
        });
    },
    changePeriodBlur(e) {
        var { value: a } = e.detail;
        if (this.lR(a)) {
            this.setData({
                couponPeriod: a
            });
        }
    },
    lookDetail() {
        (0, e.O)({
            url: e.L.exclusiveHistoryRecord
        });
    },
    navToSelect() {
        var { packetUserList: a } = this;
        e.J.trigger(204, {
            packetUserList: a
        });
        if (this.cancelAddExclusive) {
            this.cancelAddExclusive();
        }
        this.cancelAddExclusive = e.J.listenOnce(205, (a) => {
            var { userList: t } = a;
            this.setData({
                packetUserList: (0, e.dB)(t)
            });
            this.handleAmount();
        });
        (0, e.O)({
            url: e.L.exclusiveSelectMember
        });
    },
    handleSendPacket: (0, e._)(function () {
        var that = this;
        if (!that.checkInValid()) {
            var { couponType: t, couponThreshold: o, componAmount: i } = that;
            var s = t === r.E.reduce;
            return (0, e.f)(
                s && that.aP(o, i),
                function (e) {
                    (s && !e) || that.openPacketModal();
                },
                !s
            );
        }
    }),
    exclusiveCouponCreatedCallback(a) {
        var { eventNo: t, activityNo: o } = a.exclusiveRedPacketInfo || {};
        var i = {
            red_event_no: t || ''
        };
        if (o) {
            i.collection_activity_no = o;
        }
        (0, e.dz)({
            url: e.L.exclusiveHistoryRecord,
            params: i
        });
    },
    checkInValid() {
        var { couponRange: e, couponActivity: a, COUPON_RANGE: t } = this;
        return e !== t.PART || a
            ? !this.validateExclusiveCoupon()
            : (this.$showToast({
                  title: '请至少选择一个团购'
              }),
              true);
    },
    validateExclusiveCoupon() {
        var { packetUserList: a, componAmount: t, couponThreshold: o, couponPeriod: i, userLimit: r } = this;
        var s = new e.bN();
        s.add('required', a.length, '请选择团员');
        s.add('required', r, '请输入红包个数');
        s.add('onlyNumber', r, '请输入整数个红包');
        s.add('minValue', r, 1, '每人最少1个红包');
        s.add('maxValue', r, 10, '每人最多10个红包');
        var n = s.validate();
        if (n) {
            this.$showToast({
                title: n
            });
        }
        return !n && this.lP(t) && this.lQ(o) && this.lR(i);
    }
});
</script>
<style>
.ctv {
    background: #fff;
    width: 100%;
}
.ctw {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    padding-left: 32rpx;
}
.ctw,
.ctx {
    align-items: center;
    display: flex;
}
.ctx {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 28rpx 32rpx;
}
.ctx .cty .ctz {
    align-items: center;
    display: flex;
}
.ctx .cty .ctz .azy {
    color: #151516;
    font-size: 30rpx;
}
.ctx .cty .ctz .ka {
    color: #636466;
    font-size: 26rpx;
}
.ctx .cty .gn {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 8rpx;
    width: 596rpx;
}
.ctx .vr {
    height: 36rpx;
    width: 36rpx;
}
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
.g1 {
    padding-bottom: 138rpx;
}
.c3i .ctq {
    align-items: center;
    background: #fff;
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.c3i .ctq .a8x .t {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.c3i .ctq .a8x .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 16rpx;
}
.c3i .ctq .b9s {
    align-items: center;
    display: flex;
}
.c3i .ctq .b9s .c3j {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 1;
}
.c3i .ctq .b9s .c3k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5248.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 8rpx;
    width: 20rpx;
}
.c3i .h5 {
    background: #fff;
    margin-top: 24rpx;
}
.c3i .tab-wrap {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    width: 100%;
}
.c3i .tab-wrap .tab-item {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: center;
}
.c3i .tab-wrap .tab-item .a1f {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 96rpx;
    position: relative;
}
.c3i .tab-wrap .tab-item .a1f.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.c3i .tab-wrap .tab-item .a1f.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.c3i .af- .ash {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding-left: 32rpx;
    position: relative;
    width: 100%;
}
.c3i .af- .ash:not(:last-child):after {
    background: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 2rpx;
    left: 32rpx;
    position: absolute;
    width: 718rpx;
}
.c3i .af- .ash .j2 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 30rpx;
    width: 218rpx;
}
.c3i .af- .ash .dd {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    height: 96rrpx;
    line-height: 96rpx;
}
.c3i .af- .ash .dd.c3l {
    color: #ff6722;
}
.c3i .af- .ash .dd.c3m {
    width: 420rpx;
}
.c3i .af- .ash .c {
    color: #9c9c9c;
}
.c3i .af- .ash .b0c {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
    padding-right: 32rpx;
}
.c3i .af- .ash .b0c .gn {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 30rpx;
}
.c3i .af- .ash .b0c .gn.c3n {
    color: #151516;
}
.c3i .af- .ash .b0c .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4105.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.c3i .af- .ash .ah4,
.c3i .af- .ash .ckq {
    align-items: center;
    display: flex;
}
.c3i .af- .ash .ckq {
    border: 2rpx solid rgba(0, 0, 0, 0.12);
    border-radius: 8rpx;
    height: 64rpx;
    justify-content: space-between;
    padding: 0 16rpx;
    width: 226rpx;
}
.c3i .af- .ash .ckq.c3o {
    margin-left: 16rpx;
}
.c3i .af- .ash .ckq .ctk {
    align-items: center;
    color: #ff6722;
    display: flex;
    flex-grow: 1;
    font-size: 30rpx;
    height: 60rpx;
    line-height: 1;
    width: 90rpx;
}
.c3i .af- .ash .ckq text {
    color: #636466;
    font-size: 30rpx;
    line-height: 1;
}
.c3i .af- .ash .ckq .c3p {
    margin-right: 8rpx;
}
.c3i .af- .ash .ckq .kn {
    margin-right: 16rpx;
}
.c3i .c3q {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 30rpx;
    line-height: 40rpx;
    padding: 34rpx 32rpx 36rpx 0;
    text-align: right;
}
.c3i .c3q text {
    color: #ff6722;
    font-weight: 700;
}
.c3i .c3q .dj {
    font-size: 40rpx;
}
.ctv {
    margin-top: 24rpx;
}
.c3r {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 9;
}
.c3r .btn {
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
</style>
