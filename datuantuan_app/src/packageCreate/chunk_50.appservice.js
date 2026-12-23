$gwx10_XC_46 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_46 || [];
        function gz$gwx10_XC_46_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([[7], [3, 'title']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_46 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_46 = true;
        var x = ['./packageCreate/pages/goodsPicker/goodsPicker.wxml', '../../e/e/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_46_1();
            var oN4B = _n('r');
            _rz(z, oN4B, 'style', 0, e, s, gg);
            var xO4B = e_[x[0]].j;
            var oP4B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oN4B, oP4B);
            _ic(x[1], e_, x[0], e, s, oN4B, gg);
            var fQ4B = _n('t');
            _(oN4B, fQ4B);
            var cR4B = _n('t');
            _(oN4B, cR4B);
            xO4B.pop();
            _(r, oN4B);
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
                g = '$gwx10_XC_46';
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
    $gwx10_XC_46();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/goodsPicker/goodsPicker.wxml'] = [$gwx10_XC_46, './packageCreate/pages/goodsPicker/goodsPicker.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/goodsPicker/goodsPicker.wxml'] = $gwx10_XC_46('./packageCreate/pages/goodsPicker/goodsPicker.wxml');
}
__wxRoute = 'packageCreate/pages/goodsPicker/goodsPicker';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/goodsPicker/goodsPicker.js';
define(
    'packageCreate/pages/goodsPicker/goodsPicker.js',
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
        var e = require('../../$/a5');
        var a = require('../../../c');
        var i = require('../../c');
        require('../../../n/bh/a');
        (0, e.p)({
            mixins: [
                {
                    staticData: {
                        allGoodsList: [],
                        selectedIdxs: [],
                        curPage: 0
                    },
                    data: {
                        allList: [],
                        addedList: [],
                        selectedList: [],
                        selectedCnt: 0,
                        hasMore: true,
                        pageSize: 20,
                        canRemove: false
                    },
                    onLoad() {
                        var t = 0;
                        var e = [];
                        var { can_remove: i } = this.$query;
                        this.setData({
                            canRemove: !!i
                        });
                        if (this.cancelGoodsPicker) {
                            this.cancelGoodsPicker();
                        }
                        this.cancelGoodsPicker = a.J.listenOnce(this._overWriteGetEventName(), (s) => {
                            for (var { selectedIdxs: o, allGoodsList: r, activityInfo: c, eventName: d, path: n } = s, l = 0; l < r.length; l++) {
                                e.push(r[l]);
                                if (++t >= 20 || l === r.length - 1) {
                                    this.allList.push(e);
                                    t = 0;
                                    e = [];
                                }
                            }
                            this.staticData.eventName = d;
                            this.staticData.path = n;
                            this.staticData.allGoodsList = r;
                            this.staticData.selectedIdxs = o || [];
                            this.staticData.activityInfo = c;
                            var h = new Array(r.length).fill(false);
                            o.forEach((t) => {
                                h[t] = true;
                            });
                            var v = i ? [...h] : new Array(r.length).fill(false);
                            this.setData({
                                selectedList: h,
                                addedList: v,
                                selectedCnt: v.filter((t) => t).length
                            });
                            a.J.cancelEvent(this._overWriteGetEventName());
                        });
                    },
                    onUnload() {
                        if (this.cancelGroupBuySetting) {
                            this.cancelGroupBuySetting();
                        }
                        if (this.cancelGoodsPicker) {
                            this.cancelGoodsPicker();
                        }
                    },
                    loadMoreGoods() {
                        var { allList: e } = this;
                        var { curPage: a } = this.staticData;
                        a >= e.length
                            ? this.setData({
                                  hasMore: false
                              })
                            : (this.setData(t({}, 'allList[' + a + ']', e[a])), this.staticData.curPage++);
                    },
                    onGoodsSelected(e) {
                        var { idx: i, jdx: s } = (0, a.g)(e);
                        var { addedList: o, selectedList: r, selectedCnt: c, canRemove: d } = this;
                        var n = 20 * i + s;
                        (r[n] && !d) || this.setData(t(t({}, 'addedList[' + n + ']', !o[n]), 'selectedCnt', c + (o[n] ? -1 : 1)));
                    },
                    onBtnConfirm() {
                        var { addedList: t, selectedList: e } = this;
                        var i = [];
                        var s = [];
                        t.forEach((a, o) => {
                            t[o] && !e[o] ? i.push(o) : e[o] && !t[o] && s.push(o);
                        });
                        0 !== t.filter((t) => t).length
                            ? this._overWriteOnConfirm(i, s)
                            : (0, a.h)({
                                  title: '请选择至少1个商品',
                                  icon: 'none'
                              });
                    },
                    _overWriteGetEventName() {},
                    _overWriteOnConfirm(t) {}
                }
            ],
            data: {
                GOODS_PICK_TYPE: i.b2,
                title: '',
                goodsPickType: ''
            },
            onLoad() {
                var { goods_pick_type: t } = this.$query;
                var e = parseInt(t, 10);
                e === i.b2.IGNORE_VIP_DISCOUNT
                    ? this.setData({
                          title: '设置会员限价商品',
                          goodsPickType: e
                      })
                    : e === i.b2.GROUP_BUY_GOODS_SETTING &&
                      this.setData({
                          title: '拼团商品设置',
                          goodsPickType: e
                      });
            },
            pageProperties: i.cM,
            _overWriteGetEventName: () => 136,
            _overWriteOnConfirm(t, e) {
                a.J.trigger(137, {
                    allGoodsList: this.staticData.allGoodsList,
                    activityInfo: this.staticData.activityInfo,
                    addedIdxs: t,
                    deleteIdxs: e
                });
                this.$query.need_back
                    ? (0, a.dy)()
                    : (0, a.dz)({
                          url: this.staticData.path
                      });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/goodsPicker/goodsPicker.js'
    }
);
require('./packageCreate/pages/goodsPicker/goodsPicker.js');
