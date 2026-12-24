<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <s @loadMore="loadMore" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading">
                <v class="bzt" v-for="(item, index) in list" :key="index">
                    <v class="bzu">
                        <v class="ddt">
                            <block v-if="item.couponThreshold">满{{ item.couponThresholdYuan }}元减{{ item.couponAmountYuan }}元</block>
                            <block v-else>{{ item.couponAmountYuan }}元无门槛</block>
                            <v :class="'ddu ' + (item.status === 0 ? '' : 'ej')">{{ item.status === 0 ? '进行中' : '已结束' }}</v>
                        </v>
                        <v class="ddv">{{ item.createdTimeStr }}</v>
                    </v>

                    <v class="bzj">
                        <v class="ah-">
                            <v class="g5">{{ item.totalNum }}</v>
                            <v class="dl">红包总数</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">{{ item.sendNum }}</v>
                            <v class="dl">已领红包</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">{{ item.usedNum }}</v>
                            <v class="dl">已用红包</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">
                                <text class="a8m">¥</text>
                                {{ item.orderAmountYuan }}
                            </v>
                            <v class="dl">促进下单</v>
                        </v>
                        <v class="ah-">
                            <v class="g5">{{ item.proportion }}</v>
                            <v class="dl">产出比</v>
                        </v>
                    </v>
                </v>
            </s>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../$/a5');
var o = require('../../c');
class a extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_group/platform_subsidy/v2/red_packet_center/red_packet_scene_stat_info',
                    $s: true,
                    $c: true,
                    $e: true
                },
                t
            ),
            key: 'eventNo',
            name: 'RedPacketSceneStatInfoModel'
        });
    }
    formatList(r) {
        return r.redPacketStatDetailList.map((r) =>
            e(
                e({}, r),
                {},
                {
                    couponAmountYuan: t.N.price(r.couponAmount, 100),
                    orderAmountYuan: t.N.price(r.orderAmount, 100),
                    couponThresholdYuan: t.N.price(r.couponThreshold, 100),
                    createdTimeStr: t.N.formatTime(+r.createdTime / 1000, 'YYYY/MM/dd hh:mm'),
                    proportion: r.usedAmount ? (r.orderAmount / r.usedAmount).toFixed(2) : '-'
                }
            )
        );
    }
}
(0, r.p)({
    pageProperties: o.cP,
    model: null,
    data: {
        title: '',
        hasMore: false,
        loadMoreError: false,
        loading: false,
        list: []
    },
    onLoad() {
        var { title: e } = this.$query;
        this.setData({
            title: e
        });
        this.loadMore();
    },
    getModel() {
        this.model ||
            (this.model = new a({
                data: {
                    scene_id: this.$query.scene_id
                }
            }));
        return this.model;
    },
    loadMore() {
        this.setData({
            loading: true,
            hasMore: true
        });
        this.getModel()
            .getNextPage()
            .then((e) => {
                var { abort: t, list: r = [], isFirstPage: o } = e;
                t ||
                    this.setData({
                        list: o ? r : this.list.concat(r),
                        loading: false,
                        hasMore: !!r.length
                    });
            })
            .catch(() => {
                this.setData({
                    loading: false,
                    hasMore: false,
                    loadMoreError: true
                });
            });
    }
});
</script>
<style>
.bzt {
    background: #fff;
    border-radius: 16rpx;
    margin: 24rpx;
}
.bzt .bzu {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 26rpx;
    height: 78rpx;
    justify-content: space-between;
    padding-left: 24rpx;
    padding-right: 20rpx;
}
.bzt .bzu,
.bzt .bzu .ddt {
    align-items: center;
    display: flex;
}
.bzt .bzu .ddt {
    font-weight: 700;
}
.bzt .bzu .ddu {
    background: rgba(7, 193, 96, 0.1);
    border-radius: 4rpx;
    color: #07c160;
    font-size: 24rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 8rpx;
    padding: 0 4rpx;
}
.bzt .bzu .ddu.ej {
    background-color: rgba(0, 0, 0, 0.09);
    color: #9c9c9c;
}
.bzt .bzu .ddv {
    color: #9c9c9c;
    font-size: 24rpx;
}
.bzt .bzj {
    height: 136rpx;
    justify-content: space-between;
}
.bzt .bzj,
.bzt .bzj .ah- {
    align-items: center;
    display: flex;
}
.bzt .bzj .ah- {
    flex-direction: column;
    height: 100%;
    justify-content: center;
    line-height: 1;
    width: 20%;
}
.bzt .bzj .ah- .g5 {
    color: #151516;
    font-family: ktt-number;
    font-size: 26rpx;
    font-weight: 700;
    white-space: nowrap;
}
.bzt .bzj .ah- .a8m {
    font-weight: 400;
}
.bzt .bzj .ah- .dl {
    color: #58595b;
    font-size: 24rpx;
    margin-top: 20rpx;
}
</style>
