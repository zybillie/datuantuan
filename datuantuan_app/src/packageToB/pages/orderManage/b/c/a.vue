<template>
    <view>
        <i overDialog @cancel="onCancel" @close="onClose" @confirm="onConfirm" cancelText="取消" confirmText="确定" contentClass="lt" wrapClass="h1o" v-if="show">
            <v slot class="fk2">
                <v class="t">所传物流模版为加密报表，解析失败，请输入报表密码</v>
                <input @blur="onChange" @input="onChange" class="y4" placeholder="请输入报表密码" placeholderStyle="color:#9c9c9c" type="number" :value="password" />
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../../../../e/cl/b';
import a from '../../../../../e/bv/e';
var s = require('../../../../../c');
(0, s.p)({
    d: {
        show: false,
        password: ''
    },
    eventId: '',
    m: {
        onClose() {
            this._W5('close');
        },
        onCancel() {
            this._W5('cancel');
        },
        onConfirm() {
            var { password: s } = this;
            if (!s) {
                return this.$showToast({
                    title: '请输入密码'
                });
            }
            this._W5('confirm');
        },
        _W5(t) {
            if (this.eventId) {
                s.J.triggerOnce(this.eventId, t);
            }
        },
        showModal() {
            this.s({
                show: true,
                password: ''
            });
            this.eventId = 'exportPwdInputModal_' + (0, s.bO)();
            return new Promise((t) => {
                s.J.listenOnce(this.eventId, (s) => {
                    this.eventId = '';
                    this.s({
                        show: false
                    });
                    t({
                        password: 'confirm' === s ? this.password : ''
                    });
                });
            });
        },
        onChange(t) {
            var { value: e } = (0, s.g)(t);
            this.s({
                password: e
            });
        }
    }
});
</script>
<style>
.h1o .lt {
    padding: 0 !important;
}
.fk2 {
    padding: 40rpx 40rpx 32rpx;
    text-align: center;
}
.fk2 .t {
    font-weight: 700;
    line-height: 46rpx;
}
.fk2 .t,
.fk2 .y4 {
    color: #151516;
    font-size: 34rpx;
}
.fk2 .y4 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 90rpx;
    margin-top: 26rpx;
    padding: 0 24rpx;
    text-align: left;
}
</style>
