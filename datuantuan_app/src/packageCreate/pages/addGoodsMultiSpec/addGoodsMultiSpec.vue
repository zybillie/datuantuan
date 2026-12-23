<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="price-input" v-if="false">
            <input
                focus
                @blur="modifyPrice"
                @input="changePrice"
                :class="'ans __' + 'supply-price'"
                :data-index="index"
                :data-key="'Price'"
                :placeholder="'请输入' + priceEditMap[key].lab"
                placeholderClass="c"
                type="digit"
                :value="item[priceEditMap[key].itemKey]"
                v-if="priceEditMap[key].editingIndex === index"
            />
            <v
                @tap.native="priceTaped($event, { index, key: 'Price' })"
                :class="'ans dtc __' + 'supply-price'"
                :data-index="index"
                :data-key="'Price'"
                v-else-if="item[priceEditMap[key].itemKey] === undefine || item[priceEditMap[key].itemKey] === ''"
            >
                请输入{{ priceEditMap[key].lab }}
            </v>
            <v @tap.native="priceTaped($event, { index, key: 'Price' })" :class="'ans __' + 'supply-price'" :data-index="index" :data-key="'Price'" v-else>
                {{ item[priceEditMap[key].itemKey] }}
            </v>
            <text class="dtd" v-if="editConfig['canEdit' + 'Price'] && !priceEditMap[key].optional">(必填)</text>
            <v class="an2" v-if="'Price' === 'GroupPrice' && item.discountGroupPrice !== null">优惠¥{{ item.discountGroupPrice }}</v>
        </block>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <v class="ds0">
                <v class="ds1" v-if="isSupplyChain">
                    <v class="ds2">
                        <v class="dl">团购价设置为进货价的</v>
                        <v class="ds3">
                            <input @blur="handlePremiunBlur" class="ds4" type="digit" :value="supplyChainPremiun" />
                            %
                        </v>
                    </v>
                    <v class="m2">进货价=市场价x最小折扣力度</v>
                    <v class="ds5">如需自定义价格，可在下方团购价设置</v>
                </v>
                <v class="ds6" v-if="editConfig.showBatSetPrice">
                    <v class="dl">所有规格统一价格</v>
                    <v class="biw">
                        <text>{{ isSamePrice ? '已开启' : '已关闭' }}</text>
                        <switch @change="setGoodsPrice" :checked="isSamePrice" color="#07C160" data-key="Price" style="scale: 0.88"></switch>
                    </v>
                </v>
                <v class="ds6" v-if="editConfig.showQuantity && editConfig.canEditQuantity">
                    <v class="dl">所有规格统一库存</v>
                    <v class="biw">
                        <text>{{ isSameQuantity ? '已开启' : '已关闭' }}</text>
                        <switch @change="toggleSetSameQuantity" :checked="isSameQuantity" color="#07C160" style="scale: 0.88"></switch>
                    </v>
                </v>
                <v class="ds6" v-if="editConfig.showCostPrice && editConfig.canEditCostPrice">
                    <v class="dl">所有规格统一供货价</v>
                    <v class="biw">
                        <text>{{ isSameCostPrice ? '已开启' : '已关闭' }}</text>
                        <switch @change="setGoodsPrice" :checked="isSameCostPrice" color="#07C160" data-key="CostPrice" style="scale: 0.88"></switch>
                    </v>
                </v>
                <v class="ds6" v-if="editConfig.showLimitMinPrice">
                    <v class="dl">所有规格统一最低团购价</v>
                    <v class="biw">
                        <text>{{ isSameLimitMinPrice ? '已开启' : '已关闭' }}</text>
                        <switch @change="setGoodsPrice" :checked="isSameLimitMinPrice" color="#07C160" data-key="LimitMinPrice" style="scale: 0.88"></switch>
                    </v>
                </v>
                <v class="ds6" v-if="editConfig.showGroupPrice && editConfig.canEditGroupPrice">
                    <v class="dl">所有规格统一拼团价格</v>
                    <v class="biw">
                        <text>{{ isSameGroupPrice ? '已开启' : '已关闭' }}</text>
                        <switch @change="setGoodsPrice" :checked="isSameGroupPrice" color="#07C160" data-key="GroupPrice" style="scale: 0.88"></switch>
                    </v>
                </v>
                <v :class="'ds7 ' + (isSupplyChain ? 'dth' : '')">
                    <v class="ds8" v-for="(item, index) in specList" :key="index">
                        <v class="yw">规格{{ index + 1 }}/{{ specList.length }}</v>

                        <v class="ds9 ds_" v-for="(specInfo, index1) in item.specDetailList" :key="index1">
                            <text class="bfw ds-" v-if="specInfo.parentName && specInfo.parentName !== '默认规格'">{{ specInfo.parentName }}</text>

                            <v class="gn">{{ specInfo.name }}</v>
                        </v>

                        <block v-if="editConfig.showPrice">
                            <v class="ds9" v-if="isSupplyChain">
                                <text class="bfw">团购价(¥)</text>
                                <v class="item">
                                    <!-- parse <template is="price-input" :data="{key:'Price',index:index,item:item,priceEditMap:priceEditMap,inputclass:'supply-price'}"></template> -->
                                    <block name="price-input">
                                        <input
                                            focus
                                            @blur="modifyPrice"
                                            @input="changePrice"
                                            :class="'ans __' + 'supply-price'"
                                            :data-index="index"
                                            :data-key="'Price'"
                                            :placeholder="'请输入' + priceEditMap[key].lab"
                                            placeholderClass="c"
                                            type="digit"
                                            :value="item[priceEditMap[key].itemKey]"
                                            v-if="priceEditMap[key].editingIndex === index"
                                        />
                                        <v
                                            @tap.native="priceTaped($event, { index, key: 'Price' })"
                                            :class="'ans dtc __' + 'supply-price'"
                                            :data-index="index"
                                            :data-key="'Price'"
                                            v-else-if="item[priceEditMap[key].itemKey] === undefine || item[priceEditMap[key].itemKey] === ''"
                                        >
                                            请输入{{ priceEditMap[key].lab }}
                                        </v>
                                        <v
                                            @tap.native="priceTaped($event, { index, key: 'Price' })"
                                            :class="'ans __' + 'supply-price'"
                                            :data-index="index"
                                            :data-key="'Price'"
                                            v-else
                                        >
                                            {{ item[priceEditMap[key].itemKey] }}
                                        </v>
                                        <text class="dtd" v-if="editConfig['canEdit' + 'Price'] && !priceEditMap[key].optional">(必填)</text>
                                        <v class="an2" v-if="'Price' === 'GroupPrice' && item.discountGroupPrice !== null">优惠¥{{ item.discountGroupPrice }}</v>
                                    </block>
                                    <v class="a06">进货价：¥{{ item.costPriceHighYuan }}</v>
                                </v>
                            </v>
                            <v class="ds9" v-else>
                                <text class="bfw">价格</text>
                                <v class="item">
                                    <!-- parse <template is="price-input" :data="{key:'Price',index:index,item:item,priceEditMap:priceEditMap,editConfig:editConfig}"></template> -->
                                    <block name="price-input" v-if="false">
                                        <input
                                            focus
                                            @blur="modifyPrice"
                                            @input="changePrice"
                                            :class="'ans __' + 'supply-price'"
                                            :data-index="index"
                                            :data-key="'Price'"
                                            :placeholder="'请输入' + priceEditMap[key].lab"
                                            placeholderClass="c"
                                            type="digit"
                                            :value="item[priceEditMap[key].itemKey]"
                                            v-if="priceEditMap[key].editingIndex === index"
                                        />
                                        <v
                                            @tap.native="priceTaped($event, { index, key: 'Price' })"
                                            :class="'ans dtc __' + 'supply-price'"
                                            :data-index="index"
                                            :data-key="'Price'"
                                            v-else-if="item[priceEditMap[key].itemKey] === undefine || item[priceEditMap[key].itemKey] === ''"
                                        >
                                            请输入{{ priceEditMap[key].lab }}
                                        </v>
                                        <v
                                            @tap.native="priceTaped($event, { index, key: 'Price' })"
                                            :class="'ans __' + 'supply-price'"
                                            :data-index="index"
                                            :data-key="'Price'"
                                            v-else
                                        >
                                            {{ item[priceEditMap[key].itemKey] }}
                                        </v>
                                        <text class="dtd" v-if="editConfig['canEdit' + 'Price'] && !priceEditMap[key].optional">(必填)</text>
                                        <v class="an2" v-if="'Price' === 'GroupPrice' && item.discountGroupPrice !== null">优惠¥{{ item.discountGroupPrice }}</v>
                                    </block>
                                </v>
                            </v>
                        </block>

                        <v class="ds9" v-if="editConfig.showCostPrice">
                            <text class="bfw">供货价</text>
                            <v class="item">
                                <!-- parse <template is="price-input" :data="{key:'CostPrice',index:index,item:item,priceEditMap:priceEditMap,editConfig:editConfig}"></template> -->
                                <block name="price-input" v-if="false">
                                    <input
                                        focus
                                        @blur="modifyPrice"
                                        @input="changePrice"
                                        :class="'ans __' + 'supply-price'"
                                        :data-index="index"
                                        :data-key="'Price'"
                                        :placeholder="'请输入' + priceEditMap[key].lab"
                                        placeholderClass="c"
                                        type="digit"
                                        :value="item[priceEditMap[key].itemKey]"
                                        v-if="priceEditMap[key].editingIndex === index"
                                    />
                                    <v
                                        @tap.native="priceTaped($event, { index, key: 'Price' })"
                                        :class="'ans dtc __' + 'supply-price'"
                                        :data-index="index"
                                        :data-key="'Price'"
                                        v-else-if="item[priceEditMap[key].itemKey] === undefine || item[priceEditMap[key].itemKey] === ''"
                                    >
                                        请输入{{ priceEditMap[key].lab }}
                                    </v>
                                    <v @tap.native="priceTaped($event, { index, key: 'Price' })" :class="'ans __' + 'supply-price'" :data-index="index" :data-key="'Price'" v-else>
                                        {{ item[priceEditMap[key].itemKey] }}
                                    </v>
                                    <text class="dtd" v-if="editConfig['canEdit' + 'Price'] && !priceEditMap[key].optional">(必填)</text>
                                    <v class="an2" v-if="'Price' === 'GroupPrice' && item.discountGroupPrice !== null">优惠¥{{ item.discountGroupPrice }}</v>
                                </block>
                            </v>
                        </v>

                        <v class="ds9" v-if="editConfig.showLimitMinPrice">
                            <text class="bfw">最低团购价</text>
                            <v class="item">
                                <!-- parse <template is="price-input" :data="{key:'LimitMinPrice',index:index,item:item,priceEditMap:priceEditMap,editConfig:editConfig}"></template> -->
                                <block name="price-input" v-if="false">
                                    <input
                                        focus
                                        @blur="modifyPrice"
                                        @input="changePrice"
                                        :class="'ans __' + 'supply-price'"
                                        :data-index="index"
                                        :data-key="'Price'"
                                        :placeholder="'请输入' + priceEditMap[key].lab"
                                        placeholderClass="c"
                                        type="digit"
                                        :value="item[priceEditMap[key].itemKey]"
                                        v-if="priceEditMap[key].editingIndex === index"
                                    />
                                    <v
                                        @tap.native="priceTaped($event, { index, key: 'Price' })"
                                        :class="'ans dtc __' + 'supply-price'"
                                        :data-index="index"
                                        :data-key="'Price'"
                                        v-else-if="item[priceEditMap[key].itemKey] === undefine || item[priceEditMap[key].itemKey] === ''"
                                    >
                                        请输入{{ priceEditMap[key].lab }}
                                    </v>
                                    <v @tap.native="priceTaped($event, { index, key: 'Price' })" :class="'ans __' + 'supply-price'" :data-index="index" :data-key="'Price'" v-else>
                                        {{ item[priceEditMap[key].itemKey] }}
                                    </v>
                                    <text class="dtd" v-if="editConfig['canEdit' + 'Price'] && !priceEditMap[key].optional">(必填)</text>
                                    <v class="an2" v-if="'Price' === 'GroupPrice' && item.discountGroupPrice !== null">优惠¥{{ item.discountGroupPrice }}</v>
                                </block>
                            </v>
                        </v>

                        <v class="ds9" v-if="editConfig.showGroupPrice">
                            <text class="bfw">拼团价格</text>
                            <v class="item">
                                <!-- parse <template is="price-input" :data="{key:'GroupPrice',index:index,item:item,priceEditMap:priceEditMap,editConfig:editConfig}"></template> -->
                                <block name="price-input" v-if="false">
                                    <input
                                        focus
                                        @blur="modifyPrice"
                                        @input="changePrice"
                                        :class="'ans __' + 'supply-price'"
                                        :data-index="index"
                                        :data-key="'Price'"
                                        :placeholder="'请输入' + priceEditMap[key].lab"
                                        placeholderClass="c"
                                        type="digit"
                                        :value="item[priceEditMap[key].itemKey]"
                                        v-if="priceEditMap[key].editingIndex === index"
                                    />
                                    <v
                                        @tap.native="priceTaped($event, { index, key: 'Price' })"
                                        :class="'ans dtc __' + 'supply-price'"
                                        :data-index="index"
                                        :data-key="'Price'"
                                        v-else-if="item[priceEditMap[key].itemKey] === undefine || item[priceEditMap[key].itemKey] === ''"
                                    >
                                        请输入{{ priceEditMap[key].lab }}
                                    </v>
                                    <v @tap.native="priceTaped($event, { index, key: 'Price' })" :class="'ans __' + 'supply-price'" :data-index="index" :data-key="'Price'" v-else>
                                        {{ item[priceEditMap[key].itemKey] }}
                                    </v>
                                    <text class="dtd" v-if="editConfig['canEdit' + 'Price'] && !priceEditMap[key].optional">(必填)</text>
                                    <v class="an2" v-if="'Price' === 'GroupPrice' && item.discountGroupPrice !== null">优惠¥{{ item.discountGroupPrice }}</v>
                                </block>
                            </v>
                        </v>

                        <v class="ds9 dta" v-if="editConfig.showQuantity">
                            <text class="bfw">库存</text>
                            <v class="dtb">
                                <input
                                    focus
                                    @blur="onQuantityBlur"
                                    @input="changeQuanity"
                                    class="ans"
                                    :data-index="index"
                                    :data-quantity-value="item.totalQuantity"
                                    placeholder="不限"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.quantityType === 1 ? '' : item.totalQuantity"
                                    v-if="editingQuantityIndex === index"
                                />
                                <v
                                    @tap.native="quantityTaped($event, { index })"
                                    class="ans dtc"
                                    :data-index="index"
                                    v-else-if="item.totalQuantity === null || item.totalQuantity >= UNLIMITED_GOODS_QUANTITY || item.quantityType === 1"
                                >
                                    不限
                                </v>
                                <v @tap.native="quantityTaped($event, { index })" class="ans" :data-index="index" v-else>{{ item.totalQuantity }}</v>
                                <v class="doq" v-if="item.soldQuantity || item.reserveQuantity || item.goodsActivityType === 1">
                                    (已团
                                    <text class="ll">{{ item.soldQuantity || 0 }}件</text>
                                    ，
                                    <text v-if="item.reserveQuantity > 0">
                                        支付中
                                        <text class="ll">{{ item.reserveQuantity || 0 }}件</text>
                                        ，
                                    </text>
                                    可售卖数量
                                    <text class="ll">
                                        <text v-if="item.quantityType === 1">不限</text>
                                        <text v-else>{{ item.totalQuantity - item.soldQuantity - item.reserveQuantity }}件</text>
                                    </text>
                                    )
                                </v>
                            </v>
                        </v>

                        <v class="ds9 dta" v-if="editConfig.showLimitQuantity">
                            <text class="bfw">本团可售</text>
                            <v class="dtb">
                                <input
                                    focus
                                    @blur="onLimitQuantityBlur"
                                    @input="changeLimitQuanity"
                                    class="ans"
                                    :data-index="index"
                                    placeholder="不限"
                                    placeholderClass="c"
                                    :value="item.skuLimitQuantity.quantityType === 1 ? '' : item.skuLimitQuantity.limitQuantity"
                                    v-if="editingLimitQuantityIndex === index"
                                />
                                <v @tap.native="limitQuantityTaped($event, { index })" class="ans dtc" :data-index="index" v-else-if="item.skuLimitQuantity.quantityType === 1">
                                    不限
                                </v>
                                <v @tap.native="limitQuantityTaped($event, { index })" class="ans" :data-index="index" v-else>{{ item.skuLimitQuantity.limitQuantity }}</v>
                                <v class="doq" v-if="item.skuLimitQuantity.soldQuantity || item.skuLimitQuantity.reserveQuantity || item.goodsActivityType === 1">
                                    (已团
                                    <text class="ll">{{ item.skuLimitQuantity.soldQuantity || 0 }}件</text>
                                    ，
                                    <block v-if="item.skuLimitQuantity.reserveQuantity > 0">
                                        支付中
                                        <text class="ll">{{ item.skuLimitQuantity.reserveQuantity || 0 }}件</text>
                                        ，
                                    </block>
                                    可售卖数量
                                    <text class="ll">
                                        <block v-if="item.skuLimitQuantity.quantityType === 1">不限</block>
                                        <block v-else>
                                            {{ item.skuLimitQuantity.limitQuantity - item.skuLimitQuantity.soldQuantity - item.skuLimitQuantity.reserveQuantity }}件
                                        </block>
                                    </text>
                                    )
                                </v>
                            </v>
                        </v>

                        <v class="ds9 d9o" v-if="item.externalSkuId">
                            <text class="bfw">商品编码</text>
                            <v class="item">
                                <text class="dsc">{{ item.externalSkuId }}</text>
                            </v>
                        </v>

                        <v class="ds9 dte" v-if="editConfig.showImage && (item.galleryItem.url || editConfig.canEditImage)">
                            <text class="bfw">规格图片</text>
                            <v class="dtf">
                                <v class="aed" v-if="item.galleryItem.url">
                                    <a @tap.native="previewGalleries($event, { index })" :data-index="index" :src="item.galleryItem.url" vClass="dtg"></a>
                                    <block v-if="editConfig.canEditImage">
                                        <v @tap.native="deleteGallery($event, { index })" class="bq" :data-index="index"></v>
                                        <v @tap.native="changeImgData($event, { index })" class="aep" :data-index="index" v-if="item.galleryItem.showChangeHint">建议点击替换</v>
                                    </block>
                                </v>
                                <v @tap.native="addImgData($event, { index })" class="aei" :data-index="index" v-else>
                                    <v class="u3"></v>
                                    <v>添加图片</v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="ha">
                    <v @tap.native="goBack" class="dtj czb">返回上一步</v>
                    <v @tap.native="checkBeforeSubmit" class="dtj c32">完成</v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var i = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../$/a5');
var s = require('../../c');
(0, a.p)({
    pageProperties: s.a1,
    data: {
        UNLIMITED_GOODS_QUANTITY: s.U,
        isSameQuantity: false,
        isSameLimitMinPrice: false,
        specList: [],
        editingPriceIndex: -1,
        editingCostPriceIndex: -1,
        editingQuantityIndex: -1,
        isSupplyChain: false,
        isCustomDistriHelper: false,
        editConfig: {
            canEditPrice: true,
            showPrice: true,
            canEditQuantity: true,
            showQuantity: true,
            canEditImage: true,
            showImage: true,
            showBatSetPrice: true,
            showBatSetQuantity: true,
            canEditCostPrice: true,
            showCostPrice: false,
            canEditLimitMinPrice: true,
            showLimitMinPrice: false,
            canEditLimitQuantity: true,
            showLimitQuantity: false,
            canEditGroupPrice: true,
            showGroupPrice: false
        },
        priceEditMap: {
            Price: {
                lab: '价格',
                itemKey: 'priceInYuan',
                editingIndex: -1
            },
            CostPrice: {
                lab: '供货价',
                itemKey: 'commissionCostPriceYuan',
                editingIndex: -1
            },
            LimitMinPrice: {
                lab: '最低团购价',
                itemKey: 'commissionLimitMinPriceYuan',
                editingIndex: -1,
                optional: true
            },
            GroupPrice: {
                lab: '拼团价格',
                itemKey: 'groupPrice',
                editingIndex: -1
            }
        },
        title: '多规格详细设置',
        useSupplyChainPremiun: true,
        supplyChainPremiun: s.a2,
        minSupplyChainPremiun: 20,
        maxSupplyChainPremiun: s.a3
    },
    onLoad: (0, e._)(function () {
        var that = this;
        e.J.listen(123, (t) => {
            var {
                specIdsMapSku: e,
                skuInfoList: a,
                editConfig: n,
                isFrom: r = false,
                isSupplyChain: u = false,
                useSupplyChainPremiun: p = true,
                supplyChainPremiun: c = s.a2,
                maxSupplyChainPremiun: d = s.a3,
                isCustomDistriHelper: o = false
            } = t;
            that.init({
                isSupplyChain: u,
                skuInfoList: a,
                editConfig: n,
                specIdsMapSku: e,
                useSupplyChainPremiun: p,
                supplyChainPremiun: c,
                isFrom: r,
                maxSupplyChainPremiun: d,
                isCustomDistriHelper: o
            });
        });
        e.J.cancel(123);
        if (that.cancelAddGoodsSepcInfoV2) {
            that.cancelAddGoodsSepcInfoV2();
        }
        that.cancelAddGoodsSepcInfoV2 = e.J.listenOnce(124, (t) => {
            var {
                skuList: e,
                maxSupplyChainPremiun: a,
                editConfig: n,
                isFrom: r,
                isCustomDistriHelper: u = false,
                isSupplyChain: p,
                useSupplyChainPremiun: c,
                supplyChainPremiun: d
            } = t;
            var { skuInfoList: o, specIdsMapSku: l } = (0, s.D)(e);
            that.init({
                skuInfoList: o,
                editConfig: n,
                specIdsMapSku: l,
                useSupplyChainPremiun: c,
                supplyChainPremiun: d,
                isFrom: r,
                maxSupplyChainPremiun: a,
                isCustomDistriHelper: u,
                isSupplyChain: p
            });
        });
        e.J.cancelEvent(124);
        return (0, e.f)();
    }),
    onUnload() {
        e.J.cancel(123);
        if (this.cancelAddGoodsSepcInfoV2) {
            this.cancelAddGoodsSepcInfoV2();
        }
        e.J.cancelEvent(124);
    },
    init(i) {
        var {
            specIdsMapSku: e,
            skuInfoList: a,
            isFrom: n = false,
            editConfig: r,
            isSupplyChain: u = false,
            useSupplyChainPremiun: p = true,
            supplyChainPremiun: c = s.a2,
            maxSupplyChainPremiun: d = s.a3,
            isCustomDistriHelper: o = false
        } = i;
        if (u) {
            this.setData({
                isSupplyChain: u,
                title: '多规格价格设置',
                maxSupplyChainPremiun: d,
                useSupplyChainPremiun: p,
                supplyChainPremiun: p ? c : ''
            });
        }
        var l = (0, s.q)({
            skuInfoList: a,
            isSupplyChain: u,
            specIdsMapSku: e
        });
        this.setData({
            specList: l,
            skuInfoList: a,
            isSameQuantity: false,
            isFrom: n,
            editConfig: t(t({}, this.editConfig), r),
            isCustomDistriHelper: o
        });
    },
    priceTaped(t) {
        var { editConfig: a } = this;
        var { key: s, index: n } = (0, e.g)(t);
        if (a['canEdit' + s]) {
            this.setData(i({}, 'priceEditMap.' + s + '.editingIndex', n));
        }
    },
    changePrice(a) {
        var { index: n, key: r, value: u } = (0, e.g)(a);
        var { isSupplyChain: p, useSupplyChainPremiun: c, priceEditMap: d } = this;
        var o = 'isSame' + r;
        var l = this[o];
        var m = {};
        if ('Price' === r && p && c) {
            m.useSupplyChainPremiun = false;
        }
        if (l) {
            var h = (this.specList || []).map((e) => {
                var a = t(t({}, e), {}, i({}, d[r].itemKey, u));
                ('Price' !== r && 'GroupPrice' !== r) || (a.discountGroupPrice = (0, s.a4)(a.priceInYuan, a.groupPrice));
                return a;
            });
            this.setData(
                t(
                    t({}, m),
                    {},
                    {
                        specList: h
                    }
                )
            );
        } else {
            var y = this.specList[n];
            y[d[r].itemKey] = u;
            this.setData(t(t({}, m), {}, i(i({}, 'specList[' + n + '].' + d[r].itemKey, u), 'specList[' + n + '].discountGroupPrice', (0, s.a4)(y.priceInYuan, y.groupPrice))));
        }
    },
    handlePremiunBlur(i, t) {
        var { value: a } = (0, e.g)(i);
        this.setPremiun(a, t);
    },
    setPremiun(i, a) {
        var { noSetData: s = false } = void 0 === a ? {} : a;
        var { maxSupplyChainPremiun: n, specList: r, useSupplyChainPremiun: u, supplyChainPremiun: p } = this;
        if (u || i + '' != p + '') {
            var c = parseFloat(Math.min(Math.max(20, i), n).toFixed(1));
            var d = r.reduce((i, t, a) => ((i['specList[' + a + '].priceInYuan'] = e.N.price((t.costPriceHigh * c) / 100, 100)), i), {});
            u || (d.useSupplyChainPremiun = true);
            s
                ? (Object.assign(this, {
                      supplyChainPremiun: c
                  }),
                  this.setData(d))
                : this.setData(
                      t(
                          t({}, d),
                          {},
                          {
                              supplyChainPremiun: c
                          }
                      )
                  );
        }
    },
    quantityTaped(i) {
        var {
            editConfig: { canEditQuantity: t }
        } = this;
        if (t) {
            var a = (0, e.g)(i, 'index');
            this.setData({
                editingQuantityIndex: a
            });
        }
    },
    limitQuantityTaped(i) {
        var t = (0, e.g)(i, 'index');
        this.setData({
            editingLimitQuantityIndex: t
        });
    },
    changeLimitQuanity: (0, e.bV)(function (i) {
        this.onLimitQuantityBlur(i);
    }, 300),
    onLimitQuantityBlur(a) {
        var { isSameQuantity: s, specList: n } = this;
        var { value: r, index: u } = (0, e.g)(a);
        var p = '' === r ? 1 : 0;
        var c = 1 === p ? -1 : +r;
        s
            ? this.setData({
                  specList: (n || []).map((i) =>
                      t(
                          t({}, i),
                          {},
                          {
                              skuLimitQuantity: t(
                                  t({}, i.skuLimitQuantity),
                                  {},
                                  {
                                      limitQuantity: c,
                                      quantityType: p
                                  }
                              )
                          }
                      )
                  )
              })
            : this.setData(i(i({}, 'specList[' + u + '].skuLimitQuantity.limitQuantity', c), 'specList[' + u + '].skuLimitQuantity.quantityType', p));
    },
    changeQuanity(a) {
        var n = (0, e.g)(a, 'index');
        var { isSameQuantity: r, specList: u } = this;
        var { totalQuantity: p, quantityType: c } = (0, s.u)(a.detail.value);
        r
            ? this.setData({
                  specList: (u || []).map((i) =>
                      t(
                          t({}, i),
                          {},
                          {
                              totalQuantity: p,
                              quantityType: c
                          }
                      )
                  )
              })
            : this.setData(i(i({}, 'specList[' + n + '].totalQuantity', p), 'specList[' + n + '].quantityType', c));
    },
    previewGalleries(i) {
        var { index: t } = i.currentTarget.dataset;
        var a = this.specList;
        var { galleryItem: s } = a[t] || {};
        if (s.showChangeHint) {
            return this.changeImgData(i);
        }
        e.w.previewImage({
            current: s.url,
            urls: [s.url] || []
        });
    },
    changeImgData: (0, e._)(function (t) {
        var that = this;
        var { index: s } = t.currentTarget.dataset;
        var n = that.specList[s] || {};
        return (0, e.f)(
            (0, e.bH)(1, {
                area: 1048576,
                anti: true
            }),
            function (t) {
                t = t || [];
                that.setData(i({}, 'specList[' + s + '].galleryItem', t[0] || n));
            }
        );
    }),
    addImgData: (0, e._)(function (t) {
        var that = this;
        var { index: s } = t.currentTarget.dataset;
        return (0, e.f)(
            (0, e.bH)(1, {
                area: 1048576,
                anti: true
            }),
            function (t) {
                t = t || [];
                that.setData(i({}, 'specList[' + s + '].galleryItem', t[0] || {}));
            }
        );
    }),
    deleteGallery(t) {
        var { index: e } = t.currentTarget.dataset;
        this.setData(i({}, 'specList[' + e + '].galleryItem', {}));
    },
    validateSpecs() {
        var i;
        var { specList: t = [], editConfig: a, priceEditMap: n } = this;
        var r = function () {
            var i = t[u] || {};
            var { priceInYuan: r, totalQuantity: p = 0, soldQuantity: c = 0, reserveQuantity: d = 0, quantityType: o = 1, commissionCostPriceYuan: l } = i;
            var m = new e.bN({
                errorPrefix: '规格' + (parseInt(u) + 1)
            });
            Object.keys(n).forEach((t) => {
                var e = i[n[t].itemKey];
                if (a['show' + t]) {
                    if (n[t].optional && !e) {
                        return;
                    }
                    m.add('shouldBePrice', e, n[t].lab + '输入不正确');
                    if ('Price' === t) m.add('maxValue', e, 500000, '价格过高');
                    else if ('LimitMinPrice' === t) {
                        (0, s.a5)(m, e, l);
                    } else {
                        var u = 'GroupPrice' === t ? 'lessThan' : 'maxValue';
                        var p = 'lessThan' === u ? '必须低于' : '不得高于';
                        m.add(u, e, +r, '' + n[t].lab + p + '商品价格');
                    }
                }
            });
            var h = parseInt(p || 0, 10) - parseInt(c || 0, 10) - parseInt(d || 0, 10);
            if (a.showQuantity) {
                m.add('onlyNumber', p, '库存输入不正确');
                if (1 !== o) {
                    m.add('minValue', h, 0, '剩余库存不能小于0');
                }
            }
            var y = m.validate();
            if (y) {
                return {
                    v:
                        ((0, e.h)({
                            title: y,
                            icon: 'none'
                        }),
                        false)
                };
            }
        };
        for (var u in t) {
            if ((i = r())) {
                return i.v;
            }
        }
        return true;
    },
    checkBeforeSubmit: (0, e.bV)(function () {
        if (this.validateSpecs()) {
            (0, s.a6)({
                specList: this.specList,
                callback: () => {
                    this.submit();
                }
            });
        }
    }),
    modifyPrice(i) {
        var a;
        var n;
        var { value: r, index: u, key: p } = (0, e.g)(i);
        var { specList: c } = this;
        var d = c[u];
        var o = (0, s.a7)();
        if ('Price' === p) {
            var { errMsg: l, value: m } = o.checkPrice(r, {
                skuList: [d]
            });
            if (l) {
                this.$showToast({
                    title: l,
                    duration: s.a8
                });
            }
            return void this.changePrice({
                detail: t(
                    t({}, i.detail),
                    {},
                    {
                        value: m,
                        key: p,
                        index: u
                    }
                )
            });
        }
        if ('CostPrice' === p) {
            var { errMsg: h, value: y } = o.checkCostPrice(r, {
                skuList: [d]
            });
            a = h;
            this.changePrice({
                detail: t(
                    t({}, i.detail),
                    {},
                    {
                        value: y,
                        key: p,
                        index: u
                    }
                )
            });
        } else if ('LimitMinPrice' === p) {
            var { errMsg: P } = o.checkCommissionLimitMinPrice(r, {
                skuList: [d]
            });
            n = P;
        }
        var C = new e.bN();
        if ('LimitMinPrice' !== p) {
            C.add('required', r, '请输入价格');
        }
        if (r) {
            C.add('shouldBePrice', r, '价格输入不正确');
        }
        var g = C.validate() || a || n;
        if (g) {
            (0, e.h)({
                title: g,
                icon: 'none'
            });
        }
    },
    submit() {
        var { specList: i = [], supplyChainPremiun: t, useSupplyChainPremiun: a } = this;
        var n = (0, s.v)(i);
        e.J.triggerOnce(141, {
            skuList: (0, s.F)((0, s.a9)(n)),
            useSupplyChainPremiun: a,
            supplyChainPremiun: t
        });
        this.isFrom
            ? (0, e.dy)()
            : (0, e.dy)({
                  delta: 2
              });
    },
    goBack() {
        (0, e.dy)();
    },
    setGoodsPrice(a) {
        var { key: n } = (0, e.g)(a);
        var { specList: r, editConfig: u, priceEditMap: p } = this;
        var c = 'isSame' + n;
        var d = this[c];
        var o = i({}, c, !d);
        d ||
            (o.specList = (r || []).map((i) => {
                var e = t({}, i);
                var a = (r[0] || {})[p[n].itemKey] || '';
                if (u['show' + n]) {
                    e[p[n].itemKey] = a;
                }
                ('Price' !== n && 'GroupPrice' !== n) || (e.discountGroupPrice = (0, s.a4)(e.priceInYuan, e.groupPrice));
                return e;
            }));
        this.setData(o);
    },
    toggleSetSameQuantity() {
        var { isSameQuantity: i, specList: e } = this;
        var a = {
            isSameQuantity: !i
        };
        if (!i) {
            var n = (e[0] || {}).totalQuantity;
            a.specList = (e || []).map((i) =>
                t(
                    t({}, i),
                    {},
                    {
                        totalQuantity: n,
                        quantityType: n >= s.U ? 1 : 0
                    }
                )
            );
        }
        this.setData(a);
    },
    onQuantityBlur(i) {
        var { quantityValue: t } = (0, e.g)(i);
        /^[0-9]*$/.test(t) ||
            (0, e.h)({
                title: '该规格商品库存不正确，请调整',
                icon: 'none'
            });
    }
});
</script>
<style>
.ds0 {
    padding-bottom: calc(162rpx + env(safe-area-inset-bottom));
}
.ds0 .ds1 {
    background: #fff;
    padding: 32rpx 0 32rpx 32rpx;
}
.ds0 .ds1 .ds2,
.ds0 .ds1 .ds2 .ds3 {
    align-items: center;
    display: flex;
}
.ds0 .ds1 .ds2 .ds3 {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 32rpx;
    height: 68rpx;
    line-height: 68rpx;
    margin-left: 24rpx;
    padding: 0 24rpx;
    width: 208rpx;
}
.ds0 .ds1 .ds2 .ds3 .ds4 {
    color: #151516;
    font-weight: 700;
}
.ds0 .ds1 .m2 {
    color: #ff7300;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 20rpx;
}
.ds0 .ds1 .ds5 {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.ds0 .ds6 {
    align-items: center;
    background: #fff;
    display: flex;
    height: 108rpx;
    justify-content: space-between;
    padding: 0 40rpx;
}
.ds0 .ds6:not(:last-child) {
    border-bottom: 2rpx solid #f4f4f4;
}
.ds0 .ds6 .dl {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 32rpx;
    line-height: 32rpx;
}
.ds0 .ds6 .biw {
    align-items: center;
    display: flex;
}
.ds0 .ds6 .biw text {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-right: 20rpx;
}
.ds0 .ds7 .ds8 {
    background: #fff;
    margin-top: 24rpx;
}
.ds0 .ds7 .ds8 .yw {
    background: var(--theme-color-green, #07c160);
    border-radius: 0 0 8rpx 0;
    color: #fff;
    display: inline-block;
    font-size: 24rpx;
    font-weight: 400;
    height: 48rpx;
    line-height: 48rpx;
    padding: 0 12rpx;
}
.ds0 .ds7 .ds8 .ds9 {
    align-items: center;
    display: flex;
    min-height: 100rpx;
    padding-left: 40rpx;
}
.ds0 .ds7 .ds8 .ds9:not(:last-child) {
    border-bottom: 2rpx solid #f4f4f4;
}
.ds0 .ds7 .ds8 .ds9.ds_ {
    min-height: 90rpx;
}
.ds0 .ds7 .ds8 .ds9.ds_ .ds- {
    overflow: hidden;
    padding-right: 10rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.ds0 .ds7 .ds8 .ds9.dta {
    align-items: flex-start;
}
.ds0 .ds7 .ds8 .ds9.dta .dtb {
    display: flex;
    flex-direction: column;
    width: 526rpx;
}
.ds0 .ds7 .ds8 .ds9.dta .dtb .doq {
    color: #58505b;
    font-size: 30rpx;
    line-height: 44rpx;
    margin-right: 20rpx;
    padding: 0;
}
.ds0 .ds7 .ds8 .ds9.dta .dtb .doq .ll {
    color: #ff6722;
}
.ds0 .ds7 .ds8 .ds9 .bfw {
    align-items: center;
    display: flex;
    height: 100rpx;
    width: 184rpx;
}
.ds0 .ds7 .ds8 .ds9 .bfw,
.ds0 .ds7 .ds8 .ds9 .gn {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    overflow: hidden;
}
.ds0 .ds7 .ds8 .ds9 .gn {
    height: 30rpx;
    line-height: 30rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.ds0 .ds7 .ds8 .ds9 .ans {
    width: 406rpx;
}
.ds0 .ds7 .ds8 .ds9 .ans,
.ds0 .ds7 .ds8 .ds9 .dsc {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 100rpx;
    line-height: 100rpx;
}
.ds0 .ds7 .ds8 .ds9 .dsc {
    width: 506rpx;
}
.ds0 .ds7 .ds8 .ds9 .dtc {
    color: #9c9c9c;
}
.ds0 .ds7 .ds8 .ds9 .item {
    display: flex;
    width: 526rpx;
}
.ds0 .ds7 .ds8 .ds9 .item .dtd {
    color: #ff6722;
    font-size: 30rpx;
    font-weight: 400;
    height: 100rpx;
    line-height: 100rpx;
}
.ds0 .ds7 .ds8 .ds9 .item .c {
    color: #9c9c9c;
}
.ds0 .ds7 .ds8 .ds9 .item .an2 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 100rpx;
    position: absolute;
    right: 130rpx;
}
.ds0 .ds7 .ds8 .dte {
    align-items: flex-start;
    display: flex;
    padding-left: 40rpx;
    padding-top: 36rpx;
}
.ds0 .ds7 .ds8 .dte .bfw {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
    overflow: hidden;
    width: 184rpx;
}
.ds0 .ds7 .ds8 .dte .dtf .aed {
    border-radius: 4rpx;
    display: inline-block;
    height: 200rpx;
    margin-right: 14rpx;
    position: relative;
    width: 200rpx;
}
.ds0 .ds7 .ds8 .dte .dtf .aed .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/86b2.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    position: absolute;
    right: -12rpx;
    top: -12rpx;
    width: 40rpx;
}
.ds0 .ds7 .ds8 .dte .dtf .aed .aep {
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 0 0 4rpx 4rpx;
    bottom: 0;
    color: #fff;
    font-size: 24rpx;
    height: 44rpx;
    left: 0;
    line-height: 44rpx;
    position: absolute;
    text-align: center;
    width: 100%;
}
.ds0 .ds7 .ds8 .dte .dtf .aed .dtg {
    height: 200rpx;
    width: 200rpx;
}
.ds0 .ds7 .ds8 .dte .dtf .aei {
    border: 2rpx dashed #e6e6e6;
    border-radius: 4rpx;
    display: inline-block;
    height: 118rpx;
    vertical-align: top;
    width: 118rpx;
}
.ds0 .ds7 .ds8 .dte .dtf .aei .u3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0df1.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 42rpx;
    margin: 20rpx auto auto;
    width: 44rpx;
}
.ds0 .ds7 .ds8 .dte .dtf .aei > v:last-child,
.ds0 .ds7 .ds8 .dte .dtf .aei > view:last-child {
    color: #bfbfbf;
    font-size: 24rpx;
    line-height: 28rpx;
    margin-top: 14rpx;
    text-align: center;
    width: 118rpx;
}
.ds0 .ds7.dth {
    color: #151516;
    font-size: 30rpx;
}
.ds0 .ds7.dth .ds8 {
    border-radius: 16rpx;
    line-height: 1;
    margin: 24rpx;
    overflow: hidden;
}
.ds0 .ds7.dth .ds8 .ds9 {
    border-bottom: 0rpx !important;
    margin-top: 32rpx;
    min-height: unset;
    padding: 0 0 0 32rpx;
}
.ds0 .ds7.dth .ds8 .ds9.ds_ {
    min-height: unset;
}
.ds0 .ds7.dth .ds8 .ds9 .bfw {
    color: #58595b;
    height: unset;
}
.ds0 .ds7.dth .ds8 .ds9 .item {
    align-items: center;
    border: none;
    display: flex;
}
.ds0 .ds7.dth .ds8 .ds9 .ans {
    height: unset;
    line-height: 1;
}
.ds0 .ds7.dth .ds8 .ds9 .__supply-price {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    box-sizing: border-box;
    color: #ff7300;
    display: flex;
    height: 68rpx;
    justify-content: center;
    text-align: center;
    width: 160rpx;
}
.ds0 .ds7.dth .ds8 .ds9 .dtb {
    border: none;
}
.ds0 .ds7.dth .ds8 .dte {
    margin-top: 32rpx;
    padding: 0 0 0 32rpx;
}
.ds0 .ds7.dth .a06 {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 26rpx;
    margin-left: 16rpx;
}
.ds0 .ha {
    align-items: center;
    background-color: #fff;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    left: 0;
    padding: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
    position: fixed;
    width: 100%;
    z-index: 99;
}
.ds0 .ha .dtj {
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 340rpx;
}
.ds0 .ha .dtj.c32 {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
@import '@/packageCreate/pages/addGoodsMultiSpec/addGoodsMultiSpec.css';
</style>
