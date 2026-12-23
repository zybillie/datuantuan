<template>
    <view>
        <i @cancel="cancel" @confirm="confirm" cancelText="取消" confirmText="确认" contentClass="lt">
            <v slot class="fk2">
                <v class="t">{{ curPassword ? '修改密码' : '设置密码' }}</v>
                <v class="h1">
                    {{
                        curPassword
                            ? '建议您设置容易记住的密码；修改后，新导出报表需输入新密码查看，已导出的报表仍需使用旧密码'
                            : '建议您设置容易记住的密码；设置后，导出报表需输入密码查看'
                    }}
                </v>
                <input @blur="onChange" @input="onChange" class="y4" maxlength="4" placeholder="请输入4位数字" placeholderStyle="color:#9c9c9c" type="number" :value="password" />
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_i from '../../../../e/cl/b';
import a from '../../../../e/bv/e';
var s = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var i = require('../../../c');
require('../../../../n/bh/a');
(0, t.p)({
    p: {
        curPassword: [0, '']
    },
    d: {
        password: ''
    },
    submiting: false,
    lifetimes: {
        attached() {
            var { curPassword: s } = this;
            if (s) {
                this.s({
                    password: s
                });
            }
            this.$impr({
                page_el_sn: i.cf.EDIT_DIALOG_CANCEL_BTN
            });
            this.$impr({
                page_el_sn: i.cf.EDIT_DIALOG_CONFIRM_BTN
            });
        }
    },
    m: {
        close() {
            this.t('close');
        },
        cancel() {
            this.$click({
                page_el_sn: i.cf.EDIT_DIALOG_CANCEL_BTN
            });
            this.close();
        },
        confirm() {
            var { password: t } = this;
            this.$click({
                page_el_sn: i.cf.EDIT_DIALOG_CONFIRM_BTN
            });
            if (!t || !i.cg.test(t)) {
                return this.$showToast({
                    title: '请输入4位数字密码'
                });
            }
            this.submiting ||
                ((this.submiting = true),
                this.$baseRequest(
                    s(
                        s({}, i.ch),
                        {},
                        {
                            data: {
                                sceneType: i.ci.ORDER_EXPORT,
                                password: t
                            }
                        }
                    )
                )
                    .then((s) => {
                        var t;
                        this.submiting = false;
                        if (null === (t = null == s ? void 0 : s.result) || void 0 === t ? void 0 : t.isSetSuccess) {
                            this.$showToast({
                                title: '设置成功'
                            });
                            this.t('submitSuccess');
                            this.close();
                        } else {
                            this.$showToast({
                                title: '设置失败，请重试'
                            });
                        }
                    })
                    .catch(() => {
                        this.submiting = false;
                    }));
        },
        onChange(s) {
            var { value: i } = (0, t.g)(s);
            this.s({
                password: i
            });
        }
    }
});
</script>
<style>
.lt {
    padding: 0;
}
.fk2 {
    padding: 40rpx 40rpx 32rpx;
}
.fk2 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.fk2 .h1,
.fk2 .t {
    text-align: center;
}
.fk2 .h1 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
}
.fk2 .y4 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #151516;
    font-size: 34rpx;
    height: 90rpx;
    margin-top: 26rpx;
    padding: 0 24rpx;
    text-align: left;
}
</style>
