$gwx15_XC_26 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_26 || [];
        function gz$gwx15_XC_26_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_26_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'hwk']);
                Z([3, 'aq5']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isModify']],
                        [1, '编辑分组'],
                        [1, '添加分组']
                    ]
                ]);
                Z([3, 'item']);
                Z([3, 'dd']);
                Z([3, 'changeValue']);
                Z([3, 'y4']);
                Z([3, '120']);
                Z([3, '8']);
                Z([3, '最多8个字哦']);
                Z([[7], [3, 'groupNameVal']]);
                Z([3, 'hwl']);
                Z([3, 'hwm']);
                Z([a, [[6], [[7], [3, 'groupNameVal']], [3, 'length']]]);
                Z([3, 'hwn']);
                Z([3, '/8']);
                Z([3, 'submit']);
                Z([3, 'aq8']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isModify']],
                        [1, '确定'],
                        [1, '确认添加']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_26_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_1;
        }
        function gz$gwx15_XC_26_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_26_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'flc']);
                Z([3, '编辑分组']);
                Z([3, 'fld']);
                Z([3, 'fle']);
                Z([3, ' 已有分组 ']);
                Z([3, 'showEditGroupAction']);
                Z([3, 'a1a']);
                Z([3, 'wx/f2cb.png']);
                Z([3, 'co1']);
                Z([3, 'ezx']);
                Z([3, ' 添加分组 ']);
                Z([[7], [3, 'quickReplyGroupVolist']]);
                Z([3, '*this']);
                Z([[6], [[7], [3, 'item']], [3, 'groupId']]);
                Z([3, 'flf']);
                Z([3, 'flg']);
                Z([a, [3, ' '], [[6], [[7], [3, 'item']], [3, 'groupName']], [3, ' ']]);
                Z(z[6]);
                Z([3, 'flh']);
                Z([[7], [3, 'item']]);
                Z([3, ' 编辑 ']);
                Z([3, 'deleteGroup']);
                Z(z[19]);
                Z(z[20]);
                Z([3, ' 删除 ']);
                Z([[7], [3, 'editGroupShow']]);
                Z([3, 'closeEditGroupAction']);
                Z([3, 'refreshGroup']);
                Z(z[27]);
                Z([[7], [3, 'isModify']]);
                Z([[7], [3, 'selectedGroup']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_26_2);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_26 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_26 = true;
        var x = ['./packageOther/pages/editGroup/a/a.wxml', './packageOther/pages/editGroup/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_26_1();
            var hIDC = _n('c');
            _rz(z, hIDC, 'bind:close', 0, e, s, gg);
            var oJDC = _n('v');
            _rz(z, oJDC, 'class', 1, e, s, gg);
            var cKDC = _n('v');
            _rz(z, cKDC, 'class', 2, e, s, gg);
            var oLDC = _oz(z, 3, e, s, gg);
            _(cKDC, oLDC);
            _(oJDC, cKDC);
            var lMDC = _n('v');
            _rz(z, lMDC, 'class', 4, e, s, gg);
            var aNDC = _n('v');
            _rz(z, aNDC, 'class', 5, e, s, gg);
            var tODC = _mz(z, 'input', ['bindinput', 6, 'class', 1, 'cursorSpacing', 2, 'maxlength', 3, 'placeholder', 4, 'value', 5], [], e, s, gg);
            _(aNDC, tODC);
            _(lMDC, aNDC);
            var ePDC = _n('v');
            _rz(z, ePDC, 'class', 12, e, s, gg);
            var bQDC = _n('v');
            _rz(z, bQDC, 'class', 13, e, s, gg);
            var oRDC = _oz(z, 14, e, s, gg);
            _(bQDC, oRDC);
            _(ePDC, bQDC);
            var xSDC = _n('v');
            _rz(z, xSDC, 'class', 15, e, s, gg);
            var oTDC = _oz(z, 16, e, s, gg);
            _(xSDC, oTDC);
            _(ePDC, xSDC);
            _(lMDC, ePDC);
            _(oJDC, lMDC);
            var fUDC = _mz(z, 'v', ['bindtap', 17, 'class', 1], [], e, s, gg);
            var cVDC = _oz(z, 19, e, s, gg);
            _(fUDC, cVDC);
            _(oJDC, fUDC);
            _(hIDC, oJDC);
            _(r, hIDC);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_26_2();
            var oXDC = _n('r');
            _rz(z, oXDC, 'style', 0, e, s, gg);
            var oZDC = _n('v');
            _rz(z, oZDC, 'class', 1, e, s, gg);
            var l1DC = _mz(z, 'el', ['usePlace', -1, 'title', 2], [], e, s, gg);
            _(oZDC, l1DC);
            var a2DC = _n('v');
            _rz(z, a2DC, 'class', 3, e, s, gg);
            var t3DC = _n('v');
            _rz(z, t3DC, 'class', 4, e, s, gg);
            var e4DC = _oz(z, 5, e, s, gg);
            _(t3DC, e4DC);
            _(a2DC, t3DC);
            var b5DC = _mz(z, 'v', ['bind:tap', 6, 'class', 1], [], e, s, gg);
            var o6DC = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
            _(b5DC, o6DC);
            var x7DC = _n('v');
            _rz(z, x7DC, 'class', 10, e, s, gg);
            var o8DC = _oz(z, 11, e, s, gg);
            _(x7DC, o8DC);
            _(b5DC, x7DC);
            _(a2DC, b5DC);
            _(oZDC, a2DC);
            var f9DC = _v();
            _(oZDC, f9DC);
            var c0DC = function (oBEC, hAEC, cCEC, gg) {
                var lEEC = _v();
                _(cCEC, lEEC);
                if (_oz(z, 14, oBEC, hAEC, gg)) {
                    lEEC.wxVkey = 1;
                    var aFEC = _n('v');
                    _rz(z, aFEC, 'class', 15, oBEC, hAEC, gg);
                    var tGEC = _n('v');
                    _rz(z, tGEC, 'class', 16, oBEC, hAEC, gg);
                    var eHEC = _oz(z, 17, oBEC, hAEC, gg);
                    _(tGEC, eHEC);
                    _(aFEC, tGEC);
                    var bIEC = _mz(z, 'v', ['bind:tap', 18, 'class', 1, 'data-item', 2], [], oBEC, hAEC, gg);
                    var oJEC = _oz(z, 21, oBEC, hAEC, gg);
                    _(bIEC, oJEC);
                    _(aFEC, bIEC);
                    var xKEC = _mz(z, 'v', ['bind:tap', 22, 'class', 1, 'data-item', 2], [], oBEC, hAEC, gg);
                    var oLEC = _oz(z, 25, oBEC, hAEC, gg);
                    _(xKEC, oLEC);
                    _(aFEC, xKEC);
                    _(lEEC, aFEC);
                }
                lEEC.wxXCkey = 1;
                return cCEC;
            };
            f9DC.wxXCkey = 2;
            _2z(z, 12, c0DC, e, s, gg, f9DC, 'item', 'index', '*this');
            var fMEC = _n('t');
            _(oZDC, fMEC);
            _(oXDC, oZDC);
            var cYDC = _v();
            _(oXDC, cYDC);
            if (_oz(z, 26, e, s, gg)) {
                cYDC.wxVkey = 1;
                var cNEC = _mz(z, 'j_', ['bind:close', 27, 'bind:refreshGroup', 1, 'bind:tap', 2, 'isModify', 3, 'selectedGroup', 4], [], e, s, gg);
                _(cYDC, cNEC);
            }
            cYDC.wxXCkey = 1;
            cYDC.wxXCkey = 3;
            _(r, oXDC);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx15_XC_26';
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
    $gwx15_XC_26();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/editGroup/a/a.wxml'] = [$gwx15_XC_26, './packageOther/pages/editGroup/a/a.wxml'];
} else {
    __wxAppCode__['packageOther/pages/editGroup/a/a.wxml'] = $gwx15_XC_26('./packageOther/pages/editGroup/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/editGroup/index.wxml'] = [$gwx15_XC_26, './packageOther/pages/editGroup/index.wxml'];
} else {
    __wxAppCode__['packageOther/pages/editGroup/index.wxml'] = $gwx15_XC_26('./packageOther/pages/editGroup/index.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/editGroup/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'hwk{align-items:center;background:#fff;border-radius:',
            [0, 16],
            ';display:flex;flex-direction:column;padding:',
            [0, 48],
            ' ',
            [0, 44],
            ';width:',
            [0, 590],
            '}\n.',
            [1],
            'hwk .',
            [1],
            'item{border-bottom:',
            [0, 1],
            ' solid #ececec;display:flex;flex-direction:row;padding-bottom:',
            [0, 46],
            ';padding-top:',
            [0, 38],
            ';width:100%}\n.',
            [1],
            'hwk .',
            [1],
            'item .',
            [1],
            'dd{border-bottom:1px solid rgba(0,0,0,.03);color:#9c9c9c;flex-grow:1;padding-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'hwk .',
            [1],
            'item .',
            [1],
            'dd .',
            [1],
            'y4{color:#9c9c9c;font-size:',
            [0, 32],
            ';max-width:',
            [0, 436],
            '}\n.',
            [1],
            'hwk .',
            [1],
            'item .',
            [1],
            'hwl{display:flex;flex-direction:row;font-size:',
            [0, 28],
            ';font-weight:400;height:',
            [0, 50],
            ';justify-content:flex-end;line-height:',
            [0, 50],
            ';width:',
            [0, 90],
            '}\n.',
            [1],
            'hwk .',
            [1],
            'item .',
            [1],
            'hwl .',
            [1],
            'hwm{color:#58595b}\n.',
            [1],
            'hwk .',
            [1],
            'item .',
            [1],
            'hwl .',
            [1],
            'hwn{color:#9c9c9c}\n.',
            [1],
            'hwk .',
            [1],
            'aq8{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 502],
            '}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/editGroup/a/a.wxss'
        }
    );
    __wxAppCode__['packageOther/pages/editGroup/index.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'flc{background:#ededed;width:100%}\n.',
            [1],
            'flc .',
            [1],
            'fld{align-items:center;background:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;flex-direction:row;height:',
            [0, 128],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'flc .',
            [1],
            'fld .',
            [1],
            'fle{color:#151516;font-size:',
            [0, 30],
            ';font-weight:500;height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';width:',
            [0, 200],
            '}\n.',
            [1],
            'flc .',
            [1],
            'fld .',
            [1],
            'a1a{align-items:center;display:flex;flex-direction:row}\n.',
            [1],
            'flc .',
            [1],
            'fld .',
            [1],
            'a1a .',
            [1],
            'ezx{color:#07c160;font-size:',
            [0, 30],
            ';font-weight:400;height:',
            [0, 30],
            ';line-height:',
            [0, 30],
            ';width:',
            [0, 120],
            '}\n.',
            [1],
            'flc .',
            [1],
            'fld .',
            [1],
            'a1a .',
            [1],
            'co1{height:',
            [0, 18],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 18],
            '}\n.',
            [1],
            'flc .',
            [1],
            'flf{background:#fff;border-bottom:1px solid rgba(0,0,0,.03);display:flex;flex-direction:row;height:',
            [0, 128],
            ';justify-content:space-between}\n.',
            [1],
            'flc .',
            [1],
            'flf .',
            [1],
            'flg{color:#58595b;flex:1;font-size:',
            [0, 28],
            ';overflow:hidden;padding-left:',
            [0, 30],
            ';text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'flc .',
            [1],
            'flf .',
            [1],
            'flg,.',
            [1],
            'flc .',
            [1],
            'flf .',
            [1],
            'flh{font-weight:400;height:',
            [0, 128],
            ';line-height:',
            [0, 128],
            '}\n.',
            [1],
            'flc .',
            [1],
            'flf .',
            [1],
            'flh{color:#9c9c9c;flex-grow:0;flex-shrink:0;font-size:',
            [0, 30],
            ';text-align:center;width:',
            [0, 130],
            '}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/editGroup/index.wxss'
        }
    );
}
