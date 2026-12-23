$gwx14_XC_28 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_28 || [];
        function gz$gwx14_XC_28_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_28_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_28_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_28_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isPersonal']],
                    [1, '个人店铺声明'],
                    [1, '资质证件']
                ]);
                Z([3, 'dov']);
                Z([[7], [3, 'certifiedType']]);
                Z([[7], [3, 'isPersonal']]);
                Z([3, '10343932']);
                Z([[6], [[7], [3, 'exemptDescList']], [3, 'length']]);
                Z([3, 'g1w']);
                Z([3, 'widthFix']);
                Z([3, 'https://promotion.pddpic.com/promo/ktt/wx/1f4906.png.slim.png']);
                Z([3, '10332748']);
                Z([3, 'ffc']);
                Z([3, 'Zd']);
                Z(z[7]);
                Z(z[8]);
                Z([[7], [3, 'businessLicenceImgUrl']]);
                Z([[7], [3, 'qualificationList']]);
                Z([3, 'index']);
                Z([3, 'handlePreviewImage']);
                Z([[7], [3, 'index']]);
                Z(z[7]);
                Z(z[8]);
                Z([[6], [[7], [3, 'item']], [3, 'privateQualificationImgUrl']]);
                Z(z[15]);
                Z(z[12]);
                Z(z[7]);
                Z(z[8]);
                Z(z[15]);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_28_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_28_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_28 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_28 = true;
        var x = ['./packageToC/pages/groupLicensePreview/groupLicensePreview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_28_1();
            var bMPB = _n('r');
            _rz(z, bMPB, 'style', 0, e, s, gg);
            var oNPB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bMPB, oNPB);
            var xOPB = _n('v');
            _rz(z, xOPB, 'class', 2, e, s, gg);
            var oPPB = _v();
            _(xOPB, oPPB);
            if (_oz(z, 3, e, s, gg)) {
                oPPB.wxVkey = 1;
                var fQPB = _v();
                _(oPPB, fQPB);
                if (_oz(z, 4, e, s, gg)) {
                    fQPB.wxVkey = 1;
                    var hSPB = _mz(z, 'e', ['useNew', -1, 'log', 5], [], e, s, gg);
                    _(fQPB, hSPB);
                    var cRPB = _v();
                    _(fQPB, cRPB);
                    if (_oz(z, 6, e, s, gg)) {
                        cRPB.wxVkey = 1;
                    }
                    var oTPB = _mz(z, 'g', ['externalClass', 7, 'mode', 1, 'src', 2], [], e, s, gg);
                    _(fQPB, oTPB);
                    cRPB.wxXCkey = 1;
                } else {
                    fQPB.wxVkey = 2;
                    var cUPB = _mz(z, 'e', ['useNew', -1, 'log', 10, 'observerClass', 1], [], e, s, gg);
                    _(fQPB, cUPB);
                    var oVPB = _mz(z, 'g', ['noProcessUrl', -1, 'bindtap', 12, 'externalClass', 1, 'mode', 2, 'src', 3], [], e, s, gg);
                    _(fQPB, oVPB);
                }
                fQPB.wxXCkey = 1;
                fQPB.wxXCkey = 3;
                fQPB.wxXCkey = 3;
            } else {
                oPPB.wxVkey = 2;
                var aXPB = _v();
                _(oPPB, aXPB);
                var tYPB = function (b1PB, eZPB, o2PB, gg) {
                    var o4PB = _mz(z, 'g', ['noProcessUrl', -1, 'bindtap', 18, 'data-index', 1, 'externalClass', 2, 'mode', 3, 'src', 4], [], b1PB, eZPB, gg);
                    _(o2PB, o4PB);
                    return o2PB;
                };
                aXPB.wxXCkey = 4;
                _2z(z, 16, tYPB, e, s, gg, aXPB, 'item', 'index', 'index');
                var lWPB = _v();
                _(oPPB, lWPB);
                if (_oz(z, 23, e, s, gg)) {
                    lWPB.wxVkey = 1;
                    var f5PB = _mz(z, 'g', ['noProcessUrl', -1, 'bindtap', 24, 'externalClass', 1, 'mode', 2, 'src', 3], [], e, s, gg);
                    _(lWPB, f5PB);
                }
                lWPB.wxXCkey = 1;
                lWPB.wxXCkey = 3;
            }
            var c6PB = _n('t');
            _(xOPB, c6PB);
            oPPB.wxXCkey = 1;
            oPPB.wxXCkey = 3;
            oPPB.wxXCkey = 3;
            _(bMPB, xOPB);
            _(r, bMPB);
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
                g = '$gwx14_XC_28';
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
    $gwx14_XC_28();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/groupLicensePreview/groupLicensePreview.wxml'] = [$gwx14_XC_28, './packageToC/pages/groupLicensePreview/groupLicensePreview.wxml'];
} else {
    __wxAppCode__['packageToC/pages/groupLicensePreview/groupLicensePreview.wxml'] = $gwx14_XC_28('./packageToC/pages/groupLicensePreview/groupLicensePreview.wxml');
}
__wxRoute = 'packageToC/pages/groupLicensePreview/groupLicensePreview';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/groupLicensePreview/groupLicensePreview.js';
define(
    'packageToC/pages/groupLicensePreview/groupLicensePreview.js',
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
        var i = require('../../$/a0');
        var t = require('../../c');
        (0, e.f_)({
            pageProperties: t.G,
            behaviors: [],
            initProperties: {},
            data: {
                qualificationList: [],
                nickName: '',
                businessLicenceImgUrl: '',
                businessName: '',
                isPersonal: false,
                exemptDescList: []
            },
            methods: {
                onSign() {
                    var { certified_type: e } = this.$query;
                    var i = parseFloat(e);
                    var t = 2 === i;
                    this.s({
                        certifiedType: i,
                        isPersonal: t
                    });
                    if (i) {
                        if (t) {
                            this.Za();
                        } else {
                            this.Zb();
                        }
                    } else {
                        this.Zc();
                    }
                },
                Za: (0, e._)(function () {
                    var that = this;
                    var { user_no: t } = that.$query;
                    if (t) {
                        return (0, e.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_gateway/user/certification/query_individual',
                                    $c: true,
                                    data: {
                                        owner_user_no: t
                                    }
                                })
                                .catch(e.e),
                            function (e) {
                                if (null == e ? void 0 : e.result) {
                                    var { certification: t } = e.result;
                                    var { captainName: s, captainPhone: r, businessAddress: a, exemptDescList: n } = t || {};
                                    that.s({
                                        captainName: s,
                                        captainPhone: r,
                                        businessAddress: a,
                                        exemptDescList: n
                                    });
                                }
                            }
                        );
                    }
                }),
                Zb: (0, e._)(function () {
                    var that = this;
                    var { user_no: t } = that.$query;
                    if (t) {
                        return (0, e.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_gateway/user/certification/query',
                                    $c: true,
                                    data: {
                                        owner_user_no: t
                                    }
                                })
                                .catch(e.e),
                            function (t) {
                                if (null == t ? void 0 : t.result) {
                                    var { certification: s } = t.result;
                                    var { nickName: r, businessLicenceImgUrl: a } = s || {};
                                    that.s({
                                        nickName: r
                                    });
                                    (0, e.eF)(a).then((e) => {
                                        that.s({
                                            businessLicenceImgUrl: e.tempFilePath
                                        });
                                    });
                                }
                            }
                        );
                    }
                }),
                Zc: (0, e._)(function () {
                    var that = this;
                    var { collection_activity_no: t } = that.$query;
                    if (t) {
                        return (0, e.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/group_query/query_owner_qualification',
                                    $c: true,
                                    data: {
                                        activity_no: t
                                    }
                                })
                                .catch(e.e),
                            function (t) {
                                if (null == t ? void 0 : t.result) {
                                    var { certificationInfo: s, qualificationList: r } = t.result;
                                    var { businessLicenceImgUrl: a, businessName: n } = s || {};
                                    that.s({
                                        businessName: n,
                                        qualificationList: r
                                    });
                                    (0, e.eF)(a).then((e) => {
                                        that.s({
                                            businessLicenceImgUrl: e.tempFilePath
                                        });
                                    });
                                }
                            }
                        );
                    }
                }),
                handlePreviewImage(t) {
                    var { qualificationList: s, businessLicenceImgUrl: r } = this;
                    var { index: a } = (0, e.g)(t);
                    var n = s.map((e) => e.privateQualificationImgUrl);
                    var { currentUrl: c, urlList: u } = (0, i.g)({
                        current: n[a],
                        urls: n
                    });
                    var o = r ? u.concat(r) : u;
                    e.w.previewImage({
                        current: c,
                        urls: o
                    });
                },
                Zd() {
                    var { businessLicenceImgUrl: i } = this;
                    e.w.previewImage({
                        current: i,
                        urls: [i]
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/groupLicensePreview/groupLicensePreview.js'
    }
);
require('./packageToC/pages/groupLicensePreview/groupLicensePreview.js');
