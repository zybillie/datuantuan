<template>
    <view>
        <r style="display: contents">
            <el>
                <v class="w_">
                    <v class="tab-item">
                        <v @tap.native="handleTabSelect($event, { tab: TAB.collection })" :class="'a97 ' + (activeTab === TAB.collection ? 'lz' : '')" :data-tab="TAB.collection">
                            我的收藏
                        </v>
                    </v>
                    <v class="tab-item">
                        <v @tap.native="handleTabSelect($event, { tab: TAB.history })" :class="'a97 ' + (activeTab === TAB.history ? 'lz' : '')" :data-tab="TAB.history">
                            历史浏览
                        </v>
                    </v>
                </v>
            </el>
            <block v-if="activeTab === TAB.collection">
                <e useNew :log="trackingData.searchBtn" v-if="collectionData.searchValue || collectionData.listData.length || collectionData.hasMore">
                    <cq
                        backStyle="background-color: #ffffff;"
                        @onSearch="E8"
                        externalClass="dic a9d"
                        placeholder="搜索收藏的团购名称"
                        placeholderStyle="color: #9c9c9c"
                        :searchValue="collectionData.searchValue"
                    ></cq>
                </e>
                <s
                    @loadMore="loadMore"
                    :hasMore="collectionData.hasMore"
                    :loading="collectionData.loading"
                    noMoreBgColor="transparent"
                    noMoreText="仅保留最近2000条收藏记录"
                    :rootMargin="300"
                    v-if="collectionData.listData.length"
                >
                    <h0
                        showVipTag
                        showHelpSellSelfGroup
                        showCollectBtn
                        noFollowerList
                        hadPromiseTag
                        enableFeedsHpV1G2
                        @onClick="handleItemClick($event, { index, listName: 'collectionData.listData' })"
                        @onCollect="E7($event, { index, listName: 'collectionData.listData' })"
                        @onShare="handleShare($event, { index, listName: 'collectionData.listData' })"
                        @updateFeedsItemEvent="ci($event, { index, listName: 'collectionData.listData' })"
                        :canCreateModifyGroup="canCreateModifyGroup"
                        :data-index="index"
                        data-list-name="collectionData.listData"
                        :index="index"
                        :item="item"
                        :recUniversalSrc="REC_UNIVERSAL_SRC['view-history-collection']"
                        :trackingInfo="collectionData.trackingData"
                        v-for="(item, index) in collectionData.listData"
                        :key="index"
                    ></h0>
                </s>
                <v class="tt" v-else-if="!collectionData.hasMore && !collectionData.loading">
                    <bw :hintText="collectionData.searchValue ? '暂无搜索结果' : '暂无收藏'" :type="collectionData.searchValue ? 'search' : 'order'"></bw>
                </v>
            </block>
            <block v-else-if="activeTab === TAB.history">
                <block v-if="historyData.listData.length">
                    <v class="dh8" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx; border-bottom: ' + (showBarBorder ? '1px solid rgba(0,0,0,0.03)' : 'none') + ';'">
                        <v class="t">{{ managing ? '请选择要删除的记录' : '来逛逛足迹里的宝贝' }}</v>
                        <v class="z">
                            <v @tap.native="handleClear" class="btn" v-if="!managing">
                                <e useNew :log="trackingData.clearBtn">清空</e>
                            </v>
                            <v @tap.native="E5" class="btn">
                                <text v-if="managing">完成</text>
                                <e useNew :log="trackingData.manageBtn" v-else>管理</e>
                            </v>
                        </v>
                    </v>
                    <s
                        @loadMore="loadMore"
                        :hasMore="historyData.hasMore"
                        :loading="historyData.loading"
                        noMoreBgColor="transparent"
                        noMoreText="为您保留30天内的团浏览记录"
                        :rootMargin="300"
                    >
                        <block v-for="(item, index) in historyData.listData" :key="index">
                            <v class="dh9" v-if="index === dateMap[item.logDateStr]">{{ item.logDateStr }}</v>

                            <v @tap.native="handleSelect($event, { activityNo: item.activityNo })" class="dh_" :data-activity-no="item.activityNo">
                                <m class="r8" exClsUnselectedIconClass="dh- a9d" :select="selectActivityNoMap[item.activityNo]" v-if="managing"></m>
                                <h0
                                    showVipTag
                                    showSubscribe
                                    showHelpSellSelfGroup
                                    noFollowerList
                                    enableFeedsHpV1G2
                                    hadPromiseTag
                                    @onClick="handleItemClick($event, { listName: 'historyData.listData' })"
                                    @onShare="handleShare($event, { listName: 'historyData.listData' })"
                                    @updateFeedsItemEvent="ci($event, { listName: 'historyData.listData' })"
                                    :canCreateModifyGroup="canCreateModifyGroup"
                                    :class="managing ? 'dib' : 'dia'"
                                    data-list-name="historyData.listData"
                                    externalClass="item"
                                    :followTemplateData="followTemplateData"
                                    goodsItemClass="item-goods-pic"
                                    goodsListClass="item-goods-list"
                                    :item="item"
                                    :locationSubscribeMessage="$gray.locationSubscribeMessage"
                                    :lockSubStatus="lockSubStatus"
                                    :lockSubStatusInited="lockSubStatusInited"
                                    :lockSubStatusVal="lockSubStatusVal"
                                    :recUniversalSrc="REC_UNIVERSAL_SRC.view_history"
                                    :trackingInfo="historyData.trackingData"
                                ></h0>
                            </v>
                        </block>
                    </s>
                    <block v-if="managing">
                        <t deltaHeight="138"></t>
                        <v class="did">
                            <v class="ha">
                                <v class="lj">
                                    已选
                                    <text>{{ selectedNum }}</text>
                                    个
                                </v>
                                <v @tap.native="E6" :class="'btn ' + (selectedNum ? '' : 'b')">
                                    <e useNew :log="trackingData.deleteBtn">删除</e>
                                </v>
                            </v>
                            <t></t>
                        </v>
                    </block>
                </block>
                <v class="tt" v-else-if="!historyData.hasMore">
                    <bw content="去首页逛逛吧~" title="暂无历史浏览记录" type="order"></bw>
                </v>
            </block>
            <an id="_wxModal"></an>
            <eu
                canShowShortLink
                @close="hideShare"
                :externalLink="showExternalLink"
                :relateInfo="shareRelateInfo"
                :shareInfo="shareInfo"
                :shareTrackingInfo="sharePanelShareTrackingInfo"
                :show="showShare"
            ></eu>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../c');
class i extends e.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/activity/feeds/user_visit_activity_log',
                    $s: true,
                    $c: true
                },
                e
            ),
            pageSize: 10,
            useListId: true,
            key: 'activityNo',
            name: 'HistoryListModel'
        });
    }
    formatList(t) {
        var { list: a = [] } = t || {};
        var [i, s] = [(0, e.dC)(), 86400000];
        return a.map(
            (t) => (
                t.logTime > i
                    ? (t.logDateStr = '今天')
                    : t.logTime > i - s
                    ? (t.logDateStr = '昨天')
                    : (t.logDateStr = e.N.formatTime(t.logTime, 'YYYY-MM-dd').replace((0, e.cX)().year + '-', '')),
                (0, e.fX)(t)
            )
        );
    }
}
class s extends e.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/activity/feeds/collection',
                    $s: true,
                    $c: true
                },
                e
            ),
            useListId: true,
            pageSize: 10,
            key: 'activityNo',
            name: 'CollectionListModel'
        });
    }
    formatData(t) {
        var { list: a = [], listId: i, hasMore: s } = t.result || {};
        this.listId = i;
        this.hasMore = !!s;
        return a.map((t) => ((t.isCollect = true), (0, e.fX)(t)));
    }
}
var o = {
    clearBtn: 5499516,
    manageBtn: 5499517,
    deleteBtn: 5499518,
    clearConfirm: 5499521,
    activityCard: 5499520,
    searchBtn: '5893032',
    collectionBlock: '5627982',
    historyBlock: '5627981'
};
var l = {
    collection: 1,
    history: 2
};
(0, e.f_)({
    pageProperties: a.dl,
    behaviors: [
        e.Z,
        e.g8,
        (0, e.dN)({
            showSubscribe: true,
            hasGroupShare: true
        })
    ],
    initProperties: {
        collectionlistModel: null,
        historyListModel: null,
        batchDeleteLock: false
    },
    data: {
        trackingData: o,
        TAB: l,
        activeTab: l.collection,
        collectionData: {
            hasMore: true,
            loading: false,
            listData: [],
            trackingData: {
                editHelpSell: '5627984',
                directHelpSell: '5627985',
                feedsShareEle: '5627986'
            },
            searchValue: ''
        },
        historyData: {
            hasMore: true,
            loading: false,
            listData: [],
            trackingData: {
                editHelpSell: '5627988',
                directHelpSell: '5627989',
                feedsShareEle: '5627987'
            }
        },
        REC_UNIVERSAL_SRC: {
            'view-history-collection': '35',
            view_history: '31'
        },
        dateMap: {},
        selectActivityNoMap: {},
        selectedNum: 0,
        currentShareScene: 9,
        managing: false,
        showBarBorder: false
    },
    methods: {
        onLoad() {
            this.loadMore({
                isFirstPage: true
            });
            this.am();
            this.$impr({
                page_el_sn: o.collectionBlock
            });
        },
        onUnload() {
            e.J.cancel(355);
        },
        onPullDownRefresh: (0, e._)(function () {
            return (0, e.f)(
                this.loadMore({
                    isFirstPage: true
                }),
                function () {
                    uni.stopPullDownRefresh();
                }
            );
        }),
        onPageScroll(t) {
            var { scrollTop: e } = t;
            this.s({
                showBarBorder: !!e
            });
        },
        onShareAppMessage(t) {
            return this.co(t);
        },
        handleTabSelect(t) {
            var { tab: a } = (0, e.g)(t);
            if (a !== this.activeTab) {
                this.s({
                    activeTab: a
                });
                this.loadMore({
                    isFirstPage: true
                });
                a === l.collection
                    ? this.$impr({
                          page_el_sn: o.collectionBlock
                      })
                    : a === l.history &&
                      this.$impr({
                          page_el_sn: o.historyBlock
                      });
            }
        },
        E5() {
            var { managing: t } = this;
            if (t) {
                this.$click({
                    page_el_sn: o.manageBtn
                });
            }
            this.s({
                managing: !t
            });
        },
        handleItemClick(t) {
            var { managing: a, activeTab: i } = this;
            if (i !== l.history || !a) {
                var { activityNo: s, ownerUserNo: o, displayType: r, mock: c, index: n } = (0, e.g)(t);
                var h = this.$getCurrentProxyUserNo() || (0, e.ae)() || '';
                var d = i === l.collection ? '35' : '31';
                this.i({
                    _x_rec_universal_src: d
                });
                if (i === l.collection) {
                    e.J.listenOnce(355, (t) => {
                        var { isBookmarked: e, activityNo: a } = t || {};
                        if (!e && a === s) {
                            var i = this.collectionData.listData;
                            i.splice(n, 1);
                            this.s({
                                'collectionData.listData': i
                            });
                        }
                    });
                }
                (0, e.bK)(s, {
                    isSelf: h === o,
                    displayType: r,
                    activityParams: {
                        is_mock: c ? 1 : 0,
                        _x_rec_universal_src: '35'
                    }
                });
            }
        },
        handleSelect(t) {
            var { managing: a, selectActivityNoMap: i, selectedNum: s } = this;
            if (a) {
                this.$click({
                    page_el_sn: o.activityCard
                });
                var { activityNo: l } = (0, e.g)(t);
                if (i[l]) {
                    delete i[l];
                } else {
                    if (s >= 100) {
                        return void this.$showToast({
                            title: '最多可选100条记录'
                        });
                    }
                    i[l] = true;
                }
                this.s({
                    selectActivityNoMap: i,
                    selectedNum: Object.keys(i).length
                });
            }
        },
        handleClear() {
            var that = this;
            this.$click({
                page_el_sn: o.clearBtn
            });
            this.$impr({
                page_el_sn: o.clearConfirm
            });
            this.$showModal({
                content: '确定清空历史浏览记录吗？'
            }).then(function (a) {
                var { confirm: i } = void 0 === a ? {} : a;
                if (i) {
                    that.$click({
                        page_el_sn: o.clearConfirm
                    });
                    that.$baseRequest({
                        url: '/api/ktt_group/visit_log/clear_user_visit_activity_log'
                    })
                        .then((e) => {
                            if (e && e.success) {
                                that.$showToast({
                                    title: '浏览记录已清空'
                                });
                                that.getListModel().reset();
                                that.s({
                                    'historyData.listData': [],
                                    dateMap: {},
                                    selectActivityNoMap: {},
                                    selectedNum: 0
                                });
                            }
                        })
                        .catch(e.e);
                }
            });
        },
        E6() {
            if (!this.batchDeleteLock) {
                this.batchDeleteLock = true;
                this.$click({
                    page_el_sn: o.deleteBtn
                });
                var { selectActivityNoMap: t, selectedNum: e } = this;
                if (!e) {
                    this.$showToast({
                        title: '请先选择要删除的记录'
                    });
                    return void (this.batchDeleteLock = false);
                }
                var a = Object.keys(t);
                this.$baseRequest({
                    url: '/api/ktt_group/visit_log/delete_user_visit_activity_log',
                    $s: true,
                    data: {
                        activityNoList: a
                    }
                })
                    .then((e) => {
                        if (e && e.success) {
                            this.$showToast({
                                title: '删除成功'
                            });
                            var {
                                historyData: { listData: i }
                            } = this;
                            i = i.filter((e) => !t[e.activityNo]);
                            a.forEach((e) => {
                                delete t[e];
                            });
                            this.s({
                                'historyData.listData': i,
                                selectActivityNoMap: t,
                                selectedNum: Object.keys(t).length
                            });
                        }
                        this.batchDeleteLock = false;
                    })
                    .catch(() => {
                        this.batchDeleteLock = false;
                    });
            }
        },
        E7: (0, e._)(function (t) {
            var that = this;
            var {
                item: { activityNo: i },
                index: s
            } = (0, e.g)(t);
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/user/common/bookmark/cancel',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            code: 'ACTIVITY_COLLECT',
                            markNo: i
                        }
                    })
                    .catch(e.e),
                function (t) {
                    if (t && t.success) {
                        that.$showToast({
                            title: '已取消收藏'
                        });
                        var e = that.collectionData.listData;
                        e.splice(s, 1);
                        that.s({
                            'collectionData.listData': e
                        });
                        e.length ||
                            that.loadMore({
                                isFirstPage: true
                            });
                    } else {
                        that.$showToast({
                            title: (t || {}).errorMsg || '操作失败，请稍后重试'
                        });
                    }
                }
            );
        }),
        E8(t) {
            this.$click({
                page_el_sn: o.searchBtn
            });
            var { value: a } = (0, e.g)(t);
            if (a !== this.collectionData.searchValue) {
                this.s({
                    'collectionData.searchValue': a,
                    'collectionData.hasMore': true
                });
                this.loadMore({
                    isFirstPage: true
                });
            }
        },
        getListModel() {
            var { activeTab: t } = this;
            switch (t) {
                case l.collection:
                    return this.collectionlistModel || (this.collectionlistModel = new s());
                case l.history:
                    return this.historyListModel || (this.historyListModel = new i());
            }
        },
        E9: (0, e._)(function (t) {
            var { isFirstPage: a = false } = void 0 === t ? {} : t;
            var that = this;
            var {
                collectionData: { hasMore: s = true, listData: o }
            } = that;
            that.s({
                'collectionData.loading': true,
                'collectionData.hasMore': s || a
            });
            return (0, e.f)(
                that
                    .getListModel()
                    .getNextPage(that.Fa(a))
                    .catch(() => {
                        that.s({
                            'collectionData.loading': false,
                            'collectionData.hasMore': false
                        });
                    }),
                function (t) {
                    if (t && !t.abort) {
                        var { list: e = [], hasMore: s } = t;
                        that.s({
                            'collectionData.listData': a ? e : o.concat(e),
                            'collectionData.hasMore': !!s,
                            'collectionData.loading': false
                        });
                    }
                }
            );
        }),
        E_: (0, e._)(function (t) {
            var { isFirstPage: a = false } = void 0 === t ? {} : t;
            var that = this;
            var {
                dateMap: s,
                historyData: { hasMore: o, listData: l = [] }
            } = that;
            that.s({
                'historyData.loading': true,
                'historyData.hasMore': o || a
            });
            return (0, e.f)(
                that
                    .getListModel()
                    .getNextPage(that.Fa(a))
                    .catch(() => {
                        that.s({
                            'historyData.loading': false,
                            'historyData.hasMore': false
                        });
                    }),
                function (t) {
                    if (t && !t.abort) {
                        var { list: e = [], hasMore: o } = t;
                        var r = a ? {} : s;
                        e.forEach((t, e) => {
                            if (void 0 === r[t.logDateStr]) {
                                r[t.logDateStr] = l.length + e;
                            }
                        });
                        that.s({
                            dateMap: r,
                            'historyData.listData': a ? e : l.concat(e),
                            'historyData.hasMore': !!o,
                            'historyData.loading': false
                        });
                    }
                }
            );
        }),
        loadMore(t) {
            var { isFirstPage: e = false } = void 0 === t ? {} : t;
            var { activeTab: a } = this;
            var { loading: i = false } = this.getData();
            i ||
                (e && this.getListModel().reset(),
                a === l.history
                    ? this.E_({
                          isFirstPage: e
                      })
                    : this.E9({
                          isFirstPage: e
                      }));
        },
        getData() {
            var { activeTab: t, collectionData: e, historyData: a } = this;
            switch (t) {
                case l.collection:
                    return e;
                case l.history:
                    return a;
                default:
                    return {};
            }
        },
        Fa(t) {
            if (void 0 === t) {
                t = false;
            }
            var { activeTab: a } = this;
            var i = {};
            switch (a) {
                case l.collection:
                    var { searchValue: s = '' } = this.getData();
                    i = {
                        data: {
                            keyword: s,
                            referral: e.g9.collectionPage,
                            pageNumber: void 0
                        }
                    };
                    break;
                case l.history:
                    if (t) {
                        i = {
                            data: {
                                pageMark: void 0
                            }
                        };
                    }
            }
            return i;
        }
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.w_ {
    display: flex;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
}
.w_ .tab-item {
    flex: 1;
}
.w_ .a97 {
    color: #58595b;
    display: flex;
    flex-direction: column;
    font-size: 32rpx;
    height: 78rpx;
    justify-content: center;
    line-height: 64rpx;
    margin: 0 20rpx;
}
.w_ .a97::after {
    content: '';
    height: 4rpx;
    margin-top: 10rpx;
}
.w_ .a97.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.w_ .a97.lz::after {
    background-color: var(--theme-color-green, #07c160);
}
.dh8 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 24rpx;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 10;
}
.dh8 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.dh8 .z {
    display: flex;
}
.dh8 .z .btn {
    margin-left: 40rpx;
}
.dh8 .z .btn:first-child {
    margin-left: 0;
}
.dh8 .z .btn {
    color: #58595b;
    font-size: 28rpx;
    position: relative;
}
.dh8 .z .btn::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.dh9 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    padding: 24rpx 24rpx 16rpx;
}
.dh_ {
    display: flex;
}
.dh_ .r8 {
    flex-shrink: 0;
    padding: 54rpx 24rpx;
}
.dh_ .dh-.a9d {
    background-color: initial;
}
.dh_ .dia {
    flex-grow: 1;
}
.dh_ .dia .item {
    margin: 0 auto;
}
.dh_ .dib .item {
    margin: 0;
    width: 642rpx;
}
.dh_ + .dh_ {
    margin-top: 16rpx;
}
.dic.a9d {
    margin: 16rpx 24rpx;
}
.did {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 10;
}
.ha {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.ha .lj {
    color: #58595b;
    font-size: 28rpx;
}
.ha .lj text {
    color: #07c160;
}
.ha .btn {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 456rpx;
}
.ha .btn.b {
    opacity: 0.3;
}
</style>
