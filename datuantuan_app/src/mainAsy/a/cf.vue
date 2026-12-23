<template>
    <view @tap="nf" class="p-" v-if="!hidden">
        <v class="s5">{{ title }}</v>
        <a :externalStyle="'height: ' + alertHeightRpx + 'rpx'" mode="heightFix" :src="imgUtil.getCDNImgURL('wx/1148.gif')" vClass="a0p"></a>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var i = require('../../c');
require('../../n/bh/a');
var { platform: t } = (0, i.b4)();
var e = (0, i.H)();
var a = 'android' === t;
var { store: s = {} } = getApp();
var {
    main: { systemInfo: d }
} = s.getState && s.getState();
var r = e.navBarHeight;
(0, i.p)({
    p: {
        title: [0, '两步操作，物流、优惠不错过'],
        limitsLineNumber: [
            1,
            0,
            function (i) {
                if (void 0 === i) {
                    i = 1;
                }
                this.agc(i);
            }
        ]
    },
    lifetimes: {
        attached() {
            this.agc(this.limitsLineNumber);
            setTimeout(() => {
                this.s({
                    canHide: true
                });
            }, 2000);
        }
    },
    d: {
        alertHeightRpx: 354,
        canHide: false
    },
    m: {
        agc(t) {
            if (void 0 === t) {
                t = 1;
            }
            if (t) {
                var e = (0, i.I)(640 + (a ? 125 : 114) * (t || 1));
                var s = d.windowHeight - e - r;
                var h = (0, i.ab)(s);
                h = h > 333 ? 333 : h;
                this.s({
                    alertHeightRpx: h
                });
            }
        },
        nf() {
            if (this.canHide) {
                this.t('hiddenNewSubscribeGuide');
                this.s({
                    hidden: true
                });
            }
        }
    }
});
</script>
<style>
.p- {
    align-items: center;
    animation: fadeInAnimation 1s ease;
    background-color: rgba(0, 0, 0, 0.9);
    display: flex;
    flex-direction: column;
    height: 100vh;
    justify-content: flex-start;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 99998;
}
@keyframes fadeInAnimation {
    0% {
        opacity: 0;
    }
    100% {
        opacity: 1;
    }
}
.s5 {
    color: #fff;
    font-size: 32rpx;
    font-weight: 500;
    height: 32rpx;
    line-height: 30rpx;
    margin-bottom: 20rpx;
    margin-top: 170rpx;
    text-align: center;
}
</style>
