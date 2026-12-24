<template>
    <view>
        <v class="b56">
            <input @blur="handleBlur" @input="handleInput" class="y4 input-class" placeholder="请输入" placeholderClass="v4 placeholder-class" :type="type" :value="startDate" />
            <v class="v6" v-if="suffixText">{{ suffixText }}</v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    externalClasses: ['input-class', 'placeholder-class'],
    p: {
        value: [0, ''],
        type: [0, 'number', void 0, [Number]],
        suffixText: [0, '']
    },
    m: {
        handleInput(a) {
            var { value: l } = (0, e.g)(a);
            this.t('input', {
                value: l
            });
        },
        handleBlur(a) {
            var { value: l } = (0, e.g)(a);
            this.t('blur', {
                value: l
            });
        }
    }
});
</script>
<style>
.b56 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    box-sizing: border-box;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 64rpx;
    padding: 0 16rpx;
    width: 180rpx;
}
.b56 .y4 {
    flex-grow: 1;
}
.b56 .v4 {
    color: #9c9c9c;
    font-weight: 400;
}
.b56 .v6 {
    margin-left: 8rpx;
    width: 30rpx;
}
</style>
