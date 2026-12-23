<template>
    <view>
        <v class="gm-">
            <v @tap.native.stop.prevent="ahf" class="gh">
                <j externalClass="h" :src="item.avatar"></j>
            </v>
            <v class="dy">
                <v class="j">{{ ownSellRecord.nickname }}</v>
                <v class="e0b">
                    累计推荐佣金
                    <text class="e0c">￥{{ item.totalCommission }}</text>
                </v>
            </v>
            <v class="ev"></v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../c');
(0, a.p)({
    p: {
        item: [3, {}],
        index: [1, 0]
    },
    d: {},
    m: {
        ahf() {
            var { item: r } = this;
            (0, a.O)({
                url: a.L.captain,
                params: {
                    user_no: r.userNo
                }
            });
        }
    }
});
</script>
<style>
.gm- {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 140rpx;
    padding: 0 32rpx;
}
.gm- .gh,
.gm- .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 92rpx;
    overflow: hidden;
    width: 92rpx;
}
.gm- .dy {
    flex: 1;
    line-height: 1;
    margin-left: 24rpx;
    width: 100rpx;
}
.gm- .dy .j {
    font-size: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 498rpx;
}
.gm- .dy .e0b {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 20rpx;
}
.gm- .dy .e0c {
    color: #ff6722;
    margin-left: 10rpx;
}
.gm- .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    flex-shrink: 0;
    height: 24rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
</style>
