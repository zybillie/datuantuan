<template>
    <view>
        <c @close="close" closeType="inner">
            <v :class="'dd ' + (bizToastData.length > 1 ? 'a45' : '')">
                <v class="t">
                    <a src="wx/dc4d" vClass="gp"></a>
                    开播提醒
                </v>
                <v class="a46">您预约的直播开始了，快去看看吧</v>
                <block v-if="bizToastData.length === 1">
                    <v class="a47">
                        <v class="a48">
                            <bs size="112" statusStyle="font-size: 20rpx; height: 28rpx;border-radius: 0 0 16rpx 16rpx;" style="position: absolute"></bs>
                            <a :src="bizToastData[0].avatar" vClass="a49"></a>
                        </v>
                        <v class="alw">{{ bizToastData[0].nickname }}</v>
                    </v>
                    <v @tap.native="tQ($event, { liveInfo: bizToastData[0] })" class="btn" :data-live-info="bizToastData[0]">
                        <e useNew log="8493699">进入直播间</e>
                    </v>
                </block>
                <v class="a4_" v-else>
                    <scroll-view scrollY class="ux">
                        <v class="a5a" v-for="(item, index) in bizToastData" :key="index">
                            <v class="left">
                                <v class="a48">
                                    <bs size="84" statusStyle="font-size: 20rpx; height: 28rpx;border-radius: 0 0 14rpx 14rpx;" style="position: absolute"></bs>
                                    <a :src="item.avatar" vClass="a49"></a>
                                </v>
                                <v class="amt">{{ ownSellRecord.nickname }}</v>
                            </v>

                            <v @tap.native="tQ($event, { liveInfo: item })" class="a5b" :data-live-info="item">
                                <e useNew log="8493699">进入直播间</e>
                            </v>
                        </v>
                        <v class="a4-"></v>
                    </scroll-view>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import bs from './bt';
import __wtu_imp_e from '../../e/b1/b';
import a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    p: {
        bizToastData: [3, {}]
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
            this.$impr({
                page_el_sn: 8493698
            });
        }
    },
    d: {},
    m: {
        close() {
            this.t('close');
        },
        tQ(i) {
            this.close();
            this.$click({
                page_el_sn: 8493699
            });
            var { liveInfo: t } = (0, e.g)(i);
            (0, e.O)({
                url: e.L.liveRoom,
                params: {
                    live_show_id: t.kttShowId,
                    live_extra_id: t.externalSourceId
                }
            });
        }
    }
});
</script>
<style>
.dd {
    background-color: #fff;
    border-radius: 12rpx;
    padding: 40rpx;
    width: 580rpx;
}
.dd.a45 {
    padding: 40rpx 0 0;
}
.t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
}
.t .gp {
    height: 50rpx;
    margin-right: 12rpx;
    width: 48rpx;
}
.a46 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 24rpx;
    text-align: center;
}
.a47 {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 40rpx;
}
.a47 .a48 {
    border-radius: 8rpx;
    box-sizing: initial;
    flex-shrink: 0;
    position: relative;
}
.a47 .a48,
.a47 .a48 .a49 {
    height: 112rpx;
    width: 112rpx;
}
.a47 .a48 .a49 {
    border-radius: 16rpx;
}
.a47 .alw {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.a4_ .ux {
    max-height: 420rpx;
    min-height: 256rpx;
}
.a4_ .a4- {
    height: 1px;
}
.a4_ .a5a {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin: 32rpx 32rpx 48rpx;
}
.a4_ .a5a:last-child {
    margin-bottom: 0;
}
.a4_ .a5a .left {
    align-items: center;
    display: flex;
}
.a4_ .a5a .a48 {
    font-size: 0;
    position: relative;
}
.a4_ .a5a .a49 {
    border-radius: 14rpx;
    height: 84rpx;
    width: 84rpx;
}
.a4_ .a5a .amt {
    color: #151516;
    font-size: 30rpx;
    line-height: 32rpx;
    margin-left: 20rpx;
    max-width: 234rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.a4_ .a5a .a5b {
    flex-shrink: 0;
    font-size: 26rpx;
    height: 50rpx;
    width: 162rpx;
}
.a4_ .a5a .a5b,
.btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    justify-content: center;
}
.btn {
    font-size: 34rpx;
    height: 90rpx;
    margin-top: 40rpx;
}
</style>
