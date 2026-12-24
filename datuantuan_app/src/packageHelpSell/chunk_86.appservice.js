$gwx19_XC_85 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_85 || [];
        function gz$gwx19_XC_85_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_85_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_85_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_85_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleCustomBack']);
                Z([3, '该团服务评价']);
                Z([3, 'ciu vz']);
                Z([3, 'left']);
                Z([[7], [3, 'supplyAvatar']]);
                Z([3, 'e1-']);
                Z([3, 'handleTapTotalStar']);
                Z([3, 'total']);
                Z([[6], [[7], [3, 'levelMap']], [3, 'total']]);
                Z([3, 'wx/87bb.png']);
                Z([3, 'abm']);
                Z([1, false]);
                Z([3, 'ciu ah-']);
                Z([3, 'handleAddImage']);
                Z([3, 'handleDeleteImage']);
                Z([3, 'handleImageChange']);
                Z([3, 'handleDetailLevelChange']);
                Z([3, 'handleTextChange']);
                Z([[7], [3, 'imageList']]);
                Z([[7], [3, 'inputText']]);
                Z([[7], [3, 'levelMap']]);
                Z([[7], [3, 'trackingData']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'dx']);
                Z([3, 'isAnonymous']);
                Z([[7], [3, 'isAnonymous']]);
                Z([3, '162']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_85_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_85_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_85 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_85 = true;
        var x = ['./packageHelpSell/pages/supplyComments/supplyComments.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_85_1();
            var eLHC = _n('r');
            _rz(z, eLHC, 'style', 0, e, s, gg);
            var bMHC = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(eLHC, bMHC);
            var oNHC = _n('v');
            _rz(z, oNHC, 'class', 3, e, s, gg);
            var xOHC = _mz(z, 'j', ['externalClass', 4, 'src', 1], [], e, s, gg);
            _(oNHC, xOHC);
            var oPHC = _n('v');
            _rz(z, oPHC, 'class', 6, e, s, gg);
            var fQHC = _mz(z, 'ef', ['bind:onValueChange', 7, 'data-key', 1, 'value', 2], [], e, s, gg);
            _(oPHC, fQHC);
            var cRHC = _mz(z, 'a', ['src', 10, 'vClass', 1, 'webp', 2], [], e, s, gg);
            _(oPHC, cRHC);
            _(oNHC, oPHC);
            _(eLHC, oNHC);
            var hSHC = _n('v');
            _rz(z, hSHC, 'class', 13, e, s, gg);
            var oTHC = _mz(
                z,
                'ns',
                [
                    'bind:onAddImage',
                    14,
                    'bind:onDeleteImage',
                    1,
                    'bind:onImageChange',
                    2,
                    'bind:onLevelChange',
                    3,
                    'bind:onTextChange',
                    4,
                    'imageList',
                    5,
                    'inputText',
                    6,
                    'levelMap',
                    7,
                    'trackingData',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(hSHC, oTHC);
            var cUHC = _mz(z, 'v', ['bind:tap', 23, 'class', 1, 'data-path', 2], [], e, s, gg);
            var oVHC = _n('m');
            _rz(z, oVHC, 'select', 26, e, s, gg);
            _(cUHC, oVHC);
            _(hSHC, cUHC);
            _(eLHC, hSHC);
            var lWHC = _n('t');
            _rz(z, lWHC, 'deltaHeight', 27, e, s, gg);
            _(eLHC, lWHC);
            var aXHC = _n('t');
            _(eLHC, aXHC);
            var tYHC = _n('an');
            _rz(z, tYHC, 'id', 28, e, s, gg);
            _(eLHC, tYHC);
            _(r, eLHC);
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
                g = '$gwx19_XC_85';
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
    $gwx19_XC_85();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/supplyComments/supplyComments.wxml'] = [$gwx19_XC_85, './packageHelpSell/pages/supplyComments/supplyComments.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/supplyComments/supplyComments.wxml'] = $gwx19_XC_85('./packageHelpSell/pages/supplyComments/supplyComments.wxml');
}
__wxRoute = 'packageHelpSell/pages/supplyComments/supplyComments';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/supplyComments/supplyComments.js';
define(
    'packageHelpSell/pages/supplyComments/supplyComments.js',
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

        var t = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var i = require('../../$/a5');
        var n = require('../../c');
        require('../../../n/bh/a');
        var a = {
            submitBtnEle: 5070174,
            detailStarEle: 5070169,
            totalStarEle: 5070168,
            uploadMediaEle: 5070172,
            inputEle: 5070171
        };
        (0, i.p)({
            pageProperties: n.bT,
            mixins: [n.bU, e.hV],
            data: {
                supplyAvatar: '',
                supplyUserName: '',
                scoreNum: 0,
                trackingData: a,
                isAnonymous: true
            },
            onSignIn() {
                this.initBaseInfo();
                this.getSupplyInfo();
                var { total_lvevl: t } = this.$query;
                if ((t = parseInt(t))) {
                    this.setTotalLevel(t);
                }
                this.getCommentsDetail();
            },
            initBaseInfo() {
                var { user_no: t, collection_activity_no: e, supply_activity_id: i } = this.$query;
                Object.assign(this, {
                    supplyUserNo: t,
                    collectionActivityNo: e,
                    supplyActivityId: i
                });
            },
            getSupplyInfo() {
                this.getBaseInfo();
                this.getCount();
            },
            getBaseInfo: (0, e._)(function () {
                var that = this;
                return (0, e.G)(
                    (0, e.o)(function () {
                        return (0, e.f)(
                            (0, n.bV)({
                                data: {
                                    userNo: that.supplyUserNo
                                }
                            }),
                            function (e) {
                                var { avatar: i, nickname: n } = e;
                                that.setData({
                                    supplyAvatar: i,
                                    supplyUserName: n
                                });
                            }
                        );
                    }, e.q)
                );
            }),
            getCount: (0, e._)(function () {
                var that = this;
                return (0, e.G)(
                    (0, e.o)(function () {
                        return (0, e.f)(
                            that.$baseRequest(
                                t(
                                    t({}, n.bR),
                                    {},
                                    {
                                        data: {
                                            activity_no: that.collectionActivityNo,
                                            supplier_activity_no: that.supplyActivityId,
                                            supplier_uin: that.supplyUserNo
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                var { scoreNum: n } = (0, e.k)(t, 'result');
                                that.setData({
                                    scoreNum: n
                                });
                            }
                        );
                    }, e.q)
                );
            }),
            getCommentsDetail: (0, e._)(function () {
                var that = this;
                return (0, e.G)(
                    (0, e.o)(
                        function () {
                            (0, e.i)();
                            return (0, e.f)(
                                that.$baseRequest(
                                    t(
                                        t({}, n.bS),
                                        {},
                                        {
                                            data: {
                                                activity_no: that.collectionActivityNo,
                                                supplier_activity_no: that.supplyActivityId
                                            }
                                        }
                                    )
                                ),
                                function (n) {
                                    (0, e.j)();
                                    var { result: a } = n;
                                    if (a && a.contentNo) {
                                        that.$infoByBatch({
                                            msg: 'supplyCommentsRedirect',
                                            data: t(
                                                t({}, that.$query),
                                                {},
                                                {
                                                    commentNo: a.contentNo
                                                }
                                            )
                                        });
                                        (0, e.dz)({
                                            url: e.L.supplyCommentFeeds,
                                            params: {
                                                user_no: that.supplyUserNo,
                                                collection_activity_no: that.collectionActivityNo,
                                                supply_activity_id: that.supplyActivityId
                                            }
                                        });
                                    } else {
                                        that.cJ().then((t) =>
                                            that.setData({
                                                isAnonymous: t
                                            })
                                        );
                                    }
                                }
                            );
                        },
                        function (t) {
                            (0, e.j)();
                            (0, e.h)({
                                title: t.errorMsg
                            });
                        }
                    )
                );
            }),
            handleTapTotalStar(t) {
                this.$click({
                    page_el_sn: a.totalStarEle
                });
                this.handleTotalLevelChange(t);
            },
            handleSubmit: (0, e._)(function () {
                var that = this;
                that.$click({
                    page_el_sn: a.submitBtnEle
                });
                if (that.checkCanSubmit()) {
                    var { inputText: o, imageList: s, levelMap: r, isAnonymous: l } = that;
                    var { total: u, quality: c, speed: p, afterSale: y } = r;
                    (0, e.i)();
                    return (0, e.G)(
                        (0, e.o)(
                            function () {
                                return (0, e.f)(
                                    that.$baseRequest(
                                        t(
                                            t({}, n.bW),
                                            {},
                                            {
                                                data: {
                                                    score_act_no: that.collectionActivityNo,
                                                    supplier_act_no: that.supplyActivityId,
                                                    supplier_act_uin: that.supplyUserNo,
                                                    score_text: o,
                                                    score_url: s.map((t) => t.url),
                                                    total_score: u,
                                                    after_sale_score: y,
                                                    logistics_score: p,
                                                    qua_score: c,
                                                    is_anonymous: +l || 0
                                                }
                                            }
                                        )
                                    ),
                                    function () {
                                        that.cK(l);
                                        (0, e.j)();
                                        return (0, e.f)(
                                            (0, e.aj)({
                                                title: '评价成功'
                                            }),
                                            function () {
                                                (0, e.dz)({
                                                    url: e.L.supplyCommentFeeds,
                                                    params: {
                                                        user_no: that.supplyUserNo,
                                                        collection_activity_no: that.collectionActivityNo,
                                                        supply_activity_id: that.supplyActivityId
                                                    }
                                                });
                                            }
                                        );
                                    }
                                );
                            },
                            function (t) {
                                (0, e.j)();
                                (0, e.h)({
                                    title: t.errorMsg
                                });
                            }
                        )
                    );
                }
                (0, e.h)({
                    title: '请填入服务评价'
                });
            }),
            onLoadNoLogin() {
                this.handleSubmit = (0, e.bX)(this.handleSubmit, 500);
            },
            checkCanSubmit() {
                var { levelMap: t } = this;
                return Object.values(t).reduce((t, e) => t && e > 0, true);
            },
            handleCustomBack() {
                this.$showModal({
                    title: '确认放弃评价吗？',
                    content: '你的评价对供货团长很重要哦~',
                    cancelText: '确认放弃',
                    confirmText: '再想想'
                }).then((t) => t.cancel && (0, e.dy)());
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/supplyComments/supplyComments.js'
    }
);
require('./packageHelpSell/pages/supplyComments/supplyComments.js');
