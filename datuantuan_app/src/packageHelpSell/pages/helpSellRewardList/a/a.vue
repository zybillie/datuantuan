<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="rule" v-if="false">
            <v v-if="!item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo">
                <v class="hsp">
                    <v class="left">
                        最高可得
                        <text class="ll">{{ item.missions[item.missions.length - 1].currentAwardName }}</text>
                    </v>
                    <v class="right">{{ item.activityFeedVo.helpSellCopyActivity.alreadyHelpSellCount || 0 }}人正在参与</v>
                </v>
                <v class="blz">
                    <v>
                        <v v-if="awardIndex < 2" v-for="(award, awardIndex) in item.missions" :key="awardIndex">
                            {{ awardIndex + 1 }}.帮卖

                            <text class="ll">￥{{ award.ladderAmountYuan }}</text>

                            可得

                            <text class="ll">{{ award.currentAwardName }}</text>
                        </v>
                    </v>
                    <v class="right">查看全部奖励</v>
                </v>
            </v>
            <v class="bg4" v-else>
                <v class="els">
                    <v class="hsq">
                        <v class="elt">
                            已帮卖¥{{ helpSellAmountYuan }}，
                            <block v-if="item.hasReceiveCashReward">已获得奖励</block>
                            <block v-else-if="item.hasReward">可领取奖励</block>
                            <block v-else-if="item.nextDiffDmvYuan === '0'">已解锁全部奖励</block>
                            <block v-else>
                                还差
                                <text class="ll">¥</text>
                                <text class="o6">{{ item.nextDiffDmvYuan }}</text>
                                即可升级
                            </block>
                        </v>
                        <v class="elw" v-if="item.hasReceiveCashReward || item.hasReward">{{ item.curRewardDesc }}</v>
                        <v class="elw" v-else-if="item.nextRewardDesc && item.nextRewardDesc !== '0元'">{{ item.nextRewardDesc }}</v>
                        <v class="elw" v-else>{{ item.curRewardDesc }}</v>
                    </v>
                    <v class="hsr">
                        <v class="elz">
                            <v class="fq" :style="'width: ' + item.progressWidthPercent + '%;'"></v>
                        </v>
                        <v class="elx"></v>
                    </v>
                </v>
            </v>
        </block>

        <v @tap.native="DF" class="aiy hsn" v-if="isGroupLhb">
            <v class="elo">
                <j externalClass="h" :src="item.ownerAvatar"></j>
                <v class="j2">
                    <v class="t">{{ item.ownerNickname }}</v>
                    <v class="d1">活动时间：{{ item.startTime }}-{{ item.endTime }}</v>
                </v>
                <v class="elp elq" v-if="item.hasReward">已上榜</v>
                <v class="elp elq" v-else-if="item.starting">进行中</v>
                <v class="elp" v-else-if="item.unStart">待开始</v>
                <v class="elp elr" v-else-if="item.cancel">已取消</v>
                <v class="elp elr" v-else>已结束</v>
            </v>
            <v
                @tap.native.stop.prevent="navToActivity($event, { activityNo: item.activityFeedVo.activityNo, displayType: item.activityFeedVo.displayType })"
                :data-activity-no="item.activityFeedVo.activityNo"
                :data-display-type="item.activityFeedVo.displayType"
            >
                <co :item="item.activityFeedVo"></co>
            </v>
            <v style="padding: 0 24rpx">
                <!-- parse <template is="rule" :data="item:item,currentAwardName:item.curRewardDesc,nextAwardName:item.nextRewardDesc,helpSellAmountYuan:item.curHelpSellGmvYuan,showRules:!item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo,list:item.missions,helpSellCnt:item.activityFeedVo.helpSellCopyActivity.alreadyHelpSellCount,topAwardName:item.missions[item.missions.length-1].currentAwardName"></template> -->
                <block name="rule">
                    <v v-if="!item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo">
                        <v class="hsp">
                            <v class="left">
                                最高可得
                                <text class="ll">{{ item.missions[item.missions.length - 1].currentAwardName }}</text>
                            </v>
                            <v class="right">{{ item.activityFeedVo.helpSellCopyActivity.alreadyHelpSellCount || 0 }}人正在参与</v>
                        </v>
                        <v class="blz">
                            <v>
                                <v v-if="awardIndex < 2" v-for="(award, awardIndex) in item.missions" :key="awardIndex">
                                    {{ awardIndex + 1 }}.帮卖

                                    <text class="ll">￥{{ award.ladderAmountYuan }}</text>

                                    可得

                                    <text class="ll">{{ award.currentAwardName }}</text>
                                </v>
                            </v>
                            <v class="right">查看全部奖励</v>
                        </v>
                    </v>
                    <v class="bg4" v-else>
                        <v class="els">
                            <v class="hsq">
                                <v class="elt">
                                    已帮卖¥{{ helpSellAmountYuan }}，
                                    <block v-if="item.hasReceiveCashReward">已获得奖励</block>
                                    <block v-else-if="item.hasReward">可领取奖励</block>
                                    <block v-else-if="item.nextDiffDmvYuan === '0'">已解锁全部奖励</block>
                                    <block v-else>
                                        还差
                                        <text class="ll">¥</text>
                                        <text class="o6">{{ item.nextDiffDmvYuan }}</text>
                                        即可升级
                                    </block>
                                </v>
                                <v class="elw" v-if="item.hasReceiveCashReward || item.hasReward">{{ item.curRewardDesc }}</v>
                                <v class="elw" v-else-if="item.nextRewardDesc && item.nextRewardDesc !== '0元'">{{ item.nextRewardDesc }}</v>
                                <v class="elw" v-else>{{ item.curRewardDesc }}</v>
                            </v>
                            <v class="hsr">
                                <v class="elz">
                                    <v class="fq" :style="'width: ' + item.progressWidthPercent + '%;'"></v>
                                </v>
                                <v class="elx"></v>
                            </v>
                        </v>
                    </v>
                </block>
                <v style="margin-top: 32rpx">
                    <!-- parse <template is="helpSellFooter" :data="{showHelpSellBtn:item.activityFeedVo.canCopyHelpSell,showAlreadyHelpSellCount:false,item:item.activityFeedVo,activityTypeText:'帮卖',oneCreateHelpSellText:'一键帮卖'}"></template> -->
                    <block name="helpSellFooter" v-if="false">
                        <v class="pf" :style="'padding-bottom: ' + (isOldRecall ? '24rpx' : '32rpx')">
                            <v class="pd pe">
                                <text v-if="item.activityFeedVo.isPreview">未发布</text>
                                <block v-else-if="item.activityFeedVo.isOver">
                                    <block v-if="item.activityFeedVo.participateCount">
                                        <text class="n1">{{ item.activityFeedVo.participateCount }}人跟团</text>
                                        <v class="fl"></v>
                                    </block>
                                    <text>已结束</text>
                                </block>
                                <text v-else-if="item.activityFeedVo.isDelete">已删除</text>
                                <text v-else-if="item.activityFeedVo.notStarted">未开始</text>
                                <text v-else-if="item.activityFeedVo.participateCount">{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
                                <block v-else-if="item.activityFeedVo.followerList && item.activityFeedVo.followerList.length">正在{{ '帮卖' }}中</block>
                                <block v-else>一群人正在{{ '帮卖' }}</block>
                                <block v-if="!item.activityFeedVo.isOver && item.activityFeedVo.visitCountStr">
                                    <v class="fl"></v>
                                    <text>{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                </block>
                            </v>
                            <v class="pg ph">
                                <block v-if="item.activityFeedVo.helpSellCopyActivity && item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo && !isOldRecall">
                                    <v
                                        @tap.native.stop.prevent="bp($event, { activityNo: item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo })"
                                        class="pa pc"
                                        :data-activity-no="item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo"
                                        v-if="showHelpSellSelfGroup"
                                    >
                                        查看我的团
                                    </v>
                                </block>
                                <!-- parse <template is="helpSellBtn" :data="trackingInfo:trackingInfo,index:index,item:item,feedsScene:isFromCaptain?isHelpSellTab?'help_sell':'all':'',oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor" v-else-if="showHelpSellBtn"></template> -->
                                <block name="helpSellBtn" v-else-if="item.activityFeedVo.canCopyHelpSell">
                                    <v
                                        @tap.native.stop.prevent="
                                            navToCreate($event, {
                                                activityNo: item.activityFeedVo.activityNo,
                                                log: trackingInfo.editHelpSell,
                                                logActivity_no: item.activityFeedVo.activityNo,
                                                logKtt_idx: index
                                            })
                                        "
                                        class="pa pb"
                                        :data-activity-no="item.activityFeedVo.activityNo"
                                        :data-log="trackingInfo.editHelpSell"
                                        :data-log-activity_no="item.activityFeedVo.activityNo"
                                        :data-log-ktt_idx="index"
                                        v-if="!isOldRecall"
                                    >
                                        <e useNew :log="trackingInfo.editHelpSell">编辑后帮卖</e>
                                    </v>
                                    <v
                                        @tap.native.stop.prevent="
                                            handleCreateHelpSell($event, {
                                                activityNo: item.activityFeedVo.activityNo,
                                                activitySrc,
                                                captainUserNo: item.activityFeedVo.ownerUserNo,
                                                helpSellRelationType: item.activityFeedVo.helpSellCopyActivity.helpSellRelationType,
                                                log: trackingInfo.directHelpSell,
                                                logActivity_no: item.activityFeedVo.activityNo,
                                                logFeeds_scene: isFromCaptain ? (isHelpSellTab ? 'help_sell' : 'all') : '',
                                                logKtt_idx: index
                                            })
                                        "
                                        class="pa pc"
                                        :data-activity-no="item.activityFeedVo.activityNo"
                                        :data-activity-src="activitySrc"
                                        :data-captain-user-no="item.activityFeedVo.ownerUserNo"
                                        :data-help-sell-relation-type="item.activityFeedVo.helpSellCopyActivity.helpSellRelationType"
                                        :data-log="trackingInfo.directHelpSell"
                                        :data-log-activity_no="item.activityFeedVo.activityNo"
                                        :data-log-feeds_scene="isFromCaptain ? (isHelpSellTab ? 'help_sell' : 'all') : ''"
                                        :data-log-ktt_idx="index"
                                        :style="'background: ' + btnColor + ';'"
                                        v-if="item.activityFeedVo.canOneCreateHelpSell && !isOldRecall"
                                    >
                                        <e useNew :log="trackingInfo.directHelpSell">{{ '一键帮卖' }}</e>
                                    </v>
                                </block>
                                <v
                                    @tap.native.stop.prevent="handleShare($event, { item: item.activityFeedVo })"
                                    class="o-"
                                    :data-item="item.activityFeedVo"
                                    v-else-if="showShareHelpSellBtn"
                                >
                                    <v class="e1"></v>
                                    分享
                                </v>
                            </v>
                        </v>
                        <block v-if="item.activityFeedVo.helpSellCopyActivity && item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo && isOldRecall">
                            <v
                                @tap.native.stop.prevent="bp($event, { activityNo: item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo })"
                                class="nu"
                                :data-activity-no="item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo"
                                v-if="showHelpSellSelfGroup"
                            >
                                查看我的团
                                <v class="nv">享流量加持</v>
                            </v>
                        </block>
                        <v
                            @tap.native.stop.prevent="handleCreateHelpSell($event, { activityNo: item.activityFeedVo.activityNo, log: trackingInfo.directHelpSell })"
                            class="nu"
                            :data-activity-no="item.activityFeedVo.activityNo"
                            :data-log="trackingInfo.directHelpSell"
                            v-else-if="item.activityFeedVo.canOneCreateHelpSell && isOldRecall"
                        >
                            <v>{{ '一键帮卖' }}</v>
                            <v class="nv">享流量加持</v>
                        </v>
                    </block>
                </v>
            </v>
        </v>
        <v @tap.native="DF" class="aiy hso" v-else>
            <v class="elo">
                <j externalClass="h" :src="item.ownerAvatar"></j>
                <v class="j2">
                    <v class="t">【{{ item.term }}期】{{ item.ownerNickname }}</v>
                    <v class="d1">活动时间：{{ item.startTime }}-{{ item.endTime }}</v>
                </v>
                <v class="elp elq" v-if="item.hasReward">已上榜</v>
                <v class="elp elq" v-else-if="item.status === REWARD_STATUS.start">进行中</v>
                <v class="elp" v-else-if="item.status === REWARD_STATUS.unStart">待开始</v>
                <v class="elp elr" v-else-if="item.status === REWARD_STATUS.cacnel">已取消</v>
                <v class="elp elr" v-else>已结束</v>
            </v>
            <!-- parse <template is="rule" :data="item:item,currentAwardName:item.currentAwardName,nextAwardName:item.nextAwardName,helpSellAmountYuan:item.helpSellAmountYuan,showRules:item.helpSellAmountYuan==='0'&&item.status===REWARD_STATUS.start,list:item.helpSellAwardRuleDetailVolist,helpSellCnt:item.helpSellCnt,topAwardName:item.helpSellAwardRuleDetailVolist[item.helpSellAwardRuleDetailVolist.length-1].currentAwardName"></template> -->
            <block name="rule" v-if="false">
                <v v-if="!item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo">
                    <v class="hsp">
                        <v class="left">
                            最高可得
                            <text class="ll">{{ item.missions[item.missions.length - 1].currentAwardName }}</text>
                        </v>
                        <v class="right">{{ item.activityFeedVo.helpSellCopyActivity.alreadyHelpSellCount || 0 }}人正在参与</v>
                    </v>
                    <v class="blz">
                        <v>
                            <v v-if="awardIndex < 2" v-for="(award, awardIndex) in item.missions" :key="awardIndex">
                                {{ awardIndex + 1 }}.帮卖

                                <text class="ll">￥{{ award.ladderAmountYuan }}</text>

                                可得

                                <text class="ll">{{ award.currentAwardName }}</text>
                            </v>
                        </v>
                        <v class="right">查看全部奖励</v>
                    </v>
                </v>
                <v class="bg4" v-else>
                    <v class="els">
                        <v class="hsq">
                            <v class="elt">
                                已帮卖¥{{ helpSellAmountYuan }}，
                                <block v-if="item.hasReceiveCashReward">已获得奖励</block>
                                <block v-else-if="item.hasReward">可领取奖励</block>
                                <block v-else-if="item.nextDiffDmvYuan === '0'">已解锁全部奖励</block>
                                <block v-else>
                                    还差
                                    <text class="ll">¥</text>
                                    <text class="o6">{{ item.nextDiffDmvYuan }}</text>
                                    即可升级
                                </block>
                            </v>
                            <v class="elw" v-if="item.hasReceiveCashReward || item.hasReward">{{ item.curRewardDesc }}</v>
                            <v class="elw" v-else-if="item.nextRewardDesc && item.nextRewardDesc !== '0元'">{{ item.nextRewardDesc }}</v>
                            <v class="elw" v-else>{{ item.curRewardDesc }}</v>
                        </v>
                        <v class="hsr">
                            <v class="elz">
                                <v class="fq" :style="'width: ' + item.progressWidthPercent + '%;'"></v>
                            </v>
                            <v class="elx"></v>
                        </v>
                    </v>
                </v>
            </block>
            <v class="eq4" v-if="item.hasReward">领取奖励</v>
            <v @tap.native.stop.prevent="handleToCaptain($event, { user: item.ownerUserNo })" class="eq4" :data-user="item.ownerUserNo" v-else>去帮卖</v>
        </v>
    </view>
</template>

<script>
import co from '../../../$/mn';
import e from '../../../../e/b1/b';
import j from '../../../../e/b6/b';
import __wtu_imp_a from '../../../../e/bv/e';
var r = require('../../../../c');
var a = require('../../../c');
require('../../../../n/bh/a');
(0, r.p)({
    b: [r.dQ],
    p: {
        isGroupLhb: [2, false],
        item: [3, {}],
        isFromDetail: [2, false]
    },
    d: {
        REWARD_STATUS: a.R
    },
    m: {
        handleToCaptain(a) {
            var { user: e } = (0, r.g)(a);
            (0, r.O)({
                url: r.L.captain,
                params: {
                    user_no: e
                }
            });
        },
        DF() {
            var { isFromDetail: a, item: e, isGroupLhb: i } = this;
            var { ownerUserNo: s, awardActId: t } = e || {};
            if (a) {
                r.J.trigger(225, {
                    userNo: s,
                    awardActId: t,
                    isGroupLhb: i
                });
                (0, r.dy)();
            } else {
                (0, r.O)({
                    url: r.L.helpSellRewardToC,
                    params: {
                        award_act_id: t,
                        user_no: s,
                        is_group_lhb: i ? 1 : ''
                    }
                });
            }
        }
    }
});
</script>
<style>
.ns {
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 4rpx;
    margin-right: 8rpx;
}
.nt {
    border-radius: 4rpx;
    flex-wrap: nowrap;
    font-size: 22rpx;
    line-height: 1;
    margin-right: 8rpx;
    padding: 2rpx 4rpx;
    white-space: nowrap;
}
.nt,
.nu {
    align-items: center;
    display: flex;
    font-weight: 400;
    justify-content: center;
    position: relative;
}
.nu {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-family: PingFangSC-Regular;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 46rpx;
    margin-bottom: 24rpx;
    width: 100%;
}
.nv {
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 16rpx 16rpx 16rpx 0;
    color: #fff;
    font-size: 20rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 20rpx;
    position: absolute;
    right: 146rpx;
    top: -16rpx;
    width: 116rpx;
}
.nv,
.o- {
    align-items: center;
    display: flex;
    justify-content: center;
}
.o- {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 46rpx;
    margin-left: 16rpx;
    padding: 0 12rpx;
}
.o- .e1 {
    height: 28rpx;
    margin-right: 4rpx;
    width: 32rpx;
}
.pa {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex: 1;
    font-size: 26rpx;
    font-weight: 400;
    height: 56rpx;
    justify-content: center;
    max-width: 178rpx;
    white-space: nowrap;
}
.pb {
    background: #fff;
    border: 2rpx solid hsla(0, 0%, 61%, 0.5);
    color: #151516;
    width: 150rpx;
}
.pc {
    margin-left: 16rpx;
    padding-left: 10rpx;
    padding-right: 10rpx;
}
.pd {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 22rpx;
    font-weight: 500;
}
.pd.pe {
    color: #58595b;
}
.pd .fl {
    background: #e8e8e8;
    height: 20rpx;
    margin: 0 4rpx;
    width: 2rpx;
}
.pd .e2 {
    color: #ff6722;
}
.pd .e3 {
    color: #9c9c9c;
}
.pd .e4 {
    color: #ff6722;
}
.pd .kd {
    font-size: 22rpx;
}
.pf {
    justify-content: space-between;
    margin-top: 24rpx;
    padding-bottom: 32rpx;
    width: 100%;
}
.pf,
.pf .pg {
    align-items: center;
    display: flex;
}
.pf .pg {
    flex: 1;
    flex-direction: row;
    justify-content: flex-end;
    margin-left: 16rpx;
    max-width: 330rpx;
    width: 140rpx;
}
.pf .ph {
    align-items: center;
    display: flex;
    flex-grow: 1;
    flex-shrink: 0;
    justify-content: flex-end !important;
}
.aiy,
.hsn {
    background: #fff;
    border-radius: 16rpx;
    margin-bottom: 16rpx;
    padding: 32rpx 24rpx;
}
.aiy .ll,
.hsn .ll {
    color: #ff6722;
}
.aiy .o6,
.hsn .o6 {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 32rpx;
}
.hsn {
    padding: 32rpx 0 0;
}
.hsn .elo {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 0 24rpx 24rpx;
}
.hsn .bg4 {
    margin-top: 0;
}
.hso .j2 {
    margin-left: 0;
}
.hso .d1 {
    margin-left: 16rpx;
}
.elo {
    align-items: flex-start;
    display: flex;
}
.elo .h {
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.elo .j2 {
    color: #58595b;
    display: flex;
    flex: 1;
    flex-direction: column;
    font-size: 24rpx;
    height: 72rpx;
    justify-content: space-between;
    margin-left: 16rpx;
    width: 300rpx;
}
.elo .t {
    color: #181818;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.elo .d1 {
    line-height: 1;
}
.elo .elp {
    align-items: center;
    background: rgba(255, 103, 34, 0.08);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    flex-shrink: 0;
    font-size: 22rpx;
    height: 36rpx;
    margin-left: 28rpx;
    padding: 0 4rpx 0 8rpx;
    white-space: nowrap;
}
.elo .elp.elq {
    background: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
}
.elo .elp.elq::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cf34.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    width: 18rpx;
}
.elo .elp.elr {
    background: rgba(0, 0, 0, 0.03);
    color: #58595b;
}
.elo .elp.elr::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/84eb.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    width: 18rpx;
}
.hsp {
    align-items: center;
    display: flex;
    font-size: 24rpx;
    justify-content: space-between;
    line-height: 26rpx;
    margin-bottom: 16rpx;
    margin-top: 22rpx;
}
.hsp .left {
    color: #000;
    font-weight: 700;
}
.hsp .right {
    color: #07c160;
    font-size: 22rpx;
    white-space: nowrap;
}
.blz {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    justify-content: space-between;
    line-height: 34rpx;
    padding: 20rpx 24rpx;
}
.blz,
.blz .right {
    align-items: center;
    display: flex;
    font-size: 24rpx;
}
.blz .right {
    color: #9c9c9c;
    flex-shrink: 0;
    flex-wrap: nowrap;
    white-space: nowrap;
}
.blz .right::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8fa1.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 40rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.bg4 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 32rpx;
    padding: 24rpx 24rpx 42rpx;
}
.bg4 .els .hsq {
    align-items: center;
    color: #333;
    display: flex;
    font-size: 24rpx;
    justify-content: space-between;
    line-height: 28rpx;
}
.bg4 .els .elt {
    color: #58595b;
    white-space: nowrap;
}
.bg4 .els .elw {
    flex: 1;
    margin-left: 8rpx;
    overflow: hidden;
    text-align: right;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 10rpx;
}
.bg4 .els .hsr {
    height: 12rpx;
    position: relative;
}
.bg4 .els .elz {
    background: rgba(7, 193, 96, 0.07);
    border-radius: 6rpx;
    margin-top: 34rpx;
    width: 99%;
}
.bg4 .els .elz .fq {
    background: var(--theme-color-green, #07c160);
    border-radius: 6rpx;
    height: 12rpx;
}
.bg4 .els .elx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/feaf.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 56rpx;
    position: absolute;
    right: 0;
    top: 4rpx;
    transform: translateY(-50%);
    width: 56rpx;
    z-index: 9;
}
.eq4 {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 80rpx;
    justify-content: center;
    margin-top: 32rpx;
}
@import '@/packageHelpSell/pages/helpSellRewardList/a/a.css';
@import '@/d/i/a.css';
</style>
