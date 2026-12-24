<template>
    <view>
        <r style="display: contents">
            <el usePlace title="视频权限"></el>
            <v class="dh1">
                <v class="left">
                    <v class="t">允许下载团购中的视频</v>
                    <v class="dl">开启后，用户可下载您发布的所有团购中的视频</v>
                </v>
                <switch @tap="handleSwitch" :checked="isSelected" color="#07C160" style="scale: 0.88"></switch>
            </v>
            <block v-if="isSelected">
                <v class="baf">如何保存视频</v>
                <v class="dh2">
                    <a mode="widthFix" src="/static/packageCenter/pages/videoDownloadSetting/wx/666f.png" vClass="ba8"></a>
                    <v class="dh3 dh4">在团详页面长按视频</v>
                    <a mode="widthFix" src="/static/packageCenter/pages/videoDownloadSetting/wx/b94e.png" vClass="ba8"></a>
                    <v class="dh3 dh5">点击「下载视频」保存</v>
                </v>
                <v class="baf">注意事项</v>
                <v class="dh6">
                    <v class="dh7">1.是否允许他人下载视频由团购发布者决定；</v>
                    <v class="dh7">
                        2.若帮卖大团长开启了视频下载权限，则其复制帮卖团和分享帮卖团内的视频都可下载；若帮卖大团长未开启视频下载权限，则其复制帮卖团和分享帮卖团的视频都不可下载。
                    </v>
                </v>
            </block>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../$/a5');
var a = require('../../../c');
var i = require('../../c');
(0, t.p)({
    pageProperties: i.dk,
    data: {
        isSelected: false
    },
    onLoad() {
        var { is_selected: e } = this.$query;
        this.setData({
            isSelected: e
        });
    },
    handleSwitch() {
        var { isSelected: t } = this;
        this.$baseRequest(
            e(
                e({}, a.f7),
                {},
                {
                    convertRequestToSnake: true,
                    data: {
                        groupVideoDownloadMod: t ? 0 : 1
                    }
                }
            )
        ).then(() => {
            this.setData({
                isSelected: !t
            });
        });
    }
});
</script>
<style>
.dh1 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 136rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 0 15rpx 0 32rpx;
    width: 100%;
}
.dh1 .left .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.dh1 .left .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.baf {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 24rpx;
    padding: 32rpx;
}
.baf,
.dh2 {
    background-color: #fff;
}
.dh2 {
    font-size: 0;
    padding: 32rpx 0;
    text-align: center;
}
.dh2 .ba8 {
    margin: auto;
    width: 462rpx;
}
.dh2 .dh3 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 70rpx;
    justify-content: center;
}
.dh2 .dh3::before {
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 30rpx;
    margin-right: 12rpx;
    width: 30rpx;
}
.dh2 .dh3.dh4::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d648.png.slim.png');
}
.dh2 .dh3.dh5::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4543.png.slim.png');
}
.dh6 {
    background-color: #fff;
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    padding: 32rpx;
}
.dh6 .dh7 {
    margin-bottom: 16rpx;
}
.dh6 .dh7:last-child {
    margin-bottom: 0;
}
</style>
