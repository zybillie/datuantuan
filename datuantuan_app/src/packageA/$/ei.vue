<template>
    <view>
        <v @tap.native="close" class="ax4" v-if="showPreview">
            <v class="sku-header" :style="'top: ' + kttHeader.statusBarHeight + 'px; height: ' + (kttHeader.navBarHeight - kttHeader.statusBarHeight) + 'px'">
                {{ curIdx + 1 }}/{{ total }}
            </v>
            <swiper @change="handleChange" class="ax5" :current="curIdx">
                <swiper-item v-if="showGoodsImg">
                    <g showMenuByLongpress externalClass="ax6" mode="aspectFill" :src="goodsImg" :webp="false"></g>
                    <v class="ax-">左右滑动查看角色</v>
                </swiper-item>
                <swiper-item v-for="(skuId, index) in goodsInfo.skuIdList" :key="index">
                    <g showMenuByLongpress externalClass="ax6" mode="aspectFill" :src="skuMap[skuId].thumbUrl || goodsImg" :webp="false"></g>

                    <v class="ax7">
                        <v class="ax8">
                            <v class="ax9"></v>
                            <v class="ax_">{{ skuMap[skuId].skuName }}</v>
                        </v>
                    </v>

                    <v class="ep">
                        <text>¥</text>
                        {{ skuMap[skuId].priceInYuan }}
                    </v>
                </swiper-item>
            </swiper>
            <v class="aya">
                <slot name="bottom"></slot>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
var s = 'https://promotion.pddpic.com/promo/ktt/wx/4d4f.png.slim.png';
(0, e.p)({
    b: [e.Z],
    options: {
        multipleSlots: true
    },
    p: {
        goodsInfo: [3, {}],
        selectedSkuId: [1, 0],
        skuMap: [3, {}],
        isAcg: [2, false]
    },
    d: {
        total: 0,
        goodsImg: s,
        curIdx: 0,
        showPreview: false,
        showGoodsImg: false
    },
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: 9925432
            });
            var {
                selectedSkuId: e,
                goodsInfo: { skuIdList: t, goodsCover: d },
                isAcg: o
            } = this;
            var c = t.findIndex((s) => s === e);
            var i = t.length;
            this.s({
                curIdx: c > 0 ? c : 0,
                total: e ? i : i + 1,
                goodsImg: d || (o ? 'https://promotion.pddpic.com/promo/ktt/wx/56df.png.slim.png' : s),
                showPreview: true,
                showGoodsImg: !e
            });
        }
    },
    m: {
        handleChange(s) {
            var { current: t } = (0, e.g)(s);
            this.s({
                curIdx: t
            });
            var { selectedSkuId: d, selectedSkusText: o } = this.s2();
            this.t('change', {
                selectedSkuId: d,
                selectedSkusText: o
            });
        },
        close() {
            var { selectedSkuId: e, selectedSkusText: s } = this.s2();
            this.t('close', {
                skuId: e,
                selectedSkuId: e,
                selectedSkusText: s
            });
        },
        s2() {
            var {
                curIdx: e,
                goodsInfo: { skuIdList: s },
                selectedSkuId: t,
                skuMap: d
            } = this;
            var o = t ? e : e - 1;
            var c = o >= 0 ? s[o] : '';
            var i = '';
            if (c) {
                i = '已选择：' + (d[c] || {}).skuName;
            }
            return {
                selectedSkuId: c,
                selectedSkusText: i
            };
        }
    }
});
</script>
<style>
.ax4 {
    background-color: #000;
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 10001;
}
.ax4 .sku-header {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    left: 0;
    line-height: 1;
    position: absolute;
    width: 100%;
    z-index: 99;
}
.ax4 .ax5 {
    height: 100vh;
    padding-top: 418rpx;
    width: 100%;
}
.ax4 .ax5 .ax6 {
    height: 750rpx;
    width: 750rpx;
}
.ax4 .ax5 .ax7 {
    justify-content: center;
    margin-top: 48rpx;
}
.ax4 .ax5 .ax7,
.ax4 .ax5 .ax8 {
    align-items: center;
    display: flex;
}
.ax4 .ax5 .ax8 {
    border: 1px solid #fff;
    border-radius: 16rpx;
    padding: 10rpx 20rpx;
}
.ax4 .ax5 .ax8 .ax9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f49b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 42rpx;
    margin-right: 4rpx;
    width: 42rpx;
}
.ax4 .ax5 .ax8 .ax_ {
    color: #fff;
    font-size: 26rpx;
    line-height: 38rpx;
    max-width: 336rpx;
    word-break: break-all;
}
.ax4 .ax5 .ep {
    align-items: baseline;
    color: #fff;
    display: flex;
    font-family: ktt-number;
    font-size: 42rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 24rpx;
}
.ax4 .ax5 .ep text {
    font-size: 30rpx;
    line-height: 1;
}
.ax4 .ax5 .ax- {
    color: #fff;
    font-size: 26rpx;
    line-height: 38rpx;
    margin-top: 58rpx;
    text-align: center;
}
.ax4 .aya {
    background: #fff;
    bottom: 0;
    position: absolute;
    width: 100%;
}
</style>
