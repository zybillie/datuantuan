<template>
    <view>
        <r style="display: contents">
            <el usePlace title="用户明细"></el>
            <s @loadMore="loadUserList" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="500" v-if="userList.length">
                <v class="b1l" v-for="(list, index) in userList" :key="index">
                    <v class="a5o" v-for="(item, index1) in list" :key="index1">
                        <v class="left">
                            <g externalClass="h" :src="item.avatar"></g>
                            <v class="amt">{{ item.nickName }}</v>
                            <v
                                @tap.native="handle2Chat($event, { orderAmount: item.fmtAmount, orderCnt: item.orderCnt, userNo: item.userNo })"
                                class="b1m"
                                :data-order-amount="item.fmtAmount"
                                :data-order-cnt="item.orderCnt"
                                :data-user-no="item.userNo"
                            >
                                <g externalClass="a13" src="https://promotion.pddpic.com/promo/ktt/wx/f828.png.slim.png"></g>
                            </v>
                        </v>

                        <v :class="'right ' + (item.orderAmount ? 'lz' : '')">{{ item.orderAmount ? '跟团¥' + item.fmtAmount : '未跟团' }}</v>
                    </v>
                </v>
            </s>
            <bw hintText="暂无数据" v-if="!userList.length && !hasMore && !isLoading"></bw>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var r = require('../../$/a5');
var t = require('../../c');
require('../../../n/bh/a');
(0, r.p)({
    pageProperties: t.g,
    data: {
        userList: [],
        hasMore: true,
        isLoading: false
    },
    pageNum: 0,
    listId: '',
    onLoad() {
        this.loadUserList();
    },
    loadUserList: (0, e._)(function () {
        var that = this;
        var { ktt_show_id: t } = that.$query;
        var { hasMore: a, isLoading: i } = that;
        if (a && !i) {
            that.setData({
                isLoading: true
            });
            return (0, e.G)(
                (0, e.o)(
                    function () {
                        return (0, e.f)(
                            that.$baseRequest({
                                url: '/api/ktt_group/live_show/query_live_show_detail',
                                data: {
                                    kttShowId: t,
                                    listId: that.listId,
                                    pageSize: 20
                                },
                                $s: true,
                                $c: true
                            }),
                            function (t) {
                                if (t.result) {
                                    var { userDetailList: a, listId: i, hasMore: s } = t.result;
                                    that.listId = i || '';
                                    var o = {
                                        hasMore: !!s,
                                        isLoading: false
                                    };
                                    if (null == a ? void 0 : a.length) {
                                        o['userList[' + that.pageNum + ']'] = a.map((r) => {
                                            var { orderAmount: t } = r;
                                            r.fmtAmount = t ? e.N.price(t || 0, 100) : 0;
                                            return r;
                                        });
                                        that.pageNum += 1;
                                    }
                                    that.setData(o);
                                }
                            }
                        );
                    },
                    function () {
                        that.setData({
                            isLoading: false
                        });
                    }
                )
            );
        }
    }),
    handle2Chat(r) {
        var { userNo: t, orderCnt: a, orderAmount: i } = (0, e.g)(r);
        e.J.cancel(345);
        e.J.trigger(345, {
            orderCnt: a,
            orderAmount: i
        });
        (0, e.Y)({
            toUserNo: t
        });
    }
});
</script>
<style>
.b1l,
page {
    background-color: #fff;
}
.a5o {
    border-bottom: 1rpx solid rgba(0, 0, 0, 0.06);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.a5o,
.a5o .left {
    align-items: center;
}
.a5o .left {
    display: inline-flex;
}
.a5o .h {
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.a5o .amt {
    height: 32rpx;
    line-height: 1;
    margin-left: 12rpx;
    max-width: 268rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: no-wrap;
    word-break: break-all;
}
.a5o .b1m {
    align-items: center;
    display: flex;
    height: 72rpx;
    justify-content: center;
    width: 72rpx;
}
.a5o .a13 {
    height: 40rpx;
    width: 40rpx;
}
.right {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
}
.right.lz {
    color: #07c160;
}
</style>
