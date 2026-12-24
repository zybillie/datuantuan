<template>
    <view>
        <r style="display: contents">
            <el usePlace title="会员折扣范围设置"></el>
            <v class="d8s">
                <v @tap.native="handleChangeType($event, { type: VIP_DISCOUNT_GOODS_RANGE_TYPE.ALL })" class="h9" :data-type="VIP_DISCOUNT_GOODS_RANGE_TYPE.ALL">
                    <v class="t">{{ isLotteryChain ? '抽奖商品参与会员折扣' : '全部商品参与会员折扣' }}</v>
                    <v class="vr" v-if="vipDiscountGoodsRangeType === VIP_DISCOUNT_GOODS_RANGE_TYPE.ALL"></v>
                </v>
                <v @tap.native="handleChangeType($event, { type: VIP_DISCOUNT_GOODS_RANGE_TYPE.NO })" class="h9" :data-type="VIP_DISCOUNT_GOODS_RANGE_TYPE.NO">
                    <v class="t">{{ isLotteryChain ? '抽奖商品不参与会员折扣' : '全部商品均不参与会员折扣' }}</v>
                    <v class="vr" v-if="vipDiscountGoodsRangeType === VIP_DISCOUNT_GOODS_RANGE_TYPE.NO"></v>
                </v>
                <v @tap.native="handleAddGoods" class="h9" v-if="!isLotteryChain">
                    <v class="left">
                        <v class="t">部分商品不参与会员折扣</v>
                        <v class="d8t">
                            <text>{{ selectedGoodsList.length ? '已选' + selectedGoodsList.length + '件商品' : '去选择商品' }}</text>
                            <text class="d"></text>
                        </v>
                    </v>
                    <v class="vr" v-if="vipDiscountGoodsRangeType === VIP_DISCOUNT_GOODS_RANGE_TYPE.PART"></v>
                </v>
                <t></t>
                <v class="s-">
                    <v @tap.native="onConfirm" class="zw">确定</v>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../$/a5');
var e = require('../../../c');
require('../../../n/bh/a');
var s = require('../../c');
(0, t.p)({
    pageProperties: s.cR,
    data: {
        selectedGoodsList: [],
        deleteedGoodsList: [],
        VIP_DISCOUNT_GOODS_RANGE_TYPE: s.bO,
        vipDiscountGoodsRangeType: s.bO.ALL,
        isLotteryChain: false
    },
    staticData: {
        allGoodsList: [],
        selectedIdxs: []
    },
    onLoad() {
        if (this.cancelGroupBuySetting) {
            this.cancelGroupBuySetting();
        }
        this.cancelGroupBuySetting = e.J.listenOnce(133, (t) => {
            var { allGoodsList: s, settedIdxs: i, selectedIdxs: a = [], activityInfo: o = {}, vipDiscountGoodsRangeType: c, isLotteryChain: d } = t;
            (s = (0, e.dB)(s)).forEach((t) => {
                delete t.goodsActivityType;
            });
            this.staticData.allGoodsList = s;
            this.staticData.selectedIdxs = i.concat(a);
            this.staticData.activityInfo = o;
            this.setData({
                selectedGoodsList: this.staticData.selectedIdxs.map((t, e) => ({
                    goods: s[t],
                    idx: e
                })),
                vipDiscountGoodsRangeType: c,
                isLotteryChain: d
            });
            e.J.cancelEvent(133);
        });
        this.addPickerListener();
    },
    onUnload() {
        if (this.cancelGroupBuySetting) {
            this.cancelGroupBuySetting();
        }
        if (this.cancelGroupBuyPickerSave) {
            this.cancelGroupBuyPickerSave();
        }
        if (this.cancelSetSkuToCreateActivityV2) {
            this.cancelSetSkuToCreateActivityV2();
        }
    },
    handleChangeType(t) {
        var { type: s } = (0, e.g)(t);
        this.setData({
            vipDiscountGoodsRangeType: parseInt(s, 10)
        });
    },
    addPickerListener() {
        if (this.cancelGroupBuyPickerSave) {
            this.cancelGroupBuyPickerSave();
        }
        this.cancelGroupBuyPickerSave = e.J.listenOnce(137, (t) => {
            var { allGoodsList: i, addedIdxs: a, activityInfo: o, deleteIdxs: c } = t;
            this.staticData.allGoodsList = i;
            this.staticData.activityInfo = o;
            var { selectedGoodsList: d } = this;
            var n = d
                .filter((t) => -1 === c.indexOf(t.idx))
                .concat(
                    a.map((t) => ({
                        goods: i[t],
                        idx: t
                    }))
                );
            var r = c.map((t) => ({
                goods: i[t],
                idx: t
            }));
            this.staticData.selectedIdxs = n.map((t) => t.idx);
            this.setData({
                selectedGoodsList: n,
                deleteedGoodsList: r,
                vipDiscountGoodsRangeType: s.bO.PART
            });
            e.J.cancelEvent(137);
        });
    },
    handleAddGoods() {
        e.J.trigger(136, {
            allGoodsList: this.staticData.allGoodsList,
            selectedIdxs: this.staticData.selectedIdxs,
            activityInfo: this.staticData.activityInfo
        });
        this.addPickerListener();
        (0, e.O)({
            url: e.L.goodsPicker,
            params: {
                need_back: 1,
                can_remove: 1,
                goods_pick_type: s.b2.IGNORE_VIP_DISCOUNT
            }
        });
    },
    onConfirm() {
        var { selectedGoodsList: t, deleteedGoodsList: i, vipDiscountGoodsRangeType: a } = this;
        if (a === s.bO.PART && !t.length) {
            return this.$showToast({
                title: '请先选择商品'
            });
        }
        e.J.triggerOnce(135, {
            selectedGoodsList: t,
            deleteedGoodsList: i,
            vipDiscountGoodsRangeType: a
        });
        (0, e.dy)();
    }
});
</script>
<style>
.d8s {
    padding-bottom: 138rpx;
}
.h9 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    min-height: 96rpx;
    padding: 0 32rpx;
}
.h9:last-child {
    border-bottom: none;
}
.h9 .d8t {
    align-items: center;
    color: #58595b;
    display: flex;
    padding-bottom: 32rpx;
}
.h9 .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bb41.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
.h9 .t {
    padding: 32rpx 0;
}
.s- {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 10;
}
.zw {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 90rpx;
    margin: 24rpx;
    text-align: center;
}
</style>
