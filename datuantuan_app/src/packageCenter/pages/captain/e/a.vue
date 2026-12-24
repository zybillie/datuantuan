<template>
    <view>
        <b @bubbleChange="handleBubbleChange" bubbleClass="f" :bubbleList="bubbleList" :turnIntervalTime="bubbleList.length <= 5 ? 1000 : 0">
            <v @tap.native.stop.prevent="navToDetail" class="g">
                <a :src="curBubble.avatar" vClass="h" v-if="curBubble.avatar"></a>
                <block v-if="curBubble.type === 'order'">
                    <v class="i">{{ curBubble.timeDesc }}跟团了 {{ curBubble.limitActivityTitle }}</v>
                    <a src="wx/275b" vClass="im"></a>
                </block>
                <block v-else>
                    <v class="i dn">{{ curBubble.nickName }}</v>
                    <text>{{ curBubble.timeDesc }}订阅了</text>
                </block>
            </v>
        </b>
    </view>
</template>

<script>
import b from '../../../$/ce';
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../c');
require('../../../../n/bh/a');
(0, a.p)({
    p: {
        bubbleList: [4, []]
    },
    d: {
        curBubble: {
            activityNo: ''
        }
    },
    m: {
        handleBubbleChange(i) {
            var { bubbleInfo: t } = (0, a.g)(i);
            this.s({
                curBubble: t
            });
        },
        navToDetail() {
            var {
                curBubble: { activityNo: i }
            } = this;
            if (i) {
                (0, a.O)({
                    url: a.L.activity,
                    params: {
                        collection_activity_no: i
                    }
                });
            }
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
    background: rgba(0, 0, 0, 0.7);
    border-radius: 32rpx;
    color: #fff;
    display: inline-flex;
    font-size: 24rpx;
    height: 64rpx;
    line-height: 32rpx;
    padding: 0 16rpx 0 8rpx;
}
.g .h {
    border-radius: 50%;
    height: 48rpx;
    width: 48rpx;
}
.g .i {
    margin-left: 8rpx;
    max-width: 310rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g .i.dn {
    margin-right: 8rpx;
    max-width: 200rpx;
}
.g .im {
    height: 36rpx;
    margin-left: 4rpx;
    width: 18rpx;
}
</style>
