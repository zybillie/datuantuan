<template>
    <view>
        <p @close="hide" :show="show">
            <v class="gm" slot="body">
                <v class="fo">
                    <v class="t">{{ item.subActivityType === 9 && toC ? '选择要撤排的商品' : '选择商品' }}</v>
                    <v @tap.native="hide" class="bq">
                        <v class="aqn r_"></v>
                        <v class="aqn aqo"></v>
                    </v>
                </v>
                <scroll-view scrollY class="abd">
                    <v class="a-k" v-if="item.subActivityType !== 9">
                        <eh canFold isB isRefund :item="item" :parentOrderSn="item.parentOrderSn" wrapClass="a-l"></eh>
                    </v>
                    <v class="suborder-list-wrap">
                        <v
                            @tap.native="u7($event, { index })"
                            :class="'abe ' + (subOrder.availableCancelNumber <= 0 ? 'a-w' : '')"
                            :data-index="index"
                            v-for="(subOrder, index) in subOrderMapList"
                            :key="index"
                        >
                            <v :class="'r8 ' + (subOrder.isSelected ? 'lz' : '') + ' ' + (subOrder.availableCancelNumber <= 0 ? 'b' : '')"></v>

                            <v class="a-m">
                                <v class="left">
                                    <v :class="'adg ' + (subOrder.availableCancelNumber <= 0 ? 'ant' : '')">
                                        <v class="a-n">
                                            <v :class="'a-o ' + (subOrder.isSelected ? 'a5d' : '')">
                                                <text>{{ subOrder.goodsName }}</text>
                                                <text v-if="subOrder.goodsSpecification">({{ subOrder.goodsSpecification }})</text>
                                            </v>
                                            <v class="dj">+{{ subOrder.goodsNumber }}件</v>
                                        </v>
                                        <v class="a-p" v-if="item.subActivityType !== 9">
                                            <block v-if="subOrder.verificationNumber !== subOrder.goodsNumber">
                                                <text class="a-q" v-if="subOrder.verificationNumber > 0">已核销{{ subOrder.verificationNumber }}件</text>
                                                <text class="a-q" v-if="subOrder.verificationNumber > 0 && subOrder.needVerificationNumber > 0">，</text>
                                                <text class="a-q" v-if="subOrder.needVerificationNumber > 0">待核销{{ subOrder.needVerificationNumber }}件</text>
                                            </block>
                                            <text class="a-q" v-else>已全部核销</text>
                                        </v>
                                    </v>
                                </v>
                                <v class="right">
                                    <v class="a-t">
                                        <button
                                            @tap.stop.prevent="u9"
                                            class="aks"
                                            :data-index="index"
                                            :data-type="OPERATION_TYPE.MINUS"
                                            :disabled="subOrder.operateCancelNumber <= 1"
                                            hoverClass="a-v"
                                        ></button>
                                        <v :class="'akr ' + (subOrder.availableCancelNumber <= 0 ? 'ab' : '')">{{ subOrder.operateCancelNumber }}</v>
                                        <button
                                            @tap.stop.prevent="u9"
                                            class="a-u"
                                            :data-index="index"
                                            :data-type="OPERATION_TYPE.PLUS"
                                            :disabled="subOrder.operateCancelNumber >= subOrder.availableCancelNumber"
                                            hoverClass="a-v"
                                        ></button>
                                    </v>
                                    <v class="a-r" v-if="subOrder.cancelStatus === SUBORDER_CANCEL_STATUS.CANCELLED">已全部取消</v>
                                    <v class="a-r" v-else-if="subOrder.alreadyCancelNumber">已取消{{ subOrder.alreadyCancelNumber }}件</v>
                                </v>
                            </v>
                        </v>
                    </v>
                </scroll-view>
                <v class="ha">
                    <v @tap.native="handleSelectAll" class="azs">
                        <v :class="'a-x ' + (isSelectedAllDisable ? 'b' : isSelectedAll ? 'lz' : '')"></v>
                        <v class="lj">全选</v>
                    </v>
                    <v class="azw">
                        <v class="a-y">共{{ selectedCancelNumber }}件</v>
                        <button @tap="confirm" class="aa" :disabled="disableConfirm">
                            {{ disableConfirm ? '请选择商品' : item.subActivityType === 9 && toC ? '确认撤排' : '确认取消' }}
                        </button>
                    </v>
                </v>
            </v>
        </p>
        <ei
            @close="closeConfirmDialog"
            @submit="u6"
            :selectedCancelSubOrder="selectedCancelSubOrder"
            :subActivityType="item.subActivityType"
            :toC="toC"
            v-if="confirmDialogVisible"
        ></ei>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import eh from './b1';
import ei from './b9';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
var a = (e) => ((e.isSelected = false), (e.operateCancelNumber = e.availableCancelNumber || 0), e);
var l = {
    PLUS: 'plus',
    MINUS: 'minus'
};
(0, e.p)({
    componentId: e.al.singleCancelDialog,
    p: {
        item: [3, {}],
        toC: [2, false]
    },
    d: {
        OPERATION_TYPE: l,
        SUBORDER_CANCEL_STATUS: e.d8,
        show: false,
        subOrderMapList: [],
        selectSubOrderMap: [],
        isSelectedAll: false,
        isSelectedAllDisable: false,
        disableConfirm: true,
        selectedCancelNumber: 0,
        suggestText: '',
        selectedCancelSubOrder: [],
        confirmDialogVisible: false
    },
    showCancelConfirmDialogLock: false,
    attached() {
        var {
            item: { subOrderList: e = [] }
        } = this;
        this.s({
            subOrderMapList: (e || []).map(a),
            isSelectedAllDisable: e.every((e) => e.availableCancelNumber <= 0)
        });
    },
    ready() {
        this.s({
            show: true
        });
    },
    m: {
        hide() {
            this.t('close');
        },
        confirm() {
            var { subOrderMapList: e = [] } = this;
            var a = e.filter((e) => e.isSelected && e.availableCancelNumber > 0);
            this.s({
                selectedCancelSubOrder: a,
                confirmDialogVisible: true
            });
        },
        u6() {
            var { selectedCancelSubOrder: e, selectedCancelNumber: a } = this;
            this.t('confirm', {
                selectedCancelSubOrder: e,
                selectedCancelNumber: a
            });
        },
        closeConfirmDialog() {
            this.s({
                confirmDialogVisible: false
            });
        },
        u7(a) {
            var { index: l } = (0, e.g)(a);
            var { subOrderMapList: s = [] } = this;
            if (!(s[l].availableCancelNumber <= 0)) {
                s[l].isSelected = !s[l].isSelected;
                var t = {};
                t.subOrderMapList = s;
                this.s(t);
                this.updateSelectAllStatus();
                this.u5();
                this.u8();
            }
        },
        updateSelectAllStatus() {
            var { subOrderMapList: e = [] } = this;
            var a = e.filter((e) => e.availableCancelNumber > 0).every((e) => e.isSelected);
            this.s({
                isSelectedAll: a
            });
        },
        u5() {
            var { subOrderMapList: e = [] } = this;
            var a = 0;
            e.filter((e) => e.isSelected && e.availableCancelNumber > 0).forEach((e) => {
                a += e.operateCancelNumber || 0;
            });
            this.s({
                selectedCancelNumber: a
            });
        },
        handleSelectAll() {
            var { subOrderMapList: e = [], isSelectedAll: a, isSelectedAllDisable: l } = this;
            l ||
                (e.forEach((e) => {
                    e.availableCancelNumber <= 0 || (e.isSelected = !a);
                }),
                this.s({
                    isSelectedAll: !a,
                    subOrderMapList: e
                }),
                this.u8(),
                this.u5());
        },
        u8() {
            var { subOrderMapList: e } = this;
            var a = !e.some((e) => !(e.availableCancelNumber <= 0) && (!!e.isSelected || void 0));
            this.s({
                disableConfirm: a
            });
        },
        u9(a) {
            var { index: s, type: t } = (0, e.g)(a);
            var { subOrderMapList: i = [] } = this;
            i[s].availableCancelNumber <= 0 ||
                ((i[s].isSelected = true),
                t === l.PLUS
                    ? i[s].operateCancelNumber <= i[s].availableCancelNumber && i[s].operateCancelNumber++
                    : t === l.MINUS && i[s].operateCancelNumber >= 1 && i[s].operateCancelNumber--,
                this.s({
                    subOrderMapList: i
                }),
                this.updateSelectAllStatus(),
                this.u5(),
                this.u8());
        }
    }
});
</script>
<style>
button,
button::after {
    border: none;
    margin: 0;
}
.gm {
    background-color: #fff;
}
.gm .fo {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    flex-basis: 112rpx;
    flex-grow: 0;
    flex-shrink: 0;
    font-size: 36rpx;
    font-weight: 500;
    justify-content: space-between;
    padding: 30rpx 26rpx 20rpx 32rpx;
}
.gm .fo .bq {
    height: 60rpx;
    position: relative;
    width: 60rpx;
}
.gm .fo .bq .aqn {
    background: #9c9c9c;
    height: 4rpx;
    position: absolute;
    right: 0;
    top: 50%;
    transform-origin: center center;
    width: 40rpx;
}
.gm .fo .bq .aqn.r_ {
    transform: rotate(45deg);
}
.gm .fo .bq .aqn.aqo {
    transform: rotate(-45deg);
}
.gm .abd {
    height: 65vh;
    padding-bottom: env(safe-area-inset-bottom);
}
.gm .abd .a-k .a-l {
    border-bottom: 24rpx solid #f7f7f7;
}
.gm .abd .abe {
    display: flex;
}
.gm .abd .abe .r8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9477.png.slim.png');
    background-position: 32rpx 40rpx;
    background-repeat: no-repeat;
    background-size: 36rpx;
    box-sizing: initial;
    height: 36rpx;
    padding: 40rpx 16rpx 40rpx 32rpx;
    width: 36rpx;
}
.gm .abd .abe .r8.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
}
.gm .abd .abe .r8.b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a7e7.png.slim.png');
}
.gm .abd .abe .a-m {
    display: flex;
    flex: 1;
    justify-content: space-between;
    padding: 16rpx 16rpx 32rpx 0;
}
.gm .abd .abe .a-m .left .adg {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    word-break: break-all;
}
.gm .abd .abe .a-m .left .adg .a-n {
    display: flex;
    line-height: 42rpx;
    padding-top: 20rpx;
}
.gm .abd .abe .a-m .left .adg .a-n .a-o {
    max-width: 354rpx;
}
.gm .abd .abe .a-m .left .adg .a-n .a-o text {
    color: #151516;
    font-size: 30rpx;
}
.gm .abd .abe .a-m .left .adg .a-n .a-o.a5d {
    font-weight: 700;
}
.gm .abd .abe .a-m .left .adg .a-n .dj {
    color: #151516;
    font-weight: 500;
    padding-left: 10rpx;
}
.gm .abd .abe .a-m .left .adg .a-p {
    padding: 14rpx 0 0;
}
.gm .abd .abe .a-m .left .adg .a-p .a-q {
    color: #9c9c9c;
    font-size: 26rpx;
}
.gm .abd .abe .a-m .left .adg.ant {
    color: #9c9c9c;
}
.gm .abd .abe .a-m .right {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
}
.gm .abd .abe .a-m .right .a-r {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    padding: 0 16rpx 0 0;
}
.gm .abd .abe .a-m .right .a-t {
    align-items: center;
    display: flex;
}
.gm .abd .abe .a-m .right .a-t button.a-v::after {
    border: 32rpx solid #fff;
    box-sizing: initial;
    content: '';
    display: block;
    height: 88rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 96rpx;
}
.gm .abd .abe .a-m .right .a-t .aks {
    background-color: #fff;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6967.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 44rpx;
    box-sizing: initial;
    height: 44rpx;
    padding: 16rpx;
    position: relative;
    width: 48rpx;
}
.gm .abd .abe .a-m .right .a-t .aks.a-v {
    background-color: #dedede;
}
.gm .abd .abe .a-m .right .a-t .akr {
    color: #151516;
    font-size: 28rpx;
    text-align: center;
    width: 50rpx;
}
.gm .abd .abe .a-m .right .a-t .akr.ab {
    color: #9c9c9c;
}
.gm .abd .abe .a-m .right .a-t .a-u {
    background-color: #fff;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2ac9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 44rpx;
    box-sizing: initial;
    height: 44rpx;
    padding: 16rpx;
    width: 48rpx;
}
.gm .abd .abe .a-m .right .a-t .a-u.a-v {
    background-color: #dedede;
}
.gm .abd .abe:not(:first-of-type) .a-m {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gm .abd .abe.a-w .a-m .left .adg .a-n .a-o text,
.gm .abd .abe.a-w .a-m .left .adg .a-n .dj {
    color: #9c9c9c;
}
.gm .ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 24rpx 0;
}
.gm .ha,
.gm .ha .azs {
    align-items: center;
    display: flex;
}
.gm .ha .azs .a-x {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9477.png.slim.png');
    background-position: 32rpx 20rpx;
    background-repeat: no-repeat;
    background-size: 36rpx;
    box-sizing: initial;
    height: 36rpx;
    padding: 20rpx 16rpx 20rpx 32rpx;
    width: 36rpx;
}
.gm .ha .azs .a-x.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
}
.gm .ha .azs .a-x.b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a7e7.png.slim.png');
}
.gm .ha .azs .lj {
    color: #58595b;
    font-size: 28rpx;
}
.gm .ha .azw {
    align-items: center;
    display: flex;
    padding-right: 24rpx;
}
.gm .ha .azw .a-y {
    color: #58595b;
    font-size: 28rpx;
    padding-right: 24rpx;
}
.gm .ha .azw .aa {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 30rpx;
    height: 90rpx;
    line-height: 90rpx;
    width: 234rpx;
}
@media only screen and (min-device-height: 812px) {
    .gm .ha {
        padding-bottom: calc(24rpx + env(safe-area-inset-bottom)) !important;
    }
}
</style>
