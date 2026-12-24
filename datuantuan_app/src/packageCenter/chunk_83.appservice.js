$gwx8_XC_92 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_92 || [];
        function gz$gwx8_XC_92_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_92_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_92_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_92_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, '经营地址']);
                Z([3, 'cxw']);
                Z([3, 'body']);
                Z([
                    [2, '!'],
                    [[7], [3, 'setRegionWhite']]
                ]);
                Z([3, 'bindRegionChange']);
                Z([3, 'deliveryAddress']);
                Z([[7], [3, 'deliveryAddress']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_92_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_92_1;
        }
        function gz$gwx8_XC_92_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_92_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_92_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_92_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '主页设置']);
                Z([3, 'c-q']);
                Z([3, 'updateAvatar']);
                Z([3, 'vy amh']);
                Z([3, 'c31']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'customInfo']], [3, 'avatar']]);
                Z([3, 'wx/0818.png']);
                Z([3, 'ev']);
                Z([[6], [[7], [3, 'customInfo']], [3, 'uin']]);
                Z([3, 'vy']);
                Z([[7], [3, 'isSelf']]);
                Z([3, 'getPhoneNumber']);
                Z([
                    [2, '?:'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'customInfo']], [3, 'mobileDes']],
                        [[6], [[7], [3, 'customInfo']], [3, 'mobile']]
                    ],
                    [1, ''],
                    [1, 'color: #9c9c9c']
                ]);
                Z([3, 'cx1 a4p']);
                Z([3, 'display: contents;']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'customInfo']], [3, 'mobileAuthStatus']]
                ]);
                Z([3, 'goToPhoneNumberAuthentication']);
                Z([3, 'c-2']);
                Z([3, 'wx/42f1']);
                Z([3, 'c-3']);
                Z([3, 'handleChangeContactTime']);
                Z([3, 'multiSelector']);
                Z([[7], [3, 'CONTACT_TIME']]);
                Z([[7], [3, 'contactTimePickerIndex']]);
                Z(z[8]);
                Z(z[9]);
                Z([
                    [2, '!'],
                    [[7], [3, 'inAddressEntryPopulation']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'hasSetIntro']]
                    ],
                    [[7], [3, 'isBrand']]
                ]);
                Z([1, 0]);
                Z([3, 'closeSetBgDialog']);
                Z([3, 'chooseBackground']);
                Z([[7], [3, 'bgImgList']]);
                Z([[7], [3, 'mallTheme']]);
                Z([[7], [3, 'showSetBgDialog']]);
                Z([[7], [3, 'showModifyModal']]);
                Z([3, 'cancel']);
                Z([3, 'submit']);
                Z([3, '取消']);
                Z([3, '确认修改']);
                Z([3, 'c-6']);
                Z([3, '_wxModal']);
                Z([[7], [3, 'showAvatarSyncDialog']]);
                Z([1, false]);
                Z([3, 'toggleUpdateStatus']);
                Z([3, 'dx']);
                Z([3, 'r8']);
                Z([3, '36']);
                Z([[7], [3, 'saveSyncAvatarSelect']]);
                Z(z[48]);
                Z([[7], [3, 'showSelectAddressPanel']]);
                Z([3, 'handleSelectAddressPanel']);
                Z([3, 'handleUpdtaeAddress']);
                Z([[7], [3, 'customInfo']]);
                Z([[6], [[7], [3, '$gray']], [3, 'setRegionWhite']]);
                Z([[7], [3, 'userRegionInfo']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_92_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_92_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_92 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_92 = true;
        var x = ['./packageCenter/pages/personalPageSetting/a/a.wxml', './packageCenter/pages/personalPageSetting/personalPageSetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_92_1();
            var fGRC = _mz(z, 'p', ['show', -1, 'bind:close', 0, 'title', 1], [], e, s, gg);
            var cHRC = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var hIRC = _v();
            _(cHRC, hIRC);
            if (_oz(z, 4, e, s, gg)) {
                hIRC.wxVkey = 1;
            }
            var oJRC = _n('t');
            _(cHRC, oJRC);
            hIRC.wxXCkey = 1;
            _(fGRC, cHRC);
            _(r, fGRC);
            var cKRC = _mz(z, 'hu', ['bindchange', 5, 'id', 1, 'value', 2], [], e, s, gg);
            _(r, cKRC);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_92_2();
            var lMRC = _n('r');
            _rz(z, lMRC, 'style', 0, e, s, gg);
            var bQRC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(lMRC, bQRC);
            var oRRC = _n('v');
            _rz(z, oRRC, 'class', 2, e, s, gg);
            var cVRC = _mz(z, 'v', ['bind:tap', 3, 'class', 1], [], e, s, gg);
            var hWRC = _n('v');
            _rz(z, hWRC, 'class', 5, e, s, gg);
            var oXRC = _mz(z, 'j', ['externalClass', 6, 'src', 1], [], e, s, gg);
            _(hWRC, oXRC);
            var cYRC = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
            _(hWRC, cYRC);
            _(cVRC, hWRC);
            _(oRRC, cVRC);
            var xSRC = _v();
            _(oRRC, xSRC);
            if (_oz(z, 10, e, s, gg)) {
                xSRC.wxVkey = 1;
            }
            var oZRC = _n('v');
            _rz(z, oZRC, 'class', 11, e, s, gg);
            var l1RC = _v();
            _(oZRC, l1RC);
            if (_oz(z, 12, e, s, gg)) {
                l1RC.wxVkey = 1;
                var t3RC = _mz(z, 'b8', ['bind:getPhoneNumber', 13, 'customStyle', 1, 'externalClass', 2, 'style', 3], [], e, s, gg);
                _(l1RC, t3RC);
            } else {
                l1RC.wxVkey = 2;
            }
            var a2RC = _v();
            _(oZRC, a2RC);
            if (_oz(z, 17, e, s, gg)) {
                a2RC.wxVkey = 1;
                var e4RC = _mz(z, 'v', ['bind:tap', 18, 'class', 1], [], e, s, gg);
                var b5RC = _mz(z, 'a', ['src', 20, 'vClass', 1], [], e, s, gg);
                _(e4RC, b5RC);
                _(a2RC, e4RC);
            }
            l1RC.wxXCkey = 1;
            l1RC.wxXCkey = 3;
            a2RC.wxXCkey = 1;
            a2RC.wxXCkey = 3;
            _(oRRC, oZRC);
            var o6RC = _mz(z, 'picker', ['bindchange', 22, 'mode', 1, 'range', 2, 'value', 3], [], e, s, gg);
            var x7RC = _mz(z, 'a', ['src', 26, 'vClass', 1], [], e, s, gg);
            _(o6RC, x7RC);
            _(oRRC, o6RC);
            var oTRC = _v();
            _(oRRC, oTRC);
            if (_oz(z, 28, e, s, gg)) {
                oTRC.wxVkey = 1;
            }
            var fURC = _v();
            _(oRRC, fURC);
            if (_oz(z, 29, e, s, gg)) {
                fURC.wxVkey = 1;
            }
            xSRC.wxXCkey = 1;
            oTRC.wxXCkey = 1;
            fURC.wxXCkey = 1;
            _(lMRC, oRRC);
            var o8RC = _mz(z, 'i6', ['backgroundType', 30, 'bind:close', 1, 'bind:submit', 2, 'imgList', 3, 'mallTheme', 4, 'show', 5], [], e, s, gg);
            _(lMRC, o8RC);
            var aNRC = _v();
            _(lMRC, aNRC);
            if (_oz(z, 36, e, s, gg)) {
                aNRC.wxVkey = 1;
                var f9RC = _mz(z, 'i', ['bind:cancel', 37, 'bind:confirm', 1, 'cancelText', 2, 'confirmText', 3, 'contentClass', 4], [], e, s, gg);
                _(aNRC, f9RC);
            }
            var c0RC = _n('an');
            _rz(z, c0RC, 'id', 42, e, s, gg);
            _(lMRC, c0RC);
            var tORC = _v();
            _(lMRC, tORC);
            if (_oz(z, 43, e, s, gg)) {
                tORC.wxVkey = 1;
                var hASC = _n('c');
                _rz(z, hASC, 'showClose', 44, e, s, gg);
                var oBSC = _mz(z, 'v', ['bind:tap', 45, 'class', 1], [], e, s, gg);
                var cCSC = _mz(z, 'm', ['class', 47, 'height', 1, 'select', 2, 'width', 3], [], e, s, gg);
                _(oBSC, cCSC);
                _(hASC, oBSC);
                _(tORC, hASC);
            }
            var ePRC = _v();
            _(lMRC, ePRC);
            if (_oz(z, 51, e, s, gg)) {
                ePRC.wxVkey = 1;
                var oDSC = _mz(z, 'kq', ['bind:close', 52, 'bind:submit', 1, 'customInfo', 2, 'setRegionWhite', 3, 'userRegionInfo', 4], [], e, s, gg);
                _(ePRC, oDSC);
            }
            aNRC.wxXCkey = 1;
            aNRC.wxXCkey = 3;
            tORC.wxXCkey = 1;
            tORC.wxXCkey = 3;
            ePRC.wxXCkey = 1;
            ePRC.wxXCkey = 3;
            _(r, lMRC);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx8_XC_92';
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
    $gwx8_XC_92();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/personalPageSetting/a/a.wxml'] = [$gwx8_XC_92, './packageCenter/pages/personalPageSetting/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/personalPageSetting/a/a.wxml'] = $gwx8_XC_92('./packageCenter/pages/personalPageSetting/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/personalPageSetting/personalPageSetting.wxml'] = [$gwx8_XC_92, './packageCenter/pages/personalPageSetting/personalPageSetting.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/personalPageSetting/personalPageSetting.wxml'] = $gwx8_XC_92('./packageCenter/pages/personalPageSetting/personalPageSetting.wxml');
}
__wxRoute = 'packageCenter/pages/personalPageSetting/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/personalPageSetting/a/a.js';
define(
    'packageCenter/pages/personalPageSetting/a/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var i = require('../../../../c');
        function t(e) {
            return e ? [e.provinceName, e.cityName, e.districtName].join('') : '';
        }
        require('../../../../n/bh/a');
        (0, i.p)({
            p: {
                customInfo: [
                    3,
                    {},
                    function (e) {
                        if (e) {
                            var { lng: i, lat: t, position: n } = e || {};
                            this.s({
                                lng: i,
                                lat: t,
                                position: n
                            });
                        }
                    }
                ],
                userRegionInfo: [
                    3,
                    {},
                    function (i) {
                        if (i) {
                            this.s({
                                deliveryAddress: e({}, i),
                                deliveryAddressFormatValue: t(i)
                            });
                        }
                    }
                ],
                setRegionWhite: [2, false]
            },
            d: {
                lng: '',
                lat: '',
                position: '',
                deliveryAddress: {}
            },
            m: {
                close() {
                    this.t('close');
                },
                bindRegionChange(e) {
                    var { detail: i } = e;
                    this.s({
                        deliveryAddressFormatValue: t(i.value),
                        deliveryAddress: i.value
                    });
                },
                changeValue(e) {
                    var { value: t } = (0, i.g)(e);
                    this.s({
                        position: t,
                        lng: '',
                        lat: ''
                    });
                },
                getLocation: (0, i._)(function () {
                    var that = this;
                    var t = {};
                    var { position: n, lat: o, lng: a } = that;
                    return (0, i.d)(
                        function () {
                            return o || a
                                ? (0, i.f)(
                                      i.w.chooseLocation({
                                          name: n,
                                          latitude: +o,
                                          longitude: +a
                                      }),
                                      function (e) {
                                          t = e;
                                      }
                                  )
                                : (0, i.f)(i.w.chooseLocation(), function (e) {
                                      t = e;
                                  });
                        },
                        function () {
                            var { name: i = '', latitude: n = '', longitude: o } = t || {};
                            that.s({
                                position: i,
                                lat: n,
                                lng: o
                            });
                        }
                    );
                }),
                confirm() {
                    var { deliveryAddress: e, position: t, lng: n, lat: o, setRegionWhite: a } = this;
                    var s = new i.bN();
                    a || s.add('required', e.provinceName, '请选择省市区');
                    s.add('required', t, '请填写详细地址');
                    s.add('maxValue', t.length, 60, '详细地址不能超过60个字');
                    var r = s.validate();
                    r
                        ? this.$showToast({
                              title: r
                          })
                        : (this.close(),
                          this.t('submit', {
                              position: t,
                              lng: n,
                              lat: o,
                              userRegionInfo: a ? {} : e
                          }));
                },
                Er() {
                    var e;
                    var i = this.zpSelectComponent('#deliveryAddress');
                    if (i) {
                        null === (e = i.handleClick) || void 0 === e || e.call(i);
                    }
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/personalPageSetting/a/a.js'
    }
);
require('./packageCenter/pages/personalPageSetting/a/a.js');
__wxRoute = 'packageCenter/pages/personalPageSetting/personalPageSetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/personalPageSetting/personalPageSetting.js';
define(
    'packageCenter/pages/personalPageSetting/personalPageSetting.js',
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

        var t = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var i = require('../../$/a5');
        var n = require('../../$/jz');
        var o = require('../../c');
        var r = require('../../$/kr');
        var s = require('../../$/kq');
        var c = require('../../$/gt');
        var u = require('../../$/gv');
        var l = require('../../$/gw');
        var d = /(^0\d{2,3}(-?)\d{7,8}$)|(^\d{7,8}$)|(^1\d{10}$)|(^400\d?-?\d{3,4}-?\d{3,4}$)/;
        var h = function (t, e) {
            if (void 0 === t) {
                t = 0;
            }
            if (void 0 === e) {
                e = 24;
            }
            for (var a = [], i = t; i <= e; i++) {
                a.push(i + ':00');
            }
            return a;
        };
        var m = [h(), h()];
        (0, i.p)({
            pageProperties: o.co,
            mixins: [a.h7],
            data: {
                currentVersion: a.aI.version,
                showVerCount: 0,
                customInfo: {
                    avatar: '',
                    nickName: '',
                    mobile: '',
                    mobileDes: '',
                    position: '',
                    introduction: '',
                    lng: '',
                    lat: '',
                    uin: '',
                    mobileId: '',
                    mobileAuthStatus: true
                },
                showSetBgDialog: false,
                tagSelected: false,
                bgImgList: [],
                showModifyModal: false,
                CONTACT_TIME: m,
                contactTimePickerIndex: [0, m[1].length - 1],
                contactTimeText: '',
                mallTheme: c.M.NONE,
                hasSetIntro: false,
                isMxApUser: false,
                autoSyncAvatarToXc: false,
                showAvatarSyncDialog: false,
                saveSyncAvatarSelect: false,
                isBrand: false,
                isSelf: false,
                showSelectAddressPanel: false,
                userRegionInfo: {},
                $gray: {
                    setRegionWhite: false
                },
                inAddressEntryPopulation: false
            },
            needShowSyncAvatarConfirm: false,
            onLoad() {
                var { is_set_address: t } = this.$query;
                var e = (0, a.ae)();
                var i = (this.$getCurrentProxyUserNo() || e) === e;
                this.setData({
                    isSelf: i,
                    showSelectAddressPanel: !!t
                });
                this.updateContactTimeText();
                this.queryUserDetail();
                this.getUserLabelSet();
                this.queryBackgroundImg();
                (0, a.g2)();
            },
            queryUserDetail: (0, a._)(function () {
                var that = this;
                return (0, a.f)(that.$baseRequest(e({}, n.q)).catch(a.e), function (e) {
                    if (e && e.success) {
                        var {
                            mobile: a = '',
                            mobileDes: i = '',
                            position: n = '',
                            introduction: o = '',
                            nickName: r = '',
                            avatar: s = '',
                            uin: c = '',
                            contactTime: l = [0, 86400],
                            lat: d,
                            lng: h,
                            captainIntroStatus: m,
                            isMxApUser: g = false,
                            isEnterpriseTagUser: f,
                            mobileId: v,
                            mobileAuthStatus: S,
                            userRegionInfo: b,
                            inAddressEntryPopulation: I
                        } = e.result || {};
                        that.setData({
                            'customInfo.mobile': a,
                            'customInfo.mobileDes': i,
                            'customInfo.position': n,
                            'customInfo.introduction': o,
                            'customInfo.nickName': r,
                            'customInfo.avatar': s,
                            'customInfo.lat': d,
                            'customInfo.lng': h,
                            'customInfo.uin': c,
                            'customInfo.mobileId': v,
                            'customInfo.mobileAuthStatus': S,
                            contactTimePickerIndex: [parseInt(l[0] / 3600), parseInt(l[1] / 3600)],
                            hasSetIntro: m === u.E.COMPLETE,
                            isMxApUser: g,
                            isBrand: f,
                            userRegionInfo: b,
                            inAddressEntryPopulation: I
                        });
                        that.updateContactTimeText();
                        if (g) {
                            that.queryUpdateUserAvatarSyncSetting();
                        }
                        that.$impr({
                            page_el_sn: 5580887
                        });
                    }
                });
            }),
            getUserLabelSet: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    (0, s.g)({
                        data: {
                            settingGroup: 6
                        }
                    }).catch(a.e),
                    function (e) {
                        var i = (0, a.k)(e || {}, 'result.tagSetting.tagSelected') || false;
                        that.setData({
                            tagSelected: i
                        });
                    }
                );
            }),
            forwardLabelSet() {
                this.$addNextShowCallback(() => {
                    this.getUserLabelSet();
                });
                (0, a.O)({
                    url: a.L.areaRankLabelSet
                });
            },
            gotoSelfIntroduce() {
                this.$click({
                    page_el_sn: 5580887
                });
                this.$addNextShowCallback(() => {
                    this.queryUserDetail();
                });
                var t = this.isBrand || '';
                var e = this.$getCurrentProxyUserNo() || (0, a.ae)();
                this.hasSetIntro
                    ? (0, a.O)({
                          url: a.L.helpSellIntroduceToC,
                          params: {
                              user_no: e,
                              intro_show_type: l.I.SELF,
                              is_brand: t
                          }
                      })
                    : (0, a.O)({
                          url: a.L.selfIntroduceSet,
                          params: {
                              user_no: e,
                              is_brand: t
                          }
                      });
            },
            queryBackgroundImg: (0, a._)(function () {
                var that = this;
                return (0, a.G)(
                    (0, a.o)(function () {
                        return (0, a.f)(
                            (0, r.q)({
                                data: {
                                    backgroundType: 0
                                }
                            }),
                            function (e) {
                                var { list: a = [], mall_theme: i = c.M.NONE } = e;
                                that.setData({
                                    bgImgList: a,
                                    mallTheme: i
                                });
                            }
                        );
                    }, a.q)
                );
            }),
            handleMobileBlur(t) {
                var e = t.detail.value;
                this.validateMobile(e);
            },
            validateMobile: (t) =>
                !!d.test(t) ||
                ((0, a.h)({
                    title: '请输入正确的联系电话',
                    icon: 'none'
                }),
                false),
            submit: (0, a._)(function () {
                var that = this;
                var { customInfo: i, contactTimePickerIndex: n, autoSyncAvatarToXc: r, $gray: s, userRegionInfo: c, inAddressEntryPopulation: u } = that;
                var l = new a.bN();
                var { nickName: d, mobile: h, mobileDes: m, position: g, introduction: f, avatar: v, lat: S = '', lng: b = '' } = i;
                l.add('required', d, '请填写团长名称');
                l.add('required', m || h, '请填写电话号码');
                u || (l.add('required', g, '请填写经营地址'), s.setRegionWhite || l.add('required', null == c ? void 0 : c.provinceName, '经营地址请选择所在地区'));
                var I = l.validate();
                if (I)
                    that.$showToast({
                        title: I
                    });
                else if (that.validContactTime()) {
                    if (!that.lockSubmit) {
                        that.lockSubmit = true;
                        var y = u
                            ? {}
                            : {
                                  position: g,
                                  userRegionInfo: s.setRegionWhite ? null : c
                              };
                        return (0, a.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, o.J),
                                        {},
                                        {
                                            data: e(
                                                {
                                                    mobile: h,
                                                    introduction: f,
                                                    nickName: d,
                                                    avatar: v,
                                                    lng: b,
                                                    lat: S,
                                                    contactTime: [60 * n[0] * 60, 60 * n[1] * 60],
                                                    syncToMx: r
                                                },
                                                y
                                            )
                                        }
                                    )
                                )
                                .catch(a.e),
                            function (e) {
                                that.lockSubmit = false;
                                return (0, a.D)(function () {
                                    if (e && e.result) {
                                        return (0, a.f)(
                                            (0, a.aj)({
                                                title: '更新成功'
                                            }),
                                            function () {
                                                a.J.cancelEvent(159);
                                                a.J.trigger(159);
                                                var e = (0, a.ae)();
                                                (that.$getCurrentProxyUserNo() || e) === e
                                                    ? (0, a.bb)({
                                                          mobile: h,
                                                          nickName: d,
                                                          avatar: v
                                                      })
                                                    : (0, a.be)();
                                                that.checkNeedShowAvatarSyncConfirm()
                                                    ? that.setData({
                                                          showAvatarSyncDialog: true,
                                                          showModifyModal: false
                                                      })
                                                    : (0, a.dy)();
                                            }
                                        );
                                    }
                                });
                            }
                        );
                    }
                } else {
                    that.$showToast({
                        title: '开始时间需小于结束时间'
                    });
                }
            }),
            handleSubmit() {
                var t = (0, a.ae)();
                (this.$getCurrentProxyUserNo() || t) === t
                    ? this.submit()
                    : this.setData({
                          showModifyModal: true
                      });
            },
            cancel() {
                this.setData({
                    showModifyModal: false
                });
            },
            checkNeedShowAvatarSyncConfirm() {
                var { isMxApUser: t } = this;
                return t && this.needShowSyncAvatarConfirm;
            },
            changeValue(e) {
                var { type: i } = e.currentTarget.dataset;
                var n = e.detail.value;
                if ('nickName' === i && n.length > 18) {
                    (0, a.h)({
                        title: '团长名称最多不超过18个字'
                    });
                    n = n.slice(0, 18);
                }
                var o = 'customInfo.' + i;
                this.setData(t({}, o, n));
            },
            updateAvatar: (0, a._)(function () {
                var that = this;
                (0, a.bH)(1, {
                    maxSize: 1200,
                    minSize: 480,
                    onSizeChange: (e) => {
                        var [{ url: a }] = e;
                        if (a) {
                            that.setData({
                                'customInfo.avatar': a
                            });
                        }
                    }
                });
                return (0, a.f)();
            }),
            openSetBg() {
                this.setData({
                    showSetBgDialog: true
                });
            },
            closeSetBgDialog() {
                this.setData({
                    showSetBgDialog: false
                });
            },
            chooseBackground: (0, a._)(function (t) {
                var { bgUrl: e } = t.detail || {};
                this.closeSetBgDialog();
                return (0, a.G)(
                    (0, a.o)(
                        function () {
                            return (0, a.f)(
                                (0, o.af)({
                                    data: {
                                        bgUrl: e
                                    }
                                }),
                                function () {
                                    (0, a.h)({
                                        title: '主页背景设置成功',
                                        icon: 'none'
                                    });
                                }
                            );
                        },
                        function () {
                            (0, a.h)({
                                title: '主页背景设置失败',
                                icon: 'none'
                            });
                        }
                    )
                );
            }),
            showVer() {
                this.setData({
                    showVerCount: this.showVerCount + 1
                });
            },
            handleChangeContactTime(t) {
                var { value: e } = (0, a.g)(t);
                this.setData({
                    contactTimePickerIndex: e
                });
                this.updateContactTimeText();
                this.validContactTime() ||
                    (0, a.h)({
                        title: '开始时间需小于结束时间',
                        icon: 'none'
                    });
            },
            getContactTimeText() {
                var { contactTimePickerIndex: t } = this;
                return m[0][t[0]] + '-' + m[1][t[1]];
            },
            updateContactTimeText() {
                this.setData({
                    contactTimeText: this.getContactTimeText()
                });
            },
            validContactTime() {
                var t = (0, a.dB)(this.contactTimePickerIndex);
                return t.reduce((e, a, i) => {
                    if (0 === i) {
                        return e;
                    }
                    var n = t[i - 1];
                    return e && n < a;
                }, true);
            },
            getPhoneNumber: (0, a._)(function (t) {
                var that = this;
                that.K(t, a.ca.SETTING);
                return (0, a.f)(that.F(t), function (t) {
                    var { result: a } = t || {};
                    var { mobileDes: i, mobileId: n, mobileAuthStatus: o } = a || {};
                    if (i) {
                        that.setData({
                            'customInfo.mobileDes': i,
                            'customInfo.mobileId': n,
                            'customInfo.mobileAuthStatus': o
                        });
                    }
                });
            }),
            queryUpdateUserAvatarSyncSetting: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.l),
                                {},
                                {
                                    data: {
                                        scene: 62
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        if (e && e.result) {
                            var { result: a = 0 } = e || {};
                            that.setData({
                                autoSyncAvatarToXc: a > 0
                            });
                        } else {
                            that.needShowSyncAvatarConfirm = true;
                        }
                    }
                );
            }),
            toggleUpdateStatus() {
                this.setData({
                    saveSyncAvatarSelect: !this.saveSyncAvatarSelect
                });
            },
            handleCopyUin() {
                (0, a.P)({
                    data: this.customInfo.uin
                });
            },
            updateAvatarSyncSetting(t) {
                this.$baseRequest(
                    e(
                        e({}, a.m),
                        {},
                        {
                            data: {
                                scene: 62,
                                value: t
                            }
                        }
                    )
                ).catch(a.e);
            },
            handleUpdateAvatarConfig(t) {
                var { status: e } = (0, a.g)(t);
                var i = !!e;
                this.setData({
                    showAvatarSyncDialog: false,
                    autoSyncAvatarToXc: i
                });
                this.needShowSyncAvatarConfirm = false;
                if (this.saveSyncAvatarSelect) {
                    this.updateAvatarSyncSetting(+i);
                    this.needShowSyncAvatarConfirm = false;
                }
                i ? this.submit() : (0, a.dy)();
            },
            clickNoPermission() {
                this.$showToast({
                    title: '电话需团长本人账号修改'
                });
            },
            goToPhoneNumberAuthentication() {
                var { customInfo: t } = this;
                var { mobileDes: e, mobileId: i } = t;
                (0, a.O)({
                    url: a.L.phoneNumberAuthentication,
                    params: {
                        mobile_des: e,
                        mobile_id: i,
                        contact_tel_authentication: i ? 1 : 0
                    }
                });
            },
            handleSelectAddressPanel() {
                this.setData({
                    showSelectAddressPanel: !this.showSelectAddressPanel
                });
            },
            handleUpdtaeAddress(t) {
                var { position: e, lng: i, lat: n, userRegionInfo: o } = (0, a.g)(t);
                this.setData({
                    'customInfo.lat': n,
                    'customInfo.lng': i,
                    'customInfo.position': e,
                    userRegionInfo: o
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/personalPageSetting/personalPageSetting.js'
    }
);
require('./packageCenter/pages/personalPageSetting/personalPageSetting.js');
