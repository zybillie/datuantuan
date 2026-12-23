<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="a5p">
                <v class="b3t">设置备注</v>
                <v class="emz">
                    <j externalClass="h" :src="supplyInfo.avatar"></j>
                    <v class="j2">{{ supplyInfo.nickname }}</v>
                </v>
                <v class="ah4">
                    <input
                        focus
                        @blur="L"
                        @input="handleStandardBlur"
                        class="y8"
                        cursorSpacing="100"
                        data-maxlength="8"
                        data-maxlength-message="最多可以输入8个字符"
                        data-path="inputValue"
                        placeholder="请输入备注"
                        placeholderClass="aam"
                        type="text"
                        :value="inputValue"
                    />
                    <v class="dqv">{{ inputValue.length }}/8</v>
                </v>
                <v @tap.native="onConfirm" class="x4">确定</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import j from '../../../e/b6/b';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    b: [e.s],
    p: {
        supplyInfo: [
            3,
            {},
            function (e) {
                if (e && e.remark) {
                    this.s({
                        inputValue: e.remark
                    });
                }
            }
        ]
    },
    d: {
        inputValue: ''
    },
    m: {
        close() {
            this.t('close');
        },
        onConfirm: (0, e.bM)(function () {
            var { inputValue: e = '', supplyInfo: r } = this;
            var { userNo: t } = r || {};
            if (t) {
                return this.$baseRequest({
                    url: '/api/ktt/business/follower/remark',
                    $c: true,
                    data: {
                        remark: e,
                        userNo: t
                    }
                }).then(() => {
                    this.t('update', {
                        remark: e
                    });
                });
            }
        })
    }
});
</script>
<style>
.a5p {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 40rpx;
}
.a5p .b3t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.a5p .emz {
    align-items: center;
    display: flex;
    margin-top: 40rpx;
}
.a5p .emz .h {
    border-radius: 4rpx;
    height: 48rpx;
    width: 48rpx;
}
.a5p .emz .j2 {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-left: 8rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a5p .ah4 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 0 24rpx;
    width: 500rpx;
}
.a5p .ah4 .y8 {
    color: #151516;
    font-size: 30rpx;
    line-height: 90rpx;
    width: 400rpx;
}
.a5p .ah4 .aam {
    color: #9c9c9c;
}
.a5p .ah4 .dqv {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.a5p .x4 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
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
