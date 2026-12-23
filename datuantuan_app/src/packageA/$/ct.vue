<template>
    <view>
        <v @tap.native="onClick" :style="'color: ' + customTextColor" v-if="!hideText">{{ showText ? showText : value }}</v>
        <p overHeader slow @close="hide" bodyClass="gk" :show="show">
            <v class="w_" slot="body">
                <slot></slot>
                <v class="w-">
                    <v @tap.native="cancel" class="xa _">取消</v>
                    <v @tap.native="confirm" class="xa">确定</v>
                </v>
                <picker-view immediateChange @change="oK" :style="'width: 100%; height: ' + height + 'rpx;'" :value="dateTimeArrayIndex">
                    <picker-view-column v-if="!(columnIndex.length && !util.include(columnIndex, index))" v-for="(colArray, index) in dateTimeArray" :key="index">
                        <v class="tab-item" v-for="(item, index1) in colArray" :key="index1">{{ item }}</v>
                    </picker-view-column>
                </picker-view>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import __wtu_imp_a from '../../e/bv/e';
var e = require('./lk.js');
var t = require('../../c');
require('../../n/bh/a');
var a = 'year';
var r = 'date';
var i = 'hour';
(0, t.p)({
    p: {
        value: [0, ''],
        customTextColor: [0, '#000000'],
        disabled: [2, false],
        showText: [0, ''],
        startTime: [0, ''],
        endTime: [0, ''],
        height: [1, 500],
        hideText: [2, false],
        columnIndex: [4, []]
    },
    d: {
        show: false,
        startYear: (0, t.cX)().year,
        endYear: (0, t.cX)().year + 50,
        selectYear: null,
        selectMonth: null,
        selectDate: null,
        selectHour: null,
        selectMinute: null,
        dateTimeArray: [],
        dateTimeArrayIndex: [0, 0, 0, 0, 0],
        dateTimeText: ''
    },
    m: {
        init(a) {
            var { startTime: r, endTime: i } = this;
            this.lastArrayIndex = null;
            this.startTimeObjt = this.oV(r);
            this.endTimeObjt = this.oV(i);
            var s = this.oV(a);
            var { dateTimeArray: n, dateTimeArrayIndex: h } = this.oT(
                t.N.formatTime(Math.max(Math.min((0, e.f)(a), i ? (0, e.f)(i) : 1 / 0), r ? (0, e.f)(r) : 0) / 1000, 'YYYY/MM/dd hh:mm')
            );
            try {
                var { year: d, month: o, date: m, hour: u, minute: l } = this.oM(n, h);
                var y = d + '-' + o + '-' + m + ' ' + u + ':' + l;
                this.s(
                    {
                        dateTimeArray: n,
                        dateTimeText: y,
                        selectYear: s.year,
                        selectMonth: s.month,
                        selectDate: s.date,
                        selectHour: s.hour,
                        selectMinute: s.minute
                    },
                    () => {
                        this.s({
                            dateTimeArrayIndex: h
                        });
                    }
                );
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                (0, t.aJ)({
                    e: e,
                    msg: 'invalid time',
                    data: {
                        value: a,
                        startTimeObjt: this.startTimeObjt,
                        endTimeObjt: this.endTimeObjt,
                        data: this,
                        dateTimeArray: n,
                        dateTimeArrayIndex: h
                    }
                });
            }
        },
        onClick() {
            this.toggle(true);
        },
        cancel() {
            this.toggle(false);
        },
        confirm() {
            this.oJ();
            this.toggle(false);
        },
        hide() {
            this.s({
                show: false
            });
            this.t('hide');
        },
        toggle(e) {
            this.disabled ||
                (e && this.init(this.value),
                this.s({
                    show: e
                }),
                this.t(e ? 'show' : 'hide'));
        },
        oJ() {
            var { dateTimeArray: e, dateTimeArrayIndex: t } = this;
            var { year: a, month: r, date: i, hour: s, minute: n } = this.oM(e, t);
            this.t(
                'change',
                {
                    value: a + '-' + r + '-' + i + ' ' + s + ':' + n
                },
                {}
            );
        },
        oK(e) {
            this.lastArrayIndex || (this.lastArrayIndex = [...this.dateTimeArrayIndex]);
            var s = [...e.detail.value];
            var n = s.findIndex((e, t) => e !== this.lastArrayIndex[t]);
            if (s.filter((e, t) => e !== this.lastArrayIndex[t]).length > 1) {
                (0, t.aJ)({
                    e: e,
                    msg: 'batch update dateTimeArrayIndex',
                    data: {
                        value: e.detail.value,
                        dateTimeArrayIndex: this.lastArrayIndex
                    }
                });
            }
            this.lastArrayIndex = [...s];
            if (-1 !== n) {
                var h = s[n];
                var { dateTimeArray: d } = this;
                var o = [...d];
                var m = o[n][h];
                var u = this.oN(m, false);
                var l = this.oW(u, ['year', 'month', 'date', 'hour', 'minute'][n]);
                var y = this.oP(l, a);
                o[1] = this.oL(y.starRange, y.endRange, '月');
                o[1][s[1]] || (s[1] = 0);
                l.month = y.starRange + s[1];
                var T = this.oO(l.year, l.month);
                var c = this.oQ(l, T);
                o[2] = this.oL(c.starRange, c.endRange, '日');
                o[2][s[2]] || (s[2] = 0);
                l.date = c.starRange + s[2];
                var v = this.oR(l, r);
                o[3] = this.oL(v.starRange, v.endRange, '时');
                o[3][s[3]] || (s[3] = 0);
                l.hour = v.starRange + s[3];
                var g = this.oS(l, i);
                o[4] = this.oL(g.starRange, g.endRange, '分');
                o[4][s[4]] || (s[4] = 0);
                l.minute = g.starRange + s[4];
                this.s(
                    {
                        selectYear: l.year,
                        selectMonth: l.month,
                        selectDate: l.date,
                        selectHour: l.hour,
                        selectMinute: l.minute,
                        dateTimeArray: o
                    },
                    () => {
                        this.s({
                            dateTimeArrayIndex: s
                        });
                        if ('windows' === (0, t.b4)().platform && e.detail.value.join(',') !== s.join(',')) {
                            (0, t.aJ)({
                                e: e,
                                msg: 'dateTimeArrayIndex not match',
                                data: {
                                    value: e.detail.value,
                                    dateTimeArrayIndex: s,
                                    preDateTimeArray: d,
                                    dateTimeArray: o
                                }
                            });
                        }
                    }
                );
            }
        },
        oL(e, t, a, r) {
            if (void 0 === a) {
                a = '';
            }
            if (void 0 === r) {
                r = true;
            }
            for (var i = t || 0, s = [], n = e || 0; n <= i; n++) {
                a ? (r ? s.push('' + (n < 10 ? '0' + n : n) + a) : s.push('' + n + a)) : r ? s.push('' + (n < 10 ? '0' + n : n)) : s.push('' + n);
            }
            return s;
        },
        oM(e, t) {
            return {
                year: this.oN(e[0][t[0]]),
                month: this.oN(e[1][t[1]]),
                date: this.oN(e[2][t[2]]),
                hour: this.oN(e[3][t[3]]),
                minute: this.oN(e[4][t[4]])
            };
        },
        oN(e, t) {
            if (void 0 === t) {
                t = true;
            }
            var a = /[0-9]+/g;
            return t ? e.match(a) : Number(null == e ? void 0 : e.match(a));
        },
        oO: (e, a) => (0, t.cY)(e, a - 1),
        isSame(e, t, a) {
            if (void 0 === a) {
                a = 'year';
            }
            var s = e.year === t.year;
            var n = e.month === t.month;
            var h = e.date === t.date;
            var d = e.hour === t.hour;
            var o = e.minute === t.minute;
            var m = true;
            switch (a) {
                case 'month':
                    m = s && n;
                    break;
                case r:
                    m = s && n && h;
                    break;
                case i:
                    m = s && n && h && d;
                    break;
                case 'minute':
                    m = s && n && h && d && o;
                    break;
                default:
                    m = s;
            }
            return m;
        },
        oP(e, t) {
            var { startTimeObjt: a, endTimeObjt: r } = this;
            return {
                starRange: this.isSame(e, a, t) ? a.month : 1,
                endRange: this.isSame(e, r, t) ? r.month : 12
            };
        },
        oQ(e, t) {
            var { startTimeObjt: a, endTimeObjt: r } = this;
            var i = this.oO(e.year, e.month);
            return {
                starRange: this.isSame(e, a, 'month') ? a.date : 1,
                endRange: this.isSame(e, r, 'month') ? r.date : t || i
            };
        },
        oR(e, t) {
            var { startTimeObjt: a, endTimeObjt: r } = this;
            return {
                starRange: this.isSame(e, a, t) ? a.hour : 0,
                endRange: this.isSame(e, r, t) ? r.hour : 23
            };
        },
        oS(e, t) {
            var { startTimeObjt: a, endTimeObjt: r } = this;
            return {
                starRange: this.isSame(e, a, t) ? a.minute : 0,
                endRange: this.isSame(e, r, t) ? r.minute : 59
            };
        },
        oT(e) {
            var { endYear: t } = this;
            var { startTimeObjt: s, endTimeObjt: n } = this;
            var h = [];
            var d = [];
            var o = this.oU();
            var m = e ? this.oV(e) : o;
            h[0] = this.oL(s.year || 1970, n.year || t, '年');
            d[0] = h[0].indexOf(m.year + '年');
            var u = this.oP(m, a);
            h[1] = this.oL(u.starRange, u.endRange, '月');
            d[1] = h[1].indexOf((m.month < 10 ? '0' + m.month : m.month) + '月');
            var l = this.oQ(m);
            h[2] = this.oL(l.starRange, l.endRange, '日');
            d[2] = h[2].indexOf((m.date < 10 ? '0' + m.date : m.date) + '日');
            var y = this.oR(m, r);
            h[3] = this.oL(y.starRange, y.endRange, '时');
            d[3] = h[3].indexOf((m.hour < 10 ? '0' + m.hour : m.hour) + '时');
            var T = this.oS(m, i);
            h[4] = this.oL(T.starRange || 0, T.endRange || 59, '分');
            d[4] = h[4].indexOf((m.minute < 10 ? '0' + m.minute : m.minute) + '分');
            return {
                dateTimeArray: h,
                dateTimeArrayIndex: d
            };
        },
        oU() {
            var e = (0, t.cX)();
            return {
                year: e.year,
                month: e.month + 1,
                date: e.date,
                hour: e.hours,
                minute: e.minutes,
                second: e.seconds
            };
        },
        oV(e) {
            if (!e) {
                return {};
            }
            var t = this.oU();
            try {
                var a = e.split(' ')[0];
                var r = [];
                if (a) {
                    r = a.split(/[-/]/).map((e) => Number(e));
                }
                var i = e.split(' ')[1];
                var s = [];
                if (i) {
                    s = i.split(':').map((e) => Number(e));
                }
                var n = [...r, ...s];
                return {
                    year: n[0],
                    month: n[1],
                    date: n[2],
                    hour: n[3],
                    minute: n[4],
                    second: n[5]
                };
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                return t;
            }
        },
        oW(e, t) {
            var a = {
                year: this.selectYear,
                month: this.selectMonth,
                date: this.selectDate,
                hour: this.selectHour,
                minute: this.selectMinute
            };
            a[t] = e;
            return a;
        }
    }
});
</script>
<style>
.gk {
    border-radius: 0 !important;
}
.w_ {
    background-color: #fff;
    position: relative;
    text-align: center;
}
.w_ .w- {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 100rpx;
    justify-content: space-between;
}
.w_ .xa {
    color: var(--theme-color-green, #07c160);
    font-size: 32rpx;
    height: 100%;
    line-height: 100rpx;
    padding: 0 40rpx;
}
.w_ .xa._ {
    color: #9c9c9c;
}
.w_ .tab-item {
    color: #151516;
    line-height: 70rpx;
}
</style>
