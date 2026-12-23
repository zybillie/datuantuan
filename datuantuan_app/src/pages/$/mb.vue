<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="timeAndRecord" v-if="false">
            <v class="bru" v-if="endTime && !timeout">
                订单将在
                <cx @end="mo" :endTime="endTime"></cx>
                后自动关闭
            </v>
            <v class="bru" v-else>订单已超时，请重新下单支付</v>
            <v class="brv" v-if="defaultAvatarList && defaultAvatarList.length > 0 && salesTip">
                <v class="brw">
                    <v class="h" v-for="(item, index) in defaultAvatarList" :key="index">
                        <j :src="item"></j>
                    </v>
                </v>
                <v class="go">{{ salesTip }}</v>
            </v>
        </block>
        <i overDialog show @cancel="cancel" @confirm="confirm" cancelText="残忍放弃" confirmText="继续支付" contentClass="lt">
            <v class="bpd">
                <v class="bgt">真的要放弃付款吗？</v>
                <v class="bah" v-if="orderActivityList.length > 0">
                    <v class="tr" v-for="(item, index) in orderActivityList" :key="index">
                        <j externalClass="eg" :src="item.thumbnailUrl"></j>

                        <v class="brx">
                            <!-- parse <template is="timeAndRecord" :data="endTime:endTime,timeout:timeout,...waitToPaySaleTipMap[item.activityNo]"></template> -->
                            <block name="timeAndRecord">
                                <v class="bru" v-if="endTime && !timeout">
                                    订单将在
                                    <cx @end="mo" :endTime="endTime"></cx>
                                    后自动关闭
                                </v>
                                <v class="bru" v-else>订单已超时，请重新下单支付</v>
                                <v class="brv" v-if="avatarList && avatarList.length > 0 && salesTip">
                                    <v class="brw">
                                        <v class="h" v-for="(item, index) in avatarList" :key="index">
                                            <j :src="item"></j>
                                        </v>
                                    </v>
                                    <v class="go">{{ salesTip }}</v>
                                </v>
                            </block>
                        </v>
                    </v>
                </v>
                <v class="bry" v-else>
                    <!-- parse <template is="timeAndRecord" :data="{endTime:endTime,timeout:timeout,avatarList:defaultAvatarList,salesTip:salesTip}"></template> -->
                    <block name="timeAndRecord" v-if="false">
                        <v class="bru" v-if="endTime && !timeout">
                            订单将在
                            <cx @end="mo" :endTime="endTime"></cx>
                            后自动关闭
                        </v>
                        <v class="bru" v-else>订单已超时，请重新下单支付</v>
                        <v class="brv" v-if="defaultAvatarList && defaultAvatarList.length > 0 && salesTip">
                            <v class="brw">
                                <v class="h" v-for="(item, index) in defaultAvatarList" :key="index">
                                    <j :src="item"></j>
                                </v>
                            </v>
                            <v class="go">{{ salesTip }}</v>
                        </v>
                    </block>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import i from '../../e/cl/b';
import cx from '../../e/0/a';
import a from '../../e/bv/e';
var t = require('../../c');
var e = require('./k0.js');
(0, t.p)({
    p: {
        defaultAvatarList: [4, []],
        salesTip: [0, ''],
        endTime: [1, 0],
        orderActivityList: [4, []],
        waitToPaySaleTipMap: [3, {}],
        trackingInfo: [3, {}]
    },
    d: {
        timeout: false
    },
    ended: false,
    lifetimes: {
        ready() {
            var t = e.g.call(this, 'TO_PAY_DIALOG');
            if (t) {
                this.$impr({
                    page_el_sn: t
                });
            }
        }
    },
    m: {
        cancel() {
            var t = e.g.call(this, 'TO_PAY_DIALOG_CANCEL');
            if (t) {
                this.$click({
                    page_el_sn: t
                });
            }
            var { timeout: i } = this;
            this.t(i ? 'closeOrder' : 'goDetail');
        },
        confirm() {
            var t = e.g.call(this, 'TO_PAY_DIALOG_CONFIRM');
            if (t) {
                this.$click({
                    page_el_sn: t
                });
            }
            var { timeout: i } = this;
            this.t(i ? 'reCheckout' : 'rePay');
        },
        mo() {
            this.ended ||
                ((this.ended = true),
                this.s({
                    timeout: true
                }));
        }
    }
});
</script>
<style>
.lt {
    padding: 0 !important;
}
.bpd {
    padding: 48rpx 32rpx 0;
    width: 100%;
}
.bpd .bgt {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.bpd .bru {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    text-align: center;
}
.bpd .bru text {
    color: #ff6722;
    font-weight: 700;
}
.bpd .brv {
    justify-content: center;
}
.bpd .brv,
.bpd .brv .brw {
    align-items: center;
    display: flex;
}
.bpd .brv .brw .h {
    border: 1px solid #fff;
    border-radius: 8rpx;
    height: 64rpx;
    overflow: hidden;
    width: 64rpx;
}
.bpd .brv .brw .h:not(:first-child) {
    margin-left: -26rpx;
}
.bpd .brv .go {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 24rpx;
}
.bpd .bah {
    flex-direction: column;
}
.bpd .bah,
.bpd .bah .tr {
    align-items: center;
    display: flex;
}
.bpd .bah .tr {
    padding: 32rpx 0;
}
.bpd .bah .tr:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.bpd .bah .tr .eg {
    border-radius: 8rpx;
    height: 100rpx;
    margin-right: 16rpx;
    width: 100rpx;
}
.bpd .bah .tr .brx {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
}
.bpd .bah .tr .brx .bru {
    color: #151516;
}
.bpd .bah .tr .brx .brv {
    margin-top: 26rpx;
}
.bpd .bah .tr .brx .brv .brw .h {
    border: 1px solid #fff;
    height: 48rpx;
    width: 48rpx;
}
.bpd .bah .tr .brx .brv .brw .h:not(:first-child) {
    margin-left: -20rpx;
}
.bpd .bah .tr .brx .brv .go {
    margin-left: 8rpx;
}
.bpd .bry {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 18rpx 0 48rpx;
}
.bpd .bry .brv {
    background-color: #f6f6f6;
    border-radius: 8rpx;
    height: 112rpx;
    margin-top: 40rpx;
    width: 482rpx;
}
@import '@/pages/$/mb.css';
</style>
