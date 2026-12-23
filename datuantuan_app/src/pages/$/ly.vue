<template>
    <view>
        <v :class="'f ' + (isMultiSku ? 'bm6' : '')">
            <b
                @bubbleChange="handleBubbleChange"
                :bubbleList="bubbleList"
                :bubbleType="isMultiSku ? 'default' : 'scrollUp'"
                :turnIntervalTime="isMultiSku && bubbleList.length <= 5 ? 1000 : 0"
            >
                <v class="q">
                    <v class="h" v-if="curBubbleInfo.avatar">
                        <a :src="curBubbleInfo.avatar" vClass="bm5"></a>
                    </v>
                    <v class="i">
                        <text class="j" v-if="curBubbleInfo.nickname">{{ curBubbleInfo.nickname }}</text>
                        <text v-if="curBubbleInfo.actionStr">在{{ curBubbleInfo.timeStr }}前{{ curBubbleInfo.actionStr }}</text>
                    </v>
                </v>
            </b>
        </v>
    </view>
</template>

<script>
import b from './ce';
import a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var r = require('../../c');
(0, r.p)({
    properties: {
        bubbleList: Array,
        isMultiSku: {
            type: Boolean,
            value: false
        }
    },
    data: {
        curBubbleInfo: {}
    },
    timer: null,
    methods: {
        handleBubbleChange(u) {
            var { bubbleInfo: b } = (0, r.g)(u);
            this.setData({
                curBubbleInfo: e({}, b)
            });
        }
    }
});
</script>
<style>
.f {
    justify-content: center;
    overflow: hidden;
    position: relative;
    width: 100vw;
}
.f,
.f .q {
    align-items: center;
    display: flex;
    height: 64rpx;
}
.f .q {
    max-width: 350rpx;
}
.f .h {
    border-radius: 8rpx;
    display: block;
    flex-shrink: 0;
    height: 48rpx;
    overflow: hidden;
    width: 48rpx;
}
.f .h .bm5 {
    display: block;
    height: 100%;
    width: 100%;
}
.f .i {
    font-size: 26rpx;
    margin-left: 8rpx;
}
.f .i,
.f .j {
    text-overflow: ellipsis;
    white-space: nowrap;
}
.f .j {
    margin-right: 4rpx;
    max-width: 70rpx;
    overflow: hidden;
}
.f .i text,
.f .j {
    display: inline-block;
}
.f .i text {
    vertical-align: middle;
}
.f.bm6 .h {
    border-radius: 50%;
}
.f.bm6 .i {
    color: #fff;
    font-size: 24rpx;
}
</style>
