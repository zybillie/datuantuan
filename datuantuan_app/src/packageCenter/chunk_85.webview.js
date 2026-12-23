$gwx8_XC_94 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_94 || [];
        function gz$gwx8_XC_94_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_94_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cy0']);
                Z([3, 'left']);
                Z([3, 't']);
                Z([a, [[7], [3, 'title']]]);
                Z([3, 'dl']);
                Z([a, [[7], [3, 'desc']]]);
                Z([3, 'handleSwitch']);
                Z([[7], [3, 'checked']]);
                Z([3, '#07C160']);
                Z([3, 'scale: 0.88']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_94_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_1;
        }
        function gz$gwx8_XC_94_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_94_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '隐私设置']);
                Z([3, 'ciu']);
                Z([3, 'handleSwitch']);
                Z([[6], [[6], [[7], [3, 'settingMap']], [3, 'fansStatShowMod']], [3, 'value']]);
                Z([3, '关闭后，团长主页、团详情页将不展示该数据']);
                Z([3, 'fansStatShowMod']);
                Z([3, '展示成员数、跟团人次']);
                Z([[7], [3, 'showCaptLevelEntryInSetting']]);
                Z(z[2]);
                Z(z[3]);
                Z([[6], [[6], [[7], [3, 'settingMap']], [3, 'showCaptLevelToC']], [3, 'value']]);
                Z([3, '关闭后，别人将无法看到你的带货等级']);
                Z([3, 'showCaptLevelToC']);
                Z([3, '展示带货等级']);
                Z([3, 'goToCargoGrade']);
                Z([3, 'vy']);
                Z([3, 'j2']);
                Z([3, '查看我的带货等级']);
                Z([3, 'nj']);
                Z([3, 'ev']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_94_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_94 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_94 = true;
        var x = ['./packageCenter/pages/privacySetting/a/a.wxml', './packageCenter/pages/privacySetting/privacySetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_94_1();
            var fA7H = _n('v');
            _rz(z, fA7H, 'class', 0, e, s, gg);
            var cB7H = _n('v');
            _rz(z, cB7H, 'class', 1, e, s, gg);
            var hC7H = _n('v');
            _rz(z, hC7H, 'class', 2, e, s, gg);
            var oD7H = _oz(z, 3, e, s, gg);
            _(hC7H, oD7H);
            _(cB7H, hC7H);
            var cE7H = _n('v');
            _rz(z, cE7H, 'class', 4, e, s, gg);
            var oF7H = _oz(z, 5, e, s, gg);
            _(cE7H, oF7H);
            _(cB7H, cE7H);
            _(fA7H, cB7H);
            var lG7H = _mz(z, 'switch', ['bindtap', 6, 'checked', 1, 'color', 2, 'style', 3], [], e, s, gg);
            _(fA7H, lG7H);
            _(r, fA7H);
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
            var z = gz$gwx8_XC_94_2();
            var tI7H = _n('r');
            _rz(z, tI7H, 'style', 0, e, s, gg);
            var bK7H = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tI7H, bK7H);
            var oL7H = _n('v');
            _rz(z, oL7H, 'class', 2, e, s, gg);
            var xM7H = _mz(z, 'kr', ['bind:switch', 3, 'checked', 1, 'desc', 2, 'name', 3, 'title', 4], [], e, s, gg);
            _(oL7H, xM7H);
            _(tI7H, oL7H);
            var eJ7H = _v();
            _(tI7H, eJ7H);
            if (_oz(z, 8, e, s, gg)) {
                eJ7H.wxVkey = 1;
                var oN7H = _n('v');
                _rz(z, oN7H, 'class', 9, e, s, gg);
                var fO7H = _n('v');
                var cP7H = _mz(z, 'kr', ['bind:switch', 10, 'checked', 1, 'desc', 2, 'name', 3, 'title', 4], [], e, s, gg);
                _(fO7H, cP7H);
                _(oN7H, fO7H);
                var hQ7H = _mz(z, 'v', ['bind:tap', 15, 'class', 1], [], e, s, gg);
                var oR7H = _n('v');
                _rz(z, oR7H, 'class', 17, e, s, gg);
                var cS7H = _oz(z, 18, e, s, gg);
                _(oR7H, cS7H);
                _(hQ7H, oR7H);
                var oT7H = _n('v');
                _rz(z, oT7H, 'class', 19, e, s, gg);
                var lU7H = _n('v');
                _rz(z, lU7H, 'class', 20, e, s, gg);
                _(oT7H, lU7H);
                _(hQ7H, oT7H);
                _(oN7H, hQ7H);
                _(eJ7H, oN7H);
            }
            eJ7H.wxXCkey = 1;
            eJ7H.wxXCkey = 3;
            _(r, tI7H);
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
                g = '$gwx8_XC_94';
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
    $gwx8_XC_94();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/privacySetting/a/a.wxml'] = [$gwx8_XC_94, './packageCenter/pages/privacySetting/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/privacySetting/a/a.wxml'] = $gwx8_XC_94('./packageCenter/pages/privacySetting/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/privacySetting/privacySetting.wxml'] = [$gwx8_XC_94, './packageCenter/pages/privacySetting/privacySetting.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/privacySetting/privacySetting.wxml'] = $gwx8_XC_94('./packageCenter/pages/privacySetting/privacySetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/privacySetting/a/a.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'cy0{align-items:center;background-color:#fff;display:flex;height:',
            [0, 136],
            ';justify-content:space-between;padding:0 ',
            [0, 15],
            ' 0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'cy0 .',
            [1],
            'left .',
            [1],
            't{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'cy0 .',
            [1],
            'left .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 16],
            '}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/privacySetting/a/a.wxss'
        }
    );
    __wxAppCode__['packageCenter/pages/privacySetting/privacySetting.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ciu{margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'ciu > wx-v,.',
            [1],
            'ciu > wx-view{position:relative}\n.',
            [1],
            'ciu > wx-v:not(:last-of-type)::after,.',
            [1],
            'ciu > wx-view:not(:last-of-type)::after{background-color:rgba(0,0,0,.03);bottom:0;content:"";display:block;height:1px;left:',
            [0, 32],
            ';position:absolute;width:calc(100% - ',
            [0, 32],
            ')}\n.',
            [1],
            'vy{background-color:#fff;font-family:PingFangSC-Regular,PingFang SC;font-weight:400;height:',
            [0, 96],
            ';justify-content:space-between;overflow:hidden;padding:0 ',
            [0, 32],
            ';position:relative}\n.',
            [1],
            'vy,.',
            [1],
            'vy .',
            [1],
            'j2{align-items:center;display:flex}\n.',
            [1],
            'vy .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'vy .',
            [1],
            'nj{align-items:center;display:flex;flex-direction:row}\n.',
            [1],
            'vy .',
            [1],
            'nj .',
            [1],
            'ev{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/43f6.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 48],
            ';margin-left:',
            [0, 8],
            ';position:relative;width:',
            [0, 24],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/privacySetting/privacySetting.wxss:1:72)',
        {
            path: './packageCenter/pages/privacySetting/privacySetting.wxss'
        }
    );
}
