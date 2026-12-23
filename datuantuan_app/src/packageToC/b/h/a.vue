<template>
    <view>
        <v @tap.native="goToLocalLivingActivity" class="item">
            <j>
                <g externalClass="gzi" :externalStyle="(item.isSoldOut ? 'opacity: 0.6;' : '') + ' '" :src="item.cover"></g>
            </j>
            <v :class="'right ' + (item.isSoldOut ? 'gy-' : '')">
                <v class="apx">
                    <v class="t">{{ item.goodsName }}</v>
                    <v class="gzj">
                        <v class="a02" v-for="(tagItem, index) in item.serviceTagList" :key="index">{{ tagItem }}</v>
                        <v class="ddz" v-if="item.soldQuantityTip">已售{{ item.soldQuantityTip }}</v>
                    </v>
                </v>
                <v :class="'s- __' + type + ' __' + bottomSize">
                    <v class="agy">
                        <v class="gzk">
                            <v class="a4o">¥</v>
                            <v class="ka">{{ item.fmtSalePrice }}</v>
                        </v>
                        <v :class="'gzm __' + type + '-scene'">¥{{ item.fmtMarketPrice }}</v>
                        <v class="an2" v-if="NOT_VIP_INFO.fmtDiscount">{{ item.fmtDiscount }}折</v>
                    </v>
                    <v class="right">
                        <block v-if="type === 'c'">
                            <v class="aib" v-if="!item.isSoldOut">去抢购</v>
                            <v class="ayd" v-else>已售罄</v>
                        </block>
                        <v class="gzl" v-else-if="type === 'b'">
                            <v class="fxy">
                                <text style="font-weight: 400">赚</text>
                                <text style="transform: translateY(2rpx)">¥</text>
                                <text class="dj" style="transform: translateY(2rpx)">{{ item.fmtEarnPrice }}</text>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import g from '../../../e/bz/d';
import a from '../../../e/bv/e';
var o = require('../../../c');
(0, o.p)({
    p: {
        item: [3, {}],
        ownerUserNo: [0, ''],
        type: [0, 'c'],
        bottomSize: [0, ''],
        tracking: [3, {}]
    },
    d: {},
    m: {
        goToLocalLivingActivity() {
            var { item: i, ownerUserNo: t, tracking: e } = this;
            if (!i.goodsId || !t) {
                return this.$showToast({
                    title: '缺少必要参数，跳转失败'
                });
            }
            (0, o.O)({
                url: o.L.localLivingActivity,
                params: {
                    goods_id: i.goodsId,
                    owner_user_no: t
                }
            });
            this.$click({
                page_el_sn: e.goodsItem,
                extParams: {
                    goods_id: i.goodsId
                }
            });
        }
    }
});
</script>
<style>
.item {
    display: flex;
    justify-content: space-between;
    line-height: 1;
    margin-bottom: 32rpx;
}
.item:last-of-type {
    margin-bottom: 0;
}
.item .gzi {
    border-radius: 4px;
    height: 192rpx;
    width: 192rpx;
}
.item > .right {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.item > .right .apx .t {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 40rpx;
    margin-bottom: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 438rpx;
}
.item > .right .apx .gzj {
    align-items: center;
    color: #e9a500;
    display: flex;
    flex-wrap: wrap;
    font-size: 22rpx;
    width: 438rpx;
}
.item > .right .apx .gzj .a02 {
    border: 1px solid rgba(233, 165, 0, 0.32);
    border-radius: 2px;
    margin-right: 8rpx;
    padding: 3px;
    white-space: nowrap;
}
.item > .right .apx .gzj .ddz {
    color: #ff6722;
    flex-grow: 1;
    flex-shrink: 0;
    font-size: 22rpx;
    text-align: right;
}
.item > .right .s- {
    align-items: flex-end;
    display: flex;
    justify-content: space-between;
}
.item > .right .s-.__b .agy .gzk {
    color: #151516;
}
.item > .right .s-.__b .right .gzl {
    display: flex;
    justify-content: center;
    min-width: 136rpx;
    padding: 0 16rpx;
    width: auto;
}
.item > .right .s-.__b .right .gzl .fxy {
    align-items: baseline;
    color: #fff;
    display: flex;
    font-size: 24rpx;
}
.item > .right .s-.__b .right .gzl .fxy .dj {
    font-family: ktt-number;
    font-size: 30rpx;
    margin-left: 2rpx;
}
.item > .right .s-.__b.__small .agy {
    align-items: center;
}
.item > .right .s-.__b.__small .agy .gzk {
    font-size: 28rpx;
}
.item > .right .s-.__b.__small .agy .gzk .ka {
    font-size: 28rpx;
    margin-bottom: auto;
}
.item > .right .s-.__b.__small .agy .gzm {
    font-size: 24rpx;
}
.item > .right .s-.__b.__small .agy .an2 {
    font-size: 22rpx;
    padding: 6rpx;
}
.item > .right .s-.__b.__small .right .gzl .fxy .dj {
    font-size: 28rpx;
}
.item > .right .s- .agy {
    align-items: flex-end;
    display: flex;
    padding-bottom: 6rpx;
}
.item > .right .s- .agy .gzk {
    align-items: flex-end;
    color: #ff6722;
    display: flex;
    font-size: 36rpx;
    margin-right: 8rpx;
}
.item > .right .s- .agy .gzk .a4o {
    font-size: 24rpx;
    font-weight: 500;
}
.item > .right .s- .agy .gzk .ka {
    font-family: ktt-number;
    margin-bottom: -1px;
}
.item > .right .s- .agy .gzm {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-right: 8rpx;
    text-decoration: line-through;
}
.item > .right .s- .agy .gzm.__c-scene {
    margin-bottom: 1rpx;
}
.item > .right .s- .agy .an2 {
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 2px;
    color: #ff6722;
    font-size: 24rpx;
    padding: 4rpx 8rpx;
}
.item > .right .s- .right {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.item > .right .s- .right .ddz {
    color: #ff6722;
    font-size: 22rpx;
    margin-bottom: 8rpx;
}
.item > .right .s- .right .aib,
.item > .right .s- .right .gzl {
    background-color: #ff6722;
    border-radius: 4px;
    color: #fff;
    font-size: 26rpx;
    height: 50rpx;
    line-height: 50rpx;
    text-align: center;
    width: 128rpx;
}
.item > .right .s- .right .ayd {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 700;
}
.item > .right .s- .right .aib {
    transform: translateY(4rpx);
}
.item > .right.gy- .apx .t {
    color: #58595b;
}
.item > .right.gy- .apx .gzj {
    color: #9c9c9c;
}
.item > .right.gy- .apx .gzj .a02 {
    border: 1px solid rgba(0, 0, 0, 0.239);
}
.item > .right.gy- .apx .gzj .ddz {
    color: #9c9c9c;
}
.item > .right.gy- .s- {
    align-items: center;
}
.item > .right.gy- .s- .agy .gzk {
    color: #9c9c9c;
}
.item > .right.gy- .s- .agy .an2 {
    border: 1px solid rgba(0, 0, 0, 0.239);
    color: #9c9c9c;
}
</style>
