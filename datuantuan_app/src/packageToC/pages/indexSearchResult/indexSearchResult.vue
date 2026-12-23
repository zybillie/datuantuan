<template>
    <view>
        <r style="display: contents">
            <el hideHeader usePlace useTitleLogo v2 :showHeader="false"></el>
            <v :class="'byr ' + (ifShowBorder ? 'h4' : 'ae2')" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                <eg
                    @input="handleSearchInput"
                    @onSearch="handleSearch"
                    :onBlurSearch="false"
                    :placeholder="searchType === SEARCH_TYPE.topic ? '搜索专题名称' : '搜索团购标题'"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchValue"
                    :showScrollPlaceholder="from === searchPageFromEnum.index || from === searchPageFromEnum.captain"
                    :wordList="searchScrollWord"
                ></eg>
                <v class="g2t" :style="'padding-bottom: ' + (kttHeader.navBarHeightRpx + 112) + 'rpx;'" v-if="showAssociatedWordList && associatedWordList.length">
                    <e
                        useNew
                        @onImpr="
                            bh($event, { log: '7436491', originalKeyword: searchValue, requestId: associatedWord.requestId, type: 'associatedWord', value: associatedWord.word })
                        "
                        @tap.native="
                            handleWordSearch($event, {
                                log: '7436491',
                                originalKeyword: searchValue,
                                requestId: associatedWord.requestId,
                                type: 'associatedWord',
                                value: associatedWord.word
                            })
                        "
                        data-log="7436491"
                        :data-original-keyword="searchValue"
                        :data-request-id="associatedWord.requestId"
                        data-type="associatedWord"
                        :data-value="associatedWord.word"
                        observerClass="g2u"
                        v-for="(associatedWord, index) in associatedWordList"
                        :key="index"
                    >
                        <v>
                            <block v-for="(item, pointIndex) in associatedWord.list" :key="pointIndex">
                                <text class="ll" v-if="pointIndex !== 0">{{ associatedWord.value }}</text>

                                <text>{{ item }}</text>
                            </block>
                        </v>

                        <v class="j-" v-if="associatedWord.hot">近期热搜</v>
                    </e>
                    <t></t>
                </v>
            </v>
            <v class="g3p" v-if="searchKeywordCorrection">
                <a src="wx/69b6" vClass="g3q"></a>
                已为您展示
                <text class="g3r">“{{ searchKeywordCorrection }}”</text>
                的搜索结果，仍可搜索：
                <text @tap="ZB" class="g3s">{{ searchValue }}</text>
            </v>
            <v class="tab-wrap" v-if="showHomepageHelpSellTab && searchValue && showTab">
                <v
                    @tap.native="handleChangeTab($event, { tab: HomeFeedsTabs.HELPSELL })"
                    :class="'a1f ' + (tab === HomeFeedsTabs.HELPSELL ? 'a0l' : '')"
                    :data-tab="HomeFeedsTabs.HELPSELL"
                >
                    帮卖
                </v>
                <v
                    @tap.native="handleChangeTab($event, { tab: HomeFeedsTabs.CANBUY })"
                    :class="'a1f ' + (tab === HomeFeedsTabs.CANBUY ? 'a0l' : '')"
                    :data-tab="HomeFeedsTabs.CANBUY"
                >
                    购买
                </v>
            </v>
            <view class="g3t" v-if="from === searchPageFromEnum.index">
                <n2 @onSearch="ZC" itemClass="search-item" mainClass="t7" :searchValue="searchValue"></n2>
            </view>
            <v @touchend.native="$onPageViewTouchEnd" v-if="listData.length || hasMore">
                <s reload @loadMore="loadMoreListData" :hasMore="hasMore" :loading="isLoading" :noMoreText="loadMoreError || showRecommend ? '' : '没有更多了'" :rootMargin="2000">
                    <v class="b6j">
                        <block v-if="searchType === SEARCH_TYPE.topic">
                            <jw
                                @showTopicActivityMoreOperate="d7($event, { idx: index })"
                                @showTopicActivityShare="handleShowTopicActivityShare($event, { idx: index })"
                                :data-idx="index"
                                :item="item"
                                :showOperate="showTopicActivityCreateIcon"
                                v-for="(item, index) in listData"
                                :key="index"
                            ></jw>
                        </block>
                        <block v-else>
                            <h0
                                showFeedsOp
                                showSubscribe
                                showVipTag
                                hadPromiseTag
                                data-enable-preload
                                @handleBlackGroup="_overWriteHandleBlackGroup($event, { item, listName: 'listData' })"
                                @moreOperate="d5($event, { item, listName: 'listData' })"
                                @onClick="handleItemClick($event, { item, listName: 'listData' })"
                                @onItemPosition="cF($event, { item, listName: 'listData' })"
                                @onShare="handleShare($event, { item, listName: 'listData' })"
                                @updateFeedsItemEvent="ci($event, { item, listName: 'listData' })"
                                :data-item="item"
                                data-list-name="listData"
                                :enablePosition="from === searchPageFromEnum.captain"
                                :enableSwiper="!pageHide && index >= enableSwiperIndex && index < enableSwiperIndex + 3"
                                :followTemplateData="followTemplateData"
                                :index="index"
                                :isHelpSellTab="tab === HomeFeedsTabs.HELPSELL"
                                :item="item"
                                :locationSubscribeMessage="$gray.locationSubscribeMessage"
                                :lockSubStatus="lockSubStatus"
                                :lockSubStatusInited="lockSubStatusInited"
                                :lockSubStatusVal="lockSubStatusVal"
                                :searchTopic="searchType === SEARCH_TYPE.topic"
                                :showAuthor="from !== searchPageFromEnum.captain"
                                :showHelpSellSelfGroup="from === searchPageFromEnum.captain || from === searchPageFromEnum.index"
                                :showMoreOp="from === searchPageFromEnum.captain"
                                :showTopIcon="from === searchPageFromEnum.captain"
                                :trackingInfo="trackingInfo"
                                v-for="(item, index) in listData"
                                :key="index"
                            ></h0>
                        </block>
                        <v v-if="loadMoreError">
                            <v class="e6g">
                                <v @tap.native="loadMoreListData" class="erc">重新加载</v>
                            </v>
                        </v>
                    </v>
                </s>
            </v>
            <block v-if="(searchValue && !listData.length && !isLoading && !hasMore) || (from === searchPageFromEnum.index && showRecommend)">
                <block v-if="from === searchPageFromEnum.index && (recommendList[CHARACTER.buy].list.length || recommendList[CHARACTER.helpSell].list.length)">
                    <v :class="'g3u ' + (listData.length ? 'g3v' : '')">
                        <v class="d4">为你推荐以下好团</v>
                    </v>
                    <v class="tab-wrap b5j" v-if="showRecommendTab && recommendList[CHARACTER.helpSell].list.length">
                        <v
                            @tap.native="jt($event, { tab: CHARACTER.helpSell })"
                            :class="'a1f ' + (recommendTab === CHARACTER.helpSell ? 'a0l' : '')"
                            :data-tab="CHARACTER.helpSell"
                        >
                            帮卖
                        </v>
                        <v @tap.native="jt($event, { tab: CHARACTER.buy })" :class="'a1f ' + (recommendTab === CHARACTER.buy ? 'a0l' : '')" :data-tab="CHARACTER.buy">购买</v>
                    </v>
                    <v @touchend.native="$onPageViewTouchEnd" class="ci_" v-if="recommendList[recommendTab].list.length">
                        <s
                            reload
                            @loadMore="loadMoreRecommendData"
                            :hasMore="recommendList[recommendTab].hasMoreRecommend"
                            :loading="recommendList[recommendTab].isLoadingRecommend"
                            :noMoreText="recommendList[recommendTab].loadMoreRecommendError ? '' : '没有更多了'"
                            :rootMargin="1000"
                        >
                            <v class="b6j">
                                <h0
                                    hadPromiseTag
                                    showVipTag
                                    showSubscribe
                                    showHelpSellSelfGroup
                                    showFeedsOp
                                    @handleBlackGroup="
                                        _overWriteHandleBlackGroup($event, { item, listName: 'recommendList.' + recommendTab + '.list', tagId: 'feeds-' + item.activityNo })
                                    "
                                    @moreOperate="d5($event, { item, listName: 'recommendList.' + recommendTab + '.list', tagId: 'feeds-' + item.activityNo })"
                                    @onClick="handleItemClick($event, { item, listName: 'recommendList.' + recommendTab + '.list', tagId: 'feeds-' + item.activityNo })"
                                    @onShare="handleShare($event, { item, listName: 'recommendList.' + recommendTab + '.list', tagId: 'feeds-' + item.activityNo })"
                                    @updateFeedsItemEvent="ci($event, { item, listName: 'recommendList.' + recommendTab + '.list', tagId: 'feeds-' + item.activityNo })"
                                    :data-item="item"
                                    :data-list-name="'recommendList.' + recommendTab + '.list'"
                                    externalClass="te"
                                    :id="'feeds-' + item.activityNo"
                                    :index="index"
                                    :isHelpSellTab="recommendTab === CHARACTER.helpSell"
                                    :item="item"
                                    :showTopIcon="from === searchPageFromEnum.captain"
                                    :trackingInfo="trackingInfo"
                                    v-for="(item, index) in recommendList[recommendTab].list"
                                    :key="index"
                                ></h0>
                                <v v-if="recommendList[recommendTab].loadMoreRecommendError">
                                    <v class="e6g">
                                        <v @tap.native="loadMoreRecommendData" class="erc">重新加载</v>
                                    </v>
                                </v>
                            </v>
                        </s>
                    </v>
                </block>
                <v class="tt" v-else-if="from !== searchPageFromEnum.index || (!recommendList[recommendTab].isLoadingRecommend && !recommendList[recommendTab].hasMoreRecommend)">
                    <bw hintText="暂无搜索结果" type="search"></bw>
                </v>
            </block>
            <t></t>
            <eu
                alwaysFmtMomentsInfo
                canShowShortLink
                resetShareImage
                @close="hideShare"
                @sharePosterbtnAction="sharePosterbtnAction"
                :externalLink="showExternalLink"
                :preLoad="preLoad"
                :relateInfo="shareRelateInfo"
                :shareInfo="shareInfo"
                :shareParams="shareParams"
                :show="showShare"
                :supportPreview="newSharePanel"
                :type="type"
                v-if="searchType === SEARCH_TYPE.topic"
            ></eu>
            <eu
                canShowShortLink
                useWxShareImageMenu
                @close="hideShare"
                :externalLink="showExternalLink"
                :relateInfo="shareRelateInfo"
                :shareInfo="shareInfo"
                :shareTrackingInfo="sharePanelShareTrackingInfo"
                :show="showShare"
                v-else
            ></eu>
            <fe @cancel="closeChooseMask" @chooseChange="CK" :disabledMap="groupOptDisabledMap" :options="operateList" :show="chooseMaskVisible"></fe>
            <ju :activityInfo="operateActivityInfo" @afterChangeCategory="afterChangeCategory" @close="hideChangeCategoryPanel" :show="changeGroupCateVisible"></ju>
            <an id="_wxModal"></an>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/y');
var a = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var r = require('../../../c');
var i = require('../../c');
var o = require('../../$/aj');
var s = require('../../$/bv');
var d = require('../../$/ak');
var l = require('../../$/lm');
var n = ['activityNo'];
var c = (0, r.b$)({
    m: t(
        {},
        {
            b5(e, a) {
                var t = this.$currentPage;
                if (t) {
                    var { _x_rec_universal_src: r = '', _x_request_id: i = '', _x_sub_universal_src: o } = t.$query;
                    (e && e === r) ||
                        Object.assign(t.$query, {
                            _x_rec_universal_src: e || '',
                            _x_refer_rec_universal_src: r,
                            _x_refer_sub_universal_src: o,
                            _x_request_id: a,
                            _x_refer_request_id: i
                        });
                }
            }
        }
    )
});
class h extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_rec/rec_feeds/query_activity_feeds_for_search_empty_result',
                    $e: true,
                    $c: true,
                    $s: true
                },
                e
            ),
            useListId: true,
            pageSize: 10,
            key: 'activityNo',
            name: 'FeedHomePageRecommendModel'
        });
        this.useSearch = true;
    }
    formatList(e) {
        return (e.activityFeeds || [])
            .map((e) =>
                t(
                    t({}, e),
                    {},
                    {
                        title: e.activityTitle,
                        displayImageList: e.goodsPicList,
                        ownerNickName: e.ownerName
                    }
                )
            )
            .map((e) => (0, r.fX)(e));
    }
}
var m = {
    buy: 0,
    helpSell: 1
};
var u = (0, r.b$)({
    d: {
        showRecommendTab: false,
        CHARACTER: m,
        recommendTab: m.buy,
        recommendList: a(
            a({}, m.buy, {
                isLoadingRecommend: true,
                hasMoreRecommend: false,
                loadMoreRecommendError: false,
                list: []
            }),
            m.helpSell,
            {
                isLoadingRecommend: true,
                hasMoreRecommend: false,
                loadMoreRecommendError: false,
                list: []
            }
        )
    },
    m: {
        getRecommendBuyModel() {
            this.buyModel ||
                (this.buyModel = new h({
                    data: {
                        character: m.buy
                    }
                }));
            return this.buyModel;
        },
        getRecommendHelpSellModel() {
            this.helpSellModel ||
                (this.helpSellModel = new h({
                    data: {
                        character: m.helpSell
                    }
                }));
            return this.helpSellModel;
        },
        jt(e) {
            var { tab: a } = (0, r.g)(e);
            if (a !== this.recommendTab) {
                this.setData({
                    recommendTab: a
                });
            }
        },
        ju() {
            var e = this.getRecommendBuyModel();
            var t = this.getRecommendHelpSellModel();
            var { searchValue: o } = this;
            this.setData({
                recommendTab: m.buy,
                showRecommendTab: false
            });
            e.reset();
            t.reset();
            this.loadMoreRecommendData().catch(r.e);
            (0, i.F)()
                .then((e) => {
                    if (e) {
                        t.getNextPage({
                            data: {
                                keyword: o
                            }
                        }).then((e) => {
                            var { abort: t, list: r, hasMore: i } = e;
                            if (!t && (null == r ? void 0 : r.length)) {
                                this.setData(
                                    a(
                                        {
                                            showRecommendTab: true,
                                            recommendTab: m.helpSell
                                        },
                                        'recommendList.' + m.helpSell,
                                        {
                                            list: r,
                                            hasMoreRecommend: i,
                                            isLoadingRecommend: false,
                                            loadMoreRecommendError: false
                                        }
                                    )
                                );
                            } else {
                                this.setData(
                                    a(
                                        {
                                            showRecommendTab: false,
                                            recommendTab: m.buy
                                        },
                                        'recommendList.' + m.helpSell,
                                        {
                                            list: [],
                                            hasMoreRecommend: false,
                                            isLoadingRecommend: false,
                                            loadMoreRecommendError: false
                                        }
                                    )
                                );
                            }
                        });
                    }
                })
                .catch(r.e);
        },
        loadMoreRecommendData() {
            var e;
            var that = this;
            var { recommendList: r, recommendTab: i, searchValue: o } = this;
            var s = this.getRecommendBuyModel();
            var d = this.getRecommendHelpSellModel();
            e = i === m.buy ? s : d;
            this.setData(a(a({}, 'recommendList.' + i + '.isLoadingRecommend', true), 'recommendList.' + i + '.loadMoreRecommendError', false));
            return e
                .getNextPage({
                    data: {
                        keyword: o
                    }
                })
                .then((e) => {
                    var { abort: t, list: o, pageNumber: s, hasMore: d } = e;
                    t ||
                        this.setData(
                            a({}, 'recommendList.' + i, {
                                list: 1 === s ? o : r[i].list.concat(o || []),
                                hasMoreRecommend: d,
                                isLoadingRecommend: false,
                                loadMoreRecommendError: false
                            })
                        );
                })
                .catch(function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    that.$error({
                        e: e,
                        msg: 'home feeds fail'
                    });
                    that.$showToast({
                        title: '网络异常，请稍后重试',
                        icon: 'none'
                    });
                    that.setData(
                        a(
                            a(a({}, 'recommendList.' + i + '.loadMoreRecommendError', true), 'recommendList.' + i + '.hasMoreRecommend', false),
                            'recommendList.' + i + '.isLoadingRecommend',
                            false
                        )
                    );
                });
        }
    }
});
var g = (0, r.b$)({
    d: {
        ifShowBorder: false
    },
    m: t(
        {},
        {
            onPageScroll(e) {
                var { scrollTop: a } = e;
                a > 0 && !this.ifShowBorder
                    ? this.setData({
                          ifShowBorder: true
                      })
                    : a <= 0 &&
                      this.ifShowBorder &&
                      this.setData({
                          ifShowBorder: false
                      });
            }
        }
    )
});
var p = (0, r.b$)({
    d: {
        pageHide: false
    },
    pageLifetimes: {
        show() {
            if (this.pageHide) {
                this.s({
                    pageHide: false
                });
            }
        },
        hide() {
            if (!this.pageHide) {
                this.s({
                    pageHide: true
                });
            }
        }
    }
});
var S = (0, r.b$)({
    b: [p],
    d: {
        enableSwiperIndex: -1
    },
    initProperties: {
        oldPageScroll: r.e,
        enableSwiperTimeout: 0,
        itemPosition: []
    },
    lifetimes: {
        attached() {
            this.oldPageScroll = this.$currentPage.onPageScroll;
            this.$currentPage.onPageScroll = (e) => {
                var a;
                if (e) {
                    this.handleScroll(e.scrollTop);
                }
                null === (a = this.oldPageScroll) || void 0 === a || a.apply(this.$currentPage, [e]);
            };
        }
    },
    m: {
        cF(e) {
            var { beforeHeight: a, index: t } = (0, r.g)(e);
            this.itemPosition[t] = a;
        },
        handleScroll(e) {
            clearTimeout(this.enableSwiperTimeout);
            this.enableSwiperTimeout = setTimeout(() => {
                for (var a = 0, t = 0, r = this.itemPosition.length; t < r; t++) {
                    var i = this.itemPosition[t];
                    if (i) {
                        if (e <= i + 50 && e > a + 50) {
                            return void this.s({
                                enableSwiperIndex: t
                            });
                        }
                        a = i;
                    }
                }
            }, 300);
        }
    }
});
class f extends r.jN {
    formatList(a) {
        var { specialSearch: { specialSearchType: i, shareKpwdInfo: { shareScene: o = 0, transparentParams: s = {} } = {} } = {} } = a;
        var d = this.requestConfig.data.keyword;
        var l = {
            _x_pwd: d,
            _x_rec_universal_src: '97',
            _x_sub_universal_src: d
        };
        if (1 === i) {
            if (o === r.f4.GROUP) {
                var { activityNo: c } = s;
                var h = e(s, n);
                (0, r.bK)(c, {
                    isReload: true,
                    activityParams: t(t({}, h), l)
                });
                return [];
            }
            if (o === r.f4.CAPTAIN) {
                (0, r.dz)({
                    url: r.L.captain,
                    params: t(t({}, s), l)
                });
                return [];
            }
            if (o === r.f4.PTK) {
                var { shareTicket: m } = s;
                (0, r.dz)({
                    url: r.L.helpSellCircleIntro,
                    params: t(
                        {
                            ticket_info: m
                        },
                        l
                    )
                });
                return [];
            }
        }
        return super.formatList(a);
    }
}
class y extends d.T {
    constructor() {
        super(...arguments);
        this.isAdmin = false;
    }
    formatList(e) {
        var { isAdmin: a } = e;
        this.isAdmin = a;
        return (e.activityTopicVolist || []).map((e) => {
            var a = (0, r.ao)(e.updatedAt || 0);
            return t(
                t({}, e),
                {},
                {
                    topicNo: e.activityTopicNo,
                    feedsType: r.cq.TOPIC,
                    topicImageUrlList: e.imageUrlList,
                    fmtUpdatedAt: a,
                    timeSpan: a
                }
            );
        });
    }
}
(0, r.f_)({
    pageProperties: i.I,
    initProperties: {
        userNo: '',
        canBuyPageModel: null,
        helpSellPageModel: null,
        searchInputComponent: null,
        forbidCorrectingSearchKeyword: false,
        originalKeyword: '',
        realSearchKey: '',
        captainHomePageModel: null,
        topicPageModal: null
    },
    behaviors: [
        (0, r.bI)({
            mapState: {
                userInfo: r.bL
            }
        }),
        r.cd,
        r.gc,
        i.J,
        i.E,
        r.gM,
        s.t,
        r.g8,
        c,
        u,
        r.Z,
        (0, r.dN)({
            showFeedsOp: true,
            showSubscribe: true,
            hasGroupShare: true
        }),
        S,
        g,
        r.gO,
        l.t
    ],
    data: {
        trackingInfo: {
            feedsItemEle: 5037113,
            feedsShareEle: 5037114,
            captainSearch: 5977141,
            captainHisSearch: 5977142,
            captainRank: 5977143,
            editHelpSell: 5041851,
            directHelpSell: 5041852,
            feedsSubscribeEle: 6308480
        },
        $gray: {
            indexSearchResultRecommend: false
        },
        SEARCH_SCENE: r.g9,
        showRecommend: false,
        searchPageFromEnum: r.e0,
        associatedWordList: [],
        from: '',
        SEARCH_TYPE: i.S,
        searchType: i.S.group,
        tab: r.fM.HELPSELL,
        searchValue: '',
        showHomepageHelpSellTab: false,
        showTab: false,
        searchScrollWord: [],
        showTopicActivityCreateIcon: false,
        operatePanelType: r.gP.NORMAL
    },
    methods: {
        onSign() {
            this.initQuery();
            this.Zw();
        },
        initQuery() {
            var { search_page_from: e = r.e0.index, user_no: a = '', search_value: t = '', is_b: i, search_type: o, original_keyword: s } = this.$query;
            this.originalKeyword = s;
            if ([r.e0.index, r.e0.captain].includes(e)) {
                this.$eventChannel.once(322, (a) => {
                    this.s({
                        searchScrollWord: a,
                        from: e
                    });
                });
            }
            this.userNo = decodeURIComponent(a);
            this.s({
                from: e,
                showHomepageHelpSellTab: !!i,
                searchValue: t,
                searchType: o
            });
            this.initSearch(t);
        },
        Zw() {
            if (this.from === r.e0.captain) {
                this.queryMyAdminPerm(false, () => {
                    this.an();
                });
            }
        },
        CK(e) {
            var { operatePanelType: a } = this;
            var t = this.onChooseChange;
            switch (a) {
                case r.gP.NORMAL:
                    t = this.onChooseChange;
                    break;
                case r.gP.TOPIC:
                    t = this.ea;
            }
            t.call(this, e);
        },
        _overWriteGetTopicOperateList() {
            var { listData: e } = this;
            return {
                list: e,
                listName: 'listData'
            };
        },
        Zx: (0, r._)(function (e, a, t) {
            var that = this;
            var o = that.Zy();
            if (t === r.fM.HELPSELL) {
                o = that.getHelpSellModel();
            }
            o.reset();
            o.updateRequestParams({
                data: {
                    keyword: e,
                    referral: a,
                    tab: t || that.tab,
                    forbidCorrectingSearchKeyword: that.forbidCorrectingSearchKeyword,
                    originalKeyword: that.originalKeyword || null
                }
            });
            return (0, r.f)(o.getNextPage().catch(r.e), function (e) {
                var { list: a } = e || {};
                var { searchKeywordCorrection: t } = o;
                that.s({
                    searchKeywordCorrection: t
                });
                return a || [];
            });
        }),
        Zy() {
            this.canBuyPageModel || (this.canBuyPageModel = new f());
            return this.canBuyPageModel;
        },
        getHelpSellModel() {
            this.helpSellPageModel || (this.helpSellPageModel = new r.jN());
            return this.helpSellPageModel;
        },
        _overWriteGetFeedHomePageModel() {
            var { from: e, tab: a, searchType: t } = this;
            return e === r.e0.captain ? (t === i.S.topic ? this.Zz() : this.ZA()) : a === r.fM.HELPSELL ? this.getHelpSellModel() : this.Zy();
        },
        Zz() {
            this.topicPageModal ||
                (this.topicPageModal = new y({
                    data: {
                        userNo: this.userNo
                    }
                }));
            return this.topicPageModal;
        },
        ZA() {
            this.captainHomePageModel || (this.captainHomePageModel = new o.C());
            return this.captainHomePageModel;
        },
        initSearch(e) {
            var { referral: a = r.g9.homepage } = this.$query;
            this._Zs(e, a);
        },
        ZB() {
            this.originalKeyword = '';
            this.forbidCorrectingSearchKeyword = true;
            this.initSearch(this.searchValue);
        },
        handleSearch(e) {
            var { value: a = '' } = (0, r.g)(e);
            this.forbidCorrectingSearchKeyword = false;
            this.b6(a);
            this.initSearch(a);
        },
        handleWordSearch(e) {
            var { value: a } = (0, r.g)(e);
            this.standardLogClick(e);
            this.b6(a);
            this.initSearch(a);
        },
        ZC(e) {
            var { value: a = '', referral: t, requestId: i, scene: o = null } = (0, r.g)(e);
            if (a !== this.realSearchKey) {
                this.forbidCorrectingSearchKeyword = false;
                this.originalKeyword = this.searchValue;
                if (i) {
                    this.b5(o, i);
                }
                this._Zs(a, t);
            }
        },
        _Zs: (0, r._)(function (e, a) {
            if (void 0 === e) {
                e = '';
            }
            var that = this;
            if (void 0 === a) {
                a = r.g9.homepage;
            }
            var {
                showHomepageHelpSellTab: i,
                from: o,
                $gray: { indexSearchResultRecommend: s }
            } = that;
            that.realSearchKey = e;
            return (0, r.D)(function () {
                if ((o === r.e0.index || o === r.e0.hotTopicArea) && i) {
                    that.$showLoading({
                        title: '加载中'
                    });
                    that.s({
                        isLoading: true,
                        showAssociatedWordList: false,
                        hasMore: false,
                        searchValue: e,
                        hasMoreRecommend: false
                    });
                    return (0, r.f)(Promise.all([that.Zx(e, a, r.fM.HELPSELL), that.Zx(e, a, r.fM.CANBUY)]).catch(r.e), function (e) {
                        var [a = [], i = []] = e || [];
                        var d = that.tab === r.fM.HELPSELL && a.length > 0 ? r.fM.HELPSELL : r.fM.CANBUY;
                        var l = a.length > 0 && i.length > 0;
                        var n = d === r.fM.HELPSELL ? a : i;
                        that.s({
                            tab: d,
                            showTab: l,
                            listData: n,
                            isLoading: false,
                            hasMore: n.length > 0
                        });
                        s && o === r.e0.index
                            ? (that.s({
                                  showRecommend: true
                              }),
                              that.ju())
                            : 0 === that.listData.length && that.ju();
                        that.$hideLoading();
                    });
                }
                that.s({
                    tab: r.fM.ALL,
                    searchValue: e,
                    showAssociatedWordList: false
                });
                that.ZD(e, a);
            });
        }),
        ZD: (0, r._)(function (e, a) {
            if (void 0 === e) {
                e = '';
            }
            var that = this;
            if (void 0 === a) {
                a = r.g9.homepage;
            }
            var { from: s, trackingInfo: d, searchType: l } = that;
            that.s({
                isLoading: true,
                isLoadingRecommend: true,
                hasMore: false,
                hasMoreRecommend: false
            });
            that.$showLoading({
                title: '加载中'
            });
            var n = that._overWriteGetFeedHomePageModel();
            n.reset();
            if (s === r.e0.captain) {
                that.$click({
                    page_el_sn: d.captainHisSearch
                });
                if (l === i.S.topic) {
                    n.updateRequestParams({
                        data: {
                            keyword: e
                        }
                    });
                } else {
                    var c = that.jq();
                    n.updateRequestParams({
                        data: t(
                            t({}, c),
                            {},
                            {
                                titleLike: e
                            }
                        )
                    });
                }
            } else {
                n.updateRequestParams({
                    data: {
                        keyword: e,
                        referral: a,
                        tab: that.tab,
                        forbidCorrectingSearchKeyword: !!that.forbidCorrectingSearchKeyword,
                        originalKeyword: that.originalKeyword || null
                    }
                });
            }
            var { listData: h } = that;
            return (0, r.f)(that.loadMoreListData().catch(r.e), function () {
                var { listData: e } = that;
                if (l === i.S.topic && e.length) {
                    that.s({
                        showTopicActivityCreateIcon: n.isAdmin || (0, r.cf)(e[0].ownerUserNo)
                    });
                    that.cN(
                        e.slice(h.length).map((e) => e.activityTopicNo),
                        e[0].ownerUserNo
                    );
                }
                if (0 === e.length) {
                    that.ju();
                }
                that.$hideLoading();
            });
        }),
        onShareAppMessage(e) {
            var { type: a } = (0, r.g)(e);
            return 'topicActivity' === a ? this.cM(e) : this.co(e);
        },
        handleChangeTab(e) {
            var { tab: a } = (0, r.g)(e);
            if (a !== this.tab) {
                this.s({
                    tab: a
                });
                this.ZD(this.realSearchKey);
            }
        },
        handleSearchInput(e) {
            var { value: a } = (0, r.g)(e);
            this.Zh(a);
        },
        Zh(e) {
            var { from: a } = this;
            if (e && [r.e0.index, r.e0.helpSellActivity].indexOf(a) > -1) {
                this.$baseRequest({
                    url: '/api/ktt_search_rec/associated_words/associated_words_list',
                    $c: true,
                    data: {
                        scene: a === r.e0.index ? 1 : 2,
                        search_keyword: e
                    }
                }).then((a) => {
                    var {
                        result: { associatedWordList: t, requestId: r }
                    } = a;
                    this.s({
                        showAssociatedWordList: true,
                        associatedWordList: t.map((a) => {
                            var { word: t, hot: i } = a;
                            return {
                                requestId: r,
                                hot: i,
                                word: t,
                                value: e,
                                list: t.split(e)
                            };
                        })
                    });
                });
            }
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
.te {
    border: 1px solid #f0f0f0;
}
.g3p {
    align-items: center;
    background: #fff9e4;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.g3p .g3q {
    height: 34rpx;
    margin-right: 8rpx;
    width: 34rpx;
}
.g3p .g3r {
    color: #151516;
}
.g3p .g3s {
    color: #ff6722;
    font-weight: 700;
    text-decoration: underline;
}
.byr {
    background-color: #fff;
    position: -webkit-sticky;
    position: sticky;
    z-index: 201;
}
.byr.h4 {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
}
.byr.ae2,
.byr.h4 {
    transition: background-color 0.4s;
}
.byr.ae2 {
    border-bottom: 2rpx solid transparent;
}
.byr .g2t {
    background-color: #fff;
    bottom: 0;
    height: 100vh;
    left: 0;
    overflow-y: auto;
    position: absolute;
    right: 0;
    transform: translateY(100%);
}
.byr .g2t .g2u {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 96rpx;
    justify-content: space-between;
    line-height: 96rpx;
    margin: 0 24rpx;
    width: auto;
}
.byr .g2t .g2u .ll {
    color: #ff6722;
}
.byr .g2t .g2u .j- {
    color: #9c9c9c;
    font-size: 24rpx;
}
.tab-wrap {
    align-items: flex-start;
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    position: relative;
    width: 100%;
}
.tab-wrap.b5j {
    height: 88rpx;
    margin-top: 24rpx;
}
.tab-wrap.b5j::before {
    background-image: linear-gradient(180deg, #fff 41%, #f0f0f0 76%);
    content: '';
    height: 298rpx;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.tab-wrap.b5j .a1f {
    height: 92rpx;
}
.tab-wrap.b5j .a1f.a0l::after {
    width: 62rpx;
}
.tab-wrap .a1f {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    position: relative;
    width: 50%;
}
.tab-wrap .a1f.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.tab-wrap .a1f.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 62rpx;
}
.g3t {
    background-color: #fff;
}
.g3t .t7 {
    padding: 18rpx 32rpx;
}
.b6j {
    margin-top: 16rpx;
}
.e6g {
    display: flex;
    justify-content: center;
    width: 100%;
}
.e6g .erc {
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    margin-bottom: 24rpx;
    padding: 0 16rpx;
    text-align: center;
}
.g3u {
    display: flex;
    justify-content: center;
    margin-bottom: 16rpx;
    margin-top: 40rpx;
}
.g3u.g3v {
    margin-top: 24rpx;
}
.g3u .d4 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
}
</style>
