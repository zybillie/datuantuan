<template>
    <view>
        <r style="display: contents">
            <v @touchend.native="$onPageViewTouchEnd" class="gsk">
                <el usePlace title="订单管理"></el>
                <block v-if="ready && orderMgrPerm">
                    <v @tap.native="navToVirtualNotice" class="f30">
                        <v class="bu1">
                            <h5 isActive content="通知：用户真实手机号将改为“中间4位数字打码”的形式，同时新增“虚拟手机号”" fontSize="26" maxWidth="634"></h5>
                        </v>
                        <v class="f31">查看</v>
                    </v>
                    <v class="be0">
                        <cs :collectionActivityNo="collectionActivityNo" :publicNumber="ACTION_PROP.ORDER_MANAGE" :trackingData="trackingData.subscribe"></cs>
                    </v>
                    <v @tap.native="goToActivity" class="gsm" v-if="showCollectionTitle && groupBaseInfo.title">
                        <text>{{ groupBaseInfo.title }}</text>
                        <v class="ev" v-if="!shieldGoToActivity"></v>
                    </v>
                    <v class="gso" v-if="supplyInfo && viewSupplyInfo">
                        <v @tap.native="handleToSupplyComments" class="gsp">
                            <v class="gsq">
                                <j externalClass="a_9" :src="supplyInfo.supplyAvatar"></j>
                                <text class="j2">{{ supplyInfo.supplyUserName }}</text>
                                <text class="dl">(供货团长)</text>
                            </v>
                            <v class="gsr" v-if="supplyCommentsInfo && supplyCommentsInfo.showScoreEntry !== SUPPLY_COMMENTS_STATUS.HIDE">
                                <e @onImpr="handleSupplyCommentsEntryImpr"></e>
                                <v :class="'c1d __' + supplyCommentsInfo.animation">{{ supplyCommentsInfo.entryText }}</v>
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="supply-comments-wrap" v-if="supplyCommentsInfo.showScoreCard">
                            <e @onImpr="handleSupplyCommentsBlockImpr"></e>
                            <uv
                                @onChangeScore="handleSupplyCommentsChangeScore"
                                @onRefresh="handleSupplyCommentsRefresh"
                                :commentsCount="supplyCommentsInfo.scoreNum"
                                :groupBaseInfo="groupBaseInfo"
                                :trackingData="trackingData.supplyComments"
                            ></uv>
                        </v>
                    </v>
                    <v class="fwn" v-if="isDistributionActivity || canShowExpressSelector">
                        <v @tap.native="openChangeOrderMask" class="tab-item" v-if="isDistributionActivity">
                            <v class="btd">{{ selectActivity.label || '全部团长订单' }}</v>
                            <v class="duq"></v>
                        </v>
                        <v @tap.native="openExpressSelector" class="tab-item" v-if="canShowExpressSelector">
                            <v class="btd">{{ selectExpress.displayName }}</v>
                            <v class="duq"></v>
                        </v>
                    </v>
                    <v class="gs1" v-if="commissionTabs && commissionTabs.length > 1">
                        <v
                            @tap.native="handleClickCommissionType($event, { tab: item })"
                            :class="'fl1 ' + (commissionTabs.length > 1 && selectCommissionType === item.type ? 'gs2' : '')"
                            :data-tab="item"
                            v-for="(item, index) in commissionTabs"
                            :key="index"
                        >
                            <v class="dl6">{{ item.name }}</v>

                            <v class="gs3" v-if="commissionTabs.length > 1 && selectCommissionType === item.type"></v>
                        </v>
                    </v>
                    <v class="site-commission-mention-address-tab fwn" v-if="isSiteCommission">
                        <v @tap.native="openChangeCommissionSiteDrawer" class="gsn">
                            <v class="btd">{{ selectExpress.siteName }}</v>
                            <v class="duq"></v>
                        </v>
                    </v>
                    <v class="gss" v-if="!isWheelActivity">
                        <v class="gst">
                            <v @tap.native="handleTapOrderSum" class="order-sum">
                                <v class="order-sum-value gsu">{{ viewGroupbalance ? orderCountWithoutCancel : '*' }}</v>
                                <v class="order-sum-text gsv">
                                    有效订单
                                    <v class="azm"></v>
                                </v>
                            </v>
                            <v @tap.native="handleTapOrderMoney" class="gsw">
                                <v class="order-money-value gsu">
                                    <block v-if="viewGroupbalance">
                                        <text>￥</text>
                                        {{ totalAmount }}
                                    </block>
                                    <block v-else>*</block>
                                </v>
                                <v class="order-money-text gsv">
                                    订单总金额
                                    <v class="azm"></v>
                                </v>
                                <v class="ad7" v-if="subsidyNumber > 0 && !selectExpress.siteNo && !selectExpress.expressType && !selectActivity.helpSellUserNo"></v>
                            </v>
                            <v @tap.native="handleOrderRefund" class="order-refund">
                                <v class="order-refund-value gsu">
                                    <block v-if="viewGroupbalance">
                                        <text>¥</text>
                                        {{ orderRefundAmt }}
                                    </block>
                                    <block v-else>*</block>
                                </v>
                                <v class="order-refund-text gsv">
                                    <block v-if="groupBaseInfo.subActivityType === 9">取消金额</block>
                                    <block v-else>退款金额</block>
                                    <v class="azm"></v>
                                </v>
                            </v>
                        </v>
                        <v class="gsx" v-if="subsidyNumber > 0 && !selectExpress.siteNo && !selectExpress.expressType && !selectActivity.helpSellUserNo">
                            <text>
                                含平台补贴金额
                                <text class="gsy">{{ subsidyNumber }}元</text>
                            </text>
                            <text v-if="couponCount">（共使用{{ couponCount }}个红包）</text>
                        </v>
                    </v>
                    <v class="gs4" v-if="collectionActivityNo && !isLocalLife && groupBaseInfo.subActivityType !== 9">
                        <ur
                            :activityNo="collectionActivityNo"
                            @confirm="handleGoodsSelector($event, { tagId: 'goodsSelectorComp' })"
                            id="goodsSelectorComp"
                            :isShareHelpSell="isShareHelpSell"
                            :isSiteCommission="isSiteCommission"
                            :selectActivity="selectActivity"
                            :selectExpress="selectExpress"
                            :trackingData="trackingData.goodsSelector"
                        ></ur>
                    </v>
                    <v class="gsz">
                        <by @onSearch="handleSearch" inputClass="search-input" searchAreaClass="epl" searchClass="t8" :searchValue="searchValue">
                            <v @tap.native="openRemarkPopover" class="gs0">
                                <v class="btd">{{ selectedRemarkFilter.title }}</v>
                                <v :class="'bte ' + (showRemarkPopover ? 'lz' : '')"></v>
                                <bq arrowClass="btg" @close="handleRemarkPopover" popoverClass="btf" v-if="showRemarkPopover">
                                    <v class="bth">
                                        <v
                                            @tap.native.stop.prevent="handleRemarkFilterChange($event, { item })"
                                            :class="'bti ' + (selectedRemarkFilter.title === item.title ? 'lz' : '')"
                                            :data-item="item"
                                            v-for="(item, index) in REMARK_FILTER_LIST"
                                            :key="index"
                                        >
                                            {{ item.filterDisplayTitle || item.title }}
                                        </v>
                                    </v>
                                </bq>
                            </v>
                        </by>
                    </v>
                    <bz
                        canToShipSort
                        :activityNo="collectionActivityNo"
                        @onSetCurrentTab="handleSetCurrentTab($event, { tagId: 'orderTabListComp' })"
                        @onTabChange="handleTabChange($event, { tagId: 'orderTabListComp' })"
                        :canAfterSales="canAfterSales"
                        :currentTab="currentTab"
                        id="orderTabListComp"
                        :isJoinOrderRecordExist="isJoinOrderRecordExist"
                        :subActivityType="groupBaseInfo.subActivityType"
                    ></bz>
                    <v class="aj6">
                        <uu
                            @onCloseToShip="handleClose72ToShip"
                            @onDeal72ToShip="handleDeal72ToShip"
                            :currentTab="currentTab"
                            :toShipRemindCount="toShipRemindCount"
                            :trackingData="trackingData.shipGuide"
                            v-if="toShipRemindCount > 0"
                        ></uu>
                        <v class="a90" v-if="currentTab.id === ORDER_TAB_MAP.ACG_UNPAY">
                            <v class="a91">付款凭证批量对账</v>
                            <v @tap.native="handleToCheckOrderPay" class="a92">查看</v>
                        </v>
                        <v class="ub">
                            <s
                                @loadMore="loadMoreFunc"
                                :hasMore="hasMore"
                                :loadMoreError="loadMoreError"
                                :loading="isFetching"
                                noMoreText=""
                                :rootMargin="1000"
                                v-if="orderList.length"
                            >
                                <ts
                                    :activityNo="collectionActivityNo"
                                    @updateListItem="updateListItem"
                                    @updateListItemWithData="updateListItemWithData"
                                    :ignoreEmoji="$gray.orderListIgnoreEmoji"
                                    :index="index"
                                    :isSiteCommission="isSiteCommission"
                                    :item="item"
                                    itemWrapClass="item-wrap"
                                    :trackingData="trackingData.orderCard"
                                    v-for="(item, index) in orderList"
                                    :key="index"
                                ></ts>
                            </s>
                            <v class="tt" v-if="firstLoaded && !orderList.length">
                                <bw hintText="暂无相关订单~" type="order"></bw>
                            </v>
                        </v>
                    </v>
                    <uq
                        @refreshList="refreshTabList($event, { tagId: 'bottomBar' })"
                        :collectionActivityNo="collectionActivityNo"
                        :currentTab="currentTab"
                        :expressList="expressList"
                        :groupBaseInfo="groupBaseInfo"
                        id="bottomBar"
                        :isAcgActivity="groupBaseInfo.subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS"
                        :isCommunity="isCommunity"
                        :isDistributionFreePricing="isDistributionFreePricing"
                        :isGroupAdmin="$isGroupAdmin"
                        :isHelpDistributionActivity="isHelpDistributionActivity"
                        :isJoinOrderRecordExist="isJoinOrderRecordExist"
                        :isLocalLife="isLocalLife"
                        :isSiteCommission="isSiteCommission"
                        :searchValue="searchValue"
                        :selectActivity="selectActivity"
                        :selectExpress="selectExpress"
                        :skuIdList="skuIdList"
                        :skuNameList="skuNameList"
                        v-if="!isShareHelpSell"
                    ></uq>
                </block>
                <v class="gs5" :style="'height: calc(100vh - ' + kttHeader.navBarHeight + 'px)'" v-if="ready && !orderMgrPerm">
                    <bw content="可联系团长开启" title="暂无相关权限" type="order"></bw>
                </v>
            </v>
            <us
                :activityNo="collectionActivityNo"
                @changeActivityNo="changeActivityNo"
                @close="closeChangeOrderMask"
                :helpSellActivityList="helpSellActivityList"
                :selectActivity="selectActivity"
                :show="showChangeOrderMask"
                :trackingData="trackingData.activitySelector"
                v-if="isDistributionActivity"
            ></us>
            <ut
                :activityNo="collectionActivityNo"
                @change="onAddressSiteChange"
                @close="closeChangeCommissionSiteDrawer"
                :selectAddress="selectExpress"
                :show="changeCommissionSiteDrawerVisible"
                v-if="isSiteCommission && collectionActivityNo"
            ></ut>
            <uo
                :activityNo="collectionActivityNo"
                @change="onExpressChange($event, { tagId: 'expressSelectorComp' })"
                @close="closeExpressSelector($event, { tagId: 'expressSelectorComp' })"
                :expressList="expressList"
                :helpSellActivityNo="helpSellActivityNo"
                :helpSellUserNo="helpSellUserNo"
                id="expressSelectorComp"
                :isCommunity="isCommunity"
                :selectExpress="selectExpress"
                :show="expressSelectorVisible"
                v-if="canShowExpressSelector && collectionActivityNo"
            ></uo>
            <cs :collectionActivityNo="collectionActivityNo" :publicNumber="ACTION_PROP.ORDER_MANAGE_DIALOG" :userNo="userInfo.userNo" v-if="ready && orderMgrPerm"></cs>
            <an id="_wxModal"></an>
            <i overDialog showTipsDataModal @confirm="closeShowTipsDataModal" confirmText="知道了" :title="tipsData.title" v-if="showTipsDataModal">
                <v class="gs6">
                    <v class="dd">{{ tipsData.content }}</v>
                    <v class="gr" v-if="tipsData.tips">{{ tipsData.tips }}</v>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var s = require('../../$/a5');
var a = require('../../c');
require('../../../n/bh/a');
var r = i.dt[0];
var o = t(
    {
        data: t(
            {},
            {
                currentTab: r,
                orderList: [],
                firstLoaded: false,
                isFetching: false,
                hasMore: true,
                searchValue: '',
                keywordType: i.cG.ALL,
                showRemarkPopover: false,
                selectedRemarkFilter: i.cI[0],
                REMARK_FILTER_LIST: i.cI
            }
        )
    },
    {
        initTab() {
            var { tab: e, ship_tab: t } = this.$query;
            if (1 === parseInt(e, 10)) {
                this.forwardAfterSaleList();
            }
            var s = parseInt(t, 10);
            if (!Number.isNaN(s)) {
                var a = (0, i.fn)(s, 'ship_tab');
                if (a) {
                    this.setData({
                        currentTab: a
                    });
                }
            }
        },
        getListParams() {
            var { selectExpress: e, currentTab: s, collectionActivityNo: a, selectedRemarkFilter: r } = this;
            return t(
                t(t({}, s.fetchParams || {}), r.fetchParams),
                {},
                {
                    activityNo: a,
                    selfSiteNo: e.siteNo,
                    keyWord: this.searchValue,
                    keywordType: this.keywordType || i.cG.ALL,
                    expressType: e.expressType,
                    skuIdList: this.skuIdList,
                    helpSellActivityNo: this.helpSellActivityNo,
                    helpSellUserNo: this.helpSellUserNo,
                    commissionType: this.isSiteCommission ? 1 : 0
                }
            );
        },
        updateTapOrderCount(e, t) {
            this.orderTabListComp || (this.orderTabListComp = this.zpSelectComponent('#orderTabListComp') || null);
            if (this.orderTabListComp) {
                this.orderTabListComp._setTabCount(e, t);
            }
        },
        getListHelper() {
            this.listHelper ||
                (this.listHelper = new i.ap({
                    uniqueKey: 'parentOrderSn'
                }));
            return this.listHelper;
        },
        initFirstPageOrderList: (0, i._)(function (e) {
            if (void 0 === e) {
                e = true;
            }
            var that = this;
            that.pageNumber = 1;
            if (!that.isFetching) {
                if (e) {
                    that.$showLoading();
                }
                that.setData({
                    firstLoaded: false,
                    isFetching: true
                });
                var r = that.getListHelper();
                r.reset();
                var { currentTab: o } = that;
                return (0, i.d)(
                    function () {
                        return o.isGroupBuy
                            ? (0, i.a8)(
                                  that
                                      .getGroupBuyOrderList({
                                          resetList: true
                                      })
                                      .catch(() => {})
                              )
                            : (0, i.a8)(
                                  that
                                      .$baseRequest(
                                          t(
                                              t({}, a.H),
                                              {},
                                              {
                                                  data: t(
                                                      t({}, that.getListParams()),
                                                      {},
                                                      {
                                                          pageNumber: 1,
                                                          pageSize: 10
                                                      }
                                                  ),
                                                  noErrorToast: true
                                              }
                                          )
                                      )
                                      .then((e) => {
                                          var { list: t = [], total: a = 0 } = (null == e ? void 0 : e.result) || {};
                                          that.updateTapOrderCount(o.subId, a || 0);
                                          if (t && t.length > 0) {
                                              that.pageNumber++;
                                              var n = {
                                                  hasMore: t.length > 0,
                                                  orderList: r.formatListData(t.map(i.cM))
                                              };
                                              that.setData(n);
                                          } else {
                                              that.setData({
                                                  hasMore: false,
                                                  orderList: []
                                              });
                                          }
                                      })
                                      .catch(
                                          (0, i._)(function (e) {
                                              return (0, i.f)(
                                                  i.w.showModal({
                                                      title: e.errorMsg || '系统错误',
                                                      showCancel: false
                                                  }),
                                                  function () {
                                                      if (e.errorCode === a.cX) {
                                                          that.handleFetchPermissionDenied();
                                                          getCurrentPages().length <= 1
                                                              ? (0, i.bk)({
                                                                    url: i.L.index
                                                                })
                                                              : (0, i.dy)();
                                                      }
                                                  }
                                              );
                                          })
                                      )
                              );
                    },
                    function () {
                        if (e) {
                            that.$hideLoading();
                        }
                        that.setData({
                            firstLoaded: true,
                            isFetching: false
                        });
                    }
                );
            }
        }),
        loadMoreOrderList: (0, i._)(function () {
            var e = false;
            var that = this;
            if (!that.isFetching) {
                that.setData({
                    isFetching: true,
                    loadMoreError: false
                });
                var r = that.getListHelper();
                var { currentTab: o } = that;
                return (0, i.d)(
                    function () {
                        if (o.isGroupBuy) {
                            return (0, i.f)(
                                that
                                    .getGroupBuyOrderList({
                                        showLoading: false
                                    })
                                    .catch(() => {}),
                                function () {
                                    that.setData({
                                        isFetching: false
                                    });
                                    e = true;
                                }
                            );
                        }
                    },
                    function (n) {
                        if (e) {
                            return n;
                        }
                        var { orderList: l } = that;
                        return (0, i.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, a.H),
                                        {},
                                        {
                                            data: t(
                                                t({}, that.getListParams()),
                                                {},
                                                {
                                                    pageNumber: that.pageNumber,
                                                    pageSize: 10
                                                }
                                            )
                                        }
                                    )
                                )
                                .then((e) => {
                                    var { list: t = [], total: a = 0 } = (null == e ? void 0 : e.result) || {};
                                    that.updateTapOrderCount(o.subId, a || 0);
                                    if (t && t.length > 0) {
                                        that.pageNumber++;
                                        var n = r.formatListData(t.map(i.cM));
                                        var c = {
                                            hasMore: t.length > 0,
                                            orderList: l.concat(n)
                                        };
                                        that.setData(c);
                                    } else {
                                        that.setData({
                                            hasMore: false
                                        });
                                    }
                                })
                                .catch((e) => {
                                    if (e.errorCode === a.cX) {
                                        that.handleFetchPermissionDenied();
                                    }
                                    that.setData({
                                        loadMoreError: true
                                    });
                                }),
                            function () {
                                that.setData({
                                    isFetching: false
                                });
                            }
                        );
                    }
                );
            }
        }),
        handleFetchPermissionDenied() {
            this.setData({
                hasMore: false
            });
        },
        handleTabChange(e) {
            var { tab: t, hasToast: i } = e.detail;
            this.setData({
                currentTab: t
            });
            this.initFirstPageOrderList(!i);
        },
        handleSetCurrentTab(e) {
            this.setData({
                currentTab: e.detail
            });
        },
        updateListItem: (0, i._)(function (s) {
            var that = this;
            var { index: r, payload: o = {} } = s.detail;
            if (o && o.isCancelFromB) {
                setTimeout(() => {
                    that.goodsSelectorComp.resetData();
                }, 3000);
            }
            var { orderList: n } = that;
            var l = n[r];
            if (l) {
                return (0, i.f)(that.getOrderDetailItem(l).catch(i.e), function (i) {
                    if (null == i ? void 0 : i.parentOrderSn) {
                        var s = that.orderList.findIndex((e) => e.parentOrderSn === i.parentOrderSn);
                        if (s >= 0) {
                            that.setData(e({}, 'orderList[' + s + ']', t(t({}, that.orderList[s]), i)));
                        }
                    }
                });
            }
            that.$error({
                msg: 'orderManage updateListItem error index',
                data: {
                    index: r,
                    payload: o
                },
                e: new Error()
            });
        }),
        updateListItemWithData(s) {
            var { index: a, updateInfo: r } = (0, i.g)(s);
            var o = this.orderList[a];
            if (o) {
                this.setData(e({}, 'orderList[' + a + ']', t(t({}, o), r)));
            }
        },
        getOrderDetailItem: (0, i._)(function (e) {
            var { parentOrderSn: s = '' } = e;
            var that = this;
            var { collectionActivityNo: o } = that;
            return (0, i.o)(function () {
                return (0, i.f)(
                    that.$baseRequest(
                        t(
                            t({}, a.H),
                            {},
                            {
                                data: {
                                    activityNo: o,
                                    pageNumber: 1,
                                    pageSize: 1,
                                    parentOrderSn: s,
                                    commissionType: that.isSiteCommission ? 1 : 0
                                }
                            }
                        )
                    ),
                    function (e) {
                        var { list: t = [] } = (null == e ? void 0 : e.result) || {};
                        return (0, i.cM)(t[0] || {});
                    }
                );
            }, i.q);
        }),
        getGroupBuyOrderList: (0, i._)(function (e) {
            if (void 0 === e) {
                e = {};
            }
            var that = this;
            var { showLoading: r = true, resetList: o = false } = e;
            var { orderList: n = [], currentTab: l } = that;
            if (r) {
                that.$showLoading();
            }
            return (0, i.a8)(
                that
                    .$baseRequest(
                        t(
                            t({}, a.cY),
                            {},
                            {
                                data: t(
                                    t({}, that.getListParams()),
                                    {},
                                    {
                                        pageNumber: that.pageNumber,
                                        pageSize: 10
                                    }
                                )
                            }
                        )
                    )
                    .then((e) => {
                        that.isFetching = false;
                        if (r) {
                            (0, i.j)();
                        }
                        var { list: t = [], total: a = 0 } = (null == e ? void 0 : e.result) || {};
                        var c = {};
                        t && t.length > 0
                            ? (that.pageNumber++,
                              Object.assign(c, {
                                  hasMore: t.length > 0,
                                  orderList: o ? t.map(i.cM) : n.concat(t.map(i.cM))
                              }))
                            : Object.assign(
                                  c,
                                  {
                                      hasMore: false
                                  },
                                  o
                                      ? {
                                            orderList: []
                                        }
                                      : null
                              );
                        that.setData(c);
                        that.updateTapOrderCount(l.subId, a);
                    })
                    .catch(() => {
                        that.isFetching = false;
                        if (r) {
                            (0, i.j)();
                        }
                    })
            );
        }),
        handleSearch: (0, i.bV)(function (e) {
            var { value: t, type: s } = (0, i.g)(e);
            if (this.goodsSelectorComp) {
                this.goodsSelectorComp.resetData();
            }
            var a = this.setDefaultExpress();
            this.setData(
                {
                    skuIdList: [],
                    skuNameList: [],
                    searchValue: t,
                    keywordType: s,
                    helpSellActivityNo: '',
                    selectActivity: {},
                    helpSellUserNo: '',
                    selectExpress: a
                },
                () => {
                    this.refreshPageData();
                }
            );
            return null;
        }, 500),
        openRemarkPopover() {
            this.setData({
                showRemarkPopover: true
            });
        },
        handleRemarkPopover() {
            this.setData({
                showRemarkPopover: false
            });
        },
        handleRemarkFilterChange(e) {
            var { item: t } = (0, i.g)(e);
            t.title !== this.selectedRemarkFilter.title
                ? (this.setData({
                      selectedRemarkFilter: t,
                      showRemarkPopover: false
                  }),
                  this.refreshPageData())
                : this.setData({
                      showRemarkPopover: false
                  });
        },
        forwardAfterSaleList() {
            (0, i.O)({
                url: i.L.afterSalesList,
                params: {
                    activity_no: this.collectionActivityNo
                }
            });
        }
    }
);
var n = t(
    {
        data: {
            orderCountWithoutCancel: 0,
            totalAmount: 0,
            orderRefundAmt: 0
        }
    },
    {
        getActivityStatistic: (0, i._)(function () {
            var that = this;
            var { selectActivity: s, activityType: r, isShareHelpSell: o, isSiteCommission: n, selectExpress: l } = that;
            var c = {
                activity_no: that.activityNo,
                self_site_no: l.siteNo,
                express_type: l.expressType
            };
            if (void 0 === c.express_type) {
                c.express_type = '';
            }
            if (s) {
                if (s.activityNo) {
                    c.activity_no = s.activityNo;
                }
                if (r === i.cm.SHRAE_HELP_SELL && s.helpSellUserNo) {
                    c.help_sell_user_no = s.helpSellUserNo;
                }
                if (s.filterHelpSell) {
                    c.filter_help_sell = s.filterHelpSell;
                }
            }
            o ? (c.character = 2) : n && (c.character = 3);
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, a.cZ),
                            {},
                            {
                                data: c
                            }
                        )
                    )
                    .catch(() => ({})),
                function (t) {
                    var { orderTotalAmount: s, orderCountWithoutCancel: a = 0, orderRefundAmt: r = 0 } = t || {};
                    that.setData({
                        totalAmount: i.N.price(s || 0, 100),
                        orderCountWithoutCancel: a,
                        orderRefundAmt: i.N.price(r || 0, 100)
                    });
                }
            );
        }),
        handleTapOrderSum() {
            try {
                i.w.showModal(a.c_.SUM);
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
        }
    }
);
var l = t(
    {
        data: {
            isShareHelpSell: false,
            isSiteCommission: false,
            selectCommissionType: null,
            commissionTabs: [],
            changeCommissionSiteDrawerVisible: false
        }
    },
    {
        initShareAndSiteHelpSell() {
            var e;
            var { isShareHelpSell: t, isSiteCommission: i } = this;
            var s = [];
            if (i) {
                s.push({
                    name: '我的自提点订单',
                    type: 1
                });
            }
            if (t) {
                s.push({
                    name: '分享帮卖订单',
                    type: 2
                });
            }
            if (1 === s.length && i) {
                s.pop();
            }
            e = (s[0] || {}).type || null;
            this.setData({
                isShareHelpSell: !i && t,
                isSiteCommission: i,
                selectCommissionType: e,
                commissionTabs: s
            });
        },
        _changeCommissionTabType(e) {
            var { selectCommissionType: t } = this;
            var i = e.type;
            return (
                t !== i &&
                (1 === i
                    ? this.setData({
                          selectCommissionType: e.type,
                          isSiteCommission: true,
                          isShareHelpSell: false
                      })
                    : 2 === i &&
                      this.setData({
                          selectCommissionType: e.type,
                          isSiteCommission: false,
                          isShareHelpSell: true
                      }),
                true)
            );
        },
        openChangeCommissionSiteDrawer() {
            this.setData({
                changeCommissionSiteDrawerVisible: true
            });
        },
        closeChangeCommissionSiteDrawer() {
            this.setData({
                changeCommissionSiteDrawerVisible: false
            });
        },
        onAddressSiteChange(e) {
            var { site: t } = e.detail;
            this.setData(
                {
                    skuIdList: [],
                    skuNameList: [],
                    selectExpress: t,
                    searchValue: '',
                    keywordType: i.cG.ALL
                },
                () => {
                    this.refreshPageData();
                }
            );
        }
    }
);
var c = t(
    {
        data: {
            supplyCommentsInfo: void 0,
            SUPPLY_COMMENTS_STATUS: a.c$,
            manualCloseSupplyComments: false
        }
    },
    {
        handleToSupplyComments() {
            var { supplyCommentsInfo: e } = this;
            if (e && e.showScoreEntry !== a.c$.HIDE) {
                this.$click({
                    page_el_sn: a.cl.supplyComments.entryBtnEle
                });
                this.$addNextShowCallback(() => {
                    this.handleSupplyCommentsRefresh();
                });
                (0, i.O)({
                    url: e.showScoreEntry === a.c$.EDIT ? i.L.supplyCommentFeeds : i.L.supplyComments,
                    params: {
                        user_no: (0, i.k)(this, 'data.groupBaseInfo.supplyUserNo') || '',
                        collection_activity_no: this.activityNo,
                        supply_activity_id: (0, i.k)(this, 'data.groupBaseInfo.supplyActivityNo') || ''
                    }
                });
            }
        },
        checkSupplyComments: function () {
            var that = this;
            return (0, i.f)(
                (0, i.o)(function () {
                    var { groupBaseInfo: s } = that;
                    if (s.supplyUserNo) {
                        return (0, i.f)(
                            that.$baseRequest(
                                t(
                                    t({}, a.d0),
                                    {},
                                    {
                                        data: {
                                            activity_no: that.activityNo,
                                            supplier_activity_no: s.supplyActivityNo,
                                            supplier_uin: s.supplyUserNo
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                var { showScoreCard: s, showScoreEntry: r, scoreNum: o } = (0, i.k)(t, 'result');
                                that.setData({
                                    supplyCommentsInfo: {
                                        showScoreCard: s,
                                        showScoreEntry: r,
                                        scoreNum: o,
                                        entryText: r === a.c$.CREATE ? '评价' : '查看评价',
                                        animation: ''
                                    }
                                });
                            }
                        );
                    }
                }, i.q)
            );
        },
        handleSupplyCommentsChangeScore: (0, i._)(function (e) {
            var that = this;
            var { level: s } = (0, i.g)(e);
            that.setData({
                'supplyCommentsInfo.animation': 'twink'
            });
            return (0, i.f)((0, i.cP)(200), function () {
                that.setData({
                    'supplyCommentsInfo.showScoreCard': false,
                    'supplyCommentsInfo.showScoreEntry': a.c$.EDIT,
                    'supplyCommentsInfo.scoreNum': s,
                    'supplyCommentsInfo.entryText': '已评' + s + '颗星'
                });
                return (0, i.f)((0, i.cP)(1300), function () {
                    that.setData({
                        'supplyCommentsInfo.entryText': '查看评价'
                    });
                });
            });
        }),
        handleSupplyCommentsRefresh() {
            this.checkSupplyComments();
        },
        handleSupplyCommentsEntryImpr() {
            this.$impr({
                page_el_sn: a.cl.supplyComments.entryBtnEle
            });
        },
        handleSupplyCommentsBlockImpr() {
            this.$impr({
                page_el_sn: a.cl.supplyComments.fastCommentBlock
            });
        }
    }
);
var p = {
    activityNo: '',
    helpSellUserNo: ''
};
(0, s.p)({
    pageProperties: i.dl,
    mixins: [i.h9, i.gf, o, a.d1, n, l, c],
    data: {
        orderMgrPerm: false,
        ready: false,
        isSiteCommission: false,
        isShareHelpSell: false,
        canAfterSales: false,
        groupBaseInfo: {},
        ACTION_PROP: i.bJ,
        trackingData: a.cl,
        showCollectionTitle: false,
        expressList: [],
        isOnlyMention: false,
        isShipExpress: false,
        selectExpress: a.cS,
        showChangeOrderMask: false,
        siteLabel: '自提点',
        userInfo: {},
        collectionActivityNo: '',
        helpSellUserNo: '',
        activityType: 0,
        viewGroupbalance: true,
        isCommunity: false,
        isLocalLife: false,
        isDistributionActivity: false,
        isHelpDistributionActivity: false,
        isDistributionFreePricing: false,
        selectActivity: t({}, p),
        helpSellActivityNo: '',
        orderTitleText: '我的团订单',
        skuIdList: [],
        skuNameList: [],
        canRefund: true,
        isJoinOrderRecordExist: false,
        shieldGoToActivity: false,
        isWheelActivity: false,
        toShipRemindCount: 0,
        supplyInfo: null,
        $gray: {
            orderListIgnoreEmoji: false
        },
        showTipsDataModal: false,
        tipsData: {},
        ORDER_TAB_MAP: i.cE
    },
    query: {},
    activityNo: '',
    firstInit: false,
    pageNumber: 1,
    isFetching: false,
    goodsSelectorComp: null,
    bottomBar: null,
    onSignIn: (0, i._)(function () {
        var that = this;
        (0, i.g2)();
        that.query = that.$query;
        that.activityNo = that.query.collection_activity_no || '';
        that.setData({
            collectionActivityNo: that.activityNo
        });
        that.$showLoading();
        return (0, i.f)(Promise.all([that.queryActivityRole(that.activityNo), that.initAdminPerm()]), function (i) {
            var [s, a] = i;
            that.$hideLoading();
            that.setData(
                t(
                    t(
                        {
                            ready: true
                        },
                        s
                    ),
                    a
                )
            );
            if (a.orderMgrPerm) {
                that.goodsSelectorComp = that.zpSelectComponent('#goodsSelectorComp') || null;
                that.bottomBar = that.zpSelectComponent('#bottomBar') || null;
                that.initShareAndSiteHelpSell();
                that.initTab();
                that.initData();
                that.initExtraInfo();
            }
        });
    }),
    queryActivityRole: (0, i._)(function (e) {
        return (0, i.f)(
            (0, a.I)({
                data: {
                    collectionActivityNo: e
                }
            }).catch(i.e),
            function (e) {
                var t = {
                    canAfterSales: true
                };
                if ((e = e || {}).isSelfSiteManager) {
                    t.isSiteCommission = true;
                    t.canAfterSales = false;
                }
                if (e.isSharedOrganizer) {
                    t.isShareHelpSell = true;
                    t.canAfterSales = false;
                }
                return t;
            }
        );
    }),
    initAdminPerm: (0, i._)(function () {
        var that = this;
        return (0, i.f)(that.queryMyAdminPerm(), function () {
            return {
                viewGroupbalance: that.checkPerm('view_groupbalance', false),
                viewSupplyInfo: that.checkPerm('jump_supply_act_in_act', false),
                orderMgrPerm: that.checkPerm('order_management', false)
            };
        });
    }),
    initExtraInfo() {
        this.checkShowTitle();
    },
    queryBaseGroup() {
        return this.$baseRequest(
            t(
                t({}, i.jv),
                {},
                {
                    data: {
                        collectionActivityNo: this.activityNo
                    }
                }
            )
        )
            .then(function (e) {
                if (void 0 === e) {
                    e = {};
                }
                return e.result;
            })
            .catch(() => {});
    },
    initData: (0, i._)(function () {
        var that = this;
        var { isShareHelpSell: t, isSiteCommission: s } = that;
        return (0, i.d)(
            function () {
                return t || s
                    ? (that.getActivityStatistic(),
                      that.initFirstPageOrderList(),
                      (0, i.D)(function () {
                          if (t) {
                              return (0, i.f)(that.queryBaseGroup(), function (t) {
                                  that.querySupplyInfo(t.userNo);
                              });
                          }
                      }))
                    : (0, i.f)(
                          Promise.all([
                              that.queryBaseGroup(),
                              (0, a.c)({
                                  data: {
                                      activity_no: that.activityNo,
                                      filter_help_sell: 0
                                  }
                              })
                          ]),
                          function (t) {
                              var [s, a] = t;
                              var { expressStatsList: r = [] } = a || {};
                              var { activityType: o, isSupplierGroup: n, canMultiLevelHelpSell: l, displayType: c, subActivityType: p } = s || {};
                              var u = p === i.S.COMMUNITY_PUBLIC;
                              var h = p === i.S.LOCAL_LIFE;
                              that.setData({
                                  isSupplierGroup: n,
                                  groupBaseInfo: s,
                                  activityType: o,
                                  isCommunity: u,
                                  isLocalLife: h,
                                  siteLabel: u ? '小区' : '自提点',
                                  canMultiLevelHelpSell: l,
                                  isWheelActivity: c === i.bG.wheel,
                                  shieldGoToActivity: that.isShieldGoToActivity(c)
                              });
                              that.setBottomBarData(r);
                              that.getActivityStatistic();
                              that.initFirstPageOrderList();
                              that.getCouponStatisticsInfo();
                              that.getHelpSellInfo(s);
                              that.checkIsDistributionFreePricing(s);
                              that.check72ToShipStatus();
                          }
                      );
            },
            function () {
                that.firstInit = true;
                that.initGroupBuyStatus();
            }
        );
    }),
    initGroupBuyStatus: (0, i._)(function () {
        var that = this;
        var { collectionActivityNo: s } = that;
        return (0, i.f)(
            that
                .$baseRequest(
                    t(
                        t({}, a.n),
                        {},
                        {
                            data: {
                                activity_no: s
                            }
                        }
                    )
                )
                .catch((e) => e),
            function (t) {
                if (t && t.success) {
                    var {
                        result: { isJoinOrderRecordExist: i = false }
                    } = t;
                    that.setData({
                        isJoinOrderRecordExist: i
                    });
                }
            }
        );
    }),
    getHelpSellInfo(e) {
        var { activityType: t, supplyUserNo: s, canMultiCopyHs: a, helpSellRelationType: r } = e || {};
        if (t === i.cm.DISTRIBUTION || t === i.cm.SHRAE_HELP_SELL || (t === i.cm.DISTRIBUTION_HELPER && a)) {
            this.setData({
                isDistributionActivity: true
            });
        }
        if (t === i.cm.DISTRIBUTION_HELPER) {
            this.setData({
                isHelpDistributionActivity: true
            });
            if (r === i.cu.NEW_GUIDE_GROUP) {
                return;
            }
            this.querySupplyInfo(s);
            this.checkSupplyComments();
        }
    },
    checkIsDistributionFreePricing(e) {
        var { supplyTypeList: t } = e || {};
        if ((t || []).indexOf(i.j4.DISTRIBUTION_FREE_PRICING) >= 0) {
            this.setData({
                isDistributionFreePricing: true
            });
        }
    },
    querySupplyInfo: (0, i._)(function (e) {
        var that = this;
        if (e) {
            return (0, i.f)(
                (0, a.d2)({
                    data: {
                        userNo: e
                    }
                }),
                function (e) {
                    var { avatar: i, nickname: s } = e || {};
                    that.setData({
                        supplyInfo: {
                            supplyAvatar: i,
                            supplyUserName: s
                        }
                    });
                }
            );
        }
    }),
    refreshPageData() {
        this.getActivityStatistic();
        this.initFirstPageOrderList();
    },
    getInitialCondition() {
        var e;
        null === (e = this.goodsSelectorComp) || void 0 === e || e.resetData();
        var s = this.setDefaultExpress();
        return {
            skuIdList: [],
            skuNameList: [],
            currentTab: r,
            searchValue: '',
            keywordType: i.cG.ALL,
            helpSellActivityNo: '',
            helpSellUserNo: '',
            selectActivity: t({}, p),
            selectExpress: s
        };
    },
    getCouponStatisticsInfo: (0, i._)(function () {
        var that = this;
        var { collectionActivityNo: s } = that || {};
        return (0, i.f)(
            that.$baseRequest(
                t(
                    t({}, a.bS),
                    {},
                    {
                        data: {
                            activity_no: s,
                            coupon_type: 1
                        }
                    }
                )
            ),
            function (t) {
                t = t || {};
                that.setData({
                    subsidyNumber: i.N.price(t.couponAmt, 100),
                    couponCount: t.couponCount
                });
            }
        );
    }),
    setBottomBarData(e) {
        var t = 1 === e.length && e[0].expressType === i.bE.mention;
        var s = e.length > 1 || t;
        var a = e.some((e) => e.expressType === i.bE.express || e.expressType === i.bE.local);
        this.setData({
            expressList: e,
            isOnlyMention: t,
            isShipExpress: a,
            canShowExpressSelector: s
        });
        this.setDefaultExpress(true);
    },
    setDefaultExpress(e) {
        if (void 0 === e) {
            e = false;
        }
        var t;
        var { isOnlyMention: i, siteLabel: s } = this;
        t = i
            ? {
                  displayName: '全部' + s,
                  expressType: '',
                  siteNo: '',
                  siteName: '全部' + s
              }
            : a.cS;
        if (e) {
            this.setData({
                selectExpress: t
            });
        }
        this.refreshExpressSelector();
        return t;
    },
    handleDeal72ToShip() {
        this.bottomBar = this.zpSelectComponent('#bottomBar');
        if (this.bottomBar) {
            this.bottomBar.handleDeal72ToShip();
        }
    },
    loadMoreFunc() {
        this.loadMoreOrderList();
    },
    handleGoodsSelector(e) {
        var { skuIdList: t, skuNameList: s } = (0, i.g)(e);
        this.setData(
            {
                skuIdList: t,
                skuNameList: s,
                searchValue: '',
                keywordType: i.cG.ALL
            },
            () => {
                this.initFirstPageOrderList(false);
            }
        );
    },
    refreshTabList() {
        this.setData(t({}, this.getInitialCondition()), () => {
            this.initFirstPageOrderList(false);
            this.check72ToShipStatus();
        });
    },
    onPullDownRefresh() {
        this.firstInit && this.orderMgrPerm
            ? this.setData(t({}, this.getInitialCondition()), () => {
                  this.refreshPageData();
                  if (this.goodsSelectorComp) {
                      this.goodsSelectorComp.resetData({
                          resetExpend: true
                      });
                  }
                  this.check72ToShipStatus();
                  setTimeout(() => {
                      uni.stopPullDownRefresh();
                  });
              })
            : setTimeout(() => {
                  uni.stopPullDownRefresh();
              });
    },
    refreshExpressSelector() {
        var e = this.zpSelectComponent('#expressSelectorComp') || null;
        if (e) {
            e.refresh();
        }
    },
    openChangeOrderMask() {
        this.setData({
            showChangeOrderMask: true
        });
    },
    closeChangeOrderMask() {
        this.setData({
            showChangeOrderMask: false
        });
    },
    handleClickCommissionType(e) {
        var { tab: t } = (0, i.g)(e);
        if (this._changeCommissionTabType(t)) {
            this.setData(
                {
                    selectExpress: a.cS,
                    skuIdList: [],
                    skuNameList: []
                },
                () => {
                    this.initFirstPageOrderList(true);
                    this.getActivityStatistic();
                }
            );
        }
    },
    changeActivityNo(e) {
        var { item: t } = (0, i.g)(e);
        var { activityNo: s, helpSellUserNo: a } = t;
        var r = this.setDefaultExpress();
        this.setData(
            {
                skuIdList: [],
                skuNameList: [],
                selectActivity: t,
                helpSellActivityNo: s || '',
                helpSellUserNo: a || '',
                searchValue: '',
                keywordType: i.cG.ALL,
                selectExpress: r
            },
            () => {
                this.refreshPageData();
            }
        );
        this.closeChangeOrderMask();
    },
    openExpressSelector() {
        this.setData({
            expressSelectorVisible: true
        });
    },
    onExpressChange(e) {
        var t = e.detail;
        this.setData(
            {
                skuIdList: [],
                skuNameList: [],
                selectExpress: t,
                searchValue: '',
                keywordType: i.cG.ALL
            },
            () => {
                this.refreshPageData();
            }
        );
    },
    closeExpressSelector() {
        this.setData({
            expressSelectorVisible: false
        });
    },
    checkShowTitle() {
        var e = getCurrentPages() || [];
        e.pop();
        this.setData({
            showCollectionTitle: !e[e.length - 1]
        });
    },
    goToActivity() {
        this.shieldGoToActivity ||
            (0, i.O)({
                url: i.L.chainDetail,
                params: {
                    collection_activity_no: this.activityNo
                }
            });
    },
    isShieldGoToActivity: (e) => [i.bG.pointMall, i.bG.wheel].includes(e),
    handleClose72ToShip() {
        i.w.setStorageSync('62', new Date().getTime());
    },
    check72ToShipStatus: (0, i._)(function () {
        var that = this;
        var { collectionActivityNo: s, isShipExpress: r } = that;
        var o = i.w.getStorageSync('62');
        var n = new Date().getTime() - o > 86400000;
        return (function () {
            if (r && n) {
                var o = new Date().getTime() - 259200000;
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, a.d3),
                                {},
                                {
                                    data: {
                                        activity_no: s,
                                        start_date: 0,
                                        end_date: o
                                    },
                                    noErrorToast: true
                                }
                            )
                        )
                        .catch(() => {}),
                    function (t) {
                        if (t && t.success) {
                            var { result: i } = t;
                            var { total: s = 0 } = i || {};
                            that.setData({
                                toShipRemindCount: s
                            });
                        }
                    }
                );
            }
        })();
    }),
    closeShowTipsDataModal() {
        this.setData({
            showTipsDataModal: false
        });
    },
    handleTapOrderMoney() {
        var { groupBaseInfo: e } = this;
        var t = 9 === e.subActivityType ? a.c_.ACG_MONEY : a.c_.MONEY;
        this.setData({
            tipsData: t,
            showTipsDataModal: true
        });
    },
    handleOrderRefund() {
        var { groupBaseInfo: e } = this;
        var t = 9 === e.subActivityType ? a.c_.ACG_CANCEL : a.c_.REFUND;
        this.setData({
            tipsData: t,
            showTipsDataModal: true
        });
    },
    handleToCheckOrderPay() {
        var e;
        var t;
        var { groupBaseInfo: s } = this;
        var { activityNo: a, title: r } = s;
        null === (e = this.$currentPage) || void 0 === e || e.$eventChannel.cancel(19);
        null === (t = this.$currentPage) ||
            void 0 === t ||
            t.$eventChannel.emitPromise(19, {
                selectActivity: {
                    activityNo: a,
                    activityTitle: r,
                    tagName: r,
                    id: a,
                    fetchParams: {
                        activityNo: a
                    }
                }
            });
        (0, i.O)({
            url: i.L.checkAcgOrderPay
        });
    },
    navToVirtualNotice() {
        (0, i.T)({
            pageName: 'ktt_virtual_phone_notice'
        });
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
@keyframes haha {
    0% {
        opacity: 1;
    }
    10% {
        opacity: 0;
    }
    20% {
        opacity: 1;
    }
    50% {
        opacity: 1;
        transform: translateY(0);
    }
    70% {
        opacity: 1;
        transform: translateY(-100%);
    }
    71% {
        opacity: 0;
        transform: translateY(-100%);
    }
    79% {
        opacity: 0;
        transform: translateY(100%);
    }
    80% {
        opacity: 1;
        transform: translateY(100%);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}
button,
button::after {
    border: none;
    margin: 0;
}
.gsk {
    min-height: 100vh;
    position: relative;
    width: 100%;
}
.f30,
.gsk .be0 {
    background: #fff9e4;
}
.f30 {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    line-height: 34rpx;
    padding: 0 24rpx;
    width: 100%;
}
.f30 .bu1 {
    overflow: hidden;
    width: 634rpx;
}
.f30 .f31 {
    color: var(--theme-color-green, #07c160);
}
.gsm {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 40rpx 28rpx 40rpx 32rpx;
}
.gsm text {
    color: #151516;
    font-size: 28rpx;
    line-height: 28rpx;
    line-height: 1.5;
    max-width: 600rpx;
}
.gsm .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 24rpx;
    margin-left: 12rpx;
    width: 16rpx;
}
.fwn {
    background: #fff;
    border-bottom: 2rpx solid #f4f4f4;
    color: #151516;
    font-size: 32rpx;
    height: 98rpx;
}
.fwn,
.fwn .tab-item {
    display: flex;
    justify-content: center;
}
.fwn .tab-item {
    align-items: center;
    flex-shrink: 0;
    padding: 32rpx;
    width: 50%;
}
.fwn .tab-item .duq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b546.png');
    background-size: contain;
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.fwn .btd {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gsn {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    justify-content: center;
    padding: 32rpx;
    width: 75%;
}
.gsn .duq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b546.png');
    background-size: contain;
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.gso {
    margin-bottom: 24rpx;
    width: 100%;
}
.gso .gsp {
    background: #fff;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 30rpx 0 32rpx;
    position: relative;
    z-index: 100;
}
.gso .gsp,
.gso .gsp .gsq {
    align-items: center;
    display: flex;
}
.gso .gsp .gsq .a_9 {
    border-radius: 8rpx;
    height: 48rpx;
    overflow: hidden;
    width: 48rpx;
}
.gso .gsp .gsq .j2 {
    color: #151516;
    font-size: 30rpx;
    margin-left: 16rpx;
    max-width: 320rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gso .gsp .gsq .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-left: 4rpx;
}
.gso .gsp .gsr {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    height: 48rpx;
    overflow: hidden;
}
.gso .gsp .gsr .c1d.__twink {
    animation: haha 2s forwards;
}
.gso .gsp .gsr .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 24rpx;
    margin-left: 12rpx;
    width: 16rpx;
}
.gss {
    align-items: center;
    background: #fff;
    color: #9c9c9c;
    flex-direction: column;
    font-size: 28rpx;
    justify-content: flex-start;
    margin-bottom: 24rpx;
    padding-bottom: 32rpx;
    padding-top: 52rpx;
}
.gss,
.gss .gst {
    display: flex;
    width: 100%;
}
.gss .gst {
    align-items: flex-start;
    justify-content: space-around;
}
.gss .gst .gsu {
    color: #151516;
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 1;
    margin-bottom: 16rpx;
    text-align: center;
}
.gss .gst .gsu > text {
    font-size: 32rpx;
}
.gss .gst .gsv {
    align-items: center;
    display: flex;
    line-height: 1;
    text-align: center;
}
.gss .gst .gsw {
    position: relative;
}
.gss .gst .gsw .ad7 {
    border-color: transparent transparent #f6f6f6;
    border-style: solid;
    border-width: 0 8px 8px;
    bottom: -24rpx;
    height: 0;
    position: absolute;
    right: 60rpx;
    width: 0;
}
.gss .gst .azm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e49.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    margin-left: 4rpx;
    width: 36rpx;
}
.gss .gsx {
    background-color: #f6f6f6;
    border-radius: 16rpx;
    color: #58595b;
    display: inline-block;
    font-size: 26rpx;
    line-height: 78rpx;
    margin-top: 24rpx;
    min-width: 588rpx;
    padding: 0 32rpx;
    position: relative;
    text-align: center;
    width: 588rpx;
}
.gss .gsx .gsy {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    margin-left: 4rpx;
}
.gsz {
    position: relative;
    width: 100%;
}
.gsz .t8 {
    padding: 16rpx 0 16rpx 32rpx !important;
}
.gsz .epl {
    font-size: 26rpx !important;
}
.gsz .gs0 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 80rpx;
    justify-content: center;
    padding: 0 24rpx;
    position: relative;
    width: 198rpx;
}
.gsz .gs0 .btd {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gsz .gs0 .bte {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/55bf.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 8rpx;
    margin-left: 8rpx;
    width: 14rpx;
}
.gsz .gs0 .bte.lz {
    transform: rotateZ(180deg);
}
.gsz .gs0 .btf {
    bottom: 10rpx;
    box-shadow: 0 0 16rpx 0 rgba(0, 0, 0, 0.2);
    right: 50%;
    transform: translate(60rpx, 100%);
    z-index: 30;
}
.gsz .gs0 .btg {
    right: 23rpx !important;
    top: -8rpx;
}
.gsz .gs0 .bth {
    background-color: #fff;
    border-radius: 8rpx;
    position: relative;
    width: 200rpx;
}
.gsz .gs0 .bth .bti {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 84rpx;
    justify-content: center;
    width: 100%;
}
.gsz .gs0 .bth .bti:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.gsz .gs0 .bth .bti.lz {
    color: #07c160;
}
.a90,
.ub .item-wrap {
    border-radius: 16rpx;
    margin: 16rpx auto;
    width: calc(100vw - 2 * 24rpx) !important;
}
.a90 {
    background-color: #fff;
    color: #151519;
    font-size: 28rpx;
    justify-content: space-between;
    padding: 20rpx 24rpx;
}
.a90,
.a90 .a91 {
    align-items: center;
    display: flex;
}
.a90 .a91::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/df4b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.a90 .a92 {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    height: 42rpx;
    line-height: 42rpx;
    text-align: center;
    width: 84rpx;
}
.gs1 {
    background: #fff;
    border-bottom: 2rpx solid #f4f4f4;
    color: #9c9c9c;
    font-size: 32rpx;
    height: 94rpx;
}
.gs1,
.gs1 .fl1 {
    display: flex;
    justify-content: center;
}
.gs1 .fl1 {
    align-items: center;
    flex-shrink: 0;
    padding: 32rpx;
    position: relative;
    width: 50%;
}
.gs1 .fl1.gs2 {
    color: var(--theme-color-green, #07c160);
}
.gs1 .fl1 .dl6 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gs1 .fl1 .gs3 {
    background: var(--theme-color-green, #07c160);
    border-radius: 4rpx;
    bottom: 0;
    height: 6rpx;
    left: 50%;
    margin-left: -60rpx;
    position: absolute;
    width: 120rpx;
}
.gs4 {
    width: 100%;
}
.tt {
    height: 860rpx;
}
.gs5 {
    background-color: #fff;
    height: 100vh;
    position: relative;
    width: 100%;
}
.gs6 {
    padding-left: 32rpx;
    padding-right: 32rpx;
}
.gs6 .dd {
    color: #58595b;
}
.gs6 .dd,
.gs6 .gr {
    font-size: 30rpx;
    text-align: left;
}
.gs6 .gr {
    color: #ff6722;
}
</style>
