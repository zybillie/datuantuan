<template>
    <view>
        <b
            @bubbleChange="handleBubbleChange"
            :bubbleList="followGroupOrderChainList"
            bubbleType="topBg"
            turnIntervalTime="5000"
            v-if="followGroupOrderChainList.length && showBubble"
        >
            <v class="bwu">
                <a src="wx/20cb" vClass="un"></a>
                <v class="bwv">
                    <a :src="curBubble.avatar" vClass="h" v-if="curBubble.avatar"></a>
                    <v class="gn">
                        <v class="bww">
                            <a src="wx/bf9b" vClass="bwx" v-if="curBubble.isGroupFriend"></a>
                            <v class="j2" v-if="curBubble.username">{{ curBubble.username }}</v>
                            <v class="bwy">{{ curBubble.createdAt }}已跟团</v>
                        </v>
                        <v class="bnk">
                            <v class="d0">{{ curBubble.subOrderList[0].goodsName }}</v>
                            <v class="bwz">+{{ curBubble.subOrderList[0].goodsNumber }}件</v>
                        </v>
                    </v>
                </v>
            </v>
        </b>
    </view>
</template>

<script>
import b from './ce';
import a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    p: {
        followGroupOrderChainList: [4, []]
    },
    d: {
        curBubble: {},
        showBubble: false
    },
    lifetimes: {
        attached() {
            this.tv();
        }
    },
    m: {
        handleBubbleChange(b) {
            var { bubbleInfo: t } = (0, e.g)(b);
            this.s({
                curBubble: t
            });
        },
        tv() {
            setTimeout(() => {
                this.s({
                    showBubble: true
                });
            }, 2000);
        }
    }
});
</script>
<style>
.bwu {
    background: #fff;
    border: 2rpx solid #fff;
    border-radius: 16rpx;
    height: 150rpx;
    margin-left: 32rpx;
    padding: 18rpx 24rpx 13rpx;
    position: absolute;
    top: 176rpx;
    width: 686rpx;
    z-index: 10;
}
.bwu .un {
    height: 32rpx;
    width: 112rpx;
}
.bwu .bwv {
    align-items: center;
    display: flex;
    margin-top: 8rpx;
}
.bwu .bwv .h {
    border: 3rpx solid #fff;
    border-radius: 32rpx;
    height: 64rpx;
    margin-right: 16rpx;
    width: 64rpx;
}
.bwu .bwv .gn .bww {
    align-items: center;
    display: flex;
    margin-bottom: 12rpx;
}
.bwu .bwv .gn .bww .bwx {
    height: 30rpx;
    margin-right: 8rpx;
    width: 96rpx;
}
.bwu .bwv .gn .bww .j2 {
    color: #151516;
    font-size: 26rpx;
    margin-right: 4rpx;
    max-width: 280rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bwu .bwv .gn .bww .bwy,
.bwu .bwv .gn .bww .j2 {
    font-family: PingFangSC-Regular;
    font-weight: 400;
    line-height: 26rpx;
}
.bwu .bwv .gn .bww .bwy {
    color: #ff6722;
    font-size: 24rpx;
}
.bwu .bwv .gn .bnk {
    align-items: center;
    display: flex;
}
.bwu .bwv .gn .bnk .d0 {
    color: #9c9c9c;
    max-width: 490rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bwu .bwv .gn .bnk .bwz,
.bwu .bwv .gn .bnk .d0 {
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 24rpx;
}
.bwu .bwv .gn .bnk .bwz {
    color: #ff6722;
    text-align: right;
}
</style>
