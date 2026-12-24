$gwx10_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_13 || [];
        function gz$gwx10_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'goodsId']],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'goodsInfo']], [3, 'goodsMaterialType']],
                        [[6], [[7], [3, 'GOODS_MATERIAL_TYPE']], [3, 'SYNCHRONIZE']]
                    ]
                ]);
                Z([
                    [2, '>'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'reserveQuantity']],
                    [1, 0]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1;
        }
        function gz$gwx10_XC_13_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [3, '添加'],
                    [
                        [2, '?:'],
                        [[7], [3, 'isFromLuckyWheel']],
                        [1, '奖品'],
                        [1, '赠品']
                    ]
                ]);
                Z([3, 'dru']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isFromLuckyWheel']]
                ]);
                Z([3, 'gw']);
                Z([3, 'changeShowSelectCategoryPanel']);
                Z([[7], [3, 'canPassQualification']]);
                Z([[7], [3, 'qualificationCheckType']]);
                Z([[7], [3, 'missingQualificationAuditing']]);
                Z([[7], [3, 'qualificationMsg']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'showCategoryName']]);
                Z([[7], [3, 'isFromLuckyWheel']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'prizeModelId']],
                    [[6], [[7], [3, 'goodsInfo']], [3, 'totalQuantity']]
                ]);
                Z([[7], [3, 'goodsInfo']]);
                Z([3, '售']);
                Z([3, 'handleImgChange']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'goodsImg']]);
                Z([1, 212]);
                Z(z[17]);
                Z([[6], [[7], [3, 'goodsPropTemplateList']], [3, 'length']]);
                Z([3, 'gt']);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'categoryInfo']]);
                Z([[6], [[7], [3, 'goodsInfo']], [3, 'isDroneRegulatedGoods']]);
                Z([[7], [3, 'goodsPropDataMp']]);
                Z([[7], [3, 'goodsPropTemplateList']]);
                Z([3, 'goods-property-list']);
                Z([3, '152']);
                Z([3, 'submit']);
                Z([3, 'ha']);
                Z([3, 'gs']);
                Z([3, 'gq']);
                Z(z[21]);
                Z([[7], [3, 'categoryScene']]);
                Z([[7], [3, 'showSelectCategoryPanel']]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_13 = true;
        var x = ['./packageCreate/a/o/a.wxml', './packageCreate/pages/addGiftEdit/addGiftEdit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_13_1();
            var fE3 = _v();
            _(r, fE3);
            if (_oz(z, 0, e, s, gg)) {
                fE3.wxVkey = 1;
                var cF3 = _v();
                _(fE3, cF3);
                if (_oz(z, 1, e, s, gg)) {
                    cF3.wxVkey = 1;
                }
                cF3.wxXCkey = 1;
            }
            fE3.wxXCkey = 1;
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
            var z = gz$gwx10_XC_13_2();
            var oH3 = _n('r');
            _rz(z, oH3, 'style', 0, e, s, gg);
            var oJ3 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oH3, oJ3);
            var lK3 = _n('v');
            _rz(z, lK3, 'class', 2, e, s, gg);
            var aL3 = _v();
            _(lK3, aL3);
            if (_oz(z, 3, e, s, gg)) {
                aL3.wxVkey = 1;
            }
            var eN3 = _mz(
                z,
                'li',
                [
                    'bind:handleCheck',
                    4,
                    'bind:select',
                    1,
                    'canPassQualification',
                    2,
                    'checkType',
                    3,
                    'missingQualificationAuditing',
                    4,
                    'qualificationMsg',
                    5,
                    'showCategoryName',
                    6
                ],
                [],
                e,
                s,
                gg
            );
            _(lK3, eN3);
            var tM3 = _v();
            _(lK3, tM3);
            if (_oz(z, 11, e, s, gg)) {
                tM3.wxVkey = 1;
                var bO3 = _v();
                _(tM3, bO3);
                if (_oz(z, 12, e, s, gg)) {
                    bO3.wxVkey = 1;
                }
                bO3.wxXCkey = 1;
            } else {
                tM3.wxVkey = 2;
                var oP3 = _mz(z, 'lf', ['goodsInfo', 13, 'groupName', 1], [], e, s, gg);
                _(tM3, oP3);
            }
            var xQ3 = _mz(z, 'cr', ['isRect', -1, 'bind:onImgChange', 15, 'data', 1, 'itemHeight', 2, 'itemWidth', 3], [], e, s, gg);
            _(lK3, xQ3);
            aL3.wxXCkey = 1;
            tM3.wxXCkey = 1;
            tM3.wxXCkey = 3;
            _(oH3, lK3);
            var cI3 = _v();
            _(oH3, cI3);
            if (_oz(z, 19, e, s, gg)) {
                cI3.wxVkey = 1;
                var oR3 = _mz(
                    z,
                    'lg',
                    ['bind:changeGoodsPropSelect', 20, 'categoryInfo', 1, 'disabled', 2, 'goodsPropDataMp', 3, 'goodsPropTemplateList', 4, 'id', 5],
                    [],
                    e,
                    s,
                    gg
                );
                _(cI3, oR3);
            }
            var fS3 = _n('t');
            _rz(z, fS3, 'deltaHeight', 26, e, s, gg);
            _(oH3, fS3);
            var cT3 = _mz(z, 'v', ['bindtap', 27, 'class', 1], [], e, s, gg);
            var hU3 = _n('t');
            _(cT3, hU3);
            _(oH3, cT3);
            var oV3 = _mz(z, 'lh', ['bind:close', 29, 'bind:select', 1, 'categoryInfo', 2, 'categoryScene', 3, 'show', 4], [], e, s, gg);
            _(oH3, oV3);
            var cW3 = _n('an');
            _rz(z, cW3, 'id', 34, e, s, gg);
            _(oH3, cW3);
            cI3.wxXCkey = 1;
            cI3.wxXCkey = 3;
            _(r, oH3);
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
                g = '$gwx10_XC_13';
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
    $gwx10_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/a/o/a.wxml'] = [$gwx10_XC_13, './packageCreate/a/o/a.wxml'];
} else {
    __wxAppCode__['packageCreate/a/o/a.wxml'] = $gwx10_XC_13('./packageCreate/a/o/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addGiftEdit/addGiftEdit.wxml'] = [$gwx10_XC_13, './packageCreate/pages/addGiftEdit/addGiftEdit.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addGiftEdit/addGiftEdit.wxml'] = $gwx10_XC_13('./packageCreate/pages/addGiftEdit/addGiftEdit.wxml');
}
__wxRoute = 'packageCreate/a/o/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/a/o/a.js';
define(
    'packageCreate/a/o/a.js',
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

        var r = require('../../c');
        (0, require('../../../c').p)({
            p: {
                goodsInfo: [3, {}],
                groupName: [0, '团']
            },
            d: {
                GOODS_MATERIAL_TYPE: r.h
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/a/o/a.js'
    }
);
require('./packageCreate/a/o/a.js');
__wxRoute = 'packageCreate/pages/addGiftEdit/addGiftEdit';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/addGiftEdit/addGiftEdit.js';
define(
    'packageCreate/pages/addGiftEdit/addGiftEdit.js',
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
        var t = require('../../../@babel/runtime/w');
        var o = require('../../$/a5');
        var a = require('../../../c');
        require('../../../n/bh/a');
        var s = require('../../c');
        var i = require('../../$/fw');
        var r = ['goodsPropDataMp'];
        var n = ['goodsPropDataMp'];
        var d = {
            sourceType: 0,
            goodsName: '',
            foreignGoodsId: '',
            externalSkuId: '',
            goodsDesc: '',
            totalQuantity: '',
            goodsImg: {
                url: ''
            },
            marketPrice: 0,
            marketPriceYuan: '',
            quantityType: 1,
            soldQuantity: 0,
            reserveQuantity: 0,
            quantity: 0,
            winRate: '',
            categoryInfo: {},
            categoryScene: null
        };
        (0, o.p)({
            mixins: [a.hm, s.J],
            pageProperties: s.K,
            cancelSetLogisticsMethod: null,
            data: {
                goodsInfo: t({}, d),
                goodsPropDataMp: {},
                isFromLuckyWheel: false,
                expressList: []
            },
            onLoad() {
                var { is_from_lucky_wheel: o } = this.$query;
                this.setData({
                    isFromLuckyWheel: !!o,
                    categoryScene: o ? 3 : 4
                });
                this.$eventChannel.once(54, (o) => {
                    var { goodsInfo: n = {}, expressList: g = [] } = o;
                    var l = (0, s.M)(n);
                    var { goodsPropDataMp: u } = l;
                    var c = e(l, r);
                    this.setData({
                        goodsInfo: t(
                            t(t({}, d), (0, a.dB)(n)),
                            {},
                            {
                                goodsImg: {
                                    url: n.goodsCover
                                }
                            },
                            c
                        ),
                        goodsPropDataMp: u,
                        expressList: g,
                        expressText: (0, i.g)(g)
                    });
                    this.gp(n.categoryInfo);
                });
            },
            handleQuantityChange(e) {
                var { value: o } = (0, a.g)(e);
                var { goodsInfo: i } = this;
                this.setData({
                    goodsInfo: t(t({}, i), (0, s.u)(o))
                });
            },
            submit() {
                var {
                    goodsInfo: {
                        goodsName: e,
                        marketPriceYuan: o,
                        totalQuantity: s = 0,
                        reserveQuantity: i = 0,
                        soldQuantity: r = 0,
                        quantityType: n,
                        externalSkuId: d,
                        categoryInfo: g,
                        wonQuantity: l,
                        winRate: u
                    },
                    goodsInfo: c,
                    isFromLuckyWheel: h,
                    expressList: y
                } = this;
                var p = s - i - r;
                var m = new a.bN();
                m.add('required', e, '请填写名称');
                m.add('required', null == g ? void 0 : g.catId, '请选择商品品类');
                this.gv(m);
                h
                    ? (m.add('required', s, '请输入奖品数量'),
                      m.add('onlyNumber', s, '奖品数量需为整数'),
                      m.add('minValue', s, 1, '奖品数量不能小于1'),
                      m.add('maxValue', s, 9999, '奖品数量不能大于9999'),
                      l && m.add('minValue', s, l, '奖品数量不能少于已发出的奖品数量'),
                      m.add('required', u, '请输入中奖概率'),
                      m.add('strictPrice', u, '请输入正确的中奖概率'),
                      m.add('moreThan', u, 0, '中奖概率不能小于0'),
                      m.add('maxValue', u, 100, '中奖概率不能大于100%'),
                      m.add('required', y.length, '请选择物流方式'))
                    : 1 !== n && m.add('minValue', p, 0, '数量需大于等于0');
                var L = m.validate();
                if (L)
                    this.$showToast({
                        title: L
                    });
                else if (this.validateQualification()) {
                    var I = this.getSubmitGoodsPropertyList();
                    this.$eventChannel.emitPromise(53, {
                        goodsInfo: t(
                            t({}, c),
                            {},
                            {
                                totalQuantity: s || 0,
                                externalSkuId: d,
                                marketPrice: o ? Math.round(100 * o) : 0,
                                quantity: s - i - r,
                                goodsPropertyList: I
                            }
                        ),
                        expressList: y
                    });
                    (0, a.dy)();
                }
            },
            handleGoodsImport() {
                this.$eventChannel.cancel(118);
                this.$eventChannel.onceOnShow(118, (o) => {
                    var { goodsLibraryList: i } = o;
                    var {
                        goodsName: r,
                        description: g,
                        quantity: l,
                        goodsCover: u,
                        minPriceYuan: c,
                        skuList: h,
                        materialId: y,
                        quantityType: p,
                        categoryInfo: m,
                        goodsPropertyList: L
                    } = i[0];
                    var I = (0, s.M)({
                        categoryInfo: m,
                        goodsPropertyList: L
                    });
                    var { goodsPropDataMp: f } = I;
                    var v = e(I, n);
                    this.setData({
                        goodsInfo: t(
                            t({}, d),
                            {},
                            {
                                sourceType: 1,
                                goodsName: (0, a.eK)(r, 15),
                                foreignGoodsId: y,
                                externalSkuId: h[0].externalSkuId || '',
                                goodsDesc: g,
                                totalQuantity: l,
                                goodsImg: {
                                    url: u
                                },
                                marketPrice: Math.round(100 * c),
                                marketPriceYuan: c,
                                quantityType: p,
                                categoryInfo: m,
                                goodsPropertyList: L
                            },
                            v
                        ),
                        goodsPropDataMp: f
                    });
                    this.gp(m);
                });
                (0, a.O)({
                    url: a.L.goodsLibrary,
                    params: {
                        back_import: 1,
                        disable_synchronize_msg: '暂不支持导入库存同步商品',
                        is_disable_mulSku: 1,
                        single_import: 1
                    }
                });
            },
            handleImgChange(e) {
                var { url: t } = (0, a.g)(e);
                this.setData({
                    'goodsInfo.goodsImg': {
                        url: t
                    }
                });
            },
            changeShowSelectCategoryPanel() {
                var { goodsInfo: e } = this;
                e.isDroneRegulatedGoods
                    ? this.$showToast({
                          title: '该商品发布后不支持修改品类与基本信息'
                      })
                    : this.setData({
                          showSelectCategoryPanel: true
                      });
            },
            changeLogistics() {
                var { expressList: e } = this;
                e.length
                    ? this.$showModal({
                          title: '确认要修改物流方式吗？',
                          content: '修改后，该转盘所有实物奖品均使用此物流方式',
                          cancelText: '再想想',
                          confirmText: '确认'
                      }).then((e) => {
                          var { confirm: t } = e;
                          if (t) {
                              this.gotoModifyLogistics();
                          }
                      })
                    : this.gotoModifyLogistics();
            },
            gotoModifyLogistics() {
                a.J.cancelEvent(62);
                if (this.cancelSetLogisticsMethod) {
                    this.cancelSetLogisticsMethod();
                }
                this.cancelSetLogisticsMethod = a.J.listenOnce(62, (e) => {
                    var { expressList: t = [] } = e;
                    this.setData({
                        expressList: t,
                        expressText: (0, i.g)(t)
                    });
                });
                var { expressList: e } = this;
                a.J.trigger(63, {
                    expressList: e,
                    canSelectMultiLogistics: true,
                    mentionManagerEnabled: false,
                    cannotSetShipping: true
                });
                (0, a.O)({
                    url: a.L.logisticsMethod
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/addGiftEdit/addGiftEdit.js'
    }
);
require('./packageCreate/pages/addGiftEdit/addGiftEdit.js');
