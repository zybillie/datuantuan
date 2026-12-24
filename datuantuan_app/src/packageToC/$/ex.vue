<template>
    <view>
        <v @touchstart.native="tz" class="activity-container">
            <v
                :class="'a2w ' + (visibleItemArr.length == 3 ? 'a2x' : visibleItemArr.length == 4 ? 'a2z' : '')"
                :style="'margin-top: ' + marginTop"
                v-if="visibleItemArr.length > 1"
            >
                <block v-for="(item, index) in visibleItemArr" :key="index">
                    <v @tap.native="tC" class="a25" :data-log="tracking.publicPraiseCell" v-if="item === 'hadHelpSellTag'">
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

                    <v @tap.native="goToMyMemberCard" class="a25" data-tracking-key="GROUP_VIP_ENTRY" v-if="item === 'vipEntryInfo'">
                        <e useNew @onImpr="onImpr" data-tracking-key="GROUP_VIP_ENTRY" observerClass="a27">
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

                    <v @tap.native="goToPointMall" class="a25" data-tracking-key="GROUP_POINT_MALL_ENTRY" v-if="item === 'pointMallEntryInfo'">
                        <e useNew @onImpr="onImpr" data-tracking-key="GROUP_POINT_MALL_ENTRY" observerClass="a27">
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
                        @tap.native="goToMyMemberCard"
                        :class="'a25 vip-ext-cls a26 vip ' + (vipEntryInfo.vipRuleStatus === VIP_STATUS_MAP.CLOSED ? 'a3h' : '')"
                        data-tracking-key="VIP_ENTRY"
                    >
                        <e useNew @onImpr="onImpr" data-tracking-key="VIP_ENTRY" observerClass="a27">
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
                        @tap.native="goToPointMall"
                        :class="'a25 a26 ll ' + (pointMallEntryInfo.status === POINT_MALL_STATUS.CLOSE ? 'a3h' : '')"
                        data-tracking-key="POINT_MALL_ENTRY"
                    >
                        <e useNew @onImpr="onImpr" data-tracking-key="POINT_MALL_ENTRY" observerClass="a27">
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
                    <v @tap.native="tC" class="a25 a26 ll" :data-log="tracking.publicPraiseCell">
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
    </view>
</template>

<style></style>
