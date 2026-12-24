$gwx14_XC_31 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_31 || [];
        function gz$gwx14_XC_31_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIntroduce']],
                    [1, '个人介绍'],
                    [1, '帮卖必看']
                ]);
                Z([3, 'g2m']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'isIntroduce']],
                    [[6], [[7], [3, 'textImg']], [3, 'length']]
                ]);
                Z([[7], [3, 'textImg']]);
                Z([3, 'index']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'DESCRIBE']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'POSTER']]
                ]);
                Z([3, 'handlePreviewPoster']);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'contentList']], [1, 0]]);
                Z([3, 'g2h']);
                Z([3, 'widthFix']);
                Z([1, 972]);
                Z(z[9]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'THUMBNAIL']]
                ]);
                Z([3, 'g2f g2n']);
                Z([3, 'imgIndex']);
                Z([3, 'imgItem']);
                Z([[6], [[7], [3, 'item']], [3, 'contentList']]);
                Z([3, '*this']);
                Z([3, 'handlePreviewImage']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'imgItem']]);
                Z([3, 'g2j']);
                Z([3, 'aspectFill']);
                Z([1, 306]);
                Z(z[22]);
                Z([
                    [2, '==='],
                    [
                        [2, '%'],
                        [
                            [2, '+'],
                            [[6], [[6], [[7], [3, 'item']], [3, 'contentList']], [3, 'length']],
                            [1, 1]
                        ],
                        [1, 3]
                    ],
                    [1, 0]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isLoading']]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'textImg']], [3, 'length']]
                    ]
                ]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIntroduce']],
                    [1, '暂无个人介绍'],
                    [1, '暂无帮卖必看']
                ]);
                Z([3, 'search']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_31 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_31 = true;
        var x = ['./packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_31_1();
            var ePSB = _n('r');
            _rz(z, ePSB, 'style', 0, e, s, gg);
            var oRSB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(ePSB, oRSB);
            var xSSB = _n('v');
            _rz(z, xSSB, 'class', 2, e, s, gg);
            var oTSB = _v();
            _(xSSB, oTSB);
            if (_oz(z, 3, e, s, gg)) {
                oTSB.wxVkey = 1;
            }
            var fUSB = _v();
            _(xSSB, fUSB);
            var cVSB = function (oXSB, hWSB, cYSB, gg) {
                var l1SB = _v();
                _(cYSB, l1SB);
                if (_oz(z, 6, oXSB, hWSB, gg)) {
                    l1SB.wxVkey = 1;
                } else if (_oz(z, 7, oXSB, hWSB, gg)) {
                    l1SB.wxVkey = 2;
                    var a2SB = _mz(z, 'g', ['bindtap', 8, 'data-src', 1, 'externalClass', 2, 'mode', 3, 'resizeMaxWidth', 4, 'src', 5], [], oXSB, hWSB, gg);
                    _(l1SB, a2SB);
                } else if (_oz(z, 14, oXSB, hWSB, gg)) {
                    l1SB.wxVkey = 3;
                    var t3SB = _n('v');
                    _rz(z, t3SB, 'class', 15, oXSB, hWSB, gg);
                    var b5SB = _v();
                    _(t3SB, b5SB);
                    var o6SB = function (o8SB, x7SB, f9SB, gg) {
                        var hATB = _mz(z, 'g', ['bindtap', 20, 'data-index', 1, 'data-src', 2, 'externalClass', 3, 'mode', 4, 'resizeWidth', 5, 'src', 6], [], o8SB, x7SB, gg);
                        _(f9SB, hATB);
                        return f9SB;
                    };
                    b5SB.wxXCkey = 4;
                    _2z(z, 18, o6SB, oXSB, hWSB, gg, b5SB, 'imgItem', 'imgIndex', '*this');
                    var e4SB = _v();
                    _(t3SB, e4SB);
                    if (_oz(z, 27, oXSB, hWSB, gg)) {
                        e4SB.wxVkey = 1;
                    }
                    e4SB.wxXCkey = 1;
                    _(l1SB, t3SB);
                }
                l1SB.wxXCkey = 1;
                l1SB.wxXCkey = 3;
                l1SB.wxXCkey = 3;
                return cYSB;
            };
            fUSB.wxXCkey = 4;
            _2z(z, 4, cVSB, e, s, gg, fUSB, 'item', 'index', 'index');
            oTSB.wxXCkey = 1;
            _(ePSB, xSSB);
            var bQSB = _v();
            _(ePSB, bQSB);
            if (_oz(z, 28, e, s, gg)) {
                bQSB.wxVkey = 1;
                var oBTB = _mz(z, 'bw', ['hintText', 29, 'type', 1], [], e, s, gg);
                _(bQSB, oBTB);
            }
            bQSB.wxXCkey = 1;
            bQSB.wxXCkey = 3;
            _(r, ePSB);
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx14_XC_31';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root);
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
    $gwx14_XC_31();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxml'] = [
        $gwx14_XC_31,
        './packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxml'
    ];
} else {
    __wxAppCode__['packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxml'] = $gwx14_XC_31(
        './packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.wxml'
    );
}
__wxRoute = 'packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.js';
define(
    'packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var e = require('../../../c');
        var r = require('../../$/a5');
        var t = require('../../$/gx');
        var i = require('../../c');
        (0, r.p)({
            pageProperties: i.y,
            data: {
                IntroMediaType: t.I,
                isIntroduce: false,
                nickname: '',
                textImg: [],
                isLoading: true
            },
            onLoad() {
                var { is_introduce: e, ticket: r } = this.$query;
                this.setData({
                    isIntroduce: !!e
                });
                this.queryHelpSellCircleIntro(r);
            },
            queryHelpSellCircleIntro: (0, e._)(function (r) {
                var that = this;
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/rec_owner_group/query_hsell_circle_intro',
                            method: 'POST',
                            $c: true,
                            $s: true,
                            data: {
                                ticket: r
                            }
                        })
                        .catch(e.e),
                    function (e) {
                        var { result: r } = e || {};
                        var { helpSellCircleIntroVolist: i = [], nickname: a = '' } = r;
                        var { isIntroduce: n } = that;
                        var c = n ? 4 : 5;
                        var { textImg: s } = i.filter((e) => e.scene === c)[0] || {};
                        that.setData({
                            nickname: a,
                            textImg: s,
                            isLoading: false
                        });
                    }
                );
            }),
            handlePreviewPoster(r) {
                var { src: t } = (0, e.g)(r);
                var i = (0, e.$)(t);
                e.w.previewImage({
                    current: i,
                    urls: [i]
                });
            },
            handlePreviewImage(r) {
                var { textImg: t } = this;
                var { src: i, index: a } = (0, e.g)(r);
                e.w.previewImage({
                    current: (0, e.$)(i),
                    urls: t[a].contentList.map(e.$)
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.js'
    }
);
require('./packageToC/pages/helpSellRelationIntroduceToC/helpSellRelationIntroduceToC.js');
