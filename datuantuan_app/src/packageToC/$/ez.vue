<template>
    <view>
        <scroll-view scrollX @scroll="handleScroll" class="a3t" v-if="visibleArr.length > 1">
            <v :class="'a3i ' + (visibleArr.length > 2 ? 'a2x' : 'a3j') + ' ' + (isFromActivity ? 'a3m' : 'a3n')" id="banner-wrap">
                <v @tap.native="tC" class="a3k" :data-log="tracking.publicPraiseCell" v-if="wordMouthInfo.markId">
                    <v class="a27">
                        <e useNew :log="tracking.publicPraiseCell">
                            <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
                        </e>
                        <v class="d4" v-if="showPraiseInfo && publicPraiseInfo.posEvalRto">
                            <text>{{ publicPraiseInfo.posEvalRto }}%</text>
                            好评
                        </v>
                        <v class="d4" v-else-if="wordMouthInfo.status === PUBLIC_PRAISR_STATUS.LOCKED && !showPraiseInfo">未解锁</v>
                    </v>
                    <v class="a3d">
                        <v class="a3e" v-if="wordMouthInfo.status === PUBLIC_PRAISR_STATUS.LOCKED && !showPraiseInfo"></v>
                        <v class="ev"></v>
                    </v>
                </v>
                <v
                    @tap.native="parseEventDynamicCode($event, helpSellApplyIsUnderReview ? 'showApplyToast' : 'e9')"
                    class="a3k"
                    v-if="(showSupplyIntro || helpSellApplyIsUnderReview) && isFromActivity"
                >
                    <v class="a27">
                        <v class="a3b"></v>
                        <v class="t">申请帮卖</v>
                        <v class="a28" v-if="helpSellApplyIsUnderReview"></v>
                    </v>
                    <v class="a3d">
                        <v class="ev"></v>
                    </v>
                </v>
                <v @tap.native="tm" class="a3k" v-if="!isFromActivity && showHelpSellBtn">
                    <v class="a27">
                        <v class="a2-"></v>
                        <v class="t">推荐赚佣金</v>
                    </v>
                    <v class="a3d">
                        <v class="ev"></v>
                    </v>
                </v>
                <v @tap.native="goToMyMemberCard" class="a3k" data-tracking-key="GROUP_VIP_ENTRY" v-if="vipEntryInfo.visible">
                    <v class="a27">
                        <block v-if="vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.OPEN && vipEntryInfo.isVip">
                            <e useNew :log="tracking.publicPraiseCell">
                                <v class="a3a"></v>
                            </e>
                            <v class="t">VIP{{ vipEntryInfo.vipLevel }}会员</v>
                            <v class="d4">
                                可享
                                <text>{{ vipEntryInfo.discount }}</text>
                                折
                            </v>
                        </block>
                        <block v-else>
                            <v class="a3a"></v>
                            <v class="t">会员权益</v>
                            <v class="d4" v-if="vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED">团长调整中</v>
                            <v class="d4" v-else>
                                最高享
                                <text>{{ vipEntryInfo.maxDiscount }}</text>
                                折
                            </v>
                        </block>
                    </v>
                    <v class="ev" v-if="!disableVipForward"></v>
                </v>
                <v @tap.native="goToPointMall" class="a3k" data-tracking-key="GROUP_POINT_MALL_ENTRY" v-if="pointMallEntryInfo.visible">
                    <v class="a27">
                        <e useNew @onImpr="onImpr" data-tracking-key="GROUP_POINT_MALL_ENTRY">
                            <v class="a3c"></v>
                        </e>
                        <v class="t">积分商城</v>
                        <v class="d4" v-if="pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE">团长调整中</v>
                        <v class="d4" v-else-if="pointMallEntryInfo.point > 0">
                            可用
                            <text>{{ pointMallEntryInfo.point > 99999 ? '99999+' : pointMallEntryInfo.point }}</text>
                            分
                        </v>
                        <v class="d4" v-else>跟团赢积分</v>
                    </v>
                    <v class="ev"></v>
                </v>
            </v>
        </scroll-view>
        <v :class="'a3i a3l ' + (isFromActivity ? 'a3m' : 'a3n')" v-else-if="visibleArr.length == 1">
            <v
                @tap.native="parseEventDynamicCode($event, helpSellApplyIsUnderReview ? 'showApplyToast' : 'e9')"
                class="a3k"
                v-if="(showSupplyIntro || helpSellApplyIsUnderReview) && isFromActivity"
            >
                <v class="a27">
                    <v class="a3b"></v>
                    <v class="t">申请帮卖</v>
                    <v class="a28" v-if="helpSellApplyIsUnderReview"></v>
                </v>
                <v class="a3d">
                    <v class="ev"></v>
                </v>
            </v>
            <v
                @tap.native="goToMyMemberCard"
                :class="'a3k vip-ext-cls ' + (vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED ? 'a3h' : '')"
                data-tracking-key="VIP_ENTRY"
                v-else-if="vipEntryInfo.visible"
            >
                <v class="a27 a3q">
                    <v class="a29">
                        <e useNew @onImpr="onImpr" data-tracking-key="POINT_MALL_ENTRY">
                            <v class="a3a"></v>
                        </e>
                        <v class="t" v-if="!vipEntryInfo.useDot">会员权益</v>
                        <v class="a3o" v-else>会员权益 ·</v>
                    </v>
                    <block v-if="vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.OPEN">
                        <v class="d4" v-if="vipEntryInfo.isVip">
                            当前等级VIP{{ vipEntryInfo.vipLevel }}，可享购物
                            <text>{{ vipEntryInfo.discount }}</text>
                            折
                        </v>
                        <v class="d4" v-else>
                            成为团长会员，最高可享购物
                            <text>{{ vipEntryInfo.maxDiscount }}</text>
                            折
                        </v>
                    </block>
                    <v class="d4" v-if="vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED">团长调整中</v>
                    <v class="ev vip-ext-right-arrow-cls" v-if="!disableVipForward"></v>
                </v>
            </v>
            <v
                @tap.native="goToPointMall"
                :class="'a3k ' + (pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE ? 'a3h' : '')"
                data-tracking-key="POINT_MALL_ENTRY"
                v-else-if="pointMallEntryInfo.visible"
            >
                <v class="a27 a3q">
                    <v class="a29">
                        <e useNew @onImpr="onImpr" data-tracking-key="POINT_MALL_ENTRY">
                            <v class="a3c"></v>
                        </e>
                        <v class="t">积分商城</v>
                    </v>
                    <v class="d4" v-if="pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE">团长调整中</v>
                    <v class="d4" v-else-if="pointMallEntryInfo.point > 0">
                        当前
                        <text>{{ pointMallEntryInfo.pointDesc }}</text>
                        积分，点击兑换超值奖品
                    </v>
                    <v class="d4" v-else>跟团购买可获得积分奖励，兑换超值奖品</v>
                </v>
                <v class="ev"></v>
            </v>
            <v @tap.native="tC" class="a3k" :data-log="tracking.publicPraiseCell" v-else-if="wordMouthInfo.markId">
                <v class="a27 a3q" v-if="showPraiseInfo">
                    <v class="a29">
                        <e useNew :log="tracking.publicPraiseCell">
                            <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
                        </e>
                    </v>
                    <v class="d4" v-if="bubbleList.length">
                        <block v-if="bubbleList[bubbleIndex].showCount">
                            <text>{{ bubbleList[bubbleIndex].count }}人</text>
                            评价他“{{ bubbleList[bubbleIndex].name }}”
                        </block>
                        <block v-else>团长们评价他“{{ bubbleList[bubbleIndex].name }}”</block>
                    </v>
                </v>
                <v class="a27 a3q" v-else>
                    <v class="a29">
                        <e useNew :log="tracking.publicPraiseCell">
                            <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
                        </e>
                    </v>
                    <v class="d4" v-if="reputationData.isUnlk">恭喜解锁帮卖口碑，快去看看吧</v>
                    <v class="d4" v-else-if="reputationData.shpRtoDiff">
                        需提高
                        <text v-if="reputationData.shpRto !== -1">{{ reputationData.shpRtoDiff }}%</text>
                        发货率可解锁(自己可见)
                    </v>
                    <v class="d4" v-else-if="reputationData.weightedCrtAfsRtoDiff">
                        需提高
                        <text v-if="reputationData.weightedCrtAfsRto !== -1">{{ reputationData.weightedCrtAfsRtoDiff }}%</text>
                        售后率可解锁(自己可见)
                    </v>
                    <v class="d4" v-else-if="reputationData.scrCnt">
                        还需
                        <text>{{ reputationData.scrCnt }}</text>
                        条评价有机会解锁(自己可见)
                    </v>
                    <v class="d4" v-else-if="reputationData.ngtiveScrRtoDiff">
                        需降低
                        <text v-if="reputationData.ngtiveScrRto !== -1">{{ reputationData.ngtiveScrRtoDiff }}%</text>
                        差评率可解锁(自己可见)
                    </v>
                </v>
                <v class="a3d">
                    <v class="a3e" v-if="wordMouthInfo.status === PUBLIC_PRAISR_STATUS.LOCKED && !showPraiseInfo"></v>
                    <v class="a3g"></v>
                </v>
            </v>
            <v @tap.native="tm" class="a3k" v-else-if="!isFromActivity && showHelpSellBtn">
                <v class="a27">
                    <v class="a2-"></v>
                    <v class="t">推荐赚佣金</v>
                </v>
                <v class="a3d">
                    <v class="ev"></v>
                </v>
            </v>
        </v>
        <v class="a3u" v-if="isFromActivity && visibleArr.length > 2">
            <v class="a3v">
                <v class="ary" :style="'transform: translateX(' + innerTrackLeft + 'px) translateZ(0px);'"></v>
            </v>
        </v>
    </view>
</template>

<style></style>
