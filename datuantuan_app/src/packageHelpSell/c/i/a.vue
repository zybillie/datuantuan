<template>
    <view>
        <v @tap.native="DF" class="el9" v-if="isGroupLhb">
            <v class="el_">
                <v class="el-">{{ item.activityTitle }}</v>
                <v class="elp" v-if="item.hasReward">已上榜</v>
                <v class="elp ema" v-else-if="item.starting">进行中</v>
                <v class="lhb-statu emb" v-else-if="item.unStart">待开始</v>
                <v class="elp ahb" v-else-if="item.cancel">已取消</v>
                <v class="elp ahb" v-else>已结束</v>
            </v>
            <v class="emc">
                <v class="dd">帮卖金额：{{ item.curHelpSellGmvYuan }}元</v>
                <v class="dd" v-if="item.curRewardDesc">{{ item.hasReward ? '获得' : '当前可获' }}奖励：{{ item.curRewardDesc }}</v>
                <v class="dd emd" v-if="item.ownerWxAccount">
                    领奖微信：{{ item.ownerWxAccount }}
                    <text @tap.stop.prevent="handleCopy" class="c-0" :data-wechat="item.ownerWxAccount">复制</text>
                </v>
                <v class="dd eme" v-if="item.waitPay">发奖状态：待供货团长发奖</v>
            </v>
            <v class="emf" v-if="item.starting || item.unStart">
                <v @tap.native.stop.prevent="handleToHelpSell" class="emg">去帮卖</v>
            </v>
        </v>
        <v @tap.native="DF" :class="'ell ' + (item.isEndStatus ? 'elm' : '')" v-else>
            <v class="elo">
                <j externalClass="h" :src="item.ownerAvatar"></j>
                <v class="j2">【{{ item.term }}期】{{ item.ownerNickname }}</v>
                <v class="elp" v-if="item.hasReward">已上榜</v>
                <v class="elp elq" v-else-if="item.status === REWARD_STATUS.start">进行中</v>
                <v class="elp" v-else-if="item.status === REWARD_STATUS.unStart">待开始</v>
                <v class="elp elr" v-else-if="item.status === REWARD_STATUS.cacnel">已取消</v>
                <v class="elp elr" v-else>已结束</v>
            </v>
            <v class="bg4">
                <v class="els">
                    <v class="elt elu">已帮卖{{ item.helpSellAmountYuan }}元</v>
                    <v class="elw" v-if="item.hasReward">
                        <v class="elt">{{ item.currentAwardName }}</v>
                        <v class="elx ely"></v>
                    </v>
                    <block v-else-if="item.nextAwardName && item.nextAwardName !== '0元'">
                        <v class="elv" v-if="item.currentAwardName">
                            <v class="elt">{{ item.currentAwardName }}</v>
                            <v class="ax9"></v>
                        </v>
                        <v class="elw">
                            <v class="elt">{{ item.nextAwardName }}</v>
                            <v class="elx"></v>
                        </v>
                    </block>
                    <v class="elw" v-else>
                        <v class="elt">{{ item.currentAwardName }}</v>
                        <v class="elx ely"></v>
                    </v>
                    <v class="elz">
                        <v class="fq" :style="'width: ' + item.progressWidthPercent + '%;'"></v>
                    </v>
                </v>
                <v class="el0" v-if="item.status === REWARD_STATUS.start">
                    <v class="el1">
                        <block v-if="item.nextDiffDmv">
                            <text class="el2">再卖{{ item.nextDiffDmvYuan }}元</text>
                            ，即可升级为{{ item.nextAwardName }}
                        </block>
                        <block v-else>恭喜，你已获得终极大礼{{ item.currentAwardName }}</block>
                    </v>
                </v>
                <block v-else-if="(item.status === REWARD_STATUS.end || item.status === REWARD_STATUS.close) && item.awardIndex !== 0">
                    <v class="el3">
                        <v class="bg6">恭喜获得{{ item.currentAwardName }}</v>
                        <v class="el4"></v>
                        <v class="el5"></v>
                        <v class="acv"></v>
                    </v>
                    <v class="el6" v-if="item.ownerWxAccount">
                        <v class="el7">领奖微信：{{ item.ownerWxAccount }}</v>
                        <v @tap.native.stop.prevent="handleCopy($event, { wechat: item.ownerWxAccount })" class="c-0" :data-wechat="item.ownerWxAccount">复制</v>
                    </v>
                </block>
                <v class="jw" v-else-if="item.status !== REWARD_STATUS.unStart">与大奖擦肩而过</v>
            </v>
            <v class="avk">
                <v class="d1">活动时间：{{ item.startTime }}-{{ item.endTime }}</v>
                <v class="ah-">查看明细</v>
                <v class="el8"></v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import __wtu_imp_a from '../../../e/bv/e';
var a = require('../../../c');
var r = require('..');
require('../../../n/bh/a');
(0, a.p)({
    p: {
        item: [3, {}],
        isFromDetail: [2, false],
        isGroupLhb: [2, false]
    },
    d: {
        REWARD_STATUS: r.R
    },
    m: {
        handleCopy(r) {
            var { wechat: e } = (0, a.g)(r);
            (0, a.P)({
                data: e
            });
        },
        DF() {
            var { isFromDetail: r, item: e, isGroupLhb: i } = this;
            var { ownerUserNo: t, awardActId: o } = e || {};
            if (r) {
                a.J.trigger(225, {
                    userNo: t,
                    awardActId: o,
                    isGroupLhb: i
                });
                (0, a.dy)();
            } else {
                (0, a.O)({
                    url: a.L.helpSellRewardToC,
                    params: {
                        award_act_id: o,
                        user_no: t,
                        is_group_lhb: i ? 1 : ''
                    }
                });
            }
        },
        handleToHelpSell() {
            var { activityNo: r } = this.item;
            (0, a.O)({
                url: a.L.activity,
                params: {
                    collection_activity_no: r
                }
            });
        }
    }
});
</script>
<style>
.ell {
    background: #fff;
    margin-bottom: 24rpx;
    position: relative;
}
.ell.elm {
    opacity: 0.5;
}
.ell .elo {
    align-items: center;
    display: flex;
    padding: 26rpx 0 26rpx 32rpx;
}
.ell .elo .h {
    border-radius: 4rpx;
    height: 76rpx;
    width: 76rpx;
}
.ell .elo .j2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-left: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 500rpx;
}
.ell .elo .elp {
    background: rgba(255, 103, 34, 0.08);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 22rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 28rpx;
    padding: 0 4rpx;
}
.ell .elo .elp.elq {
    background: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
}
.ell .elo .elp.elr {
    background: rgba(0, 0, 0, 0.08);
    color: #9c9c9c;
}
.ell .bg4 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: column;
    padding: 26rpx 32rpx 32rpx;
}
.ell .bg4 .els {
    align-items: flex-start;
    display: flex;
    justify-content: space-between;
    position: relative;
    width: 100%;
}
.ell .bg4 .els .elt {
    color: #333;
    font-size: 24rpx;
    line-height: 28rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 220rpx;
}
.ell .bg4 .els .elt.elu {
    color: var(--theme-color-green, #07c160);
}
.ell .bg4 .els .elv {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.ell .bg4 .els .elv .ax9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fded.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    margin-top: 14rpx;
    width: 44rpx;
    z-index: 9;
}
.ell .bg4 .els .elv .elt {
    text-align: center;
}
.ell .bg4 .els .elw {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
}
.ell .bg4 .els .elw .elx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6fe2.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 56rpx;
    margin-top: 8rpx;
    width: 56rpx;
    z-index: 9;
}
.ell .bg4 .els .elw .elx.ely {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/feaf.png.slim.png');
}
.ell .bg4 .els .elw .elt {
    text-align: right;
}
.ell .bg4 .els .elz {
    background: rgba(7, 193, 96, 0.07);
    height: 12rpx;
    left: 0;
    position: absolute;
    top: 58rpx;
    width: 100%;
}
.ell .bg4 .els .elz .fq {
    background: var(--theme-color-green, #07c160);
    height: 12rpx;
}
.ell .bg4 .el0 {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f14d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    height: 70rpx;
    justify-content: center;
    margin-top: 8rpx;
    padding: 8rpx 24rpx 0;
    width: 686rpx;
}
.ell .bg4 .el0 .el1 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ell .bg4 .el0 .el1 .el2 {
    color: var(--theme-color-green, #07c160);
}
.ell .bg4 .el3 {
    margin-top: 42rpx;
    position: relative;
}
.ell .bg4 .el3 .bg6 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    max-width: 520rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ell .bg4 .el3 .el4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/396b.png.slim.png');
    bottom: 0;
    height: 48rpx;
    left: -30rpx;
    width: 30rpx;
}
.ell .bg4 .el3 .el4,
.ell .bg4 .el3 .el5 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    position: absolute;
}
.ell .bg4 .el3 .el5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7945.png.slim.png');
    height: 12rpx;
    left: 50%;
    top: -16rpx;
    transform: translate(-50%, 0);
    width: 14rpx;
}
.ell .bg4 .el3 .acv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c54b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    bottom: 0;
    height: 48rpx;
    position: absolute;
    right: -30rpx;
    width: 30rpx;
}
.ell .bg4 .el6 {
    align-items: center;
    display: flex;
    margin-top: 18rpx;
}
.ell .bg4 .el6 .el7 {
    color: #58595b;
    font-size: 24rpx;
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ell .bg4 .el6 .c-0 {
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 24rpx;
    height: 36rpx;
    margin-left: 8rpx;
    padding: 0 12rpx;
}
.ell .bg4 .jw {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
    margin-top: 22rpx;
    opacity: 0.5;
}
.ell .avk {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    padding: 34rpx 32rpx;
}
.ell .avk .d1 {
    color: #58595b;
    flex-grow: 1;
}
.ell .avk .el8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1d41.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 4rpx;
    width: 16rpx;
}
.el9 {
    background: #fff;
    margin-bottom: 24rpx;
}
.el9 .el_ {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.el9 .el_ .el- {
    color: #151516;
    flex-grow: 1;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-right: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.el9 .el_ .elp {
    align-items: center;
    background: rgba(255, 103, 34, 0.12);
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 30rpx;
    color: #ff6722;
    display: flex;
    flex-shrink: 0;
    font-size: 28rpx;
    height: 60rpx;
    padding: 0 30rpx;
}
.el9 .el_ .elp.ema {
    background: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
}
.el9 .el_ .elp.emb {
    background: rgba(255, 182, 0, 0.12);
    color: #ffb600;
}
.el9 .el_ .elp.ahb {
    background: rgba(21, 21, 22, 0.08);
    color: #151516;
}
.el9 .emc {
    padding: 24rpx 32rpx;
}
.el9 .emc .dd {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.el9 .emc .dd:first-child {
    margin-top: 0;
}
.el9 .emc .dd.emd {
    margin-bottom: -4rpx;
    margin-top: 12rpx;
}
.el9 .emc .dd.eme {
    color: #ff6722;
}
.el9 .emc .dd .c-0 {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 24rpx;
    height: 36rpx;
    margin-left: 8rpx;
    padding: 0 12rpx;
}
.el9 .emc .dd .c-0,
.el9 .emf {
    align-items: center;
    display: flex;
}
.el9 .emf {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    justify-content: flex-end;
    padding: 0 32rpx;
}
.el9 .emf .emg {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 6rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    padding: 0 24rpx;
}
</style>
