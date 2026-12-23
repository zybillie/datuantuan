<template>
    <view>
        <v class="ach">
            <v class="aci" :style="'top: ' + stickyTop">
                <v
                    @tap.native="switchTab($event, { type: item.type })"
                    :class="'tab-item ' + (item.type === selectedTabType ? 'lz' : '')"
                    :data-type="item.type"
                    v-for="(item, index) in showTimeLine ? TAB_CONFIG_V2 : TAB_CONFIG"
                    :key="index"
                >
                    <text class="d4">{{ item.value }}</text>
                </v>
            </v>
            <v v-if="selectedTabType === 3">
                <cm activeTab="0" :followerUserNo="helpSellUserNo"></cm>
            </v>
            <v class="acj" v-else-if="activityList.length">
                <s @loadMore="loadMoreList" :hasMore="hasMore" :loading="loading" :noMoreBgColor="'transparent'">
                    <v @tap.native="nvToChainDetail($event, { index })" class="ack" :data-index="index" v-for="(item, index) in activityList" :key="index">
                        <v class="_a">{{ item.activityTitle }}</v>

                        <v class="qb" v-if="item.goodsMaxPrice">
                            <text class="acl">¥</text>
                            <text class="dj">{{ item.priceRangeYuan }}</text>
                        </v>

                        <v class="acm">
                            <v class="acn" v-for="(el, idx) in item.goodsPicList" :key="idx">
                                <j externalClass="aco" mode="aspectFill" :src="el.picUrl" v-if="el.type === 0"></j>
                            </v>
                        </v>

                        <v class="acp">
                            <v class="acq">
                                <v class="dj">{{ item.helpSellOrderAmountYuan }}</v>
                                <v class="lj">帮卖金额(元)</v>
                            </v>
                            <v class="acq">
                                <v class="dj">{{ item.helpSellOrderCnt }}</v>
                                <v class="lj">帮卖订单数(单)</v>
                            </v>
                            <v class="acq">
                                <v class="dj">{{ item.commissionInYuan }}</v>
                                <v class="lj">已获佣金(元)</v>
                            </v>
                        </v>
                    </v>
                </s>
            </v>
            <v class="acr empty-wrap-external" v-else-if="ready">
                <v class="k1 tt">
                    <bw bottomMarginRatio="0" hintText="" type="default"></bw>
                </v>
                <v class="acs">暂无数据</v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import s from '../../e/b4/h/b';
import cm from './b7';
import bw from '../../e/b4/f/c';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
var t = function (t) {
    if (void 0 === t) {
        t = {};
    }
    var a = e.N.price(t.goodsMaxPrice, 100);
    var i = e.N.price(t.goodsMinPrice, 100);
    t.priceRangeYuan = t.goodsMinPrice === t.goodsMaxPrice ? a : i + '-' + a;
    t.commissionInYuan = e.N.price(t.commissionIn, 100);
    t.helpSellOrderAmountYuan = e.N.price(t.helpSellOrderAmount, 100);
    return t;
};
(0, e.p)({
    externalClasses: ['empty-wrap-external'],
    p: {
        helpSellUserNo: [
            0,
            '',
            function (e) {
                if (e) {
                    this.loadMoreList();
                }
            }
        ],
        stickyTop: [0, ''],
        showTimeLine: [2, false]
    },
    page: 1,
    d: {
        TAB_CONFIG: [
            {
                value: '复制帮卖',
                type: 1
            },
            {
                value: '分享帮卖',
                type: 2
            }
        ],
        selectedTabType: 1,
        TAB_CONFIG_V2: [
            {
                value: '复制帮卖',
                type: 1
            },
            {
                value: '分享帮卖',
                type: 2
            },
            {
                value: '动态',
                type: 3
            }
        ],
        hasMore: true,
        activityList: [],
        loading: false,
        ready: false
    },
    lifetimes: {
        created() {
            this.page = 1;
        }
    },
    m: {
        switchTab(t) {
            var { type: a } = (0, e.g)(t);
            if (this.selectedTabType !== a) {
                this.page = 1;
                this.s({
                    selectedTabType: a,
                    hasMore: true,
                    activityList: [],
                    ready: false
                });
                if (3 !== a) {
                    this.loadMoreList();
                }
            }
        },
        loadMoreList() {
            var { loading: e, hasMore: a, activityList: i, selectedTabType: s } = this;
            if (!e && a) {
                this.s({
                    loading: true
                });
                var l = 1 === this.page;
                this.$baseRequest({
                    url: '/api/ktt_gateway/business/statistics/activity/help_sell/activity_data',
                    method: 'GET',
                    $c: true,
                    $s: true,
                    data: {
                        pageNumber: this.page++,
                        pageSize: 5,
                        helpSellUserNo: this.helpSellUserNo,
                        helpSellType: s
                    }
                })
                    .then((e) => {
                        if (e) {
                            var { activityDataVolist: a = [] } = e.result || {};
                            this.s({
                                activityList: (l ? [] : i).concat(a.map(t)),
                                hasMore: !!a.length,
                                loading: false,
                                ready: true
                            });
                        } else {
                            this.s({
                                loading: false,
                                ready: true
                            });
                        }
                    })
                    .catch(() => {
                        this.s({
                            ready: true
                        });
                    });
            }
        },
        nvToChainDetail(t) {
            var { index: a } = (0, e.g)(t);
            var { activityNo: i, activityStatus: s, displayType: l } = this.activityList[a];
            if (i) {
                s !== e.M.DELETE
                    ? (0, e.bK)(i, {
                          displayType: l
                      })
                    : (0, e.h)({
                          title: '该团已删除',
                          icon: 'none'
                      });
            }
        }
    }
});
</script>
<style>
.ach {
    min-height: 748rpx;
}
.ach .aci {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    position: -webkit-sticky;
    position: sticky;
    z-index: 1;
}
.ach .aci .tab-item {
    color: #58595b;
    flex: 1;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 96rpx;
    position: relative;
    text-align: center;
}
.ach .aci .tab-item .d4 {
    border-bottom: 4rpx solid transparent;
    display: inline-block;
    height: 100%;
}
.ach .aci .tab-item.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.ach .aci .tab-item.lz .d4 {
    border-color: var(--theme-color-green, #07c160);
}
.ach .acj {
    background-color: #f0f0f0;
    padding: 24rpx;
}
.ach .acj .ack {
    background-color: #fff;
    border-radius: 8rpx;
}
.ach .acj .ack:not(:first-child) {
    margin-top: 24rpx;
}
.ach .acj .ack ._a {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 42rpx;
    padding: 24rpx 32rpx 0;
    word-break: break-word;
}
.ach .acj .ack .qb {
    color: #ff6722;
    line-height: 1;
    padding: 16rpx 32rpx 24rpx;
}
.ach .acj .ack .qb .acl {
    font-size: 28rpx;
    font-weight: 700;
}
.ach .acj .ack .qb .dj {
    font-size: 40rpx;
    font-weight: 700;
}
.ach .acj .ack .acm {
    display: flex;
    flex-wrap: wrap;
    padding-left: 24rpx;
}
.ach .acj .ack .acm .acn:not(:first-child) {
    margin-left: 12rpx;
}
.ach .acj .ack .acm .acn .aco {
    border-radius: 8rpx;
    height: 212rpx;
    overflow: hidden;
    width: 212rpx;
}
.ach .acj .ack .acp {
    display: flex;
}
.ach .acj .ack .acp .acq {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 128rpx;
    line-height: 1;
}
.ach .acj .ack .acp .acq .dj {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    padding-top: 24rpx;
}
.ach .acj .ack .acp .acq .lj {
    color: #9c9c9c;
    font-size: 28rpx;
    padding-top: 12rpx;
}
.ach .acr {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    height: 900rpx;
    justify-content: center;
}
.ach .acr .k1 {
    height: 260rpx;
    width: 260rpx;
}
.ach .acr .acs {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.ach .tt {
    flex-grow: unset;
    min-height: 0;
    position: relative;
}
</style>
