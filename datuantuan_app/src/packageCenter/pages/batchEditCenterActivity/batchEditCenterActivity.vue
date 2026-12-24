<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" :title="headerTitle"></el>
            <v class="search-view-container" :style="'top: ' + (kttHeader.navBarHeightRpx - 1) + 'rpx'" v-if="showCategory || groupFeedsFixedFilterVisible">
                <v class="t7" v-if="showCategory">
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
                <s reload @loadMore="loadRelease" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="isLoading" noMoreText="没有更多了" :rootMargin="200">
                    <v
                        @tap.native="handleClick($event, { no: item.collectionActivityNo, participateCount: item.participateCount })"
                        class="ack"
                        :data-no="item.collectionActivityNo"
                        :data-participate-count="item.participateCount"
                        v-for="(item, index) in releaseList"
                        :key="index"
                    >
                        <hz
                            isFeedsEditing
                            :activityNo="item.collectionActivityNo"
                            :data-item="item"
                            :index="index"
                            :isActive="activityNoListCacheMap[item.collectionActivityNo]"
                            :item="item"
                            :viewGroupbalance="viewGroupbalance"
                            :viewSupplyInfo="viewSupplyInfo"
                        ></hz>
                    </v>
                </s>
                <t deltaHeight="138"></t>
            </v>
            <v class="tt" v-else-if="isFinishLoading">
                <bw :hintText="searchValue ? '暂无搜索结果' : '暂无团购'"></bw>
            </v>
            <v class="cy5">
                <v class="cy6">
                    <v class="cy_" v-if="activityTabType === 5">
                        <text>已选</text>
                        <text class="a4t">{{ activityNoListCacheLength }}</text>
                        <text>个</text>
                    </v>
                    <v class="aru" v-else>
                        <m @onClick="BQ" :select="batchDeleteChecked"></m>
                        <v class="cy7">
                            <v @tap.native="showBatchDelete" class="cy8">选中前{{ curBatchDeleteAmount }}条</v>
                            <v class="cy9"></v>
                        </v>
                    </v>
                    <v class="cy-">
                        <v @tap.native="BR" :class="'lm ' + (activityNoListCacheLength ? '' : 'b')">隐藏({{ activityNoListCacheLength }})</v>
                        <v @tap.native="handleBatchDeleteGroup" :class="'lm czb ' + (activityNoListCacheLength ? '' : 'b') + ' ' + (activityTabType === 5 ? 'cza' : '')">
                            {{ activityTabType === 5 ? '永久删除' : '删除' }}({{ activityNoListCacheLength }})
                        </v>
                    </v>
                </v>
                <t></t>
            </v>
            <gw
                :activityCategory="activityCategory"
                :activityCategoryStatList="activityCategoryStatList"
                @close="b3"
                @handleSelectCate="vY"
                :showGroupCatePanel="showGroupCatePanel"
            ></gw>
            <p slow @close="hideBatchDelete" bodyClass="dbj" :show="batchDeleteVisible" title="请选择选中条数">
                <v class="czc" slot="body">
                    <v @tap.native="handleSelectBatchDeleteOption($event, { index })" class="czd" :data-index="index" v-for="(item, index) in BATCH_DELETE_CONF" :key="index">
                        <v class="cze">选中前{{ item }}条</v>

                        <m :select="curBatchDeleteAmount === item"></m>
                    </v>
                    <t></t>
                </v>
            </p>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../c');
var a = [20, 30, 50];
var s = a[a.length - 1];
var c = {
    url: '/api/ktt_group/activity/group/batch_delete',
    $c: true,
    $s: true
};
var h = {
    url: '/api/ktt_group/activity/group/batch_real_delete',
    $c: true,
    $s: true
};
var r = {
    url: '/api/ktt_group/activity/group/batch_hide',
    $c: true,
    $s: true
};
(0, e.f_)({
    pageProperties: i.a3,
    behaviors: [e.fT, e.cc],
    initProperties: {
        model: null,
        requestChannel: 1,
        batchSelectToken: 0
    },
    data: {
        headerTitle: '批量编辑',
        activityTabType: -1,
        openedActivityType: -122,
        openedActivityTabsConfigs: (0, e.dB)(e.fU),
        groupFeedsFixedFilterVisible: false,
        searchValue: '',
        releaseList: [],
        isLoading: true,
        isFinishLoading: false,
        hasMore: true,
        loadMoreError: false,
        activityNoListCacheMap: {},
        activityNoListCacheLength: 0,
        batchDeleteChecked: false,
        batchDeleteVisible: false,
        BATCH_DELETE_CONF: a,
        curBatchDeleteAmount: a[0]
    },
    methods: {
        onSign() {
            var { activity_tab_type: t, active_activity_tab_name: e } = this.$query;
            var i = Number(t);
            this.s({
                activityTabType: Number.isFinite(i) ? i : -1,
                headerTitle: e ? '批量编辑(' + e + ')' : '批量编辑'
            });
            this.updateAdminPermView();
            this.loadOwnerOpenedActivityType();
            this.getPersonData();
            this.initRelease();
        },
        updateAdminPermView() {
            this.s({
                viewGroupbalance: this.checkPerm('view_groupbalance', false),
                viewSupplyInfo: this.checkPerm('jump_supply_act_in_act', false)
            });
        },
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
        BO() {
            var { activityTabType: t, openedActivityType: i, activityCategory: a, searchValue: s } = this;
            var c = {
                query_type: t,
                keyword: s || '',
                activity_category: a >= 0 ? a : void 0,
                referral: e.g9.personalCenter
            };
            if (-122 !== i) {
                c.opened_activity_type = i;
            }
            return c;
        },
        getModel() {
            this.model || (this.model = new i.a4());
            return this.model;
        },
        initRelease() {
            this.getModel().reset();
            this.resetBatchSelect();
            this.s({
                releaseList: [],
                hasMore: true,
                isLoading: false,
                isFinishLoading: false
            });
            this.loadRelease();
        },
        loadRelease() {
            var { isLoading: t, hasMore: e } = this;
            if (!t && e) {
                this.s({
                    isLoading: true,
                    loadMoreError: false
                });
                return this.getModel()
                    .getNextPage({
                        data: this.BO()
                    })
                    .then((t) => {
                        var { originList: e = [], list: i = [], pageNumber: a, abort: s } = t;
                        if (!s) {
                            var c = 1 === a ? i : this.releaseList.concat(i);
                            this.s({
                                releaseList: c,
                                hasMore: e.length > 0,
                                isLoading: false,
                                isFinishLoading: true
                            });
                        }
                    })
                    .catch(() => {
                        this.s({
                            isLoading: false,
                            isFinishLoading: true,
                            loadMoreError: true
                        });
                        this.$showToast({
                            title: '网络异常，请稍后重试',
                            icon: 'none'
                        });
                    });
            }
        },
        BP: (0, e._)(function () {
            return (0, e.f)(
                (0, i.a5)({
                    data: t(
                        t({}, this.BO()),
                        {},
                        {
                            page_number: 1,
                            page_size: this.curBatchDeleteAmount
                        }
                    )
                }).catch(e.e),
                function (t) {
                    if (t) {
                        var { groupNoList: e = [] } = t.result || {};
                        return e.map((t) => t.activityNo || '');
                    }
                }
            );
        }),
        handleSearch(t) {
            var { value: i = '' } = (0, e.g)(t);
            this.s({
                searchValue: i
            });
            this.initRelease();
        },
        vY(t) {
            var { id: i, name: a } = (0, e.g)(t);
            this.s({
                categoryName: a,
                activityCategory: i
            });
            this.initRelease();
        },
        handleSwitchOpenedActivityTabs(i) {
            var { type: a } = (0, e.g)(i);
            var s = (this.openedActivityTabsConfigs || []).map((e) =>
                t(
                    t({}, e),
                    {},
                    {
                        isActive: e.type === a
                    }
                )
            );
            this.s({
                openedActivityTabsConfigs: s,
                openedActivityType: a
            });
            this.initRelease();
        },
        handleClick(t) {
            var { no: i, participateCount: a } = (0, e.g)(t);
            5 === this.activityTabType && +a
                ? this.$showToast({
                      title: '有订单的团购暂不支持永久删除'
                  })
                : this.handleSelectActivity({
                      activityNo: i
                  });
        },
        handleSelectActivity(t) {
            var { activityNo: e } = t;
            this.batchSelectToken++;
            var { activityNoListCacheMap: i = {}, activityNoListCacheLength: a = 0 } = this;
            if (i[e]) {
                delete i[e];
            } else {
                if (a >= 50) {
                    return void this.$showToast({
                        title: '单次最多可选50个团购'
                    });
                }
                i[e] = true;
            }
            this.s({
                batchDeleteChecked: false,
                activityNoListCacheMap: i,
                activityNoListCacheLength: Object.values(i).filter((t) => t).length
            });
        },
        handleResetActivityNoListCacheMap() {
            this.s({
                activityNoListCacheMap: {},
                activityNoListCacheLength: 0
            });
        },
        resetBatchSelect() {
            this.batchSelectToken++;
            this.handleResetActivityNoListCacheMap();
            this.s({
                batchDeleteChecked: false
            });
        },
        showBatchDelete() {
            this.s({
                batchDeleteVisible: true
            });
        },
        hideBatchDelete() {
            this.s({
                batchDeleteVisible: false
            });
        },
        handleSelectBatchDeleteOption(t) {
            var { index: i } = (0, e.g)(t);
            this.s({
                curBatchDeleteAmount: a[i]
            });
            this.checkBatchDelete({
                nextCheckStatus: true
            });
            setTimeout(() => {
                this.hideBatchDelete();
            }, 150);
        },
        BQ() {
            this.checkBatchDelete();
            this.batchDeleteChecked;
        },
        checkBatchDelete(t) {
            var { nextCheckStatus: e } = void 0 === t ? {} : t;
            var i = void 0 !== e ? e : !this.batchDeleteChecked;
            this.s({
                batchDeleteChecked: i
            });
            var a = ++this.batchSelectToken;
            i
                ? this.BP().then((t) => {
                      if (t && a === this.batchSelectToken && this.batchDeleteChecked) {
                          var e = {};
                          t.forEach((t) => {
                              e[t] = true;
                          });
                          this.s({
                              activityNoListCacheMap: e,
                              activityNoListCacheLength: t.length
                          });
                      }
                  })
                : this.resetBatchSelect();
        },
        BR: (0, e._)(function () {
            var that = this;
            var { activityNoListCacheMap: a = {}, activityNoListCacheLength: s = 0 } = that;
            if (s) {
                return (0, e.f)(
                    that.$showModal({
                        content: '确认隐藏已选中的团购活动？',
                        cancelText: '取消',
                        confirmText: '确定'
                    }),
                    function (s) {
                        var { confirm: c } = s;
                        if (c) {
                            var h = Object.entries(a)
                                .filter((t) => {
                                    var [, e] = t;
                                    return e;
                                })
                                .map((t) => {
                                    var [e] = t;
                                    return e;
                                });
                            return (0, e.f)(
                                that
                                    .$baseRequest(
                                        t(
                                            t({}, r),
                                            {},
                                            {
                                                data: {
                                                    activityNoList: h
                                                }
                                            }
                                        )
                                    )
                                    .catch(e.e),
                                function (t) {
                                    if ((0, e.k)(t, 'result.result')) {
                                        that.$showLoading();
                                        return (0, e.f)((0, e.cP)(1500), function () {
                                            that.$hideLoading();
                                            that.initRelease();
                                            that.$showToast({
                                                title: '隐藏成功'
                                            });
                                        });
                                    }
                                }
                            );
                        }
                    }
                );
            }
        }),
        handleBatchDeleteGroup: (0, e._)(function () {
            var i = false;
            var that = this;
            var { activityTabType: r, activityNoListCacheMap: o = {}, activityNoListCacheLength: n = 0 } = that;
            if (n) {
                var l = 5 === r;
                var d = l ? h : c;
                return (0, e.d)(
                    function () {
                        return l
                            ? n > 20
                                ? (that.$showToast({
                                      title: '单次最多永久删除20个团购，请修改后重试'
                                  }),
                                  void (i = true))
                                : (0, e.f)(
                                      that.$showModal({
                                          content: '永久删除后不可恢复，是否确定删除？',
                                          cancelText: '取消',
                                          confirmText: '确定'
                                      }),
                                      function (t) {
                                          var { confirm: e } = t;
                                          e || (i = true);
                                      }
                                  )
                            : n > s
                            ? (that.$showToast({
                                  title: '单次最多删除' + s + '个团购，请修改后重试'
                              }),
                              void (i = true))
                            : (0, e.f)(
                                  that.$showModal({
                                      content: '确定删除已选中的团购活动？',
                                      cancelText: '取消',
                                      confirmText: '确定'
                                  }),
                                  function (t) {
                                      var { confirm: e } = t;
                                      e || (i = true);
                                  }
                              );
                    },
                    function (s) {
                        if (i) {
                            return s;
                        }
                        var c = Object.entries(o)
                            .filter((t) => {
                                var [, e] = t;
                                return e;
                            })
                            .map((t) => {
                                var [e] = t;
                                return e;
                            });
                        return (0, e.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, d),
                                        {},
                                        {
                                            data: {
                                                activityNoList: c
                                            }
                                        }
                                    )
                                )
                                .catch(e.e),
                            function (t) {
                                if (t && true === t.result) {
                                    that.$showLoading();
                                    return (0, e.f)((0, e.cP)(1500), function () {
                                        that.$hideLoading();
                                        that.initRelease();
                                        that.$showToast({
                                            title: '删除成功'
                                        });
                                    });
                                }
                            }
                        );
                    }
                );
            }
        }),
        handleBack() {
            (0, e.dy)();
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
    overflow: hidden;
    text-align: end;
    text-overflow: ellipsis;
    white-space: nowrap;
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
    width: 702rpx;
}
.bah .ack,
.tt {
    position: relative;
}
.tt {
    border-radius: 16rpx;
    height: 826rpx;
    margin: 16rpx 24rpx 0;
}
.cy5,
.tt {
    background-color: #fff;
}
.cy5 {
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
    margin: 0 4rpx 0 16rpx;
}
.cy5 .cy6 .aru .cy7 .cy9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bc64.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    width: 28rpx;
}
.cy5 .cy6 .cy_ {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.cy5 .cy6 .cy_ .a4t {
    color: var(--theme-color-green, #07c160);
}
.cy5 .cy6 .cy- {
    align-items: center;
    display: flex;
}
.cy5 .cy6 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 196rpx;
}
.cy5 .cy6 .lm.cza {
    width: 390rpx !important;
}
.cy5 .cy6 .lm.b {
    opacity: 0.3;
}
.cy5 .cy6 .lm.czb {
    margin-left: 24rpx;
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
</style>
