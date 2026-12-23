<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="aq4">
                <v class="aq5">邮箱地址</v>
                <v class="bdt">
                    <input @input="lC" class="y4" placeholder="请输入邮箱地址" placeholderClass="c" type="text" :value="emailValue" />
                </v>
                <v @tap.native="submit" class="aq8">发送</v>
                <v class="blh" v-if="lastEmailDownloadUrl">
                    无法收到邮件？点击
                    <v @tap.native.stop.prevent="T" class="bli">复制下载链接</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    b: [e.af],
    p: {
        exportType: [0]
    },
    d: {
        emailValue: ''
    },
    lifetimes: {
        attached: (0, e._)(function () {
            var that = this;
            var t = that.exportType;
            that.P(e.ag[t]);
            return (0, e.f)((0, e.ah)().catch(e.e), function (e) {
                if (e && e.emailAddress) {
                    that.s({
                        emailValue: e.emailAddress
                    });
                }
            });
        })
    },
    m: {
        close() {
            this.t('close');
        },
        lC(e) {
            var a = e.detail.value;
            this.s({
                emailValue: a
            });
        },
        submit() {
            var e;
            var { emailValue: a } = this;
            var t = (a || '').trim().replace(/ /g, '');
            if (!(e = t) || !/^([A-Za-z0-9_\-.])+@([A-Za-z0-9_\-.])+\.([A-Za-z]{2,8})$/.test(e)) {
                this.$showToast({
                    title: '邮箱格式不正确！'
                });
                return void this.$errorV2({
                    name: 'invalid email address',
                    data: {
                        errMsg: 'message: ' + t
                    }
                });
            }
            this.t('submit', {
                email: a
            });
        }
    }
});
</script>
<style>
.aq4 {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: auto;
    padding: 40rpx;
    width: 590rpx;
}
.aq4 .aq5 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 40rpx;
}
.aq4 .bdt {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    margin-bottom: 40rpx;
    padding: 0 24rpx;
    width: 100%;
}
.aq4 .bdt .y4 {
    color: #151516;
    height: 30rpx;
    width: 100%;
}
.aq4 .bdt .c {
    color: #9c9c9c;
}
.aq4 .aq8 {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    width: 502rpx;
}
.aq4 .aq8,
.aq4 .blh {
    align-items: center;
    display: flex;
    justify-content: center;
}
.aq4 .blh {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 32rpx;
    width: 100%;
}
.aq4 .blh .bli {
    color: var(--theme-color-green, #07c160);
    margin-left: 6rpx;
}
</style>
