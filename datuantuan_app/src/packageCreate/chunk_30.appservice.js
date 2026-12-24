$gwx10_XC_24 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_24 || [];
        function gz$gwx10_XC_24_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '修改'],
                        [1, '新增']
                    ],
                    [[7], [3, 'nickname']]
                ]);
                Z([
                    a,
                    [3, 'dtk '],
                    [
                        [2, '?:'],
                        [[7], [3, 'isCreateNewCommunity']],
                        [1, 'dtl'],
                        [1, '']
                    ]
                ]);
                Z([3, 'bml']);
                Z([[7], [3, 'isNearbyGroup']]);
                Z([3, 'cxx dtn']);
                Z([[7], [3, 'isCreateNewCommunity']]);
                Z([[7], [3, 'isEdit']]);
                Z([3, 'handleChooseCommunity']);
                Z([3, 'c-u dto']);
                Z([[6], [[7], [3, 'addressInfoVo']], [3, 'siteName']]);
                Z([3, 'cxx']);
                Z([
                    [2, '||'],
                    [[7], [3, 'isCreateNewCommunity']],
                    [
                        [2, '&&'],
                        [[7], [3, 'isNearbyGroup']],
                        [[7], [3, 'isEdit']]
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isNearbyGroup']]
                ]);
                Z(z[13]);
                Z([3, 'setOrEditCaptain']);
                Z([3, 'c-u']);
                Z([[6], [[7], [3, 'addressInfoVo']], [3, 'siteManagerUserNo']]);
                Z([[6], [[7], [3, 'addressInfoVo']], [3, 'siteManagerAvatar']]);
                Z([3, 'h']);
                Z([3, 'addThumbnail']);
                Z([3, 'deleteThumbnail']);
                Z([3, 'handleGalleryUrlChange']);
                Z([3, 'showSelect']);
                Z([3, 'bq']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'addressInfoVo']], [3, 'imageList']],
                    [[4], [[5]]]
                ]);
                Z([1, 16]);
                Z([3, 'doe']);
                Z([3, 'dtf']);
                Z([1, 212]);
                Z(z[29]);
                Z([1, 3]);
                Z([1, 138]);
                Z([[7], [3, 'showCreateCategoryDialog']]);
                Z([3, 'closeCreateCategoryDialog']);
                Z([3, 'forwardCreateCategory']);
                Z([[6], [[7], [3, 'metionManagerNoSignDialog']], [3, 'show']]);
                Z([3, 'closeNoSignedDialog']);
                Z([[6], [[7], [3, 'metionManagerNoSignDialog']], [3, 'nextManager']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1;
        }
        function gz$gwx10_XC_24_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_24_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'confirm']);
                Z([3, '取消']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_24_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_24 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_24 = true;
        var x = ['./packageCreate/pages/addMentionAddress/addMentionAddress.wxml', './packageCreate/pages/addMentionAddress/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_24_1();
            var xIOB = _n('r');
            _rz(z, xIOB, 'style', 0, e, s, gg);
            var cLOB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xIOB, cLOB);
            var hMOB = _n('v');
            _rz(z, hMOB, 'class', 2, e, s, gg);
            var oNOB = _n('v');
            _rz(z, oNOB, 'class', 3, e, s, gg);
            var cOOB = _v();
            _(oNOB, cOOB);
            if (_oz(z, 4, e, s, gg)) {
                cOOB.wxVkey = 1;
                var lQOB = _n('v');
                _rz(z, lQOB, 'class', 5, e, s, gg);
                var aROB = _v();
                _(lQOB, aROB);
                if (_oz(z, 6, e, s, gg)) {
                    aROB.wxVkey = 1;
                } else {
                    aROB.wxVkey = 2;
                    var tSOB = _v();
                    _(aROB, tSOB);
                    if (_oz(z, 7, e, s, gg)) {
                        tSOB.wxVkey = 1;
                    } else {
                        tSOB.wxVkey = 2;
                        var eTOB = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
                        var bUOB = _v();
                        _(eTOB, bUOB);
                        if (_oz(z, 10, e, s, gg)) {
                            bUOB.wxVkey = 1;
                        }
                        bUOB.wxXCkey = 1;
                        _(tSOB, eTOB);
                    }
                    tSOB.wxXCkey = 1;
                }
                aROB.wxXCkey = 1;
                _(cOOB, lQOB);
            } else {
                cOOB.wxVkey = 2;
            }
            var oVOB = _n('v');
            _rz(z, oVOB, 'class', 11, e, s, gg);
            var xWOB = _v();
            _(oVOB, xWOB);
            if (_oz(z, 12, e, s, gg)) {
                xWOB.wxVkey = 1;
            } else {
                xWOB.wxVkey = 2;
                var oXOB = _v();
                _(xWOB, oXOB);
                if (_oz(z, 13, e, s, gg)) {
                    oXOB.wxVkey = 1;
                }
                oXOB.wxXCkey = 1;
            }
            xWOB.wxXCkey = 1;
            _(oNOB, oVOB);
            var oPOB = _v();
            _(oNOB, oPOB);
            if (_oz(z, 14, e, s, gg)) {
                oPOB.wxVkey = 1;
                var fYOB = _mz(z, 'v', ['bindtap', 15, 'class', 1], [], e, s, gg);
                var cZOB = _v();
                _(fYOB, cZOB);
                if (_oz(z, 17, e, s, gg)) {
                    cZOB.wxVkey = 1;
                    var h1OB = _mz(z, 'a', ['src', 18, 'vClass', 1], [], e, s, gg);
                    _(cZOB, h1OB);
                } else {
                    cZOB.wxVkey = 2;
                }
                cZOB.wxXCkey = 1;
                cZOB.wxXCkey = 3;
                _(oPOB, fYOB);
                var o2OB = _mz(
                    z,
                    'ee',
                    [
                        'noPreview',
                        -1,
                        'bind:addImage',
                        20,
                        'bind:deleteGallery',
                        1,
                        'bind:onGalleryUrlChange',
                        2,
                        'bind:onImgClick',
                        3,
                        'closeClass',
                        4,
                        'galleryUrl',
                        5,
                        'grap',
                        6,
                        'imgClass',
                        7,
                        'itemClass',
                        8,
                        'itemHeight',
                        9,
                        'itemWidth',
                        10,
                        'length',
                        11
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(oPOB, o2OB);
            }
            cOOB.wxXCkey = 1;
            oPOB.wxXCkey = 1;
            oPOB.wxXCkey = 3;
            _(hMOB, oNOB);
            var c3OB = _n('t');
            _rz(z, c3OB, 'deltaHeight', 32, e, s, gg);
            _(hMOB, c3OB);
            _(xIOB, hMOB);
            var o4OB = _n('t');
            _(xIOB, o4OB);
            var oJOB = _v();
            _(xIOB, oJOB);
            if (_oz(z, 33, e, s, gg)) {
                oJOB.wxVkey = 1;
                var l5OB = _mz(z, 'lm', ['bind:cancel', 34, 'bind:confirm', 1], [], e, s, gg);
                _(oJOB, l5OB);
            }
            var fKOB = _v();
            _(xIOB, fKOB);
            if (_oz(z, 36, e, s, gg)) {
                fKOB.wxVkey = 1;
                var a6OB = _mz(z, 'ln', ['bind:close', 37, 'nextManager', 1], [], e, s, gg);
                _(fKOB, a6OB);
            }
            oJOB.wxXCkey = 1;
            oJOB.wxXCkey = 3;
            fKOB.wxXCkey = 1;
            fKOB.wxXCkey = 3;
            _(r, xIOB);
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
            var z = gz$gwx10_XC_24_2();
            var e8OB = _mz(z, 'i', ['bind:cancel', 0, 'bind:confirm', 1, 'cancelText', 1, 'confirmText', 2], [], e, s, gg);
            _(r, e8OB);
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
                g = '$gwx10_XC_24';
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
    $gwx10_XC_24();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addMentionAddress/addMentionAddress.wxml'] = [$gwx10_XC_24, './packageCreate/pages/addMentionAddress/addMentionAddress.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addMentionAddress/addMentionAddress.wxml'] = $gwx10_XC_24('./packageCreate/pages/addMentionAddress/addMentionAddress.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addMentionAddress/b/a.wxml'] = [$gwx10_XC_24, './packageCreate/pages/addMentionAddress/b/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addMentionAddress/b/a.wxml'] = $gwx10_XC_24('./packageCreate/pages/addMentionAddress/b/a.wxml');
}
__wxRoute = 'packageCreate/pages/addMentionAddress/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/addMentionAddress/b/a.js';
define(
    'packageCreate/pages/addMentionAddress/b/a.js',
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

        (0, require('../../../../c').p)({
            p: {},
            d: {},
            m: {
                cancel() {
                    this.t('cancel');
                },
                confirm() {
                    this.t('confirm');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/addMentionAddress/b/a.js'
    }
);
require('./packageCreate/pages/addMentionAddress/b/a.js');
__wxRoute = 'packageCreate/pages/addMentionAddress/addMentionAddress';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/addMentionAddress/addMentionAddress.js';
define(
    'packageCreate/pages/addMentionAddress/addMentionAddress.js',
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
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var i = require('../../$/a5');
        var n = require('../../$/jy');
        var r = require('../../c');
        var s = require('../../$/az');
        var o = {
            handleGalleryUrlChange(e) {
                var { galleryUrl: t } = (0, a.g)(e);
                this.setData({
                    'addressInfoVo.imageList': t
                });
            },
            deleteThumbnail(e) {
                var { index: t } = (0, a.g)(e);
                var { addressInfoVo: i } = this;
                i.imageList.splice(t, 1);
                this.setData({
                    addressInfoVo: i
                });
            },
            addThumbnail: (0, a._)(function (e) {
                var that = this;
                var { addressInfoVo: i } = that;
                if (!(i.imageList.length >= 3)) {
                    (0, a.hg)(
                        (0, a._)(function () {
                            var e = [];
                            return (0, a.f)(
                                (0, a.as)({
                                    count: 3 - i.imageList.length,
                                    sizeType: ['original', 'compressed'],
                                    sourceType: ['album', 'camera']
                                }),
                                function (n) {
                                    that.$showLoading({
                                        title: '上传中'
                                    });
                                    return (0, a.n)(
                                        (0, a.fv)(n.tempFilePaths, function (t) {
                                            return (0, a.f)(
                                                (0, a.at)({
                                                    filePath: t,
                                                    anti: true,
                                                    antiOptions: {
                                                        type: 1
                                                    }
                                                }).catch(a.e),
                                                function (t) {
                                                    var { originUrl: a } = t || {};
                                                    if (a) {
                                                        e.push({
                                                            url: a
                                                        });
                                                    }
                                                }
                                            );
                                        }),
                                        function () {
                                            that.$hideLoading();
                                            e = e.filter((e) => e.url);
                                            that.setData({
                                                'addressInfoVo.imageList': i.imageList.concat(e)
                                            });
                                        }
                                    );
                                }
                            );
                        })
                    );
                    return (0, a.f)();
                }
                (0, a.h)({
                    title: '最多只能上传3张图片',
                    icon: 'none'
                });
            }),
            showSelect(e) {
                var { imageList: t = [] } = this.addressInfoVo;
                var i = t.map((e) => e.url);
                var { index: n = 0 } = (0, a.g)(e);
                uni.previewImage({
                    current: i[n],
                    urls: i
                });
            }
        };
        var d = {
            categoryId: 0,
            categoryName: '未分类'
        };
        var c = /(^0\d{2,3}(-?)\d{7,8}$)|(^\d{7,8}$)|(^1\d{10}$)|(^400\d?-?\d{3,4}-?\d{3,4}$)/;
        var u = {
            siteNo: '',
            siteName: '',
            receiveName: '',
            cityName: '',
            districtName: '',
            mobile: '',
            shippingAddress: '',
            provinceName: '',
            siteManagerUserNo: '',
            siteManagerAvatar: '',
            siteManagerNickname: '',
            categoryName: '',
            categoryId: '',
            imageList: []
        };
        (0, i.p)(
            t(
                t({}, o),
                {},
                {
                    pageProperties: r.af,
                    staticData: {},
                    data: {
                        ADD_IMAGE_LIMIT: 3,
                        bizId: '',
                        isNearbyGroup: false,
                        addressInfoVo: t({}, u),
                        collectionSiteNo: '',
                        isEdit: false,
                        nickname: '自提点',
                        categories: [],
                        categoryIndex: 0,
                        isCreateNewCommunity: false,
                        metionManagerNoSignDialog: {
                            show: false,
                            nextManager: {
                                avatar: '',
                                nickname: ''
                            }
                        },
                        ticket: '',
                        imageUrl: '',
                        shareText: ''
                    },
                    onLoad: (0, a._)(function () {
                        var that = this;
                        var { collection_site_no: t, cur_category: i, sub_activity_type: n } = that.$query;
                        var r = parseInt(n, 10) === a.S.COMMUNITY_PUBLIC;
                        (0, a.g2)();
                        if (r) {
                            that.setData({
                                isNearbyGroup: r,
                                nickname: '服务小区'
                            });
                        }
                        that.$eventChannel.on(
                            38,
                            (0, a._)(function (t) {
                                var { communityInfo: i, newCommunityInfo: n } = t;
                                if (n) {
                                    that.setData({
                                        isCreateNewCommunity: true
                                    });
                                    that.changeCommunity(n);
                                } else {
                                    var { communityName: r, bizId: s } = i;
                                    var o = i;
                                    Object.assign(o, {
                                        siteName: r
                                    });
                                    that.setData({
                                        addressInfoVo: o,
                                        bizId: s
                                    });
                                }
                                return (0, a.f)();
                            })
                        );
                        a.J.cancelEvent(38);
                        that.submitCreateAddress = (0, a.bX)(that.submitCreateAddress, 1000);
                        return (0, a.d)(
                            function () {
                                if (!r) {
                                    return (0, a.a8)(that.getMentionCategory(i));
                                }
                            },
                            function () {
                                that.cancelSetmentionManager = a.J.listen(21, (t) => {
                                    var { siteNo: i, userNo: n = '', avatar: r = '', nickname: s = '' } = t;
                                    var { addressInfoVo: o, isEdit: d } = that;
                                    (d && o.siteNo !== i) ||
                                        that.setData({
                                            'addressInfoVo.siteManagerNickname': s,
                                            'addressInfoVo.siteManagerUserNo': n,
                                            'addressInfoVo.siteManagerAvatar': r
                                        });
                                    a.J.cancelEvent(21);
                                });
                                return (0, a.f)(that.getMentionAddress(t), function () {
                                    return (0, a.D)(function () {
                                        if (!t) {
                                            return (0, a.a8)(that.createSiteNumber());
                                        }
                                    });
                                });
                            }
                        );
                    }),
                    onShow() {
                        if (this.$hasShow) {
                            this.getMentionCategory();
                        }
                    },
                    onUnload() {
                        if (this.cancelSetmentionManager) {
                            this.cancelSetmentionManager();
                        }
                    },
                    getMentionCategory: (0, a._)(function (e) {
                        var that = this;
                        return (0, a.G)(
                            (0, a.o)(function () {
                                return (0, a.f)(that.$baseRequest(n.q), function (a) {
                                    if (a.result) {
                                        var {
                                            result: { selfSiteCategoryList: i = [] }
                                        } = a;
                                        i.push(d);
                                        that.setData({
                                            categories: i,
                                            categoryMap: i.reduce((e, t, a) => ((e[t.categoryId] = a), e), {})
                                        });
                                        if (e) {
                                            var n = i.find((t) => t.categoryId === +e);
                                            if (n) {
                                                that.setData({
                                                    'addressInfoVo.categoryName': n.categoryName,
                                                    'addressInfoVo.categoryId': n.categoryId
                                                });
                                            }
                                        }
                                    }
                                });
                            }, a.q)
                        );
                    }),
                    changeCommunity: (0, a._)(function (e) {
                        var that = this;
                        that.$showLoading();
                        var { address: n, latitude: r, longitude: s, name: o } = e;
                        return (0, a.f)(
                            (0, a.eV)({
                                lat: r,
                                lng: s
                            }),
                            function (e) {
                                return (0, a.f)(
                                    that
                                        .$baseRequest({
                                            url: '/api/ktt_gateway/community/ifo/create',
                                            $c: true,
                                            $s: true,
                                            data: {
                                                locationId: e,
                                                lat: r,
                                                lng: s,
                                                shippingAddress: n,
                                                name: o
                                            }
                                        })
                                        .then((e) => {
                                            var {
                                                result: { cityName: a, districtName: n, provinceName: r, shippingAddress: s, communityId: d }
                                            } = e;
                                            that.setData({
                                                addressInfoVo: t(
                                                    t({}, u),
                                                    {},
                                                    {
                                                        cityName: a,
                                                        siteName: o,
                                                        districtName: n,
                                                        provinceName: r,
                                                        shippingAddress: s
                                                    }
                                                ),
                                                bizId: d
                                            });
                                        })
                                        .catch(a.e),
                                    function () {
                                        that.$hideLoading();
                                    }
                                );
                            }
                        );
                    }),
                    reChooseCommunity: (0, a._)(function () {
                        var that = this;
                        return (0, a.f)((0, r.ag)().catch(a.e), function (t) {
                            if (t) {
                                that.changeCommunity(t);
                            }
                        });
                    }),
                    onCategoryChange(e) {
                        var { value: t } = (0, a.g)(e);
                        var { categories: i = [] } = this;
                        var n = i[t];
                        this.setData({
                            'addressInfoVo.categoryName': n.categoryName,
                            'addressInfoVo.categoryId': n.categoryId
                        });
                    },
                    addAddress: (0, a._)(function () {
                        var that = this;
                        return (0, a.f)(a.w.chooseAddress(), function (a) {
                            that.setData({
                                addressInfoVo: t(
                                    t({}, that.addressInfoVo),
                                    {},
                                    {
                                        receiveName: a.userName,
                                        cityName: a.cityName,
                                        districtName: a.countyName,
                                        mobile: a.telNumber,
                                        shippingAddress: a.detailInfo,
                                        provinceName: a.provinceName,
                                        lat: '',
                                        lng: ''
                                    }
                                )
                            });
                        });
                    }),
                    nearAddressInfo: (0, a._)(function () {
                        var that = this;
                        return (0, a.f)(a.w.chooseLocation(), function (i) {
                            var { address: n, latitude: s, longitude: o, name: d } = i;
                            return (0, a.f)(
                                (0, r.ah)({
                                    lat: s,
                                    lng: o
                                }),
                                function (a) {
                                    var i = (0, r.ai)(n);
                                    (a = a || i).city || (a.city = a.province);
                                    var c = i.district && i.other ? '' + (i.other || '') + (d || '') : n;
                                    that.setData({
                                        addressInfoVo: t(
                                            t({}, that.addressInfoVo),
                                            {},
                                            {
                                                cityName: a.city || '',
                                                districtName: a.district || '',
                                                provinceName: a.province || '',
                                                shippingAddress: c,
                                                lat: '' + s,
                                                lng: '' + o
                                            }
                                        )
                                    });
                                }
                            );
                        });
                    }),
                    submitCreateAddress() {
                        var { addressInfoVo: e, bizId: t, isNearbyGroup: i, nickname: n } = this;
                        this.$query.collection_site_no;
                        var r = '' + e.provinceName + e.cityName + e.districtName + e.shippingAddress;
                        var o = new a.bN();
                        o.add('required', e.siteName, '请输入' + n + '名称');
                        o.add('required', e.provinceName, '请选择位置信息');
                        o.add('maxLength', e.siteName, 42, n + '名称最多42个字');
                        if ((0, s.i)(e.siteName)) {
                            (0, a.h)({
                                title: '输入不支持emoji',
                                icon: 'none'
                            });
                        } else {
                            if (i) {
                                o.add('required', t, '请选择服务小区');
                            }
                            o.add('maxLength', r, 50, '提货地址不能超过50个字');
                            var d = o.validate();
                            d
                                ? a.w.showModal({
                                      content: d,
                                      showCancel: false
                                  })
                                : !e.mobile || c.test(e.mobile)
                                ? e.receiveName && (0, s.i)(e.receiveName)
                                    ? (0, a.h)({
                                          title: '输入不支持emoji',
                                          icon: 'none'
                                      })
                                    : (this.$query.collection_site_no || this.collectionSiteNo, this.createOrModifyAddress())
                                : (0, a.h)({
                                      title: '请输入正确的联系电话',
                                      icon: 'none'
                                  });
                        }
                    },
                    createSiteNumber: (0, a._)(function () {
                        var that = this;
                        return (0, a.G)(
                            (0, a.o)(function () {
                                return (0, a.f)(
                                    (0, a.b)(
                                        t(
                                            t({}, r.aj),
                                            {},
                                            {
                                                data: {}
                                            }
                                        )
                                    ),
                                    function (t) {
                                        that.setData({
                                            collectionSiteNo: (t || {}).result || ''
                                        });
                                    }
                                );
                            }, a.q)
                        );
                    }),
                    createOrModifyAddress: (0, a._)(function () {
                        var that = this;
                        var { bizId: i, isEdit: n, addressInfoVo: s, collectionSiteNo: o, isNearbyGroup: d } = that;
                        var c = r.ak;
                        var u = that.$query.collection_site_no || '';
                        var g = {
                            addressInfoVo: s,
                            collectionSiteNo: u
                        };
                        g.addressInfoVo.imageList = (g.addressInfoVo.imageList || []).map((e) => e.url);
                        if (d) {
                            Object.assign(g, {
                                extInfo: {
                                    communityNo: i
                                }
                            });
                        }
                        n ||
                            ((c = r.al),
                            Object.assign(g, {
                                collectionSiteNo: o
                            }));
                        return (0, a.o)(
                            function () {
                                that.$showLoading({
                                    delay: 500
                                });
                                return (0, a.f)(
                                    (0, a.b)(
                                        t(
                                            t({}, c),
                                            {},
                                            {
                                                data: g
                                            }
                                        )
                                    ),
                                    function (t) {
                                        var i = false;
                                        if (n) {
                                            that.$hideLoading();
                                            return void (0, a.dy)({
                                                success: () => {
                                                    a.J.trigger('addMentionSuccess');
                                                }
                                            });
                                        }
                                        var { siteCreateSuccess: r, siteManagerStatus: d } = (t && t.result) || {};
                                        return (0, a.d)(
                                            function () {
                                                if (r) {
                                                    return (0, a.d)(
                                                        function () {
                                                            if (2 === d) {
                                                                return (0, a.f)(that.getShareTicket(o, s.siteName), function () {
                                                                    that.$hideLoading();
                                                                    return (function () {
                                                                        if (!that.ticket) {
                                                                            return (0, a.a8)(
                                                                                (0, a.aj)({
                                                                                    title: '设置自提点管理员失败，请稍后重试'
                                                                                })
                                                                            );
                                                                        }
                                                                        that.openNoSignedDialog(() => {
                                                                            (0, a.dy)({
                                                                                success: () => {
                                                                                    a.J.trigger('addMentionSuccess');
                                                                                }
                                                                            });
                                                                        });
                                                                        i = true;
                                                                    })();
                                                                });
                                                            }
                                                        },
                                                        function (t) {
                                                            if (i) {
                                                                return t;
                                                            }
                                                            that.$hideLoading();
                                                            (0, a.dy)({
                                                                success: () => {
                                                                    a.J.trigger('addMentionSuccess');
                                                                }
                                                            });
                                                            i = true;
                                                        }
                                                    );
                                                }
                                            },
                                            function (t) {
                                                if (i) {
                                                    return t;
                                                }
                                                that.$showToast({
                                                    title: '保存失败，请稍后再试'
                                                });
                                            }
                                        );
                                    }
                                );
                            },
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }),
                    getMentionAddress: (0, a._)(function (e) {
                        var that = this;
                        if (e) {
                            return (0, a.f)(
                                (0, a.b)(
                                    t(
                                        t({}, a.ft),
                                        {},
                                        {
                                            data: {
                                                collectionSiteNos: [e]
                                            }
                                        }
                                    )
                                ),
                                function (e) {
                                    if (e.result && e.result.addressInfoVos && e.result.addressInfoVos[0]) {
                                        var t = e.result.addressInfoVos[0];
                                        t.imageList = (t.imageList || []).map((e) => ({
                                            url: e
                                        }));
                                        that.setData({
                                            isEdit: true,
                                            addressInfoVo: t
                                        });
                                    }
                                }
                            );
                        }
                    }),
                    changeValue(t) {
                        var { type: a } = t.currentTarget.dataset;
                        this.setData(e({}, 'addressInfoVo.' + a, t.detail.value));
                    },
                    setOrEditCaptain() {
                        var { addressInfoVo: e, isEdit: i } = this;
                        var { siteManagerUserNo: n, siteNo: r, siteName: s } = e;
                        i
                            ? n
                                ? (0, a.O)({
                                      url: a.L.mentionAddressCaptainInfo,
                                      params: {
                                          user_no: n,
                                          site_no: r
                                      }
                                  })
                                : (a.J.trigger(
                                      20,
                                      t(
                                          {
                                              type: 'add',
                                              siteNo: r,
                                              address: s
                                          },
                                          e
                                      )
                                  ),
                                  (0, a.O)({
                                      url: a.L.mentionManager
                                  }))
                            : (a.J.trigger(
                                  20,
                                  t(
                                      {
                                          type: 'event',
                                          siteNo: r,
                                          address: s
                                      },
                                      e
                                  )
                              ),
                              (0, a.O)({
                                  url: a.L.mentionManager
                              }));
                    },
                    handleNoCategory() {
                        this.setData({
                            showCreateCategoryDialog: true
                        });
                    },
                    forwardCreateCategory() {
                        (0, a.O)({
                            url: a.L.mentionCategoryLibrary
                        });
                        this.closeCreateCategoryDialog();
                    },
                    closeCreateCategoryDialog() {
                        this.setData({
                            showCreateCategoryDialog: false
                        });
                    },
                    handleChooseCommunity() {
                        (0, a.O)({
                            url: a.L.communityList,
                            params: {
                                need_back: true
                            }
                        });
                    },
                    deleteAddress: (0, a._)(function (e, t) {
                        var that = this;
                        that.$showLoading();
                        var n = that.$query.collection_site_no;
                        return (0, a.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_gateway/activity/site/delete',
                                    $s: true,
                                    $c: true,
                                    $e: true,
                                    data: (0, a.r)({
                                        collectionSiteNos: [n],
                                        forceDelete: !!t || void 0
                                    })
                                })
                                .then((e) => {
                                    if (e && e.success) {
                                        a.J.triggerOnce(15, {
                                            siteNo: n
                                        });
                                        (0, a.dy)();
                                    }
                                })
                                .catch(
                                    (0, a._)(function (e) {
                                        that.$hideLoading();
                                        e = (0, a.gA)(e);
                                        return (0, a.D)(function () {
                                            if (500012 === e.errorCode) {
                                                var { activityTitle: t = '' } = e.result || {};
                                                var { nickname: n } = that;
                                                return (0, a.f)(
                                                    (0, a.eQ)({
                                                        title: '您有团只存在这一个' + n,
                                                        content: '团“' + (0, a.eK)(t, 36) + '”只存在这一个' + n + '，删除后将无法继续在该' + n + '下单',
                                                        showCancel: true,
                                                        cancelText: '取消',
                                                        confirmText: '继续'
                                                    }),
                                                    function (t) {
                                                        if (t && t.confirm) {
                                                            that.deleteAddress(e, true);
                                                        }
                                                    }
                                                );
                                            }
                                            (0, a.h)({
                                                title: e.errorMsg || '系统错误'
                                            });
                                        });
                                    })
                                ),
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }),
                    openNoSignedDialog(e) {
                        var { addressInfoVo: t } = this;
                        this.setData({
                            metionManagerNoSignDialog: {
                                show: true,
                                nextManager: {
                                    avatar: t.siteManagerAvatar,
                                    nickname: t.siteManagerNickname
                                }
                            }
                        });
                        this.onNoSignedDialogClose = e;
                    },
                    closeNoSignedDialog() {
                        this.setData({
                            metionManagerNoSignDialog: {
                                show: false,
                                nextManager: {}
                            }
                        });
                        this.onNoSignedDialogClose();
                    },
                    getShareTicket(e, t) {
                        if (e) {
                            return this.$generalShareTicket({
                                data: {
                                    shareScene: 15,
                                    shareType: 0,
                                    siteNo: e,
                                    params: {
                                        siteName: t
                                    }
                                }
                            })
                                .then((e) => {
                                    if (e) {
                                        var {
                                            result: { ticket: t, imageUrl: a, shareText: i }
                                        } = e;
                                        this.setData({
                                            ticket: t,
                                            imageUrl: a,
                                            shareText: i
                                        });
                                    }
                                })
                                .catch(a.e);
                        }
                    },
                    onShareAppMessage: function () {
                        var { imageUrl: e, shareText: t, ticket: i } = this;
                        if (i) {
                            return a.gk.call(
                                this,
                                {},
                                {
                                    scene: 15,
                                    shareinfo: {
                                        imageUrl: e,
                                        title: t,
                                        path: a.L.captain,
                                        params: {
                                            user_no: this.userNo,
                                            ticket_info: i,
                                            share_scene: 15
                                        }
                                    }
                                }
                            );
                        }
                    }
                }
            )
        );
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/addMentionAddress/addMentionAddress.js'
    }
);
require('./packageCreate/pages/addMentionAddress/addMentionAddress.js');
