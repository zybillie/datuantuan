<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleCustomBack" title="帮卖评价"></el>
            <v @touchend.native="$onPageViewTouchEnd" class="b69">
                <v class="tab-wrap" v-if="showTab && (!isFeedsEmpty || hasHelpScore)">
                    <v class="a1f">
                        <v @tap.native="J1" :class="'tab-item ' + (isWaitTab ? 'a0l' : '')">待评价</v>
                    </v>
                    <v class="a1f">
                        <v @tap.native="J2" :class="'tab-item ' + (isWaitTab ? '' : 'a0l')">已评价</v>
                    </v>
                </v>
                <v class="ciu" v-if="!isFeedsEmpty && !showTab">
                    <v class="left">
                        <v class="t">邀请您对{{ isAll ? '供货' : '明星' }}团长进行评价</v>
                        <v class="gr">请根据真实情况进行评分，有助于我们筛选出更优质的{{ isAll ? '供货' : '明星' }}团长哦~</v>
                    </v>
                    <v class="right"></v>
                </v>
                <e useNew log="7175102" v-if="helpNotReadNum && !isWaitTab">
                    <v @tap.native="handleToReplayMessage($event, { log: '7175102' })" class="cl_" data-log="7175102">
                        <text>{{ helpNotReadNum }}条新消息</text>
                    </v>
                </e>
                <block v-if="!isFeedsEmpty && isWaitTab">
                    <s @loadMore="loadFeeds" :hasMore="hasMoreFeeds" :loadMoreError="loadMoreError" :loading="loadingFeeds" :noMoreText="feedList.length > 0 ? '没有更多了' : ''">
                        <nz
                            nvSupplyActivity
                            @onFocusComment="handleFocus($event, { id: COMPONENT_ID_PREFIX + index, tagId: COMPONENT_ID_PREFIX + index })"
                            :data-id="COMPONENT_ID_PREFIX + index"
                            :feedsItem="item"
                            :id="COMPONENT_ID_PREFIX + index"
                            v-for="(item, index) in feedList"
                            :key="index"
                        ></nz>
                    </s>
                    <v class="bis"></v>
                    <t></t>
                    <v class="ha">
                        <v @tap.native="handleSubmit" class="btn">提交</v>
                        <t></t>
                    </v>
                </block>
                <n0 isHelpSeller class="eo6" id="commentList" v-if="!isWaitTab && hasHelpScore"></n0>
                <block v-if="isWaitTab && isFeedsEmpty && !loadingFeeds">
                    <v class="tt" v-if="!showTab">
                        <bw :hintText="'暂无' + (isAll ? '供货' : '明星') + '团长可评价'"></bw>
                    </v>
                    <v class="tt" v-else-if="showTab">
                        <bw :hintText="hasHelpScore ? '已评价完所有可评价的团，快去帮卖吧' : '你还没有帮卖过，帮卖后可评价哦'">
                            <v @tap.native="handleToHelpSell" class="btn eys">去帮卖</v>
                        </bw>
                    </v>
                </block>
                <v class="tt" v-else-if="!hasHelpScore && showTab && !isWaitTab">
                    <bw hintText="你还未评价过任何供货团长的团，快去评价吧">
                        <v @tap.native="J1" class="btn eys">去评价</v>
                    </bw>
                </v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../c');
var i = 'comments-comp-';
(0, e.f_)({
    behaviors: [e.Z, a.t, e.a],
    pageProperties: a.I,
    data: {
        hasMoreFeeds: false,
        loadingFeeds: true,
        feedList: [],
        isFeedsEmpty: false,
        COMPONENT_ID_PREFIX: i,
        showTab: false,
        isWaitTab: true,
        hasHelpScore: false,
        isAll: false
    },
    initProperties: {
        commentModel: null,
        pageStartId: 0,
        recommendPageStartId: 0,
        actNoMap: {}
    },
    methods: {
        onSignIn() {
            var { is_all: t, is_show_tab: e } = this.$query;
            var a = !!e;
            this.s({
                isAll: !!t,
                showTab: a
            });
            this.initData();
            if (a) {
                this.J3();
            }
        },
        JZ() {
            this.commentModel || (this.commentModel = new a.bk());
            return this.commentModel;
        },
        J0() {
            var t = this.JZ();
            this.s({
                loadingFeeds: true,
                loadMoreError: false
            });
            return t
                .getNextPage()
                .then((t) => {
                    var { hasMore: e, list: a = [], pageNumber: i } = t;
                    var s = 1 === i ? a : this.feedList.concat(a);
                    this.s({
                        hasMoreFeeds: e,
                        feedList: s,
                        loadingFeeds: false,
                        isFeedsEmpty: !s.length && !e
                    });
                })
                .catch(() => {
                    this.s({
                        loadingFeeds: false,
                        hasMoreFeeds: false,
                        loadMoreError: true
                    });
                });
        },
        initData() {
            var { isAll: t } = this;
            t ? (this.JZ().reset(), this.J0()) : ((this.pageStartId = 0), this.loadFeeds(null, true));
        },
        loadFeeds: (0, e._)(function (i, s) {
            var that = this;
            var { isAll: o } = that;
            if (!o) {
                that.s({
                    loadingFeeds: true
                });
                return (0, e.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, a.bl),
                                {},
                                {
                                    data: {
                                        next_start_id: that.pageStartId,
                                        size: 10
                                    }
                                }
                            )
                        )
                        .catch(() => {
                            that.s({
                                loadingFeeds: false,
                                hasMoreFeeds: false,
                                loadMoreError: true
                            });
                        }),
                    function (t) {
                        if (t && t.success) {
                            var { result: e } = t;
                            var { feedList: a = [], hasMore: i, nextStartId: o } = e;
                            var { feedList: l } = that;
                            i || 0 !== l.length || 0 !== a.length
                                ? ((that.pageStartId = o),
                                  that.s({
                                      loadingFeeds: false,
                                      hasMoreFeeds: i,
                                      feedList: (s ? [] : l).concat(a.map(that.H8))
                                  }))
                                : that.s({
                                      isFeedsEmpty: true,
                                      loadingFeeds: false,
                                      hasMoreFeeds: i
                                  });
                        }
                    }
                );
            }
            that.J0();
        }),
        handleSubmit: (0, e.t)(
            (0, e._)(function () {
                var that = this;
                that.$click({
                    page_el_sn: 5070254
                });
                var s = [];
                try {
                    s = that.getSubmitData();
                } catch (s) {
                    console.log('CatchClause', s);
                    console.log('CatchClause', s);
                    return void that.$showToast({
                        title: s.errorMsg
                    });
                }
                if (!(s.length > 20)) {
                    return (0, e.G)(
                        (0, e.o)(
                            function () {
                                (0, e.i)();
                                return (0, e.f)(
                                    that.$baseRequest(
                                        t(
                                            t({}, a.v),
                                            {},
                                            {
                                                data: {
                                                    scoreList: s
                                                }
                                            }
                                        )
                                    ),
                                    function () {
                                        (0, e.j)();
                                        var { feedList: t } = that;
                                        var a = t.filter((t) => {
                                            var { supplyActivityNo: e } = t;
                                            return !that.actNoMap[e];
                                        });
                                        that.s({
                                            hasHelpScore: true,
                                            feedList: a,
                                            isFeedsEmpty: !a.length
                                        });
                                        that.hasCommented = true;
                                        that.$showToast({
                                            title: '评价成功'
                                        });
                                    }
                                );
                            },
                            function (t) {
                                (0, e.j)();
                                (0, e.h)({
                                    title: t.errorMsg
                                });
                            }
                        )
                    );
                }
                that.$showToast({
                    title: '批量评价最多1次评价20个团哦，提交后再评价吧'
                });
            }),
            500
        ),
        getSubmitData() {
            var { feedList: t } = this;
            this.actNoMap = {};
            var e = [];
            t.forEach((t, a) => {
                var s = this.zpSelectComponent('#' + i + a);
                var r = s ? s.getSubmitDetail() : null;
                if (r) {
                    var { levelMap: o, urlList: l = [], inputText: n = '', feedsItem: c, isAnonymous: d } = r;
                    var { activity: h, helpSellActivityNo: u, supplyActivityNo: p, uin: m } = c;
                    var { total: v, quality: g, speed: f, afterSale: S } = o;
                    if (!Object.values(o).reduce((t, e) => t && e > 0, true)) {
                        throw {
                            errorMsg: h.activityTitle.slice(0, 10) + '需要填入全部四项评价'
                        };
                    }
                    this.actNoMap[p] = true;
                    var M = {
                        scoreActNo: u,
                        supplierActNo: p,
                        supplierActUin: m,
                        scoreText: n,
                        scoreUrl: l,
                        totalScore: v,
                        afterSaleScore: S,
                        logisticsScore: f,
                        quaScore: g,
                        isAnonymous: +d || 0
                    };
                    e.push(M);
                }
            });
            if (0 === e.length) {
                throw {
                    errorMsg: '请选择团进行评价'
                };
            }
            return e;
        },
        H8(a) {
            var { activity: i, avatar: s, nickName: r, supplyAvatar: o, supplyNickName: l } = a;
            var { goodsMinPrice: n, goodsMaxPrice: c } = i;
            var d = e.N.price(n, 100);
            var h = e.N.price(c, 100);
            var u = d === h;
            var p = t(
                t({}, i),
                {},
                {
                    fmtPrice: u ? d : d + '-' + h,
                    participateCount: e.N.sales(i.participateCount),
                    isOver: i.activityStatus === e.M.STOPPED,
                    isPreview: i.activityStatus === e.M.PREVIEW,
                    notStarted: i.activityStatus === e.M.NOT_STARTED,
                    timeSpan: (0, e.ao)(i.createdAt),
                    displayImageList: i.goodsPicList,
                    title: i.activityTitle,
                    isShare: false,
                    ownerAvatar: s,
                    ownerNickName: r
                }
            );
            return t(
                t({}, a),
                {},
                {
                    activity: p,
                    avatar: o,
                    nickName: l
                }
            );
        },
        handleCustomBack() {
            var { isAll: t, feedList: a } = this;
            a.length && !this.hasCommented
                ? this.$showModal({
                      title: '确认放弃评价吗？',
                      content: '你的评价对' + (t ? '供货' : '明星') + '团长很重要哦~',
                      cancelText: '确认放弃',
                      confirmText: '再想想'
                  }).then((t) => t.cancel && (0, e.dy)())
                : (0, e.dy)();
        },
        loadCommentList: (0, e._)(function () {
            var t = this.zpSelectComponent('#commentList');
            return (0, e.f)(t && t.reloadCommentList(), function (t) {}, !t);
        }),
        J1() {
            this.isWaitTab ||
                (this.s({
                    isWaitTab: true
                }),
                this.initData());
        },
        J2() {
            if (this.isWaitTab) {
                this.s(
                    {
                        isWaitTab: false
                    },
                    () => {
                        this.loadCommentList();
                        this.getScoreReplyMsgNum();
                    }
                );
            }
        },
        J3: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, a.l),
                            {},
                            {
                                data: {
                                    parse_level: -1,
                                    page_size: 5
                                }
                            }
                        )
                    )
                    .catch(e.e),
                function (t) {
                    var { result: { activityScoreResponseList: e = [] } = {} } = t || {};
                    that.s({
                        hasHelpScore: e && e.length > 0
                    });
                }
            );
        }),
        handleToHelpSell() {
            (0, e.O)({
                url: e.L.helpSellActivity
            });
        },
        handleToReplayMessage(t) {
            this.gJ(
                {
                    isHelpSeller: true
                },
                t
            );
        },
        handleFocus: (0, e._)(function (t) {
            var { id: a } = (0, e.g)(t);
            return (0, e.f)((0, e.dL)(this, '#' + a), function (t) {
                uni.pageScrollTo({
                    scrollTop: t + 58,
                    duration: 500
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
.b69 {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.a1f,
.tab-wrap {
    align-items: center;
    display: flex;
    justify-content: center;
}
.tab-wrap {
    background: #fff;
    width: 100%;
}
.tab-wrap .a1f {
    width: 50%;
}
.tab-wrap .tab-item {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
}
.tab-wrap .tab-item.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.tab-wrap .tab-item.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.cl_ {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    margin: 20rpx auto 0;
}
.cl_ text {
    border: 2rpx solid rgba(0, 0, 0, 0.12);
    border-radius: 8rpx;
    line-height: 50rpx;
    padding: 0 20rpx;
}
.eo6 {
    margin-top: 24rpx;
}
.ciu {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    padding: 16rpx 32rpx;
}
.ciu .right {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c469.png.slim.png');
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d1e8.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 138rpx;
    margin-left: 14rpx;
    width: 138rpx;
}
.ciu .t {
    color: #151516;
    font-size: 38rpx;
    font-weight: 700;
    line-height: 40rpx;
}
.ciu .gr {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
}
.bis {
    height: 138rpx;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.btn.eys {
    height: 80rpx;
    margin-top: 48rpx;
    width: 192rpx;
}
</style>
