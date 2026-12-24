$gwx4_XC_2 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_2 || [];
        function gz$gwx4_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([3, 'act']);
                Z([[7], [3, 'isExperSuccess']]);
                Z(z[2]);
                Z([3, 'lM']);
                Z([3, 'bl5']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/fd8e.png.slim.png']);
                Z([3, 'mv']);
                Z([
                    [2, '||'],
                    [
                        [2, '==='],
                        [[7], [3, 'displayType']],
                        [[6], [[7], [3, 'SHARE_DISPLAY_TYPE']], [3, 'PER_IMAGE']]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'displayType']],
                        [[6], [[7], [3, 'SHARE_DISPLAY_TYPE']], [3, 'MUL_IMAGE']]
                    ]
                ]);
                Z([3, 'bl-']);
                Z([
                    [2, '==='],
                    [[7], [3, 'displayType']],
                    [[6], [[7], [3, 'SHARE_DISPLAY_TYPE']], [3, 'PER_IMAGE']]
                ]);
                Z([3, 'e_']);
                Z([1, false]);
                Z([3, 'aspectFill']);
                Z([1, 498]);
                Z([[6], [[7], [3, 'imageList']], [1, 0]]);
                Z([[7], [3, 'imageList']]);
                Z([3, 'index']);
                Z([3, 'bmf']);
                Z([3, 'bmg']);
                Z(z[12]);
                Z(z[13]);
                Z([1, 255]);
                Z([[7], [3, 'item']]);
                Z([3, 'dd']);
                Z(z[15]);
                Z(z[11]);
                Z(z[12]);
                Z([3, 'aspectFit']);
                Z([1, 195]);
                Z(z[15]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'shareGoodsInfo']], [3, 'minYuan']],
                    [[6], [[7], [3, 'shareGoodsInfo']], [3, 'maxYuan']]
                ]);
                Z([3, 'lK']);
                Z([3, 'btn']);
                Z([[6], [[7], [3, 'SHARE_POSITION']], [3, 'CREATE_ACTIVITY_SUCCESS']]);
                Z([3, 'share']);
                Z([
                    [2, '>'],
                    [[7], [3, 'maxActivitySubsidyAmount']],
                    [1, 0]
                ]);
                Z([[7], [3, 'showTransMomentsRemind']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_2 = true;
        var x = ['./activityAsy/a/8/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_2_1();
            var lCB = _mz(z, 'c', ['bind:close', 0, 'closeType', 1, 'showClose', 1], [], e, s, gg);
            var aDB = _v();
            _(lCB, aDB);
            if (_oz(z, 3, e, s, gg)) {
                aDB.wxVkey = 1;
                var tEB = _mz(z, 'g', ['bindtap', 4, 'externalClass', 1, 'src', 2], [], e, s, gg);
                _(aDB, tEB);
            } else {
                aDB.wxVkey = 2;
                var eFB = _n('v');
                _rz(z, eFB, 'class', 7, e, s, gg);
                var bGB = _v();
                _(eFB, bGB);
                if (_oz(z, 8, e, s, gg)) {
                    bGB.wxVkey = 1;
                    var xIB = _n('v');
                    _rz(z, xIB, 'class', 9, e, s, gg);
                    var oJB = _v();
                    _(xIB, oJB);
                    if (_oz(z, 10, e, s, gg)) {
                        oJB.wxVkey = 1;
                        var fKB = _mz(z, 'g', ['externalClass', 11, 'lazyLoad', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], e, s, gg);
                        _(oJB, fKB);
                    } else {
                        oJB.wxVkey = 2;
                        var cLB = _v();
                        _(oJB, cLB);
                        var hMB = function (cOB, oNB, oPB, gg) {
                            var aRB = _mz(z, 'g', ['class', 18, 'externalClass', 1, 'lazyLoad', 2, 'mode', 3, 'resizeWidth', 4, 'src', 5], [], cOB, oNB, gg);
                            _(oPB, aRB);
                            return oPB;
                        };
                        cLB.wxXCkey = 4;
                        _2z(z, 16, hMB, e, s, gg, cLB, 'item', 'index', 'index');
                    }
                    oJB.wxXCkey = 1;
                    oJB.wxXCkey = 3;
                    oJB.wxXCkey = 3;
                    _(bGB, xIB);
                } else {
                    bGB.wxVkey = 2;
                    var tSB = _n('v');
                    _rz(z, tSB, 'class', 24, e, s, gg);
                    var eTB = _v();
                    _(tSB, eTB);
                    if (_oz(z, 25, e, s, gg)) {
                        eTB.wxVkey = 1;
                        var oVB = _mz(z, 'g', ['externalClass', 26, 'lazyLoad', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], e, s, gg);
                        _(eTB, oVB);
                    }
                    var bUB = _v();
                    _(tSB, bUB);
                    if (_oz(z, 31, e, s, gg)) {
                        bUB.wxVkey = 1;
                    }
                    eTB.wxXCkey = 1;
                    eTB.wxXCkey = 3;
                    bUB.wxXCkey = 1;
                    _(bGB, tSB);
                }
                var xWB = _mz(z, 'button', ['bindtap', 32, 'class', 1, 'data-share-position', 2, 'openType', 3], [], e, s, gg);
                var oXB = _v();
                _(xWB, oXB);
                if (_oz(z, 36, e, s, gg)) {
                    oXB.wxVkey = 1;
                }
                oXB.wxXCkey = 1;
                _(eFB, xWB);
                var oHB = _v();
                _(eFB, oHB);
                if (_oz(z, 37, e, s, gg)) {
                    oHB.wxVkey = 1;
                }
                bGB.wxXCkey = 1;
                bGB.wxXCkey = 3;
                bGB.wxXCkey = 3;
                oHB.wxXCkey = 1;
                _(aDB, eFB);
            }
            aDB.wxXCkey = 1;
            aDB.wxXCkey = 3;
            aDB.wxXCkey = 3;
            _(r, lCB);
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
                g = '$gwx4_XC_2';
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
    $gwx4_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/8/a.wxml'] = [$gwx4_XC_2, './activityAsy/a/8/a.wxml'];
} else {
    __wxAppCode__['activityAsy/a/8/a.wxml'] = $gwx4_XC_2('./activityAsy/a/8/a.wxml');
}
__wxRoute = 'activityAsy/a/8/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/8/a.js';
define(
    'activityAsy/a/8/a.js',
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
        var i = require('../../$/h3');
        var t = {
            DEFAULT: 0,
            NO_IMAGE: 1,
            MUL_IMAGE: 2,
            PER_IMAGE: 3
        };
        (0, e.p)({
            p: {
                activityNo: [0, ''],
                subActivityType: [1, 0],
                shareGoodsInfo: [
                    3,
                    {},
                    function (e) {
                        this.formatGoodsInfo(e);
                    }
                ],
                maxActivitySubsidyAmount: [0, ''],
                isReOpen: [0, ''],
                showTransMomentsRemind: [2, false],
                menuShareInfo: [3, {}],
                isExperSuccess: [2, false],
                waitCopyMaterialNum: [1, 0]
            },
            d: {
                SHARE_DISPLAY_TYPE: t,
                SUB_ACTIVITY_TYPE: e.S,
                SHARE_POSITION: i.S,
                displayType: t.DEFAULT,
                imageList: [],
                copyMaterialNum: 0
            },
            attached() {
                var { shareGoodsInfo: i, showTransMomentsRemind: t } = this;
                (0, e.aq)({
                    page_el_sn: i.isModify ? e.a1.modifySuccssDialogEle : e.a1.createSuccssDialogEle,
                    extParams: {
                        activity_type: 1,
                        redpacket_id: 0
                    }
                });
                if (t) {
                    this.$impr({
                        page_el_sn: e.a1.transMomentsLink
                    });
                }
            },
            m: {
                formatGoodsInfo(i) {
                    var a = t.DEFAULT;
                    var s = [];
                    i.goodsList.length > 5 || i.imageList.length > 5
                        ? ((s = i.imageList.length > 5 ? i.imageList : i.goodsList), (a = t.MUL_IMAGE))
                        : i.imageList.length || i.goodsList.length
                        ? ((s = i.imageList.length ? i.imageList : i.goodsList), (a = t.PER_IMAGE))
                        : ((a = t.NO_IMAGE), (s = e.ar));
                    this.s({
                        displayType: a,
                        imageList: s.slice(0, 6)
                    });
                },
                lK() {
                    var { shareGoodsInfo: i } = this;
                    var t = {
                        activity_no: this.activityNo,
                        activity_type: 1
                    };
                    i.isModify || (t.redpacket_id = 0);
                    (0, e.y)({
                        page_el_sn: i.isModify ? e.a1.modifySuccssDialogShareEle : e.a1.createSuccssDialogShareEle,
                        extParams: t
                    });
                },
                closeDialog() {
                    this.t('close');
                },
                lL() {
                    this.$click({
                        page_el_sn: e.a1.transMomentsLink
                    });
                    this.t('showShareMoments');
                },
                lM() {
                    this.closeDialog();
                    (0, e.O)({
                        url: e.L.newcomerStrategyNewVersion
                    });
                },
                lN() {
                    var i;
                    var t;
                    null === (i = this.$currentPage) || void 0 === i || i.$eventChannel.cancel(363);
                    null === (t = this.$currentPage) ||
                        void 0 === t ||
                        t.$eventChannel.once(363, (e) => {
                            var { num: i } = e;
                            this.s({
                                copyMaterialNum: i
                            });
                        });
                    (0, e.O)({
                        url: e.L.postList,
                        params: {
                            collection_activity_no: this.activityNo,
                            tab_key: 'material',
                            from: 'helpSellCopy'
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/8/a.js'
    }
);
require('./activityAsy/a/8/a.js');
