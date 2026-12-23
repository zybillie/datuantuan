<template>
    <view>
        <v class="ids">
            <v class="dd">
                <v class="t">即将完成验证，是否确认退出？</v>
                <v class="s-">
                    <v @tap.native.stop.prevent="onConfirm" class="a4p aa">确定</v>
                    <v @tap.native.stop.prevent="onCancel" class="a4p _">取消</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../../../e/bv/e';
export default {
    components: {
        a
    },
    data() {
        return {};
    },
    methods: {
        onCancel() {
            this.$emit('onCancel');
        },
        onConfirm() {
            this.$emit('onConfirm', {
                detail: {
                    isSuccess: false
                }
            });
        }
    },
    created: function () {}
};
</script>
<style>
.ids {
    align-items: center;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    flex-direction: column;
    height: 100vh;
    justify-content: center;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
}
.dd {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    padding-top: 42rpx;
    width: 570rpx;
}
.t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    text-align: center;
}
.s- {
    align-items: center;
    display: flex;
    height: 86rpx;
    margin-top: 42rpx;
    width: 100%;
}
.a4p {
    border-top: 1px solid #e0e0e0;
    flex: 1;
    font-size: 30rpx;
    line-height: 86rpx;
    text-align: center;
}
.aa {
    border-right: 1px solid #e0e0e0;
    color: #e02e24;
    font-weight: 700;
}
._ {
    color: #58595b;
}
</style>
