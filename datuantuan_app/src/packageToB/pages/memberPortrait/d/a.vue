<template>
    <view>
        <v class="list-container">
            <v class="abd" v-if="list.length">
                <v class="abe" v-for="(item, index) in list" :key="index">
                    <j externalClass="fj" :src="item.goodsPic"></j>

                    <v class="agc">
                        <v class="d0">{{ item.goodsName }}</v>
                        <v class="abh">已购买{{ item.buyTimes }}次</v>
                    </v>
                </v>
            </v>
            <v class="tz" v-else-if="!loading">
                <v class="t0 tt">
                    <bw bottomMarginRatio="0" hintText="" type="goods"></bw>
                </v>
                <v class="t1">暂无常买商品</v>
                <v class="t1">（购买两次及以上商品）</v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import bw from '../../../../e/b4/f/c';
import __wtu_imp_a from '../../../../e/bv/e';
var i = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var a = require('../../../c');
(0, t.p)({
    p: {
        followerUserNo: [
            0,
            '',
            function () {
                this.initData();
            }
        ],
        activeTab: [
            1,
            -1,
            function () {
                this.initData();
            }
        ]
    },
    d: {
        list: [],
        loading: false
    },
    m: {
        initData() {
            var { followerUserNo: i, activeTab: t } = this;
            if (t === a.bc.value && i) {
                this.loadMore();
            }
        },
        loadMore: (0, t._)(function () {
            var that = this;
            if (!that.loading) {
                that.s({
                    loading: true
                });
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            return (0, t.f)(
                                (0, t.b)(
                                    i(
                                        i({}, a.bd),
                                        {},
                                        {
                                            data: {
                                                followerUserNo: that.followerUserNo
                                            }
                                        }
                                    )
                                ),
                                function (i) {
                                    var t = (i || {}).goodsStatsList || [];
                                    if (t.length) {
                                        that.s({
                                            list: t,
                                            loading: false
                                        });
                                    } else {
                                        that.s({
                                            loading: false
                                        });
                                    }
                                }
                            );
                        },
                        function () {
                            that.s({
                                loading: false
                            });
                        }
                    )
                );
            }
        })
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
.list-container {
    background-color: #fff;
}
.abe {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
    width: 100%;
}
.abe .fj {
    border-radius: 8rpx;
    height: 176rpx;
    margin-right: 24rpx;
    overflow: hidden;
    width: 176rpx;
}
.abe .agc {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    font-size: 28rpx;
    justify-content: space-between;
    line-height: 40rpx;
}
.abe .agc .d0 {
    color: #151516;
}
.abe .agc .abh {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.tz {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 240rpx 0;
    width: 100%;
}
.tz .t1:first-of-type {
    margin-bottom: 8rpx;
    margin-top: -32rpx;
}
.tz .t1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.tt {
    display: block;
    height: 260rpx;
    min-height: 0;
    width: 260rpx;
}
</style>
