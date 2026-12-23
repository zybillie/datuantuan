<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <tt
                :actualCommission="actualCommission"
                :actualHelpSiteCommission="actualHelpSiteCommission"
                :actualOrderHelpSellCommission="actualOrderHelpSellCommission"
                :commissionText="'个人主页'"
                :extraCommissionAmount="extraCommissionAmount"
                :recHelpSellCommission="recHelpSellCommission"
            ></tt>
            <tu @reqNumbersList="reqNumbersList" :commissionList="commissionList" :noMoreText="noMoreText"></tu>
        </r>
    </view>
</template>

<script>
var i = require('../../../@babel/runtime/w');
var o = require('../../../c');
var s = require('../../$/a5');
var t = require('../../c');
(0, s.p)({
    pageProperties: t.aL,
    data: {
        title: '已发放佣金',
        actualCommission: '0',
        actualOrderHelpSellCommission: '0',
        actualHelpSiteCommission: '0',
        recHelpSellCommission: '0',
        commissionList: [],
        pageNo: 1,
        noMoreText: '查看更多',
        extraCommissionAmount: '0'
    },
    onLoad(i) {
        this.$query = i || {};
        this.initTotalCommissionInfo();
        this.reqNumbersList();
    },
    initTotalCommissionInfo: (0, o._)(function () {
        var that = this;
        var { collectionActivityNo: e = '' } = that.$query;
        var m = {
            activity_no: e,
            commission_type_list: Object.values(t._),
            need_commission_grouping_detail: 1
        };
        return (0, o.f)(
            (0, o.b)(
                i(
                    i({}, t.$),
                    {},
                    {
                        data: m
                    }
                )
            ),
            function (i) {
                var { totalCommission: o = {}, commissionDetailList: e = [] } = i;
                var { actualCommission: m = '0' } = o;
                var a = '0';
                var n = '0';
                var c = '0';
                var l = '0';
                e.filter((i) => '0' !== i.actualCommission).forEach(function (i) {
                    if (void 0 === i) {
                        i = {};
                    }
                    if (i.commissionType === t._.HELP_SELL) {
                        a = i.actualCommission || '0';
                    } else {
                        if (i.commissionType === t._.SITE_SELL) {
                            n = i.actualCommission || '0';
                        } else {
                            if (i.commissionType === t._.REC_SELL) {
                                c = i.actualCommission || '0';
                            }
                        }
                    }
                    if (i.commissionType === t._.CAPTAIN_SELL) {
                        l = i.actualCommission || '0';
                    }
                    if (i.commissionType === t._.FREE_HELP_SELL) {
                        a = i.actualCommission || '0';
                    }
                });
                that.setData({
                    actualCommission: m,
                    actualOrderHelpSellCommission: a,
                    actualHelpSiteCommission: n,
                    recHelpSellCommission: c,
                    extraCommissionAmount: l
                });
            }
        );
    }),
    reqNumbersList: (0, o._)(function () {
        var that = this;
        var { collectionActivityNo: e = '' } = that.$query;
        var { pageNo: m, commissionList: a = [] } = that;
        return (0, o.f)(
            (0, o.b)(
                i(
                    i({}, t.aM),
                    {},
                    {
                        data: {
                            activity_no: e,
                            page: m || 1,
                            size: 20
                        }
                    }
                )
            ),
            function (i) {
                if (i.commissionList && i.commissionList.length > 0) {
                    var o = a.concat(i.commissionList);
                    that.setData({
                        pageNo: m + 1
                    });
                    that.setData({
                        commissionList: o
                    });
                } else {
                    that.setData({
                        noMoreText: '没有更多了'
                    });
                }
            }
        );
    })
});
</script>
<style></style>
