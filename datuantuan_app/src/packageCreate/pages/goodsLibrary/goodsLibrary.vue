<template>
    <view>
        <r style="display: contents">
            <el title="商品库"></el>
            <v class="with-goods">
                <v class="d63" :style="'padding-top: ' + navBarHeight + 'px'">
                    <v class="d64">
                        <v class="d65">
                            <v class="d66">
                                <v @tap.native="handleSelectAll" class="b-c" v-if="tabGoodsList[selectTabIndex] && tabGoodsList[selectTabIndex].showSelectAll && maxGoodsLimit > 1">
                                    <m :select="selectAllMap[selectTabKey]"></m>
                                    <v class="dd">全选 ({{ choosedGoodsList.length }})</v>
                                </v>
                            </v>
                            <v class="ars">
                                <v @tap.native="handleGoodsBatchDelete" class="d67" v-if="!$isGroupAdmin">
                                    <g externalClass="d68" src="https://promotion.pddpic.com/promo/ktt/ab08a0ce-2fdc-47aa-b9cd-e2a8bcbb1f47.png.slim.png"></g>
                                    <v class="d69">批量删除</v>
                                </v>
                                <v @tap.native="handleOpenGroup" :class="'hk ' + (choosedGoodsList.length ? '' : 'c3u')">{{ isBackImport ? '确认选择' : '去开团' }}</v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="fo" :style="'padding-top: ' + navBarHeight + 'px'">
                    <v class="d6_">
                        <v class="d6-">如需快速编辑商品，前往电脑端 ktt.pinduoduo.com</v>
                        <v @tap.native="handleCopy" class="d7a">复制</v>
                    </v>
                    <v class="d7b">
                        <v @tap.native="handleImportGoods" :class="'btn ' + (!canImportGoodsNum || $isGroupAdmin ? 'bk0' : '')">
                            <v class="d7c">
                                导入团购/店铺商品
                                <v class="a1v">({{ canImportGoodsNum }})</v>
                            </v>
                        </v>
                        <v @tap.native="handleAddGoods" :class="'akt btn ' + ($isGroupAdmin ? 'bk0' : '')">
                            <v class="gp"></v>
                            <v>添加商品</v>
                        </v>
                    </v>
                </v>
                <v id="feeds-list"></v>
                <v class="sticky-area" id="search-wrap" :style="'top: ' + navBarHeight + 'px'">
                    <v class="t7">
                        <cq
                            backStyle="background:rgba(0, 0, 0, 0.03);font-size: 28rpx;"
                            @onSearch="trySearch"
                            externalClass="aea"
                            placeholder="搜索商品名称"
                            placeholderStyle="color: #9C9C9C"
                            style="flex: 1"
                        ></cq>
                        <v @tap.native="handManageTab" class="d7d" v-if="!$isGroupAdmin">
                            <v class="d7e"></v>
                            <v class="bkp">管理分类</v>
                        </v>
                    </v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'showQuantitySynchronizeOptions' })" class="d7i" data-path="showQuantitySynchronizeOptions">
                        <block v-if="synchronizeType === SYNCHRONIZE_TYPE.ALL">全部商品</block>
                        <block v-else-if="synchronizeType === SYNCHRONIZE_TYPE.SYNC">库存同步商品</block>
                        <v :class="'d ' + (showQuantitySynchronizeOptions ? 'ccw' : '')"></v>
                        <v class="d7j" v-if="showQuantitySynchronizeOptions">
                            <v @tap.native="handleChangeSynchronize($event, { type: SYNCHRONIZE_TYPE.ALL })" class="a6o" :data-type="SYNCHRONIZE_TYPE.ALL">全部商品</v>
                            <v @tap.native="handleChangeSynchronize($event, { type: SYNCHRONIZE_TYPE.SYNC })" class="a6o" :data-type="SYNCHRONIZE_TYPE.SYNC">库存同步商品</v>
                        </v>
                    </v>
                    <v
                        @tap.native="setDataBooleanChange($event, { path: 'showQuantitySynchronizeOptions' })"
                        class="d7m"
                        data-path="showQuantitySynchronizeOptions"
                        v-if="showQuantitySynchronizeOptions"
                    ></v>
                    <v class="d7f">
                        <v class="d7g d7h">
                            <mk @onChangeTab="handleChangeTab" :selectTabKey="selectTabKey" :tabBarList="tabBarList"></mk>
                        </v>
                    </v>
                </v>
                <v class="main-content">
                    <v class="main-content-area content-had-pc-tips">
                        <block v-if="item.tabKey === selectTabKey" v-for="(item, index) in tabGoodsList" :key="index">
                            <f0
                                @onCopy="handleCopyGoods"
                                @onGoodsChoose="handleGoodsChoose"
                                @onGoodsDelete="handleGoodsDelete"
                                @onGoodsEdit="handleGoodsEdit"
                                @onLoadData="handleLoadData"
                                :choosedGoodsListMap="choosedGoodsListMap"
                                :goodsMap="goodsMap"
                                :hasMore="item.hasMore"
                                :highLightTarget="highLightTarget"
                                :list="item.list"
                                :loading="loading"
                                :noEditBtns="$isGroupAdmin"
                                :tabKey="item.tabKey"
                                :visible="item.tabKey === selectTabKey"
                                v-if="item.hasMore || item.list.length > 0"
                            ></f0>

                            <v class="d7k" v-if="item.list.length === 0 && !item.hasMore">
                                <v class="tt">
                                    <bw bottomMarginRatio="0" type="goods"></bw>
                                </v>
                                <v class="dl">
                                    <block v-if="item.tabKey === AllTabKey">
                                        <v>你的商品库还是空的哦</v>
                                        <v>建好商品库，开团更简单！</v>
                                    </block>
                                    <v v-else>该分类暂无商品</v>
                                </v>
                            </v>
                        </block>
                    </v>
                </v>
            </v>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var a = require('../../../@babel/runtime/w');
var e = require('../../../c');
var o = require('../../$/a5');
var s = require('../../c');
var i = require('../../$/fn');
function r(t) {
    var { skuList: o, marketPrice: s = 0, remainQuantity: i, quantity: r } = t;
    var d = (o || [])[0].price;
    var n = (o || [])[0].price;
    var l = {};
    var c = {};
    var h = false;
    (o || []).forEach((t) => {
        var { price: a, specList: e } = t;
        if (t.remainQuantity <= 0) {
            h = true;
        }
        (e || []).forEach((t) => {
            var { name: a, parentName: e } = t;
            if (l[e]) {
                c[e][a] || (l[e].push(t), (c[e][a] = true));
            } else {
                l[e] = [t];
                c[e] = {};
                c[e][a] = true;
            }
        });
        if (a > d) {
            d = a;
        }
        if (a < n) {
            n = a;
        }
    });
    return a(
        a({}, t),
        {},
        {
            goodsPriceYuan: e.N.price(t.price, 100),
            minPriceYuan: e.N.price(n, 100),
            maxPriceYuan: e.N.price(d, 100),
            marketPriceYuan: s ? e.N.price(s, 100) : '',
            skuInfoList: (Object.keys(l) || []).map((t) => ({
                parentName: t,
                specs: l[t].map((t) => t.name).join(',')
            })),
            totalQuantity: r,
            remainQuantity: i,
            hasSoldOutPartSku: h,
            imageUrls: t.imageUrls || []
        }
    );
}
class d extends e.B {
    constructor(t) {
        super({
            requestConfig: a(a({}, s.cF), t),
            key: 'materialId',
            name: 'GoodsMaterialModel'
        });
    }
    formatList(t) {
        return t.list.map(r);
    }
}
var { navBarHeight: n } = (0, e.H)();
var l = 'default';
var c = {
    value: '全部',
    tabKey: l
};
var h = {
    ALL: 'ALL',
    SYNC: 'SYNC'
};
function u(t) {
    return {
        tabKey: t,
        list: [],
        hasMore: true,
        showSelectAll: false,
        allGoodsId: []
    };
}
(0, o.p)({
    mixins: [e.gl, s.O, e.ho],
    pageProperties: s.cG,
    fetchLock: {},
    retryCount: {},
    tabGoodsListMap: t({}, l, {
        page: 1,
        needUpdate: false
    }),
    realSearchText: '',
    goodsMaterialModel: {},
    data: {
        AllTabKey: l,
        navBarHeight: n,
        tabGoodsList: [u(l)],
        tabBarList: [c],
        selectTabKey: l,
        selectTabIndex: 0,
        highLightTarget: 0,
        choosedGoodsList: [],
        selectAllMap: {},
        choosedGoodsListMap: {},
        goodsMap: {},
        loading: false,
        isBackImport: false,
        canImportGoodsNum: 0,
        showQuantitySynchronizeOptions: false,
        disableSynchronizeMsg: false,
        isDisableMulSku: false,
        synchronizeType: h.ALL,
        SYNCHRONIZE_TYPE: h,
        maxGoodsLimit: s.bE,
        $appData: {}
    },
    pureData: {
        existGoodsInfo: {}
    },
    onLoad: (0, e._)(function (t) {
        var that = this;
        that.query = t;
        that.queryCategory();
        that.handleLoadData();
        that.queryCanimport();
        that.initMaxGoodsLimit();
        that.loadAllGoodsIdByTabKey(l);
        e.J.listenOnce(171, (t) => {
            var { existGoodsInfo: e } = t;
            that.pureData.existGoodsInfo = e;
        });
        return (0, e.f)();
    }),
    onShow() {
        if (this.hasLoadShow) {
            var {
                biz: { libraryTabList: t }
            } = e.aR.getState();
            this.setData({
                tabBarList: [c].concat(t)
            });
        } else {
            this.hasLoadShow = true;
        }
    },
    onUnload() {
        e.J.cancel('onImportGoodsSuccess');
        e.J.cancel(129);
        e.J.cancelEvent(171);
    },
    handleCopyGoods(o) {
        var { info: i, index: d } = (0, e.g)(o);
        var { tabGoodsList: n, selectTabIndex: l } = this;
        this.$baseRequest(
            s.cH,
            this.getSubmitData(
                this.formatGoodsInfo(
                    a(
                        a({}, i),
                        {},
                        {
                            goodsName: '副本-' + i.goodsName
                        }
                    )
                ),
                {
                    newGoods: true
                }
            )
        ).then((a) => {
            var {
                result: { goodsMaterial: e }
            } = a;
            var o = r(e);
            var { materialId: s } = o;
            n[l].list.splice(d, 0, s);
            this.setData(
                t(
                    t(
                        {
                            tabGoodsList: n
                        },
                        'goodsMap.' + e.materialId,
                        o
                    ),
                    'highLightTarget',
                    s
                )
            );
            this.$showToast({
                title: '复制商品成功'
            });
            setTimeout(() => {
                if (this.highLightTarget === s) {
                    this.setData({
                        highLightTarget: 0
                    });
                }
            }, 3000);
            this.handleAddTabGoods(i.categoryId, false);
        });
    },
    loadAllGoodsIdByTabKey: (0, e._)(function (a) {
        var that = this;
        return (0, e.f)(
            (0, e.b)({
                url: '/api/ktt_group/goods_library/material/query_all',
                $c: true,
                $e: true,
                data: {
                    category_id: a === l ? '' : a,
                    keyword: that.realSearchText || ''
                }
            }).catch(() => {}),
            function (e) {
                var s = that.getIndexByTabKey(a);
                if (e && e.result) {
                    var { materialIds: i, showSelectAll: r } = e.result;
                    if (s > -1) {
                        var { choosedGoodsListMap: d } = that;
                        var n = i.length && (i || []).every((t) => d[t]);
                        that.setData(t(t(t({}, 'tabGoodsList[' + s + '].showSelectAll', !!r), 'tabGoodsList[' + s + '].allGoodsId', r ? i : []), 'selectAllMap.' + a, n));
                    }
                    return e.result;
                }
                return {};
            }
        );
    }),
    getTabGoodsListMap(e) {
        if (this.tabGoodsListMap[e]) {
            return this.tabGoodsListMap[e];
        }
        var o = {
            page: 1,
            needUpdate: false
        };
        this.tabGoodsListMap = a(a({}, this.tabGoodsListMap), {}, t({}, e, o));
        return o;
    },
    getTabsMap() {
        var { tabBarList: t } = this;
        return t.reduce(
            (t, e) => (
                e &&
                    (t[e.tabKey] = a(
                        a({}, e),
                        {},
                        {
                            categoryName: e.value
                        }
                    )),
                t
            ),
            {}
        );
    },
    queryCanimport: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, e.b)(
                a(
                    a({}, s.cI),
                    {},
                    {
                        data: {
                            pageNumber: 1,
                            pageSize: 1
                        }
                    }
                )
            ).catch(e.e),
            function (a) {
                var o = (0, e.k)(a, 'result') || {};
                var { total: r = 0 } = o;
                that.setData({
                    canImportGoodsNum: r
                });
                e.J.listen('onImportGoodsSuccess', (a) => {
                    var { categoryId: o, importGoodsNum: s = 0 } = a;
                    var i = that.canImportGoodsNum - s;
                    if (o && s) {
                        (0, e.h)({
                            title: s + '件商品已添加',
                            icon: 'none'
                        });
                        that.setData({
                            canImportGoodsNum: Math.max(i, 0)
                        });
                        that.handleAddTabGoods(o);
                    }
                });
                var d = that.$referPage;
                var n = d && d.pageProperties && '' + d.pageProperties.page_sn === s.bv.page_sn;
                var l = parseInt(that.$query.group_type, 10) === i.G.mall;
                var c = parseInt(that.$query.display_type, 10) === e.bG.pointMall;
                var h = l || c ? '暂不支持导入库存同步商品' : that.$query.disable_synchronize_msg;
                var u = !!(n || l || c || that.$query.back_import);
                that.setData({
                    isBackImport: u,
                    disableSynchronizeMsg: h,
                    isDisableMulSku: !!that.$query.is_disable_mulSku,
                    singleImport: !!that.$query.single_import
                });
            }
        );
    }),
    handleAddTabGoods(a, e) {
        var { selectTabKey: o } = this;
        if ([a, l].indexOf(o) > -1) {
            this.setData(t({}, 'selectAllMap.' + o, false));
        }
        this.refreshTargetTabData(['' + a], true, e);
        this.loadAllGoodsIdByTabKey(o);
    },
    initMaxGoodsLimit() {
        var { display_type: t } = this.$query;
        if (parseInt(t, 10) === e.bG.pointMall) {
            this.setData({
                maxGoodsLimit: 1
            });
        }
    },
    queryCategory: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, e.b)(s.I).catch((t) => {}),
            function (a) {
                if ((a = a || {}).success) {
                    var {
                        result: { list: o }
                    } = a;
                    var s = o.map((t) => {
                        var { categoryId: a, categoryName: e, isSysDefault: o } = t;
                        return {
                            value: e,
                            tabKey: '' + a,
                            isSysDefault: o
                        };
                    });
                    that.setData({
                        tabBarList: [c].concat(s)
                    });
                    (0, e.b5)(
                        (0, e.hp)({
                            tabBarList: s
                        })
                    );
                }
            }
        );
    }),
    handleChangeTab: (0, e._)(function (t) {
        var that = this;
        var o = (0, e.g)(t, 'tab') || l;
        if (that.selectTabKey !== o) {
            var { tabGoodsList: s } = that;
            var i = {
                selectTabKey: o,
                tabGoodsList: s
            };
            var r = that.getTabGoodsListMap(o);
            var d = that.getIndexByTabKey(o);
            var n = d;
            if (d < 0) {
                s.push(u(o));
                that.setData({
                    tabGoodsList: s
                });
                n = s.length - 1;
            }
            that.loadAllGoodsIdByTabKey(o);
            if (r.needUpdate) {
                if (d >= 0) {
                    i['tabGoodsList[' + d + '].hasMore'] = true;
                }
                that.fetchListByTabKey(o);
            }
            i.selectTabIndex = n;
            that.setData(i);
            that.handleTabScroll();
            return (0, e.f)();
        }
    }),
    handleTabScroll: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, e.eW)({
                $this: that,
                selector: '#search-wrap',
                field: 'top'
            }),
            function (a) {
                var o = that.$appData.headerInfo.navBarHeight;
                var s = a - o;
                return (0, e.D)(function () {
                    if (s <= 0) {
                        return (0, e.f)((0, e.dL)(that, '#feeds-list'), function (t) {
                            uni.pageScrollTo({
                                duration: 0,
                                scrollTop: t - o + 2
                            });
                        });
                    }
                });
            }
        );
    }),
    getIndexByTabKey(t) {
        return this.tabGoodsList.reduce((a, e, o) => ((null == e ? void 0 : e.tabKey) === '' + t ? o : a), -1);
    },
    getGoodsMaterialModelByKey(t) {
        this.goodsMaterialModel[t] ||
            (this.goodsMaterialModel[t] = new d({
                data: (0, e.r)({
                    categoryId: t === l ? '' : t,
                    activityNo: this.$query.collection_activity_no
                })
            }));
        return this.goodsMaterialModel[t];
    },
    fetchPageData: (0, e._)(function (t) {
        var that = this;
        var e = that.getGoodsMaterialModelByKey(t);
        var o = that.getTabGoodsListMap(t);
        var s = o.page;
        var { synchronizeType: i } = that;
        if (1 === s) {
            e.reset();
        }
        return e
            .getNextPage({
                data: {
                    keyword: that.realSearchText || '',
                    pageNumber: s,
                    queryType: i === h.SYNC ? 1 : 0
                }
            })
            .then((t) => {
                var { list: e, originList: i, abort: r } = t;
                if (!r) {
                    var d = {};
                    var n = e.map((t) => {
                        var { materialId: e } = t;
                        t.existInChainStatus = that.checkExistInChain(t);
                        d['goodsMap.' + e] = t;
                        return e;
                    });
                    o.page += 1;
                    return {
                        list: n,
                        end: 0 === i.length,
                        setDataResult: d,
                        isFirstPage: 1 === s
                    };
                }
            })
            .catch(() => false);
    }),
    handleLoadData: (0, e._)(function (t) {
        var that = this;
        var o = (0, e.g)(t, 'tab') || l;
        return (
            !that.fetchLock[o] &&
            ((that.fetchLock[o] = true),
            (0, e.f)(
                that.fetchListByTabKey(o).catch((t) => {}),
                function (t) {
                    t
                        ? ((that.retryCount[o] = 0), (that.fetchLock[o] = false))
                        : ((that.retryCount[o] = (that.retryCount[o] || 0) + 1),
                          setTimeout(() => {
                              that.fetchLock[o] = false;
                          }, 1000 * Math.pow(that.retryCount[o], 2)));
                }
            ))
        );
    }),
    handleGoodsDelete: (0, e._)(function (t) {
        var that = this;
        var {
            info: { materialId: i, categoryId: r }
        } = (0, e.g)(t);
        return (0, e.f)(
            (0, e.b)(
                a(
                    a({}, s.cJ),
                    {},
                    {
                        data: {
                            materialId: i
                        }
                    }
                )
            ).catch((t) => {}),
            function (t) {
                if ((t = t || {}).success) {
                    that.deleteGoodsByTabKey([r], [i]);
                }
            }
        );
    }),
    handleGoodsBatchDelete: (0, e._)(function () {
        var that = this;
        var { choosedGoodsList: o, goodsMap: i } = that;
        return o.length
            ? o.length > 100
                ? that.$showToast({
                      title: '批量删除最多支持100个'
                  })
                : o.some((t) => {
                      var a;
                      return (null === (a = i[t]) || void 0 === a ? void 0 : a.goodsMaterialType) === s.h.SYNCHRONIZE;
                  })
                ? that.$showToast({
                      title: '库存同步商品无法批量删除'
                  })
                : (0, e.f)(
                      that.$showModal({
                          title: '确定删除已选的' + o.length + '个商品吗？',
                          content: '本操作不可恢复，商品库中删除，不会影响团购内的商品',
                          cancelText: '再想想',
                          confirmText: '确定删除'
                      }),
                      function (r) {
                          if (r.confirm) {
                              return (0, e.f)(
                                  (0, e.b)(
                                      a(
                                          a({}, s.cK),
                                          {},
                                          {
                                              data: {
                                                  materialIdList: o
                                              }
                                          }
                                      )
                                  ).catch((t) => {}),
                                  function (a) {
                                      if ((a = a || {}).success) {
                                          var e = [];
                                          o.forEach((t) => {
                                              var a;
                                              var o = '' + (null === (a = i[t]) || void 0 === a ? void 0 : a.categoryId);
                                              if (-1 === e.indexOf(o)) {
                                                  e.push(o);
                                              }
                                          });
                                          that.deleteGoodsByTabKey(e, o);
                                      }
                                  }
                              );
                          }
                      }
                  )
            : that.$showToast({
                  title: '你还未选择商品'
              });
    }),
    filterChoosedGoodsListByMaterialId(t, a) {
        return this.choosedGoodsList.filter((a) => -1 === t.indexOf(a)).concat(a ? t : []);
    },
    handleGoodsChoose(a) {
        var o = parseInt(this.query.has_num, 10) || 0;
        var { maxGoodsLimit: r, disableSynchronizeMsg: d, isDisableMulSku: n, singleImport: l } = this;
        var {
            info: { materialId: c, goodsMaterialType: h, skuList: u }
        } = (0, e.g)(a);
        var { choosedGoodsListMap: y, tabGoodsList: p, selectTabKey: g, choosedGoodsList: f } = this;
        var b = !y[c];
        if (d && h === s.h.SYNCHRONIZE && b)
            (0, e.h)({
                title: d
            });
        else if (n && u && u.length > 1) {
            (0, e.h)({
                title: '暂不支持导入多规格商品'
            });
        } else {
            if (b) {
                if (f.length >= 50 && parseInt(this.$query.group_type, 10) === i.G.mall) {
                    return void (0, e.h)({
                        title: '单次仅可添加50个商品'
                    });
                }
                if (f.length + o >= r) {
                    return void (0, e.h)({
                        title: '本团可添加商品数已达到上限\n（一个团最多' + r + '件）'
                    });
                }
            }
            y[c] = b;
            var G = this.getIndexByTabKey(g);
            var { allGoodsId: m = [] } = p[G];
            var L = m.length && (m || []).every((t) => y[t]);
            this.setData(
                t(
                    t(
                        {
                            choosedGoodsList: this.filterChoosedGoodsListByMaterialId([c], b)
                        },
                        'choosedGoodsListMap.' + c,
                        b
                    ),
                    'selectAllMap.' + g,
                    L
                )
            );
            if (l) {
                this.handleOpenGroup();
            }
        }
    },
    handleSelectAll: (0, e._)(function () {
        var a = false;
        var that = this;
        var { selectTabKey: d, selectAllMap: n, tabGoodsList: l, goodsMap: c, choosedGoodsListMap: h, maxGoodsLimit: u, disableSynchronizeMsg: y } = that;
        var p = !n[d];
        var g = that.getIndexByTabKey(d);
        var { allGoodsId: f = [] } = l[g];
        var b = that.filterChoosedGoodsListByMaterialId(f || [], false);
        if (!p) {
            (f || []).forEach((t) => {
                h[t] = false;
            });
            return void that.setData(
                t(
                    {
                        choosedGoodsList: b,
                        choosedGoodsListMap: h
                    },
                    'selectAllMap.' + d,
                    false
                )
            );
        }
        var G = parseInt(that.query.has_num, 10) || 0;
        if (!(b.length + (f || []).length + G > u)) {
            var m = (f || []).filter((t) => !c[t]);
            return (0, e.d)(
                function () {
                    if (m.length) {
                        return (0, e.f)(
                            (0, e.b)({
                                url: '/api/ktt_group/goods_library/material/query_by_material_ids',
                                $c: true,
                                $e: true,
                                data: {
                                    material_ids: m
                                }
                            }).catch(() => {
                                (0, e.h)({
                                    title: '加载商品失败，请重新选择',
                                    icon: 'none'
                                });
                            }),
                            function (t) {
                                t && t.result
                                    ? ((t.result || {}).list || []).forEach((t) => {
                                          var a = r(t);
                                          c[a.materialId] = a;
                                      })
                                    : (a = true);
                            }
                        );
                    }
                },
                function (e) {
                    if (a) {
                        return e;
                    }
                    var r = that.filterChoosedGoodsListByMaterialId(
                        (f || []).filter((t) => {
                            var { existInChainStatus: a, goodsMaterialType: e } = c[t];
                            return e !== s.h.SYNCHRONIZE || (!a && !y);
                        }),
                        true
                    );
                    parseInt(that.$query.group_type, 10) === i.G.mall && r.length > 50
                        ? that.$showToast({
                              title: '本次可添加商品数已达到上限\n（最多50件）',
                              icon: 'none'
                          })
                        : ((r || []).forEach((t) => {
                              h[t] = true;
                          }),
                          that.setData(
                              t(
                                  {
                                      choosedGoodsList: r,
                                      goodsMap: c,
                                      choosedGoodsListMap: h
                                  },
                                  'selectAllMap.' + d,
                                  true
                              )
                          ));
                }
            );
        }
        (0, e.h)({
            title: '本团可添加商品数已达到上限\n（一个团最多' + u + '件）',
            icon: 'none'
        });
    }),
    handleOpenGroup: (0, e._)(function () {
        var that = this;
        var { choosedGoodsList: o, isBackImport: r, disableSynchronizeMsg: d } = that;
        if (o.length) {
            var n = that.getTabsMap();
            var l = that.choosedGoodsList.map((e) => {
                var o = that.goodsMap[e];
                return a(
                    a(
                        {
                            materialId: e
                        },
                        o
                    ),
                    n[o.categoryId]
                );
            });
            e.J.trigger(118, {
                goodsLibraryList: l
            });
            if (r) {
                if (d && l.some((t) => t.goodsMaterialType === s.h.SYNCHRONIZE)) {
                    return void (0, e.h)({
                        title: '暂不支持导入库存同步商品'
                    });
                }
                parseInt(that.$query.group_type, 10) === i.G.mall
                    ? ((0, e.i)(),
                      that
                          .$baseRequest({
                              url: '/api/ktt_group/activity_goods/create',
                              $c: true,
                              $s: true,
                              $e: true,
                              data: {
                                  goodsList: l.map((t) =>
                                      a(
                                          a({}, t),
                                          {},
                                          {
                                              goodsDesc: t.description,
                                              goodsImageUrlList: t.imageUrls,
                                              categoryName: t.categoryName || '未分类',
                                              sourceType: 1,
                                              foreignGoodsId: t.materialId,
                                              goodsActivityType: 0,
                                              skuList: t.skuList.map((t) =>
                                                  a(
                                                      a({}, t),
                                                      {},
                                                      {
                                                          totalQuantity: t.quantity,
                                                          isOnSale: 1
                                                      }
                                                  )
                                              )
                                          }
                                      )
                                  ),
                                  activityNo: that.$query.collection_activity_no
                              }
                          })
                          .then((a) => {
                              a && a.success
                                  ? that
                                        .checkReady()
                                        .then((t) => {
                                            (0, e.j)();
                                            t && t.success ? (0, e.dy)() : e.J.cancel(118);
                                        })
                                        .catch((t) => {
                                            (0, e.j)(true);
                                            e.J.cancel(118);
                                        })
                                  : (e.J.cancel(118), (0, e.j)());
                          })
                          .catch((a) => {
                              e.J.cancel(118);
                              (0, e.j)(true);
                              that.handleCreateHelpSellError(a);
                          }))
                    : (0, e.dy)();
            } else {
                (0, e.dz)({
                    url: e.L.createChain,
                    params: {
                        from_library: true
                    }
                });
            }
        } else {
            (0, e.h)({
                title: '你还未选择商品',
                icon: 'none'
            });
        }
        return (0, e.f)();
    }),
    checkReady: (0, e._)(function (t) {
        if (void 0 === t) {
            t = 1;
        }
        var that = this;
        return new Promise((o, s) => {
            try {
                if (t > 50) {
                    that.$showToast({
                        title: '导入失败，请稍后再试'
                    });
                    return s();
                }
                setTimeout(
                    (0, e._)(function () {
                        return (0, e.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/activity_goods/query_alter',
                                    $c: true,
                                    $s: true,
                                    data: {
                                        activityNo: that.$query.collection_activity_no,
                                        alterType: 1
                                    }
                                })
                                .catch(e.e),
                            function (i) {
                                var { status: r, goodsCommitList: d } = (0, e.k)(i || {}, 'result') || {};
                                if (1 === r) {
                                    return o(that.checkReady(t + 1));
                                }
                                if (2 === r) {
                                    return o(i);
                                }
                                for (var n = 0; n < d.length; n++) {
                                    var l = d[n];
                                    var { checkMessage: c, goodsName: h, checkStatus: u, failGoodsId: y } = l;
                                    var p = y ? '商品ID：' + y + '，' : '';
                                    var g = (0, e.eR)(h, 10);
                                    if (3 == +u) {
                                        that.$hideLoading();
                                        that.$showModal({
                                            content: '【' + p + '商品名称：' + g + '】' + c,
                                            showCancel: false
                                        });
                                        return s();
                                    }
                                }
                                that.$showToast({
                                    title: '导入失败，请稍后再试'
                                });
                                return s();
                            }
                        );
                    }),
                    1000
                );
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                that.$showToast({
                    title: '导入失败，请稍后再试'
                });
                s(t);
            }
        });
    }),
    handleImportGoods() {
        this.$scene_activity_no
            ? (0, e.h)({
                  title: '无权限',
                  icon: 'none'
              })
            : this.canImportGoodsNum > 0
            ? (0, e.O)({
                  url: e.L.importGoods
              })
            : (0, e.h)({
                  title: '你没有可从团购导入的商品',
                  icon: 'none'
              });
    },
    handleAddGoods() {
        if (this.$scene_activity_no) {
            (0, e.h)({
                title: '无权限',
                icon: 'none'
            });
        } else {
            var { selectTabKey: t } = this;
            e.w
                .setStorage({
                    key: '19',
                    data: {
                        tabBarList: this.tabBarList.slice(1)
                    }
                })
                .then(() => {
                    this.forwardAddGoods(
                        {
                            tab: t
                        },
                        true
                    );
                })
                .catch((a) => {
                    this.forwardAddGoods({
                        tab: t
                    });
                });
        }
    },
    handleGoodsEdit(t) {
        var { info: a } = (0, e.g)(t);
        e.w
            .setStorage({
                key: '19',
                data: {
                    info: a,
                    tabBarList: this.tabBarList.slice(1)
                }
            })
            .then(() => {
                this.forwardAddGoods(
                    {
                        id: a.materialId
                    },
                    true
                );
            })
            .catch((t) => {
                this.forwardAddGoods({
                    id: a.materialId
                });
            });
    },
    forwardAddGoods(t, a) {
        var { id: o = '', tab: s = '' } = t;
        var i = s === l ? '' : s;
        e.J.cancel(129);
        e.J.listen(129, (t) => {
            this.changeGoodsInfo({
                isEdit: !!o,
                info: t
            });
        });
        (0, e.O)({
            url: e.L.addGoods,
            params: {
                foreign_goods_id: o,
                tab: i,
                can_use_cache: a ? 1 : ''
            }
        });
    },
    deleteGoodsByTabKey(t, e) {
        var o = t.map((t) => '' + t);
        var { choosedGoodsListMap: s } = this;
        e.forEach((t) => {
            s[t] = false;
        });
        this.setData({
            tabGoodsList: this.tabGoodsList.map((t) =>
                t && (t.tabKey === l || o.indexOf(t.tabKey) > -1)
                    ? a(
                          a({}, t),
                          {},
                          {
                              list: t.list.filter((t) => -1 === e.indexOf(t)),
                              allGoodsId: t.allGoodsId.filter((t) => -1 === e.indexOf(t))
                          }
                      )
                    : t
            ),
            choosedGoodsList: this.filterChoosedGoodsListByMaterialId(e, false),
            choosedGoodsListMap: s
        });
        this.refreshTargetTabData(t);
        if (this.selectTabKey === l || o.indexOf(this.selectTabKey) > -1) {
            this.loadAllGoodsIdByTabKey(this.selectTabKey);
        }
    },
    addGoodsByTabKey(t, e) {
        var o = '' + t;
        this.setData({
            tabGoodsList: this.tabGoodsList.map((t) =>
                !t || (t.tabKey !== l && t.tabKey !== o)
                    ? t
                    : a(
                          a({}, t),
                          {},
                          {
                              list: e.concat(t.list)
                          }
                      )
            )
        });
    },
    moveGoods(t, e, o) {
        var s = '' + t;
        var i = '' + e;
        this.setData({
            tabGoodsList: this.tabGoodsList.map((t) =>
                t.tabKey === s
                    ? a(
                          a({}, t),
                          {},
                          {
                              list: t.list.filter((t) => -1 === o.indexOf(t))
                          }
                      )
                    : t.tabKey === i
                    ? a(
                          a({}, t),
                          {},
                          {
                              list: t.list.concat(o)
                          }
                      )
                    : t
            )
        });
        this.refreshTargetTabData([s]);
    },
    changeGoodsInfo: (0, e._)(function (o) {
        var { isEdit: s, info: i } = o;
        var that = this;
        var { categoryId: n, materialId: c } = i;
        var h = that.goodsMap[c];
        that.setData(t({}, 'goodsMap.' + c, a(a({}, h), r(i))));
        if (s) {
            if (h.categoryId !== n) {
                that.moveGoods(h.categoryId, n, [c]);
            }
        } else {
            (0, e.h)({
                title: '商品添加成功',
                icon: 'none'
            });
            var u = that.selectTabKey;
            if (['' + n, l].indexOf(u) > -1) {
                that.setData(t({}, 'selectAllMap.' + u, false));
            }
            (u !== l && u !== '' + n) || that.loadAllGoodsIdByTabKey(u);
            that.addGoodsByTabKey('' + n, [c]);
        }
        return (0, e.f)();
    }),
    checkExistInChain(t) {
        if (t.hadImported) {
            return '已添加';
        }
        var { existGoodsInfo: a } = this.pureData;
        var e = a[t.materialId];
        if (!e) {
            return '';
        }
        var o = false;
        return e.some((a) => {
            if (t.goodsMaterialType === s.h.SYNCHRONIZE) {
                return true;
            }
            if (a.goodsName !== t.goodsName || a.skuList.length !== t.skuList.length) {
                return false;
            }
            for (var e = 0; e < a.skuList.length; e++) {
                var i = a.skuList[e].specList || [];
                var r = t.skuList[e].specList || [];
                if (i.length !== r.length) {
                    return false;
                }
                for (var d = 0; d < i.length; d++) {
                    var n = i[d];
                    var l = r[d];
                    if (n.name !== l.name || n.parentName !== l.parentName) {
                        return false;
                    }
                }
            }
            o = a.solding;
            return true;
        })
            ? o
                ? '售卖中'
                : '已添加'
            : '';
    },
    refreshTargetTabData(t, a, e) {
        if (void 0 === t) {
            t = [];
        }
        if (void 0 === a) {
            a = false;
        }
        if (void 0 === e) {
            e = true;
        }
        var o = this.getTabGoodsListMap(l);
        o.page = a ? Math.max(o.page - 1, 1) : 1;
        o.needUpdate = true;
        t.forEach((t) => {
            var e = this.getTabGoodsListMap(t);
            e.page = a ? Math.max(e.page - 1, 1) : 1;
            e.needUpdate = true;
        });
        var s = this.selectTabKey;
        if ([...t, l].indexOf(s) > -1 && e) {
            this.fetchListByTabKey(s);
        }
    },
    fetchListByTabKey: (0, e._)(function (t) {
        var that = this;
        that.setData({
            loading: true
        });
        return (0, e.f)(
            that.fetchPageData(t).catch((t) => {}),
            function (e) {
                if (e) {
                    var { list: s, end: i, setDataResult: r, isFirstPage: d } = e;
                    var { tabGoodsList: n } = that;
                    var l = false;
                    var c = n.map((e) =>
                        (null == e ? void 0 : e.tabKey) === t
                            ? ((l = true),
                              a(
                                  a({}, e),
                                  {},
                                  {
                                      list: d ? s : e.list.concat(s),
                                      hasMore: !i
                                  }
                              ))
                            : e
                    );
                    that.getTabGoodsListMap(t).needUpdate = false;
                    l ||
                        c.push({
                            tabKey: t,
                            list: s,
                            hasMore: !i
                        });
                    that.setData(
                        a(
                            a({}, r),
                            {},
                            {
                                tabGoodsList: c,
                                loading: false
                            }
                        )
                    );
                } else {
                    that.setData({
                        loading: false
                    });
                }
                return e;
            }
        );
    }),
    trySearch(t) {
        var { value: a } = (0, e.g)(t);
        if (a !== this.realSearchText) {
            var { selectTabKey: o } = this;
            this.realSearchText = a;
            this.resetTabGoodsListMap();
            this.fetchListByTabKey(o);
            this.resetAllGoodIdsByTab(o);
            this.handleTabScroll();
        }
    },
    handleChangeSynchronize(t) {
        var { type: a } = (0, e.g)(t);
        var { selectTabKey: o, synchronizeType: s } = this;
        if (s !== a) {
            this.setData({
                synchronizeType: a,
                choosedGoodsList: [],
                choosedGoodsListMap: {},
                selectAllMap: {}
            });
            this.resetTabGoodsListMap();
            this.fetchListByTabKey(o);
            this.resetAllGoodIdsByTab(o);
        }
    },
    resetAllGoodIdsByTab: (0, e._)(function (t) {
        this.loadAllGoodsIdByTabKey(t);
        return (0, e.f)();
    }),
    resetTabGoodsListMap() {
        Object.keys(this.tabGoodsListMap).forEach((t) => {
            this.tabGoodsListMap[t] = {
                page: 1,
                needUpdate: true
            };
        });
    },
    handManageTab() {
        (0, e.O)({
            url: e.L.categoryLibrary
        });
    },
    handleCopy() {
        (0, e.P)({
            data: 'https://ktt.pinduoduo.com'
        });
    }
});
</script>
<style>
page {
    background: #fff;
}
v,
view {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
.d63 {
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    z-index: 10;
}
.d63 .d64 {
    height: 100%;
    position: relative;
}
.d63 .d65 {
    background: #fff;
    bottom: 0;
    box-shadow: 0-1px 0 0#f0f0f0;
    color: #58595b;
    height: 104rpx;
    height: calc(104rpx + constant(safe-area-inset-bottom));
    height: calc(104rpx + env(safe-area-inset-bottom));
    justify-content: space-between;
    left: 0;
    padding-bottom: env(safe-area-inset-bottom);
    padding-left: 28rpx;
    position: absolute;
    width: 100vw;
}
.d63 .d65,
.d63 .d65 .d66 .b-c {
    align-items: center;
    display: flex;
}
.d63 .d65 .d66 .b-c .dd {
    color: #151516;
    font-size: 28rpx;
    font-weight: 0;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 20rpx;
}
.d63 .d65 .ars,
.d63 .d65 .d67 {
    align-items: center;
    display: flex;
}
.d63 .d65 .d67 {
    flex-direction: column;
    height: 100%;
    width: 118rpx;
}
.d63 .d65 .d67 .d68 {
    height: 40rpx;
    width: 40rpx;
}
.d63 .d65 .d67 .d69 {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 22rpx;
    margin-top: 8rpx;
}
.d63 .d65 .hk {
    background: var(--theme-color-green, #07c160);
    color: #fff;
    font-size: 32rpx;
    height: 100%;
    line-height: 104rpx;
    margin-left: 18rpx;
    text-align: center;
    width: 254rpx;
}
.d63 .d65 .hk.c3u {
    opacity: 0.5;
}
.fo {
    margin-bottom: -18rpx;
    position: relative;
    z-index: 8;
}
.fo .d6_ {
    align-items: center;
    background: #fff9e4;
    display: flex;
    height: 70rpx;
    justify-content: space-between;
    padding-left: 32rpx;
    width: 100%;
}
.fo .d6_ .d6- {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
}
.fo .d6_ .d7a {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 72rpx;
    padding-right: 32rpx;
}
.fo .d7b {
    background-color: #fff;
    height: 130rpx;
    padding: 32rpx 0 18rpx;
}
.fo .d7b,
.fo .d7b .btn {
    align-items: center;
    display: flex;
    justify-content: center;
}
.fo .d7b .btn {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 80rpx;
    line-height: 28rpx;
    margin: 0 11rpx;
    width: 340rpx;
}
.fo .d7b .btn .gp {
    background-repeat: no-repeat;
    background-size: contain;
}
.fo .d7b .btn.bk0 {
    border-color: #ccc;
    color: #ccc;
}
.fo .d7b .btn .d7c {
    font-size: 28rpx;
    line-height: 28rpx;
}
.fo .d7b .btn .a1v {
    display: inline-block;
    font-size: 22rpx;
    line-height: 22rpx;
}
.fo .d7b .akt .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4941.png.slim.png');
    height: 40rpx;
    margin-right: 4rpx;
    margin-top: -2rpx;
    width: 40rpx;
}
.fo .d7b .akt.bk0 .gp {
    display: none;
}
.sticky-area {
    background: #fff;
    position: -webkit-sticky;
    position: sticky;
    z-index: 9;
}
.sticky-area .t7 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid #f4f4f4;
    box-sizing: border-box;
    display: flex;
    font-size: 28rpx;
    height: 126rpx;
    justify-content: space-between;
    padding: 32rpx 24rpx;
    position: relative;
}
.sticky-area .t7 .aea {
    margin: 0;
    padding: 0;
    width: auto;
}
.sticky-area .t7 .d7d {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    margin-left: 32rpx;
}
.sticky-area .t7 .d7d .d7e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6d47.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 40rpx;
}
.sticky-area .t7 .d7d .bkp {
    color: #58595b;
    line-height: 1;
    margin-left: 8rpx;
}
.sticky-area .d7f {
    box-sizing: border-box;
    float: left;
    margin-top: -96rpx;
    width: 178rpx;
}
.sticky-area .d7f .d7g {
    height: 100vh;
    height: calc(100vh - 230rpx);
}
.sticky-area .d7f .d7h {
    height: 100vh;
    height: calc(100vh - 384rpx);
}
.sticky-area .d7f {
    padding-bottom: calc(104rpx + env(safe-area-inset-bottom));
}
.sticky-area .d7i {
    align-items: center;
    background-color: #fff;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 96rpx;
    justify-content: flex-end;
    margin-left: 178rpx;
    padding-right: 28rpx;
    position: relative;
}
.sticky-area .d7i .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c687.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 8rpx;
    width: 36rpx;
}
.sticky-area .d7i .d.ccw {
    transform: rotate(180deg);
}
.sticky-area .d7i .d7j {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/98d8.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 218rpx;
    line-height: 88rpx;
    padding: 26rpx 0 16rpx;
    position: absolute;
    right: 8rpx;
    text-align: center;
    top: 54rpx;
    width: 272rpx;
    z-index: 30;
}
.main-content {
    margin-right: -178rpx;
    padding-bottom: calc(104rpx + env(safe-area-inset-bottom));
    width: 100%;
}
.main-content .d7k {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding-left: 0;
    text-align: center;
}
.main-content .d7k .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aa40.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 216rpx;
    margin: 342rpx auto 0;
    width: 284rpx;
}
.main-content .d7k .dl {
    color: #9c9c9c;
    display: inline-block;
    font-size: 28rpx;
    font-weight: 300;
    line-height: 40rpx;
    margin: 0 auto;
}
.main-content .d7k .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 36rpx;
    color: #fff;
    font-size: 28rpx;
    font-weight: 400;
    height: 60rpx;
    line-height: 60rpx;
    margin: 32rpx auto 0;
    padding: 0 50rpx;
    width: 212rpx;
}
.d7m {
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    z-index: 20;
}
.tt {
    height: 400rpx;
    position: relative;
}
</style>
