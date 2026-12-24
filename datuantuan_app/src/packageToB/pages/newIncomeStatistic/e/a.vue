<template>
    <view>
        <c @close="close" :showClose="false">
            <v class="a6f">
                <v class="t">{{ '个人主页' }}</v>
                <v class="dd">{{ content }}</v>
                <v @tap.native="close" class="btn">知道了</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
export default {
    components: {
        c,
        a
    },
    data() {
        return {};
    },
    props: {
        title: {
            type: String,
            default: ''
        },
        content: {
            type: String,
            default: ''
        }
    },
    methods: {
        close() {
            this.$emit('close');
        },
        move() {}
    },
    created: function () {}
};
</script>
<style>
.a6f {
    align-items: center;
    background: #fff;
    border-radius: 20rpx;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    height: auto;
    overflow: hidden;
    padding: 48rpx 0rpx 0rpx 0;
    width: 580rpx;
}
.a6f .t {
    color: #151516;
    font-size: 34rpx;
    margin-bottom: 20rpx;
}
.a6f .dd,
.a6f .t {
    text-align: center;
}
.a6f .dd {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-bottom: 50rpx;
    width: 500rpx;
}
.a6f .btn {
    align-items: center;
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 112rpx;
    justify-content: center;
    width: 100%;
}
</style>
