<template>
    <view>
        <v class="baf">{{ goodsTitle }}</v>
        <block v-for="(tab, inGoodsIndex) in tabs" :key="inGoodsIndex">
            <s @loadMore="loadMoreCacheList" :hasMore="tabsMap[tab].hasMore" noMoreText="" :rootMargin="1800">
                <v class="age dyl" v-if="!tabsMap[tab].hasMore || tabsMap[tab].loadIndex > inViewIndex" v-for="(item, inViewIndex) in tabsMap[tab].list" :key="inViewIndex">
                    <v class="dx_">
                        <!-- parse <template is="goodsName" :data="{name:'项目名称',placeholder:'请输入项目名称',item:item,EDIT_CONFIG:EDIT_CONFIG,editControl:editControl,goodsMap:goodsMap}"></template> -->
                        <block name="goodsName" v-if="false">
                            <v class="dot">
                                <v class="bfw j2">{{ '名称' }}</v>
                                <v class="c2x">
                                    <v class="dr_" v-if="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditGoodsName]">{{ goodsMap[item].goodsName }}</v>
                                    <input
                                        @blur="handleStandardBlur"
                                        @focus="onGoodsNameFocus"
                                        @input="onGoodsNameInput"
                                        class="dr_"
                                        confirmType="next"
                                        :data-maxlength="120"
                                        :data-maxmessage="'名称' + '不能超过120个字符'"
                                        :data-path="'goodsMap.' + item + '.goodsName'"
                                        :placeholder="'开始日期'"
                                        placeholderClass="c"
                                        :value="goodsMap[item].goodsName"
                                        v-else
                                    />
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="goodsDesc" :data="{name:'项目描述',item:item,EDIT_CONFIG:EDIT_CONFIG,goodsMap:goodsMap}"></template> -->
                        <block name="goodsDesc" v-if="false">
                            <v
                                @tap.native="handleToDesc"
                                class="dot"
                                :data-edit-key="EDIT_CONFIG.canEditGoodsInfo"
                                :data-message="goodsMap[item].disableEditGoodsMsg"
                                :data-unique="item"
                            >
                                <v class="bfw j2">{{ '名称' }}</v>
                                <v class="c2x">
                                    <v :class="'d0b ' + (showSelectCheckBox ? 'd0c' : '')" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                                    <v class="c" v-else>添加图片、视频和描述</v>
                                </v>
                                <v class="don d0d">
                                    <v class="d0e">
                                        <image
                                            class="d0f"
                                            mode="aspectFill"
                                            :src="
                                                (goodsMap[item].galleryUrl[0] && goodsMap[item].galleryUrl[0].url) ||
                                                (goodsMap[item].videoList[0] && (goodsMap[item].videoList[0].cover || goodsMap[item].videoList[0].localCover))
                                            "
                                            v-if="
                                                (goodsMap[item].galleryUrl[0] && goodsMap[item].galleryUrl[0].url) ||
                                                (goodsMap[item].videoList[0] && (goodsMap[item].videoList[0].cover || goodsMap[item].videoList[0].localCover))
                                            "
                                        ></image>
                                        <v class="asx"></v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="goodsPrice" :data="{name:'费用',placeholder:'请输入价格，需低于11元',item:item,EDIT_CONFIG:EDIT_CONFIG,editControl:editControl,goodsMap:goodsMap,maxSupplyChainPremiun:maxSupplyChainPremiun,subActivityType:subActivityType,SUB_ACTIVITY_TYPE:SUB_ACTIVITY_TYPE,ActivityGoodsStatus:ActivityGoodsStatus,canFreeSignUp:canFreeSignUp,activityType:activityType,ACTIVITY_TYPE:ACTIVITY_TYPE,commissionConfigType:commissionConfigType,COMMISSION_CONFIG_TYPE:COMMISSION_CONFIG_TYPE,MAX_GOODS_PRICE:MAX_GOODS_PRICE,chainTitle:chainTitle}"></template> -->
                        <block name="goodsPrice" v-if="false">
                            <v
                                @tap.native="onGoodsSpecLineClick"
                                class="dot d01"
                                :data-edit-key="EDIT_CONFIG.canEditPrice"
                                :data-focus="item + '_priceInYuan'"
                                data-from="price"
                                :data-message="goodsMap[item].disableEditGoodsMsg"
                                :data-unique="item"
                            >
                                <v class="dz5">
                                    <text
                                        class="bfw"
                                        v-if="isSupplyChain || (activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && commissionConfigType === COMMISSION_CONFIG_TYPE.FREE_PRICING)"
                                    >
                                        团购价
                                        <text class="dz8">(¥)</text>
                                    </text>
                                    <text class="bfw" v-else>
                                        {{ name }}
                                        <text class="dz8">(¥)</text>
                                    </text>
                                    <v class="c2x">
                                        <block v-if="goodsMap[item].needGoToMulSku">
                                            <v class="ll">
                                                <block v-if="goodsMap[item].priceInterval[0] !== goodsMap[item].priceInterval[1]">
                                                    {{ goodsMap[item].priceInterval[0] }}-{{ goodsMap[item].priceInterval[1] }}
                                                </block>
                                                <block v-else>{{ goodsMap[item].priceInterval[0] }}</block>
                                            </v>
                                            <v class="ds4" v-if="editControl[EDIT_CONFIG.showSupplyChainPremiun] && !goodsMap[item].hasLimitPriceSku">
                                                <block v-if="!goodsMap[item].useSupplyChainPremiun">已设置自定义价格</block>
                                                <block v-else-if="goodsMap[item].supplyChainPremiun === SUPPLY_CHAIN_PREMIUN">
                                                    默认{{ SUPPLY_CHAIN_PREMIUN }}%进货价，点击可修改
                                                </block>
                                                <block v-else>已选{{ goodsMap[item].supplyChainPremiun }}%进货价</block>
                                            </v>
                                        </block>
                                        <block v-else>
                                            <v>
                                                <v
                                                    class="dr_ ll"
                                                    v-if="
                                                        goodsMap[item].disableEditGoodsMsg ||
                                                        !editControl[EDIT_CONFIG.canEditPrice] ||
                                                        canFreeSignUp ||
                                                        goodsMap[item].skuList[0].scPriceLimitStatus ||
                                                        (goodsMap[item].supplierRestrict && goodsMap[item].supplierRestrict.isPriceRestrict)
                                                    "
                                                >
                                                    {{ goodsMap[item].skuList[0].priceInYuan }}
                                                </v>
                                                <input
                                                    @blur="onPriceInYuanBlur"
                                                    @input="L"
                                                    class="dr_ ll"
                                                    data-max="500000"
                                                    :data-path="'goodsMap.' + item + '.skuList[0].priceInYuan'"
                                                    data-type="price"
                                                    :data-unique="item"
                                                    :placeholder="'请输入价格，需低于11元' || '请输入价格'"
                                                    placeholderClass="c"
                                                    style="font-size: 30rpx"
                                                    type="digit"
                                                    :value="goodsMap[item].skuList[0].priceInYuan"
                                                    v-else
                                                />
                                            </v>
                                            <v class="ds4" v-if="isSupplyChain">最高为市场价的{{ maxSupplyChainPremiun }}%</v>
                                        </block>
                                    </v>
                                    <v class="d don" v-if="goodsMap[item].needGoToMulSku"></v>
                                </v>
                                <v class="d02" v-if="editControl[EDIT_CONFIG.showSupplyChainPremiun] && !goodsMap[item].hasLimitPriceSku">
                                    <v @tap.native.stop.prevent="handleQuickModifySupplyChain" class="dz_" :data-unique="item">
                                        <v :class="'dz- ' + (goodsMap[item].supplyChainPremiun === 110 ? 'cyy' : '')" data-percent="10">进货价+10%</v>
                                        <v :class="'dz- ' + (goodsMap[item].supplyChainPremiun === 115 ? 'cyy' : '')" data-percent="15">进货价+15%</v>
                                        <v :class="'dz- ' + (goodsMap[item].supplyChainPremiun === 120 ? 'cyy' : '')" data-percent="20">进货价+20%</v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="quantity" :data="{name:'库存',item:item,EDIT_CONFIG:EDIT_CONFIG,editControl:editControl,goodsMap:goodsMap,GOODS_MATERIAL_TYPE:GOODS_MATERIAL_TYPE}"></template> -->
                        <block name="quantity" v-if="false">
                            <v
                                @tap.native="onGoodsSpecLineClick"
                                class="dot"
                                :data-edit-key="EDIT_CONFIG.canEditGoodsInfo"
                                data-from="quantity"
                                :data-message="goodsMap[item].disableEditGoodsMsg"
                                :data-unique="item"
                                v-if="goodsMap[item].needGoToMulSku"
                            >
                                <text class="bfw">{{ '名称' }}</text>
                                <v class="c2x">
                                    <v>
                                        {{ goodsMap[item].skuList.length }}个规格，
                                        <text class="dr4 ll" v-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">库存同步</text>
                                        <block v-else>
                                            <text v-if="goodsMap[item].quantityType === 1">不限</text>
                                            <text v-else>共{{ goodsMap[item].totalQuantity }}个</text>
                                        </block>
                                    </v>
                                    <v class="s- ll">
                                        (
                                        <block v-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">本团已售</block>
                                        <block v-else>已团</block>
                                        <text class="ll dyk">{{ goodsMap[item].totalSoldQuantity || 0 }}</text>
                                        件，
                                        <text v-if="goodsMap[item].totalReserveQuantity > 0">
                                            支付中
                                            <text class="ll">{{ goodsMap[item].totalReserveQuantity || 0 }}件</text>
                                            ，
                                        </text>
                                        可售卖数量
                                        <text class="ll" v-if="goodsMap[item].quantityType === 1">不限</text>
                                        <text class="ll" v-else-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">{{ goodsMap[item].quantity }}件</text>
                                        <text class="ll" v-else>
                                            {{ goodsMap[item].totalQuantity - (goodsMap[item].totalSoldQuantity || 0) - (goodsMap[item].totalReserveQuantity || 0) }}件
                                        </text>
                                        )
                                    </v>
                                </v>
                                <v class="d don"></v>
                            </v>
                            <v
                                @tap.native="onGoodsSpecLineClick"
                                class="dot"
                                :data-edit-key="EDIT_CONFIG.canEditGoodsInfo"
                                :data-focus="item + '_quantity'"
                                :data-message="goodsMap[item].disableEditGoodsMsg"
                                :data-unique="item"
                                v-else
                            >
                                <text class="bfw">{{ '名称' }}</text>
                                <v class="c2x">
                                    <input
                                        data-force-render
                                        @blur="onQuantityModifyBlur"
                                        @input="onGoodsInfoEdit"
                                        :class="'dr_ ' + (goodsMap[item].goodsId ? 'll' : '')"
                                        :data-focus="item + '_quantity'"
                                        :data-quantity-value="goodsMap[item].skuList[0].totalQuantity"
                                        data-target="skuList[0].totalQuantity"
                                        :data-unique="item"
                                        placeholder="不限"
                                        placeholderClass="c"
                                        type="number"
                                        :value="goodsMap[item].skuList[0].quantityType === 1 ? '' : goodsMap[item].skuList[0].totalQuantity"
                                        v-if="
                                            !(goodsMap[item].disableEditQuantityMsg || goodsMap[item].disableEditGoodsMsg) &&
                                            editControl[EDIT_CONFIG.canEditGoodsInfo] &&
                                            editControl[EDIT_CONFIG.canEditQuantity]
                                        "
                                    />
                                    <v class="modify-quantity-input" v-else>
                                        <text class="dr4 ll" v-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">库存同步</text>
                                        <block v-else>{{ goodsMap[item].skuList[0].quantityType === 1 ? '不限' : goodsMap[item].skuList[0].totalQuantity }}</block>
                                    </v>
                                    <v class="s- ll" v-if="goodsMap[item].goodsId || goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">
                                        (
                                        <block v-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">本团已售</block>
                                        <block v-else>已团</block>
                                        <text class="ll dyk">{{ goodsMap[item].skuList[0].soldQuantity || 0 }}</text>
                                        件，
                                        <text v-if="goodsMap[item].skuList[0].reserveQuantity > 0">
                                            支付中
                                            <text class="ll">{{ goodsMap[item].skuList[0].reserveQuantity || 0 }}件</text>
                                            ，
                                        </text>
                                        可售卖数量
                                        <text class="ll" v-if="goodsMap[item].skuList[0].quantityType === 1">不限</text>
                                        <text class="ll" v-else-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">{{ goodsMap[item].quantity }}件</text>
                                        <text class="ll" v-else>
                                            {{ goodsMap[item].skuList[0].totalQuantity - goodsMap[item].skuList[0].soldQuantity - goodsMap[item].skuList[0].reserveQuantity }}件
                                        </text>
                                        )
                                    </v>
                                </v>
                            </v>
                        </block>
                        <v @tap.native="checkAllowedByEvent" :data-edit-key="EDIT_CONFIG.canEditGoodsInfo" :data-message="goodsMap[item].disableEditGoodsMsg">
                            <!-- parse <include src="../o/a.wxml"></include> -->
                            <block>
                                <v data-force-render @tap.native.stop.prevent="handleSelectBarClick" class="dot d04" data-target="multiLimitBuyIndex" :data-unique="item">
                                    <text class="bfw">可购数量</text>
                                    <v class="c2x">
                                        <text
                                            :class="
                                                'cyy dsg ' +
                                                (goodsMap[item].multiLimitBuyIndex[0] ? 'dsh' : '') +
                                                ' ' +
                                                (!editControl[EDIT_CONFIG.canEditGoodsInfo] || goodsMap[item].goodsConfig[EditKey.multiLimitBuyIndex][EditConfigKey.canEdit]
                                                    ? 'd0a'
                                                    : '')
                                            "
                                        >
                                            {{ LIMIT_BUY_MUTLI_OPTIONS[goodsMap[item].multiLimitBuyIndex[0]][goodsMap[item].multiLimitBuyIndex[1]] }}
                                        </text>
                                    </v>
                                    <v class="d don"></v>
                                </v>
                            </block>
                        </v>
                    </v>

                    <v class="dyp" v-if="showController.showGoodsEditBtns({ EDIT_CONFIG: EDIT_CONFIG, editControl: editControl, canFreeSignUp: canFreeSignUp })">
                        <block v-if="!goodsMap[item].goodsStatus || goodsMap[item].goodsStatus !== ActivityGoodsStatus.DELETE">
                            <!-- parse <include src="../h/a.wxml"></include> -->
                            <block>
                                <text
                                    @tap="addGoods"
                                    class="dyq"
                                    :data-in-view-index="inViewIndex"
                                    data-source="goods"
                                    :data-tab="tab"
                                    v-if="
                                        editControl[EDIT_CONFIG.canEditGoodsInfo] &&
                                        editControl[EDIT_CONFIG.canAddGoodsByEdit] &&
                                        tabsMap[tab].list.length < MAX_GOODS_LENGTH &&
                                        tab !== displayMarketTabKey
                                    "
                                >
                                    添加
                                </text>
                            </block>
                            <!-- parse <include src="../h/c.wxml"></include> -->
                            <block>
                                <block v-if="tabsMap[tab].list.length > 1 && tabsMap[tab].doingList.length > 1">
                                    <text @tap="moveUp" :class="'dyq ' + (inViewIndex === 0 || isSearch ? 'ab' : '')" :data-in-view-index="inViewIndex">上移</text>
                                    <text
                                        @tap="moveDown"
                                        :class="'dyq ' + (inViewIndex === tabsMap[tab].doingList.length - 1 || isSearch ? 'ab' : '')"
                                        :data-in-view-index="inViewIndex"
                                        :data-tab="tab"
                                    >
                                        下移
                                    </text>
                                    <text @tap="setTop" :class="'dyq ' + (inViewIndex === 0 ? 'ab' : '')" :data-in-view-index="inViewIndex" :data-unique="item">置顶</text>
                                </block>
                            </block>
                            <!-- parse <include src="../h/d.wxml"></include> -->
                            <block>
                                <text
                                    @tap="pullOffGoods"
                                    :class="
                                        'dyq ' +
                                        (!editControl[EDIT_CONFIG.canEditGoodsInfo] ||
                                        !editControl[EDIT_CONFIG.canGoodsPullOff] ||
                                        goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE
                                            ? 'ab'
                                            : '')
                                    "
                                    :data-unique="item"
                                    v-if="!isSupplyChain && isModify && status !== ActivityStatus.PREVIEW && goodsMap[item].goodsId"
                                >
                                    {{ goodsMap[item].goodsStatus !== ActivityGoodsStatus.OFF ? '下架' : '上架' }}
                                </text>
                            </block>
                            <!-- parse <include src="../h/b.wxml"></include> -->
                            <block>
                                <text
                                    @tap="deleteGoods"
                                    class="dyq"
                                    :data-in-view-index="inViewIndex"
                                    :data-index="inGoodsIndex"
                                    :data-unique="item"
                                    v-if="editControl[EDIT_CONFIG.canDeleteGoods]"
                                >
                                    删除
                                </text>
                            </block>
                        </block>
                    </v>
                </v>
            </s>

            <!-- parse <template is="goodsControl" :data="{name:'项目',tabsMap:tabsMap,tab:tab,editControl:editControl,EDIT_CONFIG:EDIT_CONFIG,imgUtil:imgUtil,MAX_GOODS_LENGTH:MAX_GOODS_LENGTH,canFreeSignUp:canFreeSignUp,backEndDeletedGoodsNumber:backEndDeletedGoodsNumber}" v-if="inGoodsIndex===tabs.length-1"></template> -->
            <block name="goodsControl" v-if="false" v-if="inGoodsIndex === tabs.length - 1">
                <v class="dyx">
                    <v
                        @tap.native="appendGoods"
                        :class="'dyy akt ' + (canFreeSignUp ? 'b' : '')"
                        v-if="editControl[EDIT_CONFIG.canEditGoodsInfo] && editControl[EDIT_CONFIG.canAddGoodsByEdit] && tabsMap[tab].list.length < MAX_GOODS_LENGTH"
                    >
                        <text id="append-goods-btn" style="font-size: 30rpx; line-height: 32rpx">添加{{ '商品' }}</text>
                    </v>
                </v>
                <v
                    @tap.native.stop.prevent="gotoDeleteList"
                    class="d1r"
                    v-if="editControl[EDIT_CONFIG.canEditGoodsInfo] && editControl[EDIT_CONFIG.canDeleteGoods] && backEndDeletedGoodsNumber"
                >
                    已删除{{ '商品' }}({{ backEndDeletedGoodsNumber }})
                </v>
            </block>
        </block>
    </view>
</template>

<style>
@import '@/packageCreate/pages/createChain/r/8/e.css';
@import '@/packageCreate/pages/createChain/r/8/c.css';
@import '@/packageCreate/pages/createChain/r/8/f.css';
@import '@/packageCreate/pages/createChain/r/8/i.css';
@import '@/packageCreate/pages/createChain/r/8/a.css';
</style>
