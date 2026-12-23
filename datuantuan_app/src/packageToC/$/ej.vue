<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="amount-select" v-if="false">
            <v class="t">数量</v>
            <v class="right">
                <v class="aze" v-if="goodsInfo.startBuy">{{ goodsInfo.startBuy }}件起购</v>
                <v class="azg" v-if="isSingleDirectBuy">卡券类商品单次限购1件。如需购买多件，请多次下单</v>
                <e @onImpr="pD($event, { tracker: 'SKU_SELECTOR_COUNTER' })" data-tracker="SKU_SELECTOR_COUNTER">
                    <v :class="'ayb ' + ($isAcgTheme ? 'gc' : '')">
                        <button
                            @tap="decreaseCount"
                            :class="
                                'gp aan ' +
                                (!tools.checkCountVaild(
                                    (localSelectSkuCountMap[targetSelectedSkuId] || 0) - 1,
                                    goodsInfo,
                                    selectedList,
                                    skuMap[targetSelectedSkuId],
                                    (selectSkuMap[targetSelectedSkuId] && selectSkuMap[targetSelectedSkuId].count) || 0,
                                    status,
                                    ActivityStatus,
                                    goodsLimitBuyNum,
                                    isSingleDirectBuy,
                                    $gray.quantityThreshold,
                                    isB
                                )
                                    ? 'b'
                                    : '')
                            "
                        ></button>
                        <input
                            @blur="handleCountChange"
                            class="y5"
                            confirmType="done"
                            :disabled="
                                goodsInfo.noStartGoodsSpike ||
                                goodsInfo.hadEndGoodsSpike ||
                                status === ActivityStatus.STOPPED ||
                                tools.getGoodsQuantity(isB, goodsInfo) === 0 ||
                                (goodsInfo.startBuy && tools.getGoodsQuantity(isB, goodsInfo) < goodsInfo.startBuy) ||
                                isSingleDirectBuy ||
                                goodsInfo.isOffShelves
                            "
                            maxlength="5"
                            type="number"
                            :value="
                                localSelectSkuCountMap[targetSelectedSkuId] === 0
                                    ? 0
                                    : localSelectSkuCountMap[targetSelectedSkuId]
                                    ? localSelectSkuCountMap[targetSelectedSkuId]
                                    : 1
                            "
                        />
                        <button
                            @tap="increaseCount"
                            :class="
                                'gp ' +
                                (!tools.checkCountVaild(
                                    (localSelectSkuCountMap[targetSelectedSkuId] || 0) + 1,
                                    goodsInfo,
                                    selectedList,
                                    skuMap[targetSelectedSkuId],
                                    (selectSkuMap[targetSelectedSkuId] && selectSkuMap[targetSelectedSkuId].count) || 0,
                                    status,
                                    ActivityStatus,
                                    goodsLimitBuyNum,
                                    isSingleDirectBuy,
                                    $gray.quantityThreshold,
                                    isB
                                )
                                    ? 'b'
                                    : '')
                            "
                        ></button>
                    </v>
                </e>
            </v>
        </block>
        <view @tap="closeSkuSelector" @touchmove.stop.prevent="move" :class="'k3 ' + (show ? 'h4' : '') + ' ' + (slow ? 'afp' : '')" v-if="show"></view>
        <v
            @transitionend.native="kA"
            @tap.native.stop.prevent="move"
            @touchmove.native.stop.prevent="move"
            :class="'ayc ' + (show ? 'h4' : '') + ' ' + (slow ? 'afp' : '') + ' ' + (enableAssist && goodsInfo.isAssist ? 'az9' : '') + ' ' + ($isAcgTheme ? 'gc' : '')"
        >
            <d4 :barrageList="barrageList" @onClose="closeSkuSelector" defaultBarrage="商品详情"></d4>
            <v @tap.native="setDataBooleanChange($event, { path: 'showDroneGoodsDialog' })" class="aye" data-path="showDroneGoodsDialog" v-if="goodsInfo.isDroneGoods">
                <v class="left">北京市区域内禁止租、售无人驾驶航空器</v>
                <v class="ayg">详情</v>
            </v>
            <v class="aye" v-else-if="promiseTips">
                <v class="ayf"></v>
                {{ promiseTips }}
            </v>
            <scroll-view enhanced scrollWithAnimation scrollY :class="'scroll-container ' + (inActivity ? 'ayk' : '')" :scrollTop="scrollTop">
                <v class="scroll-container-main">
                    <v class="sku-header">
                        <v :class="'sku-selector-header ' + (showFixedAnimation ? 'ayo' : '')">
                            <v class="ax6" v-if="targetSkuImage">
                                <j>
                                    <a
                                        @tap.native="handlePreviewImage($event, { src: targetSkuImage })"
                                        :data-src="targetSkuImage"
                                        mode="aspectFill"
                                        resizeWidth="276"
                                        :src="targetSkuImage"
                                        :watermark="watermark"
                                    ></a>
                                </j>
                                <ch :imgWidthRpx="184" :markInfo="goodsInfo.imageMark" v-if="showImgMark && goodsInfo.imageMark && goodsInfo.imageMark.markId"></ch>
                            </v>
                            <v class="awm">
                                <v
                                    :class="'goods-name-ctn ' + (showFixedAnimation ? 'ayo' : '') + ' ' + (isActivityC && canSimpleGoodsShare ? 'ayq' : '')"
                                    :style="'height: ' + (goodsNameHeight ? goodsNameHeight + 'px' : 'auto') + ';'"
                                >
                                    <v class="ays" v-if="goodsInfo.goodsStepPrice"></v>
                                    <v class="ayr" v-if="goodsInfo.giveawayEditable && goodsInfo.giveawayEditable.quantity > 0"></v>
                                    <v class="ayt" v-if="isSingleDirectBuy">兑换券</v>
                                    {{ goodsInfo.goodsName }}
                                </v>
                                <v class="ayu" v-if="enableAssist && goodsInfo.isAssist">
                                    <v class="ayw">
                                        <v class="ayx">￥</v>
                                        <v class="ayy">{{ goodsInfo.assistInfo.helpPriceYuan }}</v>
                                    </v>
                                    <v class="ay0">立省￥{{ goodsInfo.assistInfo.discountYuan }}</v>
                                </v>
                                <cg
                                    :groupPriceInYuan="groupPriceInYuan"
                                    :minOnSaleGroupPrice="goodsInfo.minOnSaleGroupPrice || goodsInfo.groupPrice"
                                    :needStartTag="goodsInfo.minOnSaleGroupPrice !== goodsInfo.maxOnSaleGroupPrice && !groupPriceInYuan"
                                    :parentSpare="goodsInfo.discountPrice || goodsInfo.minDiscount"
                                    :skuPriceText="skuPriceText"
                                    v-else-if="goodsInfo.goodsGroupPurchase && groupBuyCanUse"
                                ></cg>
                                <v :class="'ay1 ' + (!targetSkuImage ? 'ay6' : '') + ' ' + (showFixedAnimation ? 'ay2' : '')" v-else>
                                    <text class="ay3" v-if="spikeCanUse && goodsInfo.goodsActivityType === GOODS_ACTIVITY_TYPE.SPIKE">秒杀价</text>
                                    <text class="ep">
                                        <text class="ay4">¥</text>
                                        {{ skuPriceText }}
                                    </text>
                                    <text class="ay5" v-if="showCommissionPrice">{{ tools.getCommissionText(targetSelectedSkuId, skuMap[targetSelectedSkuId], goodsInfo) }}</text>
                                </v>
                                <v
                                    :class="'agp ' + (showFixedAnimation ? 'ayo' : '')"
                                    v-if="showGoodsStock.canShow(!isActivityC, showGoodsStockType, goodsInfo, authGoodsStock).status"
                                >
                                    库存{{ targetSelectedSkuId ? tools.getShowQuantity(isB, skuMap[targetSelectedSkuId]) : tools.getShowQuantity(isB, goodsInfo) }}
                                </v>
                                <v :class="'ayp ' + (!targetSkuImage ? 'ay7' : '')">{{ selectedSkusText }}</v>
                            </v>
                            <v @tap.native="s9" :class="'ayh ' + ($isAcgTheme ? 'gc' : '')" v-if="!showFixedAnimation && isActivityC && canSimpleGoodsShare"></v>
                            <v
                                :class="'azd ' + (showFixedAnimation ? 'azf' : '')"
                                v-if="
                                    (((status === ActivityStatus.DOING || status === ActivityStatus.NOT_STARTED) && tools.getGoodsQuantity(isB, goodsInfo) >= 0) ||
                                        status === ActivityStatus.STOPPED) &&
                                    isFixTop
                                "
                            >
                                <!-- parse <template is="amount-select" :data="{goodsInfo:goodsInfo,localSelectSkuCountMap:localSelectSkuCountMap,targetSelectedSkuId:targetSelectedSkuId,selectedList:selectedList,skuMap:skuMap,selectSkuMap:selectSkuMap,status:status,ActivityStatus:ActivityStatus,goodsLimitBuyNum:goodsLimitBuyNum,isSingleDirectBuy:isSingleDirectBuy,$gray:$gray,isB:isB,$isAcgTheme:$isAcgTheme}"></template> -->
                                <block name="amount-select">
                                    <v class="t">数量</v>
                                    <v class="right">
                                        <v class="aze" v-if="goodsInfo.startBuy">{{ goodsInfo.startBuy }}件起购</v>
                                        <v class="azg" v-if="isSingleDirectBuy">卡券类商品单次限购1件。如需购买多件，请多次下单</v>
                                        <e @onImpr="pD($event, { tracker: 'SKU_SELECTOR_COUNTER' })" data-tracker="SKU_SELECTOR_COUNTER">
                                            <v :class="'ayb ' + ($isAcgTheme ? 'gc' : '')">
                                                <button
                                                    @tap="decreaseCount"
                                                    :class="
                                                        'gp aan ' +
                                                        (!tools.checkCountVaild(
                                                            (localSelectSkuCountMap[targetSelectedSkuId] || 0) - 1,
                                                            goodsInfo,
                                                            selectedList,
                                                            skuMap[targetSelectedSkuId],
                                                            (selectSkuMap[targetSelectedSkuId] && selectSkuMap[targetSelectedSkuId].count) || 0,
                                                            status,
                                                            ActivityStatus,
                                                            goodsLimitBuyNum,
                                                            isSingleDirectBuy,
                                                            $gray.quantityThreshold,
                                                            isB
                                                        )
                                                            ? 'b'
                                                            : '')
                                                    "
                                                ></button>
                                                <input
                                                    @blur="handleCountChange"
                                                    class="y5"
                                                    confirmType="done"
                                                    :disabled="
                                                        goodsInfo.noStartGoodsSpike ||
                                                        goodsInfo.hadEndGoodsSpike ||
                                                        status === ActivityStatus.STOPPED ||
                                                        tools.getGoodsQuantity(isB, goodsInfo) === 0 ||
                                                        (goodsInfo.startBuy && tools.getGoodsQuantity(isB, goodsInfo) < goodsInfo.startBuy) ||
                                                        isSingleDirectBuy ||
                                                        goodsInfo.isOffShelves
                                                    "
                                                    maxlength="5"
                                                    type="number"
                                                    :value="
                                                        localSelectSkuCountMap[targetSelectedSkuId] === 0
                                                            ? 0
                                                            : localSelectSkuCountMap[targetSelectedSkuId]
                                                            ? localSelectSkuCountMap[targetSelectedSkuId]
                                                            : 1
                                                    "
                                                />
                                                <button
                                                    @tap="increaseCount"
                                                    :class="
                                                        'gp ' +
                                                        (!tools.checkCountVaild(
                                                            (localSelectSkuCountMap[targetSelectedSkuId] || 0) + 1,
                                                            goodsInfo,
                                                            selectedList,
                                                            skuMap[targetSelectedSkuId],
                                                            (selectSkuMap[targetSelectedSkuId] && selectSkuMap[targetSelectedSkuId].count) || 0,
                                                            status,
                                                            ActivityStatus,
                                                            goodsLimitBuyNum,
                                                            isSingleDirectBuy,
                                                            $gray.quantityThreshold,
                                                            isB
                                                        )
                                                            ? 'b'
                                                            : '')
                                                    "
                                                ></button>
                                            </v>
                                        </e>
                                    </v>
                                </block>
                            </v>
                        </v>
                    </v>
                    <v class="ay8" v-if="goodsInfo.giveawayEditable && goodsInfo.giveawayEditable.quantity > 0">
                        <v class="ay9" v-if="goodsInfo.giveawayEditable.goodsCover">
                            <j>
                                <a :data-src="goodsInfo.giveawayEditable.goodsCover" mode="aspectFill" resizeWidth="136" :src="goodsInfo.giveawayEditable.goodsCover"></a>
                            </j>
                        </v>
                        <v class="ay_">
                            <v class="ay-">
                                <v class="aa5">赠品</v>
                                <v class="aa6">{{ goodsInfo.giveawayEditable.goodsName }}</v>
                            </v>
                            <v class="aza">
                                <v class="azb">¥0</v>
                                <v class="azc">¥{{ formateModule.formatPrice(goodsInfo.giveawayEditable.marketPrice) }}</v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="mE" class="azh" v-if="skuCertificationList.length">
                        <v class="azi"></v>
                        <v class="azj">
                            商品符合国家标准
                            <text>|</text>
                            已获得产品数字标识
                        </v>
                        <v class="azk"></v>
                    </v>
                    <v class="q4">
                        <dz inActivity :addCount="localSelectSkuCountMap[selectedSkuId]" :goodsItem="goodsInfo" v-if="goodsInfo.goodsStepPrice"></dz>
                        <v class="sku-spec-selector" v-if="skuSpecSelectorVisible">
                            <d0
                                @onSelectedSkuIdChange="handleSelectedSkuIdChange"
                                :goodsInfo="goodsInfo"
                                :isB="isB"
                                :selectedSkuId="targetSelectedSkuId"
                                :show="skuSpecSelectorVisible"
                                :skuMap="skuMap"
                            ></d0>
                        </v>
                        <v
                            :class="'amount-selector-container ' + (showFixedAnimation ? 'azf' : '')"
                            v-if="
                                ((status === ActivityStatus.DOING || status === ActivityStatus.NOT_STARTED) && tools.getGoodsQuantity(isB, goodsInfo) >= 0) ||
                                status === ActivityStatus.STOPPED
                            "
                        >
                            <!-- parse <template is="amount-select" :data="{goodsInfo:goodsInfo,localSelectSkuCountMap:localSelectSkuCountMap,targetSelectedSkuId:targetSelectedSkuId,selectedList:selectedList,skuMap:skuMap,selectSkuMap:selectSkuMap,status:status,ActivityStatus:ActivityStatus,goodsLimitBuyNum:goodsLimitBuyNum,isSingleDirectBuy:isSingleDirectBuy,$gray:$gray,isB:isB,$isAcgTheme:$isAcgTheme}"></template> -->
                            <block name="amount-select" v-if="false">
                                <v class="t">数量</v>
                                <v class="right">
                                    <v class="aze" v-if="goodsInfo.startBuy">{{ goodsInfo.startBuy }}件起购</v>
                                    <v class="azg" v-if="isSingleDirectBuy">卡券类商品单次限购1件。如需购买多件，请多次下单</v>
                                    <e @onImpr="pD($event, { tracker: 'SKU_SELECTOR_COUNTER' })" data-tracker="SKU_SELECTOR_COUNTER">
                                        <v :class="'ayb ' + ($isAcgTheme ? 'gc' : '')">
                                            <button
                                                @tap="decreaseCount"
                                                :class="
                                                    'gp aan ' +
                                                    (!tools.checkCountVaild(
                                                        (localSelectSkuCountMap[targetSelectedSkuId] || 0) - 1,
                                                        goodsInfo,
                                                        selectedList,
                                                        skuMap[targetSelectedSkuId],
                                                        (selectSkuMap[targetSelectedSkuId] && selectSkuMap[targetSelectedSkuId].count) || 0,
                                                        status,
                                                        ActivityStatus,
                                                        goodsLimitBuyNum,
                                                        isSingleDirectBuy,
                                                        $gray.quantityThreshold,
                                                        isB
                                                    )
                                                        ? 'b'
                                                        : '')
                                                "
                                            ></button>
                                            <input
                                                @blur="handleCountChange"
                                                class="y5"
                                                confirmType="done"
                                                :disabled="
                                                    goodsInfo.noStartGoodsSpike ||
                                                    goodsInfo.hadEndGoodsSpike ||
                                                    status === ActivityStatus.STOPPED ||
                                                    tools.getGoodsQuantity(isB, goodsInfo) === 0 ||
                                                    (goodsInfo.startBuy && tools.getGoodsQuantity(isB, goodsInfo) < goodsInfo.startBuy) ||
                                                    isSingleDirectBuy ||
                                                    goodsInfo.isOffShelves
                                                "
                                                maxlength="5"
                                                type="number"
                                                :value="
                                                    localSelectSkuCountMap[targetSelectedSkuId] === 0
                                                        ? 0
                                                        : localSelectSkuCountMap[targetSelectedSkuId]
                                                        ? localSelectSkuCountMap[targetSelectedSkuId]
                                                        : 1
                                                "
                                            />
                                            <button
                                                @tap="increaseCount"
                                                :class="
                                                    'gp ' +
                                                    (!tools.checkCountVaild(
                                                        (localSelectSkuCountMap[targetSelectedSkuId] || 0) + 1,
                                                        goodsInfo,
                                                        selectedList,
                                                        skuMap[targetSelectedSkuId],
                                                        (selectSkuMap[targetSelectedSkuId] && selectSkuMap[targetSelectedSkuId].count) || 0,
                                                        status,
                                                        ActivityStatus,
                                                        goodsLimitBuyNum,
                                                        isSingleDirectBuy,
                                                        $gray.quantityThreshold,
                                                        isB
                                                    )
                                                        ? 'b'
                                                        : '')
                                                "
                                            ></button>
                                        </v>
                                    </e>
                                </v>
                            </block>
                            <v class="amount-observer"></v>
                        </v>
                        <d1 :collectionActivityNo="collectionActivityNo" :goodsId="goodsInfo.goodsId" :participateCount="participateCount" :title="goodsInfo.goodsName"></d1>
                        <block v-if="!noDetail">
                            <v class="nj" v-if="goodsInfo.goodsDesc">
                                <v class="azl">
                                    <v class="r7">商品描述</v>
                                    <v
                                        @tap.native="showCertificationDialog"
                                        class="als"
                                        v-if="showImgMark && goodsInfo.imageMark && goodsInfo.imageMark.markId === STAR_GOODS_MARK_ID"
                                    >
                                        快团团认证商品
                                        <a :src="imgUtil.getCDNImgURL('wx/25cf')" vClass="azm"></a>
                                    </v>
                                </v>
                                <v @longpress.native="mq" class="azn">
                                    <text space="nbsp">{{ goodsInfo.goodsDesc }}</text>
                                </v>
                            </v>
                            <v class="azp" v-if="goodsInfo.videoList && goodsInfo.videoList.length">
                                <v @longpress.native="eL($event, { url: item.videoUrl })" :data-url="item.videoUrl" v-for="(item, index) in goodsInfo.videoList" :key="index">
                                    <e
                                        @onImpr="ms($event, { idx: index })"
                                        @onLeave="mu($event, { idx: index })"
                                        :data-idx="index"
                                        intersectionRatio="1"
                                        :longObserver="inActivity && !isB"
                                        :rootBottom="videoObserverBottom"
                                        :rootTop="VIDEO_TOP_OBSERVER"
                                    >
                                        <k
                                            :aigcVideo="item.aigcVideo"
                                            @onPlayEnded="mv($event, { idx: index })"
                                            @onPlayVideo="playVideo($event, { idx: index })"
                                            @onTimeUpdate="mw($event, { idx: index })"
                                            :cover="item.cover"
                                            :data-idx="index"
                                            externalClass="azo"
                                            :pause="videoPauseMap[index]"
                                            :playing="isPlayingVideo"
                                            :url="item.videoUrl"
                                        ></k>
                                    </e>
                                </v>
                            </v>
                            <v class="azp" v-if="goodsInfo.picUrlList.length > 0">
                                <e useNew @onImpr="mx($event, { index })" :data-index="index" v-for="(item, index) in goodsInfo.picUrlList" :key="index">
                                    <a
                                        @tap.native="my($event, { index })"
                                        :data-index="index"
                                        mode="widthFix"
                                        :resizeMaxWidth="1053"
                                        :src="item"
                                        vClass="azq"
                                        :watermark="watermark"
                                        :webp="false"
                                    ></a>
                                </e>
                            </v>
                        </block>
                        <v class="l-"></v>
                        <d5 :goodsPropertyList="goodsInfo.goodsPropertyList" :watermark="watermark" v-if="goodsInfo.goodsPropertyList.length"></d5>
                    </v>
                </v>
            </scroll-view>
            <block v-if="status === ActivityStatus.DOING || status === ActivityStatus.NOT_STARTED">
                <v
                    class="footer-container az_"
                    v-if="enableAssist && goodsInfo.isAssist && status === ActivityStatus.DOING && goodsInfo.assistInfo.status !== ASSIST_STATUS.CAN_USE_COUPON"
                >
                    <v class="az-">
                        <v @tap.native="handleCheck" class="a0a _-">
                            <v class="a0b">
                                <v class="abr">￥</v>
                                <v>{{ goodsInfo.fmtMarketPrice }}</v>
                            </v>
                            <v class="a0c">直接购买</v>
                        </v>
                        <v @tap.native="s6" class="a0a a0d">
                            <v class="a0b">
                                <v class="abr">￥</v>
                                <v>{{ goodsInfo.assistInfo.helpPriceYuan }}</v>
                            </v>
                            <v v-if="goodsInfo.assistInfo.status === ASSIST_STATUS.CURRENT_ONGOING">继续邀请</v>
                            <v class="a0c" v-else>低价购买</v>
                        </v>
                    </v>
                    <t></t>
                </v>
                <v class="footer-container az0" v-else>
                    <v class="lm az0 az1" v-if="goodsInfo.isOffShelves">已下架</v>
                    <v class="_5" v-else-if="goodsInfo.goodsGroupPurchase && tools.getGoodsQuantity(isB, goodsInfo) && groupBuyCanUse">
                        <dy
                            @handleCheckBuyGroup="handleCheckBuyGroup"
                            @handleCheckBuySimple="handleCheckBuySimple"
                            :goodsInfo="goodsInfo"
                            :groupPriceInYuan="groupPriceInYuan"
                            :query="query"
                            :singleGroupBuyShareData="singleGroupBuyShareData"
                            :skuPriceText="skuPriceText"
                            :targetSelectedSkuCount="localSelectSkuCountMap[targetSelectedSkuId]"
                        ></dy>
                    </v>
                    <v class="lm az0 az1" v-else-if="goodsInfo.hadEndGoodsSpike">秒杀已结束</v>
                    <block v-else-if="!tools.getGoodsQuantity(isB, goodsInfo) && inActivity">
                        <v @tap.native="remindCaptain" :class="'lm az0 ' + (isReminded ? 'ayd' : '')" v-if="!isB">
                            <e @onImpr="s_">{{ isReminded ? '已提醒补货' : '提醒补货' }}</e>
                        </v>
                        <v class="lm ayd az0" v-else>已抢光</v>
                    </block>
                    <v class="lm ayd az0" v-else-if="goodsInfo.noStartGoodsSpike">秒杀未开始</v>
                    <v v-else-if="tools.getGoodsQuantity(isB, goodsInfo) && (!goodsInfo.startBuy || tools.getGoodsQuantity(isB, goodsInfo) >= goodsInfo.startBuy)">
                        <v @tap.native="s5" class="lm az0 az2" v-if="isSingleDirectBuy">
                            <v class="g5" v-if="currentAmount">¥{{ currentAmount }}</v>
                            <v class="az3">跟团购买</v>
                        </v>
                        <v @tap.native="s5" class="lm az0" v-else-if="onlyDirectBuy">直接购买</v>
                        <v class="az4" v-else-if="useDirectBuy">
                            <v @tap.native="handleCheck" class="az5">
                                <v class="az6"></v>
                                <v class="az7">加入购物车</v>
                            </v>
                            <v @tap.native="s5($event, { log: trackingRole > 0 ? '9952395' : '' })" class="az8" :data-log="trackingRole > 0 ? '9952395' : ''">
                                <e useNew :log="trackingRole > 0 ? '9952395' : ''">跟团购买</e>
                            </v>
                        </v>
                        <v @tap.native="handleCheck" class="lm az0" v-else>加入购物车</v>
                    </v>
                    <v class="lm ayd az0" v-else>已抢光</v>
                    <t></t>
                </v>
            </block>
            <v class="footer-container az0" v-else>
                <v class="lm ayd az0">
                    <block v-if="status === ActivityStatus.STOPPED">团购已结束</block>
                    <block v-else-if="status === ActivityStatus.PREVIEW">未发布</block>
                    <block v-else>未开始</block>
                </v>
                <t></t>
            </v>
        </v>
        <v class="a0f">
            <!-- parse <include src="s.wxml"></include> -->
            <block>
                <d2
                    @close="handleOperatePanelClose($event, { type: operatePanelType })"
                    @onValueChange="handleOperateChange($event, { type: operatePanelType })"
                    :data-type="operatePanelType"
                    :disableScroll="operatePanelDisableScroll"
                    :itemsClass="'__' + itemsClass"
                    :operatePanelTheme="operatePanelTheme"
                    :options="operatePanelOptions"
                    :show="showOperatePanel"
                    :showCancel="operatePanelShowCancel"
                    :showGrayBottomLine="!!operatePanelTitle"
                    :showSelectIcon="operatePanelSelectIcon"
                    :title="operatePanelTitle"
                    :value="operatePanelValue"
                ></d2>
            </block>
        </v>
        <d3 @close="mz" :goodsInfo="goodsInfo" :isAcg="$isAcgTheme" :selectedSkuId="targetSelectedSkuId" :skuMap="skuMap" v-if="showSkuPreviewDialog"></d3>
        <d6 @close="mE" :skuCertificationList="skuCertificationList" v-if="showSkuCertificationPanel"></d6>
        <d7 @close="setDataBooleanChange($event, { path: 'showDroneGoodsDialog' })" data-path="showDroneGoodsDialog" v-if="showDroneGoodsDialog"></d7>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import cg from './c3';
import dy from './ms';
import __wtu_imp_k from '../../activityAsy/a/z';
import dz from './mu';
import d0 from './mv';
import __wtu_imp_t from '../../e/b4/a/a';
import ch from '../../e/bw/b';
import __wtu_imp_e from '../../e/b1/b';
import d1 from './b9';
import d2 from '../../e/cs/a';
import d3 from './ei';
import d4 from './dv';
import d5 from './mr';
import d6 from './mt';
import d7 from './mq';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/a');
var e = require('../../@babel/runtime/w');
var i = require('../../c');
var s = require('./e5.js');
var o = require('./jn.js');
var a = require('./lj.js');
var r = require('./mw.js');
var n = require('./gh.js');
var d = require('./gi.js');
var u = require('./fq.js');
var l = require('./a0.js');
var c = require('./f.js');
var h = require('./mp.js');
var g = require('./y.js');
var S = require('./ht.js');
var m = require('./hu.js');
function p(t) {
    var { categoryList: e, categoryListMap: i, skuIdList: s, skuMap: o } = t;
    var a = Object.keys(o).reduce((t, e) => {
        var { specList: i } = o[e];
        t[i.map((t) => t.specId).join(',')] = e;
        return t;
    }, {});
    return e.length
        ? e
              .reduce((t, e) => {
                  var s = [];
                  if (t.length) {
                      t.map((t) => {
                          i[e].forEach((e) => {
                              s.push(t + ',' + e.specId);
                          });
                      });
                  } else {
                      i[e].forEach((t) => {
                          s.push(t.specId);
                      });
                  }
                  return s;
              }, [])
              .map((t) => a[t])
              .filter((t) => !!t)
        : s;
}
var { screenHeight: k } = (0, i.b4)();
var v = Math.ceil((0, i.I)(470));
var I = -Math.ceil(0.3 * k);
var y = {
    SKU_SELECTOR_COUNTER: 4350311
};
(0, i.p)({
    b: [c.o, h.d, g.q, i.a],
    p: {
        useDirectBuy: [2, false],
        showFixedAnimation: [2, true],
        show: [
            2,
            false,
            function (t, e) {
                if (t && t !== e) {
                    var i = {
                        scrollTop: 0,
                        skuSpecSelectorVisible: true,
                        showFixedAnimation: false,
                        isReminded: false,
                        isFixTop: false
                    };
                    var {
                        selectedSkuId: s,
                        targetSelectedSkuId: o,
                        skuMap: a,
                        goodsInfo: { skuIdList: n, categoryList: d, categoryListMap: u, goodsId: l },
                        disableDefaultSpec: c,
                        goodsRemindedMap: h,
                        isSingleDirectBuy: g
                    } = this;
                    if (h[l]) {
                        i.isReminded = h[l].isReminded;
                    }
                    if (s && s !== o)
                        Object.assign(i, {
                            targetSelectedSkuId: s
                        });
                    else if (!s && !a[o]) {
                        var S = '';
                        if (d.length <= 1 && !c) {
                            S =
                                (0, r.g)({
                                    skuIdList: p({
                                        categoryList: d,
                                        categoryListMap: u,
                                        skuIdList: n,
                                        skuMap: a
                                    }),
                                    skuMap: a
                                })[0] || '';
                        }
                        Object.assign(i, {
                            targetSelectedSkuId: S
                        });
                    }
                    var m = (n || [])
                        .map((t) => {
                            var { skuQuantityIdentifyUrl: e, skuName: i } = a[t] || {};
                            return {
                                skuQuantityIdentifyUrl: e,
                                skuName: i
                            };
                        })
                        .filter((t) => !!t.skuQuantityIdentifyUrl);
                    Object.assign(i, {
                        isFixTop: !g,
                        skuCertificationList: m
                    });
                    this.s(i, () => {
                        if (i.isFixTop) {
                            this.doingAnimation = false;
                            this.getGoodsNameHeight();
                            this.queryScrollAbout();
                        }
                    });
                    this.triggerImpr();
                }
            }
        ],
        disableDefaultSpec: [2, false],
        enableAssist: [2, false],
        purchasedNum: [1, 0],
        groupBuyCanUse: [2, false],
        spikeCanUse: [2, false],
        selectedSkuId: [1, 0],
        orderGroupSn: [0, ''],
        collectionActivityNo: [0, ''],
        selectedList: [4, []],
        query: [3, {}],
        goodsInfo: [3, {}],
        skuMap: [3, {}],
        selectSkuMap: [3, {}],
        slow: [2, true],
        singleGroupBuyShareData: [3, {}],
        status: [1, i.M.DOING],
        noDetail: [2, false],
        nototal: [2, false],
        showImgMark: [2, false],
        isActivityC: [2, false],
        canSimpleGoodsShare: [2, false],
        watermark: [3, {}],
        showGoodsStockType: [1, u.S.LIMIT_20_SHOW],
        authGoodsStock: [2, false],
        trackingRole: [1, 0],
        inActivity: [2, false],
        isB: [2, false],
        goodsRemindedMap: [
            3,
            {},
            function (t) {
                var {
                    goodsInfo: { goodsId: e }
                } = this;
                if (t[e]) {
                    this.s({
                        isReminded: t[e].isReminded
                    });
                }
            }
        ],
        isSingleDirectBuy: [2, false],
        onlyDirectBuy: [2, false],
        goodsLimitBuyNum: [1, a.L],
        groupVideoDownloadMod: [2, false],
        showCommissionPrice: [2, false],
        skuTrackingInfo: [3, {}],
        captainUserNo: [0, ''],
        barrageList: [4, []],
        deliveryTimeType: [
            1,
            0,
            function (t) {
                (t !== S.E.Hours24 && t !== S.E.Hours48) ||
                    this.s({
                        promiseTips: '团长承诺：下单后' + m.E[t] + '内发货'
                    });
            }
        ],
        participateCount: [1, 0]
    },
    _videoPlayTimeMap: {},
    observer: null,
    d: {
        ActivityStatus: i.M,
        ASSIST_STATUS: n.A,
        GOODS_ACTIVITY_TYPE: d.G,
        STAR_GOODS_MARK_ID: s.S,
        skuSpecSelectorVisible: false,
        targetSelectedSkuId: '',
        targetSkuImage: '',
        selectedSkusText: '',
        skuPriceText: '',
        groupPriceInYuan: '',
        scrollTop: 0,
        drawIsEnable: false,
        localSelectSkuCountMap: {},
        isPlayingVideo: false,
        showIncreaseBtns: false,
        goodsNameHeight: '',
        isReminded: false,
        currentAmount: 0,
        doingAnimation: false,
        $gray: {
            quantityThreshold: 200
        },
        videoPauseMap: {},
        videoObserverTop: I,
        videoObserverBottom: v,
        currentPlayVideoIndex: -1,
        promiseTips: '',
        showSkuCertificationPanel: false
    },
    lifetimes: {
        created() {
            this._videoPlayTimeMap = {};
        },
        detached() {
            this.mt(this.currentPlayVideoIndex);
        }
    },
    pageLifetimes: {
        hide() {
            this.mt(this.currentPlayVideoIndex);
        }
    },
    m: {
        move() {},
        closeSkuSelector() {
            var { skuTrackingInfo: t } = this;
            if (t.close) {
                this.$click({
                    page_el_sn: t.close
                });
            }
            this.t('close');
            this.s({
                skuSpecSelectorVisible: false,
                localSelectSkuCountMap: {},
                goodsNameHeight: 0
            });
        },
        kA() {
            var t;
            var { show: e } = this;
            e ||
                (this.observer && ((this.doingAnimation = false), null === (t = this.observer) || void 0 === t || t.disconnect(), (this.observer = null)),
                this.s({
                    isPlayingVideo: false,
                    showFixedAnimation: false,
                    isFixTop: false,
                    scrollTop: 0,
                    skuSpecSelectorVisible: false
                }));
        },
        previewImage(t) {
            var { current: e, urls: i } = t;
            var { watermark: s } = this;
            var { currentUrl: o, urlList: a } = (0, l.g)({
                current: e,
                urls: i,
                watermark: s
            });
            uni.previewImage({
                current: o,
                urls: a
            });
        },
        handleSelectedSkuIdChange(s) {
            var { selectedSkuId: o, targetSkuImage: r, skuPriceText: n, groupPriceInYuan: d = '', selectedSkusText: u } = (0, i.g)(s);
            var { skuMap: l, selectedList: c, goodsInfo: h, selectSkuMap: g, localSelectSkuCountMap: S, goodsLimitBuyNum: m, isB: p } = this;
            var k = {
                targetSelectedSkuId: o,
                targetSkuImage: r,
                skuPriceText: n,
                groupPriceInYuan: d,
                selectedSkusText: u
            };
            if (o) {
                var { price: v = 0, quantity: I, desensitizedQuantity: y } = l[o];
                var f =
                    (0, i.k)(S, '' + o) ||
                    (0, a.g)({
                        count: 1,
                        goodsInfo: h,
                        selectedList: c,
                        skuInfo: e(
                            e({}, l[o]),
                            {},
                            {
                                quantity: p ? I : y
                            }
                        ),
                        selectSkuMap: g,
                        fromSkuSelector: true,
                        customLimitBuyNum: m
                    });
                Object.assign(k, {
                    localSelectSkuCountMap: t({}, o, f),
                    currentAmount: +i.N.price(f * v, 100)
                });
            }
            this.s(k);
        },
        s3() {
            var { goodsInfo: t, status: e, isSingleDirectBuy: s, isB: o } = this;
            var a = e === i.M.STOPPED;
            var r = e === i.M.DOING;
            var n = e === i.M.DELETE;
            var { desensitizedQuantity: d, quantity: u } = t;
            var l = o ? u : d;
            return (
                !!(t.noStartGoodsSpike || a || n || (r && 0 === l) || t.hadEndGoodsSpike || (t.startBuy && l < t.startBuy) || s || t.isOffShelves) &&
                (a
                    ? this.showToast({
                          title: '团购已结束'
                      })
                    : (r && 0 === l) || t.hadEndGoodsSpike || (t.startBuy && l < t.startBuy)
                    ? this.showToast({
                          title: '商品已抢光'
                      })
                    : n
                    ? this.showToast({
                          title: '团已删除'
                      })
                    : s
                    ? this.showToast({
                          title: '卡券类商品单次限购1件。如需购买多件，请多次下单'
                      })
                    : t.isOffShelves &&
                      this.showToast({
                          title: '商品已下架'
                      }),
                true)
            );
        },
        _handleCountChange: (0, i.bM)(
            (0, i._)(function (s) {
                var { deltaCount: o, curCount: r } = s;
                var that = this;
                var {
                    targetSelectedSkuId: d,
                    selectedList: u,
                    selectSkuMap: l,
                    skuMap: c,
                    goodsInfo: h,
                    localSelectSkuCountMap: g,
                    goodsLimitBuyNum: S,
                    isB: m,
                    $gray: p,
                    collectionActivityNo: k
                } = that;
                var v = (0, i.k)(g, '' + d) || 0;
                var I = void 0 !== r ? +r : v + o;
                var y = ((0, i.k)(l, d + '.count') || 0) + I;
                var f = e({}, c[d]);
                return (0, i.D)(function () {
                    if (d && f) {
                        var { price: e = 0, goodsId: s, desensitizedQuantity: r } = f;
                        return (0, i.d)(
                            function () {
                                if (!m) {
                                    return (0, i.f)(
                                        that.getAvaliableQuantity({
                                            desensitizedQuantity: r,
                                            quantityThreshold: p.quantityThreshold,
                                            currentCount: y,
                                            collectionActivityNo: k,
                                            goodsId: s,
                                            selectedSkuId: d
                                        }),
                                        function (t) {
                                            f.quantity = t;
                                        }
                                    );
                                }
                            },
                            function () {
                                var s = (0, a.c)({
                                    deltaCount: I,
                                    selectedSkuId: d,
                                    selectedList: u,
                                    selectSkuMap: l,
                                    skuInfo: f,
                                    goodsInfo: h,
                                    fromSkuSelector: true,
                                    originDeltaCount: o,
                                    customLimitBuyNum: S
                                });
                                that.s(t(t({}, 'localSelectSkuCountMap.' + d, Math.max(1, s - ((0, i.k)(l, d + '.count') || 0))), 'currentAmount', +i.N.price(s * e, 100)));
                            }
                        );
                    }
                });
            })
        ),
        decreaseCount() {
            this.pE();
            this.s3() ||
                this._handleCountChange({
                    deltaCount: -1
                });
        },
        increaseCount() {
            var { targetSelectedSkuId: t, showFixedAnimation: e } = this;
            this.pE();
            if (!t && e) {
                this.s({
                    scrollTop: 0
                });
            }
            this.s3() ||
                this._handleCountChange({
                    deltaCount: 1
                });
        },
        handleCountChange(t) {
            var e = (0, i.g)(t, 'value');
            this._handleCountChange({
                curCount: e
            });
        },
        handleCheck(t) {
            var {
                targetSelectedSkuId: e,
                selectedSkusText: s,
                localSelectSkuCountMap: o,
                goodsInfo: a,
                selectSkuMap: r,
                showFixedAnimation: n,
                isB: d,
                collectionActivityNo: u,
                skuTrackingInfo: l
            } = this;
            var { noStartGoodsSpike: c = false, goodsId: h, startBuy: g } = a;
            if (null == l ? void 0 : l.submit) {
                var S = (0, i.k)(this.$currentPage, 'currentTrackInfo') || {};
                this.$click({
                    page_el_sn: null == l ? void 0 : l.submit,
                    extParams: S
                });
            } else {
                var m = {
                    page_el_sn: d ? i.a1.SKU_SELECTOR_SUBMIT : 4350313
                };
                d ||
                    Object.assign(m, {
                        extParams: {
                            activity_no: u,
                            goods_id: h
                        }
                    });
                this.$click(m);
            }
            if (c)
                this.showToast({
                    title: '秒杀还未开始'
                });
            else if (a.isOffShelves) {
                this.showToast({
                    title: '商品已下架'
                });
            } else {
                if (e) {
                    var p = o[e];
                    var { count: k } = r[e] || {
                        count: 0
                    };
                    if (p) {
                        if (g && k + p < g) {
                            this.showToast({
                                title: '该商品' + g + '件起购'
                            });
                        } else {
                            var v = {
                                selectedSkuId: e,
                                count: p,
                                goodsId: h
                            };
                            this.t('onSelectSku', v);
                            this.closeSkuSelector();
                            if ('checkBuySimple' === t) {
                                this.showToast({
                                    title: '已加入购物车'
                                });
                            }
                        }
                    } else {
                        this.showToast({
                            title: '请选择商品数量'
                        });
                    }
                } else {
                    this.showToast({
                        title: ('尚' + s).trim().replace('：', ' ')
                    });
                    if (n) {
                        this.s({
                            scrollTop: 0
                        });
                    }
                }
                if (this.captainUserNo) {
                    (0, i.cr)(this.captainUserNo);
                }
            }
        },
        s4() {
            if (this.drawIsEnable) {
                this.t('onSubmit');
                this.t('close');
            }
        },
        s5(t) {
            var { log: e } = (0, i.g)(t);
            if (e) {
                this.$click({
                    page_el_sn: e
                });
            }
            var { targetSelectedSkuId: s, localSelectSkuCountMap: o, goodsInfo: a, selectedSkusText: r, showFixedAnimation: n } = this;
            var { goodsId: d } = a;
            var u = o[s] || 1;
            if (!s) {
                this.showToast({
                    title: ('尚' + r).trim().replace('：', ' ')
                });
                return void (
                    n &&
                    this.s({
                        scrollTop: 0
                    })
                );
            }
            this.t('onSubmit', {
                handBuySkuInfo: {
                    skuId: s,
                    count: u,
                    goodsId: d
                },
                fromSkuSelector: true
            });
            this.t('close');
        },
        s6() {
            var { goodsInfo: t } = this;
            var { goodsId: e } = t;
            this.closeSkuSelector();
            this.t('onAssistConfirm', {
                goodsId: e
            });
        },
        s7(t) {
            if (void 0 === t) {
                t = {};
            }
            var { targetSelectedSkuId: i, goodsInfo: s, localSelectSkuCountMap: o } = this;
            var a = o[i];
            return e(
                e({}, t),
                {},
                {
                    gamePlaySn: this.orderGroupSn,
                    finishSkuSelect: true,
                    goodsInfo: s,
                    goodsCount: a,
                    targetSelectedSkuId: i
                }
            );
        },
        handleCheckBuySimple() {
            this.handleCheck('checkBuySimple');
        },
        handleCheckBuyGroup: (0, i._)(function () {
            var that = this;
            var e = that.s7();
            var { targetSelectedSkuId: s, selectedSkusText: o } = that;
            if (s) {
                return (0, i.G)(
                    (0, i.o)(
                        function () {
                            return (0, i.f)(that.s8(), function (i) {
                                if (i.result) {
                                    var s = i.result.orderGroupSn;
                                    that.s({
                                        orderGroupSn: s
                                    });
                                    e.gamePlaySn = s || e.gamePlaySn;
                                    that.s({
                                        localSelectSkuCountMap: {}
                                    });
                                    that.closeSkuSelector();
                                    that.t('handleCheckBuyGroup', e);
                                }
                            });
                        },
                        function (e) {
                            that.showToast({
                                title: e.errorMsg || '暂无法参与拼团'
                            });
                        }
                    )
                );
            }
            that.showToast({
                title: ('尚' + o).trim().replace('：', ' ')
            });
        }),
        s8: (0, i._)(function () {
            var { query: t = {}, collectionActivityNo: s, goodsInfo: a, orderGroupSn: r } = this;
            var { goodsId: n } = a;
            var d = {
                activity_no: (null == t ? void 0 : t.collection_activity_no) || s,
                goods_id: n,
                order_group_sn: r
            };
            return (0, i.b)(
                e(
                    e({}, o.g),
                    {},
                    {
                        data: e({}, d)
                    }
                )
            );
        }),
        my(t) {
            var e = (0, i.g)(t, 'index');
            var { goodsInfo: s, isB: o } = this;
            if (!o) {
                this.$click({
                    page_el_sn: 9317941,
                    extParams: {
                        picture_idx: e,
                        picture_type: 1
                    }
                });
            }
            this.previewImage({
                current: s.picUrlList[e],
                urls: s.picUrlList
            });
        },
        showToast(t) {
            var { title: e = '', icon: s = 'none', duration: o = 2000 } = t;
            (0, i.h)({
                title: e,
                icon: s,
                duration: o
            });
        },
        mq() {
            var { goodsInfo: t } = this;
            (0, i.P)({
                data: t.goodsDesc
            });
        },
        s9() {
            this.t('onGoodsShare', {
                value: this.goodsInfo
            });
        },
        pD(t) {
            var { tracker: e } = (0, i.g)(t);
            var { trackingRole: s } = this;
            if (s) {
                var o = s > 0 ? y : i.a1;
                this.$impr({
                    page_el_sn: o[e]
                });
            }
        },
        pE() {
            var { trackingRole: t, skuTrackingInfo: e } = this;
            if (e.count) {
                var s = (0, i.k)(this.$currentPage, 'currentTrackInfo') || {};
                this.$click({
                    page_el_sn: e.count,
                    extParams: s
                });
            } else if (t) {
                var o = t > 0 ? y : i.a1;
                this.$click({
                    page_el_sn: o.SKU_SELECTOR_COUNTER
                });
            }
        },
        showCertificationDialog() {
            this.t('onShowCertificationDialog');
        },
        queryElementPositon(t) {
            var e = uni.createSelectorQuery().in(this);
            return new Promise((s) => {
                try {
                    e.select(t).boundingClientRect();
                    e.exec((t) => {
                        var e = (0, i.k)((t = t || {}), '[0].top') || 0;
                        var o = (0, i.k)(t, '[0].top') || 0;
                        var a = (0, i.k)(t, '[0].height') || 0;
                        s({
                            top: e,
                            height: a,
                            bottom: o
                        });
                    });
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                    s({
                        top: 0,
                        height: 0,
                        bottom: 0
                    });
                }
            });
        },
        getGoodsNameHeight: (0, i._)(function () {
            var that = this;
            return (0, i.f)((0, i.eP)(that, '.goods-name-ctn'), function (e) {
                e = e || 18;
                that.s({
                    goodsNameHeight: e
                });
            });
        }),
        queryScrollAbout: (0, i._)(function () {
            var that = this;
            return (0,
            i.f)(Promise.all([that.queryElementPositon('.scroll-container'), that.queryElementPositon('.scroll-container-main'), that.queryElementPositon('.amount-selector-container'), that.queryElementPositon('.sku-selector-header ')]), function (e) {
                var [i, s, o, a] = e;
                var { height: r, top: n } = o;
                var { height: d } = i;
                var { height: u } = s;
                var { top: l, height: c } = a;
                if (u - d >= n - l - c + r) {
                    that.resetObserver();
                }
            });
        }),
        resetObserver() {
            this.observer = this.createIntersectionObserver({});
            this.observer.relativeTo('.sku-header').observe('.amount-observer', (t) => {
                var { intersectionRatio: e } = t || {};
                e > 0 ? this.showAnimation() : this.hideAnimation();
            });
        },
        showAnimation() {
            this.doingAnimation ||
                this.s(
                    {
                        showFixedAnimation: true
                    },
                    () => {
                        this.doingAnimation = true;
                        setTimeout(() => {
                            this.doingAnimation = false;
                        }, 200);
                    }
                );
        },
        hideAnimation() {
            this.doingAnimation ||
                this.s(
                    {
                        showFixedAnimation: false
                    },
                    () => {
                        this.doingAnimation = true;
                        setTimeout(() => {
                            this.doingAnimation = false;
                        }, 200);
                    }
                );
        },
        s_() {
            var { isReminded: t } = this;
            t ||
                this.$impr({
                    page_el_sn: 5049027
                });
        },
        remindCaptain() {
            var {
                isReminded: t,
                goodsInfo: { goodsId: e }
            } = this;
            t ||
                this.t('remindCaptain', {
                    goodsId: e,
                    isFromSku: true
                });
        },
        triggerImpr() {
            var { isB: t, goodsInfo: e, collectionActivityNo: s } = this;
            var o = {
                page_el_sn: t ? i.a1.SKU_SELECTOR_BLOCK : 4350310
            };
            t ||
                Object.assign(o, {
                    extParams: {
                        activity_no: s,
                        goods_id: e.goodsId
                    }
                });
            this.$impr(o);
            this.$impr({
                page_el_sn: t ? i.a1.SKU_SELECTOR_SUBMIT : 4350313
            });
            this.$impr({
                page_el_sn: t ? i.a1.SKU_SELECTOR_MUTI : 4350312
            });
        },
        playVideo(t) {
            var { idx: e } = (0, i.g)(t);
            this.s({
                currentPlayVideoIndex: e
            });
            this.ta(this.$click, e);
        },
        ta(t, e) {
            var { isB: i, inActivity: s, goodsInfo: o, collectionActivityNo: a } = this;
            if (!i && s) {
                var r = o.videoList[e] || {};
                t.call(this, {
                    page_el_sn: 7448064,
                    extParams: {
                        video_url: r.videoUrl || '',
                        activity_no: a,
                        goods_id: o.goodsId
                    }
                });
            }
        },
        mv(t) {
            var { idx: e } = (0, i.g)(t);
            this.mt(e);
        },
        mu(e) {
            var { idx: s } = (0, i.g)(e);
            this.s(t({}, 'videoPauseMap[' + s + ']', true));
            this.mt(s);
        },
        mw(e) {
            var { playedtime: s, idx: o, duration: a } = (0, i.g)(e);
            this._videoPlayTimeMap[o] = {
                playedtime: s,
                idx: o,
                duration: a
            };
            this.s(t({}, 'videoPauseMap[' + o + ']', false));
        },
        ms(t) {
            var { idx: e } = (0, i.g)(t);
            this.ta(this.$impr, e);
        },
        mt(t) {
            var { isB: e, collectionActivityNo: i, inActivity: s, goodsInfo: o } = this;
            if (!(!s || e || t < 0)) {
                var { videoList: a, goodsId: r } = o || {};
                var n = (a || [])[t] || {};
                if (this._videoPlayTimeMap[t]) {
                    var { playedtime: d = 0, duration: u = 0 } = this._videoPlayTimeMap[t] || {};
                    this.$click({
                        page_el_sn: 7448065,
                        extParams: {
                            video_url: (null == n ? void 0 : n.videoUrl) || '',
                            real_watch_time: Math.min(d, u),
                            activity_no: i,
                            goods_id: r || ''
                        }
                    });
                }
            }
        },
        mx(t) {
            var { index: e } = (0, i.g)(t);
            var { isB: s } = this;
            s ||
                this.$impr({
                    page_el_sn: 9317941,
                    extParams: {
                        picture_idx: e,
                        picture_type: 1
                    }
                });
        },
        mz(t) {
            var { skuId: e } = (0, i.g)(t);
            var s = {
                showSkuPreviewDialog: false
            };
            if (e) {
                Object.assign(s, {
                    targetSelectedSkuId: e
                });
            }
            this.s(s);
        },
        handlePreviewImage() {
            var { trackingRole: t } = this;
            if (1 === t) {
                this.$click({
                    page_el_sn: 9925429
                });
            }
            this.s({
                showSkuPreviewDialog: true
            });
        },
        mE() {
            this.s({
                showSkuCertificationPanel: !this.showSkuCertificationPanel
            });
        }
    }
});
</script>
<style>
.k3 {
    background-color: rgba(0, 0, 0, 0.6);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    transition: all 0.2s ease-in-out;
    width: 100vw;
    z-index: 9996;
}
.k3.afp {
    transition: all 0.4s ease-in-out;
}
.ayb.gc .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/adc9.png.slim.png') !important;
}
.ayb.gc .gp.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8202.png.slim.png') !important;
}
.ayc.gc .ayd {
    background-color: #d7caff !important;
}
.ayc {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    bottom: 0;
    left: 0;
    position: fixed;
    transform: translateY(200%);
    transition: transform 0.2s ease-in-out;
    width: 100%;
    z-index: 9997;
}
.ayc .aye {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 1;
    padding: 0 32rpx;
}
.ayc .aye .ayf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/998e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.ayc .aye .left {
    flex-grow: 1;
}
.ayc .aye .ayg {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    width: 76rpx;
}
.ayc .ayh {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    position: absolute;
    right: 32rpx;
    top: 32rpx;
    width: 44rpx;
    z-index: 12;
}
.ayc .ayh.gc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1ed5.png.slim.png');
}
.ayc .ayh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/47f2.png.slim.png');
}
.ayc .scroll-container {
    max-height: calc(70vh - 80rpx);
    max-height: calc(70vh - 186rpx - constant(safe-area-inset-bottom));
    max-height: calc(70vh - 186rpx - env(safe-area-inset-bottom));
    min-height: 50vh;
    min-height: calc(50vh - 106rpx - constant(safe-area-inset-bottom));
    min-height: calc(50vh - 106rpx - env(safe-area-inset-bottom));
}
.ayc .scroll-container.ayk {
    max-height: calc(80vh - 106rpx - constant(safe-area-inset-bottom));
    max-height: calc(80vh - 106rpx - env(safe-area-inset-bottom));
}
.ayc .l- {
    height: 32rpx;
    width: 100%;
}
.ayc button {
    background-color: initial;
}
.ayc button,
.ayc button::after {
    border: none;
    border-radius: 0;
}
.ayc button.b {
    opacity: 0.5;
}
.ayc button.b.gp {
    opacity: 0.2;
}
.ayc.afp {
    transition: all 0.4s ease-in-out;
}
.ayc.h4 {
    transform: translateY(0);
}
.ayc .sku-header {
    min-height: 232rpx;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 11;
}
.ayc .sku-selector-header {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 24rpx 24rpx 0 0;
    display: flex;
    padding: 32rpx;
    position: relative;
    width: 100%;
}
.ayc .sku-selector-header .goods-name-ctn {
    width: 490rpx;
}
.ayc .sku-selector-header.ayo .ax6,
.ayc .sku-selector-header.ayo .ax6 image {
    height: 100rpx;
    width: 100rpx;
}
.ayc .sku-selector-header.ayo .ayp {
    max-width: 350rpx;
}
.ayc .sku-selector-header .ax6 {
    flex: none;
    margin-right: 24rpx;
    position: relative;
}
.ayc .sku-selector-header .ax6,
.ayc .sku-selector-header .ax6 image {
    border-radius: 8rpx;
    height: 184rpx;
    overflow: hidden;
    transition: all 0.3s ease-in-out;
    width: 184rpx;
}
.ayc .sku-selector-header .ax6 image {
    background-color: #fff;
    display: block;
}
.ayc .sku-selector-header .awm {
    flex-grow: 1;
}
.ayc .sku-selector-header .awm .goods-name-ctn {
    color: #151516;
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    line-height: calc(40rpx * var(--ktt-font-scale, 1));
    margin-bottom: 6rpx;
    max-height: calc(80rpx * var(--ktt-font-scale, 1));
    max-width: 452rpx;
    overflow: hidden;
    transition: all 0.2s ease-in-out;
}
.ayc .sku-selector-header .awm .goods-name-ctn.ayo {
    height: 0 !important;
    opacity: 0;
}
.ayc .sku-selector-header .awm .goods-name-ctn.ayq {
    max-width: 430rpx;
}
.ayc .sku-selector-header .awm .goods-name-ctn .ayr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ea44.png.slim.png');
    background-position: 50%;
}
.ayc .sku-selector-header .awm .goods-name-ctn .ayr,
.ayc .sku-selector-header .awm .goods-name-ctn .ays {
    background-repeat: no-repeat;
    background-size: cover;
    display: inline-block;
    height: 32rpx;
    margin-right: 8rpx;
    position: relative;
    top: 6rpx;
    width: 88rpx;
}
.ayc .sku-selector-header .awm .goods-name-ctn .ays {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5c41.png.slim.png');
}
.ayc .sku-selector-header .awm .goods-name-ctn .ayt {
    align-items: center;
    background: rgba(255, 103, 34, 0.1);
    border-radius: 4rpx;
    color: #ff6722;
    display: inline-flex;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 24rpx;
    padding: 0 8rpx;
    transform: translateY(-2rpx);
}
.ayc .sku-selector-header .awm .ayu {
    align-content: space-between;
    align-items: center;
    background: transparent;
    color: #ff6722;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
}
.ayc .sku-selector-header .awm .ayu .ayw {
    align-items: flex-end;
    display: flex;
    flex-direction: row;
    height: 30rpx;
    line-height: 30rpx;
    margin-right: 8rpx;
}
.ayc .sku-selector-header .awm .ayu .ayw .ayx {
    font-size: 24rpx;
    font-weight: 700;
    line-height: 24rpx;
}
.ayc .sku-selector-header .awm .ayu .ayw .ayy {
    font-size: 36rpx;
    font-weight: 700;
    line-height: 30rpx;
}
.ayc .sku-selector-header .awm .ayu .ay0 {
    align-items: center;
    border: 2rpx solid rgba(255, 103, 34, 0.5);
    border-radius: 4rpx;
    color: #ff722c;
    display: flex;
    font-size: 22rpx;
    height: 34rpx;
    justify-content: center;
    padding: 0 4rpx;
}
.ayc .sku-selector-header .awm .ay1 {
    align-items: center;
    color: #ff6722;
    display: flex;
    flex-wrap: wrap;
    font-family: ktt-number;
    font-size: calc(36rpx * var(--ktt-font-scale, 1));
    line-height: calc(28rpx * var(--ktt-font-scale, 1));
}
.ayc .sku-selector-header .awm .ay1.ay2 {
    max-width: 360rpx;
}
.ayc .sku-selector-header .awm .ay1 .ay3 {
    font-size: 24rpx;
    font-weight: 700;
    margin: 8rpx 8rpx 0 0;
}
.ayc .sku-selector-header .awm .ay1 .ay4 {
    font-size: 28rpx;
    font-weight: 700;
}
.ayc .sku-selector-header .awm .ay1 .ep {
    margin: 8rpx 8rpx 0 0;
}
.ayc .sku-selector-header .awm .ay1 .ay5 {
    align-items: center;
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 8rpx;
    color: #ff6722;
    display: flex;
    flex-wrap: wrap;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 8rpx;
    overflow: hidden;
    padding: 6rpx 8rpx;
    position: relative;
    text-overflow: ellipsis;
    top: -1px;
    word-break: break-all;
}
.ayc .sku-selector-header .awm .agp {
    color: #9c9c9c;
    font-size: 26rpx;
    height: 26rpx;
    line-height: 26rpx;
    margin-top: 12rpx;
    overflow: hidden;
    transition: all 0.2s ease-in-out;
}
.ayc .sku-selector-header .awm .agp.ayo {
    height: 0;
    margin-top: 0;
    opacity: 0;
}
.ayc .sku-selector-header .awm .ay6 {
    line-height: 46rpx;
}
.ayc .sku-selector-header .awm .ayp {
    color: #151516;
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
    line-height: calc(32rpx * var(--ktt-font-scale, 1));
    margin-top: 16rpx;
    max-height: calc(64rpx * var(--ktt-font-scale, 1));
    min-height: calc(40rpx * var(--ktt-font-scale, 1));
    overflow: hidden;
}
.ayc .sku-selector-header .awm .ayp.ay7 {
    height: calc(32rpx * var(--ktt-font-scale, 1));
}
.ayc .ay8 {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 132rpx;
    padding: 32rpx;
}
.ayc .ay8 .ay9 {
    margin-right: 16rpx;
}
.ayc .ay8 .ay9,
.ayc .ay8 .ay9 image {
    border-radius: 8rpx;
    height: 68rpx;
    overflow: hidden;
    width: 68rpx;
}
.ayc .ay8 .ay9 image {
    background-color: #fff;
    display: block;
}
.ayc .ay8 .ay_ {
    display: flex;
    flex-direction: column;
    height: 68rpx;
    justify-content: center;
}
.ayc .ay8 .ay_ .ay- {
    align-items: center;
    display: flex;
    line-height: 1;
}
.ayc .ay8 .ay_ .ay- .aa5 {
    align-items: center;
    background: rgba(255, 103, 34, 0.12);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    height: 28rpx;
    justify-content: center;
    margin-right: 8rpx;
    width: 56rpx;
}
.ayc .ay8 .ay_ .ay- .aa6 {
    color: #58595b;
    font-size: 26rpx;
    max-width: 646rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ayc .ay8 .ay_ .aza {
    align-items: baseline;
    display: flex;
    line-height: 1;
    margin-top: 12rpx;
}
.ayc .ay8 .ay_ .aza .azb {
    color: #151516;
    font-size: 28rpx;
    margin-right: 8rpx;
}
.ayc .ay8 .ay_ .aza .azc {
    color: #9c9c9c;
    font-size: 26rpx;
    text-decoration: line-through;
}
.ayc .azd {
    height: 120rpx;
    opacity: 0;
    pointer-events: none;
    position: absolute;
    right: 12rpx;
    right: 0;
    top: 100%;
    transition: all 0.2s linear;
    width: 100%;
}
.ayc .azd .aze,
.ayc .azd .t {
    opacity: 0;
}
.ayc .azd.azf {
    opacity: 1;
    pointer-events: auto;
    top: 14rpx;
    width: 500rpx;
}
.ayc .amount-selector-container {
    height: 120rpx;
    opacity: 1;
    position: -webkit-sticky;
    position: sticky;
    top: 20rpx;
    transition: all 0.2s ease-in-out;
    z-index: 10;
}
.ayc .amount-selector-container.azf {
    height: 0;
    opacity: 0;
}
.ayc .amount-selector-container .amount-observer {
    height: 200rpx;
    left: 0;
    opacity: 0;
    pointer-events: none;
    position: absolute;
    top: 10rpx;
    width: 100%;
}
.ayc .amount-selector-container,
.ayc .azd {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.ayc .amount-selector-container .t,
.ayc .azd .t {
    color: #151516;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
}
.ayc .amount-selector-container .right,
.ayc .azd .right {
    align-items: center;
    display: flex;
    justify-items: center;
    position: relative;
}
.ayc .amount-selector-container .right .azg,
.ayc .azd .right .azg {
    color: #9c9c9c;
    font-size: 28rpx;
    margin: 0 16rpx;
}
.ayc .amount-selector-container .aze,
.ayc .azd .aze {
    color: #58595b;
    font-size: 26rpx;
    height: 40rpx;
    line-height: 40rpx;
    margin-right: 16rpx;
}
.ayc .amount-selector-container .ayb,
.ayc .azd .ayb {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 40rpx;
    justify-items: center;
    margin-right: -12rpx;
}
.ayc .amount-selector-container .ayb .y5,
.ayc .azd .ayb .y5 {
    max-width: 100rpx;
    min-width: 68rpx;
    text-align: center;
}
.ayc .amount-selector-container .ayb .gp,
.ayc .azd .ayb .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bf76.png.slim.png');
    background-position: 0;
    background-repeat: no-repeat;
    background-size: 48rpx 44rpx;
    height: 73rpx;
    width: 60rpx;
}
.ayc .amount-selector-container .ayb .gp.aan,
.ayc .azd .ayb .gp.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d44f.png.slim.png');
    background-position: 100%;
}
.ayc .azh {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.ayc .azh .azi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/391a66.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.ayc .azh .azj {
    color: #58595b;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.ayc .azh .azj text {
    color: #d6d6d6;
}
.ayc .azh .azk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a53a1b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 28rpx;
}
.ayc .q4 {
    width: 100%;
}
.ayc .nj {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 1;
    padding: 30rpx 32rpx 0;
}
.ayc .nj .azl {
    color: #151516;
    justify-content: space-between;
}
.ayc .nj .azl,
.ayc .nj .azl .als {
    align-items: center;
    display: flex;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
}
.ayc .nj .azl .als {
    color: #9c9c9c;
    line-height: calc(28rpx * var(--ktt-font-scale, 1));
}
.ayc .nj .azl .als .azm {
    height: 28rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.ayc .nj .azn {
    color: #58595b;
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
    line-height: calc(38rpx * var(--ktt-font-scale, 1));
    margin-top: 16rpx;
}
.ayc .nj .azn text {
    word-break: break-all;
}
.ayc .azo {
    height: 470rpx;
    margin-top: 24rpx;
    width: 100%;
}
.ayc .azp {
    padding: 0 32rpx;
}
.ayc .azq {
    margin-top: 24rpx;
    width: 100%;
}
.ayc .footer-container {
    background: linear-gradient(180deg, hsla(0, 0%, 100%, 0), hsla(0, 0%, 100%, 0.9) 31%, #fff);
    padding: 24rpx;
    z-index: 20;
}
.ayc .footer-container.az0 {
    background: #fff;
    padding: 0;
}
.ayc .footer-container.az0 ._5 {
    padding: 0 24rpx 24rpx;
}
.ayc .footer-container .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    border-radius: 200rpx;
    color: #fff;
    font-size: 34rpx;
    height: 106rpx;
    line-height: 106rpx;
    text-align: center;
}
.ayc .footer-container .lm.ayd {
    background-color: #b4eccf;
}
.ayc .footer-container .lm.az0 {
    border-radius: 0rpx;
}
.ayc .footer-container .lm.az1 {
    background: #84e0af;
}
.ayc .footer-container .lm.az2 {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.ayc .footer-container .lm.az2 .g5 {
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 36rpx;
    margin-bottom: 8rpx;
}
.ayc .footer-container .lm.az2 .az3 {
    font-size: 34rpx;
    line-height: 34rpx;
}
.ayc .footer-container .az4 {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: center;
    padding: 0;
    width: 100vw;
}
.ayc .footer-container .az4 .az5 {
    align-items: center;
    display: flex;
    flex-direction: column;
    width: 212rpx;
}
.ayc .footer-container .az4 .az5 .az6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/994a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-bottom: 12rpx;
    width: 40rpx;
}
.ayc .footer-container .az4 .az5 .az7 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
}
.ayc .footer-container .az4 .az8 {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    display: flex;
    flex-grow: 1;
    font-size: 34rpx;
    font-weight: 700;
    height: 106rpx;
    justify-content: center;
    line-height: 1;
}
.ayc.az9 .az_ {
    background-color: #fff;
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    padding-top: 24rpx;
}
.ayc.az9 .az- {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
}
.ayc.az9 .az- .a0a {
    align-items: center;
    border: 1px solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    display: flex;
    flex-direction: column;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.ayc.az9 .az- .abr {
    font-size: 24rpx;
    line-height: 24rpx;
}
.ayc.az9 .az- .a0b {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    margin-bottom: 6rpx;
}
.ayc.az9 .az- .a0c {
    font-size: 30rpx;
}
.ayc.az9 .az- .a0d {
    background-color: #07c160;
    color: #fff;
}
.a0f {
    position: relative;
    z-index: 9998;
}
@import '@/packageToC/$/ej.css';
</style>
