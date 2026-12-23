$gwx8_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_1 || [];
        function gz$gwx8_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([[7], [3, 'show']]);
                Z([3, '切换店铺营业状态']);
                Z([3, 'rs']);
                Z([3, 'body']);
                Z([3, 'br4']);
                Z([3, 'aeV']);
                Z([3, 'rt']);
                Z([[6], [[7], [3, 'MALL_STATUS']], [3, 'ACTIVE']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'MALL_STATUS']], [3, 'ACTIVE']]
                ]);
                Z([3, 'ru']);
                Z([3, 'lj']);
                Z([3, '开始营业']);
                Z([3, 'dl']);
                Z([3, '团长主页将显示店铺入口']);
                Z(z[6]);
                Z(z[7]);
                Z([[6], [[7], [3, 'MALL_STATUS']], [3, 'PAUSED']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'MALL_STATUS']], [3, 'PAUSED']]
                ]);
                Z(z[10]);
                Z(z[11]);
                Z([3, '暂停营业']);
                Z(z[13]);
                Z([3, '团长主页将隐藏店铺入口']);
                Z([3, 'rv']);
                Z([3, 'rw']);
                Z([3, 'setMallBizStatus']);
                Z([3, 'lm']);
                Z([3, '确定']);
                Z([3, '138']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1;
        }
        function gz$gwx8_XC_1_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '店铺设置']);
                Z([3, 'deo']);
                Z([3, 'dep']);
                Z([3, 'deq']);
                Z([3, '长期售卖的产品更适合加进店铺中，方便用户浏览和下单']);
                Z([3, 'der']);
                Z([3, 'left']);
                Z([3, 't']);
                Z([3, '店铺营业状态']);
                Z([3, 'dl']);
                Z([3, '营业时团长主页显示店铺入口']);
                Z([3, 'toggleMallStatusPanelShow']);
                Z([3, 'right']);
                Z([3, 'am6']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'mallBizStatus']],
                            [[6], [[7], [3, 'MALL_STATUS']], [3, 'PAUSED']]
                        ],
                        [1, '暂停营业'],
                        [1, '正在营业']
                    ]
                ]);
                Z([3, 'd']);
                Z([
                    [2, '==='],
                    [[7], [3, 'mallBizStatus']],
                    [[6], [[7], [3, 'MALL_STATUS']], [3, 'ACTIVE']]
                ]);
                Z([3, 'bpd']);
                Z([3, 'b4s']);
                Z([3, '店铺入口展示']);
                Z([3, 'des']);
                Z([3, 'det']);
                Z([3, 'setting-label']);
                Z([3, '团长主页-个人信息底部']);
                Z([3, 'handleSwitchChange']);
                Z([[7], [3, 'mallPhpEntEnable']]);
                Z([3, 'deu']);
                Z([3, '#07C160']);
                Z([3, 'mallPhpEntEnable']);
                Z(z[26]);
                Z([3, 'slectEntranceStyle']);
                Z([3, 'item']);
                Z([1, 0]);
                Z(z[7]);
                Z([3, 'vr']);
                Z([
                    [2, '==='],
                    [[7], [3, 'mallPhpEntLayout']],
                    [1, 0]
                ]);
                Z([3, 'wx/a00b']);
                Z([3, 'dev']);
                Z(z[26]);
                Z(z[31]);
                Z(z[32]);
                Z([1, 1]);
                Z(z[7]);
                Z(z[35]);
                Z([
                    [2, '==='],
                    [[7], [3, 'mallPhpEntLayout']],
                    [1, 1]
                ]);
                Z([3, 'wx/f4bc']);
                Z([3, 'dew']);
                Z([3, '_wxModal']);
                Z(z[12]);
                Z([3, 'setMallBizStatus']);
                Z([[7], [3, 'mallBizStatus']]);
                Z([[7], [3, 'showMallStatusPanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_1 = true;
        var x = ['./packageCenter/$/bz.wxml', './packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_1_1();
            var hQ6B = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var oR6B = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var cS6B = _n('v');
            _rz(z, cS6B, 'class', 5, e, s, gg);
            var oT6B = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'data-value', 2], [], e, s, gg);
            var lU6B = _n('m');
            _rz(z, lU6B, 'select', 9, e, s, gg);
            _(oT6B, lU6B);
            var aV6B = _n('v');
            _rz(z, aV6B, 'class', 10, e, s, gg);
            var tW6B = _n('v');
            _rz(z, tW6B, 'class', 11, e, s, gg);
            var eX6B = _oz(z, 12, e, s, gg);
            _(tW6B, eX6B);
            _(aV6B, tW6B);
            var bY6B = _n('v');
            _rz(z, bY6B, 'class', 13, e, s, gg);
            var oZ6B = _oz(z, 14, e, s, gg);
            _(bY6B, oZ6B);
            _(aV6B, bY6B);
            _(oT6B, aV6B);
            _(cS6B, oT6B);
            var x16B = _mz(z, 'v', ['bind:tap', 15, 'class', 1, 'data-value', 2], [], e, s, gg);
            var o26B = _n('m');
            _rz(z, o26B, 'select', 18, e, s, gg);
            _(x16B, o26B);
            var f36B = _n('v');
            _rz(z, f36B, 'class', 19, e, s, gg);
            var c46B = _n('v');
            _rz(z, c46B, 'class', 20, e, s, gg);
            var h56B = _oz(z, 21, e, s, gg);
            _(c46B, h56B);
            _(f36B, c46B);
            var o66B = _n('v');
            _rz(z, o66B, 'class', 22, e, s, gg);
            var c76B = _oz(z, 23, e, s, gg);
            _(o66B, c76B);
            _(f36B, o66B);
            _(x16B, f36B);
            _(cS6B, x16B);
            _(oR6B, cS6B);
            var o86B = _n('v');
            _rz(z, o86B, 'class', 24, e, s, gg);
            var l96B = _n('v');
            _rz(z, l96B, 'class', 25, e, s, gg);
            var a06B = _mz(z, 'v', ['bindtap', 26, 'class', 1], [], e, s, gg);
            var tA7B = _oz(z, 28, e, s, gg);
            _(a06B, tA7B);
            _(l96B, a06B);
            _(o86B, l96B);
            var eB7B = _n('t');
            _(o86B, eB7B);
            _(oR6B, o86B);
            var bC7B = _n('t');
            _rz(z, bC7B, 'deltaHeight', 29, e, s, gg);
            _(oR6B, bC7B);
            _(hQ6B, oR6B);
            _(r, hQ6B);
            var oD7B = _n('an');
            _rz(z, oD7B, 'id', 30, e, s, gg);
            _(r, oD7B);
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
            var z = gz$gwx8_XC_1_2();
            var oF7B = _n('r');
            _rz(z, oF7B, 'style', 0, e, s, gg);
            var fG7B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oF7B, fG7B);
            var cH7B = _n('v');
            _rz(z, cH7B, 'class', 2, e, s, gg);
            var oJ7B = _n('v');
            _rz(z, oJ7B, 'class', 3, e, s, gg);
            var cK7B = _n('v');
            _rz(z, cK7B, 'class', 4, e, s, gg);
            var oL7B = _oz(z, 5, e, s, gg);
            _(cK7B, oL7B);
            _(oJ7B, cK7B);
            _(cH7B, oJ7B);
            var lM7B = _n('v');
            _rz(z, lM7B, 'class', 6, e, s, gg);
            var aN7B = _n('v');
            _rz(z, aN7B, 'class', 7, e, s, gg);
            var tO7B = _n('v');
            _rz(z, tO7B, 'class', 8, e, s, gg);
            var eP7B = _oz(z, 9, e, s, gg);
            _(tO7B, eP7B);
            _(aN7B, tO7B);
            var bQ7B = _n('v');
            _rz(z, bQ7B, 'class', 10, e, s, gg);
            var oR7B = _oz(z, 11, e, s, gg);
            _(bQ7B, oR7B);
            _(aN7B, bQ7B);
            _(lM7B, aN7B);
            var xS7B = _mz(z, 'v', ['bind:tap', 12, 'class', 1], [], e, s, gg);
            var oT7B = _n('v');
            _rz(z, oT7B, 'class', 14, e, s, gg);
            var fU7B = _oz(z, 15, e, s, gg);
            _(oT7B, fU7B);
            _(xS7B, oT7B);
            var cV7B = _n('v');
            _rz(z, cV7B, 'class', 16, e, s, gg);
            _(xS7B, cV7B);
            _(lM7B, xS7B);
            _(cH7B, lM7B);
            var hI7B = _v();
            _(cH7B, hI7B);
            if (_oz(z, 17, e, s, gg)) {
                hI7B.wxVkey = 1;
                var hW7B = _n('v');
                _rz(z, hW7B, 'class', 18, e, s, gg);
                var oX7B = _n('v');
                _rz(z, oX7B, 'class', 19, e, s, gg);
                var cY7B = _oz(z, 20, e, s, gg);
                _(oX7B, cY7B);
                _(hW7B, oX7B);
                var oZ7B = _n('v');
                _rz(z, oZ7B, 'class', 21, e, s, gg);
                var t37B = _n('v');
                _rz(z, t37B, 'class', 22, e, s, gg);
                var e47B = _n('v');
                _rz(z, e47B, 'class', 23, e, s, gg);
                var b57B = _oz(z, 24, e, s, gg);
                _(e47B, b57B);
                _(t37B, e47B);
                var o67B = _mz(z, 'switch', ['disabled', -1, 'bindtap', 25, 'checked', 1, 'class', 2, 'color', 3, 'data-key', 4], [], e, s, gg);
                _(t37B, o67B);
                _(oZ7B, t37B);
                var l17B = _v();
                _(oZ7B, l17B);
                if (_oz(z, 30, e, s, gg)) {
                    l17B.wxVkey = 1;
                    var x77B = _mz(z, 'v', ['bind:tap', 31, 'class', 1, 'data-status', 2], [], e, s, gg);
                    var o87B = _mz(z, 'v', ['bind:ds', -1, 'class', 34], [], e, s, gg);
                    var f97B = _n('v');
                    _rz(z, f97B, 'class', 35, e, s, gg);
                    var c07B = _n('m');
                    _rz(z, c07B, 'select', 36, e, s, gg);
                    _(f97B, c07B);
                    _(o87B, f97B);
                    _(x77B, o87B);
                    var hA8B = _mz(z, 'a', ['src', 37, 'vClass', 1], [], e, s, gg);
                    _(x77B, hA8B);
                    _(l17B, x77B);
                }
                var a27B = _v();
                _(oZ7B, a27B);
                if (_oz(z, 39, e, s, gg)) {
                    a27B.wxVkey = 1;
                    var oB8B = _mz(z, 'v', ['bind:tap', 40, 'class', 1, 'data-status', 2], [], e, s, gg);
                    var cC8B = _n('v');
                    _rz(z, cC8B, 'class', 43, e, s, gg);
                    var oD8B = _n('v');
                    _rz(z, oD8B, 'class', 44, e, s, gg);
                    var lE8B = _n('m');
                    _rz(z, lE8B, 'select', 45, e, s, gg);
                    _(oD8B, lE8B);
                    _(cC8B, oD8B);
                    _(oB8B, cC8B);
                    var aF8B = _mz(z, 'a', ['src', 46, 'vClass', 1], [], e, s, gg);
                    _(oB8B, aF8B);
                    _(a27B, oB8B);
                }
                l17B.wxXCkey = 1;
                l17B.wxXCkey = 3;
                a27B.wxXCkey = 1;
                a27B.wxXCkey = 3;
                _(hW7B, oZ7B);
                _(hI7B, hW7B);
            }
            hI7B.wxXCkey = 1;
            hI7B.wxXCkey = 3;
            _(oF7B, cH7B);
            var tG8B = _n('t');
            _(oF7B, tG8B);
            var eH8B = _n('an');
            _rz(z, eH8B, 'id', 48, e, s, gg);
            _(oF7B, eH8B);
            var bI8B = _mz(z, 'kw', ['bind:close', 49, 'bind:succeed', 1, 'mallBizStatus', 2, 'show', 3], [], e, s, gg);
            _(oF7B, bI8B);
            _(r, oF7B);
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
                g = '$gwx8_XC_1';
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
    $gwx8_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/bz.wxml'] = [$gwx8_XC_1, './packageCenter/$/bz.wxml'];
} else {
    __wxAppCode__['packageCenter/$/bz.wxml'] = $gwx8_XC_1('./packageCenter/$/bz.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxml'] = [
        $gwx8_XC_1,
        './packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxml'] = $gwx8_XC_1(
        './packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/$/bz.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'rs{background-color:#fff;height:',
            [0, 704],
            ';position:relative;width:',
            [0, 750],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rt{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);display:flex;height:',
            [0, 132],
            ';line-height:1;padding:',
            [0, 32],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rt .',
            [1],
            'ru{margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rt .',
            [1],
            'ru .',
            [1],
            'lj{color:#151516;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rt .',
            [1],
            'ru .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rv{bottom:0;left:0;position:absolute;right:0}\n.',
            [1],
            'rs .',
            [1],
            'rv .',
            [1],
            'rw{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            '}\n.',
            [1],
            'rs .',
            [1],
            'rv .',
            [1],
            'rw .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n'
        ],
        undefined,
        {
            path: './packageCenter/$/bz.wxss'
        }
    );
    __wxAppCode__['packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxss'] = setCssToHead(
        [
            'body{background-color:#fff}\n.',
            [1],
            'deo .',
            [1],
            'dep .',
            [1],
            'deq{background-color:#fff9e4;color:#ff6722;font-size:',
            [0, 26],
            ';line-height:',
            [0, 34],
            ';padding:',
            [0, 18],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'deo .',
            [1],
            'der{background-color:#fff;display:flex;line-height:1;padding:',
            [0, 32],
            '}\n.',
            [1],
            'deo .',
            [1],
            'der .',
            [1],
            't{color:#151516;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'deo .',
            [1],
            'der .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'deo .',
            [1],
            'der .',
            [1],
            'left{flex-grow:1}\n.',
            [1],
            'deo .',
            [1],
            'der .',
            [1],
            'right{align-items:center;color:#58595b;display:flex;flex-shrink:0}\n.',
            [1],
            'deo .',
            [1],
            'der .',
            [1],
            'right .',
            [1],
            'd{margin-left:',
            [0, 4],
            '}\n.',
            [1],
            'deo .',
            [1],
            'bpd{background-color:#fff;margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'deo .',
            [1],
            'bpd .',
            [1],
            'b4s{color:#151516;font-size:',
            [0, 30],
            ';font-weight:700;line-height:1;padding:',
            [0, 27],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'deo .',
            [1],
            'bpd .',
            [1],
            'des{border-top:1px solid rgba(0,0,0,.03);padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'deo .',
            [1],
            'bpd .',
            [1],
            'det{align-items:center;color:#151516;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 96],
            ';justify-content:space-between}\n.',
            [1],
            'deo .',
            [1],
            'bpd .',
            [1],
            'det .',
            [1],
            'deu{position:relative;right:',
            [0, -8],
            '}\n.',
            [1],
            'deo .',
            [1],
            'bpd .',
            [1],
            'item{align-items:stretch;display:flex;flex-direction:row;justify-content:flex-start;margin-bottom:',
            [0, 20],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'deo .',
            [1],
            'bpd .',
            [1],
            'item .',
            [1],
            'left{align-items:center;display:flex;flex-grow:1;flex-shrink:0}\n.',
            [1],
            'deo .',
            [1],
            'bpd .',
            [1],
            'item .',
            [1],
            'left .',
            [1],
            'vr{border-radius:100%;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'deo .',
            [1],
            'bpd .',
            [1],
            'item .',
            [1],
            'dev{display:block;height:',
            [0, 482],
            ';width:',
            [0, 618],
            '}\n.',
            [1],
            'deo .',
            [1],
            'bpd .',
            [1],
            'item .',
            [1],
            'dew{display:block;height:',
            [0, 720],
            ';width:',
            [0, 618],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxss:1:1)',
        {
            path: './packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxss'
        }
    );
}
