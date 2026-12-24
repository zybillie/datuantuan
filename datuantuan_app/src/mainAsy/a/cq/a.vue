<template>
    <view>
        <c @close="close" :showClose="false">
            <v class="bxl">
                <v class="fo">
                    <v class="t">
                        邀请到{{ pullNewDataDialog.pullNewNum }}位好友 获得
                        <text>{{ pullNewDataDialog.totalSubsidyAmountDesc }}</text>
                        红包
                    </v>
                    <v @tap.native.stop.prevent="close" class="g0">
                        <a :src="imgUtil.getCDNImgURL('wx/751a')"></a>
                    </v>
                </v>
                <scroll-view scrollY class="bxm">
                    <v class="aiy" v-for="(item, index) in pullNewDataDialog.detailList" :key="index">
                        <v class="left">
                            <a :src="item.avatar" vClass="a9k"></a>
                            <v class="j2">{{ item.nickName }}</v>
                        </v>

                        <v class="right">{{ item.subsidyAmountDesc }}</v>
                    </v>
                </scroll-view>
                <v @tap.native.stop.prevent="vD" class="btn">去查看</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
var s = require('../../../c');
(0, s.p)({
    p: {
        show: [2, false],
        pullNewDataDialog: [3, {}]
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        close() {
            this.t('close');
        },
        vD() {
            this.t('close');
            (0, s.O)({
                url: s.L.redPacket,
                params: {
                    obtain: true,
                    from_pull_new_success: 1
                }
            });
        }
    }
});
</script>
<style>
.bxl {
    background: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    padding-bottom: 40rpx;
    width: 590rpx;
}
.bxl .fo {
    border-bottom: 2rpx solid #f4f4f4;
    height: 130rpx;
    padding-top: 64rpx;
    position: relative;
}
.bxl .fo .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 400;
    height: 34rpx;
    line-height: 34rpx;
    text-align: center;
}
.bxl .fo .t text {
    color: #ff6722;
}
.bxl .fo .g0 {
    padding: 30rpx 20rpx 0;
    position: absolute;
    right: 0;
    top: 0;
}
.bxl .fo .g0 image {
    height: 24rpx;
    width: 24rpx;
}
.bxl .bxm {
    max-height: 352rpx;
    padding: 8rpx 0 40rpx;
}
.bxl .bxm .aiy {
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 0 44rpx;
}
.bxl .bxm .aiy,
.bxl .bxm .aiy .left {
    align-items: center;
    display: flex;
}
.bxl .bxm .aiy .left .a9k {
    border-radius: 4rpx;
    height: 52rpx;
    width: 52rpx;
}
.bxl .bxm .aiy .left .j2 {
    color: #58595b;
    margin-left: 12rpx;
    max-width: 300rpx;
    overflow: hidden;
    white-space: nowrap;
}
.bxl .bxm .aiy .left .j2,
.bxl .bxm .aiy .right {
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
}
.bxl .bxm .aiy .right {
    color: #ff6722;
}
.bxl .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    margin: 16rpx auto 0;
    width: 502rpx;
}
::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
</style>
