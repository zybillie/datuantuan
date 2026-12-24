<template>
    <view>
        <v class="bwh">
            <v class="bwi">阶梯价</v>
            <v class="bwj">截团后差价原路退</v>
        </v>
        <scroll-view enableFlex scrollX class="bwb external-class" :scrollLeft="scrollLeft" :style="diffCountObj.diffCount ? 'height: 164rpx' : 'height: 128rpx'">
            <block v-for="(item, index) in stepList" :key="index">
                <v class="afx" :style="stepList.length < 4 && index == 0 ? 'margin-left: 28rpx' : ''">
                    <v class="bwc">
                        <v class="ay4">¥</v>
                        <v class="bwd">{{ stepPrice.formatPrice(item.price) }}</v>
                        <a src="wx/120a" vClass="bwe" v-if="diffCountObj.currentStep == index"></a>
                    </v>
                    <v class="bwf">累计跟团≥{{ item.buyNum }}</v>
                    <v class="afz" v-if="0 == index && diffCountObj.diffCount !== 0">差{{ diffCountObj.diffCount }}件</v>
                </v>

                <v class="bwg" v-if="index != stepList.length - 1"></v>
            </block>
        </scroll-view>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    externalClasses: ['external-class'],
    p: {
        addCount: [
            1,
            0,
            function (t) {
                var { goodsItem: e } = this;
                if (e && e.goodsStepPrice) {
                    this.qj(this.goodsItem, t);
                }
            }
        ],
        goodsItem: [
            3,
            {},
            function (t) {
                if (t && t.goodsStepPrice) {
                    this.qj(t, this.addCount);
                }
            }
        ],
        inActivity: [2, false]
    },
    d: {
        stepList: [],
        showAllStatus: false,
        scrollLeft: 0,
        diffCountObj: {
            diffCount: 0,
            index: 0
        }
    },
    m: {
        qj(e, i) {
            if (void 0 === i) {
                i = 0;
            }
            if (e) {
                var o = (0, t.k)(e, 'goodsStepPrice.goodsStepPriceItemList') || [];
                var s = ((0, t.k)(e, 'goodsStepPrice.goodsSoldQuantity') || this.calcSoldQuantity(o)) + ((0, t.k)(e, 'count') || 0);
                s += i;
                if (o) {
                    var r = {
                        diffCount: 0,
                        index: 0,
                        currentStep: -1
                    };
                    var d = (0, t.k)(o, '0.buyNum');
                    if (s < d) {
                        r.diffCount = d - s;
                    }
                    o.forEach((t, e) => {
                        var i = t.buyNum;
                        if (s >= i) {
                            r.currentStep = e;
                        }
                    });
                    if (r.currentStep > 2) {
                        this.s({
                            scrollLeft: 111 * (r.currentStep - 1)
                        });
                    }
                    this.s({
                        stepList: o,
                        diffCountObj: r
                    });
                }
            }
        },
        calcSoldQuantity(t) {
            var { buyNum: e = 0, exceededNum: i = 0 } = t.filter((t) => t.isCurrentStep)[0] || {};
            return e + i;
        }
    }
});
</script>
<style>
.bwb {
    align-items: flex-start;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    min-height: 128rpx;
    padding: 30rpx 0rpx;
}
.bwb .afx {
    color: #58595b;
    flex-shrink: 0;
    font-size: 26rpx;
    font-weight: 400;
    padding: 0 40rpx;
}
.bwb .afx .bwc {
    align-items: flex-end;
    color: #151516;
    display: flex;
    flex-direction: row;
    flex-shrink: 0;
    height: 36rpx;
    justify-content: flex-start;
}
.bwb .afx .bwc .ay4 {
    font-size: 24rpx;
    margin-right: 2rpx;
}
.bwb .afx .bwc .bwd {
    font-family: ktt-number;
    font-size: 32rpx;
    line-height: 40rpx;
}
.bwb .afx .bwc .bwe {
    height: 26rpx;
    margin-bottom: 8rpx;
    margin-left: 4rpx;
    width: 48rpx;
}
.bwb .afx .bwf {
    color: #58595b;
    font-size: 24rpx;
}
.bwb .afx .afz {
    color: #ff6722;
    font-size: 24rpx;
}
.bwb .bwg {
    align-self: stretch;
    background: #000;
    flex-shrink: 0;
    opacity: 0.05;
    width: 2rpx;
}
.bwh {
    align-items: center;
    display: flex;
    flex-direction: row;
    margin-left: 24rpx;
    margin-top: 34rpx;
}
.bwh .bwi {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-right: 4rpx;
}
.bwh .bwj {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    height: 24rpx;
    line-height: 24rpx;
}
</style>
