<template>
    <view>
        <r style="display: contents">
            <el usePlace title="晒单审核"></el>
            <v class="audit-list">
                <v class="gx2">
                    <v @tap.native="showActivitySelectPanel" class="gx3">
                        <v class="gx4">
                            <text v-if="selectedActivity.displayType === DISPLAY_TYPE.mall">(店铺)</text>
                            {{ selectedActivity.activityTitle }}
                        </v>
                        <v class="gx6"></v>
                    </v>
                    <v @tap.native="showDateSelectPanel" class="gx3">
                        <v :class="'gx4 ' + (selectedDate.isCustomDate && selectedDate.startDateStr !== selectedDate.endDateStr ? 'gx5' : '')">
                            <v v-if="!selectedDate.isCustomDate">{{ selectedDate.displayLabel }}</v>
                            <block v-else>
                                <v>{{ selectedDate.startDateStr }}</v>
                                <v v-if="selectedDate.startDateStr !== selectedDate.endDateStr">~{{ selectedDate.endDateStr }}</v>
                            </block>
                        </v>
                        <v class="gx6"></v>
                    </v>
                </v>
                <v @tap.native="handleClickSearchInput">
                    <eg
                        @onSearch="handleSearchComments"
                        exClsSearchAreaClass="epl"
                        exClsSearchClass="bys"
                        placeholder="搜索跟团号/手机号/姓名"
                        placeholderStyle="color: #9C9C9C"
                    ></eg>
                </v>
                <v class="gx7" :style="'top: ' + kttHeader.navBarHeight + 'px;'">
                    <v
                        @tap.native="handleSwitchFilter($event, { type: item.type })"
                        :class="'gx8 ' + (item.active ? 'lz' : '')"
                        :data-type="item.type"
                        v-for="(item, index) in filterConfigs"
                        :key="index"
                    >
                        <text>{{ item.label }}</text>

                        <text class="gx9" v-if="commentsNum[item.type]">({{ commentsNum[item.type] }})</text>
                    </v>
                </v>
                <s @loadMore="loadCommentsList" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" rootMargin="100" v-if="commentsList.length">
                    <ip
                        canForwardDetail
                        @onSelect="handleSelect($event, { idx: index })"
                        @operation="handleDealOrderComments($event, { idx: index })"
                        :data-idx="index"
                        :isSelected="selectOrderMap[item.commentsInfo.commentsId]"
                        :item="item"
                        :showCheckbox="activeTab !== FILTER_TYPE.ALL"
                        v-for="(item, index) in commentsList"
                        :key="index"
                    ></ip>
                </s>
                <block v-if="commentsList.length && activeTab !== FILTER_TYPE.ALL">
                    <t deltaHeight="138"></t>
                    <v class="aya">
                        <v class="jr">
                            <v @tap.native.stop.prevent="handleSelectAll" class="gx_">
                                <m :select="isSelectAll"></m>
                                <text>选前20个</text>
                            </v>
                            <block v-if="activeTab === FILTER_TYPE.WILL_AUDIT">
                                <v @tap.native.stop.prevent="batchHandleReject" class="btn gx-">不采纳</v>
                                <v @tap.native.stop.prevent="batchHandleAccept" class="btn">采纳</v>
                            </block>
                            <v @tap.native.stop.prevent="batchHandleDelete" class="btn b34" v-else>
                                删除
                                <text v-if="selectOrderNum">({{ selectOrderNum }})</text>
                            </v>
                        </v>
                        <t></t>
                    </v>
                </block>
            </v>
            <v class="tt" v-if="firstLoaded && !commentsList.length">
                <bw hintText="暂无晒单" type="order"></bw>
            </v>
            <bx @changeActivity="handleChangeActivity" @close="hideActivitySelectPanel" :selectActivity="selectedActivity" :show="activitySelectPanelVisible"></bx>
            <rd @confirm="handleChangeDate" @hide="hideDateSelectPanel" :show="dateSelectPanelVisible"></rd>
            <an id="_wxModal"></an>
            <!-- parse <include src="../../$/dx.wxml"></include> -->
            <block>
                <i wxModal cancelText="取消" confirmText="确认" contentClass="apj" id="acceptConfirmModal">
                    <v class="t">确认采纳该条晒单吗？</v>
                    <v class="h1">采纳后其他团员将在团购详情中看到此条晒单</v>
                    <v @tap.native="toggleCouponSelect" class="apk" v-if="awardCouponYuan">
                        <m :select="couponSelected"></m>
                        <v class="apl">
                            同时发放
                            <text class="g5">{{ awardCouponYuan }}元无门槛红包</text>
                            奖励
                        </v>
                    </v>
                </i>
                <i wxModal contentClass="apj" id="batchAcceptConfirmModal">
                    <v class="t">确认采纳这些晒单吗？</v>
                    <v class="h1">采纳后其他团员将在团购详情中看到这些晒单</v>
                    <v @tap.native="toggleCouponSelect" class="apk" v-if="awardCouponYuan">
                        <m :select="couponSelected"></m>
                        <v class="apl">
                            同时发放
                            <text class="g5">{{ awardCouponYuan }}元无门槛红包</text>
                            奖励
                        </v>
                    </v>
                </i>
            </block>
            <!-- parse <include src="../../$/dz.wxml"></include> -->
            <block>
                <i highlightBtn showClose wxModal contentClass="apo" id="replyModal" wrapClass="apn">
                    <v class="app">回复晒单评价</v>
                    <v :class="'apq ' + (awardCouponYuan ? 'apr' : '')">
                        <textarea
                            disableDefaultPadding
                            @blur="fj"
                            @input="fj"
                            class="aps"
                            :maxlength="MAX_REPLY_NUM"
                            placeholder="请输入"
                            placeholderClass="apt"
                            placeholderStyle="color: #9c9c9c"
                            :value="replyInputVal"
                        ></textarea>
                        <v class="apu">{{ replyInputVal.length }}/{{ MAX_REPLY_NUM }}</v>
                    </v>
                    <v @tap.native="toggleCouponSelect" class="apk" v-if="showAwardSelectorInReplyModal && awardCouponYuan">
                        <m :select="couponSelected"></m>
                        <v class="apl">
                            同时发放
                            <text class="g5">{{ awardCouponYuan }}元无门槛红包</text>
                            奖励
                        </v>
                    </v>
                </i>
            </block>
            <iw @close="closeAcceptSuccessDialog" :shareInfo="acceptSuccessShareInfo" :useAward="hasPrize && couponSelected" v-if="acceptSuccessDialog.visible"></iw>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var a = require('../../../c');
var i = require('../../$/a5');
var r = require('../../$/ib');
var s = require('../../$/ia');
var o = require('../../$/id');
var n = require('../../c');
var l = require('../../$/cq');
var c = require('../../$/an');
var d = require('../../$/d0');
var m = require('../../$/a7');
var u = [
    {
        type: r.F.ALL,
        label: s.F[r.F.ALL],
        active: true
    },
    {
        type: r.F.WILL_AUDIT,
        label: s.F[r.F.WILL_AUDIT],
        active: false
    },
    {
        type: r.F.ACCEPTED,
        label: s.F[r.F.ACCEPTED],
        active: false
    },
    {
        type: r.F.REJECTED,
        label: s.F[r.F.REJECTED],
        active: false
    }
];
var E = [
    {
        type: n.eo.REJECT,
        value: '不采纳'
    },
    {
        type: n.eo.ACCEPT,
        value: '采纳',
        useGreenTheme: true
    },
    {
        type: n.eo.SHARE,
        value: '分享晒单',
        isShare: true
    },
    {
        type: n.eo.ACCEPT_AND_REPLY,
        value: '采纳并回复',
        useGreenTheme: true
    },
    {
        type: n.eo.EDIT_REPLY,
        value: '编辑回复'
    },
    {
        type: n.eo.DELETE,
        value: '删除'
    }
];
var f = (e) => (e > 99 ? '99+' : e);
var h = (e) => {
    var a = t(t(t({}, r.F.WILL_AUDIT, [n.eo.REJECT, n.eo.ACCEPT, n.eo.ACCEPT_AND_REPLY]), r.F.REJECTED, [n.eo.DELETE]), r.F.ACCEPTED, [n.eo.SHARE, n.eo.EDIT_REPLY, n.eo.DELETE]);
    return E.filter((t) => (a[e] || []).includes(t.type));
};
var p = t(t(t(t({}, n.eo.DELETE, n.eq.DEL_COMMENT), n.eo.SHARE, n.eq.SHARE_COMMENT), n.eo.REJECT, n.eq.REJECT_COMMENT), n.eo.ACCEPT, n.eq.ACCEPT_COMMENT);
(0, i.p)({
    pageProperties: n.er,
    mixins: [a.gf, c.a, d.p],
    data: {
        DISPLAY_TYPE: a.bG,
        ELEMENTS_INFO_TYPE: a.d4,
        COMMENTS_OPERATION_TYPE: n.eo,
        DEFAULT_VIDEO_COVER: a.X,
        filterConfigs: u,
        selectedActivity: {
            activityNo: '',
            activityTitle: '全部团购'
        },
        selectedDate: {
            displayLabel: '全部日期',
            type: l.D.ALL,
            isCustomDate: false
        },
        activitySelectPanelVisible: false,
        dateSelectPanelVisible: false,
        loading: false,
        hasMore: true,
        commentsList: [],
        firstLoaded: false,
        searchCommentsKeyword: '',
        commentsNum: {},
        hasPrize: false,
        awardCouponYuan: '',
        sharePanelVisible: false,
        shareInfo: {},
        userInfo: {
            avatar: '',
            nickName: ''
        },
        activeTab: r.F.ALL,
        FILTER_TYPE: r.F,
        selectOrderMap: {},
        selectOrderNum: 0,
        isSelectAll: false
    },
    pageNo: 1,
    onLoad() {
        (0, a.g2)();
        this.loadAwardConfig();
    },
    onShow() {
        this.listHelper = new a.ap({
            uniqueKey: 'commentsId'
        });
        this.loadCommentsListFromFirstPage();
    },
    loadCommentsList: (0, a._)(function () {
        var that = this;
        var { loading: s, hasMore: o, searchCommentsKeyword: l, selectedActivity: c, selectedDate: d } = that;
        if (!s && o) {
            that.setData({
                loading: true
            });
            var u = {};
            var { type: E } = that.getActiveFilterTab();
            if (E !== r.F.ALL) {
                u.auditStatus = E;
            }
            if (l) {
                u.keyword = l;
            }
            var { activityNo: p } = c || {};
            if (p) {
                u.activityNo = p;
            }
            var { startDate: C, endDate: D } = d || {};
            if (C && D) {
                u.beginTime = C;
                u.endTime = D;
            }
            return (0, a.f)(
                (0, n.d_)({
                    data: e(
                        {
                            pageNo: that.pageNo,
                            pageSize: 20
                        },
                        u
                    )
                }).catch(a.e),
                function (s) {
                    that.setData({
                        loading: false,
                        firstLoaded: true
                    });
                    if (s && s.success) {
                        var { commentsData: o = {}, commentsList: n = [] } = s.result || {};
                        var { waitAuditCommentsNum: l = 0, passCommentsNum: c = 0, notPassCommentsNum: d = 0 } = o;
                        var u = 1 === that.pageNo;
                        that.pageNo++;
                        if (u) {
                            that.listHelper.reset();
                        }
                        var E = that.listHelper.formatListData(
                            n.map((t) => {
                                var i = (0, m.f)(t);
                                return e(
                                    e({}, i),
                                    {},
                                    {
                                        activityNo: (t.activityInfo || {}).activityNo,
                                        activityName: (t.activityInfo || {}).activityName || '',
                                        displayType: (t.activityInfo || {}).displayType,
                                        hdImgUrl: (t.activityInfo || {}).hdImgUrl || (0, a.ed)(),
                                        operationBtns: h(i.auditState)
                                    }
                                );
                            })
                        );
                        that.setData({
                            firstLoaded: that.pageNo > 1,
                            commentsList: (u ? [] : that.commentsList).concat(E),
                            hasMore: n && n.length,
                            commentsNum: t(t(t({}, r.F.WILL_AUDIT, f(l)), r.F.ACCEPTED, f(c)), r.F.REJECTED, f(d))
                        });
                    }
                }
            );
        }
    }),
    loadCommentsListFromFirstPage() {
        this.pageNo = 1;
        this.setData({
            hasMore: true
        });
        this.loadCommentsList();
    },
    loadAwardConfig: (0, a._)(function () {
        var that = this;
        return (0, a.f)((0, n.dZ)().catch(a.e), function (t) {
            if (t && t.success) {
                var i = (0, a.k)(t, 'result.awardInfo.redPacketAmount');
                that.setData({
                    awardCouponYuan: i ? a.N.price(i, 100) : '',
                    hasPrize: (0, a.k)(t, 'result.awardInfo.awardType') === o.S.HAS_PRIZE
                });
            }
        });
    }),
    handleSearchComments(e) {
        var { value: t } = (0, a.g)(e);
        this.setData({
            searchCommentsKeyword: t
        });
        this.loadCommentsListFromFirstPage();
    },
    handleSwitchFilter(e) {
        var { type: t } = (0, a.g)(e);
        var { filterConfigs: i, activeTab: r } = this;
        if (r !== t) {
            this.setData({
                filterConfigs: i.map((e) => ((e.active = e.type === t), e)),
                activeTab: t,
                selectOrderMap: {},
                selectOrderNum: 0,
                isSelectAll: false
            });
            this.loadCommentsListFromFirstPage();
        }
    },
    getActiveFilterTab() {
        return this.filterConfigs.find((e) => e.active);
    },
    showActivitySelectPanel() {
        this.setData({
            activitySelectPanelVisible: true
        });
    },
    hideActivitySelectPanel() {
        this.setData({
            activitySelectPanelVisible: false
        });
    },
    handleChangeActivity(e) {
        var { activity: t } = (0, a.g)(e);
        this.setData({
            selectedActivity: t
        });
        this.loadCommentsListFromFirstPage();
    },
    showDateSelectPanel() {
        this.setData({
            dateSelectPanelVisible: true
        });
    },
    hideDateSelectPanel() {
        this.setData({
            dateSelectPanelVisible: false
        });
    },
    handleClickSearchInput() {
        this.$click({
            page_el_sn: n.eq.SEARCH_INPUT
        });
    },
    handleChangeDate(e) {
        var { isCustomDate: t, displayLabel: i, startDate: r, endDate: s, startDateStr: o, endDateStr: n, type: l } = (0, a.g)(e);
        this.setData({
            selectedDate: {
                isCustomDate: t,
                displayLabel: this.getDateDisplayLabel({
                    displayLabel: i,
                    type: l
                }),
                startDate: r,
                endDate: s,
                startDateStr: o,
                endDateStr: n,
                type: l
            }
        });
        this.loadCommentsListFromFirstPage();
    },
    getDateDisplayLabel: (e) => {
        var { displayLabel: t, type: a } = e;
        return a === l.D.ALL ? '全部日期' : t;
    },
    handleDealOrderComments: (0, a._)(function (i) {
        var that = this;
        var { type: o, id: l, shareType: c, activityNo: d, parentOrderSn: m, replyInfo: u, idx: E } = (0, a.g)(i);
        that.$click({
            page_el_sn: p[o]
        });
        if (c !== n.ep.SHARE || o !== n.eo.SHARE) {
            return (0, a.f)(
                that.confirmBeforeDealComments({
                    type: o,
                    replyInfo: u
                }),
                function (i) {
                    var c;
                    if (i) {
                        return (0, a.d)(
                            function () {
                                return o === n.eo.DELETE
                                    ? (0, a.f)(
                                          (0, n.es)({
                                              data: {
                                                  commentsId: l
                                              }
                                          }).catch(a.e),
                                          function (e) {
                                              c = e;
                                          }
                                      )
                                    : (0, a.D)(function () {
                                          if (o === n.eo.EDIT_REPLY) {
                                              return (0, a.f)(
                                                  (0, n.et)({
                                                      commentsId: l,
                                                      replyContent: that.replyInputVal
                                                  }).catch(a.e),
                                                  function (e) {
                                                      c = e;
                                                  }
                                              );
                                          }
                                          var t = {
                                              action: o === n.eo.ACCEPT || o === n.eo.ACCEPT_AND_REPLY ? 1 : 2
                                          };
                                          (o !== n.eo.ACCEPT && o !== n.eo.ACCEPT_AND_REPLY) || (t.hasAward = that.hasPrize && that.couponSelected);
                                          if (o === n.eo.ACCEPT_AND_REPLY) {
                                              t.replyModifyInfo = {
                                                  replyContent: that.replyInputVal
                                              };
                                          }
                                          return (0, a.f)(
                                              (0, n.eu)({
                                                  data: e(
                                                      {
                                                          commentsId: l
                                                      },
                                                      t
                                                  )
                                              }).catch(a.e),
                                              function (e) {
                                                  c = e;
                                              }
                                          );
                                      });
                            },
                            function () {
                                if (c && c.success) {
                                    var { commentsList: e, filterConfigs: i } = that;
                                    var l = i.find((e) => e.active).type;
                                    if (o === n.eo.ACCEPT || o === n.eo.ACCEPT_AND_REPLY || o === n.eo.REJECT) {
                                        (o !== n.eo.ACCEPT && o !== n.eo.ACCEPT_AND_REPLY) ||
                                            that.openAcceptSuccessDialog({
                                                parentOrderSn: m,
                                                collectionActivityNo: d
                                            });
                                        if (l === r.F.ALL) {
                                            var u = t(
                                                t({}, 'commentsList[' + E + '].auditState', o === n.eo.ACCEPT || o === n.eo.ACCEPT_AND_REPLY ? r.F.ACCEPTED : r.F.REJECTED),
                                                'commentsList[' + E + '].operationBtns',
                                                h(o === n.eo.ACCEPT || o === n.eo.ACCEPT_AND_REPLY ? r.F.ACCEPTED : r.F.REJECTED)
                                            );
                                            if (o === n.eo.ACCEPT_AND_REPLY && that.replyInputVal) {
                                                u['commentsList[' + E + '].replyInfo'] = {
                                                    replyContent: that.replyInputVal,
                                                    replyUserInfo: {
                                                        avatar: that.userInfo.avatar || '',
                                                        nickName: that.userInfo.nickName || ''
                                                    }
                                                };
                                            }
                                            that.setData(u);
                                        } else {
                                            var { commentsList: f } = that;
                                            f.splice(E, 1);
                                            that.setData({
                                                commentsList: f
                                            });
                                        }
                                    } else {
                                        o === n.eo.DELETE
                                            ? (e.splice(E, 1),
                                              that.setData({
                                                  commentsList: e
                                              }))
                                            : o === n.eo.EDIT_REPLY && that.setData(t({}, 'commentsList[' + E + '].replyInfo.replyContent', that.replyInputVal));
                                    }
                                    if (o !== n.eo.ACCEPT && o !== n.eo.ACCEPT_AND_REPLY) {
                                        (0, a.h)({
                                            title: '操作成功'
                                        });
                                    }
                                }
                            }
                        );
                    }
                }
            );
        }
    }),
    confirmBeforeDealComments: (0, a._)(function (e) {
        var t;
        var i;
        var { type: r, replyInfo: s } = e;
        var that = this;
        var l = {
            cancel: true,
            confirm: false
        };
        var { hasPrize: c } = that;
        return (0, a.d)(
            function () {
                return r === n.eo.REJECT
                    ? (0, a.f)(
                          that.$showModal({
                              title: '确定不采纳该晒单？',
                              content: c ? '如未采纳，将不会发放奖励，该晒单也不会显示在团购详情中' : '如未采纳，晒单将不会显示在团购详情中，团员不会收到通知'
                          }),
                          function (e) {
                              l = e;
                          }
                      )
                    : (0, a.D)(function () {
                          return r === n.eo.ACCEPT
                              ? (0, a.f)(that.showAcceptConfirmModal(), function (e) {
                                    l = e;
                                })
                              : (0, a.D)(function () {
                                    return r === n.eo.ACCEPT_AND_REPLY
                                        ? (0, a.f)(
                                              null === (t = that.fi) || void 0 === t
                                                  ? void 0
                                                  : t.call(that, {
                                                        initVal: '',
                                                        doAccept: true
                                                    }),
                                              function (e) {
                                                  l = e;
                                              }
                                          )
                                        : (0, a.D)(function () {
                                              return r === n.eo.DELETE
                                                  ? (0, a.f)(
                                                        that.$showModal({
                                                            title: '是否确认删除该条晒单？',
                                                            confirmText: '删除'
                                                        }),
                                                        function (e) {
                                                            l = e;
                                                        }
                                                    )
                                                  : (0, a.D)(function () {
                                                        if (r === n.eo.EDIT_REPLY) {
                                                            return (0, a.f)(
                                                                null === (i = that.fi) || void 0 === i
                                                                    ? void 0
                                                                    : i.call(that, {
                                                                          initVal: s && s.replyContent
                                                                      }),
                                                                function (e) {
                                                                    l = e;
                                                                }
                                                            );
                                                        }
                                                    });
                                          });
                                });
                      });
            },
            function () {
                var { cancel: e, confirm: t } = l || {};
                return !e && t;
            }
        );
    }),
    onShareAppMessage(t) {
        var { activityNo: i, parentOrderSn: r, info: s } = (0, a.g)(t);
        if (s) {
            return a.gk.call(
                this,
                {},
                {
                    shareinfo: s
                }
            );
        }
        var o = a.gk.call(
            this,
            {},
            {
                shareinfo: {
                    path: a.L.postOrder,
                    params: {
                        show_type: a.a3.SINGLE,
                        order_sn: r
                    },
                    title: '我的团购收获了好评，快来看看吧~',
                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/006d.png.slim.png'
                }
            }
        );
        return e(
            e({}, o),
            {},
            {
                promise: this.$generalShareTicket({
                    noSignRetry: true,
                    data: {
                        shareScene: 41,
                        collectionActivityNo: i,
                        parentOrderSn: r
                    }
                })
                    .then((t) => {
                        var { result: a } = t;
                        var { imageUrl: i, shareText: r } = a || {};
                        return e(
                            e({}, o),
                            {},
                            {
                                imageUrl: i,
                                title: r
                            }
                        );
                    })
                    .catch(a.e)
            }
        );
    },
    handleSelect(e) {
        var {
            item: { commentsInfo: { commentsId: t } = {} }
        } = (0, a.g)(e);
        var { selectOrderMap: i, selectOrderNum: r } = this;
        if (i[t]) {
            delete i[t];
        } else {
            if (r >= 20) {
                return void this.$showToast({
                    title: '一次最多可选20个晒单'
                });
            }
            i[t] = true;
        }
        this.setData({
            selectOrderMap: i,
            selectOrderNum: Object.keys(i).filter((e) => i[e]).length
        });
    },
    handleSelectAll() {
        var { isSelectAll: e, commentsList: t } = this;
        if (e) {
            this.setData({
                selectOrderMap: {},
                selectOrderNum: 0,
                isSelectAll: false
            });
        } else {
            var a = t.slice(0, 20);
            this.setData({
                selectOrderMap: a.reduce((e, t) => {
                    var a;
                    e[null === (a = t.commentsInfo) || void 0 === a ? void 0 : a.commentsId] = true;
                    return e;
                }, {}),
                selectOrderNum: a.length,
                isSelectAll: true
            });
        }
    },
    batchHandleReject: (0, a._)(function () {
        var that = this;
        var { selectOrderNum: t } = that;
        if (t) {
            return (0, a.f)(
                that.$showModal({
                    title: '确认不采纳这些晒单吗？',
                    content: '如未采纳，这些晒单将不会显示在团购详情中，团员不会收到通知',
                    cancelText: '取消',
                    confirmText: '确定'
                }),
                function (t) {
                    if (null == t ? void 0 : t.confirm) {
                        that.batchDealOrderDomments({
                            action: 2
                        });
                    }
                }
            );
        }
        that.$showToast({
            title: '请选择晒单'
        });
    }),
    batchHandleAccept: (0, a._)(function () {
        var that = this;
        var { selectOrderNum: t } = that;
        if (t) {
            return (0, a.f)(
                that.$showModal({
                    id: 'batchAcceptConfirmModal',
                    cancelText: '取消',
                    confirmText: '确定'
                }),
                function (t) {
                    if (null == t ? void 0 : t.confirm) {
                        that.batchDealOrderDomments({
                            action: 1,
                            has_award: that.hasPrize && that.couponSelected
                        });
                    }
                }
            );
        }
        that.$showToast({
            title: '请选择晒单'
        });
    }),
    batchDealOrderDomments(i) {
        if (void 0 === i) {
            i = {};
        }
        var { selectOrderMap: r, activeTab: s, commentsNum: o, commentsList: n } = this;
        var l = Object.keys(r).filter((e) => r[e]);
        this.$baseRequest({
            url: '/api/order_comments/owner/batch_deal_order_comments',
            $c: true,
            data: e(
                {
                    comments_id_list: l
                },
                i
            )
        })
            .then(() => {
                this.$showToast({
                    title: i.has_award ? '红包批量发送中，请稍后操作' : '操作成功'
                });
                var e = o[s] - l.length;
                this.setData(
                    t(
                        t(
                            t(
                                t(
                                    {
                                        commentsList: n.filter((e) => !r[e.commentsInfo.commentsId])
                                    },
                                    'commentsNum.' + s,
                                    e > 0 ? e : 0
                                ),
                                'selectOrderMap',
                                {}
                            ),
                            'selectOrderNum',
                            0
                        ),
                        'isSelectAll',
                        false
                    )
                );
            })
            .catch(a.e);
    },
    batchHandleDelete: (0, a._)(function () {
        var that = this;
        var { selectOrderMap: i, selectOrderNum: r, activeTab: s, commentsNum: o, commentsList: n } = that;
        if (r) {
            return (0, a.f)(
                that.$showModal({
                    title: '是否确认删除这些晒单?',
                    cancelText: '取消',
                    confirmText: '删除'
                }),
                function (r) {
                    if (null == r ? void 0 : r.confirm) {
                        var l = Object.keys(i).filter((e) => i[e]);
                        that.$baseRequest({
                            url: '/api/order_comments/owner/batch_delete_order_comments',
                            $c: true,
                            data: {
                                comments_id_list: l
                            }
                        })
                            .then(() => {
                                that.$showToast({
                                    title: '删除成功'
                                });
                                var a = o[s] - l.length;
                                that.setData(
                                    t(
                                        {
                                            selectOrderMap: {},
                                            selectOrderNum: 0,
                                            isSelectAll: false,
                                            commentsList: n.filter((e) => !i[e.commentsInfo.commentsId])
                                        },
                                        'commentsNum.' + s,
                                        a > 0 ? a : 0
                                    )
                                );
                            })
                            .catch(a.e);
                    }
                }
            );
        }
        that.$showToast({
            title: '请选择晒单'
        });
    })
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
.apj {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 48rpx 64rpx;
}
.apj .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.apj .h1 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
    text-align: center;
}
.apj .apk {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 22rpx;
}
.apj .apk .apl {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.apj .apk .apl .g5 {
    color: #ff6722;
}
.apn .apo {
    padding: 48rpx 32rpx 0 !important;
}
.apo .app {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 48rpx;
    text-align: center;
}
.apo .apq {
    background-color: rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    height: 438rpx;
    margin-bottom: 48rpx;
    padding: 18rpx 24rpx 44rpx;
    position: relative;
    text-align: left;
    width: 100%;
}
.apo .apq.apr {
    height: 408rpx;
    margin-bottom: 22rpx;
}
.apo .apq .aps {
    color: #58595b;
    display: block;
    height: 100%;
    width: 100%;
}
.apo .apq .aps,
.apo .apq .apt {
    font-size: 30rpx;
    line-height: 42rpx;
    text-align: left;
}
.apo .apq .apt {
    color: #9c9c9c !important;
}
.apo .apq .apu {
    bottom: 16rpx;
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    pointer-events: none;
    position: absolute;
    right: 24rpx;
}
.apo .apk {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-bottom: 20rpx;
}
.apo .apk .apl {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 5rpx;
}
.apo .apk .apl .g5 {
    color: #ff6722;
}
.gx2 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
}
.gx2,
.gx3 {
    align-items: center;
    display: flex;
}
.gx3 {
    height: 100%;
    justify-content: center;
    padding: 0 32rpx;
    width: 50%;
}
.gx4 {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
    overflow: hidden;
    text-align: right;
    text-overflow: ellipsis;
    transform: translateY(2rpx);
    white-space: nowrap;
}
.gx4.gx5 {
    font-size: 28rpx;
}
.gx6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/04e8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex: none;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.bys {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 16rpx 32rpx !important;
}
.bys .epl {
    border-radius: 8rpx !important;
}
.gx7 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 0 48rpx;
    position: -webkit-sticky;
    position: sticky;
    transform: translateY(-1px);
    z-index: 10;
}
.gx7 .gx8 {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 96rpx;
    position: relative;
}
.gx7 .gx8 .gx9 {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-left: 4rpx;
}
.gx7 .gx8.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.gx7 .gx8.lz::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: -1px;
    content: '';
    display: block;
    height: 4rpx;
    left: 0;
    position: absolute;
    right: 0;
    width: 100%;
}
.gx7 .gx8.lz .gx9 {
    color: var(--theme-color-green, #07c160);
}
.aya {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 999;
}
.aya .jr {
    width: 100%;
}
.aya .jr,
.aya .jr .gx_ {
    align-items: center;
    display: flex;
}
.aya .jr .gx_ {
    flex-grow: 1;
}
.aya .jr .gx_ text {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.aya .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-left: 24rpx;
    width: 246rpx;
}
.aya .jr .btn.b34 {
    width: 456rpx;
}
.aya .jr .btn.gx- {
    background: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
    margin-left: 0;
}
</style>
