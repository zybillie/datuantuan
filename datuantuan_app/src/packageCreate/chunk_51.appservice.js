$gwx10_XC_47 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_47 || [];
        function gz$gwx10_XC_47_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团管理员']);
                Z([[6], [[7], [3, 'groupAdminListTemp']], [3, 'length']]);
                Z([3, 'be5']);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([3, '搜索微信昵称/备注']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchText']]);
                Z([[6], [[7], [3, 'groupAdminList']], [3, 'length']]);
                Z([[7], [3, 'groupAdminList']]);
                Z([3, 'index']);
                Z([3, 'ack']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'recentVisitStr']]);
                Z([3, 'wx/ed1f.png']);
                Z([3, 'bl4']);
                Z([1, 162]);
                Z([
                    [2, '!'],
                    [[7], [3, '$isGroupAdmin']]
                ]);
                Z([3, 'dt1']);
                Z([3, 'handleBtnsImpr']);
                Z([3, '']);
                Z([3, 'search']);
                Z(z[19]);
                Z(z[21]);
                Z([[7], [3, 'showInviteToast']]);
                Z([3, 'wx/231a.png']);
                Z([3, 'd7v']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_47 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_47 = true;
        var x = ['./packageCreate/pages/groupAdminList/groupAdminList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_47_1();
            var oT4B = _n('r');
            _rz(z, oT4B, 'style', 0, e, s, gg);
            var lW4B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oT4B, lW4B);
            var cU4B = _v();
            _(oT4B, cU4B);
            if (_oz(z, 2, e, s, gg)) {
                cU4B.wxVkey = 1;
                var tY4B = _n('v');
                _rz(z, tY4B, 'class', 3, e, s, gg);
                var b14B = _mz(z, 'eg', ['bind:onSearch', 4, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                _(tY4B, b14B);
                var eZ4B = _v();
                _(tY4B, eZ4B);
                if (_oz(z, 9, e, s, gg)) {
                    eZ4B.wxVkey = 1;
                    var o24B = _v();
                    _(eZ4B, o24B);
                    var x34B = function (f54B, o44B, c64B, gg) {
                        var o84B = _n('v');
                        _rz(z, o84B, 'class', 12, f54B, o44B, gg);
                        var o04B = _mz(z, 'j', ['externalClass', 13, 'src', 1], [], f54B, o44B, gg);
                        _(o84B, o04B);
                        var c94B = _v();
                        _(o84B, c94B);
                        if (_oz(z, 15, f54B, o44B, gg)) {
                            c94B.wxVkey = 1;
                        }
                        c94B.wxXCkey = 1;
                        _(c64B, o84B);
                        return c64B;
                    };
                    o24B.wxXCkey = 4;
                    _2z(z, 10, x34B, e, s, gg, o24B, 'item', 'index', 'index');
                } else {
                    eZ4B.wxVkey = 2;
                    var lA5B = _mz(z, 'a', ['src', 16, 'vClass', 1], [], e, s, gg);
                    _(eZ4B, lA5B);
                }
                eZ4B.wxXCkey = 1;
                eZ4B.wxXCkey = 3;
                eZ4B.wxXCkey = 3;
                _(cU4B, tY4B);
                var aB5B = _n('t');
                _rz(z, aB5B, 'deltaHeight', 18, e, s, gg);
                _(cU4B, aB5B);
                var aX4B = _v();
                _(cU4B, aX4B);
                if (_oz(z, 19, e, s, gg)) {
                    aX4B.wxVkey = 1;
                    var tC5B = _n('v');
                    _rz(z, tC5B, 'class', 20, e, s, gg);
                    var eD5B = _n('e');
                    _rz(z, eD5B, 'bind:onImpr', 21, e, s, gg);
                    _(tC5B, eD5B);
                    var bE5B = _n('t');
                    _(tC5B, bE5B);
                    _(aX4B, tC5B);
                }
                aX4B.wxXCkey = 1;
                aX4B.wxXCkey = 3;
            } else {
                cU4B.wxVkey = 2;
                var oF5B = _mz(z, 'bw', ['hintText', 22, 'type', 1], [], e, s, gg);
                var xG5B = _v();
                _(oF5B, xG5B);
                if (_oz(z, 24, e, s, gg)) {
                    xG5B.wxVkey = 1;
                    var oH5B = _n('e');
                    _rz(z, oH5B, 'bind:onImpr', 25, e, s, gg);
                    _(xG5B, oH5B);
                }
                xG5B.wxXCkey = 1;
                xG5B.wxXCkey = 3;
                _(cU4B, oF5B);
            }
            var oV4B = _v();
            _(oT4B, oV4B);
            if (_oz(z, 26, e, s, gg)) {
                oV4B.wxVkey = 1;
                var fI5B = _mz(z, 'a', ['src', 27, 'vClass', 1], [], e, s, gg);
                _(oV4B, fI5B);
            }
            cU4B.wxXCkey = 1;
            cU4B.wxXCkey = 3;
            cU4B.wxXCkey = 3;
            oV4B.wxXCkey = 1;
            oV4B.wxXCkey = 3;
            _(r, oT4B);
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
                g = '$gwx10_XC_47';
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
    $gwx10_XC_47();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/groupAdminList/groupAdminList.wxml'] = [$gwx10_XC_47, './packageCreate/pages/groupAdminList/groupAdminList.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/groupAdminList/groupAdminList.wxml'] = $gwx10_XC_47('./packageCreate/pages/groupAdminList/groupAdminList.wxml');
}
__wxRoute = 'packageCreate/pages/groupAdminList/groupAdminList';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/groupAdminList/groupAdminList.js';
define(
    'packageCreate/pages/groupAdminList/groupAdminList.js',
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

        var t = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var e = require('../../$/a5');
        var a = require('../../c');
        var r = 4778195;
        var s = 4778194;
        (0, e.p)({
            mixins: [i.hm, i.gf],
            pageProperties: a.cN,
            organizerInfo: {},
            data: {
                isEdit: false,
                shareTicketInfo: {},
                noTicket: true,
                groupAdminListTemp: [],
                groupAdminList: [],
                searchText: '',
                showInviteToast: false
            },
            onLoad(t) {
                this.setData({
                    isEdit: !!t.collection_activity_no && !t.is_create_new
                });
                i.J.listen(98, (t) => {
                    var { groupAdminList: e = [], organizerInfo: a } = t || {};
                    e.forEach((t) => (t.nickname = t.nickname || t.nickName || t.userName));
                    this.setData({
                        groupAdminList: e,
                        groupAdminListTemp: e
                    });
                    this.organizerInfo = a || {};
                    this.getShareTicket();
                    i.J.cancel(98);
                });
            },
            onUnload() {
                if (this.timeoutId) {
                    clearTimeout(this.timeoutId);
                }
            },
            onShareAppMessage() {
                var { shareTicketInfo: e = {} } = this;
                var { ticket: a = '', imageUrl: r = '', shareText: s = '' } = e;
                var n = {
                    imageUrl: r || (0, i.u)('wx/9e42'),
                    title: s || this.organizerInfo.userName + '邀请你成为该团管理员~',
                    path: i.L.activity,
                    params: t(
                        t({}, this.k()),
                        {},
                        {
                            collection_activity_no: this.$query.collection_activity_no,
                            user_no: this.$getCurrentProxyUserNo() || (0, i.ae)(),
                            ticket: a,
                            scene: 37
                        }
                    )
                };
                return i.gk.call(
                    this,
                    {},
                    {
                        scene: 37,
                        shareinfo: n
                    }
                );
            },
            handleSearch(t) {
                var { value: e = '' } = (0, i.g)(t);
                var a = e.trim();
                this.setData({
                    searchText: a,
                    groupAdminList: this.groupAdminListTemp.filter((t) => this.isUserMatched(t, a))
                });
            },
            handleInviteWithoutAuth() {
                this.$click({
                    page_el_sn: r
                });
                var { isEdit: t, noTicket: e } = this;
                if (t) {
                    if (e) {
                        (0, i.h)({
                            title: '暂不支持分享，请稍后重试',
                            icon: 'none'
                        });
                    }
                } else {
                    this.setData({
                        showInviteToast: true
                    });
                    if (this.timeoutId) {
                        clearTimeout(this.timeoutId);
                    }
                    this.timeoutId = setTimeout(() => {
                        this.setData({
                            showInviteToast: false
                        });
                    }, 1500);
                }
            },
            handleBtnsImpr() {
                this.$impr({
                    page_el_sn: r
                });
                this.$impr({
                    page_el_sn: s
                });
            },
            gotoGroupAdminSetting() {
                this.$click({
                    page_el_sn: s
                });
                var { collection_activity_no: t } = this.$query;
                i.J.trigger(98, {
                    groupAdminList: this.groupAdminListTemp,
                    organizerInfo: this.organizerInfo
                });
                (0, i.dz)({
                    url: i.L.groupAdminSetting,
                    params: {
                        collection_activity_no: t
                    }
                });
            },
            getShareTicket: (0, i._)(function () {
                var that = this;
                if (that.isEdit && !that.$isGroupAdmin) {
                    return (0, i.f)(
                        that
                            .$generalShareTicket({
                                data: {
                                    shareScene: 37,
                                    shareType: 0,
                                    collectionActivityNo: that.$query.collection_activity_no
                                }
                            })
                            .catch(i.e),
                        function (i) {
                            var e = (i || {}).result || {};
                            that.setData({
                                shareTicketInfo: e,
                                noTicket: !e.ticket
                            });
                        }
                    );
                }
            }),
            isUserMatched: (t, i) => (t.nickname || '').includes(i) || (t.remark || '').includes(i)
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/groupAdminList/groupAdminList.js'
    }
);
require('./packageCreate/pages/groupAdminList/groupAdminList.js');
