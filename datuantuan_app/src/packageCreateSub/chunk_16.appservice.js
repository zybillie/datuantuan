$gwx11_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_8 || [];
        function gz$gwx11_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, '素材场景标签介绍']);
                Z([3, 'bk6']);
                Z([3, 'index']);
                Z([3, 'item']);
                Z([[7], [3, 'sceneTagList']]);
                Z([3, 'aiy']);
                Z([
                    [2, '==='],
                    [[7], [3, 'index']],
                    [1, 0]
                ]);
                Z([3, 'ch3']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([1, 0]);
                Z([[6], [[7], [3, 'item']], [3, 'momentsResourceList']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_8 = true;
        var x = ['./packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_8_1();
            var oFF = _n('r');
            _rz(z, oFF, 'style', 0, e, s, gg);
            var fGF = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(oFF, fGF);
            var cHF = _n('v');
            _rz(z, cHF, 'class', 3, e, s, gg);
            var hIF = _v();
            _(cHF, hIF);
            var oJF = function (oLF, cKF, lMF, gg) {
                var tOF = _n('v');
                _rz(z, tOF, 'class', 7, oLF, cKF, gg);
                var ePF = _v();
                _(tOF, ePF);
                if (_oz(z, 8, oLF, cKF, gg)) {
                    ePF.wxVkey = 1;
                }
                var bQF = _n('v');
                _rz(z, bQF, 'class', 9, oLF, cKF, gg);
                var oRF = _mz(z, 'j', ['externalClass', 10, 'src', 1], [], oLF, cKF, gg);
                _(bQF, oRF);
                var xSF = _mz(z, 'nd', ['showSelect', -1, 'index', 12, 'momentsResourceList', 1], [], oLF, cKF, gg);
                _(bQF, xSF);
                _(tOF, bQF);
                ePF.wxXCkey = 1;
                _(lMF, tOF);
                return lMF;
            };
            hIF.wxXCkey = 4;
            _2z(z, 6, oJF, e, s, gg, hIF, 'item', 'index', '');
            var oTF = _n('t');
            _(cHF, oTF);
            var fUF = _n('t');
            _(cHF, fUF);
            _(oFF, cHF);
            var cVF = _n('an');
            _rz(z, cVF, 'id', 14, e, s, gg);
            _(oFF, cVF);
            _(r, oFF);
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
                g = '$gwx11_XC_8';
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
    $gwx11_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxml'] = [$gwx11_XC_8, './packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxml'];
} else {
    __wxAppCode__['packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxml'] = $gwx11_XC_8('./packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.wxml');
}
__wxRoute = 'packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.js';
define(
    'packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.js',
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

        var e;
        var t;
        var p = require('../../../c');
        var a = require('../../$/a5');
        var r = require('../../c');
        var u = require('../../$/at');
        var o = [
            {
                avatar: (0, p.u)('wx/7f61'),
                name: '团团',
                content: '苹果种草',
                momentsResourceList: [
                    {
                        type: 0,
                        url: (0, p.u)('wx/ce47.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/78e5.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/8a72.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/c1a6.jpeg')
                    }
                ],
                sceneTag: '种草',
                sceneTagDesc: '通过种草类素材向顾客介绍商品，传递商品价值，吸引用户。发布商品图片、视频、功能、用法、效果等内容，让用户种草商品。'
            },
            {
                avatar: (0, p.u)('wx/7f61'),
                name: '团团',
                content: '苹果实拍',
                momentsResourceList: [
                    {
                        type: 0,
                        url: (0, p.u)('wx/ea7e.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/bb47.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/bffd.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/e955.jpeg')
                    }
                ],
                sceneTag: '实拍',
                sceneTagDesc: '商品实拍图可有效提升下单量。提供商品实拍图片、素材，通过真实的商品图片，向顾客展示真实商品及细节。'
            },
            {
                avatar: (0, p.u)('wx/7f61'),
                name: '团团',
                content: '超多好评晒单，顾客多次购买',
                momentsResourceList: [
                    {
                        type: 0,
                        url: (0, p.u)('wx/1f79.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/3ee3.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/9f45.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/7979.jpeg')
                    }
                ],
                sceneTag: '晒单',
                sceneTagDesc: '顾客晒单可显著提高下单数，分享顾客的好评和晒图到社群、朋友圈，带动其他顾客下单购买。'
            },
            {
                avatar: (0, p.u)('wx/7f61'),
                name: '团团',
                content: '各种比价截图，凸显价格优势',
                momentsResourceList: [
                    {
                        type: 0,
                        url: (0, p.u)('wx/1f79.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/3ee3.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/9f45.jpeg')
                    },
                    {
                        type: 0,
                        url: (0, p.u)('wx/7979.jpeg')
                    }
                ],
                sceneTag: '比价',
                sceneTagDesc: '各电商平台的比价截图，可以凸显团购的价格优势和性价比，有效促进用户下单。'
            }
        ];
        (t = e || (e = {})).KNOWN = '我知道了';
        t.SETTING = '去设置';
        (0, a.p)({
            data: {
                sceneTagList: o,
                momentsList: [
                    {
                        type: 0,
                        url: 'https://promotion.pddpic.com/promo/ktt/wx/a652.jpeg'
                    },
                    {
                        type: 0,
                        url: 'https://promotion.pddpic.com/promo/ktt/wx/2a5b.jpeg'
                    },
                    {
                        type: 0,
                        url: 'https://promotion.pddpic.com/promo/ktt/wx/e227.jpeg'
                    },
                    {
                        type: 0,
                        url: 'https://promotion.pddpic.com/promo/ktt/wx/0b2a.jpeg'
                    }
                ],
                bottomText: e.KNOWN
            },
            pageProperties: r.n,
            handleBack() {
                (0, p.dy)();
            },
            handleConfirm() {
                var { activityNo: t } = this.$query;
                switch (this.bottomText) {
                    case e.KNOWN:
                        (0, p.dy)();
                        break;
                    case e.SETTING:
                        this.$click({
                            page_el_sn: u.t.xcSceneTagIntroduceGoSettingBtn
                        });
                        (0, p.O)({
                            url: p.L.xcSceneTagSetting,
                            params: {
                                activityNo: t
                            }
                        });
                }
            },
            onLoad() {
                var { go_setting: t } = this.$query;
                if (t) {
                    this.setData({
                        bottomText: e.SETTING
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.js'
    }
);
require('./packageCreateSub/pages/xcSceneTagIntroduce/xcSceneTagIntroduce.js');
