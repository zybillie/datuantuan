<template>
    <view>
        <r style="display: contents">
            <el usePlace title="推荐佣金支出详情"></el>
            <v class="e0q">
                <s @loadMore="Kq" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="300">
                    <v class="e0r" v-for="(item, index) in listData" :key="index">
                        <j externalClass="h" :src="item.avatar"></j>

                        <v class="bkw">
                            <v class="j2">{{ ownSellRecord.nickname }}</v>
                            <v class="c2f">
                                <v class="e0s">
                                    帮卖金额
                                    <text>¥{{ item.recommendOrderAmtYuan }}</text>
                                </v>
                                <v class="e0s">
                                    推荐佣金
                                    <text>¥{{ item.recommendAmtYuan }}</text>
                                </v>
                            </v>
                        </v>
                    </v>
                </s>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../../c');
var a = require('../../c');
(0, r.f_)({
    pageProperties: a.bD,
    initProperties: {
        pageNumber: 1,
        userNo: ''
    },
    data: {
        listData: [],
        hasMore: true,
        isLoading: false
    },
    methods: {
        onLoad() {
            var { user_no: e = '' } = this.$query;
            this.userNo = e;
            this.Kq();
        },
        Kq: (0, r._)(function () {
            var that = this;
            var { listData: s } = that;
            var i = that.pageNumber;
            that.s({
                isLoading: true
            });
            return (0, r.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, a.bE),
                            {},
                            {
                                data: {
                                    query_user_no: that.userNo,
                                    page_number: i,
                                    page_size: 20
                                }
                            }
                        )
                    )
                    .catch(r.e),
                function (a) {
                    that.s({
                        isLoading: false
                    });
                    if (a && a.result) {
                        that.pageNumber++;
                        var { beRecommendedUserList: u } = a.result;
                        var n = (u || []).map((a) => {
                            var { recommendAmt: t, recommendOrderAmt: s } = a;
                            return e(
                                e({}, a),
                                {},
                                {
                                    recommendAmtYuan: r.N.price(t, 100),
                                    recommendOrderAmtYuan: r.N.price(s, 100)
                                }
                            );
                        });
                        that.s({
                            listData: 1 === i ? n : s.concat(n),
                            hasMore: n.length > 0
                        });
                    }
                }
            );
        })
    }
});
</script>
<style>
.e0q,
page {
    background: #fff;
}
.e0q .e0r {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.e0q .e0r .h {
    border-radius: 8rpx;
    height: 76rpx;
    width: 76rpx;
}
.e0q .e0r .bkw {
    margin-left: 20rpx;
}
.e0q .e0r .bkw .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 580rpx;
}
.e0q .e0r .bkw .c2f {
    align-items: center;
    display: flex;
    margin-top: 12rpx;
}
.e0q .e0r .bkw .c2f .e0s {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 24rpx;
}
.e0q .e0r .bkw .c2f .e0s:first-child {
    margin-left: 0;
}
</style>
