<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="back" title="多规格设置"></el>
            <v class="v1">
                <v class="dd">多规格设置教程</v>
                <v @tap.native="gotoSetSpecTutorial" class="ea0">点击查看</v>
            </v>
            <v class="eap">
                <v class="eaq" v-if="editConfig.showEditSkuInfo">
                    <v class="d-y">
                        <v class="baf">选择常用规格类型</v>
                        <v @tap.native="gotoManageSpec" class="bkx" v-if="!$isGroupAdmin && !isPowerBank">管理</v>
                    </v>
                    <v class="d-2">
                        <v class="d-3">
                            <block v-if="!hideDefaultSpecs">
                                <v
                                    @tap.native="handleSpecClick($event, { idx, type: 'pre' })"
                                    class="dnj"
                                    :data-idx="idx"
                                    data-type="pre"
                                    v-for="(spec, idx) in predefinedSpecVos"
                                    :key="idx"
                                >
                                    <v class="f9">{{ spec.specName }}</v>
                                </v>
                            </block>
                            <v
                                @tap.native="handleSpecClick($event, { idx })"
                                class="dnj"
                                :data-idx="idx"
                                v-if="showMoreTemplete ? true : idx < 5"
                                v-for="(spec, idx) in customizeSpecVos"
                                :key="idx"
                            >
                                <v class="f9">{{ spec.specName }}</v>
                            </v>
                            <v class="ear dnj" v-if="customizeSpecVos.length > 5">
                                <v @tap.native="toggleShowMoreTemplete" :class="'eas ' + (showMoreTemplete ? 'eat' : '')">{{ showMoreTemplete ? '收起' : '更多' }}</v>
                            </v>
                        </v>
                        <v @tap.native="gotoAddSpec" class="a1a" v-if="!customizeSpecVos.length && !isPowerBank">添加常用规格</v>
                    </v>
                </v>
                <mu
                    isEdit
                    @addSpecAttr="addDetailSku($event, { idx: index, tagId: 'specTemplete' + index })"
                    @getSpecList="handleGetSpecList($event, { idx: index, tagId: 'specTemplete' + index })"
                    @onImageSet="handleSetSpecImage($event, { idx: index, tagId: 'specTemplete' + index })"
                    @specAttrDelete="handleSpecAttrDelete($event, { idx: index, tagId: 'specTemplete' + index })"
                    @specAttrEdit="handleSpecAttrEdit($event, { idx: index, tagId: 'specTemplete' + index })"
                    @specEdit="handleSpecEdit($event, { idx: index, tagId: 'specTemplete' + index })"
                    class="ds8"
                    :data-idx="index"
                    :disableEditSpecMsg="disableEditSpecMsg"
                    :enablePicture="index === 0"
                    :id="'specTemplete' + index"
                    :isPowerBank="isPowerBank"
                    :prePath="'skuInfoList[' + index + ']'"
                    :specInfo="item"
                    v-for="(item, index) in skuInfoList"
                    :key="index"
                >
                    <v class="jr" v-if="!isPowerBank || item.parentName !== BATTERY_CAPACITY">
                        <v @tap.native="handleSortSpec($event, { index })" class="co6" :data-index="index">
                            <a src="wx/0b1b" vClass="d-5"></a>
                            排序
                        </v>
                        <v @tap.native="delteSpec($event, { index })" class="dph" :data-index="index">
                            <a src="wx/572c" vClass="d-5"></a>
                            删除
                        </v>
                    </v>
                </mu>
                <v @tap.native="addSpec" class="d71" v-if="skuInfoList.length < skuLimitCount && !isPowerBank">
                    <v class="aar"></v>
                    <text class="d72">添加新规格</text>
                </v>
                <v :class="'d-6 ' + (!editConfig.showEditSkuInfo ? 'acx' : '')" v-if="specList.length > 0">
                    <v class="d-y d-z" v-if="editConfig.showEditSkuInfoTitle">
                        <v class="d-0">详细规格</v>
                        <v @tap.native="handleBatchSet" class="d-x" v-if="specList.length > 1 && editConfig.showBatSetEntry">批量设置</v>
                    </v>
                    <v class="d-7">
                        <v class="t">{{ specList[0].showParentName }}</v>
                        <block v-if="editConfig.showEditSkuInfoTitle">
                            <v
                                @tap.native="setDataBooleanChange($event, { path: 'useGoodsIdentifier' })"
                                class="dx"
                                data-path="useGoodsIdentifier"
                                v-if="editConfig.showExternalSkuId"
                            >
                                <m class="un-limit-switch" :select="useGoodsIdentifier"></m>
                                <text>显示商品编码</text>
                            </v>
                        </block>
                        <v @tap.native="handleBatchSet" class="d-x" v-else-if="specList.length > 1 && editConfig.showBatSetEntry">批量设置</v>
                    </v>
                    <v class="d-8">
                        <v class="d-9">
                            <v class="d-_ ds9" v-if="editConfig.showSpecNameCol">规格</v>
                            <v class="e3z ds9 eai">
                                价格
                                <text class="ll">*</text>
                            </v>
                            <v class="spec-cost-price ds9 eai" v-if="editConfig.showCostPrice">成本价</v>
                            <v class="eaj ds9 eai">库存</v>
                            <v class="eal ds9">图片</v>
                        </v>
                        <v class="dju" v-for="(skuItem, skuIndex) in specList" :key="skuIndex">
                            <v class="c__">
                                <v class="d--" v-if="!editConfig.showSpecNameCol">{{ skuItem.showSpecName }}</v>
                                <v class="eab">
                                    <v class="d-_ ds9" v-if="editConfig.showSpecNameCol">{{ skuItem.showSpecName }}</v>
                                    <v
                                        @tap.native="parseEventDynamicCode($event, skuItem.scPriceLimitStatus ? 'handleLimitToast' : '')"
                                        :class="'e3z ds9 eaa ' + (!editConfig.canEditPrice || skuItem.scPriceLimitStatus ? 'ab' : '')"
                                    >
                                        <f3
                                            customInput
                                            focus
                                            @blur="handlePriceWrappedStandardBlur($event, { index: skuIndex, path: 'specList[' + skuIndex + '].priceInYuan', type: 'price' })"
                                            @input="L($event, { index: skuIndex, path: 'specList[' + skuIndex + '].priceInYuan', type: 'price' })"
                                            class="eac"
                                            :cursorSpacing="56"
                                            :data-index="skuIndex"
                                            :data-path="'specList[' + skuIndex + '].priceInYuan'"
                                            data-type="price"
                                            :disabled="!editConfig.canEditPrice || skuItem.scPriceLimitStatus"
                                            :inputValue="skuItem.priceInYuan"
                                            placeholder="请输入"
                                            placeholderStyle="color:#9C9C9C"
                                            type="digit"
                                        ></f3>
                                    </v>
                                    <v :class="'spec-cost-price ds9 eaa ' + (!editConfig.canEditCostPrice ? 'ab' : '')" v-if="editConfig.showCostPrice">
                                        <f3
                                            customInput
                                            focus
                                            @blur="handleCostPriceBlur($event, { path: 'specList[' + skuIndex + '].costPriceInYuan' })"
                                            @input="handleCostPriceInput($event, { path: 'specList[' + skuIndex + '].costPriceInYuan' })"
                                            class="eac"
                                            :cursorSpacing="56"
                                            :data-path="'specList[' + skuIndex + '].costPriceInYuan'"
                                            :disabled="!editConfig.canEditCostPrice"
                                            :inputValue="skuItem.costPriceInYuan"
                                            placeholder="请输入"
                                            placeholderStyle="color:#9C9C9C"
                                            type="digit"
                                        ></f3>
                                    </v>
                                    <v
                                        @tap.native="O($event, { message: disableEditQuantityMsg })"
                                        :class="'eaj ds9 eaa ' + (!!disableEditQuantityMsg || !editConfig.canEditQuantity ? 'ab' : '')"
                                        :data-message="disableEditQuantityMsg"
                                    >
                                        <f3
                                            customInput
                                            focus
                                            @blur="handleQuantityChange($event, { index: skuIndex })"
                                            @input="handleQuantityChange($event, { index: skuIndex })"
                                            class="eac"
                                            :cursorSpacing="56"
                                            :data-index="skuIndex"
                                            :disabled="!!disableEditQuantityMsg || !editConfig.canEditQuantity"
                                            :inputValue="skuItem.quantityType === 1 ? '' : skuItem.totalQuantity"
                                            placeholder="不限"
                                            placeholderStyle="color:#9C9C9C"
                                            type="number"
                                        ></f3>
                                    </v>
                                    <v
                                        @tap.native="addImgData($event, { disable: !editConfig.canEditImage, index: skuIndex })"
                                        class="ean ds9 eao"
                                        :data-disable="!editConfig.canEditImage"
                                        :data-index="skuIndex"
                                        v-if="!skuItem.galleryItem.url"
                                    ></v>
                                    <v class="eam" v-else>
                                        <a
                                            lazyLoad
                                            @tap.native="handleEditThumbUrl($event, { disable: !editConfig.canEditImage, index: skuIndex })"
                                            :data-disable="!editConfig.canEditImage"
                                            :data-index="skuIndex"
                                            :src="skuItem.galleryItem.url"
                                            vClass="ean ds9"
                                        ></a>
                                    </v>
                                </v>
                                <v @tap.native="handleAttributeClick($event, { index: skuIndex })" class="ead" :data-index="skuIndex" v-if="skuPropertyList.length">
                                    <v class="eae">
                                        规格属性
                                        <text>*</text>
                                    </v>
                                    <v class="eaf">
                                        <text class="eag" v-if="skuUtil.getUnfilledSkuPropery(skuItem.skuPropertyList, skuPropertyList, goodsPropDataMp)">
                                            {{ skuUtil.getUnfilledSkuPropery(skuItem.skuPropertyList, skuPropertyList, goodsPropDataMp) }}项必填未填写
                                        </text>
                                        <text class="eah" v-else>{{ skuItem.skuPropertyList && skuItem.skuPropertyList.length ? '已填写' : '未填写' }}</text>
                                        <v class="ev"></v>
                                    </v>
                                </v>
                                <v class="eab" v-if="useGoodsIdentifier && editConfig.showExternalSkuId">
                                    <v
                                        @touchstart.native="handleExternalSkuIdClick($event, { index: skuIndex })"
                                        :class="'spec-identifier ds9 eaa ' + (skuItem.warningExternalSkuId ? 'dnd' : '')"
                                        :data-index="skuIndex"
                                    >
                                        <f3
                                            customInput
                                            focus
                                            @blur="
                                                handleStandardBlur($event, {
                                                    index: skuIndex,
                                                    maxlength: '30',
                                                    maxlengthMessage: '商品编码最多30个字符',
                                                    path: 'specList[' + skuIndex + '].externalSkuId'
                                                })
                                            "
                                            @input="
                                                L($event, {
                                                    index: skuIndex,
                                                    maxlength: '30',
                                                    maxlengthMessage: '商品编码最多30个字符',
                                                    path: 'specList[' + skuIndex + '].externalSkuId'
                                                })
                                            "
                                            class="eac"
                                            :cursorSpacing="56"
                                            :data-index="skuIndex"
                                            data-maxlength="30"
                                            data-maxlength-message="商品编码最多30个字符"
                                            :data-path="'specList[' + skuIndex + '].externalSkuId'"
                                            :inputValue="skuItem.externalSkuId"
                                            placeholder="商品编码"
                                            placeholderStyle="color:#9C9C9C"
                                        ></f3>
                                    </v>
                                </v>
                                <v class="dq3" v-if="skuItem.soldQuantity || skuItem.reserveQuantity">
                                    已{{ isMallGoods ? '售' : '团' }}
                                    <text class="ll">{{ skuItem.soldQuantity || 0 }}</text>
                                    件，
                                    <text v-if="skuItem.reserveQuantity > 0">
                                        支付中
                                        <text class="ll">{{ skuItem.reserveQuantity || 0 }}</text>
                                        件，
                                    </text>
                                    可{{ isMallGoods ? '售' : '团' }}
                                    <text class="ll" v-if="skuItem.quantityType === 1">不限</text>
                                    <text class="ll" v-else>{{ skuItem.totalQuantity - skuItem.soldQuantity - skuItem.reserveQuantity }}</text>
                                    件
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <t></t>
                <v class="ha">
                    <v @tap.native="onConfirm" class="daw">完成</v>
                    <t></t>
                </v>
            </v>
            <d2
                @cancel="setDataBooleanChange($event, { path: 'chooseMaskVisible' })"
                @chooseChange="onChooseChange($event, { path: 'chooseMaskVisible' })"
                data-path="chooseMaskVisible"
                :options="operateList"
                :show="chooseMaskVisible"
            ></d2>
            <k_
                @close="setDataBooleanChange($event, { path: 'showAddSpecDialog' })"
                @confirm="handleSpecAdd($event, { path: 'showAddSpecDialog' })"
                data-path="showAddSpecDialog"
                :showDialog="showAddSpecDialog"
            ></k_>
            <an id="_wxModal"></an>
            <p slow @close="closeSortPanel" :show="showSortPanel" title="规格分类" titleClass="eav">
                <v class="eaw" slot="sup-title">
                    （长按拖动
                    <a src="wx/613a" vClass="eax"></a>
                    可调整顺序）
                </v>
                <v class="eay" slot="body">
                    <scroll-view scrollY class="eaz">
                        <movable-area @touchend="handleTouchEnd" class="dud" :style="'height: ' + sortSpecList.length * itemHeight + 'px;'">
                            <movable-view
                                @change="handleChange"
                                :class="'category-item ' + (targetName === item.name && dragging ? 'p0' : '')"
                                :damping="40"
                                direction="vertical"
                                :disabled="!dragging"
                                :style="'height: ' + itemHeight + 'px;'"
                                :y="item.y"
                                v-for="(item, index) in sortSpecList"
                                :key="index"
                            >
                                <v class="cate-name">{{ item.name }}</v>

                                <v @touchstart.native="handleDragStart($event, { index, name: item.name })" class="dlh" :data-index="index" :data-name="item.name">
                                    <v class="cpe"></v>
                                </v>
                            </movable-view>
                        </movable-area>
                    </scroll-view>
                    <v class="pg">
                        <v @tap.native="closeSortPanel" class="by1">取消</v>
                        <v @tap.native="handleSortSave" class="by1 x4">保存</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <my
                :batchSkuInfoList="batchSkuInfoList"
                @close="setDataBooleanChange($event, { path: 'showBatchSetDialog' })"
                @confirm="handleConfirmBatchSet($event, { path: 'showBatchSetDialog' })"
                data-path="showBatchSetDialog"
                :disableEditQuantityMsg="disableEditQuantityMsg"
                :editConfig="editConfig"
                :goodsPropDataMp="goodsPropDataMp"
                :quantitySynchronize="quantitySynchronize"
                :skuPropertyList="skuPropertyList"
                v-if="showBatchSetDialog"
            ></my>
            <mw
                @close="setDataBooleanChange($event, { path: 'showAddSpecFeaturesPanel' })"
                @submit="handleAddSpecFeatures($event, { path: 'showAddSpecFeaturesPanel' })"
                :curSkuPropMap="curSkuPropMap"
                data-path="showAddSpecFeaturesPanel"
                :goodsPropDataMp="goodsPropDataMp"
                :skuPropertyList="skuPropertyList"
                v-if="showAddSpecFeaturesPanel"
            ></mw>
            <mx
                :batterySpecItem="batterySpecItem"
                @handleAdd="handleAddFixedSpecAttr($event, { path: 'showAddFixedSpecPanel' })"
                @handleClose="setDataBooleanChange($event, { path: 'showAddFixedSpecPanel' })"
                data-path="showAddFixedSpecPanel"
                :selectedFixedSpecMap="selectedFixedSpecMap"
                v-if="showAddFixedSpecPanel"
            ></mx>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var s = require('../../c');
require('../../../n/bh/a');
var r = require('../../$/aa');
var n = e(
    {
        data: {
            predefinedSpecVos: [],
            customizeSpecVos: [],
            skuInfoList: [],
            skuLimitCount: 0,
            disableEditSpecMsg: '',
            specList: [],
            hideDefaultSpecs: false
        }
    },
    {
        _getEmptySpecInfo: function (t) {
            if (void 0 === t) {
                t = '';
            }
            return {
                parentName: t,
                specList: []
            };
        },
        _getEmptySubSpec: function (t) {
            var { name: e = '', parentName: a = '' } = void 0 === t ? {} : t;
            return {
                specId: '',
                name: e,
                parentName: a,
                newAdd: true
            };
        },
        handleSpecClick(t) {
            var { idx: e, type: i } = (0, a.g)(t);
            var { skuInfoList: r, predefinedSpecVos: n, customizeSpecVos: d, skuLimitCount: c, disableEditSpecMsg: o, isPowerBank: u } = this;
            var p = 'pre' === i ? n : d;
            if (!(r.length >= c)) {
                if (o) {
                    this.$showToast({
                        title: o
                    });
                } else {
                    var l = p[e].specName;
                    if (u && (r || []).some((t) => t.parentName === l)) {
                        this.$showToast({
                            title: '该规格已添加'
                        });
                    } else {
                        var h = this._getEmptySpecInfo(l);
                        var g = [...r];
                        h.specList =
                            u && l === s.B
                                ? []
                                : p[e].specAttrs.map((t) =>
                                      this._getEmptySubSpec({
                                          name: t,
                                          parentName: l
                                      })
                                  );
                        if (1 === g.length && '' === (0, a.k)(g, '0.parentName') && 1 === (0, a.k)(g, '0.specList.length') && '' === (0, a.k)(g, '0.specList.0.name')) {
                            g.splice(0, 1);
                        }
                        g.push(h);
                        if (
                            (0, s.as)({
                                skuInfoList: g,
                                index: void 0
                            })
                        ) {
                            this.setData({
                                skuInfoList: g
                            });
                            this.caculateSpecList();
                        }
                    }
                }
            }
        },
        handleSetSpecImage(i) {
            var { url: s, targetPath: r } = (0, a.g)(i);
            var { name: n, parentName: d } = (0, a.k)(this, r);
            var { specList: c } = this;
            var o = {
                url: s
            };
            this.setData(
                e(
                    t({}, r + '.galleryItem', o),
                    c.reduce((t, e, a) => {
                        var { specDetailList: i } = e;
                        if (i.some((t) => t.name === n && t.parentName === d)) {
                            t['specList[' + a + '].galleryItem'] = o;
                        }
                        return t;
                    }, {})
                )
            );
        },
        handleSpecEdit(e) {
            var { value: i, targetPath: s } = (0, a.g)(e);
            this.setData(t({}, s, i));
            this.caculateSpecList();
        },
        handleSpecAttrEdit(i) {
            var { value: s, targetPath: r } = (0, a.g)(i);
            var n = (0, a.k)(this, r);
            this.setData(t({}, r, e(e(e({}, this._getEmptySubSpec()), n), s)));
            this.caculateSpecList();
        },
        handleSpecAdd(e) {
            var { value: i } = (0, a.g)(e);
            var { skuInfoList: s = [] } = this;
            this.setData(t({}, 'skuInfoList[' + s.length + ']', this._getEmptySpecInfo(i)));
        },
        handleSpecAttrDelete: (0, a._)(function (t) {
            var that = this;
            return (0, a.f)(that.positionDeleteWithModal(t), function (t) {
                if (t) {
                    that.caculateSpecList();
                }
            });
        }),
        gotoManageSpec() {
            var { hideDefaultSpecs: t } = this;
            (0, a.O)({
                url: a.L.specTemplateManage,
                params: {
                    hide_default_specs: t ? '1' : ''
                }
            });
        }
    }
);
var d = 500000;
(0, i.p)({
    mixins: [n, a.hm, a.gl, s.O, r.m, s.R],
    debugLog: [],
    pageProperties: s.dx,
    staticData: {
        originFrontSpecIdsMapSku: {},
        isSupplyChain: false,
        originSpecListStr: '[]',
        catId: null
    },
    data: {
        isEdit: false,
        skuInfoList: [],
        skuList: [],
        skuLimitCount: 4,
        $gray: {
            skuLimit: s.ar
        },
        editConfig: {
            showEditSkuInfo: true,
            showEditSkuInfoTitle: true,
            canEditPrice: true,
            canEditCostPrice: true,
            canEditQuantity: true,
            canEditImage: true,
            showCostPrice: true,
            showExternalSkuId: true,
            showSpecNameCol: false,
            showBatSetEntry: true
        },
        DEFAULT_SPEC: [
            {
                SPEC: '请输入规格名称，如“颜色”',
                DETAIL: {
                    0: '请输入具体规格，如“白色”',
                    1: '请输入具体规格，如“黑色”',
                    2: '请输入具体规格，如“红色”'
                },
                DEFAULT: '请输入具体规格，如“红色”'
            },
            {
                SPEC: '请输入规格名称，如“尺码”',
                DETAIL: {
                    0: '请输入具体规格，如“S”',
                    1: '请输入具体规格，如“M”',
                    2: '请输入具体规格，如“L”'
                },
                DEFAULT: '请输入具体规格，如“L”'
            },
            {
                SPEC: '请输入规格名称，如“材质”',
                DETAIL: {
                    0: '请输入具体规格，如“真丝”',
                    1: '请输入具体规格，如“纯棉”',
                    2: '请输入具体规格，如“亚麻”'
                },
                DEFAULT: '请输入具体规格，如“亚麻”'
            },
            {
                SPEC: '请输入规格名称，如“花色”',
                DETAIL: {
                    0: '请输入具体规格，如“竖条”',
                    1: '请输入具体规格，如“横条”',
                    2: '请输入具体规格，如“彩虹”'
                },
                DEFAULT: '请输入具体规格，如“彩虹”'
            }
        ],
        showMoreTemplete: false,
        operateList: ['查看大图', '替换', '删除'],
        chooseMaskVisible: false,
        editIndex: 0,
        showBatchSetDialog: false,
        disableEditSpecMsg: '',
        disableEditQuantityMsg: '',
        showAddSpecDialog: false,
        useGoodsIdentifier: false,
        itemHeight: (0, a.I)(96),
        sortSpecList: [],
        showSortPanel: false,
        batchSkuInfoList: [],
        GOODS_CATEGORTY_SCENE: s.dw,
        skuPropertyList: [],
        goodsPropDataMp: {},
        isPowerBank: false,
        BATTERY_CAPACITY: s.B
    },
    addDebugLog(e, a) {
        this.debugLog.push(t({}, e, a));
    },
    uploadDebugLog(t) {
        this.$error({
            e: t,
            msg: 'specList inValid',
            data: this.debugLog
        });
        this.debugLog = [];
    },
    onUnload() {
        if (this.cancelEditSkuInfoToSetV2) {
            this.cancelEditSkuInfoToSetV2();
        }
        a.J.cancelEvent(140);
        a.J.cancel(139);
    },
    onLoad: (0, a._)(function () {
        var that = this;
        var { material_id: i, use_goods_identifier: r, is_from_edit: n } = that.$query;
        that.onConfirm = (0, a.bX)(that.onConfirm, 1000);
        i
            ? (that.setData({
                  isEdit: true,
                  useGoodsIdentifier: !!r
              }),
              (0, a.i)(),
              that
                  .fetchGoodsInfo(i)
                  .then(() => {
                      that.handleEditSkuInfoToSet(that);
                      (0, a.j)();
                  })
                  .catch(() => {
                      (0, a.j)();
                  }),
              that.queryCustomizeSpec())
            : n
            ? (that.cancelEditSkuInfoToSetV2 && that.cancelEditSkuInfoToSetV2(),
              (that.cancelEditSkuInfoToSetV2 = a.J.listenOnce(140, (i) => {
                  var {
                      skuList: r,
                      isSupplyChain: n,
                      editConfig: d = {},
                      disableEditSpecMsg: c = '',
                      disableEditQuantityMsg: o = '',
                      originFrontSpecIdsMapSku: u = {},
                      useGoodsIdentifier: p,
                      isCustomDistriHelper: l = false,
                      subActivityType: h,
                      categoryInfo: g,
                      goodsPropDataMp: S = {}
                  } = i;
                  var { skuInfoList: L, specIdsMapSku: f } = (0, s.D)(r);
                  var m = (L || []).length ? L : [];
                  var I = e(e({}, that.editConfig), d);
                  Object.assign(that.staticData, {
                      originFrontSpecIdsMapSku: u,
                      isSupplyChain: n
                  });
                  that.setData({
                      skuInfoList: m,
                      specList: that._getSpecList({
                          skuInfoList: m,
                          specIdsMapSku: f
                      }),
                      editConfig: I,
                      useGoodsIdentifier: p,
                      disableEditSpecMsg: c,
                      disableEditQuantityMsg: o,
                      isCustomDistriHelper: l,
                      hideDefaultSpecs: h === a.S.ACG_GOODS,
                      goodsPropDataMp: S
                  });
                  if (I.showEditSkuInfo) {
                      that.caculateSpecList();
                  }
                  Object.assign(that.staticData, {
                      originSpecListStr: JSON.stringify(that.specList)
                  });
                  that.initCategoryProperty(g);
              })),
              a.J.cancelEvent(140))
            : (a.J.listen(139, (i) => {
                  var {
                      skuInfoList: s,
                      specIdsMapSku: r,
                      isSupplyChain: n,
                      disableEditSpecMsg: d = '',
                      disableEditQuantityMsg: c = '',
                      quantitySynchronize: o,
                      editConfig: u = {},
                      originFrontSpecIdsMapSku: p = {},
                      useGoodsIdentifier: l,
                      isMallGoods: h,
                      subActivityType: g,
                      categoryInfo: S,
                      goodsPropDataMp: L = {}
                  } = i;
                  Object.assign(that.staticData, {
                      originFrontSpecIdsMapSku: p,
                      isSupplyChain: n
                  });
                  var f = (s || []).length ? s : [];
                  var m = e(e({}, that.editConfig), u);
                  var I = that._getSpecList({
                      skuInfoList: f,
                      specIdsMapSku: r
                  });
                  that.setData({
                      skuInfoList: f,
                      specList: I,
                      editConfig: m,
                      useGoodsIdentifier: l,
                      disableEditSpecMsg: d,
                      disableEditQuantityMsg: c,
                      quantitySynchronize: o,
                      isMallGoods: h,
                      hideDefaultSpecs: g === a.S.ACG_GOODS,
                      goodsPropDataMp: L
                  });
                  if (m.showEditSkuInfo) {
                      that.caculateSpecList();
                  }
                  Object.assign(that.staticData, {
                      originSpecListStr: JSON.stringify(that.specList)
                  });
                  that.initCategoryProperty(S);
              }),
              a.J.cancel(139));
        that.addDebugLog('onLoad', that.specList);
        return (0, a.f)();
    }),
    onShow() {
        if (this.$hasShow) {
            this.queryCustomizeSpec();
        }
    },
    initCategoryProperty(t) {
        var { catId1: e, catId2: a, catId3: i, catId4: s } = t || {};
        var r = [e, a, i, s].filter((t) => t).pop();
        this.staticData.catId = r;
        this.queryCategoryPropertyTemplate();
        this.queryCustomizeSpec();
    },
    queryCategoryPropertyTemplate: (0, a._)(function () {
        var that = this;
        var { catId: e } = that.staticData;
        if (e) {
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/group_query/category/query_category_property_template',
                        $c: true,
                        data: {
                            cat_id: e
                        }
                    })
                    .catch(a.e),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { skuPropertyList: a, catPropertyTemplateTypeList: i } = e.result;
                        that.setData({
                            skuPropertyList: a || [],
                            isPowerBank: null == i ? void 0 : i.includes(s.dw.POWER)
                        });
                    }
                }
            );
        }
    }),
    queryCustomizeSpec() {
        var { catId: t } = this.staticData;
        this.$baseRequest({
            url: '/api/ktt_group/goods_library/customize_spec/query',
            $c: true,
            data: {
                cat_id: t || ''
            }
        })
            .then((t) => {
                var { result: e } = t;
                var { predefinedSpecVos: a, customizeSpecVos: i } = e;
                var r = (a || []).find((t) => t.specName === s.B);
                this.setData({
                    predefinedSpecVos: a,
                    customizeSpecVos: i,
                    batterySpecItem: r
                });
            })
            .catch(a.e);
    },
    handleGetSpecList(t) {
        var { eventName: e } = (0, a.g)(t);
        var { specList: i } = this;
        this.$eventChannel.emit(e, {
            specList: i
        });
    },
    handleEditSkuInfoToSet(t) {
        var { skuInfoList: e, specIdsMapSku: a, disableEditSpecMsg: i = '', disableEditQuantityMsg: s = '' } = t;
        var r = (e || []).length ? e : [];
        this.setData({
            skuInfoList: r,
            specList: this._getSpecList({
                skuInfoList: r,
                specIdsMapSku: a
            }),
            disableEditSpecMsg: i,
            disableEditQuantityMsg: s
        });
        this.addDebugLog('onLoad', this.specList);
        this.caculateSpecList();
    },
    initSpec: () => ({
        parentName: '',
        specList: [
            {
                specId: '',
                name: '',
                parentName: '',
                newAdd: true
            }
        ],
        allSoldQuantity: 0
    }),
    toggleShowMoreTemplete() {
        this.setData({
            showMoreTemplete: !this.showMoreTemplete
        });
    },
    delteSpec(t) {
        var e = (0, a.g)(t, 'index');
        var { skuInfoList: i, disableEditSpecMsg: s } = this;
        if (s) {
            (0, a.h)({
                title: s
            });
        } else {
            var r = (i || []).filter((t, a) => a !== e);
            this.setData({
                skuInfoList: r.length > 0 ? r : []
            });
            this.addDebugLog('delteSpec', r);
            this.caculateSpecList();
        }
    },
    deleteSpecValue(e) {
        var i = (0, a.g)(e, 'index');
        var s = (0, a.g)(e, 'idx');
        var { skuInfoList: r, disableEditSpecMsg: n } = this;
        if (n) {
            (0, a.h)({
                title: n
            });
        } else {
            var d = ((r[i] || []).specList || []).filter((t, e) => e !== s);
            if (0 === d.length) {
                d = [
                    {
                        specId: '',
                        name: '',
                        parentName: ''
                    }
                ];
            }
            this.setData(t({}, 'skuInfoList[' + i + '].specList', d));
            this.addDebugLog('deleteSpecValue', d);
            this.caculateSpecList();
        }
    },
    addSpec() {
        var { skuInfoList: t, skuLimitCount: e, disableEditSpecMsg: a } = this;
        var i = a;
        if (t.length >= e) {
            i = '最多设置' + e + '个规格类目';
        }
        if (this.calcSkuInfoLength() >= 484) {
            i = 'sku数超过限制';
        }
        i
            ? this.$showToast({
                  title: i
              })
            : (0, s.as)({
                  skuInfoList: t,
                  index: t.length
              }) &&
              this.setData({
                  showAddSpecDialog: true
              });
    },
    calcSkuInfoLength(t) {
        var { skuInfoList: e } = this;
        var a = 1;
        (e = e || []).forEach((e, i) => {
            var s;
            if (Array.isArray(e.specList)) {
                s = t === i ? e.specList.length + 1 : e.specList.length;
                if (0 !== e.specList.length) {
                    a *= s;
                }
            }
        });
        return a;
    },
    addDetailSku(t) {
        var { idx: e } = (0, a.g)(t);
        var { disableEditSpecMsg: i, isPowerBank: r } = this;
        var { skuInfoList: n } = this;
        n = n || [];
        if (i)
            (0, a.h)({
                title: i
            });
        else if (
            (0, s.as)({
                skuInfoList: n,
                index: e
            })
        ) {
            var { specList: d, parentName: c } = n[e] || {};
            if (r && c === s.B) {
                return void this.setData({
                    showAddFixedSpecPanel: true,
                    selectedFixedSpecMap: (d || []).reduce((t, e) => ((t[e.name] = true), t), {})
                });
            }
            var o = this.zpSelectComponent('#specTemplete' + e);
            if (o) {
                o.showAddSpecAttrsDialog();
            }
        }
    },
    generateSpecId: (0, a._)(function (t) {
        var that = this;
        if (that.editConfig.showEditSkuInfo) {
            var r = {};
            var n = {};
            t.forEach((t) => {
                var { parentName: e, specList: a, allSoldQuantity: i } = t;
                if (e) {
                    r[e] = [];
                    n[e] = i;
                    a.forEach((t) => {
                        var { name: a } = t;
                        var i = a.replace(/^\s*/g, '');
                        if (i) {
                            r[e].push(i);
                        }
                    });
                }
            });
            (0, a.i)();
            return (0, s.C)(r)
                .then((s) => {
                    (0, a.j)();
                    var r = (t || []).map((t) => {
                        var a = t.parentName;
                        var i = s[a] || [];
                        return e(
                            e({}, t),
                            {},
                            {
                                parentName: a,
                                specList: i,
                                allSoldQuantity: (n[a] || {}).allSoldQuantity || 0
                            }
                        );
                    });
                    that.setData({
                        skuInfoList: r
                    });
                    that.addDebugLog('generateSpecId', r);
                    that.caculateSpecList();
                })
                .catch((t) => {
                    throw (
                        ((0, a.h)({
                            title: '创建失败，请重试'
                        }),
                        that.setData({
                            skuInfoList: that.skuInfoList
                        }),
                        t)
                    );
                });
        }
    }),
    onConfirm: (0, a._)(function () {
        var t = false;
        var that = this;
        if (that.validateSpec() && that.validateSpecList()) {
            var { skuInfoList: i, specList: r, skuList: n, useGoodsIdentifier: d } = that;
            var { material_id: c } = that.$query;
            return (0, a.d)(
                function () {
                    if (i && 0 === i.length) {
                        return (0, a.d)(
                            function () {
                                if (c) {
                                    return (0, a.a8)(that.goodsUpdateWithLibrary());
                                }
                            },
                            function () {
                                a.J.triggerOnce(141, {
                                    skuList: c ? (0, s.F)((0, s.a9)(n)) : []
                                });
                                (0, a.dy)();
                                t = true;
                            }
                        );
                    }
                },
                function (n) {
                    if (t) {
                        return n;
                    }
                    that.generateSpecId(i)
                        .then(() => {
                            (0, s.a6)({
                                specList: r,
                                callback: (0, a._)(function () {
                                    var { specList: t } = that;
                                    var i = (0, s.v)(t);
                                    that.setData({
                                        skuList: i
                                    });
                                    return (0, a.d)(
                                        function () {
                                            if (c) {
                                                return (0, a.a8)(that.goodsUpdateWithLibrary());
                                            }
                                        },
                                        function () {
                                            a.J.triggerOnce(141, {
                                                skuList: (0, s.F)((0, s.a9)(i)),
                                                useGoodsIdentifier: d
                                            });
                                            (0, a.dy)();
                                        }
                                    );
                                })
                            });
                        })
                        .catch(a.e);
                }
            );
        }
    }),
    handleExternalSkuIdClick(e) {
        var { index: i } = (0, a.g)(e);
        this.setData(t({}, 'specList[' + i + '].warningExternalSkuId', false));
    },
    validateSpecList() {
        var that = this;
        var { specList: e, quantitySynchronize: i, isCustomDistriHelper: r, skuPropertyList: n, goodsPropDataMp: c } = this;
        var o = new Map();
        var u = false;
        e.forEach((t) => {
            var { externalSkuId: e } = t;
            e && o.has(e) ? ((o.get(e).warningExternalSkuId = true), (t.warningExternalSkuId = true), (u = true)) : (t.warningExternalSkuId = false);
            o.set(e, t);
        });
        this.setData({
            specList: e
        });
        if (u) {
            this.$showToast({
                title: '商品编码不可重复，请修改后再提交'
            });
            this.setData({
                useGoodsIdentifier: true
            });
            return false;
        }
        var p;
        var l = function () {
            var o = e[h] || {};
            var {
                priceInYuan: u,
                totalQuantity: p = 0,
                soldQuantity: l = 0,
                reserveQuantity: g = 0,
                quantityType: S = 1,
                specKey: L,
                costPriceInYuan: f,
                commissionLimitMinPriceYuan: m,
                skuPropertyList: I
            } = o;
            var k = new a.bN({
                errorPrefix: '规格' + L
            });
            k.add('required', u, '未设置价格');
            k.add('shouldBePrice', u, '价格输入不正确');
            k.add('maxValue', u, d, '价格过高');
            if (r) {
                k.add('minValue', u, m, '价格不能低于' + m + '元');
            }
            var y = (I || []).reduce((t, e) => ((t[e.name] = e.values), t), {});
            (n || []).forEach((t) => {
                var e;
                var { name: a, desc: i } = t;
                if ((0, s.dy)(t, c || {})) {
                    k.add('required', null === (e = y[a]) || void 0 === e ? void 0 : e.length, i + '未设置');
                }
            });
            that.addCostPriceValidator(f, k);
            var v = parseInt(p || 0, 10) - parseInt(l || 0, 10) - parseInt(g || 0, 10);
            k.add('onlyNumber', p, '库存输入不正确');
            if (1 !== S) k.add('minValue', v, 0, '剩余库存不能小于0');
            else if (i) {
                return {
                    v: void (0, a.h)({
                        title: '库存同步商品不可设置为无限库存'
                    })
                };
            }
            var D = k.validate();
            if (D) {
                return {
                    v:
                        ((0, a.h)({
                            title: D
                        }),
                        false)
                };
            }
        };
        for (var h in e) {
            if ((p = l())) {
                return p.v;
            }
        }
        return true;
    },
    validateSpec() {
        var {
            skuInfoList: t,
            skuLimitCount: e,
            $gray: { skuLimit: i },
            isPowerBank: r
        } = this;
        var n = {};
        var d = t.length;
        var c = new a.bN();
        if (r) {
            var o = (t || []).some((t) => t.parentName === s.B);
            c.add('required', o, '电池容量规格必选');
        }
        c.add('maxValue', d, e, '不能超过' + e + '个规格');
        for (var u = 0; u < d; u++) {
            var p = t[u] || {};
            var l = (t[u].parentName || '').trim();
            var h = [];
            try {
                h = (p.specList || []).filter((t) => t.name.replace(/^\s*/g, ''));
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                this.$error({
                    msg: 'specListWxError',
                    e: t,
                    data: {
                        skuInfo: p
                    }
                });
            }
            c.add('maxLength', l, 30, '规格标题最多30个字');
            c.add('maxValue', p.length, i.singleSpec.subSpecNum, '单个规格类目下，具体规格不能超过' + i.singleSpec.subSpecNum + '个');
            c.add('required', p.parentName, '请填写规格' + (u + 1) + '标题');
            c.add('required', !n[l], '规格' + n[l] + '与规格' + (u + 1) + '名称相同');
            n[l] = u + 1;
            (0 !== h.length && 1 !== h.length) || c.add('required', ((h || [])[0] || {}).name, '每个规格下至少填写一个具体规格');
            for (var g = {}, S = 0; S < h.length; S++) {
                var L = (h[S].name || '').trim();
                if (L) {
                    c.add('maxLength', L, 30, '具体规格最多30个字');
                    c.add('required', !g[L], '规格' + (u + 1) + '下存在相同名称规格');
                    g[L] = S + 1;
                }
            }
        }
        var f = c.validate();
        return (
            !f ||
            ((0, a.h)({
                title: f,
                icon: 'none'
            }),
            false)
        );
    },
    back: (0, a._)(function () {
        var that = this;
        return that.staticData.originSpecListStr === JSON.stringify(that.specList)
            ? (0, a.dy)()
            : (0, a.f)(
                  that.$showModal({
                      title: '退出后本次修改不会保存，确定离开吗？',
                      cancelText: '确定离开',
                      confirmText: '继续编辑',
                      showClose: true
                  }),
                  function (t) {
                      if (null == t ? void 0 : t.cancel) {
                          (0, a.dy)();
                      }
                  }
              );
    }),
    _getSpecList(t) {
        var { skuInfoList: e, specIdsMapSku: a, frontSpecIdsMapSku: i } = t;
        var { isSupplyChain: r } = this.staticData;
        return (0, s.q)({
            skuInfoList: e,
            specIdsMapSku: a,
            isSupplyChain: r,
            frontSpecIdsMapSku: i
        });
    },
    caculateSpecList() {
        try {
            var t = (0, s.v)(this.specList);
            var { skuInfoList: e } = this;
            var a = this._getSpecList({
                skuInfoList: e,
                frontSpecIdsMapSku: (0, s.w)(t)
            });
            var i = this.staticData.originFrontSpecIdsMapSku || {};
            a.forEach((t) => {
                (0, s.x)(t, i[(0, s.y)(t.specDetailList)]);
            });
            if (1 === a.length && 1 === Object.keys(i).length) {
                (0, s.x)(a[0], Object.values(i)[0]);
            }
            this.setData({
                specList: a
            });
        } catch (t) {
            console.log('CatchClause', t);
            console.log('CatchClause', t);
            throw (this.uploadDebugLog(t), t);
        }
    },
    handleQuantityChange(i, r) {
        var { isSameQuantity: n = false } = void 0 === r ? {} : r;
        var { index: d, value: c } = (0, a.g)(i);
        var { specList: o } = this;
        var { totalQuantity: u, quantityType: p } = (0, s.u)(c);
        n
            ? this.setData({
                  specList: (o || []).map((t) =>
                      e(
                          e({}, t),
                          {},
                          {
                              totalQuantity: u,
                              quantityType: p
                          }
                      )
                  )
              })
            : this.setData(t(t({}, 'specList[' + d + '].totalQuantity', u), 'specList[' + d + '].quantityType', p));
        this.addDebugLog('handleQuantityChange', u);
    },
    _addImgData: (0, a._)(function (e) {
        var that = this;
        return (0, a.f)(
            (0, a.bH)(1, {
                area: 1048576,
                anti: true
            }),
            function (a) {
                var s = (a = a || [])[0];
                if (s) {
                    that.setData(t({}, 'specList[' + e + '].galleryItem', s));
                }
                that.addDebugLog('_addImgData', s);
            }
        );
    }),
    addImgData(t) {
        var { index: e, disable: i } = (0, a.g)(t);
        i || this._addImgData(e);
    },
    handleEditThumbUrl(t) {
        var { index: e, disable: i } = (0, a.g)(t);
        i ||
            this.setData({
                chooseMaskVisible: true,
                editIndex: e
            });
    },
    onChooseChange: (0, a._)(function (e) {
        var that = this;
        var { editIndex: s, specList: r } = that;
        var { type: n } = (0, a.g)(e);
        return (0, a.d)(
            function () {
                if ('查看大图' !== n) {
                    return (0, a.D)(function () {
                        if ('替换' === n) {
                            return (0, a.a8)(that._addImgData(s));
                        }
                        if ('删除' === n) {
                            that.setData(t({}, 'specList[' + s + '].galleryItem', {}));
                            that.addDebugLog('onChooseChange', s);
                        }
                    });
                }
                a.w.previewImage({
                    urls: r.map((t) => (0, a.k)(t, 'galleryItem.url')).filter((t) => t),
                    current: r[s].galleryItem.url
                });
            },
            function () {
                that.setData({
                    chooseMaskVisible: false
                });
            }
        );
    }),
    handleBatchSet() {
        this.setData({
            showBatchSetDialog: true,
            batchSkuInfoList: ((0, a.dB)(this.skuInfoList) || []).filter((t) => t.specList.length)
        });
    },
    _checkPrice(t, e) {
        if (void 0 === e) {
            e = true;
        }
        var { specList: i } = this;
        var r = t;
        var n = true;
        var c = '';
        var o = (0, s.a7)();
        i.findIndex((t) => {
            var { errMsg: e } = o.checkPrice(r, {
                skuList: [t]
            });
            c = e;
            return !!e;
        });
        if (!t.trim() && !e) {
            (0, a.h)({
                title: '请输入商品价格',
                duration: s.a8
            });
            n = false;
            return {
                priceInYuan: t.trim(),
                validPrice: n
            };
        }
        if (c) {
            this.$showToast({
                title: c,
                duration: s.a8
            });
        }
        var u = +t;
        if (u > d && !c) {
            u = d;
            (0, a.h)({
                title: '商品价格不得超过500000元',
                duration: s.a8
            });
            n = false;
        }
        return {
            priceInYuan: String(u),
            validPrice: n
        };
    },
    handleConfirmBatchSet(t) {
        var { specList: i, disableEditQuantityMsg: r, editConfig: n } = this;
        var { curBatchPrice: d, curBatchCostPrice: c, curBatchQuantity: o, curBatchUnLimit: u, curBatchImgUrl: p, skuPropertyList: l, selectSkuInfoList: h } = (0, a.g)(t);
        var g = (
            (0, s.q)({
                skuInfoList: h
            }) || []
        ).reduce((t, e) => ((t[(0, s.y)(e.specDetailList)] = true), t), {});
        var { priceInYuan: S, validPrice: L } = this._checkPrice(a.N.price(100 * d, 100) || 0, false);
        var f = this.validateCostPrice(c);
        var m = !r && n.canEditQuantity && (u || '' !== o);
        if (L && f) {
            i.forEach((t) => {
                var a = (0, s.y)(t.specDetailList);
                if (g[a]) {
                    if (n.canEditPrice && !t.scPriceLimitStatus) {
                        t.priceInYuan = S;
                    }
                    if (n.showCostPrice && n.canEditCostPrice) {
                        t.costPriceInYuan = (0, s.dz)(c);
                    }
                    if (m) {
                        var { totalQuantity: i, quantityType: d } = (0, s.u)(o);
                        r || (t.totalQuantity = i);
                        t.quantityType = d;
                    }
                    if (n.canEditImage && p.url) {
                        t.galleryItem = p;
                    }
                    var u = (t.skuPropertyList || []).reduce((t, e) => ((t[e.name] = e.values), t), {}) || {};
                    t.skuPropertyList = (l || []).map((t) =>
                        e(
                            e({}, t),
                            {},
                            {
                                values: t.values || u[t.name]
                            }
                        )
                    );
                }
            });
            this.setData({
                specList: i,
                showBatchSetDialog: false
            });
        }
    },
    handlePriceWrappedStandardBlur(t) {
        var { value: e, index: i } = (0, a.g)(t);
        var r = this.specList[i];
        var n = (0, s.a7)();
        var { errMsg: d, value: c } = n.checkPrice(e, {
            skuList: [r]
        });
        if (d) {
            this.$showToast({
                title: d
            });
        }
        t.detail.value = c;
        this.handleStandardBlur(t);
    },
    handleLimitToast() {
        this.$showToast({
            title: '该商品已设置控价，暂无法修改'
        });
    },
    handleSortSpec(t) {
        var { index: e } = (0, a.g)(t);
        var { skuInfoList: i, disableEditSpecMsg: s } = this;
        if (s) {
            this.$showToast({
                title: s
            });
        } else {
            this.curIndex = e;
            var { specList: r } = i[e] || {};
            var n = this.formatCateList(r);
            this.originList = (0, a.dB)(n);
            this.setData({
                sortSpecList: n,
                showSortPanel: true
            });
        }
    },
    formatCateList(t) {
        return t.map((t, a) =>
            e(
                e(
                    {
                        galleryItem: {}
                    },
                    t
                ),
                {},
                {
                    y: a * this.itemHeight
                }
            )
        );
    },
    handleDragStart(t) {
        var { index: e, name: i } = (0, a.g)(t);
        this.dragging ||
            this.setData({
                targetName: i,
                targetIndex: e,
                lastIndex: e,
                dragging: true
            });
    },
    handleTouchEnd() {
        if (this.dragging) {
            var t = this.formatCateList(this.sortSpecList);
            this.originList = t;
            this.setData({
                dragging: false,
                sortSpecList: (0, a.dB)(t)
            });
        }
    },
    handleChange(t) {
        var { y: i, source: s } = (0, a.g)(t);
        var { dragging: r, targetIndex: n, lastIndex: d, itemHeight: c } = this;
        if ('touch' === s && r) {
            var o = Math.floor((i + c / 2) / c);
            if (o !== d) {
                var u = (0, a.dB)(this.originList);
                if (o !== n) {
                    var p = u.splice(n, 1)[0];
                    u.splice(o, 0, p);
                }
                var l = this.formatCateList(u);
                this.setData(
                    e(
                        {
                            lastIndex: o
                        },
                        l.reduce(
                            (t, e, a) =>
                                a !== o
                                    ? ((t['sortSpecList[' + a + ']'] = e), t)
                                    : (Object.keys(e).forEach((i) => {
                                          ['y'].includes(i) || (t['sortSpecList[' + a + '].' + i] = e[i]);
                                      }),
                                      t),
                            {}
                        )
                    )
                );
            }
        }
    },
    closeSortPanel() {
        this.setData({
            showSortPanel: false
        });
    },
    handleSortSave() {
        var e = this.curIndex;
        var { sortSpecList: a } = this;
        var i = (a || []).map((t) => (delete t.y, t));
        this.setData(t(t({}, 'skuInfoList[' + e + '].specList', i), 'showSortPanel', false));
        this.caculateSpecList();
    },
    gotoAddSpec() {
        (0, a.O)({
            url: a.L.addSpecTemplete
        });
    },
    gotoSetSpecTutorial() {
        (0, a.O)({
            url: a.L.multipleSpecSetTutorial
        });
    },
    handleAttributeClick(t) {
        var { specList: e } = this;
        var { index: i } = (0, a.g)(t);
        var s = ((0, a.k)(e, i + '.skuPropertyList') || [] || []).reduce((t, e) => ((t[e.name] = e.values), t), {});
        this.setData({
            showAddSpecFeaturesPanel: true,
            curSkuPropMap: s,
            curSkuIndex: i
        });
    },
    handleAddSpecFeatures(e) {
        var { skuPropertyList: i } = (0, a.g)(e);
        var { curSkuIndex: s } = this;
        this.setData(t(t({}, 'specList[' + s + '].skuPropertyList', i), 'showAddSpecFeaturesPanel', false));
    },
    handleAddFixedSpecAttr(e) {
        var { selectList: i, parentName: s } = (0, a.g)(e);
        var { skuInfoList: r } = this;
        var n = r.findIndex((t) => t.parentName === s);
        var { specList: d = [] } = r[n] || {};
        var c = (d || []).reduce((t, e) => ((t[e.name] = e), t), {});
        var o = (i || []).map(
            (t) =>
                c[t] ||
                this._getEmptySubSpec({
                    name: t,
                    parentName: s
                })
        );
        this.setData(t(t({}, 'skuInfoList[' + n + '].specList', o), 'showAddFixedSpecPanel', false));
        this.caculateSpecList();
    }
});
</script>
<style>
.d-x {
    color: var(--theme-color-green, #07c160);
    flex-shrink: 0;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 46rpx;
    margin-left: 32rpx;
    text-align: right;
    white-space: nowrap;
}
.d-y {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: space-between;
    min-height: 96rpx;
    padding: 26rpx 32rpx;
}
.d-y.d-z {
    align-items: flex-start;
}
.d-y .baf {
    max-width: 518rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.d-y .bkx {
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    font-weight: 400;
}
.d-y .d-0 {
    line-height: 46rpx;
}
.d-y .left,
.dnj {
    align-items: center;
    display: flex;
}
.dnj {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    margin-right: 24rpx;
    margin-top: 24rpx;
    padding: 0 24rpx;
    position: relative;
}
.dnj .f9 {
    max-width: 554rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.d-2 {
    padding: 8rpx 32rpx 32rpx;
}
.d-2 .d-3 {
    display: flex;
    flex-wrap: wrap;
}
.d-2 .a1a {
    align-items: center;
    background-color: #fff;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 24rpx;
    height: 60rpx;
    justify-content: center;
    margin-top: 24rpx;
    width: 200rpx;
}
.d-2 .a1a::before {
    background: #fff;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c1c8.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 28rpx;
    margin-right: 2rpx;
    width: 28rpx;
}
.jr,
.jr .co6,
.jr .dph {
    align-items: center;
    display: flex;
}
.jr .co6,
.jr .dph {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.jr .co6 .d-5,
.jr .dph .d-5 {
    height: 34rpx;
    margin-right: 4rpx;
    width: 34rpx;
}
.jr .dph {
    margin-left: 24rpx;
}
.d-6 {
    background-color: #fff;
    border-radius: 8rpx;
    margin: 24rpx;
    overflow: hidden;
    position: relative;
}
.d-6.acx {
    margin: 0;
}
.d-7 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 30rpx;
    height: 94rpx;
    justify-content: space-between;
    padding: 32rpx;
}
.d-7 .t {
    flex-grow: 1;
    font-weight: 700;
    margin-right: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.d-7 .dx {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-shrink: 0;
    font-size: 28rpx;
}
.d-7 .dx text {
    margin-left: 8rpx;
}
.d-y + .d-7 .t {
    font-weight: 400;
}
.d-8 {
    font-size: 28rpx;
    line-height: 1;
    overflow: hidden;
    padding: 0 32rpx 7rpx;
}
.d-8 .d-9 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    padding-bottom: 8rpx;
    padding-top: 18rpx;
}
.d-8 .d-9 .d-_ {
    width: 186rpx;
}
.d-8 .d-9 .ll {
    color: #ff6722;
}
.d-8 .dju {
    align-items: flex-start;
    display: flex;
    margin-bottom: 16rpx;
}
.d-8 .dju .ds9 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 8rpx;
    display: flex;
    height: 68rpx;
}
.d-8 .dju .ds9.dnd {
    background-color: rgba(250, 81, 81, 0.1);
}
.d-8 .dju .d-_ {
    align-items: center;
    border: none;
    display: flex;
    height: auto;
    min-height: 68rpx;
    white-space: normal;
    word-break: break-all;
}
.d-8 .dju .d-- {
    color: #151516;
    font-size: 28rpx;
    line-height: 42rpx;
    margin-bottom: 9rpx;
    word-break: break-all;
}
.d-8 .dju .eaa {
    padding-left: 12rpx;
}
.d-8 .dju .eaa.ab {
    background-color: rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
}
.d-8 .dju .c__ {
    flex: 1;
    width: 100%;
}
.d-8 .dju .eab {
    display: flex;
    margin-top: 16rpx;
}
.d-8 .dju .d-- + .eab {
    margin-top: 0;
}
.d-8 .dju .dq3 {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.d-8 .dju .ll {
    color: #ff6722;
    margin: 0 4rpx;
}
.d-8 .dju .eac {
    flex: 1;
}
.d-8 .ead {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    font-size: 26rpx;
    height: 74rpx;
    justify-content: space-between;
    line-height: 1;
    margin-top: 16rpx;
    padding: 0 16rpx;
    width: 100%;
}
.d-8 .ead .eae {
    color: #151516;
}
.d-8 .ead .eae text {
    color: #ff6722;
}
.d-8 .ead .eaf {
    align-items: center;
    display: flex;
}
.d-8 .ead .eag {
    color: #ff6722;
}
.d-8 .ead .eah {
    color: #58595b;
}
.d-8 .ead .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ebf0ca.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.d-8 .d-_ {
    flex-shrink: 0;
    font-size: 28rpx;
    line-height: 40rpx;
    width: 186rpx;
}
.d-8 .ds9 {
    flex-shrink: 0;
    margin-left: 24rpx;
}
.d-8 .ds9:first-child {
    margin-left: 0;
}
.d-8 .ds9 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.d-8 .eaa,
.d-8 .eai {
    flex: 1;
}
.d-8 .eaj {
    position: relative;
}
.d-8 .eal {
    overflow: visible;
    width: 68rpx;
}
.d-8 .eam {
    margin-left: 24rpx;
}
.d-8 .ean {
    border-radius: 6rpx;
    height: 68rpx;
    width: 68rpx;
}
.d-8 .eao {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/237c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 24rpx 24rpx;
    width: 68rpx;
}
.eap {
    padding-bottom: 138rpx;
}
.eap .eaq {
    background-color: #fff;
}
.eap .eaq .ear {
    background-color: initial;
    flex-wrap: nowrap;
    margin-right: 0;
    padding: 0;
}
.eap .eaq .eas {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    margin-left: 32rpx;
}
.eap .eaq .eas:after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ceab.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 20rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.eap .eaq .eas.eat:after {
    transform: rotate(180deg);
}
.eap .d71 {
    align-items: center;
    background-color: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    justify-content: center;
    margin: 24rpx;
}
.eap .d71 .aar {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8cb8.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin: 0 12rpx 0 16rpx;
    width: 26rpx;
}
.eap .d71 .d72 {
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    height: 34rpx;
    line-height: 34rpx;
    margin-left: 4rpx;
}
.eap .ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 99;
}
.eap .ha .daw {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 702rpx;
}
.eav,
.eav .eaw {
    align-items: center;
    display: flex;
}
.eav .eaw {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
}
.eav .eaw .eax {
    height: 32rpx;
    width: 32rpx;
}
.eay {
    background: #fff;
}
.eaz {
    max-height: 60vh;
    min-height: 40vh;
}
.dud,
.eaz {
    width: 100%;
}
.category-item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: space-between;
    line-height: 40rpx;
    width: 100%;
}
.category-item:last-child {
    border-bottom: none;
}
.category-item.p0 {
    box-shadow: 0 4rpx 12rpx 0#f4f4f4;
    z-index: 2;
}
.category-item .cate-name {
    max-width: 576rpx;
    overflow: hidden;
    padding-left: 32rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.category-item .dlh {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
}
.category-item .cpe {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/613a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.pg {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 24rpx;
}
.pg,
.pg .by1 {
    align-items: center;
    display: flex;
}
.pg .by1 {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 340rpx;
}
.pg .by1.x4 {
    background: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
}
.v1 {
    align-items: center;
    background: #fff9e4;
    display: flex;
    justify-content: space-between;
    padding: 18rpx 24rpx;
}
.v1 .dd {
    color: #ff6722;
}
.v1 .dd,
.v1 .ea0 {
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 34rpx;
}
.v1 .ea0 {
    color: #9c9c9c;
    text-align: right;
}
</style>
