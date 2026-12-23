$gwx4_XC_19 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_19 || [];
        function gz$gwx4_XC_19_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([
                    a,
                    [3, 'de '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'redPacketType']],
                            [[6], [[7], [3, 'RED_PACKET_TYPE']], [3, 'subscribe']]
                        ],
                        [1, 'dr'],
                        [1, '']
                    ]
                ]);
                Z(z[0]);
                Z([3, 'wx/a0bf']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'doubleEleActivitiesRedPacket']],
                    [1, 'df'],
                    [1, 'bq']
                ]);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'doubleEleActivitiesRedPacket']],
                        [1, ' dg ds'],
                        [1, 'dg']
                    ],
                    [3, ' ']
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'doubleEleActivitiesRedPacket']]
                ]);
                Z([3, 't']);
                Z([3, '恭喜获得']);
                Z([3, 'dh']);
                Z([3, 'dt']);
                Z([3, 'di']);
                Z([3, '￥']);
                Z([3, 'dj']);
                Z([a, [[7], [3, 'maxAmount']]]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'redPacketType']],
                        [[6], [[7], [3, 'RED_PACKET_TYPE']], [3, 'exclusive']]
                    ],
                    [[7], [3, 'couponThresholdDesc']]
                ]);
                Z([3, 'dk']);
                Z([a, [3, '满'], [[7], [3, 'couponThresholdDesc']], [3, '元可用']]);
                Z(z[7]);
                Z([
                    a,
                    [3, 'dl '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'redPacketType']],
                            [[6], [[7], [3, 'RED_PACKET_TYPE']], [3, 'subscribe']]
                        ],
                        [1, 'dn'],
                        [1, '']
                    ]
                ]);
                Z([3, 'dm']);
                Z([a, [[7], [3, 'userName']]]);
                Z([3, '团购活动内下单立减']);
                Z([[7], [3, 'isHelpSell']]);
                Z([3, 'do']);
                Z([3, '订单满足一定金额可用']);
                Z([3, 'usePacket']);
                Z([3, 'btn']);
                Z([3, ' 立即使用 ']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_19 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_19 = true;
        var x = ['./activityAsy/a/m.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_19_1();
            var aBR = _mz(z, 'c', ['bind:close', 0, 'showClose', 1], [], e, s, gg);
            var tCR = _n('v');
            _rz(z, tCR, 'class', 2, e, s, gg);
            var eDR = _mz(z, 'a', ['catchtap', 3, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(tCR, eDR);
            var bER = _n('v');
            _rz(z, bER, 'class', 6, e, s, gg);
            var oFR = _v();
            _(bER, oFR);
            if (_oz(z, 7, e, s, gg)) {
                oFR.wxVkey = 1;
                var cJR = _n('v');
                _rz(z, cJR, 'class', 8, e, s, gg);
                var hKR = _oz(z, 9, e, s, gg);
                _(cJR, hKR);
                _(oFR, cJR);
            }
            var oLR = _n('v');
            _rz(z, oLR, 'class', 10, e, s, gg);
            var cMR = _n('v');
            _rz(z, cMR, 'class', 11, e, s, gg);
            var oNR = _n('text');
            _rz(z, oNR, 'class', 12, e, s, gg);
            var lOR = _oz(z, 13, e, s, gg);
            _(oNR, lOR);
            _(cMR, oNR);
            var aPR = _n('text');
            _rz(z, aPR, 'class', 14, e, s, gg);
            var tQR = _oz(z, 15, e, s, gg);
            _(aPR, tQR);
            _(cMR, aPR);
            _(oLR, cMR);
            _(bER, oLR);
            var xGR = _v();
            _(bER, xGR);
            if (_oz(z, 16, e, s, gg)) {
                xGR.wxVkey = 1;
                var eRR = _n('v');
                _rz(z, eRR, 'class', 17, e, s, gg);
                var bSR = _oz(z, 18, e, s, gg);
                _(eRR, bSR);
                _(xGR, eRR);
            }
            var oHR = _v();
            _(bER, oHR);
            if (_oz(z, 19, e, s, gg)) {
                oHR.wxVkey = 1;
                var oTR = _n('v');
                _rz(z, oTR, 'class', 20, e, s, gg);
                var xUR = _n('text');
                _rz(z, xUR, 'class', 21, e, s, gg);
                var oVR = _oz(z, 22, e, s, gg);
                _(xUR, oVR);
                _(oTR, xUR);
                var fWR = _n('text');
                var cXR = _oz(z, 23, e, s, gg);
                _(fWR, cXR);
                _(oTR, fWR);
                _(oHR, oTR);
            }
            var fIR = _v();
            _(bER, fIR);
            if (_oz(z, 24, e, s, gg)) {
                fIR.wxVkey = 1;
                var hYR = _n('v');
                _rz(z, hYR, 'class', 25, e, s, gg);
                var oZR = _oz(z, 26, e, s, gg);
                _(hYR, oZR);
                _(fIR, hYR);
            }
            var c1R = _mz(z, 'v', ['catchtap', 27, 'class', 1], [], e, s, gg);
            var o2R = _oz(z, 29, e, s, gg);
            _(c1R, o2R);
            _(bER, c1R);
            oFR.wxXCkey = 1;
            xGR.wxXCkey = 1;
            oHR.wxXCkey = 1;
            fIR.wxXCkey = 1;
            _(tCR, bER);
            _(aBR, tCR);
            _(r, aBR);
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
                g = '$gwx4_XC_19';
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
    $gwx4_XC_19();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/m.wxml'] = [$gwx4_XC_19, './activityAsy/a/m.wxml'];
} else {
    __wxAppCode__['activityAsy/a/m.wxml'] = $gwx4_XC_19('./activityAsy/a/m.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['activityAsy/a/m.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'de .',
            [1],
            'bq,.',
            [1],
            'de .',
            [1],
            'df{height:',
            [0, 48],
            ';position:absolute;right:',
            [0, 48],
            ';top:',
            [0, -48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'dg{align-items:center;background-image:url("https://promotion.pddpic.com/promo/ktt/wx/d848.png.slim.png");background-repeat:no-repeat;background-size:cover;display:flex;flex-direction:column;height:',
            [0, 880],
            ';width:',
            [0, 692],
            '}\n.',
            [1],
            'dg .',
            [1],
            't{color:#7d432a;font-size:',
            [0, 40],
            ';font-weight:500;height:',
            [0, 40],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 194],
            '}\n.',
            [1],
            'dg .',
            [1],
            'dh{color:#7d432a;font-weight:700;height:',
            [0, 84],
            ';line-height:',
            [0, 84],
            ';margin-top:',
            [0, 32],
            '}\n.',
            [1],
            'dg .',
            [1],
            'dh .',
            [1],
            'di{font-size:',
            [0, 44],
            '}\n.',
            [1],
            'dg .',
            [1],
            'dh .',
            [1],
            'dj{font-size:',
            [0, 84],
            '}\n.',
            [1],
            'dg .',
            [1],
            'dk{color:#fc4e3a;font-size:',
            [0, 26],
            ';line-height:',
            [0, 26],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'dg .',
            [1],
            'dl{align-items:center;background:#fc4e3a;border-radius:',
            [0, 4],
            ';color:#fff1c5;display:flex;font-size:',
            [0, 26],
            ';font-weight:400;margin-top:',
            [0, 30],
            ';padding:0 ',
            [0, 6],
            '}\n.',
            [1],
            'dg .',
            [1],
            'dl .',
            [1],
            'dm{max-width:',
            [0, 180],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'dg .',
            [1],
            'dl.',
            [1],
            'dn{background:none;bottom:',
            [0, 170],
            ';color:#f8cd98;font-size:',
            [0, 24],
            ';margin-top:auto;position:absolute}\n.',
            [1],
            'dg .',
            [1],
            'do{color:rgba(125,67,42,.6);font-size:',
            [0, 28],
            ';line-height:1;margin-top:',
            [0, 58],
            '}\n.',
            [1],
            'dg .',
            [1],
            'btn{background:#ffde69;border-radius:',
            [0, 12],
            ';bottom:',
            [0, 144],
            ';box-shadow:0 4px 5px 0 rgba(210,21,0,.43);color:#e02e24;font-size:',
            [0, 32],
            ';font-weight:700;height:',
            [0, 84],
            ';line-height:',
            [0, 84],
            ';position:absolute;text-align:center;width:',
            [0, 486],
            '}\n.',
            [1],
            'dr{position:relative}\n.',
            [1],
            'dr .',
            [1],
            'dg{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/ce7b.png.slim.png");height:',
            [0, 650],
            ';width:',
            [0, 574],
            '}\n.',
            [1],
            'dr .',
            [1],
            'dg.',
            [1],
            'ds{background-image:url("https://promotion.pddpic.com/promo/ktt/mht/646ae6.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 754],
            ';width:',
            [0, 674],
            '}\n.',
            [1],
            'dr .',
            [1],
            'dh{color:#ff6a50;font-size:0;left:50%;margin-top:0;position:absolute;top:',
            [0, 204],
            ';transform:translateX(-50%)}\n.',
            [1],
            'dr .',
            [1],
            'dh .',
            [1],
            'dt{color:#ff3535}\n.',
            [1],
            'dr .',
            [1],
            'dh .',
            [1],
            'dt .',
            [1],
            'dj{font-size:',
            [0, 112],
            '}\n.',
            [1],
            'dr .',
            [1],
            'dh .',
            [1],
            'dt .',
            [1],
            'di{font-size:',
            [0, 50],
            '}\n.',
            [1],
            'dr .',
            [1],
            'bq{right:',
            [0, 0],
            ';top:',
            [0, -130],
            '}\n.',
            [1],
            'dr .',
            [1],
            'df{right:',
            [0, 46],
            ';top:',
            [0, -72],
            '}\n.',
            [1],
            'dr .',
            [1],
            'dl,.',
            [1],
            'dr .',
            [1],
            'do,.',
            [1],
            'dr .',
            [1],
            't{display:none}\n.',
            [1],
            'dr .',
            [1],
            'btn{bottom:',
            [0, 70],
            ';opacity:0}\n'
        ],
        undefined,
        {
            path: './activityAsy/a/m.wxss'
        }
    );
}
