<template>
    <view>
        <v class="c0y ae2">
            <v class="c0z" :style="'padding-top: ' + headerTop + 'rpx'">
                <v class="header-split" :style="'height: ' + (190 - headerTop) + 'rpx'"></v>
                <v class="fo">
                    <v class="awl">
                        <v class="bb8">
                            <image class="bsk" :src="userInfo.avatar || imgUtil.getCDNImgURL('wx/f49c')"></image>
                        </v>
                        <v class="ho8">{{ userInfo.nickName }}</v>
                    </v>
                    <v @tap.native="GL" class="ho9" v-if="!hideCustomBtn">{{ autoBg ? '已开启智能背景' : '设置背景图' }}</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var t = require('../../../../c');
var { store: e = {} } = getApp();
var {
    main: { isCustom: o }
} = e.getState && e.getState();
var { height: s = 32, top: p = 26 } = (0, t.dE)();
(0, t.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    p: {
        autoBg: [2, false],
        userInfo: [3, {}],
        hideCustomBtn: [2, false]
    },
    d: {
        headerTop: 2 * (s + p + 10),
        top: o ? 2 * (s + p) : 0,
        height: 308
    },
    m: {
        GL() {
            this.t('openSetBg');
        }
    }
});
</script>
<style>
.c0y {
    padding-bottom: 92rpx;
    width: 100%;
}
.c0y.ae2 {
    background: transparent;
    transition: all 1s;
}
.c0y .c0z {
    width: 100%;
}
.c0y .c0z .fo {
    align-items: center;
    color: #fff;
    display: flex;
    justify-content: space-between;
    line-height: 28rpx;
    padding: 0rpx 32rpx;
    position: relative;
}
.c0y .c0z .fo .awl {
    align-items: center;
    display: flex;
    flex: 1;
}
.c0y .c0z .fo .bb8 {
    background-color: #fff;
    border-radius: 8rpx;
    flex-shrink: 0;
    overflow: hidden;
    position: relative;
}
.c0y .c0z .fo .bb8,
.c0y .c0z .fo .bb8 .bsk {
    height: 126rpx;
    width: 126rpx;
}
.c0y .c0z .fo .ho8 {
    font-size: 30rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-left: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 240rpx;
}
.c0y .c0z .fo .ho9 {
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid hsla(0, 0%, 100%, 0.5);
    border-radius: 8rpx;
    box-sizing: border-box;
    color: #fff;
    font-size: 26rpx;
    font-weight: 400;
    height: 50rpx;
    line-height: 50rpx;
    margin-left: 32rpx;
    padding: 0 12rpx;
}
</style>
