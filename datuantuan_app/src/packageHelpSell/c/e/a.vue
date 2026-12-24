<template>
    <view>
        <v @tap.native="handleChangeSelect" class="ek0">
            <v class="r8" v-if="showCheckbox">
                <m :select="isSelected"></m>
            </v>
            <v @tap.native.stop.prevent="parseEventDynamicCode($event, showCheckbox ? '' : 'gotoCaptainPage')" class="h">
                <j externalClass="h" :src="item.avatar"></j>
            </v>
            <v class="bpd">
                <v class="j2">{{ ownSellRecord.nickname }}</v>
                <v class="ek1">
                    成员
                    <text>{{ item.followerCnt }}</text>
                </v>
                <v class="c2f">
                    已帮卖
                    <text>¥{{ item.helpSellOrderAmt }}</text>
                    (共{{ item.helpSellOrderCnt }}单)
                </v>
                <v class="c7v">
                    专属佣金发放:
                    <text class="ek2">¥{{ item.extCommAmtYuan }}</text>
                </v>
                <v class="c7v">
                    团长专属佣金:
                    <text class="ek2">{{ item.extraRate || 0 }}%</text>
                </v>
            </v>
            <v @tap.native="setDataBooleanChange($event, { path: 'showBatchSetModal' })" class="dn8" data-path="showBatchSetModal" v-if="showExtraRateBtn">设置佣金</v>
        </v>
        <nt
            @close="setDataBooleanChange($event, { path: 'showBatchSetModal' })"
            @confirm="handleConfirm($event, { path: 'showBatchSetModal' })"
            data-path="showBatchSetModal"
            :inputRate="item.extraRate || ''"
            :maxExtraRate="maxExtraRate"
            v-if="showBatchSetModal"
        ></nt>
    </view>
</template>

<script>
import m from '../../../e/b4/c/a';
import c from '../../../e/b4/e/a';
import nt from '../n/a';
import j from '../../../e/b6/b';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
require('../../../n/bh/a');
var a = require('../../$/kd');
(0, t.p)({
    b: [t.a],
    p: {
        item: [3, {}],
        index: [1, 0],
        maxExtraRate: [1, 0],
        showExtraRateBtn: [2, false],
        showCheckbox: [2, false],
        isSelected: [2, false]
    },
    d: {
        showBatchSetModal: false
    },
    m: {
        handleConfirm(s) {
            var { rate: r } = (0, t.g)(s);
            var { index: i, item: h } = this;
            this.$baseRequest(
                e(
                    e({}, a.s),
                    {},
                    {
                        data: {
                            extra_supply_list: [
                                {
                                    extra_supply_rate: Math.round(1000 * parseFloat(r)),
                                    user_no: h.userNo
                                }
                            ]
                        }
                    }
                )
            ).then(() => {
                this.$showToast({
                    title: '设置成功'
                });
                this.t('setExtraBonus', {
                    index: i,
                    rate: r,
                    item: h
                });
                this.s({
                    showBatchSetModal: false
                });
            });
        },
        gotoCaptainPage() {
            var {
                item: { userNo: e = '' }
            } = this;
            (0, t.O)({
                url: t.L.captain,
                params: {
                    user_no: e
                }
            });
        },
        handleChangeSelect() {
            var { showCheckbox: e, isSelected: t, item: a } = this;
            if (e) {
                this.t('changeSelect', {
                    item: a,
                    isSelected: !t
                });
            }
        }
    }
});
</script>
<style>
.ek0 {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    padding: 32rpx;
}
.ek0 .r8 {
    align-items: center;
    display: flex;
    height: 76rpx;
    margin-right: 24rpx;
}
.ek0 .h {
    border-radius: 4rpx;
    height: 76rpx;
    width: 76rpx;
}
.ek0 .bpd {
    flex: 1;
    margin-left: 16rpx;
}
.ek0 .bpd .j2 {
    color: #151516;
    font-size: 28rpx;
    line-height: 28rpx;
    max-width: 200rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ek0 .bpd .ek1 {
    color: #9c9c9c;
    display: inline-block;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-right: 16rpx;
    margin-top: 22rpx;
}
.ek0 .bpd .ek1 text {
    color: #58595b;
    margin-left: 2rpx;
}
.ek0 .bpd .c2f {
    color: #9c9c9c;
    display: inline-block;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 22rpx;
}
.ek0 .bpd .c2f text {
    color: #58595b;
    margin-left: 2rpx;
}
.ek0 .bpd .c7v {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    padding-top: 22rpx;
}
.ek0 .bpd .c7v .ek2 {
    color: #ff6722;
}
.ek0 .dn8 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 136rpx;
}
</style>
