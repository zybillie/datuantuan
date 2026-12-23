<template>
    <view>
        <v class="hql">
            <v class="hqm">
                <block v-if="totalCount || searchValue">
                    <v class="bun">
                        <v class="awl">
                            <v class="di5">抽奖概况</v>
                            <v class="hqn">
                                <text>{{ totalCount }}</text>
                                人已中奖
                            </v>
                        </v>
                    </v>
                    <v class="hqp" v-if="fillCount">
                        <v class="hqq">{{ fillCount }}人抽中实物奖品未填写物流信息，未生成订单</v>
                        <v @tap.native="goToDetail" class="hqr">查看详情</v>
                    </v>
                    <cq
                        backStyle="background-color: rgba(0,0,0,0.03);"
                        @onSearch="handleSearch"
                        externalClass="c8i"
                        placeholder="搜索兑换码/中奖序号"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="searchValue"
                    ></cq>
                </block>
                <block v-if="winRecordList.length">
                    <v class="gnu">
                        <v class="ctl" v-for="(item, index) in winRecordList" :key="index">
                            <v class="d5p">
                                <v class="bvn hmd">{{ item.serialNo }}</v>
                                <j externalClass="h" :src="item.avatar"></j>
                                <v class="bvn j2">{{ ownSellRecord.nickname }}</v>
                                <v class="bvn d1">{{ item.createdTime }}</v>
                            </v>

                            <v class="cml">
                                <block v-if="item.prizeType === PRIZE_TYPE.self">
                                    <v :class="'age ' + (item.statusName ? 'hqs' : '')">
                                        <text>{{ item.customPrizeName }}</text>
                                        <v class="hkm" v-if="item.statusName">{{ item.statusName }}</v>
                                    </v>
                                    <v class="bvn bal">兑换码：{{ item.redeemCode }}</v>
                                </block>
                                <v class="age" v-else-if="item.prizeType === PRIZE_TYPE.goods">
                                    <text>{{ item.goodsPrizeName }}</text>
                                </v>
                                <v class="age" v-else-if="item.prizeType === PRIZE_TYPE.full">
                                    <text>满{{ item.minAmountYuan }}减{{ item.discountAmountYuan }}(满减券)</text>
                                    <v class="hkm" v-if="item.statusName">{{ item.statusName }}</v>
                                </v>
                                <v class="age" v-else>
                                    <text>{{ item.discountAmountYuan }}元(无门槛券)</text>
                                    <v class="hkm" v-if="item.statusName">{{ item.statusName }}</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="ag5" class="c8n" v-if="hasMore">
                        <v class="bvn c8o">查看更多</v>
                        <a src="/static/packageCreate/pages/luckyWheel/i/wx/045e.png" vClass="dv7"></a>
                    </v>
                </block>
                <v class="tt" v-else>
                    <bw content="请输入正确的兑换码或中奖序号(如“X782392”或“10”)" title="暂无搜索结果" type="search" v-if="searchValue"></bw>
                    <bw hintText="暂无中奖记录" type="order" v-else></bw>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import bw from '../../../../e/b4/f/c';
import cq from '../../../../e/dq/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var a = require('../../../c');
(0, t.p)({
    p: {
        collectionActivityNo: [0, ''],
        wheelId: [0, '']
    },
    d: {
        PRIZE_TYPE: a.d7,
        WHEEL_STATUS: a.dd,
        searchValue: '',
        totalCount: 0,
        fillCount: 0,
        winRecordList: [],
        hasMore: true
    },
    lifetimes: {
        attached: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.resetData(), function () {
                var { fillCount: t } = that;
                if (t) {
                    that.$impr({
                        page_el_sn: 4903951
                    });
                }
            });
        })
    },
    m: {
        resetData: (0, t._)(function () {
            var that = this;
            that.pageNumber = 1;
            that.loading = false;
            return (0, t.a8)(that.ag5());
        }),
        handleSearch(e) {
            this.$click({
                page_el_sn: a.d6.search
            });
            var { value: r } = (0, t.g)(e);
            this.s({
                searchValue: r
            });
            this.resetData();
        },
        ag5: (0, t._)(function () {
            var that = this;
            var { wheelId: i, searchValue: o } = that;
            if (!that.loading) {
                that.loading = true;
                var n = that.pageNumber;
                return (0, t.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.dn),
                                {},
                                {
                                    data: {
                                        wheel_id: i,
                                        page: n,
                                        size: 10,
                                        search_keyword: o || ''
                                    }
                                }
                            )
                        )
                        .catch(t.e),
                    function (i) {
                        if (i && i.result) {
                            var { totalCount: o, records: s, serverTime: l, needExpressGoodsPrizeCount: u } = i.result || {};
                            var [d, c] = [false, false];
                            var m = (s || []).map((r) => {
                                var { prizeType: i, couponPrize: o, customPrize: n, goodsPrize: s, createdAt: u, userInfo: m = {}, serialNo: h } = r;
                                var p = e(
                                    {
                                        prizeType: i,
                                        createdTime: t.N.timeSpan(u / 1000, l / 1000) + '前',
                                        serialNo: h
                                    },
                                    m
                                );
                                if (o) {
                                    var { minAmount: f, discountAmount: v, prizeStatus: g } = o;
                                    if (g !== a.dm.normal) {
                                        p.statusName = g === a.dm.overTime ? '已过期' : '已使用';
                                    }
                                    p = e(
                                        e({}, p),
                                        {},
                                        {
                                            minAmountYuan: t.N.price(f, 100),
                                            discountAmountYuan: t.N.price(v, 100)
                                        }
                                    );
                                }
                                if (n) {
                                    d = true;
                                    var { customPrizeName: _, redeemWxId: z, redeemCode: N, prizeStatus: w } = n;
                                    if (w !== a.dm.normal) {
                                        p.statusName = w === a.dm.overTime ? '已过期' : '已核销';
                                    }
                                    p = e(
                                        e({}, p),
                                        {},
                                        {
                                            customPrizeName: _,
                                            redeemWxId: z,
                                            redeemCode: N
                                        }
                                    );
                                }
                                if (s) {
                                    c = true;
                                    p = e(e({}, p), s);
                                }
                                return p;
                            });
                            var { winRecordList: h = [], fillCount: p } = that;
                            h = 1 === n ? m : h.concat(m);
                            p = 1 === n ? u : p;
                            that.s({
                                fillCount: p,
                                totalCount: o,
                                winRecordList: h,
                                hasMore: m.length && h.length < o
                            });
                            that.pageNumber = n + 1;
                            that.t('prizeRecordLoad', {
                                hasCustomPrize: d,
                                hasGoodsPrize: c
                            });
                        }
                        that.loading = false;
                    }
                );
            }
        }),
        goToDetail() {
            var { wheelId: e, fillCount: a, collectionActivityNo: r } = this;
            (0, t.O)({
                url: t.L.lwPrizeDetail,
                params: {
                    wheel_id: e,
                    lw_fill_count: a,
                    collection_activity_no: r
                }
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
.hql {
    background: #fff;
    margin-bottom: 24rpx;
}
.hql .hqm {
    border-top: 24rpx solid #f0f0f0;
}
.hql .hqm .bvn {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
}
.hql .hqm .bun {
    justify-content: space-between;
    padding: 40rpx 32rpx 0;
}
.hql .hqm .bun,
.hql .hqm .bun .awl {
    align-items: center;
    display: flex;
}
.hql .hqm .bun .awl .di5 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.hql .hqm .bun .awl .hqn {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
    margin-left: 16rpx;
}
.hql .hqm .bun .awl .hqn text {
    color: #58595b;
    margin-right: 4rpx;
}
.hql .hqm .hqp {
    align-items: center;
    background: #fff9e4;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 22rpx 32rpx;
    width: 750rpxpx;
}
.hql .hqm .hqp .hqq {
    color: #ff6722;
}
.hql .hqm .hqp .hqr {
    color: #9c9c9c;
}
.hql .hqm .gnu {
    padding-left: 32rpx;
}
.hql .hqm .ctl {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx 24rpx 0;
}
.hql .hqm .ctl:first-child {
    border-top: none;
}
.hql .hqm .ctl .d5p {
    align-items: center;
    display: flex;
    flex-shrink: 0;
}
.hql .hqm .ctl .d5p .hmd {
    color: #58595b;
    justify-content: center;
    width: 60rpx;
}
.hql .hqm .ctl .d5p .h {
    border-radius: 4rpx;
    height: 40rpx;
    margin-left: 8rpx;
    width: 40rpx;
}
.hql .hqm .ctl .d5p .j2 {
    display: inline-block;
    margin-left: 12rpx;
    max-width: 150rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hql .hqm .ctl .d5p .d1 {
    color: #9c9c9c;
    margin-left: 4rpx;
}
.hql .hqm .ctl .cml {
    margin-left: 32rpx;
}
.hql .hqm .ctl .cml .age {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.hql .hqm .ctl .cml .age text {
    color: #151516;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 40rpx;
    max-width: 240rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.hql .hqm .ctl .cml .age.hqs text {
    max-width: 200rpx;
}
.hql .hqm .ctl .cml .bal {
    color: #9c9c9c;
    margin-top: 12rpx;
    text-align: right;
}
.hql .hqm .c8n {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: center;
    padding: 32rpx 0;
}
.hql .hqm .c8n .c8o {
    color: #9c9c9c;
}
.hql .hqm .c8n .dv7 {
    height: 14rpx;
    margin-left: 8rpx;
    width: 22rpx;
}
.c8i {
    margin: 24rpx auto 0 !important;
    width: 686rpx;
}
.hkm {
    background: rgba(7, 193, 96, 0.08);
    border-radius: 4rpx;
    color: #07c160;
    flex-shrink: 0;
    font-size: 26rpx;
    font-weight: 400;
    height: 36rpx;
    line-height: 36rpx;
    margin-left: 8rpx;
    padding: 0 8rpx;
}
</style>
