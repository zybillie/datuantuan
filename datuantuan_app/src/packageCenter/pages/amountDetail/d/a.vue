<template>
    <view>
        <p show slow @close="close" title="限制详情">
            <v class="hjm" slot="body">
                <scroll-view enhanced scrollY class="bkr" :showScrollbar="false">
                    <s
                        @loadMore="loadMoreList"
                        :hasMore="hasMore"
                        :loading="isLoading"
                        noMoreBgColor="transparent"
                        noMoreText="没有更多了"
                        :rootMargin="200"
                        v-if="listData.length || hasMore"
                    >
                        <v class="e0r" v-for="(item, index) in listData" :key="index">
                            <v class="b25">
                                <text class="hjn">冻结金额：</text>
                                <text class="hjo">{{ item.amount }}</text>
                            </v>

                            <v class="b25">
                                <text class="hjn">限制说明文案：</text>
                                <text class="hjo">{{ item.subTypeDisplayReason }}</text>
                            </v>

                            <v class="b25">
                                <text class="hjn">限制开始时间：</text>
                                <text class="hjo">{{ item.freezeStartTime }}</text>
                            </v>

                            <v class="b25">
                                <text class="hjn">限制结束时间：</text>
                                <text class="hjo">{{ item.planEndTime }}</text>
                            </v>
                        </v>
                    </s>
                    <bw hintText="暂无数据" v-if="!listData.length && !isLoading && !hasMore"></bw>
                </scroll-view>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import s from '../../../../e/b4/h/b';
import __wtu_imp_t from '../../../../e/b4/a/a';
import bw from '../../../../e/b4/f/c';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
(0, t.p)({
    pageNum: 1,
    total: 0,
    d: {
        listData: [],
        isLoading: false,
        hasMore: true
    },
    lifetimes: {
        attached() {
            this.initList();
        }
    },
    m: {
        close() {
            this.t('close');
        },
        initList() {
            this.pageNum = 1;
            this.total = 0;
            this.s({
                list: [],
                hasMore: true,
                isLoading: false
            });
            this.loadMoreList();
        },
        loadMoreList: (0, t._)(function () {
            var that = this;
            var { listData: i, hasMore: s, isLoading: e } = that;
            if (s && !e) {
                that.s({
                    isLoading: true
                });
                var l = that.pageNum;
                return (0, t.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt/safe/mall/risk/account/installment_fulfillment/query',
                            $c: true,
                            data: {
                                page_num: l,
                                page_size: 20
                            }
                        })
                        .catch(t.e),
                    function (s) {
                        that.s({
                            isLoading: false
                        });
                        if (s) {
                            that.pageNum++;
                            var e = (0, t.k)(s, 'list') || [];
                            if (1 === l) {
                                that.total = (0, t.k)(s, 'total') || 0;
                            }
                            var o = 1 === l ? e : (i || []).concat(e);
                            that.s({
                                listData: o,
                                hasMore: o.length < that.total
                            });
                        }
                    }
                );
            }
        })
    }
});
</script>
<style>
.hjm {
    background-color: #f5f5f5;
}
.hjm .bkr {
    height: 70vh;
}
.hjm .e0r {
    background-color: #fff;
    padding: 32rpx;
}
.hjm .e0r:not(:last-child) {
    margin-bottom: 16rpx;
}
.hjm .e0r .b25 {
    align-items: flex-start;
    display: flex;
    line-height: 40rpx;
}
.hjm .e0r .b25:not(:last-child) {
    margin-bottom: 20rpx;
}
.hjm .e0r .hjn {
    color: #58595b;
    flex-shrink: 0;
    font-size: 28rpx;
    width: 200rpx;
}
.hjm .e0r .hjo {
    color: #151516;
    flex: 1;
    font-size: 28rpx;
    line-height: 40rpx;
    word-break: break-all;
}
</style>
