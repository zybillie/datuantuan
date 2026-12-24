$gwx4_XC_26 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_26 || [];
        function gz$gwx4_XC_26_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_26_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_26_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_26_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'gk']);
                Z([3, 'wx/5bc4']);
                Z([3, 'gl']);
                Z([3, 'gm']);
                Z([3, 'dd']);
                Z([3, 't']);
                Z([3, '邀请好友成为“']);
                Z([
                    a,
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'owner']], [3, 'userName']],
                        [[6], [[7], [3, 'owner']], [3, 'nickname']]
                    ]
                ]);
                Z([3, '”的帮卖团长']);
                Z([3, 'dl']);
                Z([3, '你将获得推荐佣金：']);
                Z([3, 'gn']);
                Z([3, 'go']);
                Z([3, '好友卖出金额']);
                Z([3, 'gp']);
                Z([3, 'gq']);
                Z([a, [[7], [3, 'recommendCommissionRate']], [3, '%']]);
                Z([3, 'gr']);
                Z([
                    3,
                    '\u4EE52%\u63A8\u8350\u4F63\u91D1\u4E3E\u4F8B\uFF1A\u63A8\u8350\u597D\u53CBA\u6210\u4E3A\u5E2E\u5356\u56E2\u957F\uFF0CA\u6BCF\u5356\u51FA1000\u5143\u60A8\u53EF\u83B7\u5F971000x2%=20\u5143\u7684\u4F63\u91D1'
                ]);
                Z([[7], [3, 'showProtocol']]);
                Z([3, 'handleAgree']);
                Z([3, 'gs']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'showToast']],
                    [
                        [2, '!'],
                        [[7], [3, 'kttIsAgree']]
                    ]
                ]);
                Z([3, 'gt']);
                Z([
                    a,
                    [3, 'gu '],
                    [
                        [2, '?:'],
                        [[7], [3, 'kttIsAgree']],
                        [1, 'gv'],
                        [1, '']
                    ]
                ]);
                Z([3, 'gw']);
                Z([3, '我已阅读并同意《']);
                Z([3, 'li']);
                Z([3, '快团团推广功能技术服务条款']);
                Z([3, '》']);
                Z([3, 'lf']);
                Z([3, 'gx']);
                Z([3, 'helpSell']);
                Z([3, 'q']);
                Z([3, 'h']);
                Z([[6], [[6], [[7], [3, 'bubbleList']], [[7], [3, 'bubbleIndex']]], [3, 'avatar']]);
                Z([3, 'd4']);
                Z([a, [3, ' '], [[6], [[6], [[7], [3, 'bubbleList']], [[7], [3, 'bubbleIndex']]], [3, 'text']], [3, '已推荐团长']]);
                Z([3, 'gy']);
                Z([a, [[6], [[6], [[7], [3, 'bubbleList']], [[7], [3, 'bubbleIndex']]], [3, 'result']]]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_26_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_26_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_26 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_26 = true;
        var x = ['./activityAsy/a/t.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_26_1();
            var cQ2 = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var oR2 = _n('v');
            _rz(z, oR2, 'class', 2, e, s, gg);
            var lS2 = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(oR2, lS2);
            var aT2 = _n('v');
            _rz(z, aT2, 'class', 5, e, s, gg);
            var eV2 = _n('v');
            _rz(z, eV2, 'class', 6, e, s, gg);
            var bW2 = _n('v');
            _rz(z, bW2, 'class', 7, e, s, gg);
            var oX2 = _oz(z, 8, e, s, gg);
            _(bW2, oX2);
            var xY2 = _n('text');
            var oZ2 = _oz(z, 9, e, s, gg);
            _(xY2, oZ2);
            _(bW2, xY2);
            var f12 = _oz(z, 10, e, s, gg);
            _(bW2, f12);
            _(eV2, bW2);
            var c22 = _n('v');
            _rz(z, c22, 'class', 11, e, s, gg);
            var h32 = _oz(z, 12, e, s, gg);
            _(c22, h32);
            _(eV2, c22);
            var o42 = _n('v');
            _rz(z, o42, 'class', 13, e, s, gg);
            var c52 = _n('v');
            _rz(z, c52, 'class', 14, e, s, gg);
            var o62 = _oz(z, 15, e, s, gg);
            _(c52, o62);
            _(o42, c52);
            var l72 = _n('v');
            _rz(z, l72, 'class', 16, e, s, gg);
            _(o42, l72);
            var a82 = _n('v');
            _rz(z, a82, 'class', 17, e, s, gg);
            var t92 = _oz(z, 18, e, s, gg);
            _(a82, t92);
            _(o42, a82);
            _(eV2, o42);
            var e02 = _n('v');
            _rz(z, e02, 'class', 19, e, s, gg);
            var bA3 = _oz(z, 20, e, s, gg);
            _(e02, bA3);
            _(eV2, e02);
            _(aT2, eV2);
            var tU2 = _v();
            _(aT2, tU2);
            if (_oz(z, 21, e, s, gg)) {
                tU2.wxVkey = 1;
                var oB3 = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
                var xC3 = _v();
                _(oB3, xC3);
                if (_oz(z, 24, e, s, gg)) {
                    xC3.wxVkey = 1;
                    var oD3 = _n('v');
                    _rz(z, oD3, 'class', 25, e, s, gg);
                    _(xC3, oD3);
                }
                var fE3 = _n('v');
                _rz(z, fE3, 'class', 26, e, s, gg);
                _(oB3, fE3);
                var cF3 = _n('v');
                _rz(z, cF3, 'class', 27, e, s, gg);
                var hG3 = _oz(z, 28, e, s, gg);
                _(cF3, hG3);
                var oH3 = _n('text');
                _rz(z, oH3, 'catchtap', 29, e, s, gg);
                var cI3 = _oz(z, 30, e, s, gg);
                _(oH3, cI3);
                _(cF3, oH3);
                var oJ3 = _oz(z, 31, e, s, gg);
                _(cF3, oJ3);
                _(oB3, cF3);
                xC3.wxXCkey = 1;
                _(tU2, oB3);
            }
            var lK3 = _mz(z, 'v', ['catchtap', 32, 'class', 1, 'data-invite-type', 2], [], e, s, gg);
            _(aT2, lK3);
            tU2.wxXCkey = 1;
            _(oR2, aT2);
            _(cQ2, oR2);
            var aL3 = _n('v');
            _rz(z, aL3, 'class', 35, e, s, gg);
            var tM3 = _mz(z, 'j', ['externalClass', 36, 'src', 1], [], e, s, gg);
            _(aL3, tM3);
            var eN3 = _n('v');
            _rz(z, eN3, 'class', 38, e, s, gg);
            var bO3 = _oz(z, 39, e, s, gg);
            _(eN3, bO3);
            var oP3 = _n('text');
            _rz(z, oP3, 'class', 40, e, s, gg);
            var xQ3 = _oz(z, 41, e, s, gg);
            _(oP3, xQ3);
            _(eN3, oP3);
            _(aL3, eN3);
            _(cQ2, aL3);
            _(r, cQ2);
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
                g = '$gwx4_XC_26';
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
    $gwx4_XC_26();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/t.wxml'] = [$gwx4_XC_26, './activityAsy/a/t.wxml'];
} else {
    __wxAppCode__['activityAsy/a/t.wxml'] = $gwx4_XC_26('./activityAsy/a/t.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/t.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gk{background:#42d47e;border-radius:',
            [0, 16],
            ';overflow:hidden}\n.',
            [1],
            'gk .',
            [1],
            'gl{height:',
            [0, 206],
            ';width:',
            [0, 606],
            '}\n.',
            [1],
            'gm{background:linear-gradient(180deg,#42d47e,#20ad7e);padding-bottom:',
            [0, 40],
            ';width:',
            [0, 606],
            '}\n.',
            [1],
            'gm,.',
            [1],
            'gm .',
            [1],
            'dd{align-items:center;display:flex;flex-direction:column}\n.',
            [1],
            'gm .',
            [1],
            'dd{background:#fff;border-radius:',
            [0, 28],
            ';padding:',
            [0, 32],
            ';width:',
            [0, 542],
            '}\n.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'dl,.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            't{color:#58595b;display:flex;font-size:',
            [0, 28],
            ';justify-content:center;line-height:',
            [0, 44],
            '}\n.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'dl wx-text,.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            't wx-text{color:#151516;font-weight:700;max-width:',
            [0, 132],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'gn{align-items:center;color:#eb6828;display:flex;margin-top:',
            [0, 44],
            '}\n.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'gn .',
            [1],
            'go{font-size:',
            [0, 32],
            ';font-weight:700;line-height:1;margin-bottom:',
            [0, -8],
            '}\n.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'gn .',
            [1],
            'gp{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/a268.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 32],
            ';margin:0 ',
            [0, 4],
            ' ',
            [0, -8],
            ';width:',
            [0, 32],
            '}\n.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'gn .',
            [1],
            'gq{font-size:',
            [0, 56],
            ';font-weight:700;line-height:1}\n.',
            [1],
            'gm .',
            [1],
            'dd .',
            [1],
            'gr{border-top:1px solid rgba(0,0,0,.03);color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 32],
            ';margin-top:',
            [0, 40],
            ';padding-top:',
            [0, 24],
            ';width:',
            [0, 478],
            '}\n.',
            [1],
            'gm .',
            [1],
            'gs{align-items:center;display:flex;margin-top:',
            [0, 24],
            ';position:relative}\n.',
            [1],
            'gm .',
            [1],
            'gs .',
            [1],
            'gt{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/f042.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 46],
            ';left:',
            [0, -4],
            ';position:absolute;top:',
            [0, -46],
            ';width:',
            [0, 232],
            '}\n.',
            [1],
            'gm .',
            [1],
            'gs .',
            [1],
            'gu{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/979a.png.slim.png")}\n.',
            [1],
            'gm .',
            [1],
            'gs .',
            [1],
            'gu,.',
            [1],
            'gm .',
            [1],
            'gs .',
            [1],
            'gu.',
            [1],
            'gv{background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 28],
            ';width:',
            [0, 28],
            '}\n.',
            [1],
            'gm .',
            [1],
            'gs .',
            [1],
            'gu.',
            [1],
            'gv{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/88b1.png.slim.png")}\n.',
            [1],
            'gm .',
            [1],
            'gs .',
            [1],
            'gw{color:#fff;font-size:',
            [0, 24],
            ';line-height:1;margin-left:',
            [0, 8],
            '}\n.',
            [1],
            'gm .',
            [1],
            'gs .',
            [1],
            'gw wx-text{text-decoration:underline}\n.',
            [1],
            'gm .',
            [1],
            'gx{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4c37.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 100],
            ';margin-top:',
            [0, 28],
            ';width:',
            [0, 478],
            '}\n.',
            [1],
            'q{align-items:center;color:#fff;display:flex;justify-content:center;padding:',
            [0, 24],
            ' 0 0}\n.',
            [1],
            'q .',
            [1],
            'h{border-radius:',
            [0, 4],
            ';height:',
            [0, 48],
            ';margin-right:',
            [0, 8],
            ';overflow:hidden;width:',
            [0, 48],
            '}\n.',
            [1],
            'q .',
            [1],
            'd4{font-size:',
            [0, 24],
            ';line-height:',
            [0, 34],
            '}\n.',
            [1],
            'q .',
            [1],
            'd4 .',
            [1],
            'gy{color:#ff6722;font-weight:700}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./activityAsy/a/t.wxss:1:1869)',
        {
            path: './activityAsy/a/t.wxss'
        }
    );
}
