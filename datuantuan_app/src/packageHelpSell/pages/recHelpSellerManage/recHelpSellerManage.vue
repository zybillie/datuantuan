<template>
    <view>
        <r style="display: contents">
            <el usePlace title="佣金明细"></el>
            <v class="eu7">
                <v class="bun">
                    <v class="tab-wrap">
                        <v
                            @tap.native="handleChangeTab($event, { tracking: item.tracking, type: item.type })"
                            :class="'tab-item ' + (tabType === item.type ? 'a0l' : '')"
                            :data-tracking="item.tracking"
                            :data-type="item.type"
                            v-for="(item, index) in TAb_LIST"
                            :key="index"
                        >
                            {{ item.name }}
                        </v>
                    </v>
                    <v class="cvf">
                        <v class="dl">{{ TYPE_CONTENT[tabType].title }}</v>
                        <a @tap.native="Ko" src="/static/packageHelpSell/pages/recHelpSellerManage/wx/78cd.png" vClass="e0d" :webp="false"></a>
                    </v>
                    <v class="gr">{{ TYPE_CONTENT[tabType].content }}</v>
                    <v class="dt" v-if="tabType === AMOUNT_TYPE.HELP_SELL">
                        <v class="bz6">
                            <v class="g5">
                                <text>¥</text>
                                {{ helpSellCommIn }}
                            </v>
                            <v class="kn">帮卖佣金</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">{{ helpSellOrderAmount }}</v>
                            <v class="kn">帮卖金额</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">{{ orderCnt }}</v>
                            <v class="kn">帮卖订单数(单)</v>
                        </v>
                    </v>
                    <v class="dt" v-else-if="tabType === AMOUNT_TYPE.RECOMMEND">
                        <v class="bz6">
                            <v class="g5">
                                <text>¥</text>
                                {{ recHelpSellCommIn }}
                            </v>
                            <v class="kn">累计获得佣金</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">{{ recHelpSellCommRate }}%</v>
                            <v class="kn">推荐佣金比例</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">{{ recHelpSellTotCnt }}</v>
                            <v class="kn">累计推荐人次</v>
                        </v>
                    </v>
                    <v class="dt" v-else-if="tabType === AMOUNT_TYPE.EXCLUSIVE">
                        <v class="bz6">
                            <v class="g5">
                                <text>¥</text>
                                {{ extSupplyCommIn }}
                            </v>
                            <v class="kn">专属佣金</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">{{ extSupplyRate }}%</v>
                            <v class="kn">专属佣金比例</v>
                        </v>
                    </v>
                </v>
                <block v-if="tabType === AMOUNT_TYPE.RECOMMEND">
                    <v @tap.native="Iz" class="e0e">
                        <a src="wx/42cc" vClass="e0f" :webp="false"></a>
                        <v class="e0g">
                            <v class="e0h">
                                分渠道推广数据
                                <v class="ly" v-if="freqShowStore[FREQUENCY_SHOW_KEY.helpSellChannelDataTip]"></v>
                            </v>
                            <v class="e0i">查看不同渠道下分享我的推广主页的数据情况</v>
                        </v>
                        <a src="wx/0d42" vClass="e0j" :webp="false"></a>
                    </v>
                    <v class="t">
                        <v class="dd">
                            推荐的帮卖团长
                            <text class="e0k">(数据每天更新1次)</text>
                        </v>
                    </v>
                    <v class="aea">
                        <cq
                            backStyle="background-color: rgba(0,0,0,0.03);"
                            @onSearch="handleSearch"
                            customClass="no-margin-search"
                            placeholder="搜索帮卖团长昵称（仅支持精确搜索）"
                            placeholderStyle="color: #9C9C9C"
                            :searchValue="searchValue"
                        ></cq>
                    </v>
                    <v class="z">
                        <v :class="'cl5 ' + (isCommDesc ? 'e0p' : '')">
                            <v @tap.native="Kn" class="di8">累计推荐佣金从高到低</v>
                            <a src="wx/6d2f" vClass="c9k" :webp="false" v-if="isCommDesc"></a>
                        </v>
                        <v :class="'cl5 ' + (filterCondition ? 'e0p' : '')">
                            <v @tap.native="Km" class="di8">只看累计推荐佣金＞0</v>
                            <a src="wx/6d2f" vClass="c9k" :webp="false" v-if="filterCondition"></a>
                        </v>
                    </v>
                    <v class="eu-" v-if="listData.length > 0 || hasMore">
                        <s @loadMore="Ja" :hasMore="hasMore" :loading="isLoading" noMoreText="没有更多了" :rootMargin="200">
                            <v @tap.native="Kp($event, { index })" :data-index="index" v-for="(item, index) in listData" :key="index">
                                <oo :index="index" :item="item"></oo>
                            </v>
                        </s>
                    </v>
                </block>
                <v class="e0l" v-else-if="tabType === AMOUNT_TYPE.HELP_SELL">
                    <s
                        @loadMore="fo"
                        :hasMore="helpSellInfo.hasMore"
                        :loadMoreError="helpSellInfo.loadMoreError"
                        :loading="helpSellInfo.isLoading"
                        noMoreText="没有更多了"
                        :rootMargin="200"
                    >
                        <v class="ac1" v-for="(item, index) in helpSellInfo.list" :key="index">
                            <v class="gh">
                                <j externalClass="h" :src="item.avatar"></j>
                            </v>

                            <v class="dy">
                                <v class="j">
                                    <v class="e0n">{{ ownSellRecord.nickname }}</v>
                                    <v class="lj" v-if="!item.isHelpSell">无帮卖关系</v>
                                </v>
                                <v class="e0b">
                                    <v class="eoh">
                                        帮卖佣金
                                        <text class="ll">￥{{ item.helpSellCommYuan }}</text>
                                    </v>
                                    <v class="eoh">帮卖金额 ¥{{ item.helpSellAmtYuan }}</v>
                                    <v class="eoh">帮卖订单数 {{ item.helpSellCnt }}</v>
                                </v>
                            </v>
                        </v>
                    </s>
                </v>
            </v>
            <v class="tt" v-if="tabType === AMOUNT_TYPE.RECOMMEND && !listData.length && !hasMore && !isLoading">
                <bw hintText="暂无满足条件的团长"></bw>
            </v>
            <c @close="Ko" closeType="inner" v-if="showIntroModal">
                <v class="e0o">
                    <v class="dac">{{ TYPE_CONTENT[tabType].modalContent }}</v>
                    <v @tap.native="Ko" class="btn">知道了</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var l = require('../../../c');
var a = require('../../c');
var i = [
    {
        type: a.b2.HELP_SELL,
        name: '帮卖佣金',
        tracking: 5214135
    },
    {
        type: a.b2.RECOMMEND,
        name: '推荐佣金',
        tracking: 5214140
    },
    {
        type: a.b2.EXCLUSIVE,
        name: '专属佣金',
        tracking: 5214141
    }
];
var s = t(
    t(
        t({}, a.b2.HELP_SELL, {
            title: '给供货团长帮卖获得的佣金',
            content: '帮卖佣金=用户实付金额 × 帮卖佣金比例',
            modalContent: '以2%帮卖佣金举例：您为供货团长每帮卖1000元可获得：1000*2%=20元的帮卖佣金；'
        }),
        a.b2.RECOMMEND,
        {
            title: '推荐团长给供货团长赚到的佣金',
            content: '推荐佣金=推荐团长帮卖金额 × 推荐佣金比例',
            modalContent: '以2%推荐佣金举例，您为供货团长A推荐帮卖团长B，B每为A帮卖1000元您可获得：1000*2%=20元的推荐佣金；'
        }
    ),
    a.b2.EXCLUSIVE,
    {
        title: '供货团长设置的专属佣金，仅固定佣金帮卖团生效',
        content: '专属佣金=用户实付金额 × 专属佣金比例',
        modalContent: '以2%专属佣金举例：您为供货团长每帮卖1000元可获得：1000*2%=20元的额外专属佣金；'
    }
);
function r(t) {
    return e(
        e({}, t),
        {},
        {
            helpSellCommYuan: l.N.price(t.helpSellComm, 100),
            helpSellAmtYuan: l.N.price(t.helpSellAmt, 100)
        }
    );
}
class o extends l.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/rec_help_sell/help_sell/comm/supply_page',
                    $c: true,
                    $s: true
                },
                t
            ),
            pageNumberKey: 'pageNumber',
            pageSizeKey: 'pageSize',
            pageSize: 10,
            key: 'avatar',
            name: 'RecHelpSellModel'
        });
    }
    setHasMore(e) {
        this.hasMore = !!e.list.length;
    }
    formatList(e) {
        var { list: t } = e || {};
        return (t || []).map(r);
    }
}
class n extends l.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(e({}, a.bB), t),
            name: 'RecHelpSellListModel',
            key: 'userNo',
            pageNumberKey: 'pageNumber',
            pageSizeKey: 'pageSize',
            pageSize: 10
        });
    }
    formatList(e) {
        return e.recommendList || [];
    }
}
(0, l.f_)({
    pageProperties: a.bC,
    behaviors: [l.cj],
    initProperties: {
        pending: false,
        page: 1,
        helpSellModel: null,
        recHelpSellListModel: null
    },
    data: {
        listData: [],
        helpSellInfo: {
            list: [],
            hasMore: true,
            isLoading: false,
            loadMoreError: false
        },
        freqShowStore: {
            helpSellChannelDataTip: false
        },
        FREQUENCY_SHOW_KEY: {
            helpSellChannelDataTip: 'helpSellChannelDataTip'
        },
        hasMore: false,
        isLoading: true,
        searchValue: '',
        showIntroModal: false,
        tabType: a.b2.HELP_SELL,
        AMOUNT_TYPE: a.b2,
        TAb_LIST: i,
        TYPE_CONTENT: s,
        extSupplyCommIn: '0',
        recHelpSellCommIn: '0',
        helpSellCommIn: '0',
        helpSellOrderAmount: '0',
        orderCnt: '0',
        extSupplyRate: '-',
        recHelpSellCommRate: '-',
        recHelpSellTotCnt: '-',
        filterCondition: false,
        isCommDesc: false
    },
    methods: {
        onSign() {
            var { amount_type: e } = this.$query;
            this.s({
                tabType: e
            });
            this.Kk();
            this.JP();
            this.checkFrequencyShow();
        },
        Kk: (0, l._)(function () {
            var that = this;
            var { searchValue: t, filterCondition: a, isCommDesc: i } = that;
            that.$showLoading();
            var s = that.Kl();
            s.reset();
            s.updateRequestParams({
                data: {
                    keyword: t,
                    filterCondition: a ? 0 : null,
                    isCommDesc: i ? 1 : 0
                }
            });
            return (0, l.f)(that.Ja().catch(l.e), function () {
                that.$hideLoading();
            });
        }),
        getHelpSellModel() {
            this.helpSellModel || (this.helpSellModel = new o());
            return this.helpSellModel;
        },
        fo() {
            this.s({
                'helpSellInfo.isLoading': true,
                'helpSellInfo.loadMoreError': false
            });
            return this.getHelpSellModel()
                .getNextPage()
                .then((e) => {
                    var { hasMore: t = false, abort: l, list: a, isFirstPage: i } = e;
                    l ||
                        this.s({
                            helpSellInfo: {
                                list: i ? a : this.helpSellInfo.list.concat(a),
                                hasMore: t,
                                isLoading: false
                            }
                        });
                })
                .catch(() => {
                    this.s({
                        'helpSellInfo.hasMore': false,
                        'helpSellInfo.isLoading': false,
                        'helpSellInfo.loadMoreError': true
                    });
                });
        },
        Kl() {
            this.recHelpSellListModel || (this.recHelpSellListModel = new n());
            return this.recHelpSellListModel;
        },
        Ja() {
            var e = this.Kl();
            this.s({
                isLoading: true
            });
            return e
                .getNextPage()
                .then((e) => {
                    var { list: t = [], isFirstPage: l, abort: a, hasMore: i } = e;
                    a ||
                        this.s({
                            isLoading: false,
                            listData: (l ? [] : this.listData).concat(t),
                            hasMore: i
                        });
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        },
        handleSearch(e) {
            var { value: t } = e.detail || {};
            this.s({
                searchValue: t
            });
            this.Kk();
        },
        Km() {
            this.s({
                filterCondition: !this.filterCondition
            });
            this.Kk();
        },
        Kn() {
            this.s({
                isCommDesc: !this.isCommDesc
            });
            this.Kk();
        },
        Ko() {
            this.s({
                showIntroModal: !this.showIntroModal
            });
        },
        JP: (0, l._)(function () {
            var that = this;
            return (0, l.f)(that.$baseRequest(a.b5).catch(l.e), function (t) {
                if (t && t.result) {
                    var l = (0, a.b4)(t.result);
                    that.s(l);
                }
            });
        }),
        handleChangeTab(e) {
            var { type: t, tracking: a } = (0, l.g)(e);
            if (this.tabType !== t) {
                this.$click({
                    page_el_sn: a
                });
                this.s({
                    tabType: t
                });
            }
        },
        Kp(e) {
            var { index: t } = (0, l.g)(e);
            var { nickname: a, userNo: i } = this.listData[t];
            (0, l.O)({
                url: l.L.recHelpSellerCommissionDetail,
                params: {
                    nick_name: a,
                    user_no: i
                }
            });
        },
        Iz() {
            this.hideFrequencyShow('helpSellChannelDataTip');
            (0, l.O)({
                url: l.L.helpSellChannelData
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
.eu7 .bun {
    background: #fff;
}
.eu7 .bun .tab-wrap {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.eu7 .bun .tab-wrap .tab-item {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    width: 250rpx;
}
.eu7 .bun .tab-wrap .tab-item.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.eu7 .bun .tab-wrap .tab-item.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: -2rpx;
    content: '';
    height: 4rpx;
    left: 60rpx;
    position: absolute;
    width: 130rpx;
}
.eu7 .bun .cvf {
    align-items: center;
    display: flex;
    margin-top: 28rpx;
    padding-left: 32rpx;
}
.eu7 .bun .cvf .dl {
    color: #151516;
    font-size: 28rpx;
}
.eu7 .bun .cvf .e0d {
    height: 28rpx;
    margin-left: 4rpx;
    width: 28rpx;
}
.eu7 .bun .gr {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 12rpx;
    padding-left: 32rpx;
}
.eu7 .bun .dt {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    margin-top: 28rpx;
}
.eu7 .bun .dt .bz6 {
    flex-grow: 1;
    padding: 32rpx 0 36rpx;
    text-align: center;
}
.eu7 .bun .dt .bz6 .g5 {
    color: #151516;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 36rpx;
}
.eu7 .bun .dt .bz6 .g5 text {
    font-size: 24rpx;
}
.eu7 .bun .dt .bz6 .kn {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 20rpx;
}
.eu7 .e0e {
    align-items: center;
    background: #fff;
    display: flex;
    height: 140rpx;
    margin-top: 24rpx;
    padding: 0 32rpx;
    width: 100%;
}
.eu7 .e0e .e0f {
    height: 56rpx;
    width: 56rpx;
}
.eu7 .e0e .e0g {
    flex-grow: 1;
    margin-left: 24rpx;
}
.eu7 .e0e .e0g .e0h {
    color: #151516;
    display: inline-block;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    position: relative;
}
.eu7 .e0e .e0g .e0h .ly {
    background: #fa5151;
    border-radius: 50%;
    height: 20rpx;
    position: absolute;
    right: -20rpx;
    top: -10rpx;
    width: 20rpx;
}
.eu7 .e0e .e0g .e0i {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.eu7 .e0e .e0j {
    height: 48rpx;
    width: 24rpx;
}
.eu7 .t {
    align-items: center;
    background: #fff;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 112rpx;
    margin-top: 24rpx;
    padding: 0 32rpx;
}
.eu7 .t .dd {
    align-items: baseline;
    display: flex;
}
.eu7 .t .dd .e0k {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    height: 24rpx;
    line-height: 24rpx;
    margin-left: 16rpx;
}
.eu7 .e0l,
.eu7 .eu- {
    padding-bottom: 120rpx;
}
.eu7 .e0l {
    margin-top: 24rpx;
}
.ac1 {
    background-color: #fff;
    display: flex;
    padding: 32rpx;
}
.ac1 .gh {
    height: 76rpx;
    width: 76rpx;
}
.ac1 .gh .h {
    border-radius: 8rpx;
    height: 100%;
    width: 100%;
}
.ac1 .dy {
    flex: 1;
    margin-left: 20rpx;
    width: 100rpx;
}
.ac1 .j {
    align-items: center;
    display: flex;
}
.ac1 .j .e0n {
    font-size: 30rpx;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ac1 .j .lj {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
    padding: 4rpx 8rpx;
}
.ac1 .e0b {
    display: flex;
    flex-wrap: wrap;
}
.ac1 .eoh {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-right: 16rpx;
    margin-top: 16rpx;
}
.ac1 .eoh .ll {
    color: #ff6722;
}
.aea {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: center;
    padding-bottom: 24rpx;
    padding-top: 24rpx;
    width: 100%;
}
.e0o {
    background: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    padding: 68rpx 40rpx 40rpx;
    width: 580rpx;
}
.e0o .dac {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
}
.e0o .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 44rpx;
    width: 500rpx;
}
.tt {
    background: #fff;
}
.z {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding-bottom: 20rpx;
    padding-left: 30rpx;
    padding-right: 30rpx;
}
.z .cl5 {
    position: relative;
}
.z .cl5 .di8 {
    border: 2rpx solid rgba(0, 0, 0, 0.08);
    border-radius: 8rpx;
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    width: 334rpx;
}
.z .cl5.e0p .di8 {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.z .cl5.e0p .c9k {
    height: 32rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 32rpx;
}
</style>
