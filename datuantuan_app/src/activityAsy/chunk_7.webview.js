$gwx4_XC_37 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_37 || [];
        function gz$gwx4_XC_37_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_37_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_37_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_37_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([3, 'act']);
                Z([3, 'kh']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'inputCouponInfo']], [3, 'receiveStatus']],
                        [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'canReceive']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'clickCanReceive']]
                    ]
                ]);
                Z([3, 'handleReceive']);
                Z([3, 'ki']);
                Z([
                    [2, '||'],
                    [[7], [3, 'clickCanReceive']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'inputCouponInfo']], [3, 'receiveStatus']],
                        [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'received']]
                    ]
                ]);
                Z(z[0]);
                Z([3, 'kj']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'inputCouponInfo']], [3, 'receiveStatus']],
                        [[6], [[7], [3, 'RECEIVE_STATUS']], [3, 'received']]
                    ],
                    [1, 'background-image: url(https://promotion.pddpic.com/promo/ktt/wx/362d.png.slim.png)'],
                    [1, '']
                ]);
                Z([3, 'kk']);
                Z([3, 'dh']);
                Z([3, 'km']);
                Z([
                    a,
                    [3, 'font-size: '],
                    [[12], [[6], [[7], [3, 'tools']], [3, 'getAmountFontSize']], [[5], [[6], [[7], [3, 'inputCouponInfo']], [3, 'couponAmountYuan']]]],
                    [3, 'rpx']
                ]);
                Z([a, z[13][1], [[12], [[6], [[7], [3, 'tools']], [3, 'getSubFontSize']], [[5], [[6], [[7], [3, 'inputCouponInfo']], [3, 'couponAmountYuan']]]], z[13][3]]);
                Z([3, '¥']);
                Z([a, [[6], [[7], [3, 'inputCouponInfo']], [3, 'couponAmountYuan']]]);
                Z([3, 'kn']);
                Z([[6], [[7], [3, 'inputCouponInfo']], [3, 'isNormal']]);
                Z([3, '无门槛']);
                Z([a, [3, '满'], [[6], [[7], [3, 'inputCouponInfo']], [3, 'couponThresholdYuan']], [3, '可用']]);
                Z([3, 'jn']);
                Z([3, 'ko']);
                Z([3, '本团下单专享']);
                Z([[6], [[7], [3, 'inputCouponInfo']], [3, 'expireTime']]);
                Z([3, 'kp']);
                Z([a, [[6], [[7], [3, 'inputCouponInfo']], [3, 'expireTime']], [3, '前可用']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_37_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_37_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_37 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_37 = true;
        var x = ['./activityAsy/a/5.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_37_1();
            var oHGB = _mz(z, 'c', ['bind:close', 0, 'closeType', 1], [], e, s, gg);
            var cIGB = _n('v');
            _rz(z, cIGB, 'class', 2, e, s, gg);
            var oJGB = _v();
            _(cIGB, oJGB);
            if (_oz(z, 3, e, s, gg)) {
                oJGB.wxVkey = 1;
                var lKGB = _mz(z, 'v', ['bind:tap', 4, 'class', 1], [], e, s, gg);
                _(oJGB, lKGB);
            } else if (_oz(z, 6, e, s, gg)) {
                oJGB.wxVkey = 2;
                var aLGB = _mz(z, 'v', ['bind:tap', 7, 'class', 1, 'style', 2], [], e, s, gg);
                var tMGB = _n('v');
                _rz(z, tMGB, 'class', 10, e, s, gg);
                var eNGB = _n('v');
                _rz(z, eNGB, 'class', 11, e, s, gg);
                var bOGB = _mz(z, 'v', ['class', 12, 'style', 1], [], e, s, gg);
                var oPGB = _n('text');
                _rz(z, oPGB, 'style', 14, e, s, gg);
                var xQGB = _oz(z, 15, e, s, gg);
                _(oPGB, xQGB);
                _(bOGB, oPGB);
                var oRGB = _oz(z, 16, e, s, gg);
                _(bOGB, oRGB);
                _(eNGB, bOGB);
                var fSGB = _n('v');
                _rz(z, fSGB, 'class', 17, e, s, gg);
                var cTGB = _v();
                _(fSGB, cTGB);
                if (_oz(z, 18, e, s, gg)) {
                    cTGB.wxVkey = 1;
                    var hUGB = _n('text');
                    var oVGB = _oz(z, 19, e, s, gg);
                    _(hUGB, oVGB);
                    _(cTGB, hUGB);
                } else {
                    cTGB.wxVkey = 2;
                    var cWGB = _n('text');
                    var oXGB = _oz(z, 20, e, s, gg);
                    _(cWGB, oXGB);
                    _(cTGB, cWGB);
                }
                cTGB.wxXCkey = 1;
                _(eNGB, fSGB);
                _(tMGB, eNGB);
                var lYGB = _n('v');
                _rz(z, lYGB, 'class', 21, e, s, gg);
                var t1GB = _n('v');
                _rz(z, t1GB, 'class', 22, e, s, gg);
                var e2GB = _oz(z, 23, e, s, gg);
                _(t1GB, e2GB);
                _(lYGB, t1GB);
                var aZGB = _v();
                _(lYGB, aZGB);
                if (_oz(z, 24, e, s, gg)) {
                    aZGB.wxVkey = 1;
                    var b3GB = _n('v');
                    _rz(z, b3GB, 'class', 25, e, s, gg);
                    var o4GB = _oz(z, 26, e, s, gg);
                    _(b3GB, o4GB);
                    _(aZGB, b3GB);
                }
                aZGB.wxXCkey = 1;
                _(tMGB, lYGB);
                _(aLGB, tMGB);
                _(oJGB, aLGB);
            }
            oJGB.wxXCkey = 1;
            _(oHGB, cIGB);
            _(r, oHGB);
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
                g = '$gwx4_XC_37';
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
    $gwx4_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/5.wxml'] = [$gwx4_XC_37, './activityAsy/a/5.wxml'];
} else {
    __wxAppCode__['activityAsy/a/5.wxml'] = $gwx4_XC_37('./activityAsy/a/5.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/5.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'kh{border-radius:',
            [0, 16],
            ';position:relative;width:',
            [0, 572],
            '}\n.',
            [1],
            'kh .',
            [1],
            'ki{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/084a.png.slim.png");height:',
            [0, 718],
            ';width:',
            [0, 572],
            '}\n.',
            [1],
            'kh .',
            [1],
            'ki,.',
            [1],
            'kh .',
            [1],
            'kj{background-position:50%;background-repeat:no-repeat;background-size:contain}\n.',
            [1],
            'kh .',
            [1],
            'kj{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/5364.png.slim.png");height:',
            [0, 658],
            ';position:relative;width:',
            [0, 576],
            '}\n.',
            [1],
            'kh .',
            [1],
            'kj .',
            [1],
            'kk{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/4464.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;display:flex;height:',
            [0, 172],
            ';left:50%;margin:0 auto;position:absolute;top:',
            [0, 162],
            ';transform:translateX(-50%);width:',
            [0, 452],
            ';z-index:11}\n.',
            [1],
            'kh .',
            [1],
            'kj .',
            [1],
            'kk .',
            [1],
            'dh{color:#ff6722;margin-left:',
            [0, 16],
            ';text-align:center;width:',
            [0, 156],
            '}\n.',
            [1],
            'kh .',
            [1],
            'kj .',
            [1],
            'kk .',
            [1],
            'dh .',
            [1],
            'km{font-family:ktt-number;line-height:1}\n.',
            [1],
            'kh .',
            [1],
            'kj .',
            [1],
            'kk .',
            [1],
            'dh .',
            [1],
            'km wx-text{margin-right:',
            [0, 4],
            '}\n.',
            [1],
            'kh .',
            [1],
            'kj .',
            [1],
            'kk .',
            [1],
            'dh .',
            [1],
            'kn{font-size:',
            [0, 22],
            ';line-height:1;margin-top:',
            [0, 10],
            '}\n.',
            [1],
            'kh .',
            [1],
            'kj .',
            [1],
            'kk .',
            [1],
            'jn{padding-left:',
            [0, 20],
            '}\n.',
            [1],
            'kh .',
            [1],
            'kj .',
            [1],
            'kk .',
            [1],
            'jn .',
            [1],
            'ko{color:#151516;font-size:',
            [0, 26],
            ';line-height:1}\n.',
            [1],
            'kh .',
            [1],
            'kj .',
            [1],
            'kk .',
            [1],
            'jn .',
            [1],
            'kp{color:#58595b;font-size:',
            [0, 20],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./activityAsy/a/5.wxss:1:881)',
        {
            path: './activityAsy/a/5.wxss'
        }
    );
}
