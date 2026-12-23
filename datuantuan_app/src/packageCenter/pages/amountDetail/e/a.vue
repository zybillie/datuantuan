<template>
    <view>
        <p show slow @close="close" title="限制详情">
            <v class="hjm" slot="body">
                <scroll-view enhanced scrollY class="bkr" :showScrollbar="false">
                    <s
                        @loadMore="loadMore"
                        :hasMore="hasMore"
                        :loading="isLoading"
                        noMoreBgColor="transparent"
                        noMoreText="没有更多了"
                        :rootMargin="200"
                        v-if="list.length || hasMore"
                    >
                        <v class="e0r" v-for="(item, index) in list" :key="index">
                            <v class="b25">
                                <text class="hjn">关联店铺名称：</text>
                                <text class="hjo">{{ item.relatedMallName }}</text>
                            </v>

                            <v class="b25">
                                <text class="hjn">限制原因：</text>
                                <text class="hjo">{{ item.reason }}</text>
                            </v>

                            <v class="b25">
                                <text class="hjn">限制金额：</text>
                                <text class="hjo">{{ item.amountH5 }}</text>
                            </v>

                            <v class="b25">
                                <text class="hjn">限制开始时间：</text>
                                <text class="hjo">{{ item.freezeStartTime }}</text>
                            </v>
                        </v>
                    </s>
                    <bw hintText="暂无数据" v-if="!list.length && !isLoading && !hasMore"></bw>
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
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var i = require('../../../../c');
var a = require('../../../c');
(0, i.p)({
    pageNum: 1,
    total: 0,
    d: {
        list: [],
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
                hasMore: true
            });
            this.loadList();
        },
        loadMore: (0, i._)(function () {
            var that = this;
            var { hasMore: a, isLoading: s } = that;
            if (a && !s) {
                that.pageNum++;
                return (0, i.a8)(that.loadList());
            }
        }),
        loadList: (0, i._)(function () {
            var that = this;
            var { list: e } = that;
            that.s({
                isLoading: true
            });
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        return (0, i.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, a.r),
                                        {},
                                        {
                                            data: {
                                                pageNum: that.pageNum,
                                                pageSize: 20
                                            }
                                        }
                                    )
                                )
                                .catch(i.e),
                            function (t) {
                                var a = (0, i.k)(t, 'list') || [];
                                that.total = (0, i.k)(t, 'total') || 0;
                                var o = 1 === that.pageNum ? a : [...e, ...a];
                                that.s({
                                    list: o,
                                    hasMore: o.length < that.total,
                                    isLoading: false
                                });
                            }
                        );
                    },
                    function () {
                        that.s({
                            isLoading: false
                        });
                    }
                )
            );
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
