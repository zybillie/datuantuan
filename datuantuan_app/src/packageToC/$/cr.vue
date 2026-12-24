<template>
    <view>
        <p overHeader slow @close="close" :show="show" :title="'选择日期'">
            <v class="wu" slot="body">
                <v class="wv">
                    <v class="w7" v-if="timeTypeOptions.length > 0">
                        <v class="w8">
                            <v @tap.native.stop.prevent="RO($event, { option: item })" class="w9" :data-option="item" v-for="(item, index) in timeTypeOptions" :key="index">
                                <m :select="item.type === selectedTimeType" style="margin-right: 16rpx"></m>

                                {{ item.title }}
                            </v>
                        </v>
                    </v>
                    <v class="ww">
                        <v
                            @tap.native="selectDefaultTime($event, { index })"
                            :class="'wx date-item-class ' + (item.selected && !isCustomDate ? ' lz date-item-active-class' : '')"
                            :data-index="index"
                            v-for="(item, index) in dateOptions"
                            :key="index"
                        >
                            {{ item.title }}
                        </v>
                    </v>
                    <v class="wy" v-if="showCustomDate">
                        <v class="t">自定义日期:</v>
                        <v class="wz">
                            <v :class="'w0 ' + (startDateStr && isCustomDate ? 'lz' : '')">
                                <cb @change="changeStartDate" :value="startDateStr">
                                    <v class="cus" :style="'color: ' + (isCustomDate ? '#ffffff' : '#9c9c9c')">{{ isCustomDate ? startDateStr : '开始日期' }}</v>
                                </cb>
                            </v>
                            <v class="w5"></v>
                            <v :class="'w1 ' + (endDateStr && isCustomDate ? 'lz' : '')">
                                <cb @change="changeEndDate" :value="endDateStr">
                                    <v class="cus" :style="'color: ' + (isCustomDate ? '#ffffff' : '#9c9c9c')">{{ isCustomDate ? endDateStr : '结束日期' }}</v>
                                </cb>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="w6">
                    <button @tap="submitDate" class="lf">{{ confirmBtnText || '确定' }}</button>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_m from '../../e/b4/c/a';
import __wtu_imp_t from '../../e/b4/a/a';
import cb from './cp';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var a = require('./cs.js');
require('../../n/bh/a');
var s = require('./cq.js');
var r = () => ({
    startDateStr: e.N.formatTime(Date.now() / 1000, 'YYYY-MM-dd'),
    startDateStamp: (0, a.g)(new Date()),
    endDateStr: e.N.formatTime(Date.now() / 1000, 'YYYY-MM-dd'),
    endDateStamp: (0, a.a)(new Date())
});
(0, e.p)({
    externalClasses: ['date-item-class', 'date-item-active-class'],
    p: {
        show: [2, false],
        defaultDateOptions: [4, [s.D.CUSTOM, s.D.ALL, s.D.YESTERDAY, s.D.THIS_WEEK, s.D.THIS_MONTH]],
        defaultTimeTypeOptions: [4, []],
        confirmBtnText: [0, '确定'],
        validRules: [4, []]
    },
    lifetimes: {
        attached() {
            this.initData();
        }
    },
    d: t(
        t(
            {
                selectedTimeType: s.T.CREATE,
                timeTypeOptions: [],
                dateOptions: [],
                showCustomDate: false
            },
            r()
        ),
        {},
        {
            isCustomDate: false,
            selectedDefaultDateItem: {},
            dateDisplayLabel: ''
        }
    ),
    m: {
        initData() {
            var a = (0, e.dB)(this.defaultDateOptions) || [];
            a.length || (a = Object.values(s.a).map((t) => t.type));
            var d = (0, e.dB)(this.defaultTimeTypeOptions) || [];
            if (d.length > 0) {
                d = Object.values(s.b).map((t) => t.type);
            }
            var i = {};
            i.dateOptions = s.a.filter(
                (t) => ((t.selected = false), t.type === s.D.CUSTOM && a.includes(t.type) && (i.showCustomDate = true), t.type !== s.D.CUSTOM && a.includes(t.type))
            );
            i.timeTypeOptions = s.b.filter((t) => d.includes(t.type));
            i.dateOptions[0].selected = true;
            i.selectedDefaultDateItem = i.dateOptions[0];
            this.s(t(t({}, r()), i));
        },
        close() {
            this.t('hide');
        },
        changeStartDate(a) {
            var { value: s } = (0, e.g)(a);
            var r = {};
            var { dateOptions: d } = this;
            r.dateOptions = d.map((t) => ((t.selected = false), t));
            this.s(
                t(
                    t(
                        {
                            isCustomDate: true
                        },
                        r
                    ),
                    this.formatStartDate(s)
                )
            );
        },
        changeEndDate(a) {
            var { value: s } = (0, e.g)(a);
            var r = {};
            var { dateOptions: d } = this;
            r.dateOptions = d.map((t) => ((t.selected = false), t));
            this.s(
                t(
                    t(
                        {
                            isCustomDate: true
                        },
                        r
                    ),
                    this.formatEndDate(s)
                )
            );
        },
        formatStartDate(t) {
            var s = {};
            var r = (0, a.g)((0, e.bW)(t));
            if (r > this.endDateStamp) {
                s.endDateStamp = (0, a.a)(r);
                s.endDateStr = e.N.formatTime(parseInt(s.endDateStamp / 1000, 10), 'YYYY-MM-dd');
            }
            s.startDateStamp = r;
            s.startDateStr = e.N.formatTime(parseInt(r / 1000, 10), 'YYYY-MM-dd');
            return s;
        },
        formatEndDate(t) {
            var s = {};
            var r = (0, a.a)((0, e.bW)(t));
            if (r < this.startDateStamp) {
                s.startDateStamp = (0, a.g)(r);
                s.startDateStr = e.N.formatTime(parseInt(s.startDateStamp / 1000, 10), 'YYYY-MM-dd');
            }
            s.endDateStr = e.N.formatTime(parseInt(r / 1000, 10), 'YYYY-MM-dd');
            s.endDateStamp = r;
            return s;
        },
        selectDefaultTime(t) {
            var { index: a } = (0, e.g)(t);
            var s = {};
            var r = this.dateOptions;
            r.forEach((t) => {
                t.selected = false;
            });
            r[a].selected = !r[a].selected;
            s.dateOptions = r;
            s.selectedDefaultDateItem = r[a].selected ? r[a] : {};
            s.isCustomDate = false;
            this.s(s);
        },
        getDefaultDateRange(t) {
            switch ((void 0 === t && (t = s.D.ALL), t)) {
                case s.D.ALL:
                    return {
                        startDate: (0, e.bW)(s.K).getTime(),
                        endDate: Date.now() + s.O
                    };
                case s.D.TODAY:
                    var a = (0, e.dC)();
                    return {
                        startDate: a,
                        endDate: a + s.O - 1
                    };
                case s.D.YESTERDAY:
                    var r = (0, e.dC)() - s.O;
                    return {
                        startDate: r,
                        endDate: r + s.O - 1
                    };
                case s.D.THREE_DAYS:
                    var { year: d, month: i, date: D } = (0, e.cX)();
                    return {
                        startDate: (0, e.dA)(d, i, D - 2),
                        endDate: (0, e.dA)(d, i, D) + s.O - 1
                    };
                case s.D.THIS_WEEK:
                    var n = (0, e.dC)();
                    var m = (0, e.cX)().day || 7;
                    return {
                        startDate: n - (m - 1) * s.O,
                        endDate: n + (7 - m) * s.O + s.O - 1
                    };
                case s.D.LAST_MONTH:
                    var { year: l, month: p } = (0, e.cX)();
                    return {
                        startDate: (0, e.dA)(l, p - 1, 1),
                        endDate: (0, e.dA)(l, p, 0) + s.O - 1
                    };
                case s.D.THREE_MONTHS:
                    var o;
                    var { year: c, month: u, date: h } = (0, e.cX)();
                    var T = (0, e.dA)(c, u, h) + s.O - 1;
                    if (u < 3) {
                        var O = (0, e.cY)(c - 1, 9 + u);
                        o = (0, e.dA)(c - 1, 9 + u, O < h ? O : h);
                    } else {
                        var S = (0, e.cY)(c, u - 3);
                        o = (0, e.dA)(c, u - 3, S < h ? S : h);
                    }
                    return {
                        startDate: o + s.O,
                        endDate: T
                    };
                case s.D.THIS_MONTH:
                    var { year: f, month: v } = (0, e.cX)();
                    return {
                        startDate: (0, e.dA)(f, v, 1),
                        endDate: (0, e.dA)(f, v + 1, 0) + s.O - 1
                    };
                default:
                    return {
                        startDate: (0, e.bW)(s.K).getTime(),
                        endDate: Date.now() + s.O
                    };
            }
        },
        submitDate() {
            var t = {};
            if (this.isCustomDate) {
                t.startDate = this.startDateStamp;
                t.endDate = this.endDateStamp;
                t.isCustomDate = true;
                t.startDateStr = this.startDateStr;
                t.endDateStr = this.endDateStr;
            } else {
                var { type: e, displayLabel: a = '' } = this.selectedDefaultDateItem;
                var { startDate: s, endDate: r } = this.getDefaultDateRange(e);
                t.startDate = s;
                t.endDate = r;
                t.isCustomDate = false;
                t.displayLabel = a;
                t.type = e;
            }
            if (this.timeTypeOptions.length > 0) {
                t.timeType = this.selectedTimeType;
            }
            this.afd(t) || (this.close(), this.t('confirm', t));
        },
        RO(t) {
            var { option: a } = (0, e.g)(t);
            this.s({
                selectedTimeType: a.type
            });
        },
        afd(t) {
            var { validRules: a = [] } = this;
            if (!a.length) {
                return false;
            }
            var r = new e.bN();
            a.forEach((e) => {
                if (s.V[e]) {
                    s.V[e](r, t);
                }
            });
            var d = r.validate();
            if (d) {
                this.$showToast({
                    title: d
                });
            }
            return !!d;
        }
    }
});
</script>
<style>
.wu {
    background-color: #fff;
    max-height: 70vh;
    overflow: hidden;
    overflow-y: scroll;
}
.wu .wv {
    padding: 0 32rpx;
}
.wu .wv .ww {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 32rpx;
}
.wu .wv .ww .wx {
    height: 64rpx;
    margin-top: 32rpx;
    width: 152rpx;
}
.wu .wv .ww .wx:not(:nth-child(4n)) {
    margin-right: 24rpx;
}
.wu .wv .ww .wx {
    background: #f8f8f8;
    border-radius: 6px;
    color: #000;
    font-size: 28rpx;
    line-height: 64rpx;
    text-align: center;
}
.wu .wv .ww .wx.lz {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.wu .wv .wy {
    color: #9c9c9c;
    font-size: 28rpx;
}
.wu .wv .wy .t {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 30rpx;
    margin-bottom: 32rpx;
}
.wu .wv .wy .wz {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 32rpx;
}
.wu .wv .wy .wz .w0,
.wu .wv .wy .wz .w1 {
    background-color: #f8f8f8;
    border-radius: 8rpx;
    flex: none;
    height: 64rpx;
    line-height: 64rpx;
    text-align: center;
    width: 302rpx;
}
.wu .wv .wy .wz .w0.lz,
.wu .wv .wy .wz .w1.lz {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.wu .wv .wy .wz .w5 {
    background-color: #9c9c9c;
    height: 1px;
    width: 10px;
}
.wu .w6 {
    border-top: 1px solid #ededed;
    padding: 24rpx;
}
.wu .w6 .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    overflow: hidden;
}
.wu button,
.wu button::after {
    border: none;
    border-right: 0;
}
.w7 .w8 {
    margin-bottom: 18rpx;
}
.w7 .w8,
.w7 .w8 .w9 {
    align-items: center;
    display: flex;
    justify-self: flex-start;
}
.w7 .w8 .w9 {
    color: #151516;
    font-size: 32rpx;
    margin-right: 32rpx;
    margin-top: 40rpx;
}
</style>
