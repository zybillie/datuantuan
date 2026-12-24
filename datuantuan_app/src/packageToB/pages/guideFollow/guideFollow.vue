<template>
    <view>
        <r style="display: contents">
            <el usePlace title="引导团员关注"></el>
            <v class="glw">
                <v class="glx">引导订阅用户关注“快团团+”公众号</v>
                <v class="gly">关注后即可收到开团提醒</v>
                <v class="glz">
                    <g externalClass="h" :src="userInfo.avatar"></g>
                    <v class="j2">{{ userInfo.nickName }}</v>
                </v>
                <v @tap.native="handleSaveQRCode" class="x4">保存图片，发送给团员</v>
            </v>
            <dg
                @generatePoster="generatePoster"
                @generatePosterFail="generatePosterFail"
                :height="864"
                :imageData="imageData"
                :show="showCanvas"
                trackShareType="scanCode"
                :width="718"
                v-if="showCanvas"
            ></dg>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var a = require('../../$/a5');
var t = require('../../c');
var r = (0, e.c7)();
var o = 'https://promotion.pddpic.com/promo/ktt/wx/1d99.png.slim.png';
(0, a.p)({
    pageProperties: t.aJ,
    nextPullId: 1,
    data: {
        shareinfo: {},
        userNo: '',
        qrCodeUrl: o,
        showCanvas: true,
        imageData: {
            images: [
                {
                    url: o,
                    x: 0,
                    y: 0,
                    width: 686,
                    height: 832
                },
                {
                    url: r.avatar,
                    x: 300,
                    y: 40,
                    width: 88,
                    height: 88,
                    action: [
                        {
                            width: 88,
                            method: 'resize'
                        }
                    ]
                }
            ],
            text: [
                {
                    str: '<view font="PingFang SC Regular 29">' + r.nickName + '</view>',
                    align: 'center',
                    x: 343,
                    y: 144,
                    color: '#FFFFFF',
                    width: 600
                }
            ]
        },
        userInfo: {},
        needDownload: true
    },
    onLoad() {
        this.initShareInfo();
    },
    initShareInfo() {
        var { userNo: a } = (0, e.hq)();
        this.setData(
            {
                userNo: a
            },
            () => {
                this.updateShareInfo();
            }
        );
    },
    updateShareInfo: (0, e._)(function () {
        var that = this;
        var { userNo: r } = that;
        return (0, e.G)(
            (0, e.o)(function () {
                return (0, e.f)(t.aK.call(that, r), function (e) {
                    that.setData({
                        shareinfo: e
                    });
                });
            }, e.q)
        );
    }),
    onShareAppMessage(a) {
        var { shareinfo: t } = this;
        return e.gk.call(
            this,
            {},
            {
                shareinfo: t
            }
        );
    },
    handleSaveQRCode: (0, e._)(function () {
        var { qrCodeUrl: a, needDownload: t } = this;
        (0, e.Q)(a, {
            needDownload: t,
            successToast: '二维码已保存到相册，请手动分享给团员'
        }).catch(e.e);
        return (0, e.f)();
    }),
    generatePoster(e) {
        var { url: a } = e.detail;
        this.setData({
            qrCodeUrl: a,
            showCanvas: false,
            needDownload: false
        });
    }
});
</script>
<style>
.glw {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    padding: 32rpx 0;
}
.glw .glx {
    color: #151516;
    font-size: 30rpx;
    text-align: center;
}
.glw .glx,
.glw .gly {
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
}
.glw .gly {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 16rpx;
}
.glw .glz {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6968.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    flex-direction: column;
    height: 864rpx;
    margin: 20rpx auto 0;
    width: 718rpx;
}
.glw .glz .h {
    border-radius: 8rpx;
    height: 88rpx;
    margin-top: 52rpx;
    width: 88rpx;
}
.glw .glz .j2 {
    font-size: 30rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-top: 16rpx;
}
.glw .glz .j2,
.glw .x4 {
    color: #fff;
    font-weight: 400;
}
.glw .x4 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 12rpx;
    width: 686rpx;
}
</style>
