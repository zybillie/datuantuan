<template>
    <view>
        <p show slow @close="close" title="筛选">
            <v class="f2h" slot="body">
                <v class="t">查看时间</v>
                <v class="h3n">
                    <v
                        @tap.native="handleTapSpecificTime($event, { tapItem: item })"
                        :class="'h3o ' + (item.isActive && 'b8a')"
                        :data-tap-item="item"
                        v-for="(item, index) in specificTime"
                        :key="index"
                    >
                        {{ item.text }}
                    </v>
                </v>
                <block v-if="isCustom">
                    <v class="t">
                        <text class="h3m">最多可选最近{{ MAX_LIMIT }}天数据</text>
                    </v>
                    <v class="glt">
                        <picker
                            @change="handleBeginChange"
                            class="custom-time-picker"
                            :end="defaultEndTime"
                            headerText="请选择时间"
                            mode="date"
                            :start="defaultStartTime"
                            :value="startTime || defaultStartTime"
                        >
                            <v :class="'h3q ' + (isCustom && 'lz') + ' o5'">{{ startTime || '开始时间' }}</v>
                        </picker>
                        <v class="h3p"></v>
                        <picker
                            @change="handleEndChange"
                            class="custom-time-picker"
                            :end="defaultEndTime"
                            headerText="请选择时间"
                            mode="date"
                            :start="defaultStartTime"
                            :value="endTime || defaultEndTime"
                        >
                            <v :class="'h3q ' + (isCustom && 'lz') + ' o5'">{{ endTime || '结束时间' }}</v>
                        </picker>
                    </v>
                </block>
                <v class="t">跟团次数</v>
                <v class="glt">
                    <v class="h3q">
                        <input
                            @blur="changeValue"
                            @input="changeValue"
                            class="y4"
                            cursorSpacing="40"
                            data-path="orderCntMin"
                            placeholder="最低次数"
                            type="number"
                            :value="orderCntMin"
                        />
                    </v>
                    <v class="h3p"></v>
                    <v class="h3q">
                        <input
                            @blur="changeValue"
                            @input="changeValue"
                            class="y4"
                            cursorSpacing="40"
                            data-path="orderCntMax"
                            placeholder="最高次数"
                            type="number"
                            :value="orderCntMax"
                        />
                    </v>
                </v>
                <v class="t">消费总额</v>
                <v class="glt">
                    <v class="h3q">
                        <input
                            @blur="changeValue"
                            @input="changeValue"
                            class="y4"
                            cursorSpacing="40"
                            data-path="orderAmtMin"
                            placeholder="最低金额"
                            type="digit"
                            :value="orderAmtMin"
                        />
                    </v>
                    <v class="h3p"></v>
                    <v class="h3q">
                        <input
                            @blur="changeValue"
                            @input="changeValue"
                            class="y4"
                            cursorSpacing="40"
                            data-path="orderAmtMax"
                            placeholder="最高金额"
                            type="digit"
                            :value="orderAmtMax"
                        />
                    </v>
                </v>
                <v class="t">带来人数</v>
                <v class="glt">
                    <v class="h3q">
                        <input
                            @blur="changeValue"
                            @input="changeValue"
                            class="y4"
                            cursorSpacing="40"
                            data-path="bringCntMin"
                            placeholder="最低人数"
                            type="number"
                            :value="bringCntMin"
                        />
                    </v>
                    <v class="h3p"></v>
                    <v class="h3q">
                        <input
                            @blur="changeValue"
                            @input="changeValue"
                            class="y4"
                            cursorSpacing="40"
                            data-path="bringCntMax"
                            placeholder="最高人数"
                            type="number"
                            :value="bringCntMax"
                        />
                    </v>
                </v>
                <v class="bq_">
                    <v @tap.native="handleReset" class="btn eer">重置</v>
                    <v @tap.native="handleFinish" class="btn h3r">完成</v>
                </v>
                <v class="doa" :style="'height: ' + ($appData.areaBottom || 0) + 'rpx'"></v>
            </v>
        </p>
    </view>
</template>

<script>
import __wtu_imp_p from '../../../../e/b7/c';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/a');
var t = require('../../../../@babel/runtime/w');
var a = require('../../../../c');
var i = 86400000;
function r(e) {
    var t = e.getFullYear();
    var a = e.getMonth() + 1;
    var i = e.getDate();
    return t + '-' + (a < 10 ? '0' : '') + a + '-' + (i < 10 ? '0' : '') + i;
}
function n(e) {
    if ('string' != typeof e) {
        return new Date();
    }
    var t = e.split('-');
    var a = parseInt(t[0]);
    var i = parseInt(t[1]) - 1;
    var r = parseInt(t[2]);
    return new Date(a, i, r, 0, 0, 0);
}
function s(e) {
    var t = e.getFullYear();
    var a = e.getMonth();
    var i = e.getDate();
    return new Date(t, a, i, 0, 0, 0).getTime();
}
var l = new Date();
(0, a.p)({
    d: {
        MAX_LIMIT: 90,
        specificTime: [
            {
                text: '不限',
                titleText: '时间不限',
                isActive: true,
                key: 'total'
            },
            {
                text: '1天内',
                titleText: '1天内',
                isActive: false,
                key: 'day'
            },
            {
                text: '3天内',
                titleText: '3天内',
                isActive: false,
                key: 'three'
            },
            {
                text: '本周内',
                titleText: '本周内',
                isActive: false,
                key: 'week'
            },
            {
                text: '本月内',
                titleText: '本月内',
                isActive: false,
                key: 'month'
            },
            {
                text: '上个月',
                titleText: '上个月',
                isActive: false,
                key: 'last'
            },
            {
                text: '近90天',
                titleText: '近90天',
                isActive: false,
                key: '90days'
            },
            {
                text: '自定义',
                titleText: '自定义',
                isActive: false,
                key: 'custom'
            }
        ],
        startTime: '',
        endTime: '',
        isCustom: false,
        defaultStartTime: r(new Date(l - 7689600000)),
        defaultEndTime: r(l),
        orderCntMax: '',
        orderCntMin: '',
        orderAmtMax: '',
        orderAmtMin: '',
        bringCntMax: '',
        bringCntMin: ''
    },
    b: ['wx://component-export'],
    export() {
        return {
            resetTime: this.handleReset.bind(this)
        };
    },
    m: {
        handleTapSpecificTime(e) {
            var { key: i } = (0, a.g)(e, 'tapItem');
            var { specificTime: r } = this;
            this.s({
                specificTime: r.map((e) =>
                    t(
                        t({}, e),
                        {},
                        {
                            isActive: e.key === i
                        }
                    )
                ),
                isCustom: 'custom' === i
            });
        },
        handleBeginChange(e) {
            var { value: t } = (0, a.g)(e);
            this.timeAlign(t, true);
        },
        handleEndChange(e) {
            var { value: t } = (0, a.g)(e);
            this.timeAlign(t, false);
        },
        timeAlign(e, t) {
            var { startTime: a, endTime: i } = this;
            var { defaultStartTime: r, defaultEndTime: s } = this;
            var l = t ? i : a;
            l ? ([a, i] = [t ? e : a, t ? i : e]) : ((l = t ? s : r), ([a, i] = [t ? e : r, t ? s : e]));
            var d = n(l);
            var m = n(e);
            var o = (t ? m > d : m < d)
                ? {
                      startTime: e,
                      endTime: e
                  }
                : {
                      startTime: a,
                      endTime: i
                  };
            this.s(o);
        },
        handleReset() {
            var { specificTime: e } = this;
            this.s({
                specificTime: e.map((e, a) =>
                    t(
                        t({}, e),
                        {},
                        {
                            isActive: 0 === a
                        }
                    )
                ),
                startTime: '',
                endTime: '',
                isCustom: false,
                orderCntMax: '',
                orderCntMin: '',
                orderAmtMax: '',
                orderAmtMin: '',
                bringCntMax: '',
                bringCntMin: ''
            });
        },
        handleFinish() {
            var { isCustom: e, specificTime: t, startTime: r, endTime: l, orderCntMax: d, orderCntMin: m, orderAmtMax: o, orderAmtMin: u, bringCntMax: c, bringCntMin: T } = this;
            var g = t.find((e) => e.isActive) || {};
            var h = {
                text: e ? '自定义' : g.titleText || ''
            };
            var x = new a.bN();
            if (d || m) {
                if (m) {
                    x.add('onlyNumber', m, '请输入正确的最低次数');
                }
                if (d) {
                    x.add('onlyNumber', d, '请输入正确的最高次数');
                }
                if (d && m) {
                    x.add('maxValue', m, parseFloat(d), '最低次数不能大于最高次数');
                }
            }
            if (u || o) {
                if (u) {
                    x.add('shouldBePrice', u, '请输入正确的最低金额');
                }
                if (o) {
                    x.add('shouldBePrice', o, '请输入正确的最高金额');
                }
                if (u && o) {
                    x.add('maxValue', u, parseFloat(o), '最低金额不能大于最高金额');
                }
            }
            if (T || c) {
                if (T) {
                    x.add('onlyNumber', T, '请输入正确的最低人数');
                }
                if (c) {
                    x.add('onlyNumber', c, '请输入正确的最高人数');
                }
                if (T && c) {
                    x.add('maxValue', T, parseFloat(c), '最低人数不能大于最高人数');
                }
            }
            var v = x.validate();
            if (v) {
                this.$showToast({
                    title: v
                });
            } else {
                Object.assign(h, {
                    orderCntMax: d ? parseFloat(d) : null,
                    orderCntMin: m ? parseFloat(m) : null,
                    orderAmtMin: u ? Math.round(100 * parseFloat(u)) : null,
                    orderAmtMax: o ? Math.round(100 * parseFloat(o)) : null,
                    bringCntMin: T ? parseFloat(T) : null,
                    bringCntMax: c ? parseFloat(c) : null
                });
                if (e) {
                    var M = s(n(r));
                    var p = s(n(l));
                    p += 86399999;
                    Object.assign(h, {
                        startAt: M,
                        endAt: p
                    });
                } else {
                    Object.assign(
                        h,
                        (function (e) {
                            var t = new Date();
                            var a = s(t);
                            var r = null;
                            var n = null;
                            switch (e) {
                                case 'total':
                                    break;
                                case 'day':
                                    r = a;
                                    n = a + i - 1;
                                    break;
                                case 'three':
                                    r = a - 172800000;
                                    n = a + i - 1;
                                    break;
                                case 'week':
                                    r = a - ((t.getDay() || 7) - 1) * i;
                                    n = a + (7 - (t.getDay() || 7)) * i;
                                    n += 86399999;
                                    break;
                                case 'month':
                                    var l = t.getFullYear();
                                    var d = t.getMonth();
                                    r = new Date(l, d).getTime();
                                    n = new Date(l, d + 1).getTime() - 1;
                                    break;
                                case 'last':
                                    var m = t.getFullYear();
                                    var o = t.getMonth();
                                    0 === o
                                        ? ((r = new Date(m - 1, 11).getTime()), (n = new Date(m, o).getTime() - 1))
                                        : ((r = new Date(m, o - 1).getTime()), (n = new Date(m, o).getTime() - 1));
                                    break;
                                case '90days':
                                    r = a - 7689600000;
                                    n = a + i - 1;
                            }
                            return {
                                startAt: r,
                                endAt: n
                            };
                        })(g.key)
                    );
                }
                this.t('confirm', h);
            }
        },
        handleMove() {},
        close() {
            this.t('close');
        },
        changeValue(t) {
            var { path: i, value: r } = (0, a.g)(t);
            this.s(e({}, i, r));
        }
    }
});
</script>
<style>
.f2h {
    background-color: #fff;
    padding-top: 40rpx;
}
.f2h .t {
    color: #58595b;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-bottom: 24rpx;
    padding: 0 32rpx;
}
.f2h .t .h3m {
    color: #9c9c9c;
    font-size: 24rpx;
    padding-left: 12rpx;
}
.f2h .h3n {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 40rpx;
    padding-left: 32rpx;
}
.f2h .h3n .h3o {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-right: 16rpx;
    padding: 16rpx 0;
    position: relative;
    text-align: center;
    width: 160rpx;
}
.f2h .h3n .h3o:nth-child(n + 5) {
    margin-top: 24rpx;
}
.f2h .h3n .h3o.b8a {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.f2h .glt {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 40rpx;
    padding: 0 32rpx;
}
.f2h .glt .h3p {
    background: #9c9c9c;
    height: 2rpx;
    width: 20rpx;
}
.f2h .glt .h3q {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 1;
    width: 302rpx;
}
.f2h .glt .h3q.lz {
    color: #58595b;
}
.f2h .glt .h3q .y4 {
    color: #58595b;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
}
.f2h .glt .o5 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.f2h .bq_ {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.f2h .bq_ .btn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.f2h .bq_ .btn.eer {
    background: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.f2h .bq_ .btn.h3r {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
</style>
