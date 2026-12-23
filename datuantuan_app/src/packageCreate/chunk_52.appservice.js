$gwx10_XC_48 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_48 || [];
        function gz$gwx10_XC_48_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团管理员设置']);
                Z([3, 'be5']);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([3, '搜索微信昵称/备注']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchText']]);
                Z([[6], [[7], [3, 'userList']], [3, 'length']]);
                Z([3, 'loadUserList']);
                Z([3, 'ts']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '没有更多了']);
                Z([1, 200]);
                Z([[7], [3, 'userList']]);
                Z([3, 'index']);
                Z([3, 'ack']);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [[7], [3, 'firstNormalUserIndex']]
                ]);
                Z([3, 'd7x']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'recentVisitStr']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'isGroupOwner']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'isAdmin']]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'loading']]
                ]);
                Z([3, 'wx/ed1f.png']);
                Z([3, 'bl4']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_48 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_48 = true;
        var x = ['./packageCreate/pages/groupAdminSetting/groupAdminSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_48_1();
            var hK5B = _n('r');
            _rz(z, hK5B, 'style', 0, e, s, gg);
            var oL5B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(hK5B, oL5B);
            var cM5B = _n('v');
            _rz(z, cM5B, 'class', 2, e, s, gg);
            var lO5B = _mz(z, 'eg', ['bind:onSearch', 3, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(cM5B, lO5B);
            var oN5B = _v();
            _(cM5B, oN5B);
            if (_oz(z, 8, e, s, gg)) {
                oN5B.wxVkey = 1;
                var aP5B = _mz(z, 's', ['bind:loadMore', 9, 'exClsNoMoreClass', 1, 'hasMore', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var tQ5B = _v();
                _(aP5B, tQ5B);
                var eR5B = function (oT5B, bS5B, xU5B, gg) {
                    var fW5B = _n('v');
                    _rz(z, fW5B, 'class', 17, oT5B, bS5B, gg);
                    var cX5B = _v();
                    _(fW5B, cX5B);
                    if (_oz(z, 18, oT5B, bS5B, gg)) {
                        cX5B.wxVkey = 1;
                    }
                    var hY5B = _n('v');
                    _rz(z, hY5B, 'class', 19, oT5B, bS5B, gg);
                    var o25B = _mz(z, 'j', ['externalClass', 20, 'src', 1], [], oT5B, bS5B, gg);
                    _(hY5B, o25B);
                    var oZ5B = _v();
                    _(hY5B, oZ5B);
                    if (_oz(z, 22, oT5B, bS5B, gg)) {
                        oZ5B.wxVkey = 1;
                    }
                    var c15B = _v();
                    _(hY5B, c15B);
                    if (_oz(z, 23, oT5B, bS5B, gg)) {
                        c15B.wxVkey = 1;
                    }
                    oZ5B.wxXCkey = 1;
                    c15B.wxXCkey = 1;
                    _(fW5B, hY5B);
                    cX5B.wxXCkey = 1;
                    _(xU5B, fW5B);
                    return xU5B;
                };
                tQ5B.wxXCkey = 4;
                _2z(z, 15, eR5B, e, s, gg, tQ5B, 'item', 'index', 'index');
                _(oN5B, aP5B);
            } else if (_oz(z, 24, e, s, gg)) {
                oN5B.wxVkey = 2;
                var l35B = _mz(z, 'a', ['src', 25, 'vClass', 1], [], e, s, gg);
                _(oN5B, l35B);
            }
            oN5B.wxXCkey = 1;
            oN5B.wxXCkey = 3;
            oN5B.wxXCkey = 3;
            _(hK5B, cM5B);
            _(r, hK5B);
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
                g = '$gwx10_XC_48';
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
    $gwx10_XC_48();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/groupAdminSetting/groupAdminSetting.wxml'] = [$gwx10_XC_48, './packageCreate/pages/groupAdminSetting/groupAdminSetting.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/groupAdminSetting/groupAdminSetting.wxml'] = $gwx10_XC_48('./packageCreate/pages/groupAdminSetting/groupAdminSetting.wxml');
}
__wxRoute = 'packageCreate/pages/groupAdminSetting/groupAdminSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/groupAdminSetting/groupAdminSetting.js';
define(
    'packageCreate/pages/groupAdminSetting/groupAdminSetting.js',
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
        var i = require('../../$/a5');
        var s = require('../../c');
        (0, i.p)({
            mixins: [e.hm, e.gf],
            pageProperties: s.cO,
            pageNumber: 1,
            organizerInfo: {},
            data: {
                groupAdminList: [],
                searchText: '',
                firstNormalUserIndex: -1,
                userList: [],
                hasMore: true,
                loading: false
            },
            onLoad: (0, e._)(function () {
                var that = this;
                e.J.listen(98, (s) => {
                    var { groupAdminList: n = [], organizerInfo: t } = s || {};
                    that.setData({
                        groupAdminList: n.map((e) =>
                            r(
                                r({}, e),
                                {},
                                {
                                    isGroupAdmin: true
                                }
                            )
                        )
                    });
                    that.organizerInfo = t || {};
                    that.isGroupOwner = !that.organizerInfo.userNo || (0, e.cf)(that.organizerInfo.userNo);
                    that.isAdmin = !!that.$getCurrentProxyUserNo();
                    e.J.cancel(98);
                });
                that.$showLoading({
                    title: '加载中',
                    mask: true
                });
                return (0, e.f)(that.loadUserList(), function () {
                    that.$hideLoading();
                });
            }),
            handleSearch(r) {
                var { value: i = '' } = (0, e.g)(r);
                this.setData({
                    searchText: i.trim(),
                    hasMore: true
                });
                this.pageNumber = 1;
                this.loadUserList();
            },
            loadUserList: (0, e._)(function () {
                var that = this;
                var { searchText: s = '', userList: n = [], groupAdminList: t = [], hasMore: a = true, loading: o = false } = that;
                if (a && !o) {
                    that.setData({
                        loading: true
                    });
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/business/follow/query_follower_list',
                                $s: true,
                                $c: true,
                                $e: true,
                                data: {
                                    pageNumber: that.pageNumber,
                                    pageSize: 20,
                                    searchKeyWord: s,
                                    sortType: 16,
                                    sortAsc: false
                                }
                            })
                            .catch(e.e),
                        function (a) {
                            var { list: o = [] } = (a || {}).result || {};
                            return (0, e.f)(that.getGroupOwnerData(), function (e) {
                                var a = r(
                                    r({}, e),
                                    {},
                                    {
                                        isGroupOwner: true
                                    }
                                );
                                var u = o.filter((r) => a.userNo !== r.userNo && t.every((e) => e.userNo !== r.userNo));
                                if (1 === that.pageNumber && that.isUserMatched(a, s)) {
                                    u.unshift(a);
                                }
                                var d = (1 === that.pageNumber ? [] : n).concat(u);
                                var c = that.getNormalStartIndex(d);
                                if (1 === that.pageNumber) {
                                    var m = t.filter((r) => that.isUserMatched(r, s));
                                    c >= 0 ? (d.splice(c, 0, ...m), (c += m.length)) : d.splice(d.length, 0, ...m);
                                }
                                that.setData({
                                    userList: d,
                                    firstNormalUserIndex: c,
                                    hasMore: !!o.length,
                                    loading: false
                                });
                                that.pageNumber++;
                            });
                        }
                    );
                }
            }),
            toggleUserGroupAdmin: (0, e._)(function (i) {
                var that = this;
                var { idx: n } = (0, e.g)(i);
                var { userList: t = [], groupAdminList: a = [] } = that;
                that.$click({
                    page_el_sn: t[n].isGroupAdmin ? 4778188 : 4778187
                });
                var o = t.concat();
                o[n].isGroupAdmin = !o[n].isGroupAdmin;
                var u = o[n];
                o = that.sortUserList(o);
                var d = a.concat();
                var c = d.findIndex((r) => r.userNo === t[n].userNo);
                c >= 0
                    ? d.splice(c, 1)
                    : d.push(
                          r(
                              r({}, u),
                              {},
                              {
                                  isGroupAdmin: true
                              }
                          )
                      );
                that.setData({
                    userList: o,
                    firstNormalUserIndex: that.getNormalStartIndex(o),
                    groupAdminList: d
                });
                e.J.trigger(99, {
                    groupAdminList: d
                });
                return (0, e.f)();
            }),
            getGroupOwnerData: (0, e._)(function () {
                var that = this;
                var s = null;
                return (0, e.d)(
                    function () {
                        if (!that.$query.collection_activity_no) {
                            return (0, e.D)(function () {
                                if (that.isAdmin) {
                                    return (0, e.f)(that.g(), function (r) {
                                        s = r;
                                    });
                                }
                            });
                        }
                        s = that.organizerInfo;
                    },
                    function () {
                        s = s || (0, e.c7)();
                        return r(
                            r({}, s),
                            {},
                            {
                                nickname: s.nickname || s.userName || s.nickName
                            }
                        );
                    }
                );
            }),
            sortUserList: (r) =>
                r.sort((r, e) =>
                    e.isGroupOwner
                        ? r.isGroupOwner
                            ? 0
                            : 1
                        : e.isAdmin
                        ? r.isAdmin
                            ? 0
                            : r.isGroupOwner
                            ? -1
                            : 1
                        : e.isGroupAdmin
                        ? r.isGroupAdmin
                            ? 0
                            : r.isGroupOwner || r.isAdmin
                            ? -1
                            : 1
                        : r.isGroupOwner || r.isAdmin || r.isGroupAdmin
                        ? -1
                        : 0
                ),
            getNormalStartIndex(r) {
                if (void 0 === r) {
                    r = [];
                }
                for (var e = 0; e < r.length; e++) {
                    if (!(r[e].isGroupOwner || r[e].isAdmin || r[e].isGroupAdmin)) {
                        return e;
                    }
                }
                return -1;
            },
            isUserMatched: (r, e) => (r.nickname || '').includes(e) || (r.remark || '').includes(e)
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/groupAdminSetting/groupAdminSetting.js'
    }
);
require('./packageCreate/pages/groupAdminSetting/groupAdminSetting.js');
