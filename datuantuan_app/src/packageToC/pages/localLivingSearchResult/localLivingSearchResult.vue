<template>
    <view>
        <r style="display: contents">
            <el hideHeader usePlace useTitleLogo v2 :showHeader="false"></el>
            <v class="byr">
                <v @tap.native="goBackToIndexSearch" class="ar4">
                    <v class="epk"></v>
                    <block v-if="searchValue">
                        <v class="lk">{{ searchValue }}</v>
                        <v data-clear @tap.native.stop.prevent="goBackToIndexSearch" class="ar_"></v>
                    </block>
                    <text class="v4" v-else>搜索商品名</text>
                </v>
            </v>
            <v class="g0g">
                <s
                    @loadMore="loadMore"
                    :hasMore="hasMore"
                    :loadMoreError="loadMoreError"
                    :loading="loading"
                    noMoreBgColor="transparent"
                    :noMoreText="listData.length > 0 && !loadMoreError ? '没有更多了' : ''"
                    :rootMargin="300"
                    styles="position:relative;"
                >
                    <v class="abd" id="__goods-list">
                        <v class="g4a" v-for="(colName, index) in waterFallLayout.columns" :key="index">
                            <h0 :colName="colName" :item="item" v-if="item._waterFallColumn === colName" v-for="(item, index1) in listData" :key="index1"></h0>
                        </v>
                    </v>
                </s>
                <v class="tt" v-if="listData.length === 0 && !hasMore">
                    <v class="acr">
                        <a src="wx/9245" vClass="bl4"></a>
                        <v class="acs">暂无商品</v>
                    </v>
                </v>
                <t :deltaHeight="200"></t>
            </v>
        </r>
    </view>
</template>

<script>
var a = require('../../../c');
var e = require('../../$/a5');
var i = require('../../c');
require('../../../n/bh/a');
var t = {
    localLivingGoodsLibrary: 'localLivingGoodsLibrary',
    captainLocalLivingGoods: 'captainLocalLivingGoods'
};
(0, e.p)({
    mixins: [i.Q],
    pageProperties: i._,
    data: {
        loading: true,
        loadMoreError: false,
        searchValue: '',
        hasMore: true,
        listData: []
    },
    LocalLifeBFeedsListModel: null,
    onLoad() {
        this.initQuery();
    },
    initQuery() {
        var { search_page_from: a = t.captainLocalLivingGoods, search_value: e = '' } = this.$query;
        this.setData({
            from: a,
            searchValue: e
        });
        this.initSearch(e);
    },
    initSearch(a) {
        this.loadMore(a);
    },
    loadMore: (0, a._)(function (e) {
        var that = this;
        var t = that.getLocalLifeBFeedsListModel();
        that.setData({
            loading: true,
            loadMoreError: false
        });
        return (0, a.f)(
            t
                .getNextPage({
                    data: {
                        goodsNameKeyword: e
                    }
                })
                .catch(() => {
                    that.setData({
                        loading: false,
                        hasMore: false,
                        loadMoreError: true
                    });
                }),
            function (a) {
                var { list: e = [], abort: t, hasMore: o } = a || {};
                t ||
                    that.setData({
                        hasMore: o,
                        loading: false,
                        listData: that.setWaterFallColumn({
                            listData: that.listData.concat(e),
                            calcHeight: that.calcHeight
                        })
                    });
            }
        );
    }),
    getLocalLifeBFeedsListModel() {
        this.LocalLifeBFeedsListModel || (this.LocalLifeBFeedsListModel = new i.T());
        return this.LocalLifeBFeedsListModel;
    },
    calcHeight(a) {
        var { goodsName: e = '', serviceTagList: i = [] } = a;
        var t = 510;
        if (e.length > 11) {
            t += 36;
        }
        if (i.length) {
            t += 36;
        }
        return t;
    },
    goBackToIndexSearch(e) {
        var { clear: i } = (0, a.g)(e);
        var t = this.searchValue;
        if (i) {
            t = '';
        }
        this.$eventChannel.emit(31, {
            value: t
        });
        (0, a.dy)();
    }
});
</script>
<style>
.byr {
    background-color: #fff;
    padding: 16rpx 32rpx;
    position: -webkit-sticky;
    position: sticky;
    z-index: 201;
}
.byr .ar4 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    color: #151516;
    display: flex;
    flex: 1;
    font-size: 32rpx;
    justify-content: center;
    line-height: 48rpx;
    overflow: hidden;
    padding: 16rpx;
}
.byr .ar4 .epk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1400.png.slim.png');
    background-size: contain;
    margin-right: 16rpx;
}
.byr .ar4 .ar_,
.byr .ar4 .epk {
    background-repeat: no-repeat;
    flex-shrink: 0;
    height: 48rpx;
    width: 48rpx;
}
.byr .ar4 .ar_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dab.png.slim.png');
    background-position: 50%;
    background-size: 32rpx 32rpx;
    margin-left: 8rpx;
}
.byr .ar4 .v4 {
    color: #9c9c9c;
}
.byr .ar4 .lk {
    flex-grow: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g0g {
    margin-top: 16rpx;
    min-height: calc(100vh - 116rpx);
}
.abd {
    display: flex;
    justify-content: space-between;
    line-height: 1;
    margin: 0 auto;
    position: relative;
    width: 702rpx;
}
.abd .g4a {
    width: 342rpx;
}
.tt {
    height: calc(100vh - 486rpx);
    justify-content: center;
    margin-top: -32rpx;
    position: relative;
}
.tt,
.tt .acr {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.tt .acr {
    position: absolute;
    top: 180rpx;
}
.tt .bl4 {
    height: 260rpx;
    width: 260rpx;
}
.tt .acs {
    color: #9c9c9c;
    font-size: 26rpx;
}
</style>
