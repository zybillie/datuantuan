$gwx8_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_7 || [];
        function gz$gwx8_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '会员管理']);
                Z([3, 'dg8']);
                Z([[7], [3, 'showSearch']]);
                Z([3, 'handleSearch']);
                Z([3, 'aea']);
                Z([3, '搜索微信昵称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'b1l']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'userList']],
                    [[6], [[7], [3, 'userList']], [3, 'length']]
                ]);
                Z([3, 'getSpecialLevelInfo']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'userList']]);
                Z([3, 'index']);
                Z([3, 'dy dg-']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([[6], [[7], [3, 'item']], [3, 'isSubscribed']]);
                Z([3, '暂无搜索结果']);
                Z([3, 'search']);
                Z([3, 'handleModifyScoreClose']);
                Z([3, 'handleModifyScoreConfirm']);
                Z([3, '确认']);
                Z([
                    a,
                    [3, 'dhc '],
                    [
                        [2, '?:'],
                        [[7], [3, 'scoreErrorText']],
                        [1, 'dhd'],
                        [1, '']
                    ]
                ]);
                Z([3, 'dhe']);
                Z([[7], [3, 'showModifyScoreModal']]);
                Z([3, '修改成长值']);
                Z([3, 'dhb']);
                Z([[7], [3, 'scoreErrorText']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_7 = true;
        var x = ['./packageCenter/pages/specialMemberLevelList/specialMemberLevelList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_7_1();
            var cS7 = _n('r');
            _rz(z, cS7, 'style', 0, e, s, gg);
            var oT7 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cS7, oT7);
            var lU7 = _n('v');
            _rz(z, lU7, 'class', 2, e, s, gg);
            var aV7 = _v();
            _(lU7, aV7);
            if (_oz(z, 3, e, s, gg)) {
                aV7.wxVkey = 1;
                var tW7 = _mz(z, 'eg', ['bind:onSearch', 4, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(aV7, tW7);
            }
            var eX7 = _n('v');
            _rz(z, eX7, 'class', 9, e, s, gg);
            var bY7 = _v();
            _(eX7, bY7);
            if (_oz(z, 10, e, s, gg)) {
                bY7.wxVkey = 1;
                var oZ7 = _mz(z, 's', ['bind:loadMore', 11, 'hasMore', 1], [], e, s, gg);
                var x17 = _v();
                _(oZ7, x17);
                var o27 = function (c47, f37, h57, gg) {
                    var c77 = _n('v');
                    _rz(z, c77, 'class', 15, c47, f37, gg);
                    var l97 = _mz(z, 'bv', ['avatarUrl', 16, 'externalClass', 1, 'userNo', 2], [], c47, f37, gg);
                    _(c77, l97);
                    var o87 = _v();
                    _(c77, o87);
                    if (_oz(z, 19, c47, f37, gg)) {
                        o87.wxVkey = 1;
                    }
                    o87.wxXCkey = 1;
                    _(h57, c77);
                    return h57;
                };
                x17.wxXCkey = 4;
                _2z(z, 13, o27, e, s, gg, x17, 'item', 'index', 'index');
                _(bY7, oZ7);
            } else {
                bY7.wxVkey = 2;
                var a07 = _mz(z, 'bw', ['hintText', 20, 'type', 1], [], e, s, gg);
                _(bY7, a07);
            }
            bY7.wxXCkey = 1;
            bY7.wxXCkey = 3;
            bY7.wxXCkey = 3;
            _(lU7, eX7);
            aV7.wxXCkey = 1;
            aV7.wxXCkey = 3;
            _(cS7, lU7);
            var tA8 = _mz(
                z,
                'i',
                [
                    'customWXContentSlot',
                    -1,
                    'highlightBtn',
                    -1,
                    'overHeader',
                    -1,
                    'showClose',
                    -1,
                    'wxModal',
                    -1,
                    'bind:close',
                    22,
                    'bind:confirm',
                    1,
                    'confirmText',
                    2,
                    'contentClass',
                    3,
                    'highLightClass',
                    4,
                    'show',
                    5,
                    'title',
                    6,
                    'wrapClass',
                    7
                ],
                [],
                e,
                s,
                gg
            );
            var eB8 = _v();
            _(tA8, eB8);
            if (_oz(z, 30, e, s, gg)) {
                eB8.wxVkey = 1;
            }
            eB8.wxXCkey = 1;
            _(cS7, tA8);
            _(r, cS7);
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
                g = '$gwx8_XC_7';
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
    $gwx8_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/specialMemberLevelList/specialMemberLevelList.wxml'] = [
        $gwx8_XC_7,
        './packageCenter/pages/specialMemberLevelList/specialMemberLevelList.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/specialMemberLevelList/specialMemberLevelList.wxml'] = $gwx8_XC_7(
        './packageCenter/pages/specialMemberLevelList/specialMemberLevelList.wxml'
    );
}
__wxRoute = 'packageCenter/pages/specialMemberLevelList/specialMemberLevelList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/specialMemberLevelList/specialMemberLevelList.js';
define(
    'packageCenter/pages/specialMemberLevelList/specialMemberLevelList.js',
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

        var e = require('../../../@babel/runtime/a');
        var r = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var a = require('../../$/m1');
        var o = require('../../$/m2');
        var i = require('../../$/a5');
        var l = require('../../c');
        var n = require('../../$/ih');
        (0, i.p)({
            pageProperties: l.de,
            data: {
                userList: [],
                hasMore: true,
                memberNum: 0,
                vipLevel: '',
                discount: '',
                scoreGenerateRule: null,
                vipLevelRule: null,
                searchValue: '',
                showSearch: false,
                canModifyScore: false,
                selectedUser: {},
                scoreRangeText: '',
                newScore: '',
                showModifyScoreModal: false,
                scoreErrorText: ''
            },
            pageNum: 1,
            pageSize: 20,
            fetching: false,
            onLoad() {
                t.J.listen(176, (e) => {
                    var { vipLevel: r, discount: t, vipStatus: a, score_generate_rule: o, vip_level_rule: i, canModifyScore: l } = e;
                    this.vipLevel = r;
                    this.setData(
                        {
                            vipLevel: r,
                            discount: t,
                            scoreGenerateRule: o,
                            vipLevelRule: i,
                            showSearch: a === n.V.OPEN || a === n.V.CLOSED,
                            canModifyScore: l
                        },
                        () => {
                            this.getSpecialLevelInfo();
                        }
                    );
                });
            },
            onUnload() {
                t.J.cancel(176);
            },
            getSpecialLevelInfo: (0, t._)(function () {
                var that = this;
                var { scoreGenerateRule: a, vipLevelRule: o, searchValue: i } = that;
                if (!that.fetching) {
                    that.fetching = true;
                    var n = 1 === that.pageNum;
                    var s = {
                        page_num: that.pageNum++,
                        page_size: that.pageSize,
                        vip_level: that.vipLevel,
                        keyword: i || null
                    };
                    if (a && o) {
                        s.score_generate_rule = a;
                        s.vip_level_rule = o;
                    }
                    return (0, t.f)(
                        (0, l.df)({
                            data: r({}, s)
                        }).catch(t.h5),
                        function (r) {
                            var { memberNum: a, memberInfoList: o = [] } = r || {};
                            (o || []).forEach((e) => {
                                var { costAmount: r, score: a } = e;
                                e.fmtCostAmount = t.N.price(r || 0, 100);
                                e.fmtScore = Math.floor(a || 0);
                            });
                            that.setData({
                                userList: n ? o : that.userList.concat(o),
                                hasMore: o.length > 0,
                                memberNum: a || that.memberNum
                            });
                            that.fetching = false;
                        }
                    );
                }
            }),
            handleSearch(e) {
                var { value: r } = (0, t.g)(e);
                this.setData({
                    searchValue: r,
                    hasMore: true
                });
                this.pageNum = 1;
                this.getSpecialLevelInfo();
            },
            getScoreRange(e, r) {
                var t = (r && r.vip_level_info_list) || [];
                var a = t.findIndex((r) => r.vip_level === e);
                if (-1 === a && 0 !== e) {
                    return null;
                }
                var o = -1 === a ? 0 : t[a].score_threshold;
                var i = -1 === a ? t[0] : t[a + 1];
                return {
                    lower: o,
                    upper: i ? i.score_threshold : null
                };
            },
            handleScoreInput(e) {
                this.setData({
                    newScore: e.detail.value.replace(/\D/g, ''),
                    scoreErrorText: ''
                });
            },
            handleModifyScore(e) {
                var { canModifyScore: r, vipLevel: a, vipLevelRule: o } = this;
                if (r) {
                    var { item: i, index: l } = (0, t.g)(e);
                    var { userNo: n, nickName: s, fmtScore: c } = i;
                    var u = this.getScoreRange(a, o);
                    var v = '';
                    if (u) {
                        v = null !== u.upper ? u.lower + '-' + (u.upper - 1) : u.lower + '以上';
                    }
                    this.setData({
                        selectedUser: {
                            userNo: n,
                            nickName: s,
                            fmtScore: c,
                            index: l
                        },
                        scoreRangeText: v,
                        showModifyScoreModal: true
                    });
                } else {
                    this.$showToast({
                        title: '预览状态下不允许修改成长值'
                    });
                }
            },
            handleModifyScoreClose() {
                this.setData({
                    showModifyScoreModal: false,
                    newScore: '',
                    scoreErrorText: ''
                });
            },
            handleModifyScoreConfirm: (0, t._)(function () {
                var r = false;
                var that = this;
                var { newScore: n, vipLevel: s, vipLevelRule: c, selectedUser: u } = that;
                var { userNo: v, index: h } = u;
                if (n) {
                    var d = Number(n);
                    var f = that.getScoreRange(s, c);
                    if (!f || !(d < f.lower || (null !== f.upper && d >= f.upper))) {
                        that.$showLoading({
                            title: '修改中'
                        });
                        return (0, t.n)(
                            (0, a._)(
                                function () {
                                    return (0, t.o)(
                                        function () {
                                            return (0, t.a8)(
                                                (0, l.dg)({
                                                    data: {
                                                        user_no: v,
                                                        target_score: d
                                                    }
                                                })
                                            );
                                        },
                                        function () {
                                            r = true;
                                        }
                                    );
                                },
                                function (e, r) {
                                    that.$hideLoading();
                                    return (0, o._)(e, r);
                                }
                            ),
                            function (t) {
                                if (r) {
                                    return t;
                                }
                                that.handleModifyScoreClose();
                                that.$showToast({
                                    title: '修改成功'
                                });
                                that.setData(e({}, 'userList[' + h + '].fmtScore', d));
                            }
                        );
                    }
                    that.setData({
                        scoreErrorText: '超出当前等级范围'
                    });
                } else {
                    that.setData({
                        scoreErrorText: '请输入新成长值'
                    });
                }
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/specialMemberLevelList/specialMemberLevelList.js'
    }
);
require('./packageCenter/pages/specialMemberLevelList/specialMemberLevelList.js');
