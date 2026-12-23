$gwx5_XC_18 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx5_XC_18 || [];
        function gz$gwx5_XC_18_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'src']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1);
            return __WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx5_XC_18 = z;
        __WXML_GLOBAL__.ops_init.$gwx5_XC_18 = true;
        var x = ['./pages/web/web.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx5_XC_18_1();
            var fGZB = _n('r');
            _rz(z, fGZB, 'style', 0, e, s, gg);
            var cHZB = _v();
            _(fGZB, cHZB);
            if (_oz(z, 1, e, s, gg)) {
                cHZB.wxVkey = 1;
            }
            cHZB.wxXCkey = 1;
            _(r, fGZB);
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
                g = '$gwx5_XC_18';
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
    $gwx5_XC_18();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['pages/web/web.wxml'] = [$gwx5_XC_18, './pages/web/web.wxml'];
} else {
    __wxAppCode__['pages/web/web.wxml'] = $gwx5_XC_18('./pages/web/web.wxml');
}
__wxRoute = 'pages/web/web';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'pages/web/web.js';
define(
    'pages/web/web.js',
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

        var e = require('../../@babel/runtime/w');
        var t = require('../../@babel/runtime/y');
        var r = require('../../c');
        require('../../n/bh/a');
        var s = require('../$/a5');
        var a = ['src'];
        var i = ['ktt_supply_chain_recommend', 'ktt_point_manage'];
        (0, s.p)({
            pageProperties: {
                page_sn: '',
                page_name: ''
            },
            mixins: [r.hf],
            withTicket: true,
            data: {
                src: ''
            },
            shareUrl: '',
            onLoad(s) {
                (0, r.g2)();
                this.query = s;
                var i;
                var { src: h } = s;
                var _ = t(s, a);
                this.query.xcx_version = r.aI.version;
                if (/^https?:\/\/mp\.weixin\.qq\.com/.test(h)) {
                    i = h;
                    this.setData({
                        src: i
                    });
                } else {
                    var { refer_page_sn: n = '', refer_page_name: l = '', refer_page_id: g = '' } = _;
                    this.$nextPageRefer = {
                        refer_page_sn: n,
                        refer_page_name: l,
                        refer_page_id: g
                    };
                    i = (0, r.kh)({
                        url: h,
                        params: e(
                            e({}, _),
                            {},
                            {
                                xcx_version: r.aI.version
                            }
                        )
                    });
                }
                if (this.query.set_share) {
                    this.setShare(i);
                } else {
                    this.checkShare(i);
                }
                var o = /^https?:\/\//.test(i);
                this.setData({
                    src: (0, r.g_)(o ? i : (0, r.c6)() + '/' + i)
                });
            },
            handleWebViewError(e) {
                this.$error({
                    e: e,
                    msg: 'web-view load error'
                });
            },
            setShare(t) {
                (0, r.g4)();
                var { share_title: s, share_img: a, share_src: i } = this.query;
                this.shareinfo = {
                    title: s || '',
                    imageUrl: a || '',
                    path: r.L.web,
                    params: e(
                        e(e({}, this.k()), this.query),
                        {},
                        {
                            src: i || t,
                            scene_user_no: ''
                        }
                    )
                };
                this.hasSetShare = true;
            },
            checkShare(e) {
                var t = (0, r.bB)(e);
                'ktt_learning_center' === t.ktt_alias
                    ? ((0, r.g4)(), (this.shareTitle = '团团课堂精选教学，当团长更省心'), (this.shareImg = (0, r.u)('wx/bfaa')))
                    : 'ktt_chain_create_guide' === t.ktt_alias
                    ? ((0, r.g4)(), (this.shareTitle = '一看就懂的开团攻略，点击领取👇🏻👇🏻👇🏻'), (this.shareImg = (0, r.u)('wx/0df9')))
                    : 'ktt_help_sell' === t.ktt_alias
                    ? ((0, r.g4)(), (this.shareTitle = '一看就懂的帮卖攻略，点击领取👇🏻👇🏻👇🏻'), (this.shareImg = (0, r.u)('wx/060b')))
                    : 'ktt_express_teach' === t.ktt_alias
                    ? ((0, r.g4)(), (this.shareTitle = '一看就懂的物流方式讲解，点击领取👇🏻👇🏻👇🏻'), (this.shareImg = (0, r.u)('wx/7bd9')))
                    : 'ktt_sign_activity_guide' === t.ktt_alias
                    ? ((0, r.g4)(), (this.shareTitle = '快速统计，高效收单。一看即懂的报名团购讲解~'), (this.shareImg = (0, r.u)('wx/e84c')))
                    : 'ktt_red_packet_promote' === t.ktt_alias
                    ? ((0, r.g4)(), (this.shareTitle = '超好用的红包功能，快速吸粉、订单翻倍！'), (this.shareImg = (0, r.u)('wx/8a4f')))
                    : 'ktt_input_coupon_guide' === t.ktt_alias
                    ? ((0, r.g4)(), (this.shareTitle = '微信聊天中一键发团、发券，快团团输入法重磅来袭！'), (this.shareImg = (0, r.u)('wx/63c8')))
                    : 'ktt_congress_captain_course_detail' === t.ktt_alias && 1 == +t.type
                    ? ((0, r.g4)(), (this.shareTitle = '新手团长必修课程，从入门到进阶，玩转快团团赚取海量佣金'), (this.shareImg = (0, r.u)('wx/49e2')))
                    : i.indexOf(t.ktt_alias) > -1 && (0, r.g4)();
            },
            onShareAppMessage(t) {
                var { webViewUrl: s } = t;
                var a =
                    this.hasSetShare && this.shareinfo
                        ? this.shareinfo
                        : {
                              title: this.shareTitle,
                              imageUrl: this.shareImg,
                              path: r.L.web,
                              params: e(
                                  e({}, this.k()),
                                  {},
                                  {
                                      src: this.shareUrl || s
                                  }
                              )
                          };
                return r.gk.call(
                    this,
                    {},
                    {
                        shareinfo: a
                    }
                );
            },
            handleMessage(t) {
                var s = (0, r.k)(t, 'detail.data') || [];
                var a = s.find((e) => 'share' === e.message_type);
                try {
                    var i = s
                        .filter(function (e) {
                            if (void 0 === e) {
                                e = {};
                            }
                            return 'latest' === e.message_order;
                        })
                        .reverse()
                        .find((e) => 'share' === e.message_type);
                    if (i) {
                        a = i;
                    }
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                    this.$error({
                        msg: 'message_order error',
                        e: t
                    });
                }
                if (a && a.share_info) {
                    var { title: h, thumbnail: _, scene: n, url: l } = a.share_info;
                    this.shareTitle = h;
                    this.shareImg = _;
                    this.shareUrl = l;
                    if (n && 85 === n) {
                        var { isOn: g } = a.share_info;
                        g
                            ? ((this.hasSetShare = true),
                              (this.shareinfo = {
                                  title: h || '团长喊你兑换超值奖品，积分兑好物好券享不停',
                                  imageUrl: _ || (0, r.u)('wx/815d'),
                                  path: r.L.web,
                                  params: e(
                                      e(e({}, this.k()), this.query),
                                      {},
                                      {
                                          src: 'wdrpplbr.html',
                                          ktt_alias: 'ktt_point_mall',
                                          owner_user_no: this.$getCurrentProxyUserNo() || (0, r.ae)(),
                                          scene_user_no: ''
                                      }
                                  )
                              }))
                            : (0, r.g2)();
                    }
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'pages/web/web.js'
    }
);
require('./pages/web/web.js');
