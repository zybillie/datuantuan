<template>
    <view>
        <i overDialog wxModal contentClass="lt" id="checkExportPwdModal" :showClose="forceSetPassword && isAdmin" wrapClass="h1o">
            <v slot class="fk2">
                <v class="idc" v-if="forceSetPassword && isAdmin">联系团长扫码设置</v>
                <v v-if="remindOrderExportPermission">
                    为保护团员信息安全，订单报表导出权限近期将升级。如有导单需求，请尽快
                    <text>联系团长开通导出权限</text>
                    ，升级后未获得权限的管理员将无法导出报表。
                </v>
                <v class="t" v-else>{{ '个人主页' }}</v>
                <v class="dd">{{ content }}</v>
                <block v-if="forceSetPassword && isAdmin">
                    <g externalClass="bal" :src="settingCodeUrl"></g>
                    <v @tap.native="W4" class="x4">保存图片</v>
                </block>
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_i from '../../../../../e/cl/b';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var t = require('../../../../../c');
(0, t.p)({
    d: {
        forceSetPassword: false,
        remindOrderExportPermission: false,
        isAdmin: false,
        title: '',
        content: '',
        settingCodeUrl: 'https://promotion.pddpic.com/promo/ktt/wx/6907.png'
    },
    m: {
        showModal(t, o) {
            var e;
            if (void 0 === t) {
                t = false;
            }
            if (void 0 === o) {
                o = false;
            }
            var r = !!this.$getCurrentProxyUserNo();
            var i = '';
            var s = '';
            var d = '';
            var n = '';
            if (o) {
                (i = ''), (s = '团长设置路径：「个人中心-团员-管理员-权限设置/订单管理」开启 导出订单报表权限'), (d = '取消'), (n = '继续导出');
            } else {
                r
                    ? ((i = '为保护团员信息安全，导出带有团员敏感信息的报表，需使用密码查看。请将下方小程序码提供给团长，团长设置密码后再导出报表。'),
                      (s = '团长设置路径：「个人中心-设置-订单设置-导出设置」'))
                    : ((i = '为保护团员信息安全，导出带有团员敏感信息的报表，需使用密码查看。请先前往设置密码再导出报表。'),
                      (s = '团长设置路径：「个人中心-设置-订单设置-导出设置」'),
                      (d = '取消'),
                      (n = '前往设置'));
            }
            this.s({
                forceSetPassword: t,
                remindOrderExportPermission: o,
                isAdmin: r,
                title: i,
                content: s
            });
            return null === (e = this.zpSelectComponent('#checkExportPwdModal')) || void 0 === e
                ? void 0
                : e.showModal({
                      cancelText: d,
                      confirmText: n,
                      showClose: t && r
                  });
        },
        W4() {
            (0, t.Q)(this.settingCodeUrl)
                .then(() => {
                    var t;
                    this.$showToast({
                        title: '保存成功'
                    });
                    null === (t = this.zpSelectComponent('#checkExportPwdModal')) || void 0 === t || t._wxModalAction('close');
                })
                .catch(t.e);
        }
    }
});
</script>
<style>
.h1o .lt {
    padding: 0 !important;
}
.fk2 {
    padding: 40rpx;
    position: relative;
    text-align: center;
}
.fk2 .t {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
}
.fk2 .t text {
    color: #ff6722;
}
.fk2 .dd {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
}
.fk2 .bal {
    display: block;
    height: 256rpx;
    margin: 48rpx auto 8rpx;
    width: 256rpx;
}
.fk2 .idc {
    color: #151516;
    font-weight: 700;
    margin-bottom: 16rpx;
    text-align: center;
}
.fk2 .idc,
.fk2 .x4 {
    font-size: 34rpx;
    line-height: 46rpx;
}
.fk2 .x4 {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    bottom: -32rpx;
    color: #fff;
    display: flex;
    height: 90rpx;
    justify-content: center;
    left: 50%;
    position: absolute;
    transform: translate(-50%, 100%);
    width: 580rpx;
}
</style>
