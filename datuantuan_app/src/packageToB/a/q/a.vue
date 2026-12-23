<template>
    <view>
        <v class="prompt-wrap">
            <v class="dd">
                <text class="d4">{{ '想要' + text + '，请前往快团团电脑端' }}</text>
                <v @tap.native="copyLink" class="ga">
                    <text class="mu">复制网址</text>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var t = require('../../../c');
require('../../../n/bh/a');
(0, t.p)({
    p: {
        text: [0, ''],
        link: [0, '']
    },
    m: {
        copyLink() {
            (0, t.P)({
                data: 'https://ktt.pinduoduo.com' + this.link
            });
        }
    }
});
</script>
<style>
.dd {
    align-items: center;
    background: #fff9e4;
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: auto;
    justify-content: space-between;
    line-height: 34rpx;
    padding: 14rpx 24rpx;
}
.ga {
    display: inline-block;
}
.mu {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 8rpx;
    width: 136rpx;
}
</style>
