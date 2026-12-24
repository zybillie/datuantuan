$gwx8_XC_40 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_40 || [];
        function gz$gwx8_XC_40_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'back']);
                Z([[6], [[7], [3, 'titleList']], [[7], [3, 'step']]]);
                Z([[7], [3, 'showAuthPage']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'step']],
                    [1, 0]
                ]);
                Z([3, 'gk']);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'step']],
                        [1, 1]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'faceResult']],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'step']],
                    [1, 3]
                ]);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'hideAuthSignProtocol']);
                Z([3, 'X']);
                Z([[7], [3, 'needCheckItems']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_40 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_40 = true;
        var x = ['./packageCenter/pages/authenticate/submit.wxml', 'b/b.wxml', '../../a/a/a.wxml', 'b/c.wxml', 'b/a.wxml', '../../a/a/b.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_40_1();
            var xMYB = _n('r');
            _rz(z, xMYB, 'style', 0, e, s, gg);
            var cPYB = _mz(z, 'el', ['back', -1, 'customBackHandle', -1, 'usePlace', -1, 'bindback', 1, 'title', 1], [], e, s, gg);
            _(xMYB, cPYB);
            var oNYB = _v();
            _(xMYB, oNYB);
            if (_oz(z, 3, e, s, gg)) {
                oNYB.wxVkey = 1;
                var hQYB = _n('v');
                var oRYB = _v();
                _(hQYB, oRYB);
                if (_oz(z, 4, e, s, gg)) {
                    oRYB.wxVkey = 1;
                }
                var cSYB = _n('v');
                _rz(z, cSYB, 'class', 5, e, s, gg);
                var oTYB = e_[x[0]].j;
                _ic(x[1], e_, x[0], e, s, cSYB, gg);
                var lUYB = _v();
                _(cSYB, lUYB);
                if (_oz(z, 6, e, s, gg)) {
                    lUYB.wxVkey = 1;
                    var tWYB = e_[x[0]].j;
                    _ic(x[2], e_, x[0], e, s, lUYB, gg);
                    tWYB.pop();
                }
                _ic(x[3], e_, x[0], e, s, cSYB, gg);
                _ic(x[4], e_, x[0], e, s, cSYB, gg);
                var aVYB = _v();
                _(cSYB, aVYB);
                if (_oz(z, 7, e, s, gg)) {
                    aVYB.wxVkey = 1;
                    var eXYB = e_[x[0]].j;
                    _ic(x[5], e_, x[0], e, s, aVYB, gg);
                    eXYB.pop();
                }
                lUYB.wxXCkey = 1;
                aVYB.wxXCkey = 1;
                oTYB.pop();
                oTYB.pop();
                oTYB.pop();
                _(hQYB, cSYB);
                oRYB.wxXCkey = 1;
                _(oNYB, hQYB);
            }
            var bYYB = _n('an');
            _rz(z, bYYB, 'id', 8, e, s, gg);
            _(xMYB, bYYB);
            var fOYB = _v();
            _(xMYB, fOYB);
            if (_oz(z, 9, e, s, gg)) {
                fOYB.wxVkey = 1;
                var oZYB = _mz(z, 'a1', ['bind:close', 10, 'bind:success', 1, 'checkItems', 2], [], e, s, gg);
                _(fOYB, oZYB);
            }
            oNYB.wxXCkey = 1;
            fOYB.wxXCkey = 1;
            fOYB.wxXCkey = 3;
            _(r, xMYB);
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
                g = '$gwx8_XC_40';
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
    $gwx8_XC_40();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/authenticate/submit.wxml'] = [$gwx8_XC_40, './packageCenter/pages/authenticate/submit.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/authenticate/submit.wxml'] = $gwx8_XC_40('./packageCenter/pages/authenticate/submit.wxml');
}
__wxRoute = 'packageCenter/pages/authenticate/submit';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/authenticate/submit.js';
define(
    'packageCenter/pages/authenticate/submit.js',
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

        var e = require('../../../@babel/runtime/a');
        var a = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var r = require('../../$/a5');
        var i = require('../../c');
        (0, r.p)({
            pageProperties: i.K,
            mixins: [i.M, i.N, t.fZ, i.H],
            hasShowRiskModal: false,
            data: {
                page_name: 'create_mall',
                page_sn: 1,
                idFaceDemoUrl: (0, t.u)('wx/8170'),
                idIconDemoUrl: (0, t.u)('wx/387a'),
                uploadBtn: (0, t.u)('wx/d7ed'),
                IMG_SUCCESS: (0, t.u)('wx/17e9'),
                IMG_CHECK: (0, t.u)('wx/fa3b'),
                IMG_FAIR: (0, t.u)('wx/9c99'),
                expiryTypes: ['固定期限有效', '长期有效'],
                steps: ['下一步', '下一步'],
                step: 0,
                idCardInfo: {
                    name: '',
                    number: '',
                    operatorMobile: ''
                },
                result: 0,
                failMessage: '',
                errorBackMap: {
                    faceFail: '重新录制',
                    policeFail: '返回修改'
                },
                isUploading: false,
                titleList: ['实名认证', '人脸认证', '认证结果'],
                kttIsAgree: true,
                hintMsg: '',
                mobilePhone: null,
                verfyCode: null,
                nameIsFromWx: false,
                canWxWithdraw: false,
                idCardFrontUrl: {
                    imgUrl: '',
                    url: ''
                },
                idCardBackUrl: {
                    imgUrl: '',
                    url: ''
                },
                idCardIsLong: false,
                idCardEndTime: ''
            },
            onLoad: (0, t._)(function (e) {
                var that = this;
                that.fQ();
                that.query = e;
                that.submitCardAndPhone = (0, t.bX)(that.submitCardAndPhone, 2000);
                that.setTimeSubmitCardAndPhone = (0, t.bX)(that.setTimeSubmitCardAndPhone, 2000);
                that.startFaceVideo = (0, t.bX)(that.startFaceVideo, 1000);
                return (0, t.f)(Promise.all([that.$baseRequest(i.O), that.$baseRequest(i.Q)]).catch(t.e), function (e) {
                    var [t, i] = e || [];
                    var { canWxWithdraw: d, userName: n } = (null == t ? void 0 : t.result) || {};
                    var { operatorName: o, operatorIdcardNumber: s, operatorMobile: u, auditStatus: l } = i || {};
                    that.setData({
                        nameIsFromWx: n && !o,
                        auditStatus: l,
                        idCardInfo: a(
                            a({}, that.idCardInfo),
                            {},
                            {
                                name: o || n || '',
                                number: s || '',
                                operatorMobile: u || ''
                            }
                        ),
                        step: 4 === l ? 1 : 0,
                        canWxWithdraw: d
                    });
                    if (4 === l) {
                        that.doFaceNumber();
                    }
                    that.fS();
                });
            }),
            backFinance() {
                (0, t.dz)({
                    url: t.L.finance
                });
            },
            back() {
                this.query.is_live
                    ? (0, t.dy)()
                    : 0 === this.step
                    ? (0, t.dz)({
                          url: t.L.finance
                      })
                    : 1 === this.step && '' === this.faceResult && 4 !== this.auditStatus
                    ? this.setData({
                          step: 0
                      })
                    : 1 === this.step && 'faceFail' === this.faceResult
                    ? (this.setData({
                          step: 1,
                          faceResult: '',
                          faceErrorMsg: ''
                      }),
                      this.doFaceNumber(true))
                    : 1 === this.step && 'policeFail' === this.faceResult
                    ? (this.setData({
                          faceResult: '',
                          faceErrorMsg: '',
                          step: 4 === this.auditStatus ? 1 : 0
                      }),
                      this.doFaceNumber(true))
                    : 2 === this.step && 'fail' === this.result
                    ? this.setData({
                          step: 4 === this.auditStatus ? 1 : 0,
                          result: 0,
                          failMessage: '',
                          faceErrorMsg: '',
                          faceResult: ''
                      })
                    : 3 === this.step
                    ? this.setData({
                          step: 1
                      })
                    : this.backFinance();
            },
            seeDemo() {
                this.setData({
                    step: 3
                });
            },
            backFace() {
                this.setData({
                    step: 1
                });
            },
            onIdNumberChange(e) {
                this.setData({
                    idCardInfo: a(
                        a({}, this.idCardInfo),
                        {},
                        {
                            number: e.detail.value
                        }
                    )
                });
            },
            onNameChange(e) {
                this.setData({
                    idCardInfo: a(
                        a({}, this.idCardInfo),
                        {},
                        {
                            name: e.detail.value
                        }
                    )
                });
            },
            onMobileChange(e) {
                this.setData({
                    mobilePhone: e.detail.value
                });
            },
            onVerfyChange(e) {
                this.setData({
                    verfyCode: e.detail.value
                });
            },
            setTimeSubmitCardAndPhone() {
                this.timerOut = setTimeout(() => {
                    this.submitCardAndPhone();
                    if (this.timerOut) {
                        clearTimeout(this.timerOut);
                    }
                }, 300);
            },
            submitCardAndPhone: (0, t._)(function () {
                var e = false;
                var that = this;
                if (0 === that.step) {
                    var { idCardInfo: d, kttIsAgree: n } = that;
                    if (that.validateCardInfo() && that.validatePhone(true)) {
                        var o = (0, i.T)(d.number);
                        return o >= i.W && o < i.X && !that.hasShowRiskModal
                            ? ((that.hasShowRiskModal = true),
                              void that.$showModal(
                                  a(
                                      a({}, i.Y),
                                      {},
                                      {
                                          showCancel: false,
                                          confirmText: '知道了'
                                      }
                                  )
                              ))
                            : (0, t.d)(
                                  function () {
                                      if (!n) {
                                          return (0, t.f)(that.checkProtocol(true), function (a) {
                                              a || (e = true);
                                          });
                                      }
                                  },
                                  function (d) {
                                      return e
                                          ? d
                                          : (that.$showLoading({
                                                title: '提交中',
                                                mask: true
                                            }),
                                            (0, t.f)(that.signProtocol(), function () {
                                                return (0, t.d)(
                                                    function () {
                                                        if (!that.idCardInfo.operatorMobile) {
                                                            return (0, t.a8)(
                                                                that
                                                                    .$baseRequest(
                                                                        a(
                                                                            a({}, i.Z),
                                                                            {},
                                                                            {
                                                                                data: {
                                                                                    verify_code: that.verfyCode,
                                                                                    mobile: that.mobilePhone
                                                                                }
                                                                            }
                                                                        )
                                                                    )
                                                                    .then(() => {
                                                                        that.setData({
                                                                            idCardInfo: a(
                                                                                a({}, that.idCardInfo),
                                                                                {},
                                                                                {
                                                                                    operatorMobile: that.mobilePhone
                                                                                }
                                                                            )
                                                                        });
                                                                    })
                                                            );
                                                        }
                                                    },
                                                    function () {
                                                        return (0, t.f)(
                                                            that
                                                                .$baseRequest(
                                                                    a(
                                                                        a({}, i._),
                                                                        {},
                                                                        {
                                                                            noErrorToast: true,
                                                                            data: {
                                                                                operator_name: that.idCardInfo.name,
                                                                                operator_id_card_number: that.idCardInfo.number
                                                                            }
                                                                        }
                                                                    )
                                                                )
                                                                .catch(that.handleError),
                                                            function (e) {
                                                                if (e) {
                                                                    that.$hideLoading();
                                                                    that.setData(
                                                                        {
                                                                            step: 1,
                                                                            faceResult: ''
                                                                        },
                                                                        () => {
                                                                            that.doFaceNumber();
                                                                        }
                                                                    );
                                                                }
                                                            }
                                                        );
                                                    }
                                                );
                                            }));
                                  }
                              );
                    }
                }
            }),
            sendPhoneCode: (0, t._)(function () {
                var that = this;
                if (that.validatePhone()) {
                    that._sendPhoneCode(that.mobilePhone);
                    return (0, t.f)();
                }
            }),
            handleError(e) {
                var { errorMsg: a, errorCode: t } = e;
                var r = 8000013 === t ? '不满足个人实名年龄范围' : a;
                this.$showToast({
                    title: r || '网络异常，请稍后重试~'
                });
            },
            validatePhone(e) {
                var a = this.idCardInfo.operatorMobile;
                var r = new t.bN();
                a || (r.add('required', this.mobilePhone, '请输入手机号'), r.add('mobilePhone', this.mobilePhone, '请输入正确的手机号码'));
                if (e && !a) {
                    r.add('required', this.verfyCode, '请输入验证码');
                    r.add('phoneVertifyCode', this.verfyCode, '验证码格式不正确');
                }
                var i = r.validate();
                return (
                    !i ||
                    (uni.showModal({
                        content: i,
                        showCancel: false
                    }),
                    false)
                );
            },
            validateCardInfo() {
                var e = new t.bN();
                var { idCardInfo: a, idCardIsLong: r, idCardEndTime: i, idCardFrontUrl: d, idCardBackUrl: n, needSelectExempt: o } = this;
                e.add('required', a.name, '请填写姓名');
                e.add('minLength', a.name, 2, '您的姓名长度应该大于等于2个汉字，请重新输入');
                e.add('onlyChinese', a.name, '您的姓名不能包含英文，数字或者空格');
                e.add('maxLength', a.name, 20, '您的姓名长度不能超出20个汉字（包含符号），如有疑问请联系客服021-5339-5088');
                e.add('required', a.number, '请填写身份证号码');
                e.add('minLength', a.number, 18, '您的身份证号码不满18位请修改');
                e.add('maxLength', a.number, 18, '您的身份证号码超过18位请修改');
                if (!r) {
                    var s = (0, t.am)();
                    e.add('required', i, '请选择证件有效期');
                    e.add('minValue', (0, t.gD)(i), s, '证件有效期不能小于当前时间');
                }
                e.add('required', d.imgUrl, '请上传身份证人像面');
                e.add('required', n.imgUrl, '请上传身份证背面');
                e.add('required', !o, '请选择不需要办理市场主体登记的情形');
                var u = e.validate();
                return (
                    !u ||
                    (u.length > 18
                        ? this.$showModal({
                              content: u,
                              showCancel: false,
                              confirmText: '知道了'
                          })
                        : this.$showToast({
                              title: u
                          }),
                    false)
                );
            },
            nextStep() {
                if (0 === this.step) {
                    if (!this.idCardInfo.name || !this.idCardInfo.number) {
                        return void this.$showToast({
                            title: '请完善身份证信息',
                            icon: 'none',
                            duration: 2500
                        });
                    }
                    this.doFaceNumber(true);
                }
                this.setData({
                    step: this.step + 1
                });
            },
            detectFace: (0, t._)(function (e) {
                var that = this;
                that.$showLoading({
                    title: '人脸识别中'
                });
                var r = true;
                var d = true;
                var n = '';
                return (0, t.f)(
                    (0, i.$)(e).catch((e) => {
                        n = that.getErrorMsg(e);
                    }),
                    function (e) {
                        var i = e && true === e.success;
                        return (0, t.d)(
                            function () {
                                if (i) {
                                    return (0, t.f)(
                                        that.pollingFaceResult().catch((e) => {
                                            n = that.getErrorMsg(e);
                                        }),
                                        function (e) {
                                            r = e;
                                            return (0, t.D)(function () {
                                                if (r) {
                                                    return (0, t.f)(
                                                        that.doPoliceFace().catch((e) => {
                                                            n = that.getErrorMsg(e);
                                                        }),
                                                        function (e) {
                                                            d = e;
                                                        }
                                                    );
                                                }
                                            });
                                        }
                                    );
                                }
                            },
                            function () {
                                var e = i && r && false !== d;
                                that.setData({
                                    faceDetectStatus: 'ready',
                                    faceResult: e ? '' : false === d ? 'policeFail' : 'faceFail',
                                    faceErrorMsg: n || that.faceErrorMsg || ''
                                });
                                that.$hideLoading();
                            }
                        );
                    }
                );
            }),
            getErrorMsg: (e) => (e.errorCode && (t.gK[e.errorCode] || e.errorMsg)) || '',
            doPoliceFace: (0, t._)(function () {
                var that = this;
                return (0, t.f)(
                    (0, i.a0)({
                        name: that.idCardInfo.name,
                        id_card: that.idCardInfo.number
                    })
                        .then((e) => e.result)
                        .catch((a) => {
                            var t = that.getErrorMsg(a);
                            return 2000000 === a.errorCode
                                ? (that.setData({
                                      step: 2,
                                      result: 2,
                                      failMessage: t
                                  }),
                                  false)
                                : (that.setData({
                                      faceErrorMsg: t
                                  }),
                                  false);
                        }),
                    function (a) {
                        if (true === a) {
                            that.sumbitMallInfo();
                        }
                        return a;
                    }
                );
            }),
            errorHandle(e, a) {
                var r = e.errorCode ? t.gK[e.errorCode] || (e && e.errorMsg) || '系统错误' : '';
                this.setData(
                    a || {
                        step: 2,
                        result: 2,
                        failMessage: r
                    }
                );
                return false;
            },
            sumbitMallInfo: (0, t._)(function () {
                var that = this;
                var { idCardFrontUrl: a, idCardBackUrl: r, idCardIsLong: d, idCardEndTime: n, idCardInfo: o } = that;
                return (0, t.f)(
                    (0, i.a1)({
                        operator_name: o.name,
                        operator_id_card_number: o.number,
                        need_sign_protocol: true,
                        id_card_front_url: a.imgUrl,
                        id_card_back_url: r.imgUrl,
                        id_card_end_time: d ? '9999-12-31' : n
                    }).catch((a) => (that.errorHandle(a), Promise.reject())),
                    function (a) {
                        that.setData({
                            step: 2,
                            result: (a.merchantEntryResult && a.merchantEntryResult.entryAuditStatus) || 0
                        });
                    }
                );
            }),
            changeIdCardValue(e) {
                var { value: a } = (0, t.g)(e);
                this.setData({
                    idCardIsLong: !!a
                });
            },
            handleExpiredTime(a) {
                var { value: r, type: i } = (0, t.g)(a);
                this.setData(e({}, i, r));
            },
            handleImgChange(a) {
                var { url: r, type: i, filePath: d } = (0, t.g)(a);
                this.setData(
                    e({}, i, {
                        url: d,
                        imgUrl: r
                    })
                );
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/authenticate/submit.js'
    }
);
require('./packageCenter/pages/authenticate/submit.js');
