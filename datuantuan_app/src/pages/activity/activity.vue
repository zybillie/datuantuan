<template>
    <view class="placeholder">页面模板待修复</view>
    </template> -->
                                <block name="newFooterFixed">
                                    <v
                                        @tap.native.stop.prevent.capture="parseEventDynamicCode($event, widgetNumber < 2 ? '' : 'toggleStorageIcon')"
                                        :class="widgetNumber < 2 ? 'bf_' : 'bgb'"
                                        v-if="showFixedWidgetEntry && subActivityType !== SUB_ACTIVITY_TYPE.ACG_GOODS"
                                    >
                                        <v @tap.native="parseEventDynamicCode($event, widgetNumber < 0 ? 'toggleStorageIcon' : '')">
                                            <v @tap.native="orderManage" :class="widgetNumber < 0 ? 'bf-' : 'bga'" style="z-index: 1" v-if="fixedIconInfo.siteManage">
                                                <v class="bf5"></v>
                                            </v>
                                            <v
                                                @tap.native="openLuckyWheel($event, { log: '4092976' })"
                                                :class="widgetNumber < 0 ? 'bf-' : 'bga'"
                                                data-log="4092976"
                                                style="z-index: 7"
                                                v-if="fixedIconInfo.lwWidget"
                                            >
                                                <e useNew log="4092976">
                                                    <v :class="lwChance === 0 && lwOrderChance > 0 ? 'bf9' : 'bf8'"></v>
                                                </e>
                                            </v>
                                            <v @tap.native="abN" :class="widgetNumber < 0 ? 'bf-' : 'bga'" style="z-index: 9" v-if="fixedIconInfo.showFixedCoupon">
                                                <e useNew log="9161306">
                                                    <v class="bf6"></v>
                                                </e>
                                            </v>
                                            <v @tap.native="CY" :class="widgetNumber < 0 ? 'bf-' : 'bga'" style="z-index: 10" v-if="fixedIconInfo.fissionCoupon">
                                                <v :class="'gk ' + (widgetNumber < 0 ? 'j5' : '')">
                                                    <v class="akg">
                                                        <v class="gp">￥</v>
                                                        <text class="g5">{{ fissionDiscountAmount }}</text>
                                                    </v>
                                                </v>
                                            </v>
                                            <v @tap.native="abI" :class="widgetNumber < 0 ? 'bf-' : 'bga'" style="z-index: 11" v-if="fixedIconInfo.luckyFreeOrder">
                                                <e useNew log="9667014">
                                                    <v class="bf7"></v>
                                                </e>
                                            </v>
                                        </v>
                                    </v>
                                </block>
                            </v>
                            <v slot="footer-bottom">
                                <v
                                    @tap.native="abG"
                                    class="bg3"
                                    v-if="isHelpSellAct && visibleControler.checkShowD11LhbBottomBar(isInDoubleEleven, hidePositiveInfo, helpSellRewardInfo, groupHelpSellAward)"
                                >
                                    <v class="bg4">
                                        <g externalClass="bg5" src="https://promotion.pddpic.com/promo/ktt/wx/0f4f.png.slim.png"></g>
                                        <v class="bg6">{{ visibleControler.getD11LhbBottomText(groupHelpSellAward, helpSellRewardInfo) }}</v>
                                    </v>
                                    <g externalClass="bg7" src="https://promotion.pddpic.com/promo/ktt/wx/6669.png.slim.png"></g>
                                </v>
                                <!-- parse <include src="b.wxml"></include> -->
                                <block>
                                    <block
                                        v-if="
                                            visibleControler.isNotSimpleCustomer({ isB: isB, isHelpSellAct: isHelpSellAct, isSiteManagerDistribution: isSiteManagerDistribution })
                                        "
                                    >
                                        <block v-if="isHelpSellAct">
                                            <v
                                                class="be9"
                                                v-if="
                                                    !(
                                                        hasHSProtocol ||
                                                        visibleControler.checkShowD11LhbBottomBar(isInDoubleEleven, hidePositiveInfo, helpSellRewardInfo, groupHelpSellAward)
                                                    )
                                                "
                                            >
                                                {{ isDelayCommission ? '手动分佣' : '实时结款' }}，{{
                                                    commissionConfigType === COMMISSION_CONFIG_TYPE.FREE_PRICING ? '自由定价' : '固定佣金'
                                                }}
                                            </v>
                                            <v class="be_">
                                                <v class="be-">
                                                    <v class="ac6 bfk" v-if="status === ActivityStatus.PREVIEW">未开始</v>
                                                    <block v-else-if="activityType === allActivityType.DISTRIBUTION || isSecondCopyHelpSell">
                                                        <v class="bfb" v-if="helpSellCopyActivity.status && helpSellCopyActivity.status === currentHelpSellStatus.HAS_SELL">
                                                            <v class="bfc" v-if="showHelpSellBtn && !userInfo.inRecBlackList">
                                                                <v @tap.native="showRecommendHelpSellDialog" class="bfd">
                                                                    <v class="bfe bff"></v>
                                                                    <v class="bfg">推荐赚</v>
                                                                </v>
                                                            </v>
                                                            <v @tap.native="abb" class="ac6">前往我的帮卖团</v>
                                                        </v>
                                                        <v class="bfa" v-else>
                                                            <bn
                                                                @checkboxChange="checkboxChange"
                                                                :checkItems="needCheckItems"
                                                                :checked="kttIsAgree"
                                                                wrapStyle="margin: 0 0 24rpx 0"
                                                                v-if="hasHSProtocol"
                                                            ></bn>
                                                            <v class="bfb">
                                                                <v class="bfh">
                                                                    <v @tap.native="showRecommendHelpSellDialog" class="bfd" v-if="showHelpSellBtn && !userInfo.inRecBlackList">
                                                                        <v class="bfe bff"></v>
                                                                        <v class="bfg">推荐赚</v>
                                                                    </v>
                                                                    <v @tap.native="abg" class="bfd bfi">
                                                                        <v class="bfe bfj"></v>
                                                                        <e useNew @onImpr="abe">
                                                                            <v class="bfg">编辑后帮卖</v>
                                                                        </e>
                                                                    </v>
                                                                </v>
                                                                <v @tap.native="abg" class="ac9" v-if="isFromOfficialHelpSellActivityList">一键开始帮卖</v>
                                                                <v class="bfl" v-else-if="canOneCreateHelpSell">
                                                                    <v @tap.native="abc" :class="'ac1 bfp dr bgc ' + (isInDoubleEleven && hasDoubleElevenActivity ? 'bgd' : '')">
                                                                        <e useNew @onImpr="abd" observerClass="bfm">
                                                                            一键帮卖
                                                                            <v class="bfn" v-if="helpSellCommissionPrice">
                                                                                赚
                                                                                <v class="bfo">￥</v>
                                                                                <v class="g5">{{ helpSellCommissionPrice }}</v>
                                                                            </v>
                                                                        </e>
                                                                        <v class="bge" v-if="helpSellCopyActivity.alreadyHelpSellCount >= MIN_ALREADY_HELPSELL_COUNT">
                                                                            已有{{ helpSellCopyActivity.alreadyHelpSellCount }}位团长帮卖
                                                                        </v>
                                                                    </v>
                                                                </v>
                                                                <v class="bfl" v-else>
                                                                    <v @tap.native="abg" class="ac1 bfi bfq">
                                                                        <e useNew @onImpr="abe">开团帮卖赚佣金</e>
                                                                    </v>
                                                                </v>
                                                            </v>
                                                        </v>
                                                    </block>
                                                    <v class="bfr bfz" v-else-if="canMultiLevelHelpSell && activityType === allActivityType.DISTRIBUTION_HELPER">
                                                        <v @tap.native="incomeStatistic" class="bf0">
                                                            <text class="bf1">收入统计：</text>
                                                            <v class="bf2">
                                                                ￥
                                                                <text>{{ curUserActualIncome }}</text>
                                                            </v>
                                                            <v class="bf3"></v>
                                                        </v>
                                                        <v @tap.native="abl" class="bfx">
                                                            <v class="bfy"></v>
                                                            <v class="bfu">分享帮卖</v>
                                                        </v>
                                                    </v>
                                                    <v class="bfr" v-else>
                                                        <v @tap.native="orderManage" class="bfs">
                                                            <v class="bft"></v>
                                                            <v class="bfu">订单管理</v>
                                                        </v>
                                                        <v @tap.native="incomeStatistic" class="bfs">
                                                            <v class="ep">
                                                                <text class="bfw">￥</text>
                                                                <text class="g5">{{ curUserActualIncome }}</text>
                                                            </v>
                                                            <v class="bfu bfv">收入统计</v>
                                                        </v>
                                                        <v @tap.native="abl" class="bfx">
                                                            <v class="bfy"></v>
                                                            <v class="bfu">分享帮卖</v>
                                                        </v>
                                                    </v>
                                                </v>
                                            </v>
                                        </block>
                                        <v class="be_" v-else-if="isSiteManagerDistribution">
                                            <v class="be-">
                                                <v class="bfr">
                                                    <v @tap.native="orderManage" class="bfs">
                                                        <v class="bft"></v>
                                                        <v class="bfu">订单管理</v>
                                                    </v>
                                                    <v @tap.native="incomeStatistic" class="bfs">
                                                        <v class="ep">
                                                            <text class="bfw">￥</text>
                                                            <text class="g5">{{ curUserActualIncome }}</text>
                                                        </v>
                                                        <v class="bfu bfv">我的奖励</v>
                                                    </v>
                                                    <v @tap.native="abn" class="bfx">
                                                        <v class="bfy"></v>
                                                        <v class="bfu">分享</v>
                                                    </v>
                                                </v>
                                            </v>
                                        </v>
                                    </block>
                                </block>
                            </v>
                        </eq>
                        <v class="bg8" v-if="barrageList.length > 1 && showBarrageEntry">
                            <e useNew log="9339869">
                                <dd
                                    circular
                                    vertical
                                    :autoplay="pageShow"
                                    :displayMultipleItems="barrageList.length > 2 ? 2 : 1"
                                    :indicatorDots="false"
                                    :interval="2000"
                                    :vClass="'bg9 ' + (barrageList.length === 2 ? 'bg_' : '')"
                                >
                                    <de v-for="(item, index) in barrageList" :key="index">
                                        <v class="bg-">
                                            <!-- parse <template is="barrageFixed" :data="{item:item,serverTime:serverTime,endTime:endTime,startTime:startTime}"></template> -->
                                            <block name="barrageFixed">
                                                <v
                                                    class="bhb"
                                                    v-if="
                                                        item.type === 'look' || item.type === 'buy' || item.type === 'adopt' || item.type === 'weekBuy' || item.type === 'multiBuy'
                                                    "
                                                >
                                                    <v class="bhc" v-for="(avatar, index) in item.avatarList" :key="index">
                                                        <j externalClass="bhd" :src="avatar"></j>
                                                    </v>
                                                    <v class="bhe" v-if="item.type === 'look'">
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                                        人查看了团购
                                                    </v>
                                                    <v class="bhe" v-else-if="item.type === 'buy'">
                                                        今日已有
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                                        人购买
                                                    </v>
                                                    <v class="bhe" v-else-if="item.type === 'adopt'">
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                                        人好评
                                                    </v>
                                                    <v class="bhe" v-else-if="item.type === 'weekBuy'">
                                                        7天内
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                                        人购买
                                                    </v>
                                                    <v class="bhe" v-else-if="item.type === 'multiBuy'">
                                                        有
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                                        人多次跟团
                                                    </v>
                                                </v>
                                                <v class="bhb" v-else-if="item.type === 'promise'">
                                                    <g externalClass="bhg" src="https://promotion.pddpic.com/promo/ktt/wx/6edb.png.slim.png"></g>
                                                    <v class="bhh">
                                                        团长承诺：
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}内发货</text>
                                                    </v>
                                                </v>
                                                <v class="bhb" v-else-if="item.type === 'willOut'">
                                                    <g externalClass="bhg" src="https://promotion.pddpic.com/promo/ktt/wx/119a.png.slim.png"></g>
                                                    <v class="bhe">
                                                        本团商品
                                                        <text>即将售罄</text>
                                                    </v>
                                                </v>
                                                <v class="bhb" v-else-if="item.type === 'willEnd'">
                                                    <g externalClass="bhg" src="https://promotion.pddpic.com/promo/ktt/wx/2275.png.slim.png"></g>
                                                    <v class="bhe">
                                                        团购将在
                                                        <q afterText="后结束" :endTime="endTime" :startTime="startTime" timeWrapStyle="bhf"></q>
                                                    </v>
                                                </v>
                                                <v class="bhb" v-else-if="item.type === 'hasOrder'">
                                                    <g externalClass="bhg" src="https://promotion.pddpic.com/promo/ktt/wx/434a.png.slim.png"></g>
                                                    <v class="bhe">
                                                        <text>我跟过团</text>
                                                        的团长
                                                    </v>
                                                </v>
                                                <v class="bhb" v-else-if="item.type === 'coupon'">
                                                    <g externalClass="bhg" src="https://promotion.pddpic.com/promo/ktt/wx/3541.png.slim.png"></g>
                                                    <v class="bhe">
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).couponAmount }}元</text>
                                                        优惠券
                                                        <q :endTime="item.endTime" :startTime="item.startTime" timeWrapStyle="bhf"></q>
                                                        后过期
                                                    </v>
                                                </v>
                                                <v class="bha" v-else>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</v>
                                            </block>
                                        </v>

                                        <v class="bg-" v-if="barrageList.length > 2">
                                            <!-- parse <template is="barrageFixed" :data="item:index===barrageList.length-1?barrageList[0]:barrageList[index+1],serverTime:serverTime,endTime:endTime,startTime:startTime"></template> -->
                                            <block name="barrageFixed" v-if="false">
                                                <v
                                                    class="bhb"
                                                    v-if="
                                                        (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'look' ||
                                                        (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'buy' ||
                                                        (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'adopt' ||
                                                        (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'weekBuy' ||
                                                        (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'multiBuy'
                                                    "
                                                >
                                                    <v
                                                        class="bhc"
                                                        v-for="(avatar, index) in (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).avatarList"
                                                        :key="index"
                                                    >
                                                        <j externalClass="bhd" :src="avatar"></j>
                                                    </v>
                                                    <v class="bhe" v-if="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'look'">
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                                        人查看了团购
                                                    </v>
                                                    <v class="bhe" v-else-if="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'buy'">
                                                        今日已有
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                                        人购买
                                                    </v>
                                                    <v class="bhe" v-else-if="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'adopt'">
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                                        人好评
                                                    </v>
                                                    <v class="bhe" v-else-if="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'weekBuy'">
                                                        7天内
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                                        人购买
                                                    </v>
                                                    <v class="bhe" v-else-if="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'multiBuy'">
                                                        有
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                                        人多次跟团
                                                    </v>
                                                </v>
                                                <v class="bhb" v-else-if="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'promise'">
                                                    <g externalClass="bhg" src="https://promotion.pddpic.com/promo/ktt/wx/6edb.png.slim.png"></g>
                                                    <v class="bhh">
                                                        团长承诺：
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}内发货</text>
                                                    </v>
                                                </v>
                                                <v class="bhb" v-else-if="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'willOut'">
                                                    <g externalClass="bhg" src="https://promotion.pddpic.com/promo/ktt/wx/119a.png.slim.png"></g>
                                                    <v class="bhe">
                                                        本团商品
                                                        <text>即将售罄</text>
                                                    </v>
                                                </v>
                                                <v class="bhb" v-else-if="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'willEnd'">
                                                    <g externalClass="bhg" src="https://promotion.pddpic.com/promo/ktt/wx/2275.png.slim.png"></g>
                                                    <v class="bhe">
                                                        团购将在
                                                        <q afterText="后结束" :endTime="endTime" :startTime="startTime" timeWrapStyle="bhf"></q>
                                                    </v>
                                                </v>
                                                <v class="bhb" v-else-if="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'hasOrder'">
                                                    <g externalClass="bhg" src="https://promotion.pddpic.com/promo/ktt/wx/434a.png.slim.png"></g>
                                                    <v class="bhe">
                                                        <text>我跟过团</text>
                                                        的团长
                                                    </v>
                                                </v>
                                                <v class="bhb" v-else-if="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).type === 'coupon'">
                                                    <g externalClass="bhg" src="https://promotion.pddpic.com/promo/ktt/wx/3541.png.slim.png"></g>
                                                    <v class="bhe">
                                                        <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).couponAmount }}元</text>
                                                        优惠券
                                                        <q
                                                            :endTime="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).endTime"
                                                            :startTime="(index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).startTime"
                                                            timeWrapStyle="bhf"
                                                        ></q>
                                                        后过期
                                                    </v>
                                                </v>
                                                <v class="bha" v-else>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</v>
                                            </block>
                                        </v>
                                    </de>
                                </dd>
                            </e>
                            <t></t>
                        </v>
                    </v>
                </block>
                <ev :liveInfo="liveInfo" :trackInfo="liveWindowTrackingInfo" v-if="showLiveWindow"></ev>
                <et
                    @changeFollowStatus="changeFollowStatus"
                    @close="bB"
                    :hasFollow="isFollowing"
                    :isAcceptedRecoHelpSell="isAcceptedRecoHelpSell"
                    :organizer="organizer"
                    v-if="canHelpSell && organizer.userName"
                ></et>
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
                    v-if="(canReceiveFirstCoupon || globalFirstCouponPop) && lwDisplayType !== 1 && !aggregationDialog && inputCouponInfo.receiveStatus === -1"
                ></ao>
                <e9
                    @close="_1"
                    :inputCouponInfo="inputCouponInfo"
                    :organizer="organizer"
                    v-if="inputCouponInfo.receiveStatus !== -1 && inputCouponInfo.receiveStatus !== RECEIVE_STATUS.noCoupon && !pointShareData.show"
                ></e9>
                <block v-if="lwDisplayType === 1 && wheelStyle === 0 && inputCouponInfo.receiveStatus === -1 && !pointShareData.show">
                    <e1
                        @close="cw"
                        @myPrize="ct"
                        @rollingEnd="rollingEnd"
                        :lwStatus="lwStatus"
                        :prizeCount="lwPrizelist.length"
                        :status="status"
                        :times="lwChance"
                        :wheelId="wheelId"
                        v-if="!firstShowLwDialog"
                    ></e1>
                    <e4 showMyPrizeEntry @close="cv" @myPrize="ct" @success="cu" :noChance="lwCurPrize.noChance" :orderChance="lwOrderChance" v-else></e4>
                </block>
                <block v-if="lwDisplayType === 1 && wheelStyle === 1 && inputCouponInfo.receiveStatus === -1 && !pointShareData.show">
                    <e2
                        @close="cw"
                        @myPrize="ct"
                        @rollingEnd="rollingEnd"
                        :lwPrizelist="lwPrizelist"
                        :lwStatus="lwStatus"
                        :prizeCount="lwPrizelist.length"
                        :status="status"
                        :times="lwChance"
                        :wheelId="wheelId"
                        v-if="!firstShowLwDialog"
                    ></e2>
                    <e4 showMyPrizeEntry @close="cv" @myPrize="ct" @success="cu" :noChance="lwCurPrize.noChance" :orderChance="lwOrderChance" v-else></e4>
                </block>
                <e3 @close="cv" @success="cu" :prizeInfo="lwCurPrize" v-if="lwDialog && lwCurPrize.prizeLevel"></e3>
                <e4
                    showMyPrizeEntry
                    @close="cv"
                    @myPrize="ct"
                    @success="cu"
                    :noChance="lwCurPrize.noChance"
                    :orderChance="lwOrderChance"
                    v-if="lwDialog && !lwCurPrize.prizeLevel"
                ></e4>
                <e5 @close="cu" :fromOrderChance="fromOrderChance" :prizeList="lwMyPrize" v-if="lwPrizeDialog"></e5>
                <e0
                    :aggregationList="aggregationList"
                    @closeAggregationDialog="closeAggregationDialog"
                    @getAggregationPacket="getAggregationPacket"
                    :receivedAggregateCoupon="receivedAggregateCoupon"
                    :userName="organizer.userName"
                    v-if="aggregationDialog && lwDisplayType !== 1 && !lwPrizeDialog && !lwDialog && inputCouponInfo.receiveStatus === -1 && !pointShareData.show"
                ></e0>
                <aa isHelpSell @close="hideAuthPhoneDialog" @success="bn" :showAuthPhoneInfo="showAuthPhoneInfo" v-if="showAuthPhoneDialog"></aa>
                <dw
                    @close="sw"
                    @receive="sx"
                    :captainData="organizer"
                    :doubleEleActivitiesRedPacket="$gray.doubleEleActivitiesRedPacket"
                    :redPacketInfo="redPacketType === RED_PACKET_TYPE.superise ? superiseRedPacketInfo : subscribeRedPacketInfo"
                    :redPacketType="redPacketType"
                    :showActivitySkin="redPacketSkin[201]"
                    v-if="
                        showRedPacketPop &&
                        !canReceiveFirstCoupon &&
                        lwDisplayType !== 1 &&
                        !lwDialog &&
                        !lwPrizeDialog &&
                        !aggregationDialog &&
                        inputCouponInfo.receiveStatus === -1
                    "
                ></dw>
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
                <en
                    @close="Ck"
                    @openRecommendHelpSellSharePanel="openRecommendHelpSellSharePanel"
                    :owner="organizer"
                    :recommendCommissionRate="recHelpSellRate"
                    :show="recommendHelpSellDialogVisible"
                    v-if="recommendHelpSellDialogVisible"
                ></en>
                <ea
                    @close="bC"
                    @submit="submitApplyHelpSell"
                    :helpSellTicket="helpSellTicket"
                    :isFromApplyHelpSell="isFromApplyHelpSell"
                    :organizer="organizer"
                    v-if="auditHelpSell"
                ></ea>
                <cs
                    refresh
                    @closeDialog="Cy"
                    :collectionActivityNo="collectionActivityNo"
                    :publicNumber="showApplyHelpSellGuideDialog ? ACTION_PROP.APPLY_TO_HELP_SELL_DIALOG : ACTION_PROP.HELP_TO_SELL_DIALOG"
                    :userNo="organizer.userNo"
                    v-if="showHelpSellGuideDialog || showApplyHelpSellGuideDialog"
                ></cs>
                <c useDefaultBg @close="aby" v-if="showInviteGroupAdminDialog">
                    <v class="bgf">
                        <g :src="groupAdminInviterInfo.avatar"></g>
                        <v class="gn">
                            <v class="j">{{ groupAdminInviterInfo.nickName }}</v>
                            邀请你成为团管理员~
                        </v>
                        <v @tap.native="abz" class="lm">接受邀请</v>
                        <v @tap.native="aby" class="fp">暂不接受，先看看</v>
                    </v>
                </c>
                <block v-if="firstPageRanderFinish">
                    <eu
                        :acgPosterShare="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS"
                        @close="closeSharePanel"
                        :canShowShortLink="shareConfig.shareScene !== ShareScene.HELP_SELL_REC"
                        :directWxShareImage="shareConfig.shareScene !== ShareScene.HELP_SELL_REC"
                        :hasHelpSellBtn="
                            shareConfig.shareScene === ShareScene.HELP_SELL_REC ||
                            (isHelpSellAct && activityType === allActivityType.DISTRIBUTION && shareConfig.shareScene !== ShareScene.HELP_SELL_REC)
                        "
                        :newVersion="shareConfig.shareScene === ShareScene.HELP_SELL_REC"
                        :shareParams="shareConfig"
                        :shareTrackingInfo="shareConfig.shareScene === ShareScene.HELP_SELL_REC ? recommentHelpShareTrackingInfo : shareConfig.trackingInfo"
                        :sharedUserNo="organizer.userNo"
                        :show="showShare"
                        :showMmpMoments="hasRelation"
                        :useWxShareImageMenu="shareConfig.shareScene !== ShareScene.HELP_SELL_REC"
                        :wordPassword="shareConfig.shareScene !== ShareScene.HELP_SELL_REC"
                    >
                        <v class="bgo" slot="top" v-if="shareConfig.shareScene === ShareScene.HELP_SELL_REC">
                            <v class="bgp">邀请好友，赚取{{ recHelpSellRate }}%佣金</v>
                            <v class="bgq">邀请好友成为帮卖团长，即可持续获得好友卖出金额的{{ recHelpSellRate }}%的推荐佣金</v>
                        </v>
                        <block v-else-if="isHelpSellAct && activityType === allActivityType.DISTRIBUTION && shareConfig.shareScene !== ShareScene.HELP_SELL_REC">
                            <v class="bgg" slot="top">
                                您当前分享的是"
                                <v class="bgh">{{ organizer.userName }}</v>
                                "的团购商品
                            </v>
                            <v class="bgi">
                                <v @tap.native="abb" class="bgj" v-if="helpSellCopyActivity.status && helpSellCopyActivity.status === currentHelpSellStatus.HAS_SELL">
                                    <v class="bgk"></v>
                                    <v class="bgm">前往我的帮卖团分享</v>
                                    <v class="bgn"></v>
                                </v>
                                <v @tap.native="abf" class="bgj" v-else>
                                    <v class="bgl"></v>
                                    <v class="bgm">一键帮卖并分享</v>
                                    <v class="bgn"></v>
                                </v>
                            </v>
                        </block>
                    </eu>
                    <eu
                        canShowShortLink
                        @close="u"
                        :noTimeline="$shareConfig.noTimeline"
                        :preLoad="false"
                        :shareParams="$shareInfoPosterMap[$shareConfig.type]"
                        :shareTrackingInfo="shareTrackingInfo"
                        :show="$shareConfig.show"
                        :showMmpMoments="hasRelation"
                        :type="$shareConfig.type"
                    ></eu>
                    <ey
                        :assistInfo="assistInfo"
                        @onAssistClose="jF"
                        @onAssistHelp="ah2"
                        @onAssistHelpClose="ah1"
                        @onAssistPopupClick="jJ"
                        @onGuideClose="ah3"
                        :isFollow="isFollowing"
                        :organizer="organizer"
                        v-if="assistInfo.showPopup"
                    ></ey>
                    <e7
                        :activityNo="collectionActivityNo"
                        @changeFollowStatus="changeFollowStatus"
                        @onUseCoupon="abA"
                        @toGoodsLocation="toGoodsLocation"
                        :organizer="organizer"
                        :pageSn="pageSn"
                        :serverTime="serverTime"
                        v-if="organizer && organizer.userNo && collectionActivityNo"
                    ></e7>
                    <i buttonNoWrap canBgClose overDialog showClose wxModal cancelOpenType="share" id="helpSellShareModel"></i>
                </block>
                <!-- parse <include src="../../e/db/a.wxml"></include> -->
                <block>
                    <c2
                        @close="closeProfileDialog"
                        @fail="profileFail"
                        @success="profileSuccess"
                        :isModal="profileDialogIsModal"
                        :scene="profileScene"
                        :text="profileText"
                        :title="profileTitle"
                        v-if="showProfilePickDlg"
                    ></c2>
                </block>
                <an id="_wxModal"></an>
            </v>
            <i lighterMask overDialog wxModal id="virtualGoodsBlock" v-if="showVirtualGoodsBlock"></i>
            <e6
                :backDialogInfo="backDialogInfo"
                @close="jy"
                :endTime="endTime"
                :organizer="organizer"
                :pageViewCount="pageViewCount"
                :startTime="startTime"
                v-if="showBackDialog"
            ></e6>
            <c showClose @close="nvBackOrReloadToIndex" v-if="riskErrorMsg">
                <v class="bgs">
                    <v class="bgt">温馨提示</v>
                    <v class="bgv">
                        {{ riskErrorMsg }}，具体请查看
                        <text @tap="handleViewBanRule" class="ll">《快团团禁发商品和信息管理规范》</text>
                    </v>
                    <v @tap.native="forwardToArticle" class="bgw">被封禁的团如何处理退款>></v>
                </v>
            </c>
            <e_ @close="ak" @confirm="aj" :pointShareData="pointShareData" v-if="pointShareData.show"></e_>
            <d @close="bB" v-if="showSupplyLimitModal"></d>
            <es @getPhoneNumber="H" v-if="showAuthPhonePage"></es>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <v class="bgy" v-if="showPartialSkeletonImg && !firstPageRanderFinish && !highRiskInvalid">
                <v class="shop-bar" v-if="visibleControler.isSimpleCustomer({ isB: false, isHelpSellAct: isHelpSellAct, isSiteManagerDistribution: isSiteManagerDistribution })">
                    <dr
                        inActivity
                        isActivityC
                        showOrderEntry
                        :collectionActivityNo="collectionActivityNo"
                        :endTime="endTime"
                        :followOrderChainList="followOrderChainList"
                        :hotSaleCnt="saleCount"
                        :isLocalLivingActivity="isLocalLivingActivity"
                        :isSubscribed="isSubscribed"
                        :organizer="organizer"
                        :participateCount="participateCount"
                        :serverTime="serverTime"
                        :showAnimation="false"
                        :showShopCartEntry="!isLocalLivingActivity"
                        :startTime="startTime"
                        :status="status"
                        :subActivityType="subActivityType"
                        v-if="status === ActivityStatus.DOING || status === ActivityStatus.NOT_STARTED"
                    ></dr>
                    <v class="bgz" v-if="status === ActivityStatus.STOPPED || status === ActivityStatus.DELETE">
                        <v class="bg0">我的订单</v>
                        <v class="bg1">团购已{{ status === ActivityStatus.STOPPED ? '结束' : '删除' }}</v>
                    </v>
                    <v class="axd" v-if="status === ActivityStatus.PREVIEW">
                        <v class="bg2">活动尚未发布</v>
                    </v>
                </v>
                <!-- parse <include src="b.wxml"></include> -->
                <block>
                    <block v-if="visibleControler.isNotSimpleCustomer({ isB: isB, isHelpSellAct: isHelpSellAct, isSiteManagerDistribution: isSiteManagerDistribution })">
                        <block v-if="isHelpSellAct">
                            <v
                                class="be9"
                                v-if="!(hasHSProtocol || visibleControler.checkShowD11LhbBottomBar(isInDoubleEleven, hidePositiveInfo, helpSellRewardInfo, groupHelpSellAward))"
                            >
                                {{ isDelayCommission ? '手动分佣' : '实时结款' }}，{{ commissionConfigType === COMMISSION_CONFIG_TYPE.FREE_PRICING ? '自由定价' : '固定佣金' }}
                            </v>
                            <v class="be_">
                                <v class="be-">
                                    <v class="ac6 bfk" v-if="status === ActivityStatus.PREVIEW">未开始</v>
                                    <block v-else-if="activityType === allActivityType.DISTRIBUTION || isSecondCopyHelpSell">
                                        <v class="bfb" v-if="helpSellCopyActivity.status && helpSellCopyActivity.status === currentHelpSellStatus.HAS_SELL">
                                            <v class="bfc" v-if="showHelpSellBtn && !userInfo.inRecBlackList">
                                                <v @tap.native="showRecommendHelpSellDialog" class="bfd">
                                                    <v class="bfe bff"></v>
                                                    <v class="bfg">推荐赚</v>
                                                </v>
                                            </v>
                                            <v @tap.native="abb" class="ac6">前往我的帮卖团</v>
                                        </v>
                                        <v class="bfa" v-else>
                                            <bn
                                                @checkboxChange="checkboxChange"
                                                :checkItems="needCheckItems"
                                                :checked="kttIsAgree"
                                                wrapStyle="margin: 0 0 24rpx 0"
                                                v-if="hasHSProtocol"
                                            ></bn>
                                            <v class="bfb">
                                                <v class="bfh">
                                                    <v @tap.native="showRecommendHelpSellDialog" class="bfd" v-if="showHelpSellBtn && !userInfo.inRecBlackList">
                                                        <v class="bfe bff"></v>
                                                        <v class="bfg">推荐赚</v>
                                                    </v>
                                                    <v @tap.native="abg" class="bfd bfi">
                                                        <v class="bfe bfj"></v>
                                                        <e useNew @onImpr="abe">
                                                            <v class="bfg">编辑后帮卖</v>
                                                        </e>
                                                    </v>
                                                </v>
                                                <v @tap.native="abg" class="ac9" v-if="isFromOfficialHelpSellActivityList">一键开始帮卖</v>
                                                <v class="bfl" v-else-if="canOneCreateHelpSell">
                                                    <v @tap.native="abc" :class="'ac1 bfp dr bgc ' + (isInDoubleEleven && hasDoubleElevenActivity ? 'bgd' : '')">
                                                        <e useNew @onImpr="abd" observerClass="bfm">
                                                            一键帮卖
                                                            <v class="bfn" v-if="helpSellCommissionPrice">
                                                                赚
                                                                <v class="bfo">￥</v>
                                                                <v class="g5">{{ helpSellCommissionPrice }}</v>
                                                            </v>
                                                        </e>
                                                        <v class="bge" v-if="helpSellCopyActivity.alreadyHelpSellCount >= MIN_ALREADY_HELPSELL_COUNT">
                                                            已有{{ helpSellCopyActivity.alreadyHelpSellCount }}位团长帮卖
                                                        </v>
                                                    </v>
                                                </v>
                                                <v class="bfl" v-else>
                                                    <v @tap.native="abg" class="ac1 bfi bfq">
                                                        <e useNew @onImpr="abe">开团帮卖赚佣金</e>
                                                    </v>
                                                </v>
                                            </v>
                                        </v>
                                    </block>
                                    <v class="bfr bfz" v-else-if="canMultiLevelHelpSell && activityType === allActivityType.DISTRIBUTION_HELPER">
                                        <v @tap.native="incomeStatistic" class="bf0">
                                            <text class="bf1">收入统计：</text>
                                            <v class="bf2">
                                                ￥
                                                <text>{{ curUserActualIncome }}</text>
                                            </v>
                                            <v class="bf3"></v>
                                        </v>
                                        <v @tap.native="abl" class="bfx">
                                            <v class="bfy"></v>
                                            <v class="bfu">分享帮卖</v>
                                        </v>
                                    </v>
                                    <v class="bfr" v-else>
                                        <v @tap.native="orderManage" class="bfs">
                                            <v class="bft"></v>
                                            <v class="bfu">订单管理</v>
                                        </v>
                                        <v @tap.native="incomeStatistic" class="bfs">
                                            <v class="ep">
                                                <text class="bfw">￥</text>
                                                <text class="g5">{{ curUserActualIncome }}</text>
                                            </v>
                                            <v class="bfu bfv">收入统计</v>
                                        </v>
                                        <v @tap.native="abl" class="bfx">
                                            <v class="bfy"></v>
                                            <v class="bfu">分享帮卖</v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <v class="be_" v-else-if="isSiteManagerDistribution">
                            <v class="be-">
                                <v class="bfr">
                                    <v @tap.native="orderManage" class="bfs">
                                        <v class="bft"></v>
                                        <v class="bfu">订单管理</v>
                                    </v>
                                    <v @tap.native="incomeStatistic" class="bfs">
                                        <v class="ep">
                                            <text class="bfw">￥</text>
                                            <text class="g5">{{ curUserActualIncome }}</text>
                                        </v>
                                        <v class="bfu bfv">我的奖励</v>
                                    </v>
                                    <v @tap.native="abn" class="bfx">
                                        <v class="bfy"></v>
                                        <v class="bfu">分享</v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </block>
                </block>
            </v>
            <c :showClose="false" v-if="showSubscribeCaptainDialog">
                <v class="ba3">
                    <v @tap.native="abv" class="bq"></v>
                    <v class="aw2">
                        <v class="ba4">订阅该团长</v>
                        <v class="gr">团购福利抢先通知</v>
                        <v class="alu">
                            <g lazyLoad externalClass="h" mode="aspectFill" :src="organizer.avatar"></g>
                            <v class="j2">{{ formate.ellipsisStr(organizer.userName, 10) }}</v>
                        </v>
                    </v>
                    <v class="ha">
                        <e useNew :log="subscribeTrack.rightNowSubscribe">
                            <v @tap.native="abw($event, { subscribeType: 'dialog' })" class="lf" data-subscribe-type="dialog">立即订阅</v>
                        </e>
                        <v @tap.native="abv($event, { subscribeType: 'dialog' })" class="u6" data-subscribe-type="dialog">暂不订阅</v>
                    </v>
                </v>
            </c>
            <fb
                :assistOrderFreeSn="assistOrderFreeSn"
                @close="abJ"
                @handleShowRule="abK"
                :showLuckyOrderDialog="showLuckyOrderDialog"
                v-if="showLuckyOrderDialog || showLuckyOrderRuleDialog"
            ></fb>
            <bp @onSubscribeChange="onSubscribeChange($event, { tagId: 'follow' })" id="follow" :locationSubscribeMessage="$gray.locationSubscribeMessage" useExternal="0"></bp>
        </r>
    </view>
</template>

<script>
var e = require('../../@babel/runtime/a');
var t = require('../../@babel/runtime/w');
var i = require('../$/m1');
var o = require('../$/m2');
var r = require('../../c');
var a = require('../$/h');
var s = require('../c');
var n = require('../$/ax');
var c = require('../$/kx');
var l = require('../$/ay');
var u = require('../$/lj');
var h = require('../$/e3');
var p = require('../$/e9');
var d = require('../$/fa');
var g = require('../$/ht');
var m = require('../$/hu');
var y = require('../$/fl');
var v = require('../$/fq');
var f = require('../$/fr');
var _ = require('../$/fv');
var S = require('../$/gl');
var C = require('../$/gn');
var k = require('../$/go');
var T = require('../$/h4');
var b = require('../$/jo');
var A = require('../$/jp');
var I = require('../$/jq');
var L = require('../$/jh');
var w = require('../$/kp');
var N = require('../$/ba');
var P = require('../$/b');
var R = require('../$/bk');
var D = require('../$/bl');
var O = require('../$/l');
var E = require('../$/j');
var q = require('../$/b3');
var H = require('../$/g3');
var $ = require('../$/k6');
var x = require('../$/a2');
var M = require('../$/ll');
var G = require('../$/ke');
var U = require('../$/e');
var F = require('../$/i7');
var B = require('../$/aq');
var V = require('../$/f1');
var j = require('../$/ju');
var z = require('../$/w');
var W = (0, r.u)('wx/0027');
var Y = (0, r.b$)({
    b: [r.cD],
    d: {
        showBackDialog: false,
        backDialogInfo: {},
        loadId: ''
    },
    m: {
        jv: (0, r._)(function () {
            var that = this;
            return (0, r.f)(that.jw(), function (t) {
                that.s({
                    backDialogInfo: t
                });
            });
        }),
        jw: (0, r._)(function () {
            var that = this;
            var { endTime: i, serverTime: o, collectionActivityNo: a } = that;
            var s = {};
            return (0, r.n)(
                (0, r.o)(
                    function () {
                        return (0, r.f)(
                            that.$baseRequest({
                                url: '/api/ktt_group/group_query/query_retain_popup_info',
                                $s: true,
                                $c: true,
                                $e: true,
                                timeout: 500,
                                data: {
                                    activity_no: a
                                },
                                noRequestLog: true
                            }),
                            function (e) {
                                s = e.result;
                            }
                        );
                    },
                    function () {
                        s = {};
                    }
                ),
                function () {
                    var e = i - o < 172800000;
                    var a = [1, 3, 4].includes(s.type) || (2 === s.type && e);
                    var n = t(
                        t({}, s),
                        {},
                        {
                            type: s.type || -1,
                            title: s.title || '',
                            timeEndLessThanTwoDays: e,
                            canShowBackDialog: a
                        }
                    );
                    (0, r.K)({
                        type: 'retain_cnt_today',
                        tags: {
                            retainCntToday: s.retainCntToday
                        }
                    });
                    if (1 === s.type) {
                        Object.assign(n, {
                            couponAmount: r.N.price(s.couponAmount, 100),
                            couponTitle: s.couponTitle || '',
                            effectiveTimeEnd: r.N.formatTime(s.effectiveTimeEnd, 'YYYY-MM-dd hh:mm'),
                            timeEnd: s.effectiveTimeEnd,
                            couponSubTitle: s.couponSubTitle || ''
                        });
                    } else {
                        if (3 === s.type) {
                            Object.assign(n, {
                                defaultAvatarList: s.defaultAvatarList || []
                            });
                        }
                    }
                    return n;
                }
            );
        }),
        jx() {
            this.$baseRequest({
                url: '/api/ktt_group/group_query/inc_retain_popup_cnt_today',
                $s: true,
                $c: true,
                $e: true,
                noRequestLog: true
            }).catch(r.e);
            var { backDialogInfo: e } = this;
            e.canShowBackDialog = false;
            var t = (0, r.bO)();
            var i = r.al.activityBack;
            (0, r.jV)(i, -1, t);
            this.s({
                showBackDialog: true,
                backDialogInfo: e
            });
            this.checkAsyncComponentReady(i, {
                showLoading: true,
                success: () => {
                    (0, r.jV)(i, 1, t);
                },
                fail: () => {
                    (0, r.jV)(i, 2, t);
                    (0, r.dy)();
                }
            });
        },
        jy() {
            this.s({
                showBackDialog: false
            });
        }
    }
});
function J(e) {
    var { helpSellCopyActivity: t, auditHelpSell: i, canHelpSell: o } = e || {};
    return i || o || (t && t.status);
}
var K = {
    canReceive: 1,
    received: 2,
    noCoupon: 3
};
var Q = 'test' === r.aC.env ? [r.fA.EVENT_START_REMINDER[0]] : [r.fA.EVENT_START_REMINDER[1]];
var X = 'test' === r.aC.env ? [r.fA.FLASH_SALE_START_NOTIFICATION[0]] : [r.fA.FLASH_SALE_START_NOTIFICATION[1]];
var { setBottomWidgetState: Z } = s.x;
var ee = {
    GROUP_VIP_ENTRY: 4415458,
    GROUP_POINT_MALL_ENTRY: 4415459,
    VIP_ENTRY: 4415456,
    POINT_MALL_ENTRY: 4415457
};
var te = {
    rightNowSubscribe: 8521031,
    noSubscribe: 8521032
};
var app = getApp();
var { store: oe = {} } = app;
var {
    main: { systemInfo: re }
} = oe.getState && oe.getState();
var ae = [
    'https://promotion.pddpic.com/promo/ktt/wx/4cfe.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/3b4b.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/6df9.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/efd9.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/2249.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/4979.png.slim.png'
];
(0, r.f_)({
    withTicket: true,
    behaviors: [
        s.f,
        (0, B.i)({
            activity: s.r
        }),
        (0, r.bI)({
            mapState: {
                userInfo: r.bL,
                bUserInfo: r.bY,
                lockSubStatus: r.gW,
                lockSubStatusVal: r.gX
            },
            mapPageState: (e) => ({
                showLiveWindow: (0, s.v)(e)
            }),
            mapDispatch: {
                setBottomWidgetState: Z
            }
        }),
        s.a,
        P.a,
        R.l,
        s.s,
        r.eg,
        r.c1,
        s.t,
        s.i,
        r.cj,
        D.a,
        Y,
        O.h,
        r.g8,
        s.b,
        a.e,
        E.a,
        r.gN,
        r.iH,
        U.c,
        r.jW,
        z.p,
        r.dF,
        r.x
    ],
    pageProperties: r.f1,
    initProperties: {
        $setBizSnManully: true,
        pageNumber: 1,
        sellPageNum: 1,
        timelineQuery: {},
        staticData: {},
        imageTextVos: [],
        goodsInfoWithSkuVoList: [],
        helpSellActShareScene: null,
        scene: null,
        query: null,
        pageLoaded: false,
        cancelOnSocketPush: null,
        cancelSubscribeStatus: null,
        isHelpSellAct: null,
        loginBack: false,
        activityComponent: null,
        callBackAfterInitGoods: null,
        renderImageTextEndTs: 0,
        reqStartTs: 0,
        shareGoodsImgs: {},
        loadGoodsLock: false,
        hasSendShareSuccess: false,
        shouldGoHome: false,
        shouldGoBack: false,
        topShareComponent: null,
        grayAndLeoSyncPromise: null,
        isUseLocalCachePreRender: false,
        finishFirstScreenRender: false,
        onLoadTime: 0,
        perfLoggerFileds: {},
        perfLoggerTimer: null,
        reqActivityInfoFinish: false,
        needRenderGoodsFirst: false,
        activityTabObserver: null,
        goodsListRequestPromise: null,
        skeletonBackupTimer: null,
        skeletonTransitionTrigged: false,
        showBackSubscribeDialog: false,
        followComponent: null,
        captainShowSubscribeData: {},
        showSubscribeType: 0,
        originBarrageList: [],
        goodsMap: {},
        skuMap: {}
    },
    data: {
        subscribeTrack: te,
        isEternity: false,
        ShareScene: {
            HELP_SELL_REC: 20
        },
        ACTION_PROP: r.bJ,
        RECEIVE_STATUS: K,
        MIN_ALREADY_HELPSELL_COUNT: 5,
        organizer: {},
        COMMISSION_CONFIG_TYPE: y.C,
        SUB_ACTIVITY_TYPE: r.S,
        followBtnEle: 3411539,
        videoEle: 3250526,
        SHARE_SCENE: r.gn,
        wxActivityId: '',
        shareTrackingInfo: {
            chat: 2544659,
            poster: 2544657,
            share: 2544658,
            recommend: 3959191,
            activityNo: ''
        },
        $gray: {
            locationSubscribeMessage: false,
            doubleEleActivitiesRedPacket: true
        },
        groupHeadBackgroundNewVersion: false,
        recommentHelpShareTrackingInfo: {
            poster: 4579325,
            share: 4579324,
            closeDialog: 4579322,
            clickShare: 4579310
        },
        trackingInfo: {
            applyHelpSell: 4383338
        },
        liveWindowTrackingInfo: {
            liveWindow: 5715246
        },
        captaionIntroduceShowCountFull: false,
        isDelayCommission: false,
        ActivityStatus: r.M,
        allUnReadCount: 0,
        orderUserList: [],
        goodsInfo: {},
        status: r.M.DOING,
        hasMore: true,
        shareText: '',
        imageUrl: '',
        isFinishLoading: false,
        bannerVisible: true,
        activityInfoLoadError: false,
        highRiskInvalid: false,
        goodsLoading: false,
        goodsLoadError: false,
        query: {},
        trackVisible: false,
        trackHeight: 2 * re.screenHeight,
        beShield: false,
        isUndisturbed: false,
        submitButtonText: '跟团购买',
        userHistoryOrderList: [],
        isBookmarked: false,
        freqShowStore: {
            luckyFreeOrderDialog: {
                show: false,
                showCount: 10,
                frequency: 2
            }
        },
        allActivityType: r.cm,
        SELF_PICK_COMMISSIONSTATUS: s.S,
        selfPickCommissionStatus: 0,
        currentHelpSellStatus: r.cn,
        canHelpSell: false,
        showHelpSellRecord: false,
        ownSellRecord: {},
        shareSellHasAccount: true,
        prizeCount: 5,
        endTime: 0,
        serverTime: 0,
        startTime: 0,
        showHelpSellBtn: false,
        isSubscribed: false,
        supplyTips: '',
        searchGoodsId: '',
        bgUrl: '',
        themeBgUrl: '',
        groupHeadBgUrl: '',
        groupHeadBackgroundList: [],
        activityPrice: '',
        groupHeadBackgroundListV2: [],
        firstOrderPromiseEntryInfo: {},
        hasLogin: false,
        isFollowing: false,
        vipEntryInfo: {
            visible: false,
            hasVipRule: false,
            isVip: false,
            discount: 0,
            vipLevel: 0,
            maxDiscount: 0,
            vipRuleStatus: null
        },
        pointMallEntryInfo: {
            visible: false,
            status: null
        },
        shouldRefresh: false,
        pageSn: r.f1.page_sn,
        showGoodsStockType: v.S.LIMIT_20_SHOW,
        shareConfig: {
            shareScene: 8,
            shareType: r.ef.TIMELINE,
            collectionActivityNo: ''
        },
        widgetNumber: 0,
        fixedIconInfo: {
            siteManage: false,
            lwWidget: false,
            showFixedCoupon: false,
            fissionCoupon: false,
            luckyFreeOrder: false
        },
        discountInfoList: [],
        curUserTotalIncome: 0,
        isSiteManagerDistribution: false,
        isShareHelpSellActivity: false,
        popUps: false,
        showOpenPacket: false,
        canReceiveCoupon: false,
        hasValidCoupon: false,
        couponInfo: {},
        maxCouponAmount: '',
        lwDisplayType: 0,
        lwChance: 0,
        lwStatus: 0,
        lwPrizelist: [],
        lwOrderChance: 0,
        lwMyPrize: [],
        lwCurPrize: {},
        wheelId: '',
        lwDialog: false,
        lwPrizeDialog: false,
        showLwPopDialog: false,
        aggregationDialog: false,
        aggregationList: [],
        receivedAggregateCoupon: false,
        riskManagementArticle: '',
        hasHSProtocol: false,
        canPartHelpSell: void 0,
        needsCheckMinPrice: true,
        canMultiLevelHelpSell: false,
        canComment: s.C.CAN,
        showCommentOrder: s.c.TIME,
        canCommentRole: s.d.ALL,
        commentSettingType: s.e.NORMAL,
        currUserCanComment: true,
        bubbleList: [],
        showShare: false,
        goodsShareImage: '',
        goodsShareTitle: '',
        showRedPacketPop: false,
        redPacketType: null,
        packetList: [],
        ownerFansNum: '',
        ownerHisOrderNum: '',
        RED_PACKET_TYPE: r.W,
        canReceiveFirstCoupon: false,
        validFirstCoupon: false,
        mallCouponVO: null,
        groupRedPacketNumInfo: null,
        commissionConfigType: y.C.UNSET,
        isFromFriendCircle: false,
        rawActivityNo: '',
        recommendHelpSellDialogVisible: false,
        expressList: [],
        mallEntranceSetting: {},
        watermark: {},
        backendDrawPoster: false,
        isSetCustomText: false,
        showHelpSellGuideDialog: false,
        showApplyHelpSellGuideDialog: false,
        chainListActive: false,
        showInviteGroupAdminDialog: false,
        groupAdminInviterInfo: {},
        supplyIntroPreviewVo: {},
        helpSellApplyIsUnderReview: false,
        canLeapToOrder: false,
        canMultiSkuLeapToOrder: false,
        canFastOrder: false,
        quickPayCheckoutInfo: {
            show: false
        },
        disableDefaultSpec: false,
        shopCartBarEmptyText: '暂无选购商品',
        subActivityTypeTag: '',
        publicPraiseInfo: {},
        goodsLimitBuyNum: u.L,
        HELP_SELL_RELATION_TYPE: r.cu,
        hidePositiveInfo: false,
        activityTopBgUrl: '',
        showSkeletonImg: true,
        supportExpress: false,
        collectionActivityNo: '',
        subActivityType: r.S.NORMAL,
        isHelpSellAct: false,
        auditHelpSell: false,
        showSupplyLimitModal: false,
        globalFirstCouponPop: false,
        originUserNo: '',
        helpSellCopyActivity: null,
        isShare: 1,
        minPrice: '',
        minPriceType: null,
        minPiece: 0,
        wheelStyle: null,
        customDisplayText: null,
        showOrderChainList: false,
        title: '',
        goodsInfoWithSkuVoList: [],
        shareGoodsId: null,
        orderGroupSn: null,
        isGroupBuy: null,
        allowPartGoodsHelpSell: false,
        isFromOfficialHelpSellActivityList: false,
        activityType: r.cm.NORMAL,
        isCopyHelpSell: false,
        showNormalChainListWithNoHelpRecord: false,
        showXCMaterialIcon: false,
        skeletonStyle: 1,
        inputCouponInfo: {
            receiveStatus: -1
        },
        pointShareData: {},
        thumbBgUrl: '',
        isPreLoadFinishLoading: false,
        showPartialSkeletonImg: false,
        canOneCreateHelpSell: false,
        activityIsSoldOut: false,
        firstPageRanderFinish: false,
        scrollToGoodsAndRenderFirst: false,
        needCheckItems: r.c8,
        collectionSiteList: [],
        effectPromiseInfo: {},
        canReceiveSuperiseCoupon: false,
        hasRelation: false,
        isLocalLivingActivity: false,
        canMultiCopyHs: false,
        isCopy: 0,
        isSecondCopyHelpSell: false,
        isShowHelpSellRank: false,
        multiCopyHs: r.co.NOT,
        recHelpSellRate: 0,
        pageViewCount: 0,
        participateCount: 0,
        followTips: '',
        followTemplateData: {},
        isInDoubleEleven: false,
        hasDoubleElevenActivity: false,
        showSubscribeCaptainDialog: false,
        groupHelpSellAward: void 0,
        barrageList: [],
        followOrderChainList: [],
        followGroupOrderChainList: [],
        firstPageOfTopGoods: [],
        pageShow: true,
        showBarrageEntry: false,
        assistOrderFreeSn: '',
        showLuckyOrderDialog: false,
        fissionDiscountAmount: 0,
        shareMarketingSn: '',
        roomId: '',
        showShareTips: false,
        subShareParams: {},
        hotSaleOrderTip: '',
        areaFoodRisk: false
    },
    observers: {
        isBookmarked() {
            var { collectionActivityNo: e, isBookmarked: t } = this;
            (0, r.jT)(e, {
                isBookmarked: t
            });
        }
    },
    methods: {
        _L: (0, r.bX)(function () {
            (0, r.dy)();
        }, 1000),
        _M() {
            try {
                var { collectionActivityNo: e, collection_activity_no: i } = this.$query;
                var o = e || i || '';
                var a = (0, r.jX)(r.L.activity);
                if (a && (0, r.jY)(a)) {
                    var s = Date.now();
                    this.isUseLocalCachePreRender = true;
                    a.then((e) => {
                        this.perfLoggerFileds.jumpReqWaitDuration = Date.now() - s;
                        if (null == e ? void 0 : e.result) {
                            var i = e.result;
                            var { baseGroupExpressList: a, activityNo: n, userNo: c } = i;
                            var l = (a || []).map((e) => (null == e ? void 0 : e.expressName));
                            var u = this._CS(c);
                            if (u && o === n && !this.reqActivityInfoFinish) {
                                var { organizer: h, isFollowing: p } = u;
                                this.abF(
                                    t(
                                        t({}, i),
                                        {},
                                        {
                                            isSubscribe: p,
                                            captainData: u,
                                            expressNames: l,
                                            organizer: h,
                                            isFromIndexJump: true,
                                            activityNo: n
                                        }
                                    )
                                );
                            }
                        }
                        (0, r.jZ)(r.L.activity);
                    }).catch(() => {
                        (0, r.jZ)(r.L.activity);
                    });
                } else {
                    var n = this.U(339);
                    var { ownerUserNo: c, ownerAvatar: l, ownerNickName: u, activityStatus: h, expressTypeList: d, startAt: g, endAt: m, activityNo: y } = n;
                    var v = this._CS(c);
                    if (v && o === y) {
                        var { organizer: f } = v;
                        f.avatar = l || f.avatar;
                        f.userName = u || f.userName;
                        var _ = null == d ? void 0 : d.map((e) => p.E[e]).filter((e) => !!e);
                        this.abF(
                            t(
                                t({}, n),
                                {},
                                {
                                    captainData: v,
                                    expressNames: _,
                                    startTime: g,
                                    status: h,
                                    endTime: m,
                                    organizer: f
                                }
                            )
                        );
                    }
                }
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                this.$infoByBatch({
                    msg: 'init data from nav error',
                    data: e
                });
            }
        },
        _O(e) {
            var { helpSellCopyActivity: t, canMultiCopyHs: i, multiCopyHs: o, activityType: a, canMultiLevelHelpSell: s, organizer: n } = e;
            var { helpSellRelationType: c, recommendCommissionRate: l = 0 } = t || {};
            var u = i && o === r.co.SECOND && t && t.status;
            var h = (a === r.cm.DISTRIBUTION && t && t.status) || u;
            var p = h || (a === r.cm.SHRAE_HELP_SELL && t && t.status === r.cn.HAS_SHARE_SELL) || (s && a === r.cm.DISTRIBUTION_HELPER && t && t.status === r.cn.HAS_SHARE_SELL);
            return {
                isSecondCopyHelpSell: u,
                isCopyHelpSell: h,
                isHelpSellAct: p,
                showHelpSellBtn: p && l > 0 && n.userNo && c !== r.cu.COMMUNITY && c !== r.cu.ONE_FOR_DELIVERY
            };
        },
        onLoadNoLogin(e) {
            (0, r.g2)();
            this.timelineQuery = (0, r.dB)(e) || {};
            1154 === getApp().globalData.$scene
                ? ((0, r.K)({
                      type: 'share_to_friend_circle',
                      tags: {
                          shareToFriendCircle: 'openSimpleActivity'
                      }
                  }),
                  this.s({
                      rawActivityNo: e.collection_activity_no
                  }),
                  this.s({
                      isFromFriendCircle: true
                  }))
                : this.timelineQuery.is_to_activity &&
                  (0, r.K)({
                      type: 'share_to_friend_circle',
                      tags: {
                          shareToFriendCircle: 'openActivity'
                      }
                  });
            this.s({
                query: e
            });
            this.goodsInfoWithSkuVoList = [];
        },
        _overWriteFormatTicketResult(e, i) {
            var { activity_no: o, share_scene: a, extra: s, share_user_no: n } = e;
            var c = (0, r.aN)((0, r.k)(e, 'transparent_params') || {});
            var l = t(
                t({}, c),
                {},
                {
                    collection_activity_no: o,
                    share_scene: a
                }
            );
            var { _x_group_user_no: u = '' } = c;
            this.staticData.sceneTicket = i;
            this.helpSellActShareScene = a;
            if (25 !== a && s && s.goods_id) {
                Object.assign(l, {
                    goods_id: s && s.goods_id
                });
            }
            if (s && s.share_mission_sn) {
                Object.assign(l, {
                    share_mission_sn: s && s.share_mission_sn
                });
            }
            if (!u && n) {
                Object.assign(l, {
                    _x_group_user_no: n
                });
                this.i({
                    _x_group_user_no: n
                });
            }
            this.scene = a || this.scene;
            if (n) {
                Object.assign(l, {
                    ref_share_user_no: n
                });
            }
            return l;
        },
        onSign() {
            this.onLoadTime = Date.now();
            this.$eventChannel.on('refresh', () => {
                this._onLoad();
            });
            this._onLoad();
        },
        _onLoad: (0, r._)(function () {
            var that = this;
            var i = (that.$query || {}).can_manager_help_sell;
            var o = (0, r.g5)();
            if (!i && o) {
                that.$switchUserNo(o);
            }
            var a = that.$query;
            that.needRenderGoodsFirst = '1' === a.scroll_to_goods_and_render_first;
            var s = a.collectionActivityNo || a.collection_activity_no || '';
            if (s) {
                that.s({
                    groupHeadBackgroundNewVersion: (0, r.j$)(s)
                });
            }
            that.needRenderGoodsFirst || that._M();
            var { ref_share_channel: n, refer_page_name: c, share_scene: l, skeleton_style: u, _x_custom_ticket: h, event_no: p, tx_cps_id: d } = that.$query;
            that.s({
                skeletonStyle: u ? +u : 1
            });
            if ('mmxc_app' === n) {
                5 == +l
                    ? that.$impr({
                          page_el_sn: 6906337
                      })
                    : that.$impr({
                          page_el_sn: 6906336
                      });
            }
            var g = !!a.from_official_help_sell_activity_list;
            var m = a.ticket || '';
            var y = a.scene || '';
            var v = a.goods_id;
            var f = a._x_group_user_no || a.share_user_no || a.shareUserNo || '';
            var { order_group_sn: _, from_recommend_panel: S } = that.$query;
            var C = a.ref_share_user_no || '';
            var k = a.share_mission_sn || '';
            if ('poster' === n) {
                if ('0fqssd46h-D15ot5K3v2B0QGK26sQ13A' === s) {
                    (s = '0rp9623r1-D15ot5K3v2B0QGK26sQ13A'), (that.$query.collection_activity_no = s), (that.$query.collectionActivityNo = s);
                }
                that.s({
                    query: that.$query
                });
            }
            if (f) {
                that.i({
                    _x_group_user_no: f
                });
            }
            if (d) {
                that.i({
                    _x_rec_universal_src: '96'
                });
            }
            return (0, r.d)(
                function () {
                    if (m) {
                        return (0, r.f)(that.querySceneInfo(m).catch(r.e), function (t) {
                            if (t) {
                                var { activityNo: i, extra: o, shareScene: a } = t;
                                var n = (0, r.hx)((0, r.k)(t, 'transparentParams') || {});
                                var { _x_group_user_no: c = '' } = n;
                                f = c;
                                Object.assign(that.$query, (0, r.aN)(n));
                                that.s({
                                    query: that.$query
                                });
                                s = i || s;
                                if (25 !== a) {
                                    v = v || (o && o.goodsId) || '';
                                }
                                that.helpSellActShareScene = a;
                                if (!c && t.shareUserNo) {
                                    f = t.shareUserNo;
                                    that.i({
                                        _x_group_user_no: f
                                    });
                                }
                                that.scene = a || that.scene;
                                if (t.shareUserNo) {
                                    C = t.shareUserNo;
                                }
                            }
                        });
                    }
                },
                function () {
                    var i = false;
                    s = s || y;
                    that.query = {
                        collectionActivityNo: s,
                        ticket: that.staticData.sceneTicket || m || '',
                        searchGoodsId: v,
                        shareUserNo: f,
                        refShareUserNo: C,
                        isFromOfficialHelpSellActivityList: g,
                        order_group_sn: _ || '',
                        shareMissionSn: k,
                        refShareChannel: n,
                        fromRecommendPanel: !!S,
                        referPageName: c,
                        isFromOfficialAccount: !!a._x_sid,
                        exCustomTicket: h,
                        eventNo: p,
                        txCpsId: d || ''
                    };
                    that.$prepareShare({
                        card: {
                            imageUrl: r.et,
                            title: r.gj,
                            path: r.L.activity,
                            params: {
                                collection_activity_no: s
                            },
                            trackShareStatus: 'failure'
                        }
                    });
                    return (0, r.d)(
                        function () {
                            if (!that.query.collectionActivityNo) {
                                that.$queryTicketErrMsg ||
                                    (0, r.aJ)({
                                        msg: 'activity: no collectionActivityNo',
                                        data: that.$query
                                    });
                                return (0, r.f)(
                                    (0, r.aj)({
                                        title: that.$queryTicketErrMsg || '没有团号'
                                    }),
                                    function () {
                                        (0, r.bk)({
                                            url: r.L.index
                                        });
                                        i = true;
                                    }
                                );
                            }
                        },
                        function (o) {
                            if (i) {
                                return o;
                            }
                            var a = !!(0, r.eS)();
                            that.s({
                                hasLogin: a,
                                collectionActivityNo: s
                            });
                            if (that.needRenderGoodsFirst) {
                                that.goodsListRequestPromise = that.$baseRequest(
                                    t(
                                        t({}, L.g),
                                        {},
                                        {
                                            timeout: 20000,
                                            auth: false,
                                            data: {
                                                collectionActivityNo: s,
                                                ticket: that.staticData.sceneTicket || m || '',
                                                srcShareUserNo: that.query.shareUserNo || '',
                                                refShareUserNo: that.query.refShareUserNo || ''
                                            }
                                        }
                                    )
                                );
                            }
                            that.init(() => {
                                var t;
                                if ('1' === that.$query.scroll_to_goods) {
                                    that.scrollToGoods(false);
                                }
                                if (that.$query.first_jump_from) {
                                    r.J.triggerOnce(303, {
                                        type: 'c',
                                        referPageID: that.$query.first_jump_from
                                    });
                                }
                                null === (t = uni.preloadWebview) || void 0 === t || t.call(wx);
                                that._P();
                            });
                            r.J.cancel(156);
                            r.J.listen(156, (t) => {
                                if (t) {
                                    uni.startPullDownRefresh();
                                }
                            });
                            that.$setBizSn(that.query.collectionActivityNo);
                            that.pageLoaded = true;
                            if (0 === (that.$query.first_jump_from || '').indexOf('' + r.bA.page_sn)) {
                                r.J.triggerOnce(297, s);
                            }
                            that._Y('load');
                        }
                    );
                }
            );
        }),
        _P: (0, r._)(function () {
            var e;
            var that = this;
            var { ref_share_channel: i, refer_page_name: o, _x_sid: a, msgid: s, from: n, appmsg_compact_url: c, openid: l, encrypt_code: u, card_id: h } = that.$query;
            var { activityType: p, subActivityType: d } = that;
            var g = '';
            if (s) {
                var m = /[\d]+-msg-([\d]+)-.*?_(.*)$/g.exec(s);
                g = (null == m ? void 0 : m[1]) || '';
            }
            var y = 'copy_url' === n ? 'copy_url' : '';
            var v = 'favor' === n ? 'favorite' : '';
            var f = /^https?:\/\//.test(c || '') ? 'public_account' : '';
            var _ = {
                cp: 'ktt_activity_v2',
                activityType: p,
                subActivityType: d,
                entranceOfActivity: i || a || g || o || y || v || f || (l && u && h ? 'wechat_card' : '') || 'others',
                entranceOfActivityType: i ? 'share' : a ? 'sid' : g ? 'msgId' : o ? 'refer' : 'others'
            };
            return (0, r.d)(
                function () {
                    if (d === r.S.COMMUNITY_PUBLIC) {
                        return (0, r.A)(G.q, function (t) {
                            var { cityName: i, provinceName: o } = (null === (e = t || {}) || void 0 === e ? void 0 : e.result) || {};
                            Object.assign(_, {
                                cityName: i,
                                provinceName: o
                            });
                        });
                    }
                },
                function () {
                    if ('others' === _.entranceOfActivity) {
                        that.$info({
                            msg: 'activity others entry',
                            data: that.$query
                        });
                    }
                    (0, r.K)({
                        type: 'pv',
                        tags: _
                    });
                }
            );
        }),
        init: (0, r._)(function (e) {
            var that = this;
            that.callBackAfterInitGoods = e;
            that.jz();
            that.grayAndLeoSyncPromise = Promise.all([
                r.E.call(that).getStore(),
                (0, r.bg)().getConfig(),
                that.getActivityLevelGray(that.query.collectionActivityNo),
                that.inviteHelpSellers().catch(r.e)
            ]).catch(r.e);
            that.abL();
            that.abM();
            return (0, r.f)(
                that
                    .initData({
                        isInit: true,
                        callBackAfterInitGoods: e
                    })
                    .catch(r.e),
                function () {
                    that.sZ();
                    that.queryMyAdminPerm(false, () => {
                        that.an();
                    });
                    that._R();
                    that.abH();
                    var { organizer: { userNo: e = '', liveStatus: i } = {} } = that;
                    return (0, r.f)(that.initContactUrl(e), function () {
                        if (e) {
                            that.CZ(e);
                            if (1 === i) {
                                that.C1(e);
                            }
                        }
                        that._Q();
                        that.s({
                            enterpriseWeChatContactUrl: that.enterpriseWeChatContactUrl
                        });
                        that.perfLoggerTimer = setTimeout(() => {
                            that._0();
                        }, 2000);
                    });
                }
            );
        }),
        _Q: (0, r._)(function () {
            var that = this;
            return (0, r.G)(
                (0, r.o)(function () {
                    var { isFollowing: t } = that;
                    return (0, r.D)(function () {
                        if (t) {
                            return (0, r.f)(that.getCloudStorage(102).catch(r.e), function (t) {
                                t = t || {};
                                var { lastShowTime: i = 0, captainShowMap: o = {} } = t;
                                return (0, r.A)(r.aX, function (a) {
                                    var s = false;
                                    that.captainShowSubscribeData = t;
                                    if (!i || i + 86400000 < a) {
                                        var { organizer: n } = that;
                                        var c = o[n.userNo];
                                        if (c) {
                                            var { showCnt: l = 0 } = c;
                                            if (l < 1) {
                                                s = true;
                                            }
                                        } else {
                                            s = true;
                                        }
                                    }
                                    return (0, r.A)(r.F, function (t) {
                                        var { startActivityAllAccept: i } = t;
                                        if (!i && s) {
                                            that.showBackSubscribeDialog = true;
                                        }
                                    });
                                });
                            });
                        }
                    });
                }, r.q)
            );
        }),
        _R() {
            if (this.isHelpSellAct) {
                this.loadFeaturedMaterial({
                    activityNo: this.query.collectionActivityNo
                });
            }
        },
        sZ() {
            var { shareTrackingInfo: e, showHelpSellBtn: t } = this;
            this.$impr({
                page_el_sn: e.chat
            });
            this.$impr({
                page_el_sn: e.share
            });
            this.$impr({
                page_el_sn: e.poster
            });
            this.$impr({
                page_el_sn: 3543357,
                extParams: {
                    activity_no: this.query.collectionActivityNo
                }
            });
            if (t) {
                this.$impr({
                    page_el_sn: e.recommend
                });
            }
        },
        onUnload() {
            this.$nextTick(() => {
                var e;
                r.J.cancel('payResult');
                r.J.cancel('checkoutDestroy');
                r.J.cancel(156);
                r.J.trigger(355, {
                    isBookmarked: this.isBookmarked,
                    activityNo: this.collectionActivityNo
                });
                if (this.cancelOnSocketPush) {
                    this.cancelOnSocketPush();
                }
                if (this.cancelSubscribeStatus) {
                    this.cancelSubscribeStatus();
                }
                if (r.w.offCopyUrl) {
                    r.w.offCopyUrl();
                }
                this._abE();
                this._0();
                this.finishFirstScreenRender || this._Y('quit');
                (0, r.jZ)(r.L.activity);
                null === (e = this.activityTabObserver) || void 0 === e || e.disconnect();
                this.goodsListRequestPromise = null;
                if (this.skeletonBackupTimer) {
                    clearTimeout(this.skeletonBackupTimer);
                }
            });
        },
        onHide() {
            this.$nextTick(() => {
                this._abE();
            });
            this.s({
                pageShow: false
            });
        },
        onPageScroll(e) {
            var { scrollTop: t } = e;
            this._S(t);
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
            if (this.activityComponent) {
                this.activityComponent.handleScrollTop(t);
            }
        },
        _S: (0, r.bV)(function (e) {
            var { showBarrageEntry: t } = this;
            e > 850 && !t
                ? this.s({
                      showBarrageEntry: true
                  })
                : e < 850 &&
                  t &&
                  this.s({
                      showBarrageEntry: false
                  });
            if (e > 20) {
                this.s({
                    showShareTips: false
                });
            }
        }, 100),
        querySceneInfo: (0, r._)(function (e) {
            return (0, r.b)(
                t(
                    t({}, I.q),
                    {},
                    {
                        timeout: 20000,
                        noSignRetry: true,
                        data: {
                            ticket: e
                        }
                    }
                )
            ).catch((e) => {
                throw e;
            });
        }),
        inviteHelpSellers: (0, r._)(function () {
            var that = this;
            var { ticket: t } = that.query;
            var i = Number(that.helpSellActShareScene);
            if ([6, 5, 20].indexOf(i) > -1 && t) {
                return (0, r.D)(function () {
                    return (0, r.a8)(20 === i ? that._gd() : that._inviteHelpSellers());
                });
            }
        }),
        gf(e) {
            var { errorCode: t, errorMsg: i } = e || {};
            390001 === t
                ? this.s({
                      showSupplyLimitModal: true
                  })
                : 390003 === t &&
                  this.$showToast({
                      title: i
                  });
        },
        _gd: (0, r._)(function () {
            var that = this;
            var { ticket: i, collectionActivityNo: o } = that.query;
            return (0, r.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s.k),
                            {},
                            {
                                data: {
                                    ticket: i,
                                    collectionActivityNo: o
                                }
                            }
                        )
                    )
                    .catch((t) => {
                        that.gf(t);
                    }),
                function (t) {
                    t = t || {};
                    var { isAccepted: i } = t.result || {};
                    (i !== k.R.CAN_SELL && i !== k.R.FIRST_ACCEPT) ||
                        that.s({
                            canHelpSell: true,
                            isAcceptedRecoHelpSell: i
                        });
                }
            );
        }),
        _inviteHelpSellers: (0, r._)(function () {
            var that = this;
            var { ticket: i, collectionActivityNo: o } = that.query;
            return (0, r.f)(
                (0, r.b)(
                    t(
                        t({}, b.h),
                        {},
                        {
                            timeout: 20000,
                            noSignRetry: true,
                            data: {
                                ticket: i,
                                collectionActivityNo: o
                            }
                        }
                    )
                ).catch((t) => {
                    that.gf(t);
                }),
                function (t) {
                    var { isAccepted: o, isNotDesignateUser: a } = t || {};
                    return (0, r.D)(function () {
                        if (o !== S.A.FIRST_ACCEPT) {
                            return (0, r.D)(function () {
                                if (o !== S.A.NEED_AUDIT) {
                                    return (0, r.D)(function () {
                                        if (a === C.I) {
                                            return (0, r.a8)(
                                                (0, r.aj)({
                                                    title: '您暂无该团帮卖权限，去看看其他团吧'
                                                })
                                            );
                                        }
                                    });
                                }
                                that.s({
                                    helpSellTicket: i,
                                    auditHelpSell: true
                                });
                            });
                        }
                        that.s({
                            canHelpSell: true
                        });
                    });
                }
            );
        }),
        bC() {
            this.s({
                auditHelpSell: false,
                isFromApplyHelpSell: false
            });
        },
        chatGetUnreadRedPoint() {
            var {
                organizer: { userNo: e = '' }
            } = this;
            if (e) {
                (0, l.c)({
                    otherIsB: true,
                    userNo: e
                })
                    .then((e) => {
                        var t = (e = e || {}).unreadCount;
                        isNaN(t) ||
                            this.s({
                                allUnReadCount: t,
                                isUndisturbed: e.isUndisturbed
                            });
                    })
                    .catch(r.e);
            }
        },
        initData: (0, r._)(function (e) {
            var { isInit: i = false, callBackAfterInitGoods: o } = void 0 === e ? {} : e;
            var that = this;
            that.pageNumber = 1;
            that.sellPageNum = 1;
            var s = !!(0, r.eS)();
            return (0, r.f)(
                that.loadActivity({
                    isInit: i,
                    callBackAfterInitGoods: o
                }),
                function () {
                    return (0, r.d)(
                        function () {
                            if (s) {
                                var {
                                    shareTrackingInfo: e,
                                    canHelpSell: i,
                                    showSupplyLimitModal: o,
                                    auditHelpSell: n,
                                    popUps: c,
                                    userInfo: l,
                                    organizer: u,
                                    lwDisplayType: h,
                                    canReceiveFirstCoupon: p,
                                    aggregationDialog: d,
                                    showRedPacketPop: g,
                                    showVirtualGoodsBlock: m,
                                    showInviteGroupAdminDialog: y,
                                    globalFirstCouponPop: v,
                                    inputCouponInfo: f,
                                    assistOrderFreeSn: _
                                } = that;
                                if (that.isHelpSellAct) {
                                    that.__();
                                }
                                that.abs();
                                that.queryReceiveCouponList();
                                return (0, r.d)(
                                    function () {
                                        if (
                                            !(
                                                i ||
                                                o ||
                                                n ||
                                                c ||
                                                (l.userNo && u.userNo && l.userNo === u.userNo) ||
                                                1 === h ||
                                                p ||
                                                d ||
                                                g ||
                                                m ||
                                                y ||
                                                v ||
                                                -1 !== f.receiveStatus
                                            )
                                        ) {
                                            return (0, r.D)(function () {
                                                if (_) {
                                                    return (0, r.f)(that.checkFrequencyShow('luckyFreeOrderDialog'), function () {
                                                        if (that.freqShowStore.luckyFreeOrderDialog.show) {
                                                            that.s({
                                                                showLuckyOrderDialog: true
                                                            });
                                                            that.hideFrequencyShow('luckyFreeOrderDialog');
                                                            that.addTask('facePopup');
                                                        }
                                                    });
                                                }
                                            });
                                        }
                                        that.addTask('facePopup');
                                    },
                                    function () {
                                        that.aC('facePopup');
                                        that.loadBubble(that.query.collectionActivityNo, {
                                            needCutName: true
                                        });
                                        setTimeout(() => {
                                            that.s({
                                                isFinishLoad: true
                                            });
                                        }, 1000);
                                        that.s({
                                            shareTrackingInfo: t(
                                                t({}, e),
                                                {},
                                                {
                                                    activityNo: that.query.collectionActivityNo
                                                }
                                            )
                                        });
                                        that.jv();
                                    }
                                );
                            }
                        },
                        function () {
                            that.chatGetUnreadRedPoint();
                            that.queryActCouponListToC();
                            that.cD({
                                imprTracking: 5494615,
                                confirmText: '返回团长主页',
                                onConfirm: () => {
                                    (0, r.dz)({
                                        url: r.L.captain,
                                        params: {
                                            user_no: that.organizer.userNo
                                        }
                                    });
                                }
                            });
                        }
                    );
                }
            );
        }),
        onShow() {
            (0, r.g3)(false);
            if (!this.isFromFriendCircle) {
                var e = !!(0, r.eS)();
                this.s({
                    hasLogin: e,
                    pageShow: true
                });
                this.chatGetUnreadRedPoint();
                if (this.loginBack) {
                    (0, r.eS)()
                        ? (this.initData(), (this.loginBack = false))
                        : (0, r.dz)({
                              url: r.L.index
                          });
                }
                if (this.wheelId) {
                    this.cx(this.wheelId);
                }
                if (this.hasShow) {
                    this._V();
                    this.ax();
                    this._T();
                }
            }
        },
        _T: (0, r._)(function () {
            var that = this;
            return (0, r.f)(that.settingBackSubscribeStatusChange([Q, X]), function (t) {
                var [i, o] = t;
                switch (that.showSubscribeType) {
                    case V.R.GOODS_FLASH_SALE:
                        if (o) {
                            that._U();
                        }
                        break;
                    case V.R.GROUP_START:
                        if (i) {
                            that._U();
                        }
                }
            });
        }),
        _U() {
            this.$showToast({
                title: '设置成功，请点击订阅'
            });
            this.s({
                showSupplyGroupSubscribeDialog: false
            });
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
            if (this.activityComponent) {
                this.activityComponent.switchSubscribeGuidePanel();
            }
        },
        handleReloadPage() {
            uni.startPullDownRefresh();
        },
        sU() {
            (0, r.dz)({
                url: r.L.index
            });
        },
        toggleStorageIcon() {
            var { widgetNumber: e } = this;
            if (e >= 2) {
                this.$click({
                    page_el_sn: 9161305
                });
            }
            this.s({
                widgetNumber: -e
            });
        },
        fixedIconShow(e) {
            var { widgetNumber: i, fixedIconInfo: o } = this;
            var r = t(t({}, o), e.detail);
            var a = Object.values(r).filter((e) => e);
            var s = i < 0 ? i : a.length;
            this.s({
                widgetNumber: s,
                fixedIconInfo: r
            });
            if (s >= 2 && i < 2) {
                this.$impr({
                    page_el_sn: 9161305
                });
            }
        },
        toGoodsLocation() {
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
            if (this.activityComponent) {
                this.activityComponent.scrollToGoodsAction();
            }
        },
        _V() {
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
            if (this.activityComponent) {
                this.activityComponent.loadGroupBuyData({
                    orderGroupSn: this.$query.order_group_sn
                });
            }
        },
        onPullDownRefresh: (0, r._)(function () {
            var that = this;
            if (that.query) {
                that.needRenderGoodsFirst = false;
                that.s({
                    scrollToGoodsAndRenderFirst: false
                });
                return (0, r.f)(that.initData(), function () {
                    that._V();
                    that._R();
                    setTimeout(() => {
                        uni.stopPullDownRefresh();
                    });
                    that.activityComponent || (that.activityComponent = that.zpSelectComponent('#activity-detail'));
                    if (that.activityComponent) {
                        that.activityComponent.refreshSecKillNum();
                    }
                });
            }
        }),
        _W(e) {
            if (void 0 === e) {
                e = {};
            }
            var { expressList: i = [], organizer: o = {}, goodsMaxPrice: a, goodsMinPrice: s } = e;
            var c = s === a ? r.N.price(s || 0, 100) : r.N.price(s || 0, 100) + '-' + r.N.price(a || 0, 100);
            var l = i.find((e) => e.expressType === r.bE.mention);
            var u = i.find((e) => [r.bE.express, r.bE.logistics].includes(e.expressType));
            var h = 0;
            var p = [];
            if (l && l.expressType === r.bE.mention) {
                h = l.selfPickCommissionStatus;
                p = l.collectionSiteList;
            }
            var d = (0, r.k)(e, 'helpSellCopyActivity.isDesignateToHelpSell');
            e.isDesignateToHelpSell = e.isDesignateToHelpSell || d;
            return t(
                t({}, e),
                {},
                {
                    expressNames: i.map((e) => e.expressName).filter((e) => !!e),
                    selfPickCommissionStatus: h,
                    collectionSiteList: p,
                    mallEntranceSetting: (0, n.f)(o.mallEntranceSetting),
                    supportExpress: !!u,
                    activityPrice: c
                }
            );
        },
        changeSubscribeStatus(e) {
            var { isSubscribed: t } = (0, r.g)(e);
            this.s({
                isFollowing: t
            });
        },
        _X(e) {
            var t = {};
            var i = [e].concat(this.originBarrageList).filter((e) => {
                var { type: i, content: o } = e;
                var r = 'text' === i ? t[o] : t[i];
                'text' === i ? (t[o] = true) : (t[i] = true);
                return !r;
            });
            this.originBarrageList = i;
        },
        loadActivityInfo: (0, r._)(function () {
            var i;
            var o = false;
            var that = this;
            var {
                collectionActivityNo: c,
                ticket: l,
                shareUserNo: u,
                refShareUserNo: h,
                searchGoodsId: p,
                isFromOfficialHelpSellActivityList: y,
                exCustomTicket: v,
                eventNo: f
            } = that.query;
            var S = Date.now();
            var C = '';
            var { auditHelpSell: k, canHelpSell: T } = that;
            var { submitButtonText: b, shopCartBarEmptyText: A, subActivityTypeTag: I } = that;
            that.s({
                beShield: false,
                activityInfoLoadError: false
            });
            return (0, r.n)(
                (0, r.o)(
                    function () {
                        var e = that.$baseRequest(
                            t(
                                t({}, F.g),
                                {},
                                {
                                    noErrorToast: true,
                                    timeout: 20000,
                                    data: {
                                        collectionActivityNo: c,
                                        ticket: l,
                                        srcShareUserNo: u,
                                        refShareUserNo: h,
                                        customTicket: v
                                    }
                                }
                            )
                        );
                        that.goodsListRequestPromise ||
                            (that.goodsListRequestPromise = that.$baseRequest(
                                t(
                                    t({}, L.g),
                                    {},
                                    {
                                        timeout: 20000,
                                        auth: false,
                                        data: {
                                            collectionActivityNo: c,
                                            ticket: l,
                                            srcShareUserNo: u,
                                            refShareUserNo: h
                                        }
                                    }
                                )
                            ));
                        return (0, r.f)(e, function (e) {
                            C = e;
                            that.perfLoggerFileds.activityInfoReqDuration = Date.now() - S;
                            that.reqActivityInfoFinish = true;
                        });
                    },
                    function (e) {
                        that.reqActivityInfoFinish = true;
                        that.goodsListRequestPromise = null;
                        return (0, r.d)(
                            function () {
                                if (440001 !== e.errorCode) {
                                    return (0, r.D)(function () {
                                        if (void 0 !== e.errorCode && 54001 !== e.errorCode && 971001 !== e.errorCode) {
                                            return (0, r.D)(function () {
                                                if (e.errorCode !== s.E.BE_SHIELD_ERROR_CODE) {
                                                    return (0, r.D)(function () {
                                                        if (!(0, r.k1)()) {
                                                            return (0, r.D)(function () {
                                                                if (s.E.B_CAPTAIN_FORBIDEND !== e.errorCode) {
                                                                    (0, r.K)({
                                                                        type: 'risk_error_msg',
                                                                        tags: {
                                                                            riskErrorMsg: 'C'
                                                                        }
                                                                    });
                                                                    var t = (0, r.k)(e, 'errorMsg');
                                                                    var i = (0, r.k)(e, 'errorCode');
                                                                    return (0, r.d)(
                                                                        function () {
                                                                            if (t) {
                                                                                return (0, r.a8)(
                                                                                    (0, r.aj)({
                                                                                        title: t
                                                                                    })
                                                                                );
                                                                            }
                                                                        },
                                                                        function () {
                                                                            if (40001 !== i) {
                                                                                (0, r.an)();
                                                                            }
                                                                            if (e.errorCode === s.E.C_CAPTAIN_FORBIDEND) {
                                                                                that.$impr({
                                                                                    page_el_sn: 7900215,
                                                                                    extParams: {
                                                                                        activity_no: c
                                                                                    }
                                                                                });
                                                                            }
                                                                        }
                                                                    );
                                                                }
                                                                that.s({
                                                                    riskErrorMsg: e.errorMsg || '账户异常',
                                                                    showPartialSkeletonImg: false
                                                                });
                                                                (0, r.K)({
                                                                    type: 'risk_error_msg',
                                                                    tags: {
                                                                        riskErrorMsg: 'B'
                                                                    }
                                                                });
                                                                that.$impr({
                                                                    page_el_sn: 6860459
                                                                });
                                                            });
                                                        }
                                                    });
                                                }
                                                that.s({
                                                    beShield: true,
                                                    showPartialSkeletonImg: false
                                                });
                                            });
                                        }
                                        971001 === e.errorCode
                                            ? that.G()
                                            : (that.s({
                                                  activityInfoLoadError: true,
                                                  showPartialSkeletonImg: false
                                              }),
                                              (that.activityComponent = null));
                                    });
                                }
                                that.s({
                                    highRiskInvalid: true
                                });
                            },
                            function () {
                                that.$error({
                                    e: e,
                                    msg: 'loadActivityInfo fail'
                                });
                                var t = Promise.reject(e);
                                o = true;
                                return t;
                            }
                        );
                    }
                ),
                function (u) {
                    if (o) {
                        return u;
                    }
                    var {
                        organizer: h,
                        endTime: v,
                        startTime: S,
                        isSubscribed: L,
                        status: w,
                        imageTextVos: P,
                        serverTime: R,
                        title: D,
                        createTime: O,
                        isShare: E,
                        minPrice: q,
                        minPriceType: H,
                        minPiece: x,
                        needsCheckMinPrice: G,
                        isCopy: U,
                        storeList: F,
                        storeNum: B,
                        followShowType: V,
                        liveInfo: j = {},
                        liveInfoV2VO: z = {},
                        activityType: W,
                        subActivityType: Y,
                        helpSellCopyActivity: K,
                        supplyTips: Q = '',
                        expressNames: X,
                        displayType: Z = r.bG.normal,
                        groupHeadBackgroundList: ee = [],
                        activityPrice: te = '',
                        groupHeadBackgroundListV2: ie = [],
                        firstOrderPromiseEntryInfo: oe = {},
                        saleShowType: re = 0,
                        showGoodsStockType: se,
                        isDesignateToHelpSell: ne,
                        selfPickCommissionStatus: ce = 0,
                        curUserTotalIncome: le = 0,
                        curUserActualIncome: ue = '',
                        collectionSiteList: he = [],
                        isDelayCommission: pe,
                        canComment: de = s.C.CAN,
                        showCommentOrder: ge = s.c.TIME,
                        canCommentRole: me = s.d.ALL,
                        commentSettingType: ye = s.e.NORMAL,
                        currUserCanComment: ve = true,
                        allowPartGoodsHelpSell: fe = false,
                        ownerFansNum: _e = '',
                        ownerHisOrderNum: Se = '',
                        isShowHelpSellRank: Ce = true,
                        supplyTypeList: ke,
                        selfPickCommissionType: Te,
                        originUserNo: be,
                        canMultiLevelHelpSell: Ae,
                        aggregateInfoList: Ie,
                        pointMallEntryInfo: Le,
                        vipEntryInfo: we,
                        participateCount: Ne,
                        pageViewCount: Pe,
                        multiOrderUserNum: Re,
                        expressList: De = [],
                        goodsInfoWithSkuVoList: Oe = [],
                        totalGoodsCnt: Ee = 1,
                        canLeapToOrder: qe = false,
                        canMultiCopyHs: He,
                        multiCopyHs: $e,
                        canOneCreateHelpSell: xe,
                        groupHelpSellAward: Me,
                        tagIdList: Ge,
                        activityTagVO: Ue,
                        isBookmarked: Fe,
                        servicePromiseInfo: Be,
                        relatedMmpMoments: Ve,
                        isCoronaGroup: je = false,
                        supportExpress: ze = false,
                        orderTagAtmosphereInfo: We,
                        canHalfScreenToOrder: Ye,
                        canFastOrder: Je,
                        followTips: Ke,
                        isInDoubleEleven: Qe,
                        hasDoubleElevenActivity: Xe,
                        isPreSell: Ze,
                        todaySoldCnt: et,
                        past7DaySoldCnt: tt,
                        hasOrderFromOwner: it,
                        groupHeadBackgroundNewVersion: ot,
                        assistOrderFreeSn: rt,
                        canCancelAcgOrder: at,
                        hotSaleOrderTip: st,
                        promiseLabelList: nt,
                        promotionLabelList: ct,
                        commentsLabelList: lt,
                        voucherTimeConfig: ut,
                        hasPermitLicence: ht,
                        areaFoodRisk: pt,
                        aigcVideo: dt
                    } = that._W(C.result || {});
                    var { fmtImageTextVos: gt, captainQrcodeList: mt, h: yt } = that.jM(P, Y);
                    that.imageTextVos = gt;
                    that.s({
                        showShareTips: !!st,
                        hotSaleOrderTip: st,
                        areaFoodRisk: !!pt
                    });
                    that.abP(Y);
                    if (Z !== r.bG.normal) {
                        (c || '').startsWith('LW_')
                            ? (0, r.an)()
                            : (0, r.bK)(c, {
                                  displayType: Z,
                                  isReload: true
                              });
                        return Promise.reject(
                            new Error({
                                message: '非正常团兜底跳转'
                            })
                        );
                    }
                    if (w === r.M.STOPPED) {
                        that.$impr({
                            page_el_sn: 7560873,
                            extParams: {
                                status: w
                            }
                        });
                    }
                    var vt = (that.$query || {}).can_manager_help_sell;
                    var ft = () => {
                        var e = that.$query;
                        if (1155 === getApp().globalData.$scene) {
                            e = {};
                        }
                        h.isGroupAdmin
                            ? ((e.scene_activity_no = c || ''), (e.scene_user_no = (0, r.ae)()))
                            : Object.assign(e, {
                                  scene_user_no: h.userNo
                              });
                        (0, r.dz)({
                            url: r.L.chainDetail,
                            params: t(
                                t({}, e),
                                {},
                                {
                                    collection_activity_no: c,
                                    searchGoodsId: p
                                }
                            )
                        });
                    };
                    return je
                        ? ((0, r.dz)({
                              url: r.L.signUpCheckout,
                              params: {
                                  collection_activity_no: c
                              }
                          }),
                          Promise.reject(
                              new Error({
                                  message: '疫情团重定向'
                              })
                          ))
                        : ((h.isAdmin || h.isGroupAdmin) && !vt) || that.userInfo.userNo === h.userNo
                        ? (ft(),
                          Promise.reject(
                              new Error({
                                  message: 'user is admin, 重定向到B端团详'
                              })
                          ))
                        : (that.userInfo.userNo ||
                              (0, r.bd)()
                                  .then((e) => {
                                      var { userNo: t } = e;
                                      if (t === h.userNo) {
                                          ft();
                                      }
                                  })
                                  .catch(r.e),
                          (0, r.f)(that.ai(), function () {
                              if ('false' === that.$query.is_share_authorize && !that.$query.is_from_chain && that.$query.from === s.h.COPY_URL) {
                                  (0, r.dz)({
                                      url: r.L.index
                                  });
                                  that.$error({
                                      msg: 'activity not allowed share'
                                  });
                                  return Promise.reject(
                                      new Error({
                                          message: 'activity not allowed share'
                                      })
                                  );
                              }
                              that.jN({
                                  from: s.h.COPY_URL,
                                  isShare: E,
                                  collectionActivityNo: c
                              });
                              if (w === r.M.DELETE) {
                                  that.s({
                                      status: w,
                                      organizer: h,
                                      showPartialSkeletonImg: false
                                  });
                                  return Promise.reject(
                                      new Error({
                                          message: 'activity deleted'
                                      })
                                  );
                              }
                              if ('37' === that.$query.scene && l) {
                                  that.abx(l);
                              }
                              if (!that.isSetCustomText && Y === r.S.SIGN_UP) {
                                  var o = s.w[Y];
                                  if (o) {
                                      b = '我要' + o.subActivityTypeText;
                                      A = o.shopCartBarEmptyText;
                                      I = o.subActivityTypeText;
                                  }
                              }
                              var { applyAuditStatus: u, recommendCommissionRate: p = 0, helpSellRelationType: Z } = K || {};
                              var { waterMarkSetting: je, supplyIntroPreviewVo: st } = h || {};
                              var pt = J({
                                  helpSellCopyActivity: K,
                                  auditHelpSell: k,
                                  canHelpSell: T
                              });
                              var vt = He && $e === r.co.SECOND && K && K.status;
                              var ft = (W === r.cm.DISTRIBUTION && K && K.status) || vt;
                              var _t = u === d.H.UNDER_REVIEW;
                              var St =
                                  ft ||
                                  (W === r.cm.SHRAE_HELP_SELL && K && K.status === r.cn.HAS_SHARE_SELL) ||
                                  (Ae && W === r.cm.DISTRIBUTION_HELPER && K && K.status === r.cn.HAS_SHARE_SELL);
                              var Ct = ft || (W === r.cm.SHRAE_HELP_SELL && K && K.status) || (Ae && W === r.cm.DISTRIBUTION_HELPER && K && K.status);
                              if (K && K.shareHelpSellTotalAmount) {
                                  K.shareHelpSellTotalAmount = r.N.price(K.shareHelpSellTotalAmount, 100);
                              }
                              var kt = K && K.status !== r.cn.NO_CAN_SELL && Ve;
                              that.isHelpSellAct = St;
                              ft || (!E && !St) ? (0, r.g2)() : (0, r.g4)();
                              if (St && ft) {
                                  that.getCheckItems(r.c8).then((e) => {
                                      that.s({
                                          hasHSProtocol: !!(null == e ? void 0 : e.length)
                                      });
                                  });
                              }
                              var Tt = null === (i = null == ee ? void 0 : ee[0]) || void 0 === i ? void 0 : i.imageUrl;
                              if (!that.isUseLocalCachePreRender && Tt) {
                                  (0, r.gS)(Tt);
                              }
                              var { saleCount: bt } = (null == Ue ? void 0 : Ue.hotSaleTagVO) || {};
                              var At = St && p > 0 && h.userNo && Z !== r.cu.COMMUNITY && Z !== r.cu.ONE_FOR_DELIVERY;
                              var It = ce === s.S.IS_SELLING || ce === s.S.HAS_ORDER;
                              var Lt = Date.now();
                              var wt = (null == Be ? void 0 : Be.effectPromiseInfo) || {};
                              var Nt = null == wt ? void 0 : wt.deliveryTimeType;
                              if (Nt) {
                                  if (Nt > g.E.Hours72) {
                                      (wt.deliveryTimeTypeDis = s.P[Nt]), (Be.effectPromiseInfo = wt);
                                  }
                                  if ([g.E.Hours24, g.E.Hours48, g.E.Hours72].includes(Nt)) {
                                      that._X({
                                          type: 'promise',
                                          content: m.E[Nt]
                                      });
                                  }
                              }
                              if (Pe && Pe >= 2) {
                                  var Pt = Math.floor(4 * Math.random());
                                  that._X({
                                      type: 'look',
                                      content: Pe,
                                      avatarList: ae.slice(Pt, Pt + 2)
                                  });
                              }
                              if (et && et > 10) {
                                  var Rt = Math.floor(4 * Math.random());
                                  that._X({
                                      type: 'buy',
                                      content: et,
                                      avatarList: ae.slice(Rt, Rt + 2)
                                  });
                              }
                              if (v > R && v - R < 172800000) {
                                  that._X({
                                      type: 'willEnd'
                                  });
                              }
                              if (tt && tt > 50) {
                                  var Dt = Math.floor(4 * Math.random());
                                  that._X({
                                      type: 'weekBuy',
                                      content: tt,
                                      avatarList: ae.slice(Dt, Dt + 2)
                                  });
                              }
                              if (it) {
                                  that._X({
                                      type: 'hasOrder'
                                  });
                              }
                              if (Re && Re >= 10) {
                                  var Ot = Math.floor(4 * Math.random());
                                  that._X({
                                      type: 'multiBuy',
                                      content: Re,
                                      avatarList: ae.slice(Ot, Ot + 2)
                                  });
                              }
                              var Et = (0, n.g)(je);
                              var qt = that.jL(Oe || []);
                              var { goodsInfo: Ht } = (0, $.b)({
                                  goodsInfo: (0, r.k)(Oe, '0') || {},
                                  serverTime: R,
                                  subActivityType: Y
                              });
                              that.$hideLoading();
                              return (0, r.d)(
                                  function () {
                                      if (that.needRenderGoodsFirst) {
                                          return (0, r.f)(
                                              that.$setDataAsync({
                                                  scrollToGoodsAndRenderFirst: true,
                                                  serverTime: R,
                                                  subActivityType: Y
                                              }),
                                              function () {
                                                  that.activityComponent || (that.activityComponent = that.zpSelectComponent('#activity-detail'));
                                                  if (that.activityComponent) {
                                                      that.activityComponent.s({
                                                          captainData: h
                                                      });
                                                  }
                                                  return (0, r.a8)(
                                                      that
                                                          .loadGoodsList({
                                                              isInit: true,
                                                              callBackAfterInitGoods: that.callBackAfterInitGoods || void 0
                                                          })
                                                          .catch((e) => {
                                                              that.$error({
                                                                  e: e,
                                                                  msg: 'loadActivity fail (renderFirst)'
                                                              });
                                                          })
                                                  );
                                              }
                                          );
                                      }
                                  },
                                  function () {
                                      return (0, r.f)(
                                          that.$setDataAsync(
                                              t(
                                                  t(
                                                      {
                                                          isFinishLoading: true,
                                                          isPreLoadFinishLoading: true,
                                                          collectionActivityNo: c,
                                                          organizer: h,
                                                          helpSellCopyActivity: K,
                                                          status: w,
                                                          effectPromiseInfo: wt,
                                                          activityTopBgUrl: Tt,
                                                          groupHeadBackgroundList: ee,
                                                          groupHeadBackgroundListV2: ie,
                                                          firstOrderPromiseEntryInfo: oe,
                                                          groupHeadBackgroundNewVersion: ot,
                                                          title: D,
                                                          isFollowing: h.subscribed,
                                                          ownerFansNum: _e,
                                                          ownerHisOrderNum: Se,
                                                          supplyIntroPreviewVo: st,
                                                          isHelpSellAct: St,
                                                          activityType: W,
                                                          hasRelation: Ct,
                                                          showXCMaterialIcon: kt,
                                                          showHelpSellBtn: At,
                                                          expressNames: X,
                                                          subActivityTypeTag: I,
                                                          isLocalLivingActivity: Y === r.S.LOCAL_LIFE,
                                                          showPartialSkeletonImg: true,
                                                          subActivityType: Y,
                                                          supportExpress: ze,
                                                          collectionSiteList: he,
                                                          totalGoodsCnt: Ee,
                                                          pageViewCount: Pe,
                                                          participateCount: Ne,
                                                          isSiteManagerDistribution: It,
                                                          canOneCreateHelpSell: xe,
                                                          isFromOfficialHelpSellActivityList: y,
                                                          isInDoubleEleven: Qe,
                                                          hasDoubleElevenActivity: Xe,
                                                          aggregateInfoList: Ie,
                                                          isPreSell: Ze,
                                                          canCancelAcgOrder: at,
                                                          firstPageOfTopGoods: qt,
                                                          watermark: Et,
                                                          recHelpSellRate: +((p || 0) / 1000).toFixed(1),
                                                          activityPrice: te,
                                                          promotionLabelList: ct,
                                                          commentsLabelList: lt,
                                                          firstGoodsInfoMap: e({}, Ht.goodsId, Ht)
                                                      },
                                                      (0, M.f)({
                                                          pointMallEntryInfo: Le,
                                                          vipEntryInfo: we
                                                      })
                                                  ),
                                                  that.formatAllPromoInfo(Ie, pt)
                                              )
                                          ),
                                          function () {
                                              that.firstPageRenderFinish(Lt);
                                              that.setInitActivityInfo({
                                                  imageTextVos: gt,
                                                  showGoodsStockType: se,
                                                  helpSellCopyActivity: K,
                                                  storeList: F,
                                                  storeNum: B,
                                                  collectionActivityNo: c,
                                                  watermark: Et,
                                                  shopCartBarEmptyText: A,
                                                  supplyTips: (Q || '').replace(/[\r\n]/g, '。'),
                                                  captainData: h,
                                                  servicePromiseInfo: Be,
                                                  captainQrcodeList: mt,
                                                  orderTagAtmosphereInfo: We,
                                                  originCreateTime: O,
                                                  createTime: (0, N.f)(O, R, !K || !K.status),
                                                  serverTime: R,
                                                  endTime: v,
                                                  startTime: S,
                                                  isInDoubleEleven: Qe,
                                                  hasDoubleElevenActivity: Xe,
                                                  hotSaleCnt: bt || 0,
                                                  isOverHeight: yt > 300,
                                                  assistOrderFreeSn: rt,
                                                  canLeapToBuy: Ye || qe || Je,
                                                  tagIdList: Ge,
                                                  isPreSell: Ze,
                                                  promiseLabelList: nt,
                                                  canCancelAcgOrder: at,
                                                  voucherTimeConfig: ut,
                                                  hasPermitLicence: ht,
                                                  aigcVideo: dt
                                              });
                                              return (0, r.d)(
                                                  function () {
                                                      if (that.grayAndLeoSyncPromise) {
                                                          var e = Date.now();
                                                          return (0, r.f)(that.grayAndLeoSyncPromise.catch(r.e), function () {
                                                              that.grayAndLeoSyncPromise = null;
                                                              that.perfLoggerFileds.graySync = Date.now() - e;
                                                          });
                                                      }
                                                  },
                                                  function () {
                                                      (0, r.k0)(c, !ot);
                                                      var e = that.formatLiveInfo({
                                                          liveInfo: j,
                                                          liveInfoV2VO: z,
                                                          imageTextVos: P,
                                                          organizer: h
                                                      });
                                                      that.setBottomWidgetState({
                                                          liveInfo: e
                                                      });
                                                      var i = {
                                                          isShare: E,
                                                          minPrice: q ? r.N.price(q, 100) : '',
                                                          minPiece: x || 0,
                                                          needsCheckMinPrice: G,
                                                          isDelayCommission: pe,
                                                          selfPickCommissionType: Te,
                                                          minPriceType: H,
                                                          isCopy: U,
                                                          liveInfo: e,
                                                          isCopyHelpSell: ft,
                                                          isSubscribed: L,
                                                          participateCount: Ne,
                                                          saleShowType: re,
                                                          selfPickCommissionStatus: ce,
                                                          curUserTotalIncome: le ? r.N.price(le, 100) : 0,
                                                          curUserActualIncome: ue,
                                                          canPartHelpSell: ne,
                                                          canComment: de,
                                                          showCommentOrder: ge,
                                                          canCommentRole: me,
                                                          commentSettingType: ye,
                                                          currUserCanComment: ve,
                                                          allowPartGoodsHelpSell: fe,
                                                          isShowHelpSellRank: Ce,
                                                          commissionConfigType: (0, _.g)({
                                                              supplyTypeList: ke,
                                                              activityType: W
                                                          }),
                                                          canMultiLevelHelpSell: Ae,
                                                          expressList: De,
                                                          helpSellApplyIsUnderReview: _t,
                                                          canLeapToOrder: qe,
                                                          canMultiCopyHs: He,
                                                          multiCopyHs: $e,
                                                          isSecondCopyHelpSell: vt,
                                                          isBookmarked: Fe,
                                                          serverTime: R,
                                                          endTime: v,
                                                          startTime: S,
                                                          submitButtonText: b,
                                                          followShowType: V,
                                                          firstPageRanderFinish: true,
                                                          followTips: Ke || '',
                                                          canMultiSkuLeapToOrder: Ye,
                                                          canFastOrder: Je,
                                                          barrageList: that.originBarrageList,
                                                          assistOrderFreeSn: rt
                                                      };
                                                      if (Me) {
                                                          Object.assign(i, {
                                                              groupHelpSellAward: t(
                                                                  t({}, Me),
                                                                  {},
                                                                  {
                                                                      diffGmv: r.N.price((Me.targetGmv || 0) - (Me.curGmv || 0), 100)
                                                                  }
                                                              )
                                                          });
                                                      }
                                                      if ((ft && It) || rt) {
                                                          that.fixedIconShow({
                                                              detail: {
                                                                  siteManage: ft && It,
                                                                  luckyFreeOrder: !!rt
                                                              }
                                                          });
                                                      }
                                                      return (0, r.d)(
                                                          function () {
                                                              if ((W === r.cm.SHRAE_HELP_SELL || (Ae && W === r.cm.DISTRIBUTION_HELPER)) && K && K.status) {
                                                                  that.sendShareHelpSellAct(K);
                                                                  that.i({
                                                                      _x_group_user_no: that.$getCurrentProxyUserNo() || that.userInfo.userNo || be
                                                                  });
                                                                  var e = t({}, (0, r.k)(that.$shareInfoMessageMap[r.gn.normal] || {}, 'params'));
                                                                  var o = {
                                                                      shareScene: 13,
                                                                      collectionActivityNo: that.query.collectionActivityNo,
                                                                      params: e
                                                                  };
                                                                  Object.assign(i, {
                                                                      subShareParams: o
                                                                  });
                                                                  that.$prepareShare(
                                                                      {
                                                                          poster: o
                                                                      },
                                                                      r.gn.helpSell
                                                                  );
                                                                  that.scene = 13;
                                                                  i.isShareHelpSellActivity = true;
                                                                  return (0, r.f)(that.I(), function (e) {
                                                                      e || ((0, r.g2)(), (i.shareSellHasAccount = false));
                                                                  });
                                                              }
                                                              if (Y === r.S.ACG_GOODS) {
                                                                  Object.assign(i, {
                                                                      subShareParams: {
                                                                          shareScene: 119,
                                                                          collectionActivityNo: that.query.collectionActivityNo,
                                                                          dataOnly: 0
                                                                      }
                                                                  });
                                                              }
                                                          },
                                                          function () {
                                                              var e = Date.now();
                                                              return (0, r.d)(
                                                                  function () {
                                                                      if (that.needRenderGoodsFirst) {
                                                                          return (0, r.f)(
                                                                              that.$setDataAsync(i).then(() => {
                                                                                  that.perfLoggerFileds.groupRestInfoLoadDuration = Date.now() - e;
                                                                              }),
                                                                              function () {
                                                                                  if (that.activityComponent) {
                                                                                      that.activityComponent.initTabBlockObserver();
                                                                                      that.activityComponent.handleGoodsRenderAction(that.$query);
                                                                                  }
                                                                              }
                                                                          );
                                                                      }
                                                                      that.$setDataAsync(i).then(() => {
                                                                          that.perfLoggerFileds.groupRestInfoLoadDuration = Date.now() - e;
                                                                      });
                                                                  },
                                                                  function () {
                                                                      that.renderImageTextEndTs = Date.now();
                                                                      return (0, r.d)(
                                                                          function () {
                                                                              if (C.result.wheelId) {
                                                                                  return (0, r.a8)(that._3(C.result.wheelId));
                                                                              }
                                                                          },
                                                                          function () {
                                                                              var { isAward: e, hadOwnerAward: t } = (null == Ue ? void 0 : Ue.awardTagVO) || {};
                                                                              e && t
                                                                                  ? that.bq({
                                                                                        userNo: h.userNo,
                                                                                        activityNo: that.query.collectionActivityNo
                                                                                    })
                                                                                  : that.s({
                                                                                        helpSellRewardInfo: {}
                                                                                    });
                                                                              if (f) {
                                                                                  that.queryInputCoupon();
                                                                              }
                                                                              that.jA();
                                                                          }
                                                                      );
                                                                  }
                                                              );
                                                          }
                                                      );
                                                  }
                                              );
                                          }
                                      );
                                  }
                              );
                          }));
                }
            );
        }),
        firstPageRenderFinish(e) {
            this.finishFirstScreenRender ||
                ((this.skeletonBackupTimer = setTimeout(() => {
                    this.s({
                        showSkeletonImg: false,
                        showPartialSkeletonImg: false
                    });
                    this.skeletonBackupTimer = null;
                }, 5000)),
                this._Y('isFinishLoading', {
                    activityLoadDuration: Date.now() - this.onLoadTime
                }),
                (this.finishFirstScreenRender = true));
            this.perfLoggerFileds.firstPageSetData = Date.now() - e;
        },
        _Y(e, t) {
            setTimeout(() => {
                this._Z(e, t);
            }, 2000);
        },
        _Z(e, t) {
            var { ref_share_channel: i, refer_page_name: o } = this.$query;
            (0, r.K)({
                type: 'activity_log_perm',
                tags: {
                    activityOpportunity: e,
                    referPageName: o,
                    entranceOfActivity: i || 'others'
                },
                longFields: t
            });
        },
        _0() {
            if (this.perfLoggerTimer) {
                clearTimeout(this.perfLoggerTimer);
            }
            (0, r.aE)(this.perfLoggerFileds || {}) || this._Z('activityPerf', this.perfLoggerFileds);
        },
        queryInputCoupon: (0, r._)(function () {
            var that = this;
            var { eventNo: i } = that.query;
            var {
                organizer: { userNo: o }
            } = that;
            return (0, r.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s.q),
                            {},
                            {
                                data: {
                                    eventNo: i,
                                    ownerUserNo: o
                                }
                            }
                        )
                    )
                    .catch(r.e),
                function (t) {
                    var {
                        result: { couponAmount: o = '', eventType: a = -1, couponThreshold: s = '', couponPeriod: n = -1, expireTime: c = 0, receiveStatus: l = -1 } = {},
                        success: u
                    } = t || {};
                    if (u) {
                        that.s({
                            inputCouponInfo: {
                                eventNo: i,
                                receiveStatus: l,
                                couponAmountYuan: o,
                                isNormal: 29 === a,
                                couponThresholdYuan: s,
                                couponPeriod: n,
                                expireTime: c ? r.N.formatTime(c / 1000, 'YYYY/M/d hh:mm') : ''
                            }
                        });
                        if (l === K.noCoupon) {
                            that.$showToast({
                                title: '优惠券已抢光'
                            });
                        }
                    }
                }
            );
        }),
        _1() {
            this.s({
                inputCouponInfo: {
                    receiveStatus: -1
                }
            });
        },
        setInitActivityInfo(e) {
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
            if (this.activityComponent) {
                this.activityComponent.setInitActivityInfo(e);
            }
        },
        _2() {
            var that = this;
            r.w
                .getStorage({
                    key: '7_' + this.organizer.userNo
                })
                .then(function (t) {
                    var { data: i } = void 0 === t ? {} : t;
                    if (i > 2) {
                        that.s({
                            captaionIntroduceShowCountFull: true
                        });
                    }
                })
                .catch(() => {});
        },
        _3: (0, r._)(function (e) {
            var that = this;
            r.J.cancel(208);
            r.J.listen(208, (i) => {
                if (i.showLwPopDialog) {
                    that.s({
                        lwDisplayType: 1,
                        showLwPopDialog: true
                    });
                    that.$impr({
                        page_el_sn: 4608798,
                        extParams: {
                            wheelId: e
                        }
                    });
                }
            });
            that.cx(e);
            var i = J(that);
            return (0, r.a8)(that.cs(e, i));
        }),
        loadGoodsList: (0, r._)(function (e) {
            var { isInit: i = false, callBackAfterInitGoods: o } = void 0 === e ? {} : e;
            var a = false;
            var that = this;
            var { collectionActivityNo: l, ticket: u, shareUserNo: h, refShareUserNo: p } = that.query;
            var d = '';
            that.s({
                goodsLoading: true,
                goodsLoadError: false
            });
            var g = Date.now();
            return (0, r.n)(
                (0, r.o)(
                    function () {
                        return (0, r.d)(
                            function () {
                                return that.goodsListRequestPromise && (0, r.jY)(that.goodsListRequestPromise)
                                    ? (0, r.f)(that.goodsListRequestPromise, function (e) {
                                          d = e;
                                          that.goodsListRequestPromise = null;
                                      })
                                    : (0, r.f)(
                                          (0, r.b)(
                                              t(
                                                  t({}, L.g),
                                                  {},
                                                  {
                                                      timeout: 20000,
                                                      auth: false,
                                                      data: {
                                                          collectionActivityNo: l,
                                                          ticket: u,
                                                          srcShareUserNo: h,
                                                          refShareUserNo: p
                                                      }
                                                  }
                                              )
                                          ),
                                          function (e) {
                                              d = e;
                                          }
                                      );
                            },
                            function () {
                                that.perfLoggerFileds.loadGoodsListReqDuration = Date.now() - g;
                            }
                        );
                    },
                    function () {
                        that.s({
                            goodsLoading: false,
                            goodsLoadError: true
                        });
                        that.goodsListRequestPromise = null;
                        a = true;
                    }
                ),
                function (e) {
                    return a
                        ? e
                        : (0, r.D)(function () {
                              if (d && d.result) {
                                  var {
                                      goodsInfoWithSkuVoList: e = [],
                                      helpSellCopyActivity: a,
                                      selfPickCommissionVo: u,
                                      needsHideGroupByVirtualGoods: h,
                                      goodsCalDiscountPriceInfo: p
                                  } = d.result || {};
                                  that.goodsInfoWithSkuVoList = e;
                                  var { selfPickCommissionMaxPrice: g, selfPickCommissionMinPrice: m } = u || {};
                                  var y = g ? (0, r.gY)(m, g, 100) : '';
                                  var v = (0, s.u)(that.goodsInfoWithSkuVoList);
                                  var { minCommissionPrice: f = 0, maxCommissionPrice: _ = 0 } = a || {};
                                  var S = '';
                                  if (_) {
                                      var C = r.N.price(f, 100);
                                      var k = r.N.price(_, 100);
                                      S = f === _ ? C : C + '-' + k;
                                  }
                                  var T = that.submitButtonText;
                                  if (e.length > 1) {
                                      T = '选商品跟团';
                                  }
                                  that.s({
                                      showVirtualGoodsBlock: h,
                                      helpSellCopyActivity: a,
                                      helpSellCommissionPrice: S,
                                      selfPickCommissionVo: u,
                                      submitButtonText: T,
                                      selfPickCommissionAmountRange: y,
                                      hasAssistGoods: v,
                                      goodsCalDiscountPriceInfo: p
                                  });
                                  that.activityComponent || (that.activityComponent = that.zpSelectComponent('#activity-detail'));
                                  var b = {};
                                  if (that.$query.order_group_sn) {
                                      b = {
                                          orderGroupSn: that.$query.order_group_sn
                                      };
                                  }
                                  var { useRecycle: A, minRecycleCnt: I } = (0, c.i)(that.goodsInfoWithSkuVoList.length);
                                  var L = (0, $.f)({
                                      goodsList: that.goodsInfoWithSkuVoList,
                                      serverTime: that.serverTime,
                                      useRecycle: A,
                                      subActivityType: that.subActivityType
                                  });
                                  var { goodsMap: w, skuMap: N } = L || {};
                                  that.goodsMap = w;
                                  that.skuMap = N;
                                  that._4(L);
                                  return (0, r.d)(
                                      function () {
                                          if (that.activityComponent) {
                                              return (0, r.a8)(
                                                  that.activityComponent
                                                      .setInitGoodsInfo(
                                                          L,
                                                          t(
                                                              t(
                                                                  {
                                                                      searchGoodsId: i && (that.query.searchGoodsId || that.$query.searchGoodsId)
                                                                  },
                                                                  b
                                                              ),
                                                              {},
                                                              {
                                                                  serverTime: that.serverTime,
                                                                  query: that.$query,
                                                                  collectionActivityNo: l,
                                                                  reqStartTs: that.reqStartTs,
                                                                  renderImageTextEndTs: that.renderImageTextEndTs,
                                                                  useRecycle: A,
                                                                  minRecycleCnt: I
                                                              }
                                                          )
                                                      )
                                                      .then(() => {
                                                          if (o) {
                                                              o();
                                                          }
                                                      })
                                              );
                                          }
                                      },
                                      function () {
                                          if (v && that.getAssistInfo) {
                                              that.getAssistInfo();
                                          }
                                          if (that.activityComponent) {
                                              that.activityComponent.getActivityOrderDicount();
                                          }
                                      }
                                  );
                              }
                              (0, r.aJ)({
                                  e: d,
                                  msg: 'loadGoodsList fail by error data'
                              });
                              that.s({
                                  goodsLoading: false,
                                  goodsLoadError: true
                              });
                          });
                }
            );
        }),
        _4(e) {
            var { list: t, soldOutGoodsList: i, goodsMap: o } = e;
            var { firstPageOfTopGoods: r, subActivityType: a } = this;
            if (r.length) {
                var n = (t || [])
                    .concat(i || [])
                    .slice(0, r.length)
                    .map((e) => (0, s.g)(o[e] || {}, a));
                var c = t.reduce((e, t) => {
                    var i;
                    return e + ((null === (i = o[t]) || void 0 === i ? void 0 : i.desensitizedQuantity) || 0);
                }, 0);
                if (c && c < 100) {
                    this._X({
                        type: 'willOut'
                    });
                }
                this.s({
                    firstPageOfTopGoods: n,
                    activityIsSoldOut: !(null == t ? void 0 : t.length),
                    barrageList: this.originBarrageList
                });
            }
        },
        onAddToFavorites() {
            var { isShare: e, collectionActivityNo: t } = this;
            return this.settleShareQuery({
                from: s.h.FAVOR,
                isShare: e,
                collectionActivityNo: t
            });
        },
        onShareTimeline() {
            (0, r.K)({
                type: 'share_to_friend_circle',
                tags: {
                    shareToFriendCircle: 'activity'
                }
            });
            var { timeline_user_name: e, timeline_title: t, timeline_avatar: i, collection_activity_no: o, timeline_image: a } = this.timelineQuery;
            var s = (this.$shareInfoMessageMap && this.$shareInfoMessageMap[r.gn.menu]) || {};
            var n = {
                scene_user_no: '',
                collection_activity_no: o,
                timeline_user_name: e || this.userInfo.nickName || '',
                timeline_avatar: i || this.organizer.avatar || '',
                timeline_title: t || s.title || '',
                timeline_image: a || ''
            };
            return {
                title: n.timeline_user_name + '邀请你参团:' + n.timeline_title,
                query: (0, r.j_)(n),
                imageUrl: n.timeline_avatar
            };
        },
        loadActivity: (0, r._)(function (e) {
            var { isInit: t = false, callBackAfterInitGoods: i } = void 0 === e ? {} : e;
            var o = false;
            var that = this;
            that.reqStartTs = Date.now();
            return (0, r.n)(
                (0, r.o)(
                    function () {
                        that.isUseLocalCachePreRender ||
                            that.$showLoading({
                                title: '加载中',
                                delay: 800
                            });
                        return (0, r.f)(that.loadActivityInfo(), function () {
                            that._2();
                            that.$hideLoading();
                            that.isUseLocalCachePreRender = false;
                        });
                    },
                    function (e) {
                        (0, r.aJ)({
                            msg: e instanceof Error ? 'loadActivity error' : 'loadActivity_error_need_monitor',
                            e: e
                        });
                        (0, r.j)(true);
                        o = true;
                    }
                ),
                function (e) {
                    return o
                        ? e
                        : (0, r.D)(function () {
                              if (!that.needRenderGoodsFirst) {
                                  return (0, r.a8)(
                                      that
                                          .loadGoodsList({
                                              isInit: t,
                                              callBackAfterInitGoods: i
                                          })
                                          .catch((e) => {
                                              that.$error({
                                                  e: e,
                                                  msg: 'loadActivity fail'
                                              });
                                          })
                                  );
                              }
                          });
                }
            );
        }),
        getActivityLevelGray: (0, r._)(function (e) {
            var that = this;
            var o = ['custom_display_text', 'goods_limit_buy_num', 'risk_management_article', 'black_goods_direct_pay'];
            if (e && o.length) {
                return (0, r.G)(
                    (0, r.o)(
                        function () {
                            return (0, r.f)(
                                that.n({
                                    collectionActivityNo: e,
                                    keyList: o
                                }),
                                function (e) {
                                    e = e || {};
                                    var { riskManagementArticle: o, customDisplayText: r, goodsLimitBuyNum: a, blackGoodsDirectPay: s } = e || {};
                                    var n = {
                                        riskManagementArticle: o,
                                        goodsLimitBuyNum: a || u.L,
                                        hidePositiveInfo: false,
                                        blackGoodsDirectPay: s
                                    };
                                    if (r) {
                                        n = t(
                                            t({}, n),
                                            {},
                                            {
                                                disableDefaultSpec: r.disable_default_spec,
                                                isSetCustomText: true,
                                                customPayBtnText: r.pay_btn_text,
                                                customDisplayText: r
                                            }
                                        );
                                    }
                                    that.s(n);
                                }
                            );
                        },
                        function (e) {
                            that.$error({
                                e: e,
                                msg: 'fail: get activity level gray'
                            });
                        }
                    )
                );
            }
        }),
        __5(e, t, i) {
            if (void 0 === t) {
                t = {};
            }
            if (void 0 === i) {
                i = true;
            }
            if (e && i) {
                (0, r.h)({
                    title: e
                });
            }
        },
        handleBuy: (0, r._)(function (e) {
            var t = false;
            var that = this;
            var { selectGoods: s, eventId: n } = (0, r.g)(e);
            return (0, i._)(
                function () {
                    return (0, r.o)(
                        function () {
                            var {
                                status: e,
                                minPrice: i,
                                minPriceType: o,
                                minPiece: c,
                                needsCheckMinPrice: l,
                                lwStatus: u,
                                wheelStyle: h,
                                canLeapToOrder: p,
                                subActivityType: d,
                                canFastOrder: g
                            } = that;
                            var { collectionActivityNo: m } = that.query;
                            if (e === r.M.DOING) {
                                return (0, r.d)(
                                    function () {
                                        if (!(0, r.eS)()) {
                                            return (0, r.f)(
                                                that.doLogin({
                                                    scene: 'handleBuy'
                                                }),
                                                function () {
                                                    var e = (0, r.eS)();
                                                    that.__5(
                                                        e ? '登录成功已刷新，请重新下单' : '登录失败',
                                                        {
                                                            skus: s,
                                                            eventId: n
                                                        },
                                                        e
                                                    );
                                                    t = true;
                                                }
                                            );
                                        }
                                    },
                                    function (e) {
                                        if (t) {
                                            return e;
                                        }
                                        var y = 1 === o && !l;
                                        if (s && s.length) {
                                            if (i && !y) {
                                                var v = Math.round(100 * parseFloat(i));
                                                var f = s.reduce((e, t) => e + Math.round(100 * parseFloat(t.fmtPrice)) * t.goodsNum, 0);
                                                if (f < v) {
                                                    var _ = r.N.price(v - f, 100);
                                                    return void that.__5('距离起购价还差' + _ + '元', {
                                                        skus: s,
                                                        currentPrice: f,
                                                        limitPrice: v,
                                                        eventId: n
                                                    });
                                                }
                                            } else if (c) {
                                                var S = s.reduce((e, t) => e + t.goodsNum, 0);
                                                if (S < c) {
                                                    return void (0, r.h)({
                                                        title: '距离起购件数还差' + (c - S) + '件',
                                                        icon: 'none'
                                                    });
                                                }
                                            }
                                            var C = 1 === u ? that.lwOrderChance : 0;
                                            if (p || (g && 1 === (null == s ? void 0 : s.length))) {
                                                that.sQ(s, {});
                                            } else {
                                                that.__5(
                                                    'nvForward start',
                                                    {
                                                        skus: s,
                                                        eventId: n
                                                    },
                                                    false
                                                );
                                                var k = false;
                                                (0, r.O)({
                                                    url: r.L.orderCheckout,
                                                    params: {
                                                        collection_activity_no: m,
                                                        lw_order_chance: C,
                                                        lw_wheel_style: h,
                                                        sub_activity_type: d
                                                    },
                                                    success: () => {
                                                        that.__5(
                                                            'nvForward success',
                                                            {
                                                                skus: s,
                                                                eventId: n
                                                            },
                                                            false
                                                        );
                                                        k = true;
                                                        that.triggerCheckoutSkus({
                                                            skus: s
                                                        });
                                                    },
                                                    fail: (e) => {
                                                        that.__5('跳转失败', {
                                                            skus: s,
                                                            e: e,
                                                            eventId: n
                                                        });
                                                    },
                                                    complete: () => {
                                                        that.__5(
                                                            'nvForward complete',
                                                            {
                                                                skus: s,
                                                                hasSuccess: k || '跳转失败',
                                                                eventId: n
                                                            },
                                                            false
                                                        );
                                                    }
                                                });
                                            }
                                        } else {
                                            that.__5('请选择商品', {
                                                skus: s,
                                                eventId: n
                                            });
                                        }
                                    }
                                );
                            }
                            var y = that.ah(e);
                            that.__5(y, {
                                skus: s,
                                status: e,
                                eventId: n
                            });
                        },
                        function (e) {
                            that.__5('系统异常', {
                                err: e,
                                errString: e && e.toString ? e.toString() : '',
                                stack: e && e.stack && e.stack.toString ? e.stack.toString() : ''
                            });
                        }
                    );
                },
                function (e, t) {
                    if (n) {
                        r.J.triggerOnce(n);
                    }
                    return (0, o._)(e, t);
                }
            );
        }),
        _6(e) {
            var { selectGoods: t, showGoodsInfoDetail: i, goodsInfo: o } = (0, r.g)(e);
            this.sQ([t], {
                showGoodsInfoDetail: i,
                goodsInfo: o
            });
        },
        sQ(e, t) {
            var { showGoodsInfoDetail: i, goodsInfo: o, multiSku: a, showSkuMap: s } = t;
            var {
                lwStatus: n,
                lwOrderChance: c,
                wheelStyle: l,
                expressList: u = [],
                customDisplayText: h = {},
                followTips: p,
                effectPromiseInfo: d,
                endTime: g,
                isShare: m
            } = this;
            r.J.cancel(215);
            r.J.listenOnce(215, () => {
                this.s({
                    quickPayCheckoutInfo: {
                        show: false,
                        lwOrderChance: 0,
                        wheelStyle: f.W.wheel
                    }
                });
            });
            var y = e.length ? (0, r.k)(this.goodsMap, '' + e[0].goodsId) : null;
            this.initPayResultListener();
            var v = e.find((e) => e.hasGift);
            var _ =
                (e || []).reduce((e, t) => {
                    var { skuId: i } = t;
                    e[i] = this.skuMap[i];
                    return e;
                }, {}) || {};
            r.J.trigger('acceptSkus', e, {
                hasGift: !!v,
                preRender: true,
                expressList: u,
                customDisplayText: h,
                cpsId: this.query.txCpsId,
                showGoodsInfoDetail: i,
                goodsInfo: o || y,
                followTips: p,
                endTime: g,
                effectPromiseInfo: d,
                isShare: m,
                multiSku: a,
                showSkuMap: Object.assign(_, s)
            });
            this.s({
                quickPayCheckoutInfo: {
                    show: true,
                    lwOrderChance: 1 === n ? c : 0,
                    wheelStyle: l
                }
            });
        },
        initPayResultListener() {
            r.J.cancel('checkoutDestroy');
            r.J.listen('checkoutDestroy', () => {
                this.initData();
            });
            if (this.activityComponent) {
                this.activityComponent.listenPayResult();
            }
        },
        triggerCheckoutSkus(e) {
            var { skus: t } = e;
            this.initPayResultListener();
            var i = t.find((e) => e.hasGift);
            r.J.trigger('acceptSkus', t, {
                hasGift: !!i,
                preRender: true,
                cpsId: this.query.txCpsId
            });
        },
        _7(e) {
            var { goodsInfo: t, skuMap: i, showGoodsInfoDetail: o } = (0, r.g)(e);
            this.sQ([], {
                showGoodsInfoDetail: o,
                goodsInfo: t,
                multiSku: true,
                showSkuMap: i
            });
        },
        _8(e, t, i) {
            if (void 0 === i) {
                i = 'success';
            }
            var { collectionActivityNo: o } = this.query;
            var { goodsInfoWithSkuVoList: a = [], title: s = '', subActivityType: n } = this;
            var c = this.imageTextVos.find((e) => 1 === e.type || 2 === e.type) || {
                content: ''
            };
            var l = 'string' == typeof c.content ? c.content : c.content[0];
            var u = a[0] || {};
            var h = u.picUrlList || [];
            this.$prepareShare(
                {
                    card: {
                        imageUrl: e.imageUrl || l || u.goodsCover || h[0] || r.et,
                        title: e.shareText || s || u.goodsName || this.timelineQuery.timeline_title || r.gj,
                        path: r.L.activity,
                        params: {
                            collection_activity_no: o,
                            share_mission_sn: e.gamePlaySn
                        },
                        trackShareStatus: i,
                        subActivityType: n
                    }
                },
                t || r.gn.menu
            );
        },
        _9(e) {
            var { collectionActivityNo: t } = this.query;
            if (!t || t.includes('t=')) {
                return Promise.reject();
            }
            var { subActivityType: i } = this;
            this._8({}, e, 'failure');
            var o = e === r.gn.menu;
            var a = i === r.S.ACG_GOODS ? 119 : o ? 9 : 10;
            return this.$generalShareTicket({
                data: {
                    shareScene: a,
                    collectionActivityNo: t
                }
            })
                .then((t) => {
                    var { result: i = {} } = t;
                    this.scene = a || this.scene;
                    var s = (0, r.k)(i, 'imageUrl');
                    if (o) {
                        this.timelineQuery.timeline_image = s;
                    }
                    this._8(i, e, 'pending');
                    this.s({
                        wxActivityId: i.wxActivityId
                    });
                    return i;
                })
                .catch((e) => Promise.reject(e));
        },
        __: (0, r._)(function () {
            var that = this;
            if (that.goodsInfoWithSkuVoList && !(that.goodsInfoWithSkuVoList && that.goodsInfoWithSkuVoList.length <= 0) && 0 !== Object.keys(that.shareGoodsImgs || {}).length) {
                var { collectionActivityNo: i } = that;
                if (i && !i.includes('t=')) {
                    var o = {
                        collectionActivityNo: i,
                        shareType: r.ef.SESSION
                    };
                    var a = {};
                    var n = that.k || that.$getNextPageQuery;
                    that.goodsInfoWithSkuVoList.forEach((e, i) => {
                        if (i < 30) {
                            a[e.goodsId] = t(
                                t({}, o),
                                {},
                                {
                                    shareScene: e.goodsGroupPurchase ? 27 : 8,
                                    goodsId: e.goodsId,
                                    transparentParams: t(t({}, n()), o)
                                }
                            );
                        }
                    });
                    return (0, r.f)(
                        (0, r.b)(
                            t(
                                t({}, s.l),
                                {},
                                {
                                    data: {
                                        requestMap: a
                                    }
                                }
                            )
                        ),
                        function (t) {
                            that.shareGoodsImgs = (0, r.k)(t || {}, 'result.resultMap');
                        }
                    );
                }
            }
        }),
        onShareAppMessage(e) {
            var { type: i } = (0, r.g)(e);
            var o = (0, r.g)(e, 'info') || {};
            var {
                collectionActivityNo: a,
                isFromFriendCircle: n,
                shareGoodsId: c,
                orderGroupSn: l,
                goodsShareImage: u,
                goodsShareTitle: h,
                organizer: p,
                lwCurPrize: d,
                isGroupBuy: g,
                shareConfig: m,
                wxActivityId: y,
                isShare: v,
                subActivityType: f
            } = this;
            var _ = p.isOfficialShowUser ? 2 : 1;
            (0, r.g3)(v === s.I.SELF, y);
            var S = this.getRefShareSrc(e);
            var C = this.zpSelectComponent('#activity-detail');
            var k = C && C.getPaySuccessShareInfo(e);
            if (k) {
                return k;
            }
            if ('menu' === e.from) {
                var { timeline_title: b, collection_activity_no: A, timeline_image: I } = this.timelineQuery;
                if (n && I) {
                    return r.gk.call(
                        this,
                        {},
                        {
                            shareinfo: {
                                imageUrl: I,
                                title: b,
                                path: r.L.activity,
                                params: {
                                    collection_activity_no: A,
                                    skeleton_style: _
                                },
                                subActivityType: f
                            }
                        }
                    );
                }
                var L = {
                    _x_ref_share_src: S,
                    skeleton_style: _
                };
                var w = this.$shareInfoMessageMap[r.gn.menu];
                return (null == w ? void 0 : w.imageUrl)
                    ? this.$share({
                          type: r.gn.menu,
                          extUrlParams: L
                      })
                    : t(
                          t(
                              {},
                              this.v({
                                  defaultShareInfo: {
                                      title: r.gj,
                                      imageUrl: T.D,
                                      path: r.L.activity,
                                      params: {
                                          collection_activity_no: a
                                      }
                                  },
                                  extUrlParams: L
                              })
                          ),
                          {},
                          {
                              promise: this._9(r.gn.menu).then(
                                  () => (
                                      (0, r.g3)(v === s.I.SELF, y),
                                      this.$share({
                                          type: r.gn.menu,
                                          extUrlParams: L
                                      })
                                  )
                              )
                          }
                      );
            }
            if (20 === m.shareScene) {
                var N = (0, r.k)(this, 'data.organizer.userNo') || '';
                var P = (0, r.c7)() || {};
                var R = N || P.userNo;
                var D = (P.userName || P.nickName) + '邀请你成为' + p.userName + '的帮卖团长,一起赚佣金';
                return this.$share({
                    type: 20,
                    defaultShareInfo: {
                        title: D,
                        imageUrl: T.D,
                        path: r.L.activity,
                        params: {
                            userNo: R || '',
                            collection_activity_no: a
                        }
                    },
                    extUrlParams: {
                        _x_ref_share_src: S,
                        skeleton_style: _
                    }
                });
            }
            if (c) {
                var O = t(
                    t({}, o),
                    {},
                    {
                        imageUrl: (0, r.k)(this.shareGoodsImgs || {}, c + '.imageUrl') || o.imageUrl || u || r.et,
                        title: (0, r.k)(this.shareGoodsImgs || {}, c + '.shareText') || o.title || h || r.eu,
                        path: r.L.activity,
                        params: t(
                            t({}, this.k()),
                            {},
                            {
                                collection_activity_no: a,
                                goods_id: c,
                                order_group_sn: l || '',
                                group_avatar: (0, r.c7)().avatar,
                                is_group_buy: g,
                                share_mission_sn: o.shareMissionSn,
                                _x_ref_share_src: S,
                                skeleton_style: _
                            }
                        ),
                        subActivityType: f
                    }
                );
                return r.gk.call(
                    this,
                    {},
                    {
                        scene: this.scene,
                        shareinfo: O
                    }
                );
            }
            if ('luckyWheel' === i) {
                var E = H.L[d.prizeLevel];
                this.$prepareShare(
                    {
                        card: {
                            imageUrl: W,
                            title: '我在团购中抽中了' + E + '等奖，快来和我一起PK手气吧！',
                            path: r.L.activity,
                            params: {
                                collection_activity_no: a
                            },
                            trackShareStatus: 'success',
                            subActivityType: f
                        }
                    },
                    r.gn.luckyWheel
                );
                return this.$share({
                    type: r.gn.luckyWheel,
                    extUrlParams: {
                        _x_ref_share_src: S,
                        skeleton_style: _
                    }
                });
            }
            if (i === r.gn.helpLottery) {
                var { trackingKey: q } = (0, r.g)(e);
                (0, r.y)({
                    page_el_sn: ee[q]
                });
                this.$prepareShare(
                    {
                        card: {
                            subActivityType: f
                        }
                    },
                    r.gn.helpLottery
                );
                return this.$share({
                    type: r.gn.helpLottery,
                    extUrlParams: {
                        _x_ref_share_src: S,
                        skeleton_style: _
                    }
                });
            }
            if (i && r.gn[i] && this.q(i)) {
                this.$prepareShare(
                    {
                        card: {
                            subActivityType: f
                        }
                    },
                    r.gn[i]
                );
                return this.$share({
                    type: r.gn[i],
                    extUrlParams: {
                        _x_ref_share_src: S,
                        skeleton_style: _
                    }
                });
            }
            if ('recFeeds' === i) {
                var $ = (0, r.g)(e, 'info');
                var { imageUrl: x, path: M, shareResult: G, params: U } = $;
                this.$prepareShare(
                    {
                        card: {
                            imageUrl: x || r.et,
                            title: (null == G ? void 0 : G.shareText) || r.gj,
                            path: M || r.L.activity,
                            params: t(
                                {
                                    collection_activity_no: a
                                },
                                U
                            )
                        }
                    },
                    i
                );
                return this.$share({
                    type: i,
                    extUrlParams: {
                        _x_ref_share_src: S,
                        _x_rec_universal_src: '90'
                    }
                });
            }
            var F = (0, r.g)(e, 'shareType') ? 'helpSharePanel' : 'topShare';
            var B = this.$shareInfoMessageMap[r.gn.normal];
            var V = {
                _x_ref_share_src: S,
                skeleton_style: _
            };
            return (null == B ? void 0 : B.imageUrl)
                ? this.$share({
                      type: r.gn.normal,
                      extUrlParams: V,
                      position: F,
                      scene: this.scene
                  })
                : t(
                      t(
                          {},
                          this.v({
                              defaultShareInfo: {
                                  title: r.gj,
                                  imageUrl: T.D,
                                  path: r.L.activity,
                                  params: {
                                      collection_activity_no: a
                                  }
                              },
                              extUrlParams: V
                          })
                      ),
                      {},
                      {
                          promise: this._9(r.gn.normal).then(
                              () => (
                                  (0, r.g3)(v === s.I.SELF, y),
                                  this.$share({
                                      type: r.gn.normal,
                                      extUrlParams: V,
                                      position: F,
                                      scene: this.scene
                                  })
                              )
                          )
                      }
                  );
        },
        mC(e) {
            if (this.shareSellHasAccount) {
                var { value: i } = (0, r.g)(e);
                var { collectionActivityNo: o } = this.query;
                var { goodsName: a, goodsCover: s, goodsId: n, orderGroupSn: c, goodsGroupPurchase: l } = i;
                (0, r.i)({
                    title: '加载中'
                });
                this.s({
                    shareGoodsId: n,
                    orderGroupSn: c,
                    isGroupBuy: !!l,
                    goodsShareImage: s || r.et,
                    goodsShareTitle: a || r.eu,
                    'shareConfig.collectionActivityNo': o,
                    'shareConfig.goodsId': n,
                    'shareConfig.orderGroupSn': c,
                    'shareConfig.shareScene': i.goodsGroupPurchase ? 27 : 8,
                    'shareConfig.transparentParams': t(
                        t({}, this.k()),
                        {},
                        {
                            order_group_sn: c,
                            group_avatar: (0, r.c7)().avatar,
                            is_group_buy: !!l
                        }
                    ),
                    'shareConfig.trackingInfo': null,
                    'shareConfig.subActivityType': this.subActivityType,
                    backendDrawPoster: false,
                    showShare: true
                });
                this.scene = 8;
                (0, r.j)();
            } else {
                this.abm();
            }
        },
        closeSharePanel() {
            this.s({
                showShare: false,
                shareGoodsId: ''
            });
        },
        onEnter() {
            if (true === this.trackVisible) {
                this.s({
                    trackVisible: false
                });
            }
        },
        formatAddressInfo(e) {
            var t = '';
            if (e) {
                var { provinceName: i = '', cityName: o = '', districtName: r = '', shippingAddress: a = '' } = e;
                t = '' + i + o + r + a;
            }
            return t;
        },
        V3(e) {
            var t = e.currentTarget.dataset.trackNo;
            (0, r.P)({
                data: t
            });
        },
        onLeave() {
            this.s({
                trackVisible: true
            });
        },
        aba() {
            uni.pageScrollTo({
                selector: '#track-goods'
            });
        },
        bB() {
            this.s({
                canHelpSell: false,
                showSupplyLimitModal: false
            });
        },
        abb() {
            var { helpSellCopyActivity: e } = this;
            e.helpSellActivityNo
                ? (0, r.O)({
                      url: r.L.chainDetail,
                      params: {
                          collection_activity_no: e.helpSellActivityNo
                      }
                  })
                : (0, r.h)({
                      title: '暂无帮卖团',
                      icon: 'none'
                  });
        },
        abc: (0, r._)(function () {
            var e = false;
            var that = this;
            var { hasHSProtocol: i, kttIsAgree: o } = that;
            var a = (0, r.k)(that, 'data.organizer.userNo');
            if (a) {
                (0, r.cr)(a);
            }
            if (!i || o) {
                return (0, r.n)(
                    (0, r.o)(
                        function () {
                            return (0, r.f)(that.checkAuthPhone(), function (t) {
                                t || (e = true);
                            });
                        },
                        function () {
                            e = true;
                        }
                    ),
                    function (o) {
                        if (e) {
                            return o;
                        }
                        var { captain_help_sell_tab: a } = that.$query;
                        that.$click({
                            page_el_sn: 3965796,
                            extParams: {
                                redpacket_id: 0,
                                feeds_scene: 1 == +a ? 'help_sell' : 'all'
                            }
                        });
                        that.abg({
                            oneClickCreate: true
                        });
                        return (0, r.D)(function () {
                            if (i) {
                                return (0, r.a8)(that.signProtocol());
                            }
                        });
                    }
                );
            }
            that.checkProtocolAndPhone();
        }),
        abd() {
            this.$impr({
                page_el_sn: 3965796,
                extParams: {
                    redpacket_id: 0
                }
            });
        },
        abe() {
            this.$impr({
                page_el_sn: 3965795
            });
        },
        abf() {
            this.abg({
                oneClickCreate: this.canOneCreateHelpSell
            });
        },
        abg: (0, r._)(function (e) {
            var t = false;
            var that = this;
            var { oneClickCreate: o } = e;
            var { collectionActivityNo: a } = that.query || {};
            var { allowPartGoodsHelpSell: s, isFromOfficialHelpSellActivityList: n } = that;
            if (a) {
                return that.canCreateModifyGroup
                    ? ((0, r.ce)(),
                      (0, r.d)(
                          function () {
                              if (that.goodsInfoWithSkuVoList && that.goodsInfoWithSkuVoList.length > 0) {
                                  var e = that.goodsInfoWithSkuVoList.reduce((e, t) => t.desensitizedQuantity + e, 0);
                                  return (function () {
                                      if (e <= 0) {
                                          return (0, r.f)(
                                              r.w.showModal({
                                                  title: '商品已售罄，是否开团',
                                                  content: '帮卖商品已售罄，开团后团员可能无法下单哦，是否仍然开启帮卖团',
                                                  showCancel: true,
                                                  cancelText: '再想想',
                                                  cancelColor: '#9C9C9C',
                                                  confirmText: '确定开团',
                                                  confirmColor: '#07C160'
                                              }),
                                              function (e) {
                                                  if (e.cancel) {
                                                      t = true;
                                                  }
                                              }
                                          );
                                      }
                                  })();
                              }
                          },
                          function (e) {
                              var c = false;
                              return t
                                  ? e
                                  : (0, r.d)(
                                        function () {
                                            if (s) {
                                                return (0, r.f)(that.abj(), function (e) {
                                                    e ||
                                                        ((0, r.h)({
                                                            title: '该团内没有商品，无法开启帮卖团，请联系供货团长解决',
                                                            icon: 'none'
                                                        }),
                                                        (c = true));
                                                });
                                            }
                                        },
                                        function (e) {
                                            var t = false;
                                            if (c) {
                                                return e;
                                            }
                                            var { canPartHelpSell: s, activityType: l, allActivityType: u } = that;
                                            if (l !== u.DISTRIBUTION || false !== s) {
                                                return (0, r.d)(
                                                    function () {
                                                        if (n || o) {
                                                            return (0, r.f)(that.signHelpSellProtocol(), function (e) {
                                                                var { success: o } = e;
                                                                if (o) {
                                                                    return (0, r.f)(that.abi(), function () {
                                                                        t = true;
                                                                    });
                                                                }
                                                                t = true;
                                                            });
                                                        }
                                                    },
                                                    function (e) {
                                                        if (t) {
                                                            return e;
                                                        }
                                                        that.$click({
                                                            page_el_sn: 3965795
                                                        });
                                                        var { captain_help_sell_tab: o, _x_rec_universal_src: s } = that.$query;
                                                        (0, r.O)({
                                                            url: r.L.createChain,
                                                            params: {
                                                                captain_help_sell_tab: o,
                                                                collection_activity_no: a,
                                                                is_copy: 1,
                                                                show_recommend_panel: that.abh() ? 1 : '',
                                                                _x_rec_universal_src: s || '42'
                                                            }
                                                        });
                                                    }
                                                );
                                            }
                                            that.abr();
                                        }
                                    );
                          }
                      ))
                    : that.$showToast({
                          title: '无权限，请联系团长开通'
                      });
            }
        }),
        abh() {
            var { refShareChannel: e, fromRecommendPanel: t, referPageName: i, isFromOfficialAccount: o } = this.query;
            return o || ['message', 'poster'].includes(e) || t || ['ktt_chat_detail', 'ktt_aggr_start_msg'].includes(i);
        },
        sA: (0, r.bV)(
            (0, r._)(function () {
                var that = this;
                var { collectionActivityNo: i } = that.query;
                return (0, r.G)(
                    (0, r.o)(
                        function () {
                            return (0, r.f)(
                                (0, r.b)(
                                    t(
                                        t({}, s.m),
                                        {},
                                        {
                                            data: {
                                                activity_no: i
                                            }
                                        }
                                    )
                                ),
                                function (t) {
                                    var { result: i } = t;
                                    var { organizer: o = {} } = that;
                                    (0, r.h)({
                                        title: '领取成功，' + (o.userName || '') + '团购内下单可使用',
                                        icon: 'none',
                                        duration: 3000
                                    });
                                    that.s({
                                        validFirstCoupon: true,
                                        mallCouponVO: i
                                    });
                                    if (that.activityComponent) {
                                        that.activityComponent.getActivityOrderDicount();
                                    }
                                    that.$click({
                                        page_el_sn: 3771189
                                    });
                                    that.queryActCouponListToC();
                                }
                            );
                        },
                        function (e) {
                            (0, r.aJ)({
                                e: e,
                                error: 'send first packet fail'
                            });
                        }
                    )
                );
            }),
            300
        ),
        sy: (0, r._)(function () {
            var that = this;
            return (0, r.f)(that.sA(), function () {
                that.s({
                    canReceiveFirstCoupon: false
                });
            });
        }),
        openFirstPacket: (0, r._)(function () {
            var e;
            var that = this;
            var { lwDisplayType: i, inputCouponInfo: o, aggregationDialog: a } = that;
            return (0, r.D)(function () {
                if (1 !== i && !a && -1 === o.receiveStatus) {
                    return (0, r.D)(function () {
                        if (!('globalDiscountInfo' in that)) {
                            return (0, r.f)(that.sA(), function () {
                                that.s({
                                    canReceiveFirstCoupon: false
                                });
                            });
                        }
                        var { couponAmountDesc: i = '' } = null === (e = that) || void 0 === e ? void 0 : e.globalDiscountInfo;
                        if (i) {
                            that.handleReceiveGlobalDiscountCoupon().then(() => {
                                (0, r.h)({
                                    title: '领取成功',
                                    icon: 'none'
                                });
                            });
                            that.sz();
                        }
                    });
                }
            });
        }),
        sz() {
            this.s({
                canReceiveFirstCoupon: false,
                globalFirstCouponPop: false
            });
        },
        refreshNextShow() {
            this.$addNextShowCallback(() => {
                this.initData();
            });
        },
        abi() {
            var { collectionActivityNo: e } = this.query;
            var { helpSellCopyActivity: t, expressList: i } = this;
            var o = (i || []).map((e) => e.expressType);
            if (e) {
                this.ab({
                    activityNo: e,
                    requestParams: {
                        help_sell_relation_type: (0, r.k)(t, 'helpSellRelationType')
                    },
                    params: {
                        _x_rec_universal_src: this.$query._x_rec_universal_src || '42'
                    },
                    expressTypeList: o,
                    afterCreateSuccess: () => {
                        if (this.abh()) {
                            r.J.trigger(262);
                        }
                        this.refreshNextShow();
                    }
                }).catch(r.e);
            }
        },
        abj: (0, r._)(function () {
            var e = false;
            var that = this;
            return (0, r.d)(
                function () {
                    return that.goodsInfoWithSkuVoList.length
                        ? (0, r.f)(that.handleGoodsReload(), function () {
                              if (!that.goodsInfoWithSkuVoList.length) {
                                  e = true;
                                  return false;
                              }
                          })
                        : ((e = true), false);
                },
                function (t) {
                    return !e || t;
                }
            );
        }),
        handleGoodsReload: (0, r._)(function () {
            var that = this;
            if (!that.loadGoodsLock) {
                that.loadGoodsLock = true;
                return (0, r.f)(that.loadGoodsList().catch(r.e), function () {
                    that.loadGoodsLock = false;
                });
            }
        }),
        abk() {
            this.needRenderGoodsFirst = false;
            this.s({
                scrollToGoodsAndRenderFirst: false
            });
        },
        doLogin: (0, r._)(function (e) {
            var t = (0, r.g)(e);
            return (0, r.a8)(
                (0, x.u)({
                    scene: t
                }).catch(r.e)
            );
        }),
        sendShareHelpSellAct: (0, r._)(function (e) {
            var that = this;
            return (0, r.f)(
                that
                    .ac(
                        t(
                            t({}, e),
                            {},
                            {
                                activityNo: that.query.collectionActivityNo
                            }
                        )
                    )
                    .catch((e) => {
                        that.aa(e);
                    }),
                function (e) {
                    if (e) {
                        that.hasSendShareSuccess = true;
                        that.s({
                            'helpSellCopyActivity.status': r.cn.HAS_SHARE_SELL,
                            isHelpSellAct: true
                        });
                    }
                }
            );
        }),
        orderManage() {
            var { helpSellCopyActivity: e, isSiteManagerDistribution: t, activityType: i, selfPickCommissionStatus: o } = this;
            var a = !e || e.status !== r.cn.HAS_SHARE_SELL;
            if (!a || i !== r.cm.SHRAE_HELP_SELL || t) {
                var n = t;
                if (t && o === s.S.HAS_ORDER && ((n = false), a))
                    (0, r.h)({
                        title: '您已无权限查看自提点订单，请联系团长',
                        icon: 'none'
                    });
                else if (this.checkPerm('order_management')) {
                    var { collectionActivityNo: c } = this.query || {};
                    if (c) {
                        (0, r.O)({
                            url: r.L.orderManage,
                            params: {
                                collection_activity_no: c,
                                is_share_sell: a ? '' : 1,
                                is_site_commission: n ? 1 : ''
                            }
                        });
                    }
                }
            } else {
                (0, r.h)({
                    title: '你还没分享帮卖',
                    icon: 'none'
                });
            }
        },
        incomeStatistic() {
            var { collectionActivityNo: e, activityType: t, helpSellCopyActivity: i, isSiteManagerDistribution: o } = this;
            var a = !i || i.status !== r.cn.HAS_SHARE_SELL;
            !a || t !== r.cm.SHRAE_HELP_SELL || o
                ? (0, r.O)({
                      url: r.L.newIncomeStatistic,
                      params: {
                          collection_activity_no: e,
                          activity_type: t,
                          is_share_sell: a ? '' : 1,
                          is_site_commission: o ? 1 : ''
                      }
                  })
                : (0, r.h)({
                      title: '你还没分享帮卖',
                      icon: 'none'
                  });
        },
        abl: (0, r._)(function () {
            var that = this;
            if (that.shareSellHasAccount) {
                return (0, r.f)(that.signHelpSellProtocol(), function (t) {
                    var { success: i } = t;
                    if (i) {
                        that.$showShare(r.gn.helpSell);
                    }
                });
            }
            that.showAuthPhoneDialog();
        }),
        abm() {
            this.shareSellHasAccount ? this.$showShare(r.gn.helpSell) : this.showAuthPhoneDialog();
        },
        abn() {
            this.$prepareShare(
                {
                    poster: {
                        shareScene: 1,
                        collectionActivityNo: this.query.collectionActivityNo,
                        params: (0, r.k)(this.$shareInfoMessageMap[r.gn.normal] || {}, 'params')
                    }
                },
                r.gn.normal
            );
            this.$showShare(r.gn.normal);
        },
        abo() {
            this.s({
                isSubscribed: true
            });
        },
        abp() {
            this.s({
                status: r.M.DOING
            });
        },
        handleActivityStop(e) {
            var t = (0, r.g)(e, 'endTime');
            setTimeout(() => {
                uni.startPullDownRefresh();
            }, 200);
            if (t === this.endTime) {
                this.s({
                    status: r.M.STOPPED
                });
            }
        },
        bn() {
            try {
                this.isCopyHelpSell
                    ? (this.hideAuthPhoneDialog(), this.abc())
                    : (this.s({
                          shareSellHasAccount: true
                      }),
                      this.hideAuthPhoneDialog(),
                      this.abm(),
                      this.isShare && (0, r.g4)());
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
        },
        abq() {
            this.s({
                popUps: false
            });
        },
        openRedPacket() {
            var { canReceiveSuperiseCoupon: e } = this;
            if (e) {
                this.s({
                    redPacketType: r.W.superise
                });
                this.sx();
            }
        },
        updateSubscribeRedpacketInfo(e) {
            var { canReceiveSubscribeCoupon: t, subscribeRedPacketInfo: i, showSubscribeRedpacketDialog: o } = (0, r.g)(e);
            this.s({
                subscribeRedPacketInfo: i,
                canReceiveSubscribeCoupon: t
            });
            if (o) {
                this.showSubscribeRedPacket();
            }
        },
        subscribeStatusChange() {
            this.s({
                isFollowing: !this.isFollowing
            });
        },
        sx: (0, r.bV)(
            (0, r._)(function () {
                var that = this;
                var { groupRedPacketNumInfo: i = {} } = that;
                var o = that.redPacketType;
                var a = s.p;
                var n = {
                    collection_activity_no: that.query.collectionActivityNo
                };
                if (o === r.W.subscribe) {
                    var { store: c = {} } = getApp();
                    var {
                        biz: { lockSubStatusVal: l }
                    } = c.getState && c.getState();
                    a = w.g;
                    n = {
                        user_no: that.organizer.userNo,
                        select_always: l !== r.gE
                    };
                }
                return (0, r.f)(
                    a({
                        data: t({}, n)
                    }).catch(() => ({})),
                    function (a) {
                        if (a && a.result) {
                            var s = a.result || {};
                            var { sendNum: n } = i;
                            var { couponInfoV2: c } = s;
                            var l = {};
                            if (o === r.W.superise) {
                                l = {
                                    'groupRedPacketNumInfo.hasValidCoupon': true,
                                    'groupRedPacketNumInfo.sendNum': (n += 1),
                                    'groupRedPacketNumInfo.canReceiveCoupon': false,
                                    canReceiveSuperiseCoupon: false
                                };
                            }
                            that.s(
                                t(
                                    {
                                        popUps: false,
                                        hasValidCoupon: true,
                                        showOpenPacket: o !== r.W.superise,
                                        showRedPacketPop: false,
                                        couponInfoV2: c,
                                        couponAmount: c.couponAmountDesc
                                    },
                                    l
                                )
                            );
                            if (o === r.W.superise) {
                                that.$showToast({
                                    title: '领取成功'
                                });
                            }
                            if (that.activityComponent) {
                                that.activityComponent.getActivityOrderDicount();
                            }
                            that.queryActCouponListToC();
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
        queryGroupSuperiseCoupon: (0, r._)(function () {
            var that = this;
            if (that.query.collectionActivityNo) {
                return (0, r.f)(
                    (0, s.n)({
                        data: {
                            collection_activity_no: that.query.collectionActivityNo
                        }
                    }).catch(() => ({})),
                    function (t) {
                        if (t && t.result) {
                            var i = t.result || {};
                            var { canReceiveCoupon: o, popUps: a, redPacketInfo: s, hasValidCoupon: n, groupRedPacketNumInfo: c } = i;
                            var l = o && a;
                            var { sendNum: u, totalNum: h } = c || {};
                            that.s({
                                canReceiveSuperiseCoupon: o,
                                popUps: a,
                                superiseRedPacketInfo: s,
                                showRedPacketPop: l,
                                redPacketType: r.W.superise,
                                groupRedPacketNumInfo: {
                                    sendNum: u,
                                    totalNum: h,
                                    hasValidCoupon: n,
                                    canReceiveCoupon: o
                                }
                            });
                        }
                    }
                );
            }
        }),
        showSubscribeRedPacket() {
            this.s({
                showRedPacketPop: true,
                redPacketType: r.W.subscribe
            });
        },
        queryReceiveCouponList: (0, r._)(function () {
            var that = this;
            if (that.organizer.userNo) {
                return (0, r.f)(
                    (0, s.o)({
                        data: {
                            user_no: that.organizer.userNo
                        }
                    }).catch(() => ({})),
                    function (t) {
                        if (t && t.result) {
                            var { couponInfoV2: i } = t.result || {};
                            var { userName: o } = that.organizer;
                            var r = (i || []).filter((e) => !e.status).map((e) => ((e.captainName = o), e));
                            that.s({
                                couponList: r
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
        closeAggregationDialog() {
            this.s({
                aggregationDialog: false
            });
        },
        getCouponInfo(e) {
            var { collectionActivityNo: i } = this.query;
            return (0, r.b)(
                t(
                    t({}, e),
                    {},
                    {
                        noErrorToast: true,
                        data: {
                            activity_no: i
                        }
                    }
                )
            ).catch(
                (t) => (
                    (0, r.aJ)({
                        e: t,
                        msg: e + ' getCouponInfo fail'
                    }),
                    t
                )
            );
        },
        getAggregationPacket: (0, r.bV)(function () {
            var { aggregationList: e = [], groupRedPacketNumInfo: i = {} } = this;
            var { collectionActivityNo: o } = this.query;
            var { validFirstCoupon: a, mallCouponVO: n, hasValidCoupon: c, couponInfoV2: l, couponAmount: u } = this;
            var h = e.map((e) => {
                if (e.type === r.ak.NEW_COMMER) {
                    var { aggregateResult: t = {} } = e;
                    var { mallCouponVO: i, globalDiscountInfo: a } = t || {};
                    if (i) {
                        return this.getCouponInfo(s.m);
                    }
                    if (a) {
                        return this.handleReceiveGlobalDiscountCoupon();
                    }
                } else {
                    if (e.type === r.ak.SUPERISE_COUPON) {
                        return (0, s.p)({
                            data: {
                                collection_activity_no: o
                            },
                            noErrorToast: true
                        }).catch(
                            (e) => (
                                (0, r.aJ)({
                                    e: e,
                                    msg: 'getActivityGroupCoupon getCouponInfo fail'
                                }),
                                e
                            )
                        );
                    }
                    if (e.type === r.ak.ASSIST_HELP) {
                        return Promise.resolve({});
                    }
                }
            });
            this.$showLoading({
                title: '领取中...'
            });
            Promise.all(h)
                .then((o) => {
                    var s = {};
                    this.$hideLoading();
                    o.forEach((t, o) => {
                        var { result: h } = t;
                        if (h) {
                            e[o].receiveSuccess = true;
                            if (e[o].type === r.ak.NEW_COMMER) {
                                var { aggregateResult: p = {} } = e[o] || {};
                                if (p.mallCouponVO) {
                                    n = h;
                                    a = true;
                                }
                            } else if (e[o].type === r.ak.SUPERISE_COUPON) {
                                var { sendNum: d } = i;
                                l = h.couponInfoV2;
                                s = {
                                    'groupRedPacketNumInfo.hasValidCoupon': true,
                                    'groupRedPacketNumInfo.sendNum': (d += 1),
                                    'groupRedPacketNumInfo.canReceiveCoupon': false,
                                    canReceiveSuperiseCoupon: false
                                };
                                e[o].couponDesc = l.couponAmountDesc;
                                u = l.couponAmountDesc;
                                c = true;
                            } else if (e[o].type === r.ak.ASSIST_HELP) {
                                c = true;
                                return Promise.resolve({});
                            }
                        }
                    });
                    if (this.activityComponent) {
                        this.activityComponent.getActivityOrderDicount();
                    }
                    this.s(
                        t(
                            {
                                receivedAggregateCoupon: true,
                                aggregationList: e,
                                validFirstCoupon: a,
                                mallCouponVO: n,
                                hasValidCoupon: c,
                                couponInfoV2: l,
                                couponAmount: u
                            },
                            s
                        )
                    );
                })
                .catch((e) => {
                    this.$hideLoading();
                    (0, r.aJ)({
                        e: e,
                        msg: 'getAggregationPacket fail'
                    });
                });
        }, 500),
        sV() {
            this.organizer.userNo
                ? (0, r.dz)({
                      url: r.L.captain,
                      params: {
                          userNo: this.organizer.userNo
                      }
                  })
                : (0, r.bk)({
                      url: r.L.index
                  });
        },
        abr: function () {
            (0, r.h)({
                title: '你还不是该团的帮卖团长，去联系供货团长设置成该团帮卖团长吧',
                icon: 'none',
                duration: 2000
            });
        },
        abs() {
            r.J.trigger(165);
        },
        loadBubble: q.l,
        sw() {
            this.s({
                showRedPacketPop: false,
                popUps: false
            });
        },
        goToChat() {
            var { collectionActivityNo: e, startTime: t, shareTrackingInfo: i, title: o, organizer: a } = this;
            var s = [];
            this.imageTextVos.forEach((e) => {
                e.type === h.M.THUMBNAIL ? s.push(...e.content) : e.type === h.M.POSTER && s.push(e.content);
            });
            var n = [];
            var c = [];
            var l = [];
            if (this.goodsInfoWithSkuVoList.length > 0) {
                this.goodsInfoWithSkuVoList.forEach((e) => {
                    n.push(e.maxOnSaleNormalPrice);
                    c.push(e.minOnSaleNormalPrice);
                    if (s.length <= 0) {
                        l = l.concat(e.picUrlList);
                    }
                });
            }
            var u = c.length > 0 ? r.N.price(Math.min(...c), 100) : 0;
            var p = n.length > 0 ? r.N.price(Math.max(...n), 100) : 0;
            var d = '';
            p === u && 0 !== u ? (d = '' + p) : p !== u && (d = u + '-' + p);
            var g = {
                priceStr: d,
                timeStr: r.N.formatTime(t / 1000, 'YYYY-MM-dd'),
                imgList: s.concat(l).concat([(0, r.ed)()]),
                title: o.trim(),
                collectionActivityNo: e
            };
            r.J.trigger(180, g);
            r.gr.call(this, {
                toUserNo: a.userNo,
                contactUrl: this.enterpriseWeChatContactUrl,
                extraParams: {
                    is_need_auto_send: 1
                }
            });
            (0, r.y)({
                page_el_sn: i.chat
            });
        },
        changeFollowStatus() {
            this.s({
                isFollowing: true
            });
        },
        changeFollow(e) {
            var { hasFollow: t } = (0, r.g)(e);
            this.s({
                isFollowing: t
            });
        },
        showRecommendHelpSellDialog() {
            this.s({
                recommendHelpSellDialogVisible: true
            });
            this.$click({
                page_el_sn: this.shareTrackingInfo.recommend
            });
        },
        Ck() {
            this.s({
                recommendHelpSellDialogVisible: false
            });
        },
        openRecommendHelpSellSharePanel() {
            var { collectionActivityNo: e, organizer: i } = this;
            this.s({
                shareConfig: {
                    collectionActivityNo: e,
                    ownerUserNo: i.userNo,
                    shareScene: 20,
                    path: r.L.activity,
                    params: t(
                        t({}, this.k()),
                        {},
                        {
                            collection_activity_no: e,
                            owner_user_no: i.userNo,
                            reco_help_sell_activity: e,
                            paramsFromServer: ['ticket']
                        }
                    )
                },
                backendDrawPoster: true,
                showShare: true,
                recommendHelpSellDialogVisible: false
            });
        },
        abt() {
            this.s({
                isFromApplyHelpSell: true,
                auditHelpSell: true
            });
        },
        submitApplyHelpSell() {
            this.loadActivityInfo();
            this.s({
                'helpSellCopyActivity.canApplyForHelpSellRole': false,
                showApplyHelpSellGuideDialog: true
            });
        },
        handleSubscribeStatus(e) {
            var { hasFollow: t } = (0, r.g)(e);
            if (this.cancelSubscribeStatus) {
                this.cancelSubscribeStatus();
            }
            this.cancelSubscribeStatus = r.J.listenOnce(195, this.submitApplyHelpSell.bind(this));
            if (void 0 !== t) {
                this.s({
                    isFollowing: t
                });
            }
        },
        abu() {
            this.s({
                hideNewActivityRedPacketTip: true
            });
        },
        abv() {
            this.$click({
                page_el_sn: te.noSubscribe
            });
            this.s({
                showSubscribeCaptainDialog: false
            });
            (0, r.an)();
        },
        abw() {
            var { $gray: e } = this;
            if (!e.locationSubscribeMessage) {
                return this.abv();
            }
            this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
            if (this.followComponent) {
                this.followComponent.s({
                    isFollow: true,
                    hasFollow: true
                });
                this.followComponent.handleFollow();
            }
            this.$click({
                page_el_sn: te.rightNowSubscribe
            });
        },
        Cy() {
            this.s({
                showHelpSellGuideDialog: false,
                showApplyHelpSellGuideDialog: false
            });
        },
        scrollToGoods(e) {
            if (void 0 === e) {
                e = true;
            }
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
            if (this.activityComponent) {
                this.activityComponent.scrollToGoodsAction(e);
            }
        },
        handleGoMyMemberCard() {
            var { userNo: e } = this.organizer || {};
            if (e) {
                (0, r.O)({
                    url: r.L.myMembershipCards,
                    params: {
                        group_owner_user_no: e
                    }
                });
            }
        },
        handleGoToPointMall() {
            var { userNo: e } = this.organizer || {};
            if (e) {
                (0, r.T)({
                    pageName: 'ktt_point_mall',
                    params: {
                        owner_user_no: e
                    }
                });
            }
        },
        abx(e) {
            return this.$baseRequest(
                t(
                    t({}, I.q),
                    {},
                    {
                        noErrorToast: true,
                        data: {
                            ticket: e
                        }
                    }
                )
            ).then((e) => {
                if (e) {
                    return e.invalid
                        ? void (0, r.h)({
                              title: '邀请已经失效',
                              icon: 'none'
                          })
                        : this.$baseRequest(
                              t(
                                  t({}, A.p),
                                  {},
                                  {
                                      noErrorToast: true,
                                      data: {
                                          userNo: this.$query.user_no,
                                          refShareUserNo: this.$query.ref_share_user_no
                                      }
                                  }
                              )
                          ).then((e) => {
                              this.s({
                                  groupAdminInviterInfo: (e || {}).result || {},
                                  showInviteGroupAdminDialog: true
                              });
                          });
                }
            });
        },
        aby() {
            this.s({
                showInviteGroupAdminDialog: !this.showInviteGroupAdminDialog
            });
        },
        abz() {
            var e = this.$query.collection_activity_no || '';
            this.$baseRequest({
                url: '/api/ktt_group/activity_manager/bind',
                data: {
                    activity_no: e
                }
            }).then((i) => {
                if (i && i.success) {
                    this.aby();
                    (0, r.aj)({
                        title: '您已成为该团管理员'
                    });
                    (0, r.dz)({
                        url: r.L.chainDetail,
                        params: t(
                            t({}, this.$query),
                            {},
                            {
                                scene_activity_no: e
                            }
                        )
                    });
                }
            });
        },
        abA() {
            this.scrollToGoods(false);
        },
        abB: (0, r._)(function () {
            var that = this;
            var { organizer: t = {}, helpSellCopyActivity: i = {} } = that;
            var o = i.status && i.status === r.cn.HAS_SELL;
            return (0, r.f)(
                that.$showModal({
                    title: '确定分享该团购吗？',
                    content: '您当前分享的是“' + t.userName + '”的团购',
                    confirmText: o ? '前往我的帮卖团' : '一键帮卖并分享',
                    cancelText: '确定',
                    id: 'helpSellShareModel'
                }),
                function (t) {
                    if (t.confirm) {
                        o ? that.abb() : that.abf();
                    }
                }
            );
        }),
        Ia() {
            this.commonBackDialog('shouldGoHome');
        },
        Ib() {
            this.commonBackDialog('shouldGoBack');
        },
        commonBackDialog(e) {
            var t;
            try {
                this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
                var i = null === (t = this.activityComponent) || void 0 === t ? void 0 : t.data.totalCount;
                var {
                    status: o,
                    backDialogInfo: { canShowBackDialog: a }
                } = this;
                if (o === r.M.DOING && i > 0 && a) {
                    this.jx();
                    return void (this[e] = true);
                }
                if (this.showBackSubscribeDialog) {
                    this.s({
                        showSubscribeCaptainDialog: true
                    });
                    return void this.abC();
                }
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                this.$error({
                    msg: 'commonBackDialog error',
                    e: e
                });
            }
            (0, r.an)();
        },
        abC: (0, r._)(function () {
            var that = this;
            return (0, r.G)(
                (0, r.o)(function () {
                    var { organizer: t } = that;
                    return (0, r.A)(r.aX, function (i) {
                        var { lastClearStorageTime: o = 0 } = that.captainShowSubscribeData;
                        that.captainShowSubscribeData.lastShowTime = i;
                        o > 0 ? o + 2592000000 < i && (that.captainShowSubscribeData.captainShowMap = {}) : (that.captainShowSubscribeData.lastClearStorageTime = i);
                        var { captainShowMap: r = {} } = that.captainShowSubscribeData;
                        var a = r[t.userNo];
                        a
                            ? ((a.lastShowTime = i), (a.showCnt += 1))
                            : ((that.captainShowSubscribeData.captainShowMap = {}),
                              (that.captainShowSubscribeData.captainShowMap[t.userNo] = {
                                  lastShowTime: i,
                                  showCnt: 1
                              }));
                        that.setCloudStorage({
                            scene: 102,
                            data: that.captainShowSubscribeData
                        });
                    });
                }, r.q)
            );
        }),
        formatLiveInfo(e) {
            var { liveInfo: t = {}, liveInfoV2VO: i = {}, formatLiveInfo: o = [], organizer: a = {} } = e;
            var s = Object.assign({}, t, i);
            var n = (o || []).find((e) => [h.M.POSTER, h.M.THUMBNAIL].includes(e.type));
            s.playUrlList = (0, r.k)(s, 'livePlayUrlVOList') || [];
            s.liveCover = s.imageUrl || s.cover || (0, r.k)(n || [], '0.content') || a.avatar;
            return s;
        },
        handleReceiveGlobalDiscountCoupon() {
            var { userNo: e } = this.organizer || {};
            return this.$baseRequest({
                url: '/api/ktt_group/platform_subsidy/v2/global_first_discount/send_coupon',
                $s: true,
                $c: true,
                data: {
                    ownerUserNo: e
                }
            }).catch((e) => e);
        },
        hideSkeletonImg() {
            this.s({
                showSkeletonImg: false
            });
            this.skeletonTransitionTrigged = true;
        },
        nvBackOrReloadToIndex() {
            (0, r.an)();
        },
        abD() {
            var { SDKVersion: e } = (0, r.b4)();
            var i = (0, r.aK)(e, '2.14.3') >= 0;
            var { subActivityType: o, subShareParams: a, collectionActivityNo: s } = this;
            var n = {
                collectionActivityNo: s,
                shareScene: 1,
                shareType: r.ef.TIMELINE
            };
            o === r.S.ACG_GOODS
                ? (n = t(
                      t({}, a),
                      {},
                      {
                          shareScene: 120
                      }
                  ))
                : a.shareScene && (n = a);
            if (i) {
                var c = this.v({
                    defaultShareInfo: {
                        title: r.gj,
                        imageUrl: T.D,
                        path: r.L.activity,
                        params: {
                            collection_activity_no: s
                        }
                    },
                    extUrlParams: {
                        _x_ref_share_src: 'poster'
                    }
                });
                var { path: l = '' } = c || {};
                l = l.replace('ref_share_channel=message', 'ref_share_channel=poster');
                this.bV(n, l);
            } else {
                this.topShareCreatePoster();
            }
        },
        topShareCreatePoster() {
            this.topShareComponent || (this.topShareComponent = this.zpSelectComponent('#top-share'));
            if (this.topShareComponent) {
                this.topShareComponent.createPoster();
            }
        },
        _abE() {
            var { isFinishLoading: e, organizer: t } = this;
            if (e && t.userNo) {
                this._aq({
                    userNo: t.userNo,
                    dataKeyList: [
                        'ownerFansNum',
                        'ownerHisOrderNum',
                        'followerCount',
                        'organizer',
                        'vipEntryInfo',
                        'pointMallEntryInfo',
                        'isFollowing',
                        'supplyIntroPreviewVo',
                        'helpSellRewardInfo'
                    ],
                    storgeKey: '125'
                });
            }
        },
        _CS(e) {
            if (void 0 === e) {
                e = '';
            }
            return this._ar({
                userNo: e,
                storgeKey: '125'
            });
        },
        abF(i) {
            var {
                captainData: o,
                activityBgUrl: a,
                subActivityType: n,
                imgPreloadPromise: c,
                helpSellCopyActivity: l,
                canMultiCopyHs: u,
                multiCopyHs: h,
                activityType: p,
                canMultiLevelHelpSell: d,
                expressNames: g,
                title: m,
                startTime: y,
                isShare: v,
                canOneCreateHelpSell: f,
                status: S,
                isSubscribe: C,
                isDelayCommission: k,
                supplyTypeList: T,
                endTime: b,
                organizer: A,
                isFromIndexJump: I,
                preloadBgUrl: L,
                participateCount: w,
                activityTagVo: P,
                activityNo: R,
                headBgCardType: D
            } = i;
            this.isUseLocalCachePreRender = true;
            var O = (0, s.j)(a, n === r.S.COMMUNITY_PUBLIC, A.themeBgUrl, A.isOfficialShowUser, A.isEnterpriseTagUser, L);
            var E = this.groupHeadBackgroundNewVersion ? 300 : 200;
            var q = '';
            if (O) {
                q = O + '?imageMogr2/strip%7CimageView2/1/w/375/h/' + (A.isOfficialShowUser ? 345 : E) + '/q/50';
                (c && !A.isOfficialShowUser) || (0, r.gS)(q);
            }
            var { saleCount: H } = (null == P ? void 0 : P.hotSaleTagVo) || {};
            var {
                isSecondCopyHelpSell: $,
                isCopyHelpSell: x,
                isHelpSellAct: M,
                showHelpSellBtn: G
            } = this._O({
                helpSellCopyActivity: l,
                canMultiCopyHs: u,
                multiCopyHs: h,
                activityType: p,
                canMultiLevelHelpSell: d,
                organizer: A
            });
            var U = 0;
            var F = '' + w;
            var B = F.indexOf('万');
            B > 0 ? (U = 10000 * Number(F.slice(0, B))) : F && (U = Number(F));
            this.abP(n);
            this.s(
                t(
                    t({}, o),
                    {},
                    {
                        title: m,
                        organizer: A,
                        thumbBgUrl: q,
                        isPreLoadFinishLoading: true,
                        showPartialSkeletonImg: true,
                        isShare: v,
                        canOneCreateHelpSell: f,
                        helpSellCopyActivity: l,
                        isHelpSellAct: M,
                        isCopyHelpSell: x,
                        showHelpSellBtn: G,
                        activityType: p,
                        status: S,
                        multiCopyHs: h,
                        isFollowing: !!C,
                        canMultiCopyHs: u,
                        isDelayCommission: k,
                        canMultiLevelHelpSell: d,
                        expressNames: g,
                        isSecondCopyHelpSell: !!$,
                        commissionConfigType: (0, _.g)({
                            supplyTypeList: T,
                            activityType: p
                        }),
                        startTime: y,
                        endTime: b,
                        createTime: (0, N.f)(y, Date.now(), !l || !l.status),
                        participateCount: U,
                        saleCount: H,
                        collectionActivityNo: R,
                        subActivityType: n
                    }
                ),
                () => {
                    var t = I ? 'jumpPrePrenderDuration' : 'navPreRender';
                    (0, r.K)({
                        type: 'activity_pre_render',
                        tags: {
                            activityPreRender: t
                        },
                        longFields: e({}, t, Date.now() - this.onLoadTime)
                    });
                }
            );
        },
        abG() {
            var { groupHelpSellAward: e, helpSellRewardInfo: t } = this;
            var { parentDragonTigerSn: i } = e || {};
            (0, r.O)({
                url: r.L.helpSellRewardToC,
                params: {
                    award_act_id: i || t.awardActId,
                    is_group_lhb: i ? 1 : '',
                    user_no: t.userNo || ''
                }
            });
        },
        onSubscribeChange() {
            this.abv();
        },
        queryActCouponListToC: (0, r._)(function () {
            var that = this;
            var { collectionActivityNo: i } = that.query;
            return (0, r.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, j.q),
                            {},
                            {
                                data: {
                                    activityNo: i,
                                    size: 10,
                                    offset: 0,
                                    couponStatus: 1
                                }
                            }
                        )
                    )
                    .catch(r.e),
                function (t) {
                    var i = (0, r.k)(t, 'result.couponList') || [];
                    if (i.length) {
                        var o = i.sort((e, t) => e.couponAmount - t.couponAmount)[0];
                        var { couponAmount: a, effectiveTimeStart: s, effectiveTimeEnd: n } = o || {};
                        if (a) {
                            that._X({
                                type: 'coupon',
                                couponAmount: r.N.price(a, 100),
                                startTime: s,
                                endTime: n
                            });
                            that.s({
                                barrageList: that.originBarrageList
                            });
                        }
                    }
                    that.s({
                        showFixedWidgetEntry: true
                    });
                }
            );
        }),
        abH: (0, r._)(function () {
            var e;
            var that = this;
            var { collectionActivityNo: i } = that.query;
            return (0, r.f)(
                that
                    .$baseRequest({
                        url: '/api/order_comments/user/comments_entry',
                        $c: true,
                        $e: true,
                        data: {
                            activity_no_list: [i],
                            show_type: 3
                        }
                    })
                    .catch(r.e),
                function (i) {
                    var { result: o } = i || {};
                    var { groupCommentsInfo: a = {}, groupShowUserEntryVo: s = {}, total: n } = o || {};
                    var c = (Object.values(a) || [])[0] || [];
                    if ((null == c ? void 0 : c.length) || (null === (e = null == s ? void 0 : s.labelList) || void 0 === e ? void 0 : e.length) || n) {
                        var l = (c || []).length;
                        var u = l > 3 ? Math.floor(Math.random() * (l - 3)) : 0;
                        c.slice(u, u + 3).forEach((e) => {
                            var { doc: i } = e;
                            var o = Math.floor(4 * Math.random());
                            if (i) {
                                that._X({
                                    type: 'text',
                                    content: '“' + (0, r.eR)(i, 14) + '”',
                                    avatarList: ae.slice(o, o + 2)
                                });
                            }
                        });
                        var h = ((null == s ? void 0 : s.labelList) || [])
                            .sort((e, t) => (t.count || 0) - (e.ccount || 0))
                            .slice(0, 2)
                            .map((e) => e.labelName);
                        if (h.length) {
                            var p = Math.floor(4 * Math.random());
                            that._X({
                                type: 'text',
                                content: '“' + h.join('” “') + '”',
                                avatarList: ae.slice(p, p + 2)
                            });
                        }
                        if (n) {
                            var d = Math.floor(4 * Math.random());
                            that._X({
                                type: 'adopt',
                                content: n,
                                avatarList: ae.slice(d, d + 2)
                            });
                        }
                        that.s({
                            barrageList: that.originBarrageList
                        });
                    }
                }
            );
        }),
        abI() {
            this.$click({
                page_el_sn: 9667014
            });
            this.s({
                showLuckyOrderDialog: true,
                showLuckyOrderRuleDialog: false
            });
        },
        abJ() {
            this.s({
                showLuckyOrderDialog: false,
                showLuckyOrderRuleDialog: false
            });
        },
        abK() {
            this.s({
                showLuckyOrderDialog: false,
                showLuckyOrderRuleDialog: true
            });
        },
        abL() {
            var { collectionActivityNo: e } = this.query;
            if (e) {
                this.$baseRequest({
                    url: '/api/ktt_order/customer/query/group_order_list',
                    $c: true,
                    $e: true,
                    noRequestLog: true,
                    data: {
                        activity_no: e,
                        page_size: 10,
                        page_number: 1,
                        show_all_help_sell_order: false
                    }
                })
                    .then((e) => {
                        var i = (0, r.k)(e, 'result.list') || [];
                        this.s({
                            followOrderChainList: i.map((e) => {
                                var { createdAt: i, subOrderList: o } = e;
                                return t(
                                    t({}, e),
                                    {},
                                    {
                                        createdAt: (0, r.ao)(i),
                                        subOrderInfo: (0, r.k)(o, '0') || {}
                                    }
                                );
                            })
                        });
                    })
                    .catch(r.e);
            }
        },
        abM() {
            var { collectionActivityNo: e } = this.query;
            if (e) {
                this.$baseRequest({
                    url: '/api/ktt_order/customer/query/group_order_list_friends_first',
                    $c: true,
                    $e: true,
                    noRequestLog: true,
                    data: {
                        activity_no: e
                    }
                })
                    .then((e) => {
                        var i = (0, r.k)(e, 'result.list') || [];
                        this.s({
                            followGroupOrderChainList: i.map((e) => {
                                var { createdAt: i, subOrderList: o } = e;
                                return t(
                                    t({}, e),
                                    {},
                                    {
                                        createdAt: (0, r.ao)(i),
                                        subOrderInfo: (0, r.k)(o, '0') || {}
                                    }
                                );
                            })
                        });
                    })
                    .catch(r.e);
            }
        },
        scrollToGoodsAction(e) {
            this.activityComponent || (this.activityComponent = this.zpSelectComponent('#activity-detail'));
            if (this.activityComponent) {
                this.activityComponent.scrollToGoodsAction(e);
            }
        },
        abN() {
            this.$click({
                page_el_sn: 9161306
            });
            (0, r.O)({
                url: r.L.couponCenter,
                params: {
                    user_no: this.organizer.userNo,
                    collection_activity_no: this.query.collectionActivityNo
                }
            });
        },
        CZ(e) {
            this.$baseRequest({
                url: '/api/ktt_gameplay/share/marketing/get_widget',
                $c: true,
                $e: true,
                noRequestLog: true,
                data: {
                    owner_user_no: e
                }
            }).then((e) => {
                var t = (0, r.k)(e, 'result.shareMarketingSn');
                if (t) {
                    var i = (0, r.k)(e, 'result.shareMarketingCoupon.discountAmount');
                    this.s({
                        fissionDiscountAmount: i / 100,
                        shareMarketingSn: t
                    });
                    this.fixedIconShow({
                        detail: {
                            fissionCoupon: true
                        }
                    });
                }
            });
        },
        CY() {
            var { shareMarketingSn: e } = this;
            (0, r.O)({
                url: r.L.fissionCouponLanding,
                params: {
                    share_marketing_sn: e
                }
            });
        },
        C1: (0, r._)(function (e) {
            var that = this;
            return (0, r.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/live_show/query_user_live_show',
                        $c: true,
                        $s: true,
                        $e: true,
                        noRequestLog: true,
                        data: {
                            userNo: e
                        }
                    })
                    .catch(r.e),
                function (e) {
                    var i = (0, r.k)(e, 'result.liveInfoV2Vo.roomId');
                    if (i) {
                        that.s({
                            roomId: i
                        });
                    }
                }
            );
        }),
        abO() {
            this.s({
                showShareTips: false
            });
        },
        abP(e) {
            var t = 9 === e;
            this.isAcgTheme = t;
            (0, r.b5)((0, r.eN)(t));
        },
        showShoppingPanel() {
            var e = this.zpSelectComponent('#activity-detail');
            if (e) {
                e.handleSubmit();
            }
        },
        abQ() {
            this.$showToast({
                title: '暂不支持分享'
            });
        }
    }
});
</script>
<style>
.bdu {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    position: absolute;
    width: 100%;
}
.bdu .bdv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/03c8.png.slim.png');
}
.bdu .bdv,
.bdu .bdw {
    background-repeat: no-repeat;
    background-size: contain;
    height: 64rpx;
    width: 64rpx;
}
.bdu .bdw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3451.png');
}
.bdu .bdx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/dcfb.png.slim.png');
}
.bdu .bdx,
.bdu .bdy {
    background-color: initial;
    background-repeat: no-repeat;
    background-size: contain;
    height: 64rpx;
    margin-left: 16rpx;
    width: 64rpx;
}
.bdu .bdy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/hx/5e472d.png.slim.png');
}
.bdu .b- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/474e.png.slim.png');
}
.bdu .b-,
.bdu .bdz {
    background-color: initial;
    background-repeat: no-repeat;
    background-size: contain;
    height: 64rpx;
    margin: 0 0 0 16rpx;
    width: 64rpx;
}
.bdu .bdz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/hx/783b55.png.slim.png');
}
.bdu.bd0 .bdv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b9ea.png.slim.png');
}
.bdu.bd0 .bdv,
.bdu.bd0 .bdw {
    backdrop-filter: blur(2px);
    border-radius: 32rpx;
}
.bdu.bd0 .bdw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d58b.png');
}
.bdu.bd0 .bdx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/38ee.png.slim.png');
}
.bdu.bd0 .bdx,
.bdu.bd0 .bdy {
    backdrop-filter: blur(2px);
    border-radius: 32rpx;
}
.bdu.bd0 .bdy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/hx/5e472d.png.slim.png');
}
.bdu.bd0 .b- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c7f3.png.slim.png');
}
.bdu.bd0 .b-,
.bdu.bd0 .bdz {
    backdrop-filter: blur(2px);
    border-radius: 32rpx;
}
.bdu.bd0 .bdz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/hx/783b55.png.slim.png');
}
.bd1 {
    background-color: #fff;
    height: 100vh;
    opacity: 1;
    overflow: hidden;
    pointer-events: none;
    position: absolute;
    transition: opacity 0.35s ease-in-out;
    width: 750rpx;
    will-change: opacity;
    z-index: 9999;
}
.bd1.t6 {
    opacity: 0;
}
.bd1 .bd2 {
    height: 400rpx;
    width: 750rpx;
}
.bd1 .bd2.s3 {
    height: 600rpx;
}
.bd1 .bd2 {
    background: #ededed;
}
.bd1 .bd3 .bd4 {
    background: #f5f5f5;
    border-radius: 10rpx;
    height: 20rpx;
}
.bd1 .bd3 .bd5 {
    background-image: linear-gradient(180deg, hsla(0, 0%, 100%, 0), #f8f8f8 40rpx, #fff 98%);
    margin-top: -40rpx;
    padding: 0 24rpx;
}
.bd1 .bd3 .bd6 {
    background-image: linear-gradient(1deg, hsla(0, 0%, 96%, 0.38), #fff 60%, hsla(0, 0%, 100%, 0.84));
    border-radius: 16rpx;
    height: 274rpx;
    padding: 24rpx;
}
.bd1 .bd3 .bd6 .bd7 {
    justify-content: space-between;
}
.bd1 .bd3 .bd6 .bd7,
.bd1 .bd3 .bd6 .bd8 {
    align-items: center;
    display: flex;
}
.bd1 .bd3 .bd6 .bd8 .bd9 {
    background: #f5f5f5;
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.bd1 .bd3 .bd6 .bd8 .bd_ {
    margin-left: 18rpx;
}
.bd1 .bd3 .bd6 .bd8 .bd_ .alw {
    width: 340rpx;
}
.bd1 .bd3 .bd6 .bd8 .bd_ .bd- {
    margin-top: 16rpx;
    width: 238rpx;
}
.bd1 .bd3 .bd6 .bea .btn {
    background: #f5f5f5;
    border-radius: 8rpx;
    height: 44rpx;
    width: 108rpx;
}
.bd1 .bd3 .bd6 .bea .beb {
    margin-top: 12rpx;
}
.bd1 .bd3 .bd6 .gi {
    align-items: center;
    display: flex;
    margin-top: 14rpx;
}
.bd1 .bd3 .bd6 .gi .a02 {
    margin-right: 8rpx;
    width: 96rpx;
}
.bd1 .bd3 .bd6 .bec {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 48rpx;
}
.bd1 .bd3 .bd6 .bec .bed {
    width: 312rpx;
}
.bd1 .bd3 .bee {
    background-color: #fff;
    padding: 40rpx 24rpx 0;
}
.bd1 .bd3 .ek .bef {
    margin-top: 24rpx;
    width: 238rpx;
}
.bd1 .bd3 .beg {
    background: #f7f7f7;
    border-radius: 8rpx;
    height: 128rpx;
    margin-top: 24rpx;
}
.bd1 .bd3 .beh {
    margin-top: 24rpx;
    width: 238rpx;
}
.bd1 .bd3 .bei {
    background: #f7f7f7;
    border-radius: 8rpx;
    height: 610rpx;
    margin-top: 40rpx;
}
.bd1 .bej {
    background: #fff;
    border-radius: 10rpx;
    height: 20rpx;
}
.bd1 .bek {
    background-color: #efefef;
    height: 612rpx;
    padding-top: 426rpx;
}
.bd1 .bek .bel {
    padding: 0 32rpx 42rpx;
}
.bd1 .bek .alu {
    justify-content: space-between;
}
.bd1 .bek .alu,
.bd1 .bek .bem {
    align-items: center;
    display: flex;
}
.bd1 .bek .bem .bd9 {
    background: #fff;
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.bd1 .bek .bem .alw {
    margin-left: 16rpx;
    width: 194rpx;
}
.bd1 .bek .ben {
    align-items: center;
    display: flex;
}
.bd1 .bek .ben .btn {
    background: #fff;
    border-radius: 8rpx;
    height: 44rpx;
    width: 96rpx;
}
.bd1 .bek .ben .beb {
    margin-left: 12rpx;
}
.bd1 .bek .ah- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 48rpx;
}
.bd1 .bek .ah- .beo {
    width: 282rpx;
}
.bd1 .bek .ah- .bep {
    align-items: center;
    display: flex;
}
.bd1 .bek .ah- .bep .beq {
    margin-left: 16rpx;
    width: 64rpx;
}
.bd1 .ber {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 14rpx;
    height: 20rpx;
}
.bd1 .bes {
    background: #fff;
    border-radius: 16rpx 16rpx 0 0;
    padding: 40rpx 32rpx 72rpx;
    position: relative;
    top: -12rpx;
}
.bd1 .bes .bet {
    width: 638rpx;
}
.bd1 .bes .beu {
    margin-top: 24rpx;
    width: 282rpx;
}
.bd1 .bes .bev {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 128rpx;
    margin-top: 24rpx;
}
.bd1 .bes .bew {
    margin-top: 24rpx;
    width: 282rpx;
}
.bd1 .bes .bei {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 644rpx;
    margin-top: 24rpx;
}
.bex {
    height: 404rpx;
    width: 582rpx;
}
.tt {
    height: 100vh;
    position: relative;
    width: 100vw;
}
.tt .aqf {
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
.tt .axe {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    display: flex;
    flex-direction: row;
    font-size: 30rpx;
    height: 80rpx;
    justify-content: center;
    width: 304rpx;
}
.tt .axe,
.tt .axf {
    border-radius: 8rpx;
    color: #fff;
    margin-top: 48rpx;
}
.tt .axf {
    background-color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    width: 176rpx;
}
page {
    background-color: #f5f5f5;
    min-height: 100vh;
}
.customer-bg-container {
    background-color: initial;
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 400rpx;
    margin-bottom: -20rpx;
}
.customer-bg-container.s3 {
    height: 600rpx;
}
.customer-bg-container.a2o {
    height: 384rpx;
    margin-bottom: 0;
}
.bez {
    border-radius: 16rpx 16rpx 0 0;
    overflow: hidden;
    position: relative;
}
.be0,
.bez {
    background: #fff;
}
.be0 .be2 {
    background: rgba(0, 0, 0, 0.03) !important;
    margin-top: 0 !important;
    margin: 0 32rpx;
}
.be0 .be3 {
    background: #fff;
    padding-bottom: 8rpx;
    padding-top: 8rpx;
}
.be4 {
    height: 0;
    width: 0;
}
.be4,
.be5 {
    position: relative;
}
.observer-line {
    background: transparent;
    height: 1rpx;
    width: 100%;
}
.be8 {
    margin: 0 auto;
    position: relative;
}
.be9 {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: center;
    width: 100%;
}
.be_ .be- {
    background: #fff;
    padding: 24rpx;
    position: relative;
}
.be_ .be-::after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1px;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
}
.be_ .be- .bfa {
    flex-direction: column;
}
.be_ .be- .bfa,
.be_ .be- .bfb {
    align-items: center;
    display: flex;
}
.be_ .be- .bfb {
    width: 100%;
}
.be_ .be- .bfb .bfc {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    padding: 0 32rpx 0 8rpx;
}
.be_ .be- .bfb .bfc .bfd {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.be_ .be- .bfb .bfc .bfd .bfe {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 52rpx;
    margin-bottom: 8rpx;
    width: 52rpx;
}
.be_ .be- .bfb .bfc .bfd .bff {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ca90.png.slim.png');
    height: 48rpx;
    width: 48rpx;
}
.be_ .be- .bfb .bfc .bfd .bfg {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 22rpx;
    width: 66rpx;
}
.be_ .be- .bfb .bfh {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    justify-content: center;
    margin-left: -8rpx;
    margin-right: 16rpx;
}
.be_ .be- .bfb .bfh .bfd {
    align-items: center;
    display: flex;
    flex-direction: column;
    width: 118rpx;
}
.be_ .be- .bfb .bfh .bfd.bfi:first-child {
    width: 156rpx;
}
.be_ .be- .bfb .bfh .bfd .bfe {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 52rpx;
    margin-bottom: 8rpx;
    width: 52rpx;
}
.be_ .be- .bfb .bfh .bfd .bff {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ca90.png.slim.png');
    height: 48rpx;
    width: 48rpx;
}
.be_ .be- .bfb .bfh .bfd .bfj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cca8.png.slim.png');
    height: 48rpx;
    width: 48rpx;
}
.be_ .be- .bfb .bfh .bfd .bfg {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 22rpx;
    white-space: nowrap;
}
.be_ .be- .bfb .ac6 {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    flex: 1;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.be_ .be- .bfb .ac6.bfk {
    opacity: 0.5;
}
.be_ .be- .bfb .ac9 {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    flex-grow: 1;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.be_ .be- .bfb .bfl,
.be_ .be- .bfb .bfl .ac1 {
    align-items: center;
    display: flex;
    flex-grow: 1;
}
.be_ .be- .bfb .bfl .ac1 {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    width: calc(50% - 12rpx);
}
.be_ .be- .bfb .bfl .ac1 .bfm {
    align-items: center;
}
.be_ .be- .bfb .bfl .ac1 .bfm,
.be_ .be- .bfb .bfl .ac1 .bfm .bfn {
    display: flex;
    flex-wrap: nowrap;
    justify-content: center;
    white-space: nowrap;
}
.be_ .be- .bfb .bfl .ac1 .bfm .bfn {
    align-items: baseline;
    font-family: ktt-number;
    margin-left: 13rpx;
}
.be_ .be- .bfb .bfl .ac1 .bfm .bfn .bfo {
    font-weight: 700;
}
.be_ .be- .bfb .bfl .ac1 .bfm .bfn .g5 {
    margin-left: -6rpx;
    white-space: nowrap;
}
.be_ .be- .bfb .bfl .ac1.bfp {
    margin-left: 24rpx;
    position: relative;
}
.be_ .be- .bfb .bfl .ac1.bfp.dr {
    margin-left: 0;
}
.be_ .be- .bfb .bfl .ac1.bfi {
    background: #fff;
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.be_ .be- .bfb .bfl .ac1.bfq {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
.be_ .be- .bfr {
    padding: 5rpx 0;
}
.be_ .be- .bfr,
.be_ .be- .bfr .bfs {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.be_ .be- .bfr .bfs {
    flex-direction: column;
    height: 80rpx;
}
.be_ .be- .bfr .bfs:first-child {
    margin-right: 118rpx;
}
.be_ .be- .bfr .bfs .bft {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/31ab.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 52rpx;
    width: 60rpx;
}
.be_ .be- .bfr .bfs .bfu {
    color: #58595b;
    font-size: 24rpx;
    font-weight: 400;
    height: 24rpx;
    line-height: 24rpx;
    margin-top: 4rpx;
}
.be_ .be- .bfr .bfs .bfu.bfv {
    margin-top: 12rpx;
}
.be_ .be- .bfr .bfs .ep {
    align-items: baseline;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-weight: 500;
    line-height: 1;
}
.be_ .be- .bfr .bfs .ep .bfw {
    font-size: 24rpx;
}
.be_ .be- .bfr .bfs .ep .g5 {
    font-size: 36rpx;
}
.be_ .be- .bfr .bfx {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    display: flex;
    height: 72rpx;
    justify-content: center;
    margin-left: 82rpx;
    width: 228rpx;
}
.be_ .be- .bfr .bfx .bfy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e94.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 44rpx;
}
.be_ .be- .bfr .bfx .bfu {
    color: var(--theme-color-green, #07c160);
    font-size: 32rpx;
    font-weight: 400;
    line-height: 32rpx;
    margin-left: 8rpx;
}
.be_ .be- .bfz {
    justify-content: space-between;
    padding-top: 8rpx;
}
.be_ .be- .bfz,
.be_ .be- .bfz .bf0 {
    align-items: center;
    display: flex;
}
.be_ .be- .bfz .bf0 .bf1 {
    color: #58595b;
    font-size: 24rpx;
    font-weight: 400;
}
.be_ .be- .bfz .bf0 .bf2 {
    color: #07c160;
    font-size: 24rpx;
    font-weight: 500;
    height: 36rpx;
    line-height: 36rpx;
}
.be_ .be- .bfz .bf0 .bf2 text {
    font-size: 36rpx;
}
.be_ .be- .bfz .bf0 .bf3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/51b1.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.be_ .be- .bfz .bfx {
    margin: 0 !important;
}
@keyframes scroll {
    0% {
        transform: translateX(0);
    }
    100% {
        transform: translateX(-100%);
    }
}
.bf5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ef2c.png.slim.png');
}
.bf5,
.bf6 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    width: 108rpx;
}
.bf6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d794.png.slim.png');
}
.bf7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5fed.png.slim.png');
}
.bf7,
.bf8 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    width: 108rpx;
}
.bf8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5540.png.slim.png');
}
.bf9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/adeb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    width: 108rpx;
}
.bf_ .bf- {
    align-items: center;
    background: hsla(0, 0%, 100%, 0.95);
    border: 1px solid #f2f2f2;
    border-radius: 200rpx 0rpx 0rpx 200rpx;
    border-right: 0;
    display: flex;
    height: 114rpx;
    margin-top: 24rpx;
    padding-left: 16rpx;
    padding-right: 16rpx;
    width: 140rpx;
}
.bf_ .bf- .bf5,
.bf_ .bf- .bf6,
.bf_ .bf- .bf7,
.bf_ .bf- .bf8,
.bf_ .bf- .bf9 {
    height: 94rpx;
    width: 94rpx;
}
.bf_ .bga {
    height: 108rpx;
    margin-right: 16rpx;
    width: 108rpx;
}
.bgb {
    background: #fff;
    border: 1px solid #f2f2f2;
    border-radius: 200rpx 0rpx 0rpx 200rpx;
    box-shadow: 0rpx 4rpx 16rpx 0rpx rgba(0, 0, 0, 0.05);
    height: 114rpx;
    overflow: hidden;
    padding: 16rpx;
    position: relative;
    width: 154rpx;
}
.bgb,
.bgb .bga {
    align-items: center;
    display: flex;
}
.bgb .bga {
    background-color: #fff;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8daa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 98rpx;
    left: 16rpx;
    padding-left: 6rpx;
    position: absolute;
    top: 6rpx;
    width: 122rpx;
}
.bgb .bga .bf5,
.bgb .bga .bf6,
.bgb .bga .bf7,
.bgb .bga .bf8,
.bgb .bga .bf9 {
    height: 84rpx;
    width: 84rpx;
}
.bgc {
    position: relative;
}
.bgc.bgd {
    background: linear-gradient(#ff2457, #ff5c33) !important;
    background-image: linear-gradient(132deg, #ff2457, #ff5c33) !important;
}
.bge {
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 200rpx 200rpx 200rpx 0;
    color: #fff;
    font-family: PingFangSC-Regular;
    font-size: 20rpx;
    justify-content: center;
    line-height: 20rpx;
    padding: 8rpx 10rpx;
    position: absolute;
    right: 0;
    top: -16rpx;
}
.bge,
.bgf {
    align-items: center;
    display: flex;
}
.bgf {
    flex-direction: column;
    padding: 48rpx 0 28rpx;
}
.bgf image {
    border-radius: 50%;
    display: block;
    height: 108rpx;
    margin-bottom: 20rpx;
    width: 108rpx;
}
.bgf .gn {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 40rpx;
    line-height: 40rpx;
    margin-bottom: 44rpx;
}
.bgf .gn .j {
    max-width: 8em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bgf .lm {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
}
.bgf .fp,
.bgf .lm {
    text-align: center;
    width: 502rpx;
}
.bgf .fp {
    color: #9c9c9c;
    font-size: 26rpx;
    height: 74rpx;
    line-height: 74rpx;
}
.bgg {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 94rpx;
    padding: 40rpx 32rpx 10rpx;
}
.bgg .bgh {
    color: #ff6722;
    max-width: 264rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bgi {
    border-top: 2rpx solid rgba(0, 0, 0, 0.03);
}
.bgi .bgj {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    box-shadow: 0-2rpx 0 0 rgba(0, 0, 0, 0.03);
    display: flex;
    height: 100rpx;
    margin: 24rpx 32rpx;
    padding: 24rpx;
}
.bgi .bgj .bgk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/719c.png.slim.png');
}
.bgi .bgj .bgk,
.bgi .bgj .bgl {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 52rpx;
    width: 52rpx;
}
.bgi .bgj .bgl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e1b.png.slim.png');
}
.bgi .bgj .bgm {
    color: #151516;
    font-size: 30rpx;
    margin-left: 16rpx;
}
.bgi .bgj .bgn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4981.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: auto;
    margin-right: 6rpx;
    width: 24rpx;
}
.bgo {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 200rpx;
    padding-top: 52rpx;
}
.bgo .bgp {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
}
.bgo .bgq {
    color: #9c9c9c;
    font-size: 28rpx;
    height: 80rpx;
    line-height: 40rpx;
    margin-top: 24rpx;
    width: 654rpx;
}
.bgo .bgq,
.bgs {
    text-align: center;
}
.bgs {
    background-color: #fff;
    border-radius: 20rpx;
    line-height: 1;
    width: 580rpx;
}
.bgs .bgt {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    padding-top: 48rpx;
}
.bgs .bgv {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 24rpx 32rpx 48rpx;
    word-break: break-all;
}
.bgs .bgw,
.bgs .ll {
    color: var(--theme-color-green, #07c160);
}
.bgs .bgw {
    background: transparent;
    border-radius: 0;
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    font-size: 34rpx;
    line-height: 1;
    padding: 40rpx 0 38rpx;
}
.bgs .bgw::after {
    content: unset;
}
.bgx {
    background-color: #fff;
    padding: 40rpx 32rpx 0;
}
.bgy {
    background: #fff;
    bottom: 0;
    left: 0;
    padding-bottom: env(safe-area-inset-bottom);
    pointer-events: none;
    position: fixed;
    right: 0;
    z-index: 199;
}
.bgy .bgz {
    justify-content: space-between;
    padding: 24rpx;
}
.bgy .bgz,
.bgy .bgz .bg0,
.bgy .bgz .bg1 {
    align-items: center;
    background-color: #fff;
    display: flex;
}
.bgy .bgz .bg0,
.bgy .bgz .bg1 {
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.bgy .bgz .bg0 {
    color: var(--theme-color-green, #07c160);
}
.bgy .bgz .bg1 {
    background: rgba(7, 193, 96, 0.5);
    border: none;
    margin-left: 24rpx;
}
.bgy .axd {
    padding: 12rpx 24rpx;
}
.bgy .axd .bg2 {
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
.bg3 {
    background: linear-gradient(#ff2457, #ff5c33);
    background-image: linear-gradient(132deg, #ff2457, #ff5c33);
    height: 70rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.bg3,
.bg3 .bg4 {
    align-items: center;
    display: flex;
}
.bg3 .bg5 {
    height: 26rpx;
    margin-right: 6rpx;
    width: 70rpx;
}
.bg3 .bg6 {
    color: #fff;
    font-size: 26rpx;
    line-height: 34rpx;
    max-width: 586rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.bg3 .bg7 {
    height: 40rpx;
    width: 20rpx;
}
.ba3 {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx 40rpx 40rpx;
    width: 580rpx;
}
.ba3 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dee.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.ba3 .aw2 {
    color: #151516;
    line-height: 1;
    margin-bottom: 40rpx;
    text-align: center;
}
.ba3 .aw2 .ba4 {
    font-size: 34rpx;
    font-weight: 500;
}
.ba3 .aw2 .gr {
    color: #58595b;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-top: 20rpx;
}
.ba3 .aw2 .alu {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 40rpx;
}
.ba3 .aw2 .alu .h {
    border-radius: 2px;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.ba3 .aw2 .alu .j2 {
    color: #58595b;
    font-size: 28rpx;
}
.ba3 .ha .lf {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 516rpx;
}
.ba3 .ha .u6 {
    color: #07c160;
    font-size: 30rpx;
    margin-top: 32rpx;
    text-align: center;
}
.bg8 {
    bottom: 204rpx;
    left: 32rpx;
    pointer-events: none;
    position: fixed;
    z-index: 120;
}
.bg8 .bg9 {
    height: calc(106rpx * var(--ktt-font-scale, 1));
    width: 500rpx;
}
.bg8 .bg9.bg_ {
    height: calc(50rpx * var(--ktt-font-scale, 1));
}
.bg8 .bg9 .bg- {
    display: flex;
}
.bg8 .bg9 .bg-:not(:first-child) {
    margin-top: 16rpx;
}
.bg8 .bg9 .bha,
.bg8 .bg9 .bhb {
    background: hsla(0, 0%, 100%, 0.85);
    border-radius: calc(22rpx * var(--ktt-font-scale, 1));
    color: #151516;
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    height: calc(44rpx * var(--ktt-font-scale, 1));
    line-height: calc(44rpx * var(--ktt-font-scale, 1));
    overflow: hidden;
    padding: 0 16rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bg8 .bg9 .bhb {
    align-items: center;
    display: inline-flex;
}
.bg8 .bg9 .bhb .bhc {
    margin-left: -20rpx;
}
.bg8 .bg9 .bhb .bhc:first-of-type {
    margin-left: -12rpx;
}
.bg8 .bg9 .bhb .bhd {
    border-radius: calc(18rpx * var(--ktt-font-scale, 1));
    height: calc(36rpx * var(--ktt-font-scale, 1));
    width: calc(36rpx * var(--ktt-font-scale, 1));
}
.bg8 .bg9 .bhb .bhe {
    align-items: center;
    display: flex;
    margin-left: 8rpx;
    text-overflow: ellipsis;
}
.bg8 .bg9 .bhb .bhe text {
    color: #ff6722;
}
.bg8 .bg9 .bhb .bhe .bhf {
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
}
.bg8 .bg9 .bhb .bhg {
    height: calc(28rpx * var(--ktt-font-scale, 1));
    width: calc(28rpx * var(--ktt-font-scale, 1));
}
.bg8 .bg9 .bhb .bhh {
    margin-left: 8rpx;
}
.bg8 .bg9 .bhb .bhh text {
    color: var(--theme-color-green, #07c160);
}
.gk {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 108rpx;
    justify-content: center;
    width: 108rpx;
}
.gk,
.gk.j5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cd83.gif');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.gk.j5 {
    height: 94rpx;
    width: 94rpx;
}
.gk.j5 .akg {
    transform: translateY(-18rpx);
}
.gk.j5 .akg .g5 {
    font-size: 28rpx;
}
.gk .akg {
    color: #f22424;
    font-family: PingFangSC-Medium;
    font-size: 16rpx;
    font-weight: 600;
    text-align: justify;
    transform: translateY(-20rpx);
}
.gk .akg .g5,
.gk .akg .gp {
    display: inline-block;
}
.gk .akg .g5 {
    font-size: 32rpx;
}
.bhi {
    position: relative;
}
.bhi .bhj {
    align-items: center;
    background: rgba(0, 0, 0, 0.8);
    border-radius: 4px;
    display: flex;
    height: 40rpx;
    left: calc(50% + 10rpx);
    margin-top: 10rpx;
    padding-left: 10rpx;
    padding-right: 10rpx;
    position: absolute;
    transform: translateX(-50%);
    width: -webkit-max-content;
    width: max-content;
}
.bhi .bhj .j- {
    height: 24rpx;
    margin-right: 4rpx;
    width: 24rpx;
}
.bhi .bhj .g0 {
    height: 24rpx;
    margin-left: 10rpx;
    width: 24rpx;
}
.bhi .bhj .bhk {
    height: 6rpx;
    left: 50%;
    position: absolute;
    top: -6rpx;
    transform: translateX(-50%);
    width: 16rpx;
}
.bhi .bhj text {
    color: #fff;
    font-size: 24rpx;
}
@import '@/pages/activity/activity.css';
</style>
