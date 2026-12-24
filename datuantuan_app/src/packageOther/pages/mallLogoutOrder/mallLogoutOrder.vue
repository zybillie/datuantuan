<template>
    <view>
        <r style="display: contents">
            <el usePlace title="注销账号需处理订单"></el>
            <v class="lq">为了避免注销账号后团员投诉问题无法追溯，需要您处理完以下订单才可注销账号，订单处理完后列表次日更新。</v>
            <v class="tt" v-if="hasDataStatus === 0">
                <g externalClass="dd" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/9948.png.slim.png"></g>
            </v>
            <v @touchend.native="$onPageViewTouchEnd" v-else>
                <v class="tab-wrap" :style="'top: ' + kttHeader.navBarHeight + 'px'" v-if="hasDataStatus === 1">
                    <v
                        @tap.native="handleTapTab($event, { tab: item })"
                        :class="'tab-item ' + (currentTab.type === item.type ? 'lz' : '')"
                        :data-tab="item"
                        v-for="(item, index) in TAB_LIST"
                        :key="index"
                    >
                        <v class="a97">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</v>
                    </v>
                </v>
                <s
                    @loadMore="loadMoreOrderList"
                    :hasMore="hasMore"
                    :loadMoreError="loadMoreError"
                    :loading="isLoading"
                    :noMoreText="list.length > 0 ? '没有更多了' : ''"
                    :rootMargin="1000"
                >
                    <b2
                        @updateListItem="updateListItem"
                        @updateListItemWithData="updateListItemWithData"
                        :index="index"
                        :item="item"
                        itemWrapClass="item-wrap"
                        v-for="(item, index) in list"
                        :key="index"
                    ></b2>
                </s>
                <v class="fm9" v-if="!list.length && !isLoading">
                    <bw hintText="暂无相关订单~" type="order"></bw>
                </v>
            </v>
            <t></t>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var r = require('../../../c');
var a = require('../../$/a5');
var i = require('../../c');
class s extends r.B {
    constructor() {
        super({
            requestConfig: {
                url: '/api/ktt_order/business/query/quit_mall_order_list',
                $c: true,
                $s: true
            },
            key: 'parentOrderSn',
            name: 'QuitMallOrderListModel',
            useListId: true,
            listIdKey: 'identifier'
        });
    }
    formatData(t) {
        var e;
        var a;
        this.hasMore = null === (e = t.result) || void 0 === e ? void 0 : e.hasNext;
        this.listId = null === (a = t.result) || void 0 === a ? void 0 : a.identifier;
        return (t.result.list || []).map(r.cM);
    }
}
var n = [
    {
        type: 1,
        content: '全部'
    },
    {
        type: 2,
        content: '售后中订单'
    },
    {
        type: 3,
        content: '待履约订单'
    }
];
(0, a.p)({
    pageProperties: i.aX,
    behaviors: [r.cc, r.Z],
    listModel: null,
    data: {
        list: [],
        hasMore: true,
        isLoading: false,
        listLoadMoreError: false,
        hasDataStatus: -1,
        TAB_LIST: n,
        currentTab: n[0]
    },
    onLoad() {
        this.loadMoreOrderList();
    },
    getListModel() {
        this.listModel || (this.listModel = new s());
        return this.listModel;
    },
    loadMoreOrderList() {
        if (!this.isLoading) {
            this.setData({
                listLoadMoreError: false,
                isLoading: true
            });
            var { currentTab: t } = this;
            var e = {
                type: t.type
            };
            this.getListModel()
                .getNextPage({
                    data: e
                })
                .then((e) => {
                    var { abort: r, list: a, hasMore: i, isFirstPage: s } = e;
                    if (!r) {
                        var n = s ? a : this.list.concat(a || []);
                        this.setData({
                            list: n,
                            hasMore: i,
                            isLoading: false,
                            hasDataStatus: 1 === t.type && 0 === n.length ? 0 : 1
                        });
                    }
                })
                .catch(() => {
                    this.setData({
                        isLoading: false,
                        hasMore: false,
                        listLoadMoreError: true
                    });
                });
        }
    },
    handleTapTab(t) {
        var { currentTab: e } = this;
        var { tab: a } = (0, r.g)(t);
        if (e.type !== a.type) {
            this.setData({
                currentTab: a,
                list: [],
                hasMore: true,
                isLoading: false,
                listLoadMoreError: false
            });
            this.getListModel().reset();
            this.loadMoreOrderList();
        }
    },
    fetchSingleOrderItem: (0, r._)(function (t) {
        var e = false;
        var that = this;
        var { parentOrderSn: i } = t;
        return (0, r.n)(
            (0, r.o)(function () {
                return (0, r.f)(
                    that.$baseRequest({
                        url: '/api/ktt_order/business/query/order_detail',
                        $c: true,
                        $s: true,
                        data: {
                            parentOrderSn: i
                        }
                    }),
                    function (t) {
                        var a = null == t ? void 0 : t.result;
                        if (a) {
                            var i = (0, r.cM)(a);
                            e = true;
                            return i;
                        }
                    }
                );
            }, r.q),
            function (t) {
                return e ? t : {};
            }
        );
    }),
    updateListItem: (0, r._)(function (t) {
        var a;
        var that = this;
        var { index: s } = t.detail;
        var { list: n } = that;
        var o = n[s];
        if (o) {
            return (0, r.f)((0, r.cP)(1000), function () {
                return (0, r.f)(that.fetchSingleOrderItem(o).catch(r.e), function (t) {
                    if ((null == t ? void 0 : t.parentOrderSn) && t.parentOrderSn === (null === (a = n[s]) || void 0 === a ? void 0 : a.parentOrderSn)) {
                        that.setData(e({}, 'list[' + s + ']', t));
                    }
                });
            });
        }
    }),
    updateListItemWithData(a) {
        var { index: i, updateInfo: s } = (0, r.g)(a);
        var { list: n } = this;
        var o = n[i];
        if (o) {
            this.setData(e({}, 'list[' + i + ']', t(t({}, o), s)));
        }
    }
});
</script>
<style>
.lq {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.tab-wrap {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    position: sticky;
    position: -webkit-sticky;
    z-index: 20;
}
.tab-wrap .tab-item {
    display: flex;
    flex: 1;
    height: 96rpx;
    justify-content: center;
}
.tab-wrap .tab-item .a97 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
}
.tab-wrap .tab-item.lz .a97 {
    color: var(--theme-color-green, #07c160);
    font-weight: 500;
    position: relative;
}
.tab-wrap .tab-item.lz .a97:after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.item-wrap {
    border-radius: 16rpx;
    margin: 16rpx 24rpx;
    width: auto !important;
}
.tt {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    left: 0;
    position: fixed;
    top: 33vh;
    width: 100vw;
}
.tt .dd {
    height: 232rpx;
    width: 384rpx;
}
.fm9 {
    height: 50vh;
    position: relative;
}
</style>
