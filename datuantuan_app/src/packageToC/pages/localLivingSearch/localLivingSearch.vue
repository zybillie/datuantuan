<template>
    <view>
        <r style="display: contents">
            <el hideHeader usePlace useTitleLogo v2 :showHeader="false"></el>
            <v class="g4d">
                <e useNew :log="tracking.serachArea">
                    <eg
                        @onSearch="handleSearch"
                        exClsSearchClass="ar4 a9d"
                        :focus="focus"
                        :onBlurSearch="false"
                        placeholder="搜索商品名"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="searchValue"
                    ></eg>
                </e>
                <v class="g2y" v-if="searchHistoryList.length">
                    <v class="baf">
                        <text class="d4">历史搜索</text>
                        <a @tap.native="clearSearchHistory" src="wx/7640" vClass="dnk"></a>
                    </v>
                    <v class="dd">
                        <v @tap.native="handleWordSearch($event, { value: item })" class="item" :data-value="item" v-for="(item, index) in searchHistoryList" :key="index">
                            {{ item }}
                        </v>
                    </v>
                </v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var a = require('../../c');
var r = require('../../../c');
var c = {
    serachArea: 8152015,
    searchBtn: 8152016
};
(0, e.p)({
    mixins: [a.Y],
    pageProperties: a.Z,
    _overWriteCloudStorageScene: 90,
    data: {
        searchValue: '',
        focus: true,
        tracking: c
    },
    handleSearch(e) {
        var { value: a } = (0, r.g)(e);
        if (a) {
            (0, r.O)({
                url: r.L.localLivingSearchResult,
                params: (0, r.r)({
                    search_value: a
                })
            });
            this.$addNextShowCallback(() => {
                this.b6(a);
            });
            this.$eventChannel.cancel(31);
            this.$eventChannel.once(31, (e) => {
                var { value: a } = e;
                this.setData({
                    searchValue: a,
                    focus: true
                });
            });
            this.$click({
                page_el_sn: c.searchBtn
            });
        } else {
            this.setData({
                searchValue: a
            });
        }
    },
    onUnload() {
        this.$eventChannel.cancel(31);
    },
    handleWordSearch(e) {
        this.handleSearch(e);
    }
});
</script>
<style>
.g4d {
    background-color: #fff;
    min-height: 100vh;
}
.ar4.a9d {
    background: #fff;
    padding: 16rpx 24rpx;
}
.g2y {
    margin: 24rpx 32rpx 32rpx;
}
.g2y .dd {
    display: flex;
    flex-wrap: wrap;
    max-height: 160rpx;
    overflow: hidden;
}
.g2y .dd .item {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 32rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 64rpx;
    line-height: 64rpx;
    margin: 8rpx 16rpx 8rpx 0;
    max-width: 300rpx;
    min-width: 64rpx;
    overflow: hidden;
    padding: 0 24rpx;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.baf {
    align-items: center;
    display: flex;
    height: 32rpx;
    justify-content: space-between;
    margin: 24rpx 0 12rpx;
}
.baf .d4 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 1;
}
.baf .dnk {
    height: 32rpx;
    width: 32rpx;
}
</style>
