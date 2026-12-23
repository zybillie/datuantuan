<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" title="回收站"></el>
            <v class="fo" :style="'top: ' + (kttHeader.navBarHeightRpx - 1) + 'rpx'">
                <v class="t7">
                    <cq
                        backStyle="background-color: rgba(0,0,0,0.03);"
                        @onSearch="handleSearch"
                        :externalClass="'cp3 ' + (canClearGroupRecycleBin ? (isFeedsEditing ? 'ad2' : 'auv') : '')"
                        placeholder="搜索团购标题"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="searchValue"
                    ></cq>
                    <block v-if="canClearGroupRecycleBin">
                        <v @tap.native="handleEnterFeedsEdit" class="dbe" v-if="!isFeedsEditing">
                            <v>编辑</v>
                            <v class="dbf"></v>
                        </v>
                        <v @tap.native="showOrderPanel" class="co6" v-else>
                            <v class="lj">{{ ORDER_OPTIONS_MAP[curOrderSubOption.parentType].name }}</v>
                            <v class="aic">
                                <v :class="'dbg ' + (curOrderSubOption.order === 'asc' ? 'lz' : '')"></v>
                                <v :class="'dbh ' + (curOrderSubOption.order === 'desc' ? 'lz' : '')"></v>
                            </v>
                        </v>
                    </block>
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
            <v class="bah">
                <s reload @loadMore="loadRelease" :hasMore="hasMore" :loading="isLoading" noMoreText="没有更多了" :rootMargin="200" v-if="releaseList.length">
                    <v
                        @tap.native="handleClick($event, { id: item.goodsInfo.goodsId, no: item.collectionActivityNo, participateCount: item.participateCount })"
                        class="ack"
                        :data-id="item.goodsInfo.goodsId"
                        :data-no="item.collectionActivityNo"
                        :data-participate-count="item.participateCount"
                        v-for="(item, index) in releaseList"
                        :key="index"
                    >
                        <hz
                            showRestore
                            :activityNo="item.collectionActivityNo"
                            @handleRestoreGroup="recoverActivity($event, { item })"
                            :data-item="item"
                            :index="index"
                            :isActive="activityNoListCacheMap[item.collectionActivityNo]"
                            :isFeedsEditing="isFeedsEditing"
                            :item="item"
                            :viewGroupbalance="viewGroupbalance"
                            :viewSupplyInfo="viewSupplyInfo"
                        ></hz>
                    </v>
                </s>
                <block v-else>
                    <v class="tt" v-if="isFinishLoading">
                        <bw :hintText="searchValue ? '暂无搜索结果' : '暂时还没有发布的团购'" type="goods"></bw>
                    </v>
                    <v class="acw" v-else>
                        <v class="acy"></v>
                        <v class="acy"></v>
                    </v>
                </block>
            </v>
            <t :deltaHeight="isFeedsEditing ? 140 : 0"></t>
            <v class="cy5" v-if="isFeedsEditing">
                <v class="cy6">
                    <v class="aru">
                        <v @tap.native="checkBatchDelete" :class="'dbi ' + (batchDeleteChecked ? 'b4-' : '')"></v>
                        <v class="cy7">
                            <v @tap.native="showBatchDelete" class="cy8">选中前{{ curBatchDeleteAmount }}条</v>
                            <v class="cy9"></v>
                        </v>
                    </v>
                    <v @tap.native="handleBatchDeleteGroup" :class="'lm ' + (activityNoListCacheLength ? '' : 'b')">
                        批量清空{{ activityNoListCacheLength ? '(' + activityNoListCacheLength + ')' : '' }}
                    </v>
                </v>
                <t></t>
            </v>
            <p slow @close="hideBatchDelete" bodyClass="dbj" :show="batchDeleteVisible" title="请选择选中条数">
                <v slot="body">
                    <scroll-view scrollY class="dbk">
                        <v @tap.native="handleSelectBatchDeleteOption($event, { index })" class="dbl" :data-index="index" v-for="(item, index) in BATCH_DELETE_CONF" :key="index">
                            <v class="dbm">选中前{{ item }}条</v>

                            <v :class="'r8 ' + (curBatchDeleteAmount === item ? 'b4-' : '')"></v>
                        </v>
                    </scroll-view>
                    <t></t>
                </v>
            </p>
            <p slow @close="hideOrderPanel" bodyClass="dbn" :show="orderPanelVisible" title="排序">
                <v slot="body">
                    <v class="dbo">
                        <v class="left">
                            <v
                                @tap.native="handleSelectOrderOption($event, { option: item })"
                                :class="'item ' + (tempOrderOption.type === item.type ? 'lz' : '')"
                                :data-option="item"
                                v-for="(item, index) in ORDER_OPTIONS"
                                :key="index"
                            >
                                {{ item.name }}
                            </v>
                        </v>
                        <v class="right">
                            <v
                                @tap.native="handleSelectOrderSubOption($event, { option: item })"
                                class="dbq"
                                :data-option="item"
                                v-for="(item, index) in ORDER_OPTIONS_MAP[tempOrderOption.type].subOptions"
                                :key="index"
                            >
                                <v class="dbm">{{ item.name }}</v>

                                <v :class="'r8 ' + (tempOrderSubOption.type === item.type ? 'b4-' : '')"></v>
                            </v>
                        </v>
                    </v>
                    <v class="dbp">
                        <v @tap.native="handleConfirmSelectOrder" :class="'btn ' + (!tempOrderSubOption ? 'b' : '')">确定</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <i customWXContentSlot overDialog wxModal id="wx_confirm_delete_modal">
                <v class="dbr">
                    <v class="dbs">确定清空已选中的团购活动？</v>
                    <v class="dbt">清空后将无法恢复，请谨慎操作！</v>
                </v>
            </i>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../c');
var a = require('../../$/a5');
var s = [20, 30, 50];
var r = s[s.length - 1];
var c = [
    {
        type: 1,
        name: '删除时间',
        subOptions: [
            {
                type: 8,
                name: '由近到远',
                order: 'desc'
            },
            {
                type: 9,
                name: '由远到近',
                order: 'asc'
            }
        ]
    },
    {
        type: 2,
        name: '创团时间',
        subOptions: [
            {
                type: 10,
                name: '由近到远',
                order: 'desc'
            },
            {
                type: 11,
                name: '由远到近',
                order: 'asc'
            }
        ]
    }
];
var n = {};
c.forEach((e) => {
    e.subOptions.forEach((t) => {
        t.parentType = e.type;
    });
    n[e.type] = e;
});
(0, a.p)({
    pageProperties: i.cD,
    mixins: [t.gf, t.h9],
    pageNumber: 1,
    currentProxyUserNo: '',
    data: {
        ActivityStatus: t.M,
        BATCH_DELETE_CONF: s,
        ORDER_OPTIONS: c,
        ORDER_OPTIONS_MAP: n,
        hasMore: true,
        openedActivityTabsConfigs: (0, t.dB)(t.fU),
        isFeedsEditing: false,
        batchDeleteChecked: false,
        batchDeleteVisible: false,
        groupFeedsFixedFilterVisible: false,
        activityNoListCacheMap: {},
        releaseList: [],
        isLoading: false,
        searchValue: '',
        openedActivityType: -122,
        curBatchDeleteAmount: s[0],
        groupNoList: [],
        activityNoListCacheLength: 0,
        orderPanelVisible: false,
        curOrderSubOption: c[0].subOptions[0],
        tempOrderOption: c[0],
        tempOrderSubOption: c[0].subOptions[0],
        canClearGroupRecycleBin: false
    },
    onLoad() {
        this.queryMyAdminPerm(false, this.updateAdminPermView);
        this.loadOwnerOpenedActivityType();
        this.loadRelease();
    },
    updateAdminPermView() {
        this.setData({
            viewGroupbalance: this.checkPerm('view_groupbalance', false),
            viewSupplyInfo: this.checkPerm('jump_supply_act_in_act', false),
            canClearGroupRecycleBin: this.checkPerm('clear_group_recycle_bin', false)
        });
    },
    loadOwnerOpenedActivityType: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            (0, t.gF)({
                data: {
                    queryOpenedTypeList: [-1, 3]
                }
            }).catch(t.e),
            function (t) {
                if (t && t.success) {
                    var { hadOpenedTypeList: i = [] } = t.result || {};
                    that.setData({
                        groupFeedsFixedFilterVisible: i.every((e) => e)
                    });
                }
            }
        );
    }),
    loadRelease: (0, t._)(function (a) {
        var { onlyActivityNo: s = false, needResetBatchSelect: r = false } = void 0 === a ? {} : a;
        var that = this;
        var {
            releaseList: n = [],
            hasMore: o,
            isLoading: h,
            searchValue: d,
            openedActivityType: l,
            curOrderSubOption: u,
            groupFeedsFixedFilterVisible: p,
            curBatchDeleteAmount: y
        } = that;
        if (r) {
            that.resetBatchSelect();
        }
        var v = s ? i.a5 : t.ga;
        if (!s) {
            if (!o || h) {
                return;
            }
            that.setData({
                isLoading: true,
                loadMoreError: false
            });
        }
        return (0, t.o)(
            function () {
                var i = {};
                if (p && -122 !== l) {
                    Object.assign(i, {
                        opened_activity_type: l
                    });
                }
                that.currentProxyUserNo = that.$getCurrentProxyUserNo();
                return (0, t.f)(
                    v({
                        data: e(
                            e(
                                {
                                    page_number: s ? 1 : that.pageNumber,
                                    page_size: s ? y : 10,
                                    sort_type: u.type,
                                    query_type: 5,
                                    keyword: d || ''
                                },
                                i
                            ),
                            {},
                            {
                                referral: t.g9.recycleBin,
                                need_comment_status: true
                            }
                        )
                    }),
                    function (e) {
                        if (s) {
                            var { groupNoList: i = [] } = e.result || {};
                            that.setData({
                                groupNoList: i.map((e) => e.activityNo)
                            });
                        } else {
                            var a = that.$getCurrentProxyUserNo();
                            if (that.currentProxyUserNo === a) {
                                var { total: r = 0, activityFeeds: o } = e.result || {};
                                var h = (o || []).map(t.fV) || [];
                                var d = {};
                                d.totalFeedsCount = r;
                                d.isFinishLoading = true;
                                d.hasMore = h.length > 0;
                                d.isLoading = false;
                                d.releaseList = 1 === that.pageNumber ? h : n.concat(h);
                                d.commentableIndex = d.releaseList.findIndex((e) => e.parentSupplyActivityNo && !e.commented);
                                if (h.length) {
                                    that.pageNumber++;
                                }
                                that.setData(d);
                            }
                        }
                    }
                );
            },
            function () {
                that.$showToast({
                    title: '网络异常，请稍后重试',
                    icon: 'none'
                });
                that.setData({
                    isLoading: false,
                    isFinishLoading: true
                });
            }
        );
    }),
    handleSwitchOpenedActivityTabs(e) {
        var { type: i } = (0, t.g)(e);
        var { openedActivityTabsConfigs: a = [] } = this;
        a.forEach((e) => {
            e.isActive = e.type === i;
        });
        var s = ((a || []).find((e) => e.isActive) || {}).type;
        this.setData({
            openedActivityTabsConfigs: a
        });
        this.onTabSelect({
            openedActivityType: s
        });
    },
    onTabSelect: (0, t._)(function (e) {
        var { openedActivityType: i } = e;
        var that = this;
        that.pageNumber = 1;
        that.setData(
            {
                hasMore: true,
                openedActivityType: i,
                releaseList: [],
                isFinishLoading: false
            },
            () => {
                that.loadRelease({
                    needResetBatchSelect: true
                });
            }
        );
        return (0, t.f)();
    }),
    handleSearch(e) {
        var { value: i } = (0, t.g)(e);
        this.setData({
            hasMore: true,
            searchValue: i
        });
        this.pageNumber = 1;
        this.loadRelease();
    },
    recoverActivity: (0, t._)(function (i) {
        var that = this;
        var { index: s } = (0, t.g)(i);
        var { releaseList: r = [] } = that;
        var { activityNo: c, title: n } = r[s];
        if (c) {
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, t.ha),
                            {},
                            {
                                data: {
                                    collection_activity_no: c
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    if (e && e.success) {
                        that.setData({
                            releaseList: (that.releaseList || []).filter((e) => e.activityNo !== c)
                        });
                        return (0, t.f)(
                            that.$showModal({
                                content: '团购“' + n + '”已恢复',
                                cancelText: '知道了',
                                confirmText: '去看看'
                            }),
                            function (e) {
                                var { confirm: i } = e;
                                if (i) {
                                    (0, t.O)({
                                        url: t.L.chainDetail,
                                        params: {
                                            collection_activity_no: c
                                        }
                                    });
                                }
                            }
                        );
                    }
                }
            );
        }
    }),
    handleClick(e) {
        var { id: i, no: a } = (0, t.g)(e);
        this.isFeedsEditing
            ? this.handleSelectActivity({
                  activityNo: a
              })
            : a &&
              (0, t.O)({
                  url: t.L.chainDetail,
                  params: {
                      collection_activity_no: a,
                      goods_id: i
                  },
                  events: {
                      acceptDataFromChainDetail: (e) => {
                          var { collectionActivityNo: i, status: a } = e;
                          var { releaseList: s } = this;
                          if (a !== t.M.DELETE && s.findIndex((e) => e.activityNo === i) > -1) {
                              this.setData({
                                  releaseList: s.filter((e) => e.activityNo !== i)
                              });
                          }
                      }
                  }
              });
    },
    handleBack() {
        this.isFeedsEditing ? this.handleExitFeedsEdit() : (0, t.dy)();
    },
    handleEnterFeedsEdit() {
        this.setData({
            isFeedsEditing: true
        });
    },
    handleExitFeedsEdit() {
        this.setData({
            isFeedsEditing: false,
            batchDeleteChecked: false
        });
        this.handleResetActivityNoListCacheMap();
        this.$showToast({
            title: '编辑完成'
        });
    },
    handleResetActivityNoListCacheMap() {
        this.setData({
            activityNoListCacheMap: {},
            activityNoListCacheLength: 0
        });
    },
    resetBatchSelect() {
        this.handleResetActivityNoListCacheMap();
        this.setData({
            batchDeleteChecked: false
        });
    },
    handleSelectActivity(e) {
        var { activityNo: t } = e;
        var { activityNoListCacheMap: i = {} } = this;
        i[t] ? delete i[t] : (i[t] = true);
        this.setData({
            batchDeleteChecked: false,
            activityNoListCacheMap: i,
            activityNoListCacheLength: Object.values(i).length
        });
    },
    showBatchDelete() {
        this.setData({
            batchDeleteVisible: true
        });
    },
    hideBatchDelete() {
        this.setData({
            batchDeleteVisible: false
        });
    },
    handleSelectBatchDeleteOption: (0, t._)(function (e) {
        var that = this;
        var { index: a } = (0, t.g)(e);
        that.setData({
            curBatchDeleteAmount: s[a]
        });
        that.checkBatchDelete({
            nextCheckStatus: true
        });
        setTimeout(() => {
            that.hideBatchDelete();
        }, 150);
        return (0, t.f)();
    }),
    checkBatchDelete(e) {
        var { nextCheckStatus: t } = void 0 === e ? {} : e;
        this.setData({
            batchDeleteChecked: void 0 !== t ? t : !this.batchDeleteChecked
        });
        this.batchDeleteChecked
            ? this.loadRelease({
                  onlyActivityNo: true
              }).then(() => {
                  var { groupNoList: e = [] } = this;
                  var t = {};
                  e.forEach((e) => {
                      t[e] = true;
                  });
                  this.setData({
                      activityNoListCacheMap: t,
                      activityNoListCacheLength: e.length
                  });
              })
            : this.resetBatchSelect();
    },
    showOrderPanel() {
        this.setData({
            orderPanelVisible: true
        });
    },
    hideOrderPanel() {
        this.setData({
            orderPanelVisible: false,
            tempOrderOption: n[this.curOrderSubOption.parentType],
            tempOrderSubOption: this.curOrderSubOption
        });
    },
    handleSelectOrderOption(e) {
        var { option: i } = (0, t.g)(e);
        this.setData({
            tempOrderOption: i,
            tempOrderSubOption: i.subOptions[0]
        });
    },
    handleSelectOrderSubOption(e) {
        var { option: i } = (0, t.g)(e);
        this.setData({
            tempOrderSubOption: i
        });
    },
    handleConfirmSelectOrder() {
        var { tempOrderSubOption: e } = this;
        if (e) {
            this.pageNumber = 1;
            this.setData({
                curOrderSubOption: e,
                hasMore: true
            });
            this.loadRelease();
            this.resetBatchSelect();
            this.hideOrderPanel();
        }
    },
    handleBatchDeleteGroup: (0, t._)(function () {
        var that = this;
        var { activityNoListCacheMap: i = {}, activityNoListCacheLength: a = 0 } = that;
        if (a) {
            if (!(a > r)) {
                return (0, t.f)(
                    that.$showModal({
                        id: 'wx_confirm_delete_modal',
                        cancelText: '取消',
                        confirmText: '确定清空'
                    }),
                    function (a) {
                        var { confirm: s } = a;
                        if (s) {
                            var r = Object.entries(i)
                                .filter((e) => {
                                    var [t, i] = e;
                                    return i;
                                })
                                .map((e) => {
                                    var [t] = e;
                                    return t;
                                });
                            return (0, t.f)(that.queryIfActivityHasOrder(r), function (i) {
                                var a = false;
                                return (0, t.d)(
                                    function () {
                                        if (i) {
                                            return (0, t.f)(
                                                that.$showModal({
                                                    content: '已选的团购中包含订单，是否确定清空？',
                                                    cancelText: '取消',
                                                    confirmText: '确定清空'
                                                }),
                                                function (e) {
                                                    var { confirm: t } = e;
                                                    t || (a = true);
                                                }
                                            );
                                        }
                                    },
                                    function (i) {
                                        return a
                                            ? i
                                            : (0, t.f)(
                                                  that
                                                      .$baseRequest({
                                                          url: '/api/ktt_group/activity/group/batch_real_delete_with_goods',
                                                          $c: true,
                                                          $s: true,
                                                          data: {
                                                              activityNoList: r
                                                          }
                                                      })
                                                      .catch(t.e),
                                                  function (i) {
                                                      if (i && true === i.result) {
                                                          that.handleResetActivityNoListCacheMap();
                                                          that.$showLoading();
                                                          return (0, t.f)((0, t.cP)(1500), function () {
                                                              that.$hideLoading();
                                                              that.setData({
                                                                  releaseList: (that.releaseList || []).filter((e) => !r.includes(e.activityNo))
                                                              });
                                                              that.pageNumber = 1;
                                                              that.loadRelease({
                                                                  needResetBatchSelect: true
                                                              });
                                                              that.setData({
                                                                  batchDeleteChecked: false
                                                              });
                                                              that.$showToast({
                                                                  title: '清空成功'
                                                              });
                                                          });
                                                      }
                                                  }
                                              );
                                    }
                                );
                            });
                        }
                    }
                );
            }
            that.$showToast({
                title: '单次最多删除' + r + '个团购，请修改后重试'
            });
        }
    }),
    queryIfActivityHasOrder: (0, t._)(function (e) {
        if (void 0 === e) {
            e = [];
        }
        if (e.length) {
            return (0, t.f)(
                this.$baseRequest({
                    url: '/api/ktt_group/activity_query/query_if_activity_has_order',
                    $c: true,
                    $s: true,
                    data: {
                        activityNoList: e
                    }
                }).catch(t.e),
                function (e) {
                    return !!(null == e ? void 0 : e.result);
                }
            );
        }
    })
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.fo {
    background-color: #fff;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 1;
}
.fo .t7 {
    align-items: center;
    display: flex;
    flex: none;
    padding: 16rpx 32rpx !important;
}
.fo .t7 .cp3 {
    margin: 0 auto !important;
}
.fo .t7 .cp3.auv {
    width: 570rpx;
}
.fo .t7 .cp3.ad2 {
    width: 514rpx;
}
.fo .t7 .dbe {
    align-items: center;
    color: #58595b;
    display: flex;
    flex: auto;
    font-size: 30rpx;
    justify-content: flex-end;
    line-height: 1;
    position: relative;
}
.fo .t7 .dbe::after {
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
.fo .t7 .dbe .dbf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9bcc.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.fo .t7 .co6 {
    align-items: center;
    display: flex;
    flex: auto;
    justify-content: flex-end;
    line-height: 1;
}
.fo .t7 .co6 .lj {
    color: #58595b;
    font-size: 28rpx;
}
.fo .t7 .co6 .aic {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-left: 8rpx;
}
.fo .t7 .co6 .aic .dbg {
    border-color: transparent transparent #ccc;
    border-style: solid;
    border-width: 0 7rpx 8rpx;
    height: 0;
    width: 0;
}
.fo .t7 .co6 .aic .dbg.lz {
    border-color: transparent transparent var(--theme-color-green, #07c160);
}
.fo .t7 .co6 .aic .dbh {
    border-color: #ccc transparent transparent;
    border-style: solid;
    border-width: 8rpx 7rpx 0;
    height: 0;
    margin-top: 4rpx;
    width: 0;
}
.fo .t7 .co6 .aic .dbh.lz {
    border-color: var(--theme-color-green, #07c160) transparent transparent;
}
.fo .cy3 {
    background-color: #fff;
    display: flex;
    flex-wrap: wrap;
    padding: 20rpx 24rpx;
}
.fo .cy3 .cy4 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    flex: 1;
    font-size: 26rpx;
    height: 58rpx;
    line-height: 58rpx;
    text-align: center;
}
.fo .cy3 .cy4.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.fo .cy3 .cy4:not(:nth-child(3n-2)) {
    margin-left: 18rpx;
}
.bah {
    display: flex;
    flex: auto;
    flex-direction: column;
    padding: 16rpx 24rpx;
}
.bah .ack {
    border-radius: 16rpx;
    overflow: hidden;
}
.bah .ack:not(:first-child) {
    margin-top: 16rpx;
}
.bah .tt {
    background-color: #fff;
    border-radius: 16rpx;
    flex: auto;
    margin-bottom: 24rpx;
    min-height: 826rpx;
    position: relative;
}
.bah .acw {
    background-color: initial;
    width: 100%;
}
.bah .acw .acy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/57cb.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100%;
    border-radius: 16rpx 16rpx 0 0;
    height: 860rpx;
    margin: auto;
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
.cy5 .cy6 .aru {
    align-items: center;
    display: flex;
}
.cy5 .cy6 .aru .dbi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/44cf.png.slim.png');
}
.cy5 .cy6 .aru .dbi,
.cy5 .cy6 .aru .dbi.b4- {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.cy5 .cy6 .aru .dbi.b4- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/25da.png.slim.png');
}
.cy5 .cy6 .aru .dbi {
    position: relative;
}
.cy5 .cy6 .aru .dbi::after {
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
.cy5 .cy6 .aru .cy7 {
    align-items: center;
    display: flex;
}
.cy5 .cy6 .aru .cy8 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin: 0 4rpx 0 16rpx;
}
.cy5 .cy6 .aru .cy9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bc64.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    width: 28rpx;
}
.cy5 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 390rpx;
}
.cy5 .lm.b {
    opacity: 0.3;
}
.dbj {
    background-color: #fff;
}
.dbk {
    max-height: 55vh;
}
.dbl {
    align-items: center;
    display: flex;
    justify-content: space-between;
    min-height: 112rpx;
    padding: 24rpx 32rpx;
}
.dbl:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.dbl .dbm {
    align-items: flex-end;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    line-height: 1;
}
.dbl .r8 {
    flex: none;
}
.dbl .r8.b4- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c948.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
.dbn {
    background-color: #fff;
}
.dbo {
    display: flex;
    max-height: 55vh;
}
.dbo .left {
    flex: none;
}
.dbo .left .item {
    align-items: center;
    background-color: #f4f4f4;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    height: 112rpx;
    justify-content: center;
    width: 184rpx;
}
.dbo .left .item.lz {
    background-color: #fff;
    border-left: 6rpx solid var(--theme-color-green, #07c160);
    color: #151516;
    font-weight: 700;
}
.dbo .right {
    flex: auto;
}
.dbp {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.dbp .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.dbp .btn.b {
    opacity: 0.3;
}
.dbq {
    align-items: center;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.dbq .dbm {
    align-items: flex-end;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
}
.dbq .r8 {
    flex: none;
}
.dbq .r8.b4- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fa49.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
.dbr {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.dbr .dbs {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.dbr .dbt {
    color: #ff6722;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
}
</style>
