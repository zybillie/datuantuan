$gwx10_XC_17 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_17 || [];
        function gz$gwx10_XC_17_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '常用角色添加']);
                Z([3, 'b69']);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'tabType']],
                        [[6], [[7], [3, 'TAB_TYPE']], [3, 'ip']]
                    ],
                    [1, '搜索关键词'],
                    [1, '搜索角色组名称']
                ]);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'listData']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadListData']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([
                    [2, '==='],
                    [[7], [3, 'tabType']],
                    [[6], [[7], [3, 'TAB_TYPE']], [3, 'role']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'listData']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'isLoading']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, '暂无搜索结果'],
                    [1, '暂无常用角色']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchValue']],
                    [1, 'search'],
                    [1, 'default']
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'tabType']],
                        [[6], [[7], [3, 'TAB_TYPE']], [3, 'role']]
                    ],
                    [1, 138],
                    [1, 0]
                ]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_17 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_17 = true;
        var x = ['./packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_17_1();
            var aJ5 = _n('r');
            _rz(z, aJ5, 'style', 0, e, s, gg);
            var eL5 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aJ5, eL5);
            var bM5 = _n('v');
            _rz(z, bM5, 'class', 2, e, s, gg);
            var oP5 = _mz(z, 'eg', ['bind:onSearch', 3, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(bM5, oP5);
            var oN5 = _v();
            _(bM5, oN5);
            if (_oz(z, 8, e, s, gg)) {
                oN5.wxVkey = 1;
                var fQ5 = _mz(z, 's', ['bind:loadMore', 9, 'hasMore', 1, 'loading', 2, 'noMoreText', 3], [], e, s, gg);
                _(oN5, fQ5);
            }
            var xO5 = _v();
            _(bM5, xO5);
            if (_oz(z, 13, e, s, gg)) {
                xO5.wxVkey = 1;
                var cR5 = _n('t');
                _(xO5, cR5);
            }
            oN5.wxXCkey = 1;
            oN5.wxXCkey = 3;
            xO5.wxXCkey = 1;
            xO5.wxXCkey = 3;
            _(aJ5, bM5);
            var tK5 = _v();
            _(aJ5, tK5);
            if (_oz(z, 14, e, s, gg)) {
                tK5.wxVkey = 1;
                var hS5 = _mz(z, 'bw', ['hintText', 15, 'type', 1], [], e, s, gg);
                _(tK5, hS5);
            }
            var oT5 = _n('t');
            _rz(z, oT5, 'deltaHeight', 17, e, s, gg);
            _(aJ5, oT5);
            var cU5 = _n('an');
            _rz(z, cU5, 'id', 18, e, s, gg);
            _(aJ5, cU5);
            tK5.wxXCkey = 1;
            tK5.wxXCkey = 3;
            _(r, aJ5);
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
                g = '$gwx10_XC_17';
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
    $gwx10_XC_17();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxml'] = [$gwx10_XC_17, './packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxml'] = $gwx10_XC_17('./packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.wxml');
}
__wxRoute = 'packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.js';
define(
    'packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.js',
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
        var a = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var r = require('../../c');
        class i extends t.B {
            constructor(e) {
                if (void 0 === e) {
                    e = {};
                }
                super({
                    requestConfig: a(
                        {
                            url: '/api/ktt_gateway/acg/group/role_group/query_list',
                            $c: true
                        },
                        e
                    ),
                    pageNumberKey: 'page_no',
                    pageSizeKey: 'page_size',
                    pageSize: 20,
                    key: 'roleGroupSn',
                    name: 'RoleGroupModel'
                });
            }
            formatList(e) {
                var { list: t } = e || {};
                return (t || []).map((e) =>
                    a(
                        a({}, e),
                        {},
                        {
                            roleNameStr: (e.roleNameList || []).join('、')
                        }
                    )
                );
            }
        }
        var o = {
            ip: 'ip',
            role: 'role'
        };
        (0, t.f_)({
            pageProperties: r.k,
            behaviors: [t.Z],
            initProperties: {
                roleModel: null
            },
            data: {
                searchValue: '',
                listData: [],
                hasMore: false,
                isLoading: true,
                TAB_LIST: [
                    {
                        name: 'IP系列库',
                        type: o.ip
                    },
                    {
                        name: '常用角色',
                        type: o.role
                    }
                ],
                TAB_TYPE: o,
                tabType: o.role
            },
            methods: {
                onSign() {
                    this.loadListData();
                },
                getRoleModel() {
                    this.roleModel || (this.roleModel = new i());
                    return this.roleModel;
                },
                getModel() {
                    return this.getRoleModel();
                },
                loadListData() {
                    var e = this.getModel();
                    this.s({
                        isLoading: true
                    });
                    return e
                        .getNextPage()
                        .then((e) => {
                            var { list: a = [], pageNumber: t, abort: r, hasMore: i } = e;
                            if (!r) {
                                var { listData: o } = this;
                                var s = 1 === t ? a : o.concat(a);
                                this.s({
                                    isLoading: false,
                                    listData: s,
                                    hasMore: i
                                });
                            }
                        })
                        .catch(() => {
                            this.s({
                                isLoading: false,
                                hasMore: false
                            });
                        });
                },
                handleSearch(e) {
                    var { value: a } = (0, t.g)(e);
                    this.getModel().reset();
                    this.getModel().updateRequestParams({
                        data: {
                            keyword: a
                        }
                    });
                    this.s({
                        searchValue: a
                    });
                    this.loadListData();
                },
                FP() {
                    this.$addNextShowCallback(() => {
                        this.getModel().reset();
                        this.loadListData();
                    });
                    (0, t.O)({
                        url: t.L.addSpecTemplete,
                        params: {
                            is_from_acg: 1
                        }
                    });
                },
                FQ(e) {
                    var { index: a } = (0, t.g)(e);
                    var { listData: r } = this;
                    var { roleNameList: i } = r[a] || {};
                    this.$eventChannel.emitPromise(366, {
                        roleNameList: i,
                        isRole: true
                    });
                    (0, t.dy)();
                },
                FR(r) {
                    var { index: i } = (0, t.g)(r);
                    var { listData: o } = this;
                    var { roleNameList: s, roleGroupSn: l, roleGroupName: n } = o[i] || {};
                    this.$eventChannel.cancel(67);
                    this.$eventChannel.emitPromise(67, {
                        customizeSpecId: l,
                        specName: n,
                        specAttrs: s
                    });
                    this.$eventChannel.cancel(68);
                    this.$eventChannel.on(68, (t) => {
                        var { roleGroupName: r, roleNameList: s } = t;
                        this.s(
                            e(
                                {},
                                'listData[' + i + ']',
                                a(
                                    a({}, o[i]),
                                    {},
                                    {
                                        roleGroupName: r,
                                        roleNameList: s,
                                        roleNameStr: (s || []).join('、')
                                    }
                                )
                            )
                        );
                    });
                    (0, t.O)({
                        url: t.L.addSpecTemplete,
                        params: {
                            is_from_acg: 1
                        }
                    });
                },
                FS: (0, t._)(function (e) {
                    var that = this;
                    var { index: r } = (0, t.g)(e);
                    var { listData: i } = that;
                    var { roleGroupSn: o, roleGroupName: s } = i[r] || {};
                    return (0, t.f)(
                        that.$showModal({
                            content: '确定删除「' + s + '」吗?',
                            cancelText: '取消',
                            confirmText: '确定'
                        }),
                        function (e) {
                            if (null == e ? void 0 : e.confirm) {
                                that.$baseRequest({
                                    url: '/api/ktt_gateway/acg/group/role_group/delete',
                                    $c: true,
                                    data: {
                                        role_group_sn: o
                                    }
                                })
                                    .then(() => {
                                        i.splice(r, 1);
                                        that.s({
                                            listData: i
                                        });
                                    })
                                    .catch(t.e);
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.js'
    }
);
require('./packageCreate/pages/acgSelectGoodsIp/acgSelectGoodsIp.js');
