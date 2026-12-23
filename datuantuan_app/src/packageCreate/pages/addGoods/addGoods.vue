<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isEdit ? '编辑商品' : '添加商品'"></el>
            <v class="dsu" v-if="isHelpSell && helpSellMallInfo.activityNo && helpSellMallInfo.activityNo">
                <v @tap.native="goToSupplyMall" class="dsv">
                    <v class="left">
                        供货店长：
                        <v class="dsw">
                            <g externalClass="m4" mode="aspectFill" resizeWidth="48" :src="helpSellMallInfo.avatar"></g>
                            <v class="ait">{{ helpSellMallInfo.mallName }}</v>
                        </v>
                    </v>
                    <v class="d"></v>
                </v>
            </v>
            <v class="dr3">
                <v class="dr4" v-if="showQuantitySynchronize">
                    <v class="left">
                        <v class="t">设置为库存同步商品</v>
                        <v class="dl">开团后库存同步，不支持更改库存数量</v>
                    </v>
                    <switch disabled @tap="handleChangeQuantitySync" :checked="quantitySynchronize" color="#07C160" data-path="quantitySynchronize" style="scale: 0.88"></switch>
                </v>
                <v class="age">
                    <v class="bkd">
                        <v class="dot dr5">
                            <v class="b91">
                                <v class="bfw">
                                    商品名称
                                    <text class="dok">*</text>
                                </v>
                                <v class="dol">
                                    <text>{{ goodsName.length || 0 }}</text>
                                    /120 (建议商品名称不超过28个字)
                                </v>
                            </v>
                            <v @tap.native="checkHelpSell">
                                <textarea
                                    autoHeight
                                    disableDefaultPadding
                                    @blur="onGoodsBlur"
                                    @focus="onGoodsNameFocus"
                                    @input="onChangeGoodsValue"
                                    class="a_h"
                                    data-name="goodsName"
                                    :disabled="isHelpSell"
                                    placeholder="请输入商品名称（商品标题组成：商品描述+规格）"
                                    placeholderClass="c"
                                    :value="goodsName"
                                ></textarea>
                            </v>
                        </v>
                        <li
                            @handleCheck="gw"
                            @select="changeShowSelectCategoryPanel"
                            :canPassQualification="canPassQualification"
                            :checkType="qualificationCheckType"
                            :missingQualificationAuditing="missingQualificationAuditing"
                            :qualificationMsg="qualificationMsg"
                            :showCategoryName="showCategoryName"
                        ></li>
                        <v class="dot dr5">
                            <v class="b91">
                                <v class="bfw">
                                    商品图片
                                    <text class="dok">*</text>
                                </v>
                                <v class="dol">
                                    <text>{{ imageUrls.length }}</text>
                                    /9 (长按拖拽可调整顺序)
                                </v>
                            </v>
                            <v class="dof">
                                <ee
                                    @addImage="addImage"
                                    @canNotEditAddClick="checkHelpSell"
                                    @changeImage="changeImage"
                                    @deleteGallery="deleteGallery"
                                    @onGalleryUrlChange="handleGalleryUrlChange"
                                    :canEdit="!isHelpSell"
                                    :countOneLine="5"
                                    :galleryUrl="imageUrls"
                                    :grap="24"
                                    imgClass="doe"
                                    itemClass="dod"
                                    :itemHeight="118"
                                    :itemWidth="118"
                                    :length="9"
                                    :showAddBtn="isHelpSell"
                                ></ee>
                            </v>
                        </v>
                        <v class="dot dr6">
                            <v class="bfw">
                                价格(¥)
                                <text class="dok">*</text>
                            </v>
                            <v @tap.native="goToSetSpec($event, { from: 'price' })" class="right" data-from="price" v-if="skuList && skuList.length > 1">
                                <text v-if="priceInterval[0] !== priceInterval[1]">{{ priceInterval[0] }}-{{ priceInterval[1] }}</text>
                                <text v-else>{{ priceInterval[0] }}</text>
                            </v>
                            <v class="right" v-else>
                                <input
                                    data-required
                                    @blur="onPriceModifyBlur"
                                    @input="onChangeGoodsValue"
                                    @tap="checkHelpSell"
                                    class="dr_"
                                    data-path="skuList[0].priceInYuan"
                                    data-required-message="请输入价格"
                                    data-type="price"
                                    :disabled="isHelpSell"
                                    placeholder="0.00"
                                    placeholderClass="c"
                                    style="font-size: 30rpx"
                                    type="digit"
                                    :value="skuList[0].priceInYuan"
                                />
                            </v>
                        </v>
                        <ll
                            @onCategoryChange="onChangeGoodsValue($event, { name: 'categoryId' })"
                            @onTabBarListChange="handleTabBarListChange($event, { name: 'categoryId' })"
                            data-name="categoryId"
                            :groupType="groupType"
                            :tabKey="categoryId"
                            :tabs="tabBarList"
                        ></ll>
                    </v>
                    <v class="bkd" v-if="goodsPropTemplateList.length">
                        <lg
                            @changeGoodsPropSelect="gt($event, { tagId: 'goods-property-list' })"
                            :categoryInfo="categoryInfo"
                            :disabled="isHelpSell || isDroneRegulatedGoods"
                            :goodsPropDataMp="goodsPropDataMp"
                            :goodsPropTemplateList="goodsPropTemplateList"
                            id="goods-property-list"
                        ></lg>
                    </v>
                    <v class="bkd">
                        <v class="dot dr5">
                            <v class="b91">
                                <v class="bfw">商品描述</v>
                                <v class="dol">
                                    <text>{{ description.length || 0 }}</text>
                                    /2000
                                </v>
                            </v>
                            <v @tap.native="checkHelpSell">
                                <textarea
                                    autoHeight
                                    disableDefaultPadding
                                    @blur="handleIntroInput"
                                    @input="handleIntroInput"
                                    class="a_h"
                                    :disabled="isHelpSell"
                                    :maxlength="productDes"
                                    placeholder="请输入商品具体描述"
                                    placeholderClass="c"
                                    :value="description"
                                ></textarea>
                            </v>
                        </v>
                        <v class="dot dr5">
                            <v class="b91">
                                <v class="bfw">商品视频</v>
                                <v class="dol">
                                    <text>{{ videoList.length }}</text>
                                    /1
                                </v>
                            </v>
                            <v class="dof">
                                <hv
                                    :addHeight="118"
                                    :addWidth="118"
                                    @add="appendVideoByUnique"
                                    @canNotEditAddClick="checkHelpSell"
                                    @onDelete="handleDeleteVideo"
                                    :canEdit="!isHelpSell"
                                    :isPlaying="isPlaying"
                                    :itemContent="videoList[0]"
                                    :needRisk="false"
                                    :showAddBtn="isHelpSell"
                                ></hv>
                            </v>
                        </v>
                        <v class="dsj">
                            <v class="ag5">规格</v>
                            <v class="dsl">
                                <v
                                    @tap.native="goToSetSpec($event, { target: 'skuList', unique: item })"
                                    data-target="skuList"
                                    :data-unique="item"
                                    v-if="skuInfoList.length > 1 || (skuInfoList.length === 1 && skuInfoList[0].specList.length > 1)"
                                >
                                    <v class="dsm" v-for="(specItem, index) in skuInfoList" :key="index">
                                        <text v-if="specItem.parentName && specItem.parentName !== '默认规格'">{{ specItem.parentName }}:</text>

                                        <text v-for="(specName, idx) in specItem.specList" :key="idx">{{ idx !== 0 ? ',' : '' }}{{ specName.name }}</text>
                                    </v>
                                </v>
                                <v class="dsm" v-else>
                                    <input
                                        @blur="onGoodsSkuSpecBlur"
                                        @input="onChangeGoodsValue"
                                        class="dr_"
                                        data-target="skuInfoList[0].specList[0].name"
                                        :data-unique="item"
                                        :disabled="isHelpSell"
                                        placeholder="请输入单个规格名称"
                                        placeholderClass="c"
                                        :value="skuInfoList[0].specList[0].name"
                                    />
                                </v>
                                <v
                                    data-add-new
                                    @tap.native="goToSetSpec($event, { target: 'skuList', unique: item })"
                                    class="dsn"
                                    data-target="skuList"
                                    :data-unique="item"
                                    v-if="!isHelpSell"
                                >
                                    <text>添加多规格</text>
                                </v>
                            </v>
                        </v>
                        <v class="dot dr6">
                            <v class="bfw">库存</v>
                            <v
                                @tap.native="parseEventDynamicCode($event, skuList && skuList.length > 1 ? 'goToSetSpec' : '')"
                                class="right"
                                :data-from="skuList && skuList.length > 1 ? 'quantity' : ''"
                            >
                                <v class="dr7" v-if="skuList && skuList.length > 1">
                                    {{ skuList.length }}个规格，
                                    <text class="f58" v-if="quantityType === 1">不限</text>
                                    <text class="f58" v-else>共{{ totalQuantity }}个</text>
                                    <block v-if="preQuantitySynchronize">
                                        ，
                                        <text class="ll f58">库存同步</text>
                                    </block>
                                    <v class="dr-" v-if="preQuantitySynchronize || (isMallGoods && goodsId)">
                                        (已{{ isMallGoods ? '售' : '团' }}
                                        <text class="ll f58">{{ soldQuantity || 0 }}件</text>
                                        <block v-if="reserveQuantity > 0">
                                            ，支付中
                                            <text class="ll f58">{{ reserveQuantity || 0 }}件</text>
                                        </block>
                                        ，可售
                                        <text class="ll f58" v-if="quantityType === 1">不限</text>
                                        <text class="ll f58" v-else>{{ totalQuantity - (soldQuantity || 0) - (reserveQuantity || 0) }}件</text>
                                        )
                                    </v>
                                    <v class="d don" v-if="skuList && skuList.length > 1 && !preQuantitySynchronize"></v>
                                </v>
                                <v v-else>
                                    <input
                                        @blur="onQuantityBlur"
                                        @input="onChangeGoodsValue"
                                        @tap="checkHelpSell"
                                        class="dr8"
                                        data-name="skuList[0].totalQuantity"
                                        :data-quantity-value="skuList[0].totalQuantity"
                                        :disabled="isHelpSell"
                                        placeholder="不限"
                                        placeholderClass="c"
                                        type="number"
                                        :value="skuList[0].totalQuantity >= UNLIMITED_GOODS_QUANTITY ? '' : skuList[0].totalQuantity"
                                    />
                                    <v class="dr-" v-if="preQuantitySynchronize || (isMallGoods && goodsId)">
                                        (已{{ isMallGoods ? '售' : '团' }}
                                        <text class="ll f58">{{ soldQuantity || 0 }}件</text>
                                        <block v-if="reserveQuantity > 0">
                                            ，支付中
                                            <text class="ll f58">{{ reserveQuantity || 0 }}件</text>
                                        </block>
                                        ，可售
                                        <text class="ll f58" v-if="quantityType === 1">不限</text>
                                        <text class="ll f58" v-else>{{ totalQuantity - (soldQuantity || 0) - (reserveQuantity || 0) }}件</text>
                                        )
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v class="dot dr6" v-if="transportChargeByWeight">
                            <text class="bfw">重量(kg)</text>
                            <v>
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    @tap="checkHelpSell"
                                    class="dr_"
                                    cursorSpacing="100"
                                    data-max="999.999"
                                    data-max-message="商品重量不能超过999.999kg"
                                    data-path="weight"
                                    data-type="weight"
                                    :disabled="isHelpSell"
                                    placeholder="请输入商品重量(含包装)"
                                    placeholderClass="c"
                                    style="font-size: 30rpx"
                                    type="digit"
                                    :value="weight || null"
                                />
                            </v>
                        </v>
                        <v class="dot dr6">
                            <text class="bfw">划线价(¥)</text>
                            <v class="dr9">
                                <input
                                    @blur="onMarketPriceBlur"
                                    @input="onChangeGoodsValue"
                                    @tap="checkHelpSell"
                                    class="dr_"
                                    cursorSpacing="100"
                                    :data-min="priceInterval[1]"
                                    data-min-message="划线价建议高于商品价格"
                                    data-name="marketPriceYuan"
                                    data-path="marketPriceYuan"
                                    data-type="price"
                                    :disabled="isHelpSell"
                                    placeholder="划线价建议高于商品价格"
                                    placeholderClass="c"
                                    style="font-size: 30rpx"
                                    type="digit"
                                    :value="marketPriceYuan"
                                />
                            </v>
                        </v>
                        <v class="dot dr6" v-if="groupType === GROUP_TYPE.normal">
                            <v class="bfw">成本价(¥)</v>
                            <v @tap.native="goToSetSpec($event, { from: 'price' })" class="right dsd" data-from="price" v-if="skuList && skuList.length > 1">
                                <block v-if="realCostPriceInterval[0] !== realCostPriceInterval[1]">{{ realCostPriceInterval[0] }}-{{ realCostPriceInterval[1] }}</block>
                                <block v-else-if="realCostPriceInterval[0] !== ''">{{ realCostPriceInterval[0] }}</block>
                                <text class="c" v-else>用于利润核算，仅团长可见</text>
                            </v>
                            <v class="right dsd" v-else>
                                <input
                                    @blur="handleCostPriceBlur"
                                    @input="handleCostPriceInput"
                                    @tap="checkHelpSell"
                                    class="dr_"
                                    cursorSpacing="100"
                                    data-path="skuList[0].costPriceInYuan"
                                    :disabled="isHelpSell"
                                    placeholder="用于利润核算，仅团长可见"
                                    placeholderClass="c"
                                    style="font-size: 30rpx"
                                    type="digit"
                                    :value="skuList[0].costPriceInYuan"
                                />
                            </v>
                        </v>
                        <block v-if="isMallGoods && useMallTemplate">
                            <v class="dot dr6">
                                <v class="bfw">物流方式</v>
                                <v class="right dsf">{{ mallExpressText }}</v>
                            </v>
                            <v class="dot" v-if="showTempalte && !(isHelpSell && helpSellMallInfo.activityNo && helpSellMallInfo.activityNo)">
                                <v class="bfw">快递运费模版</v>
                                <v @tap.native="goToTemplate" class="right">
                                    <v class="dse" v-if="costTemplateName">
                                        <text v-if="isDefault">(默认)</text>
                                        {{ costTemplateName }}
                                    </v>
                                    <v class="c" v-else>未选择，默认全国包邮</v>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </block>
                        <v class="dot dr6">
                            <v class="bfw">商品编码</v>
                            <v @tap.native="goToSetSpec($event, { from: 'identifier' })" class="right dsd" data-from="identifier" v-if="skuList && skuList.length > 1">
                                <block v-if="externalSkuIdUtil.getExternalIdNum({ skuList: skuList })">
                                    已设置{{ externalSkuIdUtil.getExternalIdNum({ skuList: skuList }) }}个
                                </block>
                                <text class="c" v-else>用于供应链订单统计和追踪</text>
                            </v>
                            <v class="right dsd" v-else>
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    @tap="checkHelpSell"
                                    class="dr_"
                                    cursorSpacing="100"
                                    data-maxlength="30"
                                    data-maxlength-message="商品编码最多30个字符"
                                    data-path="skuList[0].externalSkuId"
                                    :disabled="isHelpSell"
                                    placeholder="用于供应链订单统计和追踪"
                                    placeholderClass="c"
                                    style="font-size: 30rpx"
                                    :value="skuList[0].externalSkuId"
                                />
                            </v>
                        </v>
                        <!-- parse <template is="goodsTagsItem" :data="{labels:labels,extraClass:'item-small'}" v-if="(!(isHelpSell&&helpSellMallInfo.activityNo&&helpSellMallInfo.activityNo))"></template> -->
                        <block name="goodsTagsItem" v-if="(false) && (!(isHelpSell && helpSellMallInfo.activityNo && helpSellMallInfo.activityNo))">
                            <v :class="'dpk ' + ('edit-item' === 'item-small' ? 'dot' : 'edit-item' === 'item-main-line' ? 'd38' : 'edit-item' === 'edit-item' ? 'xe' : '')">
                                <text class="b42">标签</text>
                                <v @tap.native="gotoAddLabel($event, { editKey: EditKey.label })" class="c2w" :data-edit-key="EditKey.label">
                                    <v class="dpl" v-if="(goodsInfo.labels || []).length">
                                        <v class="dpm" v-for="(item, index) in goodsInfo.labels || []" :key="index">{{ item }}</v>
                                    </v>
                                    <v class="c" v-else>添加标签会有效提升购买</v>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </block>
                        <block v-if="groupType === GROUP_TYPE.mall">
                            <v class="dsr" v-if="showMallHelpSell && !(isHelpSell && helpSellMallInfo.activityNo && helpSellMallInfo.activityNo)">
                                <v class="dot">
                                    <v class="bfw">
                                        <v>设置为可帮卖商品</v>
                                        <v class="dsa">开启后，可设置帮卖商品的佣金比例</v>
                                    </v>
                                    <v class="right">
                                        <switch
                                            disabled
                                            @change="handleMallHelpSellChange"
                                            @tap="handleSwitchTap"
                                            :checked="enableHelpSell"
                                            color="#07C160"
                                            :data-tracking="tracking.mallHelpSellSetting"
                                        ></switch>
                                    </v>
                                </v>
                                <v class="dqd" v-if="enableHelpSell">
                                    <v class="dss" v-if="skuInfoList.length > 1 || (skuInfoList.length === 1 && skuInfoList[0].specList.length > 1)">
                                        佣金
                                        <text class="o_">{{ externalSkuIdUtil.calcCommission(priceInterval, helpSellProportion) }}</text>
                                        元
                                    </v>
                                    <v class="cnc" v-else>
                                        <v class="dst">
                                            <v class="left">佣金</v>
                                            <v class="right">
                                                <input
                                                    @blur="handleHelpSellCommissionInputBlur"
                                                    @input="handleHelpSellCommissionChange"
                                                    @tap="handleCommissionTap"
                                                    class="dr_"
                                                    :disabled="isHelpSell || (skuList && skuList.length > 1) || (skuList && skuList.length === 1 && !skuList[0].priceInYuan)"
                                                    placeholder="请输入"
                                                    type="digit"
                                                    :value="skuList && skuList.length > 1 ? '' : helpSellCommission"
                                                />
                                                元
                                            </v>
                                        </v>
                                    </v>
                                    <v class="bl_">
                                        <v class="dst">
                                            <v class="left">比例</v>
                                            <v class="right">
                                                <input
                                                    @blur="handleHelpSellProportionInputBlur"
                                                    @input="handleHelpSellProportionChange"
                                                    @tap="handleCommissionTap"
                                                    class="dr_"
                                                    :disabled="isHelpSell || (skuList && skuList.length === 1 && !skuList[0].priceInYuan)"
                                                    placeholder="请输入"
                                                    type="digit"
                                                    :value="helpSellProportion"
                                                />
                                                %
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                            <v class="dsq">
                                <v class="dot">
                                    <v class="bfw">
                                        <v>设置为秒杀商品</v>
                                        <v class="dsa">秒杀结束后，商品对用户不可见</v>
                                    </v>
                                    <v class="right">
                                        <switch
                                            @change="handleGoodsActivityTypeChange"
                                            @tap="checkHelpSell"
                                            :checked="goodsActivityType === GOODS_ACTIVITY_TYPE.SPIKE"
                                            color="#07C160"
                                            :disabled="isHelpSell"
                                        ></switch>
                                    </v>
                                </v>
                                <v @tap.native="checkHelpSell" class="dqd" v-if="goodsActivityType === GOODS_ACTIVITY_TYPE.SPIKE">
                                    <v class="cnc">
                                        <g3
                                            @change="onGoodsStartTimeChange"
                                            customTextColor="#58595B"
                                            :disabled="isHelpSell"
                                            :showText="spikeStartTimeText"
                                            :value="spikeStartTimeStr"
                                        ></g3>
                                    </v>
                                    <v class="_w"></v>
                                    <v class="bl_">
                                        <g3
                                            @change="onGoodsEndTimeChange"
                                            customTextColor="#58595B"
                                            :disabled="isHelpSell"
                                            :showText="spikeEndTimeText"
                                            :value="spikeEndTimeStr"
                                        ></g3>
                                    </v>
                                </v>
                            </v>
                            <v @tap.native="gotoSetDiscount" class="dot discount-item">
                                <v class="bfw">设置满减优惠</v>
                                <v class="cyy">
                                    <v class="dsi" v-if="promoInfo.promotionEventName">{{ promoInfo.promotionEventName }}</v>
                                    <v class="c" v-else>不参与满减活动</v>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </block>
                    </v>
                </v>
                <v class="vn" v-if="!isMallGoods">温馨提示：修改商品库信息不会同步和影响线上已开团的同一商品的信息详情。</v>
            </v>
            <v class="tl">
                <v @tap.native="handleXcMaterialImport" class="btn dso c_s" v-if="hasXcMaterialImport && !isEdit">从相册素材导入</v>
                <v @tap.native="handleConfirm" :class="'btn ' + (hasXcMaterialImport && !isEdit ? 'dso' : '')">确认{{ isEdit ? '编辑' : '添加' }}</v>
            </v>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <lh @close="gs" @select="gq" :categoryInfo="categoryInfo" :categoryScene="categoryScene" :show="showSelectCategoryPanel"></lh>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/y');
var t = require('../../../@babel/runtime/a');
var a = require('../../../@babel/runtime/w');
var i = require('../../../c');
var s = require('../../$/a5');
var o = require('../../c');
var l = require('../../$/e2');
var r = require('../../$/fn');
var n = require('../../$/gj');
var d = require('../../$/gi');
var c = require('../../$/lk');
var u = require('../../$/fw');
var h = require('../../$/e3');
var p = require('../../$/kg');
var m = require('../../$/g7');
var v = require('../../$/k6');
var g = ['description', 'imageUrls', 'id', 'categoryId', 'weight'];
var f = {
    staticData: {
        timelineMaterialIdList: []
    },
    onLoad() {
        this.addXcMaterialLibrary();
    },
    generateImageContentItem(e, t) {
        if ([h.M.POSTER, h.M.DESCRIBE].indexOf(t) > -1) {
            return {
                unique: (0, i.bO)(),
                content: e,
                type: t
            };
        }
        if (h.M.VIDEO === t) {
            var { cover: a, videoUrl: s } = e;
            return {
                cover: a,
                unique: (0, i.bO)(),
                content: s,
                type: t
            };
        }
        if (h.M.THUMBNAIL === t) {
            return {
                unique: (0, i.bO)(),
                content: [],
                type: t
            };
        }
        throw new Error('unKnow type');
    },
    handleXcImageContentImport(e, t) {
        ('number' == typeof t && -1 === [h.M.POSTER, h.M.THUMBNAIL].indexOf(t)) ||
            e.reduce((a, s, o) => {
                if (s.content) {
                    a.push(this.generateImageContentItem(s.content, h.M.DESCRIBE));
                }
                var l = this.generateImageContentItem('', h.M.THUMBNAIL);
                var r = false;
                s.momentsResourceList.forEach((s) => {
                    var { type: n, url: d, coverUrl: c } = s;
                    if (0 === n) {
                        if (t === h.M.POSTER) {
                            var u = this.generateImageContentItem('', t);
                            u.content = d;
                            a.push(u);
                        } else if (t === h.M.THUMBNAIL) {
                            l.content.push(d);
                            r || (a.push(l), (r = true));
                        } else {
                            var p = this.generateImageContentItem('', h.M.POSTER);
                            p.content = d;
                            a.push(p);
                        }
                    } else if (1 === n) {
                        var m = this.generateImageContentItem({}, h.M.VIDEO);
                        m.content = d;
                        m.cover = c;
                        (0, i.c5)(e, '[' + o + '].goodsInfo.videoList', [
                            {
                                videoUrl: d,
                                cover: c
                            }
                        ]);
                        a.push(m);
                    }
                });
                return a;
            }, []);
    },
    handleXcGoodsImport(e) {
        var t = e.map((e) => e.momentsResourceList || []);
        var a = e.map((e) =>
            Object.assign(e.goodsInfo, {
                goodsMaterialType: o.h.XC,
                imageUrls: [],
                videoList: []
            })
        );
        var s = a.reduce((e, a, i) => {
            var s = [];
            t[i].forEach((e) => {
                var { type: t, url: i, coverUrl: o } = e;
                if (0 === t && s.length < 9) {
                    s.push({
                        url: i,
                        changeSource: (e, t) => {
                            a.imageUrls[t] = e;
                        }
                    });
                } else {
                    if (1 === t && a.videoList.length < 1) {
                        a.videoList.push({
                            videoUrl: i,
                            cover: o
                        });
                    }
                }
            });
            e.push(s);
            return e;
        }, []);
        return Promise.all(
            s.map((e) =>
                Promise.all(
                    e.map((e) =>
                        (0, i.hn)({
                            path: e.url,
                            isLocalPath: false
                        })
                    )
                )
            )
        ).then(
            (e) => (
                e.forEach((e, t) => {
                    e.forEach((e, a) => {
                        if (e.success) {
                            var { changeSource: i } = s[t][a];
                            i(e.url, a);
                        }
                    });
                    a[t].imageUrls = a[t].imageUrls.filter((e) => !!e);
                }),
                a
            )
        );
    },
    changeTimelineMaterialIdList(e) {
        this.staticData.timelineMaterialIdList = e;
        this.setData({
            timelineMaterialCount: this.staticData.timelineMaterialIdList.length
        });
    },
    addXcMaterialLibrary() {
        this.$eventChannel.on(41, (e) => {
            var { goodsList: t, imageContentType: a } = e;
            var that = this;
            this.$addPageShowCallback(
                (0, i._)(function () {
                    i.J.cancelEvent(41);
                    that.$showLoading({
                        title: '商品导入中'
                    });
                    that.handleXcImageContentImport(t, a);
                    return (0, i.a8)(
                        Promise.all([that.handleXcGoodsImport(t)])
                            .then((e) => {
                                var [a] = e;
                                var i = t.length;
                                that.clearMallGood();
                                that._importGoodsList({
                                    goodsLibraryList: a,
                                    noImportToast: true
                                });
                                that.$showToast({
                                    title: '已导入' + i + '个商品'
                                });
                            })
                            .catch(() => {
                                that.$showToast({
                                    title: '商品导入失败，请稍后再试'
                                });
                            })
                    );
                })
            );
        });
    }
};
var y = '未分类';
var I = {
    UNLIMITED_GOODS_QUANTITY: o.U,
    productDes: o.P,
    goodsName: '',
    marketPrice: 0,
    marketPriceYuan: '',
    materialId: '',
    goodsMaterialType: o.h.NORMAL,
    id: '',
    isEdit: false,
    description: '',
    categoryId: '',
    imageUrls: [],
    videoList: [],
    goodsActivityType: d.G.NORMAL,
    promoInfo: {},
    specIdsMapSku: {},
    GOODS_ACTIVITY_TYPE: d.G,
    spikeStartTimeStr: '',
    spikeEndTimeStr: '',
    spikeStartTimeText: '',
    spikeEndTimeText: '',
    spikeEndTime: 0,
    spikeStartTime: 0,
    tabBarList: [],
    showOutChangeHint: false,
    groupType: r.G.normal,
    GROUP_TYPE: r.G,
    quantitySynchronize: false,
    showQuantitySynchronize: true,
    preQuantitySynchronize: false,
    hasQuantitySyncRelation: false,
    isMallGoods: false,
    $gray: {
        showVideoList: false,
        quantitySynchronize: false
    },
    skuList: [
        {
            priceInYuan: '',
            totalQuantity: o.U,
            thumbUrl: '',
            specIdList: [],
            quantityType: 1,
            costPriceInYuan: ''
        }
    ],
    skuInfoList: [],
    GOODS_TAGS_PATH: 'labels',
    labels: [],
    quantityType: 1,
    weight: 0,
    mallExpressText: '',
    costTemplateName: '',
    costTemplateId: '',
    useMallTemplate: false,
    isDefault: false,
    hasXcMaterialImport: false,
    mallHelpSellEnable: false,
    enableHelpSell: false,
    helpSellCommission: void 0,
    helpSellProportion: void 0,
    maxHelpSellProportion: 100,
    isHelpSell: false,
    helpSellMallInfo: {
        avatar: '',
        mallName: '',
        activityNo: ''
    },
    priceInterval: [],
    isSupply: false,
    tracking: {
        mallHelpSellSetting: 7524122
    },
    categoryInfo: {},
    categoryScene: 1,
    isDroneRegulatedGoods: false
};
(0, s.p)({
    mixins: [i.gl, o.O, o.Q, i.hm, o.R, f, i.ho, o.J],
    pageProperties: o.T,
    data: I,
    useGoodsIdentifier: false,
    cancelSetSkuToCreateActivityV2: void 0,
    onLoad() {
        var that = this;
        var {
            foreign_goods_id: t,
            tab: s,
            can_use_cache: o,
            group_type: l,
            goods_id: n,
            is_charge_by_weight: d,
            xc_material_import: c,
            mall_help_sell_enable: u,
            is_from_mall: h
        } = this.$query;
        var p = parseInt(l, 10);
        var m = p === r.G.mall;
        this.setData({
            isEdit: !!t || !!n,
            materialId: t || '',
            id: n || '',
            categoryId: s || '',
            groupType: p || r.G.normal,
            isMallGoods: m,
            showQuantitySynchronize: !m,
            transportChargeByWeight: d,
            hasXcMaterialImport: !!c,
            mallHelpSellEnable: !!u,
            categoryScene: m ? 5 : 1
        });
        o
            ? i.w
                  .getStorage({
                      key: '19'
                  })
                  .then(function (t) {
                      var { data: i } = void 0 === t ? {} : t;
                      if (i) {
                          var { info: o, tabBarList: l = [] } = i;
                          that.setData(
                              a(
                                  a({}, that.formatGoodsInfo(o)),
                                  {},
                                  {
                                      tabBarList: l,
                                      categoryId: o ? o.categoryId : s || that.getDefaultCategoryId(l)
                                  }
                              )
                          );
                          that.gp(null == o ? void 0 : o.categoryInfo);
                      } else {
                          that.fetchData();
                      }
                  })
                  .catch(() => {
                      this.fetchData();
                  })
            : m
            ? (this._initTime(),
              this.fetchHelpSellStatus(),
              this.initMaxCommissionRate(),
              this.isEdit
                  ? h
                      ? i.J.listenOnce(46, (e) => {
                            var { goodsInfo: t } = e;
                            this.initMallGoodsInfo(t);
                        })
                      : this.queryMallGoodsInfo()
                  : (this.setData({
                        tabBarList: [
                            {
                                value: y,
                                tabKey: (0, i.bO)(),
                                isSysDefault: true
                            }
                        ]
                    }),
                    this.fetchMallTabs(),
                    this.qyeryMallExpress()),
              this.getMallTemplateGray())
            : this.fetchData();
    },
    initMallGoodsInfo(e) {
        this._initTime(e);
        this.initMallCase(e);
        this.setData(this.formatGoodsInfo(e));
        i.J.cancelEvent(46);
        this.fetchMallTabs(e.categoryName);
        this.fetchTemplateInfo(e.costTemplateId);
        this.qyeryMallExpress(e.costTemplateId);
        this.gp(null == e ? void 0 : e.categoryInfo);
    },
    queryMallGoodsInfo: (0, i._)(function () {
        var that = this;
        var { collection_activity_no: t, goods_id: s } = that.$query;
        return (0, i.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_group/activity_goods/query_mall_goods_edit_info_for_business',
                    $c: true,
                    $e: true,
                    data: {
                        activity_no: t,
                        goods_id: s
                    }
                })
                .catch(
                    (0, i._)(function (e) {
                        var { errorMsg: t } = e || {};
                        return (0, i.f)(
                            (0, i.aj)({
                                title: t || '请稍后再试～'
                            }),
                            function () {
                                (0, i.dy)();
                            }
                        );
                    })
                ),
            function (t) {
                if (null == t ? void 0 : t.result) {
                    var { goodsInfo: s } = t.result;
                    var o = (0, i.am)();
                    var l = (0, v.b)({
                        goodsInfo: s,
                        serverTime: o
                    }).goodsInfo;
                    var { goodsDesc: r, picUrlList: n, skuList: d } = l || {};
                    that.initMallGoodsInfo(
                        a(
                            a({}, l),
                            {},
                            {
                                description: r,
                                imageUrls: n,
                                skuList: d.map((e) =>
                                    a(
                                        a({}, e),
                                        {},
                                        {
                                            quantity: e.totalQuantity
                                        }
                                    )
                                )
                            }
                        )
                    );
                }
            }
        );
    }),
    initMaxCommissionRate: function () {
        var that = this;
        return (0, i.A)(o.V, function (t) {
            that.setData({
                maxHelpSellProportion: t
            });
        });
    },
    initMallCase(e) {
        var t;
        var a;
        var i;
        var s = (null === (t = null == e ? void 0 : e.helpSellGoodsVo) || void 0 === t ? void 0 : t.commissionRate) / 1000;
        switch (null === (a = e.helpSellGoodsVo) || void 0 === a ? void 0 : a.mallHelpSellGoodsType) {
            case m.M.SUPPLY:
                this.setData({
                    enableHelpSell: true,
                    helpSellProportion: s,
                    helpSellCommission: null == e ? void 0 : e.fmtCommisionAmount,
                    isSupply: true
                });
                break;
            case m.M.HELP_SELL:
                (0, o.W)({
                    data: {
                        activityNo: null === (i = e.helpSellGoodsVo) || void 0 === i ? void 0 : i.supplyActNo
                    }
                }).then((t) => {
                    var a;
                    var i;
                    var s;
                    this.setData({
                        helpSellMallInfo: {
                            activityNo: null === (a = e.helpSellGoodsVo) || void 0 === a ? void 0 : a.supplyActNo,
                            avatar: null === (i = null == t ? void 0 : t.result) || void 0 === i ? void 0 : i.shopLogo,
                            mallName: null === (s = null == t ? void 0 : t.result) || void 0 === s ? void 0 : s.shopName
                        }
                    });
                });
                this.setData({
                    isHelpSell: true
                });
            case m.M.COMMON:
        }
    },
    fetchHelpSellStatus: (0, i._)(function () {
        var that = this;
        var { collection_activity_no: t } = that.$query;
        return (0, i.f)((0, p.f)(t), function (t) {
            if (null == t ? void 0 : t.result) {
                var { enableHelpSell: a } = (null == t ? void 0 : t.result) || {};
                that.setData({
                    showMallHelpSell: a
                });
            }
        });
    }),
    handleMallHelpSellChange(e) {
        var { tracking: t } = this;
        this.$click({
            page_el_sn: t.mallHelpSellSetting
        });
        if (!this.checkLowPrice()) {
            var { value: a } = e.detail;
            this.setData({
                enableHelpSell: a
            });
        }
    },
    clearMallGood() {
        this.setData(I);
        var { foreign_goods_id: e, tab: t, group_type: a, goods_id: s, is_charge_by_weight: o, xc_material_import: l } = this.$query;
        var n = parseInt(a, 10);
        var d = n === r.G.mall;
        this.setData({
            isEdit: !!e || !!s,
            materialId: e || '',
            id: s || '',
            categoryId: t || '',
            groupType: n || r.G.normal,
            isMallGoods: d,
            showQuantitySynchronize: !d,
            transportChargeByWeight: o,
            hasXcMaterialImport: !!l
        });
        this._initTime();
        this.setData({
            tabBarList: [
                {
                    value: y,
                    tabKey: (0, i.bO)(),
                    isSysDefault: true
                }
            ]
        });
        this.fetchMallTabs();
        this.qyeryMallExpress();
        this.getMallTemplateGray();
    },
    onUnload() {
        if (this.cancelSetSkuToCreateActivityV2) {
            this.cancelSetSkuToCreateActivityV2();
        }
    },
    qyeryMallExpress: (0, i._)(function (e) {
        if (void 0 === e) {
            e = '';
        }
        var that = this;
        return (0, i.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_shop/shop_query/query_shop_express',
                    $c: true,
                    $s: true,
                    data: {
                        activityNo: that.$query.collection_activity_no
                    }
                })
                .catch(i.e),
            function (a) {
                var s = (0, i.k)((a = a || {}), 'result.expressList') || [];
                if (s.length) {
                    var r = {
                        mallExpressText: (0, u.g)(s),
                        costTemplateName: '',
                        costTemplateId: '',
                        showTempalte: false
                    };
                    s.forEach((e) => {
                        var { expressStatus: t, expressType: a, costTemplateDesc: s, costTemplateId: n } = e;
                        if (t === l.E.VALID && a === i.bE.logistics) {
                            r.costTemplateName = n === o.X.templateId ? o.X.mallTemplateName : s;
                            r.costTemplateId = n;
                            r.showTempalte = true;
                        }
                    });
                    if (that.isEdit) {
                        e === o.X.templateId && e === r.costTemplateId ? (r.isDefault = true) : (delete r.costTemplateName, delete r.costTemplateId);
                    }
                    that.setData(r);
                }
            }
        );
    }),
    fetchTemplateInfo: (0, i._)(function (e) {
        if (void 0 === e) {
            e = '';
        }
        var that = this;
        if (e) {
            if (e !== o.X.templateId) {
                return (0, i.f)(
                    that
                        .$baseRequest(
                            a(
                                a({}, o.Y),
                                {},
                                {
                                    data: {
                                        templateId: e
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (e) {
                        var a = (0, i.k)(e, 'result.mallCostTemplateVo') || {};
                        var { costTemplateId: s = '', costTemplateName: o = '', isDefault: l = false } = a;
                        that.setData({
                            costTemplateId: s,
                            costTemplateName: o,
                            isDefault: l
                        });
                    }
                );
            }
            that.setData({
                costTemplateId: e,
                costTemplateName: o.X.mallTemplateName
            });
        }
    }),
    getMallTemplateGray: (0, i._)(function () {
        var that = this;
        return (0, i.f)(that.$baseRequest(o.Z).catch(i.e), function (t) {
            var a = (0, i.k)((t = t || {}), 'result.useNew');
            that.setData({
                useMallTemplate: !!a
            });
        });
    }),
    _initTime(e) {
        var { spikeStartTime: t = +new Date(), spikeEndTime: a = +new Date() + 604800000 } = void 0 === e ? {} : e;
        var s = i.N.formatTime(t / 1000, 'YYYY-MM-dd hh:mm');
        var o = i.N.formatTime(a / 1000, 'YYYY-MM-dd hh:mm');
        this.setData({
            spikeStartTime: t,
            spikeEndTime: a,
            spikeStartTimeStr: s,
            spikeEndTimeStr: o,
            spikeStartTimeText: s.replace(/-/g, '.'),
            spikeEndTimeText: o.replace(/-/g, '.')
        });
    },
    fetchMallTabs: (0, i._)(function (e) {
        if (void 0 === e) {
            e = y;
        }
        var that = this;
        return (0, i.f)(that.fetchCategory(), function (a) {
            var s = (0, i.bO)();
            if (null == a ? void 0 : a.length) {
                var o = a
                    .filter((t) => t !== e)
                    .map((e) => ({
                        value: e,
                        tabKey: (0, i.bO)(),
                        isSysDefault: false
                    }));
                that.setData({
                    categoryId: s,
                    tabBarList: [
                        {
                            value: e,
                            tabKey: s,
                            isSysDefault: true
                        }
                    ].concat(o)
                });
            }
        });
    }),
    fetchCategory: (0, i._)(function () {
        var that = this;
        return (0, i.f)(
            Promise.all(
                [n.G.SOLDING, n.G.SOLDOUT].map((t) =>
                    that.$baseRequest({
                        url: '/api/ktt_group/activity_goods/weak_auth/query_category',
                        $c: true,
                        $s: true,
                        data: {
                            activityNo: that.$query.collection_activity_no,
                            goodsStatus: t,
                            keyword: ''
                        }
                    })
                )
            ).catch(i.e),
            function (e) {
                if (Array.isArray(e)) {
                    var t = {};
                    e.forEach((e) => {
                        var a = (0, i.k)(e || {}, 'result.categoryNameList');
                        if (a) {
                            a.forEach((e) => {
                                t[e] || (t[e] = 1);
                            });
                        }
                    });
                    return Object.keys(t);
                }
                return [];
            }
        );
    }),
    fetchData: (0, i._)(function () {
        var that = this;
        var { foreign_goods_id: t } = that.$query;
        that.fetchTab();
        return (0, i.D)(function () {
            if (t) {
                return (0, i.f)(that.fetchGoodsInfo(t), function (t) {
                    that.gp(null == t ? void 0 : t.categoryInfo);
                });
            }
        });
    }),
    getDefaultCategoryId(e) {
        var t = '';
        e.forEach((e) => {
            var { isSysDefault: a, tabKey: i } = e;
            if (a) {
                t = i;
            }
        });
        return t;
    },
    fetchTab: (0, i._)(function () {
        var that = this;
        return (0, i.f)(that.$baseRequest(o.I).catch(i.e), function (t) {
            if (t && t.success) {
                var {
                    result: { list: a }
                } = t;
                var i = a.map((e) => {
                    var { isSysDefault: t, categoryId: a, categoryName: i } = e;
                    return {
                        value: i,
                        tabKey: '' + a,
                        isSysDefault: t
                    };
                });
                var s = {
                    tabBarList: i
                };
                that.isEdit ||
                    Object.assign(s, {
                        categoryId: that.getDefaultCategoryId(i)
                    });
                that.setData(s);
            }
        });
    }),
    onGoodsBlur(e) {
        var { name: t } = e.currentTarget.dataset;
        var a = e.detail.value;
        if (a) {
            var i = '';
            'description' === t && a.length > o.P ? (i = '商品描述最多' + o.P + '个字') : 'goodsName' === t && a.length >= 120 && (i = '商品名称不能超过120个字');
            if (i) {
                this.showToast(i);
            }
        }
    },
    onGoodsNameFocus(e) {
        var { value: t } = (0, i.g)(e);
        if (t && t.length > 28) {
            this.showToast('建议商品名称最多28个字');
        }
    },
    onChangeGoodsValue(e) {
        var { name: a } = e.currentTarget.dataset;
        var { value: i } = e.detail;
        if (['categoryId'].includes(a) || !this.checkHelpSell()) {
            if ('skuList[0].totalQuantity' === a) {
                if (i > o._) {
                    i = o._;
                    this.showToast('库存最大限制' + o._);
                }
                var s = (i = '' === i ? o.U : parseInt(i, 10)) >= o.U ? 1 : 0;
                this.setData({
                    'skuList[0].quantityType': s,
                    quantityType: s,
                    totalQuantity: i
                });
            }
            this.setData(t({}, a, i));
        }
    },
    handleImageChange(e) {
        var t = (0, i.g)(e, 'imageUrls') || [];
        this.setData({
            imageUrls: t
        });
    },
    validateGoodsSuccess() {
        var {
            goodsName: e,
            description: t = '',
            imageUrls: a,
            skuList: s,
            marketPriceYuan: l,
            goodsActivityType: n,
            spikeEndTime: c,
            isMallGoods: u,
            groupType: h,
            mallHelpSellEnable: p,
            enableHelpSell: m,
            helpSellCommission: v,
            helpSellProportion: g,
            maxHelpSellProportion: f,
            priceInterval: y,
            categoryInfo: I,
            isHelpSell: S
        } = this;
        var T = new i.bN();
        T.add('required', e, '请填写商品名称');
        T.add('maxLength', e, 120, '商品名称最大长度不能超过120个字符');
        S || T.add('required', null == I ? void 0 : I.catId, '请选择商品品类');
        T.add('required', a.length, '请上传商品图片');
        T.add('maxLength', a, 9, '请最多上传9张商品图片');
        if (1 === (s || []).length) {
            var { priceInYuan: L, totalQuantity: _, soldQuantity: k = 0, reserveQuantity: D = 0, quantityType: M, costPriceInYuan: b } = s[0];
            T.add('required', L, '请填写商品价格');
            T.add('shouldBePrice', L, '请输入正确价格');
            T.add('maxValue', L, 500000, '价格过高');
            (u && h !== r.G.normal) || this.addCostPriceValidator(b, T);
            T.add('minValue', _ - k - D, 0, '库存需大于等于0');
            T.add('onlyNumber', _, '库存输入不正确');
            if (1 !== M) {
                T.add('maxValue', _, o._, '库存最大限制' + o._);
            }
        }
        this.gv(T);
        if (t) {
            T.add('maxLength', t, o.P, '商品描述最大不能超过' + o.P + '个字符');
        }
        if (l) {
            T.add('shouldBePrice', l, '请输入正确的划线价');
            T.add('maxValue', l, 500000, '划线价过高');
        }
        if (n === d.G.SPIKE) {
            T.add('minValue', c, (0, i.am)(), '秒杀结束时间需晚于当前时间');
        }
        if (p && m) {
            T.add('required', g, '请设置佣金比例');
            T.add('maxValue', g, f, '佣金比例最高不可超过' + f + '%');
            var C = s.length > 1 ? y[0] : s[0].priceInYuan;
            T.add('minValue', C, 0.1, '商品价格低于0.1元，暂不支持分佣');
            var $ = this.getLowestCommision(g || 0);
            T.add('minValue', $, 0.01, '最小结算佣金不小于0.01元');
            T.add('minValue', $, 0.01, '结算佣金不得低于0.01元');
            if (1 === s.length && s[0].priceInYuan && v) {
                var q = ((parseFloat(s[0].priceInYuan) * parseFloat(g)) / 100).toFixed(2);
                var P = parseFloat(v).toFixed(2);
                T.add('equal', q, P, '佣金和佣金率不匹配');
            }
        }
        var w = T.validate();
        return !w || (this.showToast(w), false);
    },
    checkPriceInYuanBeforeHelpSellCommission() {
        var e;
        var { skuList: t } = this;
        var a = !t || !t.length || (t && 1 === t.length && !(null === (e = t[0]) || void 0 === e ? void 0 : e.priceInYuan));
        if (a) {
            this.$showToast({
                title: '请先输入价格'
            });
        }
        return a;
    },
    handleHelpSellCommissionChange(e) {
        var t;
        var { value: a } = e.detail;
        var { skuList: i } = this;
        if (i && 1 === i.length) {
            var s = ((100 * a) / (100 * parseFloat(null === (t = i[0]) || void 0 === t ? void 0 : t.priceInYuan))) * 100;
            this.setData({
                helpSellCommission: a
            });
            this.setData({
                helpSellProportion: s
            });
        }
    },
    handleHelpSellProportionChange(e) {
        var t;
        var a;
        var { value: s } = e.detail;
        var { helpSellProportion: o } = this;
        if (!isNaN(parseFloat(s)) && (null == s ? void 0 : s.indexOf('.')) && ((null == s ? void 0 : s.split('.')[1]) || '').length > 3) {
            this.$showToast({
                title: '百分比精确到小数点后3位'
            });
            return void this.setData({
                helpSellProportion: o
            });
        }
        this.setData({
            helpSellProportion: s
        });
        var { skuList: l } = this;
        if (l && (null === (t = l[0]) || void 0 === t ? void 0 : t.priceInYuan)) {
            var r = i.N.price((s * parseFloat(null === (a = l[0]) || void 0 === a ? void 0 : a.priceInYuan)) / 100);
            this.setData({
                helpSellCommission: r
            });
        }
    },
    handleHelpSellProportionInputBlur(e) {
        var t;
        var a;
        var { value: i } = e.detail;
        var { maxHelpSellProportion: s } = this;
        if (parseFloat(i || 0) > s) {
            this.$showToast({
                title: '佣金比例最高不可超过' + s + '%'
            });
            this.setData({
                helpSellProportion: s
            });
            var { skuList: o } = this;
            if (o && 1 === o.length && !isNaN(parseFloat(null === (t = o[0]) || void 0 === t ? void 0 : t.priceInYuan))) {
                this.setData({
                    helpSellCommission: ((s * (100 * parseFloat(null === (a = o[0]) || void 0 === a ? void 0 : a.priceInYuan))) / 10000).toFixed(2)
                });
            }
        }
    },
    handleHelpSellCommissionInputBlur(e) {
        var t;
        var a;
        var { value: i } = e.detail;
        var { skuList: s } = this;
        if (s && 1 === s.length) {
            var o = ((100 * i) / (100 * parseFloat(null === (t = s[0]) || void 0 === t ? void 0 : t.priceInYuan))) * 100;
            var { maxHelpSellProportion: l } = this;
            if (o > l) {
                this.$showToast({
                    title: '佣金比例最高不可超过' + l + '%'
                });
                return void this.setData({
                    helpSellProportion: l,
                    helpSellCommission: ((l * parseFloat(null === (a = s[0]) || void 0 === a ? void 0 : a.priceInYuan)) / 100).toFixed(2)
                });
            }
        }
    },
    goToSupplyMall() {
        var { helpSellMallInfo: e } = this;
        (0, i.O)({
            url: i.L.captainShop,
            params: {
                collection_activity_no: e.activityNo
            }
        });
    },
    handleConfirm: (0, i.t)(function () {
        if (this.validateGoodsSuccess() && this.validateQualification()) {
            this.confirmInfo();
        }
    }, 1000),
    handleXcMaterialImport: (0, i.t)(function () {
        (0, i.O)({
            url: i.L.xcMaterialLibrary,
            params: {
                back_import: 1,
                hide_xc_config_choose: 1,
                only_material: '',
                import_goods: '1',
                import_material: '',
                show_price: '1',
                singular: '1',
                import_text: '导入商品'
            }
        });
    }, 1000),
    getActivityNo() {
        var { collection_activity_no: e } = this.$query;
        return e;
    },
    checkXcMaterialSpec() {
        var e;
        var t = true;
        var a = '';
        var { specIdsMapSku: i } = this;
        var { skuList: s = [] } = this.formatMallData(this.getSubmitData());
        if (Array.isArray(s)) {
            var o = s.findIndex((e) => !((null == e ? void 0 : e.price) > 0));
            var l = null === (e = s[o]) || void 0 === e ? void 0 : e.specIdList;
            if (Array.isArray(l)) {
                var r = l.reduce((e, t) => (i || {})[t].showSpecName + e, '');
                if (o > -1) {
                    t = false;
                    a = '规格' + r + '价格必须大于0';
                }
            }
        }
        return {
            success: t,
            errMsg: a
        };
    },
    _importGoodsList(e) {
        var { goodsLibraryList: t = [], deleteForeignGoodsIdList: a = [] } = e;
        if (((t && t.length) || a.length) && t.length) {
            var [{ goodsId: i, goodsName: s = '', description: o, imageUrls: l, videoList: r, minPriceYuan: n, maxPriceYuan: d, skuList: c }] = t;
            this.solvePriceAndSpec(c, n, d);
            this.setData({
                goodsName: s,
                description: o,
                imageUrls: l.map((e) => ({
                    type: 'add',
                    url: e
                })),
                videoList: r,
                foreignGoodsId: i
            });
        }
    },
    solvePriceAndSpec(e, t, s) {
        if (e.length > 0) {
            var l = [e[0].price, e[0].price];
            var r = {};
            var n = e.map((e) => {
                var t;
                var s;
                var o;
                var n;
                var d;
                if ('number' == typeof e.price) {
                    l[0] = Math.min(e.price, l[0]);
                }
                if ('number' == typeof e.price) {
                    l[1] = Math.max(e.price, l[1]);
                }
                var c = Array.isArray(null == e ? void 0 : e.specList) && (null === (t = null == e ? void 0 : e.specList) || void 0 === t ? void 0 : t.length) > 0;
                var u = c
                    ? {
                          showParentName: null === (s = null == e ? void 0 : e.specList[0]) || void 0 === s ? void 0 : s.parentName,
                          showSpecName: null === (o = null == e ? void 0 : e.specList[0]) || void 0 === o ? void 0 : o.name,
                          specIdList: [null === (n = null == e ? void 0 : e.specList[0]) || void 0 === n ? void 0 : n.specId]
                      }
                    : {
                          specIdList: []
                      };
                var h = a(
                    a(a({}, e), u),
                    {},
                    {
                        specDetailList: null == e ? void 0 : e.specList,
                        priceInYuan: i.N.price(e.price, 100),
                        quantity: (null == e ? void 0 : e.quantity) || 10000000,
                        totalQuantity: 10000000
                    }
                );
                if (c) {
                    r[null === (d = null == e ? void 0 : e.specList[0]) || void 0 === d ? void 0 : d.specId] = h;
                }
                return h;
            });
            l = l.map((e) => i.N.price(e, 100));
            var { skuInfoList: d } = (0, o.D)(
                e.map((e) =>
                    a(
                        a({}, e),
                        {},
                        {
                            quantity: e.totalQuantity
                        }
                    )
                )
            );
            this.setData({
                skuList: n,
                skuInfoList: d,
                priceInterval: l,
                specIdsMapSku: r || {}
            });
        } else {
            if (t === s) {
                this.setData({
                    'skuList[0].priceInYuan': t
                });
            }
        }
    },
    goodsUpdateWithMall: (0, i._)(function () {
        var e;
        var t;
        var a;
        var s = false;
        var that = this;
        var { isEdit: l, isHelpSell: r } = that;
        var n = {
            url: '/api/ktt_group/activity_goods/create',
            $c: true,
            $s: true,
            $e: true
        };
        if (l) {
            n = {
                url: '/api/ktt_group/activity_goods/modify',
                $c: true,
                $s: true,
                $e: true
            };
        }
        return (0, i.d)(
            function () {
                if (r) {
                    n = {
                        url: '/api/ktt_group/activity_goods/modify_help_sell_goods',
                        $c: true,
                        $s: true
                    };
                    var { categoryId: t, id: a } = that;
                    var l = that.getCategoryInfoById(t).value || (0, i.k)(that.tabBarList, '0.value') || y;
                    return (0, i.f)(
                        that.$baseRequest(n, {
                            activityNo: that.$query.collection_activity_no,
                            goodsId: a,
                            categoryName: l
                        }),
                        function (t) {
                            if (null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.alterResult) {
                                var a = {
                                    result: {
                                        goodsCommitList: [that.formatMallData(that.getSubmitData())]
                                    },
                                    success: true
                                };
                                s = true;
                                return a;
                            }
                            s = true;
                        }
                    );
                }
            },
            function (e) {
                return s
                    ? e
                    : (0, i.f)(
                          that
                              .$baseRequest(n, {
                                  goodsList: [that.formatMallData(that.getSubmitData())],
                                  activityNo: that.$query.collection_activity_no
                              })
                              .catch((e) => {
                                  that.handleCreateHelpSellError(e);
                              }),
                          function (e) {
                              if (e && e.success) {
                                  var s =
                                      (null === (a = null === (t = e.result) || void 0 === t ? void 0 : t.goodsCommitList) || void 0 === a
                                          ? void 0
                                          : a.reduce((e, t) => {
                                                var { checkMessage: a, goodsName: s, failGoodsId: o } = t;
                                                var l = '【' + (o ? '商品ID：' + o + '，' : '') + '商品名称：' + (0, i.eR)(s, 10) + '】' + a;
                                                var r = e + ((null == e ? void 0 : e.length) ? ', ' : '') + l;
                                                return r.length <= 200 ? r : e;
                                            }, '')) || '';
                                  return that.checkReady(1, s);
                              }
                          }
                      );
            }
        );
    }),
    checkReady(e, t) {
        if (void 0 === e) {
            e = 1;
        }
        var { isEdit: a } = this;
        var s = t || (a ? '修改' : '创建') + '失败，请稍后再试';
        return new Promise((o, l) => {
            var that = this;
            try {
                if (e > 50) {
                    this.$hideLoading();
                    this.$showModal({
                        title: s,
                        showCancel: false
                    });
                    return l();
                }
                setTimeout(
                    (0, i._)(function () {
                        return that.$unLoad
                            ? l()
                            : (0, i.f)(
                                  that
                                      .$baseRequest({
                                          url: '/api/ktt_group/activity_goods/query_alter',
                                          $c: true,
                                          $s: true,
                                          data: {
                                              activityNo: that.$query.collection_activity_no,
                                              alterType: a ? 2 : 1
                                          }
                                      })
                                      .catch(i.e),
                                  function (a) {
                                      var n = (0, i.k)(a || {}, 'result.status');
                                      return 1 === n
                                          ? o(that.checkReady(e + 1, t))
                                          : 2 === n
                                          ? o(a)
                                          : (that.$hideLoading(),
                                            that.$showModal({
                                                content: s,
                                                showCancel: false
                                            }),
                                            l());
                                  }
                              );
                    }),
                    1000
                );
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                this.$hideLoading();
                this.$showModal({
                    content: s,
                    showCancel: false
                });
                l(e);
            }
        });
    },
    formatMallData(t) {
        var { description: s, imageUrls: o, id: l, categoryId: r, weight: n } = t;
        var c = e(t, g);
        var { spikeStartTime: u, spikeEndTime: h, goodsActivityType: p, isHelpSell: m, isSupply: v } = this;
        var f = m
            ? {
                  mallSupplyGoodsConfig: {
                      enableHelpSell: true
                  }
              }
            : {};
        if (p === d.G.SPIKE && h <= u) {
            throw (
                ((0, i.h)({
                    title: '秒杀结束时间需晚于秒杀开始时间'
                }),
                new i.bq({
                    errMsg: '秒杀结束时间需晚于秒杀开始时间'
                }))
            );
        }
        var I = this.getCategoryInfoById(r).value || (0, i.k)(this.tabBarList, '0.value') || y;
        return a(
            a({}, c),
            {},
            {
                goodsDesc: s,
                goodsImageUrlList: o,
                goodsId: l,
                categoryName: I === y && p === d.G.SPIKE ? '秒杀' : I,
                sourceType: 0,
                goodsActivityType: p,
                spikeStartTime: u,
                spikeEndTime: h,
                weight: Math.round(1000 * n) || 0,
                costTemplateId: this.costTemplateId || 0
            },
            f
        );
    },
    getCategoryInfoById(e) {
        var { tabBarList: t } = this;
        return (
            t.filter((t) => {
                var { tabKey: a } = t;
                return a === e;
            })[0] || {}
        );
    },
    confirmInfo: (0, i._)(function () {
        var e;
        var t = false;
        var that = this;
        var { isMallGoods: o, isEdit: l, isHelpSell: r } = that;
        return (0, i.d)(
            function () {
                if (o) {
                    return (0, i.f)(that.checkProtocol(false, r ? i.c8 : i.c9), function (e) {
                        e || (t = true);
                    });
                }
            },
            function (r) {
                return t
                    ? r
                    : ((0, i.i)({
                          mask: true
                      }),
                      (0, i.d)(
                          function () {
                              if (o) {
                                  var { success: t, errMsg: a } = that.checkXcMaterialSpec();
                                  return (0, i.D)(function () {
                                      if (t) {
                                          return (0, i.f)(that.goodsUpdateWithMall().catch(i.e), function (t) {
                                              e = t;
                                          });
                                      }
                                      e = {
                                          success: t,
                                          errMsg: a
                                      };
                                  });
                              }
                              return (0, i.f)(that.goodsUpdateWithLibrary().catch(i.e), function (t) {
                                  e = t;
                              });
                          },
                          function () {
                              if (e && e.success) {
                                  var { result: t } = e;
                                  (0, i.j)();
                                  (0, i.h)({
                                      title: l ? '编辑成功' : '添加成功',
                                      icon: 'none'
                                  });
                                  i.J.trigger(
                                      129,
                                      o
                                          ? (0, i.k)(t, 'goodsCommitList[0]')
                                          : a(
                                                a({}, t.goodsMaterial),
                                                {},
                                                {
                                                    skuList: t.goodsMaterial.skuList.map((e) =>
                                                        a(
                                                            a({}, e),
                                                            {},
                                                            {
                                                                totalQuantity: e.quantity
                                                            }
                                                        )
                                                    )
                                                }
                                            )
                                  );
                                  setTimeout(() => {
                                      (0, i.dy)();
                                  }, 1500);
                              } else {
                                  (0, i.j)(true);
                                  if (null == e ? void 0 : e.errMsg) {
                                      (0, i.h)({
                                          title: e.errMsg
                                      });
                                  }
                              }
                          }
                      ));
            }
        );
    }),
    showToast(e, t) {
        if (void 0 === t) {
            t = 1500;
        }
        this.$showToast({
            title: e,
            duration: t
        });
    },
    handleTabBarListChange(e) {
        var t = (0, i.g)(e, 'value');
        this.setData({
            tabBarList: t
        });
    },
    handleCommissionTap() {
        this.checkHelpSell() || this.checkPriceInYuanBeforeHelpSellCommission();
    },
    goToSetSpec(e) {
        if (!this.checkHelpSell()) {
            var { from: t, addNew: s } = (0, i.g)(e);
            var { skuInfoList: l, specIdsMapSku: r, quantitySynchronize: n, isMallGoods: d, categoryInfo: c } = this || {};
            var u = (0, i.dB)(l || []);
            var h = (0, i.dB)(r || {});
            i.J.cancel(139);
            i.J.trigger(139, {
                skuInfoList: u,
                specIdsMapSku: h,
                quantitySynchronize: n,
                goodsPropDataMp: this.getGoodsPropertyData() || {},
                editConfig: d
                    ? {
                          showCostPrice: false,
                          showExternalSkuId: false
                      }
                    : {},
                useGoodsIdentifier: !s && (this.useGoodsIdentifier || 'identifier' === t),
                isMallGoods: d,
                categoryInfo: c
            });
            if (this.cancelSetSkuToCreateActivityV2) {
                this.cancelSetSkuToCreateActivityV2();
            }
            this.cancelSetSkuToCreateActivityV2 = i.J.listen(141, (e) => {
                var { skuList: i = [], useGoodsIdentifier: l } = e;
                var {
                    skuList: r,
                    quantityType: n,
                    skuInfoList: d
                } = (0, o.D)(
                    i.map((e) =>
                        a(
                            a({}, e),
                            {},
                            {
                                quantity: e.totalQuantity
                            }
                        )
                    )
                );
                var c = this.formatSkuInfoList(r);
                'identifier' === t || s || (this.useGoodsIdentifier = l);
                this.setData(
                    a(
                        a({}, c),
                        {},
                        {
                            quantityType: n,
                            skuInfoList: d
                        }
                    )
                );
            });
            (0, i.O)({
                url: i.L.multipleSpecSet
            });
        }
    },
    gotoSetDiscount() {
        var that = this;
        if (!this.checkHelpSell()) {
            i.J.listenOnce(94, function (t) {
                if (void 0 === t) {
                    t = {};
                }
                that.setData({
                    promoInfo: t
                });
                i.J.cancelEvent(94);
            });
            var { promoInfo: t } = this;
            (0, i.O)({
                url: i.L.mallDiscountList,
                params: {
                    collection_activity_no: this.$query.collection_activity_no,
                    discount_activity_no: t.promotionEventSn || ''
                }
            });
        }
    },
    handleIntroInput(e) {
        var { value: t } = (0, i.g)(e);
        this.setData({
            description: t
        });
    },
    onGoodsSkuSpecBlur: (0, i._)(function (e) {
        var that = this;
        var { value: s } = (0, i.g)(e);
        var { skuInfoList: o } = that;
        var { parentName: l, specList: r } = (o || [])[0] || {};
        var { specId: n } = (r || [])[0] || {};
        var d = l || '默认规格';
        var c = {};
        return (0, i.d)(
            function () {
                if (s) {
                    return (0, i.f)(that.createOneSkuSpec(t({}, d, [s])), function (e) {
                        c = e;
                    });
                }
            },
            function () {
                var e = c[d] || [];
                if ((e[0] || {}).specId !== n) {
                    var t = e.length
                        ? [
                              {
                                  parentName: d,
                                  specList: e
                              }
                          ]
                        : [];
                    that.setData({
                        'skuList[0].skuMaterialId': '',
                        'skuList[0].specList': e,
                        'skuList[0].specIdList': e.slice(0, 1).map((e) => e.specId),
                        skuInfoList: t
                    });
                }
            }
        );
    }),
    createOneSkuSpec: (0, i._)(function (e) {
        this.$showLoading({
            title: '加载中',
            mask: true
        });
        return (0, i.f)(
            (0, o.C)(e)
                .then((e) => ((0, i.j)(), e))
                .catch((e) => {
                    throw ((0, i.j)(), e);
                }),
            function (e) {
                return e || {};
            }
        );
    }),
    onQuantityBlur(e) {
        var { quantityValue: t } = (0, i.g)(e);
        /^[0-9]*$/.test(t) || this.showToast('该规格商品库存不正确，请调整');
    },
    onPriceModifyBlur(e) {
        this.handleStandardBlur(e);
        var { path: t } = (0, i.g)(e);
        var a = (0, i.k)(this, t);
        this.setData({
            priceInterval: [a, a]
        });
        var { helpSellCommission: s, mallHelpSellEnable: o, enableHelpSell: l, helpSellProportion: r, skuList: n } = this;
        if (o && l) {
            parseFloat(a) < 0.1
                ? (this.setData({
                      enableHelpSell: false,
                      helpSellCommission: '',
                      helpSellProportion: ''
                  }),
                  this.$showToast({
                      title: '商品价格低于0.1元，暂不支持分佣'
                  }))
                : r && 1 === n.length
                ? this.setData({
                      helpSellCommission: (a * r) / 100
                  })
                : s &&
                  !r &&
                  this.setData({
                      helpSellProportion: s / a
                  });
        }
    },
    onMarketPriceBlur(e) {
        this.handleStandardBlur(e);
        this.M(e);
    },
    setValidValue(e, t) {
        var { value: s } = (0, i.g)(e);
        if ('float' === t) {
            s = parseFloat(s) || 0;
        }
        this.onChangeGoodsValue(
            a(
                a({}, e),
                {},
                {
                    detail: a(
                        a({}, e.detail),
                        {},
                        {
                            value: s
                        }
                    )
                }
            )
        );
    },
    appendVideoByUnique(e) {
        var { url: t, localCover: a, tmpFilePath: s } = (0, i.g)(e);
        this.setData({
            videoList: [
                {
                    videoUrl: t,
                    localCover: a,
                    tmpFilePath: s
                }
            ]
        });
    },
    handleDeleteVideo() {
        this.setData({
            videoList: []
        });
    },
    goToTemplate() {
        this.checkHelpSell() ||
            (this.$eventChannel.cancel(73),
            this.$addNextShowCallback(() => {
                this.$eventChannel.once(73, (e) => {
                    var { templateId: t = 0, templateDesc: a = '', isDefault: i } = e;
                    var s = t || o.X.templateId;
                    this.setData({
                        costTemplateId: s,
                        costTemplateName: s === o.X.templateId ? o.X.mallTemplateName : a,
                        isDefault: i
                    });
                });
            }),
            (0, i.O)({
                url: i.L.deliverManage,
                params: {
                    cost_template_id: this.costTemplateId,
                    create_mall_template: 1,
                    is_from_goods: 1
                }
            }));
    },
    handleGoodsActivityTypeChange(e) {
        var { value: t } = (0, i.g)(e);
        this.setData({
            goodsActivityType: t ? d.G.SPIKE : d.G.NORMAL
        });
    },
    onGoodsStartTimeChange(e) {
        var { value: t } = (0, i.g)(e);
        this._initTime({
            spikeEndTime: this.spikeEndTime,
            spikeStartTime: (0, c.f)(t)
        });
    },
    onGoodsEndTimeChange(e) {
        var { value: t } = (0, i.g)(e);
        this._initTime({
            spikeEndTime: (0, c.f)(t),
            spikeStartTime: this.spikeStartTime
        });
    },
    handleSwitchTap() {
        if (!this.checkHelpSell()) {
            var e = this.checkLowPrice();
            var { enableHelpSell: t } = this;
            (e && !t) ||
                this.setData({
                    enableHelpSell: !t,
                    helpSellProportion: void 0,
                    helpSellCommission: void 0
                });
        }
    },
    checkHelpSell() {
        var { isHelpSell: e } = this;
        if (e) {
            this.$showToast({
                title: '商品为帮卖商品，仅支持修改分类'
            });
        }
        return e;
    },
    checkLowPrice() {
        var { skuList: e, priceInterval: t } = this;
        var a = e.length > 1 ? t[0] : e[0].priceInYuan;
        var i = ('number' == typeof a ? a : parseFloat(a)) < 0.1;
        if (i) {
            this.$showToast({
                title: '商品价格低于0.1元，暂不支持分佣'
            });
        }
        return i;
    },
    getLowestCommision(e) {
        var { skuList: t, priceInterval: a } = this;
        var i = t.length > 1 ? a[0] : t[0].priceInYuan;
        return (e / 100) * ('number' == typeof i ? i : parseFloat(i));
    },
    handleChangeQuantitySync(e) {
        if (!this.checkHelpSell()) {
            var { preQuantitySynchronize: t } = this;
            t
                ? this.$showToast({
                      title: '已开启库存同步的商品不能取消'
                  })
                : this.setDataBooleanChange(e);
        }
    },
    addImage: (0, i._)(function () {
        var that = this;
        var { imageUrls: t } = that;
        return (0, i.a8)(
            (0, i.bH)(9 - t.length, {
                anti: true,
                area: 1048576,
                gifEnable: true,
                onSizeChange: (a) => {
                    that.setData({
                        imageUrls: [...t, ...a]
                    });
                }
            }).catch(i.e)
        );
    }),
    changeImage: (0, i._)(function (e) {
        var that = this;
        var a = (0, i.g)(e, 'index');
        var { imageUrls: s } = that;
        var o = [...s];
        return (0, i.f)(
            (0, i.bH)(1, {
                area: 1048576,
                anti: true,
                gifEnable: true
            }).catch(i.e),
            function (e) {
                if ((e = e || []) && e[0]) {
                    o.splice(a, 1, e[0]);
                    that.setData({
                        imageUrls: o
                    });
                }
            }
        );
    }),
    deleteGallery(e) {
        var t = (0, i.g)(e, 'index');
        var { imageUrls: a } = this;
        var s = [...a];
        s.splice(t, 1);
        this.setData({
            imageUrls: s
        });
    },
    handleGalleryUrlChange(e) {
        var { galleryUrl: t } = (0, i.g)(e);
        this.setData({
            imageUrls: t
        });
    },
    changeShowSelectCategoryPanel() {
        var { isHelpSell: e, isDroneRegulatedGoods: t } = this;
        e
            ? this.$showToast({
                  title: '帮卖商品不能修改品类'
              })
            : t
            ? this.$showToast({
                  title: '该商品发布后不支持修改品类与基本信息'
              })
            : this.setData({
                  showSelectCategoryPanel: true
              });
    }
});
</script>
<style>
.dpk {
    align-items: center;
    border-bottom: 1px solid #f4f4f4;
    display: flex;
    font-size: 32rpx;
    justify-content: space-around;
    line-height: 44rpx;
    padding: 24rpx 32rpx;
}
.dpk .b42 {
    color: #151516;
    flex-shrink: 0;
    width: 176rpx;
}
.dpk .c2w {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    line-height: 52rpx;
}
.dpk .c2w,
.dpk .c2w .c {
    flex-grow: 1;
}
.dpk .c2w .dpl {
    display: flex;
    flex-grow: 1;
}
.dpk .c2w .dpl .dpm {
    background-color: rgba(7, 193, 96, 0.08);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 26rpx;
    line-height: 28rpx;
    margin-right: 16rpx;
    padding: 12rpx 16rpx;
}
.dpk .d {
    flex-shrink: 0;
    margin-left: 8rpx;
}
v,
view {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
.dr3 {
    padding-bottom: calc(162rpx + env(safe-area-inset-bottom));
}
.dr4 {
    align-items: center;
    background-color: #fff;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    margin-bottom: 16rpx;
    padding: 30rpx 32rpx;
}
.dr4 .left {
    flex: 1;
}
.dr4 .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 12rpx;
}
.bkd {
    background-color: #fff;
    margin-bottom: 16rpx;
}
.dot {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    min-height: 96rpx;
    padding: 24rpx 32rpx;
    position: relative;
}
.dot.category-item {
    border-top: none;
    min-height: 42rpx;
    padding: 0;
}
.dot.dr5 {
    display: block;
    height: auto;
    padding: 32rpx;
}
.dot.dr6,
.dot.dr6 .right {
    justify-content: flex-start;
}
.dot.dr6 .right .dr7 {
    text-align: left;
}
.dot.dr6 .right .dr8 {
    margin: -6rpx 0;
}
.dot .dod,
.dot .doe {
    height: 118rpx;
    width: 118rpx;
}
.dot .dr9 {
    align-items: center;
    display: flex;
    position: relative;
    width: 400rpx;
}
.dot .dr9 .dr_ {
    color: #58505b;
    font-size: 30rpx;
    line-height: 44rpx;
    padding: 0;
    width: 100%;
}
.dot .dr- {
    font-size: 26rpx;
}
.dot .a_h,
.dot .dr- {
    color: #58595b;
    margin-top: 16rpx;
}
.dot .a_h {
    font-size: 30rpx;
    line-height: 42rpx;
    max-height: 376rpx;
    white-space: pre-wrap;
    width: 100%;
    word-break: break-all;
}
.dot .dof {
    margin-top: 16rpx;
}
.dot .b91 {
    align-items: center;
    display: flex;
}
.dot .b91 .dol {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.dot .b91 .dol text {
    color: #58595b;
}
.dot .bfw {
    flex-shrink: 0;
    line-height: 1;
    white-space: nowrap;
    width: 176rpx;
}
.dot .bfw .dsa {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 12rpx;
    white-space: nowrap;
}
.dot .dok {
    color: #ff6722;
    font-size: 28rpx;
    margin-left: 4rpx;
}
.dot .right {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: flex-end;
    width: 300rpx;
}
.dot .right .btn {
    border-radius: 4rpx;
    color: #58505b;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 40rpx;
    margin-right: 20rpx;
    position: relative;
    text-align: center;
    transition: all 0.5s;
    width: 72rpx;
}
.dot .right .btn:not(.b4-)::after {
    border: 2rpx solid #58505b;
    border-radius: 8rpx;
    box-sizing: border-box;
    content: '';
    height: 200%;
    left: 0;
    position: absolute;
    top: 0;
    transform: scale(0.5);
    transform-origin: 0 0;
    width: 200%;
}
.dot .right .dr8 {
    color: #58505b;
}
.dot .right input {
    color: #ff6722;
    margin-right: 4rpx;
    width: 100%;
}
.dot .right .dr7 {
    color: #58505b;
    text-align: center;
}
.dot .right .ll {
    color: #ff6722;
}
.dot .right.dsd {
    color: #58505b;
    justify-content: flex-start;
}
.dot .right.dsd input {
    color: #58505b;
}
.dot .right.dsd .c {
    color: #9c9c9c;
}
.dot .right .don {
    bottom: calc(50% - 24rpx);
    color: #07c160;
    font-size: 30rpx;
    position: absolute;
    right: 32rpx;
    white-space: nowrap;
}
.dot .dse {
    color: #58595b;
    max-width: 420rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dot .dsf {
    color: #58505b;
}
.dot .cyy {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    line-height: 94rpx;
    position: absolute;
    right: 32rpx;
    top: 0;
}
.dot .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/756d.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.discount-item .cyy {
    display: flex;
}
.discount-item .cyy .d {
    flex-shrink: 0;
}
.discount-item .cyy .dsi {
    max-width: 428rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dsj {
    align-items: center;
    border-top: 1px solid #f4f4f4;
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx;
    position: relative;
}
.dsj .ag5 {
    color: #151516;
    flex: none;
    font-size: 32rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 32rpx;
    width: 176rpx;
}
.dsj .dsl {
    display: flex;
    flex-direction: row;
    flex-grow: 1;
    justify-content: space-between;
}
.dsj .dsl .dsm {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    word-break: break-all;
}
.dsj .dsl .dsm text {
    color: #58505b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 48rpx;
    max-width: 380rpx;
    word-break: break-all;
}
.dsj .dsl .dsm input {
    font-size: 30rpx;
    text-align: left;
}
.dsj .dsl .dsn {
    align-items: center;
    display: flex;
    flex-shrink: 0;
}
.dsj .dsl .dsn text {
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
}
.vn {
    color: #999;
    font-size: 24rpx;
    line-height: 42rpx;
    margin-top: 24rpx;
    padding: 0 40rpx;
}
.tl {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    box-shadow: 0 0 0 0#f0f0f0;
    left: 0;
    padding: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
    position: fixed;
    right: 0;
    z-index: 10;
}
.tl .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: auto;
}
.tl .dso {
    display: inline-flex !important;
    width: 339rpx;
}
.tl .dso:first-child {
    margin-right: 24rpx;
}
.tl .c_s {
    background: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.c {
    color: #9c9c9c;
}
.dsq .dqd,
.dsr .dqd {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin: 19rpx 0 15rpx;
    padding: 0 32rpx 24rpx;
}
.dsq .dqd ._w,
.dsr .dqd ._w {
    background-color: #9c9c9c;
    height: 1px;
    width: 20rpx;
}
.dsq .dqd .bl_,
.dsq .dqd .cnc,
.dsr .dqd .bl_,
.dsr .dqd .cnc {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    line-height: 72rpx;
    width: 333rpx;
}
.dsq .dqd .bl_ .o_,
.dsq .dqd .cnc .o_,
.dsr .dqd .bl_ .o_,
.dsr .dqd .cnc .o_ {
    color: #ff6722;
}
.dsq .dqd .dss,
.dsr .dqd .dss {
    align-items: center;
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: flex-end;
    line-height: 72rpx;
    max-width: 360rpx;
    min-width: 318rpx;
}
.dsq .dqd .dss .o_,
.dsr .dqd .dss .o_ {
    color: #ff6722;
}
.dst {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-direction: row;
    font-size: 30rpx;
    font-weight: 400;
    justify-content: space-between;
    line-height: 30rpx;
    padding: 18rpx 24rpx;
}
.dst .left {
    width: 120rpx;
}
.dst .right {
    align-items: center;
    display: inline-flex;
}
.dst input {
    color: #ff6722;
    margin-right: 8rpx;
    text-align: right;
}
.dsu {
    background: #fff;
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
    margin-bottom: 24rpx;
    padding: 16rpx;
}
.dsu .dsv {
    background: #f7f7f7;
    border-radius: 8rpx;
    height: 80rpx;
    justify-content: space-between;
    padding: 16rpx 24rpx;
    width: 718rpx;
}
.dsu .dsv,
.dsu .dsv .left,
.dsu .dsv .left .dsw {
    align-items: center;
    display: flex;
}
.dsu .dsv .left .dsw .m4 {
    border-radius: 4rpx;
    height: 48rpx;
    margin-right: 8rpx;
    width: 48rpx;
}
.dsu .dsv .left .dsw .ait {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 392rpx;
}
.dsu .dsv .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 24rpx;
    width: 24rpx;
}
@import '@/packageCreate/e/f/a.css';
</style>
