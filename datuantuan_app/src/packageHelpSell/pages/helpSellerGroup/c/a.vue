<template>
    <view>
        <v @tap.native="changeStatus" class="hs2">
            <v class="left">
                <v :class="'ld ' + (curSelected ? 'h7' : 'duk') + ' ' + (hasSelected ? 'hs3' : '')" v-if="showRadio"></v>
                <j externalClass="h" :src="item.avatar"></j>
            </v>
            <v class="right">
                <v class="ek9">
                    <text class="j2">{{ ownSellRecord.nickname }}</text>
                    <text class="hs4" v-if="item.remark || item.fromRemark">({{ item.remark || item.fromRemark }})</text>
                </v>
                <v class="a35">
                    <v class="c3v">
                        成员
                        <text>{{ item.followerCnt }}</text>
                    </v>
                    <v class="g5">
                        已帮卖
                        <text>￥{{ item.helpSellOrderAmtYuan }}</text>
                        (共{{ item.helpSellOrderCnt }}单)
                    </v>
                </v>
                <v class="am1" v-if="item.applyRemark">团长备注：{{ item.applyRemark }}</v>
                <v class="hs5" v-if="item.recByNickName">
                    <v class="gp">荐</v>
                    <text class="abm hs6">由{{ item.recByNickName }}</text>
                    <text class="abm">推荐</text>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        item: [3, {}],
        index: [1, null],
        showRadio: [2, false],
        hasSelected: [2, false],
        curSelected: [2, false]
    },
    d: {},
    m: {
        changeStatus() {
            var { index: e } = this;
            this.t('changeStatus', {
                index: e
            });
        }
    }
});
</script>
<style>
.hs2 {
    align-items: flex-start;
    display: flex;
}
.hs2 .left {
    align-items: center;
    display: flex;
}
.hs2 .left .ld {
    background-repeat: no-repeat;
    background-size: 36rpx 36rpx;
    flex-grow: 0;
    flex-shrink: 0;
    height: 36rpx;
    margin-right: 32rpx;
    width: 36rpx;
}
.hs2 .left .ld.h7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/758b.png.slim.png');
}
.hs2 .left .ld.duk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bb4a.png.slim.png');
}
.hs2 .left .ld.hs3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0c95.png.slim.png');
}
.hs2 .left .h {
    border-radius: 4rpx;
    height: 76rpx;
    width: 76rpx;
}
.hs2 .right {
    margin-left: 16rpx;
    width: 520rpx;
}
.hs2 .right .ek9 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 28rpx;
    overflow: hidden;
    width: 100%;
}
.hs2 .right .ek9 .j2 {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hs2 .right .ek9 .hs4 {
    flex-shrink: 0;
    height: 40rpx;
    max-width: 238rpx;
    overflow: hidden;
}
.hs2 .right .a35 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    margin-top: 22rpx;
}
.hs2 .right .a35 .c3v text {
    color: #58595b;
}
.hs2 .right .a35 .g5 {
    margin-left: 16rpx;
}
.hs2 .right .a35 .g5 text {
    color: #58595b;
}
.hs2 .right .am1 {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 36rpx;
    line-height: 36rpx;
    margin-top: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.hs2 .right .hs5 {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
}
.hs2 .right .hs5 .gp {
    align-items: center;
    border: 1px solid #ff6722;
    border-radius: 2rpx;
    color: #ff6722;
    display: flex;
    font-size: 22rpx;
    font-weight: 400;
    height: 30rpx;
    justify-content: center;
    width: 30rpx;
}
.hs2 .right .hs5 .abm {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
}
.hs2 .right .hs5 .hs6 {
    display: inline-block;
    margin-left: 4rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
