$gwx10_XC_20 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_20 || [];
        function gz$gwx10_XC_20_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '添加素材库']);
                Z([3, 'dsx']);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'showGoodsList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'loadMoreGoodsImage']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loadMoreError']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'showGoodsList']]);
                Z([3, 'index']);
                Z([3, 'imgUrl']);
                Z([[6], [[7], [3, 'item']], [3, 'goodsDetailImageUrls']]);
                Z([3, '*this']);
                Z([3, 'handleClickItem']);
                Z([3, 'uz']);
                Z([[7], [3, 'imgUrl']]);
                Z([3, 'sk']);
                Z(z[18]);
                Z([3, 'aspectFill']);
                Z([3, '165']);
                Z(z[17]);
                Z([[6], [[7], [3, 'selectMap']], [[7], [3, 'imgUrl']]]);
                Z([[6], [[7], [3, 'disableSelectMap']], [[7], [3, 'imgUrl']]]);
                Z([3, 's-']);
                Z([3, 'handleSelectAll']);
                Z([3, 'b-c']);
                Z([[7], [3, 'isAllSelected']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_20 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_20 = true;
        var x = ['./packageCreate/pages/addGoodsImage/addGoodsImage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_20_1();
            var cT0 = _n('r');
            _rz(z, cT0, 'style', 0, e, s, gg);
            var hU0 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cT0, hU0);
            var oV0 = _n('v');
            _rz(z, oV0, 'class', 2, e, s, gg);
            var cW0 = _v();
            _(oV0, cW0);
            if (_oz(z, 3, e, s, gg)) {
                cW0.wxVkey = 1;
                var oX0 = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loadMoreError', 2, 'loading', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
                var lY0 = _v();
                _(oX0, lY0);
                var aZ0 = function (e20, t10, b30, gg) {
                    var x50 = _v();
                    _(b30, x50);
                    var o60 = function (c80, f70, h90, gg) {
                        var cAAB = _mz(z, 'v', ['bindtap', 15, 'class', 1, 'data-url', 2], [], c80, f70, gg);
                        var lCAB = _n('j');
                        var aDAB = _mz(z, 'g', ['lazyLoad', -1, 'class', 18, 'externalClass', 1, 'mode', 2, 'resizeWidth', 3, 'src', 4], [], c80, f70, gg);
                        _(lCAB, aDAB);
                        _(cAAB, lCAB);
                        var tEAB = _n('m');
                        _rz(z, tEAB, 'select', 23, c80, f70, gg);
                        _(cAAB, tEAB);
                        var oBAB = _v();
                        _(cAAB, oBAB);
                        if (_oz(z, 24, c80, f70, gg)) {
                            oBAB.wxVkey = 1;
                        }
                        oBAB.wxXCkey = 1;
                        _(h90, cAAB);
                        return h90;
                    };
                    x50.wxXCkey = 4;
                    _2z(z, 13, o60, e20, t10, gg, x50, 'imgUrl', 'index', '*this');
                    return b30;
                };
                lY0.wxXCkey = 4;
                _2z(z, 10, aZ0, e, s, gg, lY0, 'item', 'index', 'index');
                _(cW0, oX0);
            }
            var eFAB = _n('v');
            _rz(z, eFAB, 'class', 25, e, s, gg);
            var bGAB = _mz(z, 'v', ['bindtap', 26, 'class', 1], [], e, s, gg);
            var oHAB = _n('m');
            _rz(z, oHAB, 'select', 28, e, s, gg);
            _(bGAB, oHAB);
            _(eFAB, bGAB);
            var xIAB = _n('t');
            _(eFAB, xIAB);
            _(oV0, eFAB);
            var oJAB = _n('t');
            _(oV0, oJAB);
            cW0.wxXCkey = 1;
            cW0.wxXCkey = 3;
            _(cT0, oV0);
            _(r, cT0);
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
                g = '$gwx10_XC_20';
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
    $gwx10_XC_20();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addGoodsImage/addGoodsImage.wxml'] = [$gwx10_XC_20, './packageCreate/pages/addGoodsImage/addGoodsImage.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addGoodsImage/addGoodsImage.wxml'] = $gwx10_XC_20('./packageCreate/pages/addGoodsImage/addGoodsImage.wxml');
}
__wxRoute = 'packageCreate/pages/addGoodsImage/addGoodsImage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/addGoodsImage/addGoodsImage.js';
define(
    'packageCreate/pages/addGoodsImage/addGoodsImage.js',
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
        var t = require('../../$/a5');
        var s = require('../../c');
        (0, t.p)({
            pageProperties: s.$,
            goodsList: [],
            filterMap: {},
            data: {
                disableSelectMap: {},
                isAllSelected: false,
                maxSize: 0,
                selectMap: {},
                curSelectedSize: 0,
                showGoodsList: [],
                hasMore: false,
                isLoading: false,
                loadMoreError: false
            },
            onLoad() {
                var that = this;
                this.$eventChannel.once(
                    227,
                    (0, e._)(function (s) {
                        var { imgMap: a, goodsList: o, maxSize: i, curSelectedSize: r, frontChainType: l, supplierUserNo: d, activityNo: n } = s;
                        that.goodsList = o;
                        that.setData({
                            disableSelectMap: a,
                            maxSize: i,
                            curSelectedSize: r,
                            frontChainType: l,
                            supplierUserNo: d,
                            activityNo: n
                        });
                        that.$showLoading({
                            title: '加载中'
                        });
                        return (0, e.f)(that.loadMoreGoodsImage().catch(e.e), function () {
                            that.$hideLoading();
                        });
                    })
                );
            },
            getIsAllSelected() {
                var { selectMap: e, showGoodsList: t } = this;
                var s = t.every((t) => t.goodsDetailImageUrls.every((t) => e[t]));
                this.setData({
                    isAllSelected: t.length === this.goodsList.length && s
                });
            },
            handleSelectAll() {
                var { isAllSelected: e, selectMap: t, maxSize: s, curSelectedSize: a, showGoodsList: o } = this;
                if (e) {
                    this.setData({
                        selectMap: {},
                        isAllSelected: false
                    });
                } else {
                    var i = Object.keys(t).filter((e) => t[e]).length + a;
                    o.forEach((e) => {
                        e.goodsDetailImageUrls.forEach((e) => {
                            t[e] || (i < s && (t[e] = true), i++);
                        });
                    });
                    if (i > s) {
                        this.$showToast({
                            title: '最多只能添加' + s + '个素材'
                        });
                    }
                    this.setData({
                        selectMap: t,
                        isAllSelected: i <= s && o.length === this.goodsList.length
                    });
                }
            },
            handleClickItem(t) {
                var { selectMap: s, maxSize: a, curSelectedSize: o } = this;
                var { url: i } = (0, e.g)(t);
                if (Object.keys(s).filter((e) => s[e]).length + o >= a && !s[i]) {
                    this.$showToast({
                        title: '最多只能添加' + a + '个素材'
                    });
                } else {
                    s[i] = !s[i];
                    this.setData({
                        selectMap: s
                    });
                    this.getIsAllSelected();
                }
            },
            handleSubmit() {
                var { selectMap: t, maxSize: s, curSelectedSize: a } = this;
                var o = Object.keys(t).filter((e) => t[e]);
                if (o.length) {
                    o.length > s - a
                        ? this.$showToast({
                              title: '最多只能添加' + s + '个素材'
                          })
                        : (this.$eventChannel.emit(228, {
                              imgList: o
                          }),
                          (0, e.dy)());
                } else {
                    this.$showToast({
                        title: '请选择素材'
                    });
                }
            },
            loadMoreGoodsImage: (0, e._)(function () {
                var that = this;
                var { showGoodsList: a, frontChainType: o, supplierUserNo: i, activityNo: r } = that;
                var l = a.length;
                var d = that.goodsList.slice(l, l + 5);
                that.setData({
                    isLoading: true,
                    loadMoreError: false
                });
                var n = [];
                return (0, e.d)(
                    function () {
                        return o === s.a0.supply
                            ? (0, e.f)(
                                  that
                                      .$baseRequest({
                                          url: '/api/supply_chain/promotion/goods_list',
                                          $c: true,
                                          $s: true,
                                          data: {
                                              page_number: 1,
                                              page_size: 5,
                                              scene: 'recallByGoodsIdList',
                                              goods_id_list: d.map((e) => e.pddGoodsId)
                                          }
                                      })
                                      .catch((e) => {
                                          throw (
                                              (that.setData({
                                                  isLoading: false,
                                                  loadMoreError: true
                                              }),
                                              e)
                                          );
                                      }),
                                  function (s) {
                                      n = ((0, e.k)((s = s || {}), 'result.promotionGoodsList') || []).map((e) => {
                                          var { goodsName: s, goodsDetailImageUrls: a } = e;
                                          return {
                                              goodsName: s,
                                              goodsDetailImageUrls: a.filter((e) => !that.filterMap[e] && ((that.filterMap[e] = true), true))
                                          };
                                      });
                                  }
                              )
                            : (0, e.D)(function () {
                                  if (o === s.a0.newSettle) {
                                      return (0, e.f)(
                                          that
                                              .$baseRequest({
                                                  url: '/api/purchase/goods/library/owner/owner_query_library_goods_info_for_group',
                                                  $c: true,
                                                  $s: true,
                                                  data: {
                                                      page_no: 1,
                                                      page_size: 5,
                                                      goods_id_list: d.map((e) => e.pddGoodsId || e.foreignGoodsId),
                                                      supplier_uin: i,
                                                      activity_no: r
                                                  }
                                              })
                                              .catch((e) => {
                                                  throw (
                                                      (that.setData({
                                                          isLoading: false,
                                                          loadMoreError: true
                                                      }),
                                                      e)
                                                  );
                                              }),
                                          function (s) {
                                              n = ((0, e.k)((s = s || {}), 'result.goodsList') || []).map((e) => {
                                                  var { goodsName: s, detailGallery: a } = e;
                                                  return {
                                                      goodsName: s,
                                                      goodsDetailImageUrls: a
                                                          .filter((e) => {
                                                              var { url: s, type: a } = e;
                                                              return !that.filterMap[s] && 0 === a && ((that.filterMap[s] = true), true);
                                                          })
                                                          .map((e) => e.url)
                                                  };
                                              });
                                          }
                                      );
                                  }
                              });
                    },
                    function () {
                        var e = a.concat(n);
                        that.setData({
                            showGoodsList: e,
                            hasMore: e.length < that.goodsList.length,
                            isLoading: false
                        });
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/addGoodsImage/addGoodsImage.js'
    }
);
require('./packageCreate/pages/addGoodsImage/addGoodsImage.js');
