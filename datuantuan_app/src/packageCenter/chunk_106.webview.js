$gwx8_XC_9 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_9 || [];
        function gz$gwx8_XC_9_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '视频权限']);
                Z([3, 'dh1']);
                Z([3, 'left']);
                Z([3, 't']);
                Z([3, '允许下载团购中的视频']);
                Z([3, 'dl']);
                Z([3, '开启后，用户可下载您发布的所有团购中的视频']);
                Z([3, 'handleSwitch']);
                Z([[7], [3, 'isSelected']]);
                Z([3, '#07C160']);
                Z([3, 'scale: 0.88']);
                Z(z[9]);
                Z([3, 'baf']);
                Z([3, '如何保存视频']);
                Z([3, 'dh2']);
                Z([3, 'widthFix']);
                Z([3, 'wx/666f.png']);
                Z([3, 'ba8']);
                Z([3, 'dh3 dh4']);
                Z([3, '在团详页面长按视频']);
                Z(z[16]);
                Z([3, 'wx/b94e.png']);
                Z(z[18]);
                Z([3, 'dh3 dh5']);
                Z([3, '点击「下载视频」保存']);
                Z(z[13]);
                Z([3, '注意事项']);
                Z([3, 'dh6']);
                Z([3, 'dh7']);
                Z([3, '1.是否允许他人下载视频由团购发布者决定；']);
                Z(z[29]);
                Z([
                    3,
                    '2.若帮卖大团长开启了视频下载权限，则其复制帮卖团和分享帮卖团内的视频都可下载；若帮卖大团长未开启视频下载权限，则其复制帮卖团和分享帮卖团的视频都不可下载。'
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_9 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_9 = true;
        var x = ['./packageCenter/pages/videoDownloadSetting/videoDownloadSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_9_1();
            var aL1C = _n('r');
            _rz(z, aL1C, 'style', 0, e, s, gg);
            var eN1C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aL1C, eN1C);
            var bO1C = _n('v');
            _rz(z, bO1C, 'class', 2, e, s, gg);
            var oP1C = _n('v');
            _rz(z, oP1C, 'class', 3, e, s, gg);
            var xQ1C = _n('v');
            _rz(z, xQ1C, 'class', 4, e, s, gg);
            var oR1C = _oz(z, 5, e, s, gg);
            _(xQ1C, oR1C);
            _(oP1C, xQ1C);
            var fS1C = _n('v');
            _rz(z, fS1C, 'class', 6, e, s, gg);
            var cT1C = _oz(z, 7, e, s, gg);
            _(fS1C, cT1C);
            _(oP1C, fS1C);
            _(bO1C, oP1C);
            var hU1C = _mz(z, 'switch', ['bindtap', 8, 'checked', 1, 'color', 2, 'style', 3], [], e, s, gg);
            _(bO1C, hU1C);
            _(aL1C, bO1C);
            var tM1C = _v();
            _(aL1C, tM1C);
            if (_oz(z, 12, e, s, gg)) {
                tM1C.wxVkey = 1;
                var oV1C = _n('v');
                _rz(z, oV1C, 'class', 13, e, s, gg);
                var cW1C = _oz(z, 14, e, s, gg);
                _(oV1C, cW1C);
                _(tM1C, oV1C);
                var oX1C = _n('v');
                _rz(z, oX1C, 'class', 15, e, s, gg);
                var lY1C = _mz(z, 'a', ['mode', 16, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(oX1C, lY1C);
                var aZ1C = _n('v');
                _rz(z, aZ1C, 'class', 19, e, s, gg);
                var t11C = _oz(z, 20, e, s, gg);
                _(aZ1C, t11C);
                _(oX1C, aZ1C);
                var e21C = _mz(z, 'a', ['mode', 21, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(oX1C, e21C);
                var b31C = _n('v');
                _rz(z, b31C, 'class', 24, e, s, gg);
                var o41C = _oz(z, 25, e, s, gg);
                _(b31C, o41C);
                _(oX1C, b31C);
                _(tM1C, oX1C);
                var x51C = _n('v');
                _rz(z, x51C, 'class', 26, e, s, gg);
                var o61C = _oz(z, 27, e, s, gg);
                _(x51C, o61C);
                _(tM1C, x51C);
                var f71C = _n('v');
                _rz(z, f71C, 'class', 28, e, s, gg);
                var c81C = _n('v');
                _rz(z, c81C, 'class', 29, e, s, gg);
                var h91C = _oz(z, 30, e, s, gg);
                _(c81C, h91C);
                _(f71C, c81C);
                var o01C = _n('v');
                _rz(z, o01C, 'class', 31, e, s, gg);
                var cA2C = _oz(z, 32, e, s, gg);
                _(o01C, cA2C);
                _(f71C, o01C);
                _(tM1C, f71C);
            }
            tM1C.wxXCkey = 1;
            tM1C.wxXCkey = 3;
            _(r, aL1C);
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
                g = '$gwx8_XC_9';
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
    $gwx8_XC_9();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/videoDownloadSetting/videoDownloadSetting.wxml'] = [$gwx8_XC_9, './packageCenter/pages/videoDownloadSetting/videoDownloadSetting.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/videoDownloadSetting/videoDownloadSetting.wxml'] = $gwx8_XC_9('./packageCenter/pages/videoDownloadSetting/videoDownloadSetting.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageCenter/pages/videoDownloadSetting/videoDownloadSetting.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'dh1{align-items:center;background-color:#fff;display:flex;height:',
            [0, 136],
            ';justify-content:space-between;margin-bottom:',
            [0, 24],
            ';padding:0 ',
            [0, 15],
            ' 0 ',
            [0, 32],
            ';width:100%}\n.',
            [1],
            'dh1 .',
            [1],
            'left .',
            [1],
            't{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 30],
            '}\n.',
            [1],
            'dh1 .',
            [1],
            'left .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'baf{border-bottom:1px solid rgba(0,0,0,.03);color:#151516;font-size:',
            [0, 32],
            ';font-weight:700;line-height:1;margin-top:',
            [0, 24],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'baf,.',
            [1],
            'dh2{background-color:#fff}\n.',
            [1],
            'dh2{font-size:0;padding:',
            [0, 32],
            ' 0;text-align:center}\n.',
            [1],
            'dh2 .',
            [1],
            'ba8{margin:auto;width:',
            [0, 462],
            '}\n.',
            [1],
            'dh2 .',
            [1],
            'dh3{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 70],
            ';justify-content:center}\n.',
            [1],
            'dh2 .',
            [1],
            'dh3::before{background-repeat:no-repeat;background-size:contain;content:"";height:',
            [0, 30],
            ';margin-right:',
            [0, 12],
            ';width:',
            [0, 30],
            '}\n.',
            [1],
            'dh2 .',
            [1],
            'dh3.',
            [1],
            'dh4::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d648.png.slim.png")}\n.',
            [1],
            'dh2 .',
            [1],
            'dh3.',
            [1],
            'dh5::before{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4543.png.slim.png")}\n.',
            [1],
            'dh6{background-color:#fff;color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'dh6 .',
            [1],
            'dh7{margin-bottom:',
            [0, 16],
            '}\n.',
            [1],
            'dh6 .',
            [1],
            'dh7:last-child{margin-bottom:0}\n'
        ],
        undefined,
        {
            path: './packageCenter/pages/videoDownloadSetting/videoDownloadSetting.wxss'
        }
    );
}
