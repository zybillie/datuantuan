$gwx8_XC_90 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_90 || [];
        function gz$gwx8_XC_90_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_90_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_90_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_90_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '实名认证']);
                Z([[7], [3, 'showAuthPage']]);
                Z([3, 'cxq']);
                Z([3, 'crv']);
                Z([3, 'changeValue']);
                Z(z[5]);
                Z([3, 'name']);
                Z([[7], [3, 'name']]);
                Z([3, 'input']);
                Z([3, 'ash']);
                Z([3, '请输入境外证件姓名']);
                Z([3, 'color: #9c9c9c']);
                Z([3, 'typing']);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasMobile']]
                ]);
                Z(z[5]);
                Z(z[5]);
                Z([3, 'mobile']);
                Z([[7], [3, 'mobile']]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '请输入境外证件预留手机号']);
                Z(z[12]);
                Z(z[13]);
                Z([3, 'number']);
                Z(z[5]);
                Z(z[5]);
                Z([3, 'idNumber']);
                Z([[7], [3, 'idNumber']]);
                Z(z[9]);
                Z(z[10]);
                Z([3, '请输入证件号码']);
                Z(z[12]);
                Z(z[13]);
                Z([3, 'dp']);
                Z([3, 'cr1']);
                Z([3, 'changeIdCardValue']);
                Z([3, 'cr2']);
                Z([3, 'idCardIsLong']);
                Z([1, 1]);
                Z([[7], [3, 'idCardIsLong']]);
                Z(z[36]);
                Z(z[37]);
                Z(z[38]);
                Z([1, 0]);
                Z([
                    [2, '!'],
                    [[7], [3, 'idCardIsLong']]
                ]);
                Z(z[45]);
                Z([3, 'handleExpiredTime']);
                Z([3, 'idCardEndTime']);
                Z([[7], [3, 'idCardEndTime']]);
                Z([3, 'azh']);
                Z([3, 'e9']);
                Z([3, '证件人像面']);
                Z([3, 'handleFrontImgChange']);
                Z([3, 'pdd_ims']);
                Z([[7], [3, 'idCardFrontImgUrl']]);
                Z([1, 200]);
                Z([1, 330]);
                Z([3, '证件背面']);
                Z([3, 'handleBackImgChange']);
                Z(z[54]);
                Z([[7], [3, 'idCardBackImgUrl']]);
                Z(z[56]);
                Z(z[57]);
                Z([3, '请保证人像和证件清晰']);
                Z([3, 'handleHeldImgChange']);
                Z(z[54]);
                Z([[7], [3, 'heldIdCardImgUrl']]);
                Z(z[56]);
                Z(z[57]);
                Z([3, 'c-p']);
                Z([3, 'checkboxChange']);
                Z([[7], [3, 'kttIsAgree']]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'hideAuthSignProtocol']);
                Z([3, 'X']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_90_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_90_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_90 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_90 = true;
        var x = ['./packageCenter/pages/outAuthenticate/outAuthenticate.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_90_1();
            var bKQC = _n('r');
            _rz(z, bKQC, 'style', 0, e, s, gg);
            var oNQC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bKQC, oNQC);
            var oLQC = _v();
            _(bKQC, oLQC);
            if (_oz(z, 2, e, s, gg)) {
                oLQC.wxVkey = 1;
                var fOQC = _n('v');
                _rz(z, fOQC, 'class', 3, e, s, gg);
                var cPQC = _n('v');
                _rz(z, cPQC, 'class', 4, e, s, gg);
                var oRQC = _mz(
                    z,
                    'f3',
                    [
                        'focus',
                        -1,
                        'bindblur',
                        5,
                        'bindinput',
                        1,
                        'data-type',
                        2,
                        'initValue',
                        3,
                        'inputType',
                        4,
                        'inputareaClass',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7,
                        'switchType',
                        8
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(cPQC, oRQC);
                var hQQC = _v();
                _(cPQC, hQQC);
                if (_oz(z, 14, e, s, gg)) {
                    hQQC.wxVkey = 1;
                    var cSQC = _mz(
                        z,
                        'f3',
                        [
                            'focus',
                            -1,
                            'bindblur',
                            15,
                            'bindinput',
                            1,
                            'data-type',
                            2,
                            'initValue',
                            3,
                            'inputType',
                            4,
                            'inputareaClass',
                            5,
                            'placeholder',
                            6,
                            'placeholderStyle',
                            7,
                            'switchType',
                            8,
                            'type',
                            9
                        ],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(hQQC, cSQC);
                }
                var oTQC = _mz(
                    z,
                    'f3',
                    [
                        'focus',
                        -1,
                        'bindblur',
                        25,
                        'bindinput',
                        1,
                        'data-type',
                        2,
                        'initValue',
                        3,
                        'inputType',
                        4,
                        'inputareaClass',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7,
                        'switchType',
                        8
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(cPQC, oTQC);
                var lUQC = _n('v');
                _rz(z, lUQC, 'class', 34, e, s, gg);
                var tWQC = _n('v');
                _rz(z, tWQC, 'class', 35, e, s, gg);
                var eXQC = _mz(z, 'v', ['bindtap', 36, 'class', 1, 'data-type', 2, 'data-value', 3], [], e, s, gg);
                var bYQC = _n('m');
                _rz(z, bYQC, 'select', 40, e, s, gg);
                _(eXQC, bYQC);
                _(tWQC, eXQC);
                var oZQC = _mz(z, 'v', ['bindtap', 41, 'class', 1, 'data-type', 2, 'data-value', 3], [], e, s, gg);
                var x1QC = _n('m');
                _rz(z, x1QC, 'select', 45, e, s, gg);
                _(oZQC, x1QC);
                _(tWQC, oZQC);
                _(lUQC, tWQC);
                var aVQC = _v();
                _(lUQC, aVQC);
                if (_oz(z, 46, e, s, gg)) {
                    aVQC.wxVkey = 1;
                    var o2QC = _mz(z, 'cb', ['bind:change', 47, 'data-type', 1, 'value', 2], [], e, s, gg);
                    _(aVQC, o2QC);
                }
                aVQC.wxXCkey = 1;
                aVQC.wxXCkey = 3;
                _(cPQC, lUQC);
                hQQC.wxXCkey = 1;
                hQQC.wxXCkey = 3;
                _(fOQC, cPQC);
                var f3QC = _n('v');
                _rz(z, f3QC, 'class', 50, e, s, gg);
                var c4QC = _n('v');
                _rz(z, c4QC, 'class', 51, e, s, gg);
                var h5QC = _mz(z, 'cr', ['noProcessUrl', -1, 'addTitle', 52, 'bind:onImgChange', 1, 'bucketTag', 2, 'data', 3, 'itemHeight', 4, 'itemWidth', 5], [], e, s, gg);
                _(c4QC, h5QC);
                var o6QC = _mz(z, 'cr', ['noProcessUrl', -1, 'addTitle', 58, 'bind:onImgChange', 1, 'bucketTag', 2, 'data', 3, 'itemHeight', 4, 'itemWidth', 5], [], e, s, gg);
                _(c4QC, o6QC);
                _(f3QC, c4QC);
                var c7QC = _mz(z, 'cr', ['noProcessUrl', -1, 'addTitle', 64, 'bind:onImgChange', 1, 'bucketTag', 2, 'data', 3, 'itemHeight', 4, 'itemWidth', 5], [], e, s, gg);
                _(f3QC, c7QC);
                _(fOQC, f3QC);
                var o8QC = _n('t');
                _(fOQC, o8QC);
                var l9QC = _n('v');
                _rz(z, l9QC, 'class', 70, e, s, gg);
                var a0QC = _mz(z, 'bn', ['bind:checkboxChange', 71, 'checked', 1], [], e, s, gg);
                _(l9QC, a0QC);
                var tARC = _n('t');
                _(l9QC, tARC);
                _(fOQC, l9QC);
                _(oLQC, fOQC);
            }
            var eBRC = _n('an');
            _rz(z, eBRC, 'id', 73, e, s, gg);
            _(bKQC, eBRC);
            var xMQC = _v();
            _(bKQC, xMQC);
            if (_oz(z, 74, e, s, gg)) {
                xMQC.wxVkey = 1;
                var bCRC = _mz(z, 'a1', ['bind:close', 75, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(xMQC, bCRC);
            }
            oLQC.wxXCkey = 1;
            oLQC.wxXCkey = 3;
            xMQC.wxXCkey = 1;
            xMQC.wxXCkey = 3;
            _(r, bKQC);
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
                g = '$gwx8_XC_90';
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
    $gwx8_XC_90();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/outAuthenticate/outAuthenticate.wxml'] = [$gwx8_XC_90, './packageCenter/pages/outAuthenticate/outAuthenticate.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/outAuthenticate/outAuthenticate.wxml'] = $gwx8_XC_90('./packageCenter/pages/outAuthenticate/outAuthenticate.wxml');
}
__wxRoute = 'packageCenter/pages/outAuthenticate/outAuthenticate';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/outAuthenticate/outAuthenticate.js';
define(
    'packageCenter/pages/outAuthenticate/outAuthenticate.js',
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

        var e = require('../../../@babel/runtime/w');
        var r = require('../../../@babel/runtime/a');
        var a = require('../../../c');
        var d = require('../../$/a5');
        var i = require('../../c');
        var t = {
            HK: 1,
            TAIWAN: 2
        };
        (0, d.p)({
            pageProperties: i.cm,
            mixins: [i.N, a.fZ, i.H],
            data: {
                CARD_TYPE: t,
                name: '',
                idNumber: '',
                idCardType: t.HK,
                mobile: '',
                idCardFrontImgUrl: {
                    url: '',
                    imgUrl: ''
                },
                idCardBackImgUrl: {
                    url: '',
                    imgUrl: ''
                },
                heldIdCardImgUrl: {
                    url: '',
                    imgUrl: ''
                },
                verifyCode: '',
                hasMobile: false,
                idCardIsLong: false,
                idCardEndTime: ''
            },
            onLoad() {
                this.fQ();
                this.queryMallInfo();
                this.fS();
            },
            queryMallInfo: (0, a._)(function () {
                var that = this;
                return (0, a.f)(that.$baseRequest(i.Q).catch(a.e), function (r) {
                    r = r || {};
                    that.setData({
                        hasMobile: !!(0, a.k)(r, 'operatorMobile')
                    });
                });
            }),
            changeCardType(e) {
                var { type: r } = (0, a.g)(e);
                this.setData({
                    idCardType: r
                });
            },
            changeValue(e) {
                var { value: d, type: i } = (0, a.g)(e);
                this.setData(r({}, i, d));
            },
            handleFrontImgChange(e) {
                var { url: r, filePath: d } = (0, a.g)(e);
                this.setData({
                    idCardFrontImgUrl: {
                        url: d,
                        imgUrl: r
                    }
                });
            },
            handleBackImgChange(e) {
                var { url: r, filePath: d } = (0, a.g)(e);
                this.setData({
                    idCardBackImgUrl: {
                        url: d,
                        imgUrl: r
                    }
                });
            },
            handleHeldImgChange(e) {
                var { url: r, filePath: d } = (0, a.g)(e);
                this.setData({
                    heldIdCardImgUrl: {
                        url: d,
                        imgUrl: r
                    }
                });
            },
            submit: (0, a._)(function () {
                var that = this;
                var {
                    name: d,
                    idNumber: t,
                    idCardType: l,
                    mobile: n,
                    idCardFrontImgUrl: u,
                    idCardBackImgUrl: s,
                    heldIdCardImgUrl: m,
                    verifyCode: o,
                    hasMobile: g,
                    kttIsAgree: h,
                    idCardIsLong: c,
                    idCardEndTime: C,
                    needSelectExempt: f
                } = that;
                var I = new a.bN();
                I.add('required', d, '请输入姓名');
                g || (I.add('required', n, '请输入境外证件预留手机号'), I.add('required', o, '请输入验证码'), I.add('phoneVertifyCode', o, '验证码格式不正确'));
                I.add('required', t, '请输入证件号码');
                if (!c) {
                    var U = (0, a.am)();
                    I.add('required', C, '请选择境外证件有效期');
                    I.add('minValue', (0, a.gD)(C), U, '证件有效期不能小于当前时间');
                }
                I.add('required', u.imgUrl, '请上传证件照片人像面');
                I.add('required', s.imgUrl, '请上传证件背面');
                I.add('required', m.imgUrl, '请上传手持证件相片');
                I.add('required', !f, '请选择不需要办理市场主体登记的情形');
                var v = I.validate();
                if (!v) {
                    return (0, a.f)(
                        !h && that.checkProtocol(),
                        function (f) {
                            var I = false;
                            if (h || f) {
                                that.signProtocol(false, false);
                                return (0, a.d)(
                                    function () {
                                        if (!g) {
                                            return (0, a.f)(
                                                that
                                                    .$baseRequest(
                                                        e(
                                                            e({}, i.Z),
                                                            {},
                                                            {
                                                                data: {
                                                                    verify_code: o,
                                                                    mobile: n
                                                                }
                                                            }
                                                        )
                                                    )
                                                    .catch(a.e),
                                                function (e) {
                                                    if (e) {
                                                        that.setData({
                                                            hasMobile: true
                                                        });
                                                    } else {
                                                        I = true;
                                                    }
                                                }
                                            );
                                        }
                                    },
                                    function (n) {
                                        return I
                                            ? n
                                            : (0, a.f)(
                                                  that
                                                      .$baseRequest(
                                                          e(
                                                              e({}, i.cn),
                                                              {},
                                                              {
                                                                  data: {
                                                                      name: d,
                                                                      idNumber: t,
                                                                      idCardType: l,
                                                                      idCardFrontImgUrl: u.imgUrl,
                                                                      idCardBackImgUrl: s.imgUrl,
                                                                      heldIdCardImgUrl: m.imgUrl,
                                                                      idCardEndTime: c ? '9999-12-31' : C
                                                                  }
                                                              }
                                                          )
                                                      )
                                                      .catch(a.e),
                                                  function (e) {
                                                      var { result: r } = e || {};
                                                      if (r) {
                                                          var { entryAuditStatus: d } = r || {};
                                                          (0, a.dz)({
                                                              url: a.L.authRealNameResult,
                                                              params: {
                                                                  entry_audit_status: d
                                                              }
                                                          });
                                                      }
                                                  }
                                              );
                                    }
                                );
                            }
                        },
                        !!h
                    );
                }
                that.$showToast({
                    title: v
                });
            }),
            sendPhoneCode() {
                this._sendPhoneCode(this.mobile);
            },
            changeIdCardValue(e) {
                var { value: r } = (0, a.g)(e);
                this.setData({
                    idCardIsLong: !!r
                });
            },
            handleExpiredTime(e) {
                var { value: d, type: i } = (0, a.g)(e);
                this.setData(r({}, i, d));
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/outAuthenticate/outAuthenticate.js'
    }
);
require('./packageCenter/pages/outAuthenticate/outAuthenticate.js');
