<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isGatAuth || isCreateNew ? '实名认证' : '更改实名认证'"></el>
            <v class="cxq">
                <block v-if="isGatAuth">
                    <block v-if="entryAuditStatus === RESULT_STATUS.WAIT">
                        <a src="/static/packageCenter/pages/authRealNameResult/wx/d69b.png" vClass="cxr"></a>
                        <v class="cpn">认证审核中</v>
                        <v class="cxs">审核将在3个工作日内完成，请耐心等待</v>
                    </block>
                    <block v-else-if="entryAuditStatus === RESULT_STATUS.PASS">
                        <a src="/static/packageCenter/pages/authRealNameResult/wx/ea7b.png" vClass="cxr"></a>
                        <v class="cpn">实名认证成功</v>
                        <v class="cxs">您可以直接返回，继续认证前的操作</v>
                    </block>
                    <block v-else-if="entryAuditStatus === RESULT_STATUS.REJECT">
                        <a src="/static/packageCenter/pages/authRealNameResult/wx/19cb.png" vClass="cxr"></a>
                        <v class="cpn">认证失败</v>
                    </block>
                </block>
                <block v-else-if="isEdit">
                    <v class="cxt"></v>
                    <v class="t">提交成功，主体信息修改审核中</v>
                </block>
                <block v-else>
                    <v class="cxt"></v>
                    <v class="t">提交成功，{{ isCreateNew ? '实名认证' : '实名变更' }}信息审核中</v>
                </block>
                <v class="ba7" v-if="isCreateNew">
                    <v class="cxu">温馨提示</v>
                    <v class="cxv">1. 如您售卖食品，请上传食品经营许可证（水果生鲜等初级农产品除外）</v>
                    <v class="cxv">2. 如您售卖图书，请上传出版物经营许可证</v>
                    <v class="cxv">3. 其他依法应取得经营许可或备案的类目，请上传有效资质</v>
                    <v class="cxv a4t">实名与资质同步提交，审核进度不等待，助您抢先一步开团</v>
                </v>
                <v @tap.native="handleAddLicense" class="ck4" v-if="isCreateNew">继续添加经营许可证</v>
                <v @tap.native="handleBack" class="ck4" v-else>返回</v>
                <v class="ct3">
                    如有疑问，请
                    <v @tap.native="openContact">联系客服</v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.RESULT_STATUS = void 0;
var e = require('../../$/a5');
var t = require('../../../c');
var s = require('../../c');
var r = (exports.RESULT_STATUS = {
    WAIT: 0,
    PASS: 1,
    REJECT: 2
});
(0, e.p)({
    pageProperties: s.z,
    data: {
        entryAuditStatus: 0,
        isGatAuth: false,
        address: {},
        RESULT_STATUS: r,
        isFromAuthSelect: false
    },
    onLoad() {
        var { entry_audit_status: e, is_create_new: t, is_from_auth_select: s, is_edit: r } = this.$query;
        this.setData({
            entryAuditStatus: Number(e),
            isGatAuth: !!e,
            isCreateNew: !!t,
            isFromAuthSelect: !!s,
            isEdit: !!r
        });
    },
    openContact() {
        (0, t.es)();
    },
    handleBack() {
        (0, t.dy)();
    },
    handleAddLicense() {
        (0, t.dz)({
            url: t.L.authBusinessLicenseList
        });
    }
});
</script>
<style>
.cxq,
page {
    background: #fff;
}
.cxq {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding-top: 80rpx;
}
.cxq .cxr {
    height: 104rpx;
    width: 104rpx;
}
.cxq .cpn {
    color: #333;
    font-size: 36rpx;
    line-height: 40rpx;
    margin: 54rpx 0 20rpx;
}
.cxq .cxs {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 42rpx;
}
.cxq .cxt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8471.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 92rpx;
    width: 92rpx;
}
.cxq .t {
    color: #151516;
    font-size: 38rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-top: 20rpx;
}
.cxq .ba7 {
    padding: 72rpx 32rpx 10rpx;
    width: 750rpx;
}
.cxq .ba7 .cxu {
    color: #151516;
    font-size: 26rpx;
    margin-bottom: 12rpx;
}
.cxq .ba7 .cxv {
    color: #58595b;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 8rpx;
}
.cxq .ba7 .a4t {
    color: #ff6722;
}
.cxq .ck4 {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 62rpx;
    width: 702rpx;
}
.cxq .ck4,
.cxq .ct3 {
    align-items: center;
    display: flex;
}
.cxq .ct3 {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 48rpx;
}
.cxq .ct3 v,
.cxq .ct3 view {
    color: var(--theme-color-green, #07c160);
}
</style>
