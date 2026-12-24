<template>
    <view>
        <r style="display: contents">
            <el usePlace title="选择团购"></el>
            <v class="eu5">
                <bw hintText="暂无可选择的团购" v-if="!list.length && !hasMore"></bw>
                <s @loadMore="getNextPage" :hasMore="hasMore" :loading="isLoading" noMoreText="没有更多了" :rootMargin="2000" v-else>
                    <v class="ack" v-for="(item, index) in list" :key="index">
                        <co :item="item"></co>

                        <v class="duf">
                            <v class="m2">
                                <text class="ll">{{ item.helpSellCopyActivity.alreadyHelpSellCount }}</text>
                                位团长正在帮卖
                            </v>
                            <v @tap.native="handleSelect($event, { index })" class="eu6" :data-index="index">选择此团购</v>
                        </v>
                    </v>
                </s>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var i = require('../../c');
class s extends t.B {
    constructor(t) {
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_group/activity_feeds/query_own_supply_feeds',
                    $s: true,
                    $c: true
                },
                t
            ),
            pageNumberKey: 'pageNumber',
            pageSizeKey: 'pageSize',
            pageSize: 20,
            key: 'activityNo',
            name: 'QueryOwnSupplyFeeds'
        });
    }
    formatData(e) {
        return e.result.activityFeeds.map(t.dO);
    }
}
(0, a.p)({
    pageProperties: i.aZ,
    data: {
        hasMore: true,
        isLoading: false,
        list: []
    },
    onLoad() {
        this.getNextPage();
    },
    getListModel() {
        this.listModel ||
            (this.listModel = new s({
                data: {
                    needHelpSellCount: true
                }
            }));
        return this.listModel;
    },
    getNextPage() {
        this.setData({
            isLoading: true
        });
        this.getListModel()
            .getNextPage()
            .then((e) => {
                var { abort: t, list: a, originList: i, pageNumber: s } = e;
                t ||
                    this.setData({
                        list: 1 === s ? a : this.list.concat(a),
                        hasMore: !!i.length,
                        isLoading: false
                    });
            })
            .catch((e) => {
                this.setData({
                    hasMore: false,
                    isLoading: false
                });
            });
    },
    handleSelect(e) {
        var { index: a } = (0, t.g)(e);
        var { list: i } = this;
        this.$click({
            page_el_sn: 5280741
        });
        this.$eventChannel.emit(33, i[a]);
        (0, t.dy)();
    }
});
</script>
<style>
.eu5 {
    padding: 24rpx;
}
.eu5 .ack {
    background-color: #fff;
    border-radius: 16rpx;
    margin-bottom: 24rpx;
    overflow: hidden;
}
.eu5 .duf {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 22rpx;
}
.eu5 .duf .m2 {
    color: #58595b;
    font-size: 26rpx;
}
.eu5 .duf .ll {
    color: #151516;
}
.eu5 .duf .eu6 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    padding: 0 16rpx;
}
</style>
