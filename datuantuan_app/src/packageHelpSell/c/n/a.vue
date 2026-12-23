<template>
    <view>
        <c @close="cG($event, { eventName: 'close' })" closeType="inner" data-event-name="close">
            <v class="dqg">
                <v class="va">{{ '个人主页' }}</v>
                <v class="arq">
                    <input
                        @blur="handleStandardBlur"
                        @input="L"
                        class="drl"
                        :data-max="maxExtraRate"
                        data-path="inputText"
                        placeholder="请输入"
                        placeholderStyle="color:#9c9c9c"
                        type="digit"
                        :value="inputText"
                    />
                    <text class="emu">%</text>
                </v>
                <v class="m2">
                    专属佣金比例最多为
                    <text class="ll">{{ maxExtraRate }}%</text>
                </v>
                <v class="z">
                    <v @tap.native="handleReset" class="btn a76">重置</v>
                    <v @tap.native="handleConfirm" class="btn uo">确定</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    b: [t.dM, t.s],
    p: {
        maxExtraRate: [1, 0],
        inputRate: [
            0,
            '',
            function (t) {
                this.s({
                    inputText: t
                });
            }
        ],
        title: [0, '设置专属佣金比例']
    },
    d: {
        inputText: ''
    },
    m: {
        handleConfirm() {
            var { maxExtraRate: t, inputText: i } = this;
            var e = 0;
            if ('' === i.trim()) {
                return this.$showToast({
                    title: '请输入佣金比例'
                });
            }
            if (isNaN(+i)) {
                this.$showToast({
                    title: '请输入正确的数字'
                });
            } else {
                if (+i > t) {
                    this.$showToast({
                        title: '专属佣金比例最多为' + t + '%'
                    }),
                        (e = t);
                } else {
                    e = parseFloat(parseFloat(i).toFixed(2)) || 0;
                }
                this.t('confirm', {
                    rate: e
                });
            }
        },
        handleReset() {
            this.s({
                inputText: ''
            });
        }
    }
});
</script>
<style>
.dqg {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx;
}
.dqg .va {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.dqg .arq {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    height: 90rpx;
    justify-content: space-between;
    margin: 40rpx 0 20rpx;
    padding: 0 24rpx;
    width: 500rpx;
}
.dqg .arq .drl {
    color: #ff6722;
    font-size: 30rpx;
    height: 90rpx;
    line-height: 90rpx;
}
.dqg .arq .emu {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
}
.dqg .m2 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
}
.dqg .ll {
    color: #ff6722;
}
.dqg .z {
    justify-content: space-between;
    margin-top: 40rpx;
}
.dqg .btn,
.dqg .z {
    align-items: center;
    display: flex;
}
.dqg .btn {
    background: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 240rpx;
}
.dqg .btn.uo {
    background: #07c160;
    border: none;
    color: #fff;
}
</style>
