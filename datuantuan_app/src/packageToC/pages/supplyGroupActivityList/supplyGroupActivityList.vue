<template>
    <view>
        <r style="display: contents">
            <el noHideTitleWithTop usePlace :showHeader="false" title="供货团长开团定时通知"></el>
            <v class="bwr"></v>
            <v class="b50">
                <v class="a8x">
                    <text class="left">hi，团长好</text>
                    <v @tap.native="_j" class="right" v-if="isSubscribed">已订阅</v>
                </v>
                <v class="dl">以下是你订阅的供货团长近期刚开的团购（已过滤帮卖过的团购）</v>
            </v>
            <s
                reload
                @loadMore="loadMoreListData"
                :hasMore="hasMore"
                :loadMoreError="loadMoreError"
                :loading="isLoading"
                :noMoreText="listData.length > 1 && !loadMoreError ? '没有更多了' : ''"
                :rootMargin="2000"
            >
                <v class="b6j">
                    <cn
                        @updateFeedsItem="cp"
                        :canCreateModifyGroup="canCreateModifyGroup"
                        :index="index"
                        :item="item"
                        :recChainSrc="srcAttr.recChainSrc"
                        :recUniversalSrc="srcAttr.recUniversalSrc"
                        :subChainSrc="srcAttr.subChainSrc"
                        :subUniversalSrc="srcAttr.subUniversalSrc"
                        :trackingData="tracking"
                        v-for="(item, index) in listData"
                        :key="index"
                    ></cn>
                </v>
            </s>
            <bw exClsExternalClass="a9p" hintText="您暂时还没有可帮卖的团" type="search" v-if="!isLoading && !hasMore && !listData.length"></bw>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../c');
var s = require('../../$/bg');
var r = 8407360;
class a extends t.B {
    constructor() {
        super({
            requestConfig: {
                url: '/api/ktt_gateway/message_aggr/query/subscribe/help/sell/feeds',
                $c: true,
                $s: true
            },
            useListId: true,
            pageSize: 10,
            key: 'activityNo',
            name: 'ActivityRecommendFeedsModel'
        });
        this.useSearch = true;
    }
    formatList(e) {
        return e.activityFeeds.map(t.dO);
    }
}
var n = 'ktt_aggregate_help_sell_inform';
(0, t.f_)({
    pageProperties: i.ak,
    behaviors: [s.a, t.g8],
    initProperties: {
        activityRecommendModel: null
    },
    data: {
        isSubscribed: false,
        srcAttr: {},
        tracking: {
            directHelpSell: 8407359
        }
    },
    methods: {
        onSignIn() {
            this.queryMsgPushSetting();
            this.initData();
            this.am();
            this.initQuery();
        },
        initData: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.loadMoreListData(), function () {
                var { listData: t = [], hasMore: i = false } = that;
                t.length ||
                    i ||
                    that.$impr({
                        page_el_sn: 8407361
                    });
            });
        }),
        initQuery() {
            var { _x_rec_chain_src: e, _x_sub_chain_src: t, _x_rec_universal_src: i, _x_sub_universal_src: s } = this.$query;
            this.s({
                srcAttr: {
                    recChainSrc: e,
                    subChainSrc: t,
                    recUniversalSrc: i,
                    subUniversalSrc: s
                }
            });
        },
        queryMsgPushSetting: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                (function (i) {
                    if (void 0 === i) {
                        i = {};
                    }
                    return (0, t.b)(
                        e(
                            e(
                                {
                                    url: '/api/ktt_gateway/message/query/ktt/user/msg/push/setting'
                                },
                                i
                            ),
                            {},
                            {
                                $s: true,
                                $c: true
                            }
                        )
                    );
                })().catch(t.e),
                function (e) {
                    if (e && e.success) {
                        var { userPushMsgSettingVolist: t = [] } = e.result || {};
                        var s = t.find((e) => e.accountId === n);
                        if (s) {
                            that.s({
                                isSubscribed: -1 !== s.frequency
                            });
                        }
                    }
                }
            );
        }),
        _j: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that.$showModal({
                    title: '是否确认取消供货团长开团定时通知服务？',
                    cancelText: '我再想想',
                    confirmText: '确定'
                }),
                function (s) {
                    that.$impr({
                        page_el_sn: r
                    });
                    return (0, t.D)(function () {
                        if (s.confirm) {
                            return (0, t.f)(
                                (function (i) {
                                    if (void 0 === i) {
                                        i = {};
                                    }
                                    return (0, t.b)(
                                        e(
                                            e(
                                                {
                                                    url: '/api/ktt_gateway/message/update/ktt/user/msg/push/setting'
                                                },
                                                i
                                            ),
                                            {},
                                            {
                                                $s: true,
                                                $c: true
                                            }
                                        )
                                    );
                                })({
                                    data: {
                                        userPushMsgSettingVolist: [
                                            {
                                                accountId: n,
                                                needPush: false,
                                                frequency: -1
                                            }
                                        ]
                                    }
                                }).catch(t.e),
                                function (e) {
                                    var { success: t = false } = e || {};
                                    if (t) {
                                        that.$showToast({
                                            title: '取消供货团长开团定时通知服务成功'
                                        });
                                        that.s({
                                            isSubscribed: false
                                        });
                                        that.$click({
                                            page_el_sn: r
                                        });
                                    }
                                }
                            );
                        }
                    });
                }
            );
        }),
        _overWriteGetFeedHomePageModel() {
            this.activityRecommendModel || (this.activityRecommendModel = new a());
            return this.activityRecommendModel;
        }
    }
});
</script>
<style>
.bwr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/dc48.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 676rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 750rpx;
    z-index: -1;
}
.b50 {
    padding: 20rpx 32rpx;
}
.b50 .a8x {
    align-items: center;
    display: flex;
    height: 48rpx;
    justify-content: space-between;
    margin-bottom: 20rpx;
}
.b50 .a8x .left {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.b50 .a8x .right {
    border: 1px solid rgba(7, 193, 96, 0.502);
    border-radius: 4px;
    color: #07c160;
    font-size: 26rpx;
    height: 48rpx;
    line-height: 48rpx;
    opacity: 0.5;
    text-align: center;
    width: 110rpx;
}
.b50 .dl {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
}
.b6j {
    position: relative;
    z-index: 2;
}
.a9p {
    height: calc(100vh - 174rpx) !important;
}
</style>
