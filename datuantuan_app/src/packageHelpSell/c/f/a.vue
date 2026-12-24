<template>
    <view>
        <v class="ek3">
            <v class="aea">
                <cq
                    backStyle="background-color: rgba(0,0,0,0.03);"
                    @onSearch="handleSearch($event, { log: tracking.search })"
                    customClass="no-margin-search"
                    :data-log="tracking.search"
                    placeholder="搜索帮卖团长昵称/备注"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchValue"
                ></cq>
            </v>
            <v @tap.native="handleShowFilterSelector($event, { log: tracking.rangeFilter })" class="ek6" :data-log="tracking.rangeFilter">
                {{ limitText }}
                <v class="byw"></v>
            </v>
            <v class="ek3 egv" v-if="!helpSellInfo.hasMore && !hasFilter && searchValue === '' && helpSellInfo.list.length === 0 && !helpSellInfo.loading">
                <bw hintText="暂无帮卖团长"></bw>
            </v>
            <block v-else>
                <v class="ad1">
                    <v
                        @tap.native.stop.prevent="switchTab($event, { log: tracking.amountFilter, tab: HELP_TAB.amountDown })"
                        class="tab-item"
                        :data-log="tracking.amountFilter"
                        :data-tab="HELP_TAB.amountDown"
                    >
                        <v :class="'j2 ' + (helpActiveTab === HELP_TAB.amountUp || helpActiveTab === HELP_TAB.amountDown ? 'ad4' : '')">帮卖金额</v>
                        <v class="ad6">
                            <v :class="'ad7 ad8 ' + (helpActiveTab === HELP_TAB.amountUp ? 'ad9' : '')"></v>
                            <v :class="'ad7 ad_ ' + (helpActiveTab === HELP_TAB.amountDown ? 'ad-' : '')"></v>
                        </v>
                    </v>
                    <v
                        @tap.native.stop.prevent="switchTab($event, { log: tracking.memberFilter, tab: HELP_TAB.memberDown })"
                        class="tab-item"
                        :data-log="tracking.memberFilter"
                        :data-tab="HELP_TAB.memberDown"
                    >
                        <v :class="'j2 ' + (helpActiveTab === HELP_TAB.memberUp || helpActiveTab === HELP_TAB.memberDown ? 'ad4' : '')">成员数</v>
                        <v class="ad6">
                            <v :class="'ad7 ad8 ' + (helpActiveTab === HELP_TAB.memberUp ? 'ad9' : '')"></v>
                            <v :class="'ad7 ad_ ' + (helpActiveTab === HELP_TAB.memberDown ? 'ad-' : '')"></v>
                        </v>
                    </v>
                    <v
                        @tap.native.stop.prevent="switchTab($event, { log: tracking.openTimeFilter, tab: HELP_TAB.openTimeDown })"
                        class="tab-item"
                        :data-log="tracking.openTimeFilter"
                        :data-tab="HELP_TAB.openTimeDown"
                    >
                        <v :class="'j2 ' + (helpActiveTab === HELP_TAB.openTimeUp || helpActiveTab === HELP_TAB.openTimeDown ? 'ad4' : '')">开团时间</v>
                        <v class="ad6">
                            <v :class="'ad7 ad8 ' + (helpActiveTab === HELP_TAB.openTimeUp ? 'ad9' : '')"></v>
                            <v :class="'ad7 ad_ ' + (helpActiveTab === HELP_TAB.openTimeDown ? 'ad-' : '')"></v>
                        </v>
                    </v>
                    <v
                        @tap.native.stop.prevent="switchTab($event, { log: tracking.viewTimeFilter, tab: HELP_TAB.viewTimeDown })"
                        class="tab-item"
                        :data-log="tracking.viewTimeFilter"
                        :data-tab="HELP_TAB.viewTimeDown"
                    >
                        <v :class="'j2 ' + (helpActiveTab === HELP_TAB.viewTimeUp || helpActiveTab === HELP_TAB.viewTimeDown ? 'ad4' : '')">浏览时间</v>
                        <v class="ad6">
                            <v :class="'ad7 ad8 ' + (helpActiveTab === HELP_TAB.viewTimeUp ? 'ad9' : '')"></v>
                            <v :class="'ad7 ad_ ' + (helpActiveTab === HELP_TAB.viewTimeDown ? 'ad-' : '')"></v>
                        </v>
                    </v>
                </v>
                <s
                    @loadMore="getNextPage"
                    :hasMore="helpSellInfo.hasMore"
                    :loading="helpSellInfo.loading"
                    noMoreText="没有更多了"
                    observerBgColor="#f0f0f0"
                    :rootMargin="2000"
                    v-if="helpSellInfo.list.length > 0"
                >
                    <nv
                        @onItemChoose="handleItemChoose($event, { log: tracking.cardDetail })"
                        :data-log="tracking.cardDetail"
                        :index="index"
                        :isSelected="selectMap[item.userNo]"
                        :item="item"
                        :ownerUserNo="ownerUserNo"
                        :showCargoGrade="showCargoGrade"
                        :useCheckBox="useCheckBox"
                        v-for="(item, index) in helpSellInfo.list"
                        :key="index"
                    ></nv>
                </s>
                <v class="ek3 egv" v-else-if="!helpSellInfo.hasMore">
                    <bw exClsExternalClass="ek5" hintText="暂无满足条件的团长"></bw>
                </v>
            </block>
        </v>
        <nu @close="gy" @confirm="handleFilterConfirm" :filterSelector="showFilterSelector" v-if="showFilterSelector.visible"></nu>
    </view>
</template>

<script>
import cq from '../../../e/dq/a';
import bw from '../../../e/b4/f/c';
import __wtu_imp_s from '../../../e/b4/h/b';
import nu from '../d/a';
import nv from '../../$/db';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var l = require('../../$/lk');
var a = require('..');
var r = {
    amountUp: 1,
    amountDown: 2,
    memberUp: 3,
    memberDown: 4,
    openTimeUp: 5,
    openTimeDown: 6,
    viewTimeUp: 7,
    viewTimeDown: 8
};
class s extends i.B {
    constructor(e) {
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/help_sell/my_help_sell_list',
                    $s: true,
                    $c: true
                },
                e
            ),
            pageNumberKey: 'pageNumber',
            pageSizeKey: 'pageSize',
            pageSize: 20,
            key: 'userNo',
            name: 'HelpSellModel'
        });
    }
    formatData(e) {
        var t = (0, i.am)();
        var { text: a } = this.requestConfig.timeLimit || {};
        var { total: r, helpSellListInfoVolist: s } = e.result;
        this.total = r;
        return s.map((e) => {
            var { helpAmtSequentialRate: r, followerCnt: s, helpSellAmount: n } = e;
            Object.assign(e, {
                helpSellAmountYuan: i.N.price(n, 100),
                recentOpenTimes: parseInt(e.recentHelpSellActivityOpenAt, 10) ? i.N.timeSpan((0, l.f)(e.recentHelpSellActivityOpenAt) / 1000, t / 1000) : '',
                recentViewTimes: parseInt(e.recentHelpSellActivityVisitAt, 10) ? i.N.timeSpan((0, l.f)(e.recentHelpSellActivityVisitAt) / 1000, t / 1000) : '',
                filterHelpSellAmountYuan: i.N.price(e.filterHelpSellAmount, 100),
                helpSellCountTimeText: a,
                helpAmtSequentialRate: void 0 !== r ? (r > 0 ? '+' : '') + parseFloat((100 * r).toFixed(2)) + '%' : '',
                followerCntStr: (0, i.fJ)(s)
            });
            return e;
        });
    }
}
(0, i.p)({
    b: [i.s, a.f, i.cd],
    p: {
        ownerUserNo: [0, ''],
        selectMap: [3, {}],
        useCheckBox: [2, false],
        sortType: [1, r.amountDown],
        filterSelector: [3, a.d],
        tracking: [3, null],
        showCargoGrade: [2, false]
    },
    d: t(
        t(
            {
                searchValue: ''
            },
            a.d
        ),
        {},
        {
            HELP_TAB: r,
            helpActiveTab: r.amountDown,
            helpSellInfo: {
                list: [],
                hasMore: true,
                loading: false
            }
        }
    ),
    lifetimes: {
        attached() {
            var { sortType: e, filterSelector: i } = this;
            this.s({
                helpActiveTab: e || r.amountDown,
                showFilterSelector: t(
                    t(t({}, a.d), i),
                    {},
                    {
                        visible: false
                    }
                )
            });
            this._handleFilterSearch();
        },
        ready() {
            if (this.$currentPage) {
                this.$currentPage.$eventChannel.onOnShow(213, () => {
                    i.J.cancel(213);
                    this.query();
                });
            }
        }
    },
    m: {
        handleSearch(e) {
            var { value: t } = e.detail || {};
            this.standardLogClick(e);
            this.s({
                searchValue: t
            });
            this.query();
        },
        query() {
            var e = this.getModel();
            var { helpActiveTab: t, showFilterSelector: i } = this;
            e.reset();
            e.updateRequestParams(this.getRequestParams());
            this.t('onFilterChange', {
                helpActiveTab: t,
                showFilterSelector: i
            });
            return this.getNextPage();
        },
        getRequestParams() {
            var { timeLimitIndex: e, minPriceYuan: i, maxPriceYuan: l } = this;
            return {
                data: t(
                    t({}, this.getTimeLimit()),
                    this.getPriceLimit({
                        minPriceYuan: i,
                        maxPriceYuan: l
                    })
                ),
                timeLimit: a.T[e].type ? a.T[e] : ''
            };
        },
        getModel() {
            this.model || (this.model = new s(this.getRequestParams()));
            return this.model;
        },
        getNextPage() {
            var { searchValue: e, helpActiveTab: t } = this;
            var i = this.getModel();
            this.s({
                'helpSellInfo.loading': true
            });
            return i
                .getNextPage({
                    data: {
                        sortType: t,
                        nicknameKeyword: e
                    }
                })
                .then((e) => {
                    var { originList: t, list: l, pageNumber: a, abort: r } = e;
                    if (!r) {
                        var s = 1 === a ? l : this.helpSellInfo.list.concat(l);
                        this.s({
                            helpSellInfo: {
                                list: s,
                                loading: false,
                                hasMore: !!t.length
                            }
                        });
                        this.t('onListChange', {
                            userNoList: s.map((e) => e.userNo),
                            isReset: 1 === a,
                            total: i.total
                        });
                    }
                })
                .catch((e) => {
                    this.s({
                        'helpSellInfo.loading': false,
                        'helpSellInfo.hasMore': false
                    });
                });
        },
        getSelectList() {
            var {
                selectMap: e,
                helpSellInfo: { list: t }
            } = this;
            return t.filter((t) => e[t.userNo]);
        },
        handleItemChoose(t) {
            var { useCheckBox: l, selectMap: a } = this;
            var { value: r } = (0, i.g)(t) || {};
            var { userNo: s } = r;
            if (l) {
                if (Object.values(a).filter((e) => e).length >= 50) {
                    return void this.$showToast({
                        title: '单次最多选择50条'
                    });
                }
                this.s(e({}, 'selectMap.' + s, !a[s]));
            } else {
                this.standardLogClick(t);
                (0, i.O)({
                    url: i.L.helpSellDetail,
                    params: {
                        help_sell_user_no: s
                    }
                });
                this.$addNextShowCallback(() => {
                    this.getHelpSellerInfo(s);
                });
            }
        },
        getHelpSellerInfo: (0, i._)(function (t) {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/business/statistics/help_sell/detail',
                        $c: true,
                        $e: true,
                        data: {
                            user_no: t
                        }
                    })
                    .catch(i.e),
                function (i) {
                    if (i) {
                        var {
                            userInfo: { fromRemark: a }
                        } = i.result || {};
                        var { helpSellInfo: r } = that;
                        var s = (r.list || []).findIndex((e) => e.userNo === t);
                        if (s > -1) {
                            that.s(e({}, 'helpSellInfo.list[' + s + '].remark', a || ''));
                        }
                    }
                }
            );
        }),
        getTimeLimit() {
            var { timeLimitIndex: e } = this;
            return {
                helpSellCountTimeType: a.T[e].type
            };
        },
        switchTab(e) {
            var { tab: t } = (0, i.g)(e);
            var l = parseInt(t, 10);
            var { helpActiveTab: a } = this;
            this.standardLogClick(e);
            a === l
                ? this.s({
                      helpActiveTab: l - 1
                  })
                : this.s({
                      helpActiveTab: l
                  });
            this.query();
        },
        _handleFilterSearch() {
            var {
                showFilterSelector: e,
                showFilterSelector: { minPriceYuan: t, maxPriceYuan: i, timeLimitIndex: l, priceLimitIndex: r }
            } = this;
            var s = this.getLimitText(e);
            this.s({
                limitText: s,
                minPriceYuan: t,
                maxPriceYuan: i,
                timeLimitIndex: l,
                priceLimitIndex: r,
                hasFilter: s !== a.D,
                'showFilterSelector.visible': false
            });
            this.query();
        },
        handleFilterConfirm(e) {
            var { filterSelector: l } = (0, i.g)(e);
            this.$click({
                page_el_sn: 8696569,
                extParams: {
                    time_type: l.timeLimitIndex
                }
            });
            this.s({
                showFilterSelector: t({}, l)
            });
            this._handleFilterSearch();
        },
        handleShowFilterSelector(e) {
            var { minPriceYuan: t, maxPriceYuan: i, timeLimitIndex: l, priceLimitIndex: a } = this;
            this.standardLogClick(e);
            this.s({
                showFilterSelector: {
                    visible: true,
                    minPriceYuan: t,
                    maxPriceYuan: i,
                    timeLimitIndex: l,
                    priceLimitIndex: a
                }
            });
        }
    }
});
</script>
<style>
.ek3 {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 400rpx;
    position: relative;
}
.aea,
.egv {
    background-color: #fff;
}
.aea {
    padding: 16rpx 24rpx;
}
.ek5 {
    height: 500rpx;
    position: relative;
}
.ek6 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 80rpx;
    justify-content: center;
}
.byw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5d43.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.ad1 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    width: 100%;
}
.ad1,
.ad1 .tab-item {
    align-items: center;
    display: flex;
}
.ad1 .tab-item {
    flex: 1;
    height: 80rpx;
    justify-content: center;
}
.ad1 .tab-item .j2 {
    color: #58595b;
    font-size: 28rpx;
    margin-right: 8rpx;
}
.ad1 .tab-item .j2.ad4 {
    color: var(--theme-color-green, #07c160);
}
.ad1 .tab-item .ad6 .ad7 {
    border-color: transparent;
    border-style: solid;
    border-width: 8rpx 7rpx;
}
.ad1 .tab-item .ad6 .ad7.ad8 {
    border-bottom-color: #ccc;
    border-top: none;
    margin-bottom: 4rpx;
}
.ad1 .tab-item .ad6 .ad7.ad9 {
    border-bottom-color: var(--theme-color-green, #07c160);
}
.ad1 .tab-item .ad6 .ad7.ad_ {
    border-bottom: none;
    border-top-color: #ccc;
}
.ad1 .tab-item .ad6 .ad7.ad- {
    border-top-color: var(--theme-color-green, #07c160);
}
</style>
