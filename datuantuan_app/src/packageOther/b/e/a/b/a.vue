<template>
    <view>
        <v @tap.native.stop.prevent="Pt" class="aiy">
            <v class="t">{{ messageItem.info.data.title }}</v>
            <v class="bee">
                <a mode="aspectFill" :src="messageItem.info.data.activityData.url" vClass="ib2"></a>
                <v class="ek">{{ messageItem.info.data.activityData.title }}</v>
            </v>
            <v class="ib3">{{ messageItem.info.data.button.text }}</v>
        </v>
    </view>
</template>

<script>
import a from '../../../../../e/bv/e';
var e = require('../../../../../c');
require('../../../../../n/bh/a');
(0, e.p)({
    p: {
        messageItem: [3, {}]
    },
    d: {},
    m: {
        Pt() {
            var { messageItem: a } = this;
            var t = (0, e.k)(a, 'info.data.button.clickAction.params') || {};
            var { webKey: r, search: s } = t;
            (0, e.O)({
                url: r + '?' + s
            });
        }
    }
});
</script>
<style>
.aiy {
    line-height: 1;
}
.aiy .t {
    color: #58595b;
    font-size: 26rpx;
    margin-bottom: 24rpx;
}
.aiy .bee {
    background-color: #f7f7f7;
    border-radius: 2px;
    overflow: hidden;
}
.aiy .bee .ib2 {
    height: 398rpx;
    width: 100%;
}
.aiy .bee .ek {
    color: #151516;
    font-size: 28rpx;
    overflow: hidden;
    padding: 20rpx 14rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.aiy .ib3 {
    background: #07c160;
    border-radius: 4px;
    color: #fff;
    font-size: 28rpx;
    height: 68rpx;
    line-height: 68rpx;
    margin-bottom: 10rpx;
    margin-top: 24rpx;
    text-align: center;
}
</style>
