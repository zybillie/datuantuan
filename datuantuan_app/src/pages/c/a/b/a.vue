<template>
    <view>
        <v :class="'ei0 ' + (isOfficialShowUser ? 'h8_' : '')">
            <v @longpress.native="ad5" class="t">
                <text class="h9e" v-if="isPreSell">预售</text>
                <text class="h9f" v-if="isSignUp">报名</text>
                <text class="ada" v-if="showStarActivityTag"></text>
                <text class="h9a" v-if="isEvaluatingActivity"></text>
                <text class="h9b" v-if="hasDoubleElevenActivity"></text>
                <v class="h9c" v-if="isAcg"></v>
                <text class="ek">{{ '个人主页' }}</text>
                <text v-if="deliveryTimeTypeDis">{{ deliveryTimeTypeDis }}</text>
                <v class="ei2"></v>
                <v :class="'coz ' + (showLocalTag ? 'ajl' : '') + ' ' + ($isAcgTheme ? 'gc' : '')">
                    <text class="ei3 fmy" v-if="showLocalTag">兑换券</text>
                    <block v-if="expressNames && expressNames.length">
                        <text class="ei3" v-for="(item, index) in expressNames" :key="index">{{ item }}</text>
                    </block>
                    <block v-if="isAcg">
                        <text class="ei3 ei4" v-if="canCancelAcgOrder">可撤排</text>
                        <text class="ei3 a41" v-else>不可撤排</text>
                    </block>
                </v>
            </v>
            <v @transitionend.native="ad4" :class="'h9h ' + (isFinishLoading ? 't6' : '')" v-if="showPartialSkeletonImg">
                <v class="bee">
                    <v class="beg"></v>
                    <v class="beh bd4"></v>
                    <v class="h9i bd4"></v>
                    <v class="bei"></v>
                </v>
                <v class="cpa">
                    <g externalClass="cpb" :resizeWidth="1000" :src="imgUtil.getCDNImgURL('wx/ba44')"></g>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var i = require('../../../../c');
require('../../../../n/bh/a');
(0, i.p)({
    p: {
        isOfficialShowUser: [2, false],
        showPartialSkeletonImg: [2, false],
        isFinishLoading: [2, false],
        title: [0, ''],
        deliveryTimeTypeDis: [0, ''],
        expressList: [
            4,
            [],
            function (i) {
                if (i) {
                    this.s({
                        expressNames: (i || []).map((i) => i.expressName).filter((i) => !!i)
                    });
                }
            }
        ],
        tagIdList: [
            4,
            [],
            function (s) {
                this.s({
                    showStarActivityTag: (0, i.k8)(s || [])
                });
            }
        ],
        subActivityType: [
            1,
            i.S.NORMAL,
            function (s) {
                this.s({
                    isEvaluatingActivity: s === i.S.TEST,
                    showLocalTag: s === i.S.LOCAL_LIFE,
                    isSignUp: s === i.S.SIGN_UP,
                    isAcg: s === i.S.ACG_GOODS
                });
            }
        ],
        hasDoubleElevenActivity: [2, false],
        isPreSell: [2, false],
        canCancelAcgOrder: [2, false]
    },
    d: {
        showStarActivityTag: false,
        isEvaluatingActivity: false,
        showLocalTag: false,
        isSignUp: false,
        expressNames: []
    },
    m: {
        ad4() {
            this.s({
                showPartialSkeletonImg: false
            });
        },
        ad5() {
            (0, i.P)({
                data: this.title
            });
        }
    }
});
</script>
<style>
.ei0 {
    background-color: #fff;
    overflow: hidden;
    padding: 24rpx 0 16rpx;
    position: relative;
    width: 686rpx;
}
.ei0.h8_ {
    border-radius: 16rpx 16rpx 0 0;
}
.ei0 .t {
    color: #151516;
    font-size: calc(34rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
    word-break: break-all;
}
.ei0 .t .ek {
    word-break: break-word;
}
.ei0 .t .ada {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a24b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: calc(36rpx * var(--ktt-font-scale, 1));
    margin-right: 8rpx;
    position: relative;
    top: calc(3px * var(--ktt-font-scale, 1));
    width: calc(98rpx * var(--ktt-font-scale, 1));
}
.ei0 .t .h9a {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/45c9.png.slim.png');
    top: 3px;
    width: calc(64rpx * var(--ktt-font-scale, 1));
}
.ei0 .t .h9a,
.ei0 .t .h9b {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: calc(32rpx * var(--ktt-font-scale, 1));
    margin-right: 8rpx;
    position: relative;
}
.ei0 .t .h9b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/acba.png.slim.png');
    top: calc(2px * var(--ktt-font-scale, 1));
    width: calc(84rpx * var(--ktt-font-scale, 1));
}
.ei0 .t .h9c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6b93.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: calc(50rpx * var(--ktt-font-scale, 1));
    margin-right: 8rpx;
    position: relative;
    top: calc(12rpx * var(--ktt-font-scale, 1));
    width: calc(116rpx * var(--ktt-font-scale, 1));
}
.ei0 .t .h9e {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.4);
    border-radius: 4rpx;
    color: #07c160;
    display: inline-flex;
    height: calc(32rpx * var(--ktt-font-scale, 1));
    padding: 0 6rpx;
    top: calc(-4rpx * var(--ktt-font-scale, 1));
}
.ei0 .t .h9e,
.ei0 .t .h9f {
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    font-weight: 400;
    margin-right: 8rpx;
    position: relative;
}
.ei0 .t .h9f {
    background-color: #07c160;
    border-radius: 4rpx;
    color: #fff;
    line-height: calc(32rpx * var(--ktt-font-scale, 1));
    padding: 0 4rpx;
    top: calc(-1rpx * var(--ktt-font-scale, 1));
}
.ei0 .t .ei2 {
    display: inline-block;
    width: calc(8rpx * var(--ktt-font-scale, 1));
}
.ei0 .t .coz {
    display: inline;
}
.ei0 .t .coz.ajl {
    white-space: nowrap;
}
.ei0 .t .coz.gc .ei3 {
    background: rgba(123, 78, 255, 0.16);
}
.ei0 .t .coz.gc .ei3.a41,
.ei0 .t .coz.gc .ei3.ei4 {
    background-color: #fff !important;
    border: 1px solid rgba(123, 78, 255, 0.4) !important;
    color: #7b4eff !important;
}
.ei0 .t .ei3 {
    background: rgba(7, 193, 96, 0.1);
    border-radius: calc(4rpx * var(--ktt-font-scale, 1));
    bottom: 1.5px;
    box-sizing: border-box;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    font-weight: 400;
    height: calc(32rpx * var(--ktt-font-scale, 1));
    line-height: calc(32rpx * var(--ktt-font-scale, 1));
    margin-right: 8rpx;
    padding: 0rpx 6rpx;
    position: relative;
    white-space: nowrap;
}
.ei0 .t .ei3.fmy {
    background: rgba(255, 103, 34, 0.1);
    color: #ff6722;
}
.ei0 .t .ei3.ei4 {
    background: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    bottom: 0;
    color: var(--theme-color-green, #07c160);
}
.ei0 .t .ei3.a41 {
    background: #fff;
    border: 1px solid rgba(250, 81, 81, 0.4);
    bottom: 0;
    color: #ff6722;
}
.h9h {
    left: 0;
    opacity: 1;
    overflow: hidden;
    pointer-events: none;
    position: absolute;
    right: 0;
    transition: opacity 0.35s ease-in-out;
    width: 100vw;
    will-change: opacity;
    z-index: 3;
}
.h9h.t6 {
    opacity: 0;
}
.h9h .bd4 {
    background: #f5f5f5;
    border-radius: 10rpx;
    height: 20rpx;
}
.h9h .bee {
    background-color: #fff;
    padding: 0 32rpx;
}
.h9h .beg {
    background: #f7f7f7;
    border-radius: 8rpx;
    height: 128rpx;
    margin-top: 16rpx;
}
.h9h .beh {
    margin-top: 24rpx;
    width: 380rpx;
}
.h9h .h9i {
    margin-top: 16rpx;
    width: 268rpx;
}
.h9h .bei {
    background: #f7f7f7;
    border-radius: 8rpx;
    height: 610rpx;
    margin-top: 40rpx;
}
.h9h .cpa {
    animation: light-activityTitle 1.25s linear 0.5s infinite;
    height: 100%;
    left: 0;
    opacity: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    transform: translate3d(-100%, -30%, 0);
    width: 100%;
}
.h9h .cpa .cpb {
    display: flex;
    height: 1200rpx;
    pointer-events: none;
    width: 750rpx;
}
@keyframes light-activityTitle {
    0% {
        opacity: 1;
        transform: translate3d(-100%, -30%, 0);
    }
    80% {
        opacity: 1;
        transform: translate3d(100%, -30%, 0);
    }
    100% {
        opacity: 1;
        transform: translate3d(100%, -30%, 0);
    }
}
</style>
