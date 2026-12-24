<template>
    <view>
        <!-- parse <template is="helpSellFooterWithAvatar" :data="item:item,showHelpSellSelfGroup:showHelpSellSelfGroup,activityTypeText:activityTypeText,trackingInfo:trackingInfo,isFromCaptain:isFromCaptain,isHelpSellTab:isHelpSellTab,oneCreateHelpSellText:oneCreateHelpSellText,btnColor:indexFeedsSupportCardAb&&item.isSupplySupport?'#FF6722':''" v-if="item.canHelpSellOrHasSell"></template> -->
        <block name="helpSellFooterWithAvatar" v-if="item.canHelpSellOrHasSell">
            <v class="pi" v-if="item.helpCaptList.length || item.helpSellCopyActivity.alreadyHelpSellCount">
                <v class="n6">
                    <v class="n8" v-if="item.helpCaptList.length">
                        <v class="n_" v-if="index < 3" v-for="(item, index) in item.helpCaptList" :key="index">
                            <j externalClass="es" :src="item.avatar"></j>
                        </v>
                    </v>
                    <v class="n7" v-if="item.helpSellCopyActivity.alreadyHelpSellCount">{{ item.helpSellCopyActivity.alreadyHelpSellCount }}位团长正在帮卖</v>
                </v>
            </v>
            <!-- parse <template is="helpSellFooter" :data="{showHelpSellSelfGroup:showHelpSellSelfGroup,index:index,showShareHelpSellBtn:showShareHelpSellBtn,showHelpSellBtn:item.canCopyHelpSell,item:item,activityTypeText:activityTypeText,trackingInfo:trackingInfo,isFromCaptain:isFromCaptain,isHelpSellTab:isHelpSellTab,oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor}"></template> -->
            <block name="helpSellFooter">
                <v class="pf" :style="'padding-bottom: ' + (isOldRecall ? '24rpx' : '32rpx')">
                    <v class="pd pe">
                        <text v-if="item.isPreview">未发布</text>
                        <block v-else-if="item.isOver">
                            <block v-if="item.participateCount">
                                <text class="n1">{{ item.participateCount }}人跟团</text>
                                <v class="fl"></v>
                            </block>
                            <text>已结束</text>
                        </block>
                        <text v-else-if="item.isDelete">已删除</text>
                        <text v-else-if="item.notStarted">未开始</text>
                        <text v-else-if="item.participateCount">{{ item.participateCount }}人跟团</text>
                        <block v-else-if="item.followerList && item.followerList.length">正在{{ activityTypeText }}中</block>
                        <block v-else>一群人正在{{ activityTypeText }}</block>
                        <block v-if="!item.isOver && item.visitCountStr">
                            <v class="fl"></v>
                            <text>{{ item.visitCountStr }}人看过</text>
                        </block>
                    </v>
                    <v class="pg ph">
                        <block v-if="item.helpSellCopyActivity && item.helpSellCopyActivity.helpSellActivityNo && !isOldRecall">
                            <v @tap.native.stop.prevent="bp" class="pa pc" :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo" v-if="showHelpSellSelfGroup">
                                查看我的团
                            </v>
                        </block>
                        <!-- parse <template is="helpSellBtn" :data="trackingInfo:trackingInfo,index:index,item:item,feedsScene:isFromCaptain?isHelpSellTab?'help_sell':'all':'',oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor" v-else-if="showHelpSellBtn"></template> -->
                        <block name="helpSellBtn" v-else-if="item.canCopyHelpSell">
                            <v
                                @tap.native.stop.prevent="navToCreate"
                                class="pa pb"
                                :data-activity-no="item.activityNo"
                                :data-log="trackingInfo.editHelpSell"
                                :data-log-activity_no="item.activityNo"
                                :data-log-ktt_idx="index"
                                v-if="!isOldRecall"
                            >
                                <e useNew :log="trackingInfo.editHelpSell">编辑后帮卖</e>
                            </v>
                            <v
                                @tap.native.stop.prevent="handleCreateHelpSell"
                                class="pa pc"
                                :data-activity-no="item.activityNo"
                                :data-activity-src="activitySrc"
                                :data-captain-user-no="item.ownerUserNo"
                                :data-help-sell-relation-type="item.helpSellCopyActivity.helpSellRelationType"
                                :data-log="trackingInfo.directHelpSell"
                                :data-log-activity_no="item.activityNo"
                                :data-log-feeds_scene="isFromCaptain ? (isHelpSellTab ? 'help_sell' : 'all') : ''"
                                :data-log-ktt_idx="index"
                                :style="'background: ' + (indexFeedsSupportCardAb && item.isSupplySupport ? '#FF6722' : '') + ';'"
                                v-if="item.canOneCreateHelpSell && !isOldRecall"
                            >
                                <e useNew :log="trackingInfo.directHelpSell">{{ oneCreateHelpSellText }}</e>
                            </v>
                        </block>
                        <v @tap.native.stop.prevent="handleShare" class="o-" :data-item="item" v-else-if="showShareHelpSellBtn">
                            <v class="e1"></v>
                            分享
                        </v>
                    </v>
                </v>
                <block v-if="item.helpSellCopyActivity && item.helpSellCopyActivity.helpSellActivityNo && isOldRecall">
                    <v @tap.native.stop.prevent="bp" class="nu" :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo" v-if="showHelpSellSelfGroup">
                        查看我的团
                        <v class="nv">享流量加持</v>
                    </v>
                </block>
                <v
                    @tap.native.stop.prevent="handleCreateHelpSell"
                    class="nu"
                    :data-activity-no="item.activityNo"
                    :data-log="trackingInfo.directHelpSell"
                    v-else-if="item.canOneCreateHelpSell && isOldRecall"
                >
                    <v>{{ oneCreateHelpSellText }}</v>
                    <v class="nv">享流量加持</v>
                </v>
            </block>
        </block>
        <!-- parse <template is="footerWithAvatarToC" :data="{item:item,SUB_ACTIVITY_TYPE:SUB_ACTIVITY_TYPE,LOTTERY_STATUS:LOTTERY_STATUS,activityTypeText:activityTypeText,showShareBtn:showShareBtn,showActivityBuyBtn:showActivityBuyBtn,trackingInfo:trackingInfo,showMoreOp:showMoreOp}" v-else></template> -->
        <block name="footerWithAvatarToC" v-else>
            <v :class="'ny ' + (!notShowAvatar && item.originFollowerAvatarList && item.originFollowerAvatarList.length && item.isOpening ? 'nz' : '')">
                <v class="n0">
                    <text class="e2" v-if="item.isPreview">
                        未发布
                        <!-- parse <template is="visitCount" :data="{visitCountStr:item.visitCountStr,isDelete:item.isDelete,showSplit:true}"></template> -->
                        <block name="visitCount">
                            <block v-if="item.visitCountStr">
                                <v class="fl" v-if="true"></v>
                                <text :class="item.isDelete ? 'e3' : ''">{{ item.visitCountStr }}人看过</text>
                            </block>
                        </block>
                    </text>
                    <block v-else-if="item.isOver">
                        <block v-if="item.participateCount">
                            <text>{{ item.participateCount }}人跟团</text>
                            <v class="fl"></v>
                        </block>
                        <text class="e3">已结束</text>
                    </block>
                    <text class="e3" v-else-if="item.isDelete">
                        已删除
                        <!-- parse <template is="visitCount" :data="{visitCountStr:item.visitCountStr,isDelete:item.isDelete,showSplit:true}"></template> -->
                        <block name="visitCount" v-if="false">
                            <block v-if="item.visitCountStr">
                                <v class="fl" v-if="true"></v>
                                <text :class="item.isDelete ? 'e3' : ''">{{ item.visitCountStr }}人看过</text>
                            </block>
                        </block>
                    </text>
                    <block v-else-if="item.notStarted">
                        <!-- parse <template is="visitCount" :data="{visitCountStr:item.visitCountStr,isDelete:item.isDelete}"></template> -->
                        <block name="visitCount" v-if="false">
                            <block v-if="item.visitCountStr">
                                <v class="fl" v-if="true"></v>
                                <text :class="item.isDelete ? 'e3' : ''">{{ item.visitCountStr }}人看过</text>
                            </block>
                        </block>
                        <v class="fl" v-if="item.visitCountStr"></v>
                        <v class="e4">
                            距开始还有
                            <q notStart @activityStart="m5" :startTime="item.startAt" timeWrapStyle="kd"></q>
                        </v>
                    </block>
                    <v :class="!notShowAvatar && item.originFollowerAvatarList && item.originFollowerAvatarList.length ? 'n6' : 'n5'" v-else>
                        <block v-if="!notShowAvatar && item.originFollowerAvatarList && item.originFollowerAvatarList.length">
                            <v :class="'n8 ' + (item.originFollowerAvatarList && item.originFollowerAvatarList.length >= 3 ? 'n9' : '')">
                                <v class="n_" v-if="index < 3" v-for="(item, index) in item.originFollowerAvatarList" :key="index">
                                    <j externalClass="es" :src="item.avatar"></j>
                                </v>
                            </v>
                            <text v-if="item.participateCount">{{ item.participateCount }}人跟团</text>
                            <!-- parse <template is="visitCount" :data="{visitCountStr:item.visitCountStr,isDelete:item.isDelete,showSplit:item.participateCount}"></template> -->
                            <block name="visitCount" v-if="false">
                                <block v-if="item.visitCountStr">
                                    <v class="fl" v-if="true"></v>
                                    <text :class="item.isDelete ? 'e3' : ''">{{ item.visitCountStr }}人看过</text>
                                </block>
                            </block>
                        </block>
                        <text v-else>
                            <block v-if="item.subActivityType == SUB_ACTIVITY_TYPE.LOTTERY">
                                <block v-if="item.drawStatus === LOTTERY_STATUS.ING">一群人正在赶来抽奖</block>
                                <block v-else-if="item.drawStatus === LOTTERY_STATUS.END">已开奖</block>
                                <block v-else>一群人正赶来{{ activityTypeText }}</block>
                            </block>
                            <block v-else-if="item.participateCount || (item.followerList && item.followerList.length) || isOwner">正在{{ activityTypeText }}中</block>
                            <block v-else>一群人正赶来{{ activityTypeText }}</block>
                        </text>
                    </v>
                </v>
                <v class="o5">
                    <v
                        @tap.native.stop.prevent="moreOperate"
                        class="n2"
                        :data-item="item"
                        :style="'margin-right:' + (item.isOver ? '126rpx' : 0)"
                        v-if="item.isOwner && showMoreOp"
                    >
                        <v class="f1"></v>
                    </v>
                    <v
                        @tap.native.stop.prevent="lK"
                        class="n4"
                        :data-item="item"
                        :data-log="trackingInfo.feedsShareEle"
                        v-if="!item.isOver && showShareBtn && !item.customBtnText && (!!item.isShare || item.feedsType === 2) && item.ActivityStatus !== 20"
                    >
                        <a src="wx/eb89" vClass="e1"></a>
                        分享
                    </v>
                    <v
                        @tap.native.stop.prevent="m6"
                        class="n-"
                        data-log="8004836"
                        v-if="showActivityBuyBtn && item.activityStatus === 1 && (!item.helpSellCopyActivity || !item.helpSellCopyActivity.status)"
                    >
                        去跟团
                    </v>
                    <a src="wx/ba4b" vClass="n3" v-if="item.isOver"></a>
                </v>
            </v>
        </block>
    </view>
</template>

<style>
@import '@/d/i/a.css';
</style>
