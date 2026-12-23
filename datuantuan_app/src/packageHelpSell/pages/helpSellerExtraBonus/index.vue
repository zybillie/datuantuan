<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团长专属佣金"></el>
            <v class="gk">
                <v class="h-">
                    <v class="t">专属佣金分析</v>
                    <v @tap.native="IQ" class="dl">
                        <v>专属佣金说明</v>
                        <v class="eul"></v>
                    </v>
                </v>
                <v class="eum">
                    <v class="a-p">
                        <v class="vy">
                            <v class="dj">
                                <text class="eo">¥</text>
                                {{ totalExtCommAmtYuan }}
                            </v>
                            <v class="lj">佣金支出</v>
                        </v>
                        <v class="vy">
                            <v class="dj">
                                <text class="eo">¥</text>
                                {{ totalHelpSellAmtYuan }}
                            </v>
                            <v class="lj">已帮卖</v>
                        </v>
                        <v class="vy">
                            <v class="dj">{{ totalSetExtRateCnt }}</v>
                            <v class="lj">已设置佣金人数</v>
                        </v>
                    </v>
                </v>
                <oj @query="changeHelpData" :trackingData="trackingData"></oj>
                <v class="tab-wrap">
                    <v
                        @tap.native="handleChangeTab($event, { type: item.key })"
                        :class="'tab-item ' + (activeTab === item.key ? 'eqw' : '')"
                        :data-type="item.key"
                        v-for="(item, index) in TAB_LIST"
                        :key="index"
                    >
                        {{ item.name }}
                    </v>
                </v>
                <v class="eun" v-if="listData.length > 0 || hasMore">
                    <s @loadMore="fo" :hasMore="hasMore" :loading="isLoading" noMoreText="没有更多了" :rootMargin="200">
                        <oh showExtraRateBtn @setExtraBonus="IU" :index="index" :item="item" :maxExtraRate="maxExtraRate" v-for="(item, index) in listData" :key="index"></oh>
                    </s>
                    <v class="aya">
                        <v @tap.native="IT" class="_ awb">批量设置佣金比例</v>
                        <t></t>
                    </v>
                    <t></t>
                </v>
            </v>
            <v class="tt" v-if="!listData.length && !hasMore">
                <bw hintText="暂未找到该帮卖团长" type="search"></bw>
            </v>
            <oi @close="IR" v-if="extraBonusDescDialogVisible"></oi>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var l = require('../../c');
var i = require('../../$/j7');
var s = require('../../$/j4');
var r = {
    hasSetEle: 5214992,
    amountEle: 5214993,
    orderEle: 5214994,
    searchEle: 5214995,
    batchSetEle: 5214996,
    clearEle: 5214997,
    confirmEle: 5214998,
    cancelEle: 5214999
};
var n = 'unset';
var o = [
    {
        name: '全部',
        key: 'all'
    },
    {
        name: '已设置佣金',
        key: 'set'
    },
    {
        name: '未设置佣金',
        key: n
    }
];
(0, a.f_)({
    pageProperties: l.aJ,
    behaviors: [l.aK],
    initProperties: {
        queryHelpSellData: {
            helpActiveTab: l.aL.amountDown,
            searchValue: ''
        }
    },
    data: {
        showDeleteModal: false,
        showSetAllModal: false,
        bonusInfo: {},
        extraBonusDescDialogVisible: false,
        rateToGroupId: {},
        totalSetExtRateCnt: 0,
        totalExtCommAmtYuan: '0',
        totalHelpSellAmtYuan: '0',
        searchValue: '',
        trackingData: r,
        maxExtraRate: s.M,
        TAB_LIST: o,
        activeTab: 'all'
    },
    methods: {
        onLoad() {
            (0, i.g)().then((e) => {
                var { maxExtraRate: t } = e;
                this.s({
                    maxExtraRate: t
                });
            });
            this.loadFollowerGroup();
        },
        onShow() {
            this.s({
                bonusInfo: {}
            });
            this.initData();
            this.queryHelpSellOverviewStat();
        },
        initData: (0, a._)(function () {
            var that = this;
            that.$showLoading({
                title: '数据加载中'
            });
            var { activeTab: l } = that;
            var i = {
                onlyKeepNoRate: l === n,
                filterNoRate: 'set' === l
            };
            var s = that.getModel();
            s.reset();
            s.updateRequestParams({
                data: t(
                    {
                        helpSellOrderType: that.queryHelpSellData.helpActiveTab,
                        nicknameKeyword: that.queryHelpSellData.searchValue
                    },
                    i
                )
            });
            return (0, a.f)(that.fo().catch(a.e), function () {
                that.$hideLoading();
            });
        }),
        inputChange(t) {
            var { index: l, value: i } = (0, a.g)(t);
            if (isNaN(i)) {
                this.$showToast({
                    title: '请输入正确的数字',
                    icon: 'none'
                });
            } else {
                this.s(e({}, 'groupList[' + l + '].inputRate', i));
            }
        },
        Gw(t) {
            var { index: l, value: i } = (0, a.g)(t);
            var s = this.IP(i);
            if (s) {
                this.$showToast({
                    title: s,
                    icon: 'none'
                });
            } else {
                this.s(e({}, 'groupList[' + l + '].inputRate', i));
            }
        },
        IP(e) {
            var t;
            var { maxExtraRate: a } = this;
            if (isNaN(e)) t = '请输入正确的数字';
            else if (+e > a) {
                t = '专属佣金比例最多为' + a + '%';
            } else {
                var l = String(e || '');
                var i = l.indexOf('.');
                var s = '';
                if (i >= 0) {
                    s = l.slice(i + 1);
                }
                if (s.length > 2) {
                    t = '小数点后最多输入两位';
                }
            }
            return t;
        },
        queryHelpSellOverviewStat: (0, a._)(function () {
            var that = this;
            return (0, a.f)(that.$baseRequest(t({}, l.aM)).catch(a.e), function (t) {
                var { result: l = {} } = t;
                var { totalSetExtRateCnt: i = 0, totalExtCommAmt: s = 0, totalHelpSellAmt: r = 0 } = l;
                that.s({
                    totalSetExtRateCnt: i,
                    totalExtCommAmtYuan: a.N.price(s, 100),
                    totalHelpSellAmtYuan: a.N.price(r, 100)
                });
            });
        }),
        changeHelpData(e) {
            var { setParams: a } = e.detail;
            this.queryHelpSellData = t(t({}, this.queryHelpSellData), a);
            this.s({
                searchValue: this.queryHelpSellData.searchValue || ''
            });
            this.initData();
        },
        IQ() {
            this.s({
                extraBonusDescDialogVisible: true
            });
        },
        IR() {
            this.s({
                extraBonusDescDialogVisible: false
            });
        },
        IS() {
            this.$click({
                page_el_sn: r.hasSetEle
            });
            (0, a.O)({
                url: a.L.setBonusList,
                params: {}
            });
        },
        handleChangeTab(e) {
            var { type: t } = (0, a.g)(e);
            if (t !== this.activeTab) {
                this.s({
                    activeTab: t
                });
                this.initData();
            }
        },
        IT() {
            (0, a.O)({
                url: a.L.setBonusList
            });
        },
        IU(t) {
            var { index: l, rate: i, item: s } = (0, a.g)(t);
            var { bonusInfo: r } = this;
            r[s.userNo] = {
                extraSupplyRate: Math.round(1000 * parseFloat(i))
            };
            this.s(e(e({}, 'listData[' + l + '].extraRate', i), 'bonusInfo', r));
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
.gk .h- {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 98rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 32rpx;
}
.gk .h- .t {
    color: #151516;
    font-size: 32rpx;
}
.gk .h- .dl {
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
}
.gk .h- .dl .eul {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/db77.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.gk .eum {
    background-color: #fff;
    margin-bottom: 24rpx;
    overflow: hidden;
}
.gk .eum .a-p,
.gk .eum .a-p .vy {
    align-items: center;
    display: flex;
}
.gk .eum .a-p .vy {
    flex-direction: column;
    height: 150rpx;
    justify-content: center;
    position: relative;
    width: 250rpx;
}
.gk .eum .a-p .vy .dj {
    color: #ff6722;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.gk .eum .a-p .vy .dj .eo {
    font-size: 30rpx;
}
.gk .eum .a-p .vy .lj {
    color: #58595b;
    font-size: 26rpx;
    line-height: 28rpx;
    padding-top: 8rpx;
}
.gk .tab-wrap {
    align-items: center;
    background: #fff;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.gk .tab-wrap .tab-item {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 218rpx;
}
.gk .tab-wrap .tab-item.eqw {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.gk .eun {
    padding-bottom: 138rpx;
}
.gk .aya {
    background-color: #fff;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 999;
}
.gk ._ {
    background: #fff;
    border: 2rpx solid #07c160;
    color: #07c160;
}
.gk .awb {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
</style>
