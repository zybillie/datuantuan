<template>
    <view>
        <r style="display: contents">
            <el usePlace title="库存不足的团"></el>
            <v v-if="listData.length || hasMore">
                <s @loadMore="loadActivityData" :hasMore="hasMore" :loading="isLoading" noMoreText="没有更多了" :rootMargin="200">
                    <v
                        @tap.native="handleClick($event, { activityNo: item.activityNo, index })"
                        class="ack"
                        :data-activity-no="item.activityNo"
                        :data-index="index"
                        v-for="(item, index) in listData"
                        :key="index"
                    >
                        <hz
                            :activityNo="item.activityNo"
                            @moreOperate="d5($event, { item })"
                            :data-item="item"
                            :index="index"
                            :item="item"
                            :showShare="false"
                            :viewGroupbalance="viewGroupbalance"
                            :viewSupplyInfo="viewSupplyInfo"
                        ></hz>
                    </v>
                </s>
                <t></t>
            </v>
            <v class="tt" v-else-if="!isLoading">
                <bw hintText="暂无库存不足的团"></bw>
            </v>
            <fe
                @cancel="closeChooseMask"
                @chooseChange="onChooseChange"
                :disabledMap="groupOptDisabledMap"
                :options="operateList"
                :show="chooseMaskVisible"
                :showBottomArea="false"
            ></fe>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../c');
var s = {
    url: '/api/ktt_rec/rec_feeds/query_under_stock_activity_feeds',
    $c: true,
    $s: true
};
var r = {
    url: '/api/ktt_rec/rec_feeds/ignore_activity_suggest',
    $c: true,
    $s: true
};
class o extends i.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(e({}, s), t),
            pageNumberKey: 'page_no',
            pageSizeKey: 'page_size',
            pageSize: 10,
            useListId: true,
            key: 'activityNo',
            name: 'StockFeedsModel'
        });
    }
    formatList(t) {
        return (t.activityAndSuggestList || []).map((t) => {
            var e = (0, i.fV)(t.activityInfo);
            var { activityTitle: a, goodsPicList: s } = e;
            e.goodsInfo.displayImageList = s || [];
            e.title = a;
            return e;
        });
    }
}
(0, i.f_)({
    pageProperties: a.bQ,
    behaviors: [i.g8, i.gM],
    initProperties: {
        feedsModel: null
    },
    data: {
        listData: [],
        isLoading: true,
        hasMore: false
    },
    methods: {
        onSign() {
            this.loadActivityData();
            this.updateAdminPermView();
        },
        updateAdminPermView() {
            this.s({
                viewGroupbalance: this.checkPerm('view_groupbalance', false),
                viewSupplyInfo: this.checkPerm('jump_supply_act_in_act', false)
            });
            this.an();
        },
        getModel() {
            this.feedsModel || (this.feedsModel = new o());
            return this.feedsModel;
        },
        loadActivityData() {
            var t = this.getModel();
            this.s({
                isLoading: true
            });
            return t
                .getNextPage()
                .then((t) => {
                    var { hasMore: e, list: i, pageNumber: a, abort: s } = t;
                    if (!s) {
                        var r = 1 === a ? i : this.listData.concat(i);
                        this.s({
                            hasMore: e,
                            listData: r,
                            isLoading: false
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        },
        handleClick(e) {
            var { activityNo: a } = (0, i.g)(e);
            var { listData: s } = this;
            (0, i.O)({
                url: i.L.chainDetail,
                params: {
                    collection_activity_no: a
                },
                events: {
                    acceptDataFromChainDetail: (e) => {
                        var { collectionActivityNo: i, status: a } = e;
                        var r = s.findIndex((t) => t.activityNo === i);
                        if (r >= 0) {
                            this.s(t({}, 'listData[' + r + '].status', a));
                        }
                    }
                }
            });
        },
        ignoreActivityQuantity: (0, i._)(function () {
            var that = this;
            var { operateActivityInfo: a = {}, listData: s } = that;
            var { activityNo: o } = a;
            return (0, i.f)(
                that.$showModal({
                    title: '确定忽略该团库存吗?',
                    content: '忽略后该团将不会出现在「管理库存不足团购」中',
                    cancelText: '取消',
                    confirmText: '确定忽略'
                }),
                function (a) {
                    if (null == a ? void 0 : a.confirm) {
                        that.$baseRequest(
                            e(
                                e({}, r),
                                {},
                                {
                                    data: {
                                        activityNo: o,
                                        suggestTypeCode: 5
                                    }
                                }
                            )
                        )
                            .then(() => {
                                that.$showToast({
                                    title: '已忽略'
                                });
                                var e = s.filter((t) => t.activityNo !== o);
                                that.s({
                                    listData: e
                                });
                            })
                            .catch(i.e);
                    }
                }
            );
        })
    }
});
</script>
<style>
.ack {
    border-radius: 16rpx;
    margin: 16rpx auto 0;
    width: 702rpx;
}
</style>
