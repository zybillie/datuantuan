<template>
    <view>
        <c @close="jF" closeType="inner" v-if="assistInfo.showPopup">
            <v class="hak" v-if="assistInfo.goodsInfo">
                <v class="hal" v-if="assistInfo.currentAssistant">
                    <v class="ham">
                        <g externalClass="g47" :src="item.userInfo.avatar" v-if="index < 5" v-for="(item, index) in assistedRecords" :key="item.userInfo.userNo"></g>
                    </v>
                    <v>已有{{ assistInfo.currentAssistant }}位好友为你助力</v>
                </v>
                <v class="t" v-if="assistInfo.status === ASSIST_STATUS.NONE">很遗憾，助力低价购失败</v>
                <v class="t" v-else-if="assistInfo.status === ASSIST_STATUS.CAN_REDEEM">
                    恭喜你可
                    <text class="ll">{{ assistInfo.helpPriceYuan }}元</text>
                    购买该商品
                </v>
                <block v-else>
                    <v class="t">
                        助力成功即可
                        <text class="ll">{{ assistInfo.helpPriceYuan }}元</text>
                        购
                    </v>
                    <v class="han" v-if="assistInfo.helpType === ASSIST_USER_TYPE.NEW">
                        <text class="a02">仅限新人助力</text>
                    </v>
                </block>
                <v :class="'r5 ' + (!assistInfo.currentAssistant ? 'haa' : '') + ' ' + (assistInfo.status === ASSIST_STATUS.CAN_REDEEM ? 'hab' : '')">
                    <v class="ai0">
                        <block v-if="assistInfo.status === ASSIST_STATUS.CAN_REDEEM">
                            <v class="eii">
                                <g externalClass="fj" :src="assistInfo.goodsInfo.imgUrl"></g>
                            </v>
                            <v class="d0">{{ assistInfo.goodsInfo.goodsName }}</v>
                        </block>
                        <block v-else-if="assistInfo.currentAssistant">
                            <v class="eii">
                                <g externalClass="fj" :src="assistInfo.goodsInfo.imgUrl"></g>
                            </v>
                            <v class="agc">
                                <v class="d0">{{ assistInfo.goodsInfo.goodsName }}</v>
                                <v class="aha">
                                    <v class="abq">
                                        <v class="abr">￥</v>
                                        <v class="abs">{{ assistInfo.helpPriceYuan }}</v>
                                    </v>
                                    <v class="_2">
                                        立省
                                        <text>¥{{ assistInfo.discountYuan }}</text>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <block v-else>
                            <v class="eii">
                                <g externalClass="fj" :src="assistInfo.goodsInfo.imgUrl"></g>
                            </v>
                            <v class="d0">{{ assistInfo.goodsInfo.goodsName }}</v>
                        </block>
                    </v>
                    <v class="hac" v-if="!assistInfo.currentAssistant || assistInfo.status === ASSIST_STATUS.CAN_REDEEM">
                        <v class="akf">
                            <v class="coupon-price-desc">原价</v>
                            <v class="b_f">
                                <text class="had">¥</text>
                                {{ assistInfo.goodsInfo.originMinPriceYuan }}
                            </v>
                        </v>
                        <v class="b6r">
                            <v class="hae">
                                <v>直降</v>
                                <v class="b_f">
                                    <text class="had">¥</text>
                                    {{ assistInfo.discountYuan }}
                                </v>
                            </v>
                            <v class="ko">助力价</v>
                            <v class="qb">
                                <text class="had">¥</text>
                                {{ assistInfo.helpPriceYuan }}
                            </v>
                        </v>
                        <v class="akm">
                            <v class="coupon-price-desc">原价</v>
                            <v class="b_f">
                                <text class="had">¥</text>
                                {{ assistInfo.goodsInfo.originMinPriceYuan }}
                            </v>
                        </v>
                    </v>
                </v>
                <v class="fq" v-if="assistInfo.currentAssistant && assistInfo.status === ASSIST_STATUS.CURRENT_ONGOING">
                    <v class="hao" :style="'width: ' + (70 + (assistInfo.currentAssistant / assistInfo.targetAssistant) * 25) + '%'">
                        <v class="hap">再邀{{ assistInfo.targetAssistant - assistInfo.currentAssistant }}{{ assistInfo.helpType === ASSIST_USER_TYPE.NEW ? '新' : '' }}人</v>
                    </v>
                </v>
                <v class="hai">
                    <v @tap.native="jJ" class="haj" v-if="assistInfo.status === ASSIST_STATUS.CAN_USE_COUPON">立即购买</v>
                    <v @tap.native="jJ" class="haj" v-else-if="assistInfo.status === ASSIST_STATUS.CAN_REDEEM">立即领取</v>
                    <v @tap.native="jJ" class="haj" v-else-if="assistInfo.status === ASSIST_STATUS.NONE">很遗憾，助力低价购失败</v>
                    <v @tap.native="jJ" class="haj" v-else>邀好友助力</v>
                </v>
                <v class="haq" v-if="assistInfo.status === ASSIST_STATUS.CURRENT_ONGOING || assistInfo.status === ASSIST_STATUS.CAN_REDEEM">
                    <cx :endTime="assistInfo.expiredAt"></cx>
                    {{ assistInfo.status === ASSIST_STATUS.CURRENT_ONGOING ? '后活动失效' : '后恢复原价' }}
                </v>
                <v class="haq" v-else-if="assistInfo.status === ASSIST_STATUS.CAN_USE_COUPON">
                    <cx :endTime="assistInfo.couponInfo.endTime"></cx>
                    后恢复原价
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import c from '../../../e/b4/e/a';
import g from '../../../e/bz/d';
import cx from '../../../e/0/a';
import a from '../../../e/bv/e';
var s = require('../../$/gh');
var e = require('../../../c');
var i = require('../../$/fk');
(0, e.p)({
    p: {
        assistHelpInfo: [3, {}],
        assistInfo: [
            3,
            {},
            function (s) {
                this.s({
                    assistedRecords: ((0, e.k)(s || {}, 'assistedRecords') || []).splice(-5)
                });
            }
        ],
        assistGuideInfo: [3, {}],
        organizer: [3, {}],
        isFollow: [2, false]
    },
    d: {
        ASSIST_STATUS: s.A,
        ASSIST_USER_TYPE: i.A,
        assistedRecords: [],
        SHARE_SCENE: e.gn
    },
    m: {
        jF() {
            this.t('onAssistClose');
        },
        ah1() {
            this.t('onAssistHelpClose');
        },
        ah2() {
            this.t('onAssistHelp');
        },
        jJ() {
            this.t('onAssistPopupClick');
        },
        ah3() {
            this.t('onGuideClose');
        },
        ah4() {
            (0, e.y)({
                page_el_sn: 3767104
            });
            (0, e.Q)(this.assistHelpInfo.ownerGroupQrCode).catch(e.e);
        }
    }
});
</script>
<style>
.r5 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 40rpx;
    padding: 24rpx;
}
.r5.haa,
.r5.hab {
    margin-top: 32rpx;
    padding: 24rpx 22rpx 28rpx;
}
.r5.haa .eii,
.r5.hab .eii {
    height: 56rpx;
    margin-right: 12rpx;
    width: 56rpx;
}
.r5.haa .eii .fj,
.r5.hab .eii .fj {
    height: 56rpx;
    width: 56rpx;
}
.r5.haa .d0,
.r5.hab .d0 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 414rpx;
}
.r5 .ai0 {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.r5 .eii {
    border-radius: 4rpx;
    flex-shrink: 0;
    margin-right: 20rpx;
    overflow: hidden;
}
.r5 .eii,
.r5 .eii .fj {
    height: 130rpx;
    width: 130rpx;
}
.r5 .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    flex-grow: 1;
    font-size: 30rpx;
    line-height: 1.5;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.r5 .aha {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
}
.r5 .aha .abq {
    align-items: flex-end;
    color: #ff6722;
    display: flex;
    flex-direction: row;
    font-family: ktt-number;
    font-weight: 700;
    height: 26rpx;
    line-height: 1;
    margin-right: 4rpx;
}
.r5 .aha .abq .abr {
    font-size: 18rpx;
    line-height: 22rpx;
}
.r5 .aha .abq .abs {
    font-size: 28rpx;
}
.r5 .aha ._2 {
    align-items: center;
    border: 2rpx solid rgba(255, 103, 34, 0.5);
    border-radius: 4rpx;
    box-sizing: border-box;
    color: #ff722c;
    display: flex;
    font-size: 22rpx;
    height: 32rpx;
    justify-content: center;
    margin-top: -2rpx;
    padding: 0rpx 4rpx;
}
.r5 .aha ._2 text {
    font-family: ktt-number;
}
.r5 .agc {
    display: flex;
    flex-direction: column;
    height: 130rpx;
    justify-content: space-between;
    padding: 4rpx 0;
}
.r5 .hac {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/644f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 252rpx;
    margin-top: 50rpx;
    position: relative;
    width: 482rpx;
}
.r5 .akf,
.r5 .akm {
    color: #58595b;
    font-size: 24rpx;
    height: 100%;
    position: absolute;
    top: 44rpx;
}
.r5 .akf .b_f,
.r5 .akm .b_f {
    font-size: 28rpx;
    line-height: 30rpx;
    margin-top: 4rpx;
}
.r5 .akf .had,
.r5 .akm .had {
    font-size: 24rpx;
}
.r5 .akf {
    left: 0;
    text-align: right;
    width: 114rpx;
}
.r5 .akm {
    right: 0;
    text-align: left;
    width: 118rpx;
}
.r5 .b6r {
    align-items: center;
    color: #fff;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    font-weight: 700;
    left: 50%;
    line-height: 1;
    position: absolute;
    top: -10rpx;
    transform: translateX(-50%);
    width: 136rpx;
}
.r5 .b6r .had {
    font-size: 26rpx;
}
.r5 .hae {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/41bc.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    font-weight: 400;
    height: 126rpx;
    padding-top: 22rpx;
    position: relative;
    text-align: center;
    width: 136rpx;
}
.r5 .hae .b_f {
    font-size: 32rpx;
    font-weight: 700;
    margin-top: 6rpx;
}
.r5 .ko {
    background-color: #ff6722;
    border-radius: 20rpx;
    display: inline-block;
    margin-top: 56rpx;
    padding: 4rpx 12rpx;
}
.r5 .qb {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 48rpx;
    margin-top: 4rpx;
}
.hak {
    background-color: #fff;
    border-radius: 16rpx;
    line-height: 1;
    padding: 48rpx 32rpx;
    position: relative;
    text-align: center;
    width: 580rpx;
}
.hak .ll {
    color: #ff6722;
    font-weight: 700;
    margin: 0 4rpx;
}
.hak .hal {
    color: #fff;
    font-size: 30rpx;
    position: absolute;
    top: -16rpx;
    transform: translateY(-100%);
    width: 100%;
}
.hak .hal,
.hak .hal .ham {
    align-items: center;
    display: flex;
    justify-content: center;
}
.hak .hal .ham {
    margin-right: 12rpx;
}
.hak .hal .g47 {
    border: 1px solid #fff;
    border-radius: 8rpx;
    height: 48rpx;
    margin-left: -20rpx;
    width: 48rpx;
}
.hak .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.hak .han {
    margin: 20rpx auto 32rpx;
    text-align: center;
}
.hak .han .a02 {
    background-color: rgba(7, 193, 96, 0.1);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 24rpx;
    padding: 4rpx;
}
.hak .fq {
    background-color: rgba(255, 103, 34, 0.16);
    border-radius: 11rpx;
    height: 16rpx;
    margin: 80rpx auto 40rpx;
    position: relative;
    width: 452rpx;
}
.hak .fq .hao {
    background-color: #ff6722;
    border-radius: 11rpx;
    bottom: 0;
    left: 0;
    min-width: 24rpx;
    position: absolute;
    top: 0;
}
.hak .fq .hap {
    background-color: rgba(0, 0, 0, 0.8);
    border-radius: 4rpx;
    color: #fff;
    font-size: 24rpx;
    padding: 8rpx;
    position: absolute;
    right: 0;
    top: -14rpx;
    transform: translate(50%, -100%);
    white-space: nowrap;
}
.hak .fq .hap:after {
    border: 6rpx solid transparent;
    border-top-color: rgba(0, 0, 0, 0.8);
    bottom: 0;
    content: '';
    height: 0;
    left: 50%;
    position: absolute;
    transform: translate(-50%, 100%);
    width: 0;
}
.hak .hai {
    margin-top: 40rpx;
}
.hak .hai .haj {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    padding: 28rpx;
}
.hak .hai .haj,
.hak .haq {
    line-height: 1;
    text-align: center;
}
.hak .haq {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 24rpx;
}
</style>
