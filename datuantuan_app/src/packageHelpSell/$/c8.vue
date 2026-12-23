<template>
    <view>
        <s
            @loadMore="loadMore"
            :exClsNoMoreClass="'__' + exClsNoMoreClass"
            :hasMore="hasMore"
            :loadMoreError="loadMoreError"
            :loading="isLoading"
            :noMoreBgColor="noMoreBgColor"
            :noMoreText="listData.length > 1 ? '没有更多了' : ''"
            :rootMargin="2000"
            v-if="listData.length || hasMore"
        >
            <v class="can-sell-act" v-if="!listData.length">
                <slot name="first"></slot>
            </v>
            <v :class="useFrom === 'summerRankActivity' ? 'ac1' : ''" :id="'help-sell-item-' + index" v-for="(item, index) in listData" :key="index">
                <v @tap.native="fc" class="act" v-if="showObserve && index === preFirstIndex && lastLookData.firstCreatedAt">
                    <v class="acu">跳到上次浏览位置</v>
                    <a vClass="acv"></a>
                </v>

                <cn
                    :activeOptFeedNo="activeOptFeedNo"
                    :activitySrc="activitySrc"
                    @handleBlackGroup="_overWriteHandleBlackGroup($event, { listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                    @handleCardEnter="handleCardEnter($event, { listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                    @handleCardLeave="handleCardLeave($event, { listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                    @handleObserve="handleObserve($event, { listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                    @handleShare="cG($event, { listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                    @handleShowPublicPraise="cG($event, { listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                    @handleShowTips="handleShowTips($event, { listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                    @onCardClick="pN($event, { listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                    @updateFeedsItem="updateFeedsItem($event, { listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                    @updateFeedsItemEvent="ci($event, { listName: 'listData', tagId: 'feeds-' + item.activityNo })"
                    :canCreateModifyGroup="canCreateModifyGroup"
                    :curObIndex="curObIndex"
                    data-list-name="listData"
                    :enableSimilarRec="enableSimilarRec"
                    :followTemplateData="followTemplateData"
                    :hadPromiseTag="hadPromiseTag"
                    :helpSellFeedsSupportCardAb="helpSellFeedsSupportCardAb"
                    :id="'feeds-' + item.activityNo"
                    :index="index"
                    :item="item"
                    :keepHelpSelledItem="keepHelpSelledItem"
                    :locationSubscribeMessage="$gray.locationSubscribeMessage"
                    :lockSubStatus="lockSubStatus"
                    :lockSubStatusInited="lockSubStatusInited"
                    :lockSubStatusVal="lockSubStatusVal"
                    :noMarginTop="firstNoMargin && index === 0"
                    :recUniversalSrc="recUniversalSrc"
                    :showAuthor="showAuthor"
                    :showFeedsOp="showFeedsOp"
                    :showObserve="showObserve"
                    :showShareHelpSellBtn="currentTab !== TABS.canTab"
                    :showSubscribe="showSubscribe"
                    :sortType="currentTab === TABS.canTab && queryParams.sortType !== null ? (tab ? tab : tab + '_') + queryParams.sortType : tab"
                    :subUniversalSrc="activitySrc || queryParams.sortType || 3"
                    titleBottomBg="#fff"
                    :trackingData="trackingData"
                >
                    <slot name="first" v-if="index === 0"></slot>
                </cn>
            </v>
        </s>
        <v :class="'acw ' + (firstNoMargin ? 'acx' : '')" v-else-if="preLoading">
            <v class="acy"></v>
            <v class="acy"></v>
        </v>
        <v class="can-sell-act" v-else>
            <slot name="first"></slot>
        </v>
        <!-- parse <include src="bm.wxml"></include> -->
        <block>
            <i customWXContentSlot highlightBtn overDialog showClose wxModal id="blackHelpsellerModal">
                <v class="ln">
                    <a src="wx/61f3" vClass="lo"></a>
                    <a src="wx/8d09" vClass="lp"></a>
                    <v class="lq">*可以帮你更快定位到想看到的帮卖团哦</v>
                </v>
            </i>
            <i customWXContentSlot overDialog wxModal contentClass="lt" id="blackHelpSellerEarlyDialog">
                <v class="lr">
                    <v class="dd">确认后，TA的帮卖团不再出现在本页如需重新看到TA的帮卖团，可在供货团长详情页点击【显示TA的帮卖团】</v>
                    <a src="wx/d829" vClass="ls"></a>
                </v>
            </i>
        </block>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import __wtu_imp_s from '../../e/b4/h/b';
import __wtu_imp_i from '../../e/cl/b';
import an from '../../e/ep/b';
import cn from './mm';
import __wtu_imp_a from '../../e/bv/e';
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.getStorageCacheSort = c;
var e = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/a');
var a = require('../../c');
var i = require('./gp.js');
var r = require('./lc.js');
var s = require('./bi.js');
var o = require('./gm.js');
var l = {
    canTab: '1',
    alreadyTab: '2'
};
var { navBarHeight: n } = (0, a.H)();
var d = (0, a.b$)({
    p: {
        showObserve: [2, false],
        lastLookData: [3, {}]
    },
    d: {
        preFirstIndex: -1,
        preLastIndex: -1,
        curObIndex: 0
    },
    m: {
        handleObserve(e) {
            var { index: t } = (0, a.g)(e);
            var { listData: i } = this;
            var { createdAt: r } = i[t] || {};
            var s = (i[0] || {}).createdAt;
            this.s({
                curObIndex: t
            });
            this.t('handleObserve', {
                observeNum: t + 1,
                lastCreatedAt: r,
                firstCreatedAt: s
            });
        },
        fc: (0, a._)(function (e) {
            var that = this;
            var { lastLookData: i, preFirstIndex: r, preLastIndex: s, listData: o, hasMore: l } = that;
            var { observeNum: n } = i || {};
            if (n > 100 && o.length - r > 100) {
                var d = r + 100;
                (0, a.j)();
                return void that.fd(d);
            }
            return s > 0
                ? ((0, a.j)(), void that.fd(s))
                : (e &&
                      (0, a.i)({
                          title: '正在加载'
                      }),
                  (0, a.D)(function () {
                      if (l) {
                          return (0, a.f)(that.loadList(), function () {
                              that.fc();
                          });
                      }
                      (0, a.j)();
                  }));
        }),
        fd: (0, a._)(function (e) {
            if (void 0 === e) {
                e = 0;
            }
            return (0, a.f)((0, a.dL)(this, '#help-sell-item-' + e), function (e) {
                return (0, a.f)(
                    a.w.pageScrollTo({
                        scrollTop: -n + e,
                        duration: 0
                    }),
                    function () {
                        return (0, a.f)((0, a.cP)(200), function () {
                            return (0, a.a8)(
                                a.w.pageScrollTo({
                                    scrollTop: -n + e,
                                    duration: 0
                                })
                            );
                        });
                    }
                );
            });
        })
    }
});
var h = (0, a.b$)({
    b: [a.cd],
    d: {
        activeOptFeedNo: '',
        listData: []
    },
    m: {
        blackHelpSellerCallback(e) {
            this.s({
                listData: this.listData.filter((t) => t.ownerUserNo !== e)
            });
        },
        changeActivityCollectState(e, a) {
            var { listData: i = [] } = this;
            var r = i.findIndex((t) => t.activityNo === e);
            if (r >= 0) {
                this.s(t({}, 'listData[' + r + '].isBookmarked', !!a));
            }
        },
        bi(e) {
            var { activityNo: a, isBookmarked: i } = this.listData[e];
            var r = i ? '/api/ktt_gateway/user/common/bookmark/cancel' : '/api/ktt_gateway/user/common/bookmark/add';
            this.$click({
                page_el_sn: i ? '5629044' : '5629043'
            });
            this.$baseRequest({
                url: r,
                convertToCamel: true,
                convertRequestToSnake: true,
                noErrorToast: true,
                data: {
                    code: 'ACTIVITY_COLLECT',
                    markNo: a
                }
            })
                .then(() => {
                    this.$showToast({
                        title: i ? '已取消收藏' : '收藏成功！可在个人中心查看'
                    });
                    this.s(t({}, 'listData[' + e + '].isBookmarked', !i));
                })
                .catch((a) => {
                    44044 === a.errorCode
                        ? (this.$showToast({
                              title: '已取消收藏'
                          }),
                          this.s(t({}, 'listData[' + e + '].isBookmarked', false)))
                        : 44043 === a.errorCode
                        ? (this.$showToast({
                              title: '收藏成功！可在个人中心查看'
                          }),
                          this.s(t({}, 'listData[' + e + '].isBookmarked', true)))
                        : this.$showToast({
                              title: a.errorMsg || '操作失败，请稍后重试'
                          });
                });
        }
    }
});
function c() {
    return a.w
        .getStorage({
            key: '102'
        })
        .then((e) => {
            var { data: t } = e;
            return +t;
        })
        .catch(
            () => (
                a.w.setStorage({
                    key: '102',
                    data: i.S.comprehensive
                }),
                i.S.comprehensive
            )
        );
}
class p extends a.B {
    constructor(t, a) {
        if (void 0 === t) {
            t = {};
        }
        if (void 0 === a) {
            a = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/activity/feeds/already_help_activity',
                    $c: true,
                    $s: true
                },
                t
            ),
            pageSizeKey: 'pageSize',
            pageNumberKey: 'pageNumber',
            pageSize: 20,
            key: 'activityNo',
            name: 'AlreadyHelpSellFeedsModel',
            useListId: true
        });
        this.options = {};
        if (a) {
            this.options = a;
        }
    }
    formatList(e) {
        var { list: t = [] } = e || {};
        if (this.pageNumber === this.initialPageNumber && !t.length) {
            var { url: i, data: r = {} } = this.requestConfig;
            (0, a.K)({
                type: 'search_empty',
                tags: {
                    url: i,
                    tab: r.sortType,
                    isSearch: !!r.keyword
                }
            });
        }
        return (t || []).map((e) => (0, a.dO)(e, this.options));
    }
}
(0, a.p)({
    options: {
        multipleSlots: true
    },
    b: [
        d,
        h,
        a.cj,
        a.dM,
        s.h,
        (0, a.dN)({
            showFeedsOp: true,
            showSubscribe: true
        })
    ],
    p: {
        sortGrayEnable: [2, false],
        activitySrc: [0, ''],
        timeSpanAsAfterPriceLabel: [2, false],
        recUniversalSrc: [0, ''],
        helpSellScene: [0, ''],
        currentTab: [0, l.canTab],
        showAuthor: [2, true],
        tab: [0, ''],
        showSubscribe: [2, false],
        queryParams: [
            3,
            {},
            function (e) {
                var { isNeedQuery: t } = this;
                t ? Object.keys(e || {}).length && this.initData() : this.initData();
            }
        ],
        trackingData: [3, {}],
        isNeedQuery: [2, false],
        hadPromiseTag: [2, false],
        showFeedsOp: [2, false],
        canCreateModifyGroup: [2, true],
        firstNoMargin: [2, false],
        keepHelpSelledItem: [2, false],
        noMoreBgColor: [0, '#f0f0f0'],
        exClsNoMoreClass: [0, ''],
        useFrom: [0, ''],
        enableSimilarRec: [2, false],
        helpSellFeedsSupportCardAb: [2, false]
    },
    d: {
        TABS: l,
        freqShowStore: {
            blackHelpSellerEarlyDialog: {
                show: false,
                showCount: 5
            }
        }
    },
    pageLifetimes: {
        hide() {
            this.m4();
        }
    },
    isClickItem: false,
    viewIndex: -1,
    addCombinationTimeout: 0,
    viewPortList: [],
    graySortType: i.S.comprehensive,
    canHelpSellFeedsModel: void 0,
    alreadyHelpSellFeedsModel: void 0,
    m: {
        initData() {
            var { sortGrayEnable: e } = this;
            return e ? (void 0 !== this.graySortType ? this.fetchData(this.graySortType) : c().then((e) => ((this.graySortType = e), this.fetchData(e)))) : this.fetchData();
        },
        fetchData(t) {
            if (void 0 === t) {
                t = i.S.comprehensive;
            }
            var { currentTab: a } = this;
            var r =
                a === l.canTab
                    ? e(
                          {
                              sortType: t
                          },
                          this.queryParams
                      )
                    : this.queryParams;
            this.getListModel()
                .reset()
                .updateRequestParams({
                    data: e(
                        {
                            historyCombinationSn: ''
                        },
                        r
                    )
                });
            this.isClickItem = false;
            this.s({
                listData: [],
                hasMore: false,
                preLoading: true
            });
            this._pO();
            return this.loadList(true);
        },
        pL() {
            if (!this.canHelpSellFeedsModel) {
                var { timeSpanAsAfterPriceLabel: e, helpSellScene: t, hadPromiseTag: a } = this;
                var i = {
                    timeSpanAsAfterPriceLabel: e,
                    hadPromiseTag: a
                };
                this.canHelpSellFeedsModel = 'helpSellActivity' === t ? new r.H({}, i) : 'partCommissionManage' === t ? new r.P({}, i) : new r.a({}, i);
            }
            return this.canHelpSellFeedsModel;
        },
        pM() {
            if (!this.alreadyHelpSellFeedsModel) {
                var { timeSpanAsAfterPriceLabel: e } = this;
                this.alreadyHelpSellFeedsModel = new p(
                    {},
                    {
                        timeSpanAsAfterPriceLabel: e
                    }
                );
            }
            return this.alreadyHelpSellFeedsModel;
        },
        getListModel() {
            var { currentTab: e } = this;
            return e === l.canTab ? this.pL() : this.pM();
        },
        _overWriteGetFeedHomePageModel() {
            return this.getListModel();
        },
        pN(e) {
            var { item: t } = (0, a.g)(e);
            if (t && t.feedTypeCode === o.F.COMBINATION && 1 === t.feedSubTypeCode) {
                this._overWriteGetFeedHomePageModel().updateRequestParams({
                    data: {
                        historyCombinationSn: t.combinationSn
                    }
                });
            }
        },
        _overWriteAfterGetNextPage(t) {
            var { preFirstIndex: a, preLastIndex: i } = this;
            var { lastLookData: r, showObserve: s, listData: o } = this;
            var { abort: l, pageNumber: n, list: d = [] } = t;
            if (l) {
                return t;
            }
            var { lastCreatedAt: h, firstCreatedAt: c } = r || {};
            var p = s && c;
            if (1 === n && p) {
                a = 0;
                i = 0;
            }
            d.forEach((e, t) => {
                if (p) {
                    if (e.createdAt > c) {
                        a += 1;
                    }
                    if (e.createdAt <= h && i > 0) {
                        i = 1 === n ? t : o.length + t;
                    }
                }
            });
            var u = {};
            if (p) {
                u = {
                    preFirstIndex: a,
                    preLastIndex: i
                };
            }
            this.s(
                e(
                    {
                        preLoading: false
                    },
                    u
                )
            );
            return t;
        },
        loadList: (0, a._)(function (e) {
            if (void 0 === e) {
                e = false;
            }
            var that = this;
            if (e) {
                that.t('toggleEmpty', {
                    visible: false
                });
                that.$showLoading({
                    title: '加载中...'
                });
            }
            return (0, a.f)(
                that.loadMoreListData(that.queryParams).catch(
                    (0, a._)(function (e) {
                        that.s({
                            preLoading: false
                        });
                        return (0, a.a8)((0, a.dP)(e).catch(a.e));
                    })
                ),
                function () {
                    if (e) {
                        that.$hideLoading();
                    }
                    if (e) {
                        var { listData: a = [], hasMore: i } = that;
                        0 !== a.length ||
                            i ||
                            that.t('toggleEmpty', {
                                visible: true
                            });
                        that.t('firstPageLoaded');
                    }
                }
            );
        }),
        loadMore() {
            this.loadList();
        },
        updateFeedsItem(e) {
            this.isClickItem = true;
            if (this.currentTab === l.canTab) {
                this.cp(e);
            }
        },
        handleShowTips() {
            this.isClickItem || this.t('handleShowTips');
        },
        getFeedsListId() {
            return this.getListModel().listId || '';
        },
        m4() {
            if (this.enableSimilarRec) {
                clearTimeout(this.addCombinationTimeout);
            }
        },
        _pO() {
            this.viewPortList = [];
            this.m4();
        },
        handleCardEnter(e) {
            var { index: t } = (0, a.g)(e);
            if (this.enableSimilarRec) {
                this.viewPortList.push(t);
                this.viewPortList.sort((e, t) => t - e);
                this.m4();
                var i = this.viewPortList[1];
                if (void 0 !== i) {
                    this.viewIndex = i;
                    this.addCombinationTimeout = setTimeout(() => {
                        this.addCombinationFeedsList(i, 2);
                    }, 5000);
                }
            }
        },
        handleCardLeave(e) {
            var { index: t } = (0, a.g)(e);
            if (this.enableSimilarRec) {
                this.viewPortList = this.viewPortList.filter((e) => e !== t);
                if (this.viewIndex === t) {
                    this.m4();
                }
            }
        },
        _overWriteHandleBlackGroup: (0, a._)(function (e) {
            var that = this;
            var { ownerUserNo: i, index: r, listName: s } = (0, a.g)(e);
            return (0, a.f)(that.checkFrequencyShow('blackHelpSellerEarlyDialog'), function () {
                var { blackHelpSellerEarlyDialog: { show: e = '' } = {} } = that.freqShowStore || {};
                e
                    ? that
                          .$showModal({
                              id: 'blackHelpSellerEarlyDialog',
                              title: '确认不看TA的帮卖团了吗？',
                              cancelText: '我再想想',
                              confirmText: '确认不看'
                          })
                          .then((e) => {
                              var { confirm: a } = e;
                              that.hideFrequencyShow('blackHelpSellerEarlyDialog');
                              if (a) {
                                  that._ao(i, 1, r, s);
                              }
                          })
                    : that
                          .$showModal({
                              title: '确认不看TA的帮卖团了吗？',
                              content: '确认后，TA的帮卖团不再出现在本页',
                              cancelText: '我再想想',
                              confirmText: '确认不看'
                          })
                          .then((e) => {
                              var { confirm: a } = e;
                              if (a) {
                                  that._ao(i, 1, r, s);
                              }
                          });
            });
        })
    }
});
</script>
<style>
.ln {
    text-align: left;
}
.ln .lo,
.ln .lp {
    margin-left: -32rpx;
    width: 580rpx;
}
.ln .lo {
    height: 352rpx;
}
.ln .lp {
    height: 360rpx;
}
.ln .lq {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 14rpx;
    text-align: left;
}
.lr,
.lr .dd {
    text-align: center;
}
.lr .dd {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin: 0 auto 8rpx;
    width: 516rpx;
}
.lr .ls {
    height: 312rpx;
    width: 540rpx;
}
.lt {
    padding: 48rpx 0 32rpx !important;
}
.can-sell-act {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 24rpx auto 0;
    width: 702rpx;
}
.act {
    align-items: center;
    background: #fff;
    border-radius: 30rpx;
    display: flex;
    height: 60rpx;
    justify-content: center;
    margin: 16rpx auto -8rpx;
    width: 304rpx;
}
.act .acu {
    color: #58595b;
    font-size: 28rpx;
}
.act .acv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8fb0.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 40rpx;
}
.acw {
    background-color: #fff;
    margin: 24rpx auto 0;
    position: relative;
    width: 702rpx;
}
.acw.acx {
    margin: 0 auto;
}
.acw .acy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/57cb.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 860rpx;
    margin: auto;
    width: 702rpx;
}
.__no-more-class-summer-rank-activity {
    color: #fff;
}
.ac1 {
    margin-bottom: 24rpx;
}
.ac1:first-of-type {
    background-color: #fff;
    border-radius: 0 0 20rpx 20rpx;
    margin-top: -16rpx;
}
</style>
