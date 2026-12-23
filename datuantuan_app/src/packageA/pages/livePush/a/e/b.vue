<template>
    <view>
        <v class="iai">
            <v @tap.native="showOnline" class="iaj">
                <v class="y5">{{ realtimeCount || '-' }}</v>
                <v class="lq">
                    本场观看
                    <g externalClass="aio" :src="imgUtil.getCDNImgURL('wx/2584')"></g>
                </v>
            </v>
            <v class="iaj">
                <v class="y5">{{ orderCount || '-' }}</v>
                <v class="lq">购买记录</v>
            </v>
            <v class="iaj">
                <v class="y5">{{ payed || '-' }}</v>
                <v class="lq">支付金额</v>
            </v>
        </v>
        <v @tap.native="close" :class="'k3 ' + (liveSummary.visible ? 'h4' : 't6')"></v>
        <v :class="'iak ' + (liveSummary.visible ? 'h4' : 't6')">
            <v class="ial">
                <v @tap.native="we" :class="'ian ' + (liveSummary.current === 0 && 'bla') + ' iap'">本场观众</v>
            </v>
            <swiper @animationfinish="" @change="qV" class="iam" :current="liveSummary.current" :duration="animateDuration">
                <swiper-item itemId="0">
                    <v v-if="liveSummary.online.list.length > 0">
                        <scroll-view scrollX scrollY class="h-7">
                            <xc :item="item" v-for="(item, index) in liveSummary.online.list" :key="index"></xc>
                            <v class="b2m" v-if="liveSummary.online.list.length >= 100">以上是前100个在线用户</v>
                            <v class="b2m" v-if="liveSummary.online.list.length < 100 && liveSummary.online.list.length > 0">以上是全部在线观众～</v>
                        </scroll-view>
                    </v>
                    <v class="tt" v-else-if="!liveSummary.online.loading">
                        <bw bottomMarginRatio="1" hintText="一大波人正在赶来" topMarginRatio="1" type="remove"></bw>
                    </v>
                </swiper-item>
            </swiper>
        </v>
    </view>
</template>

<script>
import bw from '../../../../../e/b4/f/c';
import xc from './c/a';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
(0, require('../../../../../c').p)({
    p: {
        liveSummary: [
            3,
            {},
            function (e, i) {
                if (e.visible && !i.visible) {
                    this.getData();
                }
                if (e.visible !== i.visible) {
                    this.s({
                        animateDuration: e.visible ? 150 : 0
                    });
                }
            }
        ],
        onlineCount: [0, '-'],
        orderCount: [0, '-'],
        payed: [0, '-'],
        realtimeCount: [0, '-'],
        animateDuration: [1, 0]
    },
    m: {
        showOnline() {
            this.t('showonline');
        },
        close() {
            this.t('closesummery');
        },
        qV(e) {
            var i = e.detail.current;
            this.t('changeswiper', i);
        },
        we() {
            this.t('changeswiper', 0);
        },
        wf() {
            this.t('changeswiper', 1);
        },
        getData() {
            this.getOnline();
        },
        getOnline() {
            this.t('getonline');
        }
    }
});
</script>
<style>
.k3 {
    background-color: rgba(0, 0, 0, 0.5);
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    transition: opacity 0.3s;
    z-index: 10000;
}
.k3.h4 {
    opacity: 1;
}
.k3.t6 {
    opacity: 0;
    pointer-events: none;
}
.iai {
    height: 100rpx;
    left: 24rpx;
    margin-top: 92rpx;
    position: relative;
    z-index: 20;
}
.iaj {
    color: #fff;
    float: left;
    width: 158rpx;
}
.y5 {
    font-size: 40rpx;
    text-align: center;
    width: 96rpx;
}
.lq {
    color: hsla(0, 0%, 100%, 0.9);
    font-size: 24rpx;
}
.aio {
    display: inline-block;
    height: 16rpx;
    margin-left: 4rpx;
    width: 8rpx;
}
.iak {
    background: #fff;
    border-radius: 20rpx 20rpx 0 0;
    bottom: 0;
    height: 1028rpx;
    position: absolute;
    transition: opacity 0.3s, transform 0.3s;
    width: 100%;
    z-index: 10001;
}
.iak,
.iak.t6 {
    transform: translateY(1028rpx);
}
.iak.t6 {
    opacity: 0;
}
.iak.h4 {
    transform: translateY(0);
}
.ial {
    border-bottom: 1px solid #f4f4f4;
    box-sizing: border-box;
    height: 108rpx;
    position: relative;
    width: 100%;
}
.__line-1 {
    animation: animate 0.2s forwards;
}
.__line-0 {
    animation: animate-back 0.2s forwards;
}
@keyframes animate {
    50% {
        transform: translate(0, 0);
    }
    100% {
        transform: translate(375rpx, 0);
    }
}
@keyframes animate-back {
    0% {
        transform: translate(375rpx, 0);
    }
    50% {
        transform: translate(0, 0);
    }
    100% {
        transform: translate(0, 0);
    }
}
.iam {
    background-color: #fff;
    height: calc(100% - 108rpx);
}
.ian {
    color: #9c9c9c;
    display: inline-block;
    font-size: 34rpx;
    line-height: 108rpx;
    text-align: center;
    width: 50%;
}
.ian.iap {
    width: 100%;
}
.ian.bla {
    color: var(--theme-color-green, #07c160);
    font-weight: 600;
}
.h-7 {
    height: 932rpx;
}
.b2m {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 24rpx;
    padding-bottom: 146rpx;
    text-align: center;
}
.tt {
    height: 100%;
    position: relative;
}
</style>
