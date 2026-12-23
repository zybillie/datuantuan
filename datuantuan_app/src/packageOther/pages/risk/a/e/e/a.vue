<template>
    <view
        @touchcancel="onCollect"
        @touchend="onCollect"
        @touchmove="onCollect"
        @touchstart="onCollect"
        @tap.stop.prevent="handleClick"
        class="idx"
        hoverClass="hover-class-ctr"
        id="compose-id"
    >
        <image class="gp" src="https://promotion.pddpic.com/promo/ktt/wx/a877.png.slim.png"></image>
        <v class="d4">点击下方“安全验证”按钮，完成{{ title || '验证' }}</v>
        <v class="a4p">
            <block v-if="success">
                <image class="dal" src="https://promotion.pddpic.com/promo/ktt/wx/c8da.png.slim.png"></image>
                验证成功
            </block>
            <block v-else-if="isLoading">
                <v class="ac0"></v>
                智能检测中
            </block>
            <block v-else>安全验证</block>
        </v>
    </view>
</template>

<script>
import a from '../../../../../../e/bv/e';
var e = (0, require('../../../../../../@babel/runtime/o').default)(require('../../n'));
var t = require('../../../../../c');
export default {
    components: {
        a
    },
    data() {
        return {
            isLoading: false,
            success: false
        };
    },
    props: {
        rootSelector: {
            type: String,
            default: ''
        },
        title: {
            type: String,
            default: ''
        }
    },
    mounted() {
        // 处理小程序 ready 生命周期
        this.$nextTick(() => this.ready());
    },
    methods: {
        ready() {
            e.default.setImageClick({
                captcha: '.__root>>>#compose-id',
                type: t.by.Compose
            });
        },

        onCollect(t) {
            e.default.swallow(t);
        },

        handleClick(t) {
            e.default.swallow(t);
            this.verifying ||
                (this.setData({
                    isLoading: true
                }),
                setTimeout(() => {
                    var t = e.default.getImageClickToken();
                    this.$emit('handleVerify', {
                        detail: {
                            params: {
                                verify_code: '',
                                captcha_collect: t
                            },
                            noToast: true,
                            successFn: () => {
                                this.setData({
                                    success: true
                                });
                            }
                        }
                    });
                }, 2000));
        }
    },
    created: function () {}
};
</script>
<style>
.idx {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    left: 50%;
    padding: 4rpx 0 48rpx;
    position: relative;
    transform: translateX(-50%);
    width: 100%;
}
.gp {
    height: 108rpx;
    width: 108rpx;
}
.d4 {
    color: #151516;
    line-height: 50rpx;
    margin-top: 40rpx;
    padding: 0 40rpx;
    width: 100%;
}
.a4p,
.d4 {
    font-size: 34rpx;
    text-align: center;
}
.a4p {
    align-items: center;
    background-color: #e02e24;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    height: 90rpx;
    justify-content: center;
    line-height: 90rpx;
    margin-top: 32rpx;
    width: 500rpx;
}
.ac0 {
    animation: risk-compose-rorate 1s linear 0s infinite;
    background: url('https://promotion.pddpic.com/promo/ktt/wx/6852.png.slim.png') no-repeat;
    background-size: 100%auto;
}
.ac0,
.dal {
    height: 40rpx;
    margin-right: 16rpx;
    width: 40rpx;
}
@keyframes risk-compose-rorate {
    from {
        transform: rotateZ(0);
    }
    to {
        transform: rotateZ(1turn);
    }
}
</style>
