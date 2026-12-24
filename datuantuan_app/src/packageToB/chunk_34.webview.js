$gwx7_XC_42 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_42 || [];
        function gz$gwx7_XC_42_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '添加短信内容']);
                Z([3, 'ck- gh9']);
                Z([3, 'fo']);
                Z([3, 't']);
                Z([3, '短信内容']);
                Z([3, 'navToMsgTemplate']);
                Z([3, 'gh8']);
                Z([3, '更换模版']);
                Z([3, 'dd']);
                Z([a, [[6], [[7], [3, 'curTemplate']], [3, 'showContent']]]);
                Z([3, 'ck- gh_ gh7']);
                Z(z[3]);
                Z(z[4]);
                Z([3, '发送时间']);
                Z(z[9]);
                Z([3, '计划创建成功后立即发送（同一团员每日只会收到团长的一条营销类短信）']);
                Z([3, 'gr']);
                Z([3, '提示：短信发送时间为早9:00-晚10:00，晚上10:00后提交会在次日早9点发送，早上9点前提交会在当日9点发送']);
                Z([3, 'gr bw8']);
                Z([a, [3, '短信成本由团长自行承担，短信费用为¥'], [[7], [3, 'fmtSmsUnitPrize']], [3, '/条']]);
                Z([3, 'toggleAgreeProtocol']);
                Z([3, 'gw']);
                Z([
                    a,
                    [3, 'gp '],
                    [
                        [2, '?:'],
                        [[7], [3, 'kttIsAgree']],
                        [1, 'b4-'],
                        [1, '']
                    ]
                ]);
                Z([3, '我已阅读并同意']);
                Z([3, 'read']);
                Z([3, 'gh-']);
                Z([3, '《短信服务与协议》']);
                Z([
                    [2, '+'],
                    [1, 140],
                    [1, 24]
                ]);
                Z([3, 'cy5']);
                Z([3, 'handleConfirm']);
                Z([3, 'lm']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_42 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_42 = true;
        var x = ['./packageToB/pages/addMsg/addMsg.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_42_1();
            var oV7D = _n('r');
            _rz(z, oV7D, 'style', 0, e, s, gg);
            var cW7D = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oV7D, cW7D);
            var oX7D = _n('v');
            _rz(z, oX7D, 'class', 2, e, s, gg);
            var lY7D = _n('v');
            _rz(z, lY7D, 'class', 3, e, s, gg);
            var aZ7D = _n('v');
            _rz(z, aZ7D, 'class', 4, e, s, gg);
            var t17D = _oz(z, 5, e, s, gg);
            _(aZ7D, t17D);
            _(lY7D, aZ7D);
            var e27D = _mz(z, 'v', ['bindtap', 6, 'class', 1], [], e, s, gg);
            var b37D = _oz(z, 8, e, s, gg);
            _(e27D, b37D);
            _(lY7D, e27D);
            _(oX7D, lY7D);
            var o47D = _n('v');
            _rz(z, o47D, 'class', 9, e, s, gg);
            var x57D = _oz(z, 10, e, s, gg);
            _(o47D, x57D);
            _(oX7D, o47D);
            _(oV7D, oX7D);
            var o67D = _n('v');
            _rz(z, o67D, 'class', 11, e, s, gg);
            var f77D = _n('v');
            _rz(z, f77D, 'class', 12, e, s, gg);
            var c87D = _n('v');
            _rz(z, c87D, 'class', 13, e, s, gg);
            var h97D = _oz(z, 14, e, s, gg);
            _(c87D, h97D);
            _(f77D, c87D);
            _(o67D, f77D);
            var o07D = _n('v');
            _rz(z, o07D, 'class', 15, e, s, gg);
            var cA8D = _n('v');
            var oB8D = _oz(z, 16, e, s, gg);
            _(cA8D, oB8D);
            _(o07D, cA8D);
            var lC8D = _n('v');
            _rz(z, lC8D, 'class', 17, e, s, gg);
            var aD8D = _oz(z, 18, e, s, gg);
            _(lC8D, aD8D);
            _(o07D, lC8D);
            var tE8D = _n('v');
            _rz(z, tE8D, 'class', 19, e, s, gg);
            var eF8D = _oz(z, 20, e, s, gg);
            _(tE8D, eF8D);
            _(o07D, tE8D);
            _(o67D, o07D);
            _(oV7D, o67D);
            var bG8D = _mz(z, 'v', ['bindtap', 21, 'class', 1], [], e, s, gg);
            var oH8D = _n('v');
            _rz(z, oH8D, 'class', 23, e, s, gg);
            _(bG8D, oH8D);
            var xI8D = _n('v');
            var oJ8D = _oz(z, 24, e, s, gg);
            _(xI8D, oJ8D);
            _(bG8D, xI8D);
            var fK8D = _mz(z, 'v', ['catchtap', 25, 'class', 1], [], e, s, gg);
            var cL8D = _oz(z, 27, e, s, gg);
            _(fK8D, cL8D);
            _(bG8D, fK8D);
            _(oV7D, bG8D);
            var hM8D = _n('t');
            _rz(z, hM8D, 'deltaHeight', 28, e, s, gg);
            _(oV7D, hM8D);
            var oN8D = _n('v');
            _rz(z, oN8D, 'class', 29, e, s, gg);
            var cO8D = _mz(z, 'button', ['bindtap', 30, 'class', 1], [], e, s, gg);
            var oP8D = _oz(z, 32, e, s, gg);
            _(cO8D, oP8D);
            _(oN8D, cO8D);
            var lQ8D = _n('t');
            _(oN8D, lQ8D);
            _(oV7D, oN8D);
            _(r, oV7D);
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
                g = '$gwx7_XC_42';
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
    $gwx7_XC_42();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/addMsg/addMsg.wxml'] = [$gwx7_XC_42, './packageToB/pages/addMsg/addMsg.wxml'];
} else {
    __wxAppCode__['packageToB/pages/addMsg/addMsg.wxml'] = $gwx7_XC_42('./packageToB/pages/addMsg/addMsg.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/addMsg/addMsg.wxss'] = setCssToHead(
        [
            'wx-button,wx-button::after{border:none}\n.',
            [1],
            'ck-{background-color:#fff;line-height:1}\n.',
            [1],
            'gh7{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'fo{align-items:center;display:flex;height:',
            [0, 96],
            ';justify-content:space-between;padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'fo .',
            [1],
            't{color:#151516;font-size:',
            [0, 32],
            ';font-weight:700}\n.',
            [1],
            'fo .',
            [1],
            'gh8{border:1px solid rgba(7,193,96,.5);border-radius:',
            [0, 8],
            ';color:#07c160;font-size:',
            [0, 26],
            ';padding:',
            [0, 12],
            '}\n.',
            [1],
            'gh9 .',
            [1],
            'dd,.',
            [1],
            'gh_ .',
            [1],
            'dd{border-top:1px solid rgba(0,0,0,.03);color:#58595b;font-size:',
            [0, 30],
            ';line-height:',
            [0, 42],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'gh_ .',
            [1],
            'gr{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 36],
            ';padding-top:',
            [0, 8],
            '}\n.',
            [1],
            'gh_ .',
            [1],
            'bw8{color:#ff6722}\n.',
            [1],
            'gw{align-items:center;color:#58595b;display:flex;font-size:',
            [0, 26],
            ';padding:',
            [0, 32],
            '}\n.',
            [1],
            'gw .',
            [1],
            'gp{flex:none;position:relative}\n.',
            [1],
            'gw .',
            [1],
            'gp::after{box-sizing:initial;content:"";display:block;height:100%;left:50%;padding:',
            [0, 20],
            ';position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.',
            [1],
            'gw .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/6599.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 36],
            ';width:',
            [0, 36],
            '}\n.',
            [1],
            'gw .',
            [1],
            'gp.',
            [1],
            'b4-{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/28b4.png.slim.png")}\n.',
            [1],
            'gw .',
            [1],
            'gp{margin-right:',
            [0, 12],
            '}\n.',
            [1],
            'gw .',
            [1],
            'gh-{color:#07c160}\n.',
            [1],
            'cy5{background-color:#fff;border-top:1px solid rgba(0,0,0,.03);bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed;right:0;z-index:10}\n.',
            [1],
            'cy5 .',
            [1],
            'lm{background-color:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/addMsg/addMsg.wxss:1:1)',
        {
            path: './packageToB/pages/addMsg/addMsg.wxss'
        }
    );
}
