<template>
    <view>
        <v class="ads">
            <v @tap.native="goToActivity" class="ek">
                <v class="t">{{ item.activityTitle }}</v>
                <v class="ah-">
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
                    <v :class="'lj __' + labelInfo[item.aggregateStatus].key">{{ labelInfo[item.aggregateStatus].value }}</v>
                </v>
                <v class="eie">
                    <wy :item="item"></wy>
                </v>
            </v>
            <v class="h2t" v-if="item.expressName">{{ item.expressName }}</v>
            <v class="amp">
                <v class="zr" v-if="item.receiverName || item.receiverMobile || item.receiveAddress || item.customList.length > 0">
                    <v class="h2n h2o"></v>
                    <v class="h2r">
                        <v class="h2s" v-if="item.receiverName || item.receiverMobile">
                            <text style="margin-right: 20rpx" v-if="item.receiverName">{{ item.receiverName }}</text>
                            <text v-if="item.receiverMobile">{{ item.receiverMobile }}</text>
                        </v>
                        <v class="h2s" v-if="item.receiveAddress">{{ item.receiveAddress }}</v>
                        <v class="h2s d3c" v-for="(customItem, index) in item.customList" :key="index">
                            <text>{{ customItem.name }}:</text>

                            <block v-if="customItem.type === CUSTOM_TYPE.PICTURE && customItem.attachmentList.length > 0">
                                <text @tap="oe" class="fsj bnx" :data-attachment-list="customItem.attachmentList">{{ customItem.attachmentList.length }}张</text>
                                <v @tap.native="oe" class="ev"></v>
                            </block>

                            <text class="fsj bnx" v-else>{{ customItem.value }}</text>
                        </v>
                    </v>
                </v>
                <v class="zr" v-if="item.selfPickUpSiteName && item.selfPickUpAddress">
                    <v class="h2n h2p"></v>
                    <v class="h2r">
                        <v class="h2s">{{ item.selfPickUpSiteName }}</v>
                        <v class="h2s">{{ item.selfPickUpAddress }}</v>
                        <v class="h2s" v-if="item.selfPickUpContactMobile || item.selfPickUpContactName">
                            <text style="margin-right: 24rpx" v-if="item.selfPickUpContactName">{{ item.selfPickUpContactName }}</text>
                            <text v-if="item.selfPickUpContactMobile">{{ item.selfPickUpContactMobile }}</text>
                        </v>
                        <v class="amw" v-if="item.selfPickImageList.length > 0">
                            <g
                                @tap.native.stop.prevent="previewMentionCover($event, { urlIndex: index, urlList: item.selfPickImageList })"
                                :data-url-index="index"
                                :data-url-list="item.selfPickImageList"
                                externalClass="amx"
                                mode="aspectFill"
                                :src="imageItem"
                                v-for="(imageItem, index) in item.selfPickImageList"
                                :key="index"
                            ></g>
                        </v>
                    </v>
                </v>
                <v class="zr">
                    <v class="h2n ezw"></v>
                    <v class="h2r">
                        <v class="h2s a04" v-if="item.buyerMemo">{{ item.buyerMemo }}</v>
                        <v class="h2s">
                            团长备注：
                            <text :class="item.businessNote ? 'a04' : ''">{{ item.businessNote || '暂无团长备注' }}</text>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import wy from '../../../a/h/c/d/a';
import j from '../../../../e/b6/b';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var e = require('../../../c');
var t = require('../../../../c');
(0, t.p)({
    p: {
        item: [3, {}],
        wxAvatar: [0, ''],
        wxNickname: [0, '']
    },
    d: {
        labelInfo: t.ez,
        ORDER_STATUS: e.b8,
        AFTER_SALES_STATUS: e.b5,
        CUSTOM_TYPE: t.bF
    },
    attached() {},
    m: {
        goToActivity() {
            var { activityNo: e, displayType: t } = this.item || {};
            this.t('goToActivity', {
                collectionActivityNo: e,
                displayType: t
            });
        },
        oe(e) {
            var { attachmentList: i = [] } = (0, t.g)(e);
            if (i.length > 0) {
                uni.previewImage({
                    current: i[0],
                    urls: i
                });
            }
        },
        previewMentionCover(e) {
            var { urlIndex: i = 0, urlList: r = [] } = (0, t.g)(e);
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
.adq .cg8 .lj {
    border-radius: 200rpx;
    font-size: 28rpx;
    line-height: 1;
    padding: 14rpx 24rpx;
}
.adq .cg8 .lj.__pay {
    background: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
}
.adq .cg8 .lj.__pick {
    background: rgba(255, 103, 34, 0.08);
    color: #ff6722;
}
.adq .cg8 .lj.__ship {
    background: rgba(255, 187, 2, 0.08);
    color: #ffbb02;
}
.adq .cg8 .lj.__part-pick {
    background: rgba(255, 103, 34, 0.08);
    color: #ff6722;
}
.adq .cg8 .lj.__cancel {
    background: rgba(21, 21, 22, 0.08);
    color: #9c9c9c;
}
.eie {
    background-color: #f7f7f7;
    border-radius: 8rpx;
    padding: 24rpx 24rpx 32rpx;
}
.amp {
    padding: 0 32rpx 34rpx;
}
.amp .zr {
    font-size: 28rpx;
    line-height: 34rpx;
    margin-bottom: 36rpx;
    padding-left: 44rpx;
    position: relative;
}
.amp .zr:last-child {
    margin-bottom: 0;
}
.amp .zr .h2n {
    left: 0;
    position: absolute;
    top: 6rpx;
}
.amp .zr .h2n.h2o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/15f2.png.slim.png');
    background-size: cover;
    height: 28rpx;
    top: 6rpx;
}
.amp .zr .h2n.h2o,
.amp .zr .h2n.h2p {
    background-repeat: no-repeat;
    width: 26rpx;
}
.amp .zr .h2n.h2p {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b15c.png.slim.png');
    background-position: 50%;
    background-size: contain;
    height: 32rpx;
    margin-right: 20rpx;
    top: 2rpx;
}
.amp .zr .h2n.ezw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b9aa.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 28rpx;
    left: 2rpx;
    margin-right: 20rpx;
    width: 24rpx;
}
.amp .zr .h2r .h2s {
    color: #58595b;
    margin-bottom: 8rpx;
    word-break: break-all;
}
.amp .zr .h2r .h2s:last-child {
    margin-bottom: 0;
}
.amp .zr .h2r .h2s .bnx,
.amp .zr .h2r .h2s.bnx {
    color: #9c9c9c;
}
.amp .zr .h2r .h2s .a04,
.amp .zr .h2r .h2s.a04 {
    color: #ff6722;
}
.amp .zr .h2r .h2s.d3c .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 24rpx;
    transform: translateY(4rpx);
    width: 24rpx;
}
.amp .zr .h2r .amw {
    margin-top: 20rpx;
}
.amp .zr .h2r .amw .amx {
    border-radius: 4rpx;
    height: 118rpx;
    margin-right: 16rpx;
    width: 118rpx;
}
.h2t {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
    margin: 32rpx 32rpx 22rpx;
}
</style>
