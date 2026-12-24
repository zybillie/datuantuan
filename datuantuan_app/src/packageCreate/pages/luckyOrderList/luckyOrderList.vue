<template>
    <view>
        <r style="display: contents">
            <el usePlace title="立享免单"></el>
            <v class="vc">
                <v class="bww">
                    <v class="vz">共{{ total }}条</v>
                    <v @tap.native="G0" class="cni">
                        功能介绍
                        <v class="ev"></v>
                    </v>
                </v>
                <e log="9667003" v-if="listData.length"></e>
                <s @loadMore="loadMoreList" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="300">
                    <v class="d_d" v-for="(item, index) in listData" :key="index">
                        <v @tap.native="handleToDetail($event, { index })" class="jn" :data-index="index">
                            <text>{{ item.assistCnt }}人</text>
                            助力领
                            <text>{{ item.couponPackAmount }}元</text>
                            免单券
                            <v class="ev"></v>
                        </v>

                        <v class="bc1">
                            <v class="by2 ej" v-if="item.hasReceived">已领完</v>
                            <v class="by2 ej" v-else-if="item.status === 2">已关闭</v>
                            <v class="by2" v-else-if="item.status === 1 && !item.isEnd">进行中</v>
                            <v class="by2 ej" v-else>已结束</v>
                            <v class="d1">{{ item.endTime }}结束</v>
                        </v>

                        <v @tap.native="GZ($event, { index })" class="a34" :data-index="index" v-if="item.activityNo">
                            <v class="jv">团购：{{ item.activityTitle }}</v>
                            <v class="ev"></v>
                        </v>
                    </v>
                </s>
                <hw @confirm="handleToCreate" okText="创建活动" type="confirm"></hw>
            </v>
        </r>
    </view>
</template>

<script>
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.OrderFreeListModel = void 0;
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var s = require('../../c');
function i(e) {
    var {
        activityNo: t,
        activityTitle: s,
        endTime: i,
        status: r,
        inviteConfig: { couponPack: o },
        assistConfig: l,
        assistOrderFreeSn: d
    } = e;
    var { couponPackAmount: n, totalRewards: c, sentRewards: h } = o || {};
    var { assistCnt: u, assistType: _ } = l;
    var p = (0, a.am)() || Date.now();
    return {
        activityNo: t,
        activityTitle: s,
        endTime: a.N.formatTime(i / 1000, 'YYYY/MM/dd hh:mm:ss'),
        couponPackAmount: a.N.price(n, 100),
        totalRewards: c,
        status: r,
        assistCnt: u,
        assistType: _,
        assistOrderFreeSn: d,
        isEnd: p >= i,
        hasReceived: h >= c
    };
}
class r extends a.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gameplay/assist_order_free/bis/base_info/page_query',
                    $c: true
                },
                e
            ),
            pageSizeKey: 'size',
            pageNumberKey: 'page',
            pageSize: 20,
            name: 'OrderFreeListModel'
        });
        this.total = 0;
    }
    formatList(e) {
        var { baseInfoList: t, total: a } = e;
        this.total = a;
        return (t || []).map(i);
    }
}
exports.OrderFreeListModel = r;
(0, a.f_)({
    pageProperties: s.d3,
    behaviors: [],
    initProperties: {
        orderFreeListModel: null
    },
    data: {
        hasMore: false,
        isLoading: true,
        listData: [],
        total: 0
    },
    methods: {
        onSign() {
            this.loadMoreData();
        },
        getModel() {
            this.orderFreeListModel || (this.orderFreeListModel = new r());
            return this.orderFreeListModel;
        },
        loadMoreData() {
            var e = this.getModel();
            this.s({
                isLoading: true
            });
            e.getNextPage()
                .then((t) => {
                    var { hasMore: a, list: s = [], pageNumber: i, abort: r } = t;
                    if (!r) {
                        var o = {
                            hasMore: a,
                            isLoading: false,
                            listData: 1 === i ? s : this.listData.concat(s)
                        };
                        if (1 === i) {
                            Object.assign(o, {
                                total: e.total
                            });
                        }
                        this.s(o);
                    }
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        },
        handleToDetail(e) {
            this.$click({
                page_el_sn: 9667006
            });
            var { index: t } = (0, a.g)(e);
            var { listData: s } = this;
            var { assistOrderFreeSn: i } = s[t] || {};
            this.$addNextShowCallback(() => {
                this.lE(i, t);
            });
            (0, a.O)({
                url: a.L.luckyOrderDetail,
                params: {
                    assist_order_free_sn: i
                }
            });
        },
        lE: (0, a._)(function (s, r) {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/assist_order_free/bis/base_info/detail_query',
                        $c: true,
                        data: {
                            assist_order_free_sn: s
                        }
                    })
                    .catch(a.e),
                function (a) {
                    if (null == a ? void 0 : a.result) {
                        var { assistOrderFreeBaseInfoVo: l } = a.result;
                        that.s(
                            e(
                                {},
                                'listData[' + r + ']',
                                t(
                                    t({}, i(l)),
                                    {},
                                    {
                                        assistOrderFreeSn: s
                                    }
                                )
                            )
                        );
                    }
                }
            );
        }),
        GZ(e) {
            this.$click({
                page_el_sn: 9667007
            });
            var { index: t } = (0, a.g)(e);
            var { listData: s } = this;
            var { activityNo: i, assistOrderFreeSn: r } = s[t] || {};
            this.$addNextShowCallback(() => {
                this.lE(r, t);
            });
            (0, a.O)({
                url: a.L.chainDetail,
                params: {
                    collection_activity_no: i
                }
            });
        },
        handleToCreate() {
            this.$click({
                page_el_sn: 9667009
            });
            this.$addNextShowCallback(() => {
                this.getModel().reset();
                this.loadMoreData();
            });
            (0, a.O)({
                url: a.L.createChain
            });
        },
        G0() {
            this.$click({
                page_el_sn: 9667004
            });
            (0, a.T)({
                pageName: 'ktt_lucky_order_intr'
            });
        }
    }
});
</script>
<style>
.bww {
    color: #58595b;
    font-size: 28rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 24rpx;
}
.bww,
.bww .cni {
    align-items: center;
    display: flex;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3a72.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.d_d {
    background: #fff;
    border-radius: 8rpx;
    margin: 16rpx auto 0;
    padding: 0 24rpx;
    width: 702rpx;
}
.d_d:first-child {
    margin-top: 0;
}
.d_d .jn {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    padding-top: 32rpx;
}
.d_d .jn text {
    color: #ff6722;
    font-weight: 400;
}
.d_d .bc1 {
    margin-top: 20rpx;
}
.d_d .bc1,
.d_d .bc1 .by2 {
    align-items: center;
    display: flex;
}
.d_d .bc1 .by2 {
    border: 1px solid rgba(7, 193, 96, 0.4);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    line-height: 1;
    padding: 0 8rpx;
}
.d_d .bc1 .by2.ej {
    border: 1px solid rgba(0, 0, 0, 0.24);
    color: #58595b;
    opacity: 0.3;
}
.d_d .bc1 .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.d_d .a34 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 76rpx;
    margin-top: 20rpx;
}
.d_d .a34 .jv {
    color: #151516;
    font-size: 28rpx;
    line-height: 36rpx;
    max-width: 616rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
