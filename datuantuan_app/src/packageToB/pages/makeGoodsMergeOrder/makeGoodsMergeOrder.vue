<template>
    <view>
        <r style="display: contents">
            <el usePlace title="合并订单"></el>
            <v class="b0m">
                <v class="gms">
                    注意: 仅可合并同一用户同一收货地址下的订单, 合并后将无法看见原订单, 部分情况的订单无法合并
                    <v @tap.native="Vb" class="c7n">
                        规则详情
                        <v class="ev"></v>
                    </v>
                </v>
            </v>
            <v class="chl" :style="'top: ' + kttHeader.navBarHeight + 'px'">
                <v
                    @tap.native="handleTabChange($event, { tabKey: item.tabKey })"
                    :class="'tab-item ' + (queryType === item.tabKey ? 'lz' : '')"
                    :data-tab-key="item.tabKey"
                    v-for="(item, index) in TAB_LIST"
                    :key="index"
                >
                    <v class="a97">{{ item.desc }}</v>
                </v>
            </v>
            <v class="vc">
                <s @loadMore="Vc" :hasMore="hasMore" :loading="isLoading" noMoreText="没有更多了" :rootMargin="200" v-if="listData.length">
                    <v class="gmu" v-for="(item, index) in listData" :key="index">
                        <v @tap.native="handleSelect($event, { idx: index })" class="fo" :data-idx="index">
                            <m :select="item.select"></m>
                            <g externalClass="g3" :src="item.avatar"></g>
                            <v class="g4">{{ item.nickName }}</v>
                        </v>

                        <v class="f4c" v-for="(orderItem, subIndex) in item.orderList" :key="subIndex">
                            <v @tap.native="handleSelect($event, { idx: index, subIdx: subIndex })" class="left" :data-idx="index" :data-sub-idx="subIndex">
                                <m :select="orderItem.select"></m>
                                <text class="dj">跟团号：{{ orderItem.participateNo }}</text>
                            </v>

                            <v @tap.native="goToOrderDetail($event, { orderSn: orderItem.parentOrderSn })" class="right" :data-order-sn="orderItem.parentOrderSn">
                                订单详情
                                <v class="d"></v>
                            </v>
                        </v>
                    </v>
                </s>
                <v class="tt" :style="'height: calc(100vh - ' + kttHeader.navBarHeight + 'px - 224rpx)'" v-else-if="firstLoaded && !hasMore">
                    <bw hintText="暂无订单" type="order"></bw>
                </v>
            </v>
            <v class="ha" v-if="listData.length">
                <v class="arp">
                    <v @tap.native="handleSelectAll" class="azs">
                        <m :select="selectAll"></m>
                        <v class="lj">全选</v>
                    </v>
                    <v class="azw">
                        <button @tap="Vd" class="aa" :disabled="disableConfirm">合并（已选{{ selectTotalCnt }}）</button>
                    </v>
                </v>
                <t></t>
            </v>
            <c @close="close" closeType="inner" v-if="showRulesDialog">
                <v class="blw">
                    <v class="t">合并订单规则详情</v>
                    <v class="rules-content">
                        <v class="gmw">
                            <v class="h9">符合以下要求的订单方可合并为一个订单：</v>
                            <v class="h9">1.同一用户</v>
                            <v class="h9">2.同一收货地址</v>
                            <v class="h9">3.同一订单状态(已发货订单不可合并）</v>
                            <v class="h9">4.同一团购</v>
                        </v>
                        <v class="gmw">合并后无法再看到原有订单，生成后的订单在订单详情页内的订单信息区域会有标注合并自哪些订单。</v>
                        <v class="gmw">合并订单后，跟团号大的订单会合并至跟团号最小的那一单，但不影响排表中的排序，排表顺序依然与合并前相同。</v>
                    </v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var s = require('../../c');
var r = [
    {
        tabKey: 0,
        desc: '未支付'
    },
    {
        tabKey: 1,
        desc: '已支付'
    }
];
(0, a.f_)({
    pageProperties: s.b1,
    behaviors: [a.Z],
    data: {
        activeTabKey: r[0].tabKey,
        TAB_LIST: r,
        TAB_KEY: {
            UNPAID: 'unpaid',
            PAID: 'paid'
        },
        hasMore: false,
        isLoading: true,
        orderList: [],
        listData: [],
        queryType: 0,
        selectTotalCnt: 0,
        selectAll: false,
        showRulesDialog: false
    },
    initProperties: {
        transactionId: null,
        transactionType: null,
        listHelper: null,
        pageNumber: 1
    },
    methods: {
        onSignIn() {
            this.reloadList();
        },
        handleTabChange(e) {
            var { tabKey: t } = (0, a.g)(e);
            var { queryType: s } = this;
            if (s !== t) {
                this.s({
                    queryType: t,
                    firstLoaded: false
                });
                this.reloadList();
            }
        },
        Vb() {
            this.s({
                showRulesDialog: true
            });
        },
        goToOrderDetail(e) {
            var { orderSn: t } = (0, a.g)(e);
            (0, a.O)({
                url: a.L.orderDetailB,
                params: {
                    order_sn: t
                }
            });
        },
        close() {
            this.s({
                showRulesDialog: false
            });
        },
        reloadList: (0, a._)(function () {
            var that = this;
            that.pageNumber = 1;
            that.s({
                listData: [],
                selectTotalCnt: 0,
                selectAll: false
            });
            return (0, a.a8)(that.Vc());
        }),
        Vc: (0, a._)(function () {
            var that = this;
            var { activity_no: r } = that.$query;
            var i = 1 === that.pageNumber;
            return (0, a.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s.b2),
                            {},
                            {
                                data: {
                                    pageSize: 10,
                                    pageNumber: that.pageNumber++,
                                    payStatus: that.queryType,
                                    activityNo: r
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (t) {
                    var s = (0, a.k)(t, 'result.list') || [];
                    var r = (0, a.k)(t, 'result.hasNext') || false;
                    that.s({
                        firstLoaded: true,
                        listData: (i ? [] : that.listData).concat(s),
                        hasMore: r,
                        isLoading: false
                    });
                }
            );
        }),
        Vd: (0, a._)(function () {
            var that = this;
            if (that.selectTotalCnt < 2) {
                return that.$showToast({
                    title: '请选择2个及以上'
                });
            }
            var { listData: r } = that;
            var i = [];
            r.forEach((e) => {
                var { orderList: t } = e;
                var a = [];
                t.forEach((e) => {
                    if (e.select) {
                        a.push(e.parentOrderSn);
                    }
                });
                if (a.length > 0) {
                    i.push(a);
                }
            });
            return (0, a.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s.b3),
                            {},
                            {
                                data: {
                                    parentOrderSnList: i
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (t) {
                    return (0, a.D)(function () {
                        if (null == t ? void 0 : t.success) {
                            that.$showLoading({
                                title: '正在合并'
                            });
                            return (0, a.f)((0, a.cP)(12000), function () {
                                that.$hideLoading();
                                that.$showToast({
                                    title: '合并成功'
                                });
                                that.reloadList();
                            });
                        }
                    });
                }
            );
        }),
        getListHelper(e, t) {
            if (void 0 === e) {
                e = false;
            }
            if (void 0 === t) {
                t = 'parentOrderSn';
            }
            (!e && this.listHelper) ||
                (this.listHelper = new a.ap({
                    uniqueKey: t
                }));
            return this.listHelper;
        },
        handleSelect(t) {
            var { idx: s, subIdx: r } = (0, a.g)(t);
            var { listData: i, selectTotalCnt: l } = this;
            var o = l;
            if (void 0 === r) {
                var n = !i[s].select;
                var { orderList: c } = i[s];
                c.forEach((e) => {
                    !e.select && n ? o++ : e.select && !n && o--;
                    e.select = n;
                });
                this.s(e(e(e({}, 'listData[' + s + '].select', !i[s].select), 'listData[' + s + '].orderList', c), 'selectTotalCnt', o));
            } else {
                var d = !i[s].orderList[r].select;
                d ? o++ : o--;
                this.s(e(e({}, 'listData[' + s + '].orderList[' + r + '].select', d), 'selectTotalCnt', o));
            }
        },
        handleSelectAll() {
            var { listData: e, selectAll: t } = this;
            var a = !t;
            var s = 0;
            e.forEach((e) => {
                e.select = a;
                var { orderList: t } = e;
                t.forEach((e) => {
                    e.select = a;
                    if (a) {
                        s++;
                    }
                });
            });
            this.s({
                listData: e,
                selectAll: a,
                selectTotalCnt: s
            });
        }
    }
});
</script>
<style>
page {
    background-color: #f0f0f0;
}
.b0m {
    background-color: #fff;
    padding: 16rpx 24rpx 0;
}
.b0m .gms {
    background-color: #f7f7f7;
    border-radius: 8px;
    color: #58595b;
    font-size: 26rpx;
    line-height: 36rpx;
    padding: 20rpx 24rpx;
}
.b0m .gms .c7n {
    color: #07c160;
    display: inline-flex;
    margin-left: 4rpx;
}
.b0m .gms .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1d5b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    width: 24rpx;
}
.chl {
    align-items: stretch;
    background-color: #fff;
    border-bottom: 1px solid #f7f7f7;
    display: flex;
    flex-shrink: 0;
    height: 96rpx;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 100;
}
.chl .tab-item {
    display: flex;
    height: 100%;
    justify-content: center;
    width: 50%;
}
.chl .tab-item .a97 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 100%;
}
.chl .tab-item.lz .a97 {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.chl .tab-item.lz .a97:after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.vc {
    padding-bottom: calc(140rpx + env(safe-area-inset-bottom));
}
.gmu {
    background-color: #fff;
    border-radius: 7px;
    margin-left: 24rpx;
    margin-right: 24rpx;
    margin-top: 16rpx;
    padding: 24rpx;
}
.gmu .fo {
    align-items: center;
    display: flex;
    margin-bottom: 24rpx;
}
.gmu .fo .g3 {
    border-radius: 4px;
    height: 56rpx;
    margin-left: 16rpx;
    width: 56rpx;
}
.gmu .fo .g4 {
    color: #151516;
    font-size: 32rpx;
    margin-left: 12rpx;
}
.gmu .f4c {
    align-items: center;
    background-color: #f7f7f7;
    border-radius: 4px;
    height: 76rpx;
    justify-content: space-between;
    margin-bottom: 16rpx;
    padding: 0 18rpx 0 24rpx;
}
.gmu .f4c,
.gmu .f4c .left {
    display: flex;
}
.gmu .f4c .left .dj {
    color: #151516;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.gmu .f4c .right {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
}
.gmu .f4c .right .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7a2a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 12rpx;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx 0;
    position: fixed;
    width: 100%;
}
.ha .arp {
    justify-content: space-between;
}
.ha .arp,
.ha .azs {
    align-items: center;
    display: flex;
}
.ha .azs {
    margin-left: 24rpx;
}
.ha .azs .lj {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.ha .azw {
    align-items: center;
    display: flex;
    padding-right: 24rpx;
}
.ha .azw .aa {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    width: 456rpx;
}
.blw {
    background-color: #fff;
    border-radius: 16rpx;
    display: block;
    padding: 0 40rpx 40rpx;
    position: relative;
    width: 580rpx;
}
.blw .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    padding: 48rpx 0 24rpx;
    text-align: center;
}
.blw .gmw {
    color: #58595b;
    font-size: 28rpx;
    line-height: 42rpx;
}
.blw .gmw:not(:first-of-type) {
    margin-top: 16rpx;
}
.tt {
    flex-grow: 1;
    min-height: 850rpx;
    position: relative;
}
</style>
