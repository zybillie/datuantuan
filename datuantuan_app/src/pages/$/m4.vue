<template>
    <view>
        <v :class="'tr ' + (disabled ? 'b' : '')">
            <v class="hch">
                <v class="a27">
                    <a mode="aspectFill" :src="activityInfo.ownerAvatar || 'wx/f9a8'" vClass="bd9"></a>
                    <v class="b_d">{{ activityInfo.ownerNickName }}</v>
                </v>
                <v class="ek">{{ activityInfo.title }}</v>
            </v>
            <v class="bjw" v-if="activityInfo.followTips">
                <v class="dd">
                    <text>团长温馨提示：</text>
                    {{ activityInfo.followTips }}
                </v>
            </v>
            <v class="hci" v-if="activityInfo.invalidReason">
                <v class="cqp"></v>
                {{ activityInfo.invalidReason }}
            </v>
            <v class="abd">
                <v class="abe" v-for="(skuItem, index) in activityItem.skuGoodsList" :key="index">
                    <dp
                        @onCountChange="handleCountBlur($event, { skuIdx: index })"
                        @onDecrease="handleCountDecrease($event, { skuIdx: index })"
                        @onIncrease="handleCountIncrease($event, { skuIdx: index })"
                        :data-sku-idx="index"
                        :disabled="disabled"
                        :displayType="activityInfo.displayType"
                        :givingGoods="activityInfo.goodsMap[skuItem.goodsId].skuMap[skuItem.skuId].givingGoods"
                        :goods="skuItem"
                        :goodsInfo="activityInfo.goodsMap[skuItem.goodsId]"
                        :index="index"
                        :skuInfo="activityInfo.goodsMap[skuItem.goodsId].skuMap[skuItem.skuId]"
                        :subActivityType="subActivityType"
                    ></dp>
                </v>
            </v>
            <block v-if="!disabled">
                <v class="hcj">
                    <v class="hck">
                        <v @tap.native="openExpressChoosePanel" class="an7">
                            <v class="j2">配送服务</v>
                            <v class="gn">
                                <v class="dd fr_">
                                    <v class="amm">
                                        {{ EXPRESS_NAME[activityInfo.expressType] }}
                                        <text v-if="activityInfo.expressType === EXPRESS_TYPE.logistics && activityInfo.shippingInfo.shippingPriceStr">
                                            {{ activityInfo.shippingInfo.shippingPriceStr }}
                                        </text>
                                        <text v-else-if="activityInfo.expressType === EXPRESS_TYPE.local && activityInfo.shippingInfo.servicePriceStr">
                                            {{ activityInfo.shippingInfo.servicePriceStr }}
                                        </text>
                                    </v>
                                    <v class="hcl" v-if="activityInfo.expressType === EXPRESS_TYPE.logistics && activityInfo.shippingInfo.shipAmountDesc">
                                        {{ activityInfo.shippingInfo.shipAmountDesc }}
                                    </v>
                                    <v class="hcl" v-else-if="activityInfo.expressType === EXPRESS_TYPE.local && activityInfo.shippingInfo.intraCityDeliveryCostDesc">
                                        {{ activityInfo.shippingInfo.intraCityDeliveryCostDesc }}
                                    </v>
                                </v>
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="hcn" v-if="activityInfo.expressType === EXPRESS_TYPE.local && activityInfo.cityDeliveryDesc">配送说明：{{ activityInfo.cityDeliveryDesc }}</v>
                        <f9
                            hideIcon
                            smallSize
                            :addressInfoVo="activityInfo.addressInfoVo"
                            @changeMentionAddress="changeMentionAddress"
                            externalClass="hco"
                            :subActivityType="activityInfo.subActivityType"
                            v-if="activityInfo.expressType === EXPRESS_TYPE.mention"
                        ></f9>
                    </v>
                    <v @tap.native="openPromotionDisplayPanel" class="hck" v-if="activityInfo.displayPromotionList.length > 0">
                        <v class="an7">
                            <v class="j2">优惠</v>
                            <v class="gn">
                                <v class="dd j0" v-if="activityInfo.displayPromotionList.length > 1">
                                    <text space="ensp">已选最佳优惠</text>
                                    <text class="akg">-¥{{ activityInfo.totalPromotionPriceYuan }}</text>
                                </v>
                                <v class="dd j0" v-else>
                                    <a mode="aspectFit" :src="activityInfo.displayPromotionList[0].icon" vClass="boc"></a>
                                    <text class="a8c" space="ensp">{{ activityInfo.displayPromotionList[0].displayName }}</text>
                                    <text class="akg">-¥{{ activityInfo.displayPromotionList[0].discountYuan }}</text>
                                </v>
                                <v class="ev"></v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="openRemarkEditPanel" class="hck">
                        <v class="an7">
                            <v class="j2">备注</v>
                            <v class="gn">
                                <v class="dd am1">
                                    <block v-if="activityInfo.buyerMemo">{{ activityInfo.buyerMemo }}</block>
                                    <block v-else>无备注</block>
                                </v>
                                <v class="ev"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="hcp" v-if="activityInfo.displayCustomList.length > 0">
                    <fl
                        @customImgChange="handleCustomImgChange"
                        @inputChange="handleCustomInput"
                        @openCustomSelectPanel="openCustomSelectPanel"
                        :displayCustomList="activityInfo.displayCustomList"
                    ></fl>
                </v>
            </block>
        </v>
    </view>
</template>

<script>
import dp from './l1';
import fl from './lz';
import f9 from './l5';
import a from '../../e/bv/e';
var e = require('../../c');
var t = require('./e9.js');
var n = /^\d+$/;
(0, e.p)({
    p: {
        disabled: [2, false],
        activityItem: [3, {}],
        activityInfo: [3, {}]
    },
    d: {
        EXPRESS_NAME: t.E,
        EXPRESS_TYPE: e.bE
    },
    m: {
        handleCountDecrease(t) {
            var { skuIdx: n } = (0, e.g)(t);
            var { goodsNum: s } = this.activityItem.skuGoodsList[n];
            this.handleCountChange(s - 1, n);
        },
        handleCountIncrease(t) {
            var { skuIdx: n } = (0, e.g)(t);
            var { goodsNum: s } = this.activityItem.skuGoodsList[n];
            this.handleCountChange(s + 1, n);
        },
        handleCountBlur(t) {
            var { value: s, skuIdx: a } = (0, e.g)(t);
            var o = 0;
            if (n.test(s)) {
                o = +s;
            }
            this.handleCountChange(o, a);
        },
        handleCountChange(e, t) {
            this.t('countChange', {
                skuIdx: t,
                value: e
            });
        },
        openExpressChoosePanel() {
            this.t('openExpressChoosePanel');
        },
        changeMentionAddress() {
            this.t('changeMentionAddress');
        },
        openCustomSelectPanel(t) {
            var { index: n } = (0, e.g)(t);
            this.t('openCustomSelectPanel', {
                index: n
            });
        },
        handleCustomInput(t) {
            var { key: n, value: s, customIdx: a } = (0, e.g)(t);
            this.t('customInput', {
                key: n,
                value: s,
                customIdx: a
            });
        },
        handleCustomImgChange(t) {
            var { customItemIndex: n, imgList: s } = (0, e.g)(t);
            this.t('customImgChange', {
                customItemIndex: n,
                imgList: s
            });
        },
        openPromotionDisplayPanel() {
            this.t('openPromotionDisplayPanel');
        },
        openRemarkEditPanel() {
            this.t('openRemarkEditPanel');
        }
    }
});
</script>
<style>
.tr {
    background-color: #fff;
    margin-bottom: 24rpx;
    width: 100%;
}
.tr .hch {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 28rpx;
    height: 88rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.tr .hch,
.tr .hch .a27 {
    align-items: center;
    display: flex;
}
.tr .hch .a27 .bd9 {
    border-radius: 4rpx;
    display: block;
    height: 40rpx;
    width: 40rpx;
}
.tr .hch .a27 .b_d {
    margin-left: 8rpx;
    max-width: 212rpx;
}
.tr .hch .a27 .b_d,
.tr .hch .ek {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.tr .hch .ek {
    max-width: 224rpx;
}
.tr .bjw {
    background: #fff9e4;
    padding: 18rpx 32rpx;
}
.tr .bjw .dd {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 26rpx;
    line-height: 1.5;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.tr .bjw .dd text {
    color: #ff6722;
    font-weight: 700;
}
.tr .hci {
    align-items: center;
    color: #fa5151;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 24rpx;
    padding-left: 32rpx;
}
.tr .hci .cqp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cd88.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 4rpx;
    width: 32rpx;
}
.tr .hcj {
    padding: 22rpx 0;
    position: relative;
}
.tr .hcj:before {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.tr .hcj .hck:not(:last-child) {
    margin-bottom: 12rpx;
}
.tr .hcj .hck .an7 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 0 28rpx 0 32rpx;
    width: 100%;
}
.tr .hcj .hck .an7 .j2 {
    color: #151516;
    flex-shrink: 0;
    font-size: 28rpx;
    line-height: 48rpx;
    margin-right: 40rpx;
}
.tr .hcj .hck .an7 .gn {
    align-items: center;
    display: flex;
    overflow: hidden;
}
.tr .hcj .hck .an7 .gn .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 48rpx;
    overflow: hidden;
    white-space: nowrap;
}
.tr .hcj .hck .an7 .gn .dd.fr_ {
    text-align: right;
}
.tr .hcj .hck .an7 .gn .dd.fr_ .amm {
    line-height: 1;
}
.tr .hcj .hck .an7 .gn .dd.fr_ .amm text {
    font-family: ktt-number;
}
.tr .hcj .hck .an7 .gn .dd.fr_ .hcl {
    color: #ff6722;
    line-height: 1;
    margin-top: 12rpx;
}
.tr .hcj .hck .an7 .gn .dd.j0 {
    align-items: center;
    display: flex;
}
.tr .hcj .hck .an7 .gn .dd.j0 .boc {
    height: 32rpx;
    width: 36rpx;
}
.tr .hcj .hck .an7 .gn .dd.j0 .a8c {
    color: #151516;
    margin-left: 8rpx;
}
.tr .hcj .hck .an7 .gn .dd.j0 .akg {
    color: #ff6722;
    font-family: ktt-number;
}
.tr .hcj .hck .an7 .gn .dd.am1 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.tr .hcj .hck .an7 .gn .dd.am1 .hcm {
    color: #9c9c9c;
}
.tr .hcj .hck .an7 .gn .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.tr .hcj .hck .hcn {
    background-color: #f8f8f8;
    border-radius: 4rpx;
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin: 16rpx 32rpx 22rpx;
    padding: 24rpx;
}
.tr .hcj .hck .hco {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin: 14rpx 32rpx 22rpx;
}
.tr .hcp {
    position: relative;
}
.tr .hcp:before {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.tr.b .bjw,
.tr.b .hch {
    opacity: 0.5;
}
</style>
