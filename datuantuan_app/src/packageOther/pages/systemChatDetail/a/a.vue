<template>
    <view>
        <p @close="lW" :show="show">
            <v class="l3" slot="body">
                <v class="fo">
                    <v class="l4">变更明细</v>
                    <v class="mc">{{ modifyRecordObject.operateTimeStr }}</v>
                    <v @tap.native="lW" class="l5">
                        <v class="g0"></v>
                    </v>
                </v>
                <scroll-view scrollY class="l6">
                    <v class="l7" v-if="modifyRecordObject.addGoodsDiffList.length">
                        <v class="l8">
                            <v class="ly"></v>
                            <v class="mb">新增商品</v>
                        </v>
                        <v class="md">
                            <v class="hxs" style="margin-top: 8rpx" v-for="(item, index) in modifyRecordObject.addGoodsDiffList" :key="index">{{ item.goodsName }}</v>
                            <v class="hxq" v-if="modifyRecordObject.hadMoreAddGoodsRecord">...</v>
                        </v>
                    </v>
                    <v class="l7" v-if="modifyRecordObject.addSkuDiffList.length">
                        <v class="l8">
                            <v class="ly"></v>
                            <v class="mb">新增商品规格</v>
                        </v>
                        <v class="md">
                            <v v-for="(item, index) in modifyRecordObject.addSkuDiffList" :key="index">
                                <v class="hxr">{{ item.goodsName }}</v>

                                <v class="hxs" style="margin-top: 8rpx" v-for="(skuitem, index1) in item.skuDiffList" :key="index1">{{ skuitem.skuChangeStr }}</v>

                                <v class="hxq" v-if="item.hasMoreSkuRecord">...</v>
                            </v>
                        </v>
                    </v>
                    <v class="l7" v-if="modifyRecordObject.modifyPriceDiffList.length">
                        <v class="l8">
                            <v class="ly"></v>
                            <v class="mb">商品供货价变更</v>
                        </v>
                        <v class="md" v-for="(item, index) in modifyRecordObject.modifyPriceDiffList" :key="index">
                            <v class="hxr">{{ item.goodsName }}</v>

                            <v class="mj dha">
                                <v class="mn mk">
                                    <v class="hxt">规格</v>
                                    <v class="mo"></v>
                                    <v class="hxu">变更前</v>
                                    <v class="mo"></v>
                                    <v class="hxu">变更后</v>
                                </v>
                                <v class="mk" v-for="(skuDiffItem, index1) in item.skuDiffList" :key="index1">
                                    <v class="hxt">{{ skuDiffItem.specNameListStr || '未设置' }}</v>

                                    <v class="mo"></v>

                                    <v class="hxu">{{ skuDiffItem.oldPriceStr }}</v>

                                    <v class="mo"></v>

                                    <v class="hxu yw">{{ skuDiffItem.newPriceStr }}</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <t></t>
                </scroll-view>
                <v class="hxv">
                    <v @tap.native="Qi" class="d-m">修改团</v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var i = require('../../../../c');
(0, i.p)({
    pageNumber: 1,
    p: {
        show: [2, false],
        modifyRecordObject: [
            3,
            {},
            function (i) {
                if (i) {
                    this.fmtRecordList(i);
                }
            }
        ]
    },
    d: {},
    m: {
        Qi() {
            (0, i.O)({
                url: this.modifyRecordObject.path,
                params: {
                    scene_user_no: (0, i.ae)()
                }
            });
        },
        lW() {
            this.t('close');
        },
        fmtRecordList(e) {
            var r;
            var o;
            null === (r = null == e ? void 0 : e.modifyPriceDiffList) ||
                void 0 === r ||
                r.forEach((e) => {
                    var r;
                    null === (r = null == e ? void 0 : e.skuDiffList) ||
                        void 0 === r ||
                        r.forEach((e) => {
                            var r;
                            e.oldPriceStr = '￥' + i.N.price(e.oldPrice, 100);
                            e.newPriceStr = '￥' + i.N.price(e.newPrice, 100);
                            e.specNameListStr =
                                null === (r = null == e ? void 0 : e.specNameList) || void 0 === r ? void 0 : r.reduce((i, e, r) => i + (0 === r ? '' : '/') + e, '');
                        });
                    if (e.hasMoreSkuRecord && (null == e ? void 0 : e.skuDiffList)) {
                        null == e ||
                            e.skuDiffList.push({
                                oldPriceStr: '...',
                                newPriceStr: '...',
                                specNameListStr: '...'
                            });
                    }
                });
            e.operateTimeStr = i.N.formatTime(e.operateTime, 'YYYY/MM/dd hh:mm:ss');
            null === (o = null == e ? void 0 : e.addSkuDiffList) ||
                void 0 === o ||
                o.forEach((i) => {
                    var e;
                    null === (e = null == i ? void 0 : i.skuDiffList) ||
                        void 0 === e ||
                        e.forEach((i) => {
                            var e;
                            if (i.specNameList) {
                                i.skuChangeStr =
                                    null === (e = null == i ? void 0 : i.specNameList) || void 0 === e ? void 0 : e.reduce((i, e, r) => i + (0 === r ? '' : '、') + e, '');
                            }
                        });
                });
            this.s({
                modifyRecordObject: e
            });
            return e;
        }
    }
});
</script>
<style>
.l3 {
    background-color: #fff;
    border-radius: 16rpx 16rpx 0 0;
    position: relative;
}
.l3 .fo {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.l3 .fo .mc {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 26rpx;
    margin-left: 24rpx;
}
.l3 .fo .l4 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    height: 108rpx;
    line-height: 108rpx;
    padding-left: 32rpx;
    text-align: left;
}
.l3 .fo .l5 {
    position: absolute;
    right: 0rpx;
    top: 0rpx;
}
.l3 .fo .g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4530.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin: 30rpx 32rpx;
    width: 48rpx;
}
.l3 .l6 {
    height: 50vh;
    padding: 0 32rpx;
}
.l3 .l6 .l7:first-child {
    margin-top: 40rpx;
}
.l3 .l6 .hxq {
    color: #07c160;
}
.l3 .l6 .l8 {
    align-items: center;
    display: flex;
    height: 30rpx;
}
.l3 .l6 .l8 .mb {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 30rpx;
    margin-left: 16rpx;
}
.l3 .l6 .l8 .ly {
    background-color: #d7d7d7;
    border-radius: 50%;
    height: 16rpx;
    width: 16rpx;
}
.l3 .l6 .md {
    padding-bottom: 40rpx;
    padding-left: 30rpx;
    padding-top: 16rpx;
    position: relative;
}
.l3 .l6 .md .hxr {
    color: #58595b;
}
.l3 .l6 .md .hxr,
.l3 .l6 .md .hxs {
    font-size: 24rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.l3 .l6 .md .hxs {
    color: #07c160;
}
.l3 .l6 .md .mj {
    border: 1px solid hsla(0, 0%, 61%, 0.12);
    border-radius: 8rpx 8rpx 0;
    margin-top: 16rpx;
    position: relative;
}
.l3 .l6 .md .mj .mk {
    align-items: center;
    border-bottom: 1px solid hsla(0, 0%, 61%, 0.12);
    color: #58595b;
    display: flex;
    flex-direction: row;
    font-size: 24rpx;
    height: 60rpx;
}
.l3 .l6 .md .mj .mk:last-child {
    border-bottom: none;
}
.l3 .l6 .md .mj .mn {
    background-color: #f3f3f3;
    height: 60rpx;
}
.l3 .l6 .md .mj .mo {
    background-color: hsla(0, 0%, 61%, 0.12);
    height: 60rpx;
    width: 1px;
}
.l3 .l6 .md .mj.dha .hxt {
    overflow: hidden;
    padding: 0 32rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 330rpx;
}
.l3 .l6 .md .mj.dha .hxu {
    padding-left: 32rpx;
    text-align: left;
    width: 164rpx;
}
.l3 .l6 .md .mj.dha .yw {
    color: #07c160;
}
.hxv {
    box-shadow: 0-2px 0 0#f4f4f4;
    height: 150rpx;
    padding: 24rpx;
}
.hxv .d-m {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 702rpx;
}
</style>
