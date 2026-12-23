$gwx6_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx6_XC_13 || [];
        function gz$gwx6_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1 = [];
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
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1;
        }
        function gz$gwx6_XC_13_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleCustomBack']);
                Z([3, '创建直播']);
                Z([3, 'b0l']);
                Z([3, 'af-']);
                Z([3, 'aga']);
                Z([[7], [3, 'kttShowId']]);
                Z([[7], [3, 'liveStartModeList']]);
                Z([3, 'label']);
                Z([3, 'handleSelectStartMode']);
                Z([3, 'b0x']);
                Z([[6], [[7], [3, 'item']], [3, 'value']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'value']],
                    [[7], [3, 'liveStartMode']]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'liveStartMode']],
                    [[6], [[7], [3, 'LIVE_START_MODE_MAP']], [3, 'FUTURE']]
                ]);
                Z([3, 'setLiveStartTime']);
                Z(z[5]);
                Z([[7], [3, 'liveStartTimeCanChange']]);
                Z(z[13]);
                Z([3, 'handleImgChange']);
                Z([
                    [2, '!=='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'LIVE_STATUS']], [3, 'END']]
                ]);
                Z([3, '1']);
                Z([[7], [3, 'imageList']]);
                Z([1, 24]);
                Z([3, 'dtf']);
                Z([1, 144]);
                Z(z[24]);
                Z([1, 1]);
                Z([3, '#ffffff']);
                Z([3, 'handleNoticePanel']);
                Z([[7], [3, 'showNoticePanel']]);
                Z([3, 'b0v']);
                Z([3, 'body']);
                Z([[7], [3, 'noticeList']]);
                Z([3, 'index']);
                Z([3, 'handleSubsNoticeSelect']);
                Z([3, 'rt']);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'value']],
                    [[6], [[7], [3, 'selectPushInfo']], [3, 'pushType']]
                ]);
                Z([3, 'hidePanel']);
                Z([[7], [3, 'goodsMap']]);
                Z([[7], [3, 'activityNoList']]);
                Z([[7], [3, 'showPanel']]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'hideAuthSignProtocol']);
                Z([3, 'X']);
                Z([[7], [3, 'needCheckItems']]);
                Z([3, 'changeTime']);
                Z([3, 'hideTimePicker']);
                Z([3, 'time-picker']);
                Z([[7], [3, 'liveStartRange']]);
                Z([
                    [2, '||'],
                    [[7], [3, 'liveStartTime']],
                    [[7], [3, 'liveStartRange']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'kttShowId']],
                    [[7], [3, 'liveShowStartTime']]
                ]);
                Z([3, 'handleChangeAddFans']);
                Z([3, 'handleAddFans']);
                Z(z[6]);
                Z([[7], [3, 'showAddFansPanel']]);
                Z([[7], [3, 'fansCard']]);
                Z([[7], [3, 'showRedPacketSet']]);
                Z([3, 'closeSetPacketPanel']);
                Z([3, 'handleCreateNewPacket']);
                Z([[7], [3, 'setRedPacketInfo']]);
                Z([3, 'handleShowPacketDetail']);
                Z([3, 'handlePauseRedPacket']);
                Z([[6], [[7], [3, 'reserveRedPacketVo']], [3, 'eventNo']]);
                Z([[7], [3, 'reserveRedPacketVo']]);
                Z([[7], [3, 'showPacketDetailPanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_2);
            return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx6_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx6_XC_13 = true;
        var x = ['./packageA/$/ct.wxml', './packageA/pages/createAndModifyLive/createAndModifyLive.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_13_1();
            var oVY = _v();
            _(r, oVY);
            if (_oz(z, 0, e, s, gg)) {
                oVY.wxVkey = 1;
            }
            var fWY = _mz(z, 'p', ['overHeader', -1, 'slow', -1, 'bind:close', 1, 'bodyClass', 1, 'show', 2], [], e, s, gg);
            var cXY = _mz(z, 'v', ['class', 4, 'slot', 1], [], e, s, gg);
            var hYY = _n('slot');
            _(cXY, hYY);
            var oZY = _n('t');
            _(cXY, oZY);
            _(fWY, cXY);
            _(r, fWY);
            oVY.wxXCkey = 1;
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx6_XC_13_2();
            var o2Y = _n('r');
            _rz(z, o2Y, 'style', 0, e, s, gg);
            var t5Y = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(o2Y, t5Y);
            var e6Y = _n('v');
            _rz(z, e6Y, 'class', 3, e, s, gg);
            var b7Y = _n('v');
            _rz(z, b7Y, 'class', 4, e, s, gg);
            var o0Y = _n('v');
            _rz(z, o0Y, 'class', 5, e, s, gg);
            var fAZ = _v();
            _(o0Y, fAZ);
            if (_oz(z, 6, e, s, gg)) {
                fAZ.wxVkey = 1;
            } else {
                fAZ.wxVkey = 2;
                var cBZ = _v();
                _(fAZ, cBZ);
                var hCZ = function (cEZ, oDZ, oFZ, gg) {
                    var aHZ = _mz(z, 'v', ['bind:tap', 9, 'class', 1, 'data-val', 2], [], cEZ, oDZ, gg);
                    var tIZ = _n('m');
                    _rz(z, tIZ, 'select', 12, cEZ, oDZ, gg);
                    _(aHZ, tIZ);
                    _(oFZ, aHZ);
                    return oFZ;
                };
                cBZ.wxXCkey = 4;
                _2z(z, 7, hCZ, e, s, gg, cBZ, 'item', 'index', 'label');
            }
            fAZ.wxXCkey = 1;
            fAZ.wxXCkey = 3;
            _(b7Y, o0Y);
            var o8Y = _v();
            _(b7Y, o8Y);
            if (_oz(z, 13, e, s, gg)) {
                o8Y.wxVkey = 1;
                var eJZ = _mz(z, 'v', ['bind:tap', 14, 'class', 1], [], e, s, gg);
                var bKZ = _v();
                _(eJZ, bKZ);
                if (_oz(z, 16, e, s, gg)) {
                    bKZ.wxVkey = 1;
                }
                bKZ.wxXCkey = 1;
                _(o8Y, eJZ);
            }
            var x9Y = _v();
            _(b7Y, x9Y);
            if (_oz(z, 17, e, s, gg)) {
                x9Y.wxVkey = 1;
            }
            var oLZ = _mz(
                z,
                'ee',
                [
                    'useDefaultUpload',
                    -1,
                    'bind:onGalleryUrlChange',
                    18,
                    'canEdit',
                    1,
                    'countOneLine',
                    2,
                    'galleryUrl',
                    3,
                    'grap',
                    4,
                    'itemClass',
                    5,
                    'itemHeight',
                    6,
                    'itemWidth',
                    7,
                    'length',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(b7Y, oLZ);
            o8Y.wxXCkey = 1;
            x9Y.wxXCkey = 1;
            _(e6Y, b7Y);
            var xMZ = _n('t');
            _rz(z, xMZ, 'bgColor', 27, e, s, gg);
            _(e6Y, xMZ);
            _(o2Y, e6Y);
            var oNZ = _mz(z, 'p', ['slow', -1, 'bind:close', 28, 'show', 1], [], e, s, gg);
            var fOZ = _mz(z, 'v', ['class', 30, 'slot', 1], [], e, s, gg);
            var cPZ = _v();
            _(fOZ, cPZ);
            var hQZ = function (cSZ, oRZ, oTZ, gg) {
                var aVZ = _mz(z, 'v', ['bind:tap', 34, 'class', 1, 'data-index', 2], [], cSZ, oRZ, gg);
                var tWZ = _n('m');
                _rz(z, tWZ, 'select', 37, cSZ, oRZ, gg);
                _(aVZ, tWZ);
                _(oTZ, aVZ);
                return oTZ;
            };
            cPZ.wxXCkey = 4;
            _2z(z, 32, hQZ, e, s, gg, cPZ, 'item', 'index', 'index');
            _(oNZ, fOZ);
            _(o2Y, oNZ);
            var eXZ = _mz(z, 'gy', ['isOnlyShow', -1, 'bind:hidePanel', 38, 'goodsMap', 1, 'selectList', 2, 'showPanel', 3], [], e, s, gg);
            _(o2Y, eXZ);
            var bYZ = _n('an');
            _rz(z, bYZ, 'id', 42, e, s, gg);
            _(o2Y, bYZ);
            var l3Y = _v();
            _(o2Y, l3Y);
            if (_oz(z, 43, e, s, gg)) {
                l3Y.wxVkey = 1;
                var oZZ = _mz(z, 'a1', ['bind:close', 44, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(l3Y, oZZ);
            }
            var x1Z = _mz(z, 'g3', ['hideText', -1, 'bind:change', 47, 'bind:hide', 1, 'id', 2, 'startTime', 3, 'value', 4], [], e, s, gg);
            var o2Z = _v();
            _(x1Z, o2Z);
            if (_oz(z, 52, e, s, gg)) {
                o2Z.wxVkey = 1;
            }
            o2Z.wxXCkey = 1;
            _(o2Y, x1Z);
            var f3Z = _mz(z, 'g0', ['isFromLive', -1, 'bind:cancel', 53, 'bind:onAdd', 1, 'disabelCancel', 2, 'show', 3, 'useFansCard', 4], [], e, s, gg);
            _(o2Y, f3Z);
            var a4Y = _v();
            _(o2Y, a4Y);
            if (_oz(z, 58, e, s, gg)) {
                a4Y.wxVkey = 1;
                var c4Z = _mz(z, 'g1', ['isPreviewLive', -1, 'bind:closeSetPanel', 59, 'bind:createNewSuccss', 1, 'setPreviewRedPacketInfo', 2], [], e, s, gg);
                _(a4Y, c4Z);
            }
            var h5Z = _mz(
                z,
                'g2',
                ['isPreviewLive', -1, 'bind:close', 62, 'bind:handlePause', 1, 'eventNo', 2, 'previewRedPacketInfo', 3, 'showPacketDetailPanel', 4],
                [],
                e,
                s,
                gg
            );
            _(o2Y, h5Z);
            l3Y.wxXCkey = 1;
            l3Y.wxXCkey = 3;
            a4Y.wxXCkey = 1;
            a4Y.wxXCkey = 3;
            _(r, o2Y);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx6_XC_13';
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
    $gwx6_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/$/ct.wxml'] = [$gwx6_XC_13, './packageA/$/ct.wxml'];
} else {
    __wxAppCode__['packageA/$/ct.wxml'] = $gwx6_XC_13('./packageA/$/ct.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageA/pages/createAndModifyLive/createAndModifyLive.wxml'] = [$gwx6_XC_13, './packageA/pages/createAndModifyLive/createAndModifyLive.wxml'];
} else {
    __wxAppCode__['packageA/pages/createAndModifyLive/createAndModifyLive.wxml'] = $gwx6_XC_13('./packageA/pages/createAndModifyLive/createAndModifyLive.wxml');
}
__wxRoute = 'packageA/$/ct';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/$/ct.js';
define(
    'packageA/$/ct.js',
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
        currentFile: 'packageA/$/ct.js'
    }
);
require('./packageA/$/ct.js');
__wxRoute = 'packageA/pages/createAndModifyLive/createAndModifyLive';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageA/pages/createAndModifyLive/createAndModifyLive.js';
define(
    'packageA/pages/createAndModifyLive/createAndModifyLive.js',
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

        var e = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var a = require('../../$/a5');
        var i = require('../../c');
        var s = require('../../$/ab');
        var n = {
            pushType: 0,
            pushText: '全部成员可见'
        };
        var r = {
            NOW: 1,
            FUTURE: 2
        };
        var o = 106188;
        var l = 3600000;
        (0, a.p)({
            pageProperties: i.a,
            mixins: [t.fY, s.m, t.fZ],
            pickComps: null,
            data: e(
                e(
                    {
                        showNoticePanel: false,
                        imageList: [],
                        title: '',
                        listStyle: i.L.LEFT_RIGHT
                    },
                    n
                ),
                {},
                {
                    selectPushInfo: e({}, n),
                    activityNoList: [],
                    status: i.b.UN_START,
                    noticeList: [
                        {
                            value: 0,
                            name: '全部成员可见'
                        },
                        {
                            value: 1,
                            name: '仅帮卖团长可见'
                        },
                        {
                            value: 2,
                            name: '仅普通团员（非帮卖）可见'
                        },
                        {
                            value: 3,
                            name: '仅自己可见'
                        }
                    ],
                    LIST_STYLE: i.L,
                    isFromLivePushPage: false,
                    LIVE_STATUS: i.b,
                    goodsMap: {},
                    MAX_SIZE: 16,
                    isSelfCreate: true,
                    kttShowId: '',
                    externalSourceId: '',
                    liveStartTime: '',
                    LIVE_START_MODE_MAP: r,
                    liveStartMode: r.NOW,
                    liveStartModeList: [
                        {
                            label: '立即开播',
                            value: 1
                        },
                        {
                            label: '预约开播',
                            value: 2
                        }
                    ],
                    liveStartRange: '',
                    liveEndRange: '',
                    showTimePicker: false,
                    liveShowStartTime: null,
                    liveStartTimeCanChange: true,
                    roomId: '',
                    publishType: i.P.WXAPP,
                    showAddFansPanel: false,
                    fansCard: {},
                    setRedPacketInfo: {},
                    showRedPacketSet: false,
                    reserveRedPacketVo: {}
                }
            ),
            sourceId: false,
            loading: false,
            onLoad() {
                var { ktt_show_id: e, external_source_id: t, is_from_live_push_page: a } = this.$query;
                var i = {
                    kttShowId: e,
                    externalSourceId: t,
                    isFromLivePushPage: !!a
                };
                this.setData(i);
                this.queryLiveInfo();
            },
            queryLiveInfo: (0, t._)(function () {
                var that = this;
                var { kttShowId: s, externalSourceId: n, noticeList: o } = that;
                if (s && n) {
                    (0, t.i)({
                        title: '加载中...'
                    });
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, i.c),
                                    {},
                                    {
                                        data: {
                                            ktt_show_id: s,
                                            external_source_id: n
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (s) {
                            (0, t.j)();
                            if (s && s.result) {
                                var { liveShowConfigVo: n, status: l, isSelfCreate: h, publishType: d, roomId: c, fansCard: u, reserveRedPacketVo: v } = s.result;
                                var { cover: m, title: f, listStyle: S, pushType: T, liveShowActivityVolist: _, liveShowStartTime: P } = n || {};
                                var p = that.pushText;
                                o.forEach((e) => {
                                    if (e.value === T) {
                                        p = e.name;
                                    }
                                });
                                var g = '';
                                var w = r.NOW;
                                var k = true;
                                if (P) {
                                    w = r.FUTURE;
                                    g = t.N.formatTime(P / 1000, 'YYYY/MM/dd hh:mm');
                                    var y = P - Date.now() > 10800000;
                                    k = l === i.b.UN_START && y;
                                }
                                var { eventNo: I, status: L } = v || {};
                                that.setData({
                                    imageList: [
                                        {
                                            url: m
                                        }
                                    ],
                                    title: f,
                                    listStyle: S,
                                    pushType: T,
                                    pushText: p,
                                    selectPushInfo: {
                                        pushType: T,
                                        pushText: p
                                    },
                                    activityNoList: _.map((e) => e.activityNo),
                                    status: l,
                                    isSelfCreate: h,
                                    liveStartTime: g,
                                    liveStartMode: w,
                                    liveShowStartTime: P,
                                    liveStartTimeCanChange: k,
                                    isFromObsPush: d === i.P.OBS,
                                    roomId: c,
                                    publishType: d,
                                    fansCard: u || {},
                                    reserveRedPacketVo: e(
                                        e({}, v),
                                        {},
                                        {
                                            isUsing: I && 0 === L
                                        }
                                    )
                                });
                            }
                        }
                    );
                }
            }),
            handleChangeGroup() {
                var { activityNoList: e, status: a } = this;
                a !== i.b.END
                    ? (this.$eventChannel.cancel(254),
                      this.$eventChannel.cancel(255),
                      this.$eventChannel.emitPromise(254, {
                          activityNoList: e
                      }),
                      this.$eventChannel.once(255, (e) => {
                          var { selectList: t } = e;
                          this.setData({
                              activityNoList: t
                          });
                      }),
                      (0, t.O)({
                          url: t.L.chooseGroupGoods
                      }))
                    : this.loadEndLiveActivity();
            },
            handleNoticePanel() {
                var { status: e, showNoticePanel: t } = this;
                if (e !== i.b.END) {
                    this.setData({
                        showNoticePanel: !t
                    });
                }
            },
            handleImgChange(e) {
                var { galleryUrl: a } = (0, t.g)(e);
                this.setData({
                    imageList: a
                });
            },
            changeValue(e) {
                var { value: a } = (0, t.g)(e);
                this.setData({
                    title: a
                });
            },
            changeValueBlur(e) {
                var { value: a } = (0, t.g)(e);
                var i = a.trim();
                if (i.length > 16) {
                    this.$showToast({
                        title: '直播标题不能超过16个字',
                        icon: 'none'
                    });
                }
                this.setData({
                    title: i
                });
            },
            handleSubsNoticeSelect(e) {
                var { index: a } = (0, t.g)(e);
                var { value: i, name: s } = this.noticeList[a];
                this.setData({
                    selectPushInfo: {
                        pushType: i,
                        pushText: s
                    }
                });
            },
            handleConfirm() {
                var { selectPushInfo: t } = this;
                this.setData(
                    e(
                        e({}, t),
                        {},
                        {
                            showNoticePanel: false
                        }
                    )
                );
            },
            handleChangeStyle() {
                var { listStyle: e, status: a } = this;
                if (a !== i.b.END) {
                    this.$eventChannel.cancel(254);
                    this.$eventChannel.cancel(255);
                    this.$eventChannel.emitPromise(254, {
                        listStyle: e
                    });
                    this.$eventChannel.once(255, (e) => {
                        var { listStyle: t } = e;
                        this.setData({
                            listStyle: t
                        });
                    });
                    (0, t.O)({
                        url: t.L.groupArrayStyle
                    });
                }
            },
            handleSave: (0, t.bM)(
                (0, t._)(function () {
                    var that = this;
                    that.$click({
                        page_el_sn: that.status === i.b.UN_START ? 5690159 : 5690161
                    });
                    return (0, t.f)(that.handleSetLiveConfig(), function (a) {
                        var { kttShowId: i } = a || {};
                        return (0, t.D)(function () {
                            if (i) {
                                that.$eventChannel.emitPromise(253);
                                return (0, t.f)(
                                    (0, t.aj)({
                                        title: '保存成功',
                                        icon: 'none'
                                    }),
                                    function () {
                                        (0, t.dy)();
                                    }
                                );
                            }
                        });
                    });
                })
            ),
            handleModify: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    that.$showModal({
                        content: '正在直播中，确认修改直播内容信息吗？',
                        cancelText: '取消',
                        confirmText: '确认'
                    }),
                    function (t) {
                        if (t.confirm) {
                            that.handleSave();
                        }
                    }
                );
            }),
            handleCustomBack: (0, t._)(function () {
                var that = this;
                var { imageList: a, activityNoList: s, title: n, status: r } = that;
                return (0, t.D)(function () {
                    if ((a.length || s.length || n) && r !== i.b.END && !that.sourceId) {
                        return (0, t.f)(
                            that.$showModal({
                                content: '您修改的内容尚未保存',
                                cancelText: '取消',
                                confirmText: '确认离开'
                            }),
                            function (e) {
                                if (e.confirm) {
                                    (0, t.dy)();
                                }
                            }
                        );
                    }
                    (0, t.dy)();
                });
            }),
            handleSetLiveConfig: (0, t._)(function () {
                var that = this;
                var {
                    imageList: s,
                    title: n,
                    listStyle: o,
                    pushType: h,
                    activityNoList: d,
                    kttShowId: c,
                    ENTRY_TYPE: u,
                    ENTRY_TYPE_TEXT_MAP: v,
                    liveStartTime: m,
                    liveStartMode: f,
                    status: S,
                    liveStartTimeCanChange: T,
                    fansCard: _,
                    setRedPacketInfo: P,
                    reserveRedPacketVo: p
                } = that;
                var g = new t.bN();
                var w = n.trim();
                var k = (d || []).length;
                var y = S === i.b.UN_START;
                var I = m ? (0, t.bW)(m).getTime() : '';
                g.add('required', w, '请输入直播标题');
                g.add('maxValue', w.length, 16, '直播标题不能超过16个字');
                g.add('required', k, '请选择直播团购');
                g.add('maxValue', k, i.M, '团购个数不能超过' + i.M + '个');
                if (y && f === r.FUTURE) {
                    g.add('required', I, '请选择开播时间');
                    if (T) {
                        g.add('minValue', I, Date.now() + l, '开播时间需为当前1小时以后');
                    }
                }
                var L = g.validate();
                if (!L) {
                    var C = i.d;
                    var N = {};
                    var D = {
                        pushType: h,
                        multiActLive: k
                    };
                    c ? ((C = i.m), (N.ktt_show_id = c)) : (D.startLive = v[u.LIST]);
                    if (f === r.FUTURE && ((N.live_show_start_time = I), !p.eventNo && P.couponAmount)) {
                        var { couponAmount: R, activityNo: b, couponNum: x, couponPeriod: $, couponThreshold: A, eventType: M } = P;
                        Object.assign(N, {
                            reserve_red_packet_vo: {
                                activity_no: b,
                                coupon_amount: R,
                                coupon_num: x,
                                coupon_period: $,
                                coupon_threshold: A,
                                event_type: M
                            }
                        });
                    }
                    if (null == _ ? void 0 : _.cardId) {
                        var { cardName: E, cardDesc: U, cardId: V, cardUrl: F } = _;
                        N.fans_card = {
                            card_id: V,
                            card_name: E,
                            card_url: F,
                            card_desc: U
                        };
                    }
                    return (0, t.o)(
                        function () {
                            return (0, t.f)(
                                that.$baseRequest(
                                    e(
                                        e({}, C),
                                        {},
                                        {
                                            noErrorToast: true,
                                            data: e(
                                                {
                                                    cover: (0, t.k)(s, '0.url') || '',
                                                    title: w,
                                                    list_style: o,
                                                    push_type: h,
                                                    activity_no_list: d,
                                                    entry_type: (0, t.k)(u || {}, 'LIST') || ''
                                                },
                                                N
                                            )
                                        }
                                    )
                                ),
                                function (e) {
                                    that.sourceId = !!e;
                                    (0, t.K)({
                                        type: 'live_config',
                                        tags: D
                                    });
                                    return (null == e ? void 0 : e.result) || {};
                                }
                            );
                        },
                        function (e) {
                            return (0, t.d)(
                                function () {
                                    if (410001 === e.errorCode) {
                                        return (0, t.f)(
                                            (0, t.eQ)({
                                                content: '完成实名后可继续开播',
                                                cancelText: '取消',
                                                confirmText: '去完成'
                                            }),
                                            function (e) {
                                                if (e.confirm) {
                                                    (0, t.O)({
                                                        url: t.L.finance
                                                    });
                                                }
                                            }
                                        );
                                    }
                                    that.$showToast({
                                        title: e.errorMsg || '请稍后重试'
                                    });
                                },
                                function () {
                                    return {};
                                }
                            );
                        }
                    );
                }
                that.$showToast({
                    title: L,
                    icon: 'none'
                });
            }),
            go2LivePush2Operate() {
                var { isSelfCreate: e, kttShowId: a, externalSourceId: i, publishType: s, roomId: n, isFromLivePushPage: r } = this;
                if (e) {
                    r
                        ? (0, t.dy)()
                        : (0, t.dz)({
                              url: t.L.livePush,
                              params: {
                                  ktt_show_id: a,
                                  external_source_id: i,
                                  publish_type: s,
                                  roomId: n
                              }
                          });
                } else {
                    this.$impr({
                        page_el_sn: o
                    });
                    var l = this.$getCurrentProxyUserNo();
                    this.$showToast({
                        title: (0, t.cf)(l) ? '管理员创建的直播需由管理员开播' : '团长创建的直播需由团长开播',
                        icon: 'none'
                    });
                }
            },
            handleStartLive: (0, t.bM)(
                (0, t._)(function () {
                    var that = this;
                    var { status: a, isSelfCreate: s, isFromLivePushPage: n } = that;
                    return (function () {
                        if (!n) {
                            if (!s) {
                                that.$impr({
                                    page_el_sn: o
                                });
                                var r = that.$getCurrentProxyUserNo();
                                return void that.$showToast({
                                    title: (0, t.cf)(r) ? '管理员创建的直播需由管理员开播' : '团长创建的直播需由团长开播',
                                    icon: 'none'
                                });
                            }
                            if (a === i.b.UN_START) {
                                that.$click({
                                    page_el_sn: 5690160
                                });
                            }
                            return (0, t.f)(that.handleSetLiveConfig(), function (a) {
                                var { externalSourceId: i, kttShowId: s } = a || {};
                                return (function () {
                                    if (i) {
                                        return (0, t.f)(that.checkProtocol(), function (t) {
                                            if (t) {
                                                that.setData({
                                                    externalSourceId: i,
                                                    kttShowId: s
                                                });
                                                that.auth();
                                            }
                                        });
                                    }
                                })();
                            });
                        }
                        (0, t.dy)();
                    })();
                })
            ),
            authPassed() {
                var { externalSourceId: e, imageList: a, title: s, kttShowId: n, status: r } = this;
                var o = (0, t.k)(a, '0.url') || '';
                this._cd({
                    image: o,
                    title: s,
                    externalSourceId: e,
                    showId: n,
                    needBackLive: r === i.b.LIVING
                });
            },
            loadEndLiveActivity: (0, t.bM)(
                (0, t._)(function () {
                    var that = this;
                    var { activityNoList: s, goodsMap: n } = that;
                    if (s.length) {
                        if (!Object.keys(n).length) {
                            return (0, t.f)(
                                that
                                    .$baseRequest(
                                        e(
                                            e({}, i.q),
                                            {},
                                            {
                                                data: {
                                                    activity_no_list: s
                                                }
                                            }
                                        )
                                    )
                                    .catch(t.e),
                                function (e) {
                                    var { result: i } = e || {};
                                    if (i) {
                                        var { activityFeeds: s = [] } = i;
                                        var n = s.reduce((e, a) => {
                                            var i = (0, t.fV)(a);
                                            var { activityNo: s, activityTitle: n, goodsPicList: r } = i;
                                            i.title = n;
                                            i.displayImageList = r || [];
                                            e[s] = i;
                                            return e;
                                        }, {});
                                        that.setData({
                                            goodsMap: n,
                                            showPanel: true
                                        });
                                    }
                                }
                            );
                        }
                        that.setData({
                            showPanel: true
                        });
                    }
                })
            ),
            hidePanel() {
                this.setData({
                    showPanel: false
                });
            },
            handleSelectStartMode(e) {
                var { val: a } = (0, t.g)(e);
                var { status: s } = this;
                if (s === i.b.UN_START) {
                    this.setData({
                        liveStartMode: a
                    });
                    a === r.FUTURE
                        ? this.initTime()
                        : this.setData({
                              liveStartTime: ''
                          });
                }
            },
            initTime() {
                var e = Date.now() + l + 60000;
                this.setData({
                    liveStartRange: t.N.formatTime(e / 1000, 'YYYY/MM/dd hh:mm')
                });
            },
            changeTime(e) {
                var { value: a } = (0, t.g)(e);
                this.setData({
                    liveStartTime: a
                });
                this.hideTimePicker();
            },
            handleSaveAndPreview: (0, t._)(function () {
                var that = this;
                return (0, t.o)(
                    function () {
                        if (!that.loading) {
                            that.loading = true;
                            return (0, t.f)(that.handleSetLiveConfig(), function (a) {
                                var { kttShowId: i, externalSourceId: s } = a;
                                i && s
                                    ? (that.$eventChannel.emitPromise(253),
                                      (0, t.dz)({
                                          url: t.L.liveBroadcastPreview,
                                          params: {
                                              ktt_show_id: i,
                                              live_extra_id: s
                                          },
                                          success: () => {
                                              that.loading = false;
                                          }
                                      }))
                                    : (that.loading = false);
                            });
                        }
                    },
                    function () {
                        that.loading = false;
                    }
                );
            }),
            handlePreview() {
                var { kttShowId: e, externalSourceId: a } = this;
                (0, t.dz)({
                    url: t.L.liveBroadcastPreview,
                    params: {
                        ktt_show_id: e,
                        live_extra_id: a
                    }
                });
            },
            setLiveStartTime() {
                var { status: e, liveStartTimeCanChange: t } = this;
                if (e === i.b.UN_START) {
                    t
                        ? (this.setData({
                              showTimePicker: true
                          }),
                          this.initTime(),
                          this.showTimePicker())
                        : this.$showToast({
                              title: '开播前3小时内不允许修改开播时间'
                          });
                }
            },
            showTimePicker() {
                var e;
                this.pickComps || (this.pickComps = this.zpSelectComponent('#time-picker'));
                if (this.pickComps) {
                    null === (e = this.pickComps) || void 0 === e || e.toggle(true);
                }
            },
            hideTimePicker() {
                this.setData({
                    showTimePicker: false
                });
            },
            handleAddFans(e) {
                var { value: a } = (0, t.g)(e);
                this.setData({
                    fansCard: a
                });
            },
            handleChangeAddFans() {
                var { showAddFansPanel: e, fansCard: t, kttShowId: a } = this;
                !a || (null == t ? void 0 : t.cardId)
                    ? this.setData({
                          showAddFansPanel: !e
                      })
                    : this.$showToast({
                          title: '创建直播后不可再添加加粉挂件'
                      });
            },
            handleSetRedPacket() {
                var { reserveRedPacketVo: e, kttShowId: t } = this;
                e.eventNo
                    ? this.setData({
                          showPacketDetailPanel: true
                      })
                    : t
                    ? this.$showToast({
                          title: '创建后不可设置预约红包'
                      })
                    : this.setData({
                          showRedPacketSet: true
                      });
            },
            closeSetPacketPanel() {
                this.setData({
                    showRedPacketSet: false
                });
            },
            handleCreateNewPacket(e) {
                var { redPacketInfo: a } = (0, t.g)(e);
                this.setData({
                    setRedPacketInfo: a,
                    showRedPacketSet: false
                });
            },
            handleShowPacketDetail() {
                this.setData({
                    showPacketDetailPanel: false
                });
            },
            handlePauseRedPacket(a) {
                var { status: i } = (0, t.g)(a);
                var { reserveRedPacketVo: s } = this;
                this.setData({
                    reserveRedPacketVo: e(
                        e({}, s),
                        {},
                        {
                            status: i,
                            isUsing: false
                        }
                    )
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageA/pages/createAndModifyLive/createAndModifyLive.js'
    }
);
require('./packageA/pages/createAndModifyLive/createAndModifyLive.js');
