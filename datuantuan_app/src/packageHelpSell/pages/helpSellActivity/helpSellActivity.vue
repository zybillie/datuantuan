<template>
    <view>
        <r style="display: contents">
            <v @touchend.native="$onPageViewTouchEnd" class="eo-">
                <el
                    customBackHandle
                    usePlace
                    @back="handleCustomBack"
                    @home="customGoHome"
                    :customHomeHandle="fromQjlBlitz"
                    customHomeText="点击进入主页"
                    :title="searchStickied || searchValue ? '' : '可帮卖的团'"
                    :useTitleLogo="searchValue"
                >
                    <v class="t7" v-if="searchStickied">
                        <v @tap.native="b8" class="czu">搜索团购标题</v>
                    </v>
                </el>
                <v style="background: #fff" v-if="!searchValue">
                    <n5></n5>
                    <n6></n6>
                </v>
                <v class="help-activity-page" v-if="!searchValue">
                    <v class="byr">
                        <v @tap.native="b8($event, { value: searchValue })" class="ar4" :data-value="searchValue">
                            <v class="epk"></v>
                            <block v-if="searchValue">
                                <v class="lk">{{ searchValue }}</v>
                                <v @tap.native.stop.prevent="b8" class="ar_"></v>
                            </block>
                            <text class="v4" v-else>搜索团购标题</text>
                        </v>
                        <v @tap.native="handleToRecords" class="bkw">
                            <v class="epa">帮卖记录</v>
                            <v class="d7"></v>
                        </v>
                    </v>
                </v>
                <v class="dh8" :style="'top: ' + (kttHeader.navBarHeight - 1) + 'px'">
                    <v class="help-activity-page" v-if="searchValue">
                        <v class="byr">
                            <v @tap.native="b8($event, { value: searchValue })" class="ar4" :data-value="searchValue">
                                <v class="epk"></v>
                                <block v-if="searchValue">
                                    <v class="lk">{{ searchValue }}</v>
                                    <v @tap.native.stop.prevent="b8" class="ar_"></v>
                                </block>
                                <text class="v4" v-else>搜索团购标题</text>
                            </v>
                        </v>
                    </v>
                    <e useNew log="5213716" v-if="tabList.length > 1">
                        <v class="second-tab" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                            <scroll-view enableFlex scrollX class="dk7" v-if="tabList.length > 1">
                                <v :class="tabList.length > 3 ? '' : 'tab-wrap'" v-for="(item, index) in tabList" :key="index">
                                    <e useNew :extParams="item.extParams" :log="item.impr">
                                        <v
                                            @tap.native="handleChangeType($event, { tracking: item.tracking, type: item.type })"
                                            :class="'epg ' + (index === 0 ? 'eph' : '') + ' ' + (item.type === sortType ? 'lz' : '')"
                                            :data-tracking="item.tracking"
                                            :data-type="item.type"
                                            :style="item.type === sortType ? item.activeTabStyle : item.tabStyle"
                                        >
                                            <a :externalStyle="item.iconStyle" :src="item.icon" :webp="false" v-if="item.icon"></a>
                                            {{ item.tabLabel }}
                                        </v>
                                    </e>

                                    <v
                                        @tap.native.stop.prevent="handleHideGuideTips"
                                        class="epj"
                                        v-if="showSortGuideTips && freqShowStore[FREQUENCY_SHOW_KEY.helpSellShowSortType].show"
                                    ></v>
                                </v>
                            </scroll-view>
                            <scroll-view enableFlex scrollX class="epe" v-if="subTabMap[sortType].list && subTabMap[sortType].list.length">
                                <v class="epf">
                                    <v
                                        @tap.native="handleChangeSubTab($event, { code: subTab })"
                                        :class="'a9- ' + (subTabMap[sortType].active.subTabCode === subTab.subTabCode ? 'lz' : '')"
                                        :data-code="subTab"
                                        v-for="(subTab, subTabIndex) in subTabMap[sortType].list"
                                        :key="subTabIndex"
                                    >
                                        {{ subTab.subTabLabel }}
                                    </v>
                                </v>
                            </scroll-view>
                        </v>
                    </e>
                    <n2 @onSearch="handleSearch" scene="2" :searchValue="searchValue" v-if="searchValue"></n2>
                </v>
                <v style="min-height: 100vh">
                    <n3></n3>
                    <n8
                        @clickTopingItem="clickTopingItem"
                        :oftenSoldSupplyOwnerUerNo="oftenSoldSupplyOwnerUerNo"
                        pageElSn="9661060"
                        pageSectionSn="9661059"
                        tab="9999"
                        :tableName="sortType"
                        v-if="sortType === 3 || sortType === 300"
                    ></n8>
                    <hy
                        enableSimilarRec
                        hadPromiseTag
                        showSubscribe
                        isNeedQuery
                        keepHelpSelledItem
                        showFeedsOp
                        :activitySrc="'help_sell_activity_sort_type_' + sortType"
                        @firstPageLoaded="firstPageLoaded($event, { tagId: 'helpsellFeeds' })"
                        @handleObserve="handleObserve($event, { tagId: 'helpsellFeeds' })"
                        @handleShowPublicPraise="cL($event, { tagId: 'helpsellFeeds' })"
                        @handleShowTips="handleShowTips($event, { tagId: 'helpsellFeeds' })"
                        @toggleEmpty="toggleEmpty($event, { tagId: 'helpsellFeeds' })"
                        :canCreateModifyGroup="canCreateModifyGroup"
                        :currentTab="currentTab"
                        :helpSellFeedsSupportCardAb="helpSellFeedsSupportCardAb"
                        helpSellScene="helpSellActivity"
                        id="helpsellFeeds"
                        :lastLookData="lastLookData"
                        :queryParams="queryParams"
                        :recUniversalSrc="searchValue ? searchRecUniversalSrc : recUniversalSrc"
                        :showObserve="sortType === SORT_TYPE.new && isSelf && !queryParams.keyword"
                        :trackingData="trackingData"
                    ></hy>
                </v>
                <v class="tt" v-if="emptyVisible">
                    <bw hintText="您暂时还没有可帮卖的团" type="search"></bw>
                </v>
                <eb @close="cL" :publicPraiseInfo="publicPraiseInfo" :showPublicPraisePopup="freqShowStore[FREQUENCY_SHOW_KEY.showPublicPraisePopup]" v-if="showPublicPraise"></eb>
                <n7 @close="hideAcceptQjlBlitz" v-if="showAcceptQjlBlitz"></n7>
                <e6 @close="handleCloseHelpSellMission" :todayMission="todayMission" v-if="showBackDialog"></e6>
                <an id="_wxModal"></an>
                <v @touchmove.native.stop.prevent="emptyFunction" class="epp" :style="'padding-top: ' + kttHeader.navBarHeightRpx + 'rpx'" v-if="showLhbGuide">
                    <a @tap.native.stop.prevent="handleCloseLhbGuide" src="/static/packageHelpSell/pages/helpSellActivity/wx/e857.png" vClass="ba8"></a>
                </v>
            </v>
            <c @close="closeRelationPopDialog" closeType="inner" v-if="showHsellRetainPopup">
                <v class="epq">
                    <v class="epr">开个团再走吧</v>
                    <v class="eps">
                        <v class="e0d"></v>
                        <v class="cz_">每天百万团长开团，好评如潮</v>
                        <v class="e0d"></v>
                    </v>
                    <v class="ok">
                        <v class="a02 ept">
                            <a src="/static/packageHelpSell/pages/helpSellActivity/wx/b53b.png" vClass="c56" :webp="false"></a>
                            赚到第一桶金(20万)
                        </v>
                        <v class="a02">佣金超高(2万)</v>
                        <v class="a02">推荐团超好卖(8万)</v>
                        <v class="a02">后悔开晚了(10万+)</v>
                    </v>
                    <v @tap.native="handleInitFeeds" class="ck4">去开团</v>
                </v>
            </c>
            <n4 @onClose="setDataBooleanChange($event, { path: 'showPromisePanel' })" data-path="showPromisePanel" :qrCodeUrl="qrCodeUrl" :showPromisePanel="showPromisePanel"></n4>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var r = require('../../$/a5');
var s = require('../../c');
var l = {
    navToActivityEle: 4467148,
    directHelpSell: 4467150,
    editHelpSell: 4467149,
    searchEle: 5213722,
    helpSellRecord: 5213802,
    avatarEle: 5220060,
    qjlBlitzSuccess: 5472334,
    publicPraise: 6194717
};
(0, r.p)({
    pageProperties: s.z,
    mixins: [a.gf, a.hK, a.gZ, s.B, a.gy, a.hh, a.gl],
    pullDownRefresh: false,
    hasQueryPop: false,
    preSearchValue: '',
    realSearchKey: '',
    searchStickyObserverCancel: null,
    data: {
        currentTab: s.F.canTab,
        searchStickied: false,
        tabList: [],
        SORT_TYPE: s.J,
        shareInfo: {},
        queryParams: {},
        shareTrackingInfo: {
            poster: 4376104,
            share: 4376105
        },
        subTabMap: {},
        searchValue: '',
        searchRecUniversalSrc: '64',
        recUniversalSrc: '17',
        sortType: s.J.comprehensive,
        emptyVisible: false,
        showPromisePanel: false,
        observeItem: {
            observeNum: 0,
            lastCreatedAt: 0,
            firstCreatedAt: 0
        },
        lastLookData: {},
        trackingData: l,
        freqShowStore: {
            27: false,
            helpSellMission: {
                show: false,
                frequency: 2
            },
            helpSellShowSortType: {
                show: false,
                frequency: 2
            },
            blackHelpSellerModal: {
                show: false,
                queuePriority: 1
            }
        },
        hotSuggestGuideEntry: false,
        showBackDialog: false,
        FREQUENCY_SHOW_KEY: {
            showPublicPraisePopup: 27,
            helpSellMission: 'helpSellMission',
            helpSellShowSortType: 'helpSellShowSortType',
            blackHelpSellerModal: 'blackHelpSellerModal'
        },
        qrCodeUrl: '',
        showHsellRetainPopup: false,
        fromQjlBlitz: false,
        showSortGuideTips: false,
        isSelf: false,
        oftenSoldSupplyOwnerUerNo: '',
        helpSellFeedsSupportCardAb: false
    },
    onLoad: (0, a._)(function () {
        var that = this;
        that.checkFromQjlBlitz();
        var { keyword: r = '', is_from_growth_progress: s, show_lhb_guide: l, original_keyword: i } = that.$query;
        var o = (0, a.ae)();
        that.preSearchValue = i;
        (0, a.g2)();
        that.checkFrequencyShow();
        return (0, a.f)(that.queryCanHsellActivityShowTabList().catch(a.e), function (i) {
            var { tabList: h = [], defaultType: n, subTabMap: c, qrCodeUrl: p } = i || {};
            var d = (that.$getCurrentProxyUserNo() || o) === o;
            var u = {
                searchValue: r,
                isSelf: d,
                subTabMap: c,
                qrCodeUrl: p,
                showLhbGuide: !!l,
                tabList: h.map((e) =>
                    t(
                        t({}, e),
                        {},
                        {
                            extParams: {
                                tab: 999
                            }
                        }
                    )
                ),
                comprehensiveTab: 'all'
            };
            if (!s && h.length && d) {
                var S = that.queryObserveStorage();
                Object.assign(u, S);
            } else {
                if (void 0 !== n) {
                    Object.assign(u, {
                        sortType: n
                    });
                }
            }
            that.setData(u);
            that.reloadData(r);
            a.J.listen(300, (t) => {
                var { activityNo: a, isBookmarked: r } = t;
                var s = that.zpSelectComponent('#helpsellFeeds');
                if (s) {
                    s.changeActivityCollectState(a, r);
                }
            });
            that.initPersonalShow();
            that.am();
            that.stickySearchObserve();
            a.b0
                .getResult()
                .then((t) => {
                    that.setData({
                        helpSellFeedsSupportCardAb: t.helpSellFeedsSupportCardAb
                    });
                })
                .catch(a.e);
            (0, a.hL)({
                cpAutoEmit: {
                    helpSellFeedsSupportCardAb: a.hM.helpSellFeedsSupportCardAb
                }
            });
        });
    }),
    onUnload() {
        a.J.cancel(252);
        a.J.cancel(300);
        if (this.searchStickyObserverCancel) {
            this.searchStickyObserverCancel();
        }
        var { observeItem: e, lastLookData: r, isSelf: s } = this;
        if (s) {
            var { observeNum: l, lastCreatedAt: i, firstCreatedAt: o } = e;
            var h = t({}, r);
            if (l > 10) {
                h = t(
                    t({}, h),
                    {},
                    {
                        lastCreatedAt: i,
                        firstCreatedAt: o,
                        observeNum: l,
                        leaveTime: new Date().getTime()
                    }
                );
            }
            a.w.setStorage({
                key: '67',
                data: h
            });
        }
        this.handleHideGuideTips();
    },
    onPullDownRefresh() {
        this.reloadData(this.realSearchKey);
        this.pullDownRefresh = true;
    },
    onShareAppMessage() {
        return this.$share({
            defaultShareInfo: {
                imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/174f.png.slim.png',
                title: '为你推荐快团团明星团，快来看看吧',
                path: a.L.todayStarCaptains
            }
        });
    },
    stickySearchObserve() {
        this.searchValue ||
            (this.searchStickyObserverCancel = (0, a.gR)({
                target: '.help-activity-page',
                context: this,
                slideIn: () => {
                    this.setData({
                        searchStickied: false
                    });
                },
                slideOut: () => {
                    this.setData({
                        searchStickied: true
                    });
                }
            }));
    },
    queryCanHsellActivityShowTabList: (0, a._)(function () {
        var e;
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_rec/rec_feeds/query_can_hsell_activity_show_tab_list',
                    method: 'POST',
                    $c: true,
                    $s: true,
                    $e: true
                })
                .catch(a.e),
            function (l) {
                var i;
                var o = (0, a.k)((l = l || {}), 'result.showTabList') || [];
                var h = null === (e = l.result) || void 0 === e ? void 0 : e.starActivityWeChatQrcode;
                var n = Object.values(s.J);
                var c = {};
                var p = o
                    .filter((e) => -1 !== n.indexOf(e.tabCode))
                    .map((e) => {
                        var { tabCode: a, defaultSwitchTo: r, activeTabStyle: l, subTabList: o = [] } = e;
                        if (r) {
                            i = a;
                        }
                        if (o) {
                            c[a] = {
                                active: o.filter((e) => e.defaultSwitchTo)[0],
                                list: o
                            };
                        }
                        return t(
                            t(
                                t({}, e),
                                {},
                                {
                                    type: a
                                },
                                s.L[a]
                            ),
                            {},
                            {
                                activeTabStyle: l || 'color: #07c160;'
                            }
                        );
                    });
                if (p.some((e) => e.type === s.J.brand)) {
                    that.$prepareShare({
                        cardMsgFromServer: {
                            shareScene: 74,
                            path: a.L.todayStarCaptains
                        }
                    }).then(() => {
                        (0, a.g4)();
                    });
                }
                return {
                    tabList: p,
                    subTabMap: c,
                    defaultType: i,
                    qrCodeUrl: h
                };
            }
        );
    }),
    checkFromQjlBlitz() {
        var e = !!this.$query.from_qjl_blitz;
        this.setData({
            fromQjlBlitz: e,
            showAcceptQjlBlitz: e
        });
        if (e) {
            this.$impr({
                page_el_sn: l.qjlBlitzSuccess,
                extParams: {
                    tab: 1
                }
            });
        }
    },
    hideAcceptQjlBlitz() {
        this.setData({
            showAcceptQjlBlitz: false
        });
    },
    customGoHome() {
        (0, a.dz)({
            url: a.L.personal
        });
    },
    initPersonalShow: (0, a._)(function () {
        var that = this;
        return (0, a.D)(function () {
            if (!that.fromQjlBlitz) {
                return (0, a.f)(that.aK(), function () {
                    if ((0, a.k)(that, 'freqShowStore.blackHelpSellerModal.show')) {
                        that.$showModal({
                            id: 'blackHelpsellerModal',
                            title: '新增【不看TA的团】',
                            confirmText: '知道了'
                        }).then(() => {
                            that.hideFrequencyShow('blackHelpSellerModal');
                        });
                    }
                });
            }
        });
    }),
    firstPageLoaded() {
        if (this.pullDownRefresh) {
            a.w.stopPullDownRefresh();
            this.pullDownRefresh = false;
        }
    },
    handleTabScroll: (0, a._)(function () {
        var that = this;
        var {
            searchValue: t,
            kttHeader: { navBarHeight: r }
        } = that;
        if (!t) {
            return (0, a.f)(
                (0, a.eW)({
                    $this: that,
                    selector: '.second-tab',
                    field: 'top'
                }),
                function (t) {
                    var s = t - r;
                    return (0, a.D)(function () {
                        if (s <= 0) {
                            return (0, a.f)((0, a.dL)(that, '#helpsellFeeds'), function (e) {
                                a.w.pageScrollTo({
                                    duration: 0,
                                    scrollTop: e - r - (0, a.I)(78)
                                });
                            });
                        }
                    });
                }
            );
        }
        a.w.pageScrollTo({
            duration: 0,
            scrollTop: 0
        });
    }),
    handleSearch(e) {
        var { value: t = '' } = e.detail || {};
        var { searchValue: a } = this;
        if (t !== this.realSearchKey) {
            this.preSearchValue = a;
            this.reloadData(t);
        }
    },
    handleChangeSubTab(t) {
        var { code: r } = (0, a.g)(t);
        var { sortType: s } = this;
        this.setData(e({}, 'subTabMap.' + s + '.active', r));
        this.reloadData(this.realSearchKey);
    },
    handleChangeType(e) {
        var { type: t, tracking: r } = (0, a.g)(e);
        this.$click({
            page_el_sn: r,
            extParams: {
                tab: 999
            }
        });
        if (t !== this.sortType) {
            var l = {
                sortType: t
            };
            if (3 !== t && 300 !== t) {
                l.oftenSoldSupplyOwnerUerNo = '';
            }
            this.setData(l);
            this.reloadData(this.realSearchKey);
            if (t === s.J.comprehensive) {
                this.handleHideGuideTips();
            }
            t === s.J.brand && this.q() ? (0, a.g4)() : (0, a.g2)();
            this.handleTabScroll();
        }
    },
    reloadData(e) {
        var t;
        var r;
        var { sortType: s, subTabMap: l, oftenSoldSupplyOwnerUerNo: i } = this;
        var { _x_page_from: o = '', from_help_sell_entrance_activity_no: h = '' } = this.$query;
        var n = {
            keyword: e,
            sortType: s,
            subTab: null === (r = null === (t = l[s]) || void 0 === t ? void 0 : t.active) || void 0 === r ? void 0 : r.subTabCode,
            referral: o ? a.g9.hotListLandingPage : a.g9.helpSellPage,
            explosiveTag: false,
            originalKeyword: this.preSearchValue,
            from_help_sell_entrance_activity_no: h,
            oftenSoldSupplyOwnerUerNo: i
        };
        this.realSearchKey = e;
        this.setData({
            queryParams: n
        });
    },
    toggleEmpty(e) {
        var { visible: t } = (0, a.g)(e);
        this.setData({
            emptyVisible: t
        });
    },
    handleToRecords() {
        this.$click({
            page_el_sn: l.helpSellRecord
        });
        (0, a.O)({
            url: a.L.helpSellRecords
        });
    },
    handleObserve(e) {
        var { observeNum: t, lastCreatedAt: r, firstCreatedAt: s } = (0, a.g)(e);
        this.setData({
            observeItem: {
                observeNum: t,
                lastCreatedAt: r,
                firstCreatedAt: s
            }
        });
    },
    queryObserveStorage() {
        var e = a.w.getStorageSync('67') || {};
        var { leaveTime: t = 0, lastCreatedAt: r, firstCreatedAt: l, observeNum: i } = e;
        var o = {};
        if (new Date().getTime() <= t + 86400000) {
            o = {
                leaveTime: t,
                lastCreatedAt: r,
                firstCreatedAt: l,
                observeNum: i
            };
        }
        var h = this.$query.hs_sort_type;
        return {
            lastLookData: o,
            sortType: void 0 !== h ? +h : s.J.comprehensive
        };
    },
    handleCloseHelpSellMission() {
        this.setData({
            showBackDialog: false
        });
        this.hideFrequencyShow('helpSellMission');
    },
    handleCustomBack: (0, a.bM)(
        (0, a._)(function () {
            var that = this;
            var { isShowExclusiveGrowthEntry: t, freqShowStore: r, todayMission: l = [], searchValue: i } = that;
            var o = l.filter((e) => e.missionType === s.y.CREATE_GROUP_COUNT);
            var h = ((0, a.k)(o, '[0].doneValue') || 0) >= ((0, a.k)(o, '[0].targetValue') || 0);
            return (function () {
                if (!t || h || !r.helpSellMission.show || i) {
                    return (function () {
                        if (!that.hasQueryPop && !i) {
                            var t = that.zpSelectComponent('#helpsellFeeds').getFeedsListId();
                            return t
                                ? (0, a.f)(
                                      that
                                          .$baseRequest({
                                              url: '/api/ktt_rec/rec_feeds/query_is_show_hsell_retain_popup',
                                              $c: true,
                                              $s: true,
                                              $e: true,
                                              data: {
                                                  listId: t
                                              }
                                          })
                                          .catch(a.e),
                                      function (t) {
                                          t = t || {};
                                          that.hasQueryPop = true;
                                          var { showHsellRetainPopup: r } = t.result || {};
                                          r
                                              ? that.setData({
                                                    showHsellRetainPopup: r
                                                })
                                              : (0, a.dy)();
                                      }
                                  )
                                : void (0, a.dy)();
                        }
                        (0, a.dy)();
                    })();
                }
                that.setData({
                    showBackDialog: true
                });
            })();
        })
    ),
    handleCloseLhbGuide() {
        this.setData({
            showLhbGuide: false
        });
    },
    handleShowTips() {
        this.setData({
            showSortGuideTips: this.sortType !== s.J.comprehensive
        });
    },
    handleHideGuideTips() {
        var { showSortGuideTips: e, freqShowStore: t } = this;
        if (e && t.helpSellShowSortType.show) {
            this.hideFrequencyShow('helpSellShowSortType');
        }
    },
    closeRelationPopDialog() {
        this.setData({
            showHsellRetainPopup: false
        });
    },
    handleInitFeeds() {
        this.setData({
            sortType: s.J.comprehensive,
            searchValue: ''
        });
        this.reloadData('');
        this.handleTabScroll();
        this.closeRelationPopDialog();
    },
    clickTopingItem(e) {
        var { userNo: t } = (0, a.g)(e);
        this.setData({
            oftenSoldSupplyOwnerUerNo: t
        });
        this.reloadData(this.realSearchKey);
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
.eo- {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.eo- .byr {
    background: #fff;
    height: 120rpx;
    justify-content: center;
    padding: 0 24rpx;
    width: 100%;
}
.eo- .bkw,
.eo- .byr {
    align-items: center;
    display: flex;
}
.eo- .bkw {
    color: #58595b;
    flex-shrink: 0;
    font-size: 30rpx;
    margin-left: 24rpx;
    position: relative;
}
.eo- .epa {
    transform: translateY(-2rpx);
}
.eo- .d7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3efb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.t7 {
    padding-left: 112rpx;
}
.t7 .czu {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8px;
    color: #ababab;
    display: flex;
    font-size: 28rpx;
    height: 64rpx;
    justify-content: center;
    line-height: 28rpx;
    padding: 16rpx;
    width: 412rpx;
}
.t7 .czu::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1400.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: block;
    height: 48rpx;
    margin-right: 8rpx;
    width: 48rpx;
}
.epe {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.epf {
    background-color: #fff;
    display: flex;
    overflow: auto;
    padding: 16rpx 24rpx;
    white-space: nowrap;
}
.a9- {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin: 0 8rpx;
    padding: 16rpx 34rpx;
}
.a9-.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.second-tab {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    position: -webkit-sticky;
    position: sticky;
    z-index: 11;
}
.second-tab .dk7 {
    display: flex;
    flex-wrap: nowrap;
    height: 82rpx;
}
.second-tab .dk7 .tab-wrap {
    display: flex;
    flex-grow: 1;
    justify-content: center;
}
.second-tab .dk7 .epg {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 100%;
    justify-content: center;
    line-height: 1;
    min-width: 150rpx;
    position: relative;
    white-space: nowrap;
}
.second-tab .dk7 .epg.eph {
    margin-left: 0;
}
.second-tab .dk7 .epg.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.second-tab .epj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cbfb.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    bottom: -58rpx;
    height: 70rpx;
    left: 24rpx;
    position: absolute;
    width: 526rpx;
}
.dh8 {
    position: -webkit-sticky;
    position: sticky;
    z-index: 201;
}
.help-activity-page .ar4 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    color: #151516;
    display: flex;
    flex: 1;
    font-size: 32rpx;
    line-height: 48rpx;
    overflow: hidden;
    padding: 16rpx;
}
.help-activity-page .ar4 .epk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1400.png.slim.png');
    background-size: contain;
    margin-right: 16rpx;
}
.help-activity-page .ar4 .ar_,
.help-activity-page .ar4 .epk {
    background-repeat: no-repeat;
    flex-shrink: 0;
    height: 48rpx;
    width: 48rpx;
}
.help-activity-page .ar4 .ar_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dab.png.slim.png');
    background-position: 50%;
    background-size: 32rpx 32rpx;
    margin-left: 8rpx;
}
.help-activity-page .ar4 .v4 {
    color: #9c9c9c;
}
.help-activity-page .ar4 .lk,
.help-activity-page .ar4 .v4 {
    flex-grow: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.epp {
    background: rgba(0, 0, 0, 0.8);
    bottom: 0;
    height: 100vh;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    width: 100vw;
    z-index: 99999;
}
.epp .ba8 {
    display: block;
    height: 504rpx;
    width: 100%;
}
.epq {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 0;
    width: 580rpx;
}
.epq .epr {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.epq .eps {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 24rpx;
}
.epq .eps .cz_ {
    color: #58595b;
    font-size: 30rpx;
    line-height: 40rpx;
}
.epq .ok {
    flex-wrap: wrap;
    margin-top: 24rpx;
    padding-left: 44rpx;
    width: 580rpx;
}
.epq .ok,
.epq .ok .a02 {
    align-items: center;
    display: flex;
}
.epq .ok .a02 {
    background: rgba(7, 193, 96, 0.1);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    height: 50rpx;
    line-height: 1;
    margin-right: 16rpx;
    margin-top: 16rpx;
    padding: 0 12rpx;
}
.epq .ok .a02.ept {
    background: rgba(255, 103, 34, 0.1);
    color: #ff6722;
}
.epq .ok .a02.ept .c56 {
    height: 32rpx;
    margin-right: 4rpx;
    width: 32rpx;
}
.ck4 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 90rpx;
    justify-content: center;
    margin-top: 48rpx;
    width: 516rpx;
}
</style>
