$gwx10_XC_38 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_38 || [];
        function gz$gwx10_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [[7], [3, 'isMallTemplate']],
                        [
                            [2, '!'],
                            [[7], [3, 'isFromGoods']]
                        ]
                    ],
                    [1, '店铺运费模版'],
                    [
                        [2, '?:'],
                        [[7], [3, 'curUseTemplated']],
                        [1, '当前使用运费模版'],
                        [1, '运费模版']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'curUseTemplated']],
                    [
                        [2, '!'],
                        [[7], [3, 'isMallTemplate']]
                    ]
                ]);
                Z([[6], [[7], [3, 'currentTemplateInfo']], [3, 'templateName']]);
                Z([3, 'b6p']);
                Z([3, 'd58']);
                Z([[6], [[7], [3, 'currentTemplateInfo']], [3, 'isDefault']]);
                Z([[10], [[7], [3, 'currentTemplateInfo']]]);
                Z([3, 'MaterialContent']);
                Z([3, '162']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isFromAcg']]
                ]);
                Z([3, 'byr']);
                Z([3, 'handleSearch']);
                Z([3, 'd6f']);
                Z([3, '搜索运费模版']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchKey']]);
                Z([[7], [3, 'isMallTemplate']]);
                Z([3, 'handleSelect']);
                Z([3, 'a9s']);
                Z([[6], [[7], [3, 'DEFAULT_TEMPLATE_INFO']], [3, 'templateId']]);
                Z([
                    [2, '-'],
                    [1, 1]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeMaterialId']],
                    [[6], [[7], [3, 'DEFAULT_TEMPLATE_INFO']], [3, 'templateId']]
                ]);
                Z([3, 'd6a']);
                Z([
                    [2, '!'],
                    [[7], [3, 'curUseTemplated']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'defaultIsFree']],
                    [[7], [3, 'isFromGoods']]
                ]);
                Z([
                    [2, '||'],
                    [[7], [3, 'hasMore']],
                    [[6], [[7], [3, 'materialList']], [3, 'length']]
                ]);
                Z([3, 'fetchMaterialList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'materialList']]);
                Z([3, 'index']);
                Z(z[5]);
                Z(z[18]);
                Z(z[19]);
                Z([[6], [[7], [3, 'item']], [3, 'materialId']]);
                Z([[7], [3, 'index']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'activeMaterialId']],
                    [[6], [[7], [3, 'item']], [3, 'materialId']]
                ]);
                Z([3, 'bww']);
                Z(z[23]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'curUseTemplated']],
                        [[6], [[7], [3, 'item']], [3, 'costTemplateId']]
                    ],
                    [[7], [3, 'isMallTemplate']]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'item']], [3, 'isDefault']],
                    [[7], [3, 'isFromGoods']]
                ]);
                Z(z[17]);
                Z([[10], [[7], [3, 'item']]]);
                Z(z[8]);
                Z([3, 'o5 d56']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isMallTemplate']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, '$isGroupAdmin']]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchKey']],
                    [1, '暂无搜索结果'],
                    [1, '暂无运费模版']
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'searchKey']],
                    [1, 'search'],
                    [1, 'default']
                ]);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [
                            [2, '&&'],
                            [[7], [3, 'isMallTemplate']],
                            [
                                [2, '!'],
                                [[7], [3, 'isFromGoods']]
                            ]
                        ],
                        [[7], [3, 'isFromAcg']]
                    ],
                    [1, 232],
                    [1, 162]
                ]);
                Z([3, 'dt1']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '!'],
                            [[7], [3, '$isGroupAdmin']]
                        ],
                        [[6], [[7], [3, 'materialList']], [3, 'length']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'isFromAcg']]
                    ]
                ]);
                Z([3, 'dt2']);
                Z(z[49]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'materialList']], [3, 'length']],
                    [
                        [2, '!'],
                        [[7], [3, 'isFromAcg']]
                    ]
                ]);
                Z(z[8]);
                Z([3, 'd59']);
                Z([[7], [3, 'noShippingAreaText']]);
                Z([[7], [3, 'freeShippingAreaText']]);
                Z([[7], [3, 'showApplyModal']]);
                Z([3, 'handleChangeModel']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_38 = true;
        var x = ['./packageCreate/pages/deliverManage/deliverManage.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['MaterialContent'] = function (e, s, r, gg) {
            var z = gz$gwx10_XC_38_1();
            var b = x[0] + ':MaterialContent';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreate/pages/deliverManage/deliverManage.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _n('v');
                _rz(z, oB, 'class', 60, e, s, gg);
                var xC = _v();
                _(oB, xC);
                if (_oz(z, 61, e, s, gg)) {
                    xC.wxVkey = 1;
                }
                var oD = _v();
                _(oB, oD);
                if (_oz(z, 62, e, s, gg)) {
                    oD.wxVkey = 1;
                }
                xC.wxXCkey = 1;
                oD.wxXCkey = 1;
                _(r, oB);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_38_1();
            var cJXB = _n('r');
            _rz(z, cJXB, 'style', 0, e, s, gg);
            var cMXB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cJXB, cMXB);
            var hKXB = _v();
            _(cJXB, hKXB);
            if (_oz(z, 2, e, s, gg)) {
                hKXB.wxVkey = 1;
                var oNXB = _v();
                _(hKXB, oNXB);
                if (_oz(z, 3, e, s, gg)) {
                    oNXB.wxVkey = 1;
                    var lOXB = _n('v');
                    _rz(z, lOXB, 'class', 4, e, s, gg);
                    var aPXB = _n('v');
                    _rz(z, aPXB, 'class', 5, e, s, gg);
                    var tQXB = _v();
                    _(aPXB, tQXB);
                    if (_oz(z, 6, e, s, gg)) {
                        tQXB.wxVkey = 1;
                    }
                    var eRXB = _v();
                    _(aPXB, eRXB);
                    var bSXB = _oz(z, 8, e, s, gg);
                    var oTXB = _gd(x[0], bSXB, e_, d_);
                    if (oTXB) {
                        var xUXB = _1z(z, 7, e, s, gg) || {};
                        var cur_globalf = gg.f;
                        eRXB.wxXCkey = 3;
                        oTXB(xUXB, xUXB, eRXB, gg);
                        gg.f = cur_globalf;
                    } else {
                        _w(bSXB, x[0], 3, 322);
                    }
                    tQXB.wxXCkey = 1;
                    _(lOXB, aPXB);
                    var oVXB = _n('t');
                    _rz(z, oVXB, 'deltaHeight', 9, e, s, gg);
                    _(lOXB, oVXB);
                    _(oNXB, lOXB);
                }
                var fWXB = _n('t');
                _(hKXB, fWXB);
                oNXB.wxXCkey = 1;
                oNXB.wxXCkey = 3;
            } else {
                hKXB.wxVkey = 2;
                var cXXB = _v();
                _(hKXB, cXXB);
                if (_oz(z, 10, e, s, gg)) {
                    cXXB.wxVkey = 1;
                    var oZXB = _n('v');
                    _rz(z, oZXB, 'class', 11, e, s, gg);
                    var o2XB = _mz(z, 'eg', ['bind:onSearch', 12, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
                    _(oZXB, o2XB);
                    var c1XB = _v();
                    _(oZXB, c1XB);
                    if (_oz(z, 17, e, s, gg)) {
                        c1XB.wxVkey = 1;
                        var l3XB = _mz(z, 'v', ['bindtap', 18, 'class', 1, 'data-id', 2, 'data-index', 3], [], e, s, gg);
                        var a4XB = _n('m');
                        _rz(z, a4XB, 'select', 22, e, s, gg);
                        _(l3XB, a4XB);
                        var t5XB = _n('v');
                        _rz(z, t5XB, 'class', 23, e, s, gg);
                        var e6XB = _v();
                        _(t5XB, e6XB);
                        if (_oz(z, 24, e, s, gg)) {
                            e6XB.wxVkey = 1;
                        }
                        var b7XB = _v();
                        _(t5XB, b7XB);
                        if (_oz(z, 25, e, s, gg)) {
                            b7XB.wxVkey = 1;
                        }
                        e6XB.wxXCkey = 1;
                        b7XB.wxXCkey = 1;
                        _(l3XB, t5XB);
                        _(c1XB, l3XB);
                    }
                    c1XB.wxXCkey = 1;
                    c1XB.wxXCkey = 3;
                    _(cXXB, oZXB);
                }
                var hYXB = _v();
                _(hKXB, hYXB);
                if (_oz(z, 26, e, s, gg)) {
                    hYXB.wxVkey = 1;
                    var o8XB = _mz(z, 's', ['bind:loadMore', 27, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                    var x9XB = _v();
                    _(o8XB, x9XB);
                    var o0XB = function (cBYB, fAYB, hCYB, gg) {
                        var cEYB = _n('v');
                        _rz(z, cEYB, 'class', 34, cBYB, fAYB, gg);
                        var oFYB = _mz(z, 'v', ['bindtap', 35, 'class', 1, 'data-id', 2, 'data-index', 3], [], cBYB, fAYB, gg);
                        var lGYB = _n('m');
                        _rz(z, lGYB, 'select', 39, cBYB, fAYB, gg);
                        _(oFYB, lGYB);
                        var aHYB = _n('v');
                        _rz(z, aHYB, 'class', 40, cBYB, fAYB, gg);
                        var eJYB = _n('v');
                        _rz(z, eJYB, 'class', 41, cBYB, fAYB, gg);
                        var bKYB = _v();
                        _(eJYB, bKYB);
                        if (_oz(z, 42, cBYB, fAYB, gg)) {
                            bKYB.wxVkey = 1;
                        }
                        var oLYB = _v();
                        _(eJYB, oLYB);
                        if (_oz(z, 43, cBYB, fAYB, gg)) {
                            oLYB.wxVkey = 1;
                        }
                        bKYB.wxXCkey = 1;
                        oLYB.wxXCkey = 1;
                        _(aHYB, eJYB);
                        var tIYB = _v();
                        _(aHYB, tIYB);
                        if (_oz(z, 44, cBYB, fAYB, gg)) {
                            tIYB.wxVkey = 1;
                        }
                        tIYB.wxXCkey = 1;
                        _(oFYB, aHYB);
                        _(cEYB, oFYB);
                        var xMYB = _v();
                        _(cEYB, xMYB);
                        var oNYB = _oz(z, 46, cBYB, fAYB, gg);
                        var fOYB = _gd(x[0], oNYB, e_, d_);
                        if (fOYB) {
                            var cPYB = _1z(z, 45, cBYB, fAYB, gg) || {};
                            var cur_globalf = gg.f;
                            xMYB.wxXCkey = 3;
                            fOYB(cPYB, cPYB, xMYB, gg);
                            gg.f = cur_globalf;
                        } else {
                            _w(oNYB, x[0], 5, 1544);
                        }
                        var hQYB = _n('v');
                        _rz(z, hQYB, 'class', 47, cBYB, fAYB, gg);
                        var oRYB = _v();
                        _(hQYB, oRYB);
                        if (_oz(z, 48, cBYB, fAYB, gg)) {
                            oRYB.wxVkey = 1;
                        }
                        var cSYB = _v();
                        _(hQYB, cSYB);
                        if (_oz(z, 49, cBYB, fAYB, gg)) {
                            cSYB.wxVkey = 1;
                        }
                        oRYB.wxXCkey = 1;
                        cSYB.wxXCkey = 1;
                        _(cEYB, hQYB);
                        _(hCYB, cEYB);
                        return hCYB;
                    };
                    x9XB.wxXCkey = 4;
                    _2z(z, 32, o0XB, e, s, gg, x9XB, 'item', 'index', 'index');
                    _(hYXB, o8XB);
                } else if (_oz(z, 50, e, s, gg)) {
                    hYXB.wxVkey = 2;
                    var oTYB = _mz(z, 'bw', ['hintText', 51, 'type', 1], [], e, s, gg);
                    _(hYXB, oTYB);
                }
                var lUYB = _n('t');
                _rz(z, lUYB, 'deltaHeight', 53, e, s, gg);
                _(hKXB, lUYB);
                var aVYB = _n('v');
                _rz(z, aVYB, 'class', 54, e, s, gg);
                var tWYB = _v();
                _(aVYB, tWYB);
                if (_oz(z, 55, e, s, gg)) {
                    tWYB.wxVkey = 1;
                    var eXYB = _n('v');
                    _rz(z, eXYB, 'class', 56, e, s, gg);
                    var bYYB = _v();
                    _(eXYB, bYYB);
                    if (_oz(z, 57, e, s, gg)) {
                        bYYB.wxVkey = 1;
                    }
                    var oZYB = _v();
                    _(eXYB, oZYB);
                    if (_oz(z, 58, e, s, gg)) {
                        oZYB.wxVkey = 1;
                    }
                    bYYB.wxXCkey = 1;
                    oZYB.wxXCkey = 1;
                    _(tWYB, eXYB);
                }
                var x1YB = _n('t');
                _(aVYB, x1YB);
                tWYB.wxXCkey = 1;
                _(hKXB, aVYB);
                cXXB.wxXCkey = 1;
                cXXB.wxXCkey = 3;
                hYXB.wxXCkey = 1;
                hYXB.wxXCkey = 3;
                hYXB.wxXCkey = 3;
            }
            var oLXB = _v();
            _(cJXB, oLXB);
            if (_oz(z, 63, e, s, gg)) {
                oLXB.wxVkey = 1;
                var o2YB = _mz(z, 'c', ['bind:close', 64, 'closeType', 1], [], e, s, gg);
                _(oLXB, o2YB);
            }
            hKXB.wxXCkey = 1;
            hKXB.wxXCkey = 3;
            hKXB.wxXCkey = 3;
            oLXB.wxXCkey = 1;
            oLXB.wxXCkey = 3;
            _(r, cJXB);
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
                g = '$gwx10_XC_38';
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
    $gwx10_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/deliverManage/deliverManage.wxml'] = [$gwx10_XC_38, './packageCreate/pages/deliverManage/deliverManage.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/deliverManage/deliverManage.wxml'] = $gwx10_XC_38('./packageCreate/pages/deliverManage/deliverManage.wxml');
}
__wxRoute = 'packageCreate/pages/deliverManage/deliverManage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/deliverManage/deliverManage.js';
define(
    'packageCreate/pages/deliverManage/deliverManage.js',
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
        var t = require('../../../@babel/runtime/y');
        var a = require('../../../@babel/runtime/w');
        var i = require('../../../c');
        var r = require('../../$/a5');
        var l = require('../../c');
        var s = require('../../$/hs');
        var n = require('../../$/hq');
        var o = ['regionMap'];
        var p = ['regionMap'];
        var d = ['isDelete', 'isEdit', 'index'];
        function m(e, t) {
            var { shippingCostType: i, costTemplateId: r, costTemplateName: s } = e;
            var { noShippingRegions: n = [], freeShippingRegions: o = [] } = e;
            var p = (e.shippingCostRegions || []).map((e) => a(a({}, e), (0, l.cg)(e, i)));
            o = o.filter((e) => !!t[e.provinceId]);
            n = n.filter((e) => !!t[e.provinceId]);
            return a(
                a({}, e),
                {},
                {
                    materialName: e.materialName || s,
                    materialId: e.materialId || r,
                    noShippingRegions: n,
                    shippingCostRegions: p,
                    freeShippingRegions: o,
                    freeShippingAreaText: (0, l.ch)(t, o),
                    noShippingAreaText: (0, l.ch)(t, n),
                    shippingCostModuleTextList: p
                        .map(
                            (e, a) =>
                                e && {
                                    key: 'key' + (a + 1),
                                    areaText: (0, l.ch)(t, e.regionList || []),
                                    rule: (0, l.ci)(e, i)
                                }
                        )
                        .filter((e) => e && e.rule && e.areaText)
                }
            );
        }
        class h extends i.B {
            constructor(e) {
                var { regionMap: i = {} } = e;
                var r = t(e, o);
                super({
                    requestConfig: a(a({}, l.cf), r),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 10,
                    key: 'materialId',
                    name: 'MaterialListModel'
                });
                this.regionMap = i;
            }
            formatData(e) {
                var { materialList: t } = e.result;
                return (t || []).map((e) => m(e, this.regionMap));
            }
        }
        class u extends i.B {
            constructor(e) {
                var { regionMap: i = {} } = e;
                var r = t(e, p);
                super({
                    requestConfig: a(
                        {
                            url: '/api/ktt_group/freight/v2/query_mall_template_info_list',
                            $c: true,
                            $s: true
                        },
                        r
                    ),
                    pageNumberKey: 'page_number',
                    pageSizeKey: 'page_size',
                    pageSize: 10,
                    key: 'costTemplateId',
                    name: 'TemplateListModel'
                });
                this.regionMap = i;
                this.freeShippingGoodsCount = 0;
            }
            formatData(e) {
                var { mallCostTemplateVolist: t, freeShippingGoodsCount: a } = e.result;
                this.freeShippingGoodsCount = a;
                return (t || []).map((e) => m(e, this.regionMap));
            }
        }
        (0, r.p)({
            mixins: [i.gf],
            pageProperties: l.cj,
            regionMap: {},
            currentTemplateId: '',
            materialModel: null,
            templateModel: null,
            data: {
                DEFAULT_TEMPLATE_INFO: l.X,
                $gray: {
                    gangaotai: false
                },
                activeMaterialIndex: -3,
                activeMaterialId: l.X.templateId,
                fixedCost: '',
                materialList: [],
                hasMore: false,
                isLoading: true,
                currentTemplateInfo: {},
                curUseTemplated: '',
                showApplyModal: false,
                isMallTemplate: false,
                defaultIsFree: false,
                freeShippingGoodsCount: 0,
                searchKey: '',
                isFromAcg: false
            },
            onLoad: (0, i._)(function (e) {
                var that = this;
                var { cost_template_id: a, create_mall_template: r, is_from_goods: s, is_from_acg: n, is_default: o } = e;
                var p = !!r;
                var d = {
                    isMallTemplate: p,
                    curUseTemplated: '',
                    isFromGoods: s,
                    activeMaterialId: a || '',
                    isFromAcg: !!n
                };
                if (a && a !== l.X.templateId) {
                    that.currentTemplateId = a;
                    d.curUseTemplated = a;
                }
                that.setData(d);
                that.initRegionMap();
                return (0, i.f)(that.initCityMap(), function () {
                    if (that.currentTemplateId && !p) {
                        that.fetchTemplateInfo(!!o);
                    } else {
                        that.fetchMaterialList();
                    }
                    that.updateMaterialInfo();
                });
            }),
            onShow() {
                var { isFromAcg: e } = this;
                if (e && this.$hasShow) {
                    this.fetchMaterialList();
                }
            },
            onUnload() {
                i.J.cancel(82);
            },
            handleChangeDefault(e) {
                var { materialId: t, isDefault: a } = e;
                var i = this.isFromAcg ? '/api/ktt_gateway/cet/set_default' : '/api/ktt_group/freight/v2/modify_default_material';
                return this.$baseRequest({
                    url: i,
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    data: {
                        materialId: t,
                        isDefault: a
                    }
                });
            },
            handleSwitchDefault: (0, i._)(function (t) {
                var that = this;
                var { index: r } = (0, i.g)(t);
                var { materialList: l } = that;
                var { isDefault: s, materialId: n } = l[r];
                that.$showLoading();
                return (0, i.d)(
                    function () {
                        return (0, i.a8)(
                            s
                                ? that
                                      .handleChangeDefault({
                                          materialId: n,
                                          isDefault: false
                                      })
                                      .then(() => {
                                          that.setData(e({}, 'materialList[' + r + '].isDefault', false));
                                      })
                                      .catch(i.e)
                                : that
                                      .handleChangeDefault({
                                          materialId: n,
                                          isDefault: true
                                      })
                                      .then(() => {
                                          that.setData(
                                              l.reduce(
                                                  (e, t, a) => (t.isDefault && (e['materialList[' + a + '].isDefault'] = false), e),
                                                  e({}, 'materialList[' + r + '].isDefault', true)
                                              )
                                          );
                                      })
                                      .catch(i.e)
                        );
                    },
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            updateMaterialInfo() {
                var that = this;
                i.J.listen(
                    82,
                    (0, i._)(function (l) {
                        var { isDelete: s, isEdit: n, index: o } = l;
                        var p = t(l, d);
                        var { materialList: h, isMallTemplate: u, curUseTemplated: g } = that;
                        return (0, i.D)(function () {
                            if (!s) {
                                return (0, i.D)(function () {
                                    if (n) {
                                        var t = a(a({}, h[o]), p);
                                        return (0, i.d)(
                                            function () {
                                                if (u) {
                                                    var { costTemplateId: e = '' } = h[o];
                                                    return (0, i.f)(that.fetchMallTemplateInfo(e).catch(i.e), function (i) {
                                                        t = a(a({}, t), i);
                                                        if (e === g) {
                                                            that.handleEmitTemplate(o);
                                                        }
                                                    });
                                                }
                                            },
                                            function () {
                                                that.setData(e({}, 'materialList[' + o + ']', m(t, that.regionMap)));
                                            }
                                        );
                                    }
                                    that.getModel().reset();
                                    that.setData({
                                        materialList: [],
                                        hasMore: false
                                    });
                                    that.fetchMaterialList();
                                });
                            }
                            var t = h.splice(o, 1);
                            that.setData({
                                materialList: h,
                                activeMaterialIndex: -3,
                                activeMaterialId: ''
                            });
                            if (u && t[0].costTemplateId === g) {
                                that.handleEmitTemplate();
                            }
                        });
                    })
                );
            },
            handleSearch(e) {
                var { value: t = '' } = (0, i.g)(e);
                this.getModel().reset();
                this.setData({
                    searchKey: t.trim(),
                    materialList: [],
                    hasMore: false
                });
                this.fetchMaterialList();
            },
            handleSelect(e) {
                var { index: t, id: a } = (0, i.g)(e);
                this.setData({
                    activeMaterialIndex: t,
                    activeMaterialId: a
                });
            },
            handleInput(t) {
                var { key: a, value: r = '' } = (0, i.g)(t);
                this.setData(e({}, a, r.trim()));
            },
            handleEmitTemplate(e) {
                var t;
                var { materialList: i, defaultIsFree: r } = this;
                if (0 === e || e) {
                    var { materialId: s, materialName: n, shippingCostType: o, isDefault: p } = i[e];
                    t = {
                        templateId: s,
                        templateDesc: n,
                        shippingCostType: o,
                        isDefault: p
                    };
                } else {
                    t = a(
                        a({}, l.X),
                        {},
                        {
                            isDefault: r
                        }
                    );
                }
                this.$eventChannel.emitPromise(73, t, false);
            },
            handleSubmitTap: (0, i._)(function () {
                var that = this;
                var { materialList: t = [], isMallTemplate: a, activeMaterialId: r, isFromAcg: s } = that;
                var n = t.findIndex((e) => e.materialId === r);
                if (that.validate()) {
                    return (0, i.D)(function () {
                        if (!s) {
                            return (0, i.D)(function () {
                                if (!a) {
                                    var { materialId: s, isDefault: o } = t[n];
                                    var p = {
                                        materialId: s,
                                        materialType: 0
                                    };
                                    return (0, i.f)(that.saveTemplateWithMaterial(p), function (t) {
                                        var a = {
                                            templateId: (t = t || {}).templateId,
                                            isTemplateDefault: !!o,
                                            templateDesc: t.templateName || l.X.templateDesc,
                                            shippingCostType: t.shippingCostType
                                        };
                                        if (t.templateId) {
                                            that.$eventChannel.emitPromise(73, a, false);
                                            (0, i.dy)();
                                        }
                                    });
                                }
                                r === l.X.templateId ? that.handleEmitTemplate() : that.handleEmitTemplate(n);
                                (0, i.dy)();
                            });
                        }
                        that.$eventChannel.emitPromise(
                            73,
                            {
                                materialId: r
                            },
                            false
                        );
                        (0, i.dy)();
                    });
                }
            }),
            handleDeliverTemplateUnbind() {
                this.$eventChannel.emitPromise(73, l.X, false);
                (0, i.dy)();
            },
            switchToList() {
                this.getModel().reset();
                this.setData({
                    curUseTemplated: '',
                    materialList: [],
                    hasMore: false
                });
                this.fetchMaterialList();
            },
            gotoCreateDeliverTemplate() {
                var { isFromAcg: e, isMallTemplate: t, materialList: a } = this;
                e
                    ? a.length >= 10
                        ? (this.$showToast({
                              title: '模版数量已达上限，最多10个'
                          }),
                          (0, i.dy)())
                        : (0, i.O)({
                              url: i.L.acgEditShippingTemplate,
                              params: {
                                  is_create_new: '1'
                              }
                          })
                    : (0, i.O)({
                          url: i.L.deliverTemplateManage,
                          params: {
                              create_mall_template: t ? 1 : ''
                          }
                      });
            },
            gotoEditDeliverTemplate(e) {
                var { index: t } = (0, i.g)(e);
                var { materialList: r, isFromAcg: l } = this;
                if (!(t < 0 || t >= r.length)) {
                    if (l) {
                        var { materialId: s } = r[t] || {};
                        (0, i.O)({
                            url: i.L.acgEditShippingTemplate,
                            params: {
                                material_id: s
                            }
                        });
                    } else {
                        var n = a(
                            {
                                index: t
                            },
                            r[t]
                        );
                        i.J.trigger(81, n);
                        (0, i.O)({
                            url: i.L.deliverTemplateManage,
                            params: {
                                create_mall_template: this.isMallTemplate ? 1 : ''
                            }
                        });
                    }
                }
            },
            getMaterialModel() {
                this.materialModel ||
                    (this.materialModel = new h({
                        regionMap: this.regionMap
                    }));
                return this.materialModel;
            },
            getTemplateModel() {
                this.templateModel ||
                    (this.templateModel = new u({
                        regionMap: this.regionMap
                    }));
                return this.templateModel;
            },
            getModel() {
                var { isMallTemplate: e } = this;
                return e ? this.getTemplateModel() : this.getMaterialModel();
            },
            fetchMaterialList() {
                var { isMallTemplate: e, searchKey: t, isFromAcg: a } = this;
                if (a) {
                    this.queryAcgTemplateList();
                } else {
                    this.setData({
                        isLoading: true
                    });
                    var r;
                    var l = this.getModel();
                    r = e
                        ? {
                              need_goods_count: true,
                              cost_template_id: t ? '' : this.currentTemplateId || '',
                              keyword: t || ''
                          }
                        : {
                              keywords: t || ''
                          };
                    l.getNextPage({
                        data: r
                    })
                        .then((t) => {
                            var { originList: a = [], list: r = [], pageNumber: s, abort: n } = t;
                            if (!n) {
                                var o = {
                                    materialList: (1 === s ? [] : this.materialList).concat(r),
                                    hasMore: a.length > 0,
                                    isLoading: false
                                };
                                if (e && 1 === s) {
                                    var p = (0, i.k)(r, '0.isDefault');
                                    o.defaultIsFree = !p;
                                    o.freeShippingGoodsCount = l.freeShippingGoodsCount;
                                }
                                this.setData(o);
                            }
                        })
                        .catch(() => {
                            this.setData({
                                hasMore: false,
                                isLoading: false
                            });
                        });
                }
            },
            fetchMallTemplateInfo: (0, i._)(function (e) {
                return (0, i.f)(
                    this.$baseRequest(
                        a(
                            a({}, l.Y),
                            {},
                            {
                                data: {
                                    templateId: e
                                }
                            }
                        )
                    ).catch(i.e),
                    function (e) {
                        return (0, i.k)(e, 'result.mallCostTemplateVo') || {};
                    }
                );
            }),
            fetchTemplateInfo: (0, i._)(function (e) {
                var that = this;
                return (0, i.f)(
                    that
                        .$baseRequest(
                            a(
                                a({}, l.ck),
                                {},
                                {
                                    data: {
                                        templateId: that.currentTemplateId
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (r) {
                        var l = (0, i.k)(r, 'result') || {};
                        that.setData({
                            currentTemplateInfo: a(
                                {
                                    isDefault: e
                                },
                                m(l, that.regionMap)
                            )
                        });
                    }
                );
            }),
            saveTemplateWithMaterial: (0, i._)(function (e) {
                var t = false;
                var that = this;
                that.$showLoading({
                    mask: true
                });
                return (0, i.n)(
                    (0, i.o)(function () {
                        return (0, i.f)(
                            that.$baseRequest(
                                a(
                                    a({}, l.bA),
                                    {},
                                    {
                                        data: e
                                    }
                                )
                            ),
                            function (e) {
                                var { result: a = {} } = e || {};
                                that.$hideLoading();
                                t = true;
                                return a;
                            }
                        );
                    }, i.q),
                    function (e) {
                        return t ? e : (that.$hideLoading(), null);
                    }
                );
            }),
            initRegionMap() {
                var e = s.R;
                this.$gray.gangaotai || (e = s.R.filter((e) => !n.B.includes(e.regionId)));
                this.regionMap = e.reduce((e, t) => (t && (e[t.regionId] = t), e), {});
            },
            initCityMap: (0, i._)(function () {
                var that = this;
                return (0, i.G)(
                    (0, i.o)(
                        function () {
                            return (0, i.f)(i.dH.getRegionsData(), function () {
                                var t = i.dH.getRegions();
                                if (t) {
                                    t.forEach((t) => {
                                        var a = that.regionMap;
                                        if (a[t.id]) {
                                            a[t.id].children = t.children;
                                        }
                                    });
                                }
                            });
                        },
                        function (t) {
                            that.$error({
                                e: t,
                                msg: 'deliverManage initCityMap fail'
                            });
                        }
                    )
                );
            }),
            validate() {
                var { activeMaterialId: e, isMallTemplate: t, activeMaterialIndex: a } = this;
                var r = new i.bN();
                t ? r.add('required', e, '请选择运费模版') : r.add('required', a >= 0, '请选择运费模版');
                var l = r.validate();
                if (l) {
                    this.$showToast({
                        title: l,
                        icon: 'none'
                    });
                }
                return !l;
            },
            handleChangeModel() {
                this.setData({
                    showApplyModal: !this.showApplyModal
                });
            },
            queryAcgTemplateList: (0, i._)(function () {
                var that = this;
                return (0, i.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/cet/list',
                            $c: true
                        })
                        .catch(i.e),
                    function (t) {
                        if (null == t ? void 0 : t.result) {
                            var r = that.regionMap;
                            var { materialList: l } = t.result;
                            var s = (l || []).map((e) => {
                                var { freeShippingRegions: t, noShippingRegions: l, fixedCostShippingRegions: s } = e;
                                return a(
                                    a({}, e),
                                    {},
                                    {
                                        freeShippingAreaText: (t || []).map((e) => (0, i.k)(r, e + '.regionName')).join('，'),
                                        noShippingAreaText: (l || []).map((e) => (0, i.k)(r, e + '.regionName')).join('，'),
                                        shippingCostModuleTextList: (s || []).map((e) => {
                                            var { regionIdList: t, shippingCost: a } = e;
                                            return {
                                                rule: i.N.price(a, 100) + '元运费',
                                                areaText: (t || []).map((e) => (0, i.k)(r, e + '.regionName')).join('，')
                                            };
                                        })
                                    }
                                );
                            });
                            that.setData({
                                materialList: s,
                                hasMore: false,
                                isLoading: false
                            });
                        }
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/deliverManage/deliverManage.js'
    }
);
require('./packageCreate/pages/deliverManage/deliverManage.js');
