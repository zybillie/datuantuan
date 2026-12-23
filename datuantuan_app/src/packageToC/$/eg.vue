<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="activity" v-if="false">
            <v class="eh" slot="body">
                <v :style="'height: ' + topHeightRpx + 'rpx;flex-shrink: 0'" v-if="inPage"></v>
                <v class="tt" v-if="activityInfoLoadError || goodsLoadError">
                    <bw hintText="加载失败，请刷新" type="network">
                        <v @tap.native="handleReloadPage" class="aqf">刷新</v>
                    </bw>
                </v>
                <v class="tt" v-else-if="beShield">
                    <bw hintText="您当前非该团长的社群团员" type="default">
                        <v @tap.native="sU" class="axe">查看更多团购</v>
                    </bw>
                </v>
                <v class="tt" v-else-if="status === ActivityStatus.DELETE">
                    <bw content="查看Ta的更多团购" title="该团购已被团长删除" type="default">
                        <v @tap.native="sV" class="axf">点击查看</v>
                    </bw>
                </v>
                <block v-else>
                    <v class="fo" v-if="!inPage">
                        <v class="dy">
                            <v @tap.native="sN" class="awl">
                                <v class="ur">
                                    <a :src="organizer.avatar" vClass="h"></a>
                                </v>
                                <v class="ek">{{ '个人主页' }}</v>
                            </v>
                            <v @tap.native="sL" class="awm">
                                <v class="view-text">查看团购详情</v>
                                <v class="ev"></v>
                            </v>
                        </v>
                        <block v-if="isFromVideoSwiper">
                            <v
                                class="awr"
                                v-if="
                                    redPacketInfo.totalNum ||
                                    validFirstCoupon ||
                                    (mallCouponVO && mallCouponVO.duration) ||
                                    (!(validFirstCoupon || (mallCouponVO && mallCouponVO.duration)) && mallCouponEventInfo && mallCouponEventInfo.couponAmountDesc) ||
                                    discountInfoList.length
                                "
                            >
                                <v class="jn desc-line-tag" v-if="discountInfoList.length || redPacketInfo || validFirstCoupon || (mallCouponVO && mallCouponVO.duration)">
                                    <v class="j0">
                                        <block v-if="redPacketInfo">
                                            <v @tap.native="openSuperiseRedpacket" :class="'de ' + (redPacketInfo.hasValidCoupon ? 'awy' : 'awu')" v-if="redPacketInfo.totalNum">
                                                <block v-if="redPacketInfo.hasValidCoupon || redPacketInfo.canReceiveCoupon">
                                                    <v :class="'akd ah- ' + (hasDoubleElevenActivity ? 'aww' : '')" v-if="redPacketInfo.totalNum">
                                                        {{ hasDoubleElevenActivity ? '12.12' : '' }}惊喜红包{{ redPacketInfo.sendNum }}/{{ redPacketInfo.totalNum }}
                                                    </v>
                                                    <v :class="'akd awt ' + (hasDoubleElevenActivity ? 'awx' : '')">
                                                        <e useNew :log="tracking.SUPRISE_PACKET">{{ redPacketInfo.canReceiveCoupon ? '领取' : '已领' }}</e>
                                                    </v>
                                                </block>
                                                <block v-else>
                                                    <v class="akd ah- awv" v-if="redPacketInfo.totalNum">惊喜红包{{ redPacketInfo.sendNum }}/{{ redPacketInfo.totalNum }}</v>
                                                </block>
                                            </v>
                                        </block>
                                        <v
                                            @tap.native="openFirstRedpacket"
                                            :class="'de aws ' + (validFirstCoupon ? 'awy' : '')"
                                            v-if="validFirstCoupon || (mallCouponVO && mallCouponVO.duration)"
                                        >
                                            <v class="akd ah-">新人立减{{ mallCouponVO.couponAmountDesc || 0 }}元</v>
                                            <v class="akd awt">
                                                <e useNew :log="tracking.FIRST_COUPON">{{ validFirstCoupon ? '已领' : '领取' }}</e>
                                            </v>
                                        </v>
                                        <v class="dd ab8" v-else-if="mallCouponEventInfo && mallCouponEventInfo.couponAmountDesc">
                                            新人立减{{ mallCouponEventInfo.couponAmountDesc }}元
                                        </v>
                                        <block v-if="discountInfoList.length">
                                            <v class="dd" v-for="(item, index) in discountInfoList" :key="index">{{ item.discountDesc }}</v>
                                        </block>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </v>
                    <v class="w_" v-if="showTabs">
                        <do @onTabSelect="handleTabSelect" height="80" :selectTabKey="selectTabKey" tabItemContainer="av8" :tabs="tabs" tabsClass="av7" :tabsMap="tabsMap"></do>
                    </v>
                    <scroll-view enhanced scrollY :class="'ux ' + (showTabs ? 'awn' : '')" id="scroll-view-container" :scrollIntoView="scrollIntoView" :scrollTop="scrollTop">
                        <dp
                            @activityLessThanThreeMin="fv"
                            @changeSpikeSubscribe="adH"
                            @immeditateBuy="sS"
                            @onAssistGoing="j3"
                            @onAssistStart="jE"
                            @onCountChange="handleCountBlur"
                            @onDecrease="handleCountDecrease"
                            @onIncrease="handleCountIncrease"
                            @onRedeemReward="jD"
                            @onShowDetail="handleShowDetailById"
                            @remindCaptain="fs"
                            @spikeActivityStart="ft"
                            @spikeActivityStop="fu"
                            :canPartHelpSell="canPartHelpSell"
                            :collectionActivityNo="collectionActivityNo"
                            :curPlayGoodsId="targetGoodsId"
                            :goodsMap="topGoodsInfo.isSoldout ? topGoodsInfo.goodsMap : tabsIndexGoodsMap[topGoodsInfo.tabKey][topGoodsInfo.tabsIndex]"
                            :goodsRemindedMap="goodsRemindedMap"
                            :goodsSubscribeNumMap="goodsSubscribeNumMap"
                            :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                            :isHelpSellAct="isHelpSellAct"
                            :isShareHelpSellActivity="isShareHelpSellActivity"
                            :isSoldOut="topGoodsInfo.isSoldout"
                            :list="topGoodsInfo.list"
                            :serverTime="serverTime"
                            :showGoodsStockType="showGoodsStockType"
                            :status="status"
                            :watermark="watermark"
                            v-if="targetGoodsId"
                        ></dp>
                        <s @loadMore="loadMoreCacheList" :hasMore="hasMore" noMoreText="" :rootMargin="900">
                            <v
                                class="eji"
                                :id="'cate-' + index"
                                v-if="tabsMap[tabItem].visibleCount > 0 && tabsIndexGoodsMap[tabItem][0][tabsMap[tabItem].list[0][0]].index <= tabsLoadIndex"
                                v-for="(tabItem, index) in tabs"
                                :key="index"
                            >
                                <v
                                    :class="'cate-name ' + (tabsMap[tabItem].showTopLine ? 'awo' : '')"
                                    :id="'category-' + index"
                                    v-if="showTabs && tabsMap[tabItem].visibleCount > 0"
                                >
                                    <v>{{ tabsMap[tabItem].categoryName }}</v>
                                    <ds @onAttached="onCateDetectorAttached" :tabsIndex="index"></ds>
                                </v>

                                <block
                                    v-if="list.length > 0 && tabsIndexGoodsMap[tabItem][tabsIndex][list[0]].index <= tabsLoadIndex"
                                    v-for="(list, tabsIndex) in tabsMap[tabItem].list"
                                    :key="tabsIndex"
                                >
                                    <block v-if="isUseRecyle">
                                        <v class="observer-line" :id="'top-' + index + '-' + tabsIndex"></v>
                                        <ds @onAttached="sE" :tabKey="tabItem" :tabsIndex="tabsIndex"></ds>
                                    </block>

                                    <v class="aw8 aw9" :style="'height: ' + frageHeightMap[index][tabsIndex] + 'px'" v-if="isUseRecyle && frageHeightMap[index][tabsIndex]"></v>

                                    <v :id="'frag-' + index + '-' + tabsIndex" v-else>
                                        <dp
                                            @activityLessThanThreeMin="fv"
                                            @changeSpikeSubscribe="adH"
                                            @immeditateBuy="sS"
                                            @onAssistGoing="j3"
                                            @onAssistStart="jE"
                                            @onCountChange="handleCountBlur"
                                            @onDecrease="handleCountDecrease"
                                            @onIncrease="handleCountIncrease"
                                            @onRedeemReward="jD"
                                            @onShowDetail="handleShowDetailById"
                                            @spikeActivityStart="ft"
                                            @spikeActivityStop="fu"
                                            :canPartHelpSell="canPartHelpSell"
                                            :collectionActivityNo="collectionActivityNo"
                                            :goodsMap="tabsIndexGoodsMap[tabItem][tabsIndex]"
                                            :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                            :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                            :isHelpSellAct="isHelpSellAct"
                                            :isShareHelpSellActivity="isShareHelpSellActivity"
                                            :list="list"
                                            :serverTime="serverTime"
                                            :showGoodsStockType="showGoodsStockType"
                                            :status="status"
                                            :watermark="watermark"
                                        ></dp>
                                    </v>

                                    <v class="observer-line" :id="'bottom-' + index + '-' + tabsIndex" v-if="isUseRecyle"></v>
                                </block>
                            </v>
                        </s>
                        <v class="aw4" v-if="hasMore">正在加载中</v>
                        <v class="sold-out-goods-list" v-else-if="soldOutGoodsCnt > 0">
                            <block v-if="isSoldOutBlockExpended">
                                <v class="axg" id="sold-out-observer"></v>
                                <v class="l_" v-if="showSoldOutTopLine"></v>
                                <v class="aw8 aw9" :style="'height: ' + soldoutFragHeight + 'px'" v-if="isUseRecyle && soldoutFragHeight"></v>
                                <v id="sold-out-area" v-else>
                                    <dp
                                        isSoldOut
                                        @onShowDetail="handleShowDetailById"
                                        @remindCaptain="fs"
                                        :canPartHelpSell="canPartHelpSell"
                                        :collectionActivityNo="collectionActivityNo"
                                        :goodsMap="soldOutGoodsMap"
                                        :goodsRemindedMap="goodsRemindedMap"
                                        :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                        :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                        :isHelpSellAct="isHelpSellAct"
                                        :isHelpSellActivity="isHelpSellActivity"
                                        :isShareHelpSellActivity="isShareHelpSellActivity"
                                        :list="soldOutGoodsList"
                                        :serverTime="serverTime"
                                        :showGoodsStockType="showGoodsStockType"
                                        :status="status"
                                        :watermark="watermark"
                                    ></dp>
                                </v>
                                <v @tap.native="toggleSoldOutBlock" class="aw5" v-if="goodsCnt">
                                    收起全部
                                    <v class="aw7"></v>
                                </v>
                            </block>
                            <block v-else>
                                <v class="l_" v-if="goodsCnt > soldOutGoodsCnt"></v>
                                <v @tap.native="toggleSoldOutBlock" class="aw5">
                                    有{{ soldOutGoodsCnt }}款商品被抢光，点击查看
                                    <v class="aw6"></v>
                                </v>
                            </block>
                        </v>
                    </scroll-view>
                    <v class="aw_" v-if="status === ActivityStatus.STOPPED">
                        <v @tap.native="goToMyOrderListOfActivity" class="btn axb">我的订单</v>
                        <v class="btn axa">团购已结束</v>
                    </v>
                    <v class="aw_" v-else-if="status === ActivityStatus.DELETE">
                        <v @tap.native="goToMyOrderListOfActivity" class="btn axb">我的订单</v>
                        <v class="btn axa">团购已删除</v>
                    </v>
                    <v class="axc" v-else-if="status === ActivityStatus.PREVIEW">
                        <v class="axd">活动尚未发布</v>
                    </v>
                    <v class="__shopping-bar" v-else>
                        <dr
                            showShopCartEntry
                            @goActivityOwnerHome="sN"
                            @goToMyOrderListOfActivity="goToMyOrderListOfActivity"
                            @handleActivityStart="handleActivityStart"
                            @handleSubmit="handleSubmit"
                            @subscribeActivityStart="subscribeActivityStart"
                            @toggleShoppingCart="toggleShoppingCart"
                            countTagExternalCalss="awj"
                            :couponPrice="couponPrice"
                            :currentPrice="currentPrice"
                            :endTime="endTime"
                            :isSubscribed="isSubscribed"
                            :lessThan3Minutes="lessThan3Minutes"
                            :minPrice="minPrice"
                            :needsCheckMinPrice="needsCheckMinPrice && fromType !== FROM_TYPE.orderAddGoods"
                            :orderPrice="orderPrice"
                            :organizer="organizer"
                            :payPrice="payPrice"
                            :serverTime="serverTime"
                            shopCartExternalClass="awi"
                            :shopCartBarEmptyText="shopCartBarEmptyText"
                            :showCaptainEntry="fromType !== FROM_TYPE.orderAddGoods"
                            :showOrderEntry="fromType !== FROM_TYPE.orderAddGoods"
                            :startTime="startTime"
                            :status="status"
                            :submitButtonText="fromType !== FROM_TYPE.orderAddGoods ? '跟团购买' : '完成追加'"
                            :subscribedNum="subscribedNum"
                            :totalCount="totalCount"
                        ></dr>
                    </v>
                    <v :class="'aw0 ' + (shoppingCartVisible ? 'h4' : '')" v-if="!inPage">
                        <v class="av2" slot="body">
                            <v class="fo">
                                <v class="t">已选{{ totalCount }}件商品</v>
                                <v @tap.native="toggleShoppingCart" class="l5">
                                    <v class="g0"></v>
                                </v>
                            </v>
                            <v class="aw2">
                                <scroll-view scrollY class="arz">
                                    <v class="abd" v-if="totalCount > 0">
                                        <v class="awk" v-for="(item, index) in selectedList" :key="index">
                                            <du
                                                @countChange="handleCountBlur"
                                                @decrease="handleCountDecrease"
                                                @increase="handleCountIncrease"
                                                @onShowDetail="handleShowDetailById"
                                                :goodsInfo="selectedGoodInfoMap[item]"
                                                :selectSkuInfo="selectSkuMap[item]"
                                                :skuId="item"
                                                :skuInfo="selectedListSkuMap[item]"
                                            ></du>
                                        </v>
                                    </v>
                                    <bw hintText="购物车还是空的~" type="shoppingCard" v-else></bw>
                                </scroll-view>
                            </v>
                            <t></t>
                        </v>
                    </v>
                </block>
            </v>
        </block>
        <v :class="inPage ? 'awh' : ''" :style="style.attachCssVars({ isAcgTheme: $isAcgTheme })">
            <!-- parse <template is="activity" :data="{FROM_TYPE:FROM_TYPE,fromType:fromType,topHeightRpx:topHeightRpx,inPage:inPage,activityInfoLoadError:activityInfoLoadError,goodsLoadError:goodsLoadError,beShield:beShield,status:status,ActivityStatus:ActivityStatus,organizer:organizer,title:title,isFromVideoSwiper:isFromVideoSwiper,redPacketInfo:redPacketInfo,validFirstCoupon:validFirstCoupon,mallCouponVO:mallCouponVO,mallCouponEventInfo:mallCouponEventInfo,discountInfoList:discountInfoList,hasDoubleElevenActivity:hasDoubleElevenActivity,tracking:tracking,showTabs:showTabs,tabs:tabs,tabsMap:tabsMap,selectTabKey:selectTabKey,scrollIntoView:scrollIntoView,scrollTop:scrollTop,targetGoodsId:targetGoodsId,topGoodsInfo:topGoodsInfo,tabsIndexGoodsMap:tabsIndexGoodsMap,isHelpSellAct:isHelpSellAct,canPartHelpSell:canPartHelpSell,activityType:activityType,ACTIVITY_TYPE:ACTIVITY_TYPE,goodsSubscribeNumMap:goodsSubscribeNumMap,isShareHelpSellActivity:isShareHelpSellActivity,collectionActivityNo:collectionActivityNo,serverTime:serverTime,watermark:watermark,showGoodsStockType:showGoodsStockType,goodsRemindedMap:goodsRemindedMap,hasMore:hasMore,tabsLoadIndex:tabsLoadIndex,isUseRecyle:isUseRecyle,frageHeightMap:frageHeightMap,soldOutGoodsCnt:soldOutGoodsCnt,isSoldOutBlockExpended:isSoldOutBlockExpended,showSoldOutTopLine:showSoldOutTopLine,soldoutFragHeight:soldoutFragHeight,soldOutGoodsList:soldOutGoodsList,soldOutGoodsMap:soldOutGoodsMap,isHelpSellActivity:isHelpSellActivity,goodsCnt:goodsCnt,totalCount:totalCount,currentPrice:currentPrice,minPrice:minPrice,couponPrice:couponPrice,payPrice:payPrice,orderPrice:orderPrice,needsCheckMinPrice:needsCheckMinPrice,endTime:endTime,startTime:startTime,lessThan3Minutes:lessThan3Minutes,isSubscribed:isSubscribed,subscribedNum:subscribedNum,shopCartBarEmptyText:shopCartBarEmptyText,shoppingCartVisible:shoppingCartVisible,selectedList:selectedList,selectedListSkuMap:selectedListSkuMap,selectSkuMap:selectSkuMap,selectedGoodInfoMap:selectedGoodInfoMap}" v-if="inPage"></template> -->
            <block name="activity" v-if="inPage">
                <v class="eh" slot="body">
                    <v :style="'height: ' + topHeightRpx + 'rpx;flex-shrink: 0'" v-if="inPage"></v>
                    <v class="tt" v-if="activityInfoLoadError || goodsLoadError">
                        <bw hintText="加载失败，请刷新" type="network">
                            <v @tap.native="handleReloadPage" class="aqf">刷新</v>
                        </bw>
                    </v>
                    <v class="tt" v-else-if="beShield">
                        <bw hintText="您当前非该团长的社群团员" type="default">
                            <v @tap.native="sU" class="axe">查看更多团购</v>
                        </bw>
                    </v>
                    <v class="tt" v-else-if="status === ActivityStatus.DELETE">
                        <bw content="查看Ta的更多团购" title="该团购已被团长删除" type="default">
                            <v @tap.native="sV" class="axf">点击查看</v>
                        </bw>
                    </v>
                    <block v-else>
                        <v class="fo" v-if="!inPage">
                            <v class="dy">
                                <v @tap.native="sN" class="awl">
                                    <v class="ur">
                                        <a :src="organizer.avatar" vClass="h"></a>
                                    </v>
                                    <v class="ek">{{ '个人主页' }}</v>
                                </v>
                                <v @tap.native="sL" class="awm">
                                    <v class="view-text">查看团购详情</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <block v-if="isFromVideoSwiper">
                                <v
                                    class="awr"
                                    v-if="
                                        redPacketInfo.totalNum ||
                                        validFirstCoupon ||
                                        (mallCouponVO && mallCouponVO.duration) ||
                                        (!(validFirstCoupon || (mallCouponVO && mallCouponVO.duration)) && mallCouponEventInfo && mallCouponEventInfo.couponAmountDesc) ||
                                        discountInfoList.length
                                    "
                                >
                                    <v class="jn desc-line-tag" v-if="discountInfoList.length || redPacketInfo || validFirstCoupon || (mallCouponVO && mallCouponVO.duration)">
                                        <v class="j0">
                                            <block v-if="redPacketInfo">
                                                <v
                                                    @tap.native="openSuperiseRedpacket"
                                                    :class="'de ' + (redPacketInfo.hasValidCoupon ? 'awy' : 'awu')"
                                                    v-if="redPacketInfo.totalNum"
                                                >
                                                    <block v-if="redPacketInfo.hasValidCoupon || redPacketInfo.canReceiveCoupon">
                                                        <v :class="'akd ah- ' + (hasDoubleElevenActivity ? 'aww' : '')" v-if="redPacketInfo.totalNum">
                                                            {{ hasDoubleElevenActivity ? '12.12' : '' }}惊喜红包{{ redPacketInfo.sendNum }}/{{ redPacketInfo.totalNum }}
                                                        </v>
                                                        <v :class="'akd awt ' + (hasDoubleElevenActivity ? 'awx' : '')">
                                                            <e useNew :log="tracking.SUPRISE_PACKET">{{ redPacketInfo.canReceiveCoupon ? '领取' : '已领' }}</e>
                                                        </v>
                                                    </block>
                                                    <block v-else>
                                                        <v class="akd ah- awv" v-if="redPacketInfo.totalNum">惊喜红包{{ redPacketInfo.sendNum }}/{{ redPacketInfo.totalNum }}</v>
                                                    </block>
                                                </v>
                                            </block>
                                            <v
                                                @tap.native="openFirstRedpacket"
                                                :class="'de aws ' + (validFirstCoupon ? 'awy' : '')"
                                                v-if="validFirstCoupon || (mallCouponVO && mallCouponVO.duration)"
                                            >
                                                <v class="akd ah-">新人立减{{ mallCouponVO.couponAmountDesc || 0 }}元</v>
                                                <v class="akd awt">
                                                    <e useNew :log="tracking.FIRST_COUPON">{{ validFirstCoupon ? '已领' : '领取' }}</e>
                                                </v>
                                            </v>
                                            <v class="dd ab8" v-else-if="mallCouponEventInfo && mallCouponEventInfo.couponAmountDesc">
                                                新人立减{{ mallCouponEventInfo.couponAmountDesc }}元
                                            </v>
                                            <block v-if="discountInfoList.length">
                                                <v class="dd" v-for="(item, index) in discountInfoList" :key="index">{{ item.discountDesc }}</v>
                                            </block>
                                        </v>
                                    </v>
                                </v>
                            </block>
                        </v>
                        <v class="w_" v-if="showTabs">
                            <do @onTabSelect="handleTabSelect" height="80" :selectTabKey="selectTabKey" tabItemContainer="av8" :tabs="tabs" tabsClass="av7" :tabsMap="tabsMap"></do>
                        </v>
                        <scroll-view enhanced scrollY :class="'ux ' + (showTabs ? 'awn' : '')" id="scroll-view-container" :scrollIntoView="scrollIntoView" :scrollTop="scrollTop">
                            <dp
                                @activityLessThanThreeMin="fv"
                                @changeSpikeSubscribe="adH"
                                @immeditateBuy="sS"
                                @onAssistGoing="j3"
                                @onAssistStart="jE"
                                @onCountChange="handleCountBlur"
                                @onDecrease="handleCountDecrease"
                                @onIncrease="handleCountIncrease"
                                @onRedeemReward="jD"
                                @onShowDetail="handleShowDetailById"
                                @remindCaptain="fs"
                                @spikeActivityStart="ft"
                                @spikeActivityStop="fu"
                                :canPartHelpSell="canPartHelpSell"
                                :collectionActivityNo="collectionActivityNo"
                                :curPlayGoodsId="targetGoodsId"
                                :goodsMap="topGoodsInfo.isSoldout ? topGoodsInfo.goodsMap : tabsIndexGoodsMap[topGoodsInfo.tabKey][topGoodsInfo.tabsIndex]"
                                :goodsRemindedMap="goodsRemindedMap"
                                :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                :isHelpSellAct="isHelpSellAct"
                                :isShareHelpSellActivity="isShareHelpSellActivity"
                                :isSoldOut="topGoodsInfo.isSoldout"
                                :list="topGoodsInfo.list"
                                :serverTime="serverTime"
                                :showGoodsStockType="showGoodsStockType"
                                :status="status"
                                :watermark="watermark"
                                v-if="targetGoodsId"
                            ></dp>
                            <s @loadMore="loadMoreCacheList" :hasMore="hasMore" noMoreText="" :rootMargin="900">
                                <v
                                    class="eji"
                                    :id="'cate-' + index"
                                    v-if="tabsMap[tabItem].visibleCount > 0 && tabsIndexGoodsMap[tabItem][0][tabsMap[tabItem].list[0][0]].index <= tabsLoadIndex"
                                    v-for="(tabItem, index) in tabs"
                                    :key="index"
                                >
                                    <v
                                        :class="'cate-name ' + (tabsMap[tabItem].showTopLine ? 'awo' : '')"
                                        :id="'category-' + index"
                                        v-if="showTabs && tabsMap[tabItem].visibleCount > 0"
                                    >
                                        <v>{{ tabsMap[tabItem].categoryName }}</v>
                                        <ds @onAttached="onCateDetectorAttached" :tabsIndex="index"></ds>
                                    </v>

                                    <block
                                        v-if="list.length > 0 && tabsIndexGoodsMap[tabItem][tabsIndex][list[0]].index <= tabsLoadIndex"
                                        v-for="(list, tabsIndex) in tabsMap[tabItem].list"
                                        :key="tabsIndex"
                                    >
                                        <block v-if="isUseRecyle">
                                            <v class="observer-line" :id="'top-' + index + '-' + tabsIndex"></v>
                                            <ds @onAttached="sE" :tabKey="tabItem" :tabsIndex="tabsIndex"></ds>
                                        </block>

                                        <v class="aw8 aw9" :style="'height: ' + frageHeightMap[index][tabsIndex] + 'px'" v-if="isUseRecyle && frageHeightMap[index][tabsIndex]"></v>

                                        <v :id="'frag-' + index + '-' + tabsIndex" v-else>
                                            <dp
                                                @activityLessThanThreeMin="fv"
                                                @changeSpikeSubscribe="adH"
                                                @immeditateBuy="sS"
                                                @onAssistGoing="j3"
                                                @onAssistStart="jE"
                                                @onCountChange="handleCountBlur"
                                                @onDecrease="handleCountDecrease"
                                                @onIncrease="handleCountIncrease"
                                                @onRedeemReward="jD"
                                                @onShowDetail="handleShowDetailById"
                                                @spikeActivityStart="ft"
                                                @spikeActivityStop="fu"
                                                :canPartHelpSell="canPartHelpSell"
                                                :collectionActivityNo="collectionActivityNo"
                                                :goodsMap="tabsIndexGoodsMap[tabItem][tabsIndex]"
                                                :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                                :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                                :isHelpSellAct="isHelpSellAct"
                                                :isShareHelpSellActivity="isShareHelpSellActivity"
                                                :list="list"
                                                :serverTime="serverTime"
                                                :showGoodsStockType="showGoodsStockType"
                                                :status="status"
                                                :watermark="watermark"
                                            ></dp>
                                        </v>

                                        <v class="observer-line" :id="'bottom-' + index + '-' + tabsIndex" v-if="isUseRecyle"></v>
                                    </block>
                                </v>
                            </s>
                            <v class="aw4" v-if="hasMore">正在加载中</v>
                            <v class="sold-out-goods-list" v-else-if="soldOutGoodsCnt > 0">
                                <block v-if="isSoldOutBlockExpended">
                                    <v class="axg" id="sold-out-observer"></v>
                                    <v class="l_" v-if="showSoldOutTopLine"></v>
                                    <v class="aw8 aw9" :style="'height: ' + soldoutFragHeight + 'px'" v-if="isUseRecyle && soldoutFragHeight"></v>
                                    <v id="sold-out-area" v-else>
                                        <dp
                                            isSoldOut
                                            @onShowDetail="handleShowDetailById"
                                            @remindCaptain="fs"
                                            :canPartHelpSell="canPartHelpSell"
                                            :collectionActivityNo="collectionActivityNo"
                                            :goodsMap="soldOutGoodsMap"
                                            :goodsRemindedMap="goodsRemindedMap"
                                            :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                            :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                            :isHelpSellAct="isHelpSellAct"
                                            :isHelpSellActivity="isHelpSellActivity"
                                            :isShareHelpSellActivity="isShareHelpSellActivity"
                                            :list="soldOutGoodsList"
                                            :serverTime="serverTime"
                                            :showGoodsStockType="showGoodsStockType"
                                            :status="status"
                                            :watermark="watermark"
                                        ></dp>
                                    </v>
                                    <v @tap.native="toggleSoldOutBlock" class="aw5" v-if="goodsCnt">
                                        收起全部
                                        <v class="aw7"></v>
                                    </v>
                                </block>
                                <block v-else>
                                    <v class="l_" v-if="goodsCnt > soldOutGoodsCnt"></v>
                                    <v @tap.native="toggleSoldOutBlock" class="aw5">
                                        有{{ soldOutGoodsCnt }}款商品被抢光，点击查看
                                        <v class="aw6"></v>
                                    </v>
                                </block>
                            </v>
                        </scroll-view>
                        <v class="aw_" v-if="status === ActivityStatus.STOPPED">
                            <v @tap.native="goToMyOrderListOfActivity" class="btn axb">我的订单</v>
                            <v class="btn axa">团购已结束</v>
                        </v>
                        <v class="aw_" v-else-if="status === ActivityStatus.DELETE">
                            <v @tap.native="goToMyOrderListOfActivity" class="btn axb">我的订单</v>
                            <v class="btn axa">团购已删除</v>
                        </v>
                        <v class="axc" v-else-if="status === ActivityStatus.PREVIEW">
                            <v class="axd">活动尚未发布</v>
                        </v>
                        <v class="__shopping-bar" v-else>
                            <dr
                                showShopCartEntry
                                @goActivityOwnerHome="sN"
                                @goToMyOrderListOfActivity="goToMyOrderListOfActivity"
                                @handleActivityStart="handleActivityStart"
                                @handleSubmit="handleSubmit"
                                @subscribeActivityStart="subscribeActivityStart"
                                @toggleShoppingCart="toggleShoppingCart"
                                countTagExternalCalss="awj"
                                :couponPrice="couponPrice"
                                :currentPrice="currentPrice"
                                :endTime="endTime"
                                :isSubscribed="isSubscribed"
                                :lessThan3Minutes="lessThan3Minutes"
                                :minPrice="minPrice"
                                :needsCheckMinPrice="needsCheckMinPrice && fromType !== FROM_TYPE.orderAddGoods"
                                :orderPrice="orderPrice"
                                :organizer="organizer"
                                :payPrice="payPrice"
                                :serverTime="serverTime"
                                shopCartExternalClass="awi"
                                :shopCartBarEmptyText="shopCartBarEmptyText"
                                :showCaptainEntry="fromType !== FROM_TYPE.orderAddGoods"
                                :showOrderEntry="fromType !== FROM_TYPE.orderAddGoods"
                                :startTime="startTime"
                                :status="status"
                                :submitButtonText="fromType !== FROM_TYPE.orderAddGoods ? '跟团购买' : '完成追加'"
                                :subscribedNum="subscribedNum"
                                :totalCount="totalCount"
                            ></dr>
                        </v>
                        <v :class="'aw0 ' + (shoppingCartVisible ? 'h4' : '')" v-if="!inPage">
                            <v class="av2" slot="body">
                                <v class="fo">
                                    <v class="t">已选{{ totalCount }}件商品</v>
                                    <v @tap.native="toggleShoppingCart" class="l5">
                                        <v class="g0"></v>
                                    </v>
                                </v>
                                <v class="aw2">
                                    <scroll-view scrollY class="arz">
                                        <v class="abd" v-if="totalCount > 0">
                                            <v class="awk" v-for="(item, index) in selectedList" :key="index">
                                                <du
                                                    @countChange="handleCountBlur"
                                                    @decrease="handleCountDecrease"
                                                    @increase="handleCountIncrease"
                                                    @onShowDetail="handleShowDetailById"
                                                    :goodsInfo="selectedGoodInfoMap[item]"
                                                    :selectSkuInfo="selectSkuMap[item]"
                                                    :skuId="item"
                                                    :skuInfo="selectedListSkuMap[item]"
                                                ></du>
                                            </v>
                                        </v>
                                        <bw hintText="购物车还是空的~" type="shoppingCard" v-else></bw>
                                    </scroll-view>
                                </v>
                                <t></t>
                            </v>
                        </v>
                    </block>
                </v>
            </block>
            <p useCustomClose @close="close" :customIndex="activityDetailLevel" :show="show" v-else>
                <!-- parse <template is="activity" :data="{FROM_TYPE:FROM_TYPE,fromType:fromType,topHeightRpx:topHeightRpx,inPage:inPage,activityInfoLoadError:activityInfoLoadError,goodsLoadError:goodsLoadError,beShield:beShield,status:status,ActivityStatus:ActivityStatus,organizer:organizer,title:title,isFromVideoSwiper:isFromVideoSwiper,redPacketInfo:redPacketInfo,validFirstCoupon:validFirstCoupon,mallCouponVO:mallCouponVO,mallCouponEventInfo:mallCouponEventInfo,discountInfoList:discountInfoList,hasDoubleElevenActivity:hasDoubleElevenActivity,tracking:tracking,showTabs:showTabs,tabs:tabs,tabsMap:tabsMap,selectTabKey:selectTabKey,scrollIntoView:scrollIntoView,scrollTop:scrollTop,targetGoodsId:targetGoodsId,topGoodsInfo:topGoodsInfo,tabsIndexGoodsMap:tabsIndexGoodsMap,isHelpSellAct:isHelpSellAct,canPartHelpSell:canPartHelpSell,activityType:activityType,ACTIVITY_TYPE:ACTIVITY_TYPE,goodsSubscribeNumMap:goodsSubscribeNumMap,isShareHelpSellActivity:isShareHelpSellActivity,collectionActivityNo:collectionActivityNo,serverTime:serverTime,watermark:watermark,showGoodsStockType:showGoodsStockType,goodsRemindedMap:goodsRemindedMap,hasMore:hasMore,tabsLoadIndex:tabsLoadIndex,isUseRecyle:isUseRecyle,frageHeightMap:frageHeightMap,soldOutGoodsCnt:soldOutGoodsCnt,isSoldOutBlockExpended:isSoldOutBlockExpended,showSoldOutTopLine:showSoldOutTopLine,soldoutFragHeight:soldoutFragHeight,soldOutGoodsList:soldOutGoodsList,soldOutGoodsMap:soldOutGoodsMap,isHelpSellActivity:isHelpSellActivity,goodsCnt:goodsCnt,totalCount:totalCount,currentPrice:currentPrice,minPrice:minPrice,couponPrice:couponPrice,payPrice:payPrice,orderPrice:orderPrice,needsCheckMinPrice:needsCheckMinPrice,endTime:endTime,startTime:startTime,lessThan3Minutes:lessThan3Minutes,isSubscribed:isSubscribed,subscribedNum:subscribedNum,shopCartBarEmptyText:shopCartBarEmptyText,shoppingCartVisible:shoppingCartVisible,selectedList:selectedList,selectedListSkuMap:selectedListSkuMap,selectSkuMap:selectSkuMap,selectedGoodInfoMap:selectedGoodInfoMap}"></template> -->
                <block name="activity" v-if="false">
                    <v class="eh" slot="body">
                        <v :style="'height: ' + topHeightRpx + 'rpx;flex-shrink: 0'" v-if="inPage"></v>
                        <v class="tt" v-if="activityInfoLoadError || goodsLoadError">
                            <bw hintText="加载失败，请刷新" type="network">
                                <v @tap.native="handleReloadPage" class="aqf">刷新</v>
                            </bw>
                        </v>
                        <v class="tt" v-else-if="beShield">
                            <bw hintText="您当前非该团长的社群团员" type="default">
                                <v @tap.native="sU" class="axe">查看更多团购</v>
                            </bw>
                        </v>
                        <v class="tt" v-else-if="status === ActivityStatus.DELETE">
                            <bw content="查看Ta的更多团购" title="该团购已被团长删除" type="default">
                                <v @tap.native="sV" class="axf">点击查看</v>
                            </bw>
                        </v>
                        <block v-else>
                            <v class="fo" v-if="!inPage">
                                <v class="dy">
                                    <v @tap.native="sN" class="awl">
                                        <v class="ur">
                                            <a :src="organizer.avatar" vClass="h"></a>
                                        </v>
                                        <v class="ek">{{ '个人主页' }}</v>
                                    </v>
                                    <v @tap.native="sL" class="awm">
                                        <v class="view-text">查看团购详情</v>
                                        <v class="ev"></v>
                                    </v>
                                </v>
                                <block v-if="isFromVideoSwiper">
                                    <v
                                        class="awr"
                                        v-if="
                                            redPacketInfo.totalNum ||
                                            validFirstCoupon ||
                                            (mallCouponVO && mallCouponVO.duration) ||
                                            (!(validFirstCoupon || (mallCouponVO && mallCouponVO.duration)) && mallCouponEventInfo && mallCouponEventInfo.couponAmountDesc) ||
                                            discountInfoList.length
                                        "
                                    >
                                        <v class="jn desc-line-tag" v-if="discountInfoList.length || redPacketInfo || validFirstCoupon || (mallCouponVO && mallCouponVO.duration)">
                                            <v class="j0">
                                                <block v-if="redPacketInfo">
                                                    <v
                                                        @tap.native="openSuperiseRedpacket"
                                                        :class="'de ' + (redPacketInfo.hasValidCoupon ? 'awy' : 'awu')"
                                                        v-if="redPacketInfo.totalNum"
                                                    >
                                                        <block v-if="redPacketInfo.hasValidCoupon || redPacketInfo.canReceiveCoupon">
                                                            <v :class="'akd ah- ' + (hasDoubleElevenActivity ? 'aww' : '')" v-if="redPacketInfo.totalNum">
                                                                {{ hasDoubleElevenActivity ? '12.12' : '' }}惊喜红包{{ redPacketInfo.sendNum }}/{{ redPacketInfo.totalNum }}
                                                            </v>
                                                            <v :class="'akd awt ' + (hasDoubleElevenActivity ? 'awx' : '')">
                                                                <e useNew :log="tracking.SUPRISE_PACKET">{{ redPacketInfo.canReceiveCoupon ? '领取' : '已领' }}</e>
                                                            </v>
                                                        </block>
                                                        <block v-else>
                                                            <v class="akd ah- awv" v-if="redPacketInfo.totalNum">
                                                                惊喜红包{{ redPacketInfo.sendNum }}/{{ redPacketInfo.totalNum }}
                                                            </v>
                                                        </block>
                                                    </v>
                                                </block>
                                                <v
                                                    @tap.native="openFirstRedpacket"
                                                    :class="'de aws ' + (validFirstCoupon ? 'awy' : '')"
                                                    v-if="validFirstCoupon || (mallCouponVO && mallCouponVO.duration)"
                                                >
                                                    <v class="akd ah-">新人立减{{ mallCouponVO.couponAmountDesc || 0 }}元</v>
                                                    <v class="akd awt">
                                                        <e useNew :log="tracking.FIRST_COUPON">{{ validFirstCoupon ? '已领' : '领取' }}</e>
                                                    </v>
                                                </v>
                                                <v class="dd ab8" v-else-if="mallCouponEventInfo && mallCouponEventInfo.couponAmountDesc">
                                                    新人立减{{ mallCouponEventInfo.couponAmountDesc }}元
                                                </v>
                                                <block v-if="discountInfoList.length">
                                                    <v class="dd" v-for="(item, index) in discountInfoList" :key="index">{{ item.discountDesc }}</v>
                                                </block>
                                            </v>
                                        </v>
                                    </v>
                                </block>
                            </v>
                            <v class="w_" v-if="showTabs">
                                <do
                                    @onTabSelect="handleTabSelect"
                                    height="80"
                                    :selectTabKey="selectTabKey"
                                    tabItemContainer="av8"
                                    :tabs="tabs"
                                    tabsClass="av7"
                                    :tabsMap="tabsMap"
                                ></do>
                            </v>
                            <scroll-view
                                enhanced
                                scrollY
                                :class="'ux ' + (showTabs ? 'awn' : '')"
                                id="scroll-view-container"
                                :scrollIntoView="scrollIntoView"
                                :scrollTop="scrollTop"
                            >
                                <dp
                                    @activityLessThanThreeMin="fv"
                                    @changeSpikeSubscribe="adH"
                                    @immeditateBuy="sS"
                                    @onAssistGoing="j3"
                                    @onAssistStart="jE"
                                    @onCountChange="handleCountBlur"
                                    @onDecrease="handleCountDecrease"
                                    @onIncrease="handleCountIncrease"
                                    @onRedeemReward="jD"
                                    @onShowDetail="handleShowDetailById"
                                    @remindCaptain="fs"
                                    @spikeActivityStart="ft"
                                    @spikeActivityStop="fu"
                                    :canPartHelpSell="canPartHelpSell"
                                    :collectionActivityNo="collectionActivityNo"
                                    :curPlayGoodsId="targetGoodsId"
                                    :goodsMap="topGoodsInfo.isSoldout ? topGoodsInfo.goodsMap : tabsIndexGoodsMap[topGoodsInfo.tabKey][topGoodsInfo.tabsIndex]"
                                    :goodsRemindedMap="goodsRemindedMap"
                                    :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                    :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                    :isHelpSellAct="isHelpSellAct"
                                    :isShareHelpSellActivity="isShareHelpSellActivity"
                                    :isSoldOut="topGoodsInfo.isSoldout"
                                    :list="topGoodsInfo.list"
                                    :serverTime="serverTime"
                                    :showGoodsStockType="showGoodsStockType"
                                    :status="status"
                                    :watermark="watermark"
                                    v-if="targetGoodsId"
                                ></dp>
                                <s @loadMore="loadMoreCacheList" :hasMore="hasMore" noMoreText="" :rootMargin="900">
                                    <v
                                        class="eji"
                                        :id="'cate-' + index"
                                        v-if="tabsMap[tabItem].visibleCount > 0 && tabsIndexGoodsMap[tabItem][0][tabsMap[tabItem].list[0][0]].index <= tabsLoadIndex"
                                        v-for="(tabItem, index) in tabs"
                                        :key="index"
                                    >
                                        <v
                                            :class="'cate-name ' + (tabsMap[tabItem].showTopLine ? 'awo' : '')"
                                            :id="'category-' + index"
                                            v-if="showTabs && tabsMap[tabItem].visibleCount > 0"
                                        >
                                            <v>{{ tabsMap[tabItem].categoryName }}</v>
                                            <ds @onAttached="onCateDetectorAttached" :tabsIndex="index"></ds>
                                        </v>

                                        <block
                                            v-if="list.length > 0 && tabsIndexGoodsMap[tabItem][tabsIndex][list[0]].index <= tabsLoadIndex"
                                            v-for="(list, tabsIndex) in tabsMap[tabItem].list"
                                            :key="tabsIndex"
                                        >
                                            <block v-if="isUseRecyle">
                                                <v class="observer-line" :id="'top-' + index + '-' + tabsIndex"></v>
                                                <ds @onAttached="sE" :tabKey="tabItem" :tabsIndex="tabsIndex"></ds>
                                            </block>

                                            <v
                                                class="aw8 aw9"
                                                :style="'height: ' + frageHeightMap[index][tabsIndex] + 'px'"
                                                v-if="isUseRecyle && frageHeightMap[index][tabsIndex]"
                                            ></v>

                                            <v :id="'frag-' + index + '-' + tabsIndex" v-else>
                                                <dp
                                                    @activityLessThanThreeMin="fv"
                                                    @changeSpikeSubscribe="adH"
                                                    @immeditateBuy="sS"
                                                    @onAssistGoing="j3"
                                                    @onAssistStart="jE"
                                                    @onCountChange="handleCountBlur"
                                                    @onDecrease="handleCountDecrease"
                                                    @onIncrease="handleCountIncrease"
                                                    @onRedeemReward="jD"
                                                    @onShowDetail="handleShowDetailById"
                                                    @spikeActivityStart="ft"
                                                    @spikeActivityStop="fu"
                                                    :canPartHelpSell="canPartHelpSell"
                                                    :collectionActivityNo="collectionActivityNo"
                                                    :goodsMap="tabsIndexGoodsMap[tabItem][tabsIndex]"
                                                    :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                                    :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                                    :isHelpSellAct="isHelpSellAct"
                                                    :isShareHelpSellActivity="isShareHelpSellActivity"
                                                    :list="list"
                                                    :serverTime="serverTime"
                                                    :showGoodsStockType="showGoodsStockType"
                                                    :status="status"
                                                    :watermark="watermark"
                                                ></dp>
                                            </v>

                                            <v class="observer-line" :id="'bottom-' + index + '-' + tabsIndex" v-if="isUseRecyle"></v>
                                        </block>
                                    </v>
                                </s>
                                <v class="aw4" v-if="hasMore">正在加载中</v>
                                <v class="sold-out-goods-list" v-else-if="soldOutGoodsCnt > 0">
                                    <block v-if="isSoldOutBlockExpended">
                                        <v class="axg" id="sold-out-observer"></v>
                                        <v class="l_" v-if="showSoldOutTopLine"></v>
                                        <v class="aw8 aw9" :style="'height: ' + soldoutFragHeight + 'px'" v-if="isUseRecyle && soldoutFragHeight"></v>
                                        <v id="sold-out-area" v-else>
                                            <dp
                                                isSoldOut
                                                @onShowDetail="handleShowDetailById"
                                                @remindCaptain="fs"
                                                :canPartHelpSell="canPartHelpSell"
                                                :collectionActivityNo="collectionActivityNo"
                                                :goodsMap="soldOutGoodsMap"
                                                :goodsRemindedMap="goodsRemindedMap"
                                                :goodsSubscribeNumMap="goodsSubscribeNumMap"
                                                :isDistributionHelper="activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                                :isHelpSellAct="isHelpSellAct"
                                                :isHelpSellActivity="isHelpSellActivity"
                                                :isShareHelpSellActivity="isShareHelpSellActivity"
                                                :list="soldOutGoodsList"
                                                :serverTime="serverTime"
                                                :showGoodsStockType="showGoodsStockType"
                                                :status="status"
                                                :watermark="watermark"
                                            ></dp>
                                        </v>
                                        <v @tap.native="toggleSoldOutBlock" class="aw5" v-if="goodsCnt">
                                            收起全部
                                            <v class="aw7"></v>
                                        </v>
                                    </block>
                                    <block v-else>
                                        <v class="l_" v-if="goodsCnt > soldOutGoodsCnt"></v>
                                        <v @tap.native="toggleSoldOutBlock" class="aw5">
                                            有{{ soldOutGoodsCnt }}款商品被抢光，点击查看
                                            <v class="aw6"></v>
                                        </v>
                                    </block>
                                </v>
                            </scroll-view>
                            <v class="aw_" v-if="status === ActivityStatus.STOPPED">
                                <v @tap.native="goToMyOrderListOfActivity" class="btn axb">我的订单</v>
                                <v class="btn axa">团购已结束</v>
                            </v>
                            <v class="aw_" v-else-if="status === ActivityStatus.DELETE">
                                <v @tap.native="goToMyOrderListOfActivity" class="btn axb">我的订单</v>
                                <v class="btn axa">团购已删除</v>
                            </v>
                            <v class="axc" v-else-if="status === ActivityStatus.PREVIEW">
                                <v class="axd">活动尚未发布</v>
                            </v>
                            <v class="__shopping-bar" v-else>
                                <dr
                                    showShopCartEntry
                                    @goActivityOwnerHome="sN"
                                    @goToMyOrderListOfActivity="goToMyOrderListOfActivity"
                                    @handleActivityStart="handleActivityStart"
                                    @handleSubmit="handleSubmit"
                                    @subscribeActivityStart="subscribeActivityStart"
                                    @toggleShoppingCart="toggleShoppingCart"
                                    countTagExternalCalss="awj"
                                    :couponPrice="couponPrice"
                                    :currentPrice="currentPrice"
                                    :endTime="endTime"
                                    :isSubscribed="isSubscribed"
                                    :lessThan3Minutes="lessThan3Minutes"
                                    :minPrice="minPrice"
                                    :needsCheckMinPrice="needsCheckMinPrice && fromType !== FROM_TYPE.orderAddGoods"
                                    :orderPrice="orderPrice"
                                    :organizer="organizer"
                                    :payPrice="payPrice"
                                    :serverTime="serverTime"
                                    shopCartExternalClass="awi"
                                    :shopCartBarEmptyText="shopCartBarEmptyText"
                                    :showCaptainEntry="fromType !== FROM_TYPE.orderAddGoods"
                                    :showOrderEntry="fromType !== FROM_TYPE.orderAddGoods"
                                    :startTime="startTime"
                                    :status="status"
                                    :submitButtonText="fromType !== FROM_TYPE.orderAddGoods ? '跟团购买' : '完成追加'"
                                    :subscribedNum="subscribedNum"
                                    :totalCount="totalCount"
                                ></dr>
                            </v>
                            <v :class="'aw0 ' + (shoppingCartVisible ? 'h4' : '')" v-if="!inPage">
                                <v class="av2" slot="body">
                                    <v class="fo">
                                        <v class="t">已选{{ totalCount }}件商品</v>
                                        <v @tap.native="toggleShoppingCart" class="l5">
                                            <v class="g0"></v>
                                        </v>
                                    </v>
                                    <v class="aw2">
                                        <scroll-view scrollY class="arz">
                                            <v class="abd" v-if="totalCount > 0">
                                                <v class="awk" v-for="(item, index) in selectedList" :key="index">
                                                    <du
                                                        @countChange="handleCountBlur"
                                                        @decrease="handleCountDecrease"
                                                        @increase="handleCountIncrease"
                                                        @onShowDetail="handleShowDetailById"
                                                        :goodsInfo="selectedGoodInfoMap[item]"
                                                        :selectSkuInfo="selectSkuMap[item]"
                                                        :skuId="item"
                                                        :skuInfo="selectedListSkuMap[item]"
                                                    ></du>
                                                </v>
                                            </v>
                                            <bw hintText="购物车还是空的~" type="shoppingCard" v-else></bw>
                                        </scroll-view>
                                    </v>
                                    <t></t>
                                </v>
                            </v>
                        </block>
                    </v>
                </block>
            </p>
            <p @close="toggleShoppingCart" :customIndex="customIndex" :maskBgColor="inPage ? 'rgba(0, 0, 0, .5)' : 'transparent'" :show="shoppingCartVisible" v-if="inPage">
                <v class="aw0 aw1" slot="body">
                    <v class="av2">
                        <v class="fo">
                            <v class="t">已选{{ totalCount }}件商品</v>
                            <v @tap.native="toggleShoppingCart" class="l5">
                                <v class="g0"></v>
                            </v>
                        </v>
                        <v class="aw2">
                            <scroll-view scrollY class="arz">
                                <v class="abd" v-if="totalCount > 0">
                                    <v class="awk" v-for="(item, index) in selectedList" :key="index">
                                        <du
                                            @countChange="handleCountBlur"
                                            @decrease="handleCountDecrease"
                                            @increase="handleCountIncrease"
                                            @onShowDetail="handleShowDetailById"
                                            :goodsInfo="selectedGoodInfoMap[item]"
                                            :selectSkuInfo="selectSkuMap[item]"
                                            :skuId="item"
                                            :skuInfo="selectedListSkuMap[item]"
                                        ></du>
                                    </v>
                                </v>
                                <bw hintText="购物车还是空的~" type="shoppingCard" v-else></bw>
                            </scroll-view>
                        </v>
                        <t></t>
                    </v>
                </v>
            </p>
            <dq
                isActivityC
                inActivity
                groupBuyCanUse
                enableAssist
                @close="closeSkuSelector($event, { tagId: 'sku-selector' })"
                @handleCheckBuyGroup="handleCheckBuyGroup($event, { tagId: 'sku-selector' })"
                @onAssistConfirm="jE($event, { tagId: 'sku-selector' })"
                @onSelectSku="handleSelectSku($event, { tagId: 'sku-selector' })"
                @remindCaptain="fs($event, { tagId: 'sku-selector' })"
                class="ayc"
                :collectionActivityNo="collectionActivityNo"
                :currentPrice="currentPrice"
                :goodsInfo="selectGoodsInfo"
                :goodsRemindedMap="goodsRemindedMap"
                :groupVideoDownloadMod="organizer.groupVideoDownloadMod"
                id="sku-selector"
                :minPrice="minPrice"
                :needsCheckMinPrice="needsCheckMinPrice"
                :orderGroupSn="orderGroupSn"
                :selectSkuMap="selectSkuMap"
                :selectedList="selectedList"
                :selectedSkuId="selectGoodsInfo.selectedSkuId"
                :show="showDetail"
                :singleGroupBuyShareData="groupBuyShareData[selectGoodsInfo.goodsId]"
                :skuMap="skuSelectMap"
                :skuTrackingInfo="skuTrackingInfo"
                :status="status"
                :totalCount="totalCount"
                :watermark="watermark"
            ></dq>
            <dv @close="hideSubscribeGuide" @subscribe="subscribeMessage" v-if="subscribeGuideVisible"></dv>
            <dt :pointA="pointA" :pointC="pointC"></dt>
            <dw
                @close="sw"
                @receive="sx"
                :captainData="organizer"
                :doubleEleActivitiesRedPacket="$gray.doubleEleActivitiesRedPacket"
                :redPacketInfo="redPacketType === RED_PACKET_TYPE.superise ? superiseRedPacketInfo : subscribeRedPacketInfo"
                :redPacketType="redPacketType"
                :showActivitySkin="redPacketSkin[201]"
                v-if="showRedPacketPop && !canReceiveFirstCoupon"
            ></dw>
            <ao
                inActivity
                @close="sz"
                @receiveSuccess="sz"
                @success="sy"
                :globalDiscountInfo="globalDiscountInfo"
                :isGlobalDiscount="globalFirstCouponPop"
                :mallCouponEventInfo="mallCouponEventInfo"
                :mallCouponVO="mallCouponVO"
                :organizer="organizer"
                v-if="canReceiveFirstCoupon"
            ></ao>
            <dx
                @close="sv"
                @usePacket="sv"
                :doubleEleActivitiesRedPacket="$gray.doubleEleActivitiesRedPacket"
                :isHelpSell="activityType === allActivityType.DISTRIBUTION_HELPER"
                :maxAmount="couponAmount"
                :redPacketInfo="couponInfoV2"
                :redPacketType="redPacketType"
                :superiseRedPacketInfo="superiseRedPacketInfo"
                :userName="organizer.userName"
                v-if="showOpenPacket"
            ></dx>
        </v>
    </view>
</template>

<script>
import __wtu_imp_p from '../../e/b7/c';
import dr from './ee';
import __wtu_imp_t from '../../e/b4/a/a';
import dp from './c1';
import __wtu_imp_s from '../../e/b4/h/b';
import ds from './cg';
import dt from '../../activityAsy/a/e';
import dq from './ej';
import du from './mg';
import bw from '../../e/b4/f/c';
import dv from './em';
import __wtu_imp_e from '../../e/b1/b';
import dw from '../../activityAsy/a/u';
import ao from '../../mainAsy/a/bv';
import dx from '../../activityAsy/a/m';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/a');
var e = require('../../@babel/runtime/w');
var o = require('../../c');
var i = require('./jh.js');
var s = require('./j1.js');
var a = require('./i7.js');
var r = require('./f0.js');
var n = require('./k6.js');
var c = require('./lj.js');
var u = require('./t.js');
var d = require('./z.js');
require('../../n/bh/a');
var l = require('./jr.js');
var p = require('./b.js');
var h = require('./b4.js');
var g = require('./y.js');
var f = require('./ax.js');
var v = require('./a2.js');
var S = require('./fq.js');
var y = require('./ld.js');
var I = {
    url: '/api/ktt_group/mall_coupon/coupon/send',
    $c: true
};
function k(t) {
    if (void 0 === t) {
        t = {};
    }
    return (0, o.b)(
        e(
            e(
                {
                    url: '/api/ktt_group/platform_subsidy/v2/group_coupon/send'
                },
                t
            ),
            {},
            {
                $c: true
            }
        )
    );
}
var _ = (0, o.b$)({
    d: {},
    m: {
        fq: (0, o._)(function (t) {
            var that = this;
            if (t) {
                return (0, o.G)(
                    (0, o.o)(function () {
                        return (0, o.f)(
                            that.$baseRequest(
                                e(
                                    e({}, l.q),
                                    {},
                                    {
                                        data: {
                                            platform: 'xcx',
                                            collection_activity_no: t,
                                            query_goods_replenish_remind: 1
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                var { result: e } = t;
                                var { goodsRemindedCountMap: o, remindedGoodsIdSet: s } = e || {};
                                that.fr(o, s);
                            }
                        );
                    }, o.q)
                );
            }
        }),
        fr(t, e) {
            var o = Object.keys(t || {}).reduce(
                (o, i) => (
                    (o[i] = {
                        count: t[i] || 0,
                        isReminded: e.includes(+i)
                    }),
                    o
                ),
                {}
            );
            this.setData({
                goodsRemindedMap: o
            });
        },
        fs(e) {
            var { goodsId: i } = (0, o.g)(e);
            var { collectionActivityNo: s, goodsRemindedMap: a } = this;
            var { count: r = 0 } = a[i] || {};
            if (i && s) {
                this.$baseRequest({
                    url: '/api/ktt_group/activity_goods/remind_goods_replenish',
                    $c: true,
                    data: {
                        goods_id: i,
                        activity_no: s
                    }
                })
                    .then((e) => {
                        var { hadReminded: s } = e.result || {};
                        if (s) {
                            (0, o.h)({
                                title: '已提醒团长补货'
                            });
                            this.setData(t(t({}, 'goodsRemindedMap.' + i + '.count', r + 1), 'goodsRemindedMap.' + i + '.isReminded', true));
                        }
                    })
                    .catch((t) => {
                        this.$error({
                            e: t,
                            msg: 'reminder error'
                        });
                        (0, o.h)({
                            title: '请稍后再试'
                        });
                    });
            }
        }
    }
});
var m = {
    refreshSecKillNum() {
        var { collectionActivityNo: t, isB: e } = this;
        var i = e ? 0 : 1;
        if (t) {
            var { hasSpikeGoods: s } = (this.goodsList || []).concat(this.soldOutGoodsList || []).reduce(
                (t, e) => {
                    if (!t.hasSpikeGoods) {
                        var { goodsActivityType: o } = this.goodsMap[e] || this.soldOutGoodsMap[e] || {};
                        if (1 === o) {
                            t.hasSpikeGoods = true;
                        }
                    }
                    return t;
                },
                {
                    hasSpikeGoods: false
                }
            );
            if (s) {
                this.$baseRequest({
                    url: '/api/ktt_group/group_query/spike/query_subscribe_num',
                    $e: true,
                    $s: true,
                    $c: true,
                    data: {
                        fromEnd: i,
                        activityNo: t
                    }
                })
                    .then((t) => {
                        if (t && t.result) {
                            var e = (t.result && t.result.goodsSubscribeNumMap) || {};
                            this.setData({
                                goodsSubscribeNumMap: e
                            });
                        }
                    })
                    .catch(o.e);
            }
        }
    },
    ft(e) {
        var { goodsId: o } = e.detail;
        var i = this.goodsMap[o] || {};
        var { tabKey: s, tabsIndex: a } = i;
        i.noStartGoodsSpike = false;
        i.goodsSpikeGoing = true;
        i.lessThan3MinutesSpike = false;
        if (s && a >= 0 && o) {
            this.setData(
                t(
                    t(t({}, 'tabsIndexGoodsMap.' + s + '[' + a + '].' + o + '.noStartGoodsSpike', false), 'tabsIndexGoodsMap.' + s + '[' + a + '].' + o + '.goodsSpikeGoing', true),
                    'tabsIndexGoodsMap.' + s + '[' + a + '].' + o + '.lessThan3MinutesSpike',
                    false
                )
            );
        }
    },
    fu(e) {
        var { goodsId: o } = e.detail;
        var i = this.goodsMap[o] || {};
        var { tabKey: s, tabsIndex: a } = i;
        i.hadEndGoodsSpike = true;
        i.goodsSpikeGoing = false;
        if (s && a >= 0 && o) {
            this.setData(
                t(t({}, 'tabsIndexGoodsMap.' + s + '[' + a + '].' + o + '.hadEndGoodsSpike', true), 'tabsIndexGoodsMap.' + s + '[' + a + '].' + o + '.goodsSpikeGoing', false)
            );
        }
    },
    fv(e) {
        var { goodsId: o } = e.detail;
        var i = this.goodsMap[o] || {};
        var { tabKey: s, tabsIndex: a } = i;
        i.lessThan3MinutesSpike = true;
        if (s && a >= 0 && o) {
            this.setData(t({}, 'tabsIndexGoodsMap.' + s + '[' + a + '].' + o + '.lessThan3MinutesSpike', true));
        }
    }
};
var C = (0, o.b$)({
    d: {},
    m: m
});
var M = (0, o.b$)({
    d: {},
    m: {
        querySkus() {
            var { selectedList: t, selectedSoldOutList: e } = this;
            return t
                .concat(e)
                .map((t) => this.formatSubmitSku(t))
                .filter((t) => t.goodsNum);
        },
        formatSubmitSku(t, e) {
            var { selectSkuMap: o } = this;
            var { skuMap: i, goodsMap: s } = this;
            var { goodsId: a, priceYuan: r, selectSkuName: n, price: c } = i[t] || {};
            s[a] ||
                this.$error({
                    e: 'formatSubmitSku未读取到goodsName',
                    data: {
                        selectSkuMap: o,
                        skuMap: i,
                        targetCount: e,
                        skuId: t,
                        goodsMap: s
                    },
                    msg: 'undefined is not an object'
                });
            var { goodsName: u, giveawayEditable: d } = s[a] || {};
            var { count: l = 0 } = o[t] || {};
            return {
                skuId: t,
                goodsId: a,
                goodsNum: e || l || 0,
                goodsName: u,
                fmtPrice: r,
                goodsSpecification: n,
                price: c,
                hasGift: !!d
            };
        },
        _fw(t, e) {
            var o = this.goodsMap[t];
            var { tabsIndexGoodsMap: i } = this;
            var { tabKey: s, tabsIndex: a } = o;
            s in i || (i[s] = []);
            a in i[s] || (i[s][a] = {});
            i[s][a][t] = o;
            if (e) {
                e['tabsIndexGoodsMap.' + s + '[' + a + ']'] = i[s][a];
            }
        },
        fx(t, e) {
            for (var { tabsLoadIndex: o } = this, i = void 0 !== e ? e : o, s = {}, a = 0; a < t; a++) {
                var r = i + a;
                if (r >= this.goodsList.length) {
                    break;
                }
                this._fw(this.goodsList[r], s);
            }
            return s;
        },
        getSelectSkuMap(t) {
            var { skuMap: o } = this;
            this.queryActivityShopCart(t)
                .then((t) => {
                    var { tabsIndexGoodsMap: i } = this;
                    this.setData(
                        e(
                            {
                                selectSkuMapCache: t
                            },
                            this.fn({
                                skuMap: o,
                                tabsIndexGoodsMap: i,
                                selectSkuMapCache: t
                            })
                        ),
                        () => {
                            if (this.selectedList.length && this.getActivityOrderDicount) {
                                this.getActivityOrderDicount();
                            }
                        }
                    );
                })
                .catch((t) => {
                    this.$error({
                        e: t,
                        msg: 'getSelectSkuMap fail'
                    });
                });
        },
        fn(t) {
            var { skuMap: i, tabsIndexGoodsMap: s, selectSkuMapCache: a } = t;
            var { selectSkuMap: r, goodsLimitBuyNum: n } = this;
            var u = e(e({}, a || this.selectSkuMapCache), r);
            var d = {};
            var l = {};
            var p = {};
            var h = [];
            var g = 0;
            var f = 0;
            var v = e({}, s);
            Object.values(v).forEach((t) => {
                t.forEach((t) => {
                    Object.values(t).forEach((t) => {
                        t.count = 0;
                    });
                });
            });
            Object.values(this.goodsMap).forEach((t) => {
                t.count = 0;
            });
            Object.keys(u).map((t) => {
                if (i[t] && u[t].count) {
                    var { price: o, goodsId: s, tabKey: a, desensitizedQuantity: r } = i[t];
                    var v = this.goodsMap[s];
                    var S = (0, c.g)({
                        count: u[t].count,
                        goodsInfo: v,
                        selectedList: h,
                        skuInfo: e(
                            e({}, i[t]),
                            {},
                            {
                                quantity: r
                            }
                        ),
                        selectSkuMap: u,
                        customLimitBuyNum: n
                    });
                    if (S && a) {
                        var y = parseInt(t, 10);
                        var I = (v.count || 0) + S;
                        var k = i[y].selectSkuName;
                        d[t] = e(
                            e({}, u[t]),
                            {},
                            {
                                count: S
                            }
                        );
                        h.push(y);
                        g += S;
                        f += o * S;
                        this.goodsMap[s].count = I;
                        this.goodsMap[s].selectSkuName = k;
                        l[t] = i[t];
                        p[t] = v;
                    }
                }
            });
            return {
                selectedList: h,
                totalCount: g,
                currentPrice: o.N.price(f, 100),
                selectSkuMap: d,
                selectedListSkuMap: l,
                selectedGoodInfoMap: p,
                tabsIndexGoodsMap: v
            };
        },
        initPayResultListener() {
            var that = this;
            o.J.cancel('checkoutDestroy');
            o.J.listen('checkoutDestroy', () => {
                this.initData();
            });
            o.J.cancel('payResult');
            o.J.listen('payResult', function (e) {
                var { collectionActivityNo: o } = void 0 === e ? {} : e;
                that.handlePaySuccess({
                    collectionActivityNo: o
                });
            });
        },
        handlePaySuccess(t) {
            var { collectionActivityNo: e } = t;
            try {
                this.clearActivityShopCart(e);
                this.fy();
                this.$infoByBatch({
                    msg: 'handlePaySuccess: 清空购物车',
                    data: {
                        collectionActivityNo: e
                    }
                });
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                this.$error({
                    e: e,
                    msg: 'handlePaySuccess hook fail'
                });
            }
        },
        fy() {
            this.setData({
                selectedList: [],
                totalCount: 0,
                currentPrice: 0,
                selectSkuMap: {},
                selectSkuMapCache: {}
            });
        },
        triggerCheckoutSkus(t) {
            this.initPayResultListener();
            o.J.trigger('acceptSkus', t);
        }
    }
});
var b = {
    SUBMIT: 7349257,
    SHOPPING_ICON: 7349231,
    ORDER_ICON: 7349230,
    SKU_AMOUNT_CHANGE: 7349228,
    SKU_CLOSE: 7349229,
    SKU_SUBMIT: 7349214,
    SHOPPING_CART_CHANGE: 7349262,
    SHOPPING_CART_DETAIL: 7349261,
    ACTIVITY_AMOUNT_CHANGE: 7349206,
    ACTIVITY_GOODS_DETAIL: 7349202,
    GO_2_ACTIVITY: 7349200,
    TAB_CLICK: 7349201,
    FIRST_ADD: 7349204,
    ACTIVITY_WINDOW: 7349199,
    BOTTOM_SUBMIT: 7349212,
    SKU_SELECTOR: 7349213,
    SUPRISE_PACKET: 8545420,
    FIRST_COUPON: 8545421,
    FULL_REDUCTION: 8545422,
    QUANTITY_DISCOUNT: 8545423
};
var T = /^\d+$/;
var { screenHeight: L } = (0, o.b4)();
var P = {
    orderAddGoods: 'orderAddGoods'
};
(0, o.p)({
    b: [u.b, d.s, g.q, M, p.a, h.s, _, C],
    p: {
        collectionActivityNo: [0, ''],
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.sZ();
                    if (this.afterShowRedPacketPop) {
                        this.s({
                            showRedPacketPop: true
                        });
                    }
                }
            }
        ],
        targetGoodsId: [1, 0],
        uniqueKey: [
            0,
            '',
            function (t, e) {
                if (t !== e) {
                    this.resetData();
                    this.initData();
                }
            }
        ],
        supportQuickCheckout: [2, false],
        isFromVideoSwiper: [2, false],
        inPage: [2, false],
        topHeightRpx: [1, 0],
        fromType: [0, '']
    },
    goodsMap: {},
    skuMap: {},
    soldOutGoodsList: [],
    soldOutGoodsMap: {},
    goodsList: [],
    loading: false,
    decreaseFromShoppingCart: false,
    observerHeight: 0,
    frageHeightMap: {},
    observerInstantceMap: {},
    shopCardTagPosition: null,
    soldoutFrag: {},
    afterShowRedPacketPop: false,
    lifetimes: {
        created() {
            this.goodsMap = {};
            this.skuMap = {};
            this.soldOutGoodsList = [];
            this.soldOutGoodsMap = {};
            this.goodsList = [];
            this.loading = false;
            this.observerHeight = 0;
            this.frageHeightMap = {};
            this.shopCardTagPosition = null;
            this.soldoutFrag = {
                isRecycle: false,
                height: 0
            };
            this.observerInstantceMap = {};
        }
    },
    d: {
        RED_PACKET_TYPE: o.W,
        allActivityType: o.cm,
        status: o.M.DOING,
        ActivityStatus: o.M,
        needsCheckMinPrice: false,
        endTime: 0,
        serverTime: 0,
        startTime: 0,
        isSubscribed: false,
        organizer: {},
        title: '',
        tabs: [],
        tabsMap: {},
        tabsLoadIndex: 0,
        tabsIndexGoodsMap: {},
        hasMore: true,
        watermark: {},
        selectTabKey: '',
        scrollIntoView: '',
        showTabs: false,
        scrollTop: 0,
        tracking: b,
        $gray: {
            limitBuyNum: c.L,
            quantityThreshold: 200,
            simpleActivityRecycleEnable: true
        },
        skuTrackingInfo: {
            count: b.SKU_AMOUNT_CHANGE,
            close: b.SKU_CLOSE,
            submit: b.SKU_SUBMIT
        },
        currentPrice: '0',
        totalCount: 0,
        selectedList: [],
        selectSkuMap: {},
        selectedListSkuMap: {},
        selectedGoodInfoMap: {},
        selectedSoldOutList: [],
        goodsLimitBuyNum: c.L,
        selectGoodsInfo: {},
        activityDetailLevel: {
            'z-index': 196
        },
        customIndex: {
            'z-index': 1
        },
        shoppingCartVisible: false,
        activityType: o.cm.NORMAL,
        minPrice: 0,
        minPriceType: null,
        canLeapToOrder: false,
        selectSkuMapCache: {},
        showSoldOutTopLine: false,
        soldOutGoodsCnt: 0,
        soldOutGoodsList: [],
        soldOutGoodsMap: {},
        goodsCnt: 0,
        isSoldOutBlockExpended: false,
        isHelpSellAct: false,
        canPartHelpSell: false,
        isShareHelpSellActivity: false,
        showGoodsStockType: S.S.LIMIT_20_SHOW,
        query: {},
        goodsRemindedMap: {},
        frageHeightMap: {},
        isUseRecyle: false,
        waitFlyToCart: false,
        cachePointData: {},
        beShield: false,
        activityInfoLoadError: false,
        goodsLoadError: false,
        soldoutFragHeight: 0,
        topGoodsInfo: {},
        aggregateInfoList: [],
        canReceiveSuperiseCoupon: false,
        validFirstCoupon: false,
        FROM_TYPE: P,
        subActivityType: 0,
        expressList: []
    },
    m: {
        resetData() {
            this.s({
                aggregationDialog: false,
                aggregationList: [],
                canReceiveFirstCoupon: false,
                canReceiveSuperiseCoupon: false,
                discountInfoList: [],
                globalFirstCouponPop: false,
                groupRedPacketNumInfo: {},
                mallCouponEventInfo: {},
                mallCouponVO: {},
                redPacketInfo: {},
                redPacketSkin: '',
                redPacketType: '',
                showRedPacketPop: false,
                superiseRedPacketInfo: {},
                validFirstCoupon: false
            });
        },
        initData: (0, o._)(function () {
            var that = this;
            that.initCurComponentData();
            var { collectionActivityNo: i, fromType: s } = that;
            if (i) {
                return (0, o.f)(Promise.all([that.loadActivityInfo(), that.sB()]), function () {
                    return (0, o.f)(
                        that.$setDataAsync(
                            e(
                                e(
                                    {
                                        tabsLoadIndex: n.L
                                    },
                                    that.fx(n.L, 0)
                                ),
                                {},
                                {
                                    hasMore: n.L < that.goodsList.length
                                }
                            )
                        ),
                        function () {
                            if (s !== P.orderAddGoods) {
                                that.getSelectSkuMap(i);
                            }
                            that.fq(i);
                            that.refreshSecKillNum();
                        }
                    );
                });
            }
        }),
        queryGroupSuperiseCoupon: (0, o._)(function () {
            var that = this;
            if (that.collectionActivityNo) {
                return (0, o.f)(
                    (function (t) {
                        if (void 0 === t) {
                            t = {};
                        }
                        return (0, o.b)(
                            e(
                                e(
                                    {
                                        url: '/api/ktt_group/platform_subsidy/v2/group_coupon/query'
                                    },
                                    t
                                ),
                                {},
                                {
                                    $e: true,
                                    $c: true
                                }
                            )
                        );
                    })({
                        data: {
                            collection_activity_no: that.collectionActivityNo
                        }
                    }).catch(() => ({})),
                    function (e) {
                        if (e && e.result) {
                            var i = e.result || {};
                            var { canReceiveCoupon: s, popUps: a, redPacketInfo: r, hasValidCoupon: n, groupRedPacketNumInfo: c } = i;
                            var u = s && a;
                            var { sendNum: d, totalNum: l } = c || {};
                            that.s({
                                canReceiveSuperiseCoupon: s,
                                popUps: a,
                                superiseRedPacketInfo: r,
                                showRedPacketPop: u,
                                redPacketType: o.W.superise,
                                redPacketInfo: {
                                    sendNum: d,
                                    totalNum: l,
                                    hasValidCoupon: n,
                                    canReceiveCoupon: s
                                }
                            });
                        }
                    }
                );
            }
        }),
        sv() {
            this.s({
                showOpenPacket: false
            });
            this.queryReceiveCouponList();
        },
        openSuperiseRedpacket() {
            var { canReceiveSuperiseCoupon: t } = this;
            if (t) {
                this.s({
                    showRedPacketPop: true,
                    redPacketType: o.W.superise
                });
                this.$click({
                    page_el_sn: b.SUPRISE_PACKET
                });
            }
        },
        sw() {
            this.s({
                showRedPacketPop: false,
                popUps: false
            });
        },
        openFirstRedpacket() {
            var { validFirstCoupon: t } = this;
            t ||
                (this.s({
                    canReceiveFirstCoupon: true
                }),
                this.$click({
                    page_el_sn: b.FIRST_COUPON
                }));
        },
        sx: (0, o.bV)(
            (0, o._)(function () {
                var that = this;
                var { redPacketType: i, groupRedPacketNumInfo: s = {} } = that;
                var a = k;
                var r = {
                    collection_activity_no: that.collectionActivityNo
                };
                return (0, o.f)(
                    a({
                        data: e({}, r)
                    }).catch(() => ({})),
                    function (a) {
                        if (a && a.result) {
                            var r = a.result || {};
                            var { sendNum: n } = s;
                            var { couponInfoV2: c } = r;
                            var u = {};
                            if (i === o.W.superise) {
                                u = {
                                    'redPacketInfo.hasValidCoupon': true,
                                    'redPacketInfo.sendNum': (n += 1),
                                    'redPacketInfo.canReceiveCoupon': false,
                                    canReceiveSuperiseCoupon: false
                                };
                                that.$showToast({
                                    title: '领取成功'
                                });
                            }
                            that.s(
                                e(
                                    {
                                        popUps: false,
                                        hasValidCoupon: true,
                                        showOpenPacket: i !== o.W.superise,
                                        showRedPacketPop: false,
                                        couponInfoV2: c,
                                        couponAmount: c.couponAmountDesc
                                    },
                                    u
                                )
                            );
                            that.getActivityOrderDicount();
                        } else {
                            that.s({
                                showRedPacketPop: false
                            });
                            that.queryGroupSuperiseCoupon();
                            that.queryReceiveCouponList();
                        }
                    }
                );
            }),
            300
        ),
        queryReceiveCouponList: (0, o._)(function () {
            var that = this;
            if (that.organizer.userNo) {
                return (0, o.f)(
                    (function (t) {
                        if (void 0 === t) {
                            t = {};
                        }
                        return (0, o.b)(
                            e(
                                e(
                                    {
                                        url: '/api/ktt_group/platform_subsidy/v2/coupon/list'
                                    },
                                    t
                                ),
                                {},
                                {
                                    $e: true,
                                    $c: true,
                                    logFilter: o.eM
                                }
                            )
                        );
                    })({
                        data: {
                            user_no: that.organizer.userNo
                        }
                    }).catch(() => ({})),
                    function (e) {
                        if (e && e.result) {
                            var { couponInfoV2: o } = e.result || {};
                            var { userName: i } = that.organizer;
                            var s = (o || []).filter((t) => !t.status).map((t) => ((t.captainName = i), t));
                            that.s({
                                couponList: s
                            });
                        }
                    }
                );
            }
        }),
        sy: (0, o._)(function () {
            var that = this;
            return (0, o.f)(that.sA(), function () {
                that.s({
                    canReceiveFirstCoupon: false
                });
            });
        }),
        sz() {
            this.s({
                canReceiveFirstCoupon: false,
                globalFirstCouponPop: false
            });
        },
        sA: (0, o.bV)(
            (0, o._)(function () {
                var that = this;
                var { collectionActivityNo: i } = that;
                return (0, o.G)(
                    (0, o.o)(
                        function () {
                            return (0, o.f)(
                                (0, o.b)(
                                    e(
                                        e({}, I),
                                        {},
                                        {
                                            data: {
                                                activity_no: i
                                            }
                                        }
                                    )
                                ),
                                function (e) {
                                    var { result: i } = e;
                                    var { organizer: s = {} } = that;
                                    (0, o.h)({
                                        title: '领取成功，' + (s.userName || '') + '团购内下单可使用',
                                        icon: 'none',
                                        duration: 3000
                                    });
                                    that.s({
                                        validFirstCoupon: true,
                                        mallCouponVO: i
                                    });
                                    that.getActivityOrderDicount();
                                }
                            );
                        },
                        function (t) {
                            (0, o.aJ)({
                                e: t,
                                error: 'send first packet fail'
                            });
                        }
                    )
                );
            }),
            300
        ),
        initCurComponentData() {
            this.frageHeightMap = {};
            this.s({
                frageHeightMap: {},
                scrollIntoView: '',
                scrollTop: 0,
                isUseRecyle: false,
                beShield: false,
                activityInfoLoadError: false,
                soldoutFragHeight: 0
            });
        },
        loadActivityInfo: (0, o._)(function () {
            var that = this;
            var { collectionActivityNo: i, activityInfoLoadError: s, beShield: r } = that;
            if (s || r) {
                that.s({
                    activityInfoLoadError: false,
                    beShield: false
                });
            }
            return (0, o.G)(
                (0, o.o)(
                    function () {
                        return (0, o.f)(
                            that.$baseRequest(
                                e(
                                    e({}, a.g),
                                    {},
                                    {
                                        noErrorToast: true,
                                        timeout: 20000,
                                        data: {
                                            collectionActivityNo: i
                                        }
                                    }
                                )
                            ),
                            function (s) {
                                if (null == s ? void 0 : s.result) {
                                    var {
                                        title: a,
                                        status: r,
                                        needsCheckMinPrice: n,
                                        endTime: c,
                                        serverTime: u,
                                        startTime: d,
                                        isSubscribed: l,
                                        organizer: p,
                                        activityType: h,
                                        subActivityType: g,
                                        minPrice: v,
                                        minPriceType: S,
                                        canLeapToOrder: y,
                                        helpSellCopyActivity: I,
                                        canMultiLevelHelpSell: k,
                                        canMultiCopyHs: _,
                                        multiCopyHs: m,
                                        isDesignateToHelpSell: C,
                                        showGoodsStockType: M,
                                        aggregateInfoList: b,
                                        expressList: T
                                    } = s.result || {};
                                    if (g === o.S.ACG_GOODS) {
                                        (0, o.b5)((0, o.eN)(true));
                                    }
                                    var L = _ && m === o.co.SECOND && I && I.status;
                                    var P =
                                        (h === o.cm.DISTRIBUTION && I && I.status) ||
                                        L ||
                                        (h === o.cm.SHRAE_HELP_SELL && I && I.status === o.cn.HAS_SHARE_SELL) ||
                                        (k && h === o.cm.DISTRIBUTION_HELPER && I && I.status === o.cn.HAS_SHARE_SELL);
                                    var R = (h === o.cm.SHRAE_HELP_SELL || (k && h === o.cm.DISTRIBUTION_HELPER)) && I && I.status;
                                    var A = {};
                                    if (that.isFromVideoSwiper) {
                                        (A = that.formatAllPromoInfo(b)).redPacketInfo = A.groupRedPacketNumInfo;
                                        if (A.canReceiveFirstCoupon) {
                                            A.canReceiveFirstCoupon = false;
                                        }
                                        if (A.showRedPacketPop && !A.canReceiveFirstCoupon) {
                                            (that.afterShowRedPacketPop = true), (A.showRedPacketPop = false);
                                        }
                                    }
                                    that.s(
                                        e(
                                            {
                                                aggregateInfoList: b,
                                                status: r,
                                                needsCheckMinPrice: n,
                                                endTime: c,
                                                serverTime: u,
                                                startTime: d,
                                                isSubscribed: l,
                                                organizer: p,
                                                title: a,
                                                activityType: h,
                                                watermark: (0, f.g)(p.waterMarkSetting),
                                                minPrice: v ? o.N.price(v, 100) : '',
                                                minPriceType: S,
                                                canLeapToOrder: y,
                                                isHelpSellAct: !!P,
                                                canPartHelpSell: C,
                                                isShareHelpSellActivity: !!R,
                                                showGoodsStockType: M,
                                                subActivityType: g,
                                                query: {
                                                    collection_activity_no: i
                                                },
                                                expressList: T
                                            },
                                            A
                                        )
                                    );
                                }
                            }
                        );
                    },
                    function (e) {
                        that.$errorV2({
                            name: 'simple_activity_load_error',
                            errorCode: 17727601,
                            error: e
                        });
                        void 0 === e.errorCode || 54001 === e.errorCode
                            ? that.s({
                                  activityInfoLoadError: true
                              })
                            : 5 === e.errorCode &&
                              that.s({
                                  beShield: true
                              });
                    }
                )
            );
        }),
        sB: (0, o._)(function () {
            var that = this;
            var { collectionActivityNo: a, goodsLoadError: r, targetGoodsId: c, tabsIndexGoodsMap: u } = that;
            if (r) {
                that.s({
                    goodsLoadError: false
                });
            }
            return (0, o.G)(
                (0, o.o)(
                    function () {
                        return (0, o.f)(
                            that.$baseRequest(
                                e(
                                    e({}, i.g),
                                    {},
                                    {
                                        timeout: 20000,
                                        auth: false,
                                        data: {
                                            collectionActivityNo: a
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                if (null == e ? void 0 : e.result) {
                                    var { goodsInfoWithSkuVoList: o = [], serverTime: i } = e.result || {};
                                    var r = (0, n.f)({
                                        goodsList: o,
                                        serverTime: i
                                    });
                                    var { goodsMap: d, list: l, skuMap: p, soldOutGoodsList: h, soldOutGoodsMap: g, tabs: f, tabsMap: v } = r;
                                    that.goodsMap = d;
                                    that.soldOutGoodsList = h;
                                    that.soldOutGoodsMap = g;
                                    that.skuMap = p;
                                    that.goodsList = l;
                                    var S = l.length;
                                    var y = f.length >= 2;
                                    var I = {};
                                    if (c && d[c]) {
                                        I.list = [c];
                                        var { tabsIndex: k, tabKey: _ } = d[c];
                                        if (l.includes(c)) {
                                            u[_] || (u[_] = []);
                                            u[_][k] || (u[_][k] = t({}, c, d[c]));
                                            var { visibleCount: m = 0, list: C = [] } = v[_] || {};
                                            v[_].list[k] = C[k].filter((t) => t !== c);
                                            v[_].visibleCount = m - 1;
                                            I.tabKey = _;
                                            I.tabsIndex = k;
                                        } else {
                                            h = h.filter((t) => t !== c);
                                            I.goodsMap = t({}, c, d[c]);
                                            I.isSoldout = true;
                                        }
                                    }
                                    that.s({
                                        tabs: f,
                                        tabsMap: v,
                                        selectTabKey: f[0],
                                        showTabs: y,
                                        showSoldOutTopLine: !!(h.length && l.length > 0),
                                        soldOutGoodsCnt: h.length,
                                        soldOutGoodsList: h,
                                        soldOutGoodsMap: g,
                                        goodsCnt: S,
                                        isUseRecyle: S > 100,
                                        topGoodsInfo: I,
                                        tabsIndexGoodsMap: u
                                    });
                                    that.t('updateGoodsCnt', {
                                        goodsCnt: S + (null == h ? void 0 : h.length),
                                        activityNo: a
                                    });
                                }
                            }
                        );
                    },
                    function (t) {
                        that.$error({
                            msg: 'simple activity goods load error',
                            data: t
                        });
                        that.s({
                            goodsLoadError: true
                        });
                    }
                )
            );
        }),
        loadMoreCacheList() {
            return new Promise((t) => {
                if (this.loading) {
                    t();
                } else {
                    var { tabsLoadIndex: o } = this;
                    var i = o + n.L;
                    var s = i < this.goodsList.length;
                    this.s(
                        e(
                            e(
                                {
                                    tabsLoadIndex: i
                                },
                                this.fx(n.L)
                            ),
                            {},
                            {
                                hasMore: s
                            }
                        ),
                        () => {
                            this.loading = false;
                            t();
                        }
                    );
                }
            });
        },
        handleTabSelect: (0, o._)(function (t) {
            var that = this;
            var { value: s, index: a } = (0, o.g)(t);
            var { tabsMap: r, tabsLoadIndex: c, tabs: u, isUseRecyle: d, selectTabKey: l } = that;
            that.$click({
                page_el_sn: b.TAB_CLICK
            });
            if (l !== s) {
                var p = that.goodsMap[r[s].list[0][0]].index;
                return (0, o.D)(function () {
                    if (c < p) {
                        var t = p + n.L;
                        (0, o.i)({
                            title: '加载中'
                        });
                        return (0, o.f)(
                            that.$setDataAsync(
                                e(
                                    {
                                        hasMore: t < that.goodsList.length,
                                        tabsLoadIndex: t
                                    },
                                    that.fx(t - c)
                                )
                            ),
                            function () {
                                var t;
                                return (0, o.d)(
                                    function () {
                                        if (d) {
                                            return (0, o.f)(that.sD(u.slice(0, a).reverse()), function (e) {
                                                t = e;
                                            });
                                        }
                                    },
                                    function () {
                                        that.s(
                                            e(
                                                {
                                                    selectTabKey: s,
                                                    scrollIntoView: 'cate-' + a
                                                },
                                                t
                                            )
                                        );
                                        (0, o.j)();
                                    }
                                );
                            }
                        );
                    }
                    var r;
                    var l;
                    return (0, o.d)(
                        function () {
                            if (d) {
                                (0, o.i)({
                                    title: '加载中'
                                });
                                return (0, o.f)(that.sC(u.slice(a)), function (t) {
                                    r = t;
                                    return (0, o.f)(that.sD(u.slice(0, a).reverse()), function (t) {
                                        l = t;
                                    });
                                });
                            }
                        },
                        function () {
                            that.s(
                                e(
                                    e(
                                        {
                                            selectTabKey: s,
                                            scrollIntoView: 'cate-' + a
                                        },
                                        r
                                    ),
                                    l
                                ),
                                () => {
                                    (0, o.j)();
                                }
                            );
                        }
                    );
                });
            }
        }),
        sC: (0, o._)(function (t) {
            var that = this;
            if (null == t ? void 0 : t.length) {
                var { tabsMap: i, tabs: s } = that;
                var a = {};
                var r = 0;
                return (0, o.n)(
                    (0, o.eO)(t, function (n) {
                        var c = t[n];
                        var u = s.findIndex((t) => t === c);
                        var { list: d = [] } = i[c] || {};
                        return (0, o.G)(
                            (0, o.eO)(d, function (t) {
                                var i = (0, o.k)(that.frageHeightMap, u + '.' + t + '.height') || 0;
                                return (0, o.d)(
                                    function () {
                                        if (!i) {
                                            return (0, o.f)((0, o.eP)(that, '#frag-' + u + '-' + t), function (t) {
                                                i = t;
                                            });
                                        }
                                    },
                                    function () {
                                        var s = r > 3 * L;
                                        (0, o.c5)(that.frageHeightMap, u + '.' + t, {
                                            isRecycle: s,
                                            height: i
                                        });
                                        a['frageHeightMap[' + u + '][' + t + ']'] = s ? i : 0;
                                        r += i;
                                    }
                                );
                            })
                        );
                    }),
                    function () {
                        return a;
                    }
                );
            }
        }),
        sD: (0, o._)(function (t) {
            var that = this;
            if (null == t ? void 0 : t.length) {
                var { tabsMap: i, tabs: s } = that;
                var a = {};
                var r = 0;
                return (0, o.n)(
                    (0, o.eO)(t, function (n) {
                        var c = t[n];
                        var u = s.findIndex((t) => t === c);
                        var { list: d = [] } = i[c] || {};
                        var l = d.length - 1;
                        return (0, o.G)(
                            (0, o.eT)(
                                function () {
                                    return l >= 0;
                                },
                                function () {
                                    return l--;
                                },
                                function () {
                                    var t = (0, o.k)(that.frageHeightMap, u + '.' + l + '.height') || 0;
                                    return (0, o.d)(
                                        function () {
                                            if (!t) {
                                                return (0, o.f)((0, o.eP)(that, '#frag-' + u + '-' + l), function (e) {
                                                    t = e;
                                                });
                                            }
                                        },
                                        function () {
                                            var i = r > 3 * L;
                                            (0, o.c5)(that.frageHeightMap, u + '.' + l, {
                                                isRecycle: i,
                                                height: t
                                            });
                                            a['frageHeightMap[' + u + '][' + l + ']'] = i ? t : 0;
                                            r += t;
                                        }
                                    );
                                }
                            )
                        );
                    }),
                    function () {
                        return a;
                    }
                );
            }
        }),
        onCateDetectorAttached: (0, o._)(function (t) {
            var that = this;
            var { tabsIndex: i } = (0, o.g)(t);
            return (0, o.d)(
                function () {
                    if (!that.observerHeight) {
                        return (0, o.f)((0, o.eP)(that, '#scroll-view-container'), function (t) {
                            t = t || 400;
                            that.observerHeight = t ? Math.ceil(t - (0, o.I)(92)) : 400;
                        });
                    }
                },
                function () {
                    var t = uni.createIntersectionObserver(that);
                    var o = that.tabs[i];
                    t.relativeTo('#scroll-view-container', {
                        bottom: -that.observerHeight
                    }).observe('#category-' + i, (t) => {
                        var { intersectionRatio: i } = t || {};
                        if (0 !== i) {
                            that.s({
                                selectTabKey: o
                            });
                        }
                    });
                }
            );
        }),
        sE(t) {
            var { tabs: e, isUseRecyle: i } = this;
            if (i) {
                var { tabsIndex: s, tabKey: a } = (0, o.g)(t);
                var r = e.findIndex((t) => t === a);
                this.sF(r, s);
                this.sI(r, s);
            }
        },
        sF(t, e) {
            uni.createIntersectionObserver(this)
                .relativeToViewport({
                    top: 3 * L,
                    bottom: 0
                })
                .observe('#bottom-' + t + '-' + e, (o) => {
                    var { intersectionRatio: i, boundingClientRect: s } = o || {};
                    var { top: a } = s || {};
                    if (a < 0) {
                        0 !== i ? this.sH(t, e) : this.sG(t, e);
                    }
                });
        },
        sG: (0, o._)(function (e, i) {
            var that = this;
            var a = (0, o.k)(that.frageHeightMap, e + '.' + i + '.height') || 0;
            return (0, o.d)(
                function () {
                    if (!a) {
                        return (0, o.f)((0, o.eP)(that, '#frag-' + e + '-' + i), function (t) {
                            a = t;
                        });
                    }
                },
                function () {
                    (0, o.c5)(that.frageHeightMap, e + '.' + i, {
                        isRecycle: true,
                        height: a
                    });
                    that.$setDataAsync(t({}, 'frageHeightMap[' + e + '][' + i + ']', a));
                }
            );
        }),
        sH(e, i) {
            if ((0, o.k)(this.frageHeightMap, e + '.' + i + '.isRecycle')) {
                this.frageHeightMap[e][i].isRecycle = false;
                this.$setDataAsync(t({}, 'frageHeightMap[' + e + '][' + i + ']', 0));
            }
        },
        sI(t, e) {
            uni.createIntersectionObserver(this)
                .relativeToViewport({
                    top: 0,
                    bottom: 3 * L
                })
                .observe('#top-' + t + '-' + e, (o) => {
                    var { intersectionRatio: i, boundingClientRect: s } = o || {};
                    if (s.top >= L) {
                        0 !== i ? this.sH(t, e) : this.sG(t, e);
                    }
                });
        },
        close() {
            var { shoppingCartVisible: t } = this;
            t
                ? this.toggleShoppingCart()
                : (this.s({
                      show: false
                  }),
                  (this.afterShowRedPacketPop = false),
                  this.t('close'));
        },
        handleCountIncrease: (0, o._)(function (t) {
            var that = this;
            var { skuId: i, goodsId: s, point: a, origin: n } = t.detail;
            var { skuNum: c, count: u } = that.goodsMap[s];
            if (n !== r.O.SHOP_CART && (c > 1 || !u)) {
                var d = (0, o.k)(that.$currentPage, 'currentTrackInfo') || {};
                that.$click({
                    page_el_sn: b.FIRST_ADD,
                    extParams: d
                });
            } else {
                that.sJ(n);
            }
            var l = that.handleCountChange;
            return (0, o.f)(that._queryShoppingPoint(), function (t) {
                l.call(that, 1, s, i, 0, a, t);
            });
        }),
        handleCountDecrease(t) {
            var { skuId: e, goodsId: o, origin: i } = t.detail;
            this.decreaseFromShoppingCart = i === r.O.SHOP_CART;
            this.sJ(i);
            this.handleCountChange(-1, o, e);
        },
        sJ(t) {
            var e = (0, o.k)(this.$currentPage, 'currentTrackInfo') || {};
            this.$click({
                page_el_sn: t === r.O.SHOP_CART ? b.SHOPPING_CART_CHANGE : b.ACTIVITY_AMOUNT_CHANGE,
                extParams: e
            });
        },
        handleCountBlur(t) {
            var { value: e, skuId: o, goodsId: i, origin: s } = t.detail;
            var a = 0;
            this.sJ(s);
            if (T.test(e)) {
                a = +e;
            }
            this.handleCountChange(0, i, o, a);
        },
        handleCountChange: (0, o.bM)(
            (0, o._)(function (t, i, s, a, r, n) {
                if (void 0 === a) {
                    a = 0;
                }
                var that = this;
                var {
                    selectedList: d,
                    selectSkuMap: l,
                    selectedSoldOutList: p = [],
                    showDetail: h,
                    collectionActivityNo: g,
                    selectedGoodInfoMap: f,
                    tabsIndexGoodsMap: v,
                    goodsLimitBuyNum: S,
                    $gray: y,
                    waitFlyToCart: I,
                    cachePointData: k,
                    fromType: _
                } = that;
                var m = _ === P.orderAddGoods;
                var { skuMap: C, goodsMap: M } = that;
                var b = e({}, l);
                var T = e({}, C[s]);
                var L = M[i];
                var { count: R = 0 } = b[s] || {};
                var A = {};
                var { tabKey: O, tabsIndex: N } = L;
                if (O && !p.includes(s)) {
                    var G = t ? R + t : a;
                    var { desensitizedQuantity: D } = T;
                    return (0, o.f)(
                        that.getAvaliableQuantity({
                            desensitizedQuantity: D,
                            quantityThreshold: y.quantityThreshold,
                            currentCount: G,
                            collectionActivityNo: g,
                            goodsId: i,
                            selectedSkuId: s
                        }),
                        function (l) {
                            var p = false;
                            T.quantity = l;
                            var y = (0, c.c)({
                                deltaCount: t,
                                selectedSkuId: s,
                                curCount: a,
                                selectedList: d,
                                selectSkuMap: b,
                                skuInfo: T,
                                goodsInfo: L,
                                customLimitBuyNum: S,
                                originDeltaCount: t,
                                success: () => {
                                    var e = {};
                                    if (1 === t) {
                                        e = {
                                            pointA: r,
                                            pointC: n
                                        };
                                    }
                                    if (I) {
                                        e = k;
                                    }
                                    h
                                        ? setTimeout(() => {
                                              that.showFlyBallAnimation(e);
                                          }, 200)
                                        : that.showFlyBallAnimation(e);
                                }
                            });
                            var _ = [...d];
                            d.includes(s) ||
                                ((b[s] = {
                                    count: 0
                                }),
                                _.push(s));
                            return (0, o.d)(
                                function () {
                                    if (!y) {
                                        return (0, o.d)(
                                            function () {
                                                if (that.decreaseFromShoppingCart) {
                                                    return (0, o.f)(
                                                        (0, o.eQ)({
                                                            content: '确认删除该商品吗？',
                                                            cancelText: '我再想想',
                                                            confirmText: '确认删除'
                                                        }),
                                                        function (t) {
                                                            that.decreaseFromShoppingCart = false;
                                                            if (t.cancel) {
                                                                p = true;
                                                            }
                                                        }
                                                    );
                                                }
                                            },
                                            function (t) {
                                                if (p) {
                                                    return t;
                                                }
                                                _ = _.filter((t) => t !== s);
                                                A['selectSkuMap.' + s + '.count'] = 0;
                                            }
                                        );
                                    }
                                    var t = y > 0 ? y : 0;
                                    b[s].count = t;
                                    A['selectSkuMap.' + s + '.count'] = t;
                                },
                                function (t) {
                                    if (p) {
                                        return t;
                                    }
                                    var { totalCount: a, currentPrice: r } = _.reduce(
                                        (t, e) => {
                                            var { count: o } = b[e];
                                            var { price: i } = C[e];
                                            t.totalCount += o;
                                            t.currentPrice += i * o;
                                            return t;
                                        },
                                        {
                                            totalCount: 0,
                                            currentPrice: 0
                                        }
                                    );
                                    var n = L.count + y - R;
                                    that.goodsMap[i].count = n;
                                    that.goodsMap[i].selectedSkuId = s;
                                    if (h) {
                                        A.selectGoodsInfo = that.goodsMap[i];
                                    }
                                    if (!that.addToCartReported && a > that.totalCount) {
                                        that.addToCartReported = true;
                                        that.reportAddToCart(g);
                                    }
                                    var c = {};
                                    _.forEach((t) => {
                                        c[t] = C[t];
                                    });
                                    f[s] = L;
                                    if (O in v && N in v[O] && i in v[O][N]) {
                                        A['tabsIndexGoodsMap.' + O + '[' + N + '].' + i + '.count'] = n;
                                        A['tabsIndexGoodsMap.' + O + '[' + N + '].' + i + '.selectSkuName'] = C[s].selectSkuName;
                                    }
                                    that.s(
                                        e(
                                            e({}, A),
                                            {},
                                            {
                                                currentPrice: o.N.price(r, 100),
                                                totalCount: a,
                                                selectedList: _,
                                                selectedListSkuMap: c,
                                                selectedGoodInfoMap: f
                                            }
                                        ),
                                        () => {
                                            m || that.getActivityOrderDicount();
                                        }
                                    );
                                    m || that.updateSkuAmount(g, i, s, that.selectSkuMap[s].count).catch(o.e);
                                }
                            );
                        }
                    );
                }
            })
        ),
        handleShowDetailById: (0, o._)(function (t) {
            var that = this;
            var { id: s, orderGroupSn: a, selectedSkuId: n, point: c, origin: u } = (0, o.g)(t);
            var { skuMap: d, goodsMap: l } = that;
            var p = l[s] || {};
            that.$click({
                page_el_sn: u === r.O.SHOP_CART ? b.SHOPPING_CART_DETAIL : b.ACTIVITY_GOODS_DETAIL
            });
            if (n) {
                p.selectedSkuId = n;
            }
            var h = e(
                {},
                that._sK({
                    goodsInfo: p,
                    skuMap: d,
                    orderGroupSn: a
                })
            );
            return (0, o.d)(
                function () {
                    if (c) {
                        return (0, o.f)(that._queryShoppingPoint(), function (t) {
                            h.waitFlyToCart = true;
                            h.cachePointData = {
                                pointA: c,
                                pointC: t
                            };
                        });
                    }
                },
                function () {
                    that.s(h);
                    if (h.showDetail) {
                        that.$impr({
                            page_el_sn: b.SKU_SELECTOR
                        });
                    }
                }
            );
        }),
        _sK(t) {
            var { goodsInfo: e, skuMap: o, orderGroupSn: i } = t;
            var { skuIdList: s = [] } = e;
            return {
                showDetail: true,
                orderGroupSn: i,
                selectGoodsInfo: e,
                skuSelectMap: s.reduce((t, e) => ((t[e] = o[e]), t), {})
            };
        },
        closeSkuSelector() {
            this.s({
                showDetail: false
            });
        },
        handleSelectSku(t) {
            var { selectedSkuId: e, count: i, goodsId: s } = (0, o.g)(t);
            this.handleCountChange(i, s, e);
        },
        toggleShoppingCart() {
            this.s({
                shoppingCartVisible: !this.shoppingCartVisible
            });
            this.shoppingCartVisible ||
                this.$click({
                    page_el_sn: b.SHOPPING_ICON
                });
        },
        goToMyOrderListOfActivity() {
            var { collectionActivityNo: t, subActivityType: e } = this;
            if (t) {
                this.$click({
                    page_el_sn: b.ORDER_ICON
                });
                (0, o.O)({
                    url: o.L.personCenterToC,
                    params: {
                        collection_activity_no: t,
                        sub_activity_type: e
                    }
                });
            }
        },
        sL() {
            this.$click({
                page_el_sn: b.GO_2_ACTIVITY
            });
            this.sM('', true);
        },
        sM(t, e) {
            var { collectionActivityNo: i, isFromVideoSwiper: s } = this;
            if (i) {
                if (s) {
                    this.$addNextShowCallback(() => {
                        this.t('checkActivityStatus');
                    });
                }
                (0, y.n)({
                    url: o.L.activity,
                    params: {
                        collection_activity_no: i,
                        goods_id: t,
                        scroll_to_goods: e || ''
                    },
                    requireParams: ['collection_activity_no']
                });
            }
        },
        sN() {
            var { organizer: t } = this;
            (0, o.O)({
                url: o.L.captain,
                params: {
                    user_no: t.userNo
                }
            });
        },
        handleSubmit: (0, o._)(function () {
            var that = this;
            return (0, o.o)(
                function () {
                    var { minPrice: i, minPriceType: s, needsCheckMinPrice: a, canLeapToOrder: r, collectionActivityNo: n, supportQuickCheckout: u, fromType: d } = that;
                    var l = d === P.orderAddGoods;
                    var { skuMap: p, goodsMap: h, goodsList: g } = that;
                    var f = 1 === s && !a;
                    that.$click({
                        page_el_sn: b.SUBMIT
                    });
                    return (0, o.f)(that.sO(), function (s) {
                        if (s) {
                            (0, o.h)({
                                title: s
                            });
                        } else {
                            var a = g.filter((t) => h[t].desensitizedQuantity > 0);
                            var d = that.querySkus();
                            if (!d.length && 1 === a.length && !h[a[0]].goodsGroupPurchase) {
                                var v = h[a[0]];
                                if (v.skuIdList.length > 1) {
                                    var S = v.goodsId;
                                    var y = that._sK({
                                        goodsInfo: h[S],
                                        skuMap: p
                                    });
                                    if (that.shoppingCartVisible) {
                                        y.shoppingCartVisible = false;
                                    }
                                    return void that.s(y);
                                }
                                var I = p[v.skuIdList[0]];
                                var { skuId: k, desensitizedQuantity: _ } = I;
                                var m = (0, c.c)({
                                    deltaCount: 1,
                                    selectedSkuId: k,
                                    selectedList: [],
                                    selectSkuMap: {},
                                    skuInfo: e(
                                        e({}, I),
                                        {},
                                        {
                                            quantity: _
                                        }
                                    ),
                                    goodsInfo: v
                                });
                                d = [that.formatSubmitSku(k, m || 1)];
                            }
                            if (null == d ? void 0 : d.length) {
                                if (l) {
                                    return that.t('onSubmit', {
                                        selectGoods: d
                                    });
                                }
                                if (i && !f) {
                                    var C = Math.round(100 * parseFloat(i));
                                    var M = d.reduce((t, e) => t + Math.round(100 * parseFloat(e.fmtPrice)) * e.goodsNum, 0);
                                    if (M < C) {
                                        var b = o.N.price(C - M, 100);
                                        return void (0, o.h)({
                                            title: '距离起购价还差' + b + '元'
                                        });
                                    }
                                }
                                r && u
                                    ? that.sQ(d)
                                    : (0, o.O)({
                                          url: o.L.orderCheckout,
                                          params: {
                                              collection_activity_no: n
                                          },
                                          success: () => {
                                              that.triggerCheckoutSkus(d);
                                          },
                                          fail: () => {
                                              (0, o.h)({
                                                  title: '跳转失败'
                                              });
                                          }
                                      });
                            } else {
                                (0, o.h)({
                                    title: '请选择商品'
                                });
                            }
                        }
                    });
                },
                function (e) {
                    (0, o.h)({
                        title: '系统异常'
                    });
                    that.$info({
                        msg: 'handleSubmit fail',
                        data: e
                    });
                }
            );
        }),
        sO: (0, o._)(function () {
            var t = false;
            var that = this;
            var { goodsLoadError: i, status: s, fromType: a } = that;
            var { goodsMap: r, goodsList: n } = that;
            return i
                ? '商品列表加载失败，请重试'
                : s !== o.M.DOING
                ? that.ah(s)
                : (0, o.d)(
                      function () {
                          if (!(0, o.eS)()) {
                              return (0, o.f)(
                                  that.doLogin({
                                      scene: 'handleBuy'
                                  }),
                                  function () {
                                      var e = (0, o.eS)();
                                      t = true;
                                      return e ? '登录成功已刷新，请重新下单' : '登录失败';
                                  }
                              );
                          }
                      },
                      function (i) {
                          if (t) {
                              return i;
                          }
                          if (!n || !r || 0 === n.length || 0 === Object.keys(r).length) {
                              return '无可售商品';
                          }
                          var s = n.filter((t) => r[t].desensitizedQuantity > 0);
                          if (0 === s.length) {
                              return '商品已售罄，不能购买';
                          }
                          var c = s.filter((t) => !!r[t].noStartGoodsSpike);
                          var u = s.filter((t) => !!r[t].hadEndGoodsSpike);
                          if (c.length + u.length === s.length) {
                              return '商品秒杀未开始或已结束';
                          }
                          var d = that.querySkus();
                          if (a !== P.orderAddGoods) {
                              for (var l = 0; l < d.length; l++) {
                                  var { goodsNum: p, goodsName: h, goodsId: g } = d[l];
                                  var { startBuy: f = 0 } = r[g] || {};
                                  if (f && p < f) {
                                      return '【' + (0, o.eR)(h, 12) + '】未达到商品起购件数';
                                  }
                              }
                              if (n.length >= 1) {
                                  for (var v = 0; v < n.length; v++) {
                                      var S = r[n[v]] || {};
                                      if (S.minBuy && S.count < S.minBuy) {
                                          return '【' + (0, o.eR)(S.goodsName, 15) + '】必须购买';
                                      }
                                  }
                              }
                          }
                          return 0 === d.length && s.length > 1 ? '请选择商品' : void 0;
                      }
                  );
        }),
        sP: (0, o._)(function () {
            var that = this;
            var { minPrice: i, minPriceType: s, needsCheckMinPrice: a, canLeapToOrder: r } = that;
            return (0, o.f)(that.sO(), function (o) {
                if (!o) {
                    var { skuMap: n, goodsMap: u, goodsList: d } = that;
                    var l = d.filter((t) => u[t].desensitizedQuantity > 0);
                    var p = 1 === s && !a;
                    var h = that.querySkus();
                    if (!h.length && 1 === l.length && !u[l[0]].goodsGroupPurchase) {
                        var g = u[l[0]];
                        if (!(g.skuIdList.length > 1)) {
                            var f = n[g.skuIdList[0]];
                            var { skuId: v, desensitizedQuantity: S } = f;
                            var y = (0, c.c)({
                                deltaCount: 1,
                                selectedSkuId: v,
                                selectedList: [],
                                selectSkuMap: {},
                                skuInfo: e(
                                    e({}, f),
                                    {},
                                    {
                                        quantity: S
                                    }
                                ),
                                goodsInfo: g
                            });
                            h = [that.formatSubmitSku(v, y || 1)];
                            if (r) {
                                if (!i || p) {
                                    return h;
                                }
                                var I = Math.round(100 * parseFloat(i));
                                if (h.reduce((t, e) => t + Math.round(100 * parseFloat(e.fmtPrice)) * e.goodsNum, 0) >= I) {
                                    return h;
                                }
                            }
                        }
                    }
                }
            });
        }),
        doLogin: (0, o._)(function (t) {
            var e = (0, o.g)(t);
            return (0, o.a8)(
                (0, v.u)({
                    scene: e
                }).catch(o.e)
            );
        }),
        sQ(t) {
            var e;
            var { expressList: i } = this;
            o.J.cancel(215);
            o.J.listenOnce(215, () => {
                this.sR(false);
            });
            this.initPayResultListener();
            o.J.trigger('acceptSkus', t, {
                preRender: true,
                expressList: i,
                goodsInfo: (0, o.k)(this.goodsMap, '' + (null === (e = t[0]) || void 0 === e ? void 0 : e.goodsId)) || {}
            });
            this.sR(true);
        },
        sR(t) {
            var { collectionActivityNo: e } = this;
            this.t('onQuickSelectPanelStatus', {
                show: t,
                collectionActivityNo: e
            });
        },
        toggleSoldOutBlock: (0, o._)(function () {
            var t;
            var i;
            var that = this;
            var { tabs: a, isSoldOutBlockExpended: r, isUseRecyle: n } = that;
            return (0, o.d)(
                function () {
                    if (r) {
                        return (0, o.D)(function () {
                            if (n) {
                                return (0, o.f)(that.sD(a.slice().reverse()), function (e) {
                                    i = e;
                                    null === (t = that.observerInstantceMap.soldout) || void 0 === t || t.disconnect();
                                });
                            }
                        });
                    }
                },
                function () {
                    that.s(
                        e(
                            {
                                isSoldOutBlockExpended: !r
                            },
                            i
                        ),
                        () => {
                            if (!r && n) {
                                that.sW();
                            }
                        }
                    );
                }
            );
        }),
        sS(t) {
            var { id: e } = (0, o.g)(t);
            this.sM(e);
        },
        handleCheckBuyGroup(t) {
            var { goodsInfo: e } = (0, o.g)(t);
            this.sM(e.goodsId);
        },
        jE(t) {
            var { goodsId: e } = (0, o.g)(t);
            this.sM(e);
        },
        j3(t) {
            var { goodsId: e } = (0, o.g)(t);
            this.sM(e);
        },
        jD(t) {
            var { goodsId: e } = (0, o.g)(t);
            this.sM(e);
        },
        sT: (0, o._)(function (t) {
            var that = this;
            var { tabsLoadIndex: s, tabs: a, isUseRecyle: r } = that;
            return (0, o.D)(function () {
                if (that.goodsMap[t]) {
                    var { index: c, tabKey: u } = that.goodsMap[t];
                    var d = a.findIndex((t) => t === u);
                    return (0, o.d)(
                        function () {
                            if (c > s) {
                                var t = s + n.L;
                                return (0, o.a8)(
                                    that.$setDataAsync(
                                        e(
                                            {
                                                hasMore: t < that.goodsList.length,
                                                tabsLoadIndex: t
                                            },
                                            that.fx(t - s)
                                        )
                                    )
                                );
                            }
                        },
                        function () {
                            var e = uni.createSelectorQuery().in(that);
                            e.select('#cate-' + d + ' >>> .__goods-' + t).boundingClientRect();
                            e.exec((t) => {
                                var e;
                                that.s(
                                    {
                                        scrollTop: (null === (e = t[0]) || void 0 === e ? void 0 : e.top) - L - (0, o.I)(276)
                                    },
                                    () => {
                                        if (r) {
                                            that.sD(a.slice(0, d).reverse());
                                        }
                                    }
                                );
                            });
                        }
                    );
                }
            });
        }),
        _queryShoppingPoint() {
            return new Promise((t) => {
                if (this.shopCardTagPosition) {
                    t(this.shopCardTagPosition);
                }
                var e = uni.createSelectorQuery().in(this);
                e.select('.__shopping-bar >>> .__count-tag').boundingClientRect();
                e.exec((e) => {
                    var o = null;
                    if (e) {
                        o = {
                            x: e.left,
                            y: e.top
                        };
                        this.shopCardTagPosition = o;
                    }
                    t(o);
                });
            });
        },
        showFlyBallAnimation(t) {
            if (void 0 === t) {
                t = {};
            }
            this.s(
                e(
                    e({}, t),
                    {},
                    {
                        waitFlyToCart: false,
                        cachePointData: {},
                        clearCachePoint: true
                    }
                )
            );
        },
        handleReloadPage() {
            this.initData();
        },
        sU() {
            (0, o.dz)({
                url: o.L.index
            });
        },
        sV() {
            this.organizer.userNo
                ? (0, o.dz)({
                      url: o.L.captain,
                      params: {
                          userNo: this.organizer.userNo
                      }
                  })
                : (0, o.bk)({
                      url: o.L.index
                  });
        },
        sW() {
            var t = uni.createIntersectionObserver(this);
            this.observerInstantceMap.soldout = t;
            t.relativeToViewport({
                top: 0,
                bottom: 3 * L
            }).observe('#sold-out-observer', (t) => {
                var { intersectionRatio: e, boundingClientRect: o } = t || {};
                var { top: i } = o || {};
                if (i >= L) {
                    0 !== e ? this.sX() : this.sY();
                }
            });
        },
        sX() {
            if ((0, o.k)(this.soldoutFrag, 'isRecycle')) {
                this.soldoutFrag.isRecycle = false;
                this.$setDataAsync({
                    soldoutFragHeight: 0
                });
            }
        },
        sY: (0, o._)(function () {
            var that = this;
            var e = (0, o.k)(that.soldoutFrag, 'height') || 0;
            return (0, o.d)(
                function () {
                    if (!e) {
                        return (0, o.f)((0, o.eP)(that, '#sold-out-area'), function (t) {
                            e = t;
                        });
                    }
                },
                function () {
                    that.soldoutFrag = {
                        isRecycle: true,
                        height: e
                    };
                    that.$setDataAsync({
                        soldoutFragHeight: e
                    });
                }
            );
        }),
        sZ() {
            var that = this;
            this.$impr({
                page_el_sn: b.ACTIVITY_WINDOW
            });
            this.$impr({
                page_el_sn: b.BOTTOM_SUBMIT
            });
            var { aggregateInfoList: e = [] } = this;
            e.forEach(function (e) {
                if (void 0 === e) {
                    e = {};
                }
                var { type: i, aggregateResult: s } = e;
                i === o.ak.FULL_REDUCTION && s
                    ? that.$impr({
                          page_el_sn: b.FULL_REDUCTION
                      })
                    : i === o.ak.QUANTITY_DISCOUNT &&
                      s &&
                      that.$impr({
                          page_el_sn: b.QUANTITY_DISCOUNT
                      });
            });
        },
        reportAddToCart: (0, o._)(function (t) {
            if (t) {
                return (0, o.a8)(
                    this.$baseRequest(
                        e(
                            e({}, s.r),
                            {},
                            {
                                data: {
                                    action_type: 2,
                                    activity_no: t
                                }
                            }
                        )
                    ).catch(o.e)
                );
            }
        })
    }
});
</script>
<style>
.awh .eh {
    display: flex;
    flex-direction: column;
    height: 100vh;
}
.awh .eh .ux {
    flex: 1;
}
.awh .awi {
    margin-right: 0 !important;
    width: 212rpx !important;
}
.awh .awj {
    left: 50% !important;
    right: unset !important;
}
.awh .abd .awk {
    padding: 0 32rpx !important;
}
.awh .av2 .fo .g0 {
    margin: 30rpx !important;
}
.eh {
    background-color: #fff;
}
.eh .fo {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 32rpx 24rpx;
}
.eh .fo .dy {
    justify-content: space-between;
}
.eh .fo .dy,
.eh .fo .dy .awl {
    align-items: center;
    display: flex;
}
.eh .fo .dy .awl .ur {
    border: 1px solid #f0f0f0;
    border-radius: 4rpx;
    height: 48rpx;
    margin-right: 12rpx;
    overflow: hidden;
    width: 48rpx;
}
.eh .fo .dy .awl .h {
    height: 100%;
    width: 100%;
}
.eh .fo .dy .awl .ek {
    color: #151516;
    font-size: 32rpx;
    line-height: 42rpx;
    max-width: 352rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.eh .fo .dy .awm {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    line-height: 1;
}
.eh .fo .dy .awm .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/68bb.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: relative;
    right: -1px;
    width: 24rpx;
}
.eh .w_ .av7 {
    padding: 0;
}
.eh .w_ .av8 {
    padding: 0 32rpx;
}
.eh .ux {
    height: 80vh;
    height: calc(80vh - 212rpx - constant(safe-area-inset-bottom));
    height: calc(80vh - 212rpx - env(safe-area-inset-bottom));
    width: 100%;
}
.eh .ux.awn {
    height: calc(80vh - 304rpx - constant(safe-area-inset-bottom));
    height: calc(80vh - 304rpx - env(safe-area-inset-bottom));
}
.eh .__shopping-bar {
    background-color: #fff;
    border-top: 1rpx solid rgba(0, 0, 0, 0.03);
    padding-bottom: calc(0px + env(safe-area-inset-bottom));
    position: relative;
    z-index: 3;
}
.cate-name {
    background: #fff;
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 94rpx;
    line-height: 32rpx;
    padding-left: 32rpx;
    padding-top: 42rpx;
    position: -webkit-sticky;
    position: sticky;
    top: -1px;
    z-index: 1;
}
.cate-name.awo {
    border-top: 1px solid #f4f4f4;
}
.awr {
    margin-bottom: -8rpx;
    margin-top: 24rpx;
}
.jn,
.jn .j0 {
    display: flex;
}
.jn .j0 {
    flex-wrap: wrap;
}
.jn .j0 .dd {
    align-items: center;
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 2px;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
    line-height: 1;
    margin-bottom: 16rpx;
    margin-right: 12rpx;
    padding: 6rpx 8rpx;
}
.jn .j0 .ab8 {
    background: #ff6722;
    color: #fff;
}
.jn .j0 .de {
    align-items: center;
    display: flex;
    margin-bottom: 16rpx;
    margin-right: 12rpx;
}
.jn .j0 .de.aws .ah- {
    background: linear-gradient(90deg, #ff7b23, #ff6722);
}
.jn .j0 .de.aws .awt {
    background-color: #ff6722;
}
.jn .j0 .de.awu .awv {
    border: none;
}
.jn .j0 .de .akd {
    align-items: center;
    border-radius: 2px;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    line-height: 24rpx;
}
.jn .j0 .de .ah- {
    background: linear-gradient(90deg, #ff794f, #ff4b33);
    border-right: 1px dashed hsla(0, 0%, 100%, 0.5);
    padding: 0 8rpx 0 12rpx;
}
.jn .j0 .de .aww {
    background: linear-gradient(90deg, #ff6a45, #ff3b4b);
    border-right: 1px solid transparent;
    position: relative;
}
.jn .j0 .de .aww::after {
    border-right: 1px dashed hsla(0, 0%, 100%, 0.5);
    bottom: 2px;
    content: '';
    position: absolute;
    right: -1px;
    top: 2px;
    width: 1px;
}
.jn .j0 .de .awt {
    background-color: #ff4c33;
    padding: 0 16rpx;
}
.jn .j0 .de .awx {
    background-color: #ff3b4b;
}
.jn .j0 .de.awy .akd {
    background: #ffece4;
    border: 1px solid #ffd6c4;
    color: #ff6722;
}
.jn .j0 .de.awy .ah- {
    border-right: 1px dashed #ffb695;
}
.jn .j0 .de.awy .awt {
    border-left: none;
    color: #ffa983;
}
.jn .j0 .de.awy .aww {
    background: rgba(255, 64, 80, 0.1);
    border: 1px solid rgba(255, 64, 80, 0.16);
    border-right-color: transparent;
    color: #ff3b4b;
}
.jn .j0 .de.awy .aww::after {
    border-right: 1px dashed rgba(255, 64, 80, 0.16);
}
.jn .j0 .de.awy .awx {
    background: rgba(255, 64, 80, 0.1);
    border: 1px solid rgba(255, 64, 80, 0.16);
    border-left: none;
    color: rgba(255, 59, 75, 0.5);
}
.aw0 {
    border-radius: 24rpx 24rpx 0 0;
    bottom: 0;
    left: 0;
    overflow: hidden;
    position: fixed;
    transform: translateY(100%);
    transition: transform 0.2s ease-in-out;
    width: 100%;
    z-index: 2;
}
.aw0.aw1,
.aw0.h4 {
    transform: translateY(0);
}
.aw0.aw1 {
    position: static;
}
.aw0 .av2 {
    background-color: #fff;
    padding-bottom: 108rpx;
}
.aw0 .av2 .fo {
    border-bottom: none;
    padding: 36rpx 32rpx;
    position: relative;
}
.aw0 .av2 .fo::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    display: inline-block;
    height: 1px;
    left: 0;
    position: absolute;
    width: 100%;
}
.aw0 .av2 .fo .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 500;
    height: 36rpx;
    line-height: 36rpx;
    text-align: left;
}
.aw0 .av2 .fo .l5 {
    position: absolute;
    right: 0rpx;
    top: 0rpx;
}
.aw0 .av2 .fo .g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4530.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin: 30rpx 18rpx;
    width: 48rpx;
}
.aw0 .av2 .aw2 .arz {
    height: calc(80vh - 212rpx - constant(safe-area-inset-bottom));
    height: calc(80vh - 212rpx - env(safe-area-inset-bottom));
    position: relative;
}
.aw0 .av2 .aw2 .abd .awk {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 0 20rpx;
}
.aw4 {
    align-items: center;
    background-color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 128rpx;
    justify-content: center;
    line-height: 40rpx;
    margin: 24rpx 0;
}
.aw4::before {
    animation: rotate-animation 1s linear infinite;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/694a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: inline-block;
    height: 48rpx;
    padding-right: 12rpx;
    width: 48rpx;
}
@keyframes rotate-animation {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(1turn);
    }
}
.sold-out-goods-list {
    background-color: #fff;
    overflow: hidden;
}
.sold-out-goods-list .l_ {
    background: #f4f4f4;
    height: 1rpx;
    margin: auto;
}
.sold-out-goods-list .aw5 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 1;
    padding: 34rpx 0;
    position: relative;
    width: 100%;
}
.sold-out-goods-list .aw5 .aw6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b583.png.slim.png');
}
.sold-out-goods-list .aw5 .aw6,
.sold-out-goods-list .aw5 .aw7 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 4rpx;
    width: 26rpx;
}
.sold-out-goods-list .aw5 .aw7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8277.png.slim.png');
}
.observer-line {
    background-color: initial;
    height: 1px;
}
.aw8 {
    background-size: 100%auto;
    width: 100%;
}
.aw9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e74c.png.slim.png');
}
.aw_ {
    background-color: #fff;
    justify-content: space-between;
    padding: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
}
.aw_,
.aw_ .btn {
    align-items: center;
    display: flex;
}
.aw_ .btn {
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.aw_ .btn.axa {
    background: rgba(7, 193, 96, 0.5);
}
.aw_ .btn.axb {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.axc {
    padding: 12rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
}
.axc .axd {
    background-color: #aee6c9;
    border-radius: 200rpx;
    box-shadow: 0 0 16rpx 4rpx rgba(0, 0, 0, 0.06);
    color: #fff;
    font-size: 44rpx;
    font-weight: 500;
    height: 106rpx;
    line-height: 106rpx;
    text-align: center;
}
.tt {
    height: 80vh;
}
.aqf {
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    margin-top: 48rpx;
    text-align: center;
    width: 176rpx;
}
.axe {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    display: flex;
    flex-direction: row;
    font-size: 30rpx;
    height: 80rpx;
    justify-content: center;
    width: 304rpx;
}
.axe,
.axf {
    border-radius: 8rpx;
    color: #fff;
    margin-top: 48rpx;
}
.axf {
    background-color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    width: 176rpx;
}
.axg {
    height: 1rpx;
    width: 100%;
}
@import '@/packageToC/$/eg.css';
</style>
