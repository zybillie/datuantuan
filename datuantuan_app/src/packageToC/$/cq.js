Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = exports.b = exports.a = exports.V = exports.T = exports.O = exports.K = exports.D = void 0;
var e = require('../../@babel/runtime/a');
var t = (exports.D = {
    CUSTOM: 0,
    ALL: 10,
    TODAY: 11,
    YESTERDAY: 20,
    THREE_DAYS: 30,
    THIS_WEEK: 40,
    LAST_MONTH: 50,
    THIS_MONTH: 60,
    THREE_MONTHS: 70
});
var p =
    ((exports.a = [
        {
            title: '自定义日期',
            displayLabel: '自定义日期',
            type: t.CUSTOM
        },
        {
            title: '全部',
            displayLabel: '全部',
            type: t.ALL
        },
        {
            title: '近3个月',
            displayLabel: '近3个月',
            type: t.THREE_MONTHS
        },
        {
            title: '今日',
            displayLabel: '今日',
            type: t.TODAY
        },
        {
            title: '昨日',
            displayLabel: '昨日',
            type: t.YESTERDAY
        },
        {
            title: '近3天',
            displayLabel: '近3天',
            type: t.THREE_DAYS
        },
        {
            title: '本周',
            displayLabel: '本周',
            type: t.THIS_WEEK
        },
        {
            title: '上月',
            displayLabel: '上月',
            type: t.LAST_MONTH
        },
        {
            title: '本月',
            displayLabel: '本月',
            type: t.THIS_MONTH
        }
    ]),
    (exports.K = '2019/01/01 00:00:00'),
    (exports.O = 86400000),
    (exports.T = {
        CREATE: 1,
        SAMPLE_PAY: 3,
        C_PAY: 5,
        PUSH_ORDER: 6
    }));
var l =
    ((exports.b = [
        {
            title: '创单时间',
            displayLabel: '创单时间',
            type: p.CREATE
        },
        {
            title: '下单时间',
            displayLabel: '下单时间',
            type: p.C_PAY
        }
    ]),
    (exports.c = {
        IN_90_DAYS: 'in_90_days'
    }));
exports.V = e({}, l.IN_90_DAYS, (e, t) => {
    e.add('maxValue', t.endDate - t.startDate, 7775999999, '导出时间跨度不能超过90天');
});
