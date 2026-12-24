<template>
    <view>
        <v class="amg">
            <v class="gf1">
                <g externalClass="amh" :src="item.avatar" v-for="(item, index) in groupData.joinGroupUsers" :key="index"></g>
                <v class="icp" v-if="groupData.remainGroupNum > 0">
                    <v class="c1o"></v>
                </v>
            </v>
            <v class="icq">{{ utils.getGroupStatusText(groupData, GROUP_BUY_ORDER_STATUS) }}</v>
            <v class="icr" v-if="groupData.groupStatus === GROUP_BUY_ORDER_STATUS.EXPIRED && !item.refundingAmount && !item.refundAmount && groupData.refundFailMsg">
                {{ groupData.refundFailMsg }}
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var r = require('../../../../../c');
(0, r.p)({
    p: {
        groupData: [3, {}],
        item: [3, {}]
    },
    d: {
        GROUP_BUY_ORDER_STATUS: r.ds
    }
});
</script>
<style>
.amg {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    margin-top: 24rpx;
    padding-top: 24rpx;
}
.amg .gf1 {
    display: flex;
    margin-right: 16rpx;
}
.amg .gf1 .amh,
.amg .gf1 .icp {
    border-radius: 8rpx;
    height: 48rpx;
    width: 48rpx;
}
.amg .gf1 .amh:not(:first-child),
.amg .gf1 .icp:not(:first-child) {
    margin-left: -24rpx;
}
.amg .gf1 .amh {
    border: 1px solid #fff;
}
.amg .gf1 .icp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1fde.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
}
.amg .icq {
    color: #58595b;
    flex-shrink: 0;
}
.amg .icq,
.amg .icr {
    font-size: 26rpx;
    line-height: 36rpx;
}
.amg .icr {
    color: #e02e24;
    margin-left: 8rpx;
}
</style>
