<template>
    <view>
        <template name="acg-tips">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd">拼谷订单目前不支持退款，仅支持撤排，此处仅作展示</v>
                </v>
            </swiper-item>
        </template>
        <template name="batch-refund">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd">想要批量退款，请前往快团团电脑端操作</v>
                    <v @tap.native.stop.prevent="UG" class="btn">复制网址</v>
                </v>
            </swiper-item>
        </template>
        <template name="receive-order">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd">筛选签收订单，请前往快团团电脑端操作</v>
                    <v @tap.native.stop.prevent="UH" class="btn">复制网址</v>
                </v>
            </swiper-item>
        </template>
        <template name="apply-refund-limit-time">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd">
                        申请退款时限为“
                        <text>{{ refundSettingText }}</text>
                        ”
                    </v>
                    <v @tap.native.stop.prevent="UK" class="btn">去修改</v>
                </v>
            </swiper-item>
        </template>
        <template name="order-confirm-tips">
            <swiper-item @touchmove.stop.prevent="empty">
                <v class="t-">
                    <v class="dd">建议生成核销码后引导团员扫码核销</v>
                    <v @tap.native.stop.prevent="nE" class="btn">核销码</v>
                </v>
            </swiper-item>
        </template>
        <r style="display: contents">
            <el usePlace title="售后单"></el>
            <v @touchend.native="$onPageViewTouchEnd" class="gib" v-if="inited">
                <v class="t3" id="header-block" :style="headerBlockFixed ? 'position:fixed;top:' + kttHeader.navBarHeight + 'px;' : ''">
                    <v class="gic" v-if="!isAll && showCanRefundOption && subActivityType !== 9">
                        <v class="gts">是否允许用户申请退款</v>
                        <v @tap.native.stop.prevent="iu" class="gid">
                            <v class="refund-status">{{ REFUND_TEXT_MAP[refundType] }}</v>
                            <v class="aq2"></v>
                            <bq arrowClass="am8" @close="iv" popoverClass="gie" v-if="showCanRefundPopup">
                                <v class="gif">
                                    <v
                                        @tap.native.stop.prevent="iw($event, { option: item })"
                                        :class="'a6o ' + (item.type === refundType ? 'lz' : '')"
                                        :data-option="item"
                                        v-for="(item, index) in refundOptions"
                                        :key="index"
                                    >
                                        {{ item.text }}
                                    </v>
                                </v>
                            </bq>
                        </v>
                    </v>
                    <v class="t7">
                        <by
                            @onSearch="handleSearch"
                            inputClass="search-input"
                            placeholder="跟团号/手机号/微信名/姓名"
                            searchClass="gig"
                            :searchValue="searchValue"
                            :supportGoods="false"
                            :supportOrderSn="false"
                        ></by>
                    </v>
                    <pj
                        :applyTimeDescend="applyTimeDescend"
                        @changeTimeSort="changeTimeSort"
                        @onTabChange="handleTabChange"
                        :currentTab="currentTab"
                        :hadOpenAcgGroup="hadOpenAcgGroup"
                        :isAll="isAll"
                        :newTabList="newTabList"
                        :orderTabList="orderTabList"
                        :tabCountMap="tabCountMap"
                        :toRefundTotal="toRefundTotal"
                    ></pj>
                    <v class="gih" v-if="isAll && (currentTab.id === ORDER_TAB_MAP_NEW.TO_REFUND || currentTab.id === ORDER_TAB_MAP_NEW.ACG_TO_SCHEDULING)">
                        <v @tap.native="showActivityPanel" class="gii">
                            <v class="ek">
                                <text v-if="selectActivity.displayType === DISPLAY_TYPE.mall">(店铺)</text>
                                {{ selectActivity.activityTitle }}
                            </v>
                            <v class="aq2"></v>
                        </v>
                        <v @tap.native.stop.prevent="changeTimeSort" class="gij">
                            <v class="gik">申请时间</v>
                            <v :class="'dk8 ' + (applyTimeDescend ? 'c3z' : 'bsc')"></v>
                        </v>
                    </v>
                    <b1
                        @handleRemarkFilterChange="handleRemarkFilterChange"
                        @showActivityPanel="showActivityPanel"
                        @showTimePanel="showTimePanel"
                        :changeActivityPanelVisible="changeActivityPanelVisible"
                        :changeTimePanelVisible="changeTimePanelVisible"
                        :endDateStr="endDateStr"
                        :selectActivity="selectActivity"
                        :selectedRemarkFilter="selectedRemarkFilter"
                        :startDateStr="startDateStr"
                        :timeLabel="timeLabel"
                        v-if="isAll && currentTab.id !== ORDER_TAB_MAP_NEW.TO_REFUND && currentTab.id !== ORDER_TAB_MAP_NEW.ACG_TO_SCHEDULING"
                    ></b1>
                    <swiper
                        autoplay
                        circular
                        vertical
                        class="t_"
                        :duration="500"
                        :interval="5000"
                        v-if="util.tipList(currentTab, refundSettingText, isAll, hadOpenAcgGroup, subActivityType).length"
                    >
                        <!-- template没有找到这个wxml，已注释 -->
                        <!-- <template :is="item.name" :data="{refundSettingText:refundSettingText}" v-for="(item,index) in (util.tipList(currentTab,refundSettingText,isAll,hadOpenAcgGroup,subActivityType))" :key="index"></template> -->
                    </swiper>
                    <v></v>
                </v>
                <v class="t4" :style="'height: ' + headerBlockHeight + 'px'" v-if="headerBlockFixed">
                    <v :class="'t5 ' + (pullDownLoadingVisible ? '' : 't6')" v-if="!changeTimePanelVisible">
                        <v class="ly"></v>
                        <v class="ly"></v>
                        <v class="ly"></v>
                    </v>
                </v>
                <v class="list-container">
                    <s
                        @loadMore="loadListData"
                        :hasMore="hasMore"
                        :loading="isLoading"
                        noMoreBgColor="transparent"
                        noMoreText="没有更多了"
                        :rootMargin="1000"
                        v-if="listData.length > 0"
                    >
                        <block v-if="listTabId === ORDER_TAB_MAP_NEW.TO_REFUND || listTabId === ORDER_TAB_MAP_NEW.ACG_TO_SCHEDULING">
                            <v class="ack" v-for="(item, index) in listData" :key="index">
                                <tr
                                    @remove="UF"
                                    @updateListItem="updateListItem"
                                    @updateListItemWithData="updateListItemWithData"
                                    :index="index"
                                    :isAll="isAll"
                                    :isSiteCommission="isSiteCommission"
                                    :item="item"
                                ></tr>
                            </v>
                        </block>
                        <block v-else-if="isAll">
                            <b2
                                @updateListItem="updateListItem"
                                @updateListItemWithData="updateListItemWithData"
                                :ignoreEmoji="$gray.orderListIgnoreEmoji"
                                :index="index"
                                :item="item"
                                itemWrapClass="item-wrap"
                                v-for="(item, index) in listData"
                                :key="index"
                            ></b2>
                        </block>
                        <block v-else>
                            <ts
                                :activityNo="collectionActivityNo"
                                @updateListItem="updateListItem"
                                @updateListItemWithData="updateListItemWithData"
                                :ignoreEmoji="$gray.orderListIgnoreEmoji"
                                :index="index"
                                :isSiteCommission="isSiteCommission"
                                :item="item"
                                itemWrapClass="item-wrap"
                                v-for="(item, index) in listData"
                                :key="index"
                            ></ts>
                        </block>
                    </s>
                </v>
            </v>
            <v @touchend.native="$onPageViewTouchEnd" class="tt" v-if="firstLoaded && !listData.length">
                <bw hintText="暂无售后单" type="order"></bw>
            </v>
            <bx
                @changeActivity="handleChangeActivity($event, { tagId: 'activitySelectPanel' })"
                @close="closeActivityPanel($event, { tagId: 'activitySelectPanel' })"
                id="activitySelectPanel"
                :selectActivity="selectActivity"
                :show="changeActivityPanelVisible"
            ></bx>
            <b3
                @changeTime="handleChangeTime($event, { tagId: 'change-time-panel' })"
                @close="e8($event, { tagId: 'change-time-panel' })"
                id="change-time-panel"
                :show="changeTimePanelVisible"
            ></b3>
            <an id="_wxModal"></an>
            <c @close="closeGuideDialog" closeType="inner" v-if="showGuideDialog && refundSettingText">
                <v class="byi">
                    <v class="t">
                        <g src="https://promotion.pddpic.com/promo/ktt/wx/8985.png.slim.png"></g>
                        团员申请退款时限设置
                    </v>
                    <v class="dl">
                        当前团员申请退款时限为
                        <text>{{ refundSettingText }}</text>
                        ，可至【个人中心-设置-退款设置】进行修改
                    </v>
                    <g externalClass="e_" src="https://promotion.pddpic.com/promo/ktt/wx/4b39.png.slim.png"></g>
                    <v @tap.native="closeGuideDialog" class="kg">我知道了</v>
                    <v @tap.native="UJ" class="agb">去设置</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../c');
var r = require('../../$/kq');
var s = {
    url: '/api/ktt_order/business/search/search_all_order',
    $c: true,
    $s: true
};
var n = (e) => {
    var a;
    var r;
    var s;
    var n;
    var l;
    var { starInfo: o } = e || {};
    return t(
        t({}, e),
        {},
        {
            supplyAndPurchaseStatus: (0, i.jt)(e.supplierGoodsPurchaseStatus, null === (a = e.supplyChainInfo) || void 0 === a ? void 0 : a.replenishStatus),
            buyerMemo: (null === (r = null == e ? void 0 : e.remark) || void 0 === r ? void 0 : r.buyerMemo) || '',
            businessNote: (null === (s = null == e ? void 0 : e.remark) || void 0 === s ? void 0 : s.businessNote) || '',
            secretRemark: (null === (n = null == e ? void 0 : e.remark) || void 0 === n ? void 0 : n.secretRemark) || '',
            payTimeStr: e.payTime ? i.N.formatTime(+(null == e ? void 0 : e.payTime) / 1000, 'YYYY/M/d hh:mm:ss') : '',
            starInfo: (0, i.ju)(o),
            businessRemarkMediaList: (null === (l = null == e ? void 0 : e.remark) || void 0 === l ? void 0 : l.businessRemarkMediaList) || []
        }
    );
};
(0, i.f_)({
    pageProperties: a.C,
    behaviors: [a.E, i.cC, i.cc, i.Z],
    data: {
        inited: false,
        DISPLAY_TYPE: i.bG,
        isAll: false,
        collectionActivityNo: '',
        searchValue: '',
        keywordType: null,
        applyTimeDescend: false,
        selectActivity: i.cU,
        changeActivityPanelVisible: false,
        firstLoaded: false,
        listTabId: '',
        listData: [],
        isLoading: false,
        hasMore: false,
        currentTab: {},
        tabCountMap: {},
        ORDER_TAB_MAP_NEW: a.O,
        $gray: {
            orderListIgnoreEmoji: false
        },
        toRefundTotal: 0,
        selectedRemarkFilter: i.cI[0],
        isSiteCommission: false,
        showCanRefundOption: false,
        canRefund: true,
        headerBlockFixed: false,
        headerBlockHeight: 0,
        pullDownLoadingVisible: true,
        activityNo: '',
        subActivityType: 0,
        showGuideDialog: false,
        refundSettingText: '',
        hadOpenAcgGroup: false,
        newTabList: [],
        orderTabList: []
    },
    initProperties: {
        pageNumber: 1,
        listHelper: null,
        changeTimePanel: null
    },
    methods: {
        onSignIn: (0, i._)(function () {
            var that = this;
            var { activity_no: a, sub_activity_type: r } = that.$query;
            var s = !a;
            that.s(
                t(
                    {
                        inited: true,
                        subActivityType: Number(r),
                        isAll: s,
                        collectionActivityNo: a || ''
                    },
                    a
                        ? {
                              selectActivity: {
                                  fetchParams: {
                                      activityNo: a
                                  }
                              }
                          }
                        : {}
                )
            );
            that.changeTimePanel = that.zpSelectComponent('#change-time-panel') || null;
            that.$showLoading();
            return (0, i.d)(
                function () {
                    if (!s) {
                        that.queryActivityRole();
                        return (0, i.a8)(that.loadActivityData());
                    }
                    that.e6();
                },
                function () {
                    return (0, i.f)(Promise.all([that.UC(), that.UD()]), function () {
                        that.queryMyAdminPerm();
                        that.UI();
                        that.reloadList();
                    });
                }
            );
        }),
        UC: (0, i._)(function () {
            var that = this;
            var { collectionActivityNo: t, subActivityType: r } = that;
            var s = false;
            return (0, i.d)(
                function () {
                    if (!t) {
                        return (0, i.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/activity_user/query/opened_sub_activity',
                                    data: {
                                        query_had_acg_group: true
                                    }
                                })
                                .then((e) => !!(0, i.k)(e, 'result.had_open_acg_group'))
                                .catch(() => false)
                                .then((e) => e),
                            function (e) {
                                s = e;
                            }
                        );
                    }
                    s = 9 === r;
                },
                function () {
                    var t = (0, i.dB)(a.N);
                    var r = (0, i.dB)(a.T);
                    var n = a.J;
                    if (s) {
                        t = (0, i.dB)(a.K);
                        r = (0, i.dB)(a.L);
                        n = a.M;
                    }
                    that.s(
                        {
                            newTabList: [...t],
                            orderTabList: [...r],
                            currentTab: n,
                            hadOpenAcgGroup: s
                        },
                        () => {
                            that.ns();
                        }
                    );
                }
            );
        }),
        onPullDownRefresh: (0, i._)(function () {
            return (0, i.f)(this.reloadList(), function () {
                setTimeout(() => {
                    uni.stopPullDownRefresh();
                });
            });
        }),
        UD() {
            return (0, r.g)({
                data: {
                    settingGroup: 24
                },
                noErrorToast: true
            })
                .then((e) => {
                    var t = (0, i.k)(e, 'result.refundSetting.drawbackConstrain');
                    this.s(
                        {
                            refundSettingText: a.R[t] || ''
                        },
                        () => {
                            this.ns();
                        }
                    );
                })
                .catch(i.e);
        },
        reloadList: (0, i._)(function (e) {
            if (void 0 === e) {
                e = false;
            }
            var that = this;
            if (e) {
                i.w.pageScrollTo({
                    scrollTop: 0
                });
            }
            that.pageNumber = 1;
            if (e) {
                that.$showLoading();
            }
            return (0, i.f)(Promise.all([that.loadListData(), that.nF()]), function () {
                that.$hideLoading();
            });
        }),
        getListHelper(e, t) {
            if (void 0 === e) {
                e = false;
            }
            if (void 0 === t) {
                t = 'parentOrderSn';
            }
            (!e && this.listHelper) ||
                (this.listHelper = new i.ap({
                    uniqueKey: t
                }));
            return this.listHelper;
        },
        getListParams() {
            var { searchValue: e, keywordType: i, applyTimeDescend: a, selectActivity: r, currentTab: s } = this;
            return t(
                t(
                    {
                        keyWord: e,
                        keywordType: i,
                        applyTimeDescend: a
                    },
                    r.fetchParams
                ),
                s.fetchParams
            );
        },
        UE() {
            var e;
            var { isAll: i, isSiteCommission: a, searchValue: r, keywordType: s, selectedRemarkFilter: n, selectActivity: l = {}, currentTab: o } = this;
            return t(
                t(
                    t(
                        t(
                            {
                                keyWord: r,
                                keywordType: s
                            },
                            l.fetchParams
                        ),
                        n.fetchParams
                    ),
                    o.fetchParams || {}
                ),
                i
                    ? null === (e = this.e7) || void 0 === e
                        ? void 0
                        : e.call(this)
                    : {
                          commissionType: a ? 1 : 0
                      }
            );
        },
        loadListData: (0, i._)(function () {
            var e;
            var that = this;
            var { isLoading: l, isAll: o, currentTab: u } = that;
            var c = 1 === that.pageNumber;
            var d = u.id;
            if (!l) {
                that.s({
                    isLoading: true
                });
            }
            e = u.id === a.O.ACG_TO_SCHEDULING || u.subId === a.O.ACG_TO_SCHEDULING ? 2 : u.id !== a.O.TO_REFUND ? 1 : 2;
            return (0, i.d)(
                function () {
                    if (1 === e) {
                        var n = o ? s : a.H;
                        return (0, i.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, n),
                                        {},
                                        {
                                            data: t(
                                                {
                                                    pageSize: 10,
                                                    pageNumber: that.pageNumber++
                                                },
                                                that.UE()
                                            )
                                        }
                                    )
                                )
                                .catch(i.e),
                            function (e) {
                                var t = (0, i.k)(e, 'result.total') || 0;
                                var a = (0, i.k)(e, 'result.list') || [];
                                var s = that.getListHelper(c).formatListData(a).map(i.cM);
                                that.s({
                                    firstLoaded: true,
                                    listTabId: d,
                                    listData: (c ? [] : that.listData).concat(s),
                                    hasMore: a.length > 0,
                                    isLoading: false
                                });
                                if (c) {
                                    that.updateTabCount(t);
                                }
                            }
                        );
                    }
                },
                function () {
                    return (0, i.D)(function () {
                        if (2 === e) {
                            var s = o ? i.cT : a.q;
                            return (0, i.f)(
                                that
                                    .$baseRequest(
                                        t(
                                            t({}, s),
                                            {},
                                            {
                                                data: t(
                                                    {
                                                        pageSize: 10,
                                                        pageNumber: that.pageNumber++
                                                    },
                                                    that.getListParams()
                                                )
                                            }
                                        )
                                    )
                                    .catch(i.e),
                                function (e) {
                                    var t = (0, i.k)(e, 'result.total') || 0;
                                    var a = (0, i.k)(e, 'result.list') || [];
                                    var s = that.getListHelper(c, 'afterSalesBizSn').formatListData(a).map(n);
                                    that.s({
                                        firstLoaded: true,
                                        listTabId: d,
                                        listData: (c ? [] : that.listData).concat(s),
                                        hasMore: a.length > 0,
                                        isLoading: false
                                    });
                                    if (c) {
                                        that.updateTabCount(t);
                                    }
                                }
                            );
                        }
                    });
                }
            );
        }),
        updateListItemWithData(a) {
            var { index: r, updateInfo: s } = (0, i.g)(a);
            var n = this.listData[r];
            if (n) {
                this.s(e({}, 'listData[' + r + ']', t(t({}, n), s)));
            }
        },
        nF: (0, i._)(function () {
            var that = this;
            var { activityNo: r, selectActivity: s } = that;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, r ? a.q : i.cT),
                            {},
                            {
                                noErrorToast: true,
                                data: t(
                                    {
                                        pageSize: 1,
                                        pageNumber: 1,
                                        onlyRedDot: true,
                                        queryRole: 4,
                                        applyTimeDescend: false
                                    },
                                    s.fetchParams
                                )
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    if (t && t.result) {
                        that.s({
                            toRefundTotal: t.result.total || 0
                        });
                    }
                }
            );
        }),
        updateTabCount(e) {
            var t;
            var { currentTab: i, tabCountMap: a } = this;
            a[i.subId || i.id] = (t = e) > 0 ? t : '';
            this.s({
                tabCountMap: a
            });
        },
        handleSearch(e) {
            var { value: t, type: a } = (0, i.g)(e);
            this.s({
                keywordType: a,
                searchValue: t
            });
            this.reloadList(true);
        },
        handleTabChange(e) {
            var that = this;
            var { tab: a } = (0, i.g)(e);
            this.s(
                {
                    currentTab: a,
                    pullDownLoadingVisible: false
                },
                (0, i._)(function () {
                    return (0, i.f)(that.ns(), function () {
                        that.s({
                            pullDownLoadingVisible: true
                        });
                    });
                })
            );
            this.reloadList(true);
        },
        changeTimeSort() {
            var { applyTimeDescend: e } = this;
            this.s({
                applyTimeDescend: !e
            });
            this.reloadList(true);
        },
        showActivityPanel() {
            this.s({
                changeActivityPanelVisible: true
            });
        },
        handleChangeActivity(e) {
            var { activity: t } = (0, i.g)(e);
            this.s({
                selectActivity: t
            });
            this.reloadList(true);
        },
        closeActivityPanel() {
            this.s({
                changeActivityPanelVisible: false
            });
        },
        UF(e) {
            var { item: t } = (0, i.g)(e);
            var { listData: a } = this;
            var r = a.filter((e) => e.afterSalesBizSn !== t.afterSalesBizSn);
            this.s({
                listData: r
            });
        },
        fetchSingleOrderItem: (0, i._)(function (e) {
            var that = this;
            var { parentOrderSn: s } = e;
            var { isAll: l, collectionActivityNo: o, isSiteCommission: u, currentTab: c } = that;
            return c.id !== a.O.TO_REFUND
                ? l
                    ? (0, i.f)(
                          that
                              .$baseRequest(
                                  t(
                                      t({}, a.F),
                                      {},
                                      {
                                          data: {
                                              parentOrderSn: s
                                          }
                                      }
                                  )
                              )
                              .catch(i.e),
                          function (e) {
                              if (e && e.result) {
                                  return (0, i.cM)(e.result);
                              }
                          }
                      )
                    : (0, i.f)(
                          that
                              .$baseRequest(
                                  t(
                                      t({}, a.H),
                                      {},
                                      {
                                          data: {
                                              activityNo: o,
                                              pageNumber: 1,
                                              pageSize: 1,
                                              parentOrderSn: s,
                                              commissionType: u ? 1 : 0
                                          }
                                      }
                                  )
                              )
                              .catch(i.e),
                          function (e) {
                              if (e && e.result && e.result.list && e.result.list.length > 0) {
                                  return (0, i.cM)(e.result.list[0]);
                              }
                          }
                      )
                : (function () {
                      if (e.afterSalesBizSn) {
                          var u = i.cT;
                          var c = {
                              pageSize: 1,
                              pageNumber: 1,
                              parentOrderSn: s
                          };
                          l || ((u = a.q), (c.activityNo = o));
                          return (0, i.f)(
                              that
                                  .$baseRequest(
                                      t(
                                          t({}, u),
                                          {},
                                          {
                                              data: c
                                          }
                                      )
                                  )
                                  .catch(i.e),
                              function (e) {
                                  if (e && e.result && e.result.list && e.result.list.length > 0) {
                                      return n(e.result.list[0]);
                                  }
                              }
                          );
                      }
                  })();
        }),
        updateListItem: (0, i._)(function (e) {
            var that = this;
            var { index: r } = (0, i.g)(e);
            var { listData: s, listTabId: n } = that;
            var l = s[r];
            if (l) {
                return (0, i.f)(that.fetchSingleOrderItem(l).catch(i.e), function (e) {
                    if (e && n === that.listTabId) {
                        var i = that.listData.map((i) => (i.parentOrderSn === l.parentOrderSn ? t(t({}, i), e || {}) : i));
                        that.s({
                            listData: i
                        });
                    }
                });
            }
        }),
        handleChangeTime(e) {
            var t;
            null === (t = this.onTimeChange) || void 0 === t || t.call(this, e);
            this.reloadList(true);
        },
        handleRemarkFilterChange(e) {
            var { item: t } = (0, i.g)(e);
            if (t.title !== this.selectedRemarkFilter.title) {
                this.s({
                    selectedRemarkFilter: t
                });
                this.reloadList(true);
            }
        },
        queryActivityRole: (0, i._)(function () {
            var that = this;
            var { collectionActivityNo: t } = that;
            if (t) {
                return (0, i.f)(
                    (0, a.I)({
                        data: {
                            collectionActivityNo: t
                        }
                    }).catch(i.e),
                    function (t) {
                        var i = {
                            canAfterSales: true
                        };
                        if ((t = t || {}).isSelfSiteManager) {
                            i.isSiteCommission = true;
                            i.canAfterSales = false;
                        }
                        if (t.isSharedOrganizer) {
                            i.isShareHelpSell = true;
                            i.canAfterSales = false;
                        }
                        that.s(i);
                    }
                );
            }
        }),
        loadActivityData: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, i.jv),
                            {},
                            {
                                data: {
                                    collectionActivityNo: that.collectionActivityNo
                                }
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    if (t && t.result) {
                        var { refundType: a, activityType: r } = t.result;
                        return (0, i.D)(function () {
                            if (r !== i.cm.DISTRIBUTION_HELPER) {
                                return (0, i.a8)(
                                    that.$setDataAsync({
                                        showCanRefundOption: true,
                                        refundType: a
                                    })
                                );
                            }
                        });
                    }
                }
            );
        }),
        UG() {
            (0, i.P)({
                data: 'https://ktt.pinduoduo.com/orders/batch_refund'
            });
        },
        UH() {
            (0, i.P)({
                data: 'https://ktt.pinduoduo.com/orders/package_center#2'
            });
        },
        onPageScroll(e) {
            var t;
            var { scrollTop: i } = e;
            if (null === (t = this.$appData) || void 0 === t ? void 0 : t.isIOS) {
                var a = i <= 1;
                if (a !== this.headerBlockFixed && this.headerBlockHeight) {
                    this.s({
                        headerBlockFixed: a
                    });
                }
            }
        },
        ns() {
            return new Promise((e) => {
                var t = uni.createSelectorQuery().in(this);
                t.select('#header-block').boundingClientRect();
                t.selectViewport().scrollOffset();
                t.exec((t) => {
                    var i;
                    var a;
                    var r;
                    var s;
                    if (null === (i = null == t ? void 0 : t[0]) || void 0 === i ? void 0 : i.height) {
                        var n = null === (a = null == t ? void 0 : t[0]) || void 0 === a ? void 0 : a.height;
                        var l =
                            (null === (r = this.$appData) || void 0 === r ? void 0 : r.isIOS) &&
                            (null === (s = null == t ? void 0 : t[1]) || void 0 === s ? void 0 : s.scrollTop) <= 0;
                        (n === this.headerBlockHeight && l === this.headerBlockFixed) ||
                            this.s({
                                headerBlockHeight: n,
                                headerBlockFixed: l
                            });
                    }
                    e({});
                });
            });
        },
        UI() {
            var e = i.w.getStorageSync('146');
            this.s({
                showGuideDialog: !e
            });
        },
        closeGuideDialog() {
            this.s({
                showGuideDialog: false
            });
            i.w.setStorageSync('146', true);
        },
        UJ() {
            this.closeGuideDialog();
            (0, i.O)({
                url: i.L.settingPage,
                params: {
                    show_refund_set: 1
                }
            });
        },
        UK() {
            this.$addNextShowCallback(() => {
                this.UD();
            });
            (0, i.O)({
                url: i.L.settingPage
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
@keyframes dotLoading {
    0% {
        background-color: #7b7b7b;
    }
    25% {
        background-color: #a9a9a9;
    }
    75% {
        background-color: #d0d0d0;
    }
    100% {
        background-color: #7b7b7b;
    }
}
.gib .t3 {
    display: initial;
    width: 100%;
    z-index: 20;
}
.gib .t4 {
    position: relative;
    width: 100%;
    z-index: 0;
}
.gib .t4 .t5 {
    align-items: center;
    bottom: 40rpx;
    display: flex;
    left: 50%;
    opacity: 1;
    position: absolute;
    transform: translateX(-50%);
}
.gib .t4 .t5.t6 {
    opacity: 0;
}
.gib .t4 .t5 .ly {
    border-radius: 50%;
    height: 14rpx;
    width: 14rpx;
}
.gib .t4 .t5 .ly:nth-child(1) {
    animation: dotLoading 1s 0s infinite;
}
.gib .t4 .t5 .ly:nth-child(2) {
    animation: dotLoading 1s 0.25s infinite;
}
.gib .t4 .t5 .ly:nth-child(3) {
    animation: dotLoading 1s 0.5s infinite;
}
.gib .t4 .t5 .ly:not(:last-child) {
    margin-right: 12rpx;
}
.gib .gic {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 28rpx;
    height: 92rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    z-index: 30;
}
.gib .gic,
.gib .gic .gid {
    align-items: center;
    display: flex;
}
.gib .gic .gid {
    height: 100%;
    position: relative;
}
.gib .gic .gid .aq2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6df0.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.gib .gic .gid .gie {
    box-shadow: 0 0 16rpx 0 rgba(0, 0, 0, 0.2);
    position: absolute;
    right: 0;
    top: 80rpx;
    transform: translateX(0);
    z-index: 30;
}
.gib .gic .gid .am8 {
    right: 8rpx !important;
    top: -8rpx;
    z-index: -1;
}
.gib .gic .gid .gif {
    background-color: #fff;
    border-radius: 8rpx;
    padding: 0 24rpx;
}
.gib .gic .gid .gif .a6o {
    font-size: 28rpx;
    line-height: 1;
    padding: 30rpx 0;
    text-align: center;
    white-space: nowrap;
}
.gib .gic .gid .gif .a6o:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.gib .gic .gid .gif .a6o.lz {
    color: var(--theme-color-green, #07c160);
}
.gib .t7 {
    background: #fff;
}
.gib .gig {
    padding: 16rpx 32rpx !important;
}
.gib .gig,
.gib .gih {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.gib .gih {
    background-color: #fff;
    display: flex;
    height: 80rpx;
    width: 100%;
}
.gib .gih .gii {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: flex-start;
    overflow: hidden;
    padding: 0 32rpx;
    width: 50%;
}
.gib .gih .gii .ek {
    color: #58595b;
    font-size: 28rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gib .gih .gii .aq2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/55bf.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 8rpx;
    margin-left: 8rpx;
    width: 14rpx;
}
.gib .gih .gij {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: flex-end;
    padding: 0 32rpx;
    width: 50%;
}
.gib .gih .gij .gik {
    color: #58595b;
    font-size: 28rpx;
}
.gib .gih .gij .dk8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8046.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 8rpx;
    width: 14rpx;
}
.gib .gih .gij .dk8.c3z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9c89.png.slim.png');
}
.gib .gih .gij .dk8.bsc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fb4a.png.slim.png');
}
.gib .t- {
    align-items: center;
    background-color: #fff9e4;
    display: flex;
    justify-content: space-between;
    min-height: 70rpx;
    padding: 14rpx 24rpx;
}
.gib .t- .dd {
    line-height: 34rpx;
}
.gib .t- .btn,
.gib .t- .dd {
    color: #58595b;
    font-size: 26rpx;
}
.gib .t- .btn {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    line-height: 1;
    padding: 8rpx 12rpx;
}
.gib .list-container {
    overflow: hidden;
    width: 100vw;
}
.gib .list-container .ack {
    border-radius: 16rpx;
    margin: 16rpx 24rpx 0;
}
.gib .list-container .item-wrap {
    border-radius: 16rpx;
    margin: 16rpx auto 0;
    width: calc(100vw - 48rpx) !important;
}
.byi {
    background: #fff;
    border-radius: 16rpx;
    flex-direction: column;
    padding: 40rpx 0;
    width: 580rpx;
}
.byi,
.byi .t {
    align-items: center;
    display: flex;
}
.byi .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 1;
}
.byi .t image {
    height: 46rpx;
    margin-right: 4rpx;
    width: 46rpx;
}
.byi .dl {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
    width: 500rpx;
}
.byi .dl text {
    color: var(--theme-color-green, #07c160);
}
.byi .e_ {
    height: 334rpx;
    margin-top: 32rpx;
    width: 520rpx;
}
.byi .kg {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 38rpx;
    width: 500rpx;
}
.byi .agb {
    color: var(--theme-color-green, #07c160);
    font-size: 32rpx;
    line-height: 42rpx;
    margin-top: 32rpx;
    padding: 0 80rpx;
}
.t_ {
    height: 70rpx;
    width: 100%;
}
</style>
