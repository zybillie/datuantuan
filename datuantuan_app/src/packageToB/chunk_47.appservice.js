$gwx7_XC_56 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_56 || [];
        function gz$gwx7_XC_56_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleItemClick']);
                Z([3, 'bsh']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'gek']);
                Z([3, 'gem']);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'remark']]
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'vipTagImg']]);
                Z([[6], [[7], [3, 'item']], [3, 'isSubscribed']]);
                Z([3, 'gep']);
                Z([[6], [[7], [3, 'item']], [3, 'recentBehavior']]);
                Z([[6], [[7], [3, 'item']], [3, 'recentBuyTime']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1;
        }
        function gz$gwx7_XC_56_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_56_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团员详情']);
                Z([[6], [[7], [3, 'userInfoList']], [3, 'length']]);
                Z([3, 'loadUserGroup']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '没有更多了~']);
                Z([1, 100]);
                Z([[7], [3, 'userInfoList']]);
                Z([3, 'index']);
                Z([3, 'goToChat']);
                Z([3, 'goToMemberPortrait']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([[7], [3, 'item']]);
                Z([1, 140]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_56_2);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_56 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_56 = true;
        var x = ['./packageToB/pages/crmMemberDetail/a/a.wxml', './packageToB/pages/crmMemberDetail/crmMemberDetail.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_56_1();
            var h74B = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var o84B = _n('g');
            _rz(z, o84B, 'src', 2, e, s, gg);
            _(h74B, o84B);
            var c94B = _n('v');
            _rz(z, c94B, 'class', 3, e, s, gg);
            var o04B = _n('v');
            _rz(z, o04B, 'class', 4, e, s, gg);
            var lA5B = _v();
            _(o04B, lA5B);
            if (_oz(z, 5, e, s, gg)) {
                lA5B.wxVkey = 1;
            }
            var aB5B = _v();
            _(o04B, aB5B);
            if (_oz(z, 6, e, s, gg)) {
                aB5B.wxVkey = 1;
            }
            var tC5B = _v();
            _(o04B, tC5B);
            if (_oz(z, 7, e, s, gg)) {
                tC5B.wxVkey = 1;
            }
            lA5B.wxXCkey = 1;
            aB5B.wxXCkey = 1;
            tC5B.wxXCkey = 1;
            _(c94B, o04B);
            var eD5B = _n('v');
            _rz(z, eD5B, 'class', 8, e, s, gg);
            var bE5B = _v();
            _(eD5B, bE5B);
            if (_oz(z, 9, e, s, gg)) {
                bE5B.wxVkey = 1;
            }
            var oF5B = _v();
            _(eD5B, oF5B);
            if (_oz(z, 10, e, s, gg)) {
                oF5B.wxVkey = 1;
            }
            bE5B.wxXCkey = 1;
            oF5B.wxXCkey = 1;
            _(c94B, eD5B);
            _(h74B, c94B);
            _(r, h74B);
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
            var z = gz$gwx7_XC_56_2();
            var oH5B = _n('r');
            _rz(z, oH5B, 'style', 0, e, s, gg);
            var cJ5B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oH5B, cJ5B);
            var fI5B = _v();
            _(oH5B, fI5B);
            if (_oz(z, 2, e, s, gg)) {
                fI5B.wxVkey = 1;
                var hK5B = _mz(z, 's', ['bindloadMore', 3, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var oL5B = _v();
                _(hK5B, oL5B);
                var cM5B = function (lO5B, oN5B, aP5B, gg) {
                    var eR5B = _mz(z, 'tw', ['bind:gotoChat', 11, 'bind:itemClick', 1, 'data-user-no', 2, 'item', 3], [], lO5B, oN5B, gg);
                    _(aP5B, eR5B);
                    return aP5B;
                };
                oL5B.wxXCkey = 4;
                _2z(z, 9, cM5B, e, s, gg, oL5B, 'item', 'index', 'index');
                _(fI5B, hK5B);
            }
            var bS5B = _n('t');
            _rz(z, bS5B, 'deltaHeight', 15, e, s, gg);
            _(oH5B, bS5B);
            var oT5B = _n('t');
            _(oH5B, oT5B);
            fI5B.wxXCkey = 1;
            fI5B.wxXCkey = 3;
            _(r, oH5B);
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
                g = '$gwx7_XC_56';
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
    $gwx7_XC_56();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/crmMemberDetail/a/a.wxml'] = [$gwx7_XC_56, './packageToB/pages/crmMemberDetail/a/a.wxml'];
} else {
    __wxAppCode__['packageToB/pages/crmMemberDetail/a/a.wxml'] = $gwx7_XC_56('./packageToB/pages/crmMemberDetail/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/crmMemberDetail/crmMemberDetail.wxml'] = [$gwx7_XC_56, './packageToB/pages/crmMemberDetail/crmMemberDetail.wxml'];
} else {
    __wxAppCode__['packageToB/pages/crmMemberDetail/crmMemberDetail.wxml'] = $gwx7_XC_56('./packageToB/pages/crmMemberDetail/crmMemberDetail.wxml');
}
__wxRoute = 'packageToB/pages/crmMemberDetail/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/crmMemberDetail/a/a.js';
define(
    'packageToB/pages/crmMemberDetail/a/a.js',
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

        export default {
            data() {
                return {
                    hasMore: false,
                    loading: false,
                    userGroupName: '',
                    userGroupDesc: '',
                    total: '',
                    userInfoList: ''
                };
            },
            props: {
                item: {
                    type: Object,
                    default: () => ({})
                },
                curUserNo: {
                    type: String,
                    default: ''
                }
            },
            methods: {
                gotoChat() {
                    this.$emit('gotoChat');
                },
                handleItemClick() {
                    this.$emit('itemClick');
                }
            },
            created: function () {}
        };
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/pages/crmMemberDetail/a/a.js'
    }
);
require('./packageToB/pages/crmMemberDetail/a/a.js');
__wxRoute = 'packageToB/pages/crmMemberDetail/crmMemberDetail';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/crmMemberDetail/crmMemberDetail.js';
define(
    'packageToB/pages/crmMemberDetail/crmMemberDetail.js',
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

        var r = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var a = require('../../$/a5');
        var s = require('../../c');
        (0, a.p)({
            pageProperties: s.an,
            page: 1,
            lastOwnerUserNo: '',
            data: {
                hasMore: true,
                loading: false,
                userInfoList: [],
                userGroupName: '',
                userGroupDesc: '',
                total: 0
            },
            onLoad() {
                this.initQuery();
                this.initData();
            },
            initQuery() {
                this._userGroupSn = parseInt(this.$query.user_group_sn, 10);
                this._proxyNo = this.$query.scene_user_no;
            },
            initData() {
                this.loadUserGroupFirstPage();
            },
            loadUserGroupFirstPage() {
                this.page = 1;
                this.setData({
                    hasMore: true
                });
                this.loadUserGroup();
            },
            loadUserGroup: (0, e._)(function () {
                var a;
                var that = this;
                var { hasMore: o, loading: u } = that;
                if (o && !u && that._userGroupSn) {
                    that.setData({
                        loading: true
                    });
                    var i = {
                        pageSize: 10,
                        userGroupSn: that._userGroupSn
                    };
                    if (that.page > 1 && '' !== that.lastOwnerUserNo) {
                        i.lastOwnerUserNo = that.lastOwnerUserNo;
                    }
                    return (0, e.f)(
                        (0, s.ao)({
                            data: i
                        }),
                        function (s) {
                            if (s && s.success) {
                                var o = 1 === that.page;
                                var { userGroupName: u = '', userGroupDesc: i = '', total: n = 0, userInfoList: p = [] } = s.result || {};
                                that.page++;
                                that.lastOwnerUserNo = (null === (a = p[p.length - 1]) || void 0 === a ? void 0 : a.userNo) || '';
                                that.setData({
                                    userGroupName: u,
                                    userGroupDesc: i,
                                    total: n,
                                    userInfoList: (o ? [] : that.userInfoList).concat(
                                        p.map((a) =>
                                            r(
                                                r({}, a),
                                                {},
                                                {
                                                    vipTagImg: (0, e.h4)(a.vipLevel),
                                                    totalPayCountYuan: e.N.price(a.totalPayCount, 100)
                                                }
                                            )
                                        )
                                    ),
                                    loading: false,
                                    hasMore: p.length
                                });
                            } else {
                                that.setData({
                                    loading: false
                                });
                            }
                        }
                    );
                }
            }),
            goToChat(r) {
                var { userNo: a } = (0, e.g)(r);
                if (a) {
                    (0, e.Y)({
                        toUserNo: a
                    });
                }
            },
            getOwnerUserNo() {
                return this._proxyNo || (0, e.ae)();
            },
            navToCreateProject() {
                var { userGroupName: r = '', total: a = 0 } = this;
                (0, e.O)({
                    url: e.L.createCrmProject,
                    params: {
                        user_group_sn: this._userGroupSn,
                        user_group_name: r,
                        user_count: a
                    }
                });
            },
            goToMemberPortrait(r) {
                var { userNo: a } = (0, e.g)(r);
                if (a) {
                    (0, e.O)({
                        url: e.L.memberPortrait,
                        params: {
                            follower_user_no: a
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/crmMemberDetail/crmMemberDetail.js'
    }
);
require('./packageToB/pages/crmMemberDetail/crmMemberDetail.js');
