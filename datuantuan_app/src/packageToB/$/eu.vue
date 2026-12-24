<template>
    <view>
        <v :class="'item external-class __' + size">
            <v class="s6">
                <v class="s7" v-if="item.imageUrlList.length > 0 && item.imageUrlList.length <= 3">
                    <a lazyLoad :externalStyle="item.imageUrlList.length === 1 ? 'width:100%;' : ''" mode="aspectFill" :src="item.imageUrlList[0]" vClass="left"></a>
                    <v class="right" v-if="item.imageUrlList.length === 2">
                        <a lazyLoad externalStyle="height:100%;" mode="aspectFill" :src="item.imageUrlList[1]" vClass="s8"></a>
                    </v>
                    <v class="right" v-else-if="item.imageUrlList.length > 2">
                        <a lazyLoad mode="aspectFill" :src="item.imageUrlList[1]" vClass="s8"></a>
                        <a lazyLoad mode="aspectFill" :src="item.imageUrlList[2]" vClass="s8"></a>
                    </v>
                </v>
                <v class="s9" v-else-if="item.imageUrlList.length > 3 && item.imageUrlList.length <= 6">
                    <v class="s_">
                        <a
                            lazyLoad
                            :externalStyle="tools.getImageUrlListFor(item.imageUrlList) >= 3 ? 'width:calc(33.3% - 3rpx)' : 'width:calc(50% - 2rpx)'"
                            mode="aspectFill"
                            :src="item.imageUrlList[index]"
                            vClass="s8"
                            v-for="(imgItem, index) in tools.getImageUrlListFor(item.imageUrlList)"
                            :key="index"
                        ></a>
                    </v>
                    <v class="s_">
                        <a
                            lazyLoad
                            :externalStyle="
                                tools.getImageUrlListFor(item.imageUrlList) >= 3 || item.imageUrlList.length === 5 ? 'width:calc(33.3% - 3rpx)' : 'width:calc(50% - 2rpx)'
                            "
                            mode="aspectFill"
                            :src="item.imageUrlList[index + (item.imageUrlList.length === 5 ? 2 : tools.getImageUrlListFor(item.imageUrlList))]"
                            vClass="s8"
                            v-for="(imgItem, index) in item.imageUrlList.length === 5 ? 3 : tools.getImageUrlListFor(item.imageUrlList)"
                            :key="index"
                        ></a>
                    </v>
                </v>
                <v class="gn">
                    <v class="t">{{ item.title }}</v>
                    <v class="dl">{{ item.subTitle }}</v>
                    <v class="s-">
                        <v class="ta">{{ fmtUpdatedAt }}发布</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    externalClasses: ['external-class'],
    p: {
        item: [
            3,
            {},
            function () {
                this.formatTime();
            }
        ],
        size: [0, '']
    },
    d: {
        fmtUpdatedAt: ''
    },
    m: {
        formatTime() {
            this.s({
                fmtUpdatedAt: (0, t.ao)(this.item.updatedAt || 0)
            });
        }
    }
});
</script>
<style>
.item {
    background-color: #f7f7f7;
    border-radius: 8rpx;
    overflow: hidden;
    position: relative;
    width: 100%;
}
.item .s6 {
    line-height: 1;
    overflow: hidden;
}
.item .s6 .s7 {
    display: flex;
    justify-content: space-between;
}
.item .s6 .s7 .left,
.item .s6 .s7 .right {
    height: 296rpx;
}
.item .s6 .s7 .left {
    flex-shrink: 0;
    width: 410rpx;
}
.item .s6 .s7 .right {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
    margin-left: 4rpx;
}
.item .s6 .s7 .right .s8 {
    height: calc(50% - 2rpx);
    width: 100%;
}
.item .s6 .s9 {
    flex-direction: column;
    height: 296rpx;
    overflow: hidden;
}
.item .s6 .s9,
.item .s6 .s9 .s_ {
    display: flex;
    justify-content: space-between;
}
.item .s6 .s9 .s_ {
    height: calc(50% - 2rpx);
}
.item .s6 .s9 .s_ .s8 {
    height: 100%;
}
.item .s6 .gn {
    padding: 24rpx 32rpx;
}
.item .s6 .gn .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 42rpx;
}
.item .s6 .gn .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 8rpx;
}
.item .s6 .gn .s- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
}
.item .s6 .gn .s- .ta {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.item.__small {
    background-color: #fff;
    border-radius: 8rpx 8rpx 0 0;
}
.item.__small .s6 .s7 .left,
.item.__small .s6 .s7 .right {
    height: 284rpx;
}
.item.__small .s6 .s7 .left {
    width: 312rpx;
}
.item.__small .s6 .s9 {
    height: 284rpx;
}
.item.__small .s6 .gn {
    padding: 24rpx 0 0;
}
.item.__helpsell .s6 .s7 .left,
.item.__helpsell .s6 .s7 .right {
    height: 276;
}
.item.__helpsell .s6 .s7 .left {
    width: 370rpx;
}
.item.__helpsell .s6 .s9 {
    height: 276rpx;
}
.item.__helpsell .s6 .gn {
    padding: 24rpx;
}
</style>
