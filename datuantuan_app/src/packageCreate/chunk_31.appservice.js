$gwx10_XC_25 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_25 || [];
        function gz$gwx10_XC_25_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '修改'],
                        [1, '新增']
                    ],
                    [3, '常用'],
                    [[7], [3, 'showSpecName']]
                ]);
                Z([3, 'dsx']);
                Z([[7], [3, 'specList']]);
                Z([3, 'index']);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'specList']], [3, 'length']],
                    [1, 1]
                ]);
                Z([3, 'handleConfirm']);
                Z([3, '保存']);
                Z([3, 'confirm']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_25 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_25 = true;
        var x = ['./packageCreate/pages/addSpecTemplete/addSpecTemplete.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_25_1();
            var o0OB = _n('r');
            _rz(z, o0OB, 'style', 0, e, s, gg);
            var xAPB = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(o0OB, xAPB);
            var oBPB = _n('v');
            _rz(z, oBPB, 'class', 3, e, s, gg);
            var fCPB = _v();
            _(oBPB, fCPB);
            var cDPB = function (oFPB, hEPB, cGPB, gg) {
                var lIPB = _v();
                _(cGPB, lIPB);
                if (_oz(z, 6, oFPB, hEPB, gg)) {
                    lIPB.wxVkey = 1;
                }
                lIPB.wxXCkey = 1;
                return cGPB;
            };
            fCPB.wxXCkey = 2;
            _2z(z, 4, cDPB, e, s, gg, fCPB, 'item', 'index', 'index');
            var aJPB = _mz(z, 'hw', ['bindconfirm', 7, 'okText', 1, 'type', 2], [], e, s, gg);
            _(oBPB, aJPB);
            _(o0OB, oBPB);
            var tKPB = _n('an');
            _rz(z, tKPB, 'id', 10, e, s, gg);
            _(o0OB, tKPB);
            _(r, o0OB);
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
                g = '$gwx10_XC_25';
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
    $gwx10_XC_25();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addSpecTemplete/addSpecTemplete.wxml'] = [$gwx10_XC_25, './packageCreate/pages/addSpecTemplete/addSpecTemplete.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addSpecTemplete/addSpecTemplete.wxml'] = $gwx10_XC_25('./packageCreate/pages/addSpecTemplete/addSpecTemplete.wxml');
}
__wxRoute = 'packageCreate/pages/addSpecTemplete/addSpecTemplete';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/addSpecTemplete/addSpecTemplete.js';
define(
    'packageCreate/pages/addSpecTemplete/addSpecTemplete.js',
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

        var e = require('../../../c');
        var a = require('../../$/a5');
        var t = require('../../c');
        (0, a.p)({
            pageProperties: t.aq,
            behaviors: [e.s],
            data: {
                $gray: {
                    skuLimit: t.ar
                },
                parentId: void 0,
                parentName: '',
                specList: [
                    {
                        name: ''
                    }
                ],
                MAX_NAME_LENGTH: 30,
                isEdit: false,
                showSpecName: '规格',
                isFromAcg: false
            },
            onLoad() {
                var { is_from_acg: e } = this.$query;
                this.setData({
                    isFromAcg: !!e,
                    showSpecName: e ? '角色' : '规格'
                });
                this.$eventChannel.once(67, (e) => {
                    var { customizeSpecId: a, specName: t, specAttrs: i = [] } = e;
                    this.setData({
                        isEdit: !!t,
                        parentId: a,
                        parentName: t,
                        specList: i.map((e) => ({
                            name: e
                        }))
                    });
                });
            },
            onUnload() {
                this.$eventChannel.cancel(67);
            },
            handleAddSpecAttr() {
                var { specList: e, parentId: a, parentName: i, isFromAcg: s } = this;
                var r = [
                    {
                        parentId: a,
                        parentName: i,
                        specList: e
                    }
                ];
                if (s) {
                    if (e.length >= 150) {
                        return void this.$showToast({
                            title: '角色数量不能大于150个'
                        });
                    }
                } else if (
                    !(0, t.as)({
                        skuInfoList: r,
                        index: 0
                    })
                ) {
                    return;
                }
                this.setData({
                    specList: (e || []).concat([
                        {
                            name: ''
                        }
                    ])
                });
            },
            handleDelete(a) {
                var { index: t } = (0, e.g)(a);
                var { specList: i } = this;
                i.splice(t, 1);
                this.setData({
                    specList: i
                });
            },
            validateSpec() {
                var {
                    specList: a,
                    parentName: t,
                    $gray: { skuLimit: i },
                    showSpecName: s,
                    isFromAcg: r
                } = this;
                var n = new e.bN();
                n.add('maxLength', t, 30, s + '名称最多30个字');
                r
                    ? n.add('maxValue', a.length, 150, '角色不能超过150个')
                    : n.add('maxValue', a.length, i.singleSpec.subSpecNum, '单个规格类目下，具体规格不能超过' + i.singleSpec.subSpecNum + '个');
                n.add('required', t, '请填写' + s + '组名称');
                n.add('required', a.length, '每个' + s + '组下至少填写一个' + s);
                for (var o = {}, d = 0; d < a.length; d++) {
                    var { name: c = '' } = a[d];
                    n.add('required', c, '请填写第' + (d + 1) + '个' + s + '名称');
                    n.add('maxLength', c, 30, s + '不能大于30个字');
                    n.add('required', !o[c], '' + s + (d + 1) + '与' + s + o[c] + '名称相同');
                    o[c] = d + 1;
                }
                var p = n.validate();
                if (p) {
                    this.$showToast({
                        title: p
                    });
                }
                return !p;
            },
            handleConfirm() {
                if (this.validateSpec()) {
                    var { parentId: a, isEdit: t, parentName: i, specList: s, isFromAcg: r } = this;
                    if (r) {
                        this.handleSaveRoleGroup();
                    } else {
                        var n = {
                            customizeSpecId: a,
                            specName: i,
                            specAttrs: s.map((e) => e.name)
                        };
                        var o = t ? '/api/ktt_group/goods_library/customize_spec/modify' : '/api/ktt_group/goods_library/customize_spec/save';
                        (0, e.i)();
                        this.$baseRequest({
                            url: o,
                            convertToCamel: true,
                            convertRequestToSnake: true,
                            data: n
                        })
                            .then(() => {
                                (0, e.j)();
                                (0, e.dy)();
                            })
                            .catch(() => (0, e.j)(true));
                    }
                }
            },
            handleSaveRoleGroup: (0, e._)(function () {
                var that = this;
                var { parentId: t, isEdit: i, parentName: s, specList: r } = that;
                that.$showLoading();
                var n = r.map((e) => e.name);
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/acg/group/role_group/save',
                            $c: true,
                            data: {
                                role_group_sn: i ? t : null,
                                role_group_name: s,
                                role_name_list: n
                            }
                        })
                        .catch(e.e),
                    function (t) {
                        that.$hideLoading();
                        return (0, e.D)(function () {
                            if (null == t ? void 0 : t.success) {
                                return (0, e.f)(
                                    (0, e.aj)({
                                        title: '保存成功'
                                    }),
                                    function () {
                                        if (i) {
                                            that.$eventChannel.emitPromise(68, {
                                                roleGroupName: s,
                                                roleNameList: n
                                            });
                                        }
                                        (0, e.dy)();
                                    }
                                );
                            }
                        });
                    }
                );
            }),
            handleBack: (0, e._)(function () {
                var that = this;
                var { parentName: t, specList: i, showSpecName: s, isEdit: r } = that;
                var n = !r && (t || i.some((e) => e.name));
                return (0, e.D)(function () {
                    if (n) {
                        return (0, e.f)(
                            that.$showModal({
                                title: '是否保存编辑的' + s + '?',
                                cancelText: '不保存',
                                confirmText: '保存'
                            }),
                            function (t) {
                                t.confirm ? that.handleConfirm() : (0, e.dy)();
                            }
                        );
                    }
                    (0, e.dy)();
                });
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/addSpecTemplete/addSpecTemplete.js'
    }
);
require('./packageCreate/pages/addSpecTemplete/addSpecTemplete.js');
