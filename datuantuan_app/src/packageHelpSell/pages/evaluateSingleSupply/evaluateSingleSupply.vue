<template>
    <view>
        <r style="display: contents">
            <el customBackHandle customHomeHandle usePlace @back="Ib" @home="Ia" title="评价供货团长"></el>
            <v @touchend.native="$onPageViewTouchEnd" class="b69">
                <v class="fo">
                    <v class="apx">
                        <v class="h">
                            <a :src="supplierInfo.avatar" vClass="g3" :webp="false"></a>
                        </v>
                        <v class="a9l">{{ supplierInfo.nickName }}</v>
                    </v>
                    <e useNew :log="tracking.praiseEle" v-if="showMarkExt">
                        <v class="a29">
                            <v
                                @tap.native="cL($event, { log: tracking.praiseEle, userNo: supplierUserNo })"
                                class="a81"
                                :data-log="tracking.praiseEle"
                                :data-user-no="supplierUserNo"
                            >
                                <v class="eoz">
                                    <a mode="heightFix" :src="showMarkInfo.icon" vClass="a2_" :webp="false"></a>
                                    <swiper autoplay circular vertical class="a8z" duration="300" easingFunction="easeInOutCubic" interval="3000">
                                        <swiper-item>
                                            <v class="eo0">
                                                已超越同期
                                                <text>{{ showMarkInfo.rate }}</text>
                                                的团长
                                            </v>
                                        </swiper-item>
                                        <swiper-item>
                                            <v class="eo0">
                                                <a src="wx/016a" vClass="q3" :webp="false"></a>
                                                已开启订单保护期
                                            </v>
                                        </swiper-item>
                                    </swiper>
                                </v>
                                <v class="eo1">
                                    <v class="b9p">
                                        <v class="b9q">72小时发货率:</v>
                                        <v class="gq">
                                            <text>{{ shpRto }}</text>
                                            %
                                        </v>
                                    </v>
                                    <v class="b9p">
                                        <v class="b9q">好评率:</v>
                                        <v class="gq">
                                            <text>{{ posEvalRto }}</text>
                                            %
                                        </v>
                                    </v>
                                    <v class="b9p">
                                        <v class="b9q">售后率排名:</v>
                                        <v class="gq">
                                            前
                                            <text>{{ weightedCrtAfsRto }}</text>
                                            %
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </e>
                    <e useNew @onImpr="If" v-if="showLabelList.length && showMarkExt">
                        <v class="eo2">
                            <v class="eo3">大家的评价</v>
                            <v class="eo4">
                                <v class="ek7" v-for="(item, index) in showLabelList" :key="index">
                                    {{ item.name }}

                                    <text v-if="item.showCount">({{ item.count }})</text>
                                </v>
                            </v>
                            <v @tap.native="handleShowAll" class="a4u" v-if="showMoreLabel">
                                <a src="/static/packageHelpSell/pages/evaluateSingleSupply/wx/6f1a.png" vClass="eo5" :webp="false"></a>
                            </v>
                        </v>
                    </e>
                    <v class="tab-wrap">
                        <v data-value @tap.native="handleChangeTab" class="tab-item">
                            <v :class="'a1f ' + (waitEvalTab ? 'a0l' : '')">待评价</v>
                        </v>
                        <v @tap.native="handleChangeTab($event, { value: false })" class="tab-item" :data-value="false">
                            <v :class="'a1f ' + (waitEvalTab ? '' : 'a0l')">已评价</v>
                        </v>
                    </v>
                </v>
                <block v-if="waitEvalTab">
                    <v v-if="feedList.length || loadMoreError || hasMore">
                        <s @loadMore="H7" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading" noMoreBgColor="transform" noMoreText="没有更多了" :rootMargin="300">
                            <e useNew log="6712021" v-for="(item, index) in feedList" :key="index">
                                <nz
                                    @updateCommentsLength="updateCommentsLength($event, { tagId: COMPONENT_ID_PREFIX + index })"
                                    :feedsItem="item"
                                    :id="COMPONENT_ID_PREFIX + index"
                                ></nz>
                            </e>
                        </s>
                        <t :deltaHeight="224"></t>
                        <v class="ha" v-if="feedList.length">
                            <v @tap.native="H9" class="lf">{{ submitListLength ? '提交' + submitListLength + '条评论' : '提交' }}</v>
                            <t></t>
                        </v>
                    </v>
                </block>
                <block v-else>
                    <v @tap.native="handleToReplayMessage" class="cl_" v-if="helpNotReadNum && !isWaitTab">
                        <text>{{ helpNotReadNum }}条新消息</text>
                    </v>
                    <n0 isHelpSeller showToComment class="eo6" id="commentList" :supplierUserNo="supplierUserNo"></n0>
                </block>
                <v class="tt" v-if="waitEvalTab && !feedList.length && !loadMoreError && !hasMore">
                    <bw hintText="暂无可评价的帮卖团"></bw>
                </v>
            </v>
            <eb @close="cL" :publicPraiseInfo="publicPraiseInfo" :showPublicPraisePopup="freqShowStore[FREQUENCY_SHOW_KEY.showPublicPraisePopup]" v-if="showPublicPraise"></eb>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var s = require('../../c');
var i = 'comments-comp-';
var a = {
    praiseEle: 6711888,
    evalListEle: 6711995,
    waitEvalTab: 6712008,
    hasEvalTab: 6712009
};
(0, e.f_)({
    behaviors: [e.Z, s.s, s.t],
    withTicket: true,
    pageProperties: s.E,
    initProperties: {
        userNo: '',
        listHelper: null,
        submitMap: {},
        labelList: []
    },
    data: {
        COMPONENT_ID_PREFIX: i,
        hasMore: true,
        loading: false,
        nextStartId: 0,
        EVALUATE_STATUS: {
            EMPTY: 0,
            INITIAL: 10,
            SUC_BAD: 20,
            SUC_GOOD: 25
        },
        tracking: a,
        freqShowStore: {
            27: false
        },
        waitEvalTab: true,
        showLabelList: [],
        showMoreLabel: false,
        showMarkExt: false,
        shpRto: 0,
        weightedCrtAfsRto: 0,
        posEvalRto: 0,
        supplierUserNo: '',
        showMarkInfo: {},
        supplierInfo: void 0,
        feedList: [],
        submitListLength: 0
    },
    methods: {
        onSignIn() {
            this.initQuery();
            this.initData();
        },
        initQuery() {
            this.userNo = this.$query.user_no || this.$query.owner_user_no;
            this.s({
                supplierUserNo: this.userNo
            });
            this.getScoreReplyMsgNum(this.userNo);
        },
        initData() {
            this.H_();
            this.getListHelper().reset();
            this.H6();
            this.Ig();
        },
        getListHelper() {
            this.listHelper ||
                (this.listHelper = new e.ap({
                    uniqueKey: 'helpSellActivityNo'
                }));
            return this.listHelper;
        },
        H6() {
            this.s({
                nextStartId: 0,
                hasMore: true
            });
            this.H7();
        },
        H7: (0, e._)(function () {
            var that = this;
            if (that.userNo && !that.loading) {
                that.s({
                    loading: true,
                    loadMoreError: false
                });
                return (0, e.f)(
                    (0, s.u)({
                        data: {
                            supplierUserNo: that.userNo,
                            nextStartId: that.nextStartId,
                            size: 10
                        }
                    }),
                    function (e) {
                        if (e && e.success) {
                            var { avatar: s, nickName: i, hasMore: a, nextStartId: r = 0, feedList: o = [], userNo: n } = e.result || {};
                            that.supplierInfo ||
                                that.s({
                                    supplierInfo: {
                                        avatar: s,
                                        nickName: i,
                                        userNo: n
                                    }
                                });
                            var l = that.getListHelper().formatListData(o).map(that.H8);
                            that.s({
                                hasMore: !!a,
                                nextStartId: r,
                                feedList: (0 === that.nextStartId ? [] : that.feedList).concat(l),
                                loading: false
                            });
                        } else {
                            that.s({
                                loading: false,
                                loadMoreError: true,
                                hasMore: false
                            });
                        }
                    }
                );
            }
        }),
        H8(s) {
            var { activity: i } = s;
            var { goodsMinPrice: a, goodsMaxPrice: r } = i;
            var o = e.N.price(a, 100);
            var n = e.N.price(r, 100);
            var l = t(
                t({}, i),
                {},
                {
                    fmtPrice: o === n ? o : o + '-' + n,
                    participateCount: e.N.sales(i.participateCount)
                }
            );
            return t(
                t({}, s),
                {},
                {
                    activity: l
                }
            );
        },
        getSubmitData() {
            var { feedList: t } = this;
            var e = [];
            var s = {};
            t.forEach((t, a) => {
                var r = this.zpSelectComponent('#' + i + a);
                var o = r ? r.getSubmitDetail() : null;
                if (o) {
                    var { levelMap: n = {}, urlList: l = [], inputText: u = '', feedsItem: h, isAnonymous: c } = o;
                    var { helpSellActivityNo: d, supplyActivityNo: p, uin: f } = h;
                    var { total: m, quality: L, speed: v, afterSale: g } = n;
                    s[d] = true;
                    var b = {
                        scoreActNo: d,
                        supplierActNo: p,
                        supplierActUin: f,
                        scoreText: u,
                        scoreUrl: l,
                        totalScore: m,
                        quaScore: L,
                        logisticsScore: v,
                        afterSaleScore: g,
                        feedIndex: a,
                        isAnonymous: c ? 1 : 0
                    };
                    e.push(b);
                }
            });
            if (0 === e.length) {
                throw new Error('请选择团进行评价');
            }
            this.submitMap = s;
            return e;
        },
        H9() {
            this.$click({
                page_el_sn: 6712025
            });
            this.handleSubmit();
        },
        handleSubmit: (0, e._)(function () {
            var that = this;
            var r = [];
            try {
                r = that.getSubmitData();
            } catch (r) {
                console.log('CatchClause', r);
                console.log('CatchClause', r);
                return void that.$showToast({
                    title: r.message
                });
            }
            if (!(r.length > 20)) {
                return (r || []).some((t) => {
                    var r = {
                        totalScore: t.totalScore,
                        quaScore: t.quaScore,
                        logisticsScore: t.logisticsScore,
                        afterSaleScore: t.afterSaleScore
                    };
                    var o = Object.values(r).some((t) => !t);
                    return (
                        !!(t.totalScore < s.M && o) &&
                        (that.$showToast({
                            title: '请对商品、发货与售后打分'
                        }),
                        (0, e.gi)(that, '#' + i + t.feedIndex, {
                            skipNavBar: true
                        }),
                        true)
                    );
                })
                    ? void 0
                    : (that.$showLoading(),
                      (0, e.f)(
                          that
                              .$baseRequest(
                                  t(
                                      t({}, s.v),
                                      {},
                                      {
                                          data: {
                                              scoreList: r
                                          }
                                      }
                                  )
                              )
                              .catch((t) => {
                                  that.$showToast({
                                      title: t.errorMsg || '网络异常，请稍后重试'
                                  });
                              }),
                          function (t) {
                              that.$hideLoading();
                              if (t && t.success) {
                                  that.s({
                                      feedList: that.feedList.filter((t) => !that.submitMap[t.helpSellActivityNo])
                                  });
                                  that.H_(0);
                                  return true;
                              }
                          }
                      ));
            }
            that.$showToast({
                title: '批量评价最多1次评价20个团哦，提交后再评价吧'
            });
        }),
        H_(t) {
            if (void 0 === t) {
                t = 0;
            }
            this.s({
                submitListLength: t
            });
        },
        updateCommentsLength() {
            var t = this.getSubmitData() || [];
            this.H_(t.length);
        },
        Ia() {
            var that = this;
            var { submitListLength: s = 0 } = this;
            s
                ? this.Ic({
                      success: (0, e._)(function () {
                          return (0, e.f)(that.handleSubmit(), function (t) {
                              return (0, e.D)(function () {
                                  if (t) {
                                      return (0, e.f)((0, e.cP)(1500), function () {
                                          (0, e.an)();
                                      });
                                  }
                              });
                          });
                      }),
                      fail: e.an
                  })
                : (0, e.an)();
        },
        Ib() {
            var that = this;
            var { submitListLength: s = 0 } = this;
            s
                ? this.Ic({
                      success: (0, e._)(function () {
                          return (0, e.f)(that.handleSubmit(), function (t) {
                              return (0, e.D)(function () {
                                  if (t) {
                                      return (0, e.f)((0, e.cP)(1500), function () {
                                          (0, e.dy)();
                                      });
                                  }
                              });
                          });
                      }),
                      fail: e.dy
                  })
                : (0, e.dy)();
        },
        Ic: (0, e._)(function (t) {
            var { success: s, fail: i } = void 0 === t ? {} : t;
            var { submitListLength: a = 0 } = this;
            return (0, e.f)(
                this.$showModal({
                    title: '确认离开评价吗？',
                    content: '您已填写' + a + '条评价，是否需要提交后离开？',
                    cancelText: '直接离开',
                    confirmText: '提交并离开'
                }),
                function (t) {
                    t.confirm ? s && s() : i && i();
                }
            );
        }),
        Id() {
            if (this.$query.need_back) {
                (0, e.dy)();
            } else {
                var { supplierInfo: t = {} } = this;
                var { userNo: s } = t;
                if (s) {
                    (0, e.O)({
                        url: e.L.partCommissionManage,
                        params: {
                            user_no: s
                        }
                    });
                }
            }
        },
        Ie() {
            (0, e.O)({
                url: e.L.index
            });
        },
        handleChangeTab(t) {
            var { value: s } = (0, e.g)(t);
            if (s !== this.waitEvalTab) {
                this.$click({
                    page_el_sn: s ? a.waitEvalTab : a.hasEvalTab
                });
                this.s(
                    {
                        waitEvalTab: s
                    },
                    () => {
                        s ? (this.getListHelper().reset(), this.H6()) : this.loadCommentList();
                    }
                );
            }
        },
        loadCommentList: (0, e._)(function () {
            var t = this.zpSelectComponent('#commentList');
            return (0, e.f)(t && t.reloadCommentList(), function (t) {}, !t);
        }),
        If() {
            this.$impr({
                page_el_sn: a.evalListEle,
                extParams: {
                    list_num: this.labelList.length
                }
            });
        },
        handleShowAll() {
            this.$click({
                page_el_sn: a.evalListEle,
                extParams: {
                    list_num: this.labelList.length
                }
            });
            this.s({
                showLabelList: this.labelList,
                showMoreLabel: false
            });
        },
        Ig: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s.w),
                            {},
                            {
                                data: {
                                    user_no: that.userNo
                                }
                            }
                        )
                    )
                    .catch(e.e),
                function (s) {
                    if (s && s.result) {
                        var { userInfo: a, scoreLabelInfo: r } = s.result;
                        var { supplyRepuInfo: o } = a || {};
                        var { shpRto: n, posEvalRto: l, marked: u, subType: h, weightedCrtAfsRto: c = 0 } = o || {};
                        var { labelList: d = [], minDisplayLabelCount: p } = r || {};
                        var f = {
                            showMarkExt: u,
                            shpRto: n ? (100 * n).toFixed(1) : 0,
                            posEvalRto: l ? (100 * l).toFixed(1) : 0,
                            showMarkInfo: e.cp[h] || {},
                            weightedCrtAfsRto: parseFloat((100 * c).toFixed(1))
                        };
                        that.labelList = d;
                        if (that.showMoreLabel) {
                            that.s(
                                t(
                                    t({}, f),
                                    {},
                                    {
                                        showLabelList: d,
                                        showMoreLabel: false
                                    }
                                )
                            );
                        } else {
                            var m = 0;
                            var L = 0;
                            var v = 0;
                            (d || []).map((t, s) => {
                                var { name: i, count: a = 0 } = t;
                                var r = a >= p;
                                var o = (0, e.ei)(r ? i + '(' + a + ')' : i, 26) + 48;
                                if ((m += o) > 686) {
                                    m = o;
                                    if (2 === (L += 1)) {
                                        v = s;
                                    }
                                }
                                t.showCount = r;
                                return t;
                            });
                            that.s(
                                t(
                                    t({}, f),
                                    {},
                                    {
                                        showLabelList: v > 0 ? d.slice(0, v) : d,
                                        showMoreLabel: v > 0
                                    }
                                )
                            );
                        }
                    }
                }
            );
        }),
        handleToReplayMessage() {
            this.gJ({
                isHelpSeller: true,
                userNo: this.supplierUserNo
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
button,
button::after {
    border: none;
}
.b69 {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.fo {
    background: #fff;
    line-height: 1;
}
.fo .apx {
    align-items: center;
    display: flex;
    justify-content: center;
    padding: 32rpx 32rpx 24rpx;
}
.fo .h {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    flex: none;
    height: 80rpx;
    overflow: hidden;
    position: relative;
    width: 80rpx;
}
.fo .h::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.fo .h .g3 {
    display: block;
    height: 100%;
    width: 100%;
}
.fo .a9l {
    color: #151516;
    flex: 1;
    font-size: 34rpx;
    font-weight: 700;
    overflow: hidden;
    padding-left: 16rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .a29 {
    padding: 0 24rpx;
}
.fo .a29 .a81 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6f6a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 8rpx;
    height: 136rpx;
    padding: 30rpx 24rpx 0;
    width: 702rpx;
}
.fo .a29 .a81 .eoz {
    align-items: center;
    display: flex;
}
.fo .a29 .a81 .a2_ {
    height: 32rpx;
    width: auto;
}
.fo .a29 .a81 .a8z {
    flex-grow: 1;
    height: 32rpx;
}
.fo .a29 .a81 .eo0 {
    align-items: center;
    color: rgba(0, 0, 0, 0.66);
    display: flex;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-left: 16rpx;
}
.fo .a29 .a81 .eo0 text {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
}
.fo .a29 .a81 .eo0 .q3 {
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.fo .a29 .a81 .eo1 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 20rpx;
}
.fo .a29 .a81 .b9p {
    align-items: center;
    color: #000;
    display: flex;
}
.fo .a29 .a81 .b9p .gq {
    color: rgba(0, 0, 0, 0.66);
    font-size: 22rpx;
    line-height: 28rpx;
}
.fo .a29 .a81 .b9p .gq text {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
    line-height: 1;
}
.fo .a29 .a81 .b9p .b9q {
    color: rgba(0, 0, 0, 0.66);
    font-size: 22rpx;
    line-height: 1;
}
.fo .eo2 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 16rpx 24rpx 32rpx;
}
.fo .eo2 .eo3 {
    color: #151516;
    font-size: 30rpx;
    line-height: 36rpx;
    padding-bottom: 8rpx;
}
.fo .eo2 .eo4 {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
}
.fo .eo2 .eo4 .ek7 {
    align-items: center;
    background: #f8f8f8;
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 58rpx;
    margin: 16rpx 16rpx 0 0;
    padding: 0 16rpx;
}
.fo .eo2 .a4u {
    margin-top: 16rpx;
    text-align: center;
}
.fo .eo2 .a4u .eo5 {
    height: 32rpx;
    width: 34rpx;
}
.fo .tab-wrap {
    align-items: center;
    display: flex;
    width: 100%;
}
.fo .tab-wrap .a1f,
.fo .tab-wrap .tab-item {
    align-items: center;
    display: flex;
    justify-content: center;
}
.fo .tab-wrap .tab-item {
    width: 50%;
}
.fo .tab-wrap .a1f {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 1;
}
.fo .tab-wrap .a1f text {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-left: 4rpx;
}
.fo .tab-wrap .a1f.a0l {
    border-bottom: 4rpx solid var(--theme-color-green, #07c160);
    font-weight: 700;
}
.fo .tab-wrap .a1f.a0l,
.fo .tab-wrap .a1f.a0l text {
    color: var(--theme-color-green, #07c160);
}
.eo6 {
    flex-direction: column;
    flex-grow: 1;
    margin-top: 24rpx;
}
.cl_,
.eo6 {
    display: flex;
}
.cl_ {
    align-items: center;
    color: #151516;
    font-size: 26rpx;
    justify-content: center;
    margin: 20rpx auto;
}
.cl_ text {
    border: 2rpx solid rgba(0, 0, 0, 0.12);
    border-radius: 8rpx;
    line-height: 50rpx;
    padding: 0 20rpx;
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
.ha .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
