<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isModify ? '编辑商品' : '添加商品'"></el>
            <v class="d6z">
                <v class="deb" v-if="disableMsg">{{ disableMsg }}</v>
                <v
                    @tap.native="handleEditItemClick($event, { editKey: EditKey.goodsName, message: disableEditGoodsMsg })"
                    class="xe doc"
                    :data-edit-key="EditKey.goodsName"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="doh">
                        <v class="boe">
                            商品名称
                            <text class="dok">*</text>
                        </v>
                        <v class="dol">
                            <text>{{ goodsInfo.goodsName.length || 0 }}</text>
                            /120 (建议商品名称不超过28个字)
                        </v>
                    </v>
                    <v class="d62" v-if="disableEditGoodsMsg || !goodsInfo.goodsConfig[EditKey.goodsName][EditConfigKey.canEdit]">{{ goodsInfo.goodsName }}</v>
                    <textarea
                        autoHeight
                        disableDefaultPadding
                        @blur="handleStandardBlur"
                        @input="GW"
                        class="d62 cut"
                        :data-maxlength="120"
                        data-maxmessage="名称不能超过120个字符"
                        data-path="goodsInfo.goodsName"
                        maxlength="-1"
                        placeholder="请输入商品名称（商品标题组成：商品描述+规格）"
                        placeholderClass="c"
                        :value="goodsInfo.goodsName"
                        v-else
                    ></textarea>
                </v>
                <li
                    @handleCheck="gw($event, { editKey: EditKey.categoryInfo, message: disableEditGoodsMsg })"
                    @select="changeShowSelectCategoryPanel($event, { editKey: EditKey.categoryInfo, message: disableEditGoodsMsg })"
                    :canPassQualification="canPassQualification"
                    :checkType="qualificationCheckType"
                    :data-edit-key="EditKey.categoryInfo"
                    :data-message="disableEditGoodsMsg"
                    :missingQualificationAuditing="missingQualificationAuditing"
                    :qualificationMsg="qualificationMsg"
                    :showCategoryName="goodsInfo.showCategoryName"
                ></li>
                <v
                    @tap.native="handleEditItemClick($event, { editKey: EditKey.picUrlList, message: disableEditGoodsMsg })"
                    class="xe doc"
                    :data-edit-key="EditKey.picUrlList"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="dog">
                        <v class="doh">
                            <v class="boe">
                                商品图片
                                <text class="dok">*</text>
                            </v>
                            <v class="dol">
                                <text>{{ goodsInfo.galleryUrl.length }}</text>
                                /9 (长按拖拽可调整顺序)
                            </v>
                        </v>
                        <v @tap.native.stop.prevent="handleGoToImgMarkSet" class="don" v-if="goodsInfo.goodsConfig[EditKey.imgMarkEntry][EditConfigKey.canEdit]">
                            <e @onImpr="GV"></e>
                            {{ goodsInfo.imageMark && goodsInfo.imageMark.markId ? '修改' : '添加' }}图片装饰
                        </v>
                    </v>
                    <v class="dof">
                        <ee
                            @addImage="handleAddImage"
                            @changeImage="handleChangeImage"
                            @deleteGallery="handleDeleteGallery"
                            @onGalleryUrlChange="handleGalleryUrlChange"
                            :canEdit="goodsInfo.goodsConfig[EditKey.picUrlList][EditConfigKey.canEdit] && !disableEditGoodsMsg"
                            :countOneLine="5"
                            :galleryUrl="goodsInfo.galleryUrl"
                            :grap="24"
                            imgClass="doe"
                            itemClass="dod"
                            :itemBorderRadius="6"
                            :itemHeight="118"
                            :itemWidth="118"
                            :length="9"
                            :markInfo="goodsInfo.imageMark"
                        ></ee>
                    </v>
                </v>
                <v
                    @tap.native="GT($event, { editKey: EditKey.priceInYuan, message: disableEditGoodsMsg })"
                    class="xe"
                    :data-edit-key="EditKey.priceInYuan"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="boe">
                        <text v-if="isSupplyChain || (activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && commissionConfigType === COMMISSION_CONFIG_TYPE.FREE_PRICING)">
                            团购价(¥)
                        </text>
                        <text v-else>价格(¥)</text>
                        <text class="dok">*</text>
                    </v>
                    <v class="a-m">
                        <block v-if="goodsInfo.needGoToMulSku">
                            <v class="ll">
                                <block v-if="goodsInfo.priceInterval[0] !== goodsInfo.priceInterval[1]">{{ goodsInfo.priceInterval[0] }}-{{ goodsInfo.priceInterval[1] }}</block>
                                <block v-else>{{ goodsInfo.priceInterval[0] }}</block>
                            </v>
                            <v class="ds4" v-if="isSupplyChain && !goodsInfo.hasLimitPriceSku">
                                <block v-if="!goodsInfo.useSupplyChainPremiun">已设置自定义价格</block>
                                <block v-else-if="goodsInfo.supplyChainPremiun === SUPPLY_CHAIN_PREMIUN">默认{{ SUPPLY_CHAIN_PREMIUN }}%市场价，点击可修改</block>
                                <block v-else>已选{{ goodsInfo.supplyChainPremiun }}%市场价</block>
                            </v>
                        </block>
                        <block v-else>
                            <v>
                                <v
                                    class="dr_ ll"
                                    v-if="
                                        disableEditGoodsMsg ||
                                        !goodsInfo.goodsConfig[EditKey.priceInYuan][EditConfigKey.canEdit] ||
                                        canFreeSignUp ||
                                        goodsInfo.skuList[0].scPriceLimitStatus ||
                                        (goodsInfo.supplierRestrict && goodsInfo.supplierRestrict.isPriceRestrict)
                                    "
                                >
                                    {{ goodsInfo.skuList[0].priceInYuan }}
                                </v>
                                <input
                                    @blur="GO"
                                    @input="L"
                                    class="a_e ll"
                                    data-max="500000"
                                    data-path="goodsInfo.skuList[0].priceInYuan"
                                    data-type="price"
                                    placeholder="请输入价格"
                                    placeholderClass="c"
                                    type="digit"
                                    :value="goodsInfo.skuList[0].priceInYuan"
                                    v-else
                                />
                            </v>
                            <v class="ds4" v-if="isSupplyChain">最高为市场价的{{ maxSupplyChainPremiun }}%</v>
                        </block>
                    </v>
                </v>
                <v
                    @tap.native.stop.prevent="showCategory($event, { editKey: EditKey.category, message: disableEditGoodsMsg })"
                    class="xe"
                    :data-edit-key="EditKey.category"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="boe">商品分类</v>
                    <v class="a-m">{{ goodsInfo.displayCategoryName || goodsInfo.categoryName }}</v>
                    <v class="dom"></v>
                </v>
            </v>
            <v class="d6z" v-if="goodsPropTemplateList.length">
                <lg
                    @changeGoodsPropSelect="gt($event, { tagId: 'goods-property-list' })"
                    :categoryInfo="goodsInfo.categoryInfo"
                    :disableEditGoodsMsg="goodsInfo.goodsConfig[EditKey.categoryInfo][EditConfigKey.disableMessage] || disableEditGoodsMsg"
                    :disabled="disableEditGoodsMsg || !goodsInfo.goodsConfig[EditKey.categoryInfo][EditConfigKey.canEdit] || goodsInfo.isDroneRegulatedGoods"
                    :goodsPropDataMp="goodsPropDataMp"
                    :goodsPropTemplateList="goodsPropTemplateList"
                    id="goods-property-list"
                ></lg>
            </v>
            <v class="d6z">
                <v
                    @tap.native="handleEditItemClick($event, { editKey: EditKey.goodsDesc, message: disableEditGoodsMsg })"
                    class="xe doc"
                    :data-edit-key="EditKey.goodsDesc"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="doh">
                        <v class="boe">商品描述</v>
                        <v class="dol">
                            <text>{{ goodsInfo.goodsDesc.length || 0 }}</text>
                            /{{ PRODUCT_DES }}
                        </v>
                    </v>
                    <textarea
                        autoHeight
                        disableDefaultPadding
                        @blur="handleStandardBlur"
                        @input="GW"
                        class="d62 cut"
                        :data-maxlength="PRODUCT_DES"
                        data-path="goodsInfo.goodsDesc"
                        :disabled="!goodsInfo.goodsConfig[EditKey.goodsDesc][EditConfigKey.canEdit] || disableEditGoodsMsg"
                        maxlength="-1"
                        placeholder="请输入商品具体描述"
                        placeholderClass="c"
                        :value="goodsInfo.goodsDesc"
                    ></textarea>
                </v>
                <v
                    @tap.native="handleEditItemClick($event, { editKey: EditKey.video, message: disableEditGoodsMsg })"
                    class="xe doc"
                    :data-edit-key="EditKey.video"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="doh">
                        <v class="boe">商品视频</v>
                        <v class="dol">
                            <text>{{ goodsInfo.videoList.length }}</text>
                            /1
                        </v>
                    </v>
                    <v class="d61" v-if="goodsInfo.goodsConfig[EditKey.video][EditConfigKey.canEdit] || goodsInfo.videoList[0]">
                        <hv
                            :addHeight="118"
                            :addWidth="118"
                            @add="appendVideoByUnique"
                            @changeMediaInfo="changeMediaInfo"
                            @ended="endedVideoByUnique"
                            @onDelete="handleDeleteVideo"
                            :canEdit="goodsInfo.goodsConfig[EditKey.video][EditConfigKey.canEdit] && !disableEditGoodsMsg"
                            :isPlaying="isPlaying"
                            :itemContent="goodsInfo.videoList[0]"
                            :videoType="2"
                        ></hv>
                    </v>
                </v>
                <v
                    @tap.native="GT($event, { editKey: EditKey.skuInfoList, message: disableEditGoodsMsg })"
                    class="xe"
                    :data-edit-key="EditKey.skuInfoList"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="boe">规格</v>
                    <v class="a-m">
                        <block v-if="goodsInfo.needGoToMulSku">
                            <v class="c2x">
                                <v class="c2z" v-for="(specItem, index) in goodsInfo.skuInfoList" :key="index">
                                    <block v-if="specItem.parentName && specItem.parentName !== '默认规格'">{{ specItem.parentName }}:</block>

                                    <block v-for="(specName, idx) in specItem.specList" :key="idx">{{ idx !== 0 ? ',' : '' }}{{ specName.name }}</block>
                                </v>
                            </v>
                            <v class="dom" v-if="isSupplyChain || disableMsg"></v>
                            <v
                                @tap.native.stop.prevent="GU($event, { editKey: EditKey.skuInfoList })"
                                class="don"
                                :data-edit-key="EditKey.skuInfoList"
                                v-else-if="!disableEditGoodsMsg && goodsInfo.goodsConfig[EditKey.canEditMultiSpecs][EditConfigKey.canEdit]"
                            >
                                修改多规格
                            </v>
                        </block>
                        <v class="c2x" v-else-if="isSupplyChain">
                            <v class="dr_">{{ (goodsInfo.skuInfoList[0].specList[0] && goodsInfo.skuInfoList[0].specList[0].name) || '' }}</v>
                        </v>
                        <block v-else>
                            <v @tap.native="O($event, { message: goodsInfo.disableEditSpecMsg })" class="c2x" :data-message="goodsInfo.disableEditSpecMsg">
                                <v
                                    class="dr_"
                                    v-if="
                                        goodsInfo.disableEditQuantityMsg ||
                                        disableEditGoodsMsg ||
                                        !goodsInfo.goodsConfig[EditKey.skuInfoList][EditConfigKey.canEdit] ||
                                        skuPropertyList.length
                                    "
                                >
                                    {{ goodsInfo.skuInfoList[0].specList[0].name }}
                                </v>
                                <input
                                    @blur="GR"
                                    @input="L"
                                    class="a_e"
                                    data-path="goodsInfo.skuInfoList[0].specList[0].name"
                                    :disabled="goodsInfo.disableEditSpecMsg || !goodsInfo.goodsConfig[EditKey.skuInfoList][EditConfigKey.canEdit]"
                                    placeholder="请输入尺寸，颜色等"
                                    placeholderClass="c"
                                    :value="goodsInfo.skuInfoList[0].specList[0].name"
                                    v-else
                                />
                            </v>
                            <v
                                data-add-new
                                @tap.native.stop.prevent="GU($event, { editKey: EditKey.skuInfoList })"
                                class="don"
                                :data-edit-key="EditKey.skuInfoList"
                                v-if="
                                    !disableEditGoodsMsg &&
                                    goodsInfo.goodsConfig[EditKey.canEditMultiSpecs][EditConfigKey.canEdit] &&
                                    goodsInfo.goodsConfig[EditKey.skuInfoList][EditConfigKey.canEdit]
                                "
                            >
                                添加多规格
                            </v>
                        </block>
                    </v>
                </v>
                <v class="xe" v-if="isSupplyChain && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                    <v class="boe">
                        <text class="bfw">进货价(¥)</text>
                    </v>
                    <v class="a-m">
                        <v class="c2x ll">
                            <block v-if="goodsInfo.costPriceLowYuan !== goodsInfo.costPriceHighYuan">{{ goodsInfo.costPriceLowYuan }}-{{ goodsInfo.costPriceHighYuan }}</block>
                            <block v-else>{{ goodsInfo.costPriceLowYuan }}</block>
                        </v>
                    </v>
                </v>
                <v class="xe" v-else-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && commissionConfigType === COMMISSION_CONFIG_TYPE.FREE_PRICING">
                    <v class="boe">
                        <text class="bfw">进货价(¥)</text>
                    </v>
                    <v class="a-m">
                        <v class="c2x ll">
                            <v>
                                <block v-if="goodsInfo.costPriceYuanInterval[0] !== goodsInfo.costPriceYuanInterval[1]">
                                    {{ goodsInfo.costPriceYuanInterval[0] }}-{{ goodsInfo.costPriceYuanInterval[1] }}
                                </block>
                                <block v-else>{{ goodsInfo.costPriceYuanInterval[0] }}</block>
                            </v>
                        </v>
                    </v>
                </v>
                <v
                    @tap.native="GT($event, { editKey: EditKey.totalQuantity, from: 'quantity', message: disableEditGoodsMsg })"
                    class="xe"
                    :data-edit-key="EditKey.totalQuantity"
                    data-from="quantity"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="boe">库存</v>
                    <v class="a-m">
                        <block v-if="goodsInfo.needGoToMulSku">
                            <v class="c2x">
                                <v>
                                    {{ goodsInfo.skuList.length }}个规格，
                                    <text class="dr4 ll" v-if="goodsInfo.goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">库存同步</text>
                                    <block v-else>
                                        <text v-if="goodsInfo.quantityType === 1">不限</text>
                                        <text v-else>共{{ goodsInfo.totalQuantity }}个</text>
                                    </block>
                                </v>
                                <v class="s- ll">
                                    (
                                    <block v-if="goodsInfo.goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">本团已售</block>
                                    <block v-else>已团</block>
                                    <text class="ll dyk">{{ goodsInfo.totalSoldQuantity || 0 }}</text>
                                    件，
                                    <text v-if="goodsInfo.totalReserveQuantity > 0">
                                        支付中
                                        <text class="ll">{{ goodsInfo.totalReserveQuantity || 0 }}件</text>
                                        ，
                                    </text>
                                    可售卖数量
                                    <text class="ll" v-if="goodsInfo.quantityType === 1">不限</text>
                                    <text class="ll" v-else-if="goodsInfo.goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">{{ goodsInfo.quantity }}件</text>
                                    <text class="ll" v-else>{{ goodsInfo.totalQuantity - (goodsInfo.totalSoldQuantity || 0) - (goodsInfo.totalReserveQuantity || 0) }}件</text>
                                    )
                                </v>
                            </v>
                            <v class="dom"></v>
                        </block>
                        <v class="c2x" v-else>
                            <input
                                @blur="handleTotalQuantityBlur"
                                @input="GN"
                                class="a_e"
                                :disabled="!goodsInfo.goodsConfig[EditKey.totalQuantity][EditConfigKey.canEdit]"
                                placeholder="不限"
                                placeholderClass="c"
                                type="number"
                                :value="goodsInfo.skuList[0].quantityType === 1 ? '' : goodsInfo.skuList[0].totalQuantity"
                                v-if="!(goodsInfo.disableEditQuantityMsg || disableEditGoodsMsg) && goodsInfo.goodsConfig[EditKey.totalQuantity][EditConfigKey.canEdit]"
                            />
                            <v class="modify-quantity-input" v-else>
                                <text class="dr4 ll" v-if="goodsInfo.goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">库存同步</text>
                                <block v-else>{{ goodsInfo.quantityType === 1 ? '不限' : goodsInfo.totalQuantity }}</block>
                            </v>
                            <v class="s- ll" v-if="goodsInfo.goodsId || goodsInfo.goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">
                                (
                                <block v-if="goodsInfo.goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">本团已售</block>
                                <block v-else>已团</block>
                                <text class="ll dyk">{{ goodsInfo.skuList[0].soldQuantity || 0 }}</text>
                                件，
                                <text v-if="goodsInfo.skuList[0].reserveQuantity > 0">
                                    支付中
                                    <text class="ll">{{ goodsInfo.skuList[0].reserveQuantity || 0 }}件</text>
                                    ，
                                </text>
                                可售卖数量
                                <text class="ll" v-if="goodsInfo.skuList[0].quantityType === 1">不限</text>
                                <text class="ll" v-else-if="goodsInfo.goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">{{ goodsInfo.quantity }}件</text>
                                <text class="ll" v-else>{{ goodsInfo.skuList[0].totalQuantity - goodsInfo.skuList[0].soldQuantity - goodsInfo.skuList[0].reserveQuantity }}件</text>
                                )
                            </v>
                        </v>
                    </v>
                </v>
                <v class="xe" v-if="transportChargeByWeight">
                    <text class="boe">重量(kg)</text>
                    <v class="a-m">
                        <v class="dr_" v-if="disableEditGoodsMsg">{{ goodsInfo.weight || '' }}</v>
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="a_e"
                            data-max="999.999"
                            data-max-message="商品重量不能超过999.999kg"
                            data-path="goodsInfo.weight"
                            data-type="weight"
                            placeholder="请输入商品重量(含包装)"
                            placeholderClass="c"
                            type="digit"
                            :value="goodsInfo.weight || null"
                            v-else
                        />
                    </v>
                </v>
                <block v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && useLimitQuantity">
                    <v @tap.native="GP" class="xe" v-if="goodsInfo.needGoToMulSku">
                        <text class="bfw">本团可售</text>
                        <v class="c2x">
                            <v>
                                {{ goodsInfo.skuList.length }}个规格，
                                <text v-if="goodsInfo.skuLimitQuantityInfo.quantityType === 1">不限</text>
                                <text v-else>共{{ goodsInfo.skuLimitQuantityInfo.limitQuantity }}个</text>
                            </v>
                            <v class="s- ll">
                                (已团
                                <text class="ll">{{ goodsInfo.skuLimitQuantityInfo.soldQuantity || 0 }}件</text>
                                ，
                                <text v-if="goodsInfo.skuLimitQuantityInfo.reserveQuantity > 0">
                                    支付中
                                    <text class="ll">{{ goodsInfo.skuLimitQuantityInfo.reserveQuantity }}件</text>
                                    ，
                                </text>
                                可售卖数量
                                <text class="ll" v-if="goodsInfo.skuLimitQuantityInfo.quantityType === 1">不限</text>
                                <text class="ll" v-else>
                                    {{
                                        goodsInfo.skuLimitQuantityInfo.limitQuantity - goodsInfo.skuLimitQuantityInfo.soldQuantity - goodsInfo.skuLimitQuantityInfo.reserveQuantity
                                    }}件
                                </text>
                                )
                            </v>
                        </v>
                        <v class="dom"></v>
                    </v>
                    <v class="xe" v-else>
                        <text class="bfw">本团可售</text>
                        <v class="c2x">
                            <input
                                @blur="onSkuLimitQuantityInfoModifyBlur"
                                @input="onSkuLimitQuantityInfoModifyInput"
                                :class="'dr_ ' + (goodsInfo.goodsId ? 'll' : '')"
                                :data-unique="item"
                                placeholder="不限"
                                placeholderClass="c"
                                type="number"
                                :value="goodsInfo.skuList[0].skuLimitQuantity.quantityType === 1 ? '' : goodsInfo.skuList[0].skuLimitQuantity.limitQuantity"
                            />
                            <v class="s- ll" v-if="goodsInfo.goodsId">
                                (已团
                                <text class="ll">{{ goodsInfo.skuList[0].skuLimitQuantity.soldQuantity || 0 }}件</text>
                                ，
                                <text v-if="goodsInfo.skuList[0].skuLimitQuantity.reserveQuantity > 0">
                                    支付中
                                    <text class="ll">{{ goodsInfo.skuList[0].skuLimitQuantity.reserveQuantity || 0 }}件</text>
                                    ，
                                </text>
                                可售卖数量
                                <text class="ll" v-if="goodsInfo.skuList[0].skuLimitQuantity.quantityType === 1">不限</text>
                                <text class="ll" v-else>
                                    {{
                                        goodsInfo.skuList[0].skuLimitQuantity.limitQuantity -
                                        goodsInfo.skuList[0].skuLimitQuantity.soldQuantity -
                                        goodsInfo.skuList[0].skuLimitQuantity.reserveQuantity
                                    }}件
                                </text>
                                )
                            </v>
                        </v>
                    </v>
                </block>
                <v
                    @tap.native="handleEditItemClick($event, { editKey: EditKey.multiLimitBuyIndex, message: disableEditGoodsMsg })"
                    :data-edit-key="EditKey.multiLimitBuyIndex"
                    :data-message="disableEditGoodsMsg"
                >
                    <v @tap.native="handleSelectBarClick" class="xe">
                        <v class="boe">可购数量</v>
                        <v class="a-m">
                            <text
                                :class="
                                    'cyy dsg ' +
                                    (goodsInfo[EditKey.multiLimitBuyIndex][0] ? 'll' : '') +
                                    ' ' +
                                    (!goodsInfo.goodsConfig[EditKey.multiLimitBuyIndex][EditConfigKey.canEdit] ? 'd0a' : '')
                                "
                            >
                                {{ LIMIT_BUY_MUTLI_OPTIONS[goodsInfo[EditKey.multiLimitBuyIndex][0]][goodsInfo[EditKey.multiLimitBuyIndex][1]] }}
                            </text>
                        </v>
                        <v class="dom"></v>
                    </v>
                </v>
                <v
                    @tap.native="handleEditItemClick($event, { editKey: EditKey.goodsActivityType, message: disableEditGoodsMsg })"
                    class="dqb"
                    :data-edit-key="EditKey.goodsActivityType"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="dqc">
                        <v class="bfw">设置为秒杀商品</v>
                        <v class="c2x">
                            <switch
                                @change="FV"
                                :checked="goodsInfo.goodsActivityType === 1"
                                color="#07C160"
                                :disabled="disableEditGoodsMsg || activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                            ></switch>
                        </v>
                    </v>
                    <v class="dqd" v-if="goodsInfo.goodsActivityType === 1">
                        <v class="cnc">
                            <g3
                                @change="FX"
                                customTextColor="#58595B"
                                :disabled="disableEditGoodsMsg || activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                :showText="goodsInfo.showSpikeStartTime"
                                :value="goodsInfo.spikeStartTimeStr"
                            ></g3>
                        </v>
                        <v class="_w"></v>
                        <v class="bl_">
                            <g3
                                @change="FW"
                                customTextColor="#58595B"
                                :disabled="disableEditGoodsMsg || activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                :showText="goodsInfo.showSpikeEndTime"
                                :value="goodsInfo.spikeEndTimeStr"
                            ></g3>
                        </v>
                    </v>
                </v>
                <v
                    @tap.native="handleEditItemClick($event, { editKey: EditKey.marketPriceYuan, message: disableEditGoodsMsg })"
                    class="xe"
                    :data-edit-key="EditKey.marketPriceYuan"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="boe">划线价(¥)</v>
                    <v class="a-m">
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="a_e"
                            :data-min="goodsInfo.priceInterval[1]"
                            data-min-message="划线价建议高于商品价格"
                            data-path="goodsInfo.marketPriceYuan"
                            :disabled="disableEditGoodsMsg || !goodsInfo.goodsConfig[EditKey.marketPriceYuan][EditConfigKey.canEdit]"
                            placeholder="划线价建议高于商品价格"
                            placeholderClass="c"
                            type="digit"
                            :value="goodsInfo.marketPriceYuan"
                        />
                    </v>
                </v>
                <v
                    @tap.native="GT($event, { editKey: EditKey.costPriceInYuan, message: disableEditGoodsMsg })"
                    class="xe"
                    :data-edit-key="EditKey.costPriceInYuan"
                    :data-message="disableEditGoodsMsg"
                    v-if="!isSupplyChain && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                >
                    <v class="boe">成本价(¥)</v>
                    <block v-if="goodsInfo.needGoToMulSku">
                        <v class="a-m">
                            <block v-if="goodsInfo.realCostPriceInterval[0] !== goodsInfo.realCostPriceInterval[1]">
                                {{ goodsInfo.realCostPriceInterval[0] }}-{{ goodsInfo.realCostPriceInterval[1] }}
                            </block>
                            <block v-else-if="goodsInfo.realCostPriceInterval[0] !== ''">{{ goodsInfo.realCostPriceInterval[0] }}</block>
                            <text class="c21" v-else>用于利润核算，仅团长可见</text>
                        </v>
                        <v class="dom"></v>
                    </block>
                    <v class="a-m" v-else>
                        <v class="dr_" v-if="disableEditGoodsMsg || !goodsInfo.goodsConfig[EditKey.costPriceInYuan][EditConfigKey.canEdit]">
                            {{ goodsInfo.skuList[0].costPriceInYuan }}
                        </v>
                        <input
                            @blur="handleCostPriceBlur"
                            @input="handleCostPriceInput"
                            class="a_e"
                            :data-path="'goodsInfo.skuList[0].' + EditKey.costPriceInYuan"
                            placeholder="用于利润核算，仅团长可见"
                            placeholderClass="c"
                            type="digit"
                            :value="goodsInfo.skuList[0][EditKey.costPriceInYuan]"
                            v-else
                        />
                    </v>
                </v>
                <v
                    @tap.native="GT($event, { editKey: EditKey.externalSkuId, message: disableEditGoodsMsg })"
                    class="xe"
                    :data-edit-key="EditKey.externalSkuId"
                    :data-message="disableEditGoodsMsg"
                >
                    <v class="boe">商品编码</v>
                    <block v-if="goodsInfo.needGoToMulSku">
                        <v class="a-m">
                            <block v-if="externalSkuIdUtil.getExternalIdNum(goodsInfo)">已设置{{ externalSkuIdUtil.getExternalIdNum(goodsInfo) }}个</block>
                            <text class="c21" v-else>用于供应链订单统计和追踪</text>
                        </v>
                        <v class="dom"></v>
                    </block>
                    <v class="a-m" v-else>
                        <v class="dr_" v-if="disableEditGoodsMsg || !goodsInfo.goodsConfig[EditKey.externalSkuId][EditConfigKey.canEdit]">
                            {{ goodsInfo.skuList[0].externalSkuId }}
                        </v>
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="a_e"
                            data-maxlength="30"
                            data-maxlength-message="商品编码最多30个字符"
                            :data-path="'goodsInfo.skuList[0].' + EditKey.externalSkuId"
                            placeholder="用于供应链订单统计和追踪"
                            placeholderClass="c"
                            :value="goodsInfo.skuList[0][EditKey.externalSkuId]"
                            v-else
                        />
                    </v>
                </v>
                <v class="xe">
                    <v class="boe">标签</v>
                    <v @tap.native="gotoAddLabel($event, { editKey: EditKey.label })" class="a-m" :data-edit-key="EditKey.label">
                        <v class="dpl" v-if="goodsInfo.labels.length">
                            <v class="dpm" v-for="(item, index) in goodsInfo.labels" :key="index">{{ item }}</v>
                        </v>
                        <v class="c21" v-else>添加标签会有效提升购买</v>
                    </v>
                    <v class="dom"></v>
                </v>
            </v>
            <t deltaHeight="138"></t>
            <v class="tl">
                <v @tap.native="handleConfirm" class="btn">
                    <block v-if="isDeleteGoods">恢复</block>
                    <block v-else>{{ isModify ? '保存' : '确认添加' }}</block>
                </v>
                <t></t>
            </v>
            <ld
                @close="closeChangeCategoryModal"
                @submit="changeCategory"
                @update="queryCategory"
                :categoryList="categoryList"
                :goods="goodsInfo"
                :showChangeCategory="showChangeCategory"
            ></ld>
            <le
                @close="handleItemCountPanelClose"
                @confirm="handleLimitBuyConfirm"
                @numChange="handleLimitBuyCntChange"
                @optChange="handleMultiLimitBuyOption"
                :options="multiLimitBuyOptions"
                :range="multiLimitBuyRange"
                :show="showItemCountPanel"
                :values="limitBuyValues"
            ></le>
            <lh
                @close="gs"
                @select="gq"
                :categoryInfo="goodsInfo.categoryInfo"
                :categoryScene="categoryScene"
                :show="showSelectCategoryPanel"
                :subActivityType="subActivityType"
            ></lh>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var i = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var s = require('../../c');
var o = require('../../$/fl');
var a = require('../../$/lk');
var n = require('../../$/kx');
(0, t.f_)({
    behaviors: [t.s, s.cz, t.a, s.cA],
    pageProperties: s.cB,
    initProperties: {
        cancelGoodsEdit: null,
        cancelSetSkuToCreateActivityV2: null,
        tabsInfo: {},
        useGoodsIdentifier: false,
        staticData: {
            originFrontSpecIdsMapSku: {}
        },
        isQueryCategory: false,
        hasEditCategory: false,
        canPassFarm: false
    },
    data: {
        limitBuyValues: [0, 0],
        showItemCountPanel: false,
        isModify: false,
        EditKey: s.E,
        EditConfigKey: s.m,
        SOURCE_TYPE: s.S,
        maxSupplyChainPremiun: s.a3,
        LIMIT_BUY_MUTLI_OPTIONS: s.L,
        multiLimitBuyOptions: [s.b, s.L[0]],
        startTime: 0,
        endTime: 0,
        isExpend: false,
        useLimitQuantity: false,
        ACTIVITY_TYPE: t.cm,
        COMMISSION_CONFIG_TYPE: o.C,
        commissionConfigType: o.C.UNSET,
        activityType: t.cm.NORMAL,
        showChangeCategory: false,
        canEditSkuInfo: true,
        categoryList: [],
        GOODS_MATERIAL_TYPE: s.h,
        disableMsg: '',
        isDeleteGoods: false,
        goodsInfo: {
            goodsName: '',
            goodsDesc: '',
            picUrlList: [],
            videoList: [],
            itemContent: {},
            quantityType: 1,
            goodsActivityType: 0,
            goodsStatus: s.n.DOING,
            marketPrice: 0,
            marketPriceYuan: '',
            costPriceLowYuan: '0',
            costPriceHighYuan: '0',
            totalQuantity: 0,
            soldQuantity: 0,
            reserveQuantity: 0,
            quantity: 0,
            skuList: [(0, s.cC)()],
            sourceType: s.S.DEFAULT,
            weight: 0,
            galleryUrl: [],
            reserveQuantitySum: 0,
            priceInterval: [],
            specIdsMapSku: {},
            skuInfoList: [
                {
                    parentName: '默认规格',
                    specList: [
                        {
                            name: ''
                        }
                    ]
                }
            ],
            multiLimitBuyIndex: [0, 0],
            useSupplyChainPremiun: true,
            supplyChainPremiun: s.a2,
            spikeStartTimeStr: '',
            spikeEndTimeStr: '',
            showSpikeStartTime: '',
            showSpikeEndTime: '',
            needGoToMulSku: false,
            goodsConfig: (0, s.o)(),
            labels: [],
            imageMark: null,
            description: '',
            isNewSettleChain: false
        },
        goodsPropDataMp: {},
        GOODS_TAGS_PATH: 'goodsInfo.labels',
        subActivityType: t.S.NORMAL,
        SUB_ACTIVITY_TYPE: t.S,
        isSupplyChain: false,
        isNewSettleChain: false,
        PRODUCT_DES: s.P,
        collectionActivityNo: '',
        categoryScene: 1
    },
    methods: {
        onLoad() {
            var { is_modify: i } = this.$query;
            var e = !!i;
            if (e) {
                this.s({
                    isModify: e
                });
            }
            if (this.cancelGoodsEdit) {
                this.cancelGoodsEdit();
            }
            this.cancelGoodsEdit = t.J.listenOnce(107, (i) => {
                var {
                    startTime: o,
                    endTime: a,
                    goodsInfo: n,
                    activityType: d,
                    useLimitQuantity: r,
                    commissionConfigType: l,
                    multiLimitBuyRange: u,
                    tabsInfo: c,
                    collectionActivityNo: g,
                    transportChargeByWeight: h,
                    canEditSkuInfo: y = true,
                    originFrontSpecIdsMapSku: I,
                    useGoodsIdentifier: p,
                    disableMsg: m,
                    isDeleteGoods: f,
                    subActivityType: S,
                    isSupplyChain: C,
                    isNewSettleChain: v
                } = i;
                this.tabsInfo = c;
                this.useGoodsIdentifier = p;
                (0, t.c5)(this, 'staticData.originFrontSpecIdsMapSku', I);
                var T = (0, s.p)(n, {
                    isModify: e,
                    activityType: d,
                    commissionConfigType: l
                });
                this.s({
                    startTime: o,
                    disableMsg: m,
                    isDeleteGoods: f,
                    endTime: a,
                    useLimitQuantity: r,
                    activityType: d,
                    commissionConfigType: l,
                    multiLimitBuyRange: u,
                    goodsInfo: T,
                    collectionActivityNo: g,
                    canEditSkuInfo: y,
                    transportChargeByWeight: h,
                    subActivityType: S,
                    isSupplyChain: C,
                    isNewSettleChain: v,
                    disableEditGoodsMsg: m || n.disableEditGoodsMsg,
                    goodsPropDataMp: (0, t.k)(T, 'goodsPropDataMp') || {}
                });
                this.queryCategory();
                this.gp(null == n ? void 0 : n.categoryInfo);
            });
        },
        onUnload() {
            if (this.cancelGoodsEdit) {
                this.cancelGoodsEdit();
            }
            if (this.cancelSetSkuToCreateActivityV2) {
                this.cancelSetSkuToCreateActivityV2();
            }
            t.J.cancel(194);
            t.J.cancel(196);
        },
        getOriginFrontSpecIdsMapSku() {
            return (0, t.k)(this, 'staticData.originFrontSpecIdsMapSku');
        },
        handleAddImage: (0, t._)(function () {
            var that = this;
            var {
                goodsInfo: { galleryUrl: e }
            } = that;
            return (0, t.a8)(
                (0, t.bH)(9 - e.length, {
                    anti: true,
                    area: 1048576,
                    gifEnable: true,
                    onSizeChange: (t) => {
                        var s = {
                            'goodsInfo.galleryUrl': [...e, ...t]
                        };
                        that.s(s);
                    }
                }).catch(t.e)
            );
        }),
        handleChangeImage: (0, t._)(function (i) {
            var that = this;
            var { index: s } = (0, t.g)(i);
            var {
                goodsInfo: { galleryUrl: o }
            } = that;
            return (0, t.f)(
                (0, t.bH)(1, {
                    area: 1048576,
                    anti: true,
                    gifEnable: true
                }).catch(t.e),
                function (i) {
                    if ((i = i || []) && i[0]) {
                        o.splice(s, 1, i[0]);
                        that.s({
                            'goodsInfo.galleryUrl': o
                        });
                    }
                }
            );
        }),
        handleDeleteGallery(i) {
            var { index: e } = (0, t.g)(i);
            var {
                goodsInfo: { galleryUrl: s }
            } = this;
            var o = [...s];
            o.splice(e, 1);
            this.s({
                'goodsInfo.galleryUrl': o
            });
        },
        handleGalleryUrlChange(i) {
            var { galleryUrl: e } = (0, t.g)(i);
            this.s({
                'goodsInfo.galleryUrl': e
            });
        },
        validateGoodsSuccess() {
            var {
                goodsInfo: { goodsName: i, goodsDesc: e, marketPriceYuan: o, skuList: a, needGoToMulSku: n, galleryUrl: d, skuInfoList: r, categoryInfo: l },
                skuPropertyList: u,
                activityType: c,
                isSupplyChain: g
            } = this;
            var h = new t.bN();
            h.add('required', i, '请填写商品名称');
            h.add('maxLength', i, 120, '商品名称最大长度不能超过120个字符');
            var y = c !== t.cm.DISTRIBUTION_HELPER && !g;
            if (y) {
                h.add('required', null == l ? void 0 : l.catId, '请选择商品品类');
            }
            h.add('required', d.length, '请上传商品图片');
            h.add('maxLength', d, 9, '请最多上传9张商品图片');
            if (null == u ? void 0 : u.length) {
                h.add('required', null == r ? void 0 : r.length, '请设置商品规格');
            }
            if (!n) {
                var { priceInYuan: I, totalQuantity: p, quantityType: m, costPriceInYuan: f } = a[0] || {};
                h.add('required', I, '请填写商品价格');
                h.add('shouldBePrice', I, '请输入正确价格');
                h.add('maxValue', I, 500000, '价格过高');
                h.add('minValue', p, 0, '库存需大于等于0');
                h.add('onlyNumber', p, '库存输入不正确');
                this.addCostPriceValidator(f, h);
                if (1 !== m) {
                    h.add('maxValue', p, s._, '库存最大限制' + s._);
                }
            }
            if (y) {
                this.gv(h);
            }
            if (e) {
                h.add('maxLength', e, s.P, '商品描述最大不能超过' + s.P + '个字符');
            }
            if (o) {
                h.add('shouldBePrice', o, '请输入正确的划线价');
                h.add('maxValue', o, 500000, '划线价过高');
            }
            var S = h.validate();
            return (
                !S ||
                (this.$showToast({
                    title: S
                }),
                false)
            );
        },
        handleConfirm() {
            if (this.validateGoodsSuccess() && this.validateQualification()) {
                var { goodsInfo: i } = this;
                if (this.hasEditCategory) {
                    this.gr();
                }
                var e = (0, s.H)(i);
                var o = this.getSubmitGoodsPropertyList();
                t.J.triggerOnce(106, {
                    goodsInfo: Object.assign(e, {
                        goodsPropertyList: o
                    }),
                    useGoodsIdentifier: this.useGoodsIdentifier
                });
                (0, t.dy)();
            }
        },
        validateGoodsTimeRange(i, e) {
            var { startTime: s, endTime: o } = this;
            var a = new t.bN();
            a.add('isBeforeReferenceTime', i, s, '秒杀开始时间需晚于团购开始时间');
            a.add('isBeforeReferenceTime', o, e, '秒杀结束时间需早于团购结束时间');
            a.add('isBeforeOrEqualReferenceTime', e, i, '秒杀开始时间需早于秒杀结束时间');
            var n = a.validate();
            return (
                !n ||
                (this.$showToast({
                    title: n
                }),
                false)
            );
        },
        FW(i) {
            var { value: e } = i.detail || {};
            var { goodsInfo: t } = this;
            var { spikeStartTimeStr: s, spikeEndTimeStr: o } = t;
            var n = (0, a.f)(e);
            var d = (0, a.f)(s);
            var r = this.validateGoodsTimeRange(d, n);
            var l = {};
            var u = (e || '').replace(/-/g, '.');
            r ? ((l['goodsInfo.spikeEndTimeStr'] = e), (l['goodsInfo.showSpikeEndTime'] = u)) : (l['goodsInfo.spikeEndTimeStr'] = o);
            this.s(l);
        },
        FX(i) {
            var { value: e } = i.detail || {};
            var { goodsInfo: s } = this;
            var { spikeEndTimeStr: o } = s;
            var n = (0, a.f)(e);
            var d = (0, a.f)(o);
            var r = {};
            var l = (e || '').replace(/-/g, '.');
            if (n > d) {
                var u = (0, t.hl)(3, n);
                r['goodsInfo.spikeEndTimeStr'] = u;
                r['goodsInfo.showSpikeEndTime'] = u.replace(/-/g, '.');
            }
            r['goodsInfo.spikeStartTimeStr'] = e;
            r['goodsInfo.showSpikeStartTime'] = l;
            this.s(r);
        },
        FV(i) {
            var { value: e } = (0, t.g)(i);
            var o = {
                'goodsInfo.goodsActivityType': e ? 1 : 0
            };
            var { goodsInfo: a } = this;
            if (e) {
                this.$click({
                    page_el_sn: s.a_.setQuickSellBtnEle
                });
                var n = (0, t.hl)(2);
                var d = (0, t.hl)(5);
                o['goodsInfo.spikeStartTimeStr'] = n;
                o['goodsInfo.spikeEndTimeStr'] = d;
                o['goodsInfo.showSpikeStartTime'] = (n || '').replace(/-/g, '.');
                o['goodsInfo.showSpikeEndTime'] = (d || '').replace(/-/g, '.');
            } else {
                o['goodsInfo.spikeStartTimeStr'] = '';
                o['goodsInfo.spikeEndTimeStr'] = '';
                o['goodsInfo.showSpikeStartTime'] = '';
                o['goodsInfo.showSpikeEndTime'] = '';
            }
            Object.keys(a.specIdsMapSku || []).forEach((i) => {
                o['goodsInfo.specIdsMapSku.' + i + '.goodsActivityType'] = e ? 1 : 0;
            });
            this.s(o);
        },
        handleEditItemClick(i) {
            var { editKey: e, message: o } = (0, t.g)(i);
            var {
                goodsInfo: { goodsConfig: a },
                isDeleteGoods: n
            } = this;
            if (o) {
                this.$showToast({
                    title: o
                });
                return false;
            }
            var { [s.m.canEdit]: d, [s.m.disableMessage]: r } = a[e] || {};
            return (
                !!(d || (e === s.E.skuInfoList && n)) ||
                (this.$showToast({
                    title: r
                }),
                false)
            );
        },
        GN: (0, t.bV)(function (i) {
            this.handleTotalQuantityBlur(i);
        }, 300),
        handleTotalQuantityBlur(i) {
            var { value: e } = (0, t.g)(i);
            var o = this._N(i);
            var a = '' === e ? 1 : 0;
            if (1 !== a && o > s._) {
                this.$showToast({
                    title: '库存最大限制' + s._
                });
                o = s._;
            }
            this.s({
                'goodsInfo.skuList[0].totalQuantity': o,
                'goodsInfo.skuList[0].quantityType': a,
                'goodsInfo.quantityType': a
            });
        },
        _getEditValue(i) {
            var { editKey: e, value: o } = (0, t.g)(i);
            var {
                goodsInfo: { goodsConfig: a }
            } = this;
            var { [s.m.type]: n, [s.m.defaultValue]: d } = a[e];
            var r = o;
            n === s.cD.price
                ? (r = '' === r ? (void 0 !== d ? d : '0') : t.N.price(100 * o, 100) || '0')
                : n === s.cD.int && (r = '' === r ? (void 0 !== d ? d : 0) : parseInt(r, 10) || 0);
            return r;
        },
        GO(i) {
            var { goodsInfo: e, activityType: a, commissionConfigType: n } = this;
            var { value: d } = (0, t.g)(i);
            if ([t.cm.DISTRIBUTION, t.cm.DISTRIBUTION_HELPER].includes(a) && n === o.C.FREE_PRICING) {
                var r = (0, s.a7)();
                var { errMsg: l, value: u } = r.checkPrice(d, e);
                i.detail.value = u;
                if (l) {
                    this.$showToast({
                        title: l
                    });
                }
            }
            this.handleStandardBlur(i);
        },
        GP() {
            this._GQ({
                deep: 2
            });
        },
        _GQ(i) {
            var { deep: a = 1, editKey: n = '', addNew: d = false } = void 0 === i ? {} : i;
            var {
                goodsInfo: {
                    skuList: r,
                    useSupplyChainPremiun: l,
                    goodsConfig: u,
                    sourceType: c,
                    disableEditSpecMsg: g,
                    goodsMaterialType: h,
                    foreignGoodsId: y,
                    categoryInfo: I,
                    supplierRestrict: p,
                    supplyChainPremiun: m
                },
                maxSupplyChainPremiun: f,
                activityType: S,
                commissionConfigType: C,
                useLimitQuantity: v,
                isDeleteGoods: T,
                subActivityType: E,
                isSupplyChain: k,
                isNewSettleChain: L
            } = this;
            var {
                goodsInfo: { disableEditQuantityMsg: P }
            } = this;
            var G = [s.S.SUPPLY_CHAIN, s.S.OCT_SUPPLY_CHAIN_ACT].indexOf(c) > -1 ? 2 : a;
            var w = S === t.cm.DISTRIBUTION_HELPER && C === o.C.FREE_PRICING;
            if (this.cancelSetSkuToCreateActivityV2) {
                this.cancelSetSkuToCreateActivityV2();
            }
            this.cancelSetSkuToCreateActivityV2 = t.J.listen(141, (i) => {
                var t;
                var { skuList: o, useGoodsIdentifier: a } = i;
                var {
                    goodsInfo: l,
                    goodsInfo: { specIdsMapSku: u }
                } = this;
                n === s.E.externalSkuId || d || (this.useGoodsIdentifier = a);
                if (h === s.h.SYNCHRONIZE) {
                    o = (0, s.b7)({
                        newGoodsInfo: e(
                            e({}, l),
                            {},
                            {
                                skuList: o
                            }
                        ),
                        preSkuList: r,
                        specIdsMapSku: u
                    });
                }
                t = (0, s.D)(o, l);
                this.s(Object.keys(t).reduce((i, e) => ((i['goodsInfo.' + e] = t[e]), i), {}));
            });
            var O = !d && (this.useGoodsIdentifier || n === s.E.externalSkuId);
            var _ = {
                canEditPrice: u[s.E.priceInYuan][s.m.canEdit] && !(null == p ? void 0 : p.isPriceRestrict),
                canEditQuantity: u[s.E.totalQuantity][s.m.canEdit],
                canEditImage: u[s.E.skuInfoList][s.m.canEdit],
                showBatSetQuantity: u[s.E.skuInfoList][s.m.canEdit]
            };
            k || T
                ? Object.assign(_, {
                      canEditQuantity: false,
                      canEditImage: false,
                      showBatSetQuantity: false,
                      showBatSetPrice: false,
                      showExternalSkuId: false,
                      showCostPrice: false,
                      showSpecNameCol: true,
                      showEditSkuInfo: false,
                      showEditSkuInfoTitle: false
                  })
                : L &&
                  Object.assign(_, {
                      canEditQuantity: false,
                      canEditImage: false,
                      showBatSetQuantity: false,
                      showBatSetPrice: u[s.E.priceInYuan][s.m.canEdit],
                      showSpecNameCol: true,
                      showEditSkuInfo: false,
                      showBatSetEntry: u[s.E.priceInYuan][s.m.canEdit],
                      canEditCostPrice: false
                  });
            if (T) {
                Object.assign(_, {
                    showBatSetEntry: false
                });
            }
            1 === G
                ? h !== s.h.SYNCHRONIZE || w || T
                    ? (w &&
                          h === s.h.SYNCHRONIZE &&
                          (Object.assign(_, {
                              showEditSkuInfo: false,
                              showEditSkuInfoTitle: false,
                              showCostPrice: false,
                              canEditImage: false
                          }),
                          (P = '帮卖团暂不支持修改')),
                      t.J.trigger(140, {
                          skuList: (0, t.dB)((0, s.F)(r)),
                          editConfig: _,
                          isSupplyChain: k,
                          disableEditSpecMsg: g,
                          disableEditQuantityMsg: P,
                          originFrontSpecIdsMapSku: this.getOriginFrontSpecIdsMapSku(),
                          useGoodsIdentifier: O,
                          isCustomDistriHelper: w,
                          subActivityType: E,
                          categoryInfo: I,
                          goodsPropDataMp: this.getGoodsPropertyData() || {}
                      }),
                      (0, t.O)({
                          url: t.L.multipleSpecSet,
                          params: {
                              is_from_edit: '1'
                          }
                      }))
                    : (0, t.O)({
                          url: t.L.multipleSpecSet,
                          params: {
                              material_id: y,
                              use_goods_identifier: O ? '1' : ''
                          }
                      })
                : (S === t.cm.DISTRIBUTION_HELPER &&
                      (Object.assign(_, {
                          showLimitQuantity: v
                      }),
                      C === o.C.FREE_PRICING &&
                          Object.assign(_, {
                              canEditCostPrice: false,
                              showCostPrice: true,
                              showQuantity: false,
                              showImage: false
                          })),
                  t.J.trigger(124, {
                      skuList: (0, t.dB)((0, s.F)(r)),
                      isSupplyChain: k,
                      activityType: S,
                      editConfig: _,
                      useSupplyChainPremiun: l,
                      maxSupplyChainPremiun: f,
                      supplyChainPremiun: m,
                      isFrom: true
                  }),
                  (0, t.O)({
                      url: t.L.addGoodsMultiSpec
                  }));
        },
        GR: (0, t._)(function (o) {
            var that = this;
            var { value: n } = (0, t.g)(o);
            var {
                goodsInfo: { skuList: d, skuInfoList: r, specIdsMapSku: l },
                isModify: u
            } = that;
            var { parentName: c, specList: g } = (r || [])[0] || {};
            var { specId: h } = (g || [])[0] || {};
            var y = c && 'undefined' !== c ? c : '默认规格';
            var I = {};
            return (0, t.d)(
                function () {
                    if (n) {
                        return (0, t.f)((0, s.C)(i({}, y, [n])).catch(t.e), function (i) {
                            I = i || {};
                        });
                    }
                },
                function () {
                    var i = I[y] || [];
                    var t = (i[0] || {}).specId || '';
                    if (t !== h) {
                        var o = that.getOriginFrontSpecIdsMapSku();
                        var n = ((l || {})[t] || {}).skuId || '';
                        var r = [
                            e(
                                e({}, d[0]),
                                {},
                                {
                                    skuId: n,
                                    specList: i,
                                    specIdList: i.slice(0, 1).map((i) => i.specId)
                                }
                            )
                        ];
                        if (o && 1 === Object.keys(o).length) {
                            (0, s.x)(r[0], Object.values(o)[0]);
                        }
                        that.s({
                            'goodsInfo.skuList': r,
                            'goodsInfo.skuInfoList': (0, s.cE)(r, {
                                isModify: u
                            }).skuInfoList
                        });
                    }
                }
            );
        }),
        GS() {
            var {
                goodsInfo: i,
                goodsInfo: { specIdsMapSku: e, foreignGoodsId: o, skuList: a }
            } = this;
            t.J.cancel(129);
            t.J.listen(129, (t) => {
                var o = (0, s.b7)({
                    newGoodsInfo: t,
                    preSkuList: a,
                    specIdsMapSku: e
                });
                var n = (0, s.D)(o, i);
                this.s(Object.keys(n).reduce((i, e) => ((i['goodsInfo.' + e] = n[e]), i), {}));
            });
            (0, t.O)({
                url: t.L.addGoods,
                params: {
                    foreign_goods_id: o
                }
            });
        },
        GT(i) {
            var e = this.handleEditItemClick(i);
            var {
                goodsInfo: { needGoToMulSku: a, goodsMaterialType: n },
                activityType: d,
                isDeleteGoods: r,
                commissionConfigType: l
            } = this;
            var u = d === t.cm.DISTRIBUTION_HELPER && l === o.C.FREE_PRICING;
            if (e) {
                var { editKey: c } = (0, t.g)(i);
                a || r
                    ? this._GQ({
                          editKey: c
                      })
                    : n !== s.h.SYNCHRONIZE || u || this.GS();
            }
        },
        GU(i) {
            if (this.handleEditItemClick(i)) {
                var { editKey: e, addNew: s } = (0, t.g)(i);
                this._GQ({
                    editKey: e,
                    addNew: s
                });
            }
        },
        appendVideoByUnique(i) {
            var { url: e, localCover: s, tmpFilePath: o } = (0, t.g)(i);
            this.s({
                'goodsInfo.videoList': [
                    {
                        videoUrl: e,
                        localCover: s,
                        tmpFilePath: o
                    }
                ]
            });
        },
        handleDeleteVideo() {
            this.s({
                'goodsInfo.videoList': [],
                isPlaying: false
            });
        },
        queryCategory: (0, t._)(function () {
            var that = this;
            if (!that.isQueryCategory) {
                that.isQueryCategory = true;
                return (0, t.f)(that.$baseRequest(s.I).catch(t.e), function (t) {
                    that.isQueryCategory = false;
                    if (t && t.result) {
                        var { list: s = [] } = t.result;
                        var o = that.tabsInfo || [];
                        var a = {};
                        var d = (s || []).map((i) => {
                            var t = i.isSysDefault ? '更多好货' : i.categoryName;
                            var s = (0, n.t)(t);
                            a[s] = true;
                            return e(
                                e({}, i),
                                {},
                                {
                                    categoryName: t
                                }
                            );
                        });
                        var r = o.filter((i) => !a[i.categoryKey]);
                        that.s({
                            categoryList: r.concat(d)
                        });
                    }
                });
            }
        }),
        showCategory(i) {
            if (this.handleEditItemClick(i)) {
                this.s({
                    showChangeCategory: true
                });
            }
        },
        closeChangeCategoryModal() {
            this.s({
                showChangeCategory: false
            });
        },
        changeCategory(i) {
            this.s({
                'goodsInfo.displayCategoryName': '',
                'goodsInfo.categoryName': i.detail.categoryName
            });
        },
        handleGoToImgMarkSet() {
            var { galleryUrl: i, imageMark: e, goodsId: s } = this.goodsInfo || {};
            var { collectionActivityNo: o } = this;
            this.$click({
                page_el_sn: 4333837
            });
            t.J.cancel(194);
            t.J.trigger(194, {
                goodsImg: i && i.length > 0 ? i[0].url : '',
                imgMark: e,
                collectionActivityNo: o,
                goodsId: s
            });
            t.J.cancel(196);
            t.J.listen(196, (i) => {
                var { markInfo: e } = i;
                this.s({
                    'goodsInfo.imageMark': e
                });
            });
            (0, t.O)({
                url: t.L.imgMarkSet
            });
        },
        GV() {
            this.$impr({
                page_el_sn: 4333836
            });
        },
        handleSelectBarClick(i) {
            var { goodsInfo: e, EditKey: o, EditConfigKey: a, multiLimitBuyOptions: n } = this;
            if (e.goodsConfig[o.multiLimitBuyIndex][a.canEdit]) {
                var { editKey: d } = (0, t.g)(i);
                this.s({
                    showItemCountPanel: true,
                    limitBuyValues: e[o.multiLimitBuyIndex]
                });
                if (-1 === this.goodsInfo[o.multiLimitBuyIndex].findIndex((i) => !!i)) {
                    this.s({
                        multiLimitBuyOptions: (0, s.r)(e, d, n)
                    });
                }
            } else {
                var r = e.goodsConfig[o.multiLimitBuyIndex][a.disableMessage];
                if (r) {
                    this.$showToast({
                        title: r
                    });
                }
            }
        },
        handleLimitBuyPickerColumnChange(i) {
            var { column: e, value: o } = (0, t.g)(i);
            var { multiLimitBuyOptions: a } = this;
            if (0 === e) {
                this.s({
                    multiLimitBuyOptions: (0, s.s)(a, o)
                });
            }
        },
        handleItemCountPanelClose() {
            this.s({
                showItemCountPanel: false
            });
        },
        handleMultiLimitBuyOption(i) {
            var { value: e, values: o } = (0, t.g)(i);
            this.s({
                limitBuyValues: o,
                multiLimitBuyOptions: (0, s.s)(this.multiLimitBuyOptions, e)
            });
        },
        handleLimitBuyCntChange(i) {
            var { values: e } = (0, t.g)(i);
            this.s({
                limitBuyValues: e
            });
        },
        handleLimitBuyConfirm() {
            this.s(i(i({}, 'goodsInfo.' + s.E.multiLimitBuyIndex, this.limitBuyValues), 'showItemCountPanel', false));
        },
        GW(e) {
            var { path: s, value: o } = (0, t.g)(e);
            this.s(i({}, s, o));
        },
        gotoAddLabel(e) {
            var that = this;
            var { GOODS_TAGS_PATH: o } = this;
            if (o) {
                (this.handleEditItemClick && !this.handleEditItemClick(e)) ||
                    (t.J.cancel(101),
                    t.J.listen(101, function (e) {
                        var { labelList: t } = void 0 === e ? {} : e;
                        that.s(i({}, o, t));
                    }),
                    t.J.trigger(100, {
                        labelList: (0, t.dB)((0, t.k)(this, o) || [])
                    }),
                    (0, t.O)({
                        url: t.L.addLabel
                    }));
            }
        },
        changeShowSelectCategoryPanel(i) {
            var e = this.handleEditItemClick(i);
            var { goodsInfo: t } = this;
            t.isDroneRegulatedGoods
                ? this.$showToast({
                      title: '该商品发布后不支持修改品类与基本信息'
                  })
                : e &&
                  this.s({
                      showSelectCategoryPanel: true
                  });
        }
    }
});
</script>
<style>
.d6z {
    background: #fff;
    margin-bottom: 16rpx;
}
.d6z .deb {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 70rpx;
    padding: 0 32rpx;
}
.xe {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
    min-height: 96rpx;
    padding: 24rpx 32rpx;
    position: relative;
}
.xe.doc {
    display: block;
    padding: 32rpx;
}
.xe.doc .dod,
.xe.doc .doe {
    height: 118rpx;
    width: 118rpx;
}
.xe.doc .dof {
    margin-top: 44rpx;
}
.xe.doc .d61 {
    margin-top: 24rpx;
}
.xe .dog {
    justify-content: space-between;
}
.xe .boe,
.xe .dog,
.xe .doh {
    align-items: center;
    display: flex;
}
.xe .boe {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 42rpx;
    width: 176rpx;
}
.xe .boe .dok {
    color: #ff6722;
}
.xe .dol {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.xe .d62,
.xe .dol text {
    color: #58595b;
}
.xe .d62 {
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
    white-space: pre-wrap;
    width: 100%;
    word-break: break-all;
}
.xe .cut {
    max-height: 376rpx;
}
.xe .c {
    color: #9c9c9c;
}
.xe .a-m {
    flex-grow: 1;
    justify-content: space-between;
    min-height: 42rpx;
    position: relative;
}
.xe .a-m,
.xe .a-m .a_e {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
}
.xe .a-m .a_e {
    height: 44rpx;
    line-height: 1;
    width: 100%;
}
.xe .a-m .c2x {
    flex-grow: 1;
    line-height: 40rpx;
}
.xe .a-m .ll {
    color: #ff6722;
}
.xe .a-m .s- {
    color: #58595b;
    font-size: 26rpx;
    text-align: left;
}
.xe .a-m .c2z {
    word-break: break-all;
}
.xe .a-m .c21 {
    color: #9c9c9c;
}
.xe .a-m .dpl {
    display: flex;
    flex-grow: 1;
}
.xe .a-m .dpl .dpm {
    background-color: rgba(7, 193, 96, 0.08);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 26rpx;
    line-height: 28rpx;
    margin-right: 16rpx;
    padding: 12rpx 16rpx;
}
.xe .dom {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0e4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.xe .dom,
.xe .don {
    flex-shrink: 0;
    margin-left: 16rpx;
}
.xe .don {
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    white-space: nowrap;
}
.dqb,
.xe .don {
    position: relative;
}
.dqb {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 25rpx 32rpx;
}
.dqb .bfw {
    font-size: 32rpx;
    width: 300rpx;
}
.dqb .dqc,
.dqb .dqd {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.dqb .dqd {
    margin-top: 16rpx;
}
.dqb .dqd .bl_,
.dqb .dqd .cnc {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    line-height: 66rpx;
    width: 292rpx;
}
.dqb ._w {
    background-color: #9c9c9c;
    height: 1px;
    width: 20rpx;
}
.tl {
    background-color: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 99;
}
.tl .btn {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
</style>
