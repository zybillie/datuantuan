<template>
    <view>
        <r style="display: contents">
            <el usePlace title="帮卖佣金发放情况"></el>
            <v class="cmf">帮卖团长佣金到账有10分钟左右延迟，请耐心等待</v>
            <v class="gi0">
                <tt
                    showLookdetail
                    :actualCommission="actualCommission"
                    :actualHelpSiteCommission="actualHelpSiteCommission"
                    :actualOrderHelpSellCommission="actualOrderHelpSellCommission"
                    @navToDelivered="navToDelivered"
                    :commissionText="'已发放佣金'"
                    :extraCommissionAmount="extraCommissionAmount"
                    :recHelpSellCommission="recHelpSellCommission"
                    :showCommisssionDetail="false"
                ></tt>
                <v class="gi1">
                    <v class="gey">
                        <text class="gez">待发放佣金</text>
                        <text class="ge0">
                            ￥
                            <text>{{ preCommissionAmount }}</text>
                        </text>
                    </v>
                    <tu @reqNumbersList="loadMoreNumbers" :commissionList="preOutList" :noMoreText="noMoreText"></tu>
                    <v class="gi2">
                        <v class="gi3 gi4">
                            <v class="content-body-amount-title">帮卖佣金</v>
                            <v class="gi5">￥{{ helpSellCommission }}</v>
                        </v>
                        <v class="gi3">
                            <v class="content-body-amount-title">自提点佣金</v>
                            <v class="gi5">￥{{ helpSitCommission }}</v>
                        </v>
                        <v class="gi3">
                            <v class="content-body-amount-title">推荐佣金</v>
                            <v class="gi5">￥{{ recPreCommission }}</v>
                        </v>
                        <v class="gi3">
                            <v class="content-body-amount-title">团长专属佣金</v>
                            <v class="gi5">￥{{ extraCommission }}</v>
                        </v>
                    </v>
                    <v class="gi6">
                        <v class="gi7">共{{ preCommissionUidCnt }}人，</v>
                        <v class="gi7">共计</v>
                        <v class="gi8">￥{{ preCommissionAmount }}</v>
                    </v>
                </v>
                <v class="gi9" v-if="preCommissionAmount && preCommissionAmount !== '0'">
                    <v class="gi_">
                        <v class="gi-">
                            <v class="gja">共计:</v>
                            <v class="gja gjb">￥</v>
                            <v class="gjc">{{ preCommissionAmount }}</v>
                        </v>
                        <v @tap.native="submitCommission" class="gjd">确认发放</v>
                    </v>
                    <t></t>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var i = require('../../../@babel/runtime/w');
var t = require('../../../c');
var e = require('../../$/a5');
var s = require('../../c');
require('../../../n/bh/a');
(0, e.p)({
    pageProperties: s.Z,
    data: {
        preOutList: [],
        pageNo: 1,
        noMoreText: '加载更多',
        isAllCommission: false,
        preCommissionAmount: 0,
        helpSellCommission: 0,
        helpSitCommission: 0,
        recPreCommission: 0,
        extraCommission: 0,
        extractArr: [],
        extractMoney: 0,
        userNoList: [],
        actualOrderHelpSellCommission: 0,
        actualHelpSiteCommission: 0,
        recHelpSellCommission: 0,
        extraCommissionAmount: 0,
        actualCommission: 0
    },
    onLoad: function () {
        this.loadData();
        this.reqNumbersList();
    },
    loadData: (0, t._)(function () {
        var that = this;
        var { collectionActivityNo: o } = that.$query;
        return (0, t.f)(
            that.$baseRequest(
                i(
                    i({}, s.$),
                    {},
                    {
                        data: {
                            activity_no: o,
                            need_commission_grouping_detail: 1,
                            commission_type_list: Object.values(s._)
                        }
                    }
                )
            ),
            function (i) {
                i = i || {};
                var { commissionDetailList: t = [], totalCommission: o = {} } = i || {};
                var { actualCommission: a = '0' } = o;
                var m = {
                    preCommissionAmount: o.preCommissionAmount || 0,
                    preCommissionUidCnt: o.preCommissionUidCnt || 0,
                    helpSellCommission: 0,
                    helpSiteCommission: 0,
                    recPreCommission: 0,
                    extraCommission: 0,
                    actualOrderHelpSellCommission: 0,
                    actualHelpSiteCommission: 0,
                    recHelpSellCommission: 0,
                    extraCommissionAmount: 0,
                    actualCommission: a
                };
                t.filter((i) => '0' !== i.preCommissionAmount || '0' !== i.actualCommission).forEach((i) => {
                    if (i.commissionType === s._.HELP_SELL) {
                        m.helpSellCommission = i.preCommissionAmount || 0;
                        m.actualOrderHelpSellCommission = i.actualCommission || 0;
                    }
                    if (i.commissionType === s._.SITE_SELL) {
                        m.helpSitCommission = i.preCommissionAmount || 0;
                        m.actualHelpSiteCommission = i.actualCommission || 0;
                    }
                    if (i.commissionType === s._.REC_SELL) {
                        m.recPreCommission = i.preCommissionAmount || 0;
                        m.recHelpSellCommission = i.actualCommission || 0;
                    }
                    if (i.commissionType === s._.CAPTAIN_SELL) {
                        m.extraCommission = i.preCommissionAmount || 0;
                        m.extraCommissionAmount = i.actualCommission || 0;
                    }
                    if (i.commissionType === s._.FREE_HELP_SELL) {
                        m.helpSellCommission = i.preCommissionAmount || 0;
                        m.actualOrderHelpSellCommission = i.actualCommission || 0;
                    }
                });
                that.setData(m);
            }
        );
    }),
    toggleSelectAll(i) {
        var { isAllCommission: t } = this;
        var { preOutList: e } = this;
        t = !t;
        this.setData({
            isAllCommission: t
        });
        e.forEach((i) => {
            i.selected = t;
        });
        this.setData({
            preOutList: e
        });
        this.extractCountChange();
    },
    setUserNoDate() {
        var i = {};
        var { preOutList: t } = this;
        t.forEach((t) => {
            i[t.userNo] = false;
        });
        this.setData({
            selectedMember: i
        });
    },
    extractCountChange() {
        var { preOutList: i } = this;
        var t = i.filter((i) => i.selected) || [];
        var e = t.reduce((i, t) => i + Number(t.totalCommission || 0), 0);
        if (t.length === i.length && 0 !== i.length) {
            this.setData({
                isAllCommission: true
            });
        } else {
            this.setData({
                isAllCommission: false
            });
        }
        this.setData({
            extractArr: t
        });
        e = Number(e).toFixed(2);
        this.setData({
            extractMoney: e
        });
    },
    loadMoreNumbers() {
        if ('没有更多了' !== this.noMoreText) {
            this.reqNumbersList();
        }
    },
    reqNumbersList: (0, t._)(function () {
        var that = this;
        var { collectionActivityNo: o } = that.$query;
        var { pageNo: a } = that;
        return (0, t.f)(
            (0, t.b)(
                i(
                    i({}, s.a0),
                    {},
                    {
                        data: {
                            activity_no: o,
                            page: a || 1,
                            size: 20
                        },
                        convertToCamel: true
                    }
                )
            ),
            function (i) {
                i.preOutList.forEach((i) => {
                    i.selected = false;
                });
                if (i.preOutList && i.preOutList.length) {
                    that.setData({
                        pageNo: a + 1
                    }),
                        that.concatMoreData(i.preOutList || []);
                } else {
                    that.setData({
                        noMoreText: '没有更多了'
                    });
                }
            }
        );
    }),
    concatMoreData(i) {
        var t;
        var { preOutList: e } = this;
        t = e.concat(i);
        this.setData({
            preOutList: t
        });
    },
    submitCommission: (0, t._)(function () {
        (0, t.y)({
            page_el_sn: 4598493
        });
        var { collectionActivityNo: e } = this.$query;
        return (0, t.f)(
            (0, t.b)(
                i(
                    i({}, s.a1),
                    {},
                    {
                        data: {
                            activity_no: e,
                            is_all_commission: true
                        }
                    }
                )
            ),
            function (i) {
                var { success: e = false, errorMsg: s } = i || {};
                e
                    ? ((0, t.h)({
                          title: '发放成功!'
                      }),
                      setTimeout(() => {
                          (0, t.dy)();
                      }, 1000))
                    : (0, t.h)({
                          title: s || '提交失败，请稍后重试'
                      });
            }
        );
    }),
    handleToggleMention(i) {
        var { preOutList: e } = this;
        var { index: s } = (0, t.g)(i);
        e[s].selected = !e[s].selected;
        this.setData({
            preOutList: e
        });
        this.extractCountChange();
    },
    navToCommissionToBePay() {
        (0, t.O)({
            url: t.L.commissionManager
        });
    },
    navToDelivered() {
        (0, t.O)({
            url: t.L.hadDeliveredCommission,
            params: {
                collectionActivityNo: this.$query.collectionActivityNo
            }
        });
    }
});
</script>
<style>
.cmf {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    padding: 18rpx 32rpx;
}
.gi0 {
    padding-bottom: 138rpx;
}
.gi0 .gi1 {
    background: #fff;
    margin-top: 24rpx;
}
.gi0 .gi1 .gey {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    padding-left: 32rpx;
}
.gi0 .gi1 .gey .gez {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 42rpx;
}
.gi0 .gi1 .gey .ge0 {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 42rpx;
    margin-left: 16rpx;
}
.gi0 .gi1 .gey .ge0 text {
    font-size: 40rpx;
}
.gi0 .gi1 .gi2 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.gi0 .gi1 .gi2 .gi3 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 32rpx;
}
.gi0 .gi1 .gi2 .gi3.gi4 {
    margin-top: 0;
}
.gi0 .gi1 .gi2 .gi3 v,
.gi0 .gi1 .gi2 .gi3 view {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
}
.gi0 .gi1 .gi2 .gi3 .gi5 {
    color: #151516;
}
.gi0 .gi1 .gi6 {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    padding: 32rpx 32rpx 36rpx;
}
.gi0 .gi1 .gi6 .gi7 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
}
.gi0 .gi1 .gi6 .gi8 {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 28rpx;
    font-weight: 400;
}
.gi0 .gi9 {
    background: #fff;
    bottom: 0;
    position: fixed;
    width: 100%;
}
.gi0 .gi9 .gi_ {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.gi0 .gi9 .gi- {
    align-items: flex-end;
    display: flex;
}
.gi0 .gi9 .gi- .gja {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
    margin-bottom: 4rpx;
    margin-right: 4rpx;
}
.gi0 .gi9 .gi- .gjb {
    color: #ff6722;
}
.gi0 .gi9 .gi- .gjc {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 44rpx;
    font-weight: 500;
    line-height: 44rpx;
}
.gi0 .gi9 .gjd {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 34rpx;
    padding: 28rpx 48rpx;
}
</style>
