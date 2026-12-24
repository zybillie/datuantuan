<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团购排列样式"></el>
            <v class="style-page">
                <v class="b1k">选择排列样式</v>
                <v @tap.native="hanldeStyle($event, { type: LIST_STYLE.LEFT_RIGHT })" class="aiy" :data-type="LIST_STYLE.LEFT_RIGHT">
                    <m :select="listStyle === LIST_STYLE.LEFT_RIGHT"></m>
                    <g externalClass="e_" :src="imgUtil.getCDNImgURL('wx/7586')"></g>
                </v>
                <v @tap.native="hanldeStyle($event, { type: LIST_STYLE.UP_DOWN })" class="aiy" :data-type="LIST_STYLE.UP_DOWN">
                    <m :select="listStyle === LIST_STYLE.UP_DOWN"></m>
                    <g externalClass="e_" :src="imgUtil.getCDNImgURL('wx/3c49')"></g>
                </v>
                <v class="s-">
                    <v @tap.native="handleSubmit" class="btn">确认</v>
                    <t></t>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var e = require('../../$/a5');
var a = require('../../c');
(0, e.p)({
    pageProperties: a.G,
    data: {
        LIST_STYLE: a.L,
        listStyle: a.L.LEFT_RIGHT
    },
    onLoad() {
        this.$eventChannel.once(254, (t) => {
            var { listStyle: e = 0 } = t;
            this.setData({
                listStyle: e
            });
        });
    },
    hanldeStyle(e) {
        var { type: a } = (0, t.g)(e);
        this.setData({
            listStyle: a
        });
    },
    handleSubmit() {
        var { listStyle: e } = this;
        this.$eventChannel.emitPromise(255, {
            listStyle: e
        });
        (0, t.dy)();
    }
});
</script>
<style>
page {
    background: #fff;
}
.b1k {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    padding: 32rpx 100rpx;
}
.aiy {
    align-items: center;
    border-bottom: 60rpx;
    display: flex;
    justify-content: space-between;
    padding: 30rpx 40rpx;
}
.aiy .e_ {
    height: 388rpx;
    width: 610rpx;
}
.s- {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 11;
}
.s- .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
</style>
