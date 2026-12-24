<template>
    <view>
        <r style="display: contents">
            <el :showHeader="false"></el>
            <a mode="widthFix" src="wx/5b83" vClass="cob"></a>
            <v class="ba7">
                <a mode="widthFix" src="wx/3a47" vClass="cxa"></a>
                <a mode="widthFix" src="wx/4b4a" vClass="cxa"></a>
            </v>
            <hw type="none">
                <v slot="body">
                    <v @tap.native="BK" class="btn">立即认证</v>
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
var r = require('../../../c');
var e = require('../../c');
(0, r.f_)({
    pageProperties: e.y,
    methods: {
        onLoad() {
            (0, r.g2)();
        },
        BK() {
            (0, r.O)({
                url: r.L.finance,
                params: {
                    show_auth_modal: 1
                }
            });
        },
        forwardOfficialCustomer() {
            (0, r.es)();
        }
    }
});
</script>
<style>
.cxa {
    margin-bottom: 16rpx;
    margin-left: auto;
    margin-right: auto;
    width: 718rpx;
}
.ba7,
.cob {
    width: 100vw;
}
.ba7 {
    margin-bottom: 59rpx;
    margin-top: -200rpx;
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
</style>
