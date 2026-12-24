<template>
    <view>
        <template name="price">
            <v class="ag_">
                <v class="aha">
                    <block v-if="goodsMap[item].isAssist">
                        <text class="abr">￥</text>
                        <text class="abs">{{ goodsMap[item].fmtPrice }}</text>
                        <text class="_2" v-if="goodsMap[item].fmtMarketPrice && !((isHelpSellAct && canPartHelpSell) || (isB && isDistributionHelper))">
                            立省¥{{ goodsItemTools.stdFormatPrice(goodsMap[item].fmtMarketPrice - goodsMap[item].fmtPrice) }}
                        </text>
                        <text class="_v" v-if="goodsMap[item].skuNum <= 1 && goodsMap[item].selectSkuName">/{{ goodsMap[item].selectSkuName }}</text>
                    </block>
                    <block v-else>
                        <text class="text-tag">¥</text>
                        <text class="ep">{{ goodsMap[item].fmtPrice }}</text>
                        <text class="_z" v-if="goodsMap[item].fmtMarketPrice">
                            <text class="a62">¥</text>
                            {{ goodsMap[item].fmtMarketPrice }}
                            <text class="_0"></text>
                        </text>
                        <text class="_v" v-if="goodsMap[item].skuNum <= 1 && goodsMap[item].selectSkuName">/{{ goodsMap[item].selectSkuName }}</text>
                    </block>
                </v>
            </v>
        </template>
        <template name="helpSellRateTag">
            <v class="help-sell-line" v-if="(isHelpSellAct && canPartHelpSell) || (isB && isDistributionHelper) || isHelpSellActivity">
                <v class="c2f">
                    <v class="hqt"></v>
                    <v class="goods-sell" v-if="goodsMap[item].fmtCommissionPrice">
                        {{ isHelpSellActivity && !isDistributionHelper ? goodsMap[item].fmt2BCommissionPrice : goodsMap[item].fmtCommissionPrice }}
                    </v>
                    <v class="goods-sell" v-else>帮卖无奖励</v>
                </v>
            </v>
        </template>
        <template name="ignoreVipDiscount">
            <v class="bnn" v-if="goodsMap[item].ignoreVipDiscount">
                不参与会员折扣
                <block v-if="goodsMap[item].ignoreFullReduction">/满减优惠</block>
            </v>
            <v class="bnn" v-else-if="goodsMap[item].ignoreFullReduction">不参与满减优惠</v>
            <v class="bnn" v-else-if="goodsMap[item].ignoreQuantityDiscount">不参与多件多折优惠</v>
        </template>
        <template name="limitBuy">
            <v class="ag6" v-if="goodsMap[item].limitBuy || goodsMap[item].minBuy || goodsMap[item].startBuy">
                <v class="ag7">
                    <v :class="goodsMap[item].hadEndGoodsSpike ? 'dn5' : '_t'" v-if="goodsMap[item].limitBuy">
                        限购{{ goodsMap[item].limitBuy }}件
                        <text v-if="goodsMap[item].purchasedNum">,已购{{ goodsMap[item].purchasedNum }}件</text>
                    </v>
                    <v class="_t" v-else-if="goodsMap[item].minBuy">必须购买</v>
                    <v class="_t" v-else-if="goodsMap[item].startBuy">{{ goodsMap[item].startBuy }}件起购</v>
                </v>
            </v>
        </template>
        <template name="goodsText">
            <v class="z-">
                <v class="dn1">
                    <v class="_a">
                        <v class="_b" v-if="goodsMap[item].giveawayEditable && goodsMap[item].giveawayEditable.quantity > 0"></v>
                        <block v-if="isDebug">{{ goodsMap[item].originIndex }}:{{ indexLabel }}-{{ index }}/</block>
                        {{ goodsMap[item].goodsName }}
                    </v>
                    <v class="_i" v-if="goodsMap[item].goodsDesc && showGoodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                </v>
                <v @tap.native.stop.prevent="handleShare($event, { index })" class="_g" :data-index="index" v-if="isB || isShareHelpSellActivity || isSiteManagerDistribution">
                    <a src="wx/47f2" vClass="fd"></a>
                </v>
            </v>
        </template>
        <v
            @animationend.native="clearAnimationGoodsId"
            :class="'z2 goods-card-style __' + ('goods-' + item) + ' ' + (item === showAnimationGoodsId ? 'z3' : '') + ' ' + (isColumnTabs ? 'z4' : '')"
            v-if="goodsMap[item].visible || isShow"
            v-for="(item, index) in list"
            :key="index"
        >
            <e @onImpr="pD($event, { item, tracker: 'GOODS_ITEM_BLOCK' })" :data-item="item" data-tracker="GOODS_ITEM_BLOCK"></e>

            <v
                :class="
                    'z5 ' +
                    (isColumnTabs ? '_y' : '') +
                    ' ' +
                    (isSoldOut || (goodsMap[item].hadEndGoodsSpike && goodsMap[item].goodsActivityType === 1) || goodsMap[item].isOffShelves ? 'aa-' : '')
                "
            >
                <v @tap.native="ps($event, { index })" class="r5" :data-index="index">
                    <v class="z7">
                        <v class="sk" :data-value="goodsMap[item].originIndex">
                            <j>
                                <a lazyLoad mode="aspectFill" resizeMaxWidth="372" :src="goodsMap[item].imgUrl" vClass="un" :watermark="watermark"></a>
                            </j>
                            <v class="z9" v-if="curPlayGoodsId && curPlayGoodsId == item">
                                <a mode="widthFix" :src="imgUtil.getCDNImgURL('wx/3707.gif')" vClass="av"></a>
                                <text>当前播放</text>
                            </v>
                            <v class="z8" v-else>
                                <ck :authGoodsStock="authGoodsStock" :goodsInfo="goodsMap[item]" :isB="isB" :isSoldOut="isSoldOut" :showGoodsStockType="showGoodsStockType"></ck>
                            </v>
                        </v>
                        <ch :imgWidthRpx="184" :markInfo="goodsMap[item].imageMark" v-if="goodsMap[item].imageMark && goodsMap[item].imageMark.markId"></ch>
                        <v @tap.native.stop.prevent="pF" class="z6" v-if="goodsMap[item].imageMark && goodsMap[item].imageMark.markId === STAR_GOODS_MARK_ID">认证商品甄选说明</v>
                    </v>
                    <v class="z_">
                        <v class="goods-detail-top">
                            <v class="z-">
                                <v class="_a">
                                    <v class="_b" v-if="goodsMap[item].giveawayEditable && goodsMap[item].giveawayEditable.quantity > 0"></v>
                                    <v class="_c" v-if="goodsMap[item].isAssist"></v>
                                    <v class="_d" v-if="goodsMap[item].goodsGroupPurchase"></v>
                                    <v class="_e" v-if="goodsMap[item].goodsStepPrice"></v>
                                    <v class="_f" v-if="goodsMap[item].goodsActivityType === 1"></v>
                                    <block v-if="isDebug">{{ goodsMap[item].originIndex }}:{{ indexLabel }}-{{ index }}/</block>
                                    <text>{{ goodsMap[item].goodsName }}</text>
                                </v>
                                <v
                                    @tap.native.stop.prevent="handleShare($event, { index })"
                                    :class="'_g ' + ($isAcgTheme ? 'gc' : '')"
                                    :data-index="index"
                                    v-if="isB || isShareHelpSellActivity || isSiteManagerDistribution"
                                >
                                    <a :src="$isAcgTheme ? 'wx/1ed5' : 'wx/47f2'" vClass="fd"></a>
                                </v>
                            </v>
                            <v class="_i" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                            <v class="abb" v-if="isB && !isDistributionHelper">
                                <text class="dd">ID:{{ goodsMap[item].goodsId }}</text>
                                <v @tap.native.stop.prevent="copyGoodsId($event, { goodsId: goodsMap[item].goodsId })" class="ga" :data-goods-id="goodsMap[item].goodsId">复制</v>
                            </v>
                            <v :class="'_j ' + (goodsMap[item].goodsActivityType === 1 ? '_k' : '')">
                                <v class="_l">
                                    <bt
                                        :tagList="goodsMap[item].goodsShowLabelList"
                                        v-if="goodsMap[item].goodsShowLabelList.length && goodsItemTools.checkShowGoodsLabels(goodsMap[item])"
                                    ></bt>
                                    <v class="kd" v-if="goodsMap[item].goodsActivityType === 1 && !isSoldOut && !isStopped">
                                        <q
                                            :afterText="goodsMap[item].noStartGoodsSpike ? '后开始' : '后结束'"
                                            @activitiyLessThanThree="activityLessThanThreeMin($event, { index })"
                                            @activityStart="pz($event, { index })"
                                            @activityStop="pA($event, { index })"
                                            :data-index="index"
                                            dayStyle="_o"
                                            :endTime="goodsMap[item].spikeEndTime"
                                            :notStart="goodsMap[item].noStartGoodsSpike && !goodsMap[item].goodsSpikeGoing"
                                            :onlyShowDay="goodsItemTools.checkGoodsSpikeMoreNineDays(goodsMap[item])"
                                            :startTime="goodsMap[item].spikeStartTime"
                                            stressStyle="_n"
                                            v-if="!goodsMap[item].hadEndGoodsSpike"
                                        ></q>
                                        <block v-else>秒杀已结束</block>
                                    </v>
                                </v>
                                <v class="_m" v-if="goodsItemTools.getGoodsSoldQuantity(isB, goodsMap[item]) && !hiddenSoldQuantity">
                                    <v class="ag9">已团{{ goodsItemTools.getGoodsSoldQuantity(isB, goodsMap[item]) }}</v>
                                </v>
                            </v>
                        </v>
                        <v class="_q">
                            <v class="_r">
                                <text class="_t" v-if="goodsItemTools.checkShowLimitBuy(goodsMap[item])">
                                    <block v-if="goodsMap[item].limitBuy">
                                        限购{{ goodsMap[item].limitBuy }}件
                                        <text v-if="goodsMap[item].purchasedNum">,已购{{ goodsMap[item].purchasedNum }}件</text>
                                    </block>
                                    <block v-else-if="goodsMap[item].minBuy">必须购买</block>
                                    <block v-else>{{ goodsMap[item].startBuy }}件起购</block>
                                </text>
                                <text class="_w" v-if="goodsItemTools.checkShowLimitBuy(goodsMap[item]) && goodsItemTools.checkShowDiscountIgnore(goodsMap[item])"></text>
                                <text class="_u" v-if="goodsItemTools.checkShowDiscountIgnore(goodsMap[item])">
                                    <block v-if="goodsMap[item].ignoreVipDiscount">
                                        不参与会员折扣
                                        <block v-if="goodsMap[item].ignoreFullReduction">/满减优惠</block>
                                    </block>
                                    <block v-else-if="goodsMap[item].ignoreFullReduction">不参与满减优惠</block>
                                    <block v-else>不参与多件多折优惠</block>
                                </text>
                                <text
                                    class="_w"
                                    v-if="
                                        (goodsItemTools.checkShowLimitBuy(goodsMap[item]) || goodsItemTools.checkShowDiscountIgnore(goodsMap[item])) &&
                                        goodsItemTools.checkShowDefaultSpec(goodsMap[item])
                                    "
                                ></text>
                                <text class="_v" v-if="goodsItemTools.checkShowDefaultSpec(goodsMap[item])">{{ goodsMap[item].selectSkuName }}</text>
                            </v>
                            <v class="_s" v-if="isB && goodsRemindedMap[item].count && goodsMap[item].quantity">
                                <cj
                                    isB
                                    @remindCaptain="remindCaptain($event, { index })"
                                    :collectionActivityNo="collectionActivityNo"
                                    :data-index="index"
                                    :goodsItem="goodsMap[item]"
                                    :goodsRemind="goodsRemindedMap[item]"
                                ></cj>
                            </v>
                            <v class="_x">
                                <v :class="'qb ' + (isColumnTabs ? '_y' : '')">
                                    <cg
                                        :minOnSaleGroupPrice="goodsMap[item].minOnSaleGroupPrice || goodsMap[item].groupPrice"
                                        :needProvince="!((isHelpSellAct && canPartHelpSell) || (isB && isDistributionHelper))"
                                        :needStartTag="goodsMap[item].minOnSaleGroupPrice !== goodsMap[item].maxOnSaleGroupPrice"
                                        :parentSpare="goodsMap[item].minDiscount"
                                        v-if="goodsMap[item].goodsGroupPurchase"
                                    ></cg>
                                    <block v-else>
                                        <v class="ep">
                                            <text>¥</text>
                                            {{ goodsMap[item].fmtPrice }}
                                        </v>
                                        <v class="_z" v-if="!goodsItemTools.hasPriceRange(goodsMap[item]) && goodsMap[item].fmtMarketPrice">
                                            <text class="a62">¥</text>
                                            {{ goodsMap[item].fmtMarketPrice }}
                                            <v class="_0"></v>
                                        </v>
                                        <v
                                            class="_2"
                                            v-if="
                                                goodsMap[item].isAssist && goodsMap[item].fmtMarketPrice && !((isHelpSellAct && canPartHelpSell) || (isB && isDistributionHelper))
                                            "
                                        >
                                            <text :class="isAndroid ? '_3' : ''">
                                                立省¥{{ goodsItemTools.stdFormatPrice(goodsMap[item].fmtMarketPrice - goodsMap[item].fmtPrice) }}
                                            </text>
                                        </v>
                                    </block>
                                </v>
                                <v :class="'tc ' + (status === ActivityStatus.STOPPED || status === ActivityStatus.DELETE ? '_4' : '')">
                                    <v class="is-off-shelves" v-if="goodsMap[item].isOffShelves || goodsMap[item].hadEndGoodsSpike"></v>
                                    <v class="_s" v-else-if="visibleControler.checkShowRemindBtn(isB, goodsMap[item])">
                                        <cj
                                            @remindCaptain="remindCaptain($event, { index })"
                                            :collectionActivityNo="collectionActivityNo"
                                            :data-index="index"
                                            :goodsItem="goodsMap[item]"
                                            :goodsRemind="goodsRemindedMap[item]"
                                            :isB="isB"
                                            v-if="!isB || goodsRemindedMap[item].count"
                                        ></cj>
                                    </v>
                                    <v class="_6" v-else-if="goodsMap[item].isAssist && goodsMap[item].assistInfo.status !== ASSIST_STATUS.CAN_USE_COUPON">
                                        <v
                                            @tap.native.stop.prevent="j3($event, { index })"
                                            class="_-"
                                            :data-index="index"
                                            v-if="goodsMap[item].assistInfo.status === ASSIST_STATUS.CURRENT_ONGOING"
                                        >
                                            邀请好友
                                        </v>
                                        <v
                                            @tap.native.stop.prevent="jD($event, { index })"
                                            class="_-"
                                            :data-index="index"
                                            v-else-if="goodsMap[item].assistInfo.status === ASSIST_STATUS.CAN_REDEEM"
                                        >
                                            立即领取
                                        </v>
                                        <v @tap.native.stop.prevent="jE($event, { index })" class="_- assist-start-btn" :data-index="index" v-else>助力低价购</v>
                                    </v>
                                    <v class="_7" v-else-if="goodsMap[item].goodsActivityType === 1 && goodsMap[item].noStartGoodsSpike && status !== ActivityStatus.STOPPED">
                                        <v
                                            @tap.native.stop.prevent="px($event, { id: goodsMap[item].goodsId, index })"
                                            :class="'aab ' + (goodsMap[item].subscribe ? '_' : 'aac')"
                                            :data-id="goodsMap[item].goodsId"
                                            :data-index="index"
                                            v-if="!goodsMap[item].lessThan3MinutesSpike"
                                        >
                                            {{ goodsMap[item].subscribe ? '取消提醒' : '提醒我' }}
                                        </v>
                                        <v class="aab aad" v-else>即将开始</v>
                                    </v>
                                    <block v-else-if="goodsMap[item].goodsGroupPurchase">
                                        <v class="_5" v-if="isB || !!isShare">
                                            <block v-if="groupBuyShareData[goodsMap[item].goodsId]">
                                                <v class="_8" v-if="groupBuyShareData[goodsMap[item].goodsId].isOthersGroup">参与拼团</v>
                                                <v
                                                    @tap.native.stop.prevent="pu($event, { goodsInfo: goodsMap[item], index })"
                                                    class="_8"
                                                    :collectionActivityNo="collectionActivityNo"
                                                    :data-goodsInfo="goodsMap[item]"
                                                    :data-index="index"
                                                    v-else
                                                >
                                                    邀请好友
                                                </v>
                                            </block>
                                            <v
                                                @tap.native.stop.prevent="pv($event, { goodsInfo: goodsMap[item], index })"
                                                :collectionActivityNo="collectionActivityNo"
                                                :data-goodsInfo="goodsMap[item]"
                                                :data-index="index"
                                                v-else
                                            >
                                                <v class="_9">立即拼团</v>
                                            </v>
                                        </v>
                                    </block>
                                    <v class="buy-btn-region" v-else-if="!isPreview">
                                        <v :class="'aaf ' + ($isAcgTheme ? 'gc' : '')">
                                            <v
                                                @tap.native.stop.prevent="pt($event, { index, tagId: 'goods-buy-' + goodsMap[item].goodsId })"
                                                :class="'aag ' + (goodsMap[item].skuNum <= 1 && goodsMap[item].count ? 'aah' : '')"
                                                :data-index="index"
                                                :id="'goods-buy-' + goodsMap[item].goodsId"
                                            >
                                                <v
                                                    :class="
                                                        'aai ' +
                                                        ((goodsMap[item].goodsActivityType === 1 && goodsMap[item].noStartGoodsSpike) ||
                                                        status === ActivityStatus.STOPPED ||
                                                        isSoldOut
                                                            ? 'aaj'
                                                            : '') +
                                                        ' ' +
                                                        ($isAcgTheme ? 'gc' : '')
                                                    "
                                                >
                                                    <block
                                                        v-if="
                                                            isSingleDirectBuy ||
                                                            (canGoodsDirectPay &&
                                                                (goodsMap[item].canHalfScreenToOrder || goodsMap[item].canLeapToOrder || goodsMap[item].canFastOrder))
                                                        "
                                                    >
                                                        跟团购买
                                                    </block>
                                                    <block v-else>加入购物车</block>
                                                </v>
                                            </v>
                                            <v :class="'aak ' + (goodsMap[item].count ? '' : 'aah')" v-if="goodsMap[item].skuNum <= 1">
                                                <e @onImpr="pD($event, { tracker: 'GOODS_ITEM_COUNTER' })" data-tracker="GOODS_ITEM_COUNTER">
                                                    <v @tap.native.stop.prevent="emptyFunction" class="aal">
                                                        <v
                                                            @tap.native="decreaseCount($event, { index })"
                                                            :class="
                                                                'gp aan ' +
                                                                (goodsMap[item].count ? 'aaq' : '') +
                                                                ' ' +
                                                                (goodsItemTools.getGoodsQuantity(isB, goodsMap[item]) <= 0 ||
                                                                (goodsMap[item].noStartGoodsSpike && goodsMap[item].goodsActivityType === 1) ||
                                                                status === ActivityStatus.STOPPED ||
                                                                status === ActivityStatus.DELETE ||
                                                                isSingleDirectBuy
                                                                    ? 'aap'
                                                                    : '')
                                                            "
                                                            :data-index="index"
                                                        ></v>
                                                        <input
                                                            @blur="handleCountChange"
                                                            class="y5"
                                                            confirmType="done"
                                                            :data-index="index"
                                                            :disabled="
                                                                (goodsMap[item].noStartGoodsSpike && goodsMap[item].goodsActivityType === 1) ||
                                                                status === ActivityStatus.STOPPED ||
                                                                status === ActivityStatus.DELETE ||
                                                                isSingleDirectBuy
                                                            "
                                                            maxlength="5"
                                                            type="number"
                                                            :value="goodsMap[item].count"
                                                            v-if="goodsMap[item].count"
                                                        />
                                                        <v class="aam" v-else></v>
                                                        <v
                                                            @tap.native="increaseCount($event, { index, tagId: 'goods-increase-' + goodsMap[item].goodsId })"
                                                            :class="
                                                                'gp aar ' +
                                                                (goodsMap[item].count && goodsMap[item].skuNum <= 1 ? 'aas' : '') +
                                                                ' ' +
                                                                (goodsItemTools.increaseDisableByQuantity(isB, goodsMap[item], $gray.quantityThreshold) ||
                                                                (goodsMap[item].noStartGoodsSpike && goodsMap[item].goodsActivityType === 1) ||
                                                                status === ActivityStatus.STOPPED ||
                                                                status === ActivityStatus.DELETE ||
                                                                isSingleDirectBuy
                                                                    ? 'aao'
                                                                    : '')
                                                            "
                                                            :data-index="index"
                                                            :id="'goods-increase-' + goodsMap[item].goodsId"
                                                        ></v>
                                                    </v>
                                                </e>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                            <v class="_z _1" v-if="goodsItemTools.hasPriceRange(goodsMap[item]) && !goodsMap[item].goodsGroupPurchase && goodsMap[item].fmtMarketPrice">
                                <text class="a62">¥</text>
                                {{ goodsMap[item].fmtMarketPrice }}
                                <v class="_0"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="aat">
                    <v class="aaw">
                        <v class="aax" v-if="goodsItemTools.showCommmissionTag(showCommissionPrice, isHelpSellAct, canPartHelpSell, isB, isDistributionHelper, isHelpSellActivity)">
                            <block v-if="goodsMap[item].fmtCommisionAmount">
                                <v :class="'aay ' + (goodsItemTools.getHelpSellTypeText(isHelpSellActivity, isDistributionHelper, goodsMap[item]).length > 2 ? 'len-3' : 'aaz')">
                                    {{ goodsItemTools.getHelpSellTypeText(isHelpSellActivity, isDistributionHelper, goodsMap[item]) }}
                                </v>
                                <v class="aa0">¥{{ goodsMap[item].fmtCommisionAmount }}</v>
                            </block>
                            <block v-else>
                                <v class="aay aaz">帮卖</v>
                                <v class="aa0">无奖励</v>
                            </block>
                        </v>
                        <v class="aa1">
                            <v class="aa2" v-if="goodsItemTools.checkShowSpikeRemind(goodsMap[item], isB, status !== ActivityStatus.STOPPED, goodsSubscribeNumMap[item] || 0)">
                                <text class="aa3">{{ goodsSubscribeNumMap[item] || 0 }}</text>
                                人已设置提醒
                            </v>
                            <v class="_s" v-if="!isB && goodsRemindedMap[item].count && isSoldOut">
                                <text class="aa3">{{ goodsRemindedMap[item].count }}</text>
                                位团员已提醒补货
                            </v>
                        </v>
                    </v>
                    <v class="aau" v-if="goodsMap[item].goodsStepPrice">
                        <ci :goodsItem="goodsMap[item]" :isB="isB" :isSoldOut="isSoldOut"></ci>
                    </v>
                    <v class="aav" v-if="goodsMap[item].goodsGroupPurchase">
                        <cl
                            @onConutDownEnd="pB"
                            :groupParticipantsNum="goodsMap[item].goodsGroupPurchase.groupParticipantsNum"
                            :isSoldOut="isSoldOut"
                            :singleGroupBuyShareData="groupBuyShareData[goodsMap[item].goodsId]"
                        ></cl>
                    </v>
                    <v class="aa4" v-if="goodsMap[item].giveawayEditable && goodsMap[item].giveawayEditable.quantity > 0">
                        <v class="aa5">赠品</v>
                        <v class="aa6">{{ goodsMap[item].giveawayEditable.goodsName }}</v>
                    </v>
                    <v class="aa7" v-if="goodsMap[item].isAssist">
                        <v class="assist-tips">
                            邀请
                            <text class="aa9">{{ goodsMap[item].assistInfo.targetAssistant }}</text>
                            人即可¥{{ goodsMap[item].assistInfo.helpPriceYuan }}购买
                        </v>
                        <v
                            class="aa_"
                            v-if="
                                (!isSoldOut && goodsMap[item].assistInfo.status === ASSIST_STATUS.CURRENT_ONGOING) ||
                                goodsMap[item].assistInfo.status === ASSIST_STATUS.CAN_USE_COUPON ||
                                goodsMap[item].assistInfo.status === ASSIST_STATUS.CAN_REDEEM
                            "
                        >
                            <q @end="jK($event, { index })" :data-index="index" :endTime="goodsMap[item].assistInfo.expiredAt" timeWrapStyle="aa8"></q>
                            <text>{{ goodsMap[item].assistInfo.status === ASSIST_STATUS.CURRENT_ONGOING ? '后结束' : '后恢复原价' }}</text>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import q from '../../e/eg/b';
import cg from './c3';
import ch from '../../e/bw/b';
import __wtu_imp_e from '../../e/b1/b';
import ci from './dg';
import cj from './d7';
import ck from './d3';
import bt from '../../e/x/c/b';
import cl from './ml';
import __wtu_imp_a from '../../e/bv/e';
var o = require('../../@babel/runtime/w');
var t = require('../../c');
var i = require('./e5.js');
var e = require('./gh.js');
var s = require('./fk.js');
var n = require('./fq.js');
require('../../n/bh/a');
var r = require('./jn.js');
var a = require('./fz.js');
var d = {
    url: '/api/ktt_gameplay/order/group/create',
    $c: true
};
var { platform: u } = (0, t.b4)();
var c = 'android' === u;
var g = {
    GOODS_ITEM_COUNTER: 4350308,
    GOODS_ITEM_BLOCK: 4350306
};
(0, t.p)({
    externalClasses: ['goods-card-style'],
    p: {
        isDebug: [2, false],
        indexLabel: [0, ''],
        list: [3, []],
        goodsMap: [3, {}],
        isColumnTabs: [2, false],
        hiddenSoldQuantity: [2, false],
        groupBuyShareData: [3, {}],
        isB: [2, false],
        isShare: [1, 1],
        isHelpSellAct: [2, false],
        collectionActivityNo: [0, ''],
        status: [
            1,
            t.M.DOING,
            function (o) {
                this.s({
                    isPreview: o === t.M.PREVIEW,
                    isStopped: o === t.M.STOPPED
                });
            }
        ],
        canPartHelpSell: [2, true],
        isDistributionHelper: [2, false],
        goodsSubscribeNumMap: [3, {}],
        serverTime: [1, 0],
        isShareHelpSellActivity: [2, false],
        showGoodsStockType: [1, n.S.LIMIT_20_SHOW],
        authGoodsStock: [2, false],
        watermark: [3, {}],
        isSiteManagerDistribution: [2, false],
        showAnimationGoodsId: [1, 0],
        showCommissionPrice: [2, true],
        goodsRemindedMap: [3, {}],
        isHelpSellActivity: [2, false],
        isSingleDirectBuy: [2, false],
        isSoldOut: [2, false],
        curPlayGoodsId: [0, ''],
        captainUserNo: [0, ''],
        isShow: [2, false],
        canGoodsDirectPay: Boolean
    },
    d: {
        isPreview: false,
        ActivityStatus: t.M,
        orderGroupSn: '',
        subPeopleText: '',
        ASSIST_STATUS: e.A,
        SHOW_GOODS_STOCK_TYPE: n.S,
        ASSIST_USER_TYPE: s.A,
        STAR_GOODS_MARK_ID: i.S,
        showCertificationDialog: false,
        isStopped: false,
        $gray: {
            quantityThreshold: 200
        },
        isAndroid: c
    },
    handleRemindClickEvent: {},
    m: {
        pp() {
            t.J.trigger(143);
        },
        emptyFunction() {},
        pq(o) {
            var i = this.status === t.M.STOPPED;
            var e = this.status === t.M.DELETE;
            return (
                !!((o && o.noStartGoodsSpike && 1 === o.goodsActivityType) || i || e) &&
                (i
                    ? (0, t.h)({
                          title: '团购已结束',
                          icon: 'none'
                      })
                    : e &&
                      (0, t.h)({
                          title: '团购已删除',
                          icon: 'none'
                      }),
                true)
            );
        },
        getGoodsInfo(o) {
            var { index: i } = (0, t.g)(o);
            var { list: e, goodsMap: s } = this;
            return s[e[i]];
        },
        pr(o) {},
        decreaseCount(o) {
            var t = this.getGoodsInfo(o);
            var { selectedSkuId: i, goodsId: e } = t;
            this.pE(e);
            this.pq(t) ||
                this.t('onDecrease', {
                    skuId: i,
                    goodsId: e
                });
        },
        increaseCount: (0, t._)(function (o, i) {
            if (void 0 === i) {
                i = false;
            }
            var that = this;
            var s = that.getGoodsInfo(o);
            var { selectedSkuId: n, goodsId: r } = s;
            that.pE(r, i);
            if (!that.pq(s)) {
                var a = {
                    x: o.touches[0].clientX,
                    y: o.touches[0].clientY
                };
                return (0, t.f)(
                    that.getFlyBallStartPoint({
                        isMultiSku: false,
                        goodsId: r
                    }),
                    function (o) {
                        var { x: t, y: i } = o;
                        if (t && i) {
                            a.x = t;
                            a.y = i;
                        }
                        that.t('onIncrease', {
                            skuId: n,
                            goodsId: r,
                            point: a
                        });
                    }
                );
            }
        }),
        handleCountChange(o) {
            var { value: i } = (0, t.g)(o);
            var { selectedSkuId: e, goodsId: s } = this.getGoodsInfo(o);
            this.t('onCountChange', {
                value: i,
                skuId: e,
                goodsId: s
            });
        },
        handleShare(o) {
            var { goodsGroupPurchase: i, goodsStepPrice: e } = this.getGoodsInfo(o);
            if (this.isB && i) {
                (0, t.y)({
                    page_el_sn: t.a1.groupBuyShare
                });
            }
            if (e) {
                (0, t.y)({
                    page_el_sn: 4684458
                });
            }
            this.t('onShare', {
                value: this.getGoodsInfo(o)
            });
        },
        ps: (0, t._)(function (o) {
            var that = this;
            var { goodsMap: e, captainUserNo: s } = that;
            var { goodsId: n, goodsGroupPurchase: r, skuNum: a, originIndex: d } = that.getGoodsInfo(o);
            that.$click({
                page_el_sn: 4350306,
                extParams: {
                    goods_id: n,
                    idx: d
                }
            });
            if (e[n] && e[n].goodsStepPrice) {
                (0, t.y)({
                    page_el_sn: 4671669
                });
            }
            if (s) {
                (0, t.cr)(s);
            }
            if (!that.pG(o)) {
                return (0, t.D)(function () {
                    if (!r) {
                        return (0, t.f)(
                            that.getFlyBallStartPoint({
                                isMultiSku: a > 1,
                                goodsId: n
                            }),
                            function (o) {
                                var { x: t, y: e } = o;
                                t && e
                                    ? that.t('onShowDetail', {
                                          id: n,
                                          point: {
                                              x: t,
                                              y: e
                                          }
                                      })
                                    : that.t('onShowDetail', {
                                          id: n
                                      });
                            }
                        );
                    }
                    that.pw(n);
                });
            }
            that.pH(n);
        }),
        getFlyBallStartPoint(o) {
            var { isMultiSku: i, goodsId: e } = o;
            var s = i ? '#goods-buy-' + e : '#goods-increase-' + e;
            return new Promise((o) => {
                try {
                    var e = {};
                    var n = uni.createSelectorQuery().in(this);
                    n.select(s).boundingClientRect();
                    n.exec((s) => {
                        var n = (0, t.k)((s = s || {}), '[0].top');
                        var r = (0, t.k)(s, '[0].right');
                        var d = (0, t.k)(s, '[0].width');
                        if (r && n) {
                            e.x = i ? r : r + d + 18;
                            e.y = i ? n : n - a.F;
                        }
                        o(e);
                    });
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                    o({});
                }
            });
        },
        pt: (0, t._)(function (o) {
            var that = this;
            var { skuNum: e, goodsId: s, selectedSkuId: n, originIndex: r } = that.getGoodsInfo(o);
            var { isSingleDirectBuy: a, captainUserNo: d, isB: u, status: c } = that;
            u ||
                that.$click({
                    page_el_sn: 9952351,
                    extParams: {
                        goods_id: s,
                        idx: r
                    }
                });
            var g = c === t.M.STOPPED;
            var l = c === t.M.DELETE;
            if (!g && !l) {
                if (d) {
                    (0, t.cr)(d);
                }
                if (!that.pG(o)) {
                    return (function () {
                        if (e > 1) {
                            var r = {
                                x: o.touches[0].clientX,
                                y: o.touches[0].clientY
                            };
                            return (0, t.f)(
                                that.getFlyBallStartPoint({
                                    isMultiSku: true,
                                    goodsId: s
                                }),
                                function (o) {
                                    var { x: t, y: e } = o;
                                    if (t && e) {
                                        r.x = t;
                                        r.y = e;
                                    }
                                    that.t('onShowDetail', {
                                        id: s,
                                        point: r
                                    });
                                }
                            );
                        }
                        a
                            ? that.t('onSubmit', {
                                  directBuySkuId: n,
                                  directBuyGoodsId: s
                              })
                            : that.increaseCount(o, true);
                    })();
                }
                that.pH(s);
            }
        }),
        pu(o) {
            var t = this.getGoodsInfo(o);
            var { goodsId: i, goodsGroupPurchase: e } = t;
            if (!this.pq(t)) {
                if (e) {
                    var { groupBuyShareData: s } = this;
                    var n = s[i] || {};
                    t.orderGroupSn = n.orderGroupSn;
                    this.t('onShare', {
                        value: t
                    });
                } else {
                    this.t('onShowDetail', {
                        id: i
                    });
                }
            }
        },
        pv(o) {
            var t = this.getGoodsInfo(o);
            if (!this.pq(t)) {
                var { goodsId: i } = t;
                this.pw(i, {
                    immediateBuy: true,
                    goodsinfo: t
                });
            }
        },
        pw: (0, t._)(function (i, e) {
            if (void 0 === e) {
                e = {};
            }
            var that = this;
            var { collectionActivityNo: n, groupBuyShareData: a } = that;
            var u = {
                activity_no: n,
                goods_id: i
            };
            var c = {};
            var g = a[i] || {};
            return (0, t.d)(
                function () {
                    return true === g.isOthersGroup
                        ? ((u.order_group_sn = g.orderGroupSn),
                          (0, t.G)(
                              (0, t.o)(function () {
                                  return (0, t.f)(
                                      (0, t.b)(
                                          o(
                                              o({}, r.g),
                                              {},
                                              {
                                                  data: o({}, u)
                                              }
                                          )
                                      ),
                                      function (o) {
                                          if ((c = o).result) {
                                              c.result.orderGroupSn = c.result.orderGroupSn || u.order_group_sn;
                                          }
                                      }
                                  );
                              }, t.q)
                          ))
                        : (0, t.f)(
                              (0, t.b)(
                                  o(
                                      o({}, d),
                                      {},
                                      {
                                          data: o({}, u)
                                      }
                                  )
                              ),
                              function (o) {
                                  c = o;
                              }
                          );
                },
                function () {
                    if ((0, t.k)(c, 'result.orderGroupSn')) {
                        that.s({
                            orderGroupSn: c.result.orderGroupSn
                        });
                        var o = {
                            id: i,
                            orderGroupSn: that.orderGroupSn
                        };
                        var n = false;
                        if (e.immediateBuy) {
                            var r = (0, t.k)(e, 'goodsinfo.skuIdList') || [];
                            r && 1 === r.length ? ((o.goodsinfo = e.goodsinfo || {}), that.t('immeditateBuy', o), (n = true)) : that.t('onShowDetail', o);
                        } else {
                            that.t('onShowDetail', o);
                        }
                        that.pC(g, {
                            goodsId: i,
                            immediate: n
                        });
                    } else {
                        (0, t.h)({
                            title: '请求拼团购信息失败',
                            icon: 'none'
                        });
                    }
                }
            );
        }),
        changeSubscribeGuide(o) {
            var { showSubscribeGuide: i } = (0, t.g)(o);
            this.s({
                showRejectGuide: i
            });
        },
        px: (0, t._)(function (o) {
            var that = this;
            var { fromGuide: e } = (0, t.g)(o);
            if (e) {
                o = that.handleRemindClickEvent;
            }
            return (0, t.f)(t.cA.getInstance(), function (e) {
                var s = (0, t.k)((e = e || {}), 'templateVoMap.notStartGoods') || [];
                if (s.length) {
                    var { collectionActivityNo: n } = that;
                    var r = that.getGoodsInfo(o);
                    var { lessThan3MinutesSpike: a, subscribe: d } = r;
                    return (0, t.f)((0, t.F)(s), function (e) {
                        var { canUseRequestSubscribeFunc: u, mainSwitch: c, allAuth: g, allAccept: l } = e;
                        if (((g && !l) || !c) && !d) {
                            that.t('showRejectGuide', {
                                templateList: s
                            });
                            return void (that.handleRemindClickEvent = o);
                        }
                        a ||
                            (d
                                ? that.py(r, false)
                                : ((0, t.dK)({
                                      canUseRequestSubscribeFunc: u,
                                      mainSwitch: c
                                  }),
                                  (0, t.cz)({
                                      templateList: s,
                                      scene: 'spikeGoods',
                                      activityNo: n,
                                      onSuccess(o) {
                                          var { allAuth: i } = o;
                                          i || (0, t.by)();
                                      },
                                      onAcceptSuccess: () => {
                                          that.py(r, true);
                                      }
                                  })));
                    });
                }
                (0, t.h)({
                    title: '请稍后重试',
                    icon: 'none'
                });
            });
        }),
        py: (0, t._)(function (i, e) {
            var that = this;
            var { goodsId: n, subscribe: r } = i;
            var { collectionActivityNo: a } = that;
            return (0, t.G)(
                (0, t.o)(function () {
                    return (0, t.f)(
                        (function (i) {
                            if (void 0 === i) {
                                i = {};
                            }
                            return (0, t.b)(
                                o(
                                    o(
                                        {
                                            url: '/api/ktt_group/activity/subscribe/goods_spike_activity'
                                        },
                                        i
                                    ),
                                    {},
                                    {
                                        $s: true,
                                        $c: true,
                                        $e: true
                                    }
                                )
                            ).then(function (o) {
                                if (void 0 === o) {
                                    o = {};
                                }
                                return o.success;
                            });
                        })({
                            data: {
                                goodsId: n,
                                activityNo: a,
                                operateType: e ? 1 : 2
                            }
                        }),
                        function (o) {
                            if (o) {
                                that.t('changeSpikeSubscribe', {
                                    goodsId: n,
                                    bool: e
                                });
                                (0, t.h)({
                                    title: r ? '已取消提醒' : '设置提醒成功，商品秒杀开始前3分钟提醒你',
                                    icon: 'none'
                                });
                            }
                            that.pp();
                        }
                    );
                }, t.q)
            );
        }),
        pz(o) {
            var { goodsId: t = '' } = this.getGoodsInfo(o) || {};
            if (t) {
                this.t('spikeActivityStart', {
                    goodsId: t
                });
            }
        },
        pA(o) {
            var { goodsId: t = '' } = this.getGoodsInfo(o) || {};
            if (t) {
                this.t('spikeActivityStop', {
                    goodsId: t
                });
            }
        },
        activityLessThanThreeMin(o) {
            var { goodsId: t = '' } = this.getGoodsInfo(o) || {};
            if (t) {
                this.t('activityLessThanThreeMin', {
                    goodsId: t
                });
            }
        },
        jK(o) {
            var { goodsId: t = '' } = this.getGoodsInfo(o) || {};
            this.t('onAssistExpired', {
                goodsId: t
            });
        },
        jD(o) {
            var { assistInfo: t, goodsId: i } = this.getGoodsInfo(o) || {};
            var e = {
                x: o.touches[0].clientX,
                y: o.touches[0].clientY
            };
            this.t('onRedeemReward', {
                goodsId: i,
                assistInfo: t,
                point: e
            });
        },
        jE(o) {
            var i = this.getGoodsInfo(o);
            if (!this.pq(i)) {
                var { goodsId: e = '' } = i;
                (0, t.y)({
                    page_el_sn: 3767108
                });
                this.t('onAssistStart', {
                    goodsId: e
                });
            }
        },
        j3(o) {
            var t = this.getGoodsInfo(o);
            if (!this.pq(t)) {
                var { goodsId: i = '' } = t;
                this.t('onAssistGoing', {
                    goodsId: i
                });
            }
        },
        handleAssistAdd(o) {
            var { goodsId: t = '' } = this.getGoodsInfo(o) || {};
            var i = {
                x: o.touches[0].clientX,
                y: o.touches[0].clientY
            };
            this.t('onAssistAdd', {
                goodsId: t,
                point: i
            });
        },
        pB() {
            this.t('onGroupBuyConutDownEnd');
        },
        pC(o, i) {
            var e;
            var { goodsId: s, immediate: n } = void 0 === i ? {} : i;
            var r = {
                page_el_sn: (e = o && o.goodsId ? (o.isOthersGroup ? 4282730 : 4282564) : 4282730)
            };
            if (4282730 === e && n) {
                Object.assign(r, {
                    extParams: {
                        activity_no: this.collectionActivityNo,
                        goods_id: s
                    }
                });
            }
            (0, t.y)(r);
        },
        pD(o) {
            var { tracker: i, item: e } = (0, t.g)(o);
            var { isB: s, collectionActivityNo: n, goodsMap: r } = this;
            if (!s) {
                var a = {
                    page_el_sn: g[i]
                };
                if (e) {
                    var { originIndex: d } = r[e] || {};
                    Object.assign(a, {
                        extParams: {
                            activity_no: n,
                            goods_id: e,
                            idx: d
                        }
                    });
                }
                (0, t.aq)(a);
            }
        },
        pE(o, i) {
            var { isB: e, collectionActivityNo: s } = this;
            if (!e) {
                var n = {
                    page_el_sn: 4350308
                };
                if (i) {
                    Object.assign(n, {
                        extParams: {
                            activity_no: s,
                            goods_id: o
                        }
                    });
                }
                (0, t.y)(n);
            }
        },
        pF() {
            this.isB ||
                (0, t.y)({
                    page_el_sn: 4653223
                });
            this.t('onShowCertificationDialog');
        },
        remindCaptain(o) {
            var { goodsId: t } = this.getGoodsInfo(o);
            this.t('remindCaptain', {
                goodsId: t
            });
        },
        clearAnimationGoodsId() {
            this.t('clearAnimationGoodsId');
        },
        pG(o) {
            var { canHalfScreenToOrder: i, canLeapToOrder: e, skuNum: s, hadEndGoodsSpike: n, goodsActivityType: r, noStartGoodsSpike: a, canFastOrder: d } = this.getGoodsInfo(o);
            var { isB: u, canGoodsDirectPay: c, status: g } = this;
            if ((1 !== r || (!a && !n)) && g === t.M.DOING && !u) {
                return c && ((1 === s && e) || (s > 1 && i) || d);
            }
        },
        pH(o) {
            this.t('directBuyGoods', {
                goodsId: o
            });
        },
        copyGoodsId(o) {
            var { goodsId: i } = (0, t.g)(o);
            (0, t.P)({
                data: String(i)
            });
        }
    }
});
</script>
<style>
.z2 {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.z2:last-child {
    border-bottom: none;
}
.z2.z3 {
    animation: focusInOut 2s ease-in-out forwards;
}
.z2.z4 {
    padding: 40rpx 24rpx;
}
@keyframes focusInOut {
    0% {
        background-color: rgba(7, 193, 96, 0.08);
    }
    100% {
        background: #fff;
    }
}
.z5 .r5 {
    display: flex;
}
.z5 .r5 .z6 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
    text-decoration: underline;
}
.z5 .r5 .z7 {
    position: relative;
}
.z5 .r5 .sk {
    border-radius: 8rpx;
    flex-shrink: 0;
    margin-right: 16rpx;
    overflow: hidden;
    position: relative;
}
.z5 .r5 .sk,
.z5 .r5 .sk .un {
    height: 248rpx;
    width: 248rpx;
}
.z5 .r5 .sk .z8 {
    height: 40rpx;
}
.z5 .r5 .sk .z8,
.z5 .r5 .sk .z9 {
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
}
.z5 .r5 .sk .z9 {
    align-items: center;
    background-color: rgba(255, 103, 34, 0.8);
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 48rpx;
    justify-content: center;
}
.z5 .r5 .sk .z9 .av {
    height: 26rpx;
    margin-right: 4rpx;
    width: 26rpx;
}
.z5 .r5 .z_ {
    flex-direction: column;
    flex-grow: 1;
}
.z5 .r5 .z-,
.z5 .r5 .z_ {
    display: flex;
    justify-content: space-between;
    overflow: hidden;
    position: relative;
}
.z5 .r5 .z- {
    width: 100%;
}
.z5 .r5 .z- ._a {
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    font-weight: 700;
    line-height: calc(40rpx * var(--ktt-font-scale, 1));
    margin-bottom: 8rpx;
    max-height: calc(80rpx * var(--ktt-font-scale, 1));
    overflow: hidden;
    position: relative;
    width: 100%;
    word-break: break-all;
}
.z5 .r5 .z- ._a ._b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b972.png.slim.png');
    height: 32rpx;
    width: 88rpx;
}
.z5 .r5 .z- ._a ._b,
.z5 .r5 .z- ._a ._c {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: -webkit-inline-box;
    margin-right: 8rpx;
    position: relative;
    top: calc(6rpx * var(--ktt-font-scale, 1));
}
.z5 .r5 .z- ._a ._c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a9fb.png.slim.png');
    height: calc(32rpx * var(--ktt-font-scale, 1));
    width: calc(86rpx * var(--ktt-font-scale, 1));
}
.z5 .r5 .z- ._a ._d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ddc5.png.slim.png');
    width: calc(64rpx * var(--ktt-font-scale, 1));
}
.z5 .r5 .z- ._a ._d,
.z5 .r5 .z- ._a ._e {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: -webkit-inline-box;
    height: calc(32rpx * var(--ktt-font-scale, 1));
    margin-right: 8rpx;
    position: relative;
    top: calc(6rpx * var(--ktt-font-scale, 1));
}
.z5 .r5 .z- ._a ._e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4c43.png.slim.png');
    width: calc(88rpx * var(--ktt-font-scale, 1));
}
.z5 .r5 .z- ._a ._f {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f9d8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: -webkit-inline-box;
    height: calc(32rpx * var(--ktt-font-scale, 1));
    margin-right: 8rpx;
    position: relative;
    top: calc(6rpx * var(--ktt-font-scale, 1));
    width: calc(64rpx * var(--ktt-font-scale, 1));
}
.z5 .r5 .z- ._g {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    height: 40rpx;
    margin-left: 16rpx;
    width: 44rpx;
}
.z5 .r5 .z- ._g .fd {
    height: 44rpx;
    width: 44rpx;
}
.z5 .r5 ._i {
    color: #58595b;
    font-size: 24rpx;
    height: 28rpx;
    line-height: 28rpx;
    margin-bottom: 12rpx;
    word-break: break-all;
}
.z5 .r5 ._i,
.z5 .r5 ._j {
    overflow: hidden;
    width: 100%;
}
.z5 .r5 ._j {
    align-items: flex-start;
    color: #333;
    display: flex;
    flex: 1 1 auto;
    font-size: 0;
    justify-content: space-between;
}
.z5 .r5 ._j._k {
    align-items: center;
}
.z5 .r5 ._j ._l {
    align-items: center;
    display: flex;
    flex-grow: 1;
    flex-wrap: wrap;
    overflow: hidden;
}
.z5 .r5 ._j ._m {
    color: #ff6722;
    flex-shrink: 0;
    font-size: 24rpx;
    font-weight: 700;
    height: 32rpx;
}
.z5 .r5 ._j ._m,
.z5 .r5 ._j .kd {
    align-items: center;
    display: flex;
    margin-bottom: 8rpx;
}
.z5 .r5 ._j .kd ._n,
.z5 .r5 ._j .kd ._o {
    font-weight: 700;
}
.z5 .r5 ._q {
    margin-top: 0;
}
.z5 .r5 ._q ._r {
    flex-wrap: wrap;
    margin-bottom: 8rpx;
}
.z5 .r5 ._q ._s {
    margin-bottom: 12rpx;
}
.z5 .r5 ._q ._t,
.z5 .r5 ._q ._u,
.z5 .r5 ._q ._v {
    color: #58595b;
    font-size: 24rpx;
    line-height: 32rpx;
}
.z5 .r5 ._q ._v {
    color: #9c9c9c;
}
.z5 .r5 ._q ._w {
    background: rgba(0, 0, 0, 0.16);
    display: inline-block;
    height: 16rpx;
    margin: 0 8rpx;
    width: 1px;
}
.z5 .r5 ._q ._x {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.z5 .r5 ._q .qb {
    align-items: baseline;
    display: inline-flex;
    flex-grow: 1;
    flex-wrap: wrap;
    max-width: 250rpx;
}
.z5 .r5 ._q .qb._y {
    max-width: 164rpx;
}
.z5 .r5 ._q .ep {
    color: #ff6722;
    font-family: ktt-number;
    font-size: calc(36rpx * var(--ktt-font-scale, 1));
    margin-bottom: 8rpx;
    transform: translateY(1px);
    word-break: break-all;
}
.z5 .r5 ._q .ep text {
    font-family: ktt-number;
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    line-height: 1;
    margin-right: 1px;
}
.z5 .r5 ._q ._z {
    color: #9b9b9d;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-bottom: 8rpx;
    margin-left: 8rpx;
    position: relative;
}
.z5 .r5 ._q ._z ._0 {
    background: #9b9b9d;
    height: 2rpx;
    left: 0;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 100%;
}
.z5 .r5 ._q ._z._1 {
    display: inline-flex;
    margin-bottom: 0;
    margin-left: 0;
    margin-top: 8rpx;
}
.z5 .r5 ._q ._2 {
    border: 1px solid rgba(255, 103, 34, 0.5);
    border-radius: 4rpx;
    box-sizing: border-box;
    color: #ff6722;
    font-size: 22rpx;
    height: 28rpx;
    line-height: 24rpx;
    margin-bottom: 8rpx;
    margin-left: 8rpx;
    padding: 0 4rpx;
}
.z5 .r5 ._q ._2 ._3 {
    position: relative;
    top: -1px;
}
.z5 .r5 ._q .tc {
    display: inline-flex;
    justify-content: flex-end;
}
.z5 .r5 ._q .tc._4 ._5,
.z5 .r5 ._q .tc._4 ._6,
.z5 .r5 ._q .tc._4 ._7 {
    opacity: 0.3;
}
.z5 .r5 ._q ._5 {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: row;
    justify-content: flex-end;
}
.z5 .r5 ._q ._5 ._8,
.z5 .r5 ._q ._5 ._9 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    width: 162rpx;
}
.z5 .r5 ._q ._5 ._9 {
    float: right;
}
.z5 .r5 ._q ._6 {
    justify-content: flex-end;
    line-height: 1;
}
.z5 .r5 ._q ._6,
.z5 .r5 ._q ._6 ._- {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 26rpx;
}
.z5 .r5 ._q ._6 ._- {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    font-weight: 400;
    height: 60rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 162rpx;
}
.z5 .r5 ._q ._6 ._s {
    display: flex;
    flex: 1;
}
.z5 .r5 ._q ._7 {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.z5 .r5 ._q ._7 .aab {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 26rpx;
    height: 60rpx;
    justify-content: center;
    width: 162rpx;
}
.z5 .r5 ._q ._7 .aab._ {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.z5 .r5 ._q ._7 .aab.aac,
.z5 .r5 ._q ._7 .aab.aad {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.z5 .r5 ._q .aaf {
    align-items: center;
    color: #151516;
    display: flex;
    flex-grow: 1;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 60rpx;
    justify-content: flex-end;
    position: relative;
    z-index: 0;
}
.z5 .r5 ._q .aaf .aag {
    position: absolute;
    transition: all 0.2s linear;
}
.z5 .r5 ._q .aaf .aag.aah {
    opacity: 0;
    pointer-events: none;
}
.z5 .r5 ._q .aaf .aai {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 60rpx;
    justify-content: center;
    width: 162rpx;
}
.z5 .r5 ._q .aaf .aai.gc.aaj {
    background: rgba(123, 78, 255, 0.2);
}
.z5 .r5 ._q .aaf .aai.aaj {
    background: rgba(7, 193, 96, 0.2);
}
.z5 .r5 ._q .aaf .aak {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    min-width: 210rpx;
    position: absolute;
}
.z5 .r5 ._q .aaf .aak.aah {
    pointer-events: none;
}
.z5 .r5 ._q .aaf .aak .aal {
    align-items: center;
    display: flex;
    justify-items: center;
}
.z5 .r5 ._q .aaf .aak .aal .y5 {
    text-align: center;
    width: 60rpx;
}
.z5 .r5 ._q .aaf .aak .aal .aam {
    width: 60rpx;
}
.z5 .r5 ._q .aaf.gc .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/adc9.png.slim.png') !important;
}
.z5 .r5 ._q .aaf.gc .gp.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8202.png.slim.png') !important;
}
.z5 .r5 ._q .aaf.gc .gp.aao {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ccb4.png.slim.png') !important;
}
.z5 .r5 ._q .aaf.gc .gp.aap {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/897b.png.slim.png') !important;
}
.z5 .r5 ._q .aaf .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bf76.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: 48rpx 48rpx;
    box-sizing: initial;
    height: 72rpx;
    position: relative;
    width: 52rpx;
}
.z5 .r5 ._q .aaf .gp.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d44f.png.slim.png');
    background-position: 0;
    left: 12rpx;
    opacity: 0;
    position: relative;
    transition: all 0.3s ease-in-out;
}
.z5 .r5 ._q .aaf .gp.aan.aaq {
    left: 0;
    opacity: 1;
}
.z5 .r5 ._q .aaf .gp.aar {
    opacity: 0;
    transition: all 0.15s ease-in-out;
}
.z5 .r5 ._q .aaf .gp.aas {
    opacity: 1;
}
.z5 .r5 ._q .aaf .gp.aao {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/049d.png.slim.png');
}
.z5 .r5 ._q .aaf .gp.aap {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8049.png.slim.png');
}
.z5 .r5 ._q .aaf.gc .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/adc9.png.slim.png');
}
.z5 .r5 ._q .aaf.gc .gp.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8202.png.slim.png');
}
.z5 .aat {
    margin-left: 260rpx;
}
.z5 .aat .aau {
    padding: 24rpx 0 24rpx 16rpx;
}
.z5 .aat .aau,
.z5 .aat .aav {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 16rpx;
}
.z5 .aat .aav {
    padding: 16rpx 0 16rpx 16rpx;
}
.z5 .aat .aaw {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
}
.z5 .aat .aaw .aax {
    align-items: center;
    background-color: #ff794f;
    border-radius: 10rpx;
    display: inline-flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 8rpx;
    overflow: hidden;
}
.z5 .aat .aaw .aax .aay {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/31b6.png.slim.png');
    background-repeat: no-repeat;
    background-size: 92rpx 36rpx;
    color: #ff6722;
    height: 36rpx;
    line-height: 36rpx;
    text-align: center;
    width: 92rpx;
}
.z5 .aat .aaw .aax .aay.aaz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6c29.png.slim.png');
    background-size: 64rpx 36rpx;
    height: 36rpx;
    width: 64rpx;
}
.z5 .aat .aaw .aax .aa0 {
    background-color: linear-gradient(90deg, #ff794f, #ff4b33);
    color: #fff;
    font-weight: 700;
    line-height: 36rpx;
    margin-left: 8rpx;
    padding-right: 8rpx;
    text-align: center;
}
.z5 .aat .aaw .aa1 {
    flex-grow: 1;
}
.z5 .aat .aaw ._s,
.z5 .aat .aaw .aa2 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 14rpx;
    text-align: right;
}
.z5 .aat .aaw ._s .aa3,
.z5 .aat .aaw .aa2 .aa3 {
    color: var(--theme-color-green, #07c160);
}
.z5 .aat .aa4 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    font-size: 24rpx;
    margin-top: 16rpx;
    padding: 16rpx;
}
.z5 .aat .aa4 .aa5 {
    align-items: center;
    border: 1px solid rgba(255, 103, 34, 0.3);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    flex-shrink: 0;
    font-size: 22rpx;
    height: 28rpx;
    justify-content: center;
    margin-right: 4rpx;
    width: 52rpx;
}
.z5 .aat .aa4 .aa6 {
    color: #58595b;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.z5 .aat .aa7 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    margin-top: 16rpx;
    padding: 16rpx;
}
.z5 .aat .aa7,
.z5 .aat .aa7 .aa8 {
    font-size: 24rpx;
    line-height: 1;
}
.z5 .aat .aa7 .aa9 {
    color: #ff6722;
}
.z5 .aat .aa7 .aa_ {
    color: #ff6722;
    display: flex;
    margin-top: 12rpx;
}
.z5._y .r5 .sk,
.z5._y .r5 .sk .un {
    height: 188rpx;
    width: 188rpx;
}
.z5._y .aat {
    margin-left: 200rpx;
}
.z5.aa- .r5 .z_ text,
.z5.aa- .r5 .z_ v,
.z5.aa- .r5 .z_ view {
    border-color: #9c9c9c;
    color: #9c9c9c;
}
.z5.aa- .r5 .z_ ._b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4e49.png.slim.png');
    width: 88rpx;
}
.z5.aa- .r5 .z_ ._b,
.z5.aa- .r5 .z_ ._c {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
}
.z5.aa- .r5 .z_ ._c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ac79.png.slim.png');
    width: 86rpx;
}
.z5.aa- .r5 .z_ ._d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ee75.png.slim.png');
    height: calc(32rpx * var(--ktt-font-scale, 1));
    width: calc(64rpx * var(--ktt-font-scale, 1));
}
.z5.aa- .r5 .z_ ._d,
.z5.aa- .r5 .z_ ._e {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.z5.aa- .r5 .z_ ._e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3018.png.slim.png');
    height: 32rpx;
    width: 88rpx;
}
.z5.aa- .r5 .z_ ._f {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d9f7.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: calc(32rpx * var(--ktt-font-scale, 1));
    width: calc(64rpx * var(--ktt-font-scale, 1));
}
.z5.aa- .aat text,
.z5.aa- .aat v,
.z5.aa- .aat view {
    border-color: #9c9c9c;
    color: #9c9c9c;
}
.z5.aa- .aat .aaw .aax {
    background-color: rgba(0, 0, 0, 0.2);
}
.z5.aa- .aat .aaw .aax .aay {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/531a.png.slim.png');
    color: #9c9c9c;
}
.z5.aa- .aat .aaw .aax .aay.aaz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/212c.png.slim.png');
}
.z5.aa- .aat .aaw .aax .aa0 {
    color: #fff;
}
.z5.aa- .aat .aa4 .aa5 {
    border-color: #9c9c9c;
    color: #9c9c9c;
}
.z5.aa- .aat .aa4 .aa6 {
    color: #9c9c9c;
}
.abb {
    align-items: center;
    display: flex;
    margin-bottom: 12rpx;
}
.abb .dd {
    margin-right: 8rpx;
}
.abb .dd,
.abb .ga {
    color: #58595b;
    font-size: 24rpx;
}
.abb .ga {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    display: flex;
    height: 36rpx;
    justify-content: center;
    line-height: 1;
    width: 64rpx;
}
</style>
