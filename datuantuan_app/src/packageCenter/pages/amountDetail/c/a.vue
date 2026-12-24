<template>
    <view>
        <p show slow @close="close" :title="freeze.desc" titleClass="bk_">
            <v @tap.native.stop.prevent="Br" class="np" slot="sup-title"></v>
            <v class="hji" slot="body">
                <v class="hjj">
                    <v class="mn">
                        <v class="hjk">订单号</v>
                        <v class="hjk">子订单号</v>
                        <v class="hjk">冻结金额</v>
                    </v>
                    <scroll-view scrollY class="dju">
                        <s @loadMore="Bo" :hasMore="hasNext" :loading="isLoading" noMoreText="" :rootMargin="100" v-if="freezeList.length > 0">
                            <v class="hjl" v-for="(item, index) in freezeList" :key="index">
                                <v class="hjk fbz">{{ item.parentOrderSn }}</v>

                                <v class="hjk fbz">{{ item.orderSn }}</v>

                                <v class="hjk fbz">{{ item.amount }}</v>
                            </v>
                        </s>
                        <bw hintText="暂无数据" v-else></bw>
                    </scroll-view>
                </v>
                <hw @confirm="Bm" confirmClass="f4n" okText="导出到邮箱" type="confirm"></hw>
            </v>
        </p>
        <wn @close="Bm" exportUrl="/api/ktt_export/order/async_high_risk_frozen_excel" v-if="showEmailDialog"></wn>
        <i overDialog @confirm="Br" confirmText="知道了" v-if="showGuide">
            <g externalClass="a0s" src="https://promotion.pddpic.com/promo/ktt/mht/bc7613.png.slim.png"></g>
        </i>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import s from '../../../../e/b4/h/b';
import wn from '../../../../mainAsy/a/cl/a';
import hw from '../../../$/c0';
import bw from '../../../../e/b4/f/c';
import __wtu_imp_i from '../../../../e/cl/b';
import g from '../../../../e/bz/d';
import __wtu_imp_a from '../../../../e/bv/e';
var i = require('../../../../c');
(0, i.p)({
    pageNum: 1,
    p: {
        freeze: [3, {}]
    },
    d: {
        freezeList: [],
        showEmailDialog: false,
        hasNext: true,
        isLoading: false,
        showGuide: false
    },
    lifetimes: {
        attached() {
            this.Bn();
        },
        detached() {
            this.$hideLoading();
        }
    },
    m: {
        Br() {
            this.s({
                showGuide: !this.showGuide
            });
        },
        close() {
            this.t('close');
        },
        Bm() {
            this.s({
                showEmailDialog: !this.showEmailDialog
            });
        },
        Bn() {
            this.pageNum = 1;
            this.Bp();
        },
        Bo: (0, i._)(function () {
            var that = this;
            var { hasNext: a, isLoading: s } = that;
            if (a && !s) {
                that.s({
                    isLoading: true
                });
                that.pageNum++;
                return (0, i.f)(that.Bp(), function () {
                    that.s({
                        isLoading: false
                    });
                });
            }
        }),
        Bp: (0, i._)(function () {
            var that = this;
            var a = that.pageNum;
            var { freezeList: s } = that;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt/safe/mall/risk/account/high_risk_order/query',
                        $c: true,
                        $s: true,
                        data: {
                            pageNum: a,
                            pageSize: 12
                        }
                    })
                    .catch(i.e),
                function (t) {
                    var h = (0, i.k)(t, 'list') || [];
                    var o = (0, i.k)(t, 'total') || 0;
                    var r = 1 === a ? h : [...s, ...h];
                    var u = r.length < o;
                    that.s({
                        hasNext: u,
                        freezeList: r
                    });
                }
            );
        })
    }
});
</script>
<style>
.hji {
    background-color: #fff;
}
.hji .hjj {
    height: 50vh;
    margin-left: auto;
    margin-right: auto;
    width: 686rpx;
}
.hji .hjj .mn {
    align-items: center;
    border-radius: 8rpx 0 0 0;
    display: flex;
    height: 66rpx;
    width: 100%;
}
.hji .hjj .mn .hjk {
    background: rgba(0, 0, 0, 0.02);
    border: 2rpx solid #f7f7f7;
    color: #58595b;
    font-size: 24rpx;
    height: 66rpx;
    line-height: 66rpx;
}
.hji .hjj .dju {
    height: calc(50vh - 66rpx);
    overflow-y: scroll;
}
.hji .hjj .hjl,
.hji .hjj .hjl .fbz {
    align-items: center;
    display: flex;
}
.hji .hjj .hjl .fbz {
    border: 2rpx solid #f7f7f7;
    border-top: none;
    color: #58595b;
    font-size: 24rpx;
    height: 96rpx;
}
.hji .hjj .fbz,
.hji .hjj .hjk {
    border-top: none;
    padding-left: 16rpx;
}
.hji .hjj .fbz:nth-of-type(1),
.hji .hjj .hjk:nth-of-type(1) {
    width: 262rpx;
}
.hji .hjj .fbz:nth-of-type(2),
.hji .hjj .hjk:nth-of-type(2) {
    border-left: none;
    border-right: none;
    width: 262rpx;
}
.hji .hjj .fbz:nth-of-type(3),
.hji .hjj .hjk:nth-of-type(3) {
    width: 162rpx;
}
.hji .f4n {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-left: auto;
    margin-right: auto;
    text-align: center;
    width: 702rpx;
}
.np {
    background-image: url('https://promotion.pddpic.com/promo/ktt/mht/b51f4e.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 8rpx;
    width: 40rpx;
}
.bk_ {
    align-items: center;
    display: flex;
}
.a0s {
    height: 488rpx;
    margin-left: auto;
    margin-right: auto;
    width: 500rpx;
}
</style>
