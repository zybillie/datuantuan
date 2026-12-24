<template>
    <view>
        <v>
            <picker @change="ae0" @columnchange="oK" :disabled="disabled" mode="multiSelector" :range="dateTimeArray" :value="dateTimeArrayIndex">
                <slot></slot>
            </picker>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/a');
var t = require('../../c');
var a = 'year';
var r = 'month';
var i = 'date';
var h = 'hour';
var s = 'minute';
var n = 'dateTime';
var d = 'date';
(0, t.p)({
    p: {
        value: [
            0,
            '',
            function (e) {
                this.init(e);
            }
        ],
        startTime: [
            0,
            '',
            function () {
                this.init(this.value);
            }
        ],
        endTime: [
            0,
            '',
            function () {
                this.init(this.value);
            }
        ],
        pickerMode: [0, d],
        customStartTime: [0, '']
    },
    d: {
        startYear: (0, t.cX)().year,
        endYear: (0, t.cX)().year + 50,
        selectYear: null,
        selectMonth: null,
        selectDate: null,
        selectHour: null,
        selectMinute: null,
        dateTimeArray: [],
        dateTimeArrayIndex: [0, 0, 0, 0, 0],
        dateTimeText: '',
        startTimeObj: {
            year: 2019,
            month: 10,
            date: 1,
            hour: 0,
            minute: 0
        },
        endTimeObj: {}
    },
    lifetimes: {
        attached() {
            this.init(this.value);
        }
    },
    m: {
        init(e) {
            var { customStartTime: t, startTimeObj: a } = this;
            if (t) {
                var r = this.oV(t);
                this.s({
                    startTimeObj: Object.assign(a, r)
                });
            }
            var i = this.oV(e);
            var { dateTimeArray: h, dateTimeArrayIndex: s } = this.oT(e);
            this.s({
                dateTimeArray: h,
                dateTimeArrayIndex: s,
                dateTimeText: this.dateTimeText(h, s),
                selectYear: i.year,
                selectMonth: i.month,
                selectDate: i.date,
                selectHour: i.hour,
                selectMinute: i.minute
            });
        },
        ae0(e) {
            var { dateTimeArray: a, pickerMode: r } = this;
            var i = (0, t.g)(e, 'value');
            var h = this.displayText({
                pickerMode: r,
                dateTimeArray: a,
                dateTimeArrayIndex: i
            });
            this.s({
                dateTimeArrayIndex: (0, t.g)(e, 'value'),
                value: h
            });
            this.t('change', {
                value: h
            });
        },
        oK(e) {
            var { dateTimeArray: s } = this;
            var n = (0, t.g)(e, 'column');
            var d = (0, t.g)(e, 'value');
            var m = s[n][d];
            var o = this.oN(m, false);
            var u = {};
            if (n === this.ae6(a)) {
                u = this.oW(o, a);
                this.setMonth({
                    dateTimeArray: s,
                    curTimeObj: u
                });
            } else {
                if (n === this.ae6(r)) {
                    (u = this.oW(o, r)),
                        this.setMonth({
                            dateTimeArray: s,
                            curTimeObj: u
                        });
                } else {
                    n === this.ae6(i)
                        ? ((u = this.oW(o, i)),
                          this.ae7({
                              dateTimeArray: s,
                              curTimeObj: u
                          }))
                        : n === this.ae6(h) &&
                          ((u = this.oW(o, h)),
                          this.ae7({
                              dateTimeArray: s,
                              curTimeObj: u
                          }));
                }
            }
            this.s({
                selectYear: u.year,
                selectMonth: u.month,
                selectDate: u.date,
                selectHour: u.hour,
                selectMinute: u.minute,
                dateTimeArray: s
            });
        },
        oL(e, t, a, r) {
            if (void 0 === a) {
                a = '';
            }
            if (void 0 === r) {
                r = true;
            }
            for (var i = t || 0, h = [], s = e || 0; s <= i; s++) {
                a ? (r ? h.push('' + (s < 10 ? '0' + s : s) + a) : h.push('' + s + a)) : r ? h.push('' + (s < 10 ? '0' + s : s)) : h.push('' + s);
            }
            return h;
        },
        ae1(e, t) {
            return this.pickerMode === d
                ? {
                      year: this.oN(e[0][t[0]]),
                      month: this.oN(e[1][t[1]]),
                      date: this.oN(e[2][t[2]])
                  }
                : {
                      year: this.oN(e[0][t[0]]),
                      month: this.oN(e[1][t[1]]),
                      date: this.oN(e[2][t[2]]),
                      hour: this.oN(e[3][t[3]]),
                      minute: this.oN(e[4][t[4]])
                  };
        },
        oN(e, t) {
            if (void 0 === e) {
                e = '';
            }
            if (void 0 === t) {
                t = true;
            }
            var a = /[0-9]+/g;
            return t ? e.match(a) : Number(e.match(a));
        },
        oO: (e, a) => (0, t.cY)(e, a - 1),
        ae2(e) {
            var a = e.month > 0 ? e.month - 1 : 0;
            return (0, t.dA)(e.year || 2000, a, e.date || 1, e.hour || 0, e.minute || 0);
        },
        ae3(e) {
            var { startTimeObj: t, endTimeObj: a } = this;
            return {
                starRange:
                    t &&
                    t.month &&
                    this.ae2({
                        year: e.year
                    }) < this.ae2(t)
                        ? t.month
                        : 1,
                endRange:
                    a &&
                    a.month &&
                    this.ae2(a) <
                        this.ae2({
                            year: e.year
                        })
                        ? a.month
                        : 12
            };
        },
        ae4(e) {
            var { startTimeObj: t, endTimeObj: a } = this;
            var r = this.oO(e.year, e.month);
            return {
                starRange:
                    t &&
                    t.date &&
                    this.ae2({
                        year: e.year,
                        month: e.month
                    }) < this.ae2(t)
                        ? t.date
                        : 1,
                endRange:
                    a &&
                    a.month &&
                    this.ae2(a) <
                        this.ae2({
                            year: e.year,
                            month: e.month
                        })
                        ? a.month
                        : r
            };
        },
        oR(e) {
            var { startTimeObj: t, endTimeObj: a } = this;
            return {
                starRange:
                    t &&
                    t.hour &&
                    this.ae2({
                        year: e.year,
                        month: e.month,
                        date: e.month
                    }) < this.ae2(t)
                        ? t.hour
                        : 0,
                endRange:
                    a &&
                    a.hour &&
                    this.ae2(a) <
                        this.ae2({
                            year: e.year,
                            month: e.month,
                            date: e.date
                        })
                        ? a.hour
                        : 23
            };
        },
        oS(e) {
            var { startTimeObj: t, endTimeObj: a } = this;
            return {
                starRange:
                    t &&
                    t.minute &&
                    this.ae2({
                        year: e.year,
                        month: e.month,
                        date: e.month,
                        hour: e.hour
                    }) < this.ae2(t)
                        ? t.minute
                        : 0,
                endRange:
                    a &&
                    a.minute &&
                    this.ae2(a) <
                        this.ae2({
                            year: e.year,
                            month: e.month,
                            date: e.month,
                            hour: e.hour
                        })
                        ? a.minute
                        : 59
            };
        },
        oT(e) {
            var { pickerMode: t } = this;
            var a = [];
            var r = [];
            var i = this.oV(e);
            this.ae9({
                dateTimeArray: a,
                dateTimeArrayIndex: r,
                curTimeObj: i
            });
            this.ae_({
                dateTimeArray: a,
                dateTimeArrayIndex: r,
                curTimeObj: i
            });
            this.afa({
                dateTimeArray: a,
                dateTimeArrayIndex: r,
                curTimeObj: i
            });
            t === d ||
                (this.afb({
                    dateTimeArray: a,
                    dateTimeArrayIndex: r,
                    curTimeObj: i
                }),
                this.afc({
                    dateTimeArray: a,
                    dateTimeArrayIndex: r,
                    curTimeObj: i
                }));
            return {
                dateTimeArray: a,
                dateTimeArrayIndex: r
            };
        },
        _ae5(e) {
            var a = (0, t.cX)(e || new Date());
            return {
                year: a.year,
                month: a.month + 1,
                date: a.date,
                hour: a.hours,
                minute: a.minutes,
                second: a.seconds,
                millisecond: a.milliseconds
            };
        },
        oV(e) {
            var a = this._ae5();
            if (!e) {
                return a;
            }
            try {
                return this._ae5((0, t.bW)(e));
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                return a;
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
        },
        displayText(e) {
            var { pickerMode: t, dateTimeArray: a, dateTimeArrayIndex: r } = e;
            var { year: i, month: h, date: s, hour: m, minute: o } = this.ae1(a, r);
            var u = '';
            t === d ? (u = i + '-' + h + '-' + s) : t === n && (u = i + '-' + h + '-' + s + ' ' + m + ':' + o);
            return u;
        },
        ae6(t, m) {
            var o = {};
            (m = m || this.pickerMode || n) === d ? (o = e(e(e({}, a, 0), r, 1), i, 2)) : m === n && (o = e(e(e(e(e({}, a, 0), r, 1), i, 2), h, 3), s, 4));
            return o[t];
        },
        setMonth(e) {
            var { dateTimeArray: t, curTimeObj: a } = e;
            var { starRange: i, endRange: h } = this.ae3(a);
            t[this.ae6(r)] = this.oL(i, h, '月');
            this.setDate({
                dateTimeArray: t,
                curTimeObj: a
            });
        },
        setDate(e) {
            var { dateTimeArray: t, curTimeObj: a } = e;
            var { starRange: r, endRange: h } = this.ae4(a);
            t[this.ae6(i)] = this.oL(r, h, '日');
            this.ae7({
                dateTimeArray: t,
                curTimeObj: a
            });
        },
        ae7(e) {
            var { dateTimeArray: t, curTimeObj: a } = e;
            var { starRange: r, endRange: i } = this.oR(a);
            t[this.ae6(h)] = this.oL(r, i, '时');
            this.ae8({
                dateTimeArray: t,
                curTimeObj: a
            });
        },
        ae8(e) {
            var { dateTimeArray: t, curTimeObj: a } = e;
            var { starRange: r, endRange: i } = this.oS(a);
            var h = 0 === i ? 0 : i || 59;
            t[this.ae6(s)] = this.oL(r || 0, h, '分');
        },
        dateTimeText(e, t) {
            var { year: a, month: r, date: i, hour: h, minute: s } = this.ae1(e, t);
            return this.pickerMode === d ? a + '-' + r + '-' + i : a + '-' + r + '-' + i + ' ' + h + ':' + s;
        },
        ae9(e) {
            var { dateTimeArray: t, dateTimeArrayIndex: r, curTimeObj: i } = e;
            var { endYear: h, startTimeObj: s, endTimeObj: n } = this;
            var d = this.ae6(a);
            t[d] = this.oL(s.year || 2000, n.year || h, '年');
            r[d] = t[d].indexOf(i.year + '年');
        },
        ae_(e) {
            var { dateTimeArray: t, dateTimeArrayIndex: a, curTimeObj: i } = e;
            var h = this.ae3(i);
            var s = this.ae6(r);
            t[s] = this.oL(h.starRange, h.endRange, '月');
            a[s] = t[s].indexOf((i.month < 10 ? '0' + i.month : i.month) + '月');
        },
        afa(e) {
            var { dateTimeArray: t, dateTimeArrayIndex: a, curTimeObj: r } = e;
            var h = this.ae4(r);
            t[this.ae6(i)] = this.oL(h.starRange, h.endRange, '日');
            a[2] = t[2].indexOf((r.date < 10 ? '0' + r.date : r.date) + '日');
        },
        afb(e) {
            var { dateTimeArray: t, dateTimeArrayIndex: a, curTimeObj: r } = e;
            var s = this.oR(r, i);
            var n = this.ae6(h);
            t[n] = this.oL(s.starRange, s.endRange, '时');
            a[n] = t[n].indexOf((r.hour < 10 ? '0' + r.hour : r.hour) + '时');
        },
        afc(e) {
            var { dateTimeArray: t, dateTimeArrayIndex: a, curTimeObj: r } = e;
            var i = this.oS(r, h);
            var n = this.ae6(s);
            t[n] = this.oL(i.starRange || 0, i.endRange || 59, '分');
            a[n] = t[n].indexOf((r.minute < 10 ? '0' + r.minute : r.minute) + '分');
        }
    }
});
</script>
<style></style>
