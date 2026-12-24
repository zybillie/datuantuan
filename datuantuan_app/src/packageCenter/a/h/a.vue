<template>
    <view>
        <v class="ctw">成本来源</v>
        <v @tap.native.stop.prevent="changeAccountType" class="ctx" :data-type="RED_TYPE.LIMITED_TIME" v-if="remainBudgetAmount && !noKttPacket">
            <v class="cty">
                <v class="ctz">
                    <v class="azy">红包余额</v>
                    <v class="ka">(￥{{ remainBudgetAmountDesc || 0 }})</v>
                </v>
                <v class="gn">成本由官方承担，红包金额从余额中扣除</v>
            </v>
            <m :select="type === RED_TYPE.LIMITED_TIME"></m>
        </v>
        <v @tap.native.stop.prevent="changeAccountType" class="ctx" :data-type="RED_TYPE.MALL">
            <v class="cty">
                <v class="ctz">
                    <v class="azy">订单扣除</v>
                </v>
                <v class="gn">成本由团长承担，团员使用红包后，你收到的订单金额=原金额-红包金额</v>
            </v>
            <a src="/static/packageCenter/a/h/wx/3545.png" vClass="vr" v-if="isExclusive"></a>
            <m :select="type === RED_TYPE.MALL" v-else></m>
        </v>
    </view>
</template>

<style></style>
