<template>
    <view>
        <v @tap.native="changeSelect($event, { selected: data.siteNo })" class="gyb" :data-selected="data.siteNo">
            <m :select="selectAddress[data.siteNo]"></m>
            <v class="dd">
                <a
                    @tap.native.stop.prevent="previewMentionCover($event, { urlIndex: 0, urlList: data.imageList })"
                    :data-url-index="0"
                    :data-url-list="data.imageList"
                    mode="aspectFill"
                    :src="data.imageList[0] || 'https://promotion.pddpic.com/promo/ktt/wx/e188.png.slim.png'"
                    vClass="gyc"
                ></a>
                <v class="gio">
                    <v class="j2">{{ data.siteName }}</v>
                    <v class="ah-" v-if="!hideAddressDetail">{{ data.provinceName }}{{ data.cityName }}{{ data.districtName }}{{ data.shippingAddress }}</v>
                    <v class="euw" v-if="data.receiveName || data.mobile">联系人: {{ data.receiveName }} {{ data.mobile }}</v>
                    <v class="frt">
                        <v class="a01">
                            <v class="gyd" v-if="showNearestTag">距离最近</v>
                            <v class="ffz" v-if="showLastTag">上次选择</v>
                        </v>
                        <v class="bo4" v-if="data.distanceStr">{{ data.distanceStr }}</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import m from '../../../e/b4/c/a';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        data: [3, {}],
        selectAddress: [3, {}],
        showNearestTag: [2, false],
        showLastTag: [2, false],
        hideAddressDetail: [2, false]
    },
    m: {
        changeSelect(r) {
            var s = (0, e.g)(r, 'selected');
            this.t('onSelectChange', {
                value: s
            });
        },
        editAddress(r) {
            var s = (0, e.g)(r, 'address');
            (0, e.O)({
                url: e.L.addMentionAddress,
                params: {
                    collection_site_no: s
                }
            });
        },
        previewMentionCover(r) {
            var { urlIndex: s = 0, urlList: a = [] } = (0, e.g)(r);
            uni.previewImage({
                current: a[s],
                urls: a
            });
        }
    }
});
</script>
<style>
.gyb {
    align-items: center;
    background-color: #fff;
    display: flex;
    padding: 32rpx;
    position: relative;
    width: 100%;
}
.gyb .dd {
    display: flex;
    flex: 1;
    margin-left: 24rpx;
    overflow: hidden;
}
.gyb .dd .gyc {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 168rpx;
    margin-right: 16rpx;
    overflow: hidden;
    width: 168rpx;
}
.gyb .dd .gio {
    flex: 1;
    width: 100rpx;
}
.gyb .dd .j2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 44rpx;
    margin-top: -6rpx;
    white-space: nowrap;
}
.gyb .dd .ah-,
.gyb .dd .j2 {
    overflow: hidden;
    text-overflow: ellipsis;
}
.gyb .dd .ah- {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #9c9c9c;
    display: -webkit-box;
    font-size: 26rpx;
    height: 76rpx;
    line-height: 38rpx;
    margin-top: 10rpx;
    white-space: normal;
    word-break: break-all;
}
.gyb .dd .euw {
    color: #58505b;
    font-size: 28rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-top: 14rpx;
    overflow: hidden;
}
.gyb .dd .frt {
    align-items: center;
    display: flex;
    justify-content: space-between;
    line-height: 1;
    margin-top: 14rpx;
}
.gyb .dd .frt .a01 {
    display: inline-flex;
}
.gyb .dd .frt .bo4 {
    color: #151516;
    font-size: 26rpx;
}
.gyb .dd .frt .ffz,
.gyb .dd .frt .gyd {
    border: 2rpx solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    display: inline-block;
    font-size: 24rpx;
    margin-right: 16rpx;
    padding: 3rpx 0;
    text-align: center;
    vertical-align: initial;
    width: 112rpx;
}
.gyb .dd .frt .ffz {
    border: 2rpx solid rgba(7, 193, 96, 0.4);
    color: #07c160;
}
</style>
