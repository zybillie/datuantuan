<template>
    <view>
        <v class="hd8">
            <v :class="'hd9 ' + (frontBillStatus === FrontBillStatus.match || frontBillStatus === FrontBillStatus.needBill ? '' : 'g6z')">
                <block v-if="isB">对账{{ frontBillStatus === FrontBillStatus.needCertificate || frontBillStatus === FrontBillStatus.needBill ? '建议' : '结果' }}：</block>
                <v class="lq">
                    <block v-if="frontBillStatus === FrontBillStatus.match">已对账，账单流水已匹配</block>
                    <block v-else-if="frontBillStatus === FrontBillStatus.priceNotMatch">凭证总金额与订单金额不符</block>
                    <block v-else-if="frontBillStatus === FrontBillStatus.notMatch">账单流水未匹配，请仔细核对！</block>
                    <block v-else-if="frontBillStatus === FrontBillStatus.needCertificate">凭证异常</block>
                    <block v-else-if="frontBillStatus === FrontBillStatus.needBill">
                        凭证已识别
                        <block v-if="isB">，请上传账单对账</block>
                    </block>
                </v>
            </v>
            <v class="ack" v-for="(item, index) in list" :key="index">
                <g @tap.native="previewImage($event, { index })" :data-index="index" externalClass="g3" mode="aspectFill" :src="item.url"></g>

                <v class="ah-">
                    <v class="t">凭证{{ index + 1 }}</v>
                    <v class="dl">支付方式：{{ IdentifiedPayTypeMap[item.identifiedPayType] || '--' }}</v>
                    <v class="dl">付款金额：{{ item.identifiedAmountYuan }}</v>
                    <v class="dl">付款时间：{{ item.identifiedPayTimeStr || '--' }}</v>
                    <v class="dl">识别流水号：{{ item.identifiedTransactionId || '--' }}</v>
                    <v class="dl hd_" v-if="item.identifiedResult === IdentifiedResultType.NORMA">凭证已识别</v>
                    <v class="dl g6z" v-else-if="item.identifiedResult === IdentifiedResultType.USED">凭证流水号重复，团员已上传过该凭证</v>
                    <v class="dl g6z" v-else-if="item.identifiedResult === IdentifiedResultType.PRICE_NOT_MATCH">凭证总金额与订单金额不符</v>
                    <v class="dl g6z" v-else-if="item.identifiedResult === IdentifiedResultType.TIME_ERROR">凭证付款时间在下单之前</v>
                </v>

                <v @tap.native="handleDelete($event, { index })" class="dyo" :data-index="index" v-if="canModify">删除</v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        frontBillStatus: [1, t.d6.notMatch],
        isB: [2, false],
        canModify: [2, false],
        list: [3, []]
    },
    d: {
        FrontBillStatus: t.d6,
        FrontCertificateStatus: {
            timeNotMatch: 1,
            used: 2,
            priceNotMatch: 3,
            match: 4
        },
        IdentifiedPayTypeMap: {
            1: '微信',
            2: '支付宝'
        },
        IdentifiedResultType: t.d7
    },
    m: {
        previewImage(e) {
            var { index: i } = (0, t.g)(e);
            var { list: a } = this;
            t.w.previewImage({
                current: a[i].url,
                urls: a.map((t) => t.url)
            });
        },
        handleDelete(e) {
            var { index: i } = (0, t.g)(e);
            this.t('onDelete', {
                index: i,
                target: this.list[i]
            });
        }
    }
});
</script>
<style>
.hd8 {
    padding: 24rpx;
}
.hd8 .hd9 {
    align-items: center;
    background-color: rgba(7, 193, 96, 0.08);
    border-radius: 8rpx;
    color: #151519;
    display: flex;
    font-size: 24rpx;
    height: 72rpx;
    line-height: 1;
    padding: 0 24rpx;
}
.hd8 .hd9 .lq {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    font-weight: 700;
}
.hd8 .hd9.g6z {
    background-color: rgba(250, 81, 81, 0.08);
}
.hd8 .hd9.g6z .lq {
    color: #fa5151;
}
.hd8 .ack {
    display: flex;
    line-height: 34rpx;
    margin-top: 24rpx;
    position: relative;
}
.hd8 .ack .g3 {
    border: 2rpx solid rgba(0, 0, 0, 0.08);
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 264rpx;
    width: 180rpx;
}
.hd8 .ack .ah- {
    flex: 1;
    margin-left: 24rpx;
    width: 200rpx;
}
.hd8 .ack .t {
    color: #151516;
    font-size: 26rpx;
    font-weight: 500;
    margin-bottom: 8rpx;
}
.hd8 .ack .dl {
    color: #58595b;
    font-size: 26rpx;
    margin: 4rpx 0;
}
.hd8 .ack .hd_ {
    color: var(--theme-color-green, #07c160);
}
.hd8 .ack .g6z {
    color: #fa5151;
    display: flex;
}
.hd8 .ack .g6z::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6fa2.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    flex-shrink: 0;
    height: 34rpx;
    margin-right: 4rpx;
    width: 34rpx;
}
.hd8 .ack .dyo {
    color: #9c9c9c;
    font-size: 24rpx;
    position: absolute;
    right: 0;
    top: 0;
}
</style>
