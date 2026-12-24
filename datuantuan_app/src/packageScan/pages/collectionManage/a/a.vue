<template>
    <view>
        <v @tap.native="closeDialog" @touchmove.native.stop.prevent="touchHandler" :class="'ap5 ' + (show ? 'asq' : '')">
            <view @tap.stop.prevent="qC" class="hxw" v-if="loadFinish" :style="'width: ' + width + 'rpx;'">
                <v @tap.native="closeDialog" class="bq" v-if="showClose"></v>
                <image @load="ahm" class="hxx" mode="widthFix" :src="codeItem.codeUrl" :style="'width: ' + width + 'rpx;'"></image>
                <v class="c2u" :style="'width: ' + width + 'rpx'" v-if="codeItem.codeUrl">
                    <v @tap.native.stop.prevent="ahn" class="cxn" v-if="!codeItem.isDefault">修改名称</v>
                    <v @tap.native.stop.prevent="YR" class="x4">保存图片</v>
                </v>
            </view>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var i = require('../../../../c');
var { store: s = {} } = getApp();
var {
    main: { systemInfo: t }
} = s.getState && s.getState();
var h = t.screenHeight / t.screenWidth > 2;
var { navBarHeight: e = 0 } = (0, i.H)();
(0, i.p)({
    p: {
        show: [2, true],
        saveAuth: [2, true],
        codeItem: [
            3,
            {},
            function (i, s) {
                if (this.show && (i && i.codeUrl) !== (s && s.codeUrl)) {
                    if (this.isModifying) {
                        this.$showLoading();
                    }
                    this.s({
                        loadFinish: false
                    });
                }
            }
        ],
        showClose: [2, false],
        width: [1, 580],
        height: [1, 1016]
    },
    d: {
        navBarHeight: e,
        newShowWays: h,
        loadFinish: false
    },
    m: {
        closeDialog() {
            this.s({
                show: false
            });
            this.t('close');
        },
        YR() {
            var { codeItem: s } = this;
            var t = (0, i.dJ)(s.codeUrl);
            (0, i.Q)(t)
                .then(() => {
                    this.closeDialog();
                })
                .catch(i.e);
        },
        ahm(i) {
            if (this.isModifying) {
                this.$hideLoading();
            }
            this.isModifying = false;
            this.s({
                loadFinish: true
            });
        },
        qC() {},
        touchHandler() {},
        ahn() {
            this.isModifying = true;
            this.t('modify');
        }
    }
});
</script>
<style>
.ap5 {
    background: rgba(0, 0, 0, 0.8);
    height: 100%;
    left: 0;
    opacity: 0;
    position: fixed;
    top: 0;
    transition: opacity 0.3s;
    visibility: hidden;
    width: 100%;
    z-index: 10005;
}
.asq {
    opacity: 1;
    visibility: visible;
}
.hxw {
    left: 50%;
    position: relative;
    text-align: center;
    top: 50%;
    transform: translate(-50%, -47%);
    width: auto;
}
.hxw .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    box-sizing: initial;
    height: 40rpx;
    position: absolute;
    right: 44rpx;
    top: 44rpx;
    width: 40rpx;
}
.hxw .hxx {
    border-radius: 10rpx;
}
.hxw .c2u {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: 34rpx auto 0;
    width: 550rpx;
}
.hxw .c2u .cxn {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    margin-right: 20rpx;
}
.hxw .c2u .cxn,
.hxw .c2u .x4 {
    align-items: center;
    display: flex;
    flex: 1;
    height: 100%;
    justify-content: center;
}
.hxw .c2u .x4 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
}
</style>
