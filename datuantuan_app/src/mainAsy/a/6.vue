<template>
    <view>
        <c useDefaultBg @close="handleClose" closeType="inner">
            <v class="a5v">
                <a src="wx/e7e0" vClass="t"></a>
                <scroll-view scrollY @scrolltolower="n1" class="a5w">
                    <a src="wx/2832" vClass="a5x"></a>
                    <a src="wx/2d8a" vClass="a5y"></a>
                </scroll-view>
                <v class="k3" v-if="showMask"></v>
                <a @tap.native="tU" src="wx/5258" vClass="btn"></a>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var s = require('../../c');
(0, s.p)({
    p: {},
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    d: {
        showMask: true
    },
    m: {
        handleClose() {
            this.t('close');
        },
        tU() {
            this.handleClose();
            s.J.trigger(144, {
                pageType: 'b',
                tabToShip: true
            });
        },
        n1() {
            this.s({
                showMask: false
            });
        }
    }
});
</script>
<style>
.a5v {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 40rpx 0;
    position: relative;
}
.a5v .t {
    height: 48rpx;
    width: 360rpx;
}
.a5v .a5w {
    height: 55vh;
    margin-top: 30rpx;
    width: 580rpx;
}
.a5v .a5w .a5x {
    display: inline-block;
    height: 774rpx;
    margin-left: 30rpx;
    width: 512rpx;
}
.a5v .a5w .a5y {
    height: 784rpx;
    margin-left: 38rpx;
    margin-top: 16rpx;
    width: 504rpx;
}
.a5v .k3 {
    background: linear-gradient(hsla(0, 0%, 100%, 0), #fff);
    bottom: 136rpx;
    height: 80rpx;
    left: 0;
    position: absolute;
    width: 580rpx;
    z-index: 99;
}
.a5v .btn {
    height: 90rpx;
    margin-top: 12rpx;
    width: 500rpx;
}
</style>
