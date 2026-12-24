<template>
    <view>
        <r style="display: contents">
            <el usePlace title="余额详情"></el>
            <v class="br1">
                <v class="tab-wrap">
                    <v class="tab-item">
                        <v @tap.native="EW" :class="'a1f ' + (isIncomeTab ? 'a0l' : '')">收支明细</v>
                    </v>
                    <v class="tab-item">
                        <v @tap.native="EY" :class="'a1f ' + (isIncomeTab ? '' : 'a0l')">
                            限时有效的余额
                            <v class="ddb" v-if="hasExpiredAmount && isIncomeTab"></v>
                        </v>
                    </v>
                </v>
                <v class="bzq">
                    <v class="ddd" v-if="isIncomeTab">
                        <v
                            @tap.native="changeTabType($event, { tracking: item.tracking, type: item.type })"
                            :class="'dde ' + (typeTab === item.type ? 'ddf' : '')"
                            :data-tracking="item.tracking"
                            :data-type="item.type"
                            v-for="(item, index) in typeList"
                            :key="index"
                        >
                            {{ item.name }}
                        </v>
                    </v>
                    <v class="ddc" v-else-if="hasExpiredAmount">
                        <text>余额即将到期，请尽快使用</text>
                        <v @tap.native="qq" class="ahu">去使用</v>
                    </v>
                    <s
                        @loadMore="loadMore"
                        :hasMore="hasMore"
                        :loading="isIncomeLoading || isValidLoading"
                        :noMoreText="isIncomeTab ? '没有更多了~' : '仅展示最近一年领取的红包~'"
                        observerBgColor="#f0f0f0"
                        :rootMargin="200"
                    >
                        <ku log="5397090" v-if="isIncomeTab">
                            <v class="ddg" v-for="(item, index) in incomeList" :key="index">
                                <v class="income-left">
                                    <v class="ddh">{{ item.operateDesc }}</v>
                                    <v class="ddi">{{ item.dateDesc }}</v>
                                </v>

                                <v class="ddj">{{ item.operateBudgetDesc }}</v>
                            </v>
                        </ku>
                        <ku log="5397106" v-else>
                            <v :class="'ddk ' + (item.isExpired ? 'crr' : '')" v-for="(item, index) in validList" :key="index">
                                <v class="valid-wrap">
                                    <v class="ddl">
                                        <text>¥{{ item.budgetRemainAmountYuan }}</text>
                                        <v class="abm expired-remind" v-if="item.needsExpireRemind">即将到期</v>
                                        <v class="abm ddm" v-else-if="item.isExpired">已过期</v>
                                    </v>
                                    <v class="ddn">{{ item.budgetDesc }}</v>
                                </v>

                                <v class="ddo">{{ item.expireTimeDesc }}过期</v>
                            </v>
                        </ku>
                    </s>
                </v>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../c');
var { navBarHeight: t = 0 } = (0, i.H)();
(0, i.f_)({
    pageProperties: a.cL,
    initProperties: {
        pageNumber: 1
    },
    data: {
        navBarHeight: t,
        isIncomeTab: true,
        typeList: [
            {
                type: 0,
                name: '全部',
                tracking: 5397087
            },
            {
                type: 1,
                name: '收入',
                tracking: 5397088
            },
            {
                type: 2,
                name: '支出',
                tracking: 5397089
            }
        ],
        typeTab: 0,
        incomeList: [],
        hasMore: false,
        isIncomeLoading: false,
        isValidLoading: false,
        validList: [],
        hasExpiredAmount: false
    },
    methods: {
        onSign() {
            var { is_valid_tab: e } = this.$query;
            if (e) {
                this.EY();
            } else {
                this.EX();
            }
            this.EV();
        },
        EV: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.$baseRequest(i.hb).catch(i.e), function (i) {
                if (null == i ? void 0 : i.result) {
                    var { expiringBudgetAmount: a } = i.result;
                    that.s({
                        hasExpiredAmount: !!a
                    });
                }
            });
        }),
        EW() {
            var { isIncomeTab: e } = this;
            e ||
                ((this.pageNumber = 1),
                this.s({
                    isIncomeTab: true
                }),
                this.$impr({
                    page_el_sn: 5397087
                }),
                this.EX());
        },
        changeTabType(e) {
            var { type: a, tracking: t } = (0, i.g)(e);
            var { typeTab: s } = this;
            if (a !== s) {
                this.$click({
                    page_el_sn: t
                });
                this.s({
                    typeTab: a,
                    isIncomeLoading: false
                });
                this.pageNumber = 1;
                this.EX();
            }
        },
        EX: (0, i._)(function () {
            var that = this;
            var s = that.pageNumber;
            var n = 1 === s;
            if (!that.isIncomeLoading) {
                that.s({
                    isIncomeLoading: true
                });
                if (n) {
                    (0, i.i)({
                        title: '加载中...',
                        mask: true
                    });
                }
                var { typeTab: r, incomeList: o } = that;
                return (0, i.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.cM),
                                {},
                                {
                                    data: {
                                        page_number: s,
                                        page_size: 20,
                                        type: r
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (e) {
                        that.s({
                            isIncomeLoading: false
                        });
                        if (n) {
                            (0, i.j)();
                        }
                        if (e && e.result) {
                            that.pageNumber++;
                            var { detailList: a, total: s } = e.result;
                            var r = n ? a : o.concat(a);
                            that.s({
                                hasMore: r.length < s,
                                incomeList: r
                            });
                        }
                    }
                );
            }
        }),
        loadMore() {
            var { isIncomeTab: e } = this;
            e ? this.EX() : this.EZ();
        },
        EY() {
            var { isIncomeTab: e } = this;
            if (e) {
                this.pageNumber = 1;
                this.s({
                    isIncomeTab: false
                });
                this.EZ();
            }
        },
        EZ: (0, i._)(function () {
            var that = this;
            var s = that.pageNumber;
            var n = 1 === s;
            if (!that.isValidLoading) {
                that.s({
                    isValidLoading: true
                });
                if (n) {
                    (0, i.i)({
                        title: '加载中...',
                        mask: true
                    });
                }
                var { validList: r } = that;
                return (0, i.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.cN),
                                {},
                                {
                                    data: {
                                        page_number: s,
                                        page_size: 20
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (e) {
                        that.s({
                            isValidLoading: false
                        });
                        if (n) {
                            (0, i.j)();
                        }
                        if (e && e.result) {
                            that.pageNumber++;
                            var { budgetValidityDetailList: a, total: s } = e.result;
                            var o = (a || []).map(
                                (e) => (
                                    (e.budgetRemainAmountYuan = i.N.price(e.budgetRemainAmount, 100)),
                                    (e.isExpired = 2 === e.budgetStatus),
                                    (e.expireTimeDesc = i.N.formatTime(e.expireTime / 1000, 'YYYY/MM/dd hh:mm')),
                                    e
                                )
                            );
                            var u = n ? o : r.concat(o);
                            that.s({
                                hasMore: u.length < s,
                                validList: u
                            });
                        }
                    }
                );
            }
        }),
        qq() {
            (0, i.dy)();
        }
    }
});
</script>
<style>
.br1 {
    background: #fff;
}
.br1 .tab-wrap {
    align-items: center;
    display: flex;
    width: 100%;
}
.br1 .tab-wrap .tab-item {
    align-items: center;
    display: flex;
    justify-content: center;
    width: 50%;
}
.br1 .tab-wrap .tab-item .a1f {
    color: #58595b;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
    position: relative;
}
.br1 .tab-wrap .tab-item .a1f.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.br1 .tab-wrap .tab-item .a1f.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.br1 .tab-wrap .tab-item .a1f .ddb {
    background: #fa5151;
    border-radius: 50%;
    height: 16rpx;
    position: absolute;
    right: -8rpx;
    top: 22rpx;
    width: 16rpx;
}
.br1 .ddc {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.br1 .ddc .ahu {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    line-height: 1;
    padding: 12rpx 16rpx;
}
.br1 .ddd {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    justify-content: space-between;
    padding: 20rpx 32rpx;
    width: 100%;
}
.br1 .ddd,
.br1 .ddd .dde {
    align-items: center;
    display: flex;
}
.br1 .ddd .dde {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    font-size: 26rpx;
    height: 58rpx;
    justify-content: center;
    width: 218rpx;
}
.br1 .ddd .dde.ddf {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.br1 .ddg {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 30rpx 32rpx;
}
.br1 .ddg .ddh {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.br1 .ddg .ddi {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.br1 .ddg .ddj {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1.2;
}
.br1 .ddk {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx;
}
.br1 .ddk.crr {
    color: #9c9c9c !important;
}
.br1 .ddk .ddl {
    align-items: center;
    display: flex;
    font-size: 36rpx;
    line-height: 1;
}
.br1 .ddk .ddl text {
    font-family: ktt-number;
}
.br1 .ddk .ddl .abm {
    background: #fa5151;
    border-radius: 16rpx 16rpx 16rpx 0;
    color: #fff;
    font-size: 20rpx;
    line-height: 1;
    margin-left: 8rpx;
    padding: 6rpx 8rpx;
}
.br1 .ddk .ddl .abm.ddm {
    background: rgba(0, 0, 0, 0.05);
    color: #9c9c9c;
}
.br1 .ddk .ddn {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.br1 .ddk .ddo {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
}
</style>
