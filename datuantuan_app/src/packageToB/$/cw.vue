<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="y6">
                <v class="t">设置备注</v>
                <v class="gn" v-if="followerInfo.avatar">
                    <j externalClass="h" :src="followerInfo.avatar"></j>
                    <v class="j2">{{ followerInfo.nickName }}</v>
                </v>
                <v class="y7">
                    <input
                        focus
                        @blur="L"
                        @input="handleStandardBlur"
                        class="y8"
                        cursorSpacing="100"
                        data-maxlength="8"
                        data-maxlength-message="最多可以输入8个字符"
                        data-path="text"
                        placeholder="请输入备注"
                        placeholderClass="y9"
                        type="text"
                        :value="text"
                    />
                    <v class="h9">
                        <text>{{ text.length }}</text>
                        /8
                    </v>
                </v>
                <v @tap.native="onConfirm" class="x4">确定</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import j from '../../e/b6/b';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    b: [t.s],
    p: {
        initValue: [
            0,
            '',
            function () {
                this.initValue();
            }
        ],
        followerInfo: [3, {}]
    },
    d: {
        text: ''
    },
    lifetimes: {
        attached() {
            this.initValue();
        }
    },
    m: {
        initValue() {
            var { initValue: t } = this;
            if (t) {
                this.s({
                    text: t
                });
            }
        },
        close() {
            this.t('close');
        },
        onConfirm() {
            var { text: t = '' } = this;
            this.t('confirm', {
                value: t.trim()
            });
        }
    }
});
</script>
<style>
.y6 {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    position: relative;
    width: 580rpx;
}
.y6 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.y6 .gn {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 40rpx;
}
.y6 .gn .h {
    border-radius: 4rpx;
    height: 48rpx;
    width: 48rpx;
}
.y6 .gn .j2 {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-left: 8rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.y6 .y7 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 4px;
    display: flex;
    height: 90rpx;
    justify-content: space-between;
    margin-top: 28rpx;
    padding: 0 24rpx;
    width: 500rpx;
}
.y6 .y7 .y8 {
    color: #151516;
    font-size: 30rpx;
    height: 80rpx;
    line-height: 80rpx;
    width: 400rpx;
}
.y6 .y7 .h9,
.y6 .y7 .y9 {
    color: #9c9c9c;
}
.y6 .y7 .h9 {
    font-size: 26rpx;
    line-height: 1;
}
.y6 .y7 .h9 text {
    color: #58595b;
}
.y6 .x4 {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 500rpx;
}
</style>
