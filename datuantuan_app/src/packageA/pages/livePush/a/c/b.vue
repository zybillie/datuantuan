<template>
    <view>
        <v @tap.native="close" :class="'k3 ' + (forbidInfo.visible ? 'h4' : 't6')"></v>
        <v :class="'h-4 ' + (forbidInfo.visible ? 'h4' : 't6')">
            <v class="h-5">
                禁言名单（{{ forbidInfo.total || 0 }}）
                <g @tap.native="close" externalClass="bq" :src="imgUtil.getCDNImgURL('wx/5d61')"></g>
            </v>
            <v v-if="forbidInfo.list.length > 0">
                <scroll-view scrollX scrollY @scrolltolower="getForbid" class="h-7" lowerThreshold="200" upperThreshold="50">
                    <v class="h-9" :item="item" v-for="(item, index) in forbidInfo.list" :key="index">
                        <g externalClass="h-_" :src="item.avatar"></g>

                        <v class="h--">{{ item.nickName }}</v>

                        <v @tap.native="cancelForbid($event, { item })" class="iaa" :data-item="item">取消禁言</v>
                    </v>
                </scroll-view>
            </v>
            <v class="tt" v-else-if="!forbidInfo.loading">
                <v class="acs">暂无</v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
(0, require('../../../../../c').p)({
    p: {
        forbidInfo: [
            3,
            {},
            function (t, i) {
                if (t.visible && !i.visible) {
                    this.getData();
                }
            }
        ]
    },
    m: {
        close() {
            this.t('close');
        },
        getData() {
            this.t('getforbid');
        },
        cancelForbid(t) {
            var { item: i } = t.target.dataset;
            this.t('cancelforbid', i);
        },
        getForbid() {
            this.t('getforbid');
        }
    }
});
</script>
<style>
.k3 {
    background-color: rgba(0, 0, 0, 0.5);
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    transition: opacity 0.3s;
    z-index: 10000;
}
.k3.h4 {
    opacity: 1;
}
.k3.t6 {
    opacity: 0;
    pointer-events: none;
}
.h-4 {
    background: #fff;
    border-radius: 20rpx 20rpx 0 0;
    bottom: 0;
    height: 780rpx;
    height: calc(780rpx + constant(safe-area-inset-bottom));
    height: calc(780rpx + env(safe-area-inset-bottom));
    position: absolute;
    transition: opacity 0.3s, transform 0.3s;
    width: 100%;
    z-index: 10001;
}
.h-4,
.h-4.t6 {
    transform: translateY(780rpx);
    transform: translateY(calc(780rpx + constant(safe-area-inset-bottom)));
    transform: translateY(calc(780rpx + env(safe-area-inset-bottom)));
}
.h-4.t6 {
    opacity: 0;
}
.h-4.h4 {
    transform: translateY(0);
}
.h-5 {
    border-bottom: 1rpx solid #f4f4f4;
    box-sizing: border-box;
    color: #151516;
    font-size: 36rpx;
    font-weight: 600;
    height: 100rpx;
    line-height: 100rpx;
    padding-left: 32rpx;
    position: relative;
    width: 100%;
}
.h-5 .bq {
    float: right;
    height: 48rpx;
    margin: 30rpx 32rpx;
    width: 48rpx;
}
.h-7 {
    height: 672rpx;
}
.tt {
    text-align: center;
}
.acs {
    color: #58595b;
    font-size: 32rpx;
    margin-top: 260rpx;
}
.h-9 {
    border-bottom: 1rpx solid #f4f4f4;
    height: 112rpx;
}
.h-_ {
    border-radius: 4rpx;
    float: left;
    height: 76rpx;
    margin-left: 32rpx;
    margin-top: 18rpx;
    width: 76rpx;
}
.h-- {
    color: #151516;
    display: inline-block;
    font-size: 30rpx;
    height: 112rpx;
    line-height: 112rpx;
    margin-left: 16rpx;
    max-width: 500rpx;
}
.iaa {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 6rpx;
    color: #58595b;
    float: right;
    font-size: 26rpx;
    height: 48rpx;
    line-height: 48rpx;
    margin: 32rpx;
    text-align: center;
    width: 124rpx;
}
</style>
