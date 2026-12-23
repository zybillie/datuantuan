<template>
    <view>
        <v @tap.native="openConfig" :class="'iaw __status-' + status">
            <v class="h4t" v-if="newSetting">新</v>
        </v>
        <v @tap.native="wj" :class="'k3 ' + (visibleMask ? 'h4' : 't6')"></v>
        <v :class="'bu6 ' + (pusherConfig.visible ? 'h4' : 't6')">
            <block v-if="!isFromObs">
                <v @tap.native="togglePosition" class="item">
                    <g externalClass="e_" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/1f4b')"></g>
                    <v class="d4">切换镜头</v>
                </v>
                <v @tap.native="toggleMirror" class="item">
                    <g externalClass="e_" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/f537')" v-if="pusherConfig.config.mirror"></g>
                    <g externalClass="e_" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/d44c')" v-else></g>
                    <v class="d4">{{ pusherConfig.config.mirror ? '关闭' : '开启' }}镜像</v>
                </v>
                <v @tap.native="toggleMic" class="item">
                    <g externalClass="e_" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/1aec')" v-if="pusherConfig.config.enableMic"></g>
                    <g externalClass="e_" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/134f')" v-else></g>
                    <v class="d4">{{ pusherConfig.config.enableMic ? '关闭' : '打开' }}麦克风</v>
                </v>
                <v @tap.native="toggleBeauty" class="item">
                    <g externalClass="e_" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/e5bc')"></g>
                    <v class="d4">美颜</v>
                </v>
            </block>
            <v @tap.native="showForbid" class="item">
                <g externalClass="e_" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/2e46')"></g>
                <v class="d4">禁言名单</v>
            </v>
            <v @tap.native="showNotice" class="item iay">
                <g externalClass="e_" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/5728')"></g>
                <v class="d4">公告贴片</v>
            </v>
            <v @tap.native="wk" class="item">
                <g externalClass="e_" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/f6b8.png.slim.png"></g>
                <v class="d4">直播红包</v>
                <v class="akv" v-if="newBeauty">新</v>
            </v>
            <v @tap.native="toLivingConfig" class="item">
                <g externalClass="e_" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/bb65')"></g>
                <v class="d4">直播设置</v>
            </v>
        </v>
        <xd @changeBeauty="changeBeauty" :visible="pusherConfig.visibleBeauty"></xd>
    </view>
</template>

<script>
import xd from './a/a';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var t = require('../../../../c');
var e = require('../../../../../c');
(0, e.p)({
    p: {
        pusherConfig: [3, t.D],
        status: [0, 'ready'],
        isFromObs: [2, false]
    },
    observers: {
        'pusherConfig.visible, pusherConfig.visibleBeauty': function (t, e) {
            this.s({
                visibleMask: t || e
            });
        }
    },
    d: {
        beautyCurrent: 'beauty',
        displayBeauty: 5,
        realBeauty: 5
    },
    ready() {
        try {
            uni.getStorageSync('33') ||
                this.s({
                    newSetting: true
                });
            uni.getStorageSync('149') ||
                this.s({
                    newBeauty: true
                });
        } catch (t) {
            console.log('CatchClause', t);
            console.log('CatchClause', t);
        }
    },
    m: {
        openConfig() {
            this.t('openconfig');
            this.s({
                newSetting: false
            });
            try {
                uni.setStorageSync('33', true);
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
            this.$impr({
                page_el_sn: 6422534
            });
        },
        wj() {
            this.t('closeconfig');
            this.$click({
                page_el_sn: 6422581
            });
        },
        toLivingConfig() {
            this.t('changeconfig', {
                op: 'toLivingConfig'
            });
            this.$click({
                page_el_sn: 6422585
            });
        },
        togglePosition() {
            this.t('changeconfig', {
                op: 'togglePosition'
            });
            this.$click({
                page_el_sn: 6422580
            });
        },
        toggleMirror() {
            this.t('changeconfig', {
                op: 'toggleMirror'
            });
        },
        toggleMic() {
            this.t('changeconfig', {
                op: 'toggleMic'
            });
            this.$click({
                page_el_sn: 6422582
            });
        },
        toggleBeauty() {
            this.t('changeconfig', {
                op: 'toggleBeauty'
            });
            this.$click({
                page_el_sn: 6422583
            });
        },
        changeBeauty(t) {
            var { op: i } = (0, e.g)(t);
            this.t('changeconfig', {
                op: i,
                value: t.detail.value
            });
        },
        showForbid() {
            this.wj();
            this.t('showforbid');
            this.$click({
                page_el_sn: 6422584
            });
        },
        showNotice() {
            this.wj();
            this.t('showNotice');
            this.$click({
                page_el_sn: 6422535
            });
        },
        reset() {
            this.t('changeconfig', {
                op: 'changeBeauty',
                value: 5
            });
            this.s({
                displayBeauty: 5,
                realBeauty: 5
            });
            try {
                uni.setStorageSync('35', 5);
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
        },
        wk() {
            this.wj();
            this.t('setLivePacket');
            this.s({
                newBeauty: false
            });
            try {
                uni.setStorageSync('149', true);
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
        }
    }
});
</script>
<style>
.k3 {
    background-color: hsla(0, 0%, 69%, 0);
    transition: opacity 0.3s;
}
.k3.h4 {
    opacity: 1;
}
.iaw {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/fa24.png.slim.png') 50%no-repeat;
    background-size: 80rpx;
    bottom: 80rpx;
    height: 80rpx;
    left: 24rpx;
    transition: left 0.3s, bottom 0.3s;
    width: 80rpx;
    z-index: 10;
}
.iaw,
.iaw .h4t {
    position: absolute;
}
.iaw .h4t {
    align-items: center;
    background: #fa5151;
    border-radius: 16rpx 16rpx 16rpx 0;
    color: #fff;
    display: inline-flex;
    font-size: 20rpx;
    height: 32rpx;
    justify-content: center;
    right: -16rpx;
    top: -16rpx;
    width: 36rpx;
}
.iaw.__status-ready {
    bottom: 158rpx;
    left: 40rpx;
}
.bu6 {
    background-color: #222;
    border-radius: 20rpx 20rpx 0 0;
    bottom: 0;
    height: 314rpx;
    height: calc(314rpx + constant(safe-area-inset-bottom));
    height: calc(314rpx + env(safe-area-inset-bottom));
    position: absolute;
    transition: opacity 0.3s, transform 0.3s;
    width: 100%;
    z-index: 10001;
}
.bu6,
.bu6.t6 {
    transform: translateY(314rpx);
    transform: translateY(calc(314rpx + constant(safe-area-inset-bottom)));
    transform: translateY(calc(314rpx + env(safe-area-inset-bottom)));
}
.bu6.t6 {
    opacity: 0;
}
.bu6.h4 {
    transform: translateY(0);
}
.item {
    color: #fff;
    display: inline-block;
    height: 148rpx;
    position: relative;
    width: 187.5rpx;
}
.item .akv {
    align-items: center;
    background: #fa5151;
    border-radius: 18rpx 18rpx 18rpx 0;
    bottom: 94rpx;
    color: #fff;
    display: inline-flex;
    font-size: 20rpx;
    height: 36rpx;
    justify-content: center;
    left: 102rpx;
    position: absolute;
    width: 40rpx;
}
.iay {
    position: relative;
}
.k3 {
    background-color: rgba(0, 0, 0, 0.01);
    bottom: 0;
    left: 0;
    opacity: 1;
    position: absolute;
    right: 0;
    top: 0;
    transition: opacity 0.5s;
    z-index: 10000;
}
.k3.t6 {
    opacity: 0;
    pointer-events: none;
}
.item .e_ {
    display: block;
    height: 52rpx;
    margin-left: 50%;
    margin-top: 38rpx;
    transform: translate(-50%, 0);
    width: 52rpx;
}
.item .d4 {
    color: #9c9c9c;
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
    margin-top: 24rpx;
    text-align: center;
}
</style>
