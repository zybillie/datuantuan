<template>
    <view>
        <c @close="close">
            <v class="a5p">
                <v class="a5q">
                    <v class="a5r" v-for="(item, index) in brandList" :key="index">
                        <a :src="item.brandPicture" vClass="a5s"></a>

                        <v class="a5t" v-if="item.hotSell"></v>
                    </v>
                </v>
                <v @tap.native="tT" class="a5u">去看看</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        bizToastData: [
            3,
            {},
            function (t) {
                var s = (t && t.dataList) || [];
                this.s({
                    brandList: s
                        .map((t) => ({
                            resourceSn: t.resourceSn,
                            brandPicture: t.brandPicture,
                            hotSell: t.isMustSell
                        }))
                        .slice(0, 6)
                });
            }
        ]
    },
    d: {
        brandList: []
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        close() {
            this.t('close');
        },
        tT() {
            this.close();
            (0, t.O)({
                url: t.L.officeGoodsLibrary
            });
        }
    }
});
</script>
<style>
.a5p {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/db51.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 16rpx;
    height: 690rpx;
    overflow: hidden;
    padding: 24rpx 40rpx;
    width: 582rpx;
}
.a5p .a5q {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    margin-top: 170rpx;
}
.a5p .a5q .a5r {
    background-color: #fff;
    border-radius: 18rpx;
    box-shadow: 0 0 8rpx 0 rgba(0, 0, 0, 0.1);
    height: 156rpx;
    margin-top: 12rpx;
    overflow: hidden;
    position: relative;
    width: 156rpx;
}
.a5p .a5q .a5r:nth-child(1),
.a5p .a5q .a5r:nth-child(2),
.a5p .a5q .a5r:nth-child(3) {
    margin-top: 0;
}
.a5p .a5q .a5r:nth-child(3n) {
    margin-right: 0;
}
.a5p .a5q .a5r .a5s {
    height: 100%;
    width: 100%;
}
.a5p .a5q .a5r .a5t {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ec92.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 58rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 58rpx;
}
.a5p .a5u {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 100%;
}
</style>
