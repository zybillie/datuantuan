<template>
    <view>
        <v :class="'_5 ' + (goodsInfo.isOffShelves ? '_4' : '')">
            <v @tap.native="handleCheckBuyGroup" class="bv9" v-if="singleGroupBuyShareData && singleGroupBuyShareData.isOthersGroup">
                <v class="jr">
                    <v class="abq" v-if="lastGroupPriceInYuan && lastGroupPriceInYuan !== '0'">
                        <v class="abr">￥</v>
                        <v class="abs">{{ lastGroupPriceInYuan }}</v>
                    </v>
                    <v class="avj">参与好友拼团</v>
                </v>
            </v>
            <block v-else>
                <v @tap.native="handleCheckBuySimple" class="bv8">
                    <v class="bv_" v-if="lastSkuPriceText && lastSkuPriceText !== '0'">
                        <v class="abr">￥</v>
                        <v class="abs">{{ lastSkuPriceText }}</v>
                    </v>
                    <v class="avj">单独购买</v>
                </v>
                <v @tap.native="handleCheckBuyGroup" class="_8">
                    <v class="abq" v-if="lastGroupPriceInYuan && lastGroupPriceInYuan !== '0'">
                        <v class="abr">￥</v>
                        <v class="abs">{{ lastGroupPriceInYuan }}</v>
                    </v>
                    <v class="avj">立即拼团</v>
                </v>
            </block>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        groupPriceInYuan: [
            0,
            '',
            function (t) {
                if (t) {
                    this.tb();
                }
            }
        ],
        skuPriceText: [
            0,
            '',
            function (t) {
                if (t) {
                    this.tb();
                }
            }
        ],
        targetSelectedSkuCount: [
            1,
            1,
            function (t) {
                if (t >= 1) {
                    this.tb();
                }
            }
        ],
        singleGroupBuyShareData: [3, {}],
        query: [3, {}],
        goodsInfo: [3, {}]
    },
    d: {
        lastSkuPriceText: '',
        lastGroupPriceInYuan: ''
    },
    m: {
        tb() {
            var { skuPriceText: e, groupPriceInYuan: i, targetSelectedSkuCount: u } = this;
            if (i && e) {
                this.s({
                    lastSkuPriceText: t.N.price(e * (u || 1)),
                    lastGroupPriceInYuan: t.N.price(i * (u || 1))
                });
            }
        },
        handleCheckBuySimple() {
            try {
                (0, t.K)({
                    type: 'group_buy_type',
                    tags: {
                        groupBuyType: 'simple'
                    }
                });
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
            if (this.goodsInfo.isOffShelves) {
                this.$showToast({
                    title: '商品已下架'
                });
            } else {
                this.$click({
                    page_el_sn: 4282732
                });
                this.t('handleCheckBuySimple');
            }
        },
        handleCheckBuyGroup: (0, t._)(function () {
            var that = this;
            try {
                (0, t.K)({
                    type: 'group_buy_type',
                    tags: {
                        groupBuyType: 'group'
                    }
                });
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
            var { singleGroupBuyShareData: i, goodsInfo: u = {}, query: r = {} } = that;
            if (!u.isOffShelves) {
                var a = 4282733;
                if (i && i.isOthersGroup) {
                    a = 4282734;
                }
                that.$click({
                    page_el_sn: a,
                    extParams: {
                        activity_no: r.collection_activity_no,
                        goods_id: u.goodsId
                    }
                });
                that.t('handleCheckBuyGroup');
                return (0, t.f)();
            }
            that.$showToast({
                title: '商品已下架'
            });
        })
    }
});
</script>
<style>
._5 {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding-top: 24rpx;
    width: 100%;
}
._5._4 ._8,
._5._4 .bv8,
._5._4 .bv9 {
    opacity: 0.6;
}
._5 ._8,
._5 .bv8 {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    font-size: 30rpx;
    font-weight: 400;
    justify-content: center;
    width: 340rpx;
}
._5 .bv8 {
    background: #fff;
    border: 2rpx solid #07c160;
    color: #07c160;
    height: 90rpx;
}
._5 .bv8 .bv_ {
    align-items: flex-end;
    display: flex;
    flex-direction: row;
    height: 30rpx;
    line-height: 30rpx;
}
._5 .bv8 .bv_ .abr {
    font-size: 24rpx;
    line-height: 24rpx;
}
._5 .bv8 .bv_ .abs {
    height: 30rpx;
    line-height: 30rpx;
}
._5 ._8 {
    background: #07c160;
    color: #fff;
    height: 90rpx;
}
._5 ._8 .abq {
    align-items: flex-end;
    display: flex;
    flex-direction: row;
    height: 30rpx;
}
._5 ._8 .abq .abr {
    font-size: 24rpx;
    height: 24rpx;
    line-height: 24rpx;
}
._5 ._8 .abq .abs {
    height: 30rpx;
    line-height: 30rpx;
}
._5 .bv9 {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 30rpx;
    font-weight: 400;
    height: 90rpx;
    width: 702rpx;
}
._5 .bv9,
._5 .bv9 .jr {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
._5 .bv9 .abq {
    align-items: flex-end;
    display: flex;
    flex-direction: row;
    height: 30rpx;
    line-height: 30rpx;
}
._5 .bv9 .abq .abr {
    font-size: 24rpx;
    height: 24rpx;
    line-height: 24rpx;
}
._5 .bv9 .abq .abs {
    font-size: 30rpx;
    height: 30rpx;
    line-height: 30rpx;
}
._5 .avj {
    line-height: 30rpx;
    margin-top: 6rpx;
}
</style>
