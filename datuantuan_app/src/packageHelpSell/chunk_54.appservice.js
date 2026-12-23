$gwx19_XC_50 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_50 || [];
        function gz$gwx19_XC_50_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_50_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_50_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_50_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [
                        [2, '!'],
                        [[7], [3, 'groupId']]
                    ],
                    [1, '编辑推荐组'],
                    [1, '推荐组']
                ]);
                Z([3, 'batch-rec-group']);
                Z([3, 'et4']);
                Z([3, 'handleTitleInput']);
                Z(z[4]);
                Z([[7], [3, 'titleValue']]);
                Z([3, 'input']);
                Z([3, 'mz']);
                Z([3, '请输入推荐组名称，如母婴Top团长']);
                Z([3, 'color: #9c9c9c']);
                Z([3, 'typing']);
                Z([3, 'handleDescInput']);
                Z(z[12]);
                Z([[6], [[7], [3, '$appData']], [3, 'isIOS']]);
                Z([[7], [3, 'descValue']]);
                Z([3, 'textarea']);
                Z([3, 'dei']);
                Z([3, '200']);
                Z([3, '为你精选以下供货团长，帮卖立赚丰厚佣金']);
                Z(z[10]);
                Z(z[11]);
                Z([3, 'e7']);
                Z([3, 'bh1 et8']);
                Z([[7], [3, 'preview1Image']]);
                Z([3, 'et_']);
                Z([1, false]);
                Z([[7], [3, 'curAvatar']]);
                Z([3, 'et-']);
                Z(z[26]);
                Z([[7], [3, 'preview2Image']]);
                Z([3, 'eub']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isFromCircle']]
                ]);
                Z(z[27]);
                Z([3, 'eue']);
                Z(z[26]);
                Z([3, '164']);
                Z([3, 'ha']);
                Z([[7], [3, 'groupId']]);
                Z([3, '_wxModal']);
                Z([3, 'recGroupCreated']);
                Z([3, 'hideShare']);
                Z([[7], [3, 'shareParams']]);
                Z([[7], [3, 'showSharePanel']]);
                Z([[7], [3, 'shareType']]);
                Z([[7], [3, 'showAuthSignProtocol']]);
                Z([3, 'Z']);
                Z([3, '_']);
                Z([[7], [3, 'needCheckItems']]);
                Z(z[26]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_50_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_50_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_50 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_50 = true;
        var x = ['./packageHelpSell/pages/helpSellerBatchRecGroup/helpSellerBatchRecGroup.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_50_1();
            var aDOB = _n('r');
            _rz(z, aDOB, 'style', 0, e, s, gg);
            var eFOB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aDOB, eFOB);
            var bGOB = _n('v');
            _rz(z, bGOB, 'class', 2, e, s, gg);
            var oHOB = _n('v');
            _rz(z, oHOB, 'class', 3, e, s, gg);
            var xIOB = _mz(
                z,
                'f3',
                ['focus', -1, 'bindblur', 4, 'bindinput', 1, 'initValue', 2, 'inputType', 3, 'inputareaClass', 4, 'placeholder', 5, 'placeholderStyle', 6, 'switchType', 7],
                [],
                e,
                s,
                gg
            );
            _(oHOB, xIOB);
            var oJOB = _mz(
                z,
                'f3',
                [
                    'focus',
                    -1,
                    'bindblur',
                    12,
                    'bindinput',
                    1,
                    'disableDefaultPadding',
                    2,
                    'initValue',
                    3,
                    'inputType',
                    4,
                    'inputareaClass',
                    5,
                    'maxlength',
                    6,
                    'placeholder',
                    7,
                    'placeholderStyle',
                    8,
                    'switchType',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(oHOB, oJOB);
            _(bGOB, oHOB);
            var fKOB = _mz(z, 'scroll-view', ['enableFlex', -1, 'scrollX', -1, 'class', 22], [], e, s, gg);
            var hMOB = _n('v');
            _rz(z, hMOB, 'class', 23, e, s, gg);
            var oNOB = _mz(z, 'a', ['src', 24, 'vClass', 1, 'webp', 2], [], e, s, gg);
            _(hMOB, oNOB);
            var cOOB = _mz(z, 'a', ['src', 27, 'vClass', 1, 'webp', 2], [], e, s, gg);
            _(hMOB, cOOB);
            _(fKOB, hMOB);
            var oPOB = _mz(z, 'a', ['src', 30, 'vClass', 1], [], e, s, gg);
            _(fKOB, oPOB);
            var cLOB = _v();
            _(fKOB, cLOB);
            if (_oz(z, 32, e, s, gg)) {
                cLOB.wxVkey = 1;
                var lQOB = _mz(z, 'a', ['src', 33, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(cLOB, lQOB);
            } else {
                cLOB.wxVkey = 2;
            }
            cLOB.wxXCkey = 1;
            cLOB.wxXCkey = 3;
            _(bGOB, fKOB);
            var aROB = _n('t');
            _rz(z, aROB, 'deltaHeight', 36, e, s, gg);
            _(bGOB, aROB);
            var tSOB = _n('v');
            _rz(z, tSOB, 'class', 37, e, s, gg);
            var eTOB = _v();
            _(tSOB, eTOB);
            if (_oz(z, 38, e, s, gg)) {
                eTOB.wxVkey = 1;
            }
            var bUOB = _n('t');
            _(tSOB, bUOB);
            eTOB.wxXCkey = 1;
            _(bGOB, tSOB);
            _(aDOB, bGOB);
            var oVOB = _n('an');
            _rz(z, oVOB, 'id', 39, e, s, gg);
            _(aDOB, oVOB);
            var xWOB = _mz(z, 'i', ['customWXTitleSlot', -1, 'highlightBtn', -1, 'overDialog', -1, 'showClose', -1, 'wxModal', -1, 'id', 40], [], e, s, gg);
            _(aDOB, xWOB);
            var oXOB = _mz(z, 'eu', ['newVersion', -1, 'bind:close', 41, 'shareParams', 1, 'show', 2, 'type', 3], [], e, s, gg);
            _(aDOB, oXOB);
            var tEOB = _v();
            _(aDOB, tEOB);
            if (_oz(z, 45, e, s, gg)) {
                tEOB.wxVkey = 1;
                var fYOB = _mz(z, 'a1', ['bind:close', 46, 'bind:success', 1, 'checkItems', 2, 'showClose', 3], [], e, s, gg);
                _(tEOB, fYOB);
            }
            tEOB.wxXCkey = 1;
            tEOB.wxXCkey = 3;
            _(r, aDOB);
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
                g = '$gwx19_XC_50';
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
    $gwx19_XC_50();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerBatchRecGroup/helpSellerBatchRecGroup.wxml'] = [
        $gwx19_XC_50,
        './packageHelpSell/pages/helpSellerBatchRecGroup/helpSellerBatchRecGroup.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerBatchRecGroup/helpSellerBatchRecGroup.wxml'] = $gwx19_XC_50(
        './packageHelpSell/pages/helpSellerBatchRecGroup/helpSellerBatchRecGroup.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/helpSellerBatchRecGroup/helpSellerBatchRecGroup';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerBatchRecGroup/helpSellerBatchRecGroup.js';
define(
    'packageHelpSell/pages/helpSellerBatchRecGroup/helpSellerBatchRecGroup.js',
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
        var r = require('../../../c');
        var t = require('../../$/a5');
        var a = require('../../c');
        var n = '为你精选以下供货团长，帮卖立赚丰厚佣金';
        (0, t.p)({
            pageProperties: a.aG,
            mixins: [r.hQ],
            data: {
                groupId: null,
                recOwnerUserInfos: [],
                titleValue: '',
                descValue: '',
                userListString: '',
                preview1Desc: '',
                preview1Image: '',
                preview2Image: '',
                preview3Title: '',
                preview3Desc: '',
                curAvatar: '',
                curName: '',
                shortCurName: '',
                isFromCircle: false,
                showSharePanel: false,
                shareType: null,
                shareParams: {}
            },
            submiting: false,
            deleting: false,
            onLoad() {
                var that = this;
                var { is_from_circle: t } = this.$query;
                this.setData({
                    isFromCircle: !!t
                });
                (0, r.g2)();
                this.h().then((e) => {
                    var t = (0, r.eK)(e.nickName, 6);
                    t = t === e.nickName ? t : t + '…';
                    this.setData({
                        curAvatar: e.avatar,
                        curName: e.nickName,
                        shortCurName: t
                    });
                });
                this.$eventChannel.on(
                    282,
                    (0, r._)(function (t) {
                        var { groupId: a, groupName: n, groupDesc: s, recOwnerUserInfos: i } = t;
                        return (0, r.f)(that.queryOwnerGroupInfo(a).catch(r.e), function (r) {
                            r = r || i;
                            that.setData(
                                {
                                    groupId: that.groupId || a || null,
                                    titleValue: that.titleValue || n || '',
                                    descValue: that.descValue || s || '',
                                    recOwnerUserInfos: r,
                                    userListString: r.map((e) => e.nickName).join('、')
                                },
                                that.reloadShare
                            );
                        });
                    })
                );
            },
            onUnload() {
                this.$eventChannel.cancel(282);
            },
            queryOwnerGroupInfo: (0, r._)(function (e) {
                return (0, r.f)(
                    this.$baseRequest({
                        url: '/api/ktt_gateway/rec_owner_group/query_single_group',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            groupId: e
                        }
                    }).catch(r.e),
                    function (e) {
                        if (null == e ? void 0 : e.result) {
                            var { recOwnerUserInfos: r } = e.result;
                            return r;
                        }
                    }
                );
            }),
            reloadShare: (0, r._)(function () {
                var that = this;
                return (0, r.f)(that.signHelpSellProtocol(), function (t) {
                    var { success: a } = t;
                    if (a) {
                        var { recOwnerUserInfos: s, titleValue: i, descValue: u, shortCurName: o } = that;
                        var l = {
                            ownerUserNoList: s.map((e) => e.userNo),
                            recGroupName: i || o + '为你推荐',
                            recGroupDesc: u || n
                        };
                        return (0, r.f)(
                            that.$prepareShare(
                                {
                                    cardMsgFromServer: {
                                        shareScene: 62,
                                        path: r.L.helpSellerBatchApply,
                                        params: l
                                    },
                                    posterMsgFromServer: {
                                        shareScene: 62,
                                        path: r.L.helpSellerBatchApply,
                                        params: l
                                    }
                                },
                                r.gn.normal
                            ),
                            function (r) {
                                var { nextMessage: t, nextPoster: a } = r;
                                that.setData({
                                    preview1Desc: u || n,
                                    preview1Image: t.imageUrl,
                                    preview2Image: a.imageUrl,
                                    preview3Title: i || that.shortCurName + '为你推荐',
                                    preview3Desc: u || n
                                });
                            }
                        );
                    }
                });
            }),
            handleChangeUserNoList() {
                this.$eventChannel.cancel(283);
                this.$eventChannel.emitPromise(283, {
                    isEditGroup: true,
                    selectList: this.recOwnerUserInfos
                });
                (0, r.O)({
                    url: r.L.helpSellerBatchRec
                });
            },
            handleTitleInput(e) {
                var { value: t } = (0, r.g)(e);
                this.setData({
                    titleValue: t.trim()
                });
            },
            handleDescInput(e) {
                var { value: t } = (0, r.g)(e);
                this.setData({
                    descValue: t.trim()
                });
            },
            deleteGroup: (0, r._)(function () {
                var that = this;
                if (!that.deleting) {
                    that.deleting = true;
                    return (0, r.f)(
                        that.$showModal({
                            content: '确定删除这个推荐组吗？',
                            cancelText: '再想想',
                            confirmText: '确定'
                        }),
                        function (n) {
                            return (0, r.d)(
                                function () {
                                    if (n.confirm) {
                                        return (0, r.G)(
                                            (0, r.o)(function () {
                                                return (0, r.f)(
                                                    that.$baseRequest(
                                                        e(
                                                            e({}, a.aH),
                                                            {},
                                                            {
                                                                data: {
                                                                    group_id: that.groupId
                                                                }
                                                            }
                                                        )
                                                    ),
                                                    function () {
                                                        that.$showToast({
                                                            title: '删除成功'
                                                        });
                                                        return (0, r.f)((0, r.cP)(1000), function () {
                                                            that.$eventChannel.emit(285);
                                                            (0, r.dy)();
                                                        });
                                                    }
                                                );
                                            }, r.q)
                                        );
                                    }
                                },
                                function () {
                                    that.deleting = false;
                                }
                            );
                        }
                    );
                }
            }),
            submitOrEditGroup: (0, r._)(function () {
                var t = false;
                var that = this;
                var { groupId: i, recOwnerUserInfos: u, titleValue: o, descValue: l, shortCurName: c, isFromCircle: h } = that;
                return (0, r.d)(
                    function () {
                        if (!i) {
                            return (0, r.f)(that.signHelpSellProtocol(), function (e) {
                                var { success: r } = e;
                                r || (t = true);
                            });
                        }
                    },
                    function (p) {
                        var d = false;
                        if (t) {
                            return p;
                        }
                        if (o) {
                            if (o.length > 12)
                                that.$showToast({
                                    title: '推荐组名称不得超过12字符'
                                });
                            else if (l.length > 36)
                                that.$showToast({
                                    title: '推荐语不得超过36字符'
                                });
                            else if (!that.submiting) {
                                that.submiting = true;
                                var f = i ? a.aI : a.a4;
                                var m = !o && !l;
                                return (0, r.n)(
                                    (0, r.o)(function () {
                                        return (0, r.f)(
                                            that.$baseRequest(
                                                e(
                                                    e({}, f),
                                                    {},
                                                    {
                                                        data: {
                                                            group_id: i,
                                                            user_no_list: u.map((e) => e.userNo),
                                                            group_name: o || c + '为你推荐',
                                                            group_desc: l || n,
                                                            is_default: i ? null : m
                                                        }
                                                    }
                                                )
                                            ),
                                            function (e) {
                                                return (function () {
                                                    if (e.success) {
                                                        that.$eventChannel.emit(285);
                                                        return i
                                                            ? (that.$showToast({
                                                                  title: '修改成功'
                                                              }),
                                                              (0, r.f)((0, r.cP)(1000), function () {
                                                                  (0, r.dy)();
                                                              }))
                                                            : (0, r.d)(
                                                                  function () {
                                                                      if (h) {
                                                                          return (0, r.f)(
                                                                              (0, r.aj)({
                                                                                  title: '保存成功'
                                                                              }),
                                                                              function () {
                                                                                  (0, r.dy)({
                                                                                      delta: 2
                                                                                  });
                                                                                  d = true;
                                                                              }
                                                                          );
                                                                      }
                                                                  },
                                                                  function (t) {
                                                                      that.setData({
                                                                          groupId: e.result.groupId
                                                                      });
                                                                      return (0, r.f)(
                                                                          that.$showModal({
                                                                              id: 'recGroupCreated',
                                                                              confirmText: '立即推荐'
                                                                          }),
                                                                          function (t) {
                                                                              t.confirm
                                                                                  ? (that.$addNextShowCallback(() => {
                                                                                        (0, r.dy)({
                                                                                            delta: 2
                                                                                        });
                                                                                    }),
                                                                                    that.setData({
                                                                                        showSharePanel: true,
                                                                                        shareType: 62,
                                                                                        shareParams: {
                                                                                            shareScene: 62,
                                                                                            path: r.L.helpSellerBatchApply,
                                                                                            params: {
                                                                                                paramsFromServer: ['ticket'],
                                                                                                ownerUserNoList: u.map((e) => e.userNo),
                                                                                                recGroupId: e.result.groupId
                                                                                            }
                                                                                        }
                                                                                    }))
                                                                                  : (0, r.dy)({
                                                                                        delta: 2
                                                                                    });
                                                                          }
                                                                      );
                                                                  }
                                                              );
                                                    }
                                                })();
                                            }
                                        );
                                    }, r.q),
                                    function (e) {
                                        if (d) {
                                            return e;
                                        }
                                        that.submiting = false;
                                    }
                                );
                            }
                        } else {
                            that.$showToast({
                                title: '请输入推荐组名称'
                            });
                        }
                    }
                );
            }),
            hideShare() {
                this.setData({
                    showSharePanel: false,
                    shareParams: {}
                });
                (0, r.dy)({
                    delta: 2
                });
            },
            onShareAppMessage(e) {
                var { type: t } = (0, r.g)(e);
                return this.$share({
                    type: t
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerBatchRecGroup/helpSellerBatchRecGroup.js'
    }
);
require('./packageHelpSell/pages/helpSellerBatchRecGroup/helpSellerBatchRecGroup.js');
