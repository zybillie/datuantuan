<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="hotSearch" v-if="false">
            <v class="g22">
                <v
                    @tap.native="handleWordSearch($event, { ext: item, referral: SEARCH_SCENE.homepageB, requestId: item.requestId, type: 'hotWord', value: item.word })"
                    class="g23"
                    :data-ext="item"
                    :data-referral="SEARCH_SCENE.homepageB"
                    :data-request-id="item.requestId"
                    data-type="hotWord"
                    :data-value="item.word"
                    mark:log="7198598"
                    :mark:logIndex="item.index"
                    :mark:logRequest_id="item.requestId"
                    v-for="(item, index) in hotSearchHelpSellWordList"
                    :key="index"
                >
                    <e useNew @onImpr="bh" class="t7" observerClass="b9j">
                        <v class="g24" :style="hotWordUtil.getHotWordColor(index)">{{ index + 1 }}</v>
                        <v class="g25" v-if="item.specialHotWordsType"></v>
                        <block v-else>
                            <v class="d4">{{ item.word }}</v>
                            <v class="lj" v-if="item.hotNew">新</v>
                            <v class="lj" v-else-if="item.hot">热</v>
                        </block>
                    </e>

                    <v class="b6f">
                        <v class="g26">{{ item.searchHeatLabel }}</v>
                    </v>
                </v>
            </v>
        </block>
        <r style="display: contents">
            <v @touchend.native="$onPageViewTouchEnd" class="g2s">
                <el hideHeader usePlace v2 :showHeader="false" :useTitleLogo="!titleImage">
                    <v class="ay" v-if="titleImage">
                        <a mode="heightFix" :src="titleImage" vClass="ia"></a>
                    </v>
                </el>
                <v class="g3d">
                    <v @tap.native="Ny" class="g3e">
                        <text v-if="searchType === SEARCH_TYPE.group">团购</text>
                        <text v-else-if="searchType === SEARCH_TYPE.associate">社群</text>
                        <text v-else-if="searchType === SEARCH_TYPE.topic">专题</text>
                        <a :src="!showPopover ? 'wx/de2e' : 'wx/6d3f'" vClass="g3f"></a>
                        <bq arrowClass="oe" @close="Nx" popoverClass="of" v-if="showPopover">
                            <v @tap.native.stop.prevent="emptyFunction" :class="'og ' + (from === searchPageFromEnum.captain ? 'e1t' : '')">
                                <v
                                    @tap.native.stop.prevent="Nz($event, { type: SEARCH_TYPE.group })"
                                    :class="'ao_ ' + (searchType === SEARCH_TYPE.group ? 'lz' : '')"
                                    :data-type="SEARCH_TYPE.group"
                                >
                                    团购
                                </v>
                                <v
                                    @tap.native.stop.prevent="Nz($event, { type: SEARCH_TYPE.associate })"
                                    :class="'ao- ' + (searchType === SEARCH_TYPE.associate ? 'lz' : '')"
                                    :data-type="SEARCH_TYPE.associate"
                                >
                                    社群
                                </v>
                                <v
                                    @tap.native.stop.prevent="Nz($event, { type: SEARCH_TYPE.topic })"
                                    :class="'ao- ' + (searchType === SEARCH_TYPE.topic ? 'lz' : '')"
                                    :data-type="SEARCH_TYPE.topic"
                                    v-if="from === searchPageFromEnum.captain"
                                >
                                    专题
                                </v>
                            </v>
                        </bq>
                        <a src="wx/6e9b" vClass="h9"></a>
                    </v>
                    <eg
                        isPlaceHolderAlignLeft
                        showScrollPlaceholder
                        @input="handleSearchInput($event, { tagId: 'search-index' })"
                        @onSearch="handleSearch($event, { tagId: 'search-index' })"
                        exClsSearchClass="ar4 a9d"
                        :focus="focus"
                        id="search-index"
                        :onBlurSearch="false"
                        :placeholder="searchType === SEARCH_TYPE.group ? '搜索团购标题' : searchType === SEARCH_TYPE.associate ? '输入社群名' : '输入专题'"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="searchValue"
                        :wordList="searchType !== SEARCH_TYPE.group || !(from === searchPageFromEnum.index || from === searchPageFromEnum.captain) ? [] : searchScrollWord"
                    ></eg>
                </v>
                <block v-if="searchType === SEARCH_TYPE.group || searchType === SEARCH_TYPE.topic">
                    <v :class="'byr ' + (ifShowBorder ? 'h4' : 'ae2')" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'" v-if="associatedWordList.length">
                        <v class="g2t" :style="'padding-bottom: ' + (kttHeader.navBarHeightRpx + 112) + 'rpx;'">
                            <e
                                useNew
                                @onImpr="
                                    bh($event, {
                                        log: '7436491',
                                        originalKeyword: searchValue,
                                        requestId: associatedWord.requestId,
                                        type: 'associatedWord',
                                        value: associatedWord.word
                                    })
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
                    <v
                        class="g2v"
                        :style="from === searchPageFromEnum.captain ? 'background-image: linear-gradient(180deg, #FFFFFF 21%, #F6F6F6 88%);' : ''"
                        v-if="!searchValue || jumpUrl"
                    >
                        <v class="g2y" v-if="searchHistoryList.length">
                            <e :log="trackingInfo.captainHisSearch" v-if="from === searchPageFromEnum.captain"></e>
                            <v class="baf">
                                <text class="d4">历史搜索</text>
                                <a @tap.native="clearSearchHistory" src="wx/7640" vClass="dnk"></a>
                            </v>
                            <v class="dd">
                                <v
                                    @tap.native="handleWordSearch($event, { referral: SEARCH_SCENE.homepageIndexHistory, value: item })"
                                    class="item"
                                    :data-referral="SEARCH_SCENE.homepageIndexHistory"
                                    :data-value="item"
                                    v-for="(item, index) in searchHistoryList"
                                    :key="index"
                                >
                                    {{ item }}
                                </v>
                            </v>
                        </v>
                        <block v-if="from === searchPageFromEnum.captain">
                            <v class="g3c" v-if="hotWords[0] && hotWords[0].length">
                                <e useNew :log="trackingInfo.captainRank">
                                    <v class="d8v">
                                        <a mode="widthFix" src="wx/3f09" vClass="cr4"></a>
                                    </v>
                                    <v class="fdn">
                                        <v
                                            @tap.native="goToActivity($event, { activityno: item.linkParam })"
                                            class="item"
                                            :data-activityno="item.linkParam"
                                            v-for="(item, index) in hotWords[0]"
                                            :key="index"
                                        >
                                            <v class="left">
                                                <v
                                                    class="eol"
                                                    :style="'background-color:' + (index > 2 ? '#F4F4F4' : RANK_BG_COLOR[index]) + ';color: ' + (index > 2 ? '#58595B' : '#fff')"
                                                >
                                                    {{ index + 1 }}
                                                </v>
                                                <v class="t">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</v>
                                                <v class="a5t" v-if="index < 3"></v>
                                            </v>

                                            <v class="d"></v>
                                        </v>
                                    </v>
                                </e>
                            </v>
                        </block>
                        <v class="g2y" v-if="recommendSearchWordList.length || guessWordsList.length">
                            <v class="baf">
                                <text class="d4">猜你想搜</text>
                                <v class="g2w">
                                    <block v-if="guessWordVisible">
                                        <block v-if="guessWordsList.length">
                                            <a @tap.native="Zm" src="wx/864d" vClass="gh8"></a>
                                            <v class="fl"></v>
                                        </block>
                                        <a @tap.native="setDataBooleanChange($event, { path: 'guessWordVisible' })" data-path="guessWordVisible" src="wx/94a8" vClass="g2x"></a>
                                    </block>
                                    <block v-else>
                                        <text>已隐藏</text>
                                        <a
                                            @tap.native="setDataBooleanChange($event, { path: 'guessWordVisible' })"
                                            data-path="guessWordVisible"
                                            src="wx/e658"
                                            vClass="g2x btn-visible-hidden"
                                        ></a>
                                    </block>
                                </v>
                            </v>
                            <v class="g27" v-if="guessWordVisible">
                                <block v-if="guessWordPage <= 1">
                                    <a
                                        @tap.native="Zn($event, { link: item.link })"
                                        :data-link="item.link"
                                        mode="heightFix"
                                        :src="item.searchWordImage"
                                        vClass="g28"
                                        v-for="(item, index) in recommendSearchWordList"
                                        :key="index"
                                    ></a>
                                </block>
                                <e
                                    useNew
                                    @tap.native="handleWordSearch($event, { log: '8170837', logWord: item.word, requestId: item.requestId, type: 'guessWord', value: item.word })"
                                    class="g29"
                                    data-log="8170837"
                                    :data-log-word="item.word"
                                    :data-request-id="item.requestId"
                                    data-type="guessWord"
                                    :data-value="item.word"
                                    log="8170837"
                                    :mark:logRequest_id="item.requestId"
                                    observerClass="g2_"
                                    v-for="(item, index) in guessWordsList"
                                    :key="index"
                                >
                                    {{ item.word }}
                                </e>
                            </v>
                            <v style="margin-bottom: 42rpx" v-else></v>
                        </v>
                        <pd externalClass="e6i" pageElSn="9747352" pageSectionSn="9747343" v-if="showOftenBuyTopingList"></pd>
                        <v :class="hotSearchHelpSellWordList.length && hotSearchWordList.length ? 'g2-' : ''">
                            <v class="g3a b94" v-if="hotSearchHelpSellWordList.length">
                                <v class="g20">
                                    <v class="ah5"></v>
                                    <v
                                        @tap.native="handleChange($event, { key: 'hotSearchHelpSellWordList' })"
                                        class="gh8"
                                        data-key="hotSearchHelpSellWordList"
                                        v-if="from === searchPageFromEnum.index"
                                    >
                                        换一批
                                    </v>
                                    <!-- parse <template is="hotSearch" :data="{list:hotSearchHelpSellWordList,SEARCH_SCENE:SEARCH_SCENE,hotWordUtil:hotWordUtil,scene:SEARCH_SCENE.homepageB}"></template> -->
                                    <block name="hotSearch">
                                        <v class="g22">
                                            <v
                                                @tap.native="
                                                    handleWordSearch($event, {
                                                        ext: item,
                                                        referral: SEARCH_SCENE.homepageB,
                                                        requestId: item.requestId,
                                                        type: 'hotWord',
                                                        value: item.word
                                                    })
                                                "
                                                class="g23"
                                                :data-ext="item"
                                                :data-referral="SEARCH_SCENE.homepageB"
                                                :data-request-id="item.requestId"
                                                data-type="hotWord"
                                                :data-value="item.word"
                                                mark:log="7198598"
                                                :mark:logIndex="item.index"
                                                :mark:logRequest_id="item.requestId"
                                                v-for="(item, index) in hotSearchHelpSellWordList"
                                                :key="index"
                                            >
                                                <e useNew @onImpr="bh" class="t7" observerClass="b9j">
                                                    <v class="g24" :style="hotWordUtil.getHotWordColor(index)">{{ index + 1 }}</v>
                                                    <v class="g25" v-if="item.specialHotWordsType"></v>
                                                    <block v-else>
                                                        <v class="d4">{{ item.word }}</v>
                                                        <v class="lj" v-if="item.hotNew">新</v>
                                                        <v class="lj" v-else-if="item.hot">热</v>
                                                    </block>
                                                </e>

                                                <v class="b6f">
                                                    <v class="g26">{{ item.searchHeatLabel }}</v>
                                                </v>
                                            </v>
                                        </v>
                                    </block>
                                </v>
                            </v>
                            <v class="g3b b94" v-if="hotSearchWordList.length">
                                <v class="g20">
                                    <v class="ah5"></v>
                                    <v
                                        @tap.native="handleChange($event, { key: 'hotSearchWordList' })"
                                        class="gh8"
                                        data-key="hotSearchWordList"
                                        v-if="from === searchPageFromEnum.index"
                                    >
                                        换一批
                                    </v>
                                    <!-- parse <template is="hotSearch" :data="{list:hotSearchWordList,SEARCH_SCENE:SEARCH_SCENE,hotWordUtil:hotWordUtil,scene:SEARCH_SCENE.homepageC}"></template> -->
                                    <block name="hotSearch" v-if="false">
                                        <v class="g22">
                                            <v
                                                @tap.native="
                                                    handleWordSearch($event, {
                                                        ext: item,
                                                        referral: SEARCH_SCENE.homepageB,
                                                        requestId: item.requestId,
                                                        type: 'hotWord',
                                                        value: item.word
                                                    })
                                                "
                                                class="g23"
                                                :data-ext="item"
                                                :data-referral="SEARCH_SCENE.homepageB"
                                                :data-request-id="item.requestId"
                                                data-type="hotWord"
                                                :data-value="item.word"
                                                mark:log="7198598"
                                                :mark:logIndex="item.index"
                                                :mark:logRequest_id="item.requestId"
                                                v-for="(item, index) in hotSearchHelpSellWordList"
                                                :key="index"
                                            >
                                                <e useNew @onImpr="bh" class="t7" observerClass="b9j">
                                                    <v class="g24" :style="hotWordUtil.getHotWordColor(index)">{{ index + 1 }}</v>
                                                    <v class="g25" v-if="item.specialHotWordsType"></v>
                                                    <block v-else>
                                                        <v class="d4">{{ item.word }}</v>
                                                        <v class="lj" v-if="item.hotNew">新</v>
                                                        <v class="lj" v-else-if="item.hot">热</v>
                                                    </block>
                                                </e>

                                                <v class="b6f">
                                                    <v class="g26">{{ item.searchHeatLabel }}</v>
                                                </v>
                                            </v>
                                        </v>
                                    </block>
                                </v>
                            </v>
                        </v>
                    </v>
                </block>
                <v class="g3n" v-if="searchType === SEARCH_TYPE.associate && showFollowList">
                    <v class="g2v" v-if="searchHistoryList.length && groupList.length > 0 && !searchValue">
                        <v class="g2z">
                            <v class="baf">
                                <text class="d4">历史搜索</text>
                                <a @tap.native="clearSearchHistory" src="wx/7640" vClass="dnk"></a>
                            </v>
                            <v class="dd">
                                <v
                                    @tap.native="handleWordSearch($event, { referral: SEARCH_SCENE.homepageIndexHistory, value: item })"
                                    class="item"
                                    :data-referral="SEARCH_SCENE.homepageIndexHistory"
                                    :data-value="item"
                                    v-for="(item, index) in searchHistoryList"
                                    :key="index"
                                >
                                    {{ item }}
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="h1" v-if="groupList.length > 0 && !searchValue">发现社群</v>
                    <s
                        @loadMore="Zv"
                        exClsNoMoreClass="f1a"
                        :hasMore="hasMore"
                        :loading="isLoading"
                        noMoreBgColor="#fff"
                        :noMoreText="groupList.length > 0 ? '没有更多了' : ''"
                        :rootMargin="300"
                        v-if="groupList.length > 0"
                    >
                        <v class="p6">
                            <v
                                @tap.native="handleItemClick($event, { item })"
                                :class="'g3g ' + (item.isTop ? 'c51' : '')"
                                :data-item="item"
                                v-for="(item, index) in groupList"
                                :key="index"
                            >
                                <v :class="'a48 ' + (item.isLiveShowNow ? 'g3h' : '')">
                                    <bs style="position: absolute" v-if="item.isLiveShowNow"></bs>
                                    <a :src="item.avatar" vClass="a49"></a>
                                </v>

                                <v class="g3i">
                                    <v class="g3j">
                                        <v class="amt">{{ item.nickName || '' }}</v>
                                        <a src="wx/297a" vClass="adj" v-if="item.isEnterpriseTagUser"></a>
                                        <a mode="heightFix" :src="imgUtil.getCDNImgURL(item.vipTagBg)" vClass="ado" v-if="item.vipTagBg"></a>
                                        <cp externalClass="g5u" :organizer="item"></cp>
                                    </v>
                                    <v class="g3k" v-if="item.followerCount >= 0">成员数{{ item.followerCountStr || '0' }}</v>
                                </v>

                                <v class="g3l">
                                    <a src="wx/376c" vClass="g3m"></a>
                                </v>
                            </v>
                        </v>
                    </s>
                    <v class="g3o" v-if="searchValue && groupList.length === 0">
                        <a src="wx/9ab5" vClass="bl4"></a>
                        <text>暂无搜索结果</text>
                    </v>
                </v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var s = require('../../../@babel/runtime/w');
var r = require('../../../c');
var t = require('../../c');
var i = (e) => {
    var { vipLevel: t, followerCount: i } = e;
    return s(
        s({}, e),
        {},
        {
            self: (0, r.cf)(e.userNo),
            isSub: !!e.subscribed,
            vipTagBg: (0, r.h4)(t),
            followerCountStr: i >= 1000000 ? '10万+' : (0, r.fJ)(i)
        }
    );
};
(0, r.f_)({
    pageProperties: t.B,
    initProperties: {
        userNo: '',
        searchInputComponent: null,
        preSearchValue: '',
        originGuessWordsList: [],
        pageNumber: 1,
        listHelper: null
    },
    behaviors: [
        (0, r.bI)({
            mapState: {
                userInfo: r.bL
            }
        }),
        r.cd,
        t.D,
        r.Z,
        r.gO,
        t.E,
        r.a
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
        recommendSearchWordList: [],
        associatedWordList: [],
        focus: true,
        hotWords: [],
        hotSearchWordList: [],
        hotSearchHelpSellWordList: [],
        originHotSearchWordList: [],
        originHotSearchHelpSellWordList: [],
        SEARCH_SCENE: r.g9,
        searchPageFromEnum: r.e0,
        showHomepageHelpSellTab: false,
        from: '',
        searchValue: '',
        titleImage: '',
        jumpUrl: '',
        guessWordPage: 0,
        guessWordVisible: true,
        searchScrollWord: [],
        showPopover: false,
        SEARCH_TYPE: t.S,
        searchType: t.S.group,
        groupList: [],
        hasMore: false,
        showFollowList: true,
        showOftenBuyTopingList: false
    },
    methods: {
        onSign() {
            this.handleSearchInput = (0, r.bV)(this.handleSearchInput);
            this.initQuery();
            this.Cg();
            this.Zj();
            this.Zg();
            this.b7('activity');
        },
        onUnload() {
            this.listHelper = null;
            this.Zi(320);
        },
        Zg: (0, r._)(function () {
            var that = this;
            return (0, r.D)(function () {
                if (that.from === r.e0.index) {
                    var s = that.s;
                    return (0, r.A)(t.F, function (r) {
                        s.call(that, {
                            showHomepageHelpSellTab: r
                        });
                    });
                }
            });
        }),
        handleSearchInput(e) {
            var { value: s } = (0, r.g)(e);
            var { searchType: i } = this;
            i === t.S.group
                ? (this.s({
                      searchValue: s
                  }),
                  this.Zh(s))
                : i === t.S.associate
                ? this.s({
                      searchValue: s,
                      showFollowList: !s
                  })
                : this.s({
                      searchValue: s
                  });
        },
        Zh(e) {
            var { from: s } = this;
            if (e && [r.e0.index, r.e0.helpSellActivity].indexOf(s) > -1) {
                this.$baseRequest({
                    url: '/api/ktt_search_rec/associated_words/associated_words_list',
                    $c: true,
                    data: {
                        scene: s === r.e0.index ? 1 : 2,
                        search_keyword: e
                    }
                }).then((s) => {
                    var {
                        result: { associatedWordList: r, requestId: t }
                    } = s;
                    this.s({
                        associatedWordList: r.map((s) => {
                            var { word: r, hot: i } = s;
                            return {
                                requestId: t,
                                hot: i,
                                word: r,
                                value: e,
                                list: r.split(e)
                            };
                        })
                    });
                });
            }
        },
        Zi(e) {
            this.searchInputComponent = this.zpSelectComponent('#search-index');
            var { from: s } = this;
            if ([r.e0.index, r.e0.captain].includes(s) && this.searchInputComponent) {
                var { wordList: t, current: i } = this.searchInputComponent.data;
                this.$eventChannel.emitPromise(e, this.bk(t, i));
            }
        },
        Zj() {
            var { from: e } = this;
            e === r.e0.captain
                ? this.Zt()
                : e === r.e0.index
                ? (Promise.all([
                      this.Zr(
                          {
                              scene: 1,
                              size: 40
                          },
                          'originHotSearchWordList'
                      ),
                      this.Zr(
                          {
                              scene: 4,
                              size: 40
                          },
                          'originHotSearchHelpSellWordList'
                      )
                  ]).then(() => {
                      this.s({
                          hotSearchWordList: this.Zp(true),
                          hotSearchHelpSellWordList: this.Zq(true)
                      });
                  }),
                  this.Zk())
                : e === r.e0.helpSellActivity &&
                  this.Zr(
                      {
                          scene: 2,
                          size: 20
                      },
                      'hotSearchWordList'
                  );
        },
        Zk() {
            this.$baseRequest({
                url: '/api/ktt_search_rec/guess_words/guess_words_list',
                $c: true,
                $e: true
            }).then((e) => {
                var {
                    result: { guessWordsList: r, recommendSearchWordList: t, requestId: i }
                } = e;
                this.originGuessWordsList = r.map((e) =>
                    s(
                        s({}, e),
                        {},
                        {
                            requestId: i
                        }
                    )
                );
                this.s(
                    s(
                        s({}, this.Zl()),
                        {},
                        {
                            recommendSearchWordList: t
                        }
                    )
                );
            });
        },
        Zl() {
            if (!this.originGuessWordsList.length) {
                return {};
            }
            var { guessWordPage: e } = this;
            var s = (e % Math.ceil(this.originGuessWordsList.length / 8)) + 1;
            return {
                guessWordPage: s,
                guessWordsList: this.originGuessWordsList.slice(8 * (s - 1), 8 * s)
            };
        },
        Zm() {
            this.s(this.Zl());
        },
        Zn(e) {
            var { link: s } = (0, r.g)(e);
            (0, r.O)({
                url: s
            });
        },
        Zo(e, s) {
            if (void 0 === s) {
                s = false;
            }
            var { remainList: t, randomList: i } = e.reduce((e, r) => (s && (r.hotNew || r.specialHotWordsType) ? e.remainList.push(r) : e.randomList.push(r), e), {
                remainList: [],
                randomList: []
            });
            return t.concat((0, r.jM)(i).slice(0, Math.max(10 - t.length, 0))).sort((e, s) => s.score - e.score);
        },
        Zp(e) {
            if (void 0 === e) {
                e = false;
            }
            return this.Zo(this.originHotSearchWordList, e);
        },
        Zq(e) {
            if (void 0 === e) {
                e = false;
            }
            return this.Zo(this.originHotSearchHelpSellWordList, e);
        },
        handleChange(e) {
            var { key: s } = (0, r.g)(e);
            'hotSearchWordList' === s
                ? this.s({
                      hotSearchWordList: this.Zp()
                  })
                : 'hotSearchHelpSellWordList' === s &&
                  this.s({
                      hotSearchHelpSellWordList: this.Zq()
                  });
        },
        Zr(r, t) {
            return this.$baseRequest({
                url: '/api/ktt_search_rec/hot_words/hot_words_list',
                data: r,
                $c: true
            }).then((r) => {
                var {
                    result: { hotWordsList: i, requestId: a }
                } = r;
                this.s(
                    e(
                        {},
                        t,
                        i.map((e, r) =>
                            s(
                                s({}, e),
                                {},
                                {
                                    requestId: a,
                                    index: r
                                }
                            )
                        )
                    )
                );
            });
        },
        initQuery() {
            var { search_page_from: e = r.e0.index, user_no: s = '', search_value: t = '', jump_url: i, title_image: a } = this.$query;
            this.userNo = decodeURIComponent(s);
            if (e === r.e0.captain) {
                var { trackingInfo: o } = this;
                this.$impr({
                    page_el_sn: o.captainSearch
                });
            }
            e === r.e0.index
                ? this.i({
                      _x_rec_universal_src: '13'
                  })
                : e === r.e0.captain &&
                  this.i({
                      _x_rec_universal_src: '63'
                  });
            this.s({
                from: e,
                searchValue: t,
                jumpUrl: i,
                titleImage: a,
                showOftenBuyTopingList: e === r.e0.index
            });
        },
        Cg() {
            if ([r.e0.index, r.e0.captain].includes(this.from)) {
                this.$eventChannel.once(319, (e) => {
                    this.s({
                        searchScrollWord: e
                    });
                });
            }
        },
        handleSearch(e) {
            var { ext: s } = (0, r.g)(e);
            var { searchType: i } = this;
            if (i === t.S.associate) {
                var { value: a } = (0, r.g)(e);
                this.s({
                    searchValue: a
                });
                this.Zu();
                return void this.b6(a);
            }
            var o = (0, r.k)(s, 'requestId');
            this._Zs(e, '', o);
        },
        handleWordSearch(e) {
            var { requestId: s, type: i, value: a } = (0, r.g)(e);
            var { searchType: o } = this;
            if (o === t.S.associate) {
                this.s({
                    searchValue: a
                });
                return void this.Zu();
            }
            this.standardLogClick(e);
            this._Zs(e, i, s);
        },
        _Zs(e, t, i) {
            var { value: a, referral: o = r.g9.homepage, ext: h } = (0, r.g)(e);
            var { from: n, searchValue: c, jumpUrl: l, showHomepageHelpSellTab: u, searchType: d } = this;
            this.preSearchValue = c;
            if (a) {
                var p = o;
                var _ = {};
                var g = n === r.e0.index;
                if (h && h.scene) {
                    p = h.scene;
                }
                if (g) {
                    _ = {
                        _x_rec_universal_src: '13',
                        _x_rec_chain_src: '13'
                    };
                    p === r.g9.homepageRolling
                        ? Object.assign(_, {
                              _x_sub_chain_src: 1
                          })
                        : p === r.g9.homepageIndexHistory
                        ? Object.assign(_, {
                              _x_sub_chain_src: 2
                          })
                        : 'guessWord' === t
                        ? Object.assign(_, {
                              _x_sub_chain_src: 4
                          })
                        : p === r.g9.homepage &&
                          Object.assign(_, {
                              _x_sub_chain_src: 3
                          });
                }
                if (i && 'hotWord' === t) {
                    var { from: m } = this;
                    g
                        ? p === r.g9.homepageB
                            ? (_ = {
                                  _x_rec_universal_src: '78',
                                  _x_rec_chain_src: '78',
                                  _x_sub_chain_src: 1
                              })
                            : p === r.g9.homepageC &&
                              (_ = {
                                  _x_rec_universal_src: '78',
                                  _x_rec_chain_src: '78',
                                  _x_sub_chain_src: 2
                              })
                        : m !== r.e0.captain &&
                          (_ = {
                              _x_rec_universal_src: '79'
                          });
                }
                this.b6(a);
                l
                    ? n === r.e0.newPersonal
                        ? (0, r.bk)({
                              url: l,
                              params: (0, r.r)(
                                  s(
                                      s(
                                          {
                                              keyword: a
                                          },
                                          _
                                      ),
                                      {},
                                      {
                                          original_keyword: 'associatedWord' === t ? this.preSearchValue : '',
                                          _x_request_id: i
                                      }
                                  )
                              )
                          })
                        : (0, r.O)({
                              url: l,
                              params: (0, r.r)(
                                  s(
                                      s(
                                          {
                                              keyword: a,
                                              user_no: this.userNo,
                                              original_keyword: 'associatedWord' === t ? this.preSearchValue : ''
                                          },
                                          _
                                      ),
                                      {},
                                      {
                                          _x_request_id: i
                                      }
                                  )
                              )
                          })
                    : (0, r.O)({
                          url: r.L.indexSearchResult,
                          params: (0, r.r)(
                              s(
                                  s(
                                      {
                                          search_page_from: n,
                                          search_type: d,
                                          user_no: this.userNo,
                                          search_value: a,
                                          is_b: u ? '1' : '',
                                          original_keyword: 'associatedWord' === t ? this.preSearchValue : '',
                                          referral: p
                                      },
                                      _
                                  ),
                                  {},
                                  {
                                      _x_request_id: i
                                  }
                              )
                          ),
                          success: () => {
                              if ([r.e0.index, r.e0.captain].includes(n)) {
                                  this.Zi(322);
                              }
                          }
                      });
                return this.$eventChannel.once(30, (e) => {
                    var { value: s } = e;
                    this.s({
                        searchValue: s,
                        focus: true
                    });
                    this.Zh(s);
                });
            }
            this.s({
                searchValue: a
            });
        },
        Zt() {
            var { from: e } = this;
            var { user_no: t } = this.$query;
            this.$baseRequest({
                url: '/api/ktt_gateway/user/search_rec',
                $e: true,
                $c: true,
                data: {
                    scene: 1,
                    user_no: decodeURIComponent(t)
                }
            })
                .then((t) => {
                    var i = (0, r.k)(t || {}, 'result.hotWords') || [];
                    i =
                        e !== r.e0.captain
                            ? i.map((e) => e.content)
                            : i.map((e) => {
                                  var { content: r = '' } = e;
                                  if (r.length > 18) {
                                      r = r.substring(0, 18);
                                  }
                                  return s(
                                      s({}, e),
                                      {},
                                      {
                                          content: r
                                      }
                                  );
                              });
                    this.s({
                        hotWords: [i]
                    });
                })
                .catch(r.e);
        },
        Nz(e) {
            var { type: s } = (0, r.g)(e);
            this.s({
                searchType: s,
                showPopover: false,
                focus: true
            });
            this.b7(s === t.S.associate ? 'follow' : 'activity');
            if (s === t.S.associate) {
                this.Zu();
            }
        },
        Zu: (0, r._)(function () {
            var that = this;
            that.pageNumber = 1;
            that.listHelper
                ? that.listHelper.reset()
                : (that.listHelper = new r.ap({
                      uniqueKey: 'userNo'
                  }));
            that.$showLoading();
            return (0, r.f)(that.Zv(), function () {
                that.$hideLoading();
            });
        }),
        Zv() {
            this.s({
                isLoading: true
            });
            var { searchValue: e, groupList: s } = this;
            return this.$baseRequest({
                url: '/api/ktt_gateway/business/follow/list_following',
                $c: true,
                $s: true,
                data: {
                    pageNumber: this.pageNumber,
                    pageSize: 15,
                    keyword: e,
                    fromHp: 1
                }
            })
                .then((e) => {
                    var r = (e.result || [] || []).map(i);
                    var t = this.listHelper.formatListData(r);
                    this.s({
                        isLoading: false,
                        hasMore: r.length > 0,
                        groupList: 1 === this.pageNumber ? t : s.concat(t),
                        showFollowList: true
                    });
                    this.pageNumber++;
                })
                .catch(() => {
                    this.s({
                        isLoading: false
                    });
                });
        },
        handleItemClick(e) {
            var { item: s } = (0, r.g)(e);
            if (s && s.userNo) {
                (0, r.O)({
                    url: r.L.captain,
                    params: {
                        user_no: s.userNo
                    }
                });
            }
        },
        Nx() {
            this.s({
                showPopover: false
            });
        },
        Ny() {
            this.s({
                showPopover: true
            });
        }
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    width: 100%;
}
.g2s,
page {
    min-height: 100vh;
}
.g2s {
    background-color: #fff;
    width: 100vw;
}
.ay {
    align-items: center;
    display: flex;
    justify-content: center;
    width: 100%;
}
.ay .ia {
    height: 36rpx;
}
.ar4.a9d {
    background: #fff;
    margin-left: 30rpx;
    padding: 16rpx 32rpx !important;
    width: calc(100vw - 62rpx);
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
.g2v {
    background-color: #fff;
    flex-grow: 1;
}
.baf {
    align-items: center;
    display: flex;
    height: 32rpx;
    justify-content: space-between;
    margin: 24rpx 0 12rpx;
}
.baf .d4 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 1;
}
.baf .g2w {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
}
.baf .g2w .g2x,
.baf .g2w .gh8 {
    height: 32rpx;
    margin-left: 16rpx;
    width: 32rpx;
}
.baf .g2w .fl {
    background: rgba(0, 0, 0, 0.08);
    height: 24rpx;
    margin-left: 24rpx;
    margin-right: 8rpx;
    width: 1px;
}
.baf .dnk {
    height: 32rpx;
    width: 32rpx;
}
.g2y {
    margin: 24rpx 32rpx 32rpx;
}
.g2y .dd {
    display: flex;
    flex-wrap: wrap;
    margin-left: -8rpx;
    max-height: 160rpx;
    overflow: hidden;
}
.g2y .dd .item {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 32rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 64rpx;
    line-height: 64rpx;
    margin: 8rpx 16rpx 8rpx 0;
    max-width: 300rpx;
    min-width: 64rpx;
    overflow: hidden;
    padding: 0 24rpx;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g2z {
    margin: 24rpx 32rpx 32rpx;
}
.g2z .dd {
    display: flex;
    flex-wrap: wrap;
    max-height: 160rpx;
    overflow: hidden;
}
.g2z .dd .item {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 32rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 64rpx;
    line-height: 64rpx;
    margin: 8rpx 16rpx 8rpx 0;
    max-width: 300rpx;
    min-width: 64rpx;
    overflow: hidden;
    padding: 0 24rpx;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g20 {
    color: #58595b;
    font-size: 24rpx;
    position: relative;
    z-index: 0;
}
.g20::after {
    border: 1px solid #ffece3;
    border-radius: 16rpx;
    bottom: 0;
    content: '';
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    z-index: -1;
}
.g20 .ah5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fb92.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 96rpx;
    margin-bottom: -20rpx;
    position: relative;
    width: 100%;
    z-index: -1;
}
.g20 .gh8 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    justify-content: center;
    line-height: 1;
    position: absolute;
    right: 24rpx;
    top: 32rpx;
}
.g20 .gh8::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/864d.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.g20 .g22 {
    border-top: none;
    font-size: 28rpx;
    padding: 0 24rpx;
}
.g20 .g22 .g23 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 80rpx;
    justify-content: space-between;
}
.g20 .g22 .g23:last-child {
    border: none;
}
.g20 .g22 .b9j {
    align-items: center;
    display: flex;
    flex: 1;
    max-width: 450rpx;
    min-width: 0;
}
.g20 .g22 .g24 {
    border-radius: 4rpx;
    color: #fff;
    flex-shrink: 0;
    font-size: 22rpx;
    font-weight: 700;
    height: 30rpx;
    line-height: 30rpx;
    margin-right: 16rpx;
    text-align: center;
    width: 30rpx;
}
.g20 .g22 .g25 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/254d.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    color: #fff;
    font-size: 24rpx;
    font-weight: 900;
    height: 32rpx;
    line-height: 32rpx;
    padding: 0 8rpx;
    width: 136rpx;
}
.g20 .g22 .d4 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g20 .g22 .lj {
    border: 1px solid rgba(255, 76, 50, 0.5);
    border-radius: 4rpx;
    color: #ff4c32;
    flex-shrink: 0;
    font-size: 22rpx;
    justify-content: center;
    margin-left: 8rpx;
    width: 30rpx;
}
.g20 .g22 .b6f,
.g20 .g22 .lj {
    align-items: center;
    display: flex;
    height: 30rpx;
}
.g20 .g22 .b6f {
    flex: 0 0 auto;
    justify-content: space-between;
    margin-left: 24rpx;
}
.g20 .g22 .b6f .g26 {
    color: #9c9c9c;
    font-size: 24rpx;
    max-width: 116rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.t7 {
    align-items: center;
    min-width: 0;
}
.g27,
.t7 {
    display: flex;
}
.g27 {
    flex-wrap: wrap;
    font-size: 0;
}
.g27 .g28 {
    width: 266rpx;
}
.g27 .g28,
.g27 .g29 {
    height: 64rpx;
    margin: 8rpx 16rpx 8rpx 0;
}
.g27 .g2_ {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 32rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    padding: 0 24rpx;
}
.g2- {
    display: flex;
    flex-wrap: nowrap;
    margin: 24rpx 0 32rpx;
    overflow: auto;
    padding: 0 0 0 32rpx;
}
.g2- .g3a .ah5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9447.png.slim.png');
}
.g2- .b94 {
    flex-shrink: 0;
    margin: 0 24rpx 0 0;
    padding: 0;
    width: 506rpx;
}
.g2- .g3b {
    margin: 0;
    padding-right: 32rpx;
    width: 538rpx;
}
.g2- .g3b .ah5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9a2a.png.slim.png');
}
.b94 {
    margin: 24rpx 0 32rpx;
    padding: 0 32rpx;
}
.g3b .t {
    color: #151516;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    margin: 24rpx 0;
}
.g3b .dd {
    display: flex;
    justify-content: space-between;
}
.g3b .dd .item {
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 44rpx;
    margin-top: 18rpx;
}
.g3b .dd .item:first-child {
    margin-top: 0;
}
.g3b .dd .item .d4 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 278rpx;
}
.g3c .d8v {
    margin: 0 32rpx;
}
.g3c .d8v .cr4 {
    width: 100%;
}
.g3c .fdn {
    background: #fff;
    border-radius: 0 0 8px 8px;
    margin: 0 auto;
    padding: 0 24rpx;
    width: 686rpx;
}
.g3c .fdn .item {
    border-bottom: 1px solid #f4f4f4;
    height: 96rpx;
    justify-content: space-between;
}
.g3c .fdn .item,
.g3c .fdn .item .left {
    align-items: center;
    display: flex;
}
.g3c .fdn .item .left .eol {
    background-color: #ffb218;
    border-radius: 2px;
    color: #fff;
    font-size: 22rpx;
    height: 30rpx;
    margin-right: 16rpx;
    text-align: center;
    width: 30rpx;
}
.g3c .fdn .item .left .t {
    box-sizing: border-box;
    color: #58595b;
    font-size: 28rpx;
    margin-right: 8rpx;
}
.g3c .fdn .item .left .a5t {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b051.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    width: 30rpx;
}
.g3c .fdn .item:last-of-type {
    border-bottom: none;
}
.g3d {
    background-color: #fff;
    display: flex;
    padding-left: 32rpx;
    position: relative;
}
.g3d .g3e {
    align-items: center;
    background-color: #f7f7f7;
    border-radius: 16rpx;
    display: flex;
    height: 80rpx;
    left: 32rpx;
    position: absolute;
    top: 16rpx;
    width: 132rpx;
}
.g3d .g3e text {
    color: #58595b;
    font-size: 32rpx;
    margin-left: 24rpx;
}
.g3d .g3e .g3f {
    height: 16rpx;
    margin-left: 6rpx;
    width: 14rpx;
}
.g3d .g3e .h9 {
    height: 32rpx;
    margin-left: 20rpx;
    transform: translateY(1rpx);
    width: 2rpx;
}
.oe {
    display: none;
    right: 20rpx;
    top: -8rpx;
}
.of {
    background-color: initial !important;
    box-shadow: none !important;
    left: -12rpx;
    top: 60rpx;
    z-index: 999 !important;
}
.og {
    align-items: center;
    background: url('https://promotion.pddpic.com/promo/ktt/wx/320e.png.slim.png');
    background-size: contain;
    display: flex;
    flex-direction: column;
    height: 188rpx;
    justify-content: center;
    padding-top: 4rpx;
    position: relative;
    width: 136rpx;
}
.og.e1t {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1615.png.slim.png');
    height: 266rpx;
}
.og .ao_ {
    align-items: center;
}
.og .ao-,
.og .ao_ {
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 80rpx;
    justify-content: center;
    width: 100%;
}
.og .ao-.lz,
.og .ao_.lz {
    color: #07c160;
}
.og .ao- {
    padding-top: 18rpx;
}
.p6 {
    background: #fff;
}
.g3g,
.p6 {
    position: relative;
}
.g3g {
    align-items: center;
    box-shadow: inset 0-1px 0 0 rgba(0, 0, 0, 0.03);
    display: flex;
    margin-left: auto;
    margin-right: auto;
    padding: 24rpx 0;
    width: calc(100vw - 64rpx);
}
.g3g.c51 {
    background: rgba(7, 193, 96, 0.04);
}
.g3g .a48 {
    border-radius: 8rpx;
    box-sizing: initial;
    flex-shrink: 0;
    height: 72rpx;
    margin-right: 16rpx;
    overflow: hidden;
    position: relative;
    width: 72rpx;
}
.g3g .a48.g3h {
    overflow: inherit;
}
.g3g .a49 {
    border-radius: 8rpx;
    height: 100%;
    width: 100%;
}
.g3g .g3i {
    display: flex;
    flex: 1;
    flex-direction: column;
}
.g3g .adj {
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 4rpx;
    width: 56rpx;
}
.g3g .g3j {
    align-items: center;
    display: flex;
    max-width: 490rpx;
}
.g3g .g3j .amt {
    color: #151516;
    font-size: 28rpx;
    line-height: 32rpx;
    max-width: 490rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g3g .g3j .ado {
    display: block;
    flex-shrink: 0;
    height: 28rpx;
    margin-left: 6rpx;
    width: 50rpx;
}
.g3g .g3k {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.g3g .g3l {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: space-between;
}
.g3g .g3l .g3m {
    height: 48rpx;
    width: 16rpx;
}
.g3n {
    background-color: #fff;
    min-height: 80vh;
    width: 100vw;
}
.g3n .h1 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 500;
    margin-left: 32rpx;
    margin-top: 20rpx;
}
.g3n .g3o {
    align-self: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-left: auto;
    margin-right: auto;
    margin-top: 400rpx;
    width: 260rpx;
}
.g3n .g3o .bl4 {
    height: 260rpx;
    width: 260rpx;
}
.g3n .g3o text {
    color: #9c9c9c;
    font-size: 26rpx;
    text-align: center;
}
.e6i {
    position: relative;
}
@import '@/packageToC/pages/indexSearch/indexSearch.css';
</style>
