<template>
    <view>
        <b @bubbleChange="handleBubbleChange" bubbleClass="f" :bubbleList="bubbleList" :turnIntervalTime="bubbleList.length <= 5 ? 1000 : 0">
            <v :class="'g ' + (isSkuEternity ? 'n' : '')">
                <a :src="curBubble.avatar" vClass="h" v-if="!!curBubble.avatar"></a>
                <v class="i">
                    <v class="k" v-if="curBubble.userInfo.isSameGroup">本群好友{{ curBubble.userInfo.nickname }}{{ curBubble.timeStr }}前{{ typeText[curBubble.actionType] }}</v>
                    <v class="k l" v-else-if="curBubble.actionType === BUBBLE_ACTION_TYPE.POSTER_ORDER">{{ curBubble.bizText }}</v>
                    <v class="k" v-else-if="curBubble.actionType === BUBBLE_ACTION_TYPE.SUBSCRIBE">{{ curBubble.bizText }}</v>
                    <block v-else-if="!curBubble.userInfo.isSameGroup">
                        <v class="j" v-if="curBubble.cutNickName || curBubble.nickname">{{ curBubble.cutNickName || curBubble.nickname }}</v>
                        <v class="m">{{ curBubble.timeStr }}前{{ curBubble.actionStr }}</v>
                    </block>
                </v>
            </v>
        </b>
    </view>
</template>

<script>
import b from '../$/ce';
import a from '../../e/bv/e';
var e = require('../../c');
var t = require('../$/b3');
(0, e.p)({
    p: {
        bubbleList: [4, []],
        isSkuEternity: [2, false]
    },
    d: {
        curBubble: {
            avatar: '',
            nickname: '',
            timeStr: '',
            actionStr: '',
            actionType: t.B.VISIT
        },
        typeText: {
            1: '正在浏览',
            2: '已加购',
            3: '已经跟团',
            4: '已经订阅'
        },
        BUBBLE_ACTION_TYPE: t.B
    },
    m: {
        handleBubbleChange(t) {
            var { bubbleInfo: b } = (0, e.g)(t);
            this.s({
                curBubble: b
            });
        }
    }
});
</script>
<style>
.f {
    margin-left: 24rpx;
}
.g {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.4);
    border-radius: calc(32rpx * var(--ktt-font-scale, 1));
    display: inline-flex;
    height: calc(64rpx * var(--ktt-font-scale, 1));
    max-width: calc(452rpx * var(--ktt-font-scale, 1));
    padding: 0 16rpx 0 8rpx;
    position: relative;
}
.g .h {
    border-radius: 50%;
    display: block;
    flex-shrink: 0;
    height: calc(48rpx * var(--ktt-font-scale, 1));
    width: calc(48rpx * var(--ktt-font-scale, 1));
}
.g .i {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    margin-left: 8rpx;
    overflow: hidden;
    width: 100%;
}
.g .i .j,
.g .i .k {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g .i .l {
    padding: 0 8rpx 0 16rpx;
}
.g .i .m {
    flex-shrink: 0;
}
.g.n {
    background-color: initial;
    border-radius: 0rpx;
}
</style>
