<template>
    <view>
        <v class="bv3">
            <v class="bv4" v-if="item.values.length" v-for="(item, index) in goodsPropertyList" :key="index">
                <v class="bv5">{{ item.desc }}</v>

                <block v-if="item.displayType === GOODS_PROP_TYPE.IMAGE">
                    <g
                        lazyLoad
                        @tap.native="my($event, { url: imgUrl })"
                        :data-url="imgUrl"
                        externalClass="bv6"
                        mode="widthFix"
                        :src="imgUrl"
                        :watermark="watermark"
                        v-for="(imgUrl, index1) in item.values"
                        :key="index1"
                    ></g>
                </block>

                <v class="bv7" v-else-if="item.displayType === GOODS_PROP_TYPE.INPUT || item.displayType === GOODS_PROP_TYPE.SELECT">
                    {{ item.values }}
                    <block v-if="item.unit">{{ item.unit }}</block>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var r = require('../../c');
var e = require('./a0.js');
var t = {
    INPUT: 1,
    IMAGE: 2,
    SELECT: 3
};
(0, r.p)({
    p: {
        watermark: [3, {}],
        goodsPropertyList: [4, []]
    },
    d: {
        GOODS_PROP_TYPE: t
    },
    m: {
        my(a) {
            var { url: s } = (0, r.g)(a);
            var { watermark: u, goodsPropertyList: i } = this;
            var c = (i || []).reduce((r, e) => (e.displayType === t.IMAGE ? r.concat(e.values) : r), []);
            var { currentUrl: l, urlList: o } = (0, e.g)({
                current: s,
                urls: c,
                watermark: u
            });
            uni.previewImage({
                current: l,
                urls: o
            });
        }
    }
});
</script>
<style>
.bv3 {
    background: #fff;
}
.bv3,
.bv4 {
    width: 100%;
}
.bv4 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.bv4 .bv5 {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
}
.bv4 .bv6 {
    margin-top: 24rpx;
    width: 686rpx;
}
.bv4 .bv7 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rx;
    margin-top: 18rpx;
    word-break: break-all;
}
</style>
