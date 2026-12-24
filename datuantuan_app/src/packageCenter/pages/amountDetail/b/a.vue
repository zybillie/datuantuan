<template>
    <view>
        <p show slow @close="close" :title="freeze.desc">
            <v class="hji" slot="body">
                <v class="fo">
                    <text @tap="toggleDateSelector" class="t">{{ freezeTimeStartStr }} - {{ freezeTimeEndStr }}</text>
                    <a src="wx/6c48" vClass="gp"></a>
                </v>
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

                                <v class="hjk fbz">{{ item.freezeAmount / 100 }}</v>
                            </v>
                        </s>
                        <bw hintText="暂无数据" v-else></bw>
                    </scroll-view>
                </v>
                <hw @confirm="Bm" confirmClass="f4n" okText="导出到邮箱" type="confirm"></hw>
            </v>
        </p>
        <rd @confirm="Bq" @hide="toggleDateSelector" :defaultDateOptions="defaultDateOptions" :show="dateSelectorVisible"></rd>
        <wn @close="Bm" :exportParams="exportParams" exportUrl="/api/ktt_export/order/async_freeze_preview_excel" v-if="showEmailDialog"></wn>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import rd from '../../../$/cr';
import __wtu_imp_s from '../../../../e/b4/h/b';
import wn from '../../../../mainAsy/a/cl/a';
import hw from '../../../$/c0';
import bw from '../../../../e/b4/f/c';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../$/cq');
var i = (e) => {
    var { type: t } = e;
    var i = 0;
    if (1 === t) {
        i = 1;
    }
    if (9 === t) {
        i = 6;
    }
    return i;
};
(0, e.p)({
    pageNumber: 1,
    p: {
        freeze: [3, {}]
    },
    d: {
        defaultDateOptions: [t.D.CUSTOM, t.D.THREE_DAYS, t.D.THIS_WEEK, t.D.LAST_MONTH, t.D.THIS_MONTH],
        freezeList: [],
        freezeTimeStart: 0,
        freezeTimeEnd: 0,
        freezeTimeStartStr: '',
        freezeTimeEndStr: '',
        dateSelectorVisible: false,
        showEmailDialog: false,
        hasNext: true,
        exportParams: {},
        isLoading: false
    },
    lifetimes: {
        attached() {
            this.getTime((0, e.fE)(), (0, e.gD)());
            this.Bn();
        },
        detached() {
            this.$hideLoading();
        }
    },
    m: {
        close() {
            this.t('close');
        },
        getTime(t, r) {
            var { freeze: a } = this;
            this.s({
                freezeTimeStart: t,
                freezeTimeEnd: r,
                freezeTimeStartStr: e.N.formatTime(t / 1000, 'YYYY/MM/dd'),
                freezeTimeEndStr: e.N.formatTime(r / 1000, 'YYYY/MM/dd'),
                exportParams: {
                    freezeTimeStart: t,
                    freezeTimeEnd: r,
                    freezeReason: i(a)
                }
            });
        },
        toggleDateSelector() {
            this.s({
                dateSelectorVisible: !this.dateSelectorVisible
            });
        },
        Bm() {
            this.s({
                showEmailDialog: !this.showEmailDialog
            });
        },
        Bn() {
            this.pageNumber = 1;
            this.Bp();
        },
        Bo: (0, e._)(function () {
            var that = this;
            var { hasNext: i, isLoading: r } = that;
            if (i && !r) {
                that.s({
                    isLoading: true
                });
                that.pageNumber++;
                return (0, e.f)(that.Bp(), function () {
                    that.s({
                        isLoading: false
                    });
                });
            }
        }),
        Bp: (0, e._)(function () {
            var that = this;
            var r = that.pageNumber;
            var { freezeTimeStart: a, freezeTimeEnd: s, freeze: f, freezeList: m } = that;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_penalty/freeze/query/list',
                        $c: true,
                        $s: true,
                        data: {
                            pageNumber: r,
                            pageSize: 12,
                            freezeTimeStart: a,
                            freezeTimeEnd: s,
                            freezeReason: i(f)
                        }
                    })
                    .catch(e.e),
                function (i) {
                    var a = (0, e.k)(i, 'result.list') || [];
                    var s = (0, e.k)(i, 'result.hasNext') || false;
                    var f = 1 === r ? a : [...m, ...a];
                    that.s({
                        hasNext: s,
                        freezeList: f
                    });
                }
            );
        }),
        Bq(t) {
            var { startDate: i, endDate: r } = (0, e.g)(t);
            this.getTime(i, r);
            this.s({
                dateSelectorVisible: false
            });
            this.Bn();
        }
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
.hji .fo {
    align-items: center;
    box-shadow: inset 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    display: flex;
    height: 80rpx;
    justify-content: center;
    margin-bottom: 32rpx;
    width: 750rpx;
}
.hji .fo .t {
    color: #58595b;
    font-size: 28rpx;
}
.hji .fo .gp {
    height: 16rpx;
    margin-left: 8rpx;
    width: 16rpx;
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
</style>
