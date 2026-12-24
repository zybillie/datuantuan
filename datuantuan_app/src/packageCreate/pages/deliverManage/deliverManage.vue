<template>
    <view class="placeholder">页面模板待修复</view>
    </template> -->
                            <block name="MaterialContent">
                                <v class="d59">
                                    <v class="dr5" v-for="(_item, index) in shippingCostModuleTextList" :key="index">
                                        <v class="d5_">{{ _item.rule }}</v>

                                        <v class="d6e">{{ _item.areaText }}</v>
                                    </v>
                                    <v class="dr5" v-if="noShippingAreaText">
                                        <v class="d5_">不配送区域</v>
                                        <v class="d6e">{{ noShippingAreaText }}</v>
                                    </v>
                                    <v class="dr5" v-if="freeShippingAreaText">
                                        <v class="d5_">包邮区域</v>
                                        <v class="d6e">{{ freeShippingAreaText }}</v>
                                    </v>
                                </v>
                            </block>
                        </v>
                    </v>
                    <t deltaHeight="162"></t>
                </v>
                <v class="dt1">
                    <v class="dt2">
                        <v @tap.native="handleDeliverTemplateUnbind" class="a4p zx">取消绑定</v>
                        <v @tap.native="switchToList" class="a4p bcp">更换模板</v>
                    </v>
                    <t></t>
                </v>
            </block>
            <block v-else>
                <v class="byr" v-if="!isFromAcg">
                    <v class="sticky-area" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx;'">
                        <eg @onSearch="handleSearch" exClsSearchClass="d6f" placeholder="搜索运费模版" placeholderStyle="color: #9C9C9C" :searchValue="searchKey"></eg>
                    </v>
                    <v
                        @tap.native="handleSelect($event, { id: DEFAULT_TEMPLATE_INFO.templateId, index: -1 })"
                        class="a9s"
                        :data-id="DEFAULT_TEMPLATE_INFO.templateId"
                        :data-index="-1"
                        v-if="isMallTemplate"
                    >
                        <m :select="activeMaterialId === DEFAULT_TEMPLATE_INFO.templateId"></m>
                        <v class="bww">
                            <v class="d6a">
                                <v class="d6b" v-if="!curUseTemplated">当前使用</v>
                                <text v-if="defaultIsFree && isFromGoods">(默认)</text>
                                <text>全国包邮</text>
                            </v>
                            <v class="d6d">
                                已关联
                                <text>{{ freeShippingGoodsCount || 0 }}</text>
                                件商品
                            </v>
                        </v>
                    </v>
                </v>
                <v class="deliver-container" v-if="hasMore || materialList.length">
                    <s @loadMore="fetchMaterialList" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="300">
                        <v class="d58" v-for="(item, index) in materialList" :key="index">
                            <v @tap.native="handleSelect($event, { id: item.materialId, index })" class="a9s" :data-id="item.materialId" :data-index="index">
                                <m :select="activeMaterialId === item.materialId"></m>
                                <v class="bww">
                                    <v class="d6a">
                                        <v class="d6b" v-if="curUseTemplated === item.costTemplateId && isMallTemplate">当前使用</v>
                                        <text v-if="item.isDefault && isFromGoods">(默认)</text>
                                        <text>{{ item.materialName }}</text>
                                    </v>
                                    <v class="d6d" v-if="isMallTemplate">
                                        已关联
                                        <text>{{ item.goodsCount || 0 }}</text>
                                        件商品
                                    </v>
                                </v>
                            </v>

                            <!-- parse <template is="MaterialContent" :data="...item"></template> -->
                            <block name="MaterialContent" v-if="false">
                                <v class="d59">
                                    <v class="dr5" v-for="(_item, index) in shippingCostModuleTextList" :key="index">
                                        <v class="d5_">{{ _item.rule }}</v>

                                        <v class="d6e">{{ _item.areaText }}</v>
                                    </v>
                                    <v class="dr5" v-if="noShippingAreaText">
                                        <v class="d5_">不配送区域</v>
                                        <v class="d6e">{{ noShippingAreaText }}</v>
                                    </v>
                                    <v class="dr5" v-if="freeShippingAreaText">
                                        <v class="d5_">包邮区域</v>
                                        <v class="d6e">{{ freeShippingAreaText }}</v>
                                    </v>
                                </v>
                            </block>

                            <v class="d59">
                                <v class="o5 d56">
                                    <v class="o5">
                                        <block v-if="!isMallTemplate">
                                            <v class="ark d55">设为默认</v>
                                            <switch
                                                disabled
                                                @tap="handleSwitchDefault"
                                                :checked="item.isDefault"
                                                color="#07C160"
                                                :data-index="index"
                                                style="scale: 0.625; transform-origin: left"
                                            ></switch>
                                        </block>
                                    </v>
                                    <v @tap.native.stop.prevent="gotoEditDeliverTemplate($event, { index })" class="bim" :data-index="index" v-if="!$isGroupAdmin">编辑</v>
                                </v>
                            </v>
                        </v>
                    </s>
                </v>
                <v class="tt" v-else-if="!isLoading">
                    <bw :hintText="searchKey ? '暂无搜索结果' : '暂无运费模版'" :type="searchKey ? 'search' : 'default'"></bw>
                </v>
                <t :deltaHeight="(isMallTemplate && !isFromGoods) || isFromAcg ? 232 : 162"></t>
                <v class="dt1">
                    <v class="hi" v-if="isMallTemplate && !isFromGoods">新建商品默认该运费模版，历史商品在商品内设置或批量设置</v>
                    <v class="hi" v-else-if="isFromAcg && materialList.length">注意：选择的运费模板将直接覆盖已填写的运费规则</v>
                    <v class="dt2" v-if="!$isGroupAdmin || materialList.length || !isFromAcg">
                        <v @tap.native="gotoCreateDeliverTemplate" class="a4p zx" v-if="!$isGroupAdmin">
                            <v class="d5-"></v>
                            添加新模版
                        </v>
                        <v @tap.native="handleSubmitTap" class="a4p bcp" v-if="materialList.length || !isFromAcg">确定</v>
                    </v>
                    <t></t>
                </v>
            </block>
            <c @close="handleChangeModel" closeType="inner" v-if="showApplyModal">
                <v class="h5">
                    <v class="dd">是否将模板应用于店铺的全部商品？</v>
                    <v @tap.native="handleApplyNew" class="btn">不应用，仅对新建商品生效</v>
                    <v @tap.native="handleApplyAll" class="btn">应用于全部商品</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/y');
var a = require('../../../@babel/runtime/w');
var i = require('../../../c');
var r = require('../../$/a5');
var l = require('../../c');
var s = require('../../$/hs');
var n = require('../../$/hq');
var o = ['regionMap'];
var p = ['regionMap'];
var d = ['isDelete', 'isEdit', 'index'];
function m(e, t) {
    var { shippingCostType: i, costTemplateId: r, costTemplateName: s } = e;
    var { noShippingRegions: n = [], freeShippingRegions: o = [] } = e;
    var p = (e.shippingCostRegions || []).map((e) => a(a({}, e), (0, l.cg)(e, i)));
    o = o.filter((e) => !!t[e.provinceId]);
    n = n.filter((e) => !!t[e.provinceId]);
    return a(
        a({}, e),
        {},
        {
            materialName: e.materialName || s,
            materialId: e.materialId || r,
            noShippingRegions: n,
            shippingCostRegions: p,
            freeShippingRegions: o,
            freeShippingAreaText: (0, l.ch)(t, o),
            noShippingAreaText: (0, l.ch)(t, n),
            shippingCostModuleTextList: p
                .map(
                    (e, a) =>
                        e && {
                            key: 'key' + (a + 1),
                            areaText: (0, l.ch)(t, e.regionList || []),
                            rule: (0, l.ci)(e, i)
                        }
                )
                .filter((e) => e && e.rule && e.areaText)
        }
    );
}
class h extends i.B {
    constructor(e) {
        var { regionMap: i = {} } = e;
        var r = t(e, o);
        super({
            requestConfig: a(a({}, l.cf), r),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'materialId',
            name: 'MaterialListModel'
        });
        this.regionMap = i;
    }
    formatData(e) {
        var { materialList: t } = e.result;
        return (t || []).map((e) => m(e, this.regionMap));
    }
}
class u extends i.B {
    constructor(e) {
        var { regionMap: i = {} } = e;
        var r = t(e, p);
        super({
            requestConfig: a(
                {
                    url: '/api/ktt_group/freight/v2/query_mall_template_info_list',
                    $c: true,
                    $s: true
                },
                r
            ),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'costTemplateId',
            name: 'TemplateListModel'
        });
        this.regionMap = i;
        this.freeShippingGoodsCount = 0;
    }
    formatData(e) {
        var { mallCostTemplateVolist: t, freeShippingGoodsCount: a } = e.result;
        this.freeShippingGoodsCount = a;
        return (t || []).map((e) => m(e, this.regionMap));
    }
}
(0, r.p)({
    mixins: [i.gf],
    pageProperties: l.cj,
    regionMap: {},
    currentTemplateId: '',
    materialModel: null,
    templateModel: null,
    data: {
        DEFAULT_TEMPLATE_INFO: l.X,
        $gray: {
            gangaotai: false
        },
        activeMaterialIndex: -3,
        activeMaterialId: l.X.templateId,
        fixedCost: '',
        materialList: [],
        hasMore: false,
        isLoading: true,
        currentTemplateInfo: {},
        curUseTemplated: '',
        showApplyModal: false,
        isMallTemplate: false,
        defaultIsFree: false,
        freeShippingGoodsCount: 0,
        searchKey: '',
        isFromAcg: false
    },
    onLoad: (0, i._)(function (e) {
        var that = this;
        var { cost_template_id: a, create_mall_template: r, is_from_goods: s, is_from_acg: n, is_default: o } = e;
        var p = !!r;
        var d = {
            isMallTemplate: p,
            curUseTemplated: '',
            isFromGoods: s,
            activeMaterialId: a || '',
            isFromAcg: !!n
        };
        if (a && a !== l.X.templateId) {
            that.currentTemplateId = a;
            d.curUseTemplated = a;
        }
        that.setData(d);
        that.initRegionMap();
        return (0, i.f)(that.initCityMap(), function () {
            if (that.currentTemplateId && !p) {
                that.fetchTemplateInfo(!!o);
            } else {
                that.fetchMaterialList();
            }
            that.updateMaterialInfo();
        });
    }),
    onShow() {
        var { isFromAcg: e } = this;
        if (e && this.$hasShow) {
            this.fetchMaterialList();
        }
    },
    onUnload() {
        i.J.cancel(82);
    },
    handleChangeDefault(e) {
        var { materialId: t, isDefault: a } = e;
        var i = this.isFromAcg ? '/api/ktt_gateway/cet/set_default' : '/api/ktt_group/freight/v2/modify_default_material';
        return this.$baseRequest({
            url: i,
            convertToCamel: true,
            convertRequestToSnake: true,
            data: {
                materialId: t,
                isDefault: a
            }
        });
    },
    handleSwitchDefault: (0, i._)(function (t) {
        var that = this;
        var { index: r } = (0, i.g)(t);
        var { materialList: l } = that;
        var { isDefault: s, materialId: n } = l[r];
        that.$showLoading();
        return (0, i.d)(
            function () {
                return (0, i.a8)(
                    s
                        ? that
                              .handleChangeDefault({
                                  materialId: n,
                                  isDefault: false
                              })
                              .then(() => {
                                  that.setData(e({}, 'materialList[' + r + '].isDefault', false));
                              })
                              .catch(i.e)
                        : that
                              .handleChangeDefault({
                                  materialId: n,
                                  isDefault: true
                              })
                              .then(() => {
                                  that.setData(
                                      l.reduce((e, t, a) => (t.isDefault && (e['materialList[' + a + '].isDefault'] = false), e), e({}, 'materialList[' + r + '].isDefault', true))
                                  );
                              })
                              .catch(i.e)
                );
            },
            function () {
                that.$hideLoading();
            }
        );
    }),
    updateMaterialInfo() {
        var that = this;
        i.J.listen(
            82,
            (0, i._)(function (l) {
                var { isDelete: s, isEdit: n, index: o } = l;
                var p = t(l, d);
                var { materialList: h, isMallTemplate: u, curUseTemplated: g } = that;
                return (0, i.D)(function () {
                    if (!s) {
                        return (0, i.D)(function () {
                            if (n) {
                                var t = a(a({}, h[o]), p);
                                return (0, i.d)(
                                    function () {
                                        if (u) {
                                            var { costTemplateId: e = '' } = h[o];
                                            return (0, i.f)(that.fetchMallTemplateInfo(e).catch(i.e), function (i) {
                                                t = a(a({}, t), i);
                                                if (e === g) {
                                                    that.handleEmitTemplate(o);
                                                }
                                            });
                                        }
                                    },
                                    function () {
                                        that.setData(e({}, 'materialList[' + o + ']', m(t, that.regionMap)));
                                    }
                                );
                            }
                            that.getModel().reset();
                            that.setData({
                                materialList: [],
                                hasMore: false
                            });
                            that.fetchMaterialList();
                        });
                    }
                    var t = h.splice(o, 1);
                    that.setData({
                        materialList: h,
                        activeMaterialIndex: -3,
                        activeMaterialId: ''
                    });
                    if (u && t[0].costTemplateId === g) {
                        that.handleEmitTemplate();
                    }
                });
            })
        );
    },
    handleSearch(e) {
        var { value: t = '' } = (0, i.g)(e);
        this.getModel().reset();
        this.setData({
            searchKey: t.trim(),
            materialList: [],
            hasMore: false
        });
        this.fetchMaterialList();
    },
    handleSelect(e) {
        var { index: t, id: a } = (0, i.g)(e);
        this.setData({
            activeMaterialIndex: t,
            activeMaterialId: a
        });
    },
    handleInput(t) {
        var { key: a, value: r = '' } = (0, i.g)(t);
        this.setData(e({}, a, r.trim()));
    },
    handleEmitTemplate(e) {
        var t;
        var { materialList: i, defaultIsFree: r } = this;
        if (0 === e || e) {
            var { materialId: s, materialName: n, shippingCostType: o, isDefault: p } = i[e];
            t = {
                templateId: s,
                templateDesc: n,
                shippingCostType: o,
                isDefault: p
            };
        } else {
            t = a(
                a({}, l.X),
                {},
                {
                    isDefault: r
                }
            );
        }
        this.$eventChannel.emitPromise(73, t, false);
    },
    handleSubmitTap: (0, i._)(function () {
        var that = this;
        var { materialList: t = [], isMallTemplate: a, activeMaterialId: r, isFromAcg: s } = that;
        var n = t.findIndex((e) => e.materialId === r);
        if (that.validate()) {
            return (0, i.D)(function () {
                if (!s) {
                    return (0, i.D)(function () {
                        if (!a) {
                            var { materialId: s, isDefault: o } = t[n];
                            var p = {
                                materialId: s,
                                materialType: 0
                            };
                            return (0, i.f)(that.saveTemplateWithMaterial(p), function (t) {
                                var a = {
                                    templateId: (t = t || {}).templateId,
                                    isTemplateDefault: !!o,
                                    templateDesc: t.templateName || l.X.templateDesc,
                                    shippingCostType: t.shippingCostType
                                };
                                if (t.templateId) {
                                    that.$eventChannel.emitPromise(73, a, false);
                                    (0, i.dy)();
                                }
                            });
                        }
                        r === l.X.templateId ? that.handleEmitTemplate() : that.handleEmitTemplate(n);
                        (0, i.dy)();
                    });
                }
                that.$eventChannel.emitPromise(
                    73,
                    {
                        materialId: r
                    },
                    false
                );
                (0, i.dy)();
            });
        }
    }),
    handleDeliverTemplateUnbind() {
        this.$eventChannel.emitPromise(73, l.X, false);
        (0, i.dy)();
    },
    switchToList() {
        this.getModel().reset();
        this.setData({
            curUseTemplated: '',
            materialList: [],
            hasMore: false
        });
        this.fetchMaterialList();
    },
    gotoCreateDeliverTemplate() {
        var { isFromAcg: e, isMallTemplate: t, materialList: a } = this;
        e
            ? a.length >= 10
                ? (this.$showToast({
                      title: '模版数量已达上限，最多10个'
                  }),
                  (0, i.dy)())
                : (0, i.O)({
                      url: i.L.acgEditShippingTemplate,
                      params: {
                          is_create_new: '1'
                      }
                  })
            : (0, i.O)({
                  url: i.L.deliverTemplateManage,
                  params: {
                      create_mall_template: t ? 1 : ''
                  }
              });
    },
    gotoEditDeliverTemplate(e) {
        var { index: t } = (0, i.g)(e);
        var { materialList: r, isFromAcg: l } = this;
        if (!(t < 0 || t >= r.length)) {
            if (l) {
                var { materialId: s } = r[t] || {};
                (0, i.O)({
                    url: i.L.acgEditShippingTemplate,
                    params: {
                        material_id: s
                    }
                });
            } else {
                var n = a(
                    {
                        index: t
                    },
                    r[t]
                );
                i.J.trigger(81, n);
                (0, i.O)({
                    url: i.L.deliverTemplateManage,
                    params: {
                        create_mall_template: this.isMallTemplate ? 1 : ''
                    }
                });
            }
        }
    },
    getMaterialModel() {
        this.materialModel ||
            (this.materialModel = new h({
                regionMap: this.regionMap
            }));
        return this.materialModel;
    },
    getTemplateModel() {
        this.templateModel ||
            (this.templateModel = new u({
                regionMap: this.regionMap
            }));
        return this.templateModel;
    },
    getModel() {
        var { isMallTemplate: e } = this;
        return e ? this.getTemplateModel() : this.getMaterialModel();
    },
    fetchMaterialList() {
        var { isMallTemplate: e, searchKey: t, isFromAcg: a } = this;
        if (a) {
            this.queryAcgTemplateList();
        } else {
            this.setData({
                isLoading: true
            });
            var r;
            var l = this.getModel();
            r = e
                ? {
                      need_goods_count: true,
                      cost_template_id: t ? '' : this.currentTemplateId || '',
                      keyword: t || ''
                  }
                : {
                      keywords: t || ''
                  };
            l.getNextPage({
                data: r
            })
                .then((t) => {
                    var { originList: a = [], list: r = [], pageNumber: s, abort: n } = t;
                    if (!n) {
                        var o = {
                            materialList: (1 === s ? [] : this.materialList).concat(r),
                            hasMore: a.length > 0,
                            isLoading: false
                        };
                        if (e && 1 === s) {
                            var p = (0, i.k)(r, '0.isDefault');
                            o.defaultIsFree = !p;
                            o.freeShippingGoodsCount = l.freeShippingGoodsCount;
                        }
                        this.setData(o);
                    }
                })
                .catch(() => {
                    this.setData({
                        hasMore: false,
                        isLoading: false
                    });
                });
        }
    },
    fetchMallTemplateInfo: (0, i._)(function (e) {
        return (0, i.f)(
            this.$baseRequest(
                a(
                    a({}, l.Y),
                    {},
                    {
                        data: {
                            templateId: e
                        }
                    }
                )
            ).catch(i.e),
            function (e) {
                return (0, i.k)(e, 'result.mallCostTemplateVo') || {};
            }
        );
    }),
    fetchTemplateInfo: (0, i._)(function (e) {
        var that = this;
        return (0, i.f)(
            that
                .$baseRequest(
                    a(
                        a({}, l.ck),
                        {},
                        {
                            data: {
                                templateId: that.currentTemplateId
                            }
                        }
                    )
                )
                .catch(i.e),
            function (r) {
                var l = (0, i.k)(r, 'result') || {};
                that.setData({
                    currentTemplateInfo: a(
                        {
                            isDefault: e
                        },
                        m(l, that.regionMap)
                    )
                });
            }
        );
    }),
    saveTemplateWithMaterial: (0, i._)(function (e) {
        var t = false;
        var that = this;
        that.$showLoading({
            mask: true
        });
        return (0, i.n)(
            (0, i.o)(function () {
                return (0, i.f)(
                    that.$baseRequest(
                        a(
                            a({}, l.bA),
                            {},
                            {
                                data: e
                            }
                        )
                    ),
                    function (e) {
                        var { result: a = {} } = e || {};
                        that.$hideLoading();
                        t = true;
                        return a;
                    }
                );
            }, i.q),
            function (e) {
                return t ? e : (that.$hideLoading(), null);
            }
        );
    }),
    initRegionMap() {
        var e = s.R;
        this.$gray.gangaotai || (e = s.R.filter((e) => !n.B.includes(e.regionId)));
        this.regionMap = e.reduce((e, t) => (t && (e[t.regionId] = t), e), {});
    },
    initCityMap: (0, i._)(function () {
        var that = this;
        return (0, i.G)(
            (0, i.o)(
                function () {
                    return (0, i.f)(i.dH.getRegionsData(), function () {
                        var t = i.dH.getRegions();
                        if (t) {
                            t.forEach((t) => {
                                var a = that.regionMap;
                                if (a[t.id]) {
                                    a[t.id].children = t.children;
                                }
                            });
                        }
                    });
                },
                function (t) {
                    that.$error({
                        e: t,
                        msg: 'deliverManage initCityMap fail'
                    });
                }
            )
        );
    }),
    validate() {
        var { activeMaterialId: e, isMallTemplate: t, activeMaterialIndex: a } = this;
        var r = new i.bN();
        t ? r.add('required', e, '请选择运费模版') : r.add('required', a >= 0, '请选择运费模版');
        var l = r.validate();
        if (l) {
            this.$showToast({
                title: l,
                icon: 'none'
            });
        }
        return !l;
    },
    handleChangeModel() {
        this.setData({
            showApplyModal: !this.showApplyModal
        });
    },
    queryAcgTemplateList: (0, i._)(function () {
        var that = this;
        return (0, i.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/cet/list',
                    $c: true
                })
                .catch(i.e),
            function (t) {
                if (null == t ? void 0 : t.result) {
                    var r = that.regionMap;
                    var { materialList: l } = t.result;
                    var s = (l || []).map((e) => {
                        var { freeShippingRegions: t, noShippingRegions: l, fixedCostShippingRegions: s } = e;
                        return a(
                            a({}, e),
                            {},
                            {
                                freeShippingAreaText: (t || []).map((e) => (0, i.k)(r, e + '.regionName')).join('，'),
                                noShippingAreaText: (l || []).map((e) => (0, i.k)(r, e + '.regionName')).join('，'),
                                shippingCostModuleTextList: (s || []).map((e) => {
                                    var { regionIdList: t, shippingCost: a } = e;
                                    return {
                                        rule: i.N.price(a, 100) + '元运费',
                                        areaText: (t || []).map((e) => (0, i.k)(r, e + '.regionName')).join('，')
                                    };
                                })
                            }
                        );
                    });
                    that.setData({
                        materialList: s,
                        hasMore: false,
                        isLoading: false
                    });
                }
            }
        );
    })
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.ark {
    margin-right: 16rpx;
}
.d55 {
    font-size: 28rpx;
}
.o5 {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.bim {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    padding: 8rpx 12rpx;
}
.d56 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 90rpx;
    padding-right: 32rpx;
}
.d57 {
    background-color: #fff;
    padding-bottom: 24rpx;
}
.d57 .d58 {
    color: #151516;
    font-size: 30rpx;
    margin-top: 0;
}
.d57 .d58 .a9s {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.d57 .d58 .d59 {
    border-top: none;
    margin-left: 0;
    padding: 0 0 0 32rpx;
}
.d57 .d58 .d59 .d5_ {
    font-weight: 700;
}
.byr {
    background: #fff;
}
.dt1 {
    background-color: #fff;
    border-top: 1px solid #f7f7f7;
    bottom: 0;
    left: 0;
    position: fixed;
    z-index: 99;
}
.dt1 .hi {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 24rpx;
    width: 100%;
}
.dt1 .dt2 {
    justify-content: space-between;
    padding: 24rpx;
    width: 100vw;
}
.dt1 .dt2,
.dt1 .dt2 .a4p {
    align-items: center;
    display: flex;
}
.dt1 .dt2 .a4p {
    border-radius: 8rpx;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 90rpx;
    margin-left: 24rpx;
}
.dt1 .dt2 .a4p:first-child {
    margin-left: 0;
}
.dt1 .dt2 .bcp {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.dt1 .dt2 .zx {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    line-height: 86rpx;
}
.dt1 .dt2 .zx .d5- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0340.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-right: 8rpx;
    width: 30rpx;
}
.a9s {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 26rpx 32rpx;
    width: 100%;
}
.a9s .bww {
    flex-grow: 1;
    margin-left: 16rpx;
}
.a9s .d6a {
    color: #151517;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 42rpx;
    width: 100%;
    word-break: break-all;
}
.a9s .d6a .d6b {
    background-color: rgba(7, 193, 96, 0.12);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    height: 36rpx;
    line-height: 36rpx;
    margin-right: 8rpx;
    padding: 0 8rpx;
}
.a9s .d6a .d6b,
.a9s .d6a .d6c {
    display: inline-block;
    font-size: 24rpx;
    font-weight: 400;
    position: relative;
    top: -2rpx;
}
.a9s .d6a .d6c {
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    line-height: 1;
    margin-left: 8rpx;
    padding: 4rpx 8rpx;
}
.a9s .d6d {
    color: #58595b;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 8rpx;
}
.a9s .d6d text {
    color: #ff6722;
}
.d58 {
    background: #fff;
    margin: 16rpx auto 0;
    width: 100%;
}
.d58 .d59 {
    padding-left: 84rpx;
}
.d58 .d59 .dr5 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 32rpx 32rpx 0;
}
.d58 .d59 .dr5:last-child {
    border-bottom: none;
}
.d58 .d59 .d5_ {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.d58 .d59 .d6e {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.sticky-area {
    position: -webkit-sticky;
    position: sticky;
    z-index: 9;
}
.sticky-area .d6f {
    padding: 16rpx 32rpx;
}
.h5 {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding: 48rpx 0;
    width: 580rpx;
}
.h5 .dd {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    width: 400rpx;
}
.h5 .btn {
    align-items: center;
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 48rpx;
    width: 516rpx;
}
.h5 .btn:last-child {
    margin-top: 24rpx;
}
@import '@/packageCreate/pages/deliverManage/deliverManage.css';
</style>
