<template>
    <view>
        <r style="display: contents">
            <el :showHeader="false"></el>
            <a mode="widthFix" src="/static/packageCenter/pages/authBusinessLicenseGuide/wx/ab43.png" vClass="cob"></a>
            <v class="ba7">
                <a mode="widthFix" src="/static/packageCenter/pages/authBusinessLicenseGuide/wx/e142.png" vClass="cxa"></a>
                <a mode="widthFix" src="/static/packageCenter/pages/authBusinessLicenseGuide/wx/0a12.png" vClass="cxa"></a>
                <v class="aia">
                    <v class="d4">
                        如对资质要求或上传流程存在疑问，可
                        <text @tap="clickGuideBtn" class="cxb">点击查看操作指南。</text>
                    </v>
                    <v class="d4">感谢您的配合与支持！请及时完成资质上传，避免影响正常运营。</v>
                </v>
            </v>
            <hw type="none">
                <v slot="body">
                    <v @tap.native="clickBusinessLicenseBtn" class="btn">立即上传</v>
                    <v class="bze">
                        <text class="d4">如有疑问，可联系</text>
                        <text @tap="forwardOfficialCustomer" class="a13">官方客服</text>
                    </v>
                </v>
            </hw>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var s = require('../../c');
var i = require('../../../c');
(0, e.p)({
    pageProperties: s.v,
    onLoad() {
        (0, i.g2)();
    },
    clickBusinessLicenseBtn() {
        (0, i.O)({
            url: i.L.authBusinessLicenseList
        });
    },
    forwardOfficialCustomer() {
        (0, i.es)();
    },
    clickGuideBtn() {
        (0, i.O)({
            url: i.L.web,
            params: {
                src: 'https://mp.weixin.qq.com/s/QDue7YxOU-f9mb_z4zaqxw'
            }
        });
    }
});
</script>
<style>
.cob {
    width: 100vw;
}
.bze {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-bottom: 18rpx;
}
.bze .d4 {
    color: #9c9c9c;
    font-size: 26rpx;
}
.bze .a13 {
    color: #07c160;
    font-size: 26rpx;
}
.btn {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 24rpx auto;
    text-align: center;
    width: 702rpx;
}
.ba7 {
    background-color: #fff;
}
.ba7,
.cxa {
    width: 100vw;
}
.aia {
    background-color: #fff;
    padding-left: 32rpx;
    padding-right: 32rpx;
}
.aia .d4 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
}
.aia .cxb {
    color: #07c160;
    font-size: 28rpx;
}
.aia {
    padding-bottom: 79rpx;
}
</style>
