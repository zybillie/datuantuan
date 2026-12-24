$gwx10_XC_34 = (function (
    _,
    _v,
    _n,
    _p,
    _s,
    _wp,
    _wl,
    $gwn,
    $gwl,
    $gwh,
    wh,
    $gstack,
    $gwrt,
    gra,
    grb,
    TestTest,
    wfor,
    _ca,
    _da,
    _r,
    _rz,
    _o,
    _oz,
    _1,
    _1z,
    _2,
    _2z,
    _m,
    _mz,
    nv_getDate,
    nv_getRegExp,
    nv_console,
    nv_parseInt,
    nv_parseFloat,
    nv_isNaN,
    nv_isFinite,
    nv_decodeURI,
    nv_decodeURIComponent,
    nv_encodeURI,
    nv_encodeURIComponent,
    $gdc,
    nv_JSON,
    _af,
    _gv,
    _ai,
    _grp,
    _gd,
    _gapi,
    $ixc,
    _ic,
    _w,
    _ev,
    _tsd
) {
    return function (path, global) {
        if (typeof global === 'undefined') {
            if (typeof __GWX_GLOBAL__ === 'undefined') {
                global = {};
            } else {
                global = __GWX_GLOBAL__;
            }
        }
        if (typeof __WXML_GLOBAL__ === 'undefined') {
            __WXML_GLOBAL__ = {};
        }
        __WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
        var e_ = {};
        if (typeof global.entrys === 'undefined') {
            global.entrys = {};
        }
        e_ = global.entrys;
        var d_ = {};
        if (typeof global.defines === 'undefined') {
            global.defines = {};
        }
        d_ = global.defines;
        var f_ = {};
        if (typeof global.modules === 'undefined') {
            global.modules = {};
        }
        f_ = global.modules || {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_34 || [];
        function gz$gwx10_XC_34_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '!'],
                    [[7], [3, 'hideText']]
                ]);
                Z([3, 'hide']);
                Z([3, 'gk']);
                Z([[7], [3, 'show']]);
                Z([3, 'w_']);
                Z([3, 'body']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_34 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_34 = true;
        var x = ['./packageCreate/$/ct.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_34_1();
            var cLVB = _v();
            _(r, cLVB);
            if (_oz(z, 0, e, s, gg)) {
                cLVB.wxVkey = 1;
            }
            var hMVB = _mz(z, 'p', ['overHeader', -1, 'slow', -1, 'bind:close', 1, 'bodyClass', 1, 'show', 2], [], e, s, gg);
            var oNVB = _mz(z, 'v', ['class', 4, 'slot', 1], [], e, s, gg);
            var cOVB = _n('slot');
            _(oNVB, cOVB);
            var oPVB = _n('t');
            _(oNVB, oPVB);
            _(hMVB, oNVB);
            _(r, hMVB);
            cLVB.wxXCkey = 1;
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        if (path && e_[path]) {
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx10_XC_34';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                } catch (err) {
                    console.log('CatchClause', err);
                    console.log('CatchClause', err);
                    console.log(err);
                }
                g = '';
                return root;
            };
        }
    };
})(
    __g.a,
    __g.b,
    __g.c,
    __g.d,
    __g.e,
    __g.f,
    __g.g,
    __g.h,
    __g.i,
    __g.j,
    __g.k,
    __g.l,
    __g.m,
    __g.n,
    __g.o,
    __g.p,
    __g.q,
    __g.r,
    __g.s,
    __g.t,
    __g.u,
    __g.v,
    __g.w,
    __g.x,
    __g.y,
    __g.z,
    __g.A,
    __g.B,
    __g.C,
    __g.D,
    __g.E,
    __g.F,
    __g.G,
    __g.H,
    __g.I,
    __g.J,
    __g.K,
    __g.L,
    __g.M,
    __g.N,
    __g.O,
    __g.P,
    __g.Q,
    __g.R,
    __g.S,
    __g.T,
    __g.U,
    __g.V,
    __g.W,
    __g.X,
    __g.Y,
    __g.Z,
    __g.aa
);
if (__vd_version_info__.delayedGwx || false) {
    $gwx10_XC_34();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/$/ct.wxml'] = [$gwx10_XC_34, './packageCreate/$/ct.wxml'];
} else {
    __wxAppCode__['packageCreate/$/ct.wxml'] = $gwx10_XC_34('./packageCreate/$/ct.wxml');
}
__wxRoute = 'packageCreate/$/ct';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/$/ct.js';
define(
    'packageCreate/$/ct.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var e = require('lk');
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
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/$/ct.js'
    }
);
require('./packageCreate/$/ct.js');
