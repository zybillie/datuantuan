<template>
    <view>
        <p slow @close="close" :show="show" title="选择团长">
            <v class="get" slot="body">
                <scroll-view scrollY class="scroll-container">
                    <eg
                        @onSearch="handleSearch"
                        exClsSearchClass="t8"
                        inputClass="search-input"
                        placeholder="搜索团长名称"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="searchValue"
                    ></eg>
                    <s @loadMore="loadMore" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="1000" v-if="helpSellActivityList.length">
                        <v @tap.native="changeHelpActivity($event, { item: allUserItem })" class="ads" :data-item="allUserItem" v-if="!searchValue">
                            <v class="j2">
                                <v class="aki">
                                    <v class="geu">{{ allUserItem.label }}</v>
                                    <v class="owner-name-count">({{ allUserItem.orderCount }})</v>
                                </v>
                            </v>
                            <v v-if="selectActivity.helpSellUserNo === allUserItem.helpSellUserNo">
                                <v class="gu"></v>
                            </v>
                        </v>
                        <v
                            @tap.native="changeHelpActivity($event, { index, item })"
                            class="ads"
                            :data-index="index"
                            :data-item="item"
                            v-for="(item, index) in helpSellActivityList"
                            :key="index"
                        >
                            <v class="j2">
                                <v class="aki">
                                    <v class="geu">{{ item.label }}</v>
                                    <v class="owner-name-count">({{ item.orderCount }})</v>
                                </v>
                                <v class="dw6 elq" v-if="item.activityStatus === ActivityStatus.DOING && !item.isSelf">帮卖中</v>
                                <v class="dw6 gev" v-else-if="item.activityStatus === ActivityStatus.STOPPED">已结束</v>
                            </v>

                            <v v-if="selectActivity.helpSellUserNo === item.helpSellUserNo">
                                <v class="gu"></v>
                            </v>
                        </v>
                    </s>
                </scroll-view>
                <v class="a_4"></v>
            </v>
        </p>
    </view>
</template>

<script>
import eg from '../../../e/b4/k/b';
import __wtu_imp_s from '../../../e/b4/h/b';
import p from '../../../e/b7/c';
import a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var e = require('../../c');
(0, i.p)({
    p: {
        show: Boolean,
        activityNo: String,
        selectActivity: [3, {}],
        trackingData: [3, null]
    },
    d: {
        ActivityStatus: i.M,
        allUserItem: t(
            {},
            {
                label: e.D,
                activityNo: '',
                filterHelpSell: '',
                helpSellUserNo: '',
                isAll: true,
                orderCount: 0
            }
        ),
        searchValue: '',
        helpSellActivityList: []
    },
    attached() {
        var t = this.$getCurrentProxyUserNo() || (0, i.ae)();
        this.selfUserNo = t;
        this.initData();
    },
    m: {
        move() {},
        close() {
            this.t('close');
        },
        doClickLog(t) {
            var { trackingData: i } = this;
            if (i) {
                var { all: e, self: a, others: l } = i || {};
                var s = l;
                if (t.isAll) {
                    s = e;
                }
                if (t.isSelf) {
                    s = a;
                }
                this.$click({
                    page_el_sn: s
                });
            }
        },
        changeHelpActivity(t) {
            var { item: e, index: a } = (0, i.g)(t);
            this.doClickLog(e);
            this.t('changeActivityNo', {
                item: e,
                index: a
            });
        },
        handleSearch: (0, i.t)(function (t) {
            var i = t.detail.value;
            this.s({
                searchValue: i
            });
            this.initData();
        }),
        initData() {
            this.identifier = null;
            this.loadMoreList(true);
        },
        loadMore() {
            this.loadMoreList();
        },
        formatItem: (t, i) => (
            i === t.helpSellUserNo ? ((t.label = '我的团订单'), (t.filterHelpSell = 1), (t.isSelf = true)) : ((t.label = t.ownerNickName + '的帮卖订单'), (t.filterHelpSell = '')),
            t
        ),
        loadMoreList(i) {
            if (void 0 === i) {
                i = false;
            }
            var { isLoading: a, activityNo: l, searchValue: s } = this;
            a ||
                this.s({
                    isLoading: true
                });
            var r = {
                hasMore: false,
                isLoading: false,
                helpSellActivityList: []
            };
            this.$baseRequest(
                t(
                    t({}, e.s),
                    {},
                    {
                        data: {
                            activityNo: l,
                            pageSize: 10,
                            keyword: s,
                            identifier: this.identifier
                        }
                    }
                )
            )
                .then((t) => {
                    var { totalOrderCount: e, list: a, hasNext: l, identifier: s } = (t || {}).result;
                    if (i) {
                        this.updateTotalCount(e);
                        r.helpSellActivityList = [];
                    }
                    this.identifier = s;
                    if (a && a.length > 0) {
                        var { helpSellActivityList: o } = this;
                        var h = a.map((t) => this.formatItem(t, this.selfUserNo));
                        r.helpSellActivityList = i ? h : o.concat(h);
                        r.hasMore = l;
                    }
                    this.s(r);
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isLoading: false
                    });
                });
        },
        updateTotalCount(t) {
            var { allUserItem: i } = this;
            i.orderCount = t;
            this.s({
                allUserItem: i
            });
        }
    }
});
</script>
<style>
.get {
    background: #fff;
    overflow: hidden;
    width: 100%;
}
.get .scroll-container {
    height: 50vh;
}
.get .ads {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 92rpx;
    justify-content: space-between;
    padding: 0 24rpx;
    width: 100%;
}
.get .ads .j2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
}
.get .ads .j2,
.get .ads .j2 .aki {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.get .ads .j2 .aki {
    max-width: 500rpx;
}
.get .ads .j2 .aki .geu {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.get .ads .j2 .dw6 {
    border-radius: 4rpx;
    display: inline-block;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 16rpx;
    padding: 0 4rpx;
}
.get .ads .j2 .dw6.elq {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.get .ads .j2 .dw6.gev {
    background-color: rgba(255, 103, 34, 0.12);
    color: #ff6722;
}
.get .ads .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 32rpx;
}
.get .a_4 {
    height: 68rpx;
    height: calc(env(safe-area-inset-bottom) + 20rpx);
}
</style>
