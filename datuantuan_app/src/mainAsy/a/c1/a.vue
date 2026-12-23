<template>
    <view>
        <c @close="onClose" closeType="inner">
            <v class="bx7">
                <v class="bx8">
                    <v class="bx9" v-for="(item, index) in displayImages" :key="index">
                        <a mode="aspectFit" :src="item" vClass="bx_"></a>

                        <v class="bx-" v-if="extraCount > 0 && index === displayImages.length - 1">+{{ extraCount }}</v>
                    </v>
                </v>
                <v class="bya">{{ '个人主页' }}</v>
                <v class="byb">{{ desc }}</v>
                <v @tap.native="onConfirm" class="byc">去重新开团</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        bizToastData: [
            3,
            {},
            function (e) {
                this.vX(e || {});
            }
        ]
    },
    d: {
        title: '',
        desc: '',
        displayImages: [],
        extraCount: 0
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        vX(e) {
            var { reopenEntryItems: t = [], reopenResourceCount: o = 0 } = e;
            var s = t || [];
            var r = o || s.length;
            var a = r > 3;
            var i = s.slice(0, a ? 3 : r);
            var n = i
                .map((e) => {
                    var { resourceName: t } = e;
                    return t;
                })
                .filter(Boolean);
            var l = r > 1 ? n.join('、') + (a ? '等' : '') + r + '个品牌' : '';
            this.s({
                title: 1 === r && n[0] ? n[0] + '品牌团可重新开团了' : r + '个品牌团可重新开团了',
                desc: (l || '品牌') + '上线新活动，原团购已过期，您可去重新开团',
                displayImages: i
                    .map((e) => {
                        var { image: t } = e;
                        return t;
                    })
                    .filter(Boolean),
                extraCount: a ? r - 3 : 0
            });
        },
        onClose() {
            this.t('close');
        },
        onConfirm() {
            (0, e.O)({
                url: e.L.supplyReopenBrandList
            });
            this.t('close');
        }
    }
});
</script>
<style>
.bx7 {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    height: 598rpx;
    padding: 72rpx 40rpx 40rpx;
    position: relative;
    width: 580rpx;
}
.bx7 .bx8 {
    display: flex;
    justify-content: center;
}
.bx7 .bx9 {
    height: 144rpx;
    position: relative;
    width: 144rpx;
}
.bx7 .bx9 + .bx9 {
    margin-left: 12rpx;
}
.bx7 .bx_ {
    background-color: #fff;
    border: 2rpx solid #e6e6e6;
    border-radius: 12rpx;
    box-sizing: border-box;
    height: 144rpx;
    width: 144rpx;
}
.bx7 .bx- {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 12rpx;
    color: #fff;
    display: flex;
    font-size: 46rpx;
    height: 100%;
    justify-content: center;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
}
.bx7 .bya {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
    margin-top: 32rpx;
    text-align: center;
}
.bx7 .byb {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
    max-height: 126rpx;
    overflow: hidden;
    text-align: center;
}
.bx7 .byc {
    background-color: #07c160;
    border-radius: 8rpx;
    bottom: 40rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    left: 40rpx;
    line-height: 90rpx;
    position: absolute;
    right: 40rpx;
    text-align: center;
}
</style>
