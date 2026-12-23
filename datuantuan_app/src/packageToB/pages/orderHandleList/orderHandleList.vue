<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <v class="be5">
                <v class="b0m">{{ tips }}</v>
                <v @tap.native="handleSwitchFilter" :class="'f3_ ' + (filterProcessedOrder ? 'lz' : '')">仅展示今日未处理订单</v>
                <v class="list-container">
                    <s @loadMore="loadMoreData" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="#F0F0F0" noMoreText="" :rootMargin="1000" v-if="firstLoaded">
                        <v class="ack" :data-index="index" v-for="(item, index) in listData" :key="index">
                            <tr @forward="triggerForward" :isExpress="handleType === HANDLE_TYPES.EXPRESS" :item="item"></tr>
                        </v>
                    </s>
                </v>
            </v>
            <v class="tt" v-if="!hasMore && !listData.length">
                <bw hintText="暂无数据" type="order"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../$/a5');
require('../../../n/bh/a');
var e = require('../../c');
var r = {
    EXPRESS: 1,
    AFTER_SALES: 2
};
(0, a.p)({
    pageProperties: e.cj,
    data: {
        HANDLE_TYPES: r,
        title: '',
        tips: '',
        handleType: r.EXPRESS,
        filterProcessedOrder: true,
        firstLoaded: false,
        listData: [],
        isLoading: false,
        hasMore: false,
        isStar: false
    },
    identifier: 0,
    onSignIn() {
        var { type: t, is_star: a } = this.$query;
        var e = parseInt(t) || r.EXPRESS;
        var s = e === r.EXPRESS ? '待处理发货单' : '待处理售后单';
        var d =
            '本列表展示' +
            (() => {
                var t = Date.now() - 86400000;
                var a = i.N.timeParams(t / 1000);
                return a.month + '月' + a.date + '日';
            })() +
            '统计，截止今日24点需关注' +
            (e === r.EXPRESS ? '发货' : '售后') +
            '的订单' +
            (e === r.EXPRESS ? '（多多商品库订单不计入内）' : '（多多商品库订单不计入订单售后率统计范围内）');
        this.setData({
            title: s,
            tips: d,
            handleType: e,
            isStar: !!a
        });
        this.initData();
    },
    initData() {
        this.identifier = 0;
        this.loadListData(true);
    },
    handleSwitchFilter() {
        this.setData({
            filterProcessedOrder: !this.filterProcessedOrder
        });
        this.initData();
    },
    loadMoreData() {
        this.loadListData();
    },
    getListParams() {
        var { handleType: t, isStar: i, filterProcessedOrder: a } = this;
        return {
            type: t,
            identifier: this.identifier,
            isStar: i,
            filterProcessedOrder: a
        };
    },
    loadListData(a) {
        if (void 0 === a) {
            a = false;
        }
        if (a) {
            this.$showLoading();
        }
        var { isLoading: r } = this;
        r ||
            this.setData({
                isLoading: true
            });
        var s = {
            hasMore: false,
            firstLoaded: true,
            isLoading: false
        };
        var d = 0 === this.identifier;
        return this.$baseRequest(
            t(
                t({}, e.ck),
                {},
                {
                    data: t(
                        {
                            pageSize: 10
                        },
                        this.getListParams()
                    )
                }
            )
        )
            .then((t) => {
                if (a) {
                    this.$hideLoading();
                }
                var e = ((0, i.k)(t, 'result.parentOrderList') || []).map(i.cM);
                var r = (0, i.k)(t, 'result.hasNext') || false;
                var h = (0, i.k)(t, 'result.lastIdentifier') || 0;
                if (e && e.length) {
                    this.identifier = h;
                    s.hasMore = r;
                    var n = d ? e : this.listData.concat(e);
                    s.listData = n;
                } else {
                    if (d) {
                        s.listData = [];
                    }
                }
                this.setData(s);
            })
            .catch(() => {
                if (a) {
                    this.$hideLoading();
                }
                this.setData(s);
            });
    },
    triggerForward() {
        this.$addNextShowCallback(() => {
            this.initData();
        });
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
.be5 .b0m {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 32rpx;
}
.be5 .f3_ {
    align-items: center;
    background-color: #fff;
    border: 1px solid #83e0af;
    border-radius: 8rpx;
    color: #07c160;
    display: flex;
    font-size: 28rpx;
    height: 68rpx;
    justify-content: center;
    margin: 16rpx auto;
    width: 700rpx;
}
.be5 .f3_.lz::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b44a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.be5 .f3_.lz {
    background-color: #d3f0e1;
    border-color: #d3f0e1;
}
.be5 .list-container {
    padding: 0 24rpx 24rpx;
}
.be5 .list-container .ack {
    border-radius: 16rpx;
    margin-bottom: 24rpx;
    overflow: hidden;
    width: 100%;
}
</style>
