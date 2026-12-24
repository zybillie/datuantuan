$gwx19_XC_38 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_38 || [];
        function gz$gwx19_XC_38_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_38_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_38_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_38_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIntroduce']],
                    [1, '个人介绍'],
                    [1, '帮卖必看']
                ]);
                Z([3, 'b4x']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'imageContentList']], [3, 'length']]
                ]);
                Z([3, 'handleFirstContentBlur']);
                Z([3, '40']);
                Z([3, '5000']);
                Z([3, 'textarea']);
                Z([3, 'b4y']);
                Z([3, '-1']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'isIntroduce']],
                    [1, '例如：基本背景、选品规则、社群理念等等…'],
                    [1, '例如：基本背景、选品规则、社群理念等等…']
                ]);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'imageContentList']]);
                Z([3, 'unique']);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'DESCRIBE']]
                ]);
                Z([3, 'L']);
                Z([3, 'handleStandardBlur']);
                Z(z[5]);
                Z(z[6]);
                Z([a, [3, 'imageContentMap.'], [[7], [3, 'item']], [3, '.contentList[0]']]);
                Z([[6], [[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'contentList']], [1, 0]]);
                Z(z[7]);
                Z(z[8]);
                Z(z[9]);
                Z(z[10]);
                Z(z[11]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'POSTER']]
                ]);
                Z([3, 'handlePosterClick']);
                Z(z[19][2]);
                Z([3, 'widthFix']);
                Z(z[20]);
                Z([
                    [2, '==='],
                    [[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'type']],
                    [[6], [[7], [3, 'IntroMediaType']], [3, 'THUMBNAIL']]
                ]);
                Z([3, 'addThumbnailByItem']);
                Z([3, 'positionDelete']);
                Z([3, 'handleThumbnailClick']);
                Z([a, z[19][1], z[19][2], [3, '.contentList']]);
                Z(z[19][2]);
                Z([[6], [[6], [[7], [3, 'imageContentMap']], [[7], [3, 'item']]], [3, 'contentList']]);
                Z([1, 24]);
                Z([1, 196]);
                Z(z[39]);
                Z([1, 100]);
                Z([3, '138']);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_38_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_38_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_38 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_38 = true;
        var x = ['./packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxml', '../../$/s.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_38_1();
            var aVDB = _n('r');
            _rz(z, aVDB, 'style', 0, e, s, gg);
            var tWDB = e_[x[0]].j;
            var eXDB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aVDB, eXDB);
            var bYDB = _n('v');
            _rz(z, bYDB, 'class', 2, e, s, gg);
            var oZDB = _v();
            _(bYDB, oZDB);
            if (_oz(z, 3, e, s, gg)) {
                oZDB.wxVkey = 1;
                var x1DB = _mz(
                    z,
                    'f3',
                    [
                        'autoHeight',
                        -1,
                        'autoFocus',
                        -1,
                        'bindblur',
                        4,
                        'cursorSpacing',
                        1,
                        'data-maxlength',
                        2,
                        'inputType',
                        3,
                        'inputareaClass',
                        4,
                        'maxlength',
                        5,
                        'placeholder',
                        6,
                        'placeholderStyle',
                        7
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(oZDB, x1DB);
            }
            var o2DB = _v();
            _(bYDB, o2DB);
            var f3DB = function (h5DB, c4DB, o6DB, gg) {
                var o8DB = _v();
                _(o6DB, o8DB);
                if (_oz(z, 14, h5DB, c4DB, gg)) {
                    o8DB.wxVkey = 1;
                    var l9DB = _mz(
                        z,
                        'f3',
                        [
                            'autoHeight',
                            -1,
                            'autoFocus',
                            -1,
                            'bindblur',
                            15,
                            'bindinput',
                            1,
                            'cursorSpacing',
                            2,
                            'data-maxlength',
                            3,
                            'data-path',
                            4,
                            'initValue',
                            5,
                            'inputType',
                            6,
                            'inputareaClass',
                            7,
                            'maxlength',
                            8,
                            'placeholder',
                            9,
                            'placeholderStyle',
                            10
                        ],
                        [],
                        h5DB,
                        c4DB,
                        gg
                    );
                    _(o8DB, l9DB);
                } else if (_oz(z, 26, h5DB, c4DB, gg)) {
                    o8DB.wxVkey = 2;
                    var a0DB = _mz(z, 'a', ['noProcessUrl', -1, 'bindtap', 27, 'data-unique', 1, 'mode', 2, 'src', 3], [], h5DB, c4DB, gg);
                    _(o8DB, a0DB);
                } else if (_oz(z, 31, h5DB, c4DB, gg)) {
                    o8DB.wxVkey = 3;
                    var tAEB = _mz(
                        z,
                        'ee',
                        [
                            'data-no-confirm',
                            -1,
                            'noPreview',
                            -1,
                            'bind:addImage',
                            32,
                            'bind:deleteGallery',
                            1,
                            'bind:onImgClick',
                            2,
                            'data-path',
                            3,
                            'data-unique',
                            4,
                            'galleryUrl',
                            5,
                            'grap',
                            6,
                            'itemHeight',
                            7,
                            'itemWidth',
                            8,
                            'length',
                            9
                        ],
                        [],
                        h5DB,
                        c4DB,
                        gg
                    );
                    _(o8DB, tAEB);
                }
                o8DB.wxXCkey = 1;
                o8DB.wxXCkey = 3;
                o8DB.wxXCkey = 3;
                o8DB.wxXCkey = 3;
                return o6DB;
            };
            o2DB.wxXCkey = 4;
            _2z(z, 12, f3DB, e, s, gg, o2DB, 'item', 'index', 'unique');
            oZDB.wxXCkey = 1;
            oZDB.wxXCkey = 3;
            _(aVDB, bYDB);
            var eBEB = _n('t');
            _rz(z, eBEB, 'deltaHeight', 42, e, s, gg);
            _(aVDB, eBEB);
            var bCEB = _n('t');
            _(aVDB, bCEB);
            _ic(x[1], e_, x[0], e, s, aVDB, gg);
            tWDB.pop();
            _(r, aVDB);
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
                g = '$gwx19_XC_38';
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
    $gwx19_XC_38();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxml'] = [
        $gwx19_XC_38,
        './packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxml'] = $gwx19_XC_38(
        './packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.js';
define(
    'packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.js',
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
        var t = require('../../../c');
        var n = require('../../$/a5');
        var i = require('../../c');
        var a = require('../../$/aa');
        var r = require('../../$/f');
        var o = require('../../$/m');
        var s = require('../../$/gx');
        (0, n.p)({
            pageProperties: i.a8,
            mixins: [a.m, t.hm, r.a, o.m],
            data: {
                IntroMediaType: s.I,
                isIntroduce: true
            },
            onLoad() {
                this.$eventChannel.on(299, (e) => {
                    var { textImg: t, isIntroduce: n } = e;
                    var { imageContentList: i, imageContentMap: a } = this.formatImageTextVos(t);
                    this.setData({
                        imageContentList: i,
                        imageContentMap: a,
                        isIntroduce: n
                    });
                });
            },
            formatImageTextVos(n) {
                var i = {};
                return {
                    imageContentList: n.map((n) => {
                        var a = (0, t.bO)();
                        var r = e(
                            e({}, n),
                            {},
                            {
                                unique: a
                            }
                        );
                        if (n.type === s.I.THUMBNAIL) {
                            Object.assign(r, {
                                contentList: n.contentList.map((e) => ({
                                    url: e
                                }))
                            });
                        }
                        i[a] = r;
                        return a;
                    }),
                    imageContentMap: i
                };
            },
            handleAddItemContent(e) {
                var { index: n } = (0, t.g)(e);
                this.setData({
                    editIndex: n
                });
                this.handleShowOperatePanel({
                    options: [
                        {
                            title: '向下添加大图',
                            key: s.I.POSTER
                        },
                        {
                            title: '向下添加小图',
                            key: s.I.THUMBNAIL
                        },
                        {
                            title: '向下添加文字',
                            key: s.I.DESCRIBE
                        }
                    ],
                    type: o.O.IMAGE_CONTENT
                });
            },
            handleSubmit: (0, t._)(function () {
                var that = this;
                var { imageContentList: n, imageContentMap: a, isIntroduce: r } = that;
                var o = n
                    .filter((e) => {
                        var { contentList: t } = a[e];
                        return t.filter((e) => e).length;
                    })
                    .map((e) => {
                        var { contentList: t, type: n } = a[e];
                        return {
                            type: n,
                            contentList: n === s.I.THUMBNAIL ? t.map((e) => e.url) : t
                        };
                    });
                that.$showLoading({
                    title: '保存中'
                });
                return (0, t.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/rec_owner_group/create_hsell_circle_intro',
                            method: 'POST',
                            $c: true,
                            $s: true,
                            data: {
                                scene: r ? i.a1.PERSONAL : i.a1.HELPSELL,
                                textImg: o
                            }
                        })
                        .catch(t.e),
                    function (n) {
                        n = n || {};
                        that.$hideLoading();
                        return (0, t.D)(function () {
                            if (n && n.success) {
                                return (0, t.f)(
                                    (0, t.aj)({
                                        title: '保存成功'
                                    }),
                                    function () {
                                        that.$eventChannel.emitPromise(298, {
                                            textImg: o
                                        });
                                        (0, t.dy)();
                                    }
                                );
                            }
                        });
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.js'
    }
);
require('./packageHelpSell/pages/helpSellRelationIntroduce/helpSellRelationIntroduce.js');
