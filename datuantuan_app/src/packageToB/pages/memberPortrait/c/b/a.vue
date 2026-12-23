<template>
    <view>
        <v class="ads">
            <v @tap.native="goToActivity" class="ek" v-if="item.displayType !== DISPLAY_TYPE.localLifeServer">
                <v class="t">{{ item.activityTitle }}</v>
                <v class="ah-" v-if="item.displayType !== DISPLAY_TYPE.wheel">
                    查看活动
                    <g externalClass="ev" :src="imgUtil.getCDNImgURL('wx/c032')"></g>
                </v>
            </v>
            <v :class="'adq ' + (item.aggregateStatus === ORDER_STATUS.CANCEL ? 'h2k' : '')">
                <v class="cg8">
                    <v class="h2m">
                        <v class="f4c">{{ item.participateNo }}</v>
                        <v class="fqc">
                            <j externalClass="g3" :src="wxAvatar"></j>
                        </v>
                        <v class="fpf">{{ wxNickname }}</v>
                        <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                    </v>
                    <c0 :status="item.aggregateStatus"></c0>
                </v>
                <v class="eie">
                    <wy :item="item"></wy>
                </v>
            </v>
            <v class="gfy">
                <gm showMentionDetail showReceiveAddress @toggleRealReceiveInfo="toggleRealReceiveInfo" :item="item"></gm>
            </v>
        </v>
    </view>
</template>

<script>
import wy from '../../../../a/h/c/d/a';
import c0 from '../../../../../e/c0/a';
import j from '../../../../../e/b6/b';
import gm from '../../../../../e/x/a/f/d/a';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var e = require('../../../../../c');
(0, e.p)({
    b: [e.d1],
    p: {
        index: [1, 0],
        item: [3, {}],
        wxAvatar: [0, ''],
        wxNickname: [0, '']
    },
    d: {
        labelInfo: e.ez,
        ORDER_STATUS: e.U,
        CUSTOM_TYPE: e.bF,
        DISPLAY_TYPE: e.bG
    },
    attached() {},
    m: {
        goToActivity() {
            var { activityNo: t, displayType: i } = this.item || {};
            if (i !== e.bG.wheel) {
                this.t('goToActivity', {
                    collectionActivityNo: t,
                    displayType: i
                });
            }
        },
        oe(t) {
            var { attachmentList: i = [] } = (0, e.g)(t);
            if (i.length > 0) {
                uni.previewImage({
                    current: i[0],
                    urls: i
                });
            }
        },
        previewMentionCover(t) {
            var { urlIndex: i = 0, urlList: r = [] } = (0, e.g)(t);
            uni.previewImage({
                current: r[i],
                urls: r
            });
        }
    }
});
</script>
<style>
.ads {
    background: #fff;
    color: #58595b;
    font-size: 28rpx;
    margin-bottom: 24rpx;
    width: 100%;
}
.ek {
    align-items: center;
    border-bottom: 1px solid #f4f4f4;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 32rpx;
}
.ek .t {
    color: #151519;
    font-weight: 700;
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ek .ah- {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-shrink: 0;
}
.ek .ah- .ev {
    display: block;
    height: 32rpx;
    margin-left: 4rpx;
    width: 18rpx;
}
.adq {
    color: #151516;
    padding: 22rpx 32rpx 0;
    position: relative;
}
.adq.h2k {
    color: #9c9c9c !important;
}
.adq.h2k .fqc {
    opacity: 0.5 !important;
}
.adq .cg8 {
    justify-content: space-between;
    margin-bottom: 24rpx;
}
.adq .cg8,
.adq .cg8 .h2m {
    align-items: center;
    display: flex;
}
.adq .cg8 .h2m .f4c {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-right: 24rpx;
}
.adq .cg8 .h2m .fqc {
    border-radius: 4rpx;
    height: 48rpx;
    margin-right: 8rpx;
    overflow: hidden;
    width: 48rpx;
}
.adq .cg8 .h2m .fqc .g3 {
    height: 100%;
    width: 100%;
}
.adq .cg8 .h2m .fpf {
    max-width: 300rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.adq .cg8 .h2m .ado {
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 6rpx;
    width: 48rpx;
}
.eie {
    background-color: #f7f7f7;
    padding: 24rpx 24rpx 32rpx;
}
.eie,
.gfy {
    border-radius: 8rpx;
}
.gfy {
    background-color: rgba(0, 0, 0, 0.03);
    background-color: #fff;
    border-radius: 0;
    margin: 0;
    padding: 32rpx;
}
</style>
