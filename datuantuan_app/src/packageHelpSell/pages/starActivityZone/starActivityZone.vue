<template>
    <view>
        <r style="display: contents">
            <el customHomeHandle @showHeaderChange="headerChange" @home="handleHome" customHomeText="回到明星团" :showHeader="false">
                <v class="fo" :style="'width: ' + (menuLeftRpx || 564) + 'rpx'" v-if="activityList.length && !isFromNewcomerStrategy">
                    <a @tap.native.stop.prevent="handleShare" src="wx/7f40" vClass="fd" :webp="false"></a>
                </v>
            </el>
            <v class="e1x">
                <v class="e1y" :style="'background-image: url(' + STAR_SHARE_INFO[rewardType].backImg + ')'"></v>
                <v class="tab-wrap" :style="'top: ' + kttHeader.navBarHeight + 'px'" v-if="!isFromNewcomerStrategy">
                    <v
                        @tap.native="changeTab($event, { key: item.key })"
                        :class="'tab-item ' + (item.key === rewardType ? 'a0l' : '')"
                        :data-key="item.key"
                        v-for="(item, index) in tabList"
                        :key="index"
                    >
                        {{ item.name }}
                    </v>
                </v>
                <v class="e1z" id="feeds-list" v-if="activityList.length || hasMore">
                    <s @loadMore="xX" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading" noMoreText="">
                        <or
                            :bUserNo="bUserNo"
                            @updateFeedsItemEvent="fO"
                            :canCreateModifyGroup="canCreateModifyGroup"
                            :index="index"
                            :item="item"
                            :tracking="tracking"
                            v-for="(item, index) in activityList"
                            :key="index"
                        ></or>
                    </s>
                    <t :deltaHeight="canAllOneCreateHelpSell ? 138 : 0"></t>
                    <v class="cph" v-if="canAllOneCreateHelpSell">
                        <v @tap.native="xY" class="ac9">一键帮卖所有团</v>
                        <t></t>
                    </v>
                </v>
            </v>
            <block v-if="!loading && !hasMore && !activityList.length">
                <v class="tt">
                    <bw type="shoppingCard">
                        <v class="bm2">恭喜您已帮卖所有的榜单团购！</v>
                        <v class="e10">请明天再来查看新的团购吧~</v>
                    </bw>
                </v>
                <t deltaHeight="24"></t>
            </block>
            <eu newVersion @close="u" :shareParams="shareParams" :show="$shareConfig.show"></eu>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <c @close="xZ" closeType="inner" v-if="showCreateResultModal">
                <v class="cpm">
                    <v class="cpn">一键帮卖结果</v>
                    <v class="cpo">
                        <block v-if="notHelpSellCount">
                            <text>{{ notHelpSellCount }}</text>
                            个团购无法一键帮卖，
                        </block>
                        <text>{{ totalHelpSellCount }}</text>
                        个团购已成功帮卖
                    </v>
                    <v @tap.native="xZ" class="ac9 cpi">知道了</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var o = require('../../../c');
var r = require('../../$/ao');
var p = require('../../c');
var i = [
    'https://promotion.pddpic.com/promo/ktt/wx/64e0.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/35fa.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/c62a.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/4e9d.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/c504.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/8c19.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/0c2f.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/c73a.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/f19b.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/726f.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/b42c.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/1ddb.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/d24e.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/b80c.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/5e4b.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/6c23.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/d24b.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/e6a0.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/0bb0.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/444f.png.slim.png'
].map((t, e) => ({
    imgUrl: t,
    style: e < 3 ? 'width: 124rpx;height: 36rpx;' : 'width: 100rpx;height: 34rpx;'
}));
var { menuLeft: a = 0 } = (0, o.H)();
var s = [
    {
        key: o.hU.HOT,
        name: '7天热销榜'
    },
    {
        key: o.hU.HIGH,
        name: '高转化榜'
    },
    {
        key: o.hU.COMM,
        name: '高佣专区'
    }
];
var n = e(
    e(
        e(
            e({}, o.hU.COMM, {
                shareScene: 10002,
                title: '【明星团·高佣专区】精选高佣好物，超好卖！',
                backImg: 'https://promotion.pddpic.com/promo/ktt/wx/7fcc.png.slim.png'
            }),
            o.hU.HIGH,
            {
                shareScene: 10016,
                title: '【明星团·高转化榜】精选高转化好物，易出单！',
                backImg: 'https://promotion.pddpic.com/promo/ktt/wx/e075.png.slim.png'
            }
        ),
        o.hU.HOT,
        {
            shareScene: 10003,
            title: '【明星团·七天热销榜】实时爆品推荐，畅销很好卖！',
            backImg: 'https://promotion.pddpic.com/promo/ktt/wx/73ac.png.slim.png'
        }
    ),
    o.hU.SUPPORT,
    {
        shareScene: 10017,
        title: '【明星团·官方推荐】优选团长，安心卖！',
        backImg: 'https://promotion.pddpic.com/promo/ktt/wx/b44665.png.slim.png'
    }
);
class l extends o.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gameplay/star_leader/help_sell/query/star/month/task/feeds',
                    $c: true,
                    $s: true
                },
                e
            ),
            name: 'StarActivityTaskModel',
            key: 'activityNo',
            pageNumberKey: 'page_no',
            pageSizeKey: 'page_size',
            pageSize: 20
        });
    }
    formatList(t) {
        return ((null == t ? void 0 : t.activityFeedList) || []).map(o.gv);
    }
}
(0, o.f_)({
    behaviors: [r.s, o.g8, p.bG, o.gu, o.Z],
    withTicket: true,
    pageProperties: p.bP,
    initProperties: {
        starTaskModel: void 0
    },
    data: {
        tracking: {
            directHelpSell: '4467150',
            editHelpSell: '4467149',
            ACTIVITY_CARD: '4467147'
        },
        menuLeftRpx: (0, o.ab)(a) || 0,
        showCreateResultModal: false,
        totalHelpSellCount: 0,
        notHelpSellCount: 0,
        canAllOneCreateHelpSell: false,
        tabList: s,
        STAR_SHARE_INFO: n,
        rewardType: o.hU.HOT,
        isFromNewcomerStrategy: false
    },
    methods: {
        onSign: (0, o._)(function () {
            var that = this;
            var { reward_type: e, custom_src: r = '' } = that.$query;
            var p = parseFloat(e);
            var i = s;
            return (0, o.f)(that.KG().catch(o.e), function (e) {
                e
                    ? ((p = p === o.hU.COMM ? o.hU.HOT : p),
                      (i = s
                          .concat([
                              {
                                  key: o.hU.SUPPORT,
                                  name: '官方推荐'
                              }
                          ])
                          .filter((t) => t.key !== o.hU.COMM)))
                    : (p = p === o.hU.SUPPORT ? o.hU.HOT : p);
                r ||
                    that.i({
                        _x_rec_universal_src: '60',
                        _x_sub_universal_src: p
                    });
                that.s({
                    rewardType: p,
                    tabList: i
                });
                that.KH();
                (0, o.g2)();
                that.beforeInitStarActivity();
                that.xV();
            });
        }),
        KG: (0, o._)(function () {
            var t;
            return (0, o.f)(
                this.$baseRequest({
                    url: '/api/ktt_rec/star/query_is_show_supply_support_tab',
                    $c: true,
                    $e: true
                }).catch(o.e),
                function (e) {
                    return null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.show;
                }
            );
        }),
        KH() {
            var { is_from_newcomer_strategy: t = '' } = this.$query;
            var { rewardType: e } = this;
            if (t && e === o.hU.HIGH) {
                var { STAR_SHARE_INFO: r } = this;
                r[o.hU.HIGH].backImg = 'https://promotion.pddpic.com/promo/ktt/wx/20ce.png.slim.png';
                this.s({
                    STAR_SHARE_INFO: r,
                    isFromNewcomerStrategy: true
                });
            }
        },
        xV: (0, o._)(function () {
            var that = this;
            that.$showLoading();
            that.xW().reset();
            return (0, o.f)(that.xX().catch(o.e), function () {
                that.$hideLoading();
            });
        }),
        xW() {
            this.starTaskModel || (this.starTaskModel = new l());
            return this.starTaskModel;
        },
        xX() {
            var e = this.xW();
            this.s({
                loading: true,
                loadMoreError: false
            });
            return e
                .getNextPage({
                    data: {
                        taskType: 0,
                        rewardType: this.rewardType
                    }
                })
                .then((e) => {
                    var { list: r = [], isFirstPage: p, abort: a, hasMore: s } = e;
                    if (!a) {
                        var { rewardType: n, activityList: l } = this;
                        var c = !p && this.canAllOneCreateHelpSell;
                        (n !== o.hU.HOT && n !== o.hU.HIGH) ||
                            r.forEach((e, r) => {
                                if (n === o.hU.HOT) {
                                    var a = (0, o.k)(e, 'showLabelVo.beforeTitleLabelList') || [];
                                    var s = i[(p ? 0 : l.length) + r];
                                    if (s) {
                                        a.unshift(
                                            t(
                                                {
                                                    labelType: 2
                                                },
                                                s
                                            )
                                        );
                                    }
                                    e.showLabelVo = Object.assign(e.showLabelVo || {}, {
                                        beforeTitleLabelList: a
                                    });
                                }
                                c || (c = e.canOneCreateHelpSell);
                            });
                        this.s({
                            loading: false,
                            activityList: (p ? [] : l).concat(r),
                            hasMore: n !== o.hU.HOT && s,
                            canAllOneCreateHelpSell: c
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        loading: false,
                        hasMore: false,
                        loadMoreError: true
                    });
                });
        },
        handleShare() {
            var t;
            var { rewardType: e } = this;
            this.s({
                shareParams: {
                    shareScene: null === (t = n[e]) || void 0 === t ? void 0 : t.shareScene,
                    path: o.L.starActivityZone,
                    params: {
                        reward_type: e
                    }
                }
            });
            this.$showShare();
        },
        handleHome() {
            (0, o.dz)({
                url: o.L.todayStarCaptains
            });
        },
        onShareAppMessage(t) {
            var e;
            var { scene: r } = (0, o.g)(t);
            var { rewardType: p } = this;
            return this.$share({
                type: r,
                defaultShareInfo: {
                    title: null === (e = n[p]) || void 0 === e ? void 0 : e.title,
                    path: o.L.starActivityZone,
                    params: {
                        reward_type: p
                    }
                }
            });
        },
        xY: (0, o._)(function () {
            var that = this;
            return (0, o.f)(that.signHelpSellProtocol(), function (e) {
                var { success: o } = e;
                if (o) {
                    var { activityList: r } = that;
                    that.batchCreateHelpSell({
                        list: r,
                        requestParams: {
                            needCreateTopic: false
                        },
                        afterCreateSuccess: (e) => {
                            var { supply2HelpSellActNoMap: o } = e;
                            var p = Object.values(o).length;
                            that.s({
                                totalHelpSellCount: p,
                                notHelpSellCount: r.length - p,
                                showCreateResultModal: true
                            });
                        }
                    });
                }
            });
        }),
        xZ() {
            this.s({
                showCreateResultModal: false,
                canAllOneCreateHelpSell: false
            });
            this.xV();
        },
        changeTab(t) {
            var { key: e } = (0, o.g)(t);
            if (this.rewardType !== e) {
                this.s({
                    rewardType: e
                });
                this.i({
                    _x_rec_universal_src: '60',
                    _x_sub_universal_src: e
                });
                this.handleTabScroll();
                this.xV();
            }
        },
        handleTabScroll: (0, o._)(function () {
            var that = this;
            var {
                kttHeader: { navBarHeight: e }
            } = that;
            return (0, o.f)(
                (0, o.eW)({
                    $this: that,
                    selector: '.tab-wrap',
                    field: 'top'
                }),
                function (r) {
                    var p = r - e;
                    return (0, o.D)(function () {
                        if (p <= 0) {
                            return (0, o.f)((0, o.dL)(that, '#feeds-list'), function (r) {
                                return (0, o.f)(
                                    (0, o.eW)({
                                        $this: that,
                                        selector: '.tab-wrap',
                                        field: 'height'
                                    }),
                                    function (t) {
                                        o.w.pageScrollTo({
                                            duration: 0,
                                            scrollTop: r - e - t + 1
                                        });
                                    }
                                );
                            });
                        }
                    });
                }
            );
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
.fo {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: flex-end;
    padding-right: 16rpx;
}
.fo .fd {
    height: 64rpx;
    margin-left: 40rpx;
    width: 64rpx;
}
.e1x {
    background: #ff9142;
    padding-bottom: 24rpx;
}
.e1x .e1y {
    background-repeat: no-repeat;
    background-size: contain;
    height: 356rpx;
    width: 750rpx;
}
.e1x .tab-item,
.e1x .tab-wrap {
    align-items: center;
    display: flex;
    justify-content: center;
}
.e1x .tab-wrap {
    background: #ff9142;
    left: 0;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 99;
}
.e1x .tab-wrap .tab-item {
    color: hsla(0, 0%, 100%, 0.88);
    font-size: 32rpx;
    height: 80rpx;
    line-height: 1;
    width: 234rpx;
}
.e1x .tab-wrap .tab-item.a0l {
    color: #fff;
    font-weight: 700;
    position: relative;
}
.e1x .tab-wrap .tab-item.a0l::after {
    background: #fff;
    border-radius: 2rpx;
    bottom: 4rpx;
    content: '';
    height: 4rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 56rpx;
}
.e1x .e1z {
    margin: -4rpx auto 0;
}
.tt {
    background: #fff;
    margin: 0 auto;
    width: 100%;
}
.tt .bm2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
    text-align: center;
}
.tt .e10 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 20rpx;
}
.cpm {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.cpm .cpn {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.cpm .cpo {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
    text-align: center;
}
.cpm .cpo text {
    color: #ff6722;
    font-weight: 700;
}
.cph {
    background-color: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 3;
}
.ac9 {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    text-align: center;
    width: 100%;
}
.ac9.cpi {
    margin-top: 40rpx;
    width: 500rpx;
}
</style>
