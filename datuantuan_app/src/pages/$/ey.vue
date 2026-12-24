<template>
    <view>
        <!-- parse <include src="ex.wxml" v-if="isFromActivity&&!isBrand"></include> -->
        <block v-if="isFromActivity && !isBrand">
            <v @touchstart.native="tz" class="activity-container">
                <v
                    :class="'a2w ' + (visibleItemArr.length == 3 ? 'a2x' : visibleItemArr.length == 4 ? 'a2z' : '')"
                    :style="'margin-top: ' + marginTop"
                    v-if="visibleItemArr.length > 1"
                >
                    <block v-for="(item, index) in visibleItemArr" :key="index">
                        <v @tap.native="tC($event, { log: tracking.publicPraiseCell })" class="a25" :data-log="tracking.publicPraiseCell" v-if="item === 'hadHelpSellTag'">
                            <v class="a27">
                                <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
                                <block v-if="visibleItemArr.length !== 3">
                                    <v class="d4" v-if="showPraiseInfo && publicPraiseInfo.posEvalRto">
                                        <text>{{ publicPraiseInfo.posEvalRto }}%</text>
                                        好评
                                    </v>
                                    <v class="d4" v-else-if="wordMouthInfo.status === PUBLIC_PRAISR_STATUS.LOCKED && !showPraiseInfo">未解锁</v>
                                </block>
                            </v>
                            <v class="a3d">
                                <v class="a3e" v-if="wordMouthInfo.status === PUBLIC_PRAISR_STATUS.LOCKED && !showPraiseInfo && visibleItemArr.length !== 3"></v>
                                <v class="ev"></v>
                            </v>
                        </v>

                        <v
                            @tap.native="goToMyMemberCard($event, { trackingKey: 'GROUP_VIP_ENTRY' })"
                            class="a25"
                            data-tracking-key="GROUP_VIP_ENTRY"
                            v-if="item === 'vipEntryInfo'"
                        >
                            <e useNew @onImpr="onImpr($event, { trackingKey: 'GROUP_VIP_ENTRY' })" data-tracking-key="GROUP_VIP_ENTRY" observerClass="a27">
                                <block v-if="vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.OPEN && vipEntryInfo.isVip">
                                    <v class="a3a"></v>
                                    <v class="t">VIP{{ vipEntryInfo.vipLevel }}会员</v>
                                    <v class="d4" v-if="visibleItemArr.length !== 3">
                                        可享
                                        <text>{{ vipEntryInfo.discount }}</text>
                                        折
                                    </v>
                                </block>
                                <block v-else>
                                    <v class="a3a"></v>
                                    <v class="t">会员权益</v>
                                    <block v-if="visibleItemArr.length !== 3">
                                        <v class="d4" v-if="vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED">团长调整中</v>
                                        <v class="d4" v-else>
                                            最高
                                            <text>{{ vipEntryInfo.maxDiscount }}</text>
                                            折
                                        </v>
                                    </block>
                                </block>
                            </e>
                            <v class="ev" v-if="!disableVipForward"></v>
                        </v>

                        <v
                            @tap.native="goToPointMall($event, { trackingKey: 'GROUP_POINT_MALL_ENTRY' })"
                            class="a25"
                            data-tracking-key="GROUP_POINT_MALL_ENTRY"
                            v-if="item === 'pointMallEntryInfo'"
                        >
                            <e useNew @onImpr="onImpr($event, { trackingKey: 'GROUP_POINT_MALL_ENTRY' })" data-tracking-key="GROUP_POINT_MALL_ENTRY" observerClass="a27">
                                <v class="a3c"></v>
                                <v class="t">积分商城</v>
                                <block v-if="visibleItemArr.length !== 3">
                                    <v class="d4" v-if="pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE">团长调整中</v>
                                    <v class="d4" v-else-if="pointMallEntryInfo.point > 0">
                                        可用
                                        <text>{{ pointMallEntryInfo.point > 99999 ? '99999+' : pointMallEntryInfo.point }}</text>
                                        分
                                    </v>
                                    <v class="d4" v-else>跟团赢积分</v>
                                </block>
                            </e>
                            <v class="ev"></v>
                        </v>

                        <v @tap.native="showRecommendHelpSellDialog" class="a25" v-if="item === 'showHelpSellBtn' && isSelf">
                            <v class="a27">
                                <v class="a3c"></v>
                                <v class="t">推荐赚</v>
                                <v class="d4" v-if="visibleItemArr.length !== 3">设置赚佣金</v>
                            </v>
                            <v class="ev"></v>
                        </v>

                        <v class="a24" v-if="index !== visibleItemArr.length - 1 && !(index !== 1 && visibleItemArr.length == 4)"></v>
                    </block>
                </v>
                <block v-else-if="visibleItemArr.length == 1">
                    <v class="a2w" :style="'margin-top: ' + marginTop" v-if="vipEntryInfo.visible">
                        <v
                            @tap.native="goToMyMemberCard($event, { trackingKey: 'VIP_ENTRY' })"
                            :class="'a25 vip-ext-cls a26 vip ' + (vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED ? 'a3h' : '')"
                            data-tracking-key="VIP_ENTRY"
                        >
                            <e useNew @onImpr="onImpr($event, { trackingKey: 'VIP_ENTRY' })" data-tracking-key="VIP_ENTRY" observerClass="a27">
                                <v class="a29">
                                    <v class="a3a"></v>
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
                            </e>
                            <v class="ev vip-ext-right-arrow-cls" v-if="!disableVipForward"></v>
                        </v>
                    </v>
                    <v class="a2w" :style="'margin-top: ' + marginTop" v-else-if="pointMallEntryInfo.visible">
                        <v
                            @tap.native="goToPointMall($event, { trackingKey: 'POINT_MALL_ENTRY' })"
                            :class="'a25 a26 ll ' + (pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE ? 'a3h' : '')"
                            data-tracking-key="POINT_MALL_ENTRY"
                        >
                            <e useNew @onImpr="onImpr($event, { trackingKey: 'POINT_MALL_ENTRY' })" data-tracking-key="POINT_MALL_ENTRY" observerClass="a27">
                                <v class="a29">
                                    <v class="a3c"></v>
                                    <v class="t">积分商城</v>
                                </v>
                                <v class="d4" v-if="pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE">团长调整中</v>
                                <v class="d4" v-else-if="pointMallEntryInfo.point > 0">
                                    当前
                                    <text>{{ pointMallEntryInfo.pointDesc }}</text>
                                    积分，点击兑换超值奖品
                                </v>
                                <v class="d4" v-else>跟团购买可获得积分奖励，兑换超值奖品</v>
                            </e>
                            <v class="ev"></v>
                        </v>
                    </v>
                    <v class="a2w" :style="'margin-top: ' + marginTop" v-else-if="wordMouthInfo.markId">
                        <v @tap.native="tC($event, { log: tracking.publicPraiseCell })" class="a25 a26 ll" :data-log="tracking.publicPraiseCell">
                            <v class="a27" v-if="showPraiseInfo">
                                <v class="a29">
                                    <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
                                </v>
                                <v class="d4" v-if="bubbleList.length">
                                    <block v-if="bubbleList[bubbleIndex].showCount">
                                        <text>{{ bubbleList[bubbleIndex].count }}人</text>
                                        评价他“{{ bubbleList[bubbleIndex].name }}”
                                    </block>
                                    <block v-else>团长们评价他“{{ bubbleList[bubbleIndex].name }}”</block>
                                </v>
                            </v>
                            <v class="a27" v-else>
                                <v class="a29">
                                    <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
                                </v>
                                <v class="d4" v-if="reputationData.isUnlk">恭喜解锁帮卖口碑，快去看看吧</v>
                                <v class="d4" v-else-if="reputationData.shpRtoDiff">
                                    需提高
                                    <text v-if="reputationData.shpRto !== -1">{{ reputationData.shpRtoDiff }}%</text>
                                    发货率可解锁(自己可见)
                                </v>
                                <v class="d4" v-else-if="reputationData.afsRtoDiff">
                                    需提高
                                    <text v-if="reputationData.afsRto !== -1">{{ reputationData.afsRtoDiff }}%</text>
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
                                <v class="a3f" v-else-if="isHelpSell">{{ hasNoScoreList ? '去评价' : '去查看' }}</v>
                                <v class="a3g"></v>
                            </v>
                        </v>
                    </v>
                </block>
                <v @tap.native="tz" class="a22" v-if="reputationHintVisible && wordMouthInfo.markId && !showPraiseInfo">点击查看我的数据</v>
            </v>
        </block>
        <v @touchstart.native="tz" class="gk" v-else>
            <!-- parse <include src="ez.wxml" v-if="isBrand"></include> -->
            <block v-if="isBrand">
                <scroll-view scrollX @scroll="handleScroll" class="a3t" v-if="visibleArr.length > 1">
                    <v :class="'a3i ' + (visibleArr.length > 2 ? 'a2x' : 'a3j') + ' ' + (isFromActivity ? 'a3m' : 'a3n')" id="banner-wrap">
                        <v @tap.native="tC($event, { log: tracking.publicPraiseCell })" class="a3k" :data-log="tracking.publicPraiseCell" v-if="wordMouthInfo.markId">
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
                        <v @tap.native="goToMyMemberCard($event, { trackingKey: 'GROUP_VIP_ENTRY' })" class="a3k" data-tracking-key="GROUP_VIP_ENTRY" v-if="vipEntryInfo.visible">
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
                        <v
                            @tap.native="goToPointMall($event, { trackingKey: 'GROUP_POINT_MALL_ENTRY' })"
                            class="a3k"
                            data-tracking-key="GROUP_POINT_MALL_ENTRY"
                            v-if="pointMallEntryInfo.visible"
                        >
                            <v class="a27">
                                <e useNew @onImpr="onImpr($event, { trackingKey: 'GROUP_POINT_MALL_ENTRY' })" data-tracking-key="GROUP_POINT_MALL_ENTRY">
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
                        @tap.native="goToMyMemberCard($event, { trackingKey: 'VIP_ENTRY' })"
                        :class="'a3k vip-ext-cls ' + (vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED ? 'a3h' : '')"
                        data-tracking-key="VIP_ENTRY"
                        v-else-if="vipEntryInfo.visible"
                    >
                        <v class="a27 a3q">
                            <v class="a29">
                                <e useNew @onImpr="onImpr($event, { trackingKey: 'POINT_MALL_ENTRY' })" data-tracking-key="POINT_MALL_ENTRY">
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
                        @tap.native="goToPointMall($event, { trackingKey: 'POINT_MALL_ENTRY' })"
                        :class="'a3k ' + (pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE ? 'a3h' : '')"
                        data-tracking-key="POINT_MALL_ENTRY"
                        v-else-if="pointMallEntryInfo.visible"
                    >
                        <v class="a27 a3q">
                            <v class="a29">
                                <e useNew @onImpr="onImpr($event, { trackingKey: 'POINT_MALL_ENTRY' })" data-tracking-key="POINT_MALL_ENTRY">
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
                    <v @tap.native="tC($event, { log: tracking.publicPraiseCell })" class="a3k" :data-log="tracking.publicPraiseCell" v-else-if="wordMouthInfo.markId">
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
            </block>
            <v :class="'a3i ' + (visibleArr.length > 2 ? 'a2x' : '')" :style="'margin-top: ' + marginTop" v-else-if="visibleArr.length > 1">
                <e useNew :log="tracking.publicPraiseCell" v-if="wordMouthInfo.markId">
                    <v @tap.native="tC($event, { log: tracking.publicPraiseCell })" class="a2y" :data-log="tracking.publicPraiseCell">
                        <v class="a27">
                            <v class="a29">
                                <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
                            </v>
                            <v class="d4" v-if="showPraiseInfo">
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
                </e>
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
                <v @tap.native="tm" class="a3k" v-if="showHelpSellBtn">
                    <v class="a27">
                        <v class="a2-"></v>
                        <v class="t">推荐赚佣金</v>
                    </v>
                    <v class="a3d">
                        <v class="ev"></v>
                    </v>
                </v>
                <e useNew @onImpr="onImpr($event, { trackingKey: 'GROUP_VIP_ENTRY' })" data-tracking-key="GROUP_VIP_ENTRY" v-if="vipEntryInfo.visible">
                    <v
                        @tap.native="goToMyMemberCard($event, { trackingKey: 'GROUP_VIP_ENTRY' })"
                        :class="'a2y vip ' + (vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED ? 'a3h' : '')"
                        data-tracking-key="GROUP_VIP_ENTRY"
                        v-if="!mallStyle"
                    >
                        <v class="a27">
                            <block v-if="vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.OPEN && vipEntryInfo.isVip">
                                <v class="a3a"></v>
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
                                    最高
                                    <text>{{ vipEntryInfo.maxDiscount }}</text>
                                    折
                                </v>
                            </block>
                        </v>
                        <v class="ev" v-if="!disableVipForward"></v>
                    </v>
                    <v
                        @tap.native="goToMyMemberCard($event, { trackingKey: 'GROUP_VIP_ENTRY' })"
                        :class="'a3p vip ' + (vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED ? 'a3h' : '')"
                        data-tracking-key="GROUP_VIP_ENTRY"
                        v-else
                    >
                        <v class="a27">
                            <block v-if="vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.OPEN && vipEntryInfo.isVip">
                                <v class="t">会员VIP{{ vipEntryInfo.vipLevel }} ·</v>
                                <v class="d4">
                                    购物
                                    <text>{{ vipEntryInfo.discount }}</text>
                                    折
                                </v>
                            </block>
                            <block v-else>
                                <v class="t">会员权益 ·</v>
                                <v class="d4" v-if="vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED">团长调整中</v>
                                <v class="d4" v-else>
                                    最高
                                    <text>{{ vipEntryInfo.maxDiscount }}</text>
                                    折
                                </v>
                            </block>
                        </v>
                        <v class="ev" v-if="!disableVipForward"></v>
                    </v>
                </e>
                <e useNew @onImpr="onImpr($event, { trackingKey: 'GROUP_POINT_MALL_ENTRY' })" data-tracking-key="GROUP_POINT_MALL_ENTRY" v-if="pointMallEntryInfo.visible">
                    <v
                        @tap.native="goToPointMall($event, { trackingKey: 'GROUP_POINT_MALL_ENTRY' })"
                        :class="'a2y ll ' + (pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE ? 'a3h' : '')"
                        data-tracking-key="GROUP_POINT_MALL_ENTRY"
                        v-if="!mallStyle"
                    >
                        <v class="a27">
                            <v class="a3c"></v>
                            <v class="t">积分商城</v>
                            <v class="d4" v-if="pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE">团长调整中</v>
                            <v class="d4" v-else-if="pointMallEntryInfo.point > 0">
                                可用
                                <text>{{ pointMallEntryInfo.point > 99999 ? '99999+' : pointMallEntryInfo.pointDesc }}</text>
                                分
                            </v>
                            <v class="d4" v-else>跟团赢积分</v>
                        </v>
                        <v class="ev"></v>
                    </v>
                    <v
                        @tap.native="goToPointMall($event, { trackingKey: 'GROUP_POINT_MALL_ENTRY' })"
                        :class="'a3p ll ' + (pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE ? 'a3h' : '')"
                        data-tracking-key="GROUP_POINT_MALL_ENTRY"
                        v-else
                    >
                        <v class="a27">
                            <v class="t">积分商城 ·</v>
                            <v class="d4" v-if="pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE">团长调整中</v>
                            <v class="d4" v-else-if="pointMallEntryInfo.point > 0">
                                <text>{{ pointMallEntryInfo.point > 99999 ? '99999+' : pointMallEntryInfo.pointDesc }}</text>
                                分
                            </v>
                            <v class="d4" v-else>跟团赢积分</v>
                        </v>
                        <v class="ev"></v>
                    </v>
                </e>
            </v>
            <block v-else-if="visibleArr.length == 1">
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
                <v class="a3i" :style="'margin-top: ' + marginTop" v-if="vipEntryInfo.visible">
                    <e useNew @onImpr="onImpr($event, { trackingKey: 'VIP_ENTRY' })" data-tracking-key="VIP_ENTRY" style="width: 100%">
                        <v
                            @tap.native="goToMyMemberCard($event, { trackingKey: 'VIP_ENTRY' })"
                            :class="'a2y vip-ext-cls a26 vip ' + (vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED ? 'a3h' : '')"
                            data-tracking-key="VIP_ENTRY"
                        >
                            <v class="a27">
                                <v class="a29">
                                    <v class="a3a"></v>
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
                            </v>
                            <v class="ev vip-ext-right-arrow-cls" v-if="!disableVipForward"></v>
                        </v>
                    </e>
                </v>
                <v class="a3i" :style="'margin-top: ' + marginTop" v-else-if="pointMallEntryInfo.visible">
                    <e useNew @onImpr="onImpr($event, { trackingKey: 'POINT_MALL_ENTRY' })" data-tracking-key="POINT_MALL_ENTRY" style="width: 100%">
                        <v
                            @tap.native="goToPointMall($event, { trackingKey: 'POINT_MALL_ENTRY' })"
                            :class="'a2y vip-ext-cls a26 ll ' + (pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE ? 'a3h' : '')"
                            data-tracking-key="POINT_MALL_ENTRY"
                            v-if="!mallStyle"
                        >
                            <v class="a27">
                                <v class="a29">
                                    <v class="a3c"></v>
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
                            <v class="ev vip-ext-right-arrow-cls"></v>
                        </v>
                        <v
                            @tap.native="goToPointMall($event, { trackingKey: 'POINT_MALL_ENTRY' })"
                            :class="'a2y vip-ext-cls a26 ll ' + (pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE ? 'a3h' : '')"
                            data-tracking-key="POINT_MALL_ENTRY"
                            v-else
                        >
                            <v class="a27">
                                <v class="a29">
                                    <v class="a3c"></v>
                                    <v class="a3w">积分商城 ·</v>
                                </v>
                                <v class="d4" v-if="pointMallEntryInfo.point > 0">
                                    可用积分
                                    <text>{{ pointMallEntryInfo.pointDesc }}</text>
                                    分
                                </v>
                                <v class="d4" v-else>赢积分</v>
                            </v>
                            <v class="ev vip-ext-right-arrow-cls"></v>
                        </v>
                    </e>
                </v>
                <v class="a3i" :style="'margin-top: ' + marginTop" v-else-if="wordMouthInfo.markId">
                    <e useNew :log="tracking.publicPraiseCell" style="width: 100%">
                        <v @tap.native="tC($event, { log: tracking.publicPraiseCell })" class="a2y a26 ll" :data-log="tracking.publicPraiseCell">
                            <v class="a27" v-if="showPraiseInfo">
                                <v class="a29">
                                    <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
                                </v>
                                <v class="d4" v-if="bubbleList.length">
                                    <block v-if="bubbleList[bubbleIndex].showCount">
                                        <text>{{ bubbleList[bubbleIndex].count }}人</text>
                                        评价他“{{ bubbleList[bubbleIndex].name }}”
                                    </block>
                                    <block v-else>团长们评价他“{{ bubbleList[bubbleIndex].name }}”</block>
                                </v>
                            </v>
                            <v class="a27" v-else>
                                <v class="a29">
                                    <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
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
                                <v class="a3f" v-else-if="isHelpSell">{{ hasNoScoreList ? '去评价' : '去查看' }}</v>
                                <v class="a3g"></v>
                            </v>
                        </v>
                    </e>
                </v>
                <v @tap.native="tm" class="a3k" v-else-if="showHelpSellBtn">
                    <v class="a27">
                        <v class="a2-"></v>
                        <v class="t">推荐赚佣金</v>
                    </v>
                    <v class="a3d">
                        <v class="ev"></v>
                    </v>
                </v>
            </block>
            <v @tap.native="tz" class="a22" v-if="!isBrand && reputationHintVisible && wordMouthInfo.markId && !showPraiseInfo">点击查看我的数据</v>
        </v>
        <ea isFromApplyHelpSell @close="bC" @submit="submitApplyHelpSellDialog" :organizer="captainData" v-if="auditHelpSell"></ea>
        <eb @close="handleShowPublicPraise" :publicPraiseInfo="publicPraiseInfo" v-if="showPublicPraise"></eb>
    </view>
</template>

<script>
import ea from '../../activityAsy/a/d';
import __wtu_imp_e from '../../e/b1/b';
import eb from '../../mainAsy/a/bw';
import __wtu_imp_a from '../../e/bv/e';
var i = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/a');
var e = require('./ih.js');
var s = require('./ig.js');
var r = require('../../c');
var l = require('./ar.js');
require('../../n/bh/a');
var a = require('./d.js');
var n = require('./b8.js');
var o = require('./x.js');
var { screenWidth: h } = (0, r.b4)();
var p = t(
    t(
        t({}, r.f1.page_sn, {
            GROUP_POINT_MALL_ENTRY: 4415459,
            POINT_MALL_ENTRY: 4415457,
            GROUP_VIP_ENTRY: 4415458,
            VIP_ENTRY: 4415456
        }),
        r.f3.page_sn,
        r.a1
    ),
    r.f2.page_sn,
    l.c
);
var c = (0, r.I)(48);
var d = {
    HAD_RECEIVE: 1,
    LOCKED: 0
};
(0, r.p)({
    externalClasses: ['vip-ext-cls', 'vip-ext-right-arrow-cls'],
    b: [
        (0, r.bI)({
            mapState: {
                userInfo: r.bL
            }
        }),
        r.cd,
        a.b,
        n.a,
        o.p
    ],
    scrollWidth: 0,
    p: {
        mallStyle: [2, false],
        userNo: [0, ''],
        isSelf: [2, false],
        showHelpSellBtn: [
            2,
            false,
            function (i) {
                if (i) {
                    this.$impr({
                        page_el_sn: l.c.recommendHelpSellBtnEle,
                        extParams: {}
                    });
                }
            }
        ],
        isHelpSell: [2, false],
        helpSellApplyIsUnderReview: [
            2,
            false,
            function () {
                this.tB();
            }
        ],
        isFromActivity: [2, false],
        isFromCaptain: [2, false],
        showSupplyIntro: [
            2,
            false,
            function () {
                this.tB();
            }
        ],
        isB: [2, false],
        markExtInfo: [
            4,
            [],
            function (t) {
                if (t) {
                    var e = (0, r.f0)(t);
                    if (e) {
                        var { subType: s, status: l } = e || {};
                        var a = l === d.LOCKED ? 62 : s;
                        this.s({
                            wordMouthInfo: i(
                                i({}, (0, r.f0)(t)),
                                {},
                                {
                                    iconUrl: (r.cp[a] || {}).icon || r.cp.defaultIcon
                                }
                            )
                        });
                    }
                }
            }
        ],
        vipEntryInfo: [
            3,
            {},
            function () {
                this.tB();
            }
        ],
        pointMallEntryInfo: [
            3,
            {},
            function () {
                this.tB();
            }
        ],
        isBrand: [2, false],
        captainData: [3, {}],
        marginTop: [0, ''],
        disableVipForward: [2, false],
        hidePositiveInfo: [2, false]
    },
    d: {
        VIP_STATUS_MAP: e.V,
        POINT_MALL_STATUS: s.P,
        PUBLIC_PRAISR_STATUS: d,
        visibleArr: [],
        recommendHelpSellBtnEle: l.c.recommendHelpSellBtnEle,
        reputationHintVisible: false,
        tracking: {},
        showPraiseInfo: false,
        publicPraiseInfo: {},
        hasNoScoreList: false,
        auditHelpSell: false,
        bubbleList: [],
        innerTrackLeft: 0,
        wordMouthInfo: {},
        showPublicPraise: false
    },
    lifetimes: {
        created() {
            this.scrollWidth = 0;
        },
        ready() {
            this.tx();
            var { userInfo: i, wordMouthInfo: e, isHelpSell: s, isSelf: l, isB: a, userNo: n } = this;
            if (e && e.markId) {
                s || (i.isStrictCaptain && !l && !a)
                    ? (this.s({
                          showPraiseInfo: true
                      }),
                      this.bY(n))
                    : this.loadExrcsInfo();
            }
            var o = this.$currentPage;
            if (o) {
                var h = o.pageProperties.page_sn;
                this.s({
                    tracking:
                        t(
                            t({}, r.f1.page_sn, {
                                publicPraiseCell: 5493764
                            }),
                            r.f2.page_sn,
                            {
                                publicPraiseCell: 6215768
                            }
                        )[h] || {}
                });
            }
        }
    },
    m: {
        tx() {
            uni.getStorage({
                key: '82',
                success: (i) => {
                    if (i.data && i.data + 604800000 < new Date()) {
                        this.ty();
                    }
                },
                fail: () => {
                    this.ty();
                }
            });
        },
        tm() {
            this.t('showRecommendDialog');
            this.$click({
                page_el_sn: l.c.recommendHelpSellBtnEle,
                extParams: {}
            });
        },
        ty() {
            this.s({
                reputationHintVisible: true
            });
            uni.setStorage({
                key: '82',
                data: Date.now()
            });
        },
        tz() {
            this.s({
                reputationHintVisible: false
            });
        },
        goToMyMemberCard(i) {
            this.onClick(i);
            this.t('goToMyMemberCard');
        },
        goToPointMall(i) {
            this.onClick(i);
            this.t('goToPointMall');
        },
        onClick(i) {
            var { trackingKey: t } = (0, r.g)(i);
            var e = this.tA();
            var s = p[e];
            var l = null == s ? void 0 : s[t];
            if (l) {
                this.$click({
                    page_el_sn: l
                });
            }
        },
        onImpr(i) {
            var { trackingKey: t } = (0, r.g)(i);
            var e = this.tA();
            var s = p[e];
            var l = null == s ? void 0 : s[t];
            if (l) {
                this.$impr({
                    page_el_sn: l
                });
            }
        },
        tA() {
            return this.$currentPage && this.$currentPage.pageProperties ? this.$currentPage.pageProperties.page_sn : '';
        },
        showApplyToast() {
            (0, r.h)({
                title: '团长审核中，请耐心等待',
                icon: 'none'
            });
        },
        tB() {
            var {
                markExtInfo: i,
                showHelpSellBtn: t,
                isHelpSell: e,
                helpSellApplyIsUnderReview: s,
                isFromActivity: l,
                isFromCaptain: a,
                isSelf: n,
                hidePositiveInfo: o,
                pointMallEntryInfo: h,
                isBrand: p,
                showSupplyIntro: c,
                wordMouthInfo: d
            } = this;
            if (p && 'number' == typeof (null == h ? void 0 : h.point)) {
                this.pointMallEntryInfo.point = h.point.toFixed(0);
            }
            var u = !!(0, r.k)(d, 'markId');
            l
                ? ((a && u && !o) || (a && n)) && ((this.vipEntryInfo.visible = false), (this.pointMallEntryInfo.visible = false))
                : (s || c || t || u || (l && e) || (a && e && u && !o) || (a && n)) && ((this.vipEntryInfo.visible = false), (this.pointMallEntryInfo.visible = false));
            if (o || a) {
                u = false;
            }
            var f = t && n;
            var I = [l && (c || s), f, u, this.vipEntryInfo.visible, this.pointMallEntryInfo.visible].filter((i) => !!i);
            var v = [
                u ? 'hadHelpSellTag' : '',
                this.vipEntryInfo.visible ? 'vipEntryInfo' : '',
                this.pointMallEntryInfo.visible ? 'pointMallEntryInfo' : '',
                f ? 'showHelpSellBtn' : ''
            ].filter((i) => !!i);
            this.s(
                {
                    markExtInfo: u ? i : [],
                    visibleArr: I,
                    visibleItemArr: v,
                    vipEntryInfo: this.vipEntryInfo,
                    pointMallEntryInfo: this.pointMallEntryInfo
                },
                () => {
                    this.tD();
                }
            );
        },
        tC(i) {
            var { isHelpSell: t, userNo: e, isB: s, userInfo: l } = this;
            this.standardLogClick(i);
            t && e
                ? (0, r.O)({
                      url: r.L.evaluateSingleSupply,
                      params: {
                          user_no: e,
                          need_back: 1
                      }
                  })
                : s
                ? (0, r.T)({
                      pageName: 'ktt_help_sell_word_of_mouth'
                  })
                : l.isStrictCaptain
                ? this.handleShowPublicPraise()
                : (0, r.O)({
                      url: r.L.hsAllComments
                  });
        },
        handleShowPublicPraise() {
            this.s({
                showPublicPraise: !this.showPublicPraise
            });
        },
        handleScroll(i) {
            if (this.tE()) {
                var { scrollLeft: t } = (0, r.g)(i);
                var e = (t / this.scrollWidth) * c;
                this.s({
                    innerTrackLeft: e
                });
            }
        },
        showRecommendHelpSellDialog() {
            (0, r.O)({
                url: r.L.setRecoCommison
            });
        },
        tD() {
            if (this.tE()) {
                var i = uni.createSelectorQuery().in(this);
                i.select('#banner-wrap').boundingClientRect();
                i.exec((i) => {
                    if (i && i[0]) {
                        var { width: t } = i[0];
                        this.scrollWidth = t - h;
                    }
                });
            }
        },
        tE() {
            var { isBrand: i, visibleArr: t, isFromActivity: e } = this;
            return i && (null == t ? void 0 : t.length) > 2 && e;
        }
    }
});
</script>
<style>
.activity-container {
    position: relative;
}
.activity-container .a2w {
    align-items: center;
    display: flex;
    justify-content: space-between;
    overflow-x: auto;
    width: 100%;
}
.activity-container .a2w.a2x {
    justify-content: flex-start !important;
}
.activity-container .a2w.a2x .a2y {
    margin-right: 16rpx !important;
    width: 320rpx !important;
}
.activity-container .a2w.a2z {
    flex-wrap: wrap;
    min-width: 270rpx;
}
.activity-container .a22 {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 4rpx;
    bottom: -6rpx;
    color: #fff;
    font-size: 24rpx;
    left: 0;
    line-height: 24rpx;
    padding: 8rpx;
    position: absolute;
    transform: translate(0, 100%);
    z-index: 10;
}
.activity-container .a22::before {
    border-color: transparent transparent rgba(0, 0, 0, 0.8);
    border-style: solid;
    border-width: 0 8rpx 6rpx;
    content: '';
    display: block;
    height: 0;
    left: 64rpx;
    position: absolute;
    top: 0;
    transform: translate(0, -100%);
    width: 0;
}
.activity-container .a24 {
    background-color: rgba(0, 0, 0, 0.08);
    flex-grow: 0;
    flex-shrink: 0;
    height: 26rpx;
    margin: 0 22rpx;
    width: 2rpx;
}
.activity-container .a25 {
    align-items: center;
    border-radius: 12rpx;
    display: flex;
    flex-shrink: 0;
    flex: 1;
    height: 80rpx;
    justify-content: space-between;
    margin-right: 4rpx;
}
.activity-container .a25.a26 {
    width: 100%;
}
.activity-container .a25.a26 .a27 .d4 {
    flex-grow: 1;
    justify-content: flex-end;
}
.activity-container .a25 .a27 {
    align-items: center;
    display: flex;
    flex: 1;
    justify-content: flex-start;
}
.activity-container .a25 .a27 .a28 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2a48.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-left: 4rpx;
    margin-top: -1px;
    width: 74rpx;
}
.activity-container .a25 .a27 .t {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-left: 8rpx;
}
.activity-container .a25 .a27 .a29 {
    align-items: center;
    display: flex;
}
.activity-container .a25 .a27 .a2- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a77c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-right: 4rpx;
    width: 30rpx;
}
.activity-container .a25 .a27 .a3a {
    height: 30rpx;
    width: 30rpx;
}
.activity-container .a25 .a27 .a3b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8f4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-right: 4rpx;
    width: 30rpx;
}
.activity-container .a25 .a27 .a3c {
    height: 30rpx;
    width: 30rpx;
}
.activity-container .a25 .a27 .d4 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 23rpx;
    line-height: 23rpx;
    margin-left: 8rpx;
}
.activity-container .a25 .a27 .d4 text {
    color: #ff6722;
}
.activity-container .a25 .a3d {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-left: 8rpx;
    text-align: right;
}
.activity-container .a25 .a3d .d4 {
    color: #795123;
    margin-right: 4rpx;
}
.activity-container .a25 .a3d .a3e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1448.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 4rpx;
    width: 32rpx;
}
.activity-container .a25 .a3f {
    margin-right: 4rpx;
}
.activity-container .a25 .a3g,
.activity-container .a25 .ev {
    flex-shrink: 0;
    height: 32rpx;
    width: 18rpx;
}
.activity-container .a25 .a3g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3feb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.activity-container .a25.a3h {
    background-color: #f0f0f0;
}
.activity-container .a25.a3h .a27 .d4,
.activity-container .a25.a3h .a27 .t {
    color: #717171;
}
.a3c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/184f.png.slim.png');
}
.a3a,
.a3c {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.a3a {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ea99.png.slim.png');
}
.ev {
    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAA2AgMAAABLiAouAAAADFBMVEVHcEwAAAAAAAAAAAALttw0AAAABHRSTlMAKSAG+OiaYgAAAEBJREFUGNNjYKA1YD4AoXk3QGjTHAjNGQ2hmcKgCqZCFaiSr6ABqqAAlYaKw9TB9MHMgZpLojTMHzB/wfxJWwAAGgIX197Zd5cAAAAASUVORK5CYII=);background-position:50%;background-repeat:no-repeat;background-size:contain}.a3i{align-items:center;display:flex;justify-content:space-between;width:100%}.a3i.a2x{display:inline-flex;justify-content:flex-start!important;width:-webkit-fit-content;width:fit-content}.a3i.a2x .a2y{margin-right:16rpx!important;width:320rpx!important}.a3i.a3j .a3k{margin-right:0}.a3i.a3l .a3k{background-position:calc(100% - 36rpx);width:100%}.a3i.a3m{padding:0 32rpx}.a3i.a3n{padding:0 24rpx}.a2y{background-color:#fff1cd;background-position:100%;background-repeat:no-repeat;background-size:auto 100%;border-radius:16rpx;flex-shrink:0;height:76rpx;justify-content:space-between;margin-right:12rpx;padding:0 16rpx;position:relative;width:344rpx}.a2y,.a2y .a27{align-items:center;display:flex}.a2y .a27 .t{font-size:26rpx;line-height:1}.a2y .a27 .a3o,.a2y .a27 .t{color:#151516;margin-right:8rpx}.a2y .a27 .a3o{font-size:28rpx;font-weight:500;line-height:32rpx}.a2y .a27 .a29{align-items:center;display:flex}.a2y .a27 .a29 .t{color:#a65b2e}.a2y .a27 .d4{align-items:center;color:#58595b;display:flex;font-size:24rpx}.a2y .a27 .d4 text{color:#ff6722}.a2y .a3d{align-items:center;color:#58595b;display:flex;font-size:24rpx;line-height:24rpx;text-align:right}.a2y .a3d .a3e{background-image:url(https://promotion.pddpic.com/promo/ktt/wx/36a4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.a2y .a3d .a3e,
.a2y .a3f {
    margin-right: 4rpx;
}
.a2y .a3g,
.a2y .ev {
    height: 36rpx;
    width: 18rpx;
}
.a2y .a3g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b7b9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.a2y.a3h {
    background-color: #f0f0f0;
}
.a2y.a3h .a27 .d4,
.a2y.a3h .a27 .t {
    color: #717171;
}
.a2y.a26 {
    background-position: calc(100% - 36rpx);
    width: 100%;
}
.a2y:last-child {
    margin-right: 0;
}
.a3p {
    background-image: linear-gradient(109deg, #eceff1, #e4ebed 100%, #f7dca6 0);
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: auto 100%;
    border-radius: 12rpx;
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 64rpx;
    justify-content: space-between;
    margin-right: 12rpx;
    padding: 16rpx;
    position: relative;
    width: 342rpx;
}
.a3p,
.a3p .a27 {
    align-items: center;
    display: flex;
}
.a3p .a27 .a3o,
.a3p .a27 .t {
    color: #151516;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 32rpx;
    margin-right: 8rpx;
}
.a3p .a27 .a29 {
    align-items: center;
    display: flex;
}
.a3p .a27 .a29 .t {
    color: #a65b2e;
}
.a3p .a27 .d4 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
}
.a3p .a27 .d4 text {
    color: #ff6722;
}
.a3p .a3d {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    line-height: 24rpx;
    text-align: right;
}
.a3p .a3d .a3e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/36a4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.a3p .a3d .a3e,
.a3p .a3f {
    margin-right: 4rpx;
}
.a3p .a3g,
.a3p .ev {
    height: 36rpx;
    width: 18rpx;
}
.a3p .a3g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b7b9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.a3p.a3h {
    background-color: #f0f0f0;
}
.a3p.a3h .a27 .d4,
.a3p.a3h .a27 .t {
    color: #717171;
}
.a3p.a26 {
    background-position: calc(100% - 36rpx);
    width: 100%;
}
.a3p:last-child {
    margin-right: 0;
}
.gk {
    position: relative;
}
.a22 {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 4rpx;
    bottom: -6rpx;
    color: #fff;
    font-size: 24rpx;
    left: 0;
    line-height: 24rpx;
    padding: 8rpx;
    position: absolute;
    transform: translate(0, 100%);
    z-index: 10;
}
.a22::before {
    border-color: transparent transparent rgba(0, 0, 0, 0.8);
    border-style: solid;
    border-width: 0 8rpx 6rpx;
    content: '';
    display: block;
    height: 0;
    left: 64rpx;
    position: absolute;
    top: 0;
    transform: translate(0, -100%);
    width: 0;
}
.a3k {
    align-items: center;
    background-image: linear-gradient(270deg, #fff5e6, #fef7f1);
    border-radius: 12rpx;
    display: flex;
    flex-shrink: 0;
    height: 80rpx;
    justify-content: space-between;
    margin-right: 12rpx;
    min-width: 332rpx;
    padding: 0 16rpx;
}
.a3k:last-child {
    margin-right: 0;
}
.a3k .a27.a3q {
    justify-content: space-between;
    margin-right: 4rpx;
}
.a3k .a27 {
    align-items: center;
    display: flex;
    flex: 1;
    justify-content: flex-start;
}
.a3k .a27 .a28 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2a48.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-left: 4rpx;
    margin-top: -1px;
    width: 74rpx;
}
.a3k .a27 .t {
    color: #795123;
    font-size: 26rpx;
    font-weight: 600;
}
.a3k .a27 .a29 {
    align-items: center;
    display: flex;
}
.a3k .a27 .a2- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a77c.png.slim.png');
    width: 34rpx;
}
.a3k .a27 .a2-,
.a3k .a27 .a3b {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 4rpx;
}
.a3k .a27 .a3b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8f4a.png.slim.png');
    width: 36rpx;
}
.a3k .a27 .d4,
.a3k .a3d {
    align-items: center;
    color: #795123;
    display: flex;
    font-size: 24rpx;
}
.a3k .a3d {
    line-height: 24rpx;
    margin-left: 8rpx;
    text-align: right;
}
.a3k .a3d .d4 {
    color: #795123;
    margin-right: 4rpx;
}
.a3k .a3d .a3e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d9c2.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.a3k .a3d .a3e,
.a3k .a3f {
    margin-right: 4rpx;
}
.a3k .a3g,
.a3k .ev {
    height: 32rpx;
    width: 16rpx;
}
.a3k .a3g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1f48.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.a3k.a3h {
    background-color: #f0f0f0;
}
.a3k.a3h .a27 .d4,
.a3k.a3h .a27 .t {
    color: #717171;
}
.a3s {
    height: 32rpx;
    width: auto;
}
.a3t {
    height: 80rpx;
}
.a3u {
    align-items: center;
    bottom: -12rpx;
    display: flex;
    justify-content: center;
    left: 50%;
    position: absolute;
    transform: translate(-50%, 100%);
}
.a3u .a3v {
    background: rgba(0, 0, 0, 0.06);
    position: relative;
    width: 72rpx;
}
.a3u .a3v,
.a3u .a3v .ary {
    border-radius: 6rpx;
    height: 6rpx;
}
.a3u .a3v .ary {
    background: #a58a66;
    position: absolute;
    transition-timing-function: cubic-bezier(0.165, 0.84, 0.44, 1);
    width: 24rpx;
    will-change: transform;
}
.a3w {
    color: #151516;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 32rpx;
    margin-right: 10rpx;
}
</style>
