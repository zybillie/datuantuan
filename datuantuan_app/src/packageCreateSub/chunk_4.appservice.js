$gwx11_XC_12 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_12 || [];
        function gz$gwx11_XC_12_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'inner']);
                Z([3, 'show']);
                Z([[7], [3, 'log']]);
                Z([[7], [3, 'guideImg']]);
                Z([3, 'aspectFill']);
                Z(z[5]);
                Z([3, 'a0s']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1;
        }
        function gz$gwx11_XC_12_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '!'],
                    [[7], [3, 'showMediaPreviewer']]
                ]);
                Z([3, 'setDataBooleanChange']);
                Z([3, 'showGuidePopup']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'loading']]
                        ],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'describes']], [3, 'length']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'medias']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无可选素材']);
                Z([[6], [[7], [3, 'describes']], [3, 'length']]);
                Z([[7], [3, 'showExpend']]);
                Z([[6], [[7], [3, 'medias']], [3, 'length']]);
                Z([[7], [3, 'medias']]);
                Z([3, 'content']);
                Z([3, 'handlePreview']);
                Z([3, 'd-']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'DEFAULT_GOODS_IMGS']]);
                Z([3, 'width:100%;height:100%;']);
                Z([3, 'aspectFit']);
                Z([3, '246']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'item']], [3, 'poster']],
                    [[6], [[7], [3, 'item']], [3, 'url']]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'isVideo']]);
                Z([[7], [3, 'showMediaPreviewer']]);
                Z(z[2]);
                Z([[7], [3, 'previewIndex']]);
                Z([3, 'showMediaPreviewer']);
                Z([[7], [3, 'previewMedias']]);
                Z([[7], [3, 'showSuccessPopup']]);
                Z([3, 'handleCloseSuccessPopup']);
                Z([3, 'inner']);
                Z([3, '5896547']);
                Z([[7], [3, 'showGuidePopup']]);
                Z(z[2]);
                Z(z[27]);
                Z(z[3]);
                Z([3, '5896542']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'describes']], [3, 'length']],
                    [[6], [[7], [3, 'medias']], [3, 'length']]
                ]);
                Z([3, 'handleConfirm']);
                Z([3, 'handleCancel']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [
                                [2, '!'],
                                [[7], [3, 'describeCount']]
                            ],
                            [
                                [2, '!'],
                                [[7], [3, 'imgCount']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'videoCount']]
                        ]
                    ],
                    [1, 'efu'],
                    [1, '']
                ]);
                Z([3, '编辑后添加']);
                Z([
                    [2, '?:'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'imgCount']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'videoCount']]
                        ]
                    ],
                    [1, 'efu'],
                    [1, '']
                ]);
                Z([3, '直接添加']);
                Z([3, 'cancel-confirm']);
                Z([[7], [3, 'showXcGuidePopup']]);
                Z(z[42]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_2);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_12 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_12 = true;
        var x = ['./packageCreateSub/$/e1.wxml', './packageCreateSub/pages/xcAddByActivity/xcAddByActivity.wxml', '../../b/a/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_12_1();
            var oVI = _v();
            _(r, oVI);
            if (_oz(z, 0, e, s, gg)) {
                oVI.wxVkey = 1;
                var xWI = _mz(z, 'c', ['bind:close', 1, 'closeType', 1, 'data-path', 2], [], e, s, gg);
                var oXI = _mz(z, 'e', ['useNew', -1, 'log', 4], [], e, s, gg);
                var fYI = _v();
                _(oXI, fYI);
                if (_oz(z, 5, e, s, gg)) {
                    fYI.wxVkey = 1;
                    var cZI = _mz(z, 'a', ['mode', 6, 'src', 1, 'vClass', 2], [], e, s, gg);
                    _(fYI, cZI);
                }
                fYI.wxXCkey = 1;
                fYI.wxXCkey = 3;
                _(xWI, oXI);
                _(oVI, xWI);
            }
            oVI.wxXCkey = 1;
            oVI.wxXCkey = 3;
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
            var z = gz$gwx11_XC_12_2();
            var o2I = _n('r');
            _rz(z, o2I, 'style', 0, e, s, gg);
            var c3I = e_[x[1]].j;
            var o4I = _v();
            _(o2I, o4I);
            if (_oz(z, 1, e, s, gg)) {
                o4I.wxVkey = 1;
                var fCJ = _mz(z, 'el', ['usePlace', -1, 'bindtap', 2, 'data-path', 1], [], e, s, gg);
                _(o4I, fCJ);
            }
            var l5I = _v();
            _(o2I, l5I);
            if (_oz(z, 4, e, s, gg)) {
                l5I.wxVkey = 1;
                var cDJ = _n('bw');
                _rz(z, cDJ, 'hintText', 5, e, s, gg);
                _(l5I, cDJ);
            }
            var a6I = _v();
            _(o2I, a6I);
            if (_oz(z, 6, e, s, gg)) {
                a6I.wxVkey = 1;
                var hEJ = _v();
                _(a6I, hEJ);
                if (_oz(z, 7, e, s, gg)) {
                    hEJ.wxVkey = 1;
                }
                hEJ.wxXCkey = 1;
            }
            var t7I = _v();
            _(o2I, t7I);
            if (_oz(z, 8, e, s, gg)) {
                t7I.wxVkey = 1;
                var oFJ = _v();
                _(t7I, oFJ);
                var cGJ = function (lIJ, oHJ, aJJ, gg) {
                    var eLJ = _mz(z, 'v', ['bindtap', 11, 'class', 1, 'data-index', 2], [], lIJ, oHJ, gg);
                    var oNJ = _mz(z, 'g', ['lazyLoad', -1, 'errorSrc', 14, 'externalStyle', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], lIJ, oHJ, gg);
                    _(eLJ, oNJ);
                    var bMJ = _v();
                    _(eLJ, bMJ);
                    if (_oz(z, 19, lIJ, oHJ, gg)) {
                        bMJ.wxVkey = 1;
                    }
                    bMJ.wxXCkey = 1;
                    _(aJJ, eLJ);
                    return aJJ;
                };
                oFJ.wxXCkey = 4;
                _2z(z, 9, cGJ, e, s, gg, oFJ, 'item', 'index', 'content');
            }
            var e8I = _v();
            _(o2I, e8I);
            if (_oz(z, 20, e, s, gg)) {
                e8I.wxVkey = 1;
                var xOJ = _mz(z, 'm8', ['enableWXPreview', -1, 'bindclose', 21, 'current', 1, 'data-path', 2, 'sources', 3], [], e, s, gg);
                _(e8I, xOJ);
            }
            var b9I = _v();
            _(o2I, b9I);
            if (_oz(z, 25, e, s, gg)) {
                b9I.wxVkey = 1;
                var oPJ = _mz(z, 'c', ['bind:close', 26, 'closeType', 1], [], e, s, gg);
                var fQJ = _mz(z, 'e', ['useNew', -1, 'log', 28], [], e, s, gg);
                _(oPJ, fQJ);
                _(b9I, oPJ);
            }
            var o0I = _v();
            _(o2I, o0I);
            if (_oz(z, 29, e, s, gg)) {
                o0I.wxVkey = 1;
                var cRJ = _mz(z, 'c', ['bind:close', 30, 'closeType', 1, 'data-path', 2], [], e, s, gg);
                var hSJ = _mz(z, 'e', ['useNew', -1, 'log', 33], [], e, s, gg);
                _(cRJ, hSJ);
                _(o0I, cRJ);
            }
            var xAJ = _v();
            _(o2I, xAJ);
            if (_oz(z, 34, e, s, gg)) {
                xAJ.wxVkey = 1;
                var oTJ = _mz(z, 'hw', ['bindcancel', 35, 'bindconfirm', 1, 'cancelClass', 2, 'cancelText', 3, 'confirmClass', 4, 'okText', 5, 'type', 6], [], e, s, gg);
                _(xAJ, oTJ);
            }
            var oBJ = _v();
            _(o2I, oBJ);
            if (_oz(z, 42, e, s, gg)) {
                oBJ.wxVkey = 1;
                var cUJ = _n('nf');
                _rz(z, cUJ, 'show', 43, e, s, gg);
                _(oBJ, cUJ);
            }
            _ic(x[2], e_, x[1], e, s, o2I, gg);
            var oVJ = _n('an');
            _rz(z, oVJ, 'id', 44, e, s, gg);
            _(o2I, oVJ);
            o4I.wxXCkey = 1;
            o4I.wxXCkey = 3;
            l5I.wxXCkey = 1;
            l5I.wxXCkey = 3;
            a6I.wxXCkey = 1;
            t7I.wxXCkey = 1;
            t7I.wxXCkey = 3;
            e8I.wxXCkey = 1;
            e8I.wxXCkey = 3;
            b9I.wxXCkey = 1;
            b9I.wxXCkey = 3;
            o0I.wxXCkey = 1;
            o0I.wxXCkey = 3;
            xAJ.wxXCkey = 1;
            xAJ.wxXCkey = 3;
            oBJ.wxXCkey = 1;
            oBJ.wxXCkey = 3;
            c3I.pop();
            _(r, o2I);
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
                g = '$gwx11_XC_12';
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
    $gwx11_XC_12();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/$/e1.wxml'] = [$gwx11_XC_12, './packageCreateSub/$/e1.wxml'];
} else {
    __wxAppCode__['packageCreateSub/$/e1.wxml'] = $gwx11_XC_12('./packageCreateSub/$/e1.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/xcAddByActivity/xcAddByActivity.wxml'] = [$gwx11_XC_12, './packageCreateSub/pages/xcAddByActivity/xcAddByActivity.wxml'];
} else {
    __wxAppCode__['packageCreateSub/pages/xcAddByActivity/xcAddByActivity.wxml'] = $gwx11_XC_12('./packageCreateSub/pages/xcAddByActivity/xcAddByActivity.wxml');
}
__wxRoute = 'packageCreateSub/$/e1';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/$/e1.js';
define(
    'packageCreateSub/$/e1.js',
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

        var c = require('../../c');
        (0, c.p)({
            b: [c.a, c.cd],
            p: {
                show: [2, false],
                log: [0, ''],
                confirmLog: [0, '']
            },
            d: {
                guideImg: (0, c.u)('wx/4c45.gif')
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreateSub/$/e1.js'
    }
);
require('./packageCreateSub/$/e1.js');
__wxRoute = 'packageCreateSub/pages/xcAddByActivity/xcAddByActivity';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/pages/xcAddByActivity/xcAddByActivity.js';
define(
    'packageCreateSub/pages/xcAddByActivity/xcAddByActivity.js',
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

        var e = require('../../../@babel/runtime/y');
        var s = require('../../../@babel/runtime/w');
        var t = require('../../../@babel/runtime/a');
        var i = require('../../../c');
        var a = require('../../$/a5');
        var o = require('../../$/e3');
        var c = require('../../$/gk');
        var r = require('../../c');
        var n = ['momentsId'];
        (0, a.p)({
            mixins: [i.gf, i.gl, r.c, i.hh, r.e],
            pageProperties: {
                page_sn: '107758',
                page_name: 'ktt_xc_add_by_activity'
            },
            data: {
                describes: [],
                medias: [],
                isExpend: false,
                loading: true,
                showSuccessPopup: false,
                showGuidePopup: false,
                DEFAULT_GOODS_IMGS: i.ar,
                showExpend: false,
                successDesc: '',
                imgCount: 0,
                videoCount: 0,
                describeCount: 0,
                showMediaPreviewer: false,
                previewIndex: 0,
                activityNo: 0
            },
            staticData: {
                describeChooseList: [],
                notRelated: false
            },
            onLoad: (0, i._)(function () {
                var that = this;
                var { collection_activity_no: s, not_related: t } = that.$query;
                that.setData({
                    activityNo: s
                });
                Object.assign(that.staticData, {
                    notRelated: !!t
                });
                that.$showLoading();
                that.$baseRequest({
                    url: '/api/ktt_group/activity_query/image_text',
                    $c: true,
                    data: {
                        activity_no: s
                    }
                })
                    .then((s) => {
                        var {
                            result: { imageTextVos: t, title: a }
                        } = s;
                        var {
                            describes: c,
                            videos: r,
                            images: n
                        } = t.reduce(
                            (e, s) => {
                                var { describes: t, videos: i, images: a } = e;
                                if (o.M.POSTER === s.type) {
                                    a.push({
                                        url: s.content
                                    });
                                } else {
                                    o.M.THUMBNAIL === s.type
                                        ? (a = a.concat(
                                              s.contentList.map((e) => ({
                                                  url: e
                                              }))
                                          ))
                                        : o.M.DESCRIBE === s.type
                                        ? t.push({
                                              content: s.content
                                          })
                                        : o.M.VIDEO === s.type &&
                                          i.push({
                                              poster: s.cover,
                                              url: s.content,
                                              isVideo: true,
                                              type: 'video'
                                          });
                                }
                                return {
                                    describes: t,
                                    images: a,
                                    videos: i
                                };
                            },
                            {
                                describes: [
                                    {
                                        content: a
                                    }
                                ],
                                images: [],
                                videos: []
                            }
                        );
                        that.setData(
                            {
                                loading: false,
                                describes: c,
                                medias: r.concat(n)
                            },
                            () => {
                                var s = uni.createSelectorQuery().in(that);
                                if (s) {
                                    s.select('.describe-list').boundingClientRect();
                                    s.exec((s) => {
                                        var t = (0, i.k)(s || {}, '0.height');
                                        if (t && t > (0, i.I)(924) - 10) {
                                            that.setData({
                                                showExpend: true
                                            });
                                        }
                                    });
                                }
                            }
                        );
                    })
                    .catch(i.e);
                that.$hideLoading();
                return (0, i.f)();
            }),
            getMomentsDesc(e) {
                var { describes: s } = this;
                return e.map((e) => s[e].content).join('\n');
            },
            handleDescribeChoose(e) {
                this.standardLogClick(e);
                var { index: s } = (0, i.g)(e);
                var { describes: a, describeCount: o } = this;
                var { describeChooseList: c } = this.staticData;
                var { choose: r } = a[s];
                if (r) {
                    this.setData(
                        a.reduce(
                            (e, s, t) => (s.choose > r && (e['describes[' + t + '].choose'] = s.choose - 1), e),
                            t(t({}, 'describes[' + s + '].choose', false), 'describeCount', o - 1)
                        )
                    );
                    Object.assign(this.staticData, {
                        describeChooseList: c.filter((e) => e !== s)
                    });
                } else {
                    var n = o + 1;
                    if (!(this.getMomentsDesc(c.concat([s])).length <= 1500)) {
                        return this.$showToast({
                            title: '最多支持1500个字'
                        });
                    }
                    Object.assign(this.staticData, {
                        describeChooseList: c.concat([s])
                    });
                    this.setData(t(t({}, 'describes[' + s + '].choose', n), 'describeCount', n));
                }
            },
            handleChoose(e) {
                this.standardLogClick(e);
                var { index: s } = (0, i.g)(e);
                var { medias: a, videoCount: o, imgCount: c } = this;
                var { choose: r, disable: n, isVideo: d } = a[s];
                var h = {};
                n
                    ? d
                        ? this.$showToast({
                              title: '最多选择1个视频'
                          })
                        : this.$showToast({
                              title: '最多选择20张图片'
                          })
                    : (r
                          ? (d
                                ? (Object.assign(h, {
                                      videoCount: o - 1
                                  }),
                                  a.reduce(
                                      (e, s, t) => (
                                          s.isVideo
                                              ? ((e['medias[' + t + '].choose'] = false), (e['medias[' + t + '].disable'] = false))
                                              : s.choose > r && (e['medias[' + t + '].choose'] = s.choose - 1),
                                          e
                                      ),
                                      h
                                  ))
                                : (Object.assign(h, {
                                      imgCount: c - 1
                                  }),
                                  a.reduce(
                                      (e, s, t) => (
                                          s.choose > r && (e['medias[' + t + '].choose'] = s.choose - 1), 20 !== c || s.isVideo || (e['medias[' + t + '].disable'] = false), e
                                      ),
                                      h
                                  )),
                            Object.assign(h, t({}, 'medias[' + s + '].choose', false)))
                          : (d
                                ? (Object.assign(h, {
                                      videoCount: o + 1
                                  }),
                                  a.reduce((e, s, t) => (s.isVideo && (e['medias[' + t + '].disable'] = true), e), h))
                                : (Object.assign(h, {
                                      imgCount: c + 1
                                  }),
                                  19 === c && a.reduce((e, s, t) => (s.isVideo || s.choose || (e['medias[' + t + '].disable'] = true), e), h)),
                            Object.assign(h, t(t({}, 'medias[' + s + '].choose', o + c + 1), 'medias[' + s + '].disable', false))),
                      this.setData(h));
            },
            handleBack: (0, i._)(function (e) {
                this.standardLogClick(e);
                (0, i.dy)();
                return (0, i.f)();
            }),
            handleAddByAlbum(e) {
                this.standardLogClick(e);
                (0, i.O)({
                    url: i.L.addActivityFeaturedMaterialGuide
                });
            },
            handleCancel() {
                var that = this;
                this.$click({
                    page_el_sn: '5896492'
                });
                var { momentsDesc: s, momentsResourceList: t, activityNo: a } = this.prepareCreateParams();
                var { notRelated: o } = this.staticData;
                if (t.length < 1) {
                    return this.$showToast({
                        icon: 'none',
                        title: '请至少上传1张图片或1个视频'
                    });
                }
                this.createMoments(
                    this.getCreateParams({
                        momentsDesc: s,
                        momentsResourceList: t,
                        activityNo: o ? '' : a
                    })
                )
                    .then(
                        (0, i._)(function (s) {
                            var {
                                result: { status: t }
                            } = s;
                            that.handleCreateMomentSuccess({
                                status: t
                            });
                            var a = that.$eventChannel;
                            var o = a.emit;
                            return (0, i.f)(that.getMomentsId(), function (e) {
                                o.call(a, 43, {
                                    momentsId: e
                                });
                            });
                        })
                    )
                    .catch(i.e);
            },
            handleCreateMomentSuccess(e) {
                var { status: s } = void 0 === e ? {} : e;
                this.setData({
                    successDesc: 1 === s ? '快团团App动态已发布' : '团购素材和快团团App动态已发布',
                    showSuccessPopup: true
                });
            },
            prepareCreateParams() {
                var { describeChooseList: e } = this.staticData;
                var { medias: s } = this;
                var { collection_activity_no: t } = this.$query;
                return {
                    activityNo: t,
                    momentsDesc: this.getMomentsDesc(e),
                    momentsResourceList: s
                        .filter((e) => e.choose)
                        .sort((e, s) => (s.isVideo || (!e.isVideo && s.choose > e.choose) ? 1 : e.isVideo || (!s.isVideo && s.choose > e.choose) ? -1 : 0))
                        .map((e) =>
                            e.isVideo
                                ? {
                                      url: e.url,
                                      content: e.url,
                                      type: 1,
                                      cover: e.poster
                                  }
                                : {
                                      url: e.url,
                                      type: 0
                                  }
                        )
                };
            },
            handleConfirm() {
                var { describeCount: t, imgCount: a, videoCount: o } = this;
                if (t || a || o) {
                    this.$click({
                        page_el_sn: '5896491'
                    });
                    var { notRelated: c } = this.staticData;
                    this.$eventChannel.emitPromise(
                        23,
                        s(
                            s({}, this.prepareCreateParams()),
                            {},
                            {
                                notRelated: c
                            }
                        )
                    );
                    this.$eventChannel.cancel(42);
                    this.$eventChannel.onceOnShow(42, (s) => {
                        var { momentsId: t } = s;
                        var i = e(s, n);
                        this.momentsId = t;
                        this.handleCreateMomentSuccess(i);
                    });
                    (0, i.O)({
                        url: i.L.xcAddMaterial
                    });
                } else {
                    this.$showToast({
                        title: '请选择文案、图片或视频'
                    });
                }
            },
            handleToWeb(e) {
                this.standardLogClick(e);
                (0, i.eC)({
                    path: c.h.xcAddByActivity
                });
            },
            handleCloseSuccessPopup(e) {
                this.standardLogClick(e);
                this.setData({
                    showSuccessPopup: false
                });
                this.momentsId = null;
                var { describes: t, medias: i } = this;
                this.setData(
                    s(
                        s(
                            {
                                imgCount: 0,
                                videoCount: 0,
                                describeCount: 0
                            },
                            t.reduce((e, s, t) => ((e['describes[' + t + '].choose'] = false), (e['describes[' + t + '].disable'] = false), e), {})
                        ),
                        i.reduce((e, s, t) => ((e['medias[' + t + '].choose'] = false), (e['medias[' + t + '].disable'] = false), e), {})
                    )
                );
                Object.assign(this.staticData, {
                    describeChooseList: []
                });
            },
            handlePreview(e) {
                var { index: s } = (0, i.g)(e);
                this.setData({
                    showMediaPreviewer: true,
                    previewIndex: 0,
                    previewMedias: [this.medias[s]]
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreateSub/pages/xcAddByActivity/xcAddByActivity.js'
    }
);
require('./packageCreateSub/pages/xcAddByActivity/xcAddByActivity.js');
