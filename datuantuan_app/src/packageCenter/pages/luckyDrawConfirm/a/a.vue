<template>
    <view>
        <v @tap.native.stop.prevent="changeStatus" class="d_d">
            <v class="d5p">
                <v :class="'vr ' + (selected ? 'hmc' : 'hmb')" v-if="showSelect"></v>
                <v class="hmd">{{ item.serialNo }}</v>
                <j externalClass="h" :src="item.userInfo.avatar"></j>
                <v class="j2">{{ item.userInfo.nickname }}</v>
            </v>
            <v class="cml">
                <v class="ek9">
                    <text class="bd">{{ item.customPrize.customPrizeName }}</text>
                    <v class="bd hme" v-if="showTag">已核销</v>
                </v>
                <v class="bd bal">
                    兑换码：
                    <text>{{ item.customPrize.redeemCode }}</text>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    externalClasses: ['external-class'],
    p: {
        item: [3, {}],
        showSelect: [2, false],
        selected: [2, false],
        showTag: [2, false]
    },
    d: {},
    m: {
        changeStatus() {
            var { selected: e, showSelect: t, item: s } = this;
            if (t) {
                this.t('changeStatus', {
                    selectStatus: !e,
                    item: s
                });
            }
        }
    }
});
</script>
<style>
.d_d {
    justify-content: space-between;
}
.d_d,
.d_d .d5p {
    align-items: center;
    display: flex;
}
.d_d .d5p .vr {
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.d_d .d5p .vr.hmb {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 50%;
}
.d_d .d5p .vr.hmc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c7aa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.d_d .d5p .hmd {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-right: 4rpx;
    text-align: center;
    width: 60rpx;
}
.d_d .d5p .h {
    border-radius: 4rpx;
    height: 40rpx;
    width: 40rpx;
}
.d_d .d5p .j2 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 32rpx;
    margin-left: 12rpx;
    max-width: 200rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.d_d .cml {
    flex-shrink: 0;
}
.d_d .cml .bd {
    font-size: 26rpx;
    line-height: 26rpx;
    max-width: 240rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.d_d .cml .ek9 {
    align-items: center;
    color: #151516;
    display: flex;
    justify-content: flex-end;
}
.d_d .cml .ek9 .hme {
    background-color: rgba(7, 193, 96, 0.08);
    border-radius: 4rpx;
    color: #07c160;
    height: 36rpx;
    line-height: 36rpx;
    margin-left: 8rpx;
    padding: 0 8rpx;
}
.d_d .cml .bal {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    margin-top: 12rpx;
}
</style>
