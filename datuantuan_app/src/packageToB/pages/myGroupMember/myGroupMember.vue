<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <block v-if="tabs.length">
                <v class="c8-">
                    <v @tap.native="VI" class="gnz">
                        <a :src="imgUtil.getCDNImgURL('wx/ed5e')" vClass="gn0"></a>
                        <v class="gn1">
                            <v class="gn2">订阅红包</v>
                            <v class="gn3">引导订阅涨粉神器</v>
                        </v>
                    </v>
                    <v @tap.native="VL" class="gnz">
                        <a :src="imgUtil.getCDNImgURL('wx/0d39')" vClass="gn0"></a>
                        <v class="gn1">
                            <v class="gn2">专属红包</v>
                            <v class="gn3">指定团员发送红包</v>
                        </v>
                    </v>
                </v>
                <v class="gn4" v-if="viewCrmCreatePlan">
                    <v @tap.native="VK($event, { log: '6588963' })" class="b50" data-log="6588963">
                        <v class="left">
                            团员运营
                            <text class="dl">精准划分人群批量发券</text>
                        </v>
                        <v class="right"></v>
                    </v>
                    <v class="dd" v-if="fmtUserGroupDigestList.length">
                        <v
                            @tap.native="navToMemberDetail($event, { userGroupSn: item.userGroupSn })"
                            class="item"
                            :data-user-group-sn="item.userGroupSn"
                            v-for="(item, index) in fmtUserGroupDigestList"
                            :key="index"
                        >
                            <e useNew @onImpr="VM($event, { idx: index })" :data-idx="index">
                                <a lazyLoad :src="item.imgUrl" vClass="gp"></a>
                            </e>

                            <v class="right">
                                <v class="j2">{{ item.userGroupName }}</v>
                                <v class="y5">共{{ item.userCount }}人</v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="fqe" :style="'top: ' + navBarHeight + 'px'">
                    <v class="f8l">
                        <v @tap.native="handleSearch" class="ar4">
                            <v class="epk"></v>
                            <text class="v4">搜索微信昵称/备注</text>
                        </v>
                    </v>
                    <v class="h6">
                        <v
                            @tap.native="onTabChange($event, { tabKey: tabItem.tabKey, tracking: tabItem.tracking })"
                            :class="'tab-item ' + (tabItem.tabKey === activeTabKey ? 'lz' : '')"
                            :data-tab-key="tabItem.tabKey"
                            :data-tracking="tabItem.tracking"
                            v-for="(tabItem, index) in tabs"
                            :key="index"
                        >
                            <v :class="'a97 ' + (tabItem.tabKey === activeTabKey ? 'btv' : '')">
                                <text class="a0o">{{ tabItem.tabName }}</text>
                            </v>
                        </v>
                    </v>
                    <v class="scroll-container" v-if="activeTabKey !== TAB_KEY.ADMIN">
                        <scroll-view scrollX class="a5l" :scrollLeft="scrollLeft" :style="activeTabKey === TAB_KEY.ALL ? 'padding-right:' + tabPaddingRight + 'rpx;' : ''">
                            <v
                                @tap.native="VE($event, { type: SORT_OPTIONS_KEYS[item].key })"
                                class="sort-item"
                                :data-type="SORT_OPTIONS_KEYS[item].key"
                                v-for="(item, index) in optionKeys"
                                :key="index"
                            >
                                <v :class="'gik ' + (sortType === SORT_OPTIONS_KEYS[item].key ? 'aqw' : '')">{{ SORT_OPTIONS_KEYS[item].text }}</v>

                                <v class="dk8" v-if="sortType !== SORT_OPTIONS_KEYS[item].key"></v>

                                <v :class="'dk8 ' + (sortAsc ? 'c3z' : 'bsc')" v-else></v>
                            </v>
                        </scroll-view>
                        <v @tap.native="VG" class="gn5" v-if="activeTabKey === TAB_KEY.ALL">
                            <v class="c2o">筛选</v>
                            <v class="vr"></v>
                        </v>
                    </v>
                </v>
                <v class="b6p">
                    <v :class="'gn8 __' + newbieMaskTargetClass">
                        <v class="gn9" v-if="viewMembers && tabsTotal[activeTabKey]">{{ viewMembers && tabsTotal[activeTabKey] ? '共' + tabsTotal[activeTabKey] + '人' : '' }}</v>
                        <block v-if="followerList.length || hasMore">
                            <s @loadMore="loadMore" :hasMore="hasMore" :loadMoreError="loadMoreError" :noMoreText="followerList.length > 0 ? '没有更多了' : ''" :rootMargin="200">
                                <v class="bsf">
                                    <v class="follower-item-container" v-for="(item, index) in followerList" :key="index">
                                        <v class="h9" v-if="index !== 0"></v>

                                        <uc @gotoSetPerm="gotoSetPerm" :curUserNo="curUserNo" :index="index" :item="item" v-if="activeTabKey === allTabKey.ADMIN"></uc>

                                        <mt
                                            @handleItemClick="goToMemberPortrait($event, { log: '3433078' })"
                                            :curUserNo="curUserNo"
                                            data-log="3433078"
                                            :index="index"
                                            :item="item"
                                            :sortType="sortType"
                                            v-else
                                        ></mt>
                                    </v>
                                </v>
                            </s>
                            <t :deltaHeight="activeTabKey === TAB_KEY.SUBSCRIBED ? 208 : 138"></t>
                        </block>
                    </v>
                    <v class="an9" v-if="activeTabKey === TAB_KEY.ALL || (activeTabKey === TAB_KEY.ADMIN && isSelf) || activeTabKey === TAB_KEY.SUBSCRIBED">
                        <v @tap.native="VC" class="gn-" v-if="activeTabKey === TAB_KEY.SUBSCRIBED">
                            <text>未关注公众号的团员，将无法收到你的团提醒</text>
                            <v class="goa">去处理</v>
                        </v>
                        <v class="pg">
                            <v @tap.native.stop.prevent="Js" class="agb" v-if="activeTabKey === TAB_KEY.ADMIN">设置管理员</v>
                            <button class="gx goc" openType="share" v-if="activeTabKey === TAB_KEY.ADMIN">邀请更多管理员</button>
                            <button class="gx" openType="share" v-else-if="activeTabKey === TAB_KEY.SUBSCRIBED">微信邀请好友订阅</button>
                            <button class="gx god" openType="share" v-else>邀请更多团员</button>
                        </v>
                        <t bgColor="white"></t>
                    </v>
                    <block v-if="followerList && followerList.length">
                        <ua
                            @close="VB"
                            :curUserNo="curUserNo"
                            :item="followerList && followerList.length && followerList[0]"
                            :targetClass="newbieMaskTargetClass"
                            v-if="showNewbieMask"
                        ></ua>
                        <v class="goe" v-else-if="showNewCustomeViewGuideMask && guideStepNumber === 1">
                            <v class="gof">
                                <a src="https://promotion.pddpic.com/promo/ktt/wx/c186.png.slim.png" vClass="h9"></a>
                                <v class="gog">
                                    <v class="dd">共有{{ tabsTotal[activeTabKey] }}人浏览过你的团购或主页，可以点击查看详情哦～</v>
                                    <v @tap.native="VN" class="fiz">我知道了</v>
                                </v>
                            </v>
                            <v class="gn9">{{ viewMembers && tabsTotal[activeTabKey] ? '共' + tabsTotal[activeTabKey] + '人' : '' }}</v>
                            <mt :curUserNo="curUserNo" :index="index" :item="item" :sortType="sortType" v-for="(item, index) in top3MemberList" :key="index"></mt>
                        </v>
                    </block>
                </v>
                <v class="tt" v-if="!followerList.length && !hasMore && !loading">
                    <bw hintText="暂无数据" v-if="activeTabKey === allTabKey.SUBSCRIBED"></bw>
                    <bw hintText="暂无数据" v-else></bw>
                </v>
            </block>
            <v class="tt" v-else-if="!adminPermLoading">
                <bw hintText="暂无权限，请联系团长开通"></bw>
            </v>
            <ub @close="VF($event, { tagId: 'time-selecter' })" @confirm="changeTime($event, { tagId: 'time-selecter' })" id="time-selecter" v-if="showTimeSelecter"></ub>
            <an id="_wxModal"></an>
            <!-- parse <include src="../../e/a/a.wxml"></include> -->
            <block>
                <c @close="handleHelpSellExplationModal" closeType="inner" v-if="showHelpSellExplation">
                    <v class="em0">
                        <v class="t">主动申请帮卖</v>
                        <v class="dd">该功能仅针对团长出，团长申请后会出现在待审核列表中，记得通过哦</v>
                        <v @tap.native.stop.prevent="handleHelpSellExplationModal" class="fp">我知道了</v>
                    </v>
                </c>
            </block>
            <v class="fiu" v-if="showNewCustomeViewGuideMask">
                <v class="fiw" :style="'top: ' + navBarHeight + 'px;'" v-if="guideStepNumber === 2">
                    <a :src="imgUtil.getCDNImgURL('wx/4fd9')" vClass="goi"></a>
                    <a :src="imgUtil.getCDNImgURL('wx/e19c')" vClass="h9"></a>
                    <v class="dd">给潜力团员发券或发放订阅红包有助于活跃和留存哦～</v>
                    <v class="goh">
                        <v @tap.native="VN" class="fiz">我知道了</v>
                    </v>
                </v>
                <v class="fi0" v-if="guideStepNumber === 3">
                    <v class="gof">
                        <a :src="imgUtil.getCDNImgURL('wx/7a0f')" vClass="h9"></a>
                        <v class="dd">
                            <v class="gr">点击邀请更多团员吧～</v>
                            <v @tap.native="VO" class="fiz">我知道了</v>
                        </v>
                    </v>
                    <a :src="imgUtil.getCDNImgURL('wx/ab45')" vClass="ha"></a>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var r = require('../../../c');
var s = require('../../$/i3');
var i = require('../../c');
var { navBarHeight: a } = (0, r.H)();
var o = (0, r.b4)().windowWidth;
(0, r.f_)({
    pageProperties: i.by,
    behaviors: [
        (0, r.bI)({
            mapState: {
                userInfo: r.bL
            }
        }),
        r.s,
        r.cc,
        r.cd,
        r.x
    ],
    initProperties: {
        queryHelpSellData: {
            helpActiveTab: 2,
            searchValue: ''
        },
        cancelAdminPermEditSave: null,
        scene: null,
        adminFollowListModel: null,
        userFollowWithSortModel: null,
        hasLoad: false,
        isFromSellhelp: false,
        selectUserNo: '',
        domInfo: {},
        needUpdataAdminShareInfo: false
    },
    data: {
        title: '我的团员',
        isSelf: true,
        curUserNo: '',
        navBarHeight: a,
        SOURCE_TYPE: i.bz,
        TAB_KEY: i.bA,
        tabs: [],
        activeTabKey: i.bB,
        allTabKey: i.bA,
        followerList: [],
        hasMore: true,
        loadMoreError: false,
        adminPermLoading: true,
        viewMembers: false,
        total: 0,
        tabsTotal: t(t(t(t({}, i.bA.ALL, 0), i.bA.SUBSCRIBED, 0), i.bA.ADMIN, 0), i.bA.BLACK_LIST, 0),
        curIndex: 0,
        shareinfo: {},
        adminShareInfo: null,
        newbieMaskTargetClass: 'newbie-mask-target-class',
        showNewbieMask: false,
        searchInputText: '',
        sortAsc: i.bC,
        sortType: i.S[i.bD].key,
        optionKeys: Object.keys(i.S),
        SORT_OPTIONS_KEYS: i.S,
        scrollLeft: 0,
        tabPaddingRight: 132,
        showTimeSelecter: false,
        timeText: '时间不限',
        startAt: null,
        endAt: null,
        orderCntMax: null,
        orderCntMin: null,
        orderAmtMax: null,
        orderAmtMin: null,
        bringCntMax: null,
        bringCntMin: null,
        showPacketTips: false,
        viewCrmCreatePlan: false,
        fmtUserGroupDigestList: [],
        showNewCustomeViewGuideMask: false,
        top3MemberList: [],
        guideStepNumber: 1
    },
    methods: {
        onSign() {
            var { userInfo: e } = this;
            var { new_visitor_dialog: t } = this.$query;
            this.queryMyAdminPerm(false, () => {
                var s;
                var that = this;
                var [o] = [this.checkPerm('view_members', false)];
                var n = [];
                i.bE.forEach((e) => {
                    if (
                        ((null == e ? void 0 : e.tabKey) === i.bA.ADMIN && this.$getCurrentProxyUserNo()) ||
                        ([i.bA.ALL, i.bA.SUBSCRIBED, i.bA.BLACK_LIST].includes(null == e ? void 0 : e.tabKey) && !o)
                    ) {
                        return true;
                    }
                    n.push({
                        tabKey: null == e ? void 0 : e.tabKey,
                        tabName: e.tabName,
                        tracking: e.tracking
                    });
                });
                var l = n.length ? (null === (s = n[0]) || void 0 === s ? void 0 : s.tabKey) : i.bB;
                if (n.some((e) => (null == e ? void 0 : e.tabKey) === this.$query.tab)) {
                    l = this.$query.tab;
                }
                this.s(
                    {
                        adminPermLoading: false,
                        viewMembers: o,
                        tabs: n,
                        curUserNo: this.$getCurrentProxyUserNo() || e.userNo,
                        isSelf: !this.$getCurrentProxyUserNo(),
                        activeTabKey: l,
                        viewCrmCreatePlan: this.checkPerm('crm_create_plan', false)
                    },
                    (0, r._)(function () {
                        return (0, r.d)(
                            function () {
                                if (n.length) {
                                    that.loadFirstPage();
                                    return (0, r.f)(that.getFollowerCount(true), function () {
                                        that.Vy();
                                    });
                                }
                            },
                            function () {
                                if (l !== i.bA.ADMIN) {
                                    that.VD();
                                }
                                that.updateShareInfo();
                                that.Vz();
                                if (t) {
                                    that.VP();
                                }
                            }
                        );
                    })
                );
            });
            this.VH();
        },
        onUnload() {
            if (this.cancelAdminPermEditSave) {
                this.cancelAdminPermEditSave();
            }
        },
        onShow() {
            if (this.needUpdataAdminShareInfo) {
                this.needUpdataAdminShareInfo = false;
                this.Vz();
            }
            if (this.hasLoad) {
                this.queryGroupDetail();
                this.getFollowerCount();
            }
            uni.updateShareMenu({
                withShareTicket: false
            });
        },
        onShareAppMessage(e) {
            var t;
            var { activeTabKey: s, adminShareInfo: a, curUserNo: o } = this;
            var n = o;
            var { shareinfo: l } = this;
            if ('button' === e.from && s === i.bA.ALL) {
                t = 3137840;
            }
            if ('button' === e.from && s === i.bA.SUBSCRIBED) {
                t = 3137841;
            }
            if ('button' === e.from && a && s === i.bA.ADMIN) {
                uni.updateShareMenu({
                    withShareTicket: true
                });
                this.needUpdataAdminShareInfo = true;
                l = a;
                t = 3137842;
            }
            (0, r.y)({
                page_el_sn: t,
                extParams: {
                    userNo: n
                }
            });
            return r.gk.call(
                this,
                {},
                {
                    scene: this.scene,
                    shareinfo: l
                }
            );
        },
        Vy: (0, r._)(function () {
            var that = this;
            if (!(that.total < 1000)) {
                return (0, r.A)(i.ad, function (t) {
                    var { result: { userGroupDigestList: r = [] } = {}, success: s } = t || {};
                    if (s) {
                        var i = r.filter((e) => e.userCount);
                        that.s({
                            fmtUserGroupDigestList: i
                        });
                    }
                });
            }
        }),
        loadFirstPage: (0, r._)(function (e) {
            if (void 0 === e) {
                e = 10;
            }
            var that = this;
            that.hasLoad = true;
            var {
                activeTabKey: s,
                sortAsc: a,
                sortType: o,
                startAt: n,
                endAt: l,
                orderCntMax: d,
                orderCntMin: h,
                orderAmtMax: u,
                orderAmtMin: c,
                bringCntMax: m,
                bringCntMin: b
            } = that;
            if (s !== i.bA.ADMIN) {
                that.$showLoading({
                    title: '加载中'
                });
                var g = i.bE.find((e) => e.tabKey === s) || {};
                var A = that.getUserFollowWithSortModel();
                A.reset();
                A.updateRequestParams({
                    data: {
                        pageSize: e || 10,
                        type: g.type,
                        searchKeyWord: '',
                        sortAsc: a,
                        sortType: o,
                        startAt: n,
                        endAt: l,
                        orderCntMax: d,
                        orderCntMin: h,
                        orderAmtMax: u,
                        orderAmtMin: c,
                        bringCntMax: m,
                        bringCntMin: b
                    }
                });
                that.s({
                    loading: true,
                    loadMoreError: false
                });
                return (0, r.f)(
                    A.getNextPage()
                        .then((e) => {
                            var { abort: r, list: s, hasMore: i } = e;
                            r ||
                                (uni.pageScrollTo({
                                    scrollTop: 0
                                }),
                                that.s({
                                    followerList: s,
                                    hasMore: i,
                                    loading: false,
                                    top3MemberList: null == s ? void 0 : s.slice(0, 3)
                                }));
                        })
                        .catch(() => {
                            that.s({
                                hasMore: false,
                                loading: false,
                                loadMoreError: true
                            });
                        }),
                    function () {
                        that.$hideLoading();
                    }
                );
            }
            that.loadAdminList(true);
        }),
        fo() {
            this.s({
                followerList: [],
                hasMore: false
            });
        },
        getAdminFollowListModel() {
            this.adminFollowListModel || (this.adminFollowListModel = new i.bF());
            return this.adminFollowListModel;
        },
        loadAdminList(e) {
            if (void 0 === e) {
                e = false;
            }
            var { followerList: t } = this;
            var r = this.getAdminFollowListModel();
            if (e) {
                r.reset();
                r.updateRequestParams({
                    data: {
                        searchKeyWord: ''
                    }
                });
            }
            this.s({
                loading: true,
                loadMoreError: false
            });
            r.getNextPage()
                .then((r) => {
                    var { abort: s, hasMore: i, list: a = [], pageNumber: o } = r;
                    s ||
                        (this.s({
                            followerList: 1 === o ? a : t.concat(a),
                            hasMore: i,
                            loading: false
                        }),
                        a.length > 0 &&
                            e &&
                            uni.pageScrollTo({
                                scrollTop: 0
                            }));
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        loading: false,
                        loadMoreError: true
                    });
                });
        },
        getUserFollowWithSortModel() {
            this.userFollowWithSortModel || (this.userFollowWithSortModel = new i.bG());
            return this.userFollowWithSortModel;
        },
        loadMore() {
            var { followerList: e = [], activeTabKey: t, loadMoreError: r } = this;
            if (t !== i.bA.ADMIN) {
                if (r) {
                    this.s({
                        loadMoreError: false
                    });
                }
                return this.getUserFollowWithSortModel()
                    .getNextPage()
                    .then((t) => {
                        var { pageNumber: r, abort: s, list: i = [], hasMore: a } = t;
                        s ||
                            this.s({
                                followerList: 1 === r ? i : e.concat(i),
                                hasMore: a
                            });
                    })
                    .catch(() => {
                        this.s({
                            hasMore: false,
                            loadMoreError: true
                        });
                    });
            }
            this.loadAdminList();
        },
        getFollowerCount: (0, r._)(function (a) {
            if (void 0 === a) {
                a = false;
            }
            var that = this;
            return (0, r.G)(
                (0, r.o)(function () {
                    return (0, r.A)(s.g, function (r) {
                        var { total: s, adminCnt: n, helpSellCnt: l, blacklistCnt: d, subscribeCnt: h } = r || {};
                        var u = {
                            total: s || 0,
                            tabsTotal: t(t(t(t({}, i.bA.ALL, s || 0), i.bA.SUBSCRIBED, h || 0), i.bA.ADMIN, n || 0), i.bA.BLACK_LIST, d || 0)
                        };
                        if (a && !that.isFromSellhelp && that.$query.guide_type && !l && that.activeTabKey === i.bB) {
                            u.showNewbieMask = true;
                            that.isFromSellhelp = true;
                        }
                        that.s(e({}, u));
                    });
                }, r.q)
            );
        }),
        handleSearch() {
            this.$click({
                page_el_sn: i.bH.searchInputEle
            });
            var { activeTabKey: e, sortAsc: t, sortType: s, startAt: a, endAt: o } = this;
            (0, r.O)({
                url: r.L.myGroupMemberSearch,
                params: {
                    activeTabKey: e,
                    sortAsc: t,
                    sortType: s,
                    startAt: a,
                    endAt: o
                }
            });
        },
        gotoSetPerm(e) {
            if (this.$getCurrentProxyUserNo()) {
                (0, r.h)({
                    title: '无权限',
                    icon: 'none'
                });
            } else {
                var { index: s, item: i } = (0, r.g)(e);
                var { userNo: a } = i;
                if (this.cancelAdminPermEditSave) {
                    this.cancelAdminPermEditSave();
                }
                this.cancelAdminPermEditSave = r.J.listenOnce(186, (e) => {
                    var { permissionMap: r = {} } = e;
                    var i = this.followerList[s];
                    i.permissionVolist = Object.keys(r).map((e) => r[e]);
                    this.s(t({}, 'followerList[' + s + ']', i));
                });
                this.selectUserNo = a;
                (0, r.O)({
                    url: r.L.setAdminPerm,
                    params: {
                        user_no: a
                    }
                });
            }
        },
        updateShareInfo: (0, r._)(function () {
            var that = this;
            var { curUserNo: t } = that;
            var s = t;
            return (0, r.G)(
                (0, r.o)(function () {
                    return (0, r.f)(i.aK.call(that, s), function (t) {
                        that.s({
                            shareinfo: t
                        });
                    });
                }, r.q)
            );
        }),
        Vz: (0, r._)(function () {
            var that = this;
            var { curUserNo: t, isSelf: s } = that;
            var a = t;
            return (0, r.G)(
                (0, r.o)(function () {
                    return (0, r.f)(
                        s
                            ? i.aK.call(that, a, {
                                  shareScene: 7
                              })
                            : null,
                        function (t) {
                            that.s({
                                adminShareInfo: t
                            });
                            that.scene = 7;
                        },
                        !s
                    );
                }, r.q)
            );
        }),
        onPullDownRefresh() {
            this.VA();
            setTimeout(() => {
                uni.stopPullDownRefresh();
            });
        },
        onTabChange(e) {
            var { activeTabKey: t } = this;
            var { tabKey: s, tracking: a } = (0, r.g)(e || {});
            var o = s || i.bB;
            if (t !== o) {
                if (a) {
                    this.$click({
                        page_el_sn: a
                    });
                }
                this.VA(o);
            }
        },
        VA(e) {
            if (void 0 === e) {
                e = '';
            }
            if ((e = e || this.activeTabKey) === i.bA.ALL) {
                var t = this.zpSelectComponent('#time-selecter') || {};
                if (t.resetTime) {
                    t.resetTime();
                }
            } else {
                this.VF();
            }
            this.s(
                {
                    activeTabKey: e,
                    followerList: [],
                    hasMore: true,
                    sortType: i.S.RECENTLY_VIEWED.key,
                    sortAsc: i.bC,
                    timeText: '时间不限',
                    startAt: null,
                    endAt: null,
                    orderCntMax: null,
                    orderCntMin: null,
                    orderAmtMax: null,
                    orderAmtMin: null,
                    bringCntMax: null,
                    bringCntMin: null,
                    scrollLeft: 0
                },
                () => {
                    this.loadFirstPage();
                    this.getFollowerCount();
                    if (e !== i.bA.ADMIN && 0 === Object.keys(this.domInfo).length) {
                        this.VD();
                    }
                }
            );
        },
        VB() {
            this.s({
                showNewbieMask: false
            });
        },
        goToMemberPortrait(e) {
            var { item: t } = (0, r.g)(e);
            this.standardLogClick(e);
            if (t && t.userNo) {
                this.selectUserNo = t.userNo;
                (0, r.O)({
                    url: r.L.memberPortrait,
                    params: {
                        follower_user_no: t.userNo
                    }
                });
            }
        },
        VC() {
            (0, r.O)({
                url: r.L.guideFollow
            });
        },
        VD() {
            uni.createSelectorQuery()
                .in(this)
                .selectAll('.sort-item')
                .boundingClientRect((r) => {
                    if (r) {
                        r.map((r) => {
                            var { width: s, left: i } = r;
                            var a = r.dataset.type;
                            this.domInfo = e(
                                e({}, this.domInfo),
                                {},
                                t({}, a, {
                                    tabWidth: s,
                                    tabLeft: i
                                })
                            );
                        });
                    }
                })
                .exec();
        },
        VE(e) {
            var { type: t } = (0, r.g)(e);
            var s = false;
            if (t === this.sortType) {
                s = !this.sortAsc;
            }
            this.VF();
            var a = {
                followerList: [],
                sortType: t,
                sortAsc: s
            };
            if (this.domInfo[t]) {
                var { tabWidth: n, tabLeft: l } = this.domInfo[t];
                var d = this.activeTabKey === i.bA.ALL ? o - (0, r.I)(132) : o;
                a.scrollLeft = l + n / 2 - d / 2;
            }
            this.s(a, () => {
                this.loadFirstPage();
                this.getFollowerCount();
            });
        },
        VF() {
            this.s({
                showTimeSelecter: false
            });
        },
        VG() {
            this.$click({
                page_el_sn: i.bH.searchTimeBtnEle
            });
            var { showTimeSelecter: e } = this;
            this.s({
                showTimeSelecter: !e
            });
        },
        changeTime(e) {
            var { text: t, startAt: s, endAt: i, orderCntMax: a, orderCntMin: o, orderAmtMax: n, orderAmtMin: l, bringCntMax: d, bringCntMin: h } = (0, r.g)(e);
            this.s(
                {
                    timeText: t,
                    startAt: s,
                    endAt: i,
                    showTimeSelecter: false,
                    orderCntMax: a,
                    orderCntMin: o,
                    orderAmtMax: n,
                    orderAmtMin: l,
                    bringCntMax: d,
                    bringCntMin: h
                },
                () => {
                    this.loadFirstPage();
                    this.getFollowerCount();
                }
            );
        },
        Js() {
            var { activeTabKey: e } = this;
            if (e === i.bA.ADMIN) {
                (0, r.O)({
                    url: r.L.setAdmin,
                    params: {
                        type: 'admin'
                    }
                });
            }
        },
        queryGroupDetail: (0, r._)(function () {
            var that = this;
            if (that.selectUserNo) {
                return (0, r.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, i.bI),
                                {},
                                {
                                    data: {
                                        userNo: that.selectUserNo
                                    }
                                }
                            )
                        )
                        .catch(r.e),
                    function (r) {
                        if (r && r.result) {
                            var { activeTabKey: a, followerList: o } = that;
                            var { followerInfo: n } = r.result;
                            var { isAdmin: l, isBlacklist: d, fromRemark: h, userNo: u } = n;
                            delete n.avatar;
                            delete n.nickName;
                            var c = o.findIndex((e) => e.userNo === u);
                            if (c < 0) {
                                return;
                            }
                            var m = o[c] || {};
                            if ((a === i.bA.ADMIN && !l) || (a === i.bA.BLACK_LIST && !d)) {
                                o.splice(c, 1);
                                return void that.s({
                                    followerList: o
                                });
                            }
                            that.s(
                                t(
                                    {},
                                    'followerList[' + c + ']',
                                    e(
                                        e(e({}, m), n),
                                        {},
                                        {
                                            remark: h
                                        }
                                    )
                                )
                            );
                        }
                    }
                );
            }
        }),
        VH() {
            var e = r.w.getStorageSync('66') || false;
            this.s({
                showPacketTips: !e
            });
        },
        VI() {
            this.$click({
                page_el_sn: i.bH.subscribeBtnEle
            });
            try {
                r.w.setStorageSync('66', true);
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
            this.s({
                showPacketTips: false
            });
            (0, r.O)({
                url: r.L.subscribeRedPacket
            });
        },
        VJ() {
            this.$impr({
                page_el_sn: i.bH.subscribeBtnEle
            });
        },
        VK(e) {
            this.standardLogClick(e);
            (0, r.O)({
                url: r.L.crmMemberMarketing
            });
        },
        navToMemberDetail(e) {
            var { userGroupSn: t } = (0, r.g)(e);
            var s = (this.fmtUserGroupDigestList || []).find((e) => e.userGroupSn === t);
            if (t === i.a7) {
                this.$eventChannel.cancel(331);
                this.$eventChannel.emitPromise(331, {
                    subUserGroupDigest: null == s ? void 0 : s.subUserGroupDigest
                });
            }
            (0, r.O)({
                url: r.L.crmMemberDetail,
                params: {
                    user_group_sn: t
                }
            });
            this.$click({
                page_el_sn: i.bH.recommendCrowd,
                extParams: {
                    user_group_sn: t
                }
            });
        },
        VL() {
            this.$click({
                page_el_sn: i.bH.exclusiveRedPacket
            });
            (0, r.O)({
                url: r.L.exclusiveRedPacket
            });
        },
        VM(e) {
            var { idx: t } = (0, r.g)(e);
            var s = this.fmtUserGroupDigestList[t];
            this.$impr({
                page_el_sn: i.bH.recommendCrowd,
                extParams: {
                    user_group_sn: s.userGroupSn
                }
            });
        },
        VN() {
            this.s({
                guideStepNumber: this.guideStepNumber + 1
            });
        },
        VO() {
            this.s({
                guideStepNumber: -1,
                showNewCustomeViewGuideMask: false
            });
            this.setCloudStorage({
                scene: 87,
                data: true
            });
        },
        VP: (0, r._)(function () {
            var that = this;
            return (0, r.f)(that.getCloudStorage(87).catch(r.e), function (t) {
                t ||
                    that.s({
                        showNewCustomeViewGuideMask: true
                    });
            });
        })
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
.c8- {
    background: #fff;
    justify-content: space-between;
    padding: 32rpx 24rpx;
    width: 100%;
}
.c8-,
.c8- .gnz {
    align-items: center;
    display: flex;
}
.c8- .gnz {
    background-color: rgba(0, 0, 0, 0.031);
    border-radius: 8rpx;
    height: 136rpx;
    padding: 32rpx 16rpx;
    width: 344rpx;
}
.c8- .gnz .gn0 {
    height: 72rpx;
    width: 72rpx;
}
.c8- .gnz .gn1 {
    height: 72rpx;
    margin-left: 16rpx;
}
.c8- .gnz .gn1 .gn2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    position: relative;
    width: 136rpx;
}
.c8- .gnz .gn1 .gn3 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.gn4 {
    background-color: #fff;
    line-height: 1;
    margin: 24rpx 0;
    padding: 32rpx 0;
}
.gn4 .b50 {
    height: 32rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.gn4 .b50,
.gn4 .b50 .left {
    align-items: center;
    display: flex;
}
.gn4 .b50 .left {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.gn4 .b50 .left .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    margin-left: 12rpx;
}
.gn4 .b50 .right {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.gn4 .dd {
    display: flex;
    margin-top: 24rpx;
    overflow-x: scroll;
}
.gn4 .dd .item {
    background: rgba(0, 0, 0, 0.031);
    border-radius: 4px;
    display: flex;
    flex-shrink: 0;
    margin-right: 16rpx;
    padding: 32rpx 24rpx 32rpx 16rpx;
    width: 230rpx;
}
.gn4 .dd .item:first-of-type {
    margin-left: 24rpx;
}
.gn4 .dd .item .gp {
    height: 30rpx;
    margin-top: -2rpx;
    width: 30rpx;
}
.gn4 .dd .item .right {
    margin-left: 4rpx;
    white-space: nowrap;
}
.gn4 .dd .item .right .j2 {
    color: #151516;
    font-size: 26rpx;
    margin-bottom: 12rpx;
}
.gn4 .dd .item .right .y5 {
    color: #9c9c9c;
    font-size: 22rpx;
}
.fqe {
    position: -webkit-sticky;
    position: sticky;
    z-index: 201;
}
.fqe .h6 {
    background-color: #fff;
    border-bottom: 1px solid #f4f4f4;
    display: flex;
    flex-wrap: nowrap;
    height: 96rpx;
    justify-content: space-around;
    overflow-x: scroll;
    overflow-y: hidden;
    width: auto;
}
.fqe .h6 .tab-item {
    align-items: center;
    color: #58595b;
    display: flex;
    height: 100%;
    justify-content: center;
    position: relative;
}
.fqe .h6 .tab-item.lz {
    color: var(--theme-color-green, #07c160);
}
.fqe .h6 .tab-item.lz .a0o {
    font-weight: 500;
}
.fqe .h6 .tab-item .a0o {
    font-size: 32rpx;
    word-break: keep-all;
}
.fqe .h6 .tab-item .a97 {
    align-items: center;
    display: flex;
    height: 100%;
}
.fqe .h6 .tab-item .a97.btv {
    border-bottom: 2px solid var(--theme-color-green, #07c160);
    border-top: 2px solid transparent;
}
.fqe .scroll-container {
    align-items: center;
    border-bottom: 1px solid #f4f4f4;
    display: flex;
    font-size: 28rpx;
    height: 80rpx;
    position: relative;
}
.fqe .scroll-container .a5l {
    background: #fff;
    height: 100%;
    white-space: nowrap;
}
.fqe .scroll-container .a5l .sort-item {
    align-items: center;
    display: inline-flex;
    height: 80rpx;
    justify-content: center;
    width: 174rpx;
}
.fqe .scroll-container .a5l .sort-item .gik {
    color: #58595b;
    font-size: 28rpx;
}
.fqe .scroll-container .a5l .sort-item .gik.aqw {
    color: var(--theme-color-green, #07c160);
}
.fqe .scroll-container .a5l .sort-item .dk8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8046.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 8rpx;
    width: 14rpx;
}
.fqe .scroll-container .a5l .sort-item .dk8.c3z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9c89.png.slim.png');
}
.fqe .scroll-container .a5l .sort-item .dk8.bsc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fb4a.png.slim.png');
}
.fqe .scroll-container .gn5 {
    align-items: center;
    background-color: #fff;
    box-shadow: -10px 0 7px #fff;
    display: flex;
    height: 40rpx;
    justify-content: space-between;
    padding-right: 20rpx;
    position: absolute;
    right: 0;
}
.fqe .scroll-container .gn5 .c2o {
    color: #58595b;
    line-height: 40rpx;
    padding: 0 12rpx;
    text-align: center;
}
.fqe .scroll-container .gn5 .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c12e.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    width: 32rpx;
}
.fqe .f8l {
    background-color: #fff;
    justify-content: space-between;
    padding: 24rpx 24rpx 0;
}
.fqe .f8l,
.fqe .f8l .ar4 {
    align-items: center;
    display: flex;
}
.fqe .f8l .ar4 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    color: #151516;
    flex: 1;
    font-size: 32rpx;
    justify-content: center;
    line-height: 48rpx;
    overflow: hidden;
    padding: 16rpx;
}
.fqe .f8l .ar4 .epk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1400.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.fqe .f8l .ar4 .v4 {
    color: #9c9c9c;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.tt {
    background-color: #fff;
}
.b6p {
    position: relative;
}
.b6p .gn8 .gn9 {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    font-size: 26rpx;
    height: 58rpx;
    line-height: 58rpx;
    padding-left: 24rpx;
}
.b6p .gn8 .bsf {
    background-color: #fff;
}
.b6p .gn8 .bsf .h9 {
    background: #f4f4f4;
    height: 2rpx;
    width: 100%;
}
.b6p .an9 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 2;
}
.b6p .an9 .gn- {
    align-items: center;
    background: #fff9e4;
    color: #ff7300;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 24rpx;
}
.b6p .an9 .gn- .goa {
    border: 1px solid rgba(255, 114, 44, 0.3);
    border-radius: 4rpx;
    font-size: 24rpx;
    margin-top: -1px;
    padding: 8rpx;
}
.b6p .an9 .pg {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin: 24rpx;
}
.b6p .an9 .agb {
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    font-weight: 400;
    margin-right: 24rpx;
    width: 340rpx;
}
.b6p .an9 .agb,
.b6p .an9 .gx {
    align-items: center;
    display: flex;
    height: 90rpx;
    justify-content: center;
}
.b6p .an9 .gx {
    background-color: var(--theme-color-green, #07c160);
    border: none;
    border-radius: 8rpx;
    color: #fff;
    font-size: 36rpx;
    margin: 0;
    padding: 0;
    width: 702rpx;
}
.b6p .an9 .gx.goc {
    font-size: 34rpx;
    width: 340rpx;
}
.b6p .an9 .gx:after {
    content: none;
}
.b6p .an9 .gx.god {
    flex: auto;
}
.b6p .an9 .gx image {
    display: block;
    height: 30rpx;
    margin-right: 14rpx;
    width: 30rpx;
}
.b6p .goe {
    background-color: #fff;
    border-radius: 16rpx;
    left: 24rpx;
    position: absolute;
    right: 24rpx;
    top: 0;
    z-index: 1000;
}
.b6p .goe .gn9 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    font-size: 26rpx;
    height: 58rpx;
    line-height: 58rpx;
    padding-left: 24rpx;
}
.b6p .goe .gof {
    align-items: flex-start;
    display: flex;
    left: 275rpx;
    position: absolute;
    top: -330rpx;
}
.b6p .goe .h9 {
    height: 314rpx;
    width: 47rpx;
}
.b6p .goe .gog {
    margin-left: 32rpx;
    width: 340rpx;
}
.b6p .goe .dd {
    color: #fff;
    font-size: 36rpx;
    line-height: 52rpx;
    margin-bottom: 42rpx;
}
.fiz {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    width: 144rpx;
}
.fiu {
    background-color: rgba(0, 0, 0, 0.6);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 999;
}
.fiu .fiw {
    left: 24rpx;
    position: absolute;
    right: 24rpx;
}
.fiu .fiw .dd {
    margin: 32rpx auto;
    width: 492rpx;
}
.fiu .fiw .h9 {
    display: block;
    height: 111rpx;
    margin: 12rpx auto 0;
    width: 22rpx;
}
.fiu .fiw .goh {
    display: flex;
    justify-content: center;
}
.fiu .fiw .goi {
    display: block;
    height: 200rpx;
    width: 702rpx;
}
.fiu .fiw .dd {
    color: #fff;
    font-size: 36rpx;
    line-height: 52rpx;
    text-align: center;
}
.fiu .fi0 {
    bottom: 24rpx;
    left: 24rpx;
    position: absolute;
    right: 24rpx;
}
.fiu .fi0 .ha {
    display: block;
    height: 138rpx;
    width: 702rpx;
}
.fiu .fi0 .gof {
    align-items: flex-start;
    display: flex;
    margin-bottom: 12rpx;
    margin-left: 275rpx;
}
.fiu .fi0 .h9 {
    height: 210rpx;
    width: 47rpx;
}
.fiu .fi0 .dd {
    margin-left: 32rpx;
}
.fiu .fi0 .gr {
    color: #fff;
    font-size: 36rpx;
    line-height: 52rpx;
    margin-bottom: 32rpx;
}
</style>
