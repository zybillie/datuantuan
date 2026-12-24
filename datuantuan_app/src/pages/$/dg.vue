<template>
    <view>
        <v :class="'af5 ' + (isSoldOut ? 'aa-' : '')">
            <v class="afw">
                <v class="afx" v-for="(item, index) in showAllStatus ? stepList : shortStepList" :key="index">
                    已团≥{{ item.buyNum }}，价格

                    <text :class="diffCountObj.price === item.price ? 'af1' : ''">¥{{ stepPrice.formatPrice(item.price) }}</text>

                    <block v-if="!isSoldOut && diffCountObj.nextStep === item.price && diffCountObj.diffCount">
                        <a src="wx/8aa9" vClass="af6"></a>
                        <text class="afz">差{{ diffCountObj.diffCount }}件</text>
                    </block>
                </v>
            </v>
            <v class="gr">*截团后差价原路退</v>
            <v @tap.native.stop.prevent.capture="qk" class="af2" v-if="stepList.length > 3">
                {{ showAllStatus ? '收起' : '展开全部' }}
                <a src="wx/c337" :vClass="'af3 ' + (showAllStatus ? 'af7' : '')"></a>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    externalClasses: ['external-class'],
    p: {
        isSoldOut: [2, false],
        isB: [2, false],
        show: [2, true],
        goodsItem: [
            3,
            {},
            function (t) {
                if (t) {
                    this.handleCountChange(t, t.count);
                }
            }
        ]
    },
    d: {
        stepList: [],
        shortStepList: [],
        showAllStatus: false,
        diffCountObj: {
            diffCount: 0,
            currentStep: 0
        }
    },
    lifetimes: {
        attached() {
            var { isB: e } = this;
            (0, t.aq)({
                page_el_sn: 4671669
            });
            if (e) {
                (0, t.aq)({
                    page_el_sn: 4684458
                });
            }
        }
    },
    m: {
        handleCountChange(e, i) {
            var s = (0, t.k)(e, 'goodsStepPrice.goodsStepPriceItemList') || [];
            var r = [];
            var n = ((0, t.k)(e, 'goodsStepPrice.goodsSoldQuantity') || this.calcSoldQuantity(s)) + i;
            if (s) {
                var u = s.reduce(
                    (t, e, i) => {
                        var s = e.buyNum || 0;
                        if (n >= s) {
                            (t.currentStep = i), (t.price = e.price);
                        } else {
                            t.diffCount || ((t.diffCount = s - n), (t.nextStep = e.price));
                        }
                        return t;
                    },
                    {
                        diffCount: 0,
                        price: 0,
                        currentStep: 0,
                        nextStep: 0
                    }
                );
                if (s.length > 3) {
                    var a = u.currentStep - 1;
                    var o = u.currentStep + 2;
                    r = o > s.length ? s.slice(s.length - 3, s.length) : a < 0 ? s.slice(0, 3) : s.slice(a, o);
                } else {
                    r = s;
                }
                this.s({
                    shortStepList: r,
                    stepList: s,
                    diffCountObj: u
                });
            }
        },
        calcSoldQuantity(t) {
            var { buyNum: e = 0, exceededNum: i = 0 } = t.filter((t) => t.isCurrentStep)[0] || {};
            return e + i;
        },
        qj(e, i) {
            if (void 0 === i) {
                i = 0;
            }
            if (e) {
                var { inActivity: s } = this;
                var r = (0, t.k)(e, 'goodsStepPrice.goodsStepPriceItemList') || [];
                var n = this.calcSoldQuantity(r) + ((0, t.k)(e, 'count') || 0);
                n = s ? n : n + i;
                if (r) {
                    var u = {
                        diffCount: 0,
                        currentStep: -1
                    };
                    var a = (0, t.k)(r, '0.buyNum');
                    if (n < a) {
                        u.diffCount = a - n;
                    }
                    r.forEach((t, e) => {
                        var i = t.buyNum || 0;
                        if (n >= i) {
                            u.currentStep = e;
                        }
                    });
                    if (u.currentStep > 2) {
                        this.s({
                            scrollLeft: 111 * (u.currentStep - 1)
                        });
                    }
                    this.s({
                        stepList: r,
                        diffCountObj: u
                    });
                }
            }
        },
        qk() {
            var { showAllStatus: e } = this;
            this.s({
                showAllStatus: !e
            });
            e ||
                (0, t.y)({
                    page_el_sn: 4671668
                });
        }
    }
});
</script>
<style>
.af5 .afw {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
}
.af5 .afx {
    color: #58595b;
    display: flex;
    flex-wrap: wrap;
    font-size: 24rpx;
    line-height: 1;
    margin-bottom: 20rpx;
}
.af5 .afx:last-child {
    margin-bottom: 0;
}
.af5 .af6 {
    display: inline-block;
    height: 24rpx;
    margin-left: 12rpx;
    width: 24rpx;
}
.af5 .afz {
    color: #151516;
    display: inline;
}
.af5 .af1 {
    color: #ff6722;
    font-weight: 700;
}
.af5 .gr {
    color: #151516;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.af5 .af2 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
    line-height: 24rpx;
    margin-top: 20rpx;
}
.af5 .af3 {
    height: 18rpx;
    margin-left: 4rpx;
    transition: all 0.5s ease;
    width: 28rpx;
}
.af5 .af3.af7 {
    transform: rotate(180deg);
}
.af5.aa- .af1,
.af5.aa- .afx,
.af5.aa- .gr {
    color: #9c9c9c;
}
</style>
