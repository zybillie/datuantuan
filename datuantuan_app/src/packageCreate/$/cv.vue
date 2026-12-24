<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="y2">
                <v class="t">{{ title }}分类</v>
                <v class="y3">
                    <input
                        @blur="oX"
                        @input="lC"
                        class="y4"
                        cursorSpacing="120"
                        :maxlength="MAX_LENGTH + 30"
                        placeholder="请输入分类名称"
                        placeholderClass="c"
                        :value="inputValue"
                    />
                    <v class="y5">{{ inputValue.length }}/{{ MAX_LENGTH }}</v>
                </v>
                <v @tap.native="confirm" class="lm">确认{{ title }}</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        title: [0, ''],
        originValue: [0, '']
    },
    d: {
        inputValue: '',
        MAX_LENGTH: 6
    },
    attached() {
        var { originValue: t } = this;
        if (t) {
            this.s({
                inputValue: t
            });
        }
    },
    m: {
        close() {
            this.t('close');
        },
        lC(a) {
            var { value: i } = (0, t.g)(a);
            this.s({
                inputValue: i || ''
            });
        },
        oX(a) {
            var { value: i } = (0, t.g)(a);
            this.s({
                inputValue: i || ''
            });
        },
        confirm: (0, t._)(function () {
            var that = this;
            var { inputValue: i = '' } = that;
            if (!(i.length > that.MAX_LENGTH)) {
                that.t('confirm', {
                    inputValue: i
                });
                return (0, t.f)();
            }
            that.$showToast({
                title: '分类名称长度超过上限'
            });
        })
    }
});
</script>
<style>
.y2 {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: auto;
    padding: 48rpx 44rpx;
    width: 590rpx;
}
.y2 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.y2 .t,
.y2 .y3 {
    margin-bottom: 48rpx;
}
.y2 .y3 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    padding: 0 24rpx;
    position: relative;
    width: 100%;
}
.y2 .y3 .y4 {
    color: #151516;
    height: 30rpx;
}
.y2 .y3 .c,
.y2 .y3 .y5 {
    color: #9c9c9c;
}
.y2 .y3 .y5 {
    font-size: 30rpx;
    position: absolute;
    right: 24rpx;
}
.y2 .lm {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 502rpx;
}
</style>
