<template>
    <view>
        <p overHeader slow @close="close" :show="show">
            <v class="ge5" slot="body">
                <v class="fo">
                    <v class="t">{{ containerTitle }}</v>
                    <v @tap.native="close" class="bq"></v>
                </v>
                <v class="bs6">
                    <v class="ww">
                        <v
                            @tap.native="selectDefaultTime($event, { index, selected: item.selected })"
                            :class="'wx ' + (item.selected && !isCustomTime ? 'lz' : '')"
                            :data-index="index"
                            :data-selected="item.selected"
                            v-for="(item, index) in defaultDateOptions"
                            :key="index"
                        >
                            {{ item.title }}
                        </v>
                    </v>
                    <v class="wy">
                        <v class="t">自定义时间:</v>
                        <v class="ad3">
                            <v :class="'a5c ' + (startDate && isCustomTime ? 'lz' : '')">
                                <v @tap.native="onStartClick" :style="'color:' + (isCustomTime ? '#fff' : '#9c9c9c')">{{ isCustomTime ? startDate : '开始时间' }}</v>
                            </v>
                            <v class="w5">-</v>
                            <v :class="'ge6 ' + (endDate && isCustomTime ? 'lz' : '')">
                                <v @tap.native="onEndClick" :style="'color:' + (isCustomTime ? '#fff' : '#9c9c9c')">{{ isCustomTime ? endDate : '结束时间' }}</v>
                            </v>
                        </v>
                    </v>
                    <button @tap="submitDate" class="lf">确认</button>
                    <t></t>
                </v>
            </v>
        </p>
        <g3 hideText @change="changeStartDate($event, { tagId: 'picker-start' })" id="picker-start" :value="startDate"></g3>
        <g3 hideText @change="changeEndDate($event, { tagId: 'picker-end' })" id="picker-end" :value="endDate"></g3>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import __wtu_imp_t from '../../../e/b4/a/a';
import g3 from '../../$/ct';
import __wtu_imp_a from '../../../e/bv/e';
var t;
var e;
var a;
var s = require('../../../@babel/runtime/w');
var i = require('../../../c');
var D = {
    ALL: 0,
    TODAY: 1,
    YESTERDAY: 2,
    THIS_WEEK: 3
};
var d = [
    {
        title: '全部',
        displayLabel: '全部日期',
        type: D.ALL,
        selected: true
    },
    {
        title: '今日',
        displayLabel: '今日',
        type: D.TODAY,
        selected: false
    },
    {
        title: '昨日',
        displayLabel: '昨日',
        type: D.YESTERDAY,
        selected: false
    },
    {
        title: '本周',
        displayLabel: '本周',
        type: D.THIS_WEEK,
        selected: false
    }
];
var r = '2019/01/01 00:00:00';
var l = 86400000;
export default {
    components: {
        p,
        t,
        g3,
        a
    },
    data() {
        return {
            realEndDateStamp: '',
            isCustomTime: '',
            defaultDateOptions: [],
            startDate: '',
            endDate: ''
        };
    },
    data() {
        return s(
            s(
                {
                    defaultDateOptions: d,
                    realStartDateStamp: (0, i.bW)(r).getTime(),
                    realEndDateStamp: new Date().getTime() + l
                },
                ((t = i.N.formatTime(Date.now() / 1000, 'YYYY-MM-dd') + ' 00:00'),
                (e = (0, i.bW)(t).getTime()),
                (a = i.N.formatTime(Date.now() / 1000, 'YYYY-MM-dd') + ' 23:59'),
                {
                    startDate: t,
                    startDateStamp: e,
                    endDate: a,
                    endDateStamp: (0, i.bW)(a).getTime()
                })
            ),
            {},
            {
                isCustomTime: false,
                selectedDefaultDateItem: {},
                dateDisplayLabel: '全部日期'
            }
        );
    },
    props: {
        show: {
            type: Boolean,
            default: false
        },
        containerTitle: {
            type: String,
            default: '选择订单时间'
        },
        allOrderSelectedTimeData: {
            type: Object,
            default: () => ({})
        }
    },
    mounted() {
        // 处理小程序 attached 生命周期
        this.attached();
    },
    methods: {
        attached() {
            this.setData({
                realEndDateStamp: new Date().getTime() + l
            });
        },

        close() {
            this.$emit('hide');
        },

        onStartClick() {
            this.startPicker || (this.startPicker = this.zpSelectComponent('#picker-start'));
            if (this.startPicker) {
                this.startPicker.toggle(true);
            }
        },

        onEndClick() {
            this.endPicker || (this.endPicker = this.zpSelectComponent('#picker-end'));
            if (this.endPicker) {
                this.endPicker.toggle(true);
            }
        },

        changeStartDate(t, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(t, _dataset);
            /* ---处理dataset end--- */
            var { value: e } = (0, i.g)(t);
            var a = {};
            var s = (0, i.bW)(e).getTime();
            if (s > this.endDateStamp) {
                a.endDateStamp = s + l - 1;
                a.endDate = e;
            }
            a.startDate = e;
            a.startDateStamp = s;
            var D = this.defaultDateOptions.concat();
            D.forEach((t) => {
                t.selected = false;
            });
            a.defaultDateOptions = D;
            a.isCustomTime = true;
            this.setData(a);
        },

        changeEndDate(t, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(t, _dataset);
            /* ---处理dataset end--- */
            var { value: e } = (0, i.g)(t);
            var a = {};
            var s = (0, i.bW)(e).getTime();
            if (s < this.startDateStamp) {
                a.startDateStamp = s;
                a.startDate = e;
            }
            a.endDate = e;
            a.endDateStamp = s;
            var D = this.defaultDateOptions.concat();
            D.forEach((t) => {
                t.selected = false;
            });
            a.defaultDateOptions = D;
            a.isCustomTime = true;
            this.setData(a);
        },

        selectDefaultTime(t, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(t, _dataset);
            /* ---处理dataset end--- */
            var { index: e } = (0, i.g)(t);
            var a = {};
            var s = this.defaultDateOptions.concat();
            s.forEach((t) => {
                t.selected = false;
            });
            s[e].selected = !s[e].selected;
            a.defaultDateOptions = s;
            a.selectedDefaultDateItem = s[e];
            a.isCustomTime = false;
            this.setData(a);
        },

        submitDate() {
            if (this.isCustomTime) {
                var { startDate: t, endDate: e, startDateStamp: a, endDateStamp: s } = this;
                this.chooseDate({
                    startDate: a,
                    endDate: s + 60000 - 1,
                    dateItem: {
                        displayLabel: t + ' ~ ' + e
                    },
                    isCustomTime: true
                });
            } else {
                var { type: i = D.ALL } = this.selectedDefaultDateItem;
                var { startDate: d, endDate: r } = this.getDefaultDateRange(i);
                this.chooseDate({
                    startDate: d,
                    endDate: r,
                    dateItem: this.selectedDefaultDateItem,
                    isCustomTime: false
                });
            }
        },

        chooseDate(t) {
            var { startDate: e, endDate: a, dateItem: i, isCustomTime: D } = t;
            var d = {};
            d.dateDisplayLabel = i.displayLabel;
            d.realStartDateStamp = e;
            d.realEndDateStamp = a;
            d.isCustomTime = D;
            d.defaultDateOptions = this.defaultDateOptions;
            d.startDate = this.startDate;
            d.endDate = this.endDate;
            this.setData(d);
            this.$emit('submit', {
                detail: s({}, d)
            });
        },

        getDefaultDateRange(t) {
            switch (t) {
                case D.ALL:
                    return {
                        startDate: (0, i.bW)(r).getTime(),
                        endDate: Date.now() + l
                    };
                case D.TODAY:
                    var e = (0, i.dC)();
                    return {
                        startDate: e,
                        endDate: e + l - 1
                    };
                case D.YESTERDAY:
                    var a = (0, i.dC)() - l;
                    return {
                        startDate: a,
                        endDate: a + l - 1
                    };
                case D.THIS_WEEK:
                    var s = (0, i.dC)();
                    var d = (0, i.cX)().day || 7;
                    return {
                        startDate: s - (d - 1) * l,
                        endDate: s + (7 - d) * l + l - 1
                    };
                default:
                    var n = (0, i.dC)();
                    return {
                        startDate: n,
                        endDate: n
                    };
            }
        }
    },
    created: function () {},
    watch: {
        allOrderSelectedTimeData: {
            handler: function (t) {
                this.setData(s({}, t));
            },

            immediate: true,
            deep: true
        }
    }
};
</script>
<style>
.ge5 {
    background-color: #fff;
    overflow: hidden;
}
.ge5 .fo {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 108rpx;
    padding: 0 32rpx;
    position: relative;
}
.ge5 .fo .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
}
.ge5 .fo .bq {
    position: relative;
}
.ge5 .fo .bq::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.ge5 .fo .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/79da.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 32rpx;
    top: 30rpx;
    width: 48rpx;
    z-index: 10;
}
.ge5 .bs6 .ww {
    display: flex;
    flex-wrap: wrap;
    padding: 48rpx 32rpx;
}
.ge5 .bs6 .ww .wx {
    background: #f8f8f8;
    border-radius: 6px;
    color: #000;
    font-size: 28rpx;
    height: 64rpx;
    line-height: 64rpx;
    text-align: center;
    width: 152rpx;
}
.ge5 .bs6 .ww .wx.lz {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.ge5 .bs6 .ww .wx:not(:nth-child(4n)) {
    margin-right: 26rpx;
}
.ge5 .bs6 .wy {
    color: #9c9c9c;
    font-size: 28rpx;
}
.ge5 .bs6 .wy .t {
    color: #58595b;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-left: 39rpx;
}
.ge5 .bs6 .wy .ad3 {
    align-items: center;
    display: flex;
    margin: 24rpx 39rpx 36rpx;
}
.ge5 .bs6 .wy .ad3 .a5c,
.ge5 .bs6 .wy .ad3 .ge6 {
    background-color: #f8f8f8;
    border-radius: 6rpx;
    flex: none;
    height: 64rpx;
    line-height: 64rpx;
    text-align: center;
    width: 296rpx;
}
.ge5 .bs6 .wy .ad3 .a5c.lz,
.ge5 .bs6 .wy .ad3 .ge6.lz {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.ge5 .bs6 .wy .ad3 .w5 {
    flex: 1;
    font-size: 44rpx;
    text-align: center;
}
.ge5 button,
.ge5 button::after {
    border: none;
    border-right: 0;
}
.ge5 .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    margin: 24rpx;
    overflow: hidden;
    width: 702rpx;
}
</style>
