$gwx11_XC_2 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_2 || [];
        function gz$gwx11_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'setDataBooleanChange']);
                Z([3, 'cvy']);
                Z([3, 'show']);
                Z([[7], [3, 'show']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1;
        }
        function gz$gwx11_XC_2_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'apx']);
                Z([3, 'stick-top']);
                Z([3, 'handleFilter']);
                Z([3, 'handleSearch']);
                Z([[7], [3, 'logs']]);
                Z([3, 'bk6']);
                Z([[7], [3, 'useCustomList']]);
                Z([[8], 'goodsList', [[7], [3, 'customList']]]);
                Z([3, 'list-item']);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '&&'],
                            [[7], [3, 'keyWords']],
                            [
                                [2, '!'],
                                [[7], [3, 'loading']]
                            ]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsList']], [3, 'length']]
                    ]
                ]);
                Z([a, [3, '未找到“'], [[7], [3, 'keyWords']], [3, '”相关素材']]);
                Z([3, 'search']);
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
                            [[7], [3, 'hasMore']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'goodsList']], [3, 'length']]
                    ]
                ]);
                Z([[7], [3, 'customEmpty']]);
                Z([3, 'empty-list-desc']);
                Z([3, 'loadMoreData']);
                Z(z[3]);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, '#ffffff']);
                Z([3, '']);
                Z([
                    [9],
                    [[9], [[9], [[8], 'goodsList', [[7], [3, 'goodsList']]], [[8], 'showPrice', [[7], [3, 'showPrice']]]], [[8], 'logs', [[7], [3, 'logs']]]],
                    [[8], 'newMomentsId', [[7], [3, 'newMomentsId']]]
                ]);
                Z(z[8]);
                Z(z[8]);
                Z([3, 'goodsListIndex']);
                Z([[7], [3, 'goodsList']]);
                Z([3, 'id']);
                Z([3, 'dx8']);
                Z([[6], [[7], [3, 'logs']], [3, 'listItemImpr']]);
                Z([3, 'handleItemClick']);
                Z([
                    a,
                    [3, 'abe '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'newMomentsId']],
                            [[6], [[7], [3, 'item']], [3, 'id']]
                        ],
                        [1, 'highlight-item'],
                        [1, '']
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'id']]);
                Z([[6], [[7], [3, 'item']], [3, 'choose']]);
                Z([3, 'chb']);
                Z([[7], [3, 'showPrice']]);
                Z([[6], [[6], [[7], [3, 'item']], [3, 'goodsInfo']], [3, 'maxPriceYuan']]);
                Z([3, 'imgs']);
                Z([[6], [[7], [3, 'item']], [3, 'momentsResourceList']]);
                Z([3, 'url']);
                Z([
                    [2, '<'],
                    [[7], [3, 'index']],
                    [1, 5]
                ]);
                Z([3, 'handlePreviewImg']);
                Z([3, 'uz']);
                Z([[7], [3, 'goodsListIndex']]);
                Z([[7], [3, 'index']]);
                Z([3, 'aef']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'imgs']], [3, 'type']],
                        [1, 1]
                    ],
                    [[6], [[7], [3, 'imgs']], [3, 'coverUrl']],
                    [[6], [[7], [3, 'imgs']], [3, 'url']]
                ]);
                Z([3, '122']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'imgs']], [3, 'type']],
                    [1, 1]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 4]
                    ],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'item']], [3, 'momentsResourceList']], [3, 'length']],
                        [1, 5]
                    ]
                ]);
                Z([[7], [3, 'showMediaPreviewer']]);
                Z([3, 'setDataBooleanChange']);
                Z([[7], [3, 'previewIndex']]);
                Z([3, 'showMediaPreviewer']);
                Z([[7], [3, 'momentsImgaes']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_2);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_2 = true;
        var x = ['./packageCreateSub/b/j/a.wxml', './packageCreateSub/b/k/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_2_1();
            var hMB = _mz(z, 'v', ['bindtap', 0, 'class', 1, 'data-path', 1], [], e, s, gg);
            var oNB = _v();
            _(hMB, oNB);
            if (_oz(z, 3, e, s, gg)) {
                oNB.wxVkey = 1;
            }
            oNB.wxXCkey = 1;
            _(r, hMB);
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
        d_[x[1]]['list-item'] = function (e, s, r, gg) {
            var z = gz$gwx11_XC_2_2();
            var b = x[1] + ':list-item';
            r.wxVkey = b;
            gg.f = $gdc(f_['./packageCreateSub/b/k/a.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[1]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _v();
                _(r, oB);
                var xC = function (fE, oD, cF, gg) {
                    var oH = _mz(z, 'e', ['useNew', -1, 'class', 27, 'log', 1], [], fE, oD, gg);
                    var cI = _mz(z, 'v', ['catchtap', 29, 'class', 1, 'data-id', 2], [], fE, oD, gg);
                    var oJ = _v();
                    _(cI, oJ);
                    if (_oz(z, 32, fE, oD, gg)) {
                        oJ.wxVkey = 1;
                    }
                    var lK = _n('v');
                    _rz(z, lK, 'class', 33, fE, oD, gg);
                    var aL = _v();
                    _(lK, aL);
                    if (_oz(z, 34, fE, oD, gg)) {
                        aL.wxVkey = 1;
                        var tM = _v();
                        _(aL, tM);
                        if (_oz(z, 35, fE, oD, gg)) {
                            tM.wxVkey = 1;
                        }
                        tM.wxXCkey = 1;
                    }
                    var eN = _v();
                    _(lK, eN);
                    var bO = function (xQ, oP, oR, gg) {
                        var cT = _v();
                        _(oR, cT);
                        if (_oz(z, 39, xQ, oP, gg)) {
                            cT.wxVkey = 1;
                            var hU = _mz(z, 'v', ['catchtap', 40, 'class', 1, 'data-goods-list-index', 2, 'data-index', 3], [], xQ, oP, gg);
                            var oX = _mz(z, 'nc', ['externalClass', 44, 'src', 1, 'width', 2], [], xQ, oP, gg);
                            _(hU, oX);
                            var oV = _v();
                            _(hU, oV);
                            if (_oz(z, 47, xQ, oP, gg)) {
                                oV.wxVkey = 1;
                            }
                            var cW = _v();
                            _(hU, cW);
                            if (_oz(z, 48, xQ, oP, gg)) {
                                cW.wxVkey = 1;
                            }
                            oV.wxXCkey = 1;
                            cW.wxXCkey = 1;
                            _(cT, hU);
                        }
                        cT.wxXCkey = 1;
                        cT.wxXCkey = 3;
                        return oR;
                    };
                    eN.wxXCkey = 4;
                    _2z(z, 37, bO, fE, oD, gg, eN, 'imgs', 'index', 'url');
                    aL.wxXCkey = 1;
                    _(cI, lK);
                    oJ.wxXCkey = 1;
                    _(oH, cI);
                    _(cF, oH);
                    return cF;
                };
                oB.wxXCkey = 4;
                _2z(z, 25, xC, e, s, gg, oB, 'item', 'goodsListIndex', 'id');
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_2_2();
            var lQB = _n('v');
            _rz(z, lQB, 'class', 0, e, s, gg);
            var aRB = _n('slot');
            _rz(z, aRB, 'name', 1, e, s, gg);
            _(lQB, aRB);
            var tSB = _mz(z, 'nb', ['bind:onFilter', 2, 'bind:onSearch', 1, 'logs', 2], [], e, s, gg);
            _(lQB, tSB);
            _(r, lQB);
            var eTB = _n('v');
            _rz(z, eTB, 'class', 5, e, s, gg);
            var bUB = _v();
            _(eTB, bUB);
            if (_oz(z, 6, e, s, gg)) {
                bUB.wxVkey = 1;
                var oVB = _v();
                _(bUB, oVB);
                var xWB = _oz(z, 8, e, s, gg);
                var oXB = _gd(x[1], xWB, e_, d_);
                if (oXB) {
                    var fYB = _1z(z, 7, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    oVB.wxXCkey = 3;
                    oXB(fYB, fYB, oVB, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(xWB, x[1], 3, 56);
                }
            } else if (_oz(z, 9, e, s, gg)) {
                bUB.wxVkey = 2;
                var cZB = _mz(z, 'bw', ['hintText', 10, 'type', 1], [], e, s, gg);
                _(bUB, cZB);
            } else if (_oz(z, 12, e, s, gg)) {
                bUB.wxVkey = 3;
                var h1B = _n('bw');
                var o2B = _v();
                _(h1B, o2B);
                if (_oz(z, 13, e, s, gg)) {
                    o2B.wxVkey = 1;
                    var c3B = _n('slot');
                    _rz(z, c3B, 'name', 14, e, s, gg);
                    _(o2B, c3B);
                } else {
                    o2B.wxVkey = 2;
                }
                o2B.wxXCkey = 1;
                _(bUB, h1B);
            } else {
                bUB.wxVkey = 4;
                var o4B = _mz(z, 's', ['bind:loadMore', 15, 'bind:onSearch', 1, 'hasMore', 2, 'loading', 3, 'noMoreBgColor', 4, 'noMoreText', 5], [], e, s, gg);
                var l5B = _v();
                _(o4B, l5B);
                var a6B = _oz(z, 22, e, s, gg);
                var t7B = _gd(x[1], a6B, e_, d_);
                if (t7B) {
                    var e8B = _1z(z, 21, e, s, gg) || {};
                    var cur_globalf = gg.f;
                    l5B.wxXCkey = 3;
                    t7B(e8B, e8B, l5B, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(a6B, x[1], 3, 692);
                }
                _(bUB, o4B);
            }
            bUB.wxXCkey = 1;
            bUB.wxXCkey = 3;
            bUB.wxXCkey = 3;
            bUB.wxXCkey = 3;
            _(r, eTB);
            var oPB = _v();
            _(r, oPB);
            if (_oz(z, 49, e, s, gg)) {
                oPB.wxVkey = 1;
                var b9B = _mz(z, 'm8', ['enableWXPreview', -1, 'bindclose', 50, 'current', 1, 'data-path', 2, 'sources', 3], [], e, s, gg);
                _(oPB, b9B);
            }
            oPB.wxXCkey = 1;
            oPB.wxXCkey = 3;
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
                g = '$gwx11_XC_2';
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
    $gwx11_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/b/j/a.wxml'] = [$gwx11_XC_2, './packageCreateSub/b/j/a.wxml'];
} else {
    __wxAppCode__['packageCreateSub/b/j/a.wxml'] = $gwx11_XC_2('./packageCreateSub/b/j/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/b/k/a.wxml'] = [$gwx11_XC_2, './packageCreateSub/b/k/a.wxml'];
} else {
    __wxAppCode__['packageCreateSub/b/k/a.wxml'] = $gwx11_XC_2('./packageCreateSub/b/k/a.wxml');
}
__wxRoute = 'packageCreateSub/b/j/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/b/j/a.js';
define(
    'packageCreateSub/b/j/a.js',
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
        (0, e.p)({
            b: [e.a],
            p: {},
            d: {
                show: false
            },
            lifetimes: {
                attached() {}
            },
            m: {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreateSub/b/j/a.js'
    }
);
require('./packageCreateSub/b/j/a.js');
__wxRoute = 'packageCreateSub/b/k/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/b/k/a.js';
define(
    'packageCreateSub/b/k/a.js',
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
        var s = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var i = require('../../c');
        (0, e.p)({
            b: [e.cd, e.a, i.b],
            options: {
                multipleSlots: true
            },
            p: {
                showPrice: [2, true],
                logs: [3, {}],
                initialChooseList: [
                    4,
                    [],
                    function (t) {
                        this.s(this.getGoodsListChooseIndex(this.goodsList, t));
                    }
                ],
                xcNickname: [0, ''],
                customEmpty: [2, false],
                newMomentsId: [0, ''],
                singular: [2, false]
            },
            d: {
                defaultImg: (0, e.ed)(),
                useCustomList: false,
                showMediaPreviewer: false,
                momentsImgaes: [],
                previewIndex: 0,
                customList: []
            },
            m: {
                getChooseGoods() {
                    var { chooseList: t } = this;
                    var { goodsMap: s } = this.staticData;
                    return {
                        chooseList: t,
                        goodsList: t.map((t) => s[t]),
                        noPriceGoodsList: t.filter((t) => !(0, e.k)(s, '[' + t + '].goodsInfo.maxPriceYuan')).map((t) => s[t])
                    };
                },
                setCustomList(t) {
                    var { momentsInfoList: e, goodsList: i } = t;
                    var o = i || e.map((t) => this.getSearchModel().formatItem(t));
                    this.s(
                        s(
                            {
                                useCustomList: true,
                                customList: o
                            },
                            this.getGoodsListChooseIndex(o, this.chooseList, 'customList')
                        )
                    );
                },
                hideCustomList() {
                    this.s({
                        useCustomList: false
                    });
                },
                handleToggleSelectAll(t) {
                    var { goodsList: s } = this;
                    if (t) {
                        this.s(
                            this.getGoodsListChooseIndex(
                                s,
                                s.map((t) => t.id)
                            )
                        );
                    } else {
                        this.s(this.getGoodsListChooseIndex(s, []));
                    }
                    this.triggerListChangeEvent();
                },
                handleItemClick(t) {
                    var { id: s, type: i } = (0, e.g)(t);
                    var { chooseList: o } = this;
                    this.t('onItemClick', {
                        isSelect: o.indexOf(s) > -1,
                        id: s,
                        type: i
                    });
                },
                handleItemSelect(t, e) {
                    var { chooseList: i, customList: o, goodsList: a, singular: h } = this;
                    if (!(i.length > 0 && h) && -1 === i.indexOf(t)) {
                        var d = 'unShift' === e ? [t].concat(i) : i.concat(t);
                        this.s(s(s({}, this.getGoodsListChooseIndex(a, d)), this.getGoodsListChooseIndex(o, d, 'customList')));
                        this.triggerListChangeEvent();
                    }
                },
                handleItemNotSelect(t) {
                    var { customList: e, chooseList: i, goodsList: o } = this;
                    if (i.indexOf(t) > -1) {
                        var a = i.filter((s) => s !== t);
                        this.s(s(s({}, this.getGoodsListChooseIndex(o, a)), this.getGoodsListChooseIndex(e, a, 'customList')));
                        this.triggerListChangeEvent();
                    }
                },
                handleToggleChoose(t) {
                    var { isSelect: s, id: i } = (0, e.g)(t);
                    s ? this.handleItemNotSelect(i) : this.handleItemSelect(i);
                },
                handleToDetail(t) {
                    var { id: s } = (0, e.g)(t);
                    this.$addNextShowCallback(() => {
                        this.queryMomentsDetail(s);
                    });
                    (0, e.O)({
                        url: e.L.xcMaterialDetail,
                        params: {
                            moments_id: s
                        }
                    });
                },
                queryMomentsDetail: (0, e._)(function (o) {
                    var that = this;
                    return (0, e.f)(
                        that
                            .$baseRequest(
                                s(
                                    s({}, i.q),
                                    {},
                                    {
                                        data: {
                                            moments_id: o
                                        }
                                    }
                                )
                            )
                            .catch(e.e),
                        function (e) {
                            var { result: i = {} } = e || {};
                            if (i && i.momentsInfoVo) {
                                var o;
                                var { momentsInfoVo: h = {} } = i;
                                var d = that.getSearchModel().formatItem(h);
                                var { goodsList: r } = that;
                                r.forEach((t, s) => {
                                    if (t.id === d.id) {
                                        o = s;
                                    }
                                });
                                if (o >= 0) {
                                    that.s(t({}, 'goodsList[' + o + ']', s(s({}, r[o]), d)));
                                }
                            }
                        }
                    );
                }),
                handlePreviewImg(t) {
                    var { index: s, goodsListIndex: i } = (0, e.g)(t);
                    var { useCustomList: o, customList: a, goodsList: h } = this;
                    var d = (o ? a : h)[i].momentsResourceList;
                    this.s({
                        showMediaPreviewer: true,
                        previewIndex: s,
                        momentsImgaes: d.map((t) => {
                            var { url: s, type: e, coverUrl: i } = t;
                            return 1 === e
                                ? {
                                      url: s,
                                      type: 'video',
                                      poster: i
                                  }
                                : {
                                      url: s,
                                      type: 'image'
                                  };
                        })
                    });
                },
                handleScrollTop() {
                    (0, e.gi)(this, '.highlight-item', {
                        skipNavBar: true
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreateSub/b/k/a.js'
    }
);
require('./packageCreateSub/b/k/a.js');
