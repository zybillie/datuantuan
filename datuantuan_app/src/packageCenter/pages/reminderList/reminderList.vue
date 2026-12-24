<template>
    <view>
        <r style="display: contents">
            <el usePlace title="提醒补货用户"></el>
            <v class="ddw">
                <v class="adg">
                    <v class="fj">
                        <j>
                            <g externalClass="aco" mode="aspectFill" resizeWidth="276" :src="goodsInfo.imgUrl"></g>
                        </j>
                    </v>
                    <v class="z_">
                        <v class="_a">{{ goodsInfo.goodsName }}</v>
                        <v class="ai0">{{ goodsInfo.goodsDesc }}</v>
                        <v class="ddx">
                            <v class="ddy" v-if="goodsInfo.limitBuy">限购{{ goodsInfo.limitBuy }}件</v>
                            <v class="ddz" v-if="goodsInfo.purchasedNum">已团{{ goodsInfo.purchasedNum }}件</v>
                        </v>
                        <v class="dd0">
                            <v class="dd1">
                                <text>￥</text>
                                {{ goodsInfo.fmtPrice }}
                            </v>
                            <v class="ax8" v-if="goodsInfo.selectSkuName">/{{ goodsInfo.selectSkuName }}</v>
                        </v>
                    </v>
                </v>
                <v class="dd2">
                    <v class="dd3" v-if="totalRemind">
                        <v class="t">以下团员提醒{{ quantity ? '过' : '' }}你补货</v>
                        <v class="vz">
                            共{{ totalRemind }}位团员提醒{{ quantity ? '过' : '' }}你补货
                            <text v-if="!hideSelfRemind">，其中{{ selfRemind }}位是您的团员</text>
                        </v>
                    </v>
                    <v class="acj" v-if="list.length">
                        <s @loadMore="queryGoodsRemindList" :hasMore="hasMore" :loading="isLoading" noMoreText="">
                            <v class="ack" v-for="(item, index) in list" :key="index">
                                <j>
                                    <g externalClass="h" mode="aspectFill" resizeWidth="96" :src="item.userAvatar"></g>
                                </j>

                                <v class="dy">
                                    <v class="left">
                                        <v class="amt">{{ item.userNickname }}</v>
                                        <v class="d1">{{ item.timeSpan }}</v>
                                    </v>
                                    <v @tap.native="goToChat($event, { userNo: item.userNo })" class="a13" :data-user-no="item.userNo" v-if="item.isMember"></v>
                                </v>
                            </v>
                        </s>
                    </v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var e = require('../../$/a5');
var a = require('../../c');
(0, e.p)({
    pageProperties: a.cQ,
    pageNum: 1,
    data: {
        goodsInfo: {},
        list: [],
        isLoading: false,
        hasMore: true
    },
    onLoad() {
        this.initData();
    },
    initData() {
        var { quantity: t } = this.$query;
        this.setData({
            quantity: t
        });
        i.J.listen(219, (t) => {
            var { collectionActivityNo: i, goodsInfo: e } = t;
            this.setData({
                goodsInfo: e,
                collectionActivityNo: i
            });
            this.queryGoodsRemindList();
        });
    },
    queryGoodsRemindList() {
        var { goodsInfo: e, collectionActivityNo: s, isLoading: o, hasMore: r, list: n } = this;
        if (!o && r) {
            this.setData({
                isLoading: true
            });
            var d = 1 === this.pageNum;
            this.$baseRequest(
                t(
                    t({}, a.cR),
                    {},
                    {
                        data: {
                            page_number: this.pageNum,
                            page_size: 20,
                            activity_no: s,
                            goods_id: e.goodsId
                        }
                    }
                )
            )
                .then((e) => {
                    var a = {
                        isLoading: false,
                        hasMore: false
                    };
                    if (e && e.result) {
                        var { remindList: s, totalRemind: o, hideSelfRemind: r, selfRemind: h } = e.result || {};
                        a = t(
                            t({}, a),
                            {},
                            {
                                totalRemind: o,
                                hideSelfRemind: r,
                                selfRemind: h
                            }
                        );
                        if ((s || []).length) {
                            var c = (s || []).map((t) => ((t.timeSpan = (0, i.hc)(t.createdAt)), t));
                            a.list = d ? c : n.concat(c);
                            a.hasMore = true;
                            this.pageNum++;
                        }
                    }
                    this.setData(a);
                })
                .catch((t) => {
                    this.setData({
                        isLoading: false,
                        hasMore: false
                    });
                });
        }
    },
    goToChat(t) {
        var { userNo: e } = (0, i.g)(t);
        (0, i.Y)({
            toUserNo: e
        });
    }
});
</script>
<style>
.ddw .adg {
    align-items: center;
    background-color: #fff;
    display: flex;
    padding: 32rpx;
}
.ddw .aco,
.ddw .fj {
    border-radius: 8rpx;
    height: 184rpx;
    overflow: hidden;
    width: 184rpx;
}
.ddw .z_ {
    margin-left: 16rpx;
}
.ddw .z_ ._a,
.ddw .z_ .ai0 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 488rpx;
    word-break: break-all;
}
.ddw .z_ ._a {
    color: #151516;
    font-size: 30rpx;
}
.ddw .z_ .ai0 {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 8rpx;
}
.ddw .z_ .ddx {
    justify-content: space-between;
    margin-top: 12rpx;
}
.ddw .z_ .ddx,
.ddw .z_ .ddx .ddy {
    align-items: center;
    display: flex;
    height: 32rpx;
}
.ddw .z_ .ddx .ddy {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    font-size: 24rpx;
    justify-content: center;
    padding: 0 4rpx;
}
.ddw .z_ .ddx .ddz {
    color: #ff6722;
    font-size: 24rpx;
    font-weight: 700;
}
.ddw .z_ .dd0 {
    align-items: center;
    display: flex;
    margin-top: 12rpx;
}
.ddw .z_ .dd0 .dd1 {
    color: #ff6722;
    font-size: 32rpx;
    font-weight: 700;
}
.ddw .z_ .dd0 .dd1 text {
    font-size: 24rpx;
}
.ddw .z_ .dd0 .ax8 {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-left: 4rpx;
}
.ddw .dd2 {
    background-color: #fff;
    margin-top: 24rpx;
}
.ddw .dd2 .dd3 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    padding: 32rpx;
}
.ddw .dd2 .dd3 .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.ddw .dd2 .dd3 .vz {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 16rpx;
}
.ddw .dd2 .acj {
    padding: 40rpx 32rpx 0;
}
.ddw .dd2 .ack {
    align-items: center;
    display: flex;
    margin-bottom: 40rpx;
}
.ddw .dd2 .ack .h {
    border-radius: 4rpx;
    height: 72rpx;
    width: 72rpx;
}
.ddw .dd2 .ack .dy {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
    margin-left: 16rpx;
}
.ddw .dd2 .ack .dy .amt {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.ddw .dd2 .ack .dy .d1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 28rpx;
    margin-top: 12rpx;
}
.ddw .dd2 .ack .dy .a13 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fb46.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 52rpx;
    width: 52rpx;
}
</style>
