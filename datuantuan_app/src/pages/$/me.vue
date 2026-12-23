<template>
    <view>
        <v class="bsd">
            <e useNew @onImpr="handleImpr" @tap.native="mA" :data-el-sn="trackingInfo.ADD_SHOP_CART" observerClass="bse" v-if="!showGoodsInfo.goodsGroupPurchase && showShopCart">
                <a src="wx/994a" vClass="az6"></a>
                <v class="az7">加入购物车</v>
            </e>
            <e
                useNew
                @onImpr="handleImpr"
                @tap.native="submit"
                :data-el-sn="trackingInfo.CHECKOUT_SUBMIT_BTN"
                :observerClass="
                    'lf ' +
                    ((needIdCard && !realNameCardInfo.cardSnapshotId) ||
                    (!isZeroSignUpActivity && (!useOrderAmountVO || !orderAmountVO.orderAmount)) ||
                    (expressType === EXPRESS_TYPE.express &&
                        (selfAddressInfo.invalidType !== ADDRESS_INVALID_TYPE.VALID || relativesAddressInfo.invalidType !== ADDRESS_INVALID_TYPE.VALID))
                        ? 'bjs'
                        : '')
                "
                style="flex-grow: 1"
            >
                {{ pageDisplayInfo.payBtn }}
                <v class="bq9" v-if="(useOrderAmountVO && orderAmountVO.orderAmount) || isZeroSignUpActivity">
                    <dn :price="orderAmountVO.orderAmountYuan"></dn>
                </v>
            </e>
            <v class="bjz" v-if="totalPromotionPrice > 0">
                <a src="wx/c54a" vClass="gp"></a>
                <text class="j0">已优惠¥{{ totalPromotionPriceYuan }}</text>
            </v>
            <block v-else>
                <v class="bjz" v-if="skuGoodsList[0] && goodsMap[skuGoodsList[0].goodsId].skuMap[skuGoodsList[0].skuId].quantity <= 20">
                    <a src="wx/becd" vClass="gp"></a>
                    <text class="j0">最后{{ goodsMap[skuGoodsList[0].goodsId].skuMap[skuGoodsList[0].skuId].quantity }}件</text>
                </v>
                <v
                    class="bjz"
                    v-else-if="
                        skuGoodsList[0] &&
                        goodsMap[skuGoodsList[0].goodsId].skuMap[skuGoodsList[0].skuId].quantity > 20 &&
                        goodsMap[skuGoodsList[0].goodsId].skuMap[skuGoodsList[0].skuId].quantity <= 50
                    "
                >
                    <a src="wx/07eb" vClass="gp"></a>
                    <text class="j0">马上卖完</text>
                </v>
                <v class="bjz" v-else-if="showGoodsInfo.goodsShowLabelForOrder[0].text === '即将截团'">
                    <a src="wx/06f1" vClass="gp"></a>
                    <text class="j0">即将截团</text>
                </v>
                <v class="bjz" v-else-if="groupServicePromiseInfo.deliveryTimeType === 100101 || groupServicePromiseInfo.deliveryTimeType === 100102">
                    <a src="wx/3145" vClass="gp"></a>
                    <text class="j0">{{ ExpressTypeMap[groupServicePromiseInfo.deliveryTimeType] }}内发货</text>
                </v>
                <v class="bjz" v-else-if="pageViewCount > 500">
                    <a src="wx/d051" vClass="gp"></a>
                    <text class="j0">{{ pageViewCount }}在抢</text>
                </v>
            </block>
        </v>
    </view>
</template>

<style></style>
