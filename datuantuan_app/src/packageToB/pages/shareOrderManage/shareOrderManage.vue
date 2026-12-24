<template>
    <view>
        <r style="display: contents">
            <el usePlace :showHomeTip="false" :title="openCommentsMaterial && showHeaderSearch ? '' : '晒单管理'">
                <eg
                    noBtn
                    @onSearch="onMaterialSearch"
                    exClsSearchAreaClass="gvs"
                    exClsSearchClass="fxj"
                    exClsSearchInputClass="gvt"
                    placeholder="搜索团购名称"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="materialSearchKey"
                    v-if="openCommentsMaterial && showHeaderSearch"
                ></eg>
            </el>
            <u_></u_>
            <v class="gvl">
                <v @tap.native="goToSetting($event, { type: SETTING_TYPE.AWARDS })" class="a2y" :data-type="SETTING_TYPE.AWARDS">
                    <v class="ewj">晒单奖励</v>
                    <v class="gvm" v-if="!awardDesc">推荐</v>
                    <v class="a3d">
                        <v :class="'dl ' + (awardDesc ? 'gvn' : '')">{{ awardDesc || '设置促进复购,吸引更多晒单' }}</v>
                        <v class="ev"></v>
                    </v>
                </v>
                <v @tap.native="goToSetting($event, { type: SETTING_TYPE.LIMIT })" class="a2y" :data-type="SETTING_TYPE.LIMIT">
                    <v class="ewj">晒单要求</v>
                    <v class="a3d">
                        <v :class="'dl ' + (shareOrderLimitDesc ? 'gvn' : '')">{{ shareOrderLimitDesc || '暂未设置' }}</v>
                        <v class="ev"></v>
                    </v>
                </v>
                <v @tap.native="goToWaitAuditShareOrderList" class="a2y">
                    <v class="ewj">晒单审核</v>
                    <v class="a3d">
                        <b4 pureText :content="waitAuditCommentsNum" externalClass="bt" v-if="waitAuditCommentsNum"></b4>
                        <v class="ev"></v>
                    </v>
                </v>
                <v class="gvo">
                    <v class="gvp">
                        <v class="b9f">
                            自动邀请团员晒单
                            <g @tap.native="showAuToShareIntro" externalClass="dac" src="https://promotion.pddpic.com/promo/ktt/wx/86f2.png.slim.png"></g>
                        </v>
                        <v class="gvq">已收货/已核销，通过团长客服消息自动发送邀请</v>
                    </v>
                    <v class="a3d">
                        <switch @change="toggleAutomaticInviteSwitch" :checked="autoInviteComments" color="#07C160" data-key="autoInviteComments"></switch>
                    </v>
                </v>
            </v>
            <v class="gvu">
                <v class="gvv">
                    <v class="gvw">
                        <v class="gvx">
                            <v class="b9f">晒单素材库</v>
                            <v class="gvq">与百万团长共享晒单好评素材，可提高销量</v>
                        </v>
                    </v>
                    <v class="gvw" v-if="openCommentsMaterial">
                        <v class="gvx">
                            <v class="b9f">允许供货团长复制晒单到我的团</v>
                        </v>
                        <switch @change="toggleCommentsSwitch" :checked="openCommentsSync" color="#07C160" data-key="openCommentsSync"></switch>
                        <v class="lq" v-if="showMaterialTip">开启可增加晒单数，如不需要可自行关闭</v>
                    </v>
                    <v class="gvw" v-if="showInGroupEntry">
                        <v class="gvx">
                            <v class="b9f">团详是否展示其他团购晒单入口</v>
                        </v>
                        <switch @change="changeGroupEntry" :checked="canInGroupUser" color="#07C160" data-key="canInGroupUser"></switch>
                    </v>
                </v>
                <v class="material-search-container">
                    <eg
                        @onSearch="onMaterialSearch"
                        exClsSearchClass="gvr"
                        placeholder="搜索团购名称"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="materialSearchKey"
                        v-if="openCommentsMaterial"
                    ></eg>
                </v>
                <s
                    @loadMore="loadMaterialActivityList"
                    :hasMore="materialHasMore && !(displayMaterialActivityList.length > 0 && displayMaterialActivityList.length !== materialActivityList.length && !expanded)"
                    :loading="materialLoading"
                    noMoreBgColor="transform"
                    noMoreText=""
                    :rootMargin="100"
                    v-if="openCommentsMaterial && materialActivityList.length"
                >
                    <v class="gvy">
                        <v
                            @tap.native="forwardActivity($event, { activityNo: item })"
                            class="gvz"
                            :data-activity-no="item"
                            v-for="(item, index) in expanded || displayMaterialActivityList.length === 0 ? materialActivityList : displayMaterialActivityList"
                            :key="index"
                        >
                            <v class="cln">{{ materialActivityMap[item].activityTitle }}</v>

                            <v class="g5">
                                <text class="eo">¥</text>
                                {{ materialActivityMap[item].priceRangeYuan }}
                            </v>

                            <v class="si" v-if="materialActivityMap[item].goodsPicList.length">
                                <j externalClass="uz" :src="item" v-for="(item, index1) in materialActivityMap[item].goodsPicList" :key="index1"></j>
                            </v>

                            <v class="gv0">
                                <v class="gv1">
                                    共{{
                                        materialActivityMap[item].waitCopyMaterialNum + materialActivityMap[item].hasCopyMaterialNum > 999
                                            ? '999+'
                                            : materialActivityMap[item].waitCopyMaterialNum + materialActivityMap[item].hasCopyMaterialNum
                                    }}条素材，还有{{ materialActivityMap[item].waitCopyMaterialNum > 999 ? '999+' : materialActivityMap[item].waitCopyMaterialNum }}条可复制
                                </v>
                                <v
                                    @tap.native.stop.prevent="goToActivityPostList($event, { activityNo: materialActivityMap[item].activityNo, elSn: tracking.MATERIAL_COPY_BTN })"
                                    class="ga"
                                    :data-activity-no="materialActivityMap[item].activityNo"
                                    :data-el-sn="tracking.MATERIAL_COPY_BTN"
                                    v-if="materialActivityMap[item].waitCopyMaterialNum > 0"
                                >
                                    <e :log="tracking.MATERIAL_COPY_BTN">去复制</e>
                                </v>
                                <v
                                    @tap.native.stop.prevent="goToActivityPostList($event, { activityNo: materialActivityMap[item].activityNo })"
                                    class="gv2"
                                    :data-activity-no="materialActivityMap[item].activityNo"
                                    v-else
                                >
                                    去查看
                                </v>
                            </v>
                        </v>
                    </v>
                    <v
                        @tap.native="handleExpand"
                        class="gv3"
                        v-if="displayMaterialActivityList.length > 0 && displayMaterialActivityList.length !== materialActivityList.length && !expanded"
                    >
                        查看更多
                        <v class="hy"></v>
                    </v>
                    <v class="gv4" v-else></v>
                </s>
            </v>
            <v class="tt gv5" v-if="openCommentsMaterial && !materialActivityList.length && !materialHasMore">
                <bw :hintText="materialSearchKey ? '暂无搜索结果' : '暂无可复制的帮卖团购'" type="search"></bw>
            </v>
            <t :deltaHeight="164"></t>
            <v class="cy5">
                <v class="cy6">
                    <v @tap.native="forwardPostList" class="gv6">
                        <v class="gv7"></v>
                        <v class="dl">全部晒单</v>
                    </v>
                    <v @tap.native="handleShowInvitePanel" class="lm">邀请团员晒单</v>
                </v>
                <t></t>
            </v>
            <p slow @close="hideInvitePanel" bodyClass="gv8" :show="invitePanelVisible" title="邀请团员晒单以下团购" titleClass="gv9">
                <v class="gv_" slot="sup-title">团长设置的晒单奖励有效期内订单可参与晒单</v>
                <v class="gv-" slot="body">
                    <eg
                        @onSearch="handleSearchActivity"
                        exClsSearchAreaClass="epl"
                        exClsSearchClass="bys"
                        placeholder="搜索团购标题"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="searchActivityKeyword"
                    ></eg>
                    <scroll-view scrollY class="gwa">
                        <s
                            @loadMore="loadInviteActivityList"
                            :hasMore="hasMoreActivity"
                            :loading="isLoadingActivity"
                            noMoreBgColor="#fff"
                            noMoreText="没有更多了"
                            :rootMargin="100"
                            v-if="activityList.length"
                        >
                            <v class="gwb">
                                <v class="gwc">所有团购均可晒单</v>
                                <switch @change="handleSwitchLimitActivity" :checked="isActivityNoLimited" color="#07C160"></switch>
                            </v>
                            <v
                                @tap.native="handleSelectActivity($event, { activityNo: item.activityNo })"
                                class="gwe"
                                :data-activity-no="item.activityNo"
                                v-for="(item, index) in activityList"
                                :key="index"
                            >
                                <v class="gwf">
                                    <v :class="'gwg ' + (item.selected ? 'lz' : '') + ' ' + (isActivityNoLimited ? 'b' : '')"></v>
                                </v>

                                <v class="gwh">
                                    <j externalClass="gwi">
                                        <g externalClass="gwi" :src="item.displayPic"></g>
                                    </j>
                                    <v class="gwk">
                                        <v class="gwd" v-if="item.isTestActivity">测评</v>
                                        {{ item.title }}
                                    </v>
                                </v>
                            </v>
                        </s>
                        <bw hintText="暂无团购" type="goods" v-if="firstLoadedActivity && !activityList.length"></bw>
                    </scroll-view>
                    <v class="gwl">
                        <button @tap="handleInviteShare" class="gwm" :data-share-type="SHARE_TYPE.INVITE">
                            邀请团员晒单
                            <block v-if="!isActivityNoLimited">({{ selectedActivityCache.length }}/{{ MAX_ACTIVITY_SIZE }})</block>
                        </button>
                        <t></t>
                    </v>
                </v>
            </p>
            <eu noTimeline @close="hideSharePanel" :preLoad="false" :show="sharePanelVisible"></eu>
            <c closeType="inner" :showClose="false" v-if="showAutoIntro">
                <g @tap.native="closeAutoIntro" externalClass="gwn" src="https://promotion.pddpic.com/promo/ktt/wx/d17b.png.slim.png"></g>
            </c>
            <c closeType="inner" :showClose="false" v-if="showAutoIntroMask">
                <g @tap.native="closeAutoIntroMask" externalClass="gwo" src="https://promotion.pddpic.com/promo/ktt/wx/7440.png.slim.png"></g>
            </c>
            <an id="_wxModal"></an>
            <!-- parse <include src="a/a.wxml"></include> -->
            <block>
                <i wxModal cancelText="确认关闭" confirmText="再想想" contentClass="gvj" id="closeConfirmModal">
                    <v class="t" v-if="switchKey === MATERIAL_SWITCH_KEYS.COMMENTS_MATERIAL">关闭后，你和其他团长都无法复制对方的晒单，是否确认关闭?</v>
                    <block v-else>
                        <v class="t">关闭后，供货团长复制的晒单不会同步到你的团购，是否确认关闭？</v>
                        <v @tap.native="toggleSyncMaterialDelete" class="chj">
                            <m height="32" :select="syncMaterialDelete" width="32"></m>
                            <v class="dl">同时删除来自供货团长复制的所有晒单</v>
                        </v>
                    </block>
                </i>
            </block>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var r = require('../../$/id');
var s = require('../../c');
var o = {
    NAV_TO_ACTIVITY: 4863485,
    NAV_TO_SHARE_ORDER_DETAIL: 4863484,
    DEL_COMMENT: 4863489,
    SHARE_COMMENT: 4863488,
    REJECT_COMMENT: 4863487,
    ACCEPT_COMMENT: 4863486,
    SHOW_INVITE_PANEL: 4863491,
    INVITE_SHARE_HAS_ACTIVITY: 4863493,
    INVITE_SHARE_NO_ACTIVITY: 4863492,
    SHOW_ACTIVITY_SELECT_PANEL: 4863480,
    SHOW_DATE_SELECT_PANEL: 4863481,
    SEARCH_INPUT: 4863482,
    EDIT_SETTINGS: 4863478,
    SWITCH_SHARE_ORDER: 4863477,
    MATERIAL_COPY_BTN: 5411994,
    AUTOMATIC_SHARE_INVITE: 9581893
};
var n = {
    data: e(
        {},
        {
            MAX_ACTIVITY_SIZE: 10,
            invitePanelVisible: false,
            isLoadingActivity: false,
            hasMoreActivity: true,
            searchActivityKeyword: '',
            activityList: [],
            firstLoadedActivity: false,
            isActivityNoLimited: false,
            selectedActivityCache: []
        }
    ),
    pageNumber: 1,
    loadInviteActivityListFromFirstPage() {
        this.pageNumber = 1;
        this.setData({
            hasMoreActivity: true
        });
        this.loadInviteActivityList();
    },
    handleSearchActivity(t) {
        var { value: e } = (0, a.g)(t);
        this.setData({
            searchActivityKeyword: e
        });
        this.loadInviteActivityListFromFirstPage();
    },
    loadInviteActivityList: (0, a._)(function () {
        var that = this;
        if (!that.isLoadingActivity && that.hasMoreActivity) {
            that.setData({
                isLoadingActivity: true
            });
            var i = {};
            if (that.searchActivityKeyword) {
                Object.assign(i, {
                    keyword: that.searchActivityKeyword
                });
            }
            return (0, a.f)(
                (0, a.ga)({
                    convertRequestToSnake: true,
                    data: e(
                        e({}, i),
                        {},
                        {
                            pageSize: 10,
                            pageNumber: that.pageNumber,
                            queryType: -1
                        }
                    )
                }).catch(a.e),
                function (e) {
                    that.setData({
                        isLoadingActivity: false,
                        firstLoadedActivity: true
                    });
                    if (e && e.success) {
                        var { activityFeeds: i = [] } = e.result || {};
                        var r = i.map((e) => {
                            var i = ((e.displayImageList || []).find((t) => t.type === a.d4.IMAGE && t.picUrl) || {}).picUrl || (0, a.ed)();
                            return {
                                activityNo: e.activityNo,
                                title: e.title,
                                isTestActivity: (null == e ? void 0 : e.subActivityType) === a.S.TEST,
                                displayPic: i,
                                selected: that.selectedActivityCache.includes(e.activityNo)
                            };
                        });
                        var s = 1 === that.pageNumber;
                        that.pageNumber++;
                        that.setData({
                            firstLoadedActivity: that.pageNumber > 1,
                            activityList: (s ? [] : that.activityList).concat(r),
                            hasMoreActivity: i && !!i.length
                        });
                    }
                }
            );
        }
    }),
    handleSwitchLimitActivity(t) {
        var { value: e } = (0, a.g)(t);
        this.setData({
            isActivityNoLimited: e
        });
    },
    handleSelectActivity(t) {
        var { activityNo: e } = (0, a.g)(t);
        var { activityList: i = [] } = this;
        var { selectedActivityCache: r = [] } = this;
        i.forEach((t) => {
            if (t.activityNo === e) {
                if (!t.selected && r.length >= 10) {
                    return;
                }
                t.selected = !t.selected;
                t.selected ? r.push(t.activityNo) : (r = this.removeActivityFromCache(t.activityNo, r));
            }
        });
        this.setData({
            activityList: i,
            selectedActivityCache: [...new Set(r)]
        });
    },
    removeActivityFromCache: (t, e) => e.filter((e) => e !== t),
    showInvitePanel() {
        this.setData({
            invitePanelVisible: true
        });
    },
    hideInvitePanel() {
        this.setData({
            invitePanelVisible: false
        });
    },
    handleShowInvitePanel() {
        this.$click({
            page_el_sn: o.SHOW_INVITE_PANEL
        });
        this.showInvitePanel();
    },
    handleInviteShare(t) {
        var { shareType: e } = (0, a.g)(t);
        var { isActivityNoLimited: i, selectedActivityCache: r = [] } = this;
        i || r.length
            ? (this.$click({
                  page_el_sn: i ? o.INVITE_SHARE_NO_ACTIVITY : o.INVITE_SHARE_HAS_ACTIVITY
              }),
              this.prepareShare({
                  shareType: e,
                  activityNoList: i ? [] : r
              }))
            : this.$showToast({
                  title: '请选择团购'
              });
    }
};
var c = {
    SHARE: 1,
    INVITE: 2
};
var l = {
    data: {
        sharePanelVisible: false,
        shareInfo: {}
    },
    shareScene: void 0,
    prepareShare: (0, a._)(function (t) {
        var { shareType: i, activityNo: r, activityNoList: s, parentOrderSn: o } = t;
        var n = false;
        var that = this;
        return (0, a.d)(
            function () {
                if (i === c.SHARE) {
                    that.shareScene = 41;
                    that.$showLoading({
                        title: '加载中...',
                        mask: true
                    });
                    return (0, a.f)(
                        that
                            .$generalShareTicket({
                                noSignRetry: true,
                                data: {
                                    shareScene: that.shareScene,
                                    collectionActivityNo: r,
                                    parentOrderSn: o
                                }
                            })
                            .catch(a.e),
                        function (t) {
                            var { result: e = {} } = t || {};
                            that.$hideLoading();
                            var { imageUrl: i, shareText: r } = e || {};
                            that.setData({
                                shareInfo: {
                                    title: r,
                                    imageUrl: i,
                                    path: a.L.postOrder,
                                    params: {
                                        show_type: a.a3.SINGLE,
                                        order_sn: o
                                    }
                                }
                            });
                            that.showSharePanel();
                            n = true;
                        }
                    );
                }
            },
            function (t) {
                return n
                    ? t
                    : (0, a.D)(function () {
                          if (i === c.INVITE) {
                              that.shareScene = 40;
                              var t = {};
                              if (s && s.length) {
                                  t.activityNoList = s;
                              }
                              that.$showLoading({
                                  title: '加载中...',
                                  mask: true
                              });
                              return (0, a.f)(
                                  that
                                      .$generalShareTicket({
                                          noSignRetry: true,
                                          data: {
                                              shareScene: that.shareScene,
                                              ownerUserNo: that.getRealUserNo(),
                                              params: t
                                          }
                                      })
                                      .catch(a.e),
                                  function (t) {
                                      var { result: i = {} } = t || {};
                                      that.$hideLoading();
                                      var { imageUrl: r, shareText: s, ticket: o } = i || {};
                                      var n = {};
                                      if (o) {
                                          Object.assign(n, {
                                              ticket_info: o
                                          });
                                      }
                                      that.setData({
                                          shareInfo: {
                                              title: s,
                                              imageUrl: r,
                                              path: a.L.inviteShareOrderToC,
                                              params: e(
                                                  e({}, n),
                                                  {},
                                                  {
                                                      user_no: that.getRealUserNo()
                                                  }
                                              )
                                          }
                                      });
                                      that.hideInvitePanel();
                                      that.showSharePanel();
                                  }
                              );
                          }
                      });
            }
        );
    }),
    getRealUserNo() {
        return this.$getCurrentProxyUserNo() || (0, a.ae)();
    },
    showSharePanel() {
        this.setData({
            sharePanelVisible: true
        });
    },
    hideSharePanel() {
        this.setData({
            sharePanelVisible: false
        });
    },
    onShareAppMessage(t) {
        var { title: e, imageUrl: i, path: r, params: s } = this.shareInfo;
        return a.gk.call(
            this,
            {},
            {
                scene: this.shareScene,
                shareinfo: {
                    title: e,
                    imageUrl: i,
                    path: r,
                    params: s
                }
            }
        );
    }
};
var h = {
    COMMENTS_MATERIAL: 'openCommentsMaterial',
    COMMENTS_SYNC: 'openCommentsSync'
};
var d = (t, e) => {
    var { activityTitle: i, goodsPicList: r, goodsMaxPrice: s, goodsMinPrice: o, waitCopyMaterialNum: n, hasCopyMaterialNum: c } = t;
    t.activityTitle = i || '';
    t.goodsPicList = (r || []).slice(0, 3).map((t) => t.picUrl);
    t.priceRangeYuan = s === o ? a.N.price(o, 100) : a.N.price(o, 100) + '-' + a.N.price(s, 100);
    t.waitCopyMaterialNum = n || 0;
    t.hasCopyMaterialNum = c || 0;
    t.pageNo = e;
    return t;
};
(0, i.p)({
    pageProperties: s.dV,
    mixins: [a.gf, n, l, a.gm],
    data: {
        ELEMENTS_INFO_TYPE: a.d4,
        SHARE_TYPE: c,
        SETTING_TYPE: {
            AWARDS: s.dW.AWARDS,
            LIMIT: s.dW.LIMIT
        },
        MATERIAL_SWITCH_KEYS: h,
        shareOrderLimitDesc: '',
        awardDesc: '',
        awardType: r.S.NO_PRIZE,
        openCommentsMaterial: true,
        openCommentsSync: true,
        autoInviteComments: null,
        showAutoIntro: false,
        showHeaderSearch: false,
        materialSearchKey: '',
        materialActivityMap: {},
        materialActivityList: [],
        materialHasMore: true,
        materialLoading: false,
        displayMaterialActivityList: [],
        expanded: false,
        waitAuditCommentsNum: '',
        showMaterialTip: false,
        switchKey: '',
        syncMaterialDelete: false,
        showInGroupEntry: false,
        canInGroupUser: false,
        showAutoIntroMask: false,
        tracking: o
    },
    onLoad() {
        (0, a.g2)();
        this.initData();
    },
    onUnload() {
        this.disconnectMaterialSearchObserver();
    },
    initData() {
        this.initQuery();
        this.queryAutomaticInviteContig();
        this.postGuideShowed
            ? (this.loadOrderCommentsConfig(true),
              this.loadWaitAuditCommentsNum(),
              this.reloadMaterialActivityList(),
              this.loadInviteActivityListFromFirstPage(),
              this.initMaterialTip())
            : (0, a.je)({
                  pageName: 'ktt_share_order_guide'
              });
    },
    initQuery() {
        this.$query.is_from_post_guide ? ((this.postGuideShowed = true), a.w.setStorageSync('80', 1)) : (this.postGuideShowed = !!a.w.getStorageSync('80'));
    },
    loadOrderCommentsConfig: (0, a._)(function (t) {
        if (void 0 === t) {
            t = false;
        }
        var that = this;
        that.$showLoading({
            title: '加载中...',
            mask: true
        });
        return (0, a.f)((0, s.dZ)().catch(a.e), function (t) {
            that.$hideLoading();
            if (t && t.success) {
                var {
                    wordNumBottomLimit: i = 0,
                    picNumBottomLimit: o = 0,
                    awardInfo: n = {},
                    openCommentsMaterial: c = true,
                    openCommentsSync: l = true,
                    showUserEntryInGroup: h,
                    autoInviteComments: d
                } = t.result || {};
                var m = '';
                if (n.awardType === r.S.HAS_PRIZE && n.redPacketAmount) {
                    m = '奖励' + a.N.price(n.redPacketAmount, 100) + '元无门槛券';
                    if (n.limitTime > 0 && 30 === Math.floor(n.limitTime / 24 / 60 / 60 / 1000)) {
                        m += ',30天内可晒单';
                    }
                    if (n.limitTime > 0 && 14 === Math.floor(n.limitTime / 24 / 60 / 60 / 1000)) {
                        m += ',14天内可晒单';
                    }
                    if (n.limitTime > 0 && 7 === Math.floor(n.limitTime / 24 / 60 / 60 / 1000)) {
                        m += ',7天内可晒单';
                    }
                }
                that.setData(
                    {
                        shareOrderLimitDesc: '评价文字' + ((0, s.dX)(i).item.text || '') + ',图片' + ((0, s.dY)(o).item.text || ''),
                        awardDesc: m,
                        awardType: n.awardType,
                        openCommentsMaterial: c,
                        openCommentsSync: l,
                        showInGroupEntry: null != h,
                        canInGroupUser: !!h,
                        autoInviteComments: d
                    },
                    () => {
                        that.initMaterialSearchObserver();
                    }
                );
            }
        });
    }),
    loadWaitAuditCommentsNum: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            (0, s.d_)({
                data: {
                    pageNo: 1,
                    pageSize: 10
                }
            }).catch(a.e),
            function (e) {
                if (e && e.success) {
                    var { commentsData: a = {} } = e.result || {};
                    var { waitAuditCommentsNum: i = 0 } = a;
                    that.setData({
                        waitAuditCommentsNum: i > 99 ? '99+' : i
                    });
                }
            }
        );
    }),
    onMaterialSearch(t) {
        var { value: e } = (0, a.g)(t);
        this.setData({
            materialSearchKey: e
        });
        this.reloadMaterialActivityList();
    },
    reloadMaterialActivityList: (0, a._)(function () {
        this.materialAvtivityPageNo = 1;
        return (0, a.a8)(this.loadMaterialActivityList());
    }),
    loadMaterialActivityList: (0, a._)(function () {
        var that = this;
        var { materialSearchKey: i } = that;
        var r = that.materialAvtivityPageNo;
        var o = 1 === that.materialAvtivityPageNo;
        that.materialAvtivityPageNo++;
        that.setData({
            materialLoading: true
        });
        return (0, a.f)(
            (0, s.d$)({
                data: {
                    pageNo: r,
                    pageSize: 10,
                    keyWord: i || null
                }
            }).catch(a.e),
            function (i) {
                var { groupList: s = [], hasMore: n = false } = (i && i.result) || {};
                var c = {};
                var l = s.map((t) => d(t, r));
                o
                    ? (c.materialActivityMap = l.reduce((t, e) => ((t[e.activityNo] = e), t), {}))
                    : l.forEach((t) => {
                          c['materialActivityMap.' + t.activityNo] = t;
                      });
                that.listHelper ||
                    (that.listHelper = new a.ap({
                        uniqueKey: 'activityNo'
                    }));
                if (o) {
                    that.listHelper.reset();
                }
                var h = that.listHelper.formatListData(l);
                var m = h.map((t) => t.activityNo);
                var v = (o ? [] : that.materialActivityList).concat(m);
                var u = h.filter((t) => t.waitCopyMaterialNum > 0).map((t) => t.activityNo);
                var y = (o ? [] : that.displayMaterialActivityList).concat(u);
                that.setData(
                    e(
                        e({}, c),
                        {},
                        {
                            materialActivityList: v,
                            displayMaterialActivityList: y,
                            materialHasMore: n,
                            materialLoading: false
                        }
                    )
                );
            }
        );
    }),
    loadOnePageMaterialActivity: (0, a._)(function (t) {
        var that = this;
        if (t) {
            var { materialSearchKey: i } = that;
            return (0, a.f)(
                (0, s.d$)({
                    data: {
                        pageNo: t,
                        pageSize: 10,
                        keyWord: i || null
                    }
                }).catch(a.e),
                function (a) {
                    var { groupList: i = [] } = (a && a.result) || {};
                    if (i.length) {
                        var r = {};
                        i.forEach((e) => {
                            r['materialActivityMap.' + e.activityNo] = d(e, t);
                        });
                        that.setData(r);
                    }
                }
            );
        }
    }),
    goToSetting(t) {
        var { type: e } = (0, a.g)(t);
        this.$addNextShowCallback(this.loadOrderCommentsConfig);
        (0, a.O)({
            url: a.L.shareOrderSettings,
            params: {
                type: e,
                is_modify_share_order_settings: 1
            }
        });
    },
    goToWaitAuditShareOrderList() {
        this.$addNextShowCallback(this.loadWaitAuditCommentsNum);
        (0, a.O)({
            url: a.L.waitAuditShareOrderList
        });
    },
    goToActivityPostList(t) {
        var { activityNo: e, elSn: i } = (0, a.g)(t);
        var { pageNo: r } = this.materialActivityMap[e] || {};
        if (i) {
            this.$click({
                page_el_sn: i
            });
        }
        this.$addNextShowCallback(() => this.loadOnePageMaterialActivity(r));
        (0, a.O)({
            url: a.L.postList,
            params: {
                collection_activity_no: e,
                tab_key: 'material'
            }
        });
    },
    forwardActivity(t) {
        var { activityNo: e } = (0, a.g)(t);
        var { pageNo: i } = this.materialActivityMap[e] || {};
        this.$addNextShowCallback(() => this.loadOnePageMaterialActivity(i));
        (0, a.O)({
            url: a.L.activity,
            params: {
                collection_activity_no: e
            }
        });
    },
    toggleCommentsSwitch: (0, a._)(function (e) {
        var i = false;
        var that = this;
        var { key: o } = (0, a.g)(e);
        if (o === h.COMMENTS_SYNC && that.showMaterialTip) {
            that.setData({
                showMaterialTip: false
            });
        }
        return (0, a.d)(
            function () {
                if (that[o]) {
                    that.setData({
                        switchKey: o,
                        syncMaterialDelete: true
                    });
                    return (0, a.f)(
                        that.$showModal({
                            id: 'closeConfirmModal',
                            cancelText: '确认关闭',
                            confirmText: '再想想',
                            confirmColor: '#07C160'
                        }),
                        function (e) {
                            (e && !e.confirm) || (that.setData(t({}, o, that[o])), (i = true));
                        }
                    );
                }
            },
            function (e) {
                return i
                    ? e
                    : that.commentsMaterialLock
                    ? void that.setData(t({}, o, that[o]))
                    : ((that.commentsMaterialLock = true),
                      (0, a.n)(
                          (0, a.o)(
                              function () {
                                  return (0, a.f)(
                                      o === h.COMMENTS_MATERIAL
                                          ? (0, s.e0)({
                                                data: {
                                                    action: that[o] ? 0 : 1
                                                }
                                            })
                                          : (0, s.e1)({
                                                data: {
                                                    action: that[o] ? 0 : 1,
                                                    shouldRetrieveCommentsFromCopy: that.syncMaterialDelete
                                                }
                                            }),
                                      function () {
                                          that.setData(t({}, o, !that[o]));
                                          that.$showToast({
                                              title: '操作成功'
                                          });
                                      }
                                  );
                              },
                              function () {
                                  that.setData(t({}, o, that[o]));
                              }
                          ),
                          function () {
                              that.commentsMaterialLock = false;
                          }
                      ));
            }
        );
    }),
    toggleSyncMaterialDelete() {
        this.setData({
            syncMaterialDelete: !this.syncMaterialDelete
        });
    },
    toggleAutomaticInviteSwitch() {
        this.$click({
            page_el_sn: o.AUTOMATIC_SHARE_INVITE
        });
        return (0, s.e2)({
            data: {
                action: this.autoInviteComments ? 0 : 1
            }
        })
            .then(() => {
                this.setData({
                    autoInviteComments: !this.autoInviteComments
                });
            })
            .catch(() => {
                this.setData({
                    autoInviteComments: this.autoInviteComments
                });
            });
    },
    showAuToShareIntro() {
        this.setData({
            showAutoIntro: true
        });
    },
    closeAutoIntro() {
        this.setData({
            showAutoIntro: false
        });
    },
    initMaterialTip() {
        var t = parseInt(a.w.getStorageSync('81') || 0);
        if (t < 1) {
            this.setData({
                showMaterialTip: true
            });
            a.w.setStorageSync('81', t + 1);
        }
    },
    forwardPostList() {
        var t = this.$getCurrentProxyUserNo() || (0, a.ae)();
        if (t) {
            (0, a.O)({
                url: a.L.postList,
                params: {
                    owner_user_no: t,
                    from_post_manage: 1
                }
            });
        }
    },
    initMaterialSearchObserver() {
        var { kttHeader: t, openCommentsMaterial: e } = this;
        if (e) {
            this.disconnectMaterialSearchObserver();
            this.observer = this.createIntersectionObserver();
            this.observer
                .relativeToViewport({
                    top: -t.navBarHeight
                })
                .observe('.material-search-container', (t) => {
                    var { intersectionRatio: e } = t || {};
                    0 === e
                        ? this.showHeaderSearch ||
                          this.setData({
                              showHeaderSearch: true
                          })
                        : this.showHeaderSearch &&
                          this.setData({
                              showHeaderSearch: false
                          });
                });
        }
    },
    disconnectMaterialSearchObserver() {
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
    },
    handleExpand() {
        this.setData({
            expanded: true
        });
        if (this.materialHasMore) {
            this.loadMaterialActivityList();
        }
    },
    changeGroupEntry: (0, a.bM)(
        (0, a._)(function () {
            var that = this;
            var { canInGroupUser: e } = that;
            return that
                .$baseRequest({
                    url: '/api/order_comments/owner/switch_group_show_user_entry',
                    $c: true,
                    data: {
                        action: e ? 0 : 1
                    }
                })
                .then(() => {
                    that.setData({
                        canInGroupUser: !e
                    });
                    that.$showToast({
                        title: e ? '已关闭' : '已开启'
                    });
                })
                .catch(() => {
                    that.setData({
                        canInGroupUser: e
                    });
                });
        })
    ),
    closeAutoIntroMask() {
        this.setCloudStorage({
            scene: 126,
            data: true
        });
        this.setData({
            showAutoIntroMask: false
        });
    },
    queryAutomaticInviteContig: (0, a._)(function () {
        var that = this;
        return (0, a.f)((0, s.e3)().catch(a.e), function (e) {
            if (e && e.success) {
                var { autoInviteComments: i } = e.result || {};
                return (0, a.f)(that.getCloudStorage(126), function (e) {
                    that.setData({
                        autoInviteComments: i,
                        showAutoIntroMask: null !== i && !e
                    });
                });
            }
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
.gvj {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 48rpx 32rpx 38rpx;
}
.gvj .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.gvj .chj {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 36rpx;
}
.gvj .chj .dl {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin-left: 8rpx;
}
button,
button::after {
    background-color: initial;
    border: none;
    margin: 0;
    padding: 0;
}
.gvl {
    background-color: #fff;
    width: 100%;
}
.gvl .a2y {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
    width: 100%;
}
.gvl .a2y:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.gvl .a2y .ewj {
    align-items: center;
    color: #151516;
    display: flex;
    flex-shrink: 0;
    font-size: 30rpx;
}
.gvl .a2y .gvm {
    background-color: #ff6722;
    border-radius: 4rpx;
    color: #fff;
    flex-shrink: 0;
    font-size: 22rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 8rpx;
    text-align: center;
    width: 60rpx;
}
.gvl .a2y .a3d {
    align-items: center;
    display: flex;
    flex-grow: 1;
    height: 100%;
    justify-content: flex-end;
}
.gvl .a2y .a3d .dl {
    color: #9c9c9c;
    font-size: 30rpx;
}
.gvl .a2y .a3d .dl.gvn {
    color: #58595b;
}
.gvl .a2y .a3d .dl {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gvl .a2y .a3d .bt {
    margin-right: 36rpx;
}
.gvl .a2y .a3d .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.gvl .gvo {
    align-items: center;
    display: flex;
    height: 128rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.gvl .gvo .gvp {
    padding-bottom: 34rpx;
    padding-top: 32rpx;
}
.gvl .gvo .gvp .b9f {
    align-items: center;
    color: #151516;
    display: flex;
    flex-shrink: 0;
    font-size: 30rpx;
}
.gvl .gvo .gvp .b9f .dac {
    height: 34rpx;
    margin-left: 6rpx;
    width: 60rpx;
}
.gvl .gvo .gvp .gvq {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    font-weight: 400;
    margin-top: 4rpx;
}
.material-search-container .gvr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 32rpx;
}
.fxj {
    left: 112rpx;
    padding: 0 !important;
    position: absolute;
    transform: translateY(-50%);
    width: 416rpx !important;
    z-index: 20;
}
.fxj,
.gvs {
    height: 64rpx !important;
}
.gvs,
.gvt {
    font-size: 28rpx !important;
}
.gvu {
    margin-top: 24rpx;
    width: 100%;
}
.gvu .gvv {
    background-color: #fff;
    width: 100%;
}
.gvu .gvv .gvw {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
    width: 100%;
}
.gvu .gvv .gvw:first-child {
    border-top: none;
}
.gvu .gvv .gvw .gvx {
    padding: 32rpx 0;
}
.gvu .gvv .gvw .gvx .b9f {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.gvu .gvv .gvw .gvx .gvq {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.gvu .gvv .gvw .lq {
    align-items: flex-end;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2443.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 45rpx;
    justify-content: center;
    line-height: 40rpx;
    pointer-events: none;
    position: absolute;
    right: 40rpx;
    top: 50%;
    transform: translateY(41rpx);
    width: 448rpx;
    z-index: 10;
}
.gvu .gvy {
    padding: 8rpx 32rpx;
}
.gvu .gvy,
.gvu .gvy .gvz {
    background-color: #fff;
    width: 100%;
}
.gvu .gvy .gvz {
    border-radius: 16rpx;
    box-shadow: 0 0 16rpx 0 rgba(0, 0, 0, 0.1);
    padding: 24rpx;
}
.gvu .gvy .gvz:not(:last-child) {
    margin-bottom: 24rpx;
}
.gvu .gvy .gvz .cln {
    color: #151516;
    font-size: 32rpx;
    line-height: 48rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gvu .gvy .gvz .g5 {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 1;
    margin-top: 8rpx;
}
.gvu .gvy .gvz .g5 .eo {
    font-size: 28rpx;
    margin-bottom: 4rpx;
}
.gvu .gvy .gvz .si {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
    width: 100%;
}
.gvu .gvy .gvz .si .uz {
    border-radius: 4rpx;
    display: block;
    height: 204rpx;
    margin-right: 12rpx;
    width: 204rpx;
}
.gvu .gvy .gvz .gv0 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 80rpx;
    justify-content: space-between;
    margin-top: 16rpx;
    overflow: hidden;
    padding: 0 24rpx;
    width: 100%;
}
.gvu .gvy .gvz .gv0 .gv1 {
    color: #58595b;
    font-size: 26rpx;
    margin-right: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gvu .gvy .gvz .gv0 .ga {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    width: 112rpx;
}
.gvu .gvy .gvz .gv0 .ga,
.gvu .gvy .gvz .gv0 .gv2 {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
}
.gvu .gvy .gvz .gv0 .gv2 {
    background-color: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    line-height: 1;
    width: 126rpx;
}
.gvu .gv3 {
    align-items: center;
    background-color: #fff;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    line-height: 28rpx;
    padding: 24rpx 0 32rpx;
    width: 100%;
}
.gvu .gv3 .hy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 10rpx;
    transform: rotate(90deg);
    width: 20rpx;
}
.gvu .gv4 {
    height: 24rpx;
    width: 100%;
}
.cy5,
.gv5,
.gvu .gv4 {
    background-color: #fff;
}
.cy5 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx 24rpx 24rpx 0;
    position: fixed;
    right: 0;
    z-index: 10;
}
.cy5 .cy6 {
    display: flex;
}
.cy5 .cy6 .gv6 {
    align-items: center;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    padding-top: 10rpx;
    width: 188rpx;
}
.cy5 .cy6 .gv6 .gv7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ed41.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    margin-bottom: 10rpx;
    width: 44rpx;
}
.cy5 .cy6 .gv6 .dl {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 1;
}
.cy5 .cy6 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    flex-grow: 1;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.gv8 {
    background-color: #fff;
}
.gv9 {
    height: auto !important;
}
.gv_ {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
    margin: -20rpx 0 36rpx;
}
.gv- {
    position: relative;
}
.gwa {
    height: 50vh;
}
.gwb {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.gwb .gwc {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 30rpx;
}
.gwd {
    background: #ff6722;
    border-radius: 4rpx;
    color: #fff;
    display: inline-block;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 1;
    padding: 4rpx 6rpx;
    vertical-align: 10%;
}
.gwe {
    align-items: center;
    display: flex;
    overflow: hidden;
    position: relative;
}
.gwe::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    display: block;
    height: 1px;
    left: 132rpx;
    position: absolute;
    width: calc(100% - 132rpx);
}
.gwf {
    align-items: center;
    display: flex;
    flex: none;
    justify-content: center;
    width: 132rpx;
}
.gwf .gwg {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/954a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.gwf .gwg.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6c2b.png.slim.png');
}
.gwf .gwg.b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0158.png.slim.png');
}
.gwh {
    align-items: center;
    display: flex;
    padding: 24rpx 0;
}
.gwh .gwi {
    border-radius: 8rpx;
    display: block;
    flex: none;
    height: 116rpx;
    width: 116rpx;
}
.gwh .gwk {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 42rpx;
    margin: 0 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.gwl {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gwm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 24rpx;
    text-align: center;
}
.bys {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 16rpx 32rpx !important;
}
.bys .epl {
    border-radius: 8rpx !important;
}
.gwn {
    height: 1068rpx;
    width: 580rpx;
}
.gwo {
    height: 100vh;
    width: 750rpx;
}
</style>
