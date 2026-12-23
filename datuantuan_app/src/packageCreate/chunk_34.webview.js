$gwx10_XC_28 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_28 || [];
        function gz$gwx10_XC_28_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '选择团长帮卖']);
                Z([3, 'b6p']);
                Z([3, 'chooseType']);
                Z([3, 'wz']);
                Z([[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'ALL']]);
                Z([
                    a,
                    [3, 'ld '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'type']],
                            [[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'ALL']]
                        ],
                        [1, 'h7'],
                        [1, 'duk']
                    ]
                ]);
                Z([3, 'dul']);
                Z([3, 'dum']);
                Z([3, '所有团长可以帮卖']);
                Z([3, 'dun']);
                Z([3, '发布活动后邀请的团长都可帮卖']);
                Z(z[3]);
                Z([3, 'wz option-part']);
                Z([[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'PART']]);
                Z([
                    a,
                    z[6][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'type']],
                            [[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'PART']]
                        ],
                        [1, 'h7'],
                        [1, 'duk']
                    ]
                ]);
                Z(z[7]);
                Z(z[8]);
                Z([3, '部分团长可帮卖']);
                Z(z[10]);
                Z([3, '选中的团长才可帮卖，发布活动后邀请团长需要勾选以后才可帮卖']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'type']],
                        [[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'ALL']]
                    ],
                    [1, 'dur']
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'type']],
                        [[6], [[7], [3, 'PART_HELP_SELL_TYPE']], [3, 'PART']]
                    ],
                    [[6], [[7], [3, 'groupList']], [3, 'length']]
                ]);
                Z([3, 'groupId']);
                Z([[7], [3, 'groupList']]);
                Z([3, 'index']);
                Z([3, 'group-item']);
                Z([3, 'duo']);
                Z([3, 'aiz']);
                Z([3, 'changeSelectGroupId']);
                Z([
                    a,
                    z[6][1],
                    [
                        [2, '?:'],
                        [[6], [[6], [[7], [3, 'groupMap']], [[7], [3, 'groupId']]], [3, 'allSelectd']],
                        [1, 'h7'],
                        [1, 'duk']
                    ]
                ]);
                Z([[7], [3, 'groupId']]);
                Z([3, 'lookGroupDetail']);
                Z([3, 'ahj']);
                Z(z[31]);
                Z([3, 'j2']);
                Z([a, [[6], [[6], [[7], [3, 'groupMap']], [[7], [3, 'groupId']]], [3, 'groupName']]]);
                Z([3, 'vz']);
                Z([a, [3, '('], [[6], [[6], [[7], [3, 'groupMap']], [[7], [3, 'groupId']]], [3, 'total']], [3, ')']]);
                Z(z[32]);
                Z([3, 'dup']);
                Z(z[31]);
                Z([
                    a,
                    [3, 'duq '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'selectGroupId']],
                            [[7], [3, 'groupId']]
                        ],
                        [1, 'vr'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'selectGroupId']],
                        [[7], [3, 'groupId']]
                    ],
                    [[6], [[6], [[6], [[7], [3, 'groupMap']], [[7], [3, 'groupId']]], [3, 'list']], [3, 'length']]
                ]);
                Z([3, 'p6']);
                Z([[6], [[6], [[7], [3, 'groupMap']], [[7], [3, 'groupId']]], [3, 'list']]);
                Z(z[25]);
                Z([3, 'chooseItem']);
                Z([
                    a,
                    [3, 'ack '],
                    [
                        [2, '&&'],
                        [
                            [2, '==='],
                            [[6], [[7], [3, 'item']], [3, 'userNo']],
                            [[7], [3, 'currentUserNo']]
                        ],
                        [1, 'duj']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([
                    a,
                    z[6][1],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'selectedMap']], [[6], [[7], [3, 'item']], [3, 'userNo']]],
                        [1, 'h7'],
                        [1, 'duk']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([3, 'g4']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([[6], [[6], [[7], [3, 'groupMap']], [[7], [3, 'groupId']]], [3, 'hasMore']]);
                Z([3, 'loadGroupMembers']);
                Z([3, 'dp-']);
                Z([3, '查看更多']);
                Z([3, 'duq']);
                Z([3, 'awb']);
                Z([3, 'handleConfirm']);
                Z([3, 'lm']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_28 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_28 = true;
        var x = ['./packageCreate/pages/chooseHelpSell/chooseHelpSell.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_28_1();
            var c3LE = _n('r');
            _rz(z, c3LE, 'style', 0, e, s, gg);
            var o4LE = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c3LE, o4LE);
            var l5LE = _n('v');
            _rz(z, l5LE, 'class', 2, e, s, gg);
            var a6LE = _mz(z, 'v', ['bindtap', 3, 'class', 1, 'data-type', 2], [], e, s, gg);
            var t7LE = _n('a');
            _rz(z, t7LE, 'vClass', 6, e, s, gg);
            _(a6LE, t7LE);
            var e8LE = _n('v');
            _rz(z, e8LE, 'class', 7, e, s, gg);
            var b9LE = _n('v');
            _rz(z, b9LE, 'class', 8, e, s, gg);
            var o0LE = _oz(z, 9, e, s, gg);
            _(b9LE, o0LE);
            _(e8LE, b9LE);
            var xAME = _n('v');
            _rz(z, xAME, 'class', 10, e, s, gg);
            var oBME = _oz(z, 11, e, s, gg);
            _(xAME, oBME);
            _(e8LE, xAME);
            _(a6LE, e8LE);
            _(l5LE, a6LE);
            var fCME = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-type', 2], [], e, s, gg);
            var cDME = _n('a');
            _rz(z, cDME, 'vClass', 15, e, s, gg);
            _(fCME, cDME);
            var hEME = _n('v');
            _rz(z, hEME, 'class', 16, e, s, gg);
            var oFME = _n('v');
            _rz(z, oFME, 'class', 17, e, s, gg);
            var cGME = _oz(z, 18, e, s, gg);
            _(oFME, cGME);
            _(hEME, oFME);
            var oHME = _n('v');
            _rz(z, oHME, 'class', 19, e, s, gg);
            var lIME = _oz(z, 20, e, s, gg);
            _(oHME, lIME);
            _(hEME, oHME);
            var aJME = _n('v');
            _rz(z, aJME, 'class', 21, e, s, gg);
            var tKME = _v();
            _(aJME, tKME);
            if (_oz(z, 22, e, s, gg)) {
                tKME.wxVkey = 1;
                var eLME = _v();
                _(tKME, eLME);
                var bMME = function (xOME, oNME, oPME, gg) {
                    var cRME = _n('v');
                    _rz(z, cRME, 'class', 26, xOME, oNME, gg);
                    var oTME = _n('v');
                    _rz(z, oTME, 'class', 27, xOME, oNME, gg);
                    var cUME = _n('v');
                    _rz(z, cUME, 'class', 28, xOME, oNME, gg);
                    var oVME = _mz(z, 'v', ['catch:tap', 29, 'class', 1, 'data-group-id', 2], [], xOME, oNME, gg);
                    _(cUME, oVME);
                    var lWME = _mz(z, 'v', ['catch:tap', 32, 'class', 1, 'data-group-id', 2], [], xOME, oNME, gg);
                    var aXME = _n('text');
                    _rz(z, aXME, 'class', 35, xOME, oNME, gg);
                    var tYME = _oz(z, 36, xOME, oNME, gg);
                    _(aXME, tYME);
                    _(lWME, aXME);
                    var eZME = _n('text');
                    _rz(z, eZME, 'class', 37, xOME, oNME, gg);
                    var b1ME = _oz(z, 38, xOME, oNME, gg);
                    _(eZME, b1ME);
                    _(lWME, eZME);
                    _(cUME, lWME);
                    _(oTME, cUME);
                    var o2ME = _mz(z, 'v', ['catch:tap', 39, 'class', 1, 'data-group-id', 2], [], xOME, oNME, gg);
                    var x3ME = _n('v');
                    _rz(z, x3ME, 'class', 42, xOME, oNME, gg);
                    _(o2ME, x3ME);
                    _(oTME, o2ME);
                    _(cRME, oTME);
                    var hSME = _v();
                    _(cRME, hSME);
                    if (_oz(z, 43, xOME, oNME, gg)) {
                        hSME.wxVkey = 1;
                        var f5ME = _n('v');
                        _rz(z, f5ME, 'class', 44, xOME, oNME, gg);
                        var c6ME = _v();
                        _(f5ME, c6ME);
                        var h7ME = function (c9ME, o8ME, o0ME, gg) {
                            var aBNE = _mz(z, 'v', ['catch:tap', 47, 'class', 1, 'data-index', 2], [], c9ME, o8ME, gg);
                            var tCNE = _n('a');
                            _rz(z, tCNE, 'vClass', 50, c9ME, o8ME, gg);
                            _(aBNE, tCNE);
                            var eDNE = _mz(z, 'a', ['src', 51, 'vClass', 1], [], c9ME, o8ME, gg);
                            _(aBNE, eDNE);
                            var bENE = _n('v');
                            _rz(z, bENE, 'class', 53, c9ME, o8ME, gg);
                            var oFNE = _oz(z, 54, c9ME, o8ME, gg);
                            _(bENE, oFNE);
                            _(aBNE, bENE);
                            _(o0ME, aBNE);
                            return o0ME;
                        };
                        c6ME.wxXCkey = 4;
                        _2z(z, 45, h7ME, xOME, oNME, gg, c6ME, 'item', 'index', 'index');
                        _(hSME, f5ME);
                        var o4ME = _v();
                        _(hSME, o4ME);
                        if (_oz(z, 55, xOME, oNME, gg)) {
                            o4ME.wxVkey = 1;
                            var xGNE = _mz(z, 'v', ['catch:tap', 56, 'class', 1], [], xOME, oNME, gg);
                            var oHNE = _n('text');
                            var fINE = _oz(z, 58, xOME, oNME, gg);
                            _(oHNE, fINE);
                            _(xGNE, oHNE);
                            var cJNE = _n('v');
                            _rz(z, cJNE, 'class', 59, xOME, oNME, gg);
                            _(xGNE, cJNE);
                            _(o4ME, xGNE);
                        }
                        o4ME.wxXCkey = 1;
                    }
                    hSME.wxXCkey = 1;
                    hSME.wxXCkey = 3;
                    _(oPME, cRME);
                    return oPME;
                };
                eLME.wxXCkey = 4;
                _2z(z, 24, bMME, e, s, gg, eLME, 'groupId', 'index', 'index');
            }
            tKME.wxXCkey = 1;
            tKME.wxXCkey = 3;
            _(hEME, aJME);
            _(fCME, hEME);
            _(l5LE, fCME);
            _(c3LE, l5LE);
            var hKNE = _n('v');
            _rz(z, hKNE, 'class', 60, e, s, gg);
            var oLNE = _mz(z, 'v', ['bind:tap', 61, 'class', 1], [], e, s, gg);
            var cMNE = _oz(z, 63, e, s, gg);
            _(oLNE, cMNE);
            _(hKNE, oLNE);
            _(c3LE, hKNE);
            _(r, c3LE);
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
                g = '$gwx10_XC_28';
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
    $gwx10_XC_28();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/chooseHelpSell/chooseHelpSell.wxml'] = [$gwx10_XC_28, './packageCreate/pages/chooseHelpSell/chooseHelpSell.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/chooseHelpSell/chooseHelpSell.wxml'] = $gwx10_XC_28('./packageCreate/pages/chooseHelpSell/chooseHelpSell.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCreate/pages/chooseHelpSell/chooseHelpSell.wxss'] = setCssToHead(
        [
            'body{background-color:#fff}\n.',
            [1],
            'duj{display:none!important}\n.',
            [1],
            'ld{background-size:',
            [0, 36],
            ' ',
            [0, 36],
            ';flex-grow:0;flex-shrink:0;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'ld.',
            [1],
            'h7{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/758b.png.slim.png")}\n.',
            [1],
            'ld.',
            [1],
            'duk{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/bb4a.png.slim.png")}\n.',
            [1],
            'b6p{padding-bottom:calc(',
            [0, 138],
            ' + env(safe-area-inset-bottom))}\n.',
            [1],
            'b6p .',
            [1],
            'wz{align-items:flex-start;border-top:',
            [0, 2],
            ' solid rgba(0,0,0,.03);display:flex;padding-left:',
            [0, 32],
            ';padding-top:',
            [0, 44],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz:first-child{border:none}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul{margin-left:',
            [0, 16],
            ';min-width:0}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'dum{color:#151516;font-size:',
            [0, 32],
            ';font-weight:400;line-height:',
            [0, 32],
            ';margin-bottom:',
            [0, 12],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'dun{color:#9c9c9c;font-size:',
            [0, 28],
            ';font-weight:400;line-height:',
            [0, 42],
            ';margin-bottom:',
            [0, 32],
            ';padding-right:',
            [0, 32],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'group-item{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'group-item .',
            [1],
            'duo{height:',
            [0, 96],
            ';justify-content:space-between}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'group-item .',
            [1],
            'aiz,.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'group-item .',
            [1],
            'duo{align-items:center;display:flex}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'group-item .',
            [1],
            'aiz .',
            [1],
            'ahj{color:#151516;display:flex;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';margin-left:',
            [0, 12],
            ';min-width:',
            [0, 500],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'group-item .',
            [1],
            'aiz .',
            [1],
            'ahj .',
            [1],
            'j2{display:inline-block;max-width:',
            [0, 500],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'group-item .',
            [1],
            'aiz .',
            [1],
            'ahj .',
            [1],
            'vz{display:inline-block;margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'dup{padding:',
            [0, 32],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'duq{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/bfcd.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'duq.',
            [1],
            'vr{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d1b6.png.slim.png")}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'p6{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 28],
            ' ',
            [0, 32],
            ' 0 ',
            [0, 48],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'dp-{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';font-weight:400;line-height:',
            [0, 36],
            ';padding-bottom:',
            [0, 30],
            ';padding-left:',
            [0, 170],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'ack{align-items:center;display:flex;padding-bottom:',
            [0, 28],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'ack .',
            [1],
            'ld{margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'ack .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';height:',
            [0, 56],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 56],
            '}\n.',
            [1],
            'b6p .',
            [1],
            'wz .',
            [1],
            'dul .',
            [1],
            'ack .',
            [1],
            'g4{color:#58595b;font-family:PingFangSC-Regular,PingFang SC;font-size:',
            [0, 28],
            ';font-weight:400;line-height:',
            [0, 28],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'awb{align-items:center;background-color:#fff;border-top:1px solid #f0f0f0;bottom:0;display:flex;padding:',
            [0, 24],
            ' ',
            [0, 24],
            ' calc(',
            [0, 24],
            ' + env(safe-area-inset-bottom));position:fixed;width:100%}\n.',
            [1],
            'awb .',
            [1],
            'lm{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;flex-grow:1;font-family:PingFangSC-Regular,PingFang SC;font-size:',
            [0, 34],
            ';font-weight:400;line-height:',
            [0, 34],
            ';padding:',
            [0, 28],
            ' 0;text-align:center}\n.',
            [1],
            'dur{display:none}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCreate/pages/chooseHelpSell/chooseHelpSell.wxss:1:1)',
        {
            path: './packageCreate/pages/chooseHelpSell/chooseHelpSell.wxss'
        }
    );
}
