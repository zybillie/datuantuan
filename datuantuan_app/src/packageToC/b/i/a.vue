<template>
    <view>
        <v class="gzn">
            <swiper
                circular
                :autoplay="autoplay"
                @animationfinish="handleSwiperChange"
                class="gzo"
                :current="current"
                :interval="interval"
                :style="resourceList.length > 1 ? '' : 'height: 324rpx;'"
            >
                <swiper-item class="l0" v-for="(reItem, idx) in resourceList" :key="idx">
                    <v
                        @tap.native="more($event, { resourceSn: reItem.resourceSn })"
                        class="gzp"
                        :data-resource-sn="reItem.resourceSn"
                        :style="'background-image: url(' + reItem.entranceImageUrl + '); ' + (resourceList.length > 1 ? '' : 'height: 324rpx;')"
                    >
                        <v class="b50">
                            <v class="f1">
                                更多
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="gzq">
                            <v
                                @tap.native="goToLocalLivingActivity($event, { idx: index })"
                                class="item"
                                :data-idx="index"
                                v-for="(item, index) in reItem.topGoodsList"
                                :key="index"
                            >
                                <j>
                                    <v class="e9">
                                        <g lazyLoad externalClass="s7" mode="aspectFill" :src="item.imageList[0]"></g>
                                        <v class="e0s">
                                            <v class="gzr">{{ item.goodsName }}</v>
                                        </v>
                                    </v>
                                </j>

                                <v class="s-">
                                    <v class="agy">
                                        <v class="left">
                                            <v class="fxy">
                                                <text v-if="type === 'b'">赚</text>
                                                <text style="transform: translateY(2rpx); font-weight: 500">¥</text>
                                                <text class="dj" style="transform: translateY(2rpx)">{{ type === 'b' ? item.fmtEarnPrice : item.fmtSalePrice }}</text>
                                            </v>
                                            <v class="gzm" v-if="type === 'c'">¥{{ item.fmtMarketPrice }}</v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </swiper-item>
            </swiper>
            <v class="lx" v-if="resourceList.length > 1">
                <v :class="'ly ' + (current === index ? 'lz' : '')" v-for="(item, index) in resourceList" :key="index"></v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import g from '../../../e/bz/d';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        type: [0, 'b'],
        goodsList: [4, []],
        resourceList: [4, []],
        ownerUserNo: [0, ''],
        entranceImageUrl: [0, ''],
        tracking: [3, {}]
    },
    d: {
        background: ['demo-text-1', 'demo-text-2', 'demo-text-3'],
        indicatorDots: true,
        vertical: false,
        autoplay: true,
        current: 0,
        interval: 2000,
        duration: 500
    },
    m: {
        handleSwiperChange(r) {
            var { current: t } = (0, e.g)(r);
            this.s({
                current: t
            });
        },
        more(r) {
            var { resourceSn: t } = (0, e.g)(r);
            var { ownerUserNo: a, tracking: n } = this;
            (0, e.O)({
                url: e.L.localLivingResourceLand,
                params: {
                    resource_sn: t,
                    owner_user_no: a
                }
            });
            this.$click({
                page_el_sn: n.resourceEntrance
            });
        }
    }
});
</script>
<style>
.gzn {
    position: relative;
    width: 702rpx;
}
.gzn .gzo {
    height: 338rpx;
    width: 702rpx;
}
.gzn .gzo .l0 {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
}
.gzn .gzo .l0 .gzp {
    background-repeat: no-repeat;
    background-size: contain;
    background-size: 702rpx 338rpx;
    border-radius: 16rpx;
    padding: 0rpx 20rpx 20rpx;
    position: relative;
    width: 702rpx;
}
.gzn .gzo .l0 .gzp .gzq {
    display: flex;
    justify-content: space-between;
}
.gzn .gzo .l0 .gzp .gzq .item {
    background-color: #fff;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    width: 212rpx;
}
.gzn .gzo .l0 .gzp .gzq .item .e9 .s7 {
    height: 160rpx;
    position: relative;
    width: 212rpx;
}
.gzn .gzo .l0 .gzp .gzq .item .e9 .e0s {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.55);
    bottom: 0rpx;
    color: #fff;
    display: flex;
    font-size: 22rpx;
    height: 36rpx;
    justify-content: center;
    line-height: 36rpx;
    overflow: hidden;
    padding: 0 6rpx;
    position: absolute;
    white-space: nowrap;
    width: 212rpx;
}
.gzn .gzo .l0 .gzp .gzq .item .e9 .e0s .gzr {
    overflow: hidden;
    width: 200rpx;
}
.gzn .gzo .l0 .gzp .gzq .item .s- {
    display: flex;
    flex-direction: column;
    height: 60rpx;
    justify-content: center;
    line-height: 60rpx;
    padding-bottom: 4rpx;
    padding-left: 20rpx;
}
.gzn .gzo .l0 .gzp .gzq .item .s- .agy {
    align-items: flex-end;
    display: flex;
    justify-content: space-between;
}
.gzn .gzo .l0 .gzp .gzq .item .s- .agy .left {
    align-items: baseline;
    display: flex;
}
.gzn .gzo .l0 .gzp .gzq .item .s- .agy .left .fxy {
    align-items: baseline;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-right: 8rpx;
}
.gzn .gzo .l0 .gzp .gzq .item .s- .agy .left .fxy .dj {
    font-family: ktt-number;
    font-size: 30rpx;
    margin-left: 2rpx;
}
.gzn .gzo .l0 .gzp .gzq .item .s- .agy .left .gzm {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-right: 8rpx;
    text-decoration: line-through;
}
.gzn .gzo .l0 .gzp .b50 {
    display: flex;
    height: 84rpx;
    justify-content: flex-end;
}
.gzn .gzo .l0 .gzp .b50 .f1 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
}
.gzn .gzo .l0 .gzp .b50 .f1 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.lx {
    align-items: center;
    bottom: 4rpx;
    display: flex;
    height: 34rpx;
    justify-content: center;
    position: absolute;
    width: 100%;
}
.lx .ly {
    background: #f35;
    border-radius: 50%;
    height: 11rpx;
    margin: 0 5rpx;
    opacity: 0.3;
    width: 11rpx;
}
.lx .ly.lz {
    opacity: 1;
}
</style>
