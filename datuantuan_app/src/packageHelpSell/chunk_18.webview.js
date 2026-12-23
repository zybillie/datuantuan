$gwx19_XC_10 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_10 || [];
        function gz$gwx19_XC_10_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_10_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleChangeSelect']);
                Z([3, 'ek0']);
                Z([[7], [3, 'showCheckbox']]);
                Z([3, 'r8']);
                Z([[7], [3, 'isSelected']]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'showCheckbox']],
                    [1, ''],
                    [1, 'gotoCaptainPage']
                ]);
                Z([3, 'h']);
                Z(z[6]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'bpd']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'ek1']);
                Z([3, '成员']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'followerCnt']]]);
                Z([3, 'c2f']);
                Z([3, '已帮卖']);
                Z([a, [3, '¥'], [[6], [[7], [3, 'item']], [3, 'helpSellOrderAmt']]]);
                Z([a, [3, '(共'], [[6], [[7], [3, 'item']], [3, 'helpSellOrderCnt']], [3, '单)']]);
                Z([3, 'c7v']);
                Z([3, '专属佣金发放: ']);
                Z([3, 'ek2']);
                Z([a, z[17][1], [[6], [[7], [3, 'item']], [3, 'extCommAmtYuan']]]);
                Z(z[19]);
                Z([3, '团长专属佣金: ']);
                Z(z[21]);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'item']], [3, 'extraRate']],
                        [1, 0]
                    ],
                    [3, '%']
                ]);
                Z([[7], [3, 'showExtraRateBtn']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'dn8']);
                Z([3, 'showBatchSetModal']);
                Z([3, '设置佣金']);
                Z([[7], [3, 'showBatchSetModal']]);
                Z(z[28]);
                Z([3, 'handleConfirm']);
                Z(z[30]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'extraRate']],
                    [1, '']
                ]);
                Z([[7], [3, 'maxExtraRate']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_10_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_1;
        }
        function gz$gwx19_XC_10_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_10_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cG']);
                Z([3, 'inner']);
                Z([3, 'close']);
                Z([3, 'dqg']);
                Z([3, 'va']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, 'arq']);
                Z([3, 'handleStandardBlur']);
                Z([3, 'L']);
                Z([3, 'drl']);
                Z([[7], [3, 'maxExtraRate']]);
                Z([3, 'inputText']);
                Z([3, '请输入']);
                Z([3, 'color:#9c9c9c']);
                Z([3, 'digit']);
                Z([[7], [3, 'inputText']]);
                Z([3, 'emu']);
                Z([3, '%']);
                Z([3, 'm2']);
                Z([3, '专属佣金比例最多为']);
                Z([3, 'll']);
                Z([a, [[7], [3, 'maxExtraRate']], z[17]]);
                Z([3, 'z']);
                Z([3, 'handleReset']);
                Z([3, 'btn a76']);
                Z([3, '重置']);
                Z([3, 'handleConfirm']);
                Z([3, 'btn uo']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_10_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_10_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_10 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_10 = true;
        var x = ['./packageHelpSell/c/e/a.wxml', './packageHelpSell/c/n/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_10_1();
            var xCV = _mz(z, 'v', ['bindtap', 0, 'class', 1], [], e, s, gg);
            var oDV = _v();
            _(xCV, oDV);
            if (_oz(z, 2, e, s, gg)) {
                oDV.wxVkey = 1;
                var cFV = _n('v');
                _rz(z, cFV, 'class', 3, e, s, gg);
                var hGV = _n('m');
                _rz(z, hGV, 'select', 4, e, s, gg);
                _(cFV, hGV);
                _(oDV, cFV);
            }
            var oHV = _mz(z, 'v', ['catchtap', 5, 'class', 1], [], e, s, gg);
            var cIV = _mz(z, 'j', ['externalClass', 7, 'src', 1], [], e, s, gg);
            _(oHV, cIV);
            _(xCV, oHV);
            var oJV = _n('v');
            _rz(z, oJV, 'class', 9, e, s, gg);
            var lKV = _n('v');
            _rz(z, lKV, 'class', 10, e, s, gg);
            var aLV = _oz(z, 11, e, s, gg);
            _(lKV, aLV);
            _(oJV, lKV);
            var tMV = _n('v');
            _rz(z, tMV, 'class', 12, e, s, gg);
            var eNV = _oz(z, 13, e, s, gg);
            _(tMV, eNV);
            var bOV = _n('text');
            var oPV = _oz(z, 14, e, s, gg);
            _(bOV, oPV);
            _(tMV, bOV);
            _(oJV, tMV);
            var xQV = _n('v');
            _rz(z, xQV, 'class', 15, e, s, gg);
            var oRV = _oz(z, 16, e, s, gg);
            _(xQV, oRV);
            var fSV = _n('text');
            var cTV = _oz(z, 17, e, s, gg);
            _(fSV, cTV);
            _(xQV, fSV);
            var hUV = _oz(z, 18, e, s, gg);
            _(xQV, hUV);
            _(oJV, xQV);
            var oVV = _n('v');
            _rz(z, oVV, 'class', 19, e, s, gg);
            var cWV = _oz(z, 20, e, s, gg);
            _(oVV, cWV);
            var oXV = _n('text');
            _rz(z, oXV, 'class', 21, e, s, gg);
            var lYV = _oz(z, 22, e, s, gg);
            _(oXV, lYV);
            _(oVV, oXV);
            _(oJV, oVV);
            var aZV = _n('v');
            _rz(z, aZV, 'class', 23, e, s, gg);
            var t1V = _oz(z, 24, e, s, gg);
            _(aZV, t1V);
            var e2V = _n('text');
            _rz(z, e2V, 'class', 25, e, s, gg);
            var b3V = _oz(z, 26, e, s, gg);
            _(e2V, b3V);
            _(aZV, e2V);
            _(oJV, aZV);
            _(xCV, oJV);
            var fEV = _v();
            _(xCV, fEV);
            if (_oz(z, 27, e, s, gg)) {
                fEV.wxVkey = 1;
                var o4V = _mz(z, 'v', ['bindtap', 28, 'class', 1, 'data-path', 2], [], e, s, gg);
                var x5V = _oz(z, 31, e, s, gg);
                _(o4V, x5V);
                _(fEV, o4V);
            }
            oDV.wxXCkey = 1;
            oDV.wxXCkey = 3;
            fEV.wxXCkey = 1;
            _(r, xCV);
            var oBV = _v();
            _(r, oBV);
            if (_oz(z, 32, e, s, gg)) {
                oBV.wxVkey = 1;
                var o6V = _mz(z, 'nt', ['bind:close', 33, 'bind:confirm', 1, 'data-path', 2, 'inputRate', 3, 'maxExtraRate', 4], [], e, s, gg);
                _(oBV, o6V);
            }
            oBV.wxXCkey = 1;
            oBV.wxXCkey = 3;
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
            var z = gz$gwx19_XC_10_2();
            var c8V = _mz(z, 'c', ['bind:close', 0, 'closeType', 1, 'data-event-name', 1], [], e, s, gg);
            var h9V = _n('v');
            _rz(z, h9V, 'class', 3, e, s, gg);
            var o0V = _n('v');
            _rz(z, o0V, 'class', 4, e, s, gg);
            var cAW = _oz(z, 5, e, s, gg);
            _(o0V, cAW);
            _(h9V, o0V);
            var oBW = _n('v');
            _rz(z, oBW, 'class', 6, e, s, gg);
            var lCW = _mz(
                z,
                'input',
                ['bindblur', 7, 'bindinput', 1, 'class', 2, 'data-max', 3, 'data-path', 4, 'placeholder', 5, 'placeholderStyle', 6, 'type', 7, 'value', 8],
                [],
                e,
                s,
                gg
            );
            _(oBW, lCW);
            var aDW = _n('text');
            _rz(z, aDW, 'class', 16, e, s, gg);
            var tEW = _oz(z, 17, e, s, gg);
            _(aDW, tEW);
            _(oBW, aDW);
            _(h9V, oBW);
            var eFW = _n('v');
            _rz(z, eFW, 'class', 18, e, s, gg);
            var bGW = _oz(z, 19, e, s, gg);
            _(eFW, bGW);
            var oHW = _n('text');
            _rz(z, oHW, 'class', 20, e, s, gg);
            var xIW = _oz(z, 21, e, s, gg);
            _(oHW, xIW);
            _(eFW, oHW);
            _(h9V, eFW);
            var oJW = _n('v');
            _rz(z, oJW, 'class', 22, e, s, gg);
            var fKW = _mz(z, 'v', ['bindtap', 23, 'class', 1], [], e, s, gg);
            var cLW = _oz(z, 25, e, s, gg);
            _(fKW, cLW);
            _(oJW, fKW);
            var hMW = _mz(z, 'v', ['bindtap', 26, 'class', 1], [], e, s, gg);
            var oNW = _oz(z, 28, e, s, gg);
            _(hMW, oNW);
            _(oJW, hMW);
            _(h9V, oJW);
            _(c8V, h9V);
            _(r, c8V);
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
                g = '$gwx19_XC_10';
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
    $gwx19_XC_10();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/e/a.wxml'] = [$gwx19_XC_10, './packageHelpSell/c/e/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/e/a.wxml'] = $gwx19_XC_10('./packageHelpSell/c/e/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/c/n/a.wxml'] = [$gwx19_XC_10, './packageHelpSell/c/n/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/c/n/a.wxml'] = $gwx19_XC_10('./packageHelpSell/c/n/a.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/c/e/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ek0{background:#fff;border-top:1px solid rgba(0,0,0,.03);display:flex;flex-direction:row;padding:',
            [0, 32],
            '}\n.',
            [1],
            'ek0 .',
            [1],
            'r8{align-items:center;display:flex;height:',
            [0, 76],
            ';margin-right:',
            [0, 24],
            '}\n.',
            [1],
            'ek0 .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';height:',
            [0, 76],
            ';width:',
            [0, 76],
            '}\n.',
            [1],
            'ek0 .',
            [1],
            'bpd{flex:1;margin-left:',
            [0, 16],
            '}\n.',
            [1],
            'ek0 .',
            [1],
            'bpd .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            ';max-width:',
            [0, 200],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'ek0 .',
            [1],
            'bpd .',
            [1],
            'ek1{color:#9c9c9c;display:inline-block;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-right:',
            [0, 16],
            ';margin-top:',
            [0, 22],
            '}\n.',
            [1],
            'ek0 .',
            [1],
            'bpd .',
            [1],
            'ek1 wx-text{color:#58595b;margin-left:',
            [0, 2],
            '}\n.',
            [1],
            'ek0 .',
            [1],
            'bpd .',
            [1],
            'c2f{color:#9c9c9c;display:inline-block;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 22],
            '}\n.',
            [1],
            'ek0 .',
            [1],
            'bpd .',
            [1],
            'c2f wx-text{color:#58595b;margin-left:',
            [0, 2],
            '}\n.',
            [1],
            'ek0 .',
            [1],
            'bpd .',
            [1],
            'c7v{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:1;padding-top:',
            [0, 22],
            '}\n.',
            [1],
            'ek0 .',
            [1],
            'bpd .',
            [1],
            'c7v .',
            [1],
            'ek2{color:#ff6722}\n.',
            [1],
            'ek0 .',
            [1],
            'dn8{align-items:center;border:1px solid rgba(0,0,0,.24);border-radius:',
            [0, 8],
            ';color:#151516;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 50],
            ';justify-content:center;width:',
            [0, 136],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/c/e/a.wxss:1:689)',
        {
            path: './packageHelpSell/c/e/a.wxss'
        }
    );
    __wxAppCode__['packageHelpSell/c/n/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'dqg{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 48],
            '}\n.',
            [1],
            'dqg .',
            [1],
            'va{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'dqg .',
            [1],
            'arq{align-items:center;background:rgba(0,0,0,.03);border-radius:',
            [0, 8],
            ';color:#9c9c9c;display:flex;font-size:',
            [0, 26],
            ';height:',
            [0, 90],
            ';justify-content:space-between;margin:',
            [0, 40],
            ' 0 ',
            [0, 20],
            ';padding:0 ',
            [0, 24],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'dqg .',
            [1],
            'arq .',
            [1],
            'drl{color:#ff6722;font-size:',
            [0, 30],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            '}\n.',
            [1],
            'dqg .',
            [1],
            'arq .',
            [1],
            'emu{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700}\n.',
            [1],
            'dqg .',
            [1],
            'm2{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            '}\n.',
            [1],
            'dqg .',
            [1],
            'll{color:#ff6722}\n.',
            [1],
            'dqg .',
            [1],
            'z{justify-content:space-between;margin-top:',
            [0, 40],
            '}\n.',
            [1],
            'dqg .',
            [1],
            'btn,.',
            [1],
            'dqg .',
            [1],
            'z{align-items:center;display:flex}\n.',
            [1],
            'dqg .',
            [1],
            'btn{background:#fff;border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:#07c160;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 240],
            '}\n.',
            [1],
            'dqg .',
            [1],
            'btn.',
            [1],
            'uo{background:#07c160;border:none;color:#fff}\n'
        ],
        undefined,
        {
            path: './packageHelpSell/c/n/a.wxss'
        }
    );
}
