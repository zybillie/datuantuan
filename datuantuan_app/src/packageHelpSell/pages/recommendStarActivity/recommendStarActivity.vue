<template>
    <view>
        <r style="display: contents">
            <el customHomeHandle @home="handleHome" customHomeText="回到明星团" :showHeader="!bg" title="推荐明星团" :usePlace="!bg"></el>
            <v class="e0t" :style="contentStyle" v-if="activityList.length || hasMore">
                <v class="bwr" :style="bg ? 'background-image: url(+bg+);height:420rpx;margin-bottom:20rpx;' : ''"></v>
                <v :class="'dd ' + (recDesc ? '' : 'c83')">
                    <v class="dl" v-if="recDesc">
                        <v class="t">快团团选品官推荐理由：</v>
                        <v class="d4">{{ recDesc }}</v>
                    </v>
                    <s @loadMore="loadStarActivities" :hasMore="hasMore" :loading="isloading" noMoreText="">
                        <or
                            :bUserNo="bUserNo"
                            @updateFeedsItemEvent="fO"
                            :canCreateModifyGroup="canCreateModifyGroup"
                            :index="index"
                            :item="item"
                            v-for="(item, index) in activityList"
                            :key="index"
                        ></or>
                    </s>
                </v>
                <v @tap.native="Io" class="aa" v-if="!hasMore && activityList.length > 1">查看更多明星团</v>
                <t></t>
                <v @tap.native="Io" class="s-" v-if="!hasMore && activityList.length === 1">
                    <v @tap.native="Io" class="aa">查看更多明星团</v>
                    <t></t>
                </v>
            </v>
            <v class="tt" v-if="!isloading && !activityList.length && !hasMore">
                <bw hintText="暂无相关团购~"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../c');
class s extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gameplay/star/collection/query/feeds',
                    $c: true,
                    $s: true
                },
                t
            ),
            pageNumberKey: 'page_no',
            pageSizeKey: 'page_size',
            pageSize: 20,
            key: 'activityNo',
            name: 'RecoStarModel'
        });
        this.recDesc = '';
    }
    formatList(e) {
        var { starLeaderActivityFeedList: r = [], recDesc: s } = e;
        this.recDesc = s;
        return r.map(t.gv);
    }
}
(0, t.f_)({
    pageProperties: r.bF,
    behaviors: [t.g8, r.bG],
    withTicket: true,
    initProperties: {
        collectionSn: '',
        straModel: null
    },
    data: {
        activityList: [],
        bUserNo: '',
        recDesc: '',
        isloading: true,
        hasMore: false,
        contentStyle: '',
        bg: ''
    },
    methods: {
        onLoad() {
            (0, t.g2)();
            var { collection_sn: r, bg: s, color: a } = this.$query;
            this.s(
                e(
                    {
                        bUserNo: this.$getCurrentProxyUserNo() || (0, t.ae)()
                    },
                    s
                        ? {
                              bg: s,
                              contentStyle: 'background: ' + a
                          }
                        : {}
                )
            );
            this.collectionSn = r;
            this.loadStarActivities();
            this.$prepareShare({
                cardMsgFromServer: {
                    shareScene: 72,
                    path: t.L.recommendStarActivity,
                    params: {
                        collection_sn: r,
                        bg: s,
                        color: a
                    }
                }
            }).then(() => {
                if (this.q()) {
                    (0, t.g4)();
                }
            });
        },
        getModel() {
            this.straModel ||
                (this.straModel = new s({
                    data: {
                        collectionSn: this.collectionSn
                    }
                }));
            return this.straModel;
        },
        onShareAppMessage() {
            return this.$share();
        },
        loadStarActivities() {
            var e = this.getModel();
            this.s({
                isloading: true
            });
            return e
                .getNextPage()
                .then((t) => {
                    var { list: r = [], pageNumber: s, hasMore: a, abort: i } = t;
                    if (!i) {
                        var o = 1 === s;
                        var c = {
                            hasMore: a,
                            activityList: o ? r : this.activityList.concat(r),
                            isloading: false
                        };
                        if (o) {
                            Object.assign(c, {
                                recDesc: e.recDesc || ''
                            });
                        }
                        this.s(c);
                    }
                })
                .catch(() => {
                    this.s({
                        isloading: false,
                        hasMore: false
                    });
                });
        },
        handleHome() {
            (0, t.dz)({
                url: t.L.todayStarCaptains
            });
        },
        Io() {
            (0, t.O)({
                url: t.L.todayStarCaptains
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
.e0t {
    padding-bottom: 24rpx;
}
.bwr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ac45.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 344rpx;
    margin-bottom: -98rpx;
    width: 750rpx;
}
.dd .dl {
    background: #fff;
    border-radius: 16rpx;
    margin: auto;
    padding: 32rpx 28rpx 28rpx;
    width: 702rpx;
}
.dd .dl .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.dd .dl .d4 {
    color: #151516;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 20rpx;
    opacity: 0.8;
}
.aa {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: 48rpx auto 0;
    width: 702rpx;
}
.s- {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
}
.s- .aa {
    margin: 0;
}
</style>
