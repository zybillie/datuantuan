$gwx10_XC_63 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_63 || [];
        function gz$gwx10_XC_63_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '自提点管理员']);
                Z([3, 'd_-']);
                Z([3, 'wx/b468.png']);
                Z([3, 'aoi']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'siteName']],
                    [[7], [3, 'addressText']]
                ]);
                Z([[7], [3, 'avatar']]);
                Z([3, 'h']);
                Z([3, '162']);
                Z([[7], [3, 'showConfirmDialog']]);
                Z([1, false]);
                Z([3, 'widthFix']);
                Z([1, 96]);
                Z(z[6]);
                Z([3, 'd-k']);
                Z(z[10]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_63 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_63 = true;
        var x = ['./packageCreate/pages/mentionAddressCaptainInfo/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_63_1();
            var tADC = _n('r');
            _rz(z, tADC, 'style', 0, e, s, gg);
            var bCDC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tADC, bCDC);
            var oDDC = _n('v');
            _rz(z, oDDC, 'class', 2, e, s, gg);
            var oFDC = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(oDDC, oFDC);
            var xEDC = _v();
            _(oDDC, xEDC);
            if (_oz(z, 5, e, s, gg)) {
                xEDC.wxVkey = 1;
            }
            xEDC.wxXCkey = 1;
            _(tADC, oDDC);
            var fGDC = _mz(z, 'a', ['src', 6, 'vClass', 1], [], e, s, gg);
            _(tADC, fGDC);
            var cHDC = _n('t');
            _rz(z, cHDC, 'deltaHeight', 8, e, s, gg);
            _(tADC, cHDC);
            var hIDC = _n('t');
            _(tADC, hIDC);
            var eBDC = _v();
            _(tADC, eBDC);
            if (_oz(z, 9, e, s, gg)) {
                eBDC.wxVkey = 1;
                var oJDC = _mz(z, 'c', ['useDefaultBg', -1, 'showClose', 10], [], e, s, gg);
                var cKDC = _mz(z, 'a', ['mode', 11, 'resizeWidth', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], e, s, gg);
                _(oJDC, cKDC);
                _(eBDC, oJDC);
            }
            eBDC.wxXCkey = 1;
            eBDC.wxXCkey = 3;
            _(r, tADC);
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
                g = '$gwx10_XC_63';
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
    $gwx10_XC_63();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/mentionAddressCaptainInfo/index.wxml'] = [$gwx10_XC_63, './packageCreate/pages/mentionAddressCaptainInfo/index.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/mentionAddressCaptainInfo/index.wxml'] = $gwx10_XC_63('./packageCreate/pages/mentionAddressCaptainInfo/index.wxml');
}
__wxRoute = 'packageCreate/pages/mentionAddressCaptainInfo/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/mentionAddressCaptainInfo/index.js';
define(
    'packageCreate/pages/mentionAddressCaptainInfo/index.js',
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

        var e;
        var t;
        var i = require('../../../@babel/runtime/a');
        var s = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var n = require('../../$/a5');
        var r = require('../../c');
        (t = e || (e = {})).verification = 'verification';
        t.cancelVerification = 'cancel_verification';
        (0, n.p)({
            cancelSetmentionManager: () => {},
            pageProperties: r.ds,
            pageNum: 1,
            pageSize: 10,
            data: {
                userNo: '',
                siteNo: '',
                salaryList: [],
                totalOrderCnt: '-',
                totalBonus: '-',
                manageDays: 0,
                isLoading: false,
                hasMore: true,
                siteName: '',
                provinceName: '',
                cityName: '',
                districtName: '',
                shippingAddress: '',
                addressText: '',
                avatar: '',
                nickname: '',
                manageStartTime: '',
                showConfirmDialog: false,
                permissionMap: {},
                permissionIdList: [],
                isAdmain: false
            },
            onLoad() {
                this.cancelSetmentionManager = a.J.listen(21, (e) => {
                    var { userNo: t, siteNo: i } = e;
                    a.J.cancelEvent(21);
                    if (t) {
                        this.setData({
                            userNo: t,
                            siteNo: i
                        });
                        this.initUserInfo(t, i);
                    } else {
                        this.$addNextShowCallback(() => {
                            this.onDeleteSuccess();
                        });
                    }
                });
                var { user_no: e, site_no: t } = this.$query;
                this.setData({
                    userNo: e,
                    siteNo: t,
                    isAdmin: !!this.$getCurrentProxyUserNo()
                });
                if (e && t) {
                    this.initUserInfo(e, t);
                    this.queryPermission();
                }
            },
            onUnload() {
                if (this.cancelSetmentionManager) {
                    this.cancelSetmentionManager();
                }
            },
            onShow() {
                if (this.hasShow) {
                    this.queryPermission();
                }
            },
            initUserInfo: (0, a._)(function (e, t) {
                var that = this;
                return (0, a.G)(
                    (0, a.o)(function () {
                        return (0, a.f)(
                            (0, r.dt)({
                                data: {
                                    manager_user_no: e,
                                    site_no: t
                                }
                            }),
                            function (e) {
                                var {
                                    totalOrderCnt: t,
                                    totalBonus: s,
                                    manageDays: n = 0,
                                    siteName: r = '',
                                    avatar: o = '',
                                    nickname: c = '',
                                    manageStartTime: d,
                                    provinceName: m = '',
                                    cityName: u = '',
                                    districtName: h = '',
                                    shippingAddress: l = ''
                                } = e;
                                that.setData({
                                    totalOrderCnt: t || 0,
                                    totalBonus: s || 0,
                                    manageDays: n,
                                    siteName: r,
                                    provinceName: m,
                                    cityName: u,
                                    districtName: h,
                                    shippingAddress: l,
                                    addressText: (m + ' ' + u + ' ' + h + ' ' + l).trim(),
                                    avatar: o,
                                    nickname: c,
                                    manageStartTime: a.N.formatTime(d / 1000, 'YYYY-MM-dd hh:mm')
                                });
                            }
                        );
                    }, a.q)
                );
            }),
            onChooseChange(e) {
                var { type: t } = (0, a.g)(e);
                var { userNo: i, avatar: s, nickname: n, siteName: r, provinceName: o, cityName: c, districtName: d, shippingAddress: m } = this;
                var { site_no: u } = this.$query;
                if ('change' === t) {
                    a.J.trigger(20, {
                        siteNo: u,
                        userNo: i,
                        nickname: n,
                        avatar: s,
                        address: r,
                        provinceName: o,
                        cityName: c,
                        districtName: d,
                        shippingAddress: m,
                        type: 'exchange'
                    }),
                        (0, a.O)({
                            url: a.L.mentionManager
                        });
                } else {
                    if ('remove' === t) {
                        this.setData({
                            showConfirmDialog: true
                        });
                    }
                }
            },
            getCaptainSalary: (0, a._)(function () {
                var that = this;
                var { salaryList: t, isLoading: i, userNo: n, siteNo: o } = that;
                if (!i) {
                    that.setData({
                        isLoading: true
                    });
                    return (0, a.G)(
                        (0, a.o)(
                            function () {
                                return (0, a.f)(
                                    (0, r.du)({
                                        data: {
                                            manager_user_no: n,
                                            site_no: o,
                                            page: that.pageNum,
                                            size: that.pageSize
                                        }
                                    }),
                                    function (i) {
                                        var { bonusList: n = [] } = i || {};
                                        var r = (n || []).map((e) => ((e.bonusTime = a.N.formatTime(e.bonusTime / 1000, 'YYYY-MM-dd hh:mm')), e));
                                        var o = {
                                            isLoading: false,
                                            hasMore: false
                                        };
                                        if (r.length) {
                                            o.salaryList = 1 === that.pageNum ? r : t.concat(r);
                                            o.hasMore = true;
                                            that.pageNum++;
                                        }
                                        that.setData(s({}, o));
                                    }
                                );
                            },
                            function () {
                                that.setData({
                                    isLoading: false
                                });
                            }
                        )
                    );
                }
            }),
            handleCloseDialog() {
                this.setData({
                    showConfirmDialog: false
                });
            },
            handleDelete: (0, a._)(function () {
                var that = this;
                var { siteNo: t } = that;
                return (0, a.a8)(
                    that
                        .$baseRequest({
                            url: '/api/ktt/user/site/delete_self_site_manager',
                            data: {
                                siteNo: t
                            }
                        })
                        .then(
                            (0, a._)(function () {
                                return (0, a.f)(
                                    (0, a.aj)({
                                        title: '本自提点管理员移除成功',
                                        icon: 'none'
                                    }),
                                    function () {
                                        that.onDeleteSuccess();
                                    }
                                );
                            })
                        )
                        .catch(a.e)
                );
            }),
            onDeleteSuccess() {
                var { siteNo: e } = this;
                a.J.triggerOnce(21, {
                    siteNo: e
                });
                (0, a.dy)();
            },
            gotoChat() {
                var { userNo: e } = this;
                (0, a.Y)({
                    toUserNo: e
                });
            },
            queryPermission: (0, a._)(function () {
                var that = this;
                var { site_no: t } = that.$query;
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/activity/site/permission/query',
                            $c: true,
                            $s: true,
                            data: {
                                siteNo: t
                            }
                        })
                        .catch(a.e),
                    function (t) {
                        var i = (0, a.k)((t = t || {}), 'result.permissionList') || [];
                        var s = [];
                        var n = {};
                        var r = '';
                        var o = {};
                        i.forEach((e) => {
                            if (e.moduleName !== r) {
                                o = {
                                    moduleName: e.moduleName,
                                    selected: true,
                                    idList: []
                                };
                                s.push(o);
                                r = e.moduleName;
                            }
                            o.selected = o.selected && e.selected;
                            o.idList.push(e.permissionCode);
                            n[e.permissionCode] = e;
                        });
                        that.setData({
                            permissionIdList: s,
                            permissionMap: n
                        });
                    }
                );
            }),
            handleSwitchChange: (0, a.t)(function (t) {
                var { permCode: s } = (0, a.g)(t);
                var { permissionMap: n, permissionIdList: r } = this;
                var { selected: o } = n[s];
                var c = 1 === o ? 0 : 1;
                n[s].selected = c;
                if (s === e.cancelVerification && 1 === c && 0 === n[e.verification].selected) {
                    n[e.verification].selected = c;
                    this.$showToast({
                        title: '需与商品核销权限同时打开'
                    });
                }
                if (s === e.verification && 0 === c && 1 === n[e.cancelVerification].selected) {
                    n[e.cancelVerification].selected = c;
                    this.$showToast({
                        title: '需与取消商品核销权限同时关闭'
                    });
                }
                var d = r.findIndex((e) => e.idList.includes(s));
                if (d >= 0) {
                    var m = r[d].idList.every((e) => 1 === n[e].selected);
                    this.setData(
                        i(
                            {
                                permissionMap: n
                            },
                            'permissionIdList[' + d + '].selected',
                            m
                        )
                    );
                }
                this.updatePermission(n);
            }),
            handleModuleSwitchChange: (0, a.t)(function (e) {
                for (
                    var { moduleIndex: t } = (0, a.g)(e),
                        { permissionIdList: s, permissionMap: n } = this,
                        { selected: r, idList: o } = s[t],
                        c = 1 === r ? 0 : 1,
                        d = (0, a.dB)(n),
                        m = 0;
                    m < o.length;
                    m++
                ) {
                    d[o[m]].selected = c;
                }
                this.setData(
                    i(
                        {
                            permissionMap: d
                        },
                        'permissionIdList[' + t + '].selected',
                        c
                    )
                );
                this.updatePermission(d);
            }),
            updatePermission(e) {
                var { site_no: t } = this.$query;
                this.$baseRequest({
                    url: '/api/ktt_gateway/activity/site/permission/update',
                    $c: true,
                    $s: true,
                    data: {
                        selectedVos: Object.values(e),
                        siteNo: t
                    }
                }).catch(() => {
                    this.queryPermission();
                });
            },
            tapPermissionItem() {
                if (this.$getCurrentProxyUserNo()) {
                    this.$showToast({
                        title: '仅支持团长本人操作'
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/mentionAddressCaptainInfo/index.js'
    }
);
require('./packageCreate/pages/mentionAddressCaptainInfo/index.js');
