<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="nickname + '的推荐佣金'"></el>
            <block v-if="hasMore || list.length">
                <v class="t">推荐的供货团长</v>
                <s @loadMore="loadMore" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="isLoading" noMoreText="" :rootMargin="200">
                    <v class="item" v-for="(item, index) in list" :key="index">
                        <v class="gh">
                            <j externalClass="h" :src="item.avatar"></j>
                        </v>

                        <v class="dy">
                            <v class="j">{{ ownSellRecord.nickname }}</v>
                            <v class="e0b">
                                佣金比例
                                <text class="e0c">{{ item.recCommissionRate / 1000 }}%</text>
                                推荐佣金
                                <text class="e0c ll">￥{{ item.recCommission }}</text>
                            </v>
                        </v>

                        <v class="e0a" v-if="item.inProtectTime"></v>
                    </v>
                </s>
            </block>
            <v class="tt" v-else-if="!isLoading">
                <bw hintText="暂无数据"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../$/a5');
var a = require('../../c');
class s extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/rec_help_sell/query_rec_help_sell_comm/detail_list',
                    $s: true,
                    $c: true
                },
                t
            ),
            key: 'userNo',
            name: 'RecHelpSellCommDetailModel'
        });
    }
    formatList(e) {
        return e.recCommissionList || [];
    }
}
(0, r.p)({
    pageProperties: a.bA,
    data: {
        nickname: '',
        userNo: '',
        list: [],
        hasMore: false,
        isLoading: true,
        loadMoreError: false
    },
    listModel: void 0,
    onLoad() {
        var { nick_name: e, user_no: r } = this.$query;
        this.setData({
            nickname: (0, t.eK)(e, 5),
            userNo: r
        });
        this.loadMore();
    },
    getListModel() {
        this.listModel ||
            (this.listModel = new s({
                data: {
                    beRecUserNo: this.userNo
                }
            }));
        return this.listModel;
    },
    loadMore: (0, t._)(function () {
        var that = this;
        that.setData({
            isLoading: true,
            loadMoreError: false
        });
        return (0, t.a8)(
            that
                .getListModel()
                .getNextPage()
                .then((t) => {
                    var { abort: r, list: a = [], pageNumber: s, originList: i } = t;
                    r ||
                        that.setData({
                            list: 1 === s ? a : that.list.concat(a),
                            hasMore: !!(null == i ? void 0 : i.length),
                            isLoading: false
                        });
                })
                .catch(() => {
                    that.setData({
                        hasMore: false,
                        isLoading: false,
                        loadMoreError: true
                    });
                })
        );
    })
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
page {
    background: #fff;
}
.t {
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    line-height: 1;
    padding-left: 32rpx;
}
.item,
.t {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.item {
    padding: 32rpx;
    position: relative;
}
.item .e0a {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/684d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    bottom: 0;
    height: 104rpx;
    position: absolute;
    right: 12rpx;
    width: 126rpx;
    z-index: 11;
}
.item .gh,
.item .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 76rpx;
    overflow: hidden;
    width: 76rpx;
}
.item .dy {
    margin-left: 24rpx;
}
.item .dy .j {
    color: #151516;
    font-size: 30rpx;
    height: 40rpx;
    max-width: 560rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.item .dy .e0b,
.item .dy .j {
    align-items: center;
    display: flex;
}
.item .dy .e0b {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 12rpx;
}
.item .dy .e0c {
    margin-left: 8rpx;
    margin-right: 24rpx;
}
.item .dy .ll {
    color: #ff6722;
}
</style>
