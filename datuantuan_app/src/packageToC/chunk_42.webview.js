$gwx14_XC_37 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_37 || [];
        function gz$gwx14_XC_37_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'backgroundColor']]);
                Z([1, false]);
                Z([3, '#fff']);
                Z([[7], [3, 'resourceName']]);
                Z(z[3]);
                Z([3, 'bwr']);
                Z([a, [3, 'background-color:'], z[1]]);
                Z([[7], [3, 'headImageUrl']]);
                Z([3, 'loadMore']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'loading']]);
                Z([3, '']);
                Z(z[1]);
                Z([1, 300]);
                Z([
                    [2, '!'],
                    [[7], [3, 'pageLoading']]
                ]);
                Z([3, 'b6j']);
                Z([a, z[7][1], z[1]]);
                Z([[7], [3, 'listData']]);
                Z([3, 'item-wrap']);
                Z([3, 'handleItemImpr']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsId']]);
                Z([3, 'small']);
                Z([[7], [3, 'item']]);
                Z([[7], [3, 'ownerUserNo']]);
                Z([[7], [3, 'itemTracking']]);
                Z([[7], [3, 'type']]);
                Z(z[1]);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'type']],
                        [1, 'b']
                    ],
                    [1, 140],
                    [1, 0]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'type']],
                    [1, 'b']
                ]);
                Z([3, 'ha']);
                Z([3, 'fi7']);
                Z([3, 'rightNowShare']);
                Z([3, 'btn']);
                Z([3, ' 一键分享 ']);
                Z([3, 'hideShare']);
                Z([[7], [3, 'externalLinkData']]);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showShare']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_37 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_37 = true;
        var x = ['./packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_37_1();
            var b9LE = _n('r');
            _rz(z, b9LE, 'style', 0, e, s, gg);
            var xAME = _mz(z, 'el', ['backgroundColor', 1, 'showHeader', 1, 'showHeaderTitleColor', 2, 'title', 3, 'titleColor', 4], [], e, s, gg);
            _(b9LE, xAME);
            var oBME = _mz(z, 'g', ['externalClass', 6, 'externalStyle', 1, 'src', 2], [], e, s, gg);
            _(b9LE, oBME);
            var fCME = _mz(z, 's', ['bind:loadMore', 9, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'observerBgColor', 5, 'rootMargin', 6], [], e, s, gg);
            var cDME = _v();
            _(fCME, cDME);
            if (_oz(z, 16, e, s, gg)) {
                cDME.wxVkey = 1;
                var hEME = _mz(z, 'v', ['class', 17, 'style', 1], [], e, s, gg);
                var oFME = _v();
                _(hEME, oFME);
                var cGME = function (lIME, oHME, aJME, gg) {
                    var eLME = _n('v');
                    _rz(z, eLME, 'class', 20, lIME, oHME, gg);
                    var bMME = _mz(z, 'e', ['useNew', -1, 'bind:onImpr', 21, 'data-goods-id', 1], [], lIME, oHME, gg);
                    var oNME = _mz(z, 'vi', ['bottomSize', 23, 'item', 1, 'ownerUserNo', 2, 'tracking', 3, 'type', 4], [], lIME, oHME, gg);
                    _(bMME, oNME);
                    _(eLME, bMME);
                    _(aJME, eLME);
                    return aJME;
                };
                oFME.wxXCkey = 4;
                _2z(z, 19, cGME, e, s, gg, oFME, 'item', 'index', '');
                _(cDME, hEME);
            }
            cDME.wxXCkey = 1;
            cDME.wxXCkey = 3;
            _(b9LE, fCME);
            var xOME = _mz(z, 't', ['bgColor', 28, 'deltaHeight', 1], [], e, s, gg);
            _(b9LE, xOME);
            var o0LE = _v();
            _(b9LE, o0LE);
            if (_oz(z, 30, e, s, gg)) {
                o0LE.wxVkey = 1;
                var oPME = _n('v');
                _rz(z, oPME, 'class', 31, e, s, gg);
                var fQME = _n('v');
                _rz(z, fQME, 'class', 32, e, s, gg);
                var cRME = _mz(z, 'button', ['bind:tap', 33, 'class', 1], [], e, s, gg);
                var hSME = _oz(z, 35, e, s, gg);
                _(cRME, hSME);
                _(fQME, cRME);
                _(oPME, fQME);
                var oTME = _n('t');
                _(oPME, oTME);
                _(o0LE, oPME);
            }
            var cUME = _mz(
                z,
                'eu',
                ['canShowShortLink', -1, 'externalLink', -1, 'newVersion', -1, 'supportPreview', -1, 'bind:close', 36, 'externalLinkData', 1, 'shareParams', 2, 'show', 3],
                [],
                e,
                s,
                gg
            );
            _(b9LE, cUME);
            o0LE.wxXCkey = 1;
            o0LE.wxXCkey = 3;
            _(r, b9LE);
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
                g = '$gwx14_XC_37';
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
    $gwx14_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxml'] = [
        $gwx14_XC_37,
        './packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxml'
    ];
} else {
    __wxAppCode__['packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxml'] = $gwx14_XC_37(
        './packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'bwr{height:',
            [0, 440],
            ';width:100%}\n.',
            [1],
            'b6j{overflow:hidden;padding-top:',
            [0, 14],
            '}\n.',
            [1],
            'b6j .',
            [1],
            'item-wrap{border-radius:8px;margin:0 auto ',
            [0, 16],
            ';padding:',
            [0, 32],
            ' ',
            [0, 24],
            ';width:',
            [0, 702],
            '}\n.',
            [1],
            'b6j .',
            [1],
            'item-wrap,.',
            [1],
            'ha{background-color:#fff}\n.',
            [1],
            'ha{border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0}\n.',
            [1],
            'ha .',
            [1],
            'fi7{display:flex}\n.',
            [1],
            'ha .',
            [1],
            'fi7 .',
            [1],
            'btn{align-items:center;background:#ff6722;border-radius:',
            [0, 8],
            ';color:#fff;display:flex;flex-grow:1;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 90],
            ';justify-content:center}\n'
        ],
        undefined,
        {
            path: './packageToC/pages/localLivingResourceLand/localLivingResourceLand.wxss'
        }
    );
}
