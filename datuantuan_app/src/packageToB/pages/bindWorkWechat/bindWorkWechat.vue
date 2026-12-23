<template>
    <view>
        <r style="display: contents">
            <el usePlace title="企业微信绑定"></el>
            <v class="giw">
                <g externalClass="gix" :src="imgUtil.getCDNImgURL('wx/377f')"></g>
                <v class="t">快团团账号绑定</v>
                <v class="ctz">企业：{{ corpName }}</v>
                <v class="ctz">快团团账号：{{ kttNickName }}</v>
                <v class="dal" v-if="success">绑定成功</v>
                <v @tap.native="bindWorkWechat" class="fw9" v-else>确认绑定</v>
                <v class="s-">
                    <v class="un">
                        <g externalClass="m4" :src="imgUtil.getCDNImgURL('wx/b74b')"></g>
                        <v class="d4">快团团</v>
                    </v>
                </v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
(0, require('../../$/a5').p)({
    data: {
        corpName: '',
        kttNickName: '',
        success: false
    },
    onSignIn() {
        this.queryUserInfo();
    },
    queryUserInfo() {
        this.$baseRequest({
            url: '/api/ktt_corp_wx/bind/qr_code_info',
            $c: true,
            data: {
                ticket: this.$query.ticket
            }
        }).then((t) => {
            var { result: e = {} } = t;
            this.setData({
                corpName: e.corpName,
                kttNickName: e.kttNickName
            });
        });
    },
    exit() {
        if (uni.canIUse('exitMiniProgram')) {
            uni.exitMiniProgram();
        }
    },
    bindWorkWechat: (0, t._)(function () {
        var that = this;
        that.$baseRequest({
            url: '/api/ktt_corp_wx/bind/confirm',
            $c: true,
            data: {
                ticket: that.$query.ticket
            }
        }).then(() => {
            that.setData({
                success: true
            });
            that.$showModal({
                content: '绑定成功',
                confirmText: '确定',
                showCancel: false
            }).then(() => {
                that.exit();
            });
        });
        return (0, t.f)();
    })
});
</script>
<style>
page {
    height: 100vh;
}
.giw {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-top: 100rpx;
}
.gix {
    height: 278rpx;
    width: 360rpx;
}
.t {
    color: #151516;
    font-size: 40rpx;
    font-weight: 500;
    height: 40rpx;
    line-height: 40rpx;
    margin: 32rpx 0;
}
.ctz {
    color: #58595b;
    font-size: 30rpx;
    height: 30rpx;
    line-height: 30rpx;
    text-align: left;
    width: 520rpx;
}
.ctz + .ctz {
    margin-top: 24rpx;
}
.dal {
    border: 2rpx solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    width: 462rpx;
}
.dal,
.fw9 {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    height: 92rpx;
    justify-content: center;
    margin-top: 120rpx;
}
.fw9 {
    background: #07c160;
    border-radius: 5.76px;
    color: #fff;
    width: 460rpx;
}
.s- {
    bottom: 0;
    height: 120rpx;
    position: fixed;
    width: 100%;
}
.un {
    align-items: center;
    display: flex;
    justify-content: center;
}
.un .m4 {
    height: 52rpx;
    width: 52rpx;
}
.un .d4 {
    color: #07c160;
    font-size: 38rpx;
    margin-left: 8rpx;
}
</style>
