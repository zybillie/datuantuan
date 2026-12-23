<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="orderBehavior" v-if="false">
            <an id="_wxModal"></an>
            <i customWXContentSlot overHeader wxModal id="changeOrderStatusModal" :show="false">
                <v class="lu" v-if="item.frontBillStatus !== FrontBillStatus.match">
                    该订单
                    <text class="ll">
                        <block v-if="item.frontBillStatus === FrontBillStatus.needBill">未上传账单对账</block>
                        <block v-else-if="item.frontBillStatus === FrontBillStatus.priceNotMatch">凭证总金额与订单金额不符</block>
                        <block v-else-if="item.frontBillStatus === FrontBillStatus.notMatch">账单流水未匹配</block>
                        <block v-else>凭证异常</block>
                    </text>
                    ，请谨慎操作
                </v>
            </i>
        </block>
    </view>
</template>

<style></style>
