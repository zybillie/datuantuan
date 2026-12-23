$gwx7_XC_80 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_80 || [];
        function gz$gwx7_XC_80_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '已下单用户']);
                Z([3, 'orderUserAnalysisImprLogger']);
                Z([3, 'ca2']);
                Z([3, 'gl5']);
                Z([3, 'switchTopTab']);
                Z([3, 'gl6']);
                Z([[6], [[7], [3, 'USER_TYPE']], [3, 'NEW']]);
                Z([
                    a,
                    [3, 'f37 '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectedTab']],
                            [[6], [[7], [3, 'USER_TYPE']], [3, 'NEW']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([3, '新用户']);
                Z(z[5]);
                Z(z[6]);
                Z([[6], [[7], [3, 'USER_TYPE']], [3, 'OLD']]);
                Z([
                    a,
                    z[8][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectedTab']],
                            [[6], [[7], [3, 'USER_TYPE']], [3, 'OLD']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([3, '老用户']);
                Z(z[5]);
                Z(z[6]);
                Z([[6], [[7], [3, 'USER_TYPE']], [3, 'RETURN']]);
                Z([
                    a,
                    z[8][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectedTab']],
                            [[6], [[7], [3, 'USER_TYPE']], [3, 'RETURN']]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([3, '回流用户']);
                Z([3, 'gl7']);
                Z([3, 'gl8']);
                Z([a, [[7], [3, 'userDesc']]]);
                Z([3, 'getUsers']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'pending']]);
                Z([3, 'transparent']);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'userList']]);
                Z([3, 'index']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'gl9']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'fgx']);
                Z([3, 'ahj']);
                Z([3, 'et']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([[6], [[7], [3, 'item']], [3, 'remark']]);
                Z([3, 'am0']);
                Z([3, '(']);
                Z([3, 'am1']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'remark']]]);
                Z([3, ')']);
                Z([[6], [[7], [3, 'item']], [3, 'vipTagImg']]);
                Z([3, 'ado']);
                Z([a, [3, 'background-image: url('], [[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [[6], [[7], [3, 'item']], [3, 'vipTagImg']]]], [3, ');']]);
                Z([3, 'goToChat']);
                Z(z[34]);
                Z([3, 'adp']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/100e']]]);
                Z([3, 'dl']);
                Z([[6], [[7], [3, 'item']], [3, 'visitCount']]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'activityText']]]);
                Z([3, 'cld']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'visitCount']]]);
                Z([3, '次']);
                Z(z[54]);
                Z([3, 'fl']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'formattedTime']], z[55][1]]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'firstLoaded']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'userList']], [3, 'length']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无数据']);
                Z([3, 'default']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_80 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_80 = true;
        var x = ['./packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_80_1();
            var oR0F = _n('r');
            _rz(z, oR0F, 'style', 0, e, s, gg);
            var oT0F = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oR0F, oT0F);
            var fU0F = _mz(z, 'e', ['bind:onImpr', 2, 'observerClass', 1], [], e, s, gg);
            var cV0F = _n('v');
            _rz(z, cV0F, 'class', 4, e, s, gg);
            var hW0F = _mz(z, 'v', ['bindtap', 5, 'class', 1, 'data-type', 2], [], e, s, gg);
            var oX0F = _n('v');
            _rz(z, oX0F, 'class', 8, e, s, gg);
            var cY0F = _oz(z, 9, e, s, gg);
            _(oX0F, cY0F);
            _(hW0F, oX0F);
            _(cV0F, hW0F);
            var oZ0F = _mz(z, 'v', ['bindtap', 10, 'class', 1, 'data-type', 2], [], e, s, gg);
            var l10F = _n('v');
            _rz(z, l10F, 'class', 13, e, s, gg);
            var a20F = _oz(z, 14, e, s, gg);
            _(l10F, a20F);
            _(oZ0F, l10F);
            _(cV0F, oZ0F);
            var t30F = _mz(z, 'v', ['bindtap', 15, 'class', 1, 'data-type', 2], [], e, s, gg);
            var e40F = _n('v');
            _rz(z, e40F, 'class', 18, e, s, gg);
            var b50F = _oz(z, 19, e, s, gg);
            _(e40F, b50F);
            _(t30F, e40F);
            _(cV0F, t30F);
            _(fU0F, cV0F);
            _(oR0F, fU0F);
            var o60F = _n('v');
            _rz(z, o60F, 'class', 20, e, s, gg);
            var x70F = _n('v');
            _rz(z, x70F, 'class', 21, e, s, gg);
            var o80F = _oz(z, 22, e, s, gg);
            _(x70F, o80F);
            _(o60F, x70F);
            var f90F = _mz(z, 's', ['bind:loadMore', 23, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var c00F = _v();
            _(f90F, c00F);
            var hAAG = function (cCAG, oBAG, oDAG, gg) {
                var aFAG = _n('v');
                _rz(z, aFAG, 'class', 31, cCAG, oBAG, gg);
                var tGAG = _mz(z, 'bv', ['avatarUrl', 32, 'externalClass', 1, 'userNo', 2], [], cCAG, oBAG, gg);
                _(aFAG, tGAG);
                var eHAG = _n('v');
                _rz(z, eHAG, 'class', 35, cCAG, oBAG, gg);
                var bIAG = _n('v');
                _rz(z, bIAG, 'class', 36, cCAG, oBAG, gg);
                var xKAG = _n('v');
                _rz(z, xKAG, 'class', 37, cCAG, oBAG, gg);
                var fMAG = _n('text');
                _rz(z, fMAG, 'class', 38, cCAG, oBAG, gg);
                var cNAG = _oz(z, 39, cCAG, oBAG, gg);
                _(fMAG, cNAG);
                _(xKAG, fMAG);
                var oLAG = _v();
                _(xKAG, oLAG);
                if (_oz(z, 40, cCAG, oBAG, gg)) {
                    oLAG.wxVkey = 1;
                    var hOAG = _n('v');
                    _rz(z, hOAG, 'class', 41, cCAG, oBAG, gg);
                    var oPAG = _n('text');
                    var cQAG = _oz(z, 42, cCAG, oBAG, gg);
                    _(oPAG, cQAG);
                    _(hOAG, oPAG);
                    var oRAG = _n('text');
                    _rz(z, oRAG, 'class', 43, cCAG, oBAG, gg);
                    var lSAG = _oz(z, 44, cCAG, oBAG, gg);
                    _(oRAG, lSAG);
                    _(hOAG, oRAG);
                    var aTAG = _n('text');
                    var tUAG = _oz(z, 45, cCAG, oBAG, gg);
                    _(aTAG, tUAG);
                    _(hOAG, aTAG);
                    _(oLAG, hOAG);
                }
                oLAG.wxXCkey = 1;
                _(bIAG, xKAG);
                var oJAG = _v();
                _(bIAG, oJAG);
                if (_oz(z, 46, cCAG, oBAG, gg)) {
                    oJAG.wxVkey = 1;
                    var eVAG = _mz(z, 'v', ['class', 47, 'style', 1], [], cCAG, oBAG, gg);
                    _(oJAG, eVAG);
                }
                var bWAG = _mz(z, 'g', ['catch:tap', 49, 'data-user-no', 1, 'externalClass', 2, 'src', 3], [], cCAG, oBAG, gg);
                _(bIAG, bWAG);
                oJAG.wxXCkey = 1;
                _(eHAG, bIAG);
                var oXAG = _n('v');
                _rz(z, oXAG, 'class', 53, cCAG, oBAG, gg);
                var xYAG = _v();
                _(oXAG, xYAG);
                if (_oz(z, 54, cCAG, oBAG, gg)) {
                    xYAG.wxVkey = 1;
                    var f1AG = _n('text');
                    var c2AG = _n('text');
                    var h3AG = _oz(z, 55, cCAG, oBAG, gg);
                    _(c2AG, h3AG);
                    _(f1AG, c2AG);
                    var o4AG = _n('text');
                    _rz(z, o4AG, 'class', 56, cCAG, oBAG, gg);
                    var c5AG = _oz(z, 57, cCAG, oBAG, gg);
                    _(o4AG, c5AG);
                    _(f1AG, o4AG);
                    var o6AG = _n('text');
                    var l7AG = _oz(z, 58, cCAG, oBAG, gg);
                    _(o6AG, l7AG);
                    _(f1AG, o6AG);
                    _(xYAG, f1AG);
                }
                var oZAG = _v();
                _(oXAG, oZAG);
                if (_oz(z, 59, cCAG, oBAG, gg)) {
                    oZAG.wxVkey = 1;
                    var a8AG = _n('v');
                    _rz(z, a8AG, 'class', 60, cCAG, oBAG, gg);
                    _(oZAG, a8AG);
                }
                var t9AG = _n('text');
                var e0AG = _oz(z, 61, cCAG, oBAG, gg);
                _(t9AG, e0AG);
                _(oXAG, t9AG);
                xYAG.wxXCkey = 1;
                oZAG.wxXCkey = 1;
                _(eHAG, oXAG);
                _(aFAG, eHAG);
                _(oDAG, aFAG);
                return oDAG;
            };
            c00F.wxXCkey = 4;
            _2z(z, 29, hAAG, e, s, gg, c00F, 'item', 'index', 'index');
            _(o60F, f90F);
            _(oR0F, o60F);
            var xS0F = _v();
            _(oR0F, xS0F);
            if (_oz(z, 62, e, s, gg)) {
                xS0F.wxVkey = 1;
                var bABG = _n('v');
                _rz(z, bABG, 'class', 63, e, s, gg);
                var oBBG = _mz(z, 'bw', ['hintText', 64, 'type', 1], [], e, s, gg);
                _(bABG, oBBG);
                _(xS0F, bABG);
            }
            var xCBG = _n('t');
            _(oR0F, xCBG);
            xS0F.wxXCkey = 1;
            xS0F.wxXCkey = 3;
            _(r, oR0F);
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
                g = '$gwx7_XC_80';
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
    $gwx7_XC_80();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxml'] = [$gwx7_XC_80, './packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxml'];
} else {
    __wxAppCode__['packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxml'] = $gwx7_XC_80('./packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            ';position:relative}\nbody{background-color:#fff}\n.',
            [1],
            'gl5{border-bottom:1px solid rgba(0,0,0,.03);color:#58595b;font-size:',
            [0, 32],
            ';height:',
            [0, 96],
            '}\n.',
            [1],
            'gl5,.',
            [1],
            'gl5 .',
            [1],
            'gl6{align-items:center;display:flex}\n.',
            [1],
            'gl5 .',
            [1],
            'gl6{flex-basis:33.3333%;flex-direction:column;height:100%;justify-content:center}\n.',
            [1],
            'gl5 .',
            [1],
            'gl6 .',
            [1],
            'f37.',
            [1],
            'lz{color:var(--theme-color-green,#07c160);font-weight:700;height:100%;line-height:',
            [0, 96],
            ';position:relative}\n.',
            [1],
            'gl5 .',
            [1],
            'gl6 .',
            [1],
            'f37.',
            [1],
            'lz:after{background-color:var(--theme-color-green,#07c160);bottom:0;content:"";display:block;height:',
            [0, 4],
            ';position:absolute;width:100%}\n.',
            [1],
            'gl7 .',
            [1],
            'gl8{border-bottom:1px solid rgba(0,0,0,.03);color:#9c9c9c;font-size:',
            [0, 26],
            ';height:',
            [0, 74],
            ';line-height:',
            [0, 74],
            ';padding-left:',
            [0, 32],
            '}\n.',
            [1],
            'gl7 .',
            [1],
            'ack{align-items:center;display:flex;padding:',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'gl7 .',
            [1],
            'ack::after{background:rgba(0,0,0,.03);bottom:0;content:"";display:block;height:1px;left:',
            [0, 32],
            ';position:absolute;width:calc(100% - ',
            [0, 32],
            ')}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'gl9{height:',
            [0, 64],
            ';width:',
            [0, 64],
            '}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'gl9 wx-image{border-radius:',
            [0, 8],
            ';display:block;height:100%;width:100%}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx{padding-left:',
            [0, 16],
            '}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx .',
            [1],
            'ahj{align-items:center;display:flex;height:',
            [0, 28],
            '}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx .',
            [1],
            'ahj .',
            [1],
            'et{align-items:center;color:#151516;display:flex;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx .',
            [1],
            'ahj .',
            [1],
            'et .',
            [1],
            'j2{line-height:',
            [0, 40],
            ';max-width:',
            [0, 200],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx .',
            [1],
            'ahj .',
            [1],
            'et .',
            [1],
            'am0{align-items:center;display:flex}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx .',
            [1],
            'ahj .',
            [1],
            'et .',
            [1],
            'am0 .',
            [1],
            'am1{line-height:',
            [0, 40],
            ';max-width:',
            [0, 200],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx .',
            [1],
            'ahj .',
            [1],
            'ado{background-repeat:no-repeat;background-size:contain;flex:none;height:',
            [0, 28],
            ';margin-left:',
            [0, 8],
            ';width:',
            [0, 50],
            '}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx .',
            [1],
            'ahj .',
            [1],
            'adp{display:block;height:',
            [0, 40],
            ';margin-left:',
            [0, 12],
            ';width:',
            [0, 40],
            '}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx .',
            [1],
            'dl{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 24],
            ';line-height:',
            [0, 24],
            ';padding-top:',
            [0, 12],
            '}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx .',
            [1],
            'dl .',
            [1],
            'fl{background:rgba(0,0,0,.06);height:',
            [0, 20],
            ';margin:0 ',
            [0, 8],
            ';width:',
            [0, 2],
            '}\n.',
            [1],
            'gl7 .',
            [1],
            'ack .',
            [1],
            'fgx .',
            [1],
            'dl .',
            [1],
            'cld{color:#58595b}\n.',
            [1],
            'ca2{opacity:0;position:absolute;width:',
            [0, 1],
            '!important}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxss:1:1042)',
        {
            path: './packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxss'
        }
    );
}
