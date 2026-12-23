Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.B = exports.A = exports.$ = void 0;
exports.C = function (e) {
    return (0, a.b)({
        url: '/api/ktt_group/activity_operate/create_spec',
        data: {
            spec_map: e
        }
    }).then((e) => {
        var {
            result: { spec_map: t = {} }
        } = e;
        Object.keys(t).forEach((e) => {
            t[e] = (0, a.gA)(t[e]);
        });
        return t;
    });
};
exports.D = re;
exports.E = void 0;
exports.F = le;
exports.G = void 0;
exports.H = function (e) {
    var { multiLimitBuyIndex: i, galleryUrl: r, marketPriceYuan: a, spikeEndTimeStr: o, spikeStartTimeStr: n, displayCategoryName: p } = e;
    return t(
        t(
            t({}, e),
            {},
            {
                skuList: le(e.skuList),
                marketPrice: (a && Math.round(100 * +a)) || 0,
                spikeStartTime: (n && (0, s.f)(n)) || 0,
                spikeEndTime: (n && (0, s.f)(o)) || 0,
                picUrlList: r.map((e) => e.url)
            },
            ae(i)
        ),
        {},
        {
            displayCategoryName: p || Y(e) ? p : ''
        }
    );
};
exports.L = exports.K = exports.J = exports.I = void 0;
exports.M = se;
exports.V = exports.U = exports.T = exports.S = exports.R = exports.Q = exports.P = exports.O = exports.N = void 0;
exports.W = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, a.b)(
        t(
            {
                url: '/api/ktt_shop/shop_query/query_shop_base_info',
                $c: true,
                $e: true,
                $s: true
            },
            e
        )
    );
};
exports.a3 = exports.a2 = exports.a1 = exports.a0 = exports.a$ = exports.a = exports._ = exports.Z = exports.Y = exports.X = void 0;
exports.a4 = ce;
exports.a5 = function (e, t, i) {
    var r = (function (e) {
        return a.N.price(166 * Math.round(100 * +e), 100);
    })(i);
    e.add('shouldBePrice', t, '最低团购价输入不正确');
    e.add('minValue', t, +i, '最低团购价不得少于供货价');
    e.add('maxValue', t, +r, '最低团购价不得多于' + r + '元');
};
exports.a6 = function (e) {
    var { specList: t, callback: i } = e;
    var r = [];
    var a = [];
    t.forEach((e) => {
        if (e.initPriceInYuan) {
            r.push(+e.initPriceInYuan);
        }
        if (e.priceInYuan) {
            a.push(+e.priceInYuan);
        }
    });
    if (r.length <= 0) {
        if (i) {
            i();
        }
    } else {
        var o = Math.max(...r);
        var s = Math.min(...r);
        var n = Math.max(...a);
        var p = Math.min(...a);
        var c = Math.abs(s - p);
        var u = Math.abs(o - n);
        var l = +(o / n).toFixed(2);
        var d = +(s / p).toFixed(2);
        (l >= 10 || l <= 0.1 || d >= 10 || d <= 0.1) && (c >= 1 || u >= 1)
            ? uni.showModal({
                  content: '修改后价格差异过大，确定修改？',
                  success: (e) => {
                      if (e.confirm && i) {
                          i();
                      }
                  }
              })
            : i && i();
    }
};
exports.a8 = exports.a7 = void 0;
exports.a9 = function (e) {
    return e.map((e) => {
        var { price: i } = e;
        return t(
            t({}, e),
            {},
            {
                priceInYuan: a.N.price(i, 100)
            }
        );
    });
};
exports.ar =
    exports.aq =
    exports.ap =
    exports.ao =
    exports.an =
    exports.am =
    exports.al =
    exports.ak =
    exports.aj =
    exports.ai =
    exports.ah =
    exports.ag =
    exports.af =
    exports.ae =
    exports.ad =
    exports.ac =
    exports.ab =
    exports.aa =
    exports.a_ =
    exports.aZ =
    exports.aY =
    exports.aX =
    exports.aW =
    exports.aV =
    exports.aU =
    exports.aT =
    exports.aS =
    exports.aR =
    exports.aQ =
    exports.aP =
    exports.aO =
    exports.aN =
    exports.aM =
    exports.aL =
    exports.aK =
    exports.aJ =
    exports.aI =
    exports.aH =
    exports.aG =
    exports.aF =
    exports.aE =
    exports.aD =
    exports.aC =
    exports.aB =
    exports.aA =
        void 0;
exports.as = function (e) {
    var { skuInfoList: t, index: i } = e;
    var { singleSpec: r, multiSpec: o } = (0, a.E)().getStoreSync('skuLimit', w);
    var { subSpecNum: s, subSpecTotalNum: n } = t.length > 1 ? o : r;
    var { sum: p, multiply: c } = t.reduce(
        (e, t, r) => {
            if (Array.isArray(t.specList)) {
                var a = t.specList.length;
                var o = r === i ? a + 1 : a;
                if (o) {
                    e.sum += o;
                    e.multiply *= o;
                }
            }
            return e;
        },
        {
            sum: 0,
            multiply: 1
        }
    );
    var u = Math.max(
        ...t.map((e, t) => {
            if (e.specList) {
                var r = e.specList.length;
                return t === i ? r + 1 : r;
            }
            return 0;
        })
    );
    var l = u <= s;
    var d = p <= n;
    var m = c <= 484;
    return ((1 === t.length && i >= 1) || (2 === t.length && void 0 === i)) && u > o.subSpecNum
        ? ((0, a.h)({
              title: '具体规格数已超过' + o.subSpecNum + '，无法添加新规格'
          }),
          false)
        : d
        ? m
            ? !!l ||
              ((0, a.h)({
                  title: '单个规格类目至多设置' + s + '个具体规格'
              }),
              false)
            : ((0, a.h)({
                  title: 'sku数超过限制'
              }),
              false)
        : ((0, a.h)({
              title: '具体规格数已到达上限'
          }),
          false);
};
exports.b3 = exports.b2 = exports.b1 = exports.b0 = exports.b$ = exports.b = exports.az = exports.ay = exports.ax = exports.aw = exports.av = exports.au = exports.at = void 0;
exports.b4 = Y;
exports.b6 = exports.b5 = void 0;
exports.b7 = function (e) {
    var { newGoodsInfo: i, preSkuList: r, specIdsMapSku: a } = e;
    var { goodsMaterialType: o } = i;
    var { skuList: s } = i;
    o === W.SYNCHRONIZE
        ? s.map((e) => {
              var t = X(e);
              var i = a[t];
              if (i) {
                  e.skuId = i.skuId;
                  e.totalQuantity = (e.remainQuantity || 0) + (i.soldQuantity || 0) + (i.reserveQuantity || 0);
                  e.soldQuantity = i.soldQuantity;
              }
              e.quantity = e.remainQuantity || 0;
          })
        : (s = r.map((e) =>
              t(
                  t({}, e),
                  {},
                  {
                      quantityType: 1
                  }
              )
          ));
    return s;
};
exports.b8 = Le;
exports.b9 = function (e) {
    if (void 0 === e) {
        e = true;
    }
    return {
        hasOrder: false,
        ignoreVipDiscountList: [],
        tabs: [Ee],
        tabsMap: i(
            {},
            Ee,
            Te(
                {
                    list: e ? ['default'] : [],
                    originList: e ? ['default'] : [],
                    doingList: e ? ['default'] : []
                },
                true
            )
        ),
        goodsDistributionInfo: {},
        buyAndGiftUniqueList: [],
        canFreeSignUp: false,
        stepPriceGoodsUniqueList: [],
        displayMarketTabKey: Pe,
        groupBuyGoodsUniqueList: [],
        goodsMap: e
            ? {
                  default: Le()
              }
            : {},
        selectChangeCategoryGoods: {},
        selectTabKey: Ee,
        helpSellGoodsIdList: [],
        notSelectGoodsIdList: []
    };
};
exports.bF = exports.bE = exports.bD = exports.bC = exports.bB = exports.bA = void 0;
exports.bG = ee;
exports.bK = exports.bJ = exports.bI = exports.bH = void 0;
exports.bL = Ie;
exports.bc =
    exports.bb =
    exports.ba =
    exports.b_ =
    exports.bZ =
    exports.bY =
    exports.bX =
    exports.bW =
    exports.bV =
    exports.bU =
    exports.bT =
    exports.bS =
    exports.bR =
    exports.bQ =
    exports.bP =
    exports.bO =
    exports.bN =
    exports.bM =
        void 0;
exports.bd = function (r, o) {
    var {
        isModify: s = true,
        sourceType: p = T.DEFAULT,
        isSupplyChain: c,
        isCopyOthers: u = false,
        canFreeSignUp: l = false,
        subActivityType: d = a.S.NORMAL
    } = void 0 === o ? {} : o;
    var { categoryName: m } = r;
    var y = '未分类' !== m && m ? m : f;
    var g = (0, a.r)(r);
    var { skuList: x = [] } = g;
    var v = e(g, _);
    var {
        soldCount: b,
        minBuy: E,
        startBuy: P,
        limitBuy: I,
        picUrlList: L = [],
        videoList: N = [],
        goodsId: M,
        displayCategoryName: w,
        spikeStartTime: O = 0,
        spikeEndTime: $ = 0,
        tabKey: Q,
        weight: R,
        foreignGoodsId: A,
        quantityType: q = 0,
        goodsActivityType: G = 0,
        marketPrice: D = 0,
        costPriceLowYuan: Y,
        goodsStatus: B,
        selfSiteCommissionGoodsConfig: F = {},
        goodsGroupPurchase: U,
        supplyGoodsConfig: H = {},
        scLimitBuyStatus: V,
        supplierRestrict: { isLimitBuyRestrict: j = false } = {}
    } = v;
    p = s ? r.sourceType : p;
    var K = B === h.DELETE;
    var z = Ie(
        x.map(
            (e) => (
                l && !K && e.price && (l = false),
                t(
                    t({}, e),
                    {},
                    {
                        totalQuantity: (e.soldQuantity || 0) + (e.reserveQuantity || 0) + (e.quantity || 0)
                    }
                )
            )
        ),
        {
            extSkuInfo: {
                goodsActivityType: G
            },
            goodsInfo: r,
            isCopyOthers: u,
            isModify: s
        }
    );
    if (u && H) {
        delete H.commissionRate;
        delete H.recMultiLevelCommissionRate;
    }
    var Z = b || 0;
    var X = p === T.SYNCHRONIZE;
    var J = c || p === T.SUPPLY_CHAIN;
    var ee = '';
    d === a.S.ACG_GOODS && M && s ? (ee = '已发布的商品不支持更改规格') : X && (ee = '仅支持在商品库更改规格');
    var te = t(
        t(
            t(
                t(
                    t({}, C()),
                    {},
                    {
                        unique: (0, a.bO)()
                    },
                    v
                ),
                {},
                {
                    weight: R ? parseFloat((R / 1000).toFixed(3)) : R,
                    spikeStartTime: +O || 0,
                    spikeEndTime: +$ || 0,
                    videoList: s ? N : N.filter((e) => e.videoUrl),
                    goodsMaterialType: X ? W.SYNCHRONIZE : W.NORMAL,
                    disableEditGoodsMsg: J && !Y ? '供应链商品已下架无法修改' : '',
                    disableEditQuantityMsg: X ? '仅支持在商品库更改库存' : '',
                    disableEditSpecMsg: ee,
                    galleryUrl: (L || []).map((e) => ({
                        url: e
                    })),
                    multiLimitBuyIndex: oe({
                        minBuy: E,
                        startBuy: P,
                        limitBuy: I
                    }),
                    soldCount: Z,
                    tabKey: Q || (0, n.t)(w || y)
                },
                J
                    ? {
                          pddGoodsId: A
                      }
                    : {}
            ),
            z
        ),
        {},
        {
            quantityType: q,
            isExpend: false,
            marketPriceYuan: D ? a.N.price(D, 100) : '',
            goodsIsDelete: K,
            mentionSetShowRate: (F.commissionRate || 0) / 1000,
            goodsGroupPurchase: U,
            supplyGoodsConfig: H
        }
    );
    if (V) {
        Object.assign(te.goodsConfig[k.multiLimitBuyIndex], i(i({}, S.canEdit, false), S.disableMessage, '该货架商品不允许修改限购'));
    }
    if (j) {
        Object.assign(te.goodsConfig[k.multiLimitBuyIndex], i(i({}, S.canEdit, false), S.disableMessage, '暂不支持修改，如有疑问请联系供货商'));
    }
    return s
        ? {
              goodsInfo: te,
              canFreeSignUp: l
          }
        : {
              goodsInfo: t(
                  t({}, te),
                  {},
                  {
                      goodsId: 0,
                      _goodsId: M,
                      soldCount: 0,
                      sourceType: p
                  }
              ),
              canFreeSignUp: l
          };
};
exports.be = Te;
exports.bh = exports.bg = exports.bf = void 0;
exports.bi = function (e) {
    var t;
    return (
        !e ||
        !(
            (null == e ? void 0 : e.afterSaleService) ||
            (null === (t = null == e ? void 0 : e.deliveryAddress) || void 0 === t ? void 0 : t.provinceName) ||
            (null == e ? void 0 : e.deliveryExpress) ||
            ((null == e ? void 0 : e.deliveryTimeType) && (null == e ? void 0 : e.deliveryTimeType) !== u.E.None) ||
            e.otherInfo
        )
    );
};
exports.bl = exports.bk = exports.bj = void 0;
exports.bm = function (e) {
    if (void 0 === e) {
        e = a.S.NORMAL;
    }
    var i = (0, a.E)().getStoreSync('defaultCustomList', {}) || {};
    return (
        i[e] ||
        (e === a.S.LOCAL_LIFE
            ? l.D.slice(0, 2).map((e) =>
                  t(
                      t({}, e),
                      {},
                      {
                          isSelected: true
                      }
                  )
              )
            : i.default || [...be])
    );
};
exports.br = exports.bq = exports.bp = exports.bo = exports.bn = void 0;
exports.bs = function (e, t) {
    return ['goodsName', 'specNameStr', 'specParentNameStr'].reduce((i, r) => {
        var { searchList: o, unSearchList: s } = (function (e, t, i) {
            if (void 0 === i) {
                i = '';
            }
            i = (i || '').toString().toLowerCase();
            var r = [];
            var o = [];
            e.forEach((e) => {
                ((0, a.k)(e, t) || '').toString().toLowerCase().indexOf(i) > -1 ? r.push(e) : o.push(e);
            });
            return {
                searchList: r,
                unSearchList: o
            };
        })(e, r, t);
        e = s;
        return i.concat(o);
    }, []);
};
exports.bv = exports.bu = exports.bt = void 0;
exports.bw = ae;
exports.cB =
    exports.cA =
    exports.c9 =
    exports.c8 =
    exports.c7 =
    exports.c6 =
    exports.c5 =
    exports.c4 =
    exports.c3 =
    exports.c2 =
    exports.c1 =
    exports.c0 =
    exports.c$ =
    exports.c =
    exports.bz =
    exports.by =
    exports.bx =
        void 0;
exports.cC = N;
exports.cD = void 0;
exports.cE = Z;
exports.cc =
    exports.cb =
    exports.ca =
    exports.c_ =
    exports.cZ =
    exports.cY =
    exports.cX =
    exports.cW =
    exports.cV =
    exports.cU =
    exports.cT =
    exports.cS =
    exports.cR =
    exports.cQ =
    exports.cP =
    exports.cO =
    exports.cN =
    exports.cM =
    exports.cL =
    exports.cK =
    exports.cJ =
    exports.cI =
    exports.cH =
    exports.cG =
    exports.cF =
        void 0;
exports.cf = exports.ce = exports.cd = void 0;
exports.cg = function (e, i, r) {
    if (void 0 === e) {
        e = {};
    }
    if (void 0 === r) {
        r = false;
    }
    var { shippingRule: a, freeShippingConditionRule: o } = e;
    var { isFixCost: s, addShippingCost: n = null, basicShippingCost: p = null, addShippingStandard: c = null, basicShippingStandard: u = null } = a || {};
    var { freeShippingPriceStandard: l = null } = o || {};
    var d = (e) => +(e * (r ? 100 : 0.01)).toFixed(r ? 0 : 2) || null;
    var m = {
        shippingRule: {
            isFixCost: s,
            addShippingStandard: c,
            basicShippingStandard: u,
            addShippingCost: d(n),
            basicShippingCost: d(p)
        }
    };
    if (l) {
        m.freeShippingConditionRule = t(
            t({}, o || {}),
            {},
            {
                freeShippingPriceStandard: d(l)
            }
        );
    }
    if (i === y.S.WEIGHT_CHARGE) {
        var g = (e) => +(e * (r ? 1000 : 0.001)).toFixed(r ? 0 : 3) || null;
        m.shippingRule = t(
            t({}, m.shippingRule),
            {},
            {
                addShippingStandard: g(c),
                basicShippingStandard: g(u)
            }
        );
    }
    return m;
};
exports.ch = function (e, t) {
    if (void 0 === e) {
        e = {};
    }
    if (void 0 === t) {
        t = [];
    }
    return t
        .map((t) => {
            var i = t.provinceId;
            var r = e[i];
            if (!r) {
                return '';
            }
            var a = r.regionName;
            if (t.allSelect) {
                return a;
            }
            var o = r.children;
            var s = (t.cityIds || [])
                .map((e) => {
                    var t = o.find((t) => t.id === e);
                    return t ? t.region_name : '';
                })
                .filter((e) => !!e)
                .join('，');
            return s ? a + '(' + s + ')' : a;
        })
        .filter((e) => !!e)
        .join('，');
};
exports.ci = function (e, t) {
    if (void 0 === e) {
        e = {};
    }
    var { shippingRule: i, freeShippingConditionRule: r } = e;
    var { isFixCost: a, basicShippingStandard: o = null, basicShippingCost: s = null, addShippingStandard: n = null, addShippingCost: p = null } = i || {};
    var { freeShippingGoodsNumStandard: c = null, freeShippingPriceStandard: u = null } = r || {};
    if (s) {
        if (a) e.rule = '固定运费' + s + '元';
        else if (o) {
            var l = t === y.S.WEIGHT_CHARGE ? 'kg' : '件';
            e.rule = o + l + '内运费' + s + '元，每增加' + (n + l) + '增加运费' + p + '元';
        }
        c ? (e.rule += ' / 满' + c + '件包邮') : u && (e.rule += ' / 满' + u + '元包邮');
    }
    return e.rule;
};
exports.cn = exports.cm = exports.cl = exports.ck = exports.cj = void 0;
exports.co = function (e, t, i, r, a, o) {
    if (void 0 === r) {
        r = 1000;
    }
    if (void 0 === a) {
        a = 0.01;
    }
    if (void 0 === o) {
        o = false;
    }
    e.add('strictRequired', t, i + '不能为空');
    o
        ? e.add('onlyNumber', t, i + '必须为整数')
        : e.add('strictPrice', t, i + '输入不正确', {
              dotPreMsg: i
          });
    e.add('maxValue', t, r, i + '不能大于' + r + '元');
    e.add('minValue', t, a, i + '不能小于' + a + '元');
};
exports.cp = function (e, t, i, r, a) {
    if (void 0 === r) {
        r = 999;
    }
    if (void 0 === a) {
        a = 1;
    }
    e.add('strictRequired', t, i + '不能为空');
    e.add('onlyNumber', t, i + '必须为整数');
    e.add('maxValue', t, r, i + '不能大于' + r + '件');
    e.add('minValue', t, a, i + '需至少' + a + '件');
};
exports.cq = function (e) {
    var { validator: t, value: i, text: r, maxWeight: a = 999.999, minWeight: o = 0.001, canBeEmpty: s = false } = e;
    if (!i && s) {
        return true;
    }
    t.add('strictRequired', i, r + '不能为空');
    t.add('weight', i, r + '输入不正确', {
        dotPreMsg: r
    });
    t.add('maxValue', i, a, r + '不能大于' + a + 'kg');
    t.add('minValue', i, o, r + '不能小于' + o + 'kg');
};
exports.cr = function (e, t) {
    if (void 0 === t) {
        t = 1;
    }
    return Math.round(parseFloat(e, 10) * t) / t;
};
exports.cz = exports.cy = exports.cx = exports.cw = exports.cv = exports.cu = exports.ct = exports.cs = void 0;
exports.d = V;
exports.dV =
    exports.dU =
    exports.dT =
    exports.dS =
    exports.dR =
    exports.dQ =
    exports.dP =
    exports.dO =
    exports.dN =
    exports.dM =
    exports.dL =
    exports.dK =
    exports.dJ =
    exports.dI =
    exports.dH =
    exports.dG =
    exports.dF =
    exports.dE =
    exports.dD =
    exports.dC =
    exports.dB =
    exports.dA =
    exports.d9 =
    exports.d8 =
    exports.d7 =
    exports.d6 =
    exports.d5 =
    exports.d4 =
    exports.d3 =
    exports.d2 =
    exports.d1 =
    exports.d0 =
    exports.d$ =
        void 0;
exports.dW = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, a.b)(
        t(
            {
                url: '/api/ktt_group/activity_config/goods_step_price_config',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.ds =
    exports.dr =
    exports.dq =
    exports.dp =
    exports.dn =
    exports.dm =
    exports.dl =
    exports.dk =
    exports.dj =
    exports.di =
    exports.dh =
    exports.dg =
    exports.df =
    exports.de =
    exports.dd =
    exports.dc =
    exports.db =
    exports.da =
    exports.d_ =
    exports.dZ =
    exports.dY =
    exports.dX =
        void 0;
exports.dt = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, a.b)(
        t(
            t(
                {
                    url: '/api/ktt/statistics/site/manager/overview',
                    method: 'GET'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e;
    });
};
exports.du = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, a.b)(
        t(
            t(
                {
                    url: '/api/ktt/statistics/site/manager/bonus/record',
                    method: 'GET'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e;
    });
};
exports.dx = exports.dw = exports.dv = void 0;
exports.dy = H;
exports.dz = ie;
exports.e = K;
exports.e3 = exports.e2 = exports.e1 = exports.e0 = void 0;
exports.f = j;
exports.g = function (e) {
    var t = Object.keys(D);
    for (var i in t) {
        var r = +t[i];
        if (Y(e, r)) {
            return D[r];
        }
    }
};
exports.h = void 0;
exports.i = function (e) {
    return null == e || '' === e || (!!Array.isArray(e) && 0 === e.length);
};
exports.m = exports.l = exports.k = exports.j = void 0;
exports.n = void 0;
exports.o = I;
exports.p = function (e, r) {
    var { isModify: o, activityType: s, commissionConfigType: p } = void 0 === r ? {} : r;
    e = (0, a.dB)(Object.assign({}, C(), e));
    var { categoryName: u } = e;
    e.categoryName = '未分类' !== u && u ? u : f;
    var l = o || void 0 === o;
    var {
        limitBuy: d,
        minBuy: m,
        startBuy: y,
        picUrlList: g = [],
        videoList: _ = [],
        categoryName: x,
        displayCategoryName: h,
        skuList: v = [],
        spikeEndTime: b = 0,
        spikeStartTime: E = 0,
        goodsActivityType: P = 0,
        marketPrice: I = 0,
        sourceType: L,
        costPriceLowYuan: N,
        goodsConfig: M,
        giveawayEditable: w,
        goodsStepPrice: O,
        averagePrice: $,
        categoryInfo: Q,
        goodsPropertyList: R
    } = e;
    var A = re(v, e, {
        isModify: o
    });
    var q = g.map((e) => ({
        url: e
    }));
    var G = oe({
        limitBuy: d,
        minBuy: m,
        startBuy: y
    });
    var D = t(
        t(
            t(
                {
                    unique: (0, a.bO)()
                },
                e
            ),
            A
        ),
        {},
        {
            spikeStartTime: e.spikeStartTime || 0,
            spikeEndTime: e.spikeEndTime || 0,
            videoList: _,
            goodsCover: (0, a.k)(q, '0.url') || (0, a.k)(_, '0.cover') || (0, a.k)(_, '0.localCover') || (0, a.ed)(),
            marketPriceYuan: I ? a.N.price(I, 100) : '',
            galleryUrl: q,
            tabKey: (0, n.t)(h || x),
            goodsConfig: M,
            multiLimitBuyIndex: G
        },
        ae(G)
    );
    if (Q && Q.catId1) {
        Object.assign(
            D,
            se({
                categoryInfo: Q,
                goodsPropertyList: R
            })
        );
    }
    if ($ || 0 === $) {
        Object.assign(D, {
            averagePriceYuan: a.N.price($, 100)
        });
    }
    if (w) {
        Object.assign(D, {
            giveawayEditable: t(
                t({}, w),
                {},
                {
                    marketPriceYuan: w.marketPrice ? a.N.price(w.marketPrice, 100) : ''
                }
            )
        });
    }
    if (1 === P) {
        var Y = a.N.formatTime(+E / 1000, 'YYYY-MM-dd hh:mm');
        var B = a.N.formatTime(+b / 1000, 'YYYY-MM-dd hh:mm');
        var F = (Y || '').replace(/-/g, '.');
        var U = (B || '').replace(/-/g, '.');
        Object.assign(D, {
            spikeStartTimeStr: Y,
            spikeEndTimeStr: B,
            showSpikeStartTime: F,
            showSpikeEndTime: U
        });
    }
    var H;
    var V = s === a.cm.DISTRIBUTION_HELPER;
    var j = s === a.cm.ACTIVITY;
    var K = [T.SUPPLIER_GOODS_23].indexOf(e.sourceType) > -1;
    H = e;
    [T.SUPPLY_CHAIN, T.OCT_SUPPLY_CHAIN_ACT].indexOf(H.sourceType) > -1
        ? (N
              ? ((M[k.totalQuantity][S.canEdit] = false), (M[k.totalQuantity][S.disableMessage] = '暂不支持修改'))
              : Object.keys(M).forEach((e) => {
                    Object.assign(M[e], i(i({}, S.canEdit, false), S.disableMessage, '供应链商品已下架无法修改'));
                }),
          (M[k.costPriceInYuan][S.canEdit] = true),
          L === T.OCT_SUPPLY_CHAIN_ACT && (M[k.marketPriceYuan][S.canEdit] = false),
          (M[k.goodsName][S.canEdit] = false),
          (M[k.goodsDesc][S.canEdit] = false),
          (M[k.video][S.canEdit] = false),
          (M[k.picUrlList][S.canEdit] = false),
          (M[k.goodsName][S.disableMessage] = '货架商品不允许修改商品信息'),
          (M[k.goodsDesc][S.disableMessage] = '货架商品不允许修改商品信息'),
          (M[k.video][S.disableMessage] = '货架商品不允许修改商品信息'),
          (M[k.picUrlList][S.disableMessage] = '货架商品不允许修改商品信息'),
          (M[k.canEditMultiSpecs][S.canEdit] = false),
          (M[k.categoryInfo][S.canEdit] = false),
          (M[k.categoryInfo][S.disableMessage] = '货架商品不允许修改商品信息'))
        : K &&
          ((M[k.skuInfoList][S.canEdit] = false),
          (M[k.skuInfoList][S.disableMessage] = '不支持修改'),
          (M[k.canEditMultiSpecs][S.canEdit] = false),
          (M[k.totalQuantity][S.canEdit] = false),
          (M[k.costPriceInYuan][S.canEdit] = true));
    if (V || j) {
        M[k.costPriceInYuan][S.hidden] = true;
        Object.keys(M).forEach((e) => {
            Object.assign(M[e], i(i({}, S.canEdit, false), S.disableMessage, V ? '帮卖团暂不支持修改' : '暂不支持修改'));
        });
        if (p === c.C.FREE_PRICING) {
            (M[k.priceInYuan][S.canEdit] = true), (M[k.canEditMultiSpecs][S.canEdit] = true);
        }
    }
    if (O) {
        M[k.skuInfoList][S.canEdit] = false;
        M[k.skuInfoList][S.disableMessage] = '阶梯价商品不支持设置多规格';
        M[k.goodsActivityType][S.canEdit] = false;
        M[k.goodsActivityType][S.disableMessage] = '阶梯价商品不支持设置秒杀';
    }
    l ||
        Object.assign(D, {
            goodsId: '',
            videoList: _.filter((e) => e.videoUrl),
            soldCount: 0,
            soldQuantity: 0
        });
    return D;
};
exports.q = function (e) {
    var { skuInfoList: i, isSupplyChain: o = false, specIdsMapSku: s = {}, frontSpecIdsMapSku: n = {}, averagePrice: p = 0 } = e;
    var c = '';
    var u = (i || [])
        .reduce((e, i, a) => {
            var { specList: o = [], parentName: s = '' } = i;
            if (s.trim()) {
                e =
                    0 === a
                        ? o.map((e) => ({
                              specIds: [e.specId],
                              specDetailList: [
                                  t(
                                      t({}, e),
                                      {},
                                      {
                                          parentName: s
                                      }
                                  )
                              ],
                              specKey: e.name,
                              showSpecName: e.name,
                              galleryItem: e.galleryItem
                          }))
                        : e.reduce(
                              (e, i) =>
                                  e.concat(
                                      o.map((e) => ({
                                          specIds: [...i.specIds, e.specId],
                                          specDetailList: [
                                              ...i.specDetailList,
                                              t(
                                                  t({}, e),
                                                  {},
                                                  {
                                                      parentName: s
                                                  }
                                              )
                                          ],
                                          specKey: i.specKey + '/' + e.name,
                                          showSpecName: i.showSpecName + '/' + e.name,
                                          galleryItem: i.galleryItem
                                      }))
                                  ),
                              []
                          );
                c += (c ? '/' : '') + (0, r.a)(s, 15);
            }
            return e;
        }, [])
        .map((e) =>
            t(
                t({}, e),
                {},
                {
                    frontSpecId: ue(e.specDetailList)
                }
            )
        );
    return (u || [])
        .filter((e) => {
            if (o) {
                var { specIds: t } = e || {};
                var i = (t || []).sort().join(',');
                return !!s[i];
            }
            return true;
        })
        .map((e) => {
            var {
                specIds: i,
                specDetailList: r = [],
                skuMaterialId: l,
                specKey: d,
                showSpecName: m,
                frontSpecId: y,
                galleryItem: g = {
                    url: ''
                }
            } = (0, a.r)(e) || {};
            var _ = (i || []).sort().join(',');
            var h = s[_] || {};
            h = t(t({}, h), n[y] || {});
            if (s && 1 === Object.values(s).length && u && 1 === Object.values(u).length) {
                h = Object.values(s)[0];
            }
            h = (0, a.r)(h) || {};
            var {
                originQuantity: v = 0,
                soldQuantity: f = 0,
                quantityType: k = 1,
                goodsActivityType: b = 0,
                reserveQuantity: S = 0,
                thumbUrl: E,
                externalSkuId: P = '',
                priceInYuan: I = '',
                skuId: T = '',
                isOnSale: L = 1,
                costPriceHigh: N = 0,
                totalQuantity: M = x,
                groupPrice: C,
                costPriceInYuan: w,
                costPrice: O
            } = h;
            var $ = t(
                t({}, h),
                {},
                {
                    specKey: d,
                    showSpecName: m,
                    goodsActivityType: b,
                    reserveQuantity: S,
                    galleryItem: E
                        ? {
                              url: E || ''
                          }
                        : g,
                    priceInYuan: I,
                    costPriceInYuan: ie(w, O),
                    totalQuantity: M,
                    originQuantity: v,
                    specIdList: i,
                    skuId: T,
                    isOnSale: L,
                    specDetailList: r,
                    soldQuantity: f,
                    skuMaterialId: l,
                    externalSkuId: P,
                    initPriceInYuan: I,
                    quantityType: k,
                    showParentName: c
                }
            );
            if (C) {
                $.groupPrice = ne(C);
                $.discountGroupPrice = ce($.priceInYuan, $.groupPrice);
            }
            if (p || 0 === p) {
                $.diffAveragePriceYuan = ne(pe(I) - p);
            }
            return o
                ? t(
                      t({}, $),
                      {},
                      {
                          initPriceInYuan: null,
                          costPriceHigh: N,
                          costPriceHighYuan: a.N.price(N, 100)
                      }
                  )
                : $;
        });
};
exports.r = function (e, t, i) {
    if (!i || i.length < 2) {
        return [$, Q[0]];
    }
    switch (((e && e[t]) || [0, 0])[0]) {
        case 1:
            i[1] = Q[1];
            break;
        case 2:
            i[1] = Q[2];
            break;
        case 3:
            i[1] = Q[3];
            break;
        default:
            i[1] = Q[0];
    }
    return i;
};
exports.s = function (e, t) {
    return !e || e.length < 2 ? [$, Q[0]] : (t < Q.length && (e[1] = Q[t]), e);
};
exports.t = ne;
exports.u = function (e) {
    if (e > de) {
        e = de;
        (0, a.h)({
            title: '库存最大限制1000000'
        });
    }
    return {
        totalQuantity: (e = '' === e ? x : Math.max(parseInt(e, 10) || 0, 0)),
        quantityType: e >= x ? 1 : 0
    };
};
exports.v = function (e) {
    return (e || []).map((e) => {
        var {
            skuId: i,
            galleryItem: r = {},
            priceInYuan: a,
            externalSkuId: o,
            specDetailList: s = [],
            skuMaterialId: n,
            reserveQuantity: p = 0,
            originQuantity: c,
            soldQuantity: u = 0,
            totalQuantity: l = 0,
            quantityType: d,
            commissionCostPriceYuan: m = 0,
            groupPrice: y,
            costPriceInYuan: g
        } = e;
        var _ = t(
            t({}, e),
            {},
            {
                quantity: l - u,
                skuId: i || '',
                thumbUrl: r.url,
                price: Math.round(100 * parseFloat(a)),
                priceInYuan: a,
                externalSkuId: o || '',
                originQuantity: c || 0,
                commissionCostPrice: Math.round(100 * +m),
                isOnSale: 1,
                specIdList: s.map((e) => e.specId),
                specList: s,
                soldQuantity: u,
                quantityType: d,
                skuMaterialId: n,
                reserveQuantity: p || 0,
                costPrice: ee(g)
            }
        );
        if (y) {
            _.groupPrice = pe('' + y);
        }
        return _;
    });
};
exports.w = function (e, i) {
    if (void 0 === i) {
        i = {};
    }
    return e.reduce((e, r) => ((e[ue(r.specList)] = t(t({}, r), i)), e), {});
};
exports.x = function (e, t) {
    if (t) {
        var { soldQuantity: i, reserveQuantity: r } = t;
        e.soldQuantity = i;
        e.reserveQuantity = r;
    } else {
        if (!e.soldQuantity) {
            e.soldQuantity = 0;
        }
        if (!e.reserveQuantity) {
            e.reserveQuantity = 0;
        }
    }
    return e;
};
exports.y = ue;
exports.z = pe;
var e = require('../@babel/runtime/y');
var t = require('../@babel/runtime/w');
var i = require('../@babel/runtime/a');
var r = require('./$/a1');
var a = require('../c');
require('../n/bh/a');
var o;
var s = require('./$/lk');
var n = require('./$/kx');
var p = require('./$/lb');
var c = require('./$/fl');
var u = require('./$/ht');
var l = require('./$/e7');
var d = require('./$/hu');
var m = require('./$/gf');
var y = require('./$/ai');
var g = require('./$/fw');
var _ = ['skuList'];
var x = (exports.U = 10000000);
var h = (exports.n = {
    DELETE: 4,
    OFF: 5,
    DOING: 1
});
var v =
    ((exports.a2 = 100),
    (exports.b2 = {
        IGNORE_VIP_DISCOUNT: 1,
        GROUP_BUY_GOODS_SETTING: 2
    }),
    (exports.aD = 50),
    (exports.aF = 100),
    (exports.a0 = {
        lottery: 1,
        supply: 2,
        corona: 3,
        nearby: 4,
        localLife: 6,
        test: 7,
        signUp: 8,
        newSettle: 9,
        settleOne: 10,
        acgGoods: 11,
        other: 999
    }));
var f = (exports.dZ = '更多好货');
var k =
    ((exports.bO = {
        ALL: 1,
        NO: 2,
        PART: 3
    }),
    (exports.dC = [
        {
            text: '主页全部团购通用',
            index: 0
        },
        {
            text: '仅限本团购使用',
            index: 1
        }
    ]),
    (exports.E = {
        goodsName: 'goodsName',
        goodsDesc: 'goodsDesc',
        skuInfoList: 'skuInfoList',
        priceInYuan: 'priceInYuan',
        totalQuantity: 'totalQuantity',
        multiLimitBuyIndex: 'multiLimitBuyIndex',
        goodsActivityType: 'goodsActivityType',
        marketPriceYuan: 'marketPriceYuan',
        picUrlList: 'picUrlList',
        video: 'video',
        costPriceInYuan: 'costPriceInYuan',
        category: 'category',
        imgMarkEntry: 'imgMarkEntry',
        externalSkuId: 'externalSkuId',
        label: 'label',
        canEditMultiSpecs: 'canEditMultiSpecs',
        categoryInfo: 'categoryInfo'
    }));
var b = (exports.b3 = {
    NONE: -1,
    ANY: 0,
    SPIKE: 1,
    GROUP_BUY: 3,
    STEP_PRICE: 4
});
var S = (exports.m = {
    isRequired: 1,
    type: 2,
    canEdit: 3,
    disableMessage: 4,
    defaultValue: 5,
    hidden: 6
});
var E = (exports.cD = {
    string: 1,
    price: 2,
    int: 3,
    array: 4
});
var P =
    (i(
        i(
            i(
                i(
                    i(
                        i(
                            i(
                                i(
                                    i(
                                        i((o = {}), k.goodsName, i(i(i(i({}, S.isRequired, true), S.type, E.string), S.canEdit, true), S.disableMessage, '')),
                                        k.goodsDesc,
                                        i(i(i(i({}, S.isRequired, false), S.type, E.string), S.canEdit, true), S.disableMessage, '')
                                    ),
                                    k.skuInfoList,
                                    i(i(i({}, S.isRequired, false), S.canEdit, true), S.disableMessage, '')
                                ),
                                k.priceInYuan,
                                i(i(i(i(i({}, S.isRequired, true), S.type, E.price), S.defaultValue, ''), S.canEdit, true), S.disableMessage, '')
                            ),
                            k.totalQuantity,
                            i(i(i(i(i({}, S.isRequired, false), S.type, E.int), S.defaultValue, x), S.canEdit, true), S.disableMessage, '')
                        ),
                        k.multiLimitBuyIndex,
                        i(i(i(i({}, S.isRequired, false), S.type, E.array), S.canEdit, true), S.disableMessage, '')
                    ),
                    k.goodsActivityType,
                    i(i(i(i({}, S.isRequired, false), S.type, E.int), S.canEdit, true), S.disableMessage, '')
                ),
                k.marketPriceYuan,
                i(i(i(i(i({}, S.isRequired, false), S.type, E.price), S.defaultValue, null), S.canEdit, true), S.disableMessage, '')
            ),
            k.picUrlList,
            i(i(i({}, S.isRequired, false), S.canEdit, true), S.disableMessage, '')
        ),
        k.video,
        i(i(i({}, S.isRequired, false), S.canEdit, true), S.disableMessage, '')
    ),
    i(
        i(
            i(
                i(
                    i(
                        i(
                            i(o, k.costPriceInYuan, i(i(i(i(i({}, S.isRequired, false), S.type, E.price), S.defaultValue, ''), S.canEdit, true), S.disableMessage, '')),
                            k.category,
                            i(i({}, S.canEdit, true), S.disableMessage, '')
                        ),
                        k.imgMarkEntry,
                        i(i({}, S.canEdit, true), S.disableMessage, '')
                    ),
                    k.externalSkuId,
                    i(i({}, S.canEdit, true), S.disableMessage, '')
                ),
                k.label,
                i(i({}, S.canEdit, true), S.disableMessage, '')
            ),
            k.canEditMultiSpecs,
            i(i({}, S.canEdit, true), S.disableMessage, '')
        ),
        k.categoryInfo,
        i(i({}, S.canEdit, true), S.disableMessage, '')
    ));
function I() {
    return (0, a.dB)(P);
}
var T = (exports.S = {
    DEFAULT: 0,
    GOODS_LIBRARY: 1,
    SUPPLY_CHAIN: 2,
    SYNCHRONIZE: 3,
    XC: 5,
    OCT_SUPPLY_CHAIN_ACT: 6,
    SUPPLY_NEARBY_CHAIN: 7,
    SUPPLIER_GOODS_23: 10
});
var L = {
    quantity: x,
    specList: [],
    specIdList: [],
    thumbUrl: '',
    price: 0,
    priceInYuan: '',
    isOnSale: 1,
    quantityType: 1,
    externalSkuId: '',
    soldQuantity: 0,
    totalQuantity: x,
    reserveQuantity: 0,
    commissionCostPriceYuan: '',
    costPriceInYuan: '',
    costPrice: -1,
    skuId: 0,
    originPrice: 0,
    costPriceHighYuan: '0',
    commissionCostPrice: 0,
    commissionLimitMinPriceYuan: '',
    skuLimitQuantity: {
        quantity: 0,
        quantityType: 1,
        reserveQuantity: 0,
        limitQuantity: -1,
        soldQuantity: 0
    }
};
function N() {
    return (0, a.dB)(L);
}
var M = {
    goodsName: '',
    goodsDesc: '',
    picUrlList: [],
    categoryName: f,
    skuList: [N()],
    quantityType: 1,
    goodsActivityType: 0,
    spikeStartTime: 0,
    spikeEndTime: 0,
    marketPrice: 0,
    goodsStatus: h.DOING,
    sourceType: T.DEFAULT,
    totalQuantity: 0,
    soldQuantity: 0,
    reserveQuantity: 0,
    quantity: 0,
    costPriceLowYuan: '',
    costPriceHighYuan: '',
    goodsConfig: I(),
    marketPriceYuan: '',
    useSupplyChainPremiun: true,
    supplyChainPremiun: 100
};
function C() {
    return (0, a.dB)(M);
}
exports.aZ = {
    SPIKE: 1,
    GROUP_BUY: 2,
    ASSIST: 3,
    HELP_SELL: 4,
    DELETE_GOODS: 5,
    STEP_PRICE: 6,
    BUY_AND_GIFT: 7
};
exports.b0 = {
    coupon: 'surprise',
    discount: 'reduction',
    multiple: 'multiple'
};
var w = (exports.ar = {
    singleSpec: {
        subSpecTotalNum: 44,
        subSpecNum: 30
    },
    multiSpec: {
        subSpecTotalNum: 44,
        subSpecNum: 30
    }
});
var O = ((exports.bF = 1), new Array(200).fill(0).map((e, t) => t + 1 + '件'));
var $ = (exports.b = ['不限购', '每人必选', '起购数量', '每人限购']);
var Q = (exports.L = [['不限数量'], ['必须购买'], O.map((e) => e + '起购'), O.map((e) => '限购' + e)]);
var R =
    ((exports.an = [
        {
            id: u.E.None,
            name: d.E[u.E.None]
        },
        {
            id: u.E.Hours24,
            name: d.E[u.E.Hours24],
            tips: '24小时内发货对下单转化有显著提升'
        },
        {
            id: u.E.Hours48,
            name: d.E[u.E.Hours48]
        },
        {
            id: u.E.Hours72,
            name: d.E[u.E.Hours72]
        },
        {
            id: u.E.Day5,
            name: d.E[u.E.Day5]
        },
        {
            id: u.E.Day7,
            name: d.E[u.E.Day7]
        },
        {
            id: u.E.Day10,
            name: d.E[u.E.Day10]
        },
        {
            id: u.E.Day15,
            name: d.E[u.E.Day15]
        }
    ]),
    (exports.B = '电池容量'),
    (exports.dw = {
        FOODS: 1,
        POWER: 2,
        FOOD_SC: 3,
        PESTICIDE: 4
    }));
var A = (exports.G = {
    INPUT: 1,
    IMAGE: 2,
    SELECT: 3,
    DATE: 4
});
var q = (exports.c = {
    foodScOrigin: 'food_sc_origin',
    foodScPackagingType: 'food_sc_packaging_type',
    foodScLicenseNo: 'food_sc_license_no',
    pesticideLabelImages: 'pesticide_label_images'
});
var G = b;
var D = i(i(i({}, b.SPIKE, '秒杀'), b.GROUP_BUY, '拼团'), b.STEP_PRICE, '阶梯价');
function Y(e, t) {
    if (void 0 === t) {
        t = G.ANY;
    }
    var { goodsStepPrice: i, spikeStartTime: r, goodsGroupPurchase: a } = e || {};
    var o = t === G.ANY;
    return !(!r || (t !== G.SPIKE && !o)) || !(!a || (t !== G.GROUP_BUY && !o)) || !(!i || (t !== G.STEP_PRICE && !o));
}
exports.aj = {
    url: '/api/ktt_gateway/activity/site/generate_site_no',
    $s: true,
    $c: true
};
exports.ak = {
    url: '/api/ktt_gateway/activity/site/modify',
    $s: true,
    $c: true
};
exports.dO = {
    url: '/api/ktt_gateway/activity/site/page/get',
    $s: true,
    $c: true
};
exports.al = {
    url: '/api/ktt_gateway/activity/site/create_v2',
    $s: true,
    $c: true
};
exports.cF = {
    url: '/api/ktt_group/goods_library/material/query_page',
    method: 'GET',
    $c: true,
    $s: true
};
exports.c1 = {
    url: '/api/ktt_group/group_query/weak_auth/query_group_goods_for_customer_edit',
    auth: false,
    $s: true,
    $c: true,
    anti: 'antiContent',
    logFilter: p.f
};
exports.c0 = {
    url: '/api/ktt_group/group_query/v2/query_edit_page_for_business',
    $s: true,
    $c: true,
    auth: false,
    anti: 'antiContent',
    logFilter: p.f
};
exports.d9 = {
    url: '/api/ktt_gameplay/lucky_wheel/bis/create',
    $c: true,
    $s: true
};
exports.df = {
    url: '/api/ktt_gameplay/lucky_wheel/bis/delete',
    $c: true
};
exports.de = {
    url: '/api/ktt_gameplay/lucky_wheel/bis/open_close',
    $c: true
};
exports.dc = {
    url: '/api/ktt_gameplay/lucky_wheel/bis/query',
    $c: true
};
exports.da = {
    url: '/api/ktt_gameplay/lucky_wheel/bis/update',
    $c: true,
    $s: true
};
exports.db = {
    url: '/api/ktt_shop/shop_operate/pro/wheel',
    $c: true,
    $s: true
};
exports.dn = {
    url: '/api/ktt_gameplay/lucky_wheel/bis/wheel/win/record',
    method: 'GET',
    $c: true
};
exports.dq = {
    url: '/api/ktt_gameplay/lucky_wheel/bis/wheel/win/custom_record',
    $c: true
};
exports.dr = {
    url: '/api/ktt_gameplay/lucky_wheel/bis/wheel/verify/custom_prize',
    $c: true
};
exports.bj = {
    url: '/api/ktt_group/activity_query/image_text',
    $c: true,
    $e: true
};
exports.e0 = {
    url: '/api/ktt/user/custom/info/add',
    $e: true,
    $c: true,
    $s: true
};
exports.d$ = {
    url: '/api/ktt/user/custom/info/modify',
    $e: true,
    $c: true,
    $s: true
};
exports.e2 = {
    url: '/api/ktt/user/custom/info/delete',
    $c: true
};
exports.e1 = {
    url: '/api/ktt/user/custom/info/list',
    method: 'GET',
    $c: true,
    $e: true
};
exports.e3 = {
    url: '/api/ktt_gateway/user/custom/info/sort',
    $c: true,
    $s: true,
    $e: true
};
exports.ae = {
    url: '/api/ktt_group/goods_library/label/query',
    method: 'GET',
    $c: true
};
exports.ad = {
    url: '/api/ktt_group/goods_library/label/search',
    method: 'GET',
    $c: true
};
exports.ab = {
    url: '/api/ktt_group/goods_library/label/create'
};
exports.ac = {
    url: '/api/ktt_group/goods_library/label/delete'
};
exports.I = {
    url: '/api/ktt_group/goods_library/category/query',
    method: 'GET',
    $s: true,
    $c: true
};
exports.cJ = {
    url: '/api/ktt_group/goods_library/material/delete',
    $c: true,
    $s: true
};
exports.cK = {
    url: '/api/ktt_group/goods_library/material/batch_delete',
    $c: true,
    $s: true
};
exports.cI = {
    url: '/api/ktt_group/goods_library/goods/import/show_list',
    $c: true,
    $s: true
};
exports.aX = {
    url: '/api/ktt_group/activity_feeds/query_for_allowed_copy',
    timeout: 5000,
    $c: true
};
exports.bX = {
    url: '/api/ktt_group/activity_operate/generate_activity_no'
};
exports.bU = {
    url: '/api/ktt_group/activity_operate/create',
    $c: true,
    $e: true,
    noDataLog: true
};
exports.bW = {
    url: '/api/ktt_group/activity_operate/modify',
    $c: true,
    $e: true,
    noDataLog: true
};
exports.bI = {
    url: '/api/ktt_group/activity_operate/query_status',
    $s: true,
    $c: true
};
exports.bT = {
    url: '/api/ktt_group/activity_operate/create_help_sell_activity',
    $c: true,
    $e: true
};
exports.bV = {
    url: '/api/ktt_group/activity_operate/modify_help_sell_activity',
    $c: true,
    $e: true
};
exports.bY = {
    url: '/api/ktt/global/support/supply/activity/type',
    method: 'GET',
    $c: true,
    $e: true
};
exports.b5 = {
    url: '/api/ktt_group/platform_subsidy/v2/group_red_packet/list',
    $c: true,
    $e: true
};
exports.d1 = {
    url: '/api/ktt_group/activity_query/query_last_intra_city_template',
    $s: true,
    $c: true
};
exports.dE = {
    url: '/api/ktt_group/mall_coupon/event/list',
    $c: true
};
exports.dF = {
    url: '/api/ktt_group/mall_coupon/event/stop',
    $c: true
};
exports.dQ = {
    url: '/api/ktt_gateway/activity/site/batch_query_simple_site_info',
    $c: true
};
exports.dR = {
    url: '/api/ktt_group/activity_site/query/site_no',
    $c: true
};
exports.a = {
    url: '/api/ktt_group/goods_library/category/create',
    $s: true,
    $c: true
};
exports.av = {
    url: '/api/ktt_group/goods_library/category/delete',
    $s: true,
    $c: true
};
exports.aw = {
    url: '/api/ktt_group/goods_library/category/update',
    $s: true,
    $c: true
};
exports.ax = {
    url: '/api/ktt_group/goods_library/category/sort',
    $s: true,
    $c: true
};
var B = (exports.cH = {
    url: '/api/ktt_group/goods_library/material/create',
    $c: true,
    $s: true,
    noDataLog: true
});
var F = {
    url: '/api/ktt_group/goods_library/material/query_single',
    method: 'GET',
    $c: true,
    $s: true
};
var U = {
    url: '/api/ktt_group/goods_library/material/update',
    $c: true,
    $s: true,
    noDataLog: true
};
function H(e, t) {
    var { isRequired: i, requiredWhen: r, conditionsRequired: a } = e || {};
    return (
        !!i ||
        (r
            ? (function (e, t) {
                  var { name: i, value: r } = e || {};
                  var a = null == t ? void 0 : t[i];
                  return r ? a === r : !!a;
              })(r, t || {})
            : !!a &&
              (function e(t, i) {
                  var { logic: r, name: a, values: o, conditions: s } = t;
                  if (null == s ? void 0 : s.length) {
                      var n = s.map((t) => e(t, i));
                      return 'or' === r ? n.some((e) => e) : n.every((e) => e);
                  }
                  var p = i[a];
                  return o instanceof Array ? o.includes(p) : void 0 !== o ? p === o : !!p;
              })(a, t || {}))
    );
}
function V(e) {
    if (!e) {
        return '';
    }
    var { catId: t, catId1: i, catId2: r, catId3: a, catId4: o } = e;
    return t || o || a || r || i || '';
}
function j(e, t) {
    var { displayType: i } = e || {};
    return i === A.IMAGE
        ? (t || []).map((e) => ({
              url: e
          }))
        : i === A.DATE
        ? (function (e) {
              if (null == e || '' === e) {
                  return '';
              }
              var t = Number(e);
              if (Number.isNaN(t)) {
                  return String(e);
              }
              if (!t) {
                  return '';
              }
              var i = 10 === String(Math.floor(t)).length ? 1000 * t : t;
              return a.N.formatTime(i / 1000, 'YYYY-MM-dd');
          })(t)
        : t;
}
function K(e, t) {
    var { displayType: i } = e || {};
    return i === A.IMAGE
        ? (t || []).map((e) => e.url)
        : i === A.DATE
        ? (function (e) {
              if (null == e || '' === e) {
                  return '';
              }
              var t = Number(e);
              return Number.isNaN(t) ? (0, s.f)(String(e)) : t;
          })(t)
        : t;
}
exports.cb = {
    url: '/api/ktt_group/platform_subsidy/v2/red_packet/stop',
    $c: true,
    $e: true
};
exports.cW = {
    url: '/api/ktt_group/goods_library/goods/import/execute',
    $c: true,
    $s: true
};
exports.aB = {
    url: '/api/ktt_gateway/follower_group/query_group_overview',
    $c: true
};
exports.aC = {
    url: '/api/ktt_gateway/follower_group/page_query_group_follower',
    $c: true
};
exports.cf = {
    url: '/api/ktt_group/freight/v2/query_material_list',
    $c: true,
    $s: true
};
exports.ck = {
    url: '/api/ktt_group/freight/v2/query_template_info',
    $c: true,
    $s: true
};
exports.cw = {
    url: '/api/ktt_group/freight/v2/create_material',
    $c: true,
    $s: true
};
exports.cv = {
    url: '/api/ktt_group/freight/v2/modify_material',
    $c: true,
    $s: true
};
exports.cy = {
    url: '/api/ktt_group/freight/v2/delete_material',
    $c: true,
    $s: true
};
exports.bA = {
    url: '/api/ktt_group/freight/v2/create_template_with_material',
    $c: true,
    $s: true
};
exports.bS = {
    url: '/api/ktt_group/freight/v2/create_template_with_template',
    $c: true,
    $s: true
};
exports.cu = {
    url: '/api/ktt_group/freight/v2/create_mall_template',
    $c: true,
    $s: true
};
exports.ct = {
    url: '/api/ktt_group/freight/v2/modify_mall_template',
    $c: true,
    $s: true
};
exports.cx = {
    url: '/api/ktt_group/freight/v2/delete_mall_template',
    $c: true,
    $s: true
};
exports.Z = {
    url: '/api/ktt_group/freight/v2/query_mall_template_gray',
    $c: true,
    $s: true,
    $e: true
};
exports.Y = {
    url: '/api/ktt_group/freight/v2/query_mall_template_info',
    $c: true,
    $s: true
};
exports.aU = {
    url: '/api/ktt_group/activity_user/query/owner_last_config',
    $c: true,
    $s: true
};
exports.bM = {
    url: '/api/ktt_group/activity_announcement/push',
    $c: true,
    $s: true
};
exports.cU = {
    url: '/api/ktt_group/activity_goods/query_goods_extra_info',
    $c: true,
    $s: true
};
exports.b6 = {
    url: '/api/ktt_group/group_query/query_hide_goods_statistic_info',
    $c: true,
    $e: true,
    $s: true
};
var W = (exports.h = {
    NORMAL: 0,
    SYNCHRONIZE: 1,
    XC: 2
});
var z = (exports.T = {
    page_sn: 55821,
    page_name: 'ktt_add_goods'
});
function Z(e, t) {
    var { isModify: r } = void 0 === t ? {} : t;
    var a = {};
    var o = {};
    var s = '';
    var n = '';
    e.forEach((e) => {
        var { soldQuantity: t = 0, specList: r } = e;
        (r || []).forEach((e) => {
            var { parentName: r, name: n } = e;
            if (r && 'undefined' !== r) {
                s += n;
                a[r]
                    ? o[r][n] || (a[r].specList.push(e), (o[r][n] = true))
                    : ((a[r] = {
                          specList: [e],
                          allSoldQuantity: 0
                      }),
                      (o[r] = i({}, n, true)));
                a[r].allSoldQuantity += t || 0;
            }
        });
    });
    var p = (Object.keys(a) || []).map(
        (e) => (
            (n += e),
            {
                parentName: e,
                specList: a[e].specList,
                allSoldQuantity: r ? a[e].allSoldQuantity : 0
            }
        )
    );
    return {
        specNameStr: s,
        specParentNameStr: n,
        skuInfoList: p
    };
}
function X(e) {
    return (
        (e.specList || [])
            .map((e) => e.specId)
            .sort()
            .join(',') || 'default'
    );
}
function J(e) {
    return 'number' == typeof e && e >= 0 ? a.N.price(e, 100) : '';
}
function ee(e) {
    return parseFloat(e) >= 0 ? Math.round(100 * +e) : -1;
}
function te(e) {
    return 'number' == typeof e && e >= 0 ? Math.floor(e) : -1;
}
function ie(e, t) {
    return parseFloat(e) >= 0 ? a.N.price(100 * +e, 100) : J(t);
}
function re(e, i, r) {
    if (void 0 === i) {
        i = {};
    }
    var { isModify: o } = void 0 === r ? {} : r;
    e.length || (e = [N()]);
    var s;
    var n = o || void 0 === o;
    var { goodsActivityType: p } = i;
    var c = [];
    var u = [];
    var l = [];
    var d = [];
    var m = 0;
    var y = 0;
    var g = 0;
    var _ = 0;
    var x = 0;
    var h = 0;
    var v = {};
    var f = 0;
    var k = {
        quantity: 0,
        reserveQuantity: 0,
        limitQuantity: 0,
        soldQuantity: 0,
        quantityType: 0
    };
    s = (e || []).map((e, i) => {
        var {
            quantity: r = 0,
            reserveQuantity: o = 0,
            thumbUrl: s,
            externalSkuId: b = '',
            soldQuantity: S = 0,
            specList: E,
            originPrice: P = 0,
            quantityType: I,
            price: T,
            skuId: L = 0,
            commissionCostPrice: N,
            commissionLimitMinPrice: M = 0,
            totalQuantity: C = 0
        } = e;
        var w = o || 0;
        var O = n ? S : 0;
        var $ = X(e);
        var Q = Object.assign(
            {
                quantity: 0,
                reserveQuantity: 0,
                limitQuantity: -1,
                soldQuantity: 0
            },
            e.skuLimitQuantity
        );
        var R = -1 === Q.limitQuantity ? 1 : 0;
        var A = te(e.costPrice);
        var q = J(A);
        Object.assign(Q, {
            quantityType: R
        });
        Object.assign(k, {
            quantity: k.quantity + (Q.quantity || 0),
            reserveQuantity: k.reserveQuantity + (Q.reserveQuantity || 0),
            limitQuantity: k.limitQuantity + (Q.limitQuantity || 0),
            soldQuantity: k.soldQuantity + (Q.soldQuantity || 0),
            quantityType: k.quantityType || R
        });
        f = f || I;
        x = x ? Math.min(x, P) : P;
        h = Math.max(h, P);
        0 === i
            ? ((c = [T, T]), (u = [N || 0, N || 0]), (l = [A, A]), (d = [M, M]))
            : ((c[0] = Math.min(c[0], T)),
              (u[0] = Math.min(u[0], N || 0)),
              (d[0] = Math.min(d[0], M)),
              A >= 0 && (l[0] = l[0] >= 0 ? Math.min(l[0], A) : A),
              (c[1] = Math.max(c[1], T)),
              (u[1] = Math.max(u[1], N || 0)),
              (d[1] = Math.max(d[1], M)),
              (l[1] = Math.max(l[1], A)));
        m += C;
        g += O;
        _ += w;
        y += r;
        var G = void 0 === N ? '' : a.N.price(N, 100);
        var D = t(
            t({}, e),
            {},
            {
                commissionCostPriceYuan: G,
                quantity: r,
                externalSkuId: b,
                originPrice: P,
                reserveQuantity: w,
                totalQuantity: C,
                skuId: n ? L : 0,
                thumbUrl: s,
                price: T,
                priceInYuan: (T && a.N.price(T, 100)) || '',
                specList: E,
                specIdList: (E || []).map((e) => e.specId),
                soldQuantity: O,
                quantityType: I,
                skuLimitQuantity: Q,
                costPrice: A,
                costPriceInYuan: q
            }
        );
        if ($) {
            v[$] = D;
            Object.assign(
                v[$],
                (0, a.r)({
                    goodsActivityType: p
                })
            );
        }
        return D;
    });
    var { skuInfoList: b, specNameStr: S, specParentNameStr: E } = Z(s);
    var P = [];
    if (Object.keys(v).length > 1) {
        b.forEach((e) => {
            var t = e.specList.map((e) => e.name);
            P.push(e.parentName + '：' + t.join('，'));
        });
    }
    return {
        skuList: s,
        selectSkuName: P.length > 0 ? '' : (0, a.k)(s[0], 'specList[0].name') || '',
        specNameStr: S,
        specParentNameStr: E,
        skuStrList: P,
        originPriceLow: x,
        originPriceHigh: h,
        originPriceLowYuan: a.N.price(x, 100),
        originPriceHighYuan: a.N.price(h, 100),
        priceInterval: c.map((e) => a.N.price(e, 100)),
        costPriceYuanInterval: u.map((e) => a.N.price(e, 100)),
        realCostPriceInterval: l.map((e) => J(e)),
        limitMinPriceYuanInterval: d.map((e) => a.N.price(e, 100)),
        quantity: y,
        totalQuantity: m || 0,
        soldQuantity: n ? g : 0,
        reserveQuantity: (n && _) || 0,
        skuInfoList: b,
        specIdsMapSku: v,
        needGoToMulSku: e.length > 1 || b.length > 1 || (1 === b.length && '默认规格' !== b[0].parentName),
        quantityType: f
    };
}
function ae(e) {
    if (void 0 === e) {
        e = [];
    }
    return e.length < 2
        ? {
              minBuy: 0,
              limitBuy: 0
          }
        : {
              minBuy: 1 === e[0] ? 1 : 0,
              startBuy: 2 === e[0] ? e[1] + 1 : 0,
              limitBuy: 3 === e[0] ? e[1] + 1 : 0
          };
}
function oe(e) {
    var { minBuy: t = 0, startBuy: i = 0, limitBuy: r = 0 } = e;
    return t ? [1, 0] : i ? [2, i - 1] : r ? [3, r - 1] : [0, 0];
}
function se(e) {
    var { categoryInfo: t = {}, goodsPropertyList: i = [] } = e;
    var { catName1: r, catName2: a, catName3: o, catName4: s } = t || {};
    var n = (i || []).reduce((e, t) => {
        var { name: i, values: r } = t;
        e[i] = j(t, r);
        return e;
    }, {});
    return {
        showCategoryName: [r, a, o, s].filter((e) => e).join('>') || '',
        goodsPropDataMp: n
    };
}
function ne(e) {
    return a.N.price(e, 100);
}
function pe(e) {
    return Math.round(100 * parseFloat(e));
}
function ce(e, t) {
    if (e && t) {
        return ne(pe(e) - pe(t));
    }
}
function ue(e) {
    return (0, n.t)(
        (e || [])
            .map((e) => {
                var { parentName: t = '', name: i = '' } = e;
                return {
                    parentName: t.trim(),
                    name: i.trim()
                };
            })
            .sort((e, t) => (e.parentName > t.parentName ? 1 : 0))
            .map((e) => {
                var { parentName: t, name: i } = e;
                return t + ' ' + i;
            })
            .join(' ')
    );
}
function le(e) {
    return e.map((e) => {
        var {
            priceInYuan: i,
            totalQuantity: r,
            soldQuantity: a,
            reserveQuantity: o,
            commissionCostPriceYuan: s,
            commissionLimitMinPriceYuan: n,
            quantityType: p,
            quantity: c,
            costPriceInYuan: u
        } = e;
        var l = 1 === p ? x : void 0 === r ? c : r;
        var d = l - a - o;
        return t(
            t({}, e),
            {},
            {
                remainQuantity: d,
                commissionCostPrice: s ? Math.round(100 * +s) : void 0,
                commissionLimitMinPrice: n ? Math.round(100 * +n) : void 0,
                price: Math.round(100 * +i),
                totalQuantity: l,
                quantity: d,
                costPrice: ee(u)
            }
        );
    });
}
exports.a1 = {
    page_sn: 58162,
    page_name: 'ktt_add_multi_spec'
};
exports.af = {
    page_sn: '55823',
    page_name: 'ktt_add_mention_address'
};
exports.aq = {
    page_sn: '82553',
    page_name: 'ktt_add_spec_templete'
};
exports.dT = {
    page_sn: '100473',
    page_name: 'ktt_spec_templete_manage'
};
exports.K = {
    page_sn: '93798',
    page_name: 'ktt_add_gift_edit'
};
exports.N = {
    page_sn: '93797',
    page_name: 'ktt_add_gifts'
};
exports.au = {
    page_sn: '55824',
    page_name: 'ktt_category_library'
};
exports.ay = {
    page_sn: 61997,
    page_name: 'ktt_choose_help_sell'
};
exports.aG = {
    page_sn: 54666,
    page_name: 'ktt_commission_distribution'
};
exports.aW = {
    page_sn: '55826',
    page_name: 'ktt_copy_history_activity'
};
exports.bv = {
    page_sn: '32986',
    page_name: 'ktt_createChain'
};
exports.dY = {
    page_sn: '79374',
    page_name: 'ktt_tabsmanage'
};
exports.c5 = {
    page_sn: '84978',
    page_name: 'ktt_create_chain_desc'
};
exports.ca = {
    page_sn: 62684,
    page_name: 'ktt_create_discount'
};
exports.cc = {
    page_sn: 62685,
    page_name: 'ktt_create_discount_add'
};
exports.cd = {
    page_sn: 92323,
    page_name: 'ktt_create_discount_bind_goods'
};
exports.cj = {
    page_sn: 60651,
    page_name: 'ktt_deliver_manage'
};
exports.cs = {
    page_sn: 60654,
    page_name: 'ktt_deliver_manage_add'
};
exports.cm = {
    page_sn: 60655,
    page_name: 'ktt_deliver_manage_location'
};
exports.cn = {
    page_sn: 56744,
    page_name: 'ktt_deliver_method'
};
exports.cB = {
    page_sn: '71894',
    page_name: 'ktt_goods_edit'
};
exports.cG = {
    page_sn: '55827',
    page_name: 'ktt_goods_library'
};
exports.cV = {
    page_sn: '55831',
    page_name: 'ktt_import_goods'
};
exports.cY = {
    page_sn: 67556,
    page_name: 'ktt_local_distribution'
};
exports.d0 = {
    page_sn: 67555,
    page_name: 'ktt_logistics_method'
};
exports.ds = {
    page_sn: '63150',
    page_name: 'ktt_mention_address_captain_info'
};
exports.dv = {
    page_sn: '52016',
    page_name: 'ktt_mention_manager'
};
exports.dx = {
    page_sn: 58163,
    page_name: 'ktt_multi_spec_set'
};
exports.dP = {
    page_sn: 67558,
    page_name: 'ktt_set_mention'
};
exports.d_ = {
    page_sn: 67557,
    page_name: 'ktt_user_extra_info'
};
exports.dg = {
    page_sn: 79449,
    page_name: 'ktt_lucky_wheel'
};
exports.cM = {
    page_sn: 76706,
    page_name: 'ktt_group_buy_picker'
};
exports.dp = {
    page_sn: 83996,
    page_name: 'ktt_lucky_wheel_confirm'
};
exports.cP = {
    page_sn: 76705,
    page_name: 'ktt_group_buy_setter'
};
exports.cQ = {
    page_sn: 85476,
    page_name: 'ktt_group_buy_guide'
};
exports.dS = {
    page_sn: 72992,
    page_name: 'ktt_set_mention_bonus'
};
exports.c6 = {
    page_sn: 71198,
    page_name: 'ktt_create_coupon_add'
};
exports.dJ = {
    page_sn: 73857,
    page_name: 'ktt_promotion_set'
};
exports.dD = {
    page_sn: 73835,
    page_name: 'ktt_new_member_coupon_list'
};
exports.cR = {
    page_sn: 83307,
    page_name: 'ktt_ignore_vip_discount_setting'
};
exports.cT = {
    page_sn: 83174,
    page_name: 'ktt_img_mark_set'
};
exports.dV = {
    page_sn: 87395,
    page_name: 'ktt_step_price_setting'
};
exports.dU = {
    page_sn: 87394,
    page_name: 'ktt_step_price_goods_picker'
};
exports.aa = {
    page_sn: 89600,
    page_name: 'ktt_add_label'
};
exports.dM = {
    page_sn: 90308,
    page_name: 'ktt_activity_feed_setting'
};
exports.cN = {
    page_sn: 92187,
    page_name: 'ktt_group_admin_list'
};
exports.cO = {
    page_sn: 92186,
    page_name: 'ktt_group_admin_setting'
};
exports.cl = {
    page_sn: 107891,
    page_name: 'ktt_deliver_manage_city'
};
exports.$ = {
    page_sn: 107407,
    page_name: 'ktt_add_goods_image'
};
exports.cX = {
    page_sn: '113638',
    page_name: 'ktt_import_goods_fail_result'
};
exports.aV = {
    page_sn: '113780',
    page_name: 'ktt_community_list'
};
exports.ce = {
    page_sn: '114497',
    page_name: 'ktt_delete_goods'
};
exports.dX = {
    page_sn: '120861',
    page_name: 'ktt_store_list_to_b'
};
exports.at = {
    page_sn: '120858',
    page_name: 'ktt_add_store'
};
exports.am = {
    page_sn: '122945',
    page_name: 'ktt_add_service_promise'
};
exports.dK = {
    page_sn: '122946',
    page_name: 'ktt_service_promise_list'
};
exports.dN = {
    page_sn: '129793',
    page_name: 'ktt_set_lead_activity_config'
};
exports.d4 = {
    page_sn: '137691',
    page_name: 'ktt_lucky_order_set'
};
exports.d2 = {
    page_sn: '137688',
    page_name: 'ktt_lucky_order_detail'
};
exports.d3 = {
    page_sn: '137687',
    page_name: 'ktt_lucky_order_list'
};
exports.l = {
    page_sn: '139049',
    page_name: 'ktt_add_acg_goods_edit'
};
exports.j = {
    page_sn: '139050',
    page_name: 'ktt_acg_poster_slice_image'
};
exports.dA = {
    page_sn: '138945',
    page_name: 'ktt_multiple_spec_set_tutorial'
};
exports.k = {
    page_sn: '139149',
    page_name: 'ktt_acg_select_goods_ip'
};
exports.A = {
    page_sn: '139330',
    page_name: 'ktt_acg_edit_shipping_template'
};
exports.cL = {
    page_sn: '143189',
    page_name: 'ktt_goods_part_edit'
};
exports.dG = {
    page_sn: 88571,
    page_name: 'ktt_point_goods_edit'
};
var de = (exports._ = 1000000);
exports.P = 2000;
var me = {
    showSelectCategoryPanel: false,
    goodsPropTemplateList: [],
    catPropertyTemplateTypeList: [],
    GOODS_PROP_TYPE: A,
    operateSelectInfo: {},
    isPowerBank: false,
    qualificationMsg: '',
    canPassQualification: false,
    qualificationCheckType: 0,
    missingQualificationAuditing: false,
    skuPropertyList: []
};
var ye = {
    gp(e) {
        if (void 0 === e) {
            e = {};
        }
        this.queryCategoryPropertyTemplate(e).then((e) => {
            if (e) {
                var { goodsPropertyList: t, catPropertyTemplateTypeList: i, isPowerBank: r, skuPropertyList: a } = e;
                this.setData({
                    goodsPropTemplateList: t || [],
                    catPropertyTemplateTypeList: i,
                    isPowerBank: r,
                    skuPropertyList: a || []
                });
            }
        });
        this.checkGoodsCategoryQualification();
    },
    queryCategoryPropertyTemplate: (0, a._)(function (e) {
        var that = this;
        var { activityType: i, subActivityType: r, collectionActivityNo: o } = that;
        var s = V(e);
        if (s) {
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/group_query/category/query_category_property_template',
                        $c: true,
                        data: {
                            cat_id: s,
                            activity_type: i,
                            sub_activity_type: r,
                            collection_activity_no: o
                        }
                    })
                    .catch(a.e),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { goodsPropertyList: t, catPropertyTemplateTypeList: i, skuPropertyList: r = [] } = e.result;
                        return {
                            goodsPropertyList: t,
                            catPropertyTemplateTypeList: i,
                            isPowerBank: (i || []).includes(R.POWER),
                            skuPropertyList: r
                        };
                    }
                }
            );
        }
        that.setData({
            goodsPropTemplateList: [],
            isPowerBank: false,
            goodsPropDataMp: {},
            skuPropertyList: []
        });
    }),
    gq: (0, a.bM)(
        (0, a._)(function (e) {
            var t;
            var i;
            var that = this;
            var { selectedCategory: o } = (0, a.g)(e);
            var { isPowerBank: s } = that;
            var n = that.getGoodsInfoData() || {};
            var { skuInfoList: p } = n;
            var { catName1: c, catName2: u, catName3: l, catName4: d } = o;
            return (0, a.f)(that.queryCategoryPropertyTemplate(o), function (e) {
                var m = false;
                var { goodsPropertyList: y, catPropertyTemplateTypeList: g, isPowerBank: _, skuPropertyList: x } = e || {};
                var h = s !== _ && (null == p ? void 0 : p.length);
                var v = V(n.categoryInfo);
                var f = V(o);
                var k = !!f && v !== f;
                return (0, a.d)(
                    function () {
                        if (h) {
                            return (0, a.f)(
                                that.$showModal({
                                    content: '更换商品品类，商品已设置的规格将会被清空，是否继续更换',
                                    cancelText: '取消',
                                    confirmText: '确认'
                                }),
                                function (e) {
                                    (null == e ? void 0 : e.confirm) || (m = true);
                                }
                            );
                        }
                    },
                    function (a) {
                        if (m) {
                            return a;
                        }
                        var s = Object.assign(n, {
                            categoryInfo: o,
                            showCategoryName: [c, u, l, d].filter((e) => e).join('>')
                        });
                        if (h) {
                            Object.assign(s, {
                                marketPrice: 0,
                                marketPriceYuan: '',
                                costPriceLowYuan: '0',
                                costPriceHighYuan: '0',
                                totalQuantity: 0,
                                soldQuantity: 0,
                                reserveQuantity: 0,
                                skuList: [N()],
                                skuInfoList: [],
                                priceInterval: [],
                                needGoToMulSku: false
                            });
                        }
                        that.hasEditCategory = true;
                        var p = {
                            showSelectCategoryPanel: false,
                            goodsPropTemplateList: y || [],
                            catPropertyTemplateTypeList: g,
                            isPowerBank: _,
                            skuPropertyList: x
                        };
                        if (k && e) {
                            var v = that.getGoodsPropertyData();
                            var f = {};
                            (y || []).forEach((e) => {
                                var { name: t, displayType: i } = e || {};
                                if (t) {
                                    f[t] = i === A.SELECT ? '' : v[t] || '';
                                }
                            });
                            Object.assign(p, {
                                goodsPropDataMp: f
                            });
                        }
                        (null === (i = null === (t = that.$currentPage) || void 0 === t ? void 0 : t.pageProperties) || void 0 === i ? void 0 : i.page_name) == z.page_name
                            ? Object.assign(p, s)
                            : Object.assign(p, {
                                  goodsInfo: s
                              });
                        that.setData(p);
                        that.checkGoodsCategoryQualification();
                    }
                );
            });
        })
    ),
    checkGoodsCategoryQualification: (0, a._)(function () {
        var that = this;
        var { activityType: t, subActivityType: i, collectionActivityNo: r } = that;
        var { categoryInfo: o } = that.getGoodsInfoData() || {};
        var s = that.getGoodsPropertyData() || {};
        var { catId: n } = o || {};
        if (n && t !== a.cm.DISTRIBUTION_HELPER) {
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/group_query/category/check_goods_category_qualification',
                        $c: true,
                        $e: true,
                        data: {
                            leaf_cat_id: n,
                            activity_type: t,
                            sub_activity_type: i,
                            collection_activity_no: r
                        }
                    })
                    .catch(a.e),
                function (t) {
                    if (null == t ? void 0 : t.result) {
                        var { pass: i, errorMsg: r, canPassFarm: a, checkType: o, missingQualificationAuditing: n } = t.result;
                        var p = false;
                        Object.keys(s || {}).forEach((e) => {
                            if (e === q.foodScPackagingType) {
                                p = '食用农产品' === s[e];
                            }
                        });
                        that.canPassFarm = a;
                        that.setData({
                            qualificationMsg: i ? '' : r,
                            canPassQualification: p && a,
                            qualificationCheckType: o,
                            missingQualificationAuditing: n
                        });
                    }
                }
            );
        }
        that.setData({
            qualificationMsg: ''
        });
    }),
    gr() {
        var { categoryInfo: e } = this.getGoodsInfoData() || {};
        var { catId: t } = e || {};
        if (t) {
            this.$baseRequest({
                url: '/api/ktt_group/group_query/category/report_recent_goods_category',
                $c: true,
                $e: true,
                data: {
                    leaf_cat_id: t
                }
            }).catch(a.e);
        }
    },
    gs() {
        this.setData({
            showSelectCategoryPanel: false
        });
    },
    gt(e) {
        var { value: t, name: i } = (0, a.g)(e);
        if (i === q.foodScPackagingType) {
            this.setData({
                canPassQualification: this.canPassFarm && '食用农产品' === t
            });
        }
    },
    getGoodsInfoData() {
        var e;
        var t;
        if ((null === (t = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.pageProperties) || void 0 === t ? void 0 : t.page_name) == z.page_name) {
            var { skuInfoList: i, categoryInfo: r } = this;
            return {
                skuInfoList: i,
                categoryInfo: r
            };
        }
        return this.goodsInfo || {};
    },
    getGoodsPropertyData() {
        var e = this.zpSelectComponent('#goods-property-list');
        return e ? e.getPropertyData() || {} : this.goodsPropDataMp || {};
    },
    gu() {
        var e;
        var t = this.zpSelectComponent('#goods-property-list');
        return !!(null === (e = null == t ? void 0 : t.isPrefilling) || void 0 === e ? void 0 : e.call(t));
    },
    gv(e) {
        var t = this.getGoodsPropertyData() || {};
        var { goodsPropTemplateList: i, catPropertyTemplateTypeList: r } = this;
        (i || []).forEach((i) => {
            var { displayType: a, name: o, desc: s } = i;
            var n = t[o];
            var p = '请' + (a === A.IMAGE ? '上传' : '填写') + s;
            if (H(i, t)) {
                e.add('required', null == n ? void 0 : n.length, p);
            }
            if ((null == r ? void 0 : r.includes(R.FOOD_SC)) && o === q.foodScLicenseNo) {
                var c = t[q.foodScOrigin];
                var u = t[q.foodScPackagingType];
                '非中国大陆' === c || ['食用农产品', '小作坊'].includes(u) || e.add('required', null == n ? void 0 : n.length, '请填写' + s);
            }
        });
        if (this.gu()) {
            e.add('required', '', '商品属性信息获取中，请稍后重试');
        }
    },
    validateQualification() {
        var { qualificationMsg: e, canPassQualification: t, qualificationCheckType: i } = this;
        if (e && !t) {
            var r = 2 === i;
            this.$showModal({
                title: r ? '请签署承诺函' : '请上传类目资质',
                content: e,
                cancelText: '取消',
                confirmText: r ? '立即签署' : '立即上传'
            }).then((e) => {
                if (null == e ? void 0 : e.confirm) {
                    this.gw();
                }
            });
            return false;
        }
        return true;
    },
    gw() {
        var { qualificationCheckType: e } = this;
        2 === e
            ? (this.$addNextShowCallback(() => {
                  this.checkGoodsCategoryQualification();
              }),
              (0, a.T)({
                  pageName: 'ktt_test_report_commitment'
              }))
            : (0, a.O)({
                  url: a.L.addOrEditLicense
              });
    },
    getSubmitGoodsPropertyList() {
        var { goodsPropTemplateList: e } = this;
        var t = this.getGoodsPropertyData() || {};
        return (e || []).map((e) => {
            var { name: i, displayType: r } = e;
            return {
                name: i,
                values: K(e, (0, a.k)(t, i)),
                displayType: r
            };
        });
    }
};
var ge =
    ((exports.J = t(
        {
            data: t({}, me)
        },
        ye
    )),
    (exports.cA = (0, a.b$)({
        d: t({}, me),
        m: t({}, ye)
    })),
    (exports.O = {
        fetchGoodsInfo: (0, a._)(function (e) {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, F),
                            {},
                            {
                                data: {
                                    materialId: e
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (e) {
                    if (e && e.success) {
                        var {
                            result: { goodsMaterial: t }
                        } = e;
                        that.setData(that.formatGoodsInfo(t));
                        return t;
                    }
                }
            );
        }),
        formatGoodsInfo(e) {
            var { goodsMaterialType: i, categoryInfo: r, goodsPropertyList: o } = e;
            var s = i === W.SYNCHRONIZE;
            return t(
                t(
                    t({}, e),
                    {},
                    {
                        quantityType: e.quantityType || 0,
                        marketPriceYuan: e.marketPrice ? a.N.price(e.marketPrice, 100) : '',
                        imageUrls: e.imageUrls
                            .map((e) => ({
                                url: e
                            }))
                            .filter((e) => {
                                var { url: t } = e;
                                return -1 === a.ar.indexOf(t);
                            }),
                        quantitySynchronize: s,
                        preQuantitySynchronize: s
                    },
                    this.formatSkuInfoList(e.skuList)
                ),
                {},
                {
                    weight: parseFloat(((e.weight || 0) / 1000).toFixed(3)) || 0
                },
                se({
                    categoryInfo: r,
                    goodsPropertyList: o
                })
            );
        },
        formatSkuInfoList(e) {
            if (void 0 === e) {
                e = [];
            }
            if (!e.length) {
                return {
                    skuList: [
                        {
                            priceInYuan: '',
                            totalQuantity: x,
                            thumbUrl: '',
                            specIdList: [],
                            quantityType: 1,
                            costPriceInYuan: ''
                        }
                    ],
                    skuInfoList: [],
                    totalQuantity: x,
                    specIdsMapSku: {},
                    priceInterval: [],
                    soldQuantity: 0,
                    reserveQuantity: 0,
                    realCostPriceInterval: []
                };
            }
            var i;
            var r = [];
            var o = [];
            var s = 0;
            var n = 0;
            var p = 0;
            var c = {};
            var u = {};
            var l = [];
            i = (e || []).map((e, i) => {
                var {
                    skuMaterialId: d,
                    thumbUrl: m,
                    price: y,
                    specList: g,
                    quantity: _,
                    soldQuantity: h = 0,
                    reserveQuantity: v = 0,
                    quantityType: f = 0,
                    priceInYuan: k,
                    externalSkuId: b
                } = e;
                var S = 1 === f ? x : parseInt('' + _, 10);
                var E = X(e);
                var P = te(e.costPrice);
                var I = J(P);
                (e.specList || []).forEach((e) => {
                    var { specId: t, parentName: i } = e;
                    if (l.indexOf(t) < 0) {
                        Object.prototype.hasOwnProperty.call(u, i) ? u[i].push(e) : (u[i] = [e]);
                        l.push(t);
                    }
                });
                p += h;
                n += parseInt('' + v, 10);
                c[E] = t(
                    t({}, e),
                    {},
                    {
                        totalQuantity: S,
                        priceInYuan: k || a.N.price(y, 100),
                        costPrice: P,
                        costPriceInYuan: I
                    }
                );
                0 === i
                    ? ((r = [y, y]), (o = [P, P]))
                    : ((r[0] = Math.min(r[0], y)), P >= 0 && (o[0] = o[0] >= 0 ? Math.min(o[0], P) : P), (r[1] = Math.max(r[1], y)), (o[1] = Math.max(o[1], P)));
                s += S;
                return t(
                    t({}, e),
                    {},
                    {
                        skuMaterialId: d,
                        thumbUrl: m,
                        externalSkuId: b,
                        priceInYuan: a.N.price(y, 100),
                        quantity: _,
                        totalQuantity: S,
                        specList: g,
                        quantityType: f,
                        specIdList: (g || []).map((e) => e.specId),
                        costPrice: P,
                        costPriceInYuan: I
                    }
                );
            });
            return {
                soldQuantity: p,
                reserveQuantity: n,
                skuList: i || [],
                priceInterval: r.map((e) => a.N.price(e, 100)),
                realCostPriceInterval: o.map((e) => J(e)),
                totalQuantity: s,
                skuInfoList: (Object.keys(u || {}) || []).map((e) => ({
                    parentName: e,
                    specList: u[e]
                })),
                specIdsMapSku: c
            };
        },
        getSubmitData(e, t) {
            var i;
            var {
                goodsName: r,
                description: a,
                imageUrls: o,
                materialId: s,
                id: n,
                categoryId: p,
                skuList: c,
                labels: u,
                marketPriceYuan: l,
                videoList: d,
                foreignGoodsId: m,
                quantitySynchronize: y,
                promoInfo: g,
                weight: _,
                enableHelpSell: x,
                helpSellProportion: h,
                isSupply: v,
                categoryInfo: f
            } = e || this;
            var { newGoods: k } = t || {};
            var b = (c || []).map((e) => {
                var {
                    skuMaterialId: t,
                    priceInYuan: i,
                    externalSkuId: r,
                    specIdList: a,
                    totalQuantity: o,
                    thumbUrl: s,
                    quantityType: n,
                    skuId: p,
                    costPriceInYuan: c,
                    skuPropertyList: u
                } = e;
                return {
                    skuId: p,
                    skuMaterialId: t,
                    price: Math.round(100 * parseFloat(i)),
                    quantity: o,
                    totalQuantity: o,
                    isOnSale: 1,
                    thumbUrl: s || '',
                    externalSkuId: k ? '' : r || '',
                    specIdList: a,
                    quantityType: n,
                    costPrice: ee(c),
                    skuPropertyList: (u || []).map((e) => ({
                        name: e.name,
                        values: e.values
                    }))
                };
            });
            var S = {
                goodsName: r,
                description: a,
                imageUrls: o.map((e) => e.url),
                materialId: s,
                foreignGoodsId: m,
                id: n,
                categoryId: p,
                videoList: d,
                skuList: b,
                quantityType: b.some((e) => 1 === e.quantityType) ? 1 : 0,
                labels: u || [],
                marketPrice: Math.round(100 * (+l || 0)),
                goodsMaterialType: y ? W.SYNCHRONIZE : W.NORMAL,
                weight: _
            };
            var E = (null === (i = this.getSubmitGoodsPropertyList) || void 0 === i ? void 0 : i.call(this)) || (null == e ? void 0 : e.goodsPropertyList) || [];
            if (null == E ? void 0 : E.length) {
                Object.assign(S, {
                    goodsPropertyList: E
                });
            }
            if (null == f ? void 0 : f.catId) {
                Object.assign(S, {
                    catId: null == f ? void 0 : f.catId
                });
            }
            if (g && g.promotionEventSn) {
                Object.assign(S, {
                    promoInfo: g
                });
            }
            x
                ? Object.assign(S, {
                      mallSupplyGoodsConfig: {
                          enableHelpSell: x,
                          commissionRate: parseInt((parseFloat(h) / 100) * 100000)
                      }
                  })
                : v &&
                  Object.assign(S, {
                      mallSupplyGoodsConfig: {
                          enableHelpSell: x
                      }
                  });
            return S;
        },
        goodsUpdateWithLibrary() {
            var { isEdit: e } = this;
            var t = B;
            if (e) {
                t = U;
            }
            return this.$baseRequest(t, this.getSubmitData());
        }
    }),
    (exports.Q = {
        onLoad() {
            var { GOODS_TAGS_PATH: e } = this;
            if (e) {
                a.J.listen(101, (t) => {
                    var { labelList: r } = t || {};
                    this.setData(i({}, e, r));
                });
            }
        },
        onUnload() {
            a.J.cancel(101);
        },
        gotoAddLabel(e) {
            var { GOODS_TAGS_PATH: t } = this;
            if (t) {
                (this.handleEditItemClick && !this.handleEditItemClick(e)) ||
                    (a.J.trigger(100, {
                        labelList: (0, a.dB)((0, a.k)(this, t) || [])
                    }),
                    (0, a.O)({
                        url: a.L.addLabel
                    }));
            }
        }
    }),
    (exports.c_ = {
        NORMAL: 0,
        BILL: 1
    }),
    (exports.aN = {
        NONE: 100000,
        DAY: 100101,
        TWO_DAY: 100102,
        THREE_DAY: 100103,
        WEEK: 100104
    }),
    (exports.aO = {
        NONE: 100000,
        DAY: 100201,
        TWO_DAY: 100202,
        THREE_DAY: 100203
    }),
    (exports.X = {
        templateId: '0',
        templateName: '默认全国包邮',
        templateDesc: '默认全国包邮',
        mallTemplateName: '全国包邮'
    }),
    {
        handleCostPriceInput(e) {
            var { value: t, path: r, max: o = 500000, maxMessage: s = '成本价过高' } = (0, a.g)(e);
            o && t - o > 0
                ? (s &&
                      this.$showToast({
                          title: s
                      }),
                  this.setData(i({}, r, +o)))
                : (0, a.c5)(this, r, t);
        },
        handleCostPriceBlur(e) {
            var { value: t, path: r, max: o = 500000, maxMessage: s = '成本价过高' } = (0, a.g)(e);
            o && t - o > 0
                ? (s &&
                      this.$showToast({
                          title: s
                      }),
                  this.setData(i({}, r, +o)))
                : String(t).trim() && /^[0-9]*(\.?)[0-9]*$/g.test(String(t))
                ? this.setData(i({}, r, a.N.price(100 * t, 100)))
                : this.setData(i({}, r, ''));
        },
        addCostPriceValidator: function (e, t, i) {
            if (void 0 === i) {
                i = 500000;
            }
            '' === e || null === e || ((t = t || new a.bN()).add('shouldBePrice', e, '成本价输入不正确', true), t.add('maxValue', e, i, '成本价过高'));
            return t;
        },
        validateCostPrice(e, t) {
            if ('' === e || null === e) {
                return true;
            }
            var i = this.addCostPriceValidator(e, t).validate();
            if (i) {
                this.$showToast({
                    title: i
                });
            }
            return !i;
        }
    });
exports.R = t({}, ge);
exports.cz = (0, a.b$)({
    m: t({}, ge)
});
exports.V = (0, a._)(function () {
    return (0, a.f)(
        (0, a.b)({
            url: '/api/ktt_gateway/business/activity/user_config',
            $e: true,
            $c: true
        })
            .then((e) => e.result.maxGoodsRate / 1000)
            .catch(a.e),
        function (e) {
            return e || 50;
        }
    );
});
exports.a3 = 200;
var _e;
var xe = (exports.aL = {
    UNSET: 0,
    COPY_STATIC: 1,
    DIRECT_STATIC: 2
});
var he = (exports.bC = {
    rate: 5,
    maxPrice: 100000,
    maxSoldPercent: 45000,
    limitTime: 0
});
exports.a8 = 2000;
class ve {
    constructor() {
        this.freePriceControlGrayParams = he;
        this.commissionConfigType = c.C.UNSET;
        this.distributionType = xe.UNSET;
        this.isCopyStatic = false;
        this.createTime = 1 / 0;
        this.isActivityTypeDistributionHelper = false;
        this.activityType = a.cm.NORMAL;
        this.enableFreePriceControlFlag = false;
        this.checkCostPrice = (e, t) => {
            var i = a.N.price(100 * e, 100);
            var { skuList: r } = t;
            var { rate: o, maxPrice: s, maxSoldPercent: n, limitTime: p } = this.freePriceControlGrayParams;
            var c = (r || [])[0];
            var { priceInYuan: u, price: l, commissionLimitMinPrice: d, costPriceHigh: m } = c;
            var y = new a.bN();
            y.add('shouldBePrice', i, '供货价输入不正确');
            y.add('maxValue', i, +u, '供货价不得高于售价' + u + '元');
            var g = !!d;
            var _ = a.N.price(d);
            var x = a.N.price(d, 100);
            if (g) {
                y.add('maxValue', i, +x, '供货价不得高于最低团购价' + x + '元');
            }
            if (m) {
                var h = a.N.price(m, 100);
                y.add('minValue', i, +h, '供货价不得低于成本价' + h + '元');
            }
            if (this.createTime > p) {
                var v = a.N.price(l * (1 - n / 100000), 100);
                y.add('minValue', i, +v, '供货价不得低于最低' + v + '元');
            } else {
                var f = 166 * i * 100;
                var k = Math.max(s, o * i * 100);
                if (f <= k && this.enableFreePriceControlFlag) {
                    var b = Math.ceil(l / 166);
                    var S = g ? Math.min(b, Math.ceil(_ / 166)) : b;
                    var E = a.N.price(S, 100);
                    y.add('minValue', i, +E, '供货价不得低于最低' + E + '元');
                } else if (f > k && this.enableFreePriceControlFlag && s < o * i * 100) {
                    var P = a.N.price(Math.ceil(l / o), 100);
                    y.add('minValue', i, +P, '供货价不得低于最低' + P + '元');
                }
            }
            var I = y.validate();
            return {
                status: I ? 'error' : 'fulfilled',
                value: a.N.price(100 * i, 100),
                errMsg: I
            };
        };
        this.createTime = (0, a.am)();
    }
    set$PageGroupGray(e) {
        this.freePriceControlGrayParams = e;
    }
    setCommissionConfigType(e) {
        this.commissionConfigType = e;
        this.enableFreePriceControlFlag = this.getEnableFreeControlFlag(this.distributionType, this.activityType);
    }
    setDistributionType(e) {
        this.distributionType = e;
        this.isCopyStatic = e === xe.COPY_STATIC;
        this.enableFreePriceControlFlag = this.getEnableFreeControlFlag(e, this.activityType);
    }
    setCreateTime(e) {
        if (e) {
            this.createTime = +e;
        }
    }
    setActivityType(e) {
        this.activityType = e;
        this.isActivityTypeDistributionHelper = e === a.cm.DISTRIBUTION_HELPER;
        this.enableFreePriceControlFlag = this.getEnableFreeControlFlag(this.distributionType, e);
    }
    getEnableFreeControlFlag(e, t) {
        return (!!e || t === a.cm.DISTRIBUTION_HELPER) && this.commissionConfigType === c.C.FREE_PRICING;
    }
    checkCommissionLimitMinPrice(e, t) {
        if (!e) {
            return {
                status: 'fulfilled',
                errMsg: '',
                value: e
            };
        }
        var i = a.N.price(100 * e, 100);
        var { skuList: r } = t;
        var o = (r || [])[0];
        var { commissionCostPriceYuan: s = 0, priceInYuan: n } = o;
        var p = new a.bN();
        p.add('shouldBePrice', i, '最低团购价输入不正确');
        p.add('minValue', i, +s, '最低团购价不得少于供货价' + s + '元');
        p.add('maxValue', i, +n, '最低团购价不得多于' + n + '元');
        var c = p.validate();
        return {
            status: c ? 'error' : 'fulfilled',
            errMsg: c,
            value: a.N.price(100 * i, 100)
        };
    }
    checkPrice(e, t) {
        var i = a.N.price(100 * e, 100);
        var { skuList: r } = t;
        var o = (r || [])[0];
        var s = new a.bN();
        var { commissionCostPrice: n, commissionLimitMinPrice: p } = o;
        var { rate: c, maxPrice: u, maxSoldPercent: l, limitTime: d } = this.freePriceControlGrayParams;
        s.add('shouldBePrice', i, '售价输入不正确');
        if (this.enableFreePriceControlFlag && p) {
            var m = a.N.price(p, 100);
            s.add('minValue', i, +m, '售价不得低于' + m + '元');
        }
        if (this.enableFreePriceControlFlag && n) {
            var y = a.N.price(n, 100);
            s.add('minValue', i, +y, '售价不得少于供货价' + y + '元');
            var g = (function (e, t) {
                var { maxPrice: i, rate: r } = t;
                return Math.min(166 * e, Math.max(i, r * e));
            })(n, {
                rate: c,
                maxPrice: u
            });
            if (this.createTime > d) {
                g = n / (1 - l / 100000);
            }
            var _ = a.N.price(g, 100);
            s.add('maxValue', i, +_, '售价不得高于' + _ + '元');
        }
        var x = s.validate();
        return {
            status: x ? 'error' : 'fulfilled',
            errMsg: x,
            value: a.N.price(100 * i, 100)
        };
    }
}
exports.ah = (0, a._)(function (e) {
    var { lat: t, lng: i, coord_type: r } = e;
    return (0, a.f)(
        (0, a.eV)({
            lat: t,
            lng: i,
            coord_type: r
        }).catch(a.e),
        function (e) {
            return e ? (0, a.jL)(e).catch(a.e) : null;
        }
    );
});
exports.ag = (0, a._)(function () {
    return a.w.chooseLocation();
});
exports.ap = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, a.b)({
        url: '/api/ktt_group/service_promise/modify_template',
        $s: true,
        $c: true,
        data: t({}, e)
    })
        .then((e) => {
            var t;
            return null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.result;
        })
        .catch((e) => false);
};
exports.ao = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, a.b)({
        url: '/api/ktt_group/service_promise/create_template',
        $s: true,
        $c: true,
        data: t({}, e)
    })
        .then((e) => {
            var t;
            return null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.result;
        })
        .catch((e) => false);
};
exports.dL = (e) =>
    (0, a.b)({
        url: '/api/ktt_group/service_promise/delete_template',
        $s: true,
        $c: true,
        data: {
            promiseTemplateId: e
        }
    })
        .then((e) => {
            var t;
            return null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.result;
        })
        .catch((e) => false);
exports.bk = (e) =>
    (0, a.b)({
        url: '/api/ktt_group/service_promise/query_template',
        $s: true,
        $c: true,
        data: t({}, e)
    })
        .then((e) => {
            var t;
            return (null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.promiseTemplateList) || [];
        })
        .catch((e) => []);
exports.ai = (e) => {
    var t;
    var i =
        (null ===
            (t = e.match(
                '(?<province>[^省]+自治区|.*?省|.*?行政区|.*?市)(?<city>[^市]+自治州|.*?地区|.*?行政单位|.+盟|市辖区|.*?市|.*?县)?(?<district>[^县]+县|.+区|.+市|.+旗|.+海域|.+岛)?(?<other>.*)'
            )) || void 0 === t
            ? void 0
            : t.groups) || {};
    i.city || (i.city = i.province);
    i.other || (i.other = e);
    return i;
};
exports.a7 = () => (_e || (_e = new ve()), _e);
exports.az = {
    ALL: 'ALL',
    PART: 'PART'
};
exports.aA = {
    selected: 1,
    notSelected: 0
};
exports.aE = 3;
exports.aH = [
    {
        title: '实时结款',
        desc: '帮卖团长每卖出1单，就能立即获得1笔帮卖佣金'
    },
    {
        title: '手动发放',
        desc: '由你手动发放佣金给帮卖团长，售后更可靠（供货团结束5个自然日后未发放佣金将自动发放）'
    }
];
var fe = (exports.aS = {
    title: '固定佣金',
    desc: '你设置商品售价和佣金比例后，帮卖团长卖出商品你的收益=售价-佣金，帮卖团长获得相应佣金'
});
var ke = (exports.aT = {
    title: '团长自由定价',
    desc: '你设置商品供货价后，帮卖团长自由设置售价，卖出商品后，你的收益=供货价，帮卖团长收益=售价-供货价'
});
var be =
    ((exports.aI = [fe, ke]),
    (exports.aJ = [
        fe,
        t(
            t({}, ke),
            {},
            {
                disabled: true,
                description: {
                    title: '团长自由定价说明',
                    content: '开启允许帮卖团长继续设置帮卖的团不支持团长自由定价',
                    showCancel: false
                }
            }
        )
    ]),
    (exports.aK = ['极速退款', '24小时售后', '48小时发货', '假一赔十', '独家货源']),
    (exports.aQ = {
        ALL: 0,
        PART: 1
    }),
    (exports.aR = 0.1),
    (exports.bf = 100),
    (exports.bc = {
        self: 1,
        activity: 2,
        othersDistribution: 3,
        othersNormal: 4
    }),
    (exports.br = {
        nearByGroup: 1,
        restart: 'restart',
        sourceSync: 'source_sync'
    }),
    (exports.by = {
        NORMAL: 0,
        ONE: 1,
        TWO: 2
    }),
    (exports.bg = 30),
    (exports.bB = {
        isLotteryChain: false,
        isSupplyChain: false,
        isCoronaGroup: false,
        isNearbyGroup: false,
        isNewSettleChain: false,
        isSettleOneChain: false,
        groupDoingDays: 7,
        frontChainType: v.other,
        FRONT_CHAIN_TYPE: v,
        chainName: '团购',
        chainTitle: '',
        goodsTitle: '团购商品',
        settingTitle: '团购设置',
        expressName: '物流方式',
        groupInformTitle: '开团通知推送',
        multiLimitBuyRange: [[], [], [1, 200], [1, 200]],
        groupInformList: [a.gU.INFORM_ALL, a.gU.INFORM_HELPSELLER, a.gU.INFORM_NORMAL_MEMBER, a.gU.NO_INFORM]
    }),
    (exports.c$ = l.D.map((e) =>
        t(
            t({}, e),
            {},
            {
                isSelected: true
            }
        )
    )));
var Se =
    ((exports.bz = {
        expressType: a.bE.express,
        expressStatus: 1,
        customList: [...be],
        isNew: true,
        isCustomEmpty: 0
    }),
    (exports.b1 = {
        showCopyComments: 'showCopyComments',
        canEditGoodsInfo: 'canEditGoodsInfo',
        canGoodsPullOff: 'canGoodsPullOff',
        canEditCostPrice: 'canEditCostPrice',
        canEditGoodsName: 'canEditGoodsName',
        canEditPrice: 'canEditPrice',
        showDeleteServicePromise: 'showDeleteServicePromise',
        canEditStoreList: 'canEditStoreList',
        canEditLocalTimeConfig: 'canEditLocalTimeConfig',
        canChangeDistributionType: 'canChangeDistributionType',
        showEditDistributionType: 'showEditDistributionType',
        showEditCopyHelpSell: 'showEditCopyHelpSell',
        showEditShareHelpSell: 'showEditShareHelpSell',
        showSelfSetting: 'showSelfSetting',
        showOtherSetting: 'showOtherSetting',
        showMarketingSetBlock: 'showMarketingSetBlock',
        showAddGoodsFromOfficial: 'showAddGoodsFromOfficial',
        showMinPrice: 'showMinPrice',
        showSetForbidDiscount: 'showSetForbidDiscount',
        canAddGoodsByEdit: 'canAddGoodsByEdit',
        showSupplyChainPremiun: 'showSupplyChainPremiun',
        canDeleteGoods: 'canDeleteGoods',
        canEditShareValue: 'canEditShareValue',
        showEditShareValue: 'showEditShareValue',
        canEditEndDateTime: 'canEditEndDateTime',
        canEditQuantity: 'canEditQuantity',
        showAddFans: 'showAddFans',
        showPromoSetBlock: 'showPromoSetBlock',
        showServicePromise: 'showServicePromise',
        canEditStartTime: 'canEditStartTime',
        canEditExpress: 'canEditExpress',
        canEditSkuInfo: 'canEditSkuInfo',
        showBuyAndGift: 'showBuyAndGift',
        canEditLogistics: 'canEditLogistics',
        canEditCopyLimit: 'canEditCopyLimit',
        showEditCopyLimit: 'showEditCopyLimit',
        canEditFollow: 'canEditFollow',
        showEditFollow: 'showEditFollow',
        canEditFollowTip: 'canEditFollowTip',
        showEditFollowTip: 'showEditFollowTip',
        canEditEndDateTimeWhenEnd: 'canEditEndDateTimeWhenEnd',
        canEditStartTimeWhenEnd: 'canEditStartTimeWhenEnd',
        showCopyHistoryOrder: 'showCopyHistoryOrder',
        showGoodsSearch: 'showGoodsSearch',
        showBuyOneMore: 'showBuyOneMore',
        showImportFromXCLibraryBtn: 'showImportFromXCLibraryBtn',
        showImportGoodsFromXCLibraryBtn: 'showImportGoodsFromXCLibraryBtn',
        showTimelineMaterial: 'showTimelineMaterial',
        showAddGoodsFromGoodsLibraryBtn: 'showAddGoodsFromGoodsLibraryBtn',
        canEditQuickSellSwitch: 'canEditQuickSellSwitch',
        canEditQuickSellStartTime: 'canEditQuickSellStartTime',
        canEditQuickSellEndTime: 'canEditQuickSellEndTime',
        canEditShippingTemplate: 'canEditShippingTemplate',
        showShareOtherHelperSaleList: 'showShareOtherHelperSaleList',
        canEditShareOtherHelperSaleList: 'canEditShareOtherHelperSaleList',
        showFullReduction: 'showFullReduction',
        showMultipleDiscount: 'showMultipleDiscount',
        canEditFullReduction: 'canEditFullReduction',
        canEditMultipleDiscount: 'canEditMultipleDiscount',
        canModifyMultipleDiscount: 'canModifyMultipleDiscount',
        canModifyMinPrice: 'canModifyMinPrice',
        canModifyFullReduction: 'canModifyFullReduction',
        canEditMultiSpecs: 'canEditMultiSpecs',
        showGroupBuyEntry: 'showGroupBuyEntry',
        canModifyGroupBuy: 'canModifyGroupBuy',
        showLuckyWheel: 'showLuckyWheel',
        showFreeOrderEntry: 'showFreeOrderEntry',
        showStepPrice: 'showStepPrice',
        showSurpriseRedPacket: 'showSurpriseRedPacket',
        canEditGroupAdmin: 'canEditGroupAdmin',
        activityFeedSetting: 'activityFeedSetting',
        showNewCustomMallCoupon: 'showNewCustomMallCoupon',
        showLimitGoodsStock: 'showLimitGoodsStock',
        showLotterySet: 'showLotterySet',
        editLotterySet: 'editLotterySet',
        showCopyMaterialByHistory: 'showCopyMaterialByHistory',
        showActivityCategory: 'showActivityCategory',
        showCopyGoodsIdentifier: 'showCopyGoodsIdentifier'
    }),
    (exports.bJ = {
        editing: 0,
        checking: 1,
        approved: 2,
        preapproved: 4,
        rejected: 3
    }),
    (exports.bD = [
        {
            shareType: {
                isShow: true,
                isShare: 1
            },
            shareValue: '所有人均可转发'
        },
        {
            shareType: {
                isShow: true,
                isShare: 0
            },
            shareValue: '只有发布者可转发'
        },
        {
            shareType: {
                isShow: false,
                isShare: 1
            },
            shareValue: '隐藏团购且所有人均可转发'
        },
        {
            shareType: {
                isShow: false,
                isShare: 0
            },
            shareValue: '隐藏团购且只有发布者可转发'
        }
    ]),
    (exports.bR = [
        {
            limitStockType: 0,
            limitStockValue: '不允许展示'
        },
        {
            limitStockType: 1,
            limitStockValue: '小于等于20件允许展示'
        },
        {
            limitStockType: 2,
            limitStockValue: '始终展示'
        }
    ]),
    (exports.bQ = [
        {
            limitStockType: 0,
            limitStockValue: '不允许展示'
        },
        {
            limitStockType: 1,
            limitStockValue: '始终展示'
        }
    ]),
    (exports.bH = [
        {
            copyLimitType: 0,
            copyLimitValue: '不允许'
        },
        {
            copyLimitType: 1,
            copyLimitValue: '允许'
        }
    ]),
    (exports.bN = [
        {
            type: 0,
            label: '不允许'
        },
        {
            type: 1,
            label: '允许'
        }
    ]),
    (exports.bK = '未通过审核，请返回修改后再次提交'),
    (exports.bb = '更多好货'));
var Ee = (exports.ba = (0, n.t)(Se));
var Pe = (0, n.t)('活动');
function Ie() {
    for (var e = arguments.length, i = new Array(e), r = 0; r < e; r++) {
        i[r] = arguments[r];
    }
    return i[0].length
        ? (function (e, i) {
              var r;
              var { extSkuInfo: o = {}, isModify: s, isCopyOthers: n = false, goodsInfo: p } = void 0 === i ? {} : i;
              var { sourceType: c } = p || {};
              var u = [];
              var l = [];
              var d = [];
              var m = [];
              var y = 0;
              var g = 0;
              var _ = 0;
              var h = 0;
              var v = 0;
              var f = {};
              var k = true;
              var b = 0;
              var S = false;
              var E = {
                  quantity: 0,
                  reserveQuantity: 0,
                  limitQuantity: 0,
                  soldQuantity: 0,
                  quantityType: 0
              };
              r = (e || []).map((e, i) => {
                  var r = t(
                      t(t(t({}, N()), (0, a.r)(e)), o),
                      {},
                      {
                          soldQuantity: (s && e.soldQuantity) || 0
                      }
                  );
                  var {
                      reserveQuantity: p = 0,
                      thumbUrl: c,
                      externalSkuId: P = '',
                      quantity: I = 0,
                      soldQuantity: T = 0,
                      specList: L,
                      costPriceHigh: M,
                      groupPrice: C,
                      skuId: w,
                      foreignSkuId: O,
                      commissionLimitMinPrice: $,
                      scPriceLimitStatus: Q,
                      skuPropertyList: R
                  } = r;
                  var A = $ || 0;
                  S = S || !!Q;
                  var q = n ? 0 : r.commissionCostPrice || 0;
                  var G = 1 === r.quantityType ? x : r.totalQuantity || 0;
                  var D = G >= x ? 1 : 0;
                  v = v || D;
                  var Y = (r.price && a.N.price(r.price, 100)) || '';
                  var B = Y ? Math.round(100 * Y) : 0;
                  var F = a.N.price(M, 100);
                  var U = te(r.costPrice);
                  var H = J(U);
                  var V = X(r);
                  var j = void 0 === q ? '' : a.N.price(q, 100);
                  var K = $ ? a.N.price($, 100) : '';
                  var W = Object.assign(
                      {
                          quantity: 0,
                          reserveQuantity: 0,
                          limitQuantity: -1,
                          quantityType: 1,
                          soldQuantity: 0
                      },
                      r.skuLimitQuantity
                  );
                  var z = -1 === W.limitQuantity ? 1 : 0;
                  Object.assign(W, {
                      quantityType: z
                  });
                  Object.assign(E, {
                      quantity: E.quantity + (W.quantity || 0),
                      reserveQuantity: E.reserveQuantity + (W.reserveQuantity || 0),
                      limitQuantity: E.limitQuantity + (W.limitQuantity || 0),
                      soldQuantity: E.soldQuantity + (W.soldQuantity || 0),
                      quantityType: E.quantityType || z
                  });
                  f[V] = t(
                      t({}, r),
                      {},
                      {
                          skuLimitQuantity: W,
                          commissionCostPriceYuan: j,
                          commissionLimitMinPriceYuan: K,
                          skuId: w,
                          price: B,
                          priceInYuan: Y,
                          totalQuantity: G,
                          quantityType: D,
                          soldQuantity: T,
                          groupPrice: C,
                          costPrice: U,
                          costPriceInYuan: H
                      }
                  );
                  0 === i
                      ? ((u = [B, B]), (l = [q, q]), (d = [A, A]), (m = [U, U]))
                      : ((u[0] = Math.min(u[0], B)),
                        (l[0] = Math.min(l[0], q)),
                        (d[0] = Math.min(d[0], A)),
                        U >= 0 && (m[0] = m[0] >= 0 ? Math.min(m[0], U) : U),
                        (u[1] = Math.max(u[1], B)),
                        (l[1] = Math.max(l[1], q)),
                        (d[1] = Math.max(d[1], A)),
                        (m[1] = Math.max(m[1], U)));
                  y += G;
                  _ += T;
                  h += p;
                  g += I;
                  if (k) {
                      var Z = M ? parseFloat(((B / M) * 100).toFixed(1)) : 0;
                      i > 0 && Z !== b ? ((k = false), (b = 0)) : (b = Z);
                  }
                  return {
                      scPriceLimitStatus: Q,
                      costPriceHigh: M,
                      costPriceHighYuan: F,
                      commissionCostPrice: q,
                      commissionCostPriceYuan: j,
                      commissionLimitMinPrice: $,
                      commissionLimitMinPriceYuan: K,
                      reserveQuantity: p || 0,
                      skuId: w,
                      thumbUrl: c,
                      externalSkuId: P,
                      foreignSkuId: O,
                      price: B,
                      priceInYuan: Y,
                      quantity: I,
                      totalQuantity: G,
                      specList: L,
                      specIdList: (L || []).map((e) => e.specId),
                      soldQuantity: T,
                      quantityType: D,
                      skuLimitQuantity: W,
                      groupPrice: C,
                      costPrice: U,
                      costPriceInYuan: H,
                      skuPropertyList: R
                  };
              });
              var { skuInfoList: P } = Z(e, {
                  isModify: s
              });
              var I = [];
              if (Object.keys(f).length > 1) {
                  P.forEach((e) => {
                      var t = e.specList.map((e) => e.name);
                      I.push(e.parentName + '：' + t.join('，'));
                  });
              }
              var L = c === T.SYNCHRONIZE;
              return {
                  skuList: r,
                  skuStrList: I,
                  priceInterval: u.map((e) => a.N.price(e, 100)),
                  costPriceYuanInterval: l.map((e) => a.N.price(e, 100)),
                  limitMinPriceYuanInterval: d.map((e) => a.N.price(e, 100)),
                  realCostPriceInterval: m.map((e) => J(e)),
                  totalQuantity: y,
                  totalSoldQuantity: _,
                  soldQuantity: _,
                  totalReserveQuantity: h || 0,
                  quantityType: v,
                  quantity: L ? g : y - _ - h,
                  skuInfoList: P,
                  specIdsMapSku: f,
                  needGoToMulSku: r.length > 1 || P.length > 1 || (1 === P.length && '默认规格' !== P[0].parentName),
                  supplyChainPremiun: b,
                  useSupplyChainPremiun: k,
                  skuLimitQuantityInfo: E,
                  hasLimitPriceSku: !!S
              };
          })(...i)
        : {
              skuList: []
          };
}
function Te(e, i) {
    if (void 0 === e) {
        e = {};
    }
    if (void 0 === i) {
        i = false;
    }
    return t(
        {
            categoryName: Se,
            categoryKey: Ee,
            isDefault: i,
            list: [],
            originList: [],
            doingList: [],
            deleteList: [],
            loadIndex: 0,
            hasMore: false,
            loading: false
        },
        e
    );
}
function Le() {
    return t(
        t({}, C()),
        {},
        {
            galleryUrl: [],
            videoList: [],
            unique: 'default',
            multiLimitBuyIndex: [0, 0],
            isExpend: false,
            tabKey: Ee,
            displayCategoryName: '',
            specIdsMapSku: {},
            foreignGoodsId: 0,
            disableEditGoodsMsg: ''
        }
    );
}
exports.bp = i(i({}, a.cm.DISTRIBUTION, xe.COPY_STATIC), a.cm.SHRAE_HELP_SELL, xe.DIRECT_STATIC);
exports.bx = [
    {
        type: 0,
        value: '头像+微信昵称',
        desc: '快团团小君',
        avatar: (0, a.u)('wx/8b76')
    },
    {
        type: 1,
        value: '显示匿名头像+微信名匿名',
        desc: '快****',
        avatar: (0, a.u)('wx/68e1')
    },
    {
        type: 2,
        value: '只显示头像',
        avatar: (0, a.u)('wx/8b76')
    },
    {
        type: 5,
        value: '只显示匿名头像',
        avatar: (0, a.u)('wx/68e1')
    },
    {
        type: 3,
        value: '只显示微信名',
        desc: '快团团小君'
    },
    {
        type: 4,
        value: '只显示微信匿名',
        desc: '快****'
    }
];
exports.bq = 3;
exports.bh = 300;
exports.c3 = [
    {
        minPriceType: '每次跟团需达到起购价',
        minPriceValue: 2
    },
    {
        minPriceType: '仅首次跟团需达到',
        minPriceHint: '若订单被取消，再次跟团仍需达到',
        minPriceValue: 1
    }
];
exports.c4 = [
    {
        minPriceType: '每次跟团需达到起购数',
        minPriceValue: 2
    }
];
exports.aM = {
    unset: -1,
    shareSell: 1,
    copySell: 2
};
exports.aP = 50;
exports.bn = {
    TIME: 0,
    MEMBER: 1
};
exports.bo = {
    UNPUBLIC: 0,
    PUBLIC: 1
};
exports.bP = [
    {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/337b.png.slim.png',
        height: 230,
        bottom: 230
    }
];
exports.bZ = [
    {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/b8142f.png.slim.png',
        fullScreen: true
    },
    {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/c5481d.png.slim.png',
        fullScreen: true
    },
    {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/101bd9.png.slim.png',
        fullScreen: true
    },
    {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/3cec55.png.slim.png',
        fullScreen: true
    }
];
exports.b_ = [
    {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/a84b.png.slim.png',
        fullScreen: true
    }
];
exports.b$ = [
    {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/f27e.png.slim.png',
        fullScreen: true
    }
];
exports.bt = {
    SHOR: 1,
    LONG: 2
};
exports.bu = {
    FIXED: 1,
    FREE: 2
};
exports.bl = {
    MENTION: 1,
    GOODS: 2
};
exports.c2 = function (e, t) {
    var { noToast: i, message: r, editControl: o = {}, editControlMessage: s = {} } = void 0 === t ? {} : t;
    return (
        !!o[e] ||
        (!i &&
            (0, a.h)({
                title: r || s[e] || s.default,
                icon: 'none'
            }),
        false)
    );
};
exports.a_ = {
    createActivityDialogEle: 2532943,
    copyChainBtnEle: 2532893,
    createChainBtnEle: 1341876,
    newCaptainRedPacketToast: 4480981,
    setQuickSellBtnEle: 3138037,
    createLiveBtn: 3323086,
    saveLiveBtn: 3449522,
    createChainGuideBtn: 3816932,
    scrollToBottomBtn: 4383706,
    shareSettingEle: 4541372,
    luckyPrizeEle: 4541371,
    assistBuyEle: 4541370,
    setPinGoodsEle: 4541369,
    activitySurpriseCouponEle: 4541360,
    activityCouponEle: 4541359,
    newCustomCouponEle: 4541358,
    subsNoticeEle: 4541357,
    activityTimeEle: 4541356,
    logisticsEle: 4541355,
    shareHelpsellEle: 4019351,
    copyHelpsellEle: 4019350,
    followTipEle: 4550731,
    ignoreVipEle: 4550730,
    allowCopyEle: 4550729,
    showQualityEle: 4550728,
    startPriceEle: 4550727,
    followerSettingEle: 4541373,
    groupBuyGuideBTab: 4399936,
    groupBuyGuideCTab: 4399974,
    groupBuyGuideRule: 4399975,
    groupBuyGuideSettingBtn: 4399973,
    groupBuyGuideSettingText: 4400018,
    groupBuyGuideSavePic: 4400019,
    groupBuyGuideShare: 4400088,
    groupBuyGuideTip: 4534458,
    moreSettingArea: 4019349,
    activityFeedSetting: 4698885,
    stepPriceSet: 4550726,
    manageBtn: 6422255,
    showSubsidyStrategyDialog: 4414424,
    useSubsidyToCreate: 4414425,
    closeSubsidyStrategyDialog: 4414426
};
var Ne = (exports.a$ = {
    NORMAL: '2',
    CATCH: '1',
    ELEVEN_NORMAL: '11',
    ELEVEN_CATCH: '10',
    MALL_NORMAL: '14',
    MALL_CATCH: '16'
});
exports.bE = 1100;
exports.aY = {
    freight: 1,
    free: 2,
    postage: 3
};
var Me = (exports.c7 = {
    AVERAGE_RED: 1,
    RANDOM_RED: 2
});
exports.c9 = {
    ALL: 0,
    GROUP: 1
};
exports.c8 = i(
    i(
        {},
        Me.AVERAGE_RED,
        i(
            i(
                i(
                    {
                        value: '普通红包'
                    },
                    m.R.NORMAL,
                    Ne.NORMAL
                ),
                m.R.LIMITED_TIME,
                Ne.ELEVEN_NORMAL
            ),
            m.R.MALL,
            Ne.MALL_NORMAL
        )
    ),
    Me.RANDOM_RED,
    i(
        i(
            i(
                {
                    value: '拼手气红包'
                },
                m.R.NORMAL,
                Ne.CATCH
            ),
            m.R.LIMITED_TIME,
            Ne.ELEVEN_CATCH
        ),
        m.R.MALL,
        Ne.MALL_CATCH
    )
);
exports.dH = (e) => ((e = e || 0), parseFloat((parseInt(e) / 1000).toFixed(3)));
exports.dI = (e) => ((e = e || 0), 1000 * parseFloat(e).toFixed(3));
exports.cS = {
    SAVE_BTN: 4333019,
    CUSTOM_DIALOG_CONFIRM_BTN: 4333017,
    CUSTOM_DIALOG_THEME_ITEM: 4333016,
    CUSTOM_DIALOG_INPUT: 4333010,
    CUSTOM_MARK_ITEM: 4332958,
    OFFICIAL_MARK_ITEM: 4332953
};
exports.cZ = {
    NOT_FREE: 0,
    NUM: 1,
    AMOUNT: 2
};
exports.dh = {
    creating: 'creating',
    preview: 'preview',
    created: 'created'
};
exports.di = {
    step1: 1,
    step2: 2,
    step3: 3
};
var Ce = (exports.d7 = {
    full: 1,
    coupon: 2,
    self: 3,
    goods: 4
});
exports.dd = {
    notBind: 0,
    going: 1,
    close: 2
};
exports.dl = 1;
exports.d8 = i(
    i(
        i(
            i({}, Ce.coupon, {
                couponAmountYuan: '',
                totalQuantity: '',
                winRate: '',
                allRateNumber: 100,
                showRateNumber: 0,
                couponDurationDays: '',
                redeemName: '无门槛券',
                prizeType: Ce.coupon
            }),
            Ce.full,
            {
                couponAmountYuan: '',
                totalQuantity: '',
                winRate: '',
                allRateNumber: 100,
                showRateNumber: 0,
                couponMinAmountYuan: '',
                couponDurationDays: '',
                redeemName: '满减券',
                prizeType: Ce.full
            }
        ),
        Ce.self,
        {
            totalQuantity: '',
            winRate: '',
            allRateNumber: 100,
            showRateNumber: 0,
            redeemDays: '',
            redeemWxId: '',
            redeemName: '',
            prizeType: Ce.self
        }
    ),
    Ce.goods,
    {
        totalQuantity: '',
        winRate: '',
        allRateNumber: 100,
        showRateNumber: 0,
        redeemName: '',
        prizeType: Ce.goods,
        logistics: ''
    }
);
exports.dj = [
    {
        type: Ce.coupon,
        icon: (0, a.u)('wx/a3b3'),
        name: '无门槛券'
    },
    {
        type: Ce.full,
        icon: (0, a.u)('wx/7cd0'),
        name: '满减券'
    },
    {
        type: Ce.goods,
        icon: (0, a.u)('wx/cbaa'),
        name: '实物奖品',
        tips: '中奖后可自动生成订单'
    },
    {
        type: Ce.self,
        icon: (0, a.u)('wx/e742'),
        name: '自定义虚拟奖品',
        tips: '中奖后需添加微信，可设置红包、免单等'
    }
];
exports.d6 = {
    modify: 4092679,
    modifyBtn: 4092678,
    search: 4092676,
    create: 4092674,
    close: 4092673,
    start: 4092672,
    createBtn: 4128573,
    imprStep1: 4128570,
    imprStep2: 4128571,
    imprStep3: 4128572,
    imprGuide: 4128569
};
exports.dm = {
    normal: 0,
    overTime: 1,
    received: 2
};
exports.dk = 5;
exports.dB = {
    GOING: 0,
    END: 1
};
exports.d5 = {
    data() {
        return {
            PRIZE_TYPE: Ce,
            list: [],
            expressText: ''
        };
    },
    props: {
        prizeList: {
            type: Array,
            value: [],
            observer(e) {
                var t = ['一', '二', '三', '四', '五'];
                var i = (0, a.dB)(e) || [];
                i.sort((e, t) => parseFloat(e.winRate) - parseFloat(t.winRate));
                i.forEach((e, i) => {
                    e.prizeLevelText = t[i] + '等奖';
                });
                this.setData({
                    list: i
                });
            }
        },
        expressList: {
            type: Array,
            value: [],
            observer(e) {
                this.setData({
                    expressText: (0, g.g)(e)
                });
            }
        }
    },
    methods: {
        previewPrizePic(e) {
            var { pics: t = [] } = (0, a.g)(e);
            t = t.map((e) => e.url);
            uni.previewImage({
                current: t[0],
                urls: t
            });
        }
    }
};
