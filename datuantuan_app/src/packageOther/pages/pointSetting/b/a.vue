<template>
    <view>
        <c useDefaultBg :showClose="false">
            <v class="hwq">
                <v class="t">{{ isModify ? '修改' : '设置' }}{{ PRIZE_TYPE_DESC[prizeType] }}</v>
                <v class="dd">
                    <block v-if="!isModify">
                        <block v-if="prizeType === PRIZE_TYPE.DISCOUNT">
                            <v class="hwr">
                                <v class="left">优惠金额</v>
                                <v class="right">
                                    <v class="eo">满</v>
                                    <input
                                        @blur="handleInput"
                                        class="hon"
                                        data-target-key="formatCouponThreshold"
                                        placeholder="请输入"
                                        placeholderClass="aam"
                                        type="digit"
                                        :value="formatCouponThreshold"
                                    />
                                    <v class="v6">元</v>
                                </v>
                            </v>
                            <v class="hwr">
                                <v class="left"></v>
                                <v class="right">
                                    <v class="eo">减</v>
                                    <input
                                        @blur="handleInput"
                                        class="hon"
                                        data-target-key="formatCouponAmount"
                                        placeholder="请输入"
                                        placeholderClass="aam"
                                        type="digit"
                                        :value="formatCouponAmount"
                                    />
                                    <v class="v6">元</v>
                                </v>
                            </v>
                        </block>
                        <v class="hwr" v-else-if="prizeType === PRIZE_TYPE.CASH">
                            <v class="left">优惠金额</v>
                            <v class="right">
                                <input
                                    @blur="handleInput"
                                    class="hon"
                                    data-target-key="formatCouponAmount"
                                    placeholder="请输入"
                                    placeholderClass="aam"
                                    type="digit"
                                    :value="formatCouponAmount"
                                />
                                <v class="v6">元</v>
                            </v>
                        </v>
                    </block>
                    <block v-else>
                        <v class="hwr">
                            <v class="left">优惠金额</v>
                            <v class="hww" v-if="prizeType === PRIZE_TYPE.CASH">
                                <v class="ka">{{ formatCouponAmount }}</v>
                                <v class="v6">元</v>
                            </v>
                            <v class="hww" v-else>
                                <v class="v6">满</v>
                                <v class="ka">{{ formatCouponThreshold }}</v>
                                <v class="v6">减</v>
                                <v class="ka">{{ formatCouponAmount }}</v>
                                <v class="v6">元</v>
                            </v>
                        </v>
                        <v class="hwu">
                            <v class="left">使用期限</v>
                            <v class="hww">
                                {{ availablePeriod }}
                                <v class="v6">天</v>
                            </v>
                        </v>
                    </block>
                    <v class="hws">
                        <v class="left">上架数量</v>
                        <v class="right">
                            <input @blur="handleInput" data-target-key="prizeQuantity" placeholder="请输入" placeholderClass="aam" type="number" :value="prizeQuantity" />
                            <v class="v6">张</v>
                        </v>
                    </v>
                    <v class="hwu" v-if="!isModify">
                        <v class="left">使用期限</v>
                        <v class="right">
                            <input @blur="handleInput" data-target-key="availablePeriod" placeholder="请输入" placeholderClass="aam" type="number" :value="availablePeriod" />
                            <v class="v6">天</v>
                        </v>
                    </v>
                    <v class="hwt">
                        <v class="left">兑换需积分</v>
                        <v class="right">
                            <input @blur="handleInput" data-target-key="costPoints" placeholder="请输入" placeholderClass="aam" type="number" :value="costPoints" />
                            <v class="v6">分</v>
                        </v>
                    </v>
                    <v class="hwv">
                        <v class="left">上架时间</v>
                        <v @tap.native="onStartClick" class="right">
                            {{ prizeStartTime ? prizeStartTime : '请输入上架时间' }}
                            <v class="d"></v>
                        </v>
                    </v>
                </v>
                <v class="z">
                    <v @tap.native="close" class="a76">取消</v>
                    <v @tap.native="confirm" class="uo">确定</v>
                </v>
            </v>
        </c>
        <v class="f2h">
            <g3
                hideText
                @change="onPrizeStartTimeChange($event, { path: 'prizeStartTime', tagId: 'prize-time' })"
                data-path="prizeStartTime"
                id="prize-time"
                :startTime="defaultStartTime"
                :value="prizeStartTime"
            ></g3>
        </v>
    </view>
</template>

<script>
import __wtu_imp_c from '../../../../e/b4/e/a';
import g3 from '../../../$/ct';
import a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/a');
var e = require('../../../../@babel/runtime/w');
var i = require('../../../../c');
var r = require('../../../c');
(0, i.p)({
    p: {
        prize: [
            3,
            {},
            function (t) {
                this.s(
                    e(
                        e({}, t),
                        {},
                        {
                            prizeStartTime: i.N.formatTime(t.prizeStartTime, 'YYYY/MM/dd hh:mm'),
                            isModify: !!t.prizeNo
                        }
                    )
                );
                this.checkStartTime(t.prizeStartTime);
            }
        ]
    },
    d: {
        PRIZE_TYPE: r.b0,
        PRIZE_TYPE_DESC: r.b1,
        isModify: false,
        prizeType: r.b0.CASH,
        costPoints: '',
        formatCouponThreshold: '',
        formatCouponAmount: '',
        availablePeriod: '',
        prizeQuantity: '',
        prizeStartTime: i.N.formatTime(Date.now(), 'YYYY/MM/dd hh:mm'),
        defaultStartTime: i.N.formatTime(Date.now(), 'YYYY/MM/dd hh:mm')
    },
    lifetimes: {},
    m: {
        close() {
            this.t('cancel');
        },
        onStartClick() {
            this.startPicker || (this.startPicker = this.zpSelectComponent('#prize-time'));
            if (this.startPicker) {
                this.startPicker.toggle(true);
            }
        },
        confirm: (0, i.bV)(function () {
            if (!this.submiting) {
                this.submiting = true;
                var { prizeNo: t, prizeType: e, prizeQuantity: a } = this.prize || {};
                var { formatCouponAmount: o, formatCouponThreshold: s, prizeQuantity: n, availablePeriod: m, costPoints: p, isModify: h, prizeStartTime: u } = this;
                var c =
                    (0, r.b2)({
                        prizeType: e,
                        couponAmount: o ? Math.round(100 * o) : '',
                        couponThreshold: e === r.b0.DISCOUNT ? Math.round(100 * parseFloat(s || 0, 10)) : 0
                    }) ||
                    (0, r.b3)({
                        prizeQuantity: n
                    }) ||
                    (!h &&
                        (0, r.b4)({
                            availablePeriod: m
                        })) ||
                    (0, r.b5)({
                        costPoints: p
                    });
                if (c) {
                    this.submiting = false;
                    return void this.$showToast({
                        title: c
                    });
                }
                if (t) {
                    var l = {
                        prizeNo: t,
                        prizeType: e,
                        prevPrizeQuantity: a,
                        prizeQuantity: parseInt(n, 10),
                        costPoints: parseInt(p, 10),
                        prizeStartTime: (0, i.bW)(u).getTime()
                    };
                    this.t('confirm', {
                        prize: l
                    });
                } else {
                    var T = {
                        prizeType: e,
                        formatCouponAmount: o,
                        couponAmount: Math.round(100 * parseFloat(o, 10)),
                        prizeQuantity: parseInt(n, 10),
                        availablePeriod: parseInt(m, 10),
                        costPoints: parseInt(p, 10),
                        prizeStartTime: (0, i.bW)(u).getTime()
                    };
                    if (e === r.b0.DISCOUNT) {
                        T.formatCouponThreshold = s;
                        T.couponThreshold = Math.round(100 * parseFloat(s, 10));
                    }
                    this.t('confirm', {
                        prize: T
                    });
                }
                this.submiting = false;
            }
        }, 200),
        checkStartTime(t) {
            var e = Date.now();
            if (t < e) {
                e = t;
            }
            this.s({
                defaultStartTime: i.N.formatTime(e, 'YYYY/MM/dd hh:mm')
            });
        },
        onPrizeStartTimeChange(t) {
            var e = i.N.formatTime(Date.now(), 'YYYY/MM/dd hh:mm');
            var { value: r = e } = (0, i.g)(t);
            this.s({
                prizeStartTime: r.replace(/-/g, '/')
            });
        },
        handleInput(e) {
            var r;
            var { targetKey: a, value: o } = (0, i.g)(e);
            switch (a) {
                case 'prizeQuantity':
                case 'costPoints':
                case 'availablePeriod':
                    r = o ? parseInt(o, 10) : '';
                    break;
                case 'formatCouponAmount':
                case 'formatCouponThreshold':
                    r = o ? parseFloat(o || 0, 10) : '';
            }
            this.s(t({}, a, r));
        }
    }
});
</script>
<style>
.hwq {
    background-color: #fff;
    border-radius: 16rpx;
    left: 50%;
    line-height: 1;
    padding-top: 48rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 580rpx;
}
.hwq .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    margin-bottom: 48rpx;
    text-align: center;
}
.hwq .dd {
    padding: 0 30rpx;
}
.hwq .dd .hwr,
.hwq .dd .hws,
.hwq .dd .hwt,
.hwq .dd .hwu,
.hwq .dd .hwv {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    justify-content: flex-start;
    margin-bottom: 24rpx;
}
.hwq .dd .hwr .left,
.hwq .dd .hws .left,
.hwq .dd .hwt .left,
.hwq .dd .hwu .left,
.hwq .dd .hwv .left {
    color: #151516;
    font-size: 30rpx;
    height: 66rpx;
    line-height: 66rpx;
    width: 180rpx;
}
.hwq .dd .hwr .right,
.hwq .dd .hws .right,
.hwq .dd .hwt .right,
.hwq .dd .hwu .right,
.hwq .dd .hwv .right {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 66rpx;
    justify-content: space-between;
    line-height: 66rpx;
    padding: 0 16rpx;
    width: 340rpx;
}
.hwq .dd .hwr .right input,
.hwq .dd .hws .right input,
.hwq .dd .hwt .right input,
.hwq .dd .hwu .right input,
.hwq .dd .hwv .right input {
    caret-color: var(--theme-color-green, #07c160);
    width: 100%;
}
.hwq .dd .hwr .right .aam,
.hwq .dd .hws .right .aam,
.hwq .dd .hwt .right .aam,
.hwq .dd .hwu .right .aam,
.hwq .dd .hwv .right .aam {
    color: #9c9c9c;
}
.hwq .dd .hwr .right .eo,
.hwq .dd .hws .right .eo,
.hwq .dd .hwt .right .eo,
.hwq .dd .hwu .right .eo,
.hwq .dd .hwv .right .eo {
    color: #58595b;
    margin-right: 16rpx;
}
.hwq .dd .hwr .right .hon,
.hwq .dd .hws .right .hon,
.hwq .dd .hwt .right .hon,
.hwq .dd .hwu .right .hon,
.hwq .dd .hwv .right .hon {
    caret-color: #ff6722;
    color: #ff6722;
}
.hwq .dd .hwr .right .v6,
.hwq .dd .hws .right .v6,
.hwq .dd .hwt .right .v6,
.hwq .dd .hwu .right .v6,
.hwq .dd .hwv .right .v6 {
    color: #58595b;
    margin-left: 16rpx;
}
.hwq .dd .hwr .hww,
.hwq .dd .hws .hww,
.hwq .dd .hwt .hww,
.hwq .dd .hwu .hww,
.hwq .dd .hwv .hww {
    align-items: center;
    display: flex;
    height: 66rpx;
    justify-content: flex-start;
    line-height: 66rpx;
}
.hwq .dd .hwr .hww .ka,
.hwq .dd .hws .hww .ka,
.hwq .dd .hwt .hww .ka,
.hwq .dd .hwu .hww .ka,
.hwq .dd .hwv .hww .ka {
    color: #ff6722;
}
.hwq .dd .hwr .hww .v6,
.hwq .dd .hws .hww .v6,
.hwq .dd .hwt .hww .v6,
.hwq .dd .hwu .hww .v6,
.hwq .dd .hwv .hww .v6 {
    color: #58595b;
}
.hwq .dd .hwv {
    display: flex;
    justify-content: space-between;
    margin-bottom: 48rpx;
}
.hwq .dd .hwv .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d74e.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    width: 16rpx;
}
.hwq .z {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
    height: 112rpx;
    justify-content: center;
    width: 100%;
}
.hwq .z .a76,
.hwq .z .uo {
    color: #9c9c9c;
    font-size: 34rpx;
    height: 100%;
    line-height: 112rpx;
    text-align: center;
    width: 50%;
}
.hwq .z .uo {
    border-left: 1px solid rgba(0, 0, 0, 0.04);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.f2h {
    position: fixed;
    z-index: 100000;
}
</style>
