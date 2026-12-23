<template>
    <view>
        <r style="display: contents">
            <el immersiveBack :noHideTitleWithTop="false" :showHeader="false" title="本周好物推荐"></el>
            <v class="gk">
                <v class="ccq"></v>
                <pj :activeTab="activeTab" @onTabChange="onTabChange" :tabs="TABS"></pj>
                <bw hintText="暂无团购" v-if="!hasMore && !loading && !feedsList.length"></bw>
                <s @loadMore="onLoadMore" :hasMore="hasMore" :loading="loading" noMoreBgColor="#fff" v-else>
                    <h0 btnLog="9961498" :idx="index" :item="item" log="9964568" v-for="(item, index) in feedsList" :key="index"></h0>
                </s>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = [
    {
        tabKey: 'weekly',
        tabName: '本周热卖',
        log: '9961495'
    },
    {
        tabKey: 'daily',
        tabName: '今日上新',
        log: '9961496'
    }
];
(0, e.f_)({
    pageProperties: {
        page_sn: 139771,
        page_name: 'ktt_c_push'
    },
    initProperties: {
        pageNumber: 1,
        requestId: '',
        listId: ''
    },
    data: {
        TABS: t,
        activeTab: t[0].tabKey,
        hasMore: true,
        loading: false,
        feedsList: []
    },
    methods: {
        onLoad() {
            (0, e.g2)();
        },
        onLoadMore: (0, e._)(function () {
            var that = this;
            var { hasMore: a, loading: i, feedsList: s, activeTab: r } = that || {};
            if (a && !i) {
                that.s({
                    loading: true
                });
                return (0, e.G)(
                    (0, e.o)(
                        function () {
                            return (0, e.f)(
                                that.$baseRequest({
                                    url: '/api/ktt_rec/customer/recommend/wechat_post_activity_feeds',
                                    $s: true,
                                    $c: true,
                                    $e: true,
                                    data: {
                                        pageNumber: that.pageNumber,
                                        pageSize: 10,
                                        sortType: 'weekly' === r ? 0 : 1,
                                        listId: that.listId,
                                        previousRequestId: that.requestId
                                    }
                                }),
                                function (a) {
                                    var { hasMore: i, list: r, listId: o, requestId: d } = (null == a ? void 0 : a.result) || {};
                                    var n = (r || []).map((t) =>
                                        ((t) => {
                                            var {
                                                activityNo: a,
                                                displayImageList: i,
                                                title: s,
                                                goodsMinPrice: r,
                                                goodsMaxPrice: o,
                                                ownerAvatar: d,
                                                ownerNickName: n,
                                                participateCount: l,
                                                feedsLabelInfo: c
                                            } = t || {};
                                            var { picUrl: u } = (null == i ? void 0 : i[0]) || {};
                                            var { overPriceLabelList: g } = c || {};
                                            return {
                                                activityNo: a,
                                                title: s,
                                                goodsUrl: u,
                                                goodsMinPrice: e.N.price(r || 0, 100),
                                                goodsMaxPrice: e.N.price(o || 0, 100),
                                                ownerAvatar: d,
                                                ownerNickName: n,
                                                participateCount: l ? e.N.sales(l) : '',
                                                tagList: g || []
                                            };
                                        })(t)
                                    );
                                    that.listId = o;
                                    that.requestId = d;
                                    that.pageNumber += 1;
                                    that.s({
                                        hasMore: !!i,
                                        loading: false,
                                        feedsList: [...s, ...n]
                                    });
                                }
                            );
                        },
                        function (e) {
                            console.error(e);
                            that.s({
                                hasMore: false,
                                loading: false
                            });
                        }
                    )
                );
            }
        }),
        onTabChange(t) {
            var { tabKey: a } = (0, e.g)(t);
            var { activeTab: i } = this || {};
            if (i !== a) {
                this.pageNumber = 1;
                this.requestId = '';
                this.listId = '';
                this.s({
                    activeTab: a,
                    hasMore: true,
                    loading: false,
                    feedsList: []
                });
            }
        }
    }
});
</script>
<style>
.gk {
    position: relative;
    width: 100vw;
}
.gk .ccq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f2ab.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 320rpx;
    margin-bottom: -16rpx;
    width: 750rpx;
}
</style>
