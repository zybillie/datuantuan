$gwx3_XC_51 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_51 || [];
        function gz$gwx3_XC_51_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([[7], [3, 'showGroupCatePanel']]);
                Z([3, '选择分类']);
                Z([3, 'a-3']);
                Z([3, 'body']);
                Z([3, 'a-4']);
                Z([3, 'a-5']);
                Z([3, 'a-6']);
                Z([[7], [3, 'activityCategoryStatList']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([
                    a,
                    [3, 'a-7 '],
                    [
                        [2, '?:'],
                        [
                            [2, '=='],
                            [[7], [3, 'activityCategory']],
                            [[6], [[7], [3, 'item']], [3, 'categoryId']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'categoryId']]);
                Z([[6], [[7], [3, 'item']], [3, 'categoryName']]);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'categoryName']]]);
                Z([
                    [2, '!'],
                    [[7], [3, 'noShowNum']]
                ]);
                Z([a, [3, '('], [[6], [[7], [3, 'item']], [3, 'activityNum']], [3, ')']]);
                Z([[7], [3, 'isB']]);
                Z([3, 'm2']);
                Z([3, '更多操作(排序、修改、删除等)，请前往']);
                Z([3, 'handleJump2CategoryManage']);
                Z([3, 'a3-']);
                Z([3, '分类管理']);
                Z([3, 'asx']);
                Z(z[17]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_51 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_51 = true;
        var x = ['./mainAsy/a/cc.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_51_1();
            var lWBB = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var aXBB = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var b1BB = _n('v');
            _rz(z, b1BB, 'class', 5, e, s, gg);
            var o2BB = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 6], [], e, s, gg);
            var x3BB = _n('v');
            _rz(z, x3BB, 'class', 7, e, s, gg);
            var o4BB = _v();
            _(x3BB, o4BB);
            var f5BB = function (h7BB, c6BB, o8BB, gg) {
                var o0BB = _mz(z, 'v', ['bind:tap', 10, 'class', 1, 'data-id', 2, 'data-name', 3], [], h7BB, c6BB, gg);
                var aBCB = _oz(z, 14, h7BB, c6BB, gg);
                _(o0BB, aBCB);
                var lACB = _v();
                _(o0BB, lACB);
                if (_oz(z, 15, h7BB, c6BB, gg)) {
                    lACB.wxVkey = 1;
                    var tCCB = _n('text');
                    var eDCB = _oz(z, 16, h7BB, c6BB, gg);
                    _(tCCB, eDCB);
                    _(lACB, tCCB);
                }
                lACB.wxXCkey = 1;
                _(o8BB, o0BB);
                return o8BB;
            };
            o4BB.wxXCkey = 2;
            _2z(z, 8, f5BB, e, s, gg, o4BB, 'item', 'index', 'index');
            _(o2BB, x3BB);
            _(b1BB, o2BB);
            _(aXBB, b1BB);
            var tYBB = _v();
            _(aXBB, tYBB);
            if (_oz(z, 17, e, s, gg)) {
                tYBB.wxVkey = 1;
                var bECB = _n('v');
                _rz(z, bECB, 'class', 18, e, s, gg);
                var oFCB = _n('v');
                var xGCB = _oz(z, 19, e, s, gg);
                _(oFCB, xGCB);
                _(bECB, oFCB);
                var oHCB = _mz(z, 'v', ['bindtap', 20, 'class', 1], [], e, s, gg);
                var fICB = _oz(z, 22, e, s, gg);
                _(oHCB, fICB);
                _(bECB, oHCB);
                var cJCB = _n('v');
                _rz(z, cJCB, 'class', 23, e, s, gg);
                _(bECB, cJCB);
                _(tYBB, bECB);
            }
            var eZBB = _v();
            _(aXBB, eZBB);
            if (_oz(z, 24, e, s, gg)) {
                eZBB.wxVkey = 1;
                var hKCB = _n('t');
                _(eZBB, hKCB);
            }
            tYBB.wxXCkey = 1;
            eZBB.wxXCkey = 1;
            eZBB.wxXCkey = 3;
            _(lWBB, aXBB);
            _(r, lWBB);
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
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx3_XC_51';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                if (typeof outerGlobal.__webview_engine_version__ != 'undefined' && outerGlobal.__webview_engine_version__ + 0.000001 >= 0.020001 && outerGlobal.__mergeData__) {
                    env = outerGlobal.__mergeData__(env, dd);
                }
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                    if (typeof outerGlobal.__webview_engine_version__ == 'undefined' || outerGlobal.__webview_engine_version__ + 0.000001 < 0.010001) {
                        return _ev(root);
                    }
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
    $gwx3_XC_51();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cc.wxml'] = [$gwx3_XC_51, './mainAsy/a/cc.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cc.wxml'] = $gwx3_XC_51('./mainAsy/a/cc.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/cc.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'a-3{background-color:#fff}\n.',
            [1],
            'a-4{padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'a-5{background-color:#fff;max-height:',
            [0, 846],
            ';min-height:',
            [0, 426],
            '}\n.',
            [1],
            'a-5 .',
            [1],
            'a-6{display:flex;flex-wrap:wrap}\n.',
            [1],
            'a-5 .',
            [1],
            'a-6 .',
            [1],
            'a-7{align-items:center;background-color:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#58595b;display:flex;font-size:',
            [0, 28],
            ';height:',
            [0, 76],
            ';justify-content:center;line-height:',
            [0, 28],
            ';margin:',
            [0, 24],
            ' ',
            [0, 24],
            ' 0 0;width:',
            [0, 331],
            '}\n.',
            [1],
            'a-5 .',
            [1],
            'a-6 .',
            [1],
            'a-7.',
            [1],
            'lz{background-color:rgba(7,193,96,.08);color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'a-5 .',
            [1],
            'a-6 .',
            [1],
            'a-7:nth-of-type(2n){margin-right:0}\n.',
            [1],
            'a-5 .',
            [1],
            'a-6 .',
            [1],
            'a-7:last-child{margin-bottom:',
            [0, 80],
            '}\n.',
            [1],
            'm2{align-items:center;background-color:#fff;color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';justify-content:center;line-height:1;padding:',
            [0, 8],
            ' 0 ',
            [0, 24],
            ';position:relative;text-align:center;z-index:20}\n.',
            [1],
            'm2 .',
            [1],
            'a3-{color:var(--theme-color-green,#07c160);margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'm2 .',
            [1],
            'a3-,.',
            [1],
            'm2 .',
            [1],
            'asx{display:inline-block}\n.',
            [1],
            'm2 .',
            [1],
            'asx{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png");background-position:100%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 40],
            ';margin-left:',
            [0, 4],
            ';position:relative;transform:translateY(',
            [0, 1],
            ');width:',
            [0, 20],
            '}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/cc.wxss'
        }
    );
}
