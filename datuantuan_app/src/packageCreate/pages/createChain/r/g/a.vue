<template>
    <view>
        <v class="dze dzz" style="border-bottom: none">
            <v class="b8-">{{ isLivestream ? '直播' + goodsTitle : goodsTitle }}</v>
            <v @tap.native="switchCardStyle" class="de3" v-if="showSwitchCardStyle">
                <v class="dzj"></v>
                <text class="dzk">切换{{ useNewCardStyle ? '旧版' : '新版' }}</text>
            </v>
            <v class="dzm"></v>
            <v
                @tap.native="handleForwardXcLibrary"
                class="dza"
                data-source="goods"
                v-if="materialForKtt && editControl[EDIT_CONFIG.showImportGoodsFromXCLibraryBtn] && !isLivestream"
            >
                素材导入
            </v>
            <v @tap.native="selectHelpSellGoods" class="dza" v-if="showPartGoodsSelectBtn">{{ showSelectCheckBox ? '取消帮卖商品' : '选择帮卖商品' }}</v>
            <v @tap.native="loadGoodsFromLibrary" class="dza" v-else-if="editControl[EDIT_CONFIG.showAddGoodsFromGoodsLibraryBtn]">从商品库导入</v>
            <v @tap.native="loadGoodsFromSettleLibrary" class="dza" v-if="isNewSettleChain">从供货商主页导入</v>
            <v @tap.native="loadGoodsFromOfficialLibrary" class="dza" v-if="editControl[EDIT_CONFIG.showAddGoodsFromOfficial]">
                {{ scInfoForEdit && scInfoForEdit.scResourceSn ? '从活动页导入' : '从开团清单导入' }}
            </v>
        </v>
        <eg
            @onSearch="handleSearch"
            exClsSearchClass="du4"
            inputClass="search-input"
            :placeholder="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS ? '搜索商品名称、角色' : '搜索商品名称、规格'"
            placeholderStyle="color: #9C9C9C"
            v-if="editControl[EDIT_CONFIG.showGoodsSearch]"
        ></eg>
        <v class="dz0" v-else></v>
        <v class="dye" v-if="tabs.length && tabs.length > 1">
            <v class="dyf">
                <lz @selectTabs="selectTabs" :selectTabKey="selectTabKey" :tabs="tabs" :tabsMap="tabsMap"></lz>
            </v>
            <e useNew log="6422255" v-if="editControl[EDIT_CONFIG.canEditGoodsInfo]">
                <v @tap.native="handleTabsControlClick" class="dyg">
                    <v class="dyh"></v>
                    <v class="dyi">管理</v>
                </v>
            </e>
        </v>
        <v id="goods-list-top"></v>
        <block v-if="tab === selectTabKey" v-for="(tab, inGoodsIndex) in tabs" :key="inGoodsIndex">
            <v class="dyj" v-if="!tabsMap[tab].list.length && isSearch">
                <bw :hintText="isSearch ? '暂无搜索结果' : '暂无商品'" type="goods"></bw>
            </v>

            <s @loadMore="loadMoreCacheList" :hasMore="tabsMap[tab].hasMore" :loading="tabsMap[tab].loading" noMoreText="" :rootMargin="1800" v-else>
                <v
                    :class="'age ' + (tabs.length && tabs.length > 1 ? 'dx6' : '') + ' ' + (inViewIndex === tabsMap[tab].doingList.length ? 'dx7' : '')"
                    v-if="!tabsMap[tab].hasMore || tabsMap[tab].loadIndex > inViewIndex"
                    v-for="(item, inViewIndex) in tabsMap[tab].list"
                    :key="inViewIndex"
                >
                    <v class="d2d">
                        <v :id="'goods_card_top_' + item" :style="'position: absolute; height: 0; margin-top: -' + (navBarHeight + 30) + 'px;'"></v>
                        <v @tap.native.stop.prevent="chooseHelpSellGoods" class="d2e" :data-unique="item" v-if="showSelectCheckBox"></v>
                        <v class="dx8">
                            <v class="dx" v-if="showSelectCheckBox && !goodsMap[item].goodsIsDelete">
                                <m :select="goodsMap[item].isSelectedHelpSell"></m>
                            </v>
                            <v class="dx9">
                                <v :class="'d1n ' + (editControl[EDIT_CONFIG.canEditGoodsInfo] ? '' : 'd1o') + ' ' + (goodsMap[item].isGoodsBlocked ? 'd1p' : '')">
                                    <v class="dya">{{ inViewIndex + 1 }}</v>
                                    <v class="dyb" v-if="goodsMap[item].isGoodsBlocked">商品屏蔽中</v>
                                    <block v-if="showController.showGoodsEditBtns({ EDIT_CONFIG: EDIT_CONFIG, editControl: editControl, canFreeSignUp: canFreeSignUp })">
                                        <block v-if="!goodsMap[item].goodsStatus || goodsMap[item].goodsStatus !== ActivityGoodsStatus.DELETE">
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
                                                    <text @tap="setTop" :class="'dyq ' + (inViewIndex === 0 ? 'ab' : '')" :data-in-view-index="inViewIndex" :data-unique="item">
                                                        置顶
                                                    </text>
                                                </block>
                                            </block>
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
                                    </block>
                                </v>
                                <v class="dx_" v-if="!useNewCardStyle">
                                    <!-- parse <template is="goodsName" :data="{name:'名称',placeholder:'请输入商品名称',item:item,EDIT_CONFIG:EDIT_CONFIG,editControl:editControl,goodsMap:goodsMap}"></template> -->
                                    <block name="goodsName">
                                        <v class="dot">
                                            <v class="bfw j2">{{ '名称' }}</v>
                                            <v class="c2x">
                                                <v class="dr_" v-if="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditGoodsName]">
                                                    {{ goodsMap[item].goodsName }}
                                                </v>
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
                                    <!-- parse <template is="goodsDesc" :data="{name:'商品描述',item:item,EDIT_CONFIG:EDIT_CONFIG,goodsMap:goodsMap,showSelectCheckBox:showSelectCheckBox}"></template> -->
                                    <block name="goodsDesc">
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
                                    <!-- parse <template is="goodsSku" :data="name:'规格',item:item,EDIT_CONFIG:EDIT_CONFIG,editControl:editControl,goodsMap:goodsMap,isSupplyChain:isSupplyChain,isAcgChain:subActivityType===SUB_ACTIVITY_TYPE.ACG_GOODS"></template> -->
                                    <block name="goodsSku">
                                        <v
                                            @tap.native="onGoodsSpecLineClick"
                                            class="dot"
                                            :data-edit-key="EDIT_CONFIG.canEditSkuInfo"
                                            :data-focus="item + '_sku'"
                                            :data-message="goodsMap[item].disableEditGoodsMsg"
                                            :data-unique="item"
                                        >
                                            <v class="bfw j2">{{ '名称' }}</v>
                                            <block v-if="goodsMap[item].needGoToMulSku">
                                                <v class="c2x">
                                                    <v class="c2z" v-for="(specItem, index) in goodsMap[item].skuInfoList" :key="index">
                                                        <text v-if="specItem.parentName && specItem.parentName !== '默认规格'">{{ specItem.parentName }}:</text>

                                                        <text v-for="(specName, idx) in specItem.specList" :key="idx">{{ idx !== 0 ? ',' : '' }}{{ specName.name }}</text>
                                                    </v>
                                                </v>
                                                <v class="d don" v-if="isSupplyChain"></v>
                                                <v data-force class="don" v-else-if="!goodsMap[item].disableEditGoodsMsg && editControl[EDIT_CONFIG.canEditMultiSpecs]">
                                                    修改多规格
                                                </v>
                                            </block>
                                            <v class="c2x" v-else-if="isSupplyChain">
                                                <v class="dr_">{{ (goodsMap[item].skuInfoList[0].specList[0] && goodsMap[item].skuInfoList[0].specList[0].name) || '' }}</v>
                                            </v>
                                            <block v-else>
                                                <v class="c2x">
                                                    <v
                                                        class="dr_"
                                                        v-if="
                                                            goodsMap[item].disableEditQuantityMsg || goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditSkuInfo]
                                                        "
                                                    >
                                                        {{ goodsMap[item].skuInfoList[0].specList[0].name }}
                                                    </v>
                                                    <input
                                                        @blur="onGoodsSkuSpecBlur"
                                                        @input="onGoodsInfoEdit"
                                                        class="dr_"
                                                        confirmType="next"
                                                        :data-focus="item + '_sku'"
                                                        data-target="skuInfoList[0].specList[0].name"
                                                        :data-unique="item"
                                                        :placeholder="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS ? '请输入角色等' : '请输入尺寸，颜色等'"
                                                        placeholderClass="c"
                                                        :value="goodsMap[item].skuInfoList[0].specList[0].name"
                                                        v-else
                                                    />
                                                </v>
                                                <v
                                                    data-add-new
                                                    data-force
                                                    class="don"
                                                    v-if="
                                                        !goodsMap[item].disableEditGoodsMsg && editControl[EDIT_CONFIG.canEditMultiSpecs] && editControl[EDIT_CONFIG.canEditSkuInfo]
                                                    "
                                                >
                                                    添加多规格
                                                </v>
                                            </block>
                                        </v>
                                    </block>
                                    <v class="dot" v-if="isSupplyChain && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                                        <text class="bfw">
                                            进货价
                                            <text class="dz8">(¥)</text>
                                        </text>
                                        <v class="c2x">
                                            <v class="ll">
                                                <block v-if="goodsMap[item].costPriceLowYuan !== goodsMap[item].costPriceHighYuan">
                                                    {{ goodsMap[item].costPriceLowYuan }}-{{ goodsMap[item].costPriceHighYuan }}
                                                </block>
                                                <block v-else>{{ goodsMap[item].costPriceLowYuan }}</block>
                                            </v>
                                        </v>
                                    </v>
                                    <!-- parse <template is="goodsPrice" :data="{name:'价格',item:item,EDIT_CONFIG:EDIT_CONFIG,editControl:editControl,goodsMap:goodsMap,isSupplyChain:isSupplyChain,canFreeSignUp:canFreeSignUp,maxSupplyChainPremiun:maxSupplyChainPremiun,activityType:activityType,ACTIVITY_TYPE:ACTIVITY_TYPE,commissionConfigType:commissionConfigType,COMMISSION_CONFIG_TYPE:COMMISSION_CONFIG_TYPE,SUPPLY_CHAIN_PREMIUN:SUPPLY_CHAIN_PREMIUN,MAX_GOODS_PRICE:MAX_GOODS_PRICE}"></template> -->
                                    <block name="goodsPrice">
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
                                                    v-if="
                                                        isSupplyChain ||
                                                        (activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && commissionConfigType === COMMISSION_CONFIG_TYPE.FREE_PRICING)
                                                    "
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
                                                                :placeholder="placeholder || '请输入价格'"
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
                                    <v class="dot" v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && commissionConfigType === COMMISSION_CONFIG_TYPE.FREE_PRICING">
                                        <text class="bfw">
                                            进货价
                                            <text class="dz8">(¥)</text>
                                        </text>
                                        <v class="c2x">
                                            <v>
                                                <block v-if="goodsMap[item].costPriceYuanInterval[0] !== goodsMap[item].costPriceYuanInterval[1]">
                                                    {{ goodsMap[item].costPriceYuanInterval[0] }}-{{ goodsMap[item].costPriceYuanInterval[1] }}
                                                </block>
                                                <block v-else>{{ goodsMap[item].costPriceYuanInterval[0] }}</block>
                                            </v>
                                        </v>
                                    </v>
                                    <!-- parse <template is="quantity" :data="{name:'库存',item:item,EDIT_CONFIG:EDIT_CONFIG,editControl:editControl,goodsMap:goodsMap,GOODS_MATERIAL_TYPE:GOODS_MATERIAL_TYPE}"></template> -->
                                    <block name="quantity">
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
                                                    <text class="ll" v-else-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">
                                                        {{ goodsMap[item].quantity }}件
                                                    </text>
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
                                                    <text class="ll" v-else-if="goodsMap[item].goodsMaterialType === GOODS_MATERIAL_TYPE.SYNCHRONIZE">
                                                        {{ goodsMap[item].quantity }}件
                                                    </text>
                                                    <text class="ll" v-else>
                                                        {{
                                                            goodsMap[item].skuList[0].totalQuantity -
                                                            goodsMap[item].skuList[0].soldQuantity -
                                                            goodsMap[item].skuList[0].reserveQuantity
                                                        }}件
                                                    </text>
                                                    )
                                                </v>
                                            </v>
                                        </v>
                                    </block>
                                    <!-- parse <template is="goodsWeight" :data="{item:item,goodsMap:goodsMap,EDIT_CONFIG:EDIT_CONFIG,editControl:editControl}" v-if="transportChargeByWeight"></template> -->
                                    <block name="goodsWeight" v-if="transportChargeByWeight">
                                        <v class="dot">
                                            <text class="bfw">
                                                重量
                                                <text class="dz8">(kg)</text>
                                            </text>
                                            <v class="c2x">
                                                <v class="dr_" v-if="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditGoodsInfo]">
                                                    {{ goodsMap[item].weight || '' }}
                                                </v>
                                                <input
                                                    @blur="handleStandardBlur"
                                                    @input="L"
                                                    class="dr_"
                                                    data-max="999.999"
                                                    data-max-message="商品重量不能超过999.999kg"
                                                    :data-path="'goodsMap.' + item + '.weight'"
                                                    data-type="weight"
                                                    :data-unique="item"
                                                    placeholder="请输入商品重量(含包装)"
                                                    placeholderClass="c"
                                                    style="font-size: 30rpx"
                                                    type="digit"
                                                    :value="goodsMap[item].weight || null"
                                                    v-else
                                                />
                                            </v>
                                        </v>
                                    </block>
                                    <block v-if="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER && $groupGray.useLimitQuantity">
                                        <v @tap.native="goToSetSpec" class="dot" data-from="quantity" :data-unique="item" v-if="goodsMap[item].needGoToMulSku">
                                            <text class="bfw">本团可售</text>
                                            <v class="c2x">
                                                <v>
                                                    {{ goodsMap[item].skuList.length }}个规格，
                                                    <text v-if="goodsMap[item].skuLimitQuantityInfo.quantityType === 1">不限</text>
                                                    <text v-else>共{{ goodsMap[item].skuLimitQuantityInfo.limitQuantity }}个</text>
                                                </v>
                                                <v class="s- ll">
                                                    (已团
                                                    <text class="ll">{{ goodsMap[item].skuLimitQuantityInfo.soldQuantity || 0 }}件</text>
                                                    ，
                                                    <text v-if="goodsMap[item].skuLimitQuantityInfo.reserveQuantity > 0">
                                                        支付中
                                                        <text class="ll">{{ goodsMap[item].skuLimitQuantityInfo.reserveQuantity }}件</text>
                                                        ，
                                                    </text>
                                                    可售卖数量
                                                    <text class="ll" v-if="goodsMap[item].skuLimitQuantityInfo.quantityType === 1">不限</text>
                                                    <text class="ll" v-else>
                                                        {{
                                                            goodsMap[item].skuLimitQuantityInfo.limitQuantity -
                                                            goodsMap[item].skuLimitQuantityInfo.soldQuantity -
                                                            goodsMap[item].skuLimitQuantityInfo.reserveQuantity
                                                        }}件
                                                    </text>
                                                    )
                                                </v>
                                            </v>
                                            <v class="d don"></v>
                                        </v>
                                        <v class="dot" v-else>
                                            <text class="bfw">本团可售</text>
                                            <v class="c2x">
                                                <input
                                                    @blur="onSkuLimitQuantityInfoModifyBlur"
                                                    @input="onSkuLimitQuantityInfoModifyInput"
                                                    :class="'dr_ ' + (goodsMap[item].goodsId ? 'll' : '')"
                                                    :data-unique="item"
                                                    placeholder="不限"
                                                    placeholderClass="c"
                                                    type="number"
                                                    :value="
                                                        goodsMap[item].skuList[0].skuLimitQuantity.quantityType === 1
                                                            ? ''
                                                            : goodsMap[item].skuList[0].skuLimitQuantity.limitQuantity
                                                    "
                                                />
                                                <v class="s- ll" v-if="goodsMap[item].goodsId">
                                                    (已团
                                                    <text class="ll">{{ goodsMap[item].skuList[0].skuLimitQuantity.soldQuantity || 0 }}件</text>
                                                    ，
                                                    <text v-if="goodsMap[item].skuList[0].skuLimitQuantity.reserveQuantity > 0">
                                                        支付中
                                                        <text class="ll">{{ goodsMap[item].skuList[0].skuLimitQuantity.reserveQuantity || 0 }}件</text>
                                                        ，
                                                    </text>
                                                    可售卖数量
                                                    <text class="ll" v-if="goodsMap[item].skuList[0].skuLimitQuantity.quantityType === 1">不限</text>
                                                    <text class="ll" v-else>
                                                        {{
                                                            goodsMap[item].skuList[0].skuLimitQuantity.limitQuantity -
                                                            goodsMap[item].skuList[0].skuLimitQuantity.soldQuantity -
                                                            goodsMap[item].skuList[0].skuLimitQuantity.reserveQuantity
                                                        }}件
                                                    </text>
                                                    )
                                                </v>
                                            </v>
                                        </v>
                                    </block>
                                    <v
                                        @tap.native="checkAllowedByEvent"
                                        :data-edit-key="EDIT_CONFIG.canEditGoodsInfo"
                                        :data-message="goodsMap[item].disableEditGoodsMsg"
                                        v-if="goodsMap[item].isExpend"
                                    >
                                        <!-- parse <include src="../o/a.wxml"></include> -->
                                        <block>
                                            <v
                                                data-force-render
                                                @tap.native.stop.prevent="handleSelectBarClick"
                                                class="dot d04"
                                                data-target="multiLimitBuyIndex"
                                                :data-unique="item"
                                            >
                                                <text class="bfw">可购数量</text>
                                                <v class="c2x">
                                                    <text
                                                        :class="
                                                            'cyy dsg ' +
                                                            (goodsMap[item].multiLimitBuyIndex[0] ? 'dsh' : '') +
                                                            ' ' +
                                                            (!editControl[EDIT_CONFIG.canEditGoodsInfo] ||
                                                            goodsMap[item].goodsConfig[EditKey.multiLimitBuyIndex][EditConfigKey.canEdit]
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
                                        <v class="dqb">
                                            <v class="dqc">
                                                <v class="bfw">设置为秒杀商品</v>
                                                <v class="c2x">
                                                    <switch
                                                        @change="changeQuickSellSwitch"
                                                        :checked="goodsMap[item].goodsActivityType === 1"
                                                        color="#07C160"
                                                        :data-unique="item"
                                                        :disabled="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditQuickSellSwitch]"
                                                    ></switch>
                                                </v>
                                            </v>
                                            <v class="dqd" v-if="goodsMap[item].goodsActivityType === 1">
                                                <v class="cnc">
                                                    <g3
                                                        @change="onGoodsStartTimeChange"
                                                        customTextColor="#58595B"
                                                        :data-unique="item"
                                                        :disabled="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditQuickSellStartTime]"
                                                        :showText="goodsMap[item].showSpikeStartTime"
                                                        :value="goodsMap[item].spikeStartTimeStr"
                                                    ></g3>
                                                </v>
                                                <v class="_w"></v>
                                                <v class="bl_">
                                                    <g3
                                                        @change="onGoodsEndTimeChange"
                                                        customTextColor="#58595B"
                                                        :data-unique="item"
                                                        :disabled="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditQuickSellEndTime]"
                                                        :showText="goodsMap[item].showSpikeEndTime"
                                                        :value="goodsMap[item].spikeEndTimeStr"
                                                    ></g3>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="dot dz7" :data-focus="item + '_priceInYuan'" data-from="price" :data-unique="item">
                                            <text class="bfw">
                                                划线价
                                                <text class="dz8">(¥)</text>
                                            </text>
                                            <l7
                                                @onGoodsPriceModifyBlur="onGoodsPriceModifyBlur"
                                                :disabled="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditGoodsInfo]"
                                                :marketPriceYuan="goodsMap[item].marketPriceYuan"
                                                :priceInterval="goodsMap[item].priceInterval"
                                                :unique="item"
                                            ></l7>
                                        </v>
                                        <!-- parse <template is="goodsCostPrice" :data="{goodsMap:goodsMap,item:item,EDIT_CONFIG:EDIT_CONFIG,editControl:editControl}" v-if="(!isSupplyChain&&activityType!==ACTIVITY_TYPE.DISTRIBUTION_HELPER)"></template> -->
                                        <block name="goodsCostPrice" v-if="!isSupplyChain && activityType !== ACTIVITY_TYPE.DISTRIBUTION_HELPER">
                                            <v
                                                @tap.native="onGoodsSpecLineClick"
                                                class="dot"
                                                :data-edit-key="EDIT_CONFIG.canEditCostPrice"
                                                data-from="price"
                                                :data-message="goodsMap[item].disableEditGoodsMsg"
                                                :data-unique="item"
                                            >
                                                <text class="bfw">
                                                    成本价
                                                    <text class="dz8">(¥)</text>
                                                </text>
                                                <block v-if="goodsMap[item].needGoToMulSku">
                                                    <v class="c2x">
                                                        <block v-if="goodsMap[item].realCostPriceInterval[0] !== goodsMap[item].realCostPriceInterval[1]">
                                                            {{ goodsMap[item].realCostPriceInterval[0] }}-{{ goodsMap[item].realCostPriceInterval[1] }}
                                                        </block>
                                                        <block v-else-if="goodsMap[item].realCostPriceInterval[0] !== ''">{{ goodsMap[item].realCostPriceInterval[0] }}</block>
                                                        <text class="cyy dsg" v-else>用于利润核算，仅团长可见</text>
                                                    </v>
                                                    <v class="d don"></v>
                                                </block>
                                                <v class="c2x" v-else>
                                                    <v class="dr_" v-if="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditCostPrice]">
                                                        {{ goodsMap[item].skuList[0].costPriceInYuan }}
                                                    </v>
                                                    <input
                                                        @blur="handleCostPriceBlur"
                                                        @input="handleCostPriceInput"
                                                        class="dr_"
                                                        :data-path="'goodsMap.' + item + '.skuList[0].costPriceInYuan'"
                                                        placeholder="用于利润核算，仅团长可见"
                                                        placeholderClass="c"
                                                        style="font-size: 30rpx"
                                                        type="digit"
                                                        :value="goodsMap[item].skuList[0].costPriceInYuan"
                                                        v-else
                                                    />
                                                </v>
                                            </v>
                                        </block>
                                        <!-- parse <template is="goodsIdentifier" :data="{goodsMap:goodsMap,item:item,EDIT_CONFIG:EDIT_CONFIG,editControl:editControl}"></template> -->
                                        <block name="goodsIdentifier">
                                            <v
                                                @tap.native="onGoodsSpecLineClick"
                                                class="dot"
                                                :data-edit-key="EDIT_CONFIG.canEditGoodsInfo"
                                                data-from="identifier"
                                                :data-message="goodsMap[item].disableEditGoodsMsg"
                                                :data-unique="item"
                                            >
                                                <text class="bfw">商品编码</text>
                                                <block v-if="goodsMap[item].needGoToMulSku">
                                                    <v class="c2x">
                                                        <block v-if="externalSkuIdUtil.getExternalIdNum(goodsMap[item])">
                                                            已设置{{ externalSkuIdUtil.getExternalIdNum(goodsMap[item]) }}个
                                                        </block>
                                                        <text class="cyy dsg" v-else>用于供应链订单统计和追踪</text>
                                                    </v>
                                                    <v class="d don"></v>
                                                </block>
                                                <v class="c2x" v-else>
                                                    <v class="dr_" v-if="goodsMap[item].disableEditGoodsMsg || !editControl[EDIT_CONFIG.canEditGoodsInfo]">
                                                        {{ goodsMap[item].skuList[0].externalSkuId }}
                                                    </v>
                                                    <input
                                                        @blur="handleStandardBlur"
                                                        @input="L"
                                                        class="dr_"
                                                        data-maxlength="30"
                                                        data-maxlength-message="商品编码最多30个字符"
                                                        :data-path="'goodsMap.' + item + '.skuList[0].externalSkuId'"
                                                        placeholder="用于供应链订单统计和追踪"
                                                        placeholderClass="c"
                                                        style="font-size: 30rpx"
                                                        :value="goodsMap[item].skuList[0].externalSkuId"
                                                        v-else
                                                    />
                                                </v>
                                            </v>
                                        </block>
                                        <v @tap.native="handleChangeClass" class="dot" :data-edit-key="EDIT_CONFIG.canEditGoodsInfo" :data-in-view-index="inViewIndex">
                                            <text class="bfw">更换分类</text>
                                            <v class="c2x">
                                                <text :class="'cyy dsg ' + (!editControl[EDIT_CONFIG.canEditGoodsInfo] ? 'd0a' : '')">
                                                    {{ goodsMap[item].displayCategoryName || goodsMap[item].categoryName }}
                                                </text>
                                            </v>
                                            <v class="d don"></v>
                                        </v>
                                    </v>
                                    <v
                                        @tap.native="toggleExpendBar"
                                        class="d14"
                                        data-expend-bar-key="goods"
                                        :data-goods-index="inViewIndex"
                                        :data-tab-index="inGoodsIndex"
                                        :data-unique="item"
                                        v-else
                                    >
                                        <v class="d15 d16">
                                            更多商品设置
                                            <v class="aw6"></v>
                                        </v>
                                    </v>
                                </v>
                                <v class="z2" v-else>
                                    <dp
                                        @onEditGoods="editGoods"
                                        @spikeStatusChange="onGoodsSpikeStatusChange"
                                        :canEditGoodsInfo="editControl[EDIT_CONFIG.canEditGoodsInfo] || editControl[EDIT_CONFIG.canEditMultiSpecs]"
                                        :data-unique="item"
                                        :goodsInfo="goodsMap[item]"
                                        :serverTime="serverTime"
                                    ></dp>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </s>

            <!-- parse <template is="goodsControl" :data="{name:'商品',isSearch:isSearch,tabsMap:tabsMap,tab:tab,editControl:editControl,EDIT_CONFIG:EDIT_CONFIG,imgUtil:imgUtil,MAX_GOODS_LENGTH:MAX_GOODS_LENGTH,isSupplyChain:isSupplyChain,canFreeSignUp:canFreeSignUp,backEndDeletedGoodsNumber:backEndDeletedGoodsNumber}"></template> -->
            <block name="goodsControl">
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
<script module="externalSkuIdUtil" lang="wxs" src="@/packageCreate/e/c.wxs"></script>

<style>
@import '@/packageCreate/pages/createChain/r/8/e.css';
@import '@/packageCreate/pages/createChain/r/8/c.css';
@import '@/packageCreate/pages/createChain/r/8/g.css';
@import '@/packageCreate/pages/createChain/r/8/f.css';
@import '@/packageCreate/pages/createChain/r/8/i.css';
@import '@/packageCreate/pages/createChain/r/8/h.css';
@import '@/packageCreate/pages/createChain/r/8/b.css';
@import '@/packageCreate/pages/createChain/r/8/d.css';
@import '@/packageCreate/pages/createChain/r/8/a.css';
</style>
