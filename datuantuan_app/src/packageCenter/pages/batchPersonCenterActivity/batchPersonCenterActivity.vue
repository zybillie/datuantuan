<template>
    <view>
        <r style="display: contents">
            <el usePlace title="批量生成团购链接"></el>
            <v class="search-view-container" :style="'top: ' + (kttHeader.navBarHeightRpx - 1) + 'rpx'">
                <v class="t7">
                    <cq
                        backStyle="background-color: rgba(0,0,0,0.03);"
                        @onSearch="handleSearch"
                        externalClass="cp3"
                        placeholder="搜索"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="searchValue"
                    ></cq>
                    <v @tap.native="b3" class="a-4">
                        <v class="byv">{{ categoryName }}</v>
                        <v class="byw"></v>
                    </v>
                </v>
                <v class="cy3" v-if="groupFeedsFixedFilterVisible">
                    <v
                        @tap.native="handleSwitchOpenedActivityTabs($event, { type: item.type })"
                        :class="'cy4 ' + (item.isActive ? 'lz' : '')"
                        :data-type="item.type"
                        v-for="(item, index) in openedActivityTabsConfigs"
                        :key="index"
                    >
                        {{ item.name }}
                    </v>
                </v>
            </v>
            <v class="bah" v-if="releaseList.length || hasMore">
                <s @loadMore="loadActivityData" :hasMore="hasMore" :loading="isLoading" noMoreText="没有更多了" :rootMargin="200">
                    <v
                        @tap.native="handleSelectActivity($event, { activityNo: item.collectionActivityNo, item })"
                        class="ack"
                        :data-activity-no="item.collectionActivityNo"
                        :data-item="item"
                        v-for="(item, index) in releaseList"
                        :key="index"
                    >
                        <hz
                            isFeedsEditing
                            :activityNo="item.collectionActivityNo"
                            :index="index"
                            :isActive="selectedActivityNoMap[item.collectionActivityNo]"
                            :item="item"
                            :viewGroupbalance="viewGroupbalance"
                            :viewSupplyInfo="viewSupplyInfo"
                        ></hz>
                    </v>
                </s>
                <t deltaHeight="138"></t>
                <v class="cy5">
                    <v class="cy6">
                        <v @tap.native="BW" class="aru">
                            <m :select="isBatchSelect"></m>
                            <v class="cy7">
                                <v @tap.native.stop.prevent="BT" class="cy8">选中前{{ batchNum }}条</v>
                                <v class="cy9"></v>
                            </v>
                        </v>
                        <v @tap.native="BX" :class="'lm ' + (activityNoListCacheLength ? '' : 'b')">
                            生成链接{{ activityNoListCacheLength ? '(已选' + activityNoListCacheLength + ')' : '' }}
                        </v>
                    </v>
                    <t></t>
                </v>
            </v>
            <v class="tt" v-else-if="!isLoading">
                <bw :hintText="searchValue ? '暂无搜索结果' : '暂无团购'"></bw>
            </v>
            <gw
                :activityCategory="activityCategory"
                :activityCategoryStatList="activityCategoryStatList"
                @close="b3"
                @handleSelectCate="vY"
                :showGroupCatePanel="showGroupCatePanel"
            ></gw>
            <p slow @close="BT" bodyClass="dbj" :show="batchPanelVisible" title="请选择选中条数">
                <v class="czc" slot="body">
                    <v @tap.native="BV($event, { index })" class="czd" :data-index="index" v-for="(item, index) in BATCH_LIST" :key="index">
                        <v class="cze">选中前{{ item }}条</v>

                        <v :class="'r8 ' + (batchNum === item ? 'b4-' : '')"></v>
                    </v>
                    <t></t>
                </v>
            </p>
            <i9 :batchTracking="batchTracking" @close="Ai" :shortLinkList="shortLinkList" v-if="showLinkDialog"></i9>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../c');
var a = [10, 20, 30];
(0, e.f_)({
    pageProperties: i.a6,
    behaviors: [e.fT, e.cc],
    initProperties: {
        model: null
    },
    data: {
        ActivityStatus: e.M,
        openedActivityTabsConfigs: (0, e.dB)(e.fU),
        groupFeedsFixedFilterVisible: false,
        releaseList: [],
        isLoading: true,
        hasMore: false,
        openedActivityType: -122,
        searchValue: '',
        selectedActivityNoMap: {},
        activityNoListCacheLength: 0,
        BATCH_LIST: a,
        batchNum: a[0],
        batchPanelVisible: false,
        isBatchSelect: false,
        showLinkDialog: false,
        shortLinkList: [],
        batchTracking: {
            batchCopyEle: 9502801,
            copyBtn: 9502802
        }
    },
    methods: {
        onSign() {
            this.BS();
            this.getPersonData();
            this.loadOwnerOpenedActivityType();
            this.updateAdminPermView();
        },
        updateAdminPermView() {
            this.s({
                viewGroupbalance: this.checkPerm('view_groupbalance', false),
                viewSupplyInfo: this.checkPerm('jump_supply_act_in_act', false)
            });
        },
        BS() {
            this.getModel().reset();
            this.loadActivityData();
        },
        getModel() {
            this.model || (this.model = new i.a4());
            return this.model;
        },
        BO() {
            var { openedActivityType: t, searchValue: e, activityCategory: i } = this;
            var a = {
                query_type: -1,
                keyword: e || '',
                activity_category: i >= 0 ? i : void 0
            };
            if (this.groupFeedsFixedFilterVisible && -122 !== t) {
                Object.assign(a, {
                    opened_activity_type: t
                });
            }
            return a;
        },
        loadActivityData() {
            var t = this.getModel();
            this.s({
                isLoading: true
            });
            return t
                .getNextPage({
                    data: this.BO()
                })
                .then((t) => {
                    var { originList: e = [], list: i, pageNumber: a, abort: s } = t;
                    if (!s) {
                        var c = 1 === a ? i : this.releaseList.concat(i);
                        this.s({
                            hasMore: e.length > 0,
                            releaseList: c,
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
        loadOwnerOpenedActivityType: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                (0, e.gF)({
                    data: {
                        queryOpenedTypeList: [-1, 3]
                    }
                }).catch(e.e),
                function (e) {
                    if (e && e.success) {
                        var { hadOpenedTypeList: i = [] } = e.result || {};
                        that.s({
                            groupFeedsFixedFilterVisible: i.every((t) => t)
                        });
                    }
                }
            );
        }),
        getPersonData() {
            this.$baseRequest(t({}, e.fW))
                .then((t) => {
                    var { activityCategoryStatList: e, showCategory: i, onlyDefaultCategory: a } = (null == t ? void 0 : t.result) || {};
                    this.b2({
                        activityCategoryStatList: e || [],
                        showCategory: i || false,
                        onlyDefaultCategory: a || false
                    });
                })
                .catch(e.e);
        },
        handleSearch(t) {
            var { value: i = '' } = (0, e.g)(t);
            this.s({
                searchValue: i
            });
            this.BS();
        },
        handleSwitchOpenedActivityTabs(t) {
            var { type: i } = (0, e.g)(t);
            var { openedActivityTabsConfigs: a = [] } = this;
            a.forEach((t) => {
                t.isActive = t.type === i;
            });
            var s = ((a || []).find((t) => t.isActive) || {}).type;
            this.s({
                openedActivityTabsConfigs: a,
                openedActivityType: s
            });
            this.BS();
        },
        vY(t) {
            var { id: i, name: a } = (0, e.g)(t);
            this.s({
                categoryName: a,
                activityCategory: i,
                isLoading: true
            });
            this.BS();
        },
        handleSelectActivity(t) {
            var { item: i } = (0, e.g)(t);
            var { activityNo: a, title: s } = i;
            var { selectedActivityNoMap: c = {}, activityNoListCacheLength: r } = this;
            if (c[a]) {
                delete c[a];
            } else {
                if (r >= 30) {
                    return void this.$showToast({
                        title: '最多可选30个团购'
                    });
                }
                c[a] = {
                    title: s,
                    activityNo: a
                };
            }
            this.s({
                selectedActivityNoMap: c,
                activityNoListCacheLength: Object.keys(c).filter((t) => c[t]).length
            });
        },
        BT() {
            this.s({
                batchPanelVisible: !this.batchPanelVisible
            });
        },
        BU: (0, e._)(function () {
            var that = this;
            var { batchNum: s, releaseList: c } = that;
            var r = {};
            return (0, e.d)(
                function () {
                    if (!(c.length >= s)) {
                        return (0, e.f)(
                            (0, i.a5)({
                                data: t(
                                    t({}, that.BO()),
                                    {},
                                    {
                                        page_number: 1,
                                        page_size: s
                                    }
                                )
                            }).catch(e.e),
                            function (t) {
                                var { groupNoList: e = [] } = (null == t ? void 0 : t.result) || {};
                                (e || []).forEach((t) => {
                                    var { activityNo: e, title: i } = t;
                                    r[e] = {
                                        activityNo: e,
                                        title: i
                                    };
                                });
                            }
                        );
                    }
                    c.slice(0, s).forEach((t) => {
                        var { activityNo: e, title: i } = t;
                        r[e] = {
                            activityNo: e,
                            title: i
                        };
                    });
                },
                function () {
                    that.s({
                        selectedActivityNoMap: r,
                        activityNoListCacheLength: Object.keys(r).length
                    });
                }
            );
        }),
        BV(t) {
            var { index: i } = (0, e.g)(t);
            this.s({
                batchNum: a[i],
                batchPanelVisible: false,
                isBatchSelect: true
            });
            this.BU();
        },
        BW() {
            var { isBatchSelect: t } = this;
            t
                ? this.s({
                      isBatchSelect: false,
                      selectedActivityNoMap: {},
                      activityNoListCacheLength: 0
                  })
                : (this.s({
                      isBatchSelect: true
                  }),
                  this.BU());
        },
        BX: (0, e._)(function () {
            var that = this;
            that.$click({
                page_el_sn: 9502800
            });
            var { selectedActivityNoMap: a, activityNoListCacheLength: s } = that;
            if (s > 30) {
                that.$showToast({
                    title: '最多可选30个团购'
                });
            } else {
                if (s) {
                    var c = that.pageProperties.page_sn + '_batchShare_shortlink';
                    var r = Object.values(a).map((t) => {
                        var { activityNo: a, title: s } = t;
                        var { path: r } = e.gk.call(
                            that,
                            {},
                            {
                                shareinfo: {
                                    path: e.L.activity,
                                    params: {
                                        collection_activity_no: a,
                                        ref_share_channel: 'shortLink',
                                        _x_ref_share_src: c
                                    }
                                }
                            }
                        );
                        return {
                            page_url: r.substr(1),
                            page_title: s
                        };
                    });
                    that.$showLoading({
                        title: '链接生成中'
                    });
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/kttshare/mini/program/short_link/batch_gen',
                                $c: true,
                                data: {
                                    short_link_request_volist: r
                                }
                            })
                            .catch(e.e),
                        function (a) {
                            that.$hideLoading();
                            if (null == a ? void 0 : a.result) {
                                var { shortLinkResultVolist: s } = a.result;
                                that.s({
                                    shortLinkList: (s || []).map((i) =>
                                        t(
                                            t({}, i),
                                            {},
                                            {
                                                pageTitle: (0, e.eR)(i.pageTitle, 30)
                                            }
                                        )
                                    ),
                                    showLinkDialog: true,
                                    isBatchSelect: false,
                                    selectedActivityNoMap: {},
                                    activityNoListCacheLength: 0
                                });
                            }
                        }
                    );
                }
                that.$showToast({
                    title: '请选择团购'
                });
            }
        }),
        Ai() {
            this.s({
                showLinkDialog: false
            });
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
.search-view-container {
    background-color: #fff;
    left: 0;
    position: -webkit-sticky;
    position: sticky;
    z-index: 99;
}
.search-view-container .t7 {
    align-items: center;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.search-view-container .t7 .cp3 {
    margin: 0 auto !important;
    width: 496rpx;
}
.search-view-container .t7 .a-4 {
    align-items: center;
    display: flex;
}
.search-view-container .t7 .a-4 .byv {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    text-align: end;
    width: 156rpx;
}
.search-view-container .t7 .a-4 .byw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5d43.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.search-view-container .cy3 {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-wrap: wrap;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.search-view-container .cy3 .cy4 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 218rpx;
}
.search-view-container .cy3 .cy4.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.bah {
    padding-bottom: 24rpx;
}
.bah .ack {
    margin: 16rpx auto 0;
    position: relative;
    width: 702rpx;
}
.cy5 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 100;
}
.cy5 .cy6 {
    justify-content: space-between;
}
.cy5 .cy6,
.cy5 .cy6 .aru,
.cy5 .cy6 .aru .cy7 {
    align-items: center;
    display: flex;
}
.cy5 .cy6 .aru .cy7 .cy8 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin: 0 4rpx 0 12rpx;
}
.cy5 .cy6 .aru .cy7 .cy9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bc64.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    width: 28rpx;
}
.cy5 .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 390rpx;
}
.cy5 .lm.b {
    opacity: 0.3;
}
.czc {
    background: #fff;
}
.czc .czd {
    align-items: center;
    display: flex;
    justify-content: space-between;
    min-height: 112rpx;
    padding: 24rpx 32rpx;
}
.czc .czd:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.czc .czd .cze {
    align-items: flex-end;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    line-height: 1;
}
.czc .czd .r8 {
    flex: none;
}
.czc .czd .r8.b4- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c948.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
</style>
