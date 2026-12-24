<template>
    <view>
        <r style="display: contents">
            <el usePlace title="专属帮卖变更历史"></el>
            <v class="history-page">
                <s @loadMore="loadHistoryRecord" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200" v-if="listData.length">
                    <v class="a30" v-for="(item, index) in listData" :key="index">
                        <j externalClass="h" :src="item.avatar"></j>

                        <v class="f6">
                            <v class="j2">{{ ownSellRecord.nickname }}</v>
                            <v class="gn">
                                <v class="a6a">总帮卖 ¥{{ item.helpSellAmount }}</v>
                                <v>成员 {{ item.followerCnt || 0 }}</v>
                                <v>推荐 {{ item.recUserCnt || 0 }}</v>
                            </v>
                            <v class="gn" v-if="item.openAt || item.visitAt">
                                <v class="a6a" v-if="item.openAt">最近开团 {{ item.openAt }}内</v>
                                <v v-if="item.visitAt">最近浏览 {{ item.visitAt }}内</v>
                            </v>
                            <v class="elu">
                                近7天：帮卖金额¥{{ item.filterHelpSellAmount }}
                                <text>(开团{{ item.filterActivityCnt || 0 }}次)</text>
                            </v>
                            <v class="eqh" v-if="item.operateType === OP_TYPE.CANCEL">{{ item.operateAt }}取消专属帮卖团长</v>
                            <v class="eqh c-v" v-else-if="item.operateType === OP_TYPE.QUIT">{{ item.operateAt }}主动退出专属帮卖</v>
                            <v class="eqh c-v" v-else-if="item.operateType === OP_TYPE.BECOME">{{ item.operateAt }}成为专属帮卖团长</v>
                        </v>

                        <v @tap.native="goToChat($event, { userNo: item.userNo })" class="a13" :data-user-no="item.userNo"></v>
                    </v>
                </s>
                <t></t>
            </v>
            <v class="tt" v-if="!listData.length && !isLoading">
                <bw hintText="暂无数据"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../$/a5');
var a = require('../../$/lk');
var i = require('../../c');
class s extends t.B {
    constructor(t) {
        super({
            requestConfig: e(e({}, i.Z), t),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 20,
            key: 'operateAt',
            name: 'HistoryModel'
        });
    }
    formatData(r) {
        var { recordList: i } = r.result;
        var s = new Date().getTime() / 1000;
        return i.map((r) => {
            var { operateAt: i, helpSellAmount: o, recentHelpSellActivityOpenAt: l, recentHelpSellActivityVisitAt: n, filterHelpSellAmount: p } = r;
            var u = parseInt(l, 10) ? t.N.timeSpan((0, a.f)(l) / 1000, s) : '';
            var d = parseInt(n, 10) ? t.N.timeSpan((0, a.f)(n) / 1000, s) : '';
            return e(
                e({}, r),
                {},
                {
                    operateAt: t.N.formatTime(i / 1000, 'YYYY/MM/dd'),
                    helpSellAmount: t.N.price(o, 100),
                    openAt: u,
                    visitAt: d,
                    filterHelpSellAmount: t.N.price(p, 100)
                }
            );
        });
    }
    filterList(e) {
        return e;
    }
}
(0, r.p)({
    pageProperties: i.Y,
    data: {
        isLoading: true,
        hasMore: false,
        listData: [],
        OP_TYPE: {
            BECOME: 1,
            CANCEL: 2,
            QUIT: 3
        }
    },
    onLoad() {
        this.loadHistoryRecord();
    },
    getModel() {
        this.historyModel || (this.historyModel = new s());
        return this.historyModel;
    },
    loadHistoryRecord() {
        var e = this.getModel();
        this.setData({
            isLoading: true
        });
        e.getNextPage()
            .then((e) => {
                var { originList: t, list: r, pageNumber: a, abort: i } = e;
                i ||
                    this.setData({
                        listData: 1 === a ? r : this.listData.concat(r),
                        hasMore: t.length > 0,
                        isLoading: false
                    });
            })
            .catch(() => {
                this.setData({
                    isLoading: false,
                    hasMore: false
                });
            });
    },
    goToChat(e) {
        var { userNo: r } = (0, t.g)(e);
        (0, t.Y)({
            toUserNo: r
        });
    }
});
</script>
<style>
.a30 {
    align-items: flex-start;
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx;
    position: relative;
}
.a30:first-child {
    border-top: none;
}
.a30 .h {
    border-radius: 8rpx;
    height: 80rpx;
    width: 80rpx;
}
.a30 .f6 {
    margin-left: 16rpx;
}
.a30 .f6 .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 36rpx;
    max-width: 480rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a30 .f6 .gn {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.a30 .f6 .gn v,
.a30 .f6 .gn view {
    margin-left: 16rpx;
}
.a30 .f6 .gn .a6a {
    margin-left: 0;
}
.a30 .f6 .elu {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 24rpx;
    height: 56rpx;
    line-height: 56rpx;
    margin-top: 12rpx;
    padding: 0 16rpx;
}
.a30 .f6 .elu text {
    color: #9c9c9c;
}
.a30 .f6 .eqh {
    color: #ffbb62;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.a30 .f6 .eqh.c-v {
    color: #ff6722;
}
.a30 .a13 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/10da.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 40rpx;
}
</style>
