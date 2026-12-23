<template>
    <view>
        <r style="display: contents">
            <el usePlace title="帮卖团长分析"></el>
            <v class="exs" v-if="helpSellerList.length">
                <v class="c24">
                    <text class="ext">排名/团长</text>
                    <text class="ext">支付金额/退款</text>
                    <text class="ext">帮卖佣金</text>
                </v>
                <s @loadMore="getRankStat" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" noMoreText="没有更多了～" :rootMargin="200">
                    <v
                        @tap.native="nvToHelpSellerCommissionDetail($event, { userNo: item.userNo })"
                        class="ack"
                        :data-user-no="item.userNo"
                        v-for="(item, index) in helpSellerList"
                        :key="index"
                    >
                        <v class="exu">
                            <v :class="'exv __' + ('rank-' + item.rankNo)" v-if="index < 3"></v>
                            <v class="exv" v-else>{{ ownSellRecord.rankNo }}</v>
                            <v class="left">
                                <j
                                    @tap.native.stop.prevent="gotoCaptainPage($event, { userNo: item.userNo })"
                                    :data-user-no="item.userNo"
                                    externalClass="exw"
                                    :src="item.avatar"
                                ></j>
                            </v>
                            <v class="right">
                                <v class="exx">
                                    {{ item.nickname }}
                                    <text v-if="item.remark">{{ item.remark }}</text>
                                </v>
                            </v>
                        </v>

                        <v class="exy">
                            <v class="elu">¥{{ item.sellAmountYuan }}</v>
                            <v class="ry">退¥{{ item.refundAmountYuan }}</v>
                        </v>

                        <v class="exz">
                            ¥{{ item.commissionYuan }}
                            <v class="asx"></v>
                        </v>
                    </v>
                </s>
            </v>
            <bw exClsExternalClass="ex0" hintText="暂无数据" type="default" v-else></bw>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
(0, i.p)({
    data: {
        hasMore: true,
        loading: false,
        helpSellerList: []
    },
    page: 1,
    onLoad() {
        this.initQuery();
        this.getRankStat();
    },
    initQuery() {
        this.collectionActivityNo = this.$query.collection_activity_no;
    },
    getRankStat: (0, t._)(function () {
        var that = this;
        if (that.collectionActivityNo && !that.loading && that.hasMore) {
            that.setData({
                loading: true
            });
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, a.bc),
                            {},
                            {
                                data: {
                                    activity_no: that.collectionActivityNo,
                                    page: that.page++,
                                    size: 10
                                }
                            }
                        )
                    )
                    .catch((e) => {
                        (0, t.h5)(e);
                    }),
                function (e) {
                    if (e) {
                        var { list: a = [] } = e || {};
                        var o = 1 === that.page;
                        var n = (a || []).map(
                            (e) => (
                                (e.sellAmountYuan = t.N.price(e.sellAmount, 100)),
                                (e.refundAmountYuan = t.N.price(e.refundAmount, 100)),
                                (e.commissionYuan = t.N.price(e.commission, 100)),
                                e
                            )
                        );
                        that.setData({
                            hasMore: a.length > 0,
                            loading: false,
                            helpSellerList: (o ? [] : that.helpSellerList).concat(n)
                        });
                    } else {
                        that.setData({
                            loading: false
                        });
                    }
                }
            );
        }
    }),
    nvToHelpSellerCommissionDetail(e) {
        var { userNo: i } = (0, t.g)(e);
        (0, t.O)({
            url: t.L.commissionDetail,
            params: {
                user_no: i,
                sense_type: a.j.COPY_HELP_SELL,
                collection_activity_no: this.collectionActivityNo
            }
        });
    }
});
</script>
<style>
.exs .c24 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 80rpx;
    justify-content: flex-start;
    width: 100%;
}
.exs .c24 .ext {
    color: #9c9c9c;
    flex: 1;
    font-size: 28rpx;
    line-height: 28rpx;
    text-align: center;
}
.exs .ack {
    align-items: center;
    background-color: #fff;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    justify-content: flex-start;
    line-height: 92rpx;
    overflow: hidden;
    padding: 22rpx 0;
    position: relative;
    width: 100%;
}
.exs .ack:not(:first-child)::after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 1px;
    left: 72rpx;
    position: absolute;
    top: 0;
    width: 100%;
}
.exs .ack .exu {
    align-items: center;
    display: flex;
    flex: 1;
    position: relative;
    width: 33.3333%;
}
.exs .ack .exu .exv {
    color: #58595b;
    font-size: 32rpx;
    height: 48rpx;
    left: 12rpx;
    line-height: 48rpx;
    position: absolute;
    text-align: center;
    top: 50%;
    transform: translate(0, -50%);
    width: 48rpx;
}
.exs .ack .exu .exv.__rank-1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2444.png.slim.png');
}
.exs .ack .exu .exv.__rank-1,
.exs .ack .exu .exv.__rank-2 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.exs .ack .exu .exv.__rank-2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e04e.png.slim.png');
}
.exs .ack .exu .exv.__rank-3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/971b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.exs .ack .exu .left {
    border-radius: 4rpx;
    flex: none;
    height: 48rpx;
    margin-left: 72rpx;
    overflow: hidden;
    width: 48rpx;
}
.exs .ack .exu .left .exw {
    height: 100%;
    width: 100%;
}
.exs .ack .exu .left .exw image {
    display: block;
}
.exs .ack .exu .right {
    line-height: 1;
    padding-left: 16rpx;
}
.exs .ack .exu .right .exx {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 112rpx;
}
.exs .ack .exy {
    flex: 1;
    text-align: center;
    width: 33.3333%;
}
.exs .ack .exy .elu {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.exs .ack .exy .ry {
    color: #58595b;
    font-size: 26rpx;
    line-height: 28rpx;
    padding-top: 8rpx;
}
.exs .ack .exz {
    color: #151516;
    flex: 1;
    font-size: 32rpx;
    line-height: 1;
    line-height: 32rpx;
    position: relative;
    text-align: center;
    width: 33.3333%;
}
.exs .ack .exz .asx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d76f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    position: absolute;
    right: 28rpx;
    top: 50%;
    transform: translate(0, -50%);
    width: 12rpx;
}
.ex0 {
    background-color: #fff;
    position: fixed !important;
}
</style>
