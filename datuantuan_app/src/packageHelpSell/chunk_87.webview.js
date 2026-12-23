$gwx19_XC_86 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_86 || [];
        function gz$gwx19_XC_86_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_86_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_86_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_86_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '推荐组回收站']);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [
                            [2, '||'],
                            [[7], [3, 'hasMore']],
                            [[7], [3, 'loading']]
                        ],
                        [[7], [3, 'loadMoreError']]
                    ],
                    [[6], [[7], [3, 'supplyOwnerGroupList']], [3, 'length']]
                ]);
                Z([3, 'loadSupplyGroup']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z([1, 250]);
                Z([[7], [3, 'supplyOwnerGroupList']]);
                Z([3, 'index']);
                Z([3, 'ack']);
                Z([3, 'gn']);
                Z([3, 't']);
                Z([3, 'aiz']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'groupName']]]);
                Z([3, 'd']);
                Z([3, 'dl']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'groupDesc']]]);
                Z([3, 'exl']);
                Z([3, 'el']);
                Z([[6], [[7], [3, 'item']], [3, 'recOwnerUserInfos']]);
                Z(z[10]);
                Z([
                    [2, '<'],
                    [[7], [3, 'index']],
                    [1, 3]
                ]);
                Z([[6], [[7], [3, 'el']], [3, 'avatar']]);
                Z([3, 'cwu']);
                Z([1, false]);
                Z([
                    [2, '>'],
                    [[6], [[6], [[7], [3, 'item']], [3, 'recOwnerUserInfos']], [3, 'length']],
                    [1, 3]
                ]);
                Z([3, 'aspectFit']);
                Z([3, 'wx/8b3a']);
                Z([3, 'exm']);
                Z([3, 'handleRecycle']);
                Z([[6], [[7], [3, 'item']], [3, 'groupId']]);
                Z([3, 'a76']);
                Z([3, '还原']);
                Z([3, 'cancel']);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
                Z([3, 'search']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_86_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_86_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_86 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_86 = true;
        var x = ['./packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_86_1();
            var f14F = _n('r');
            _rz(z, f14F, 'style', 0, e, s, gg);
            var h34F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(f14F, h34F);
            var c24F = _v();
            _(f14F, c24F);
            if (_oz(z, 2, e, s, gg)) {
                c24F.wxVkey = 1;
                var o44F = _mz(z, 's', ['bind:loadMore', 3, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var c54F = _v();
                _(o44F, c54F);
                var o64F = function (a84F, l74F, t94F, gg) {
                    var bA5F = _n('v');
                    _rz(z, bA5F, 'class', 11, a84F, l74F, gg);
                    var oB5F = _n('v');
                    _rz(z, oB5F, 'class', 12, a84F, l74F, gg);
                    var xC5F = _n('v');
                    _rz(z, xC5F, 'class', 13, a84F, l74F, gg);
                    var oD5F = _n('v');
                    _rz(z, oD5F, 'class', 14, a84F, l74F, gg);
                    var fE5F = _oz(z, 15, a84F, l74F, gg);
                    _(oD5F, fE5F);
                    _(xC5F, oD5F);
                    var cF5F = _n('v');
                    _rz(z, cF5F, 'class', 16, a84F, l74F, gg);
                    _(xC5F, cF5F);
                    _(oB5F, xC5F);
                    var hG5F = _n('v');
                    _rz(z, hG5F, 'class', 17, a84F, l74F, gg);
                    var oH5F = _oz(z, 18, a84F, l74F, gg);
                    _(hG5F, oH5F);
                    _(oB5F, hG5F);
                    var cI5F = _n('v');
                    _rz(z, cI5F, 'class', 19, a84F, l74F, gg);
                    var lK5F = _v();
                    _(cI5F, lK5F);
                    var aL5F = function (eN5F, tM5F, bO5F, gg) {
                        var xQ5F = _v();
                        _(bO5F, xQ5F);
                        if (_oz(z, 23, eN5F, tM5F, gg)) {
                            xQ5F.wxVkey = 1;
                            var oR5F = _mz(z, 'a', ['src', 24, 'vClass', 1, 'webp', 2], [], eN5F, tM5F, gg);
                            _(xQ5F, oR5F);
                        }
                        xQ5F.wxXCkey = 1;
                        xQ5F.wxXCkey = 3;
                        return bO5F;
                    };
                    lK5F.wxXCkey = 4;
                    _2z(z, 21, aL5F, a84F, l74F, gg, lK5F, 'el', 'index', 'index');
                    var oJ5F = _v();
                    _(cI5F, oJ5F);
                    if (_oz(z, 27, a84F, l74F, gg)) {
                        oJ5F.wxVkey = 1;
                        var fS5F = _mz(z, 'a', ['mode', 28, 'src', 1, 'vClass', 2], [], a84F, l74F, gg);
                        _(oJ5F, fS5F);
                    }
                    oJ5F.wxXCkey = 1;
                    oJ5F.wxXCkey = 3;
                    _(oB5F, cI5F);
                    _(bA5F, oB5F);
                    var cT5F = _mz(z, 'b9', ['bindtap', 31, 'data-id', 1, 'exClsButtonClass', 2, 'text', 3, 'type', 4], [], a84F, l74F, gg);
                    _(bA5F, cT5F);
                    _(t94F, bA5F);
                    return t94F;
                };
                c54F.wxXCkey = 4;
                _2z(z, 9, o64F, e, s, gg, c54F, 'item', 'index', 'index');
                _(c24F, o44F);
            } else {
                c24F.wxVkey = 2;
                var hU5F = _n('v');
                _rz(z, hU5F, 'class', 36, e, s, gg);
                var oV5F = _mz(z, 'bw', ['hintText', 37, 'type', 1], [], e, s, gg);
                _(hU5F, oV5F);
                _(c24F, hU5F);
            }
            var cW5F = _n('t');
            _(f14F, cW5F);
            c24F.wxXCkey = 1;
            c24F.wxXCkey = 3;
            c24F.wxXCkey = 3;
            _(r, f14F);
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
                g = '$gwx19_XC_86';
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
    $gwx19_XC_86();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxml'] = [
        $gwx19_XC_86,
        './packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxml'] = $gwx19_XC_86(
        './packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\n.',
            [1],
            'ack{align-items:center;background-color:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:0 ',
            [0, 32],
            ' 0 ',
            [0, 52],
            '}\n.',
            [1],
            'ack .',
            [1],
            'left{display:flex;flex-shrink:0;justify-content:center;padding-top:',
            [0, 44],
            ';width:',
            [0, 100],
            '}\n.',
            [1],
            'ack .',
            [1],
            'gn{flex:1;margin:',
            [0, 16],
            ' 0 ',
            [0, 24],
            '}\n.',
            [1],
            'ack .',
            [1],
            'gn .',
            [1],
            't{align-items:center;color:#151516;display:flex;font-size:',
            [0, 32],
            ';justify-content:flex-start;line-height:1.5}\n.',
            [1],
            'ack .',
            [1],
            'gn .',
            [1],
            't .',
            [1],
            'aiz{font-weight:700;max-width:',
            [0, 490],
            '}\n.',
            [1],
            'ack .',
            [1],
            'gn .',
            [1],
            'dl,.',
            [1],
            'ack .',
            [1],
            'gn .',
            [1],
            't .',
            [1],
            'aiz{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ack .',
            [1],
            'gn .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 12],
            ';max-width:',
            [0, 500],
            '}\n.',
            [1],
            'ack .',
            [1],
            'gn .',
            [1],
            'exl{align-items:center;display:flex;justify-content:flex-start;margin-top:',
            [0, 16],
            ';padding-left:',
            [0, 15],
            '}\n.',
            [1],
            'ack .',
            [1],
            'gn .',
            [1],
            'exl .',
            [1],
            'cwu{border:',
            [0, 2],
            ' solid #fff;border-radius:',
            [0, 8],
            ';height:',
            [0, 40],
            ';margin-left:',
            [0, -16],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'ack .',
            [1],
            'gn .',
            [1],
            'exl .',
            [1],
            'exm{height:',
            [0, 36],
            ';margin-left:',
            [0, -16],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'ack .',
            [1],
            'a76{border-radius:',
            [0, 8],
            ';flex-shrink:0;font-size:',
            [0, 26],
            ';font-weight:400;height:',
            [0, 50],
            ';width:',
            [0, 110],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxss:1:1)',
        {
            path: './packageHelpSell/pages/supplyGroupRecycleList/supplyGroupRecycleList.wxss'
        }
    );
}
