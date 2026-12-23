<template>
    <view>
        <v class="hqh">
            <v class="hqi">
                <v class="t">抽奖次数设置</v>
            </v>
            <v class="hqj">
                <v class="dl">免费抽奖次数</v>
                <v class="right">
                    <v class="hqk">
                        <input
                            @blur="validateFreeNumber"
                            @input="L"
                            class="ash"
                            data-path="freeLotteryNumber"
                            placeholder="请输入"
                            placeholderClass="c"
                            type="number"
                            :value="freeLotteryNumber"
                        />
                        <v class="gn">次</v>
                    </v>
                </v>
            </v>
            <v class="hqj">
                <v class="dl">下单增加次数</v>
                <v class="right">
                    <v class="f6">下单1次 增加</v>
                    <v class="hqk">
                        <input
                            @blur="validateAddNumber"
                            @input="L"
                            class="ash"
                            data-path="orderAddNumber"
                            placeholder="请输入"
                            placeholderClass="c"
                            type="number"
                            :value="orderAddNumber"
                        />
                        <v class="gn">次</v>
                    </v>
                </v>
            </v>
        </v>
        <v class="hqh">
            <v class="hqi">
                <v class="t">中奖限制</v>
            </v>
            <v class="hqj">
                <v class="dl">每位用户最多中奖次数</v>
                <v class="right">
                    <v class="hqk">
                        <input
                            @blur="validatePrizeLimit"
                            @input="L"
                            class="ash"
                            data-path="prizeLimitNumber"
                            placeholder="请输入"
                            placeholderClass="c"
                            type="number"
                            :value="prizeLimitNumber"
                        />
                        <v class="gn">次</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var d = require('../../../../c');
(0, d.p)({
    b: [
        d.s,
        {
            methods: {
                addFreeNumberRule(e, d) {
                    e.add('required', d || 0 === d, '请输入免费抽奖次数');
                    e.add('onlyNumber', d, '免费抽奖次数需为整数');
                    e.add('maxValue', d, 10, '免费抽奖次数不能大于10');
                    e.add('minValue', d, 0, '免费抽奖次数不能小于0');
                },
                addAddNumberRule(e, d) {
                    e.add('required', d, '请输入下单增加次数');
                    e.add('onlyNumber', d, '下单增加次数需为整数');
                    e.add('maxValue', d, 10, '下单增加次数不能大于10');
                    e.add('minValue', d, 1, '下单增加次数不能小于1');
                },
                addPrizeLimitRule(e, d) {
                    e.add('required', d, '请输入每位用户最多中奖次数');
                    e.add('onlyNumber', d, '每位用户最多中奖次数需为整数');
                    e.add('maxValue', d, 10, '每位用户最多中奖次数不能大于10');
                    e.add('minValue', d, 1, '每位用户最多中奖次数不能小于1');
                }
            }
        }
    ],
    p: {
        orderAddNumber: [0, ''],
        freeLotteryNumber: [0, ''],
        prizeLimitNumber: [0, '']
    },
    d: {
        orderAddNumber: '',
        freeLotteryNumber: '',
        prizeLimitNumber: ''
    },
    lifetimes: {
        attached() {
            var { orderAddNumber: e, freeLotteryNumber: d, prizeLimitNumber: r } = this;
            this.s({
                orderAddNumber: e,
                freeLotteryNumber: d,
                prizeLimitNumber: r
            });
        }
    },
    m: {
        validateFreeNumber(e) {
            this.validateSet(e, this.addFreeNumberRule);
        },
        validateAddNumber(e) {
            this.validateSet(e, this.addAddNumberRule);
        },
        validatePrizeLimit(e) {
            this.validateSet(e, this.addPrizeLimitRule);
        },
        validatePrizeNumbers() {
            var { freeLotteryNumber: e, orderAddNumber: r, prizeLimitNumber: a } = this;
            var i = new d.bN();
            this.addFreeNumberRule(i, e);
            this.addAddNumberRule(i, r);
            this.addPrizeLimitRule(i, a);
            var t = i.validate();
            if (t) {
                this.$showToast({
                    title: t
                });
            }
            return !t;
        },
        getPrizeNumbersValidResult() {
            return e({}, this);
        },
        validateSet(e, r) {
            var { value: a } = (0, d.g)(e);
            var i = new d.bN();
            r(i, a);
            var t = i.validate();
            if (t) {
                this.$showToast({
                    title: t
                });
            } else {
                this.handleStandardBlur(e);
            }
        }
    }
});
</script>
<style>
.hqh {
    background-color: #fff;
    margin-top: 24rpx;
    width: 100%;
}
.hqh .hqi {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 98rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.hqh .hqi .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    height: 34rpx;
    line-height: 34rpx;
}
.hqh .hqj {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    margin-left: 32rpx;
    padding-right: 32rpx;
}
.hqh .hqj:last-child {
    border-bottom: none;
}
.hqh .hqj .dl {
    color: #151516;
    font-size: 32rpx;
    height: 32rpx;
    line-height: 32rpx;
}
.hqh .hqj .right,
.hqh .hqj .right .hqk {
    align-items: center;
    display: flex;
}
.hqh .hqj .right .hqk {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    height: 64rpx;
    justify-content: space-between;
    padding: 0 16rpx;
    width: 172rpx;
}
.hqh .hqj .right .hqk .ash {
    color: #58595b;
    font-size: 30rpx;
    height: 30rpx;
    line-height: 30rpx;
}
.hqh .hqj .right .hqk .c {
    color: #9c9c9c;
}
.hqh .hqj .right .hqk .gn {
    font-weight: 400;
}
.hqh .hqj .right .f6,
.hqh .hqj .right .hqk .gn {
    color: #58595b;
    font-size: 30rpx;
    height: 30rpx;
    line-height: 30rpx;
}
.hqh .hqj .right .f6 {
    margin-right: 8rpx;
}
</style>
