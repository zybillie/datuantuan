<template>
    <view>
        <d2 @cancel="hide" @chooseChange="onChooseChange" :options="options" :show="show"></d2>
    </view>
</template>

<script>
import d2 from '../../../cs/a';
import a from '../../../bv/e';
var e = require('../../../../c');
var t = {
    REFUND: '仅退款',
    REFUND_AND_CANCEL: '取消商品并退款'
};
export default {
    components: {
        d2,
        a
    },
    data() {
        return {
            options: Object.keys(t).map((e) => t[e]),
            show: false
        };
    },
    mounted() {
        // 处理小程序 ready 生命周期
        this.$nextTick(() => this.ready());
    },
    methods: {
        ready() {
            this.setData({
                show: true
            });
        },

        onChooseChange(r) {
            var { type: s } = (0, e.g)(r);
            if (s) {
                if (s === t.REFUND) {
                    this.$emit('refund');
                } else {
                    if (s === t.REFUND_AND_CANCEL) {
                        this.$emit('refundAndCancel');
                    }
                }
            }
        },

        hide() {
            this.$emit('hide');
        }
    },
    created: function () {}
};
</script>
<style></style>
