<template>
    <view>
        <v
            :class="
                'index-feeds-item external-class ' +
                (item.feedsType === FEEDS_TYPE.COMBINATION ? 'pl' : '') +
                ' ' +
                (item.sort && showTopIcon ? 'p0' : '') +
                ' ' +
                (item.feedsType === FEEDS_TYPE.TOPIC ? 'pm' : '') +
                ' ' +
                (showSubscribeGuide ? 'p-' : '') +
                ' ' +
                (showAuthor ? 'px' : '')
            "
            :mark:feedsType="item.feedsType"
            :mark:logActivity_is_over="item.isOver"
            :mark:logActivity_no="item.activityNo"
            :mark:logCate_id="cateId"
            :mark:logFeed_sn="item.feedSn"
            :mark:logFeeds_type="item.feedsType"
            :mark:logGoods_id_list="item.recReportGoodsIdList"
            :mark:logKtt_idx="index"
            :mark:logKtt_index_gview="item.canCopyHelpSell ? 'hsell' : 'other'"
            :mark:logRequest_id="item.requestId"
            :mark:logShow_comments_label_ids="feedsHpV1G2 ? item.showCommentsLabelIds : ''"
            :mark:logShow_label_ids="item.showLabelIds"
            :mark:logShow_user_label_ids="showAuthor && item.feedsType !== FEEDS_TYPE.COMBINATION ? item.showUserLabelIds : ''"
            :mark:logTab="tab"
            :mark:logTopic_no="item.topicNo"
            :mark:trackingExtParams="item.trackingExtParams"
            :style="feedsItemStyle"
            v-if="item && !item.isBaned"
        >
            <v class="pn" v-if="showAuthor && item.feedsType !== FEEDS_TYPE.COMBINATION">
                <v class="qh">
                    <v class="qi">
                        <a :src="feedsCardSkinObj.topBg" vClass="qk" v-if="feedsCardSkinObj.topBg"></a>
                        <a src="wx/f95289" vClass="qk" v-else-if="item.isSupplySupport && indexFeedsSupportCardAb && item.canHelpSellOrHasSell"></a>
                        <a src="wx/5e5a50" vClass="qj" v-if="item.isSupplySupport && indexFeedsSupportCardAb && item.canHelpSellOrHasSell"></a>
                    </v>
                    <j @tap.native="handleOwnerClick" externalClass="qv" :src="item.ownerAvatar"></j>
                    <a :src="item.avatarFrame" vClass="qo" v-if="item.avatarFrame"></a>
                    <v
                        @tap.native.stop.prevent="handleClick($event, { log: trackingInfo.feedsItemEle, logTab: tab })"
                        class="qw"
                        :data-log="trackingInfo.feedsItemEle"
                        :data-log-tab="tab"
                    >
                        <v class="oi">
                            <v class="oj ol">
                                <v class="om">
                                    {{ item.ownerNickName }}
                                    <text v-if="remark">({{ tem.remark }})</text>
                                </v>
                            </v>
                            <block v-if="!item.canHelpSellOrHasSell">
                                <v class="qx" v-if="item.labelList.length">
                                    <bu isCard :tagList="item.labelList"></bu>
                                </v>
                            </block>
                            <v class="oj ok" v-else>
                                <!-- parse <template is="user-label" :data="{labels:item.actCardCaptLabels}"></template> -->
                                <block name="user-label" v-if="false">
                                    <!-- parse <template is="label-base" :data="{label:label,__preClass:'__base-tag __top-tag',__imgClass:'__top-tag __base-tag-icon'}" v-for="(label,index) in (labels)" :key="index"></template> -->
                                    <block name="label-base" v-if="false" v-for="(label, index) in item.actCardCaptLabels" :key="index">
                                        <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                                        <block v-else-if="label.labelType === 2">
                                            <a
                                                legalcatchtap
                                                @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                                :data-event-data="label.eventData"
                                                :data-event-name="label.eventName"
                                                :data-log="label.log"
                                                :externalStyle="label.style"
                                                :src="label.imgUrl"
                                                :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                                                v-if="label.eventName"
                                            ></a>
                                            <a
                                                :externalStyle="label.style"
                                                :src="label.imgUrl"
                                                :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                                                v-else
                                            ></a>
                                        </block>
                                        <v
                                            :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                            :style="(style || '') + label.style"
                                            v-else-if="label.labelType === 1"
                                        >
                                            {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                                        </v>
                                    </block>
                                </block>
                            </v>
                        </v>
                    </v>
                    <!-- parse <template is="feedsOp" :data="{showPopover:showPopover,isHelpSellTab:isHelpSellTab,isBookmarked:item.isBookmarked}" v-if="showFeedsOp&&!isSelf"></template> -->
                    <block name="feedsOp" v-if="showFeedsOp && !isSelf">
                        <v @tap.native.stop.prevent="setDataBooleanChange($event, { path: 'showPopover' })" class="od" data-path="showPopover">
                            <bq arrowClass="oe" @close="setDataBooleanChange($event, { path: 'showPopover' })" data-path="showPopover" popoverClass="of" v-if="showPopover">
                                <v @tap.native.stop.prevent="emptyFunction" class="og">
                                    <block v-if="isHelpSellTab">
                                        <v @tap.native.stop.prevent="cH" class="oh">{{ item.isBookmarked ? '取消收藏' : '收藏' }}</v>
                                        <v @tap.native.stop.prevent="cI" class="oh">查看详情</v>
                                        <v @tap.native.stop.prevent="handleBlackGroup" class="oh">不看TA的团</v>
                                    </block>
                                    <v @tap.native.stop.prevent="handleBlackGroup" class="oh" v-else>不看TA的团</v>
                                </v>
                            </bq>
                        </v>
                    </block>
                    <!-- parse <template is="subscribe" :data="showSubscribe:true,locationSubscribeMessage:locationSubscribeMessage,lockSubStatusVal:lockSubStatusVal,SUBSCRIBE_STATUS:SUBSCRIBE_STATUS,showSubscribeGuide:showSubscribeGuide,log:trackingInfo&&trackingInfo.feedsSubscribeEle,isSubscribe:item.isSubscribe,ownerUserNo:item.ownerUserNo,activityNo:item.activityNo,followTemplateData:followTemplateData,lockSubStatus:lockSubStatus,lockSubStatusInited:lockSubStatusInited" v-if="showSubscribe&&!isSelf&&(!item.isSubscribe||item.localSubscribe)||locationSubscribeMessage&&(lockSubStatusVal!==SUBSCRIBE_STATUS.ACCEPT||showSubscribeGuide)"></template> -->
                    <block
                        name="subscribe"
                        v-if="
                            (showSubscribe && !isSelf && (!item.isSubscribe || item.localSubscribe)) ||
                            (locationSubscribeMessage && (lockSubStatusVal !== SUBSCRIBE_STATUS.ACCEPT || showSubscribeGuide))
                        "
                    >
                        <v @tap.native.stop.prevent="emptyFunction" class="oa" v-if="true">
                            <e :log="!item.isSubscribe ? trackingInfo && trackingInfo.feedsSubscribeEle : ''">
                                <v class="ob">
                                    <bp
                                        needPendingAfterFollow
                                        :activityNo="item.activityNo"
                                        @changeSubscribeGuide="
                                            changeSubscribeGuide($event, { log: trackingInfo && trackingInfo.feedsSubscribeEle, logIs_subscribe: !item.isSubscribe })
                                        "
                                        @onSubscribeChange="
                                            handleSubscribeChange($event, { log: trackingInfo && trackingInfo.feedsSubscribeEle, logIs_subscribe: !item.isSubscribe })
                                        "
                                        :data-log="trackingInfo && trackingInfo.feedsSubscribeEle"
                                        :data-log-is_subscribe="!item.isSubscribe"
                                        :followTemplateData="followTemplateData"
                                        :isFollow="item.isSubscribe"
                                        :locationSubscribeMessage="locationSubscribeMessage"
                                        useExternal="1"
                                        :userNo="item.ownerUserNo"
                                    >
                                        <v :class="'fn ' + (item.isSubscribe && (!locationSubscribeMessage || lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT) ? 'oc' : 'ee')">
                                            {{ item.isSubscribe && (!locationSubscribeMessage || lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT) ? '已订阅' : '订阅' }}
                                        </v>
                                    </bp>
                                    <e
                                        @onImpr="
                                            bh($event, {
                                                log: !lockSubStatus || !item.isSubscribe ? trackingInfo && trackingInfo.feedsSubscribeEle : '',
                                                logIs_subscribe_msg_show: true
                                            })
                                        "
                                        :data-log="!lockSubStatus || !item.isSubscribe ? trackingInfo && trackingInfo.feedsSubscribeEle : ''"
                                        :data-log-is_subscribe_msg_show="true"
                                        style="position: absolute; width: 100%"
                                        v-if="locationSubscribeMessage && lockSubStatusInited"
                                    ></e>
                                </v>
                            </e>
                        </v>
                    </block>
                    <v @tap.native="onCollect" class="qp" v-else-if="showCollectBtn">
                        <v class="qq">
                            <v :class="'gp ' + (item.isCollect ? 'qr' : 'qs')"></v>
                            <v class="qu">{{ item.isCollect ? '已收藏' : '收藏' }}</v>
                        </v>
                    </v>
                    <bs style="position: absolute; pointer-events: none" v-if="ownerIsLiving"></bs>
                    <v class="ql" v-else-if="feedsCardSkinObj.avtFrame">
                        <a :src="feedsCardSkinObj.avtFrame" vClass="qm"></a>
                    </v>
                </v>
            </v>
            <e
                useNew
                @onImpr="handleImpr($event, { index, log: trackingInfo.feedsItemEle, logKtt_bmkb: hadPromiseTag && item.showWordMouthTag ? 1 : 0, logTab: tab })"
                @onLeave="handleCardLeave($event, { index, log: trackingInfo.feedsItemEle, logKtt_bmkb: hadPromiseTag && item.showWordMouthTag ? 1 : 0, logTab: tab })"
                :data-index="index"
                :data-log="trackingInfo.feedsItemEle"
                :data-log-ktt_bmkb="hadPromiseTag && item.showWordMouthTag ? 1 : 0"
                :data-log-tab="tab"
                :leaveObserver="enableSimilarRec"
                :longObserver="longObserver"
                :rootTop="rootTop"
            >
                <v
                    @tap.native="handleClick($event, { log: trackingInfo.feedsItemEle, logKtt_bmkb: hadPromiseTag && item.showWordMouthTag ? 1 : 0, logTab: tab })"
                    :class="'po ' + (item.feedsType === FEEDS_TYPE.COMBINATION ? 'qz' : '')"
                    :data-log="trackingInfo.feedsItemEle"
                    :data-log-ktt_bmkb="hadPromiseTag && item.showWordMouthTag ? 1 : 0"
                    :data-log-tab="tab"
                >
                    <block v-if="item.feedsType === FEEDS_TYPE.TOPIC">
                        <v
                            :class="'pt __top-activity-imgs-' + (item.topicImageUrlList.length > 6 ? 6 : item.topicImageUrlList.length)"
                            v-if="item.topicImageUrlList && item.topicImageUrlList.length > 0"
                        >
                            <block v-if="item.topicImageUrlList.length > 1">
                                <v class="ps top-activity-img-line-one">
                                    <v class="e9" v-if="index + 1 <= item.topicImageUrlList.length / 2" v-for="(img, index) in item.topicImageUrlList" :key="index">
                                        <j>
                                            <a :lazyLoad="index >= 4" mode="aspectFill" resizeWidth="318" :src="img" vClass="pv"></a>
                                        </j>
                                    </v>
                                </v>
                                <v class="ps pw">
                                    <v class="e9" v-if="index + 1 > item.topicImageUrlList.length / 2" v-for="(img, index) in item.topicImageUrlList" :key="index">
                                        <j>
                                            <a :lazyLoad="index >= 4" mode="aspectFill" resizeWidth="318" :src="img" vClass="pv"></a>
                                        </j>
                                    </v>
                                </v>
                            </block>
                            <v class="pu" v-else>
                                <j>
                                    <a :lazyLoad="index >= 4" mode="aspectFill" resizeWidth="318" :src="item.topicImageUrlList[0]" vClass="pv"></a>
                                </j>
                            </v>
                        </v>
                        <v class="pq">
                            <v class="pp">专题</v>
                            {{ item.title }}
                        </v>
                        <v class="pr">{{ item.subTitle }}</v>
                        <!-- parse <include src="b/b.wxml"></include> -->
                        <block>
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
                                                    <text class="n1">{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
                                                    <v class="fl"></v>
                                                </block>
                                                <text>已结束</text>
                                            </block>
                                            <text v-else-if="item.isDelete">已删除</text>
                                            <text v-else-if="item.notStarted">未开始</text>
                                            <text v-else-if="item.participateCount">{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
                                            <block v-else-if="item.followerList && item.followerList.length">正在{{ '帮卖' }}中</block>
                                            <block v-else>一群人正在{{ '帮卖' }}</block>
                                            <block v-if="!item.isOver && item.visitCountStr">
                                                <v class="fl"></v>
                                                <text>{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                            </block>
                                        </v>
                                        <v class="pg ph">
                                            <block v-if="item.helpSellCopyActivity && item.helpSellCopyActivity.helpSellActivityNo && !isOldRecall">
                                                <v
                                                    @tap.native.stop.prevent="bp($event, { activityNo: item.helpSellCopyActivity.helpSellActivityNo })"
                                                    class="pa pc"
                                                    :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo"
                                                    v-if="showHelpSellSelfGroup"
                                                >
                                                    查看我的团
                                                </v>
                                            </block>
                                            <!-- parse <template is="helpSellBtn" :data="trackingInfo:trackingInfo,index:index,item:item,feedsScene:isFromCaptain?isHelpSellTab?'help_sell':'all':'',oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor" v-else-if="showHelpSellBtn"></template> -->
                                            <block name="helpSellBtn" v-else-if="item.canCopyHelpSell">
                                                <v
                                                    @tap.native.stop.prevent="
                                                        navToCreate($event, {
                                                            activityNo: item.activityNo,
                                                            log: trackingInfo.editHelpSell,
                                                            logActivity_no: item.activityNo,
                                                            logKtt_idx: index
                                                        })
                                                    "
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
                                                    @tap.native.stop.prevent="
                                                        handleCreateHelpSell($event, {
                                                            activityNo: item.activityNo,
                                                            activitySrc,
                                                            captainUserNo: item.ownerUserNo,
                                                            helpSellRelationType: item.helpSellCopyActivity.helpSellRelationType,
                                                            log: trackingInfo.directHelpSell,
                                                            logActivity_no: item.activityNo,
                                                            logFeeds_scene: isFromCaptain ? (isHelpSellTab ? 'help_sell' : 'all') : '',
                                                            logKtt_idx: index
                                                        })
                                                    "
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
                                                    <e useNew :log="trackingInfo.directHelpSell">{{ '一键帮卖' }}</e>
                                                </v>
                                            </block>
                                            <v @tap.native.stop.prevent="handleShare($event, { item })" class="o-" :data-item="item" v-else-if="showShareHelpSellBtn">
                                                <v class="e1"></v>
                                                分享
                                            </v>
                                        </v>
                                    </v>
                                    <block v-if="item.helpSellCopyActivity && item.helpSellCopyActivity.helpSellActivityNo && isOldRecall">
                                        <v
                                            @tap.native.stop.prevent="bp($event, { activityNo: item.helpSellCopyActivity.helpSellActivityNo })"
                                            class="nu"
                                            :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo"
                                            v-if="showHelpSellSelfGroup"
                                        >
                                            查看我的团
                                            <v class="nv">享流量加持</v>
                                        </v>
                                    </block>
                                    <v
                                        @tap.native.stop.prevent="handleCreateHelpSell($event, { activityNo: item.activityNo, log: trackingInfo.directHelpSell })"
                                        class="nu"
                                        :data-activity-no="item.activityNo"
                                        :data-log="trackingInfo.directHelpSell"
                                        v-else-if="item.canOneCreateHelpSell && isOldRecall"
                                    >
                                        <v>{{ '一键帮卖' }}</v>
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
                                                    <text :class="item.isDelete ? 'e3' : ''">{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                                </block>
                                            </block>
                                        </text>
                                        <block v-else-if="item.isOver">
                                            <block v-if="item.participateCount">
                                                <text>{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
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
                                                    <text :class="item.isDelete ? 'e3' : ''">{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                                </block>
                                            </block>
                                        </text>
                                        <block v-else-if="item.notStarted">
                                            <!-- parse <template is="visitCount" :data="{visitCountStr:item.visitCountStr,isDelete:item.isDelete}"></template> -->
                                            <block name="visitCount" v-if="false">
                                                <block v-if="item.visitCountStr">
                                                    <v class="fl" v-if="true"></v>
                                                    <text :class="item.isDelete ? 'e3' : ''">{{ item.activityFeedVo.visitCountStr }}人看过</text>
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
                                                <text v-if="item.participateCount">{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
                                                <!-- parse <template is="visitCount" :data="{visitCountStr:item.visitCountStr,isDelete:item.isDelete,showSplit:item.participateCount}"></template> -->
                                                <block name="visitCount" v-if="false">
                                                    <block v-if="item.visitCountStr">
                                                        <v class="fl" v-if="true"></v>
                                                        <text :class="item.isDelete ? 'e3' : ''">{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                                    </block>
                                                </block>
                                            </block>
                                            <text v-else>
                                                <block v-if="item.subActivityType == SUB_ACTIVITY_TYPE.LOTTERY">
                                                    <block v-if="item.drawStatus === LOTTERY_STATUS.ING">一群人正在赶来抽奖</block>
                                                    <block v-else-if="item.drawStatus === LOTTERY_STATUS.END">已开奖</block>
                                                    <block v-else>一群人正赶来{{ activityTypeText }}</block>
                                                </block>
                                                <block v-else-if="item.participateCount || (item.followerList && item.followerList.length) || isOwner">正在{{ '帮卖' }}中</block>
                                                <block v-else>一群人正赶来{{ activityTypeText }}</block>
                                            </text>
                                        </v>
                                    </v>
                                    <v class="o5">
                                        <v
                                            @tap.native.stop.prevent="moreOperate($event, { item })"
                                            class="n2"
                                            :data-item="item"
                                            :style="'margin-right:' + (item.isOver ? '126rpx' : 0)"
                                            v-if="item.isOwner && showMoreOp"
                                        >
                                            <v class="f1"></v>
                                        </v>
                                        <v
                                            @tap.native.stop.prevent="lK($event, { item, log: trackingInfo.feedsShareEle })"
                                            class="n4"
                                            :data-item="item"
                                            :data-log="trackingInfo.feedsShareEle"
                                            v-if="!item.isOver && showShareBtn && !item.customBtnText && (!!item.isShare || item.feedsType === 2) && item.ActivityStatus !== 20"
                                        >
                                            <a src="wx/eb89" vClass="e1"></a>
                                            分享
                                        </v>
                                        <v
                                            @tap.native.stop.prevent="m6($event, { log: '8004836' })"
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
                        </block>
                    </block>
                    <v class="p1" v-else-if="item.feedsType === FEEDS_TYPE.COMBINATION">
                        <a mode="widthFix" :src="item.backGroundImage" vClass="p2"></a>
                        <v class="p3">
                            <v class="kr">
                                <swiper circular vertical :autoplay="pageShow" @change="swiperChange" class="p4" :indicatorDots="false" :interval="2000">
                                    <swiper-item v-for="(item, index) in helpSellSwiperList" :key="index">
                                        <v class="l0">{{ item }}</v>
                                    </swiper-item>
                                </swiper>
                            </v>
                            <v class="p6">
                                <v class="group-item" v-for="(group, index) in item.list" :key="index">
                                    <v class="fs">
                                        <a :lazyLoad="index >= 4" mode="aspectFill" resizeWidth="318" :src="group.image" vClass="o8 goods-item-class"></a>
                                        <v class="p8" v-if="group.picLabel.shortText">
                                            <a :src="group.picLabel.imgUrl" vClass="p9"></a>
                                            <v class="p_">{{ group.picLabel.shortText }}</v>
                                        </v>
                                        <v class="p7" v-else-if="group.minorContent">{{ group.minorContent }}</v>
                                    </v>

                                    <v class="j2">{{ group.title }}</v>

                                    <v class="o_" v-if="group.content">{{ group.content }}</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="qa" v-else-if="item.feedsType === -11">
                        <v class="left">
                            <j>
                                <a :lazyLoad="index >= 4" mode="aspectFill" resizeWidth="372" :src="item.displayImageList[0].picUrl" vClass="o8"></a>
                            </j>
                        </v>
                        <v class="right">
                            <v>
                                <v class="t">{{ item.title }}</v>
                                <v class="oc">
                                    <text v-if="item.participateCount">{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
                                    <v class="fl" v-if="item.participateCount && item.visitCountStr"></v>
                                    <text v-if="item.visitCountStr">{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                </v>
                            </v>
                            <v>
                                <v class="qb">
                                    <text class="qc">¥</text>
                                    <text class="o6">{{ item.fmtPrice }}</text>
                                </v>
                                <v class="qe">{{ item.showLabelVo.overPriceLabelList[0].text }}</v>
                            </v>
                        </v>
                    </v>
                    <block v-else>
                        <v class="py">
                            <!-- parse <template is="title-label" :data="{item:item,line:2,fontSize:32,lineHeight:44,showTimeSpan:true,titleBottomBg:'#fff'}"></template> -->
                            <block name="title-label">
                                <v
                                    class="on"
                                    :style="
                                        'font-size: ' +
                                        (32 || 32) +
                                        'rpx;font-weight: ' +
                                        (fontWeight || bold) +
                                        ';line-height: ' +
                                        (44 || 36) +
                                        'rpx; max-height: ' +
                                        (2 || 1) * (44 || 36) +
                                        'rpx; overflow: hidden;'
                                    "
                                >
                                    <v
                                        class="op"
                                        :style="'height: ' + 32 + 'rpx;top: ' + ((44 || 36) + 1 - (32 || 32)) / 2 + 'rpx'"
                                        v-if="item.showLabelVo.beforeTitleLabelList.length"
                                    >
                                        <v class="oq">
                                            <!-- parse <template is="label-base" :data="{label:label}" v-for="(label,index) in (item.showLabelVo.beforeTitleLabelList)" :key="index"></template> -->
                                            <block name="label-base" v-if="false" v-for="(label, index) in item.showLabelVo.beforeTitleLabelList" :key="index">
                                                <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                                                <block v-else-if="label.labelType === 2">
                                                    <a
                                                        legalcatchtap
                                                        @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                                        :data-event-data="label.eventData"
                                                        :data-event-name="label.eventName"
                                                        :data-log="label.log"
                                                        :externalStyle="label.style"
                                                        :src="label.imgUrl"
                                                        :vClass="'ns ' + (__imgClass ? __imgClass : '')"
                                                        v-if="label.eventName"
                                                    ></a>
                                                    <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + (__imgClass ? __imgClass : '')" v-else></a>
                                                </block>
                                                <v
                                                    :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                                    :style="(style || '') + label.style"
                                                    v-else-if="label.labelType === 1"
                                                >
                                                    {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                                                </v>
                                            </block>
                                        </v>
                                    </v>
                                    {{ item.title }}
                                    <v
                                        class="or"
                                        :style="
                                            'line-height: ' +
                                            (44 || 36) +
                                            'rpx;' +
                                            (backgroundColor ? 'background: linear-gradient(90deg, ' + backgroundColor + ' 0%, ' + backgroundColor + ' 23%)' : '')
                                        "
                                        v-if="true"
                                    >
                                        {{ item.timeSpan }}发布
                                        <block v-if="canDelete">
                                            <v class="fl"></v>
                                            <a @tap.native.stop.prevent="_overWriteHandleDelete" src="wx/a24e" vClass="os"></a>
                                        </block>
                                    </v>
                                    <v class="oo" :style="'background: ' + '#fff' + '; height: ' + (44 - 32) / 3 + 'rpx'" v-if="'#fff'"></v>
                                </v>
                            </block>
                            <v class="q1" v-if="item.starTagServicePromiseVolist.length">
                                <v class="q2">
                                    <v class="q3"></v>
                                    <v class="d4">服务承诺</v>
                                </v>
                                <v class="fl"></v>
                                <v class="q4">
                                    <block v-for="(item, index) in item.starTagServicePromiseVolist" :key="index">
                                        <text class="ly" v-if="index !== 0">·</text>

                                        {{ item.guaranteeName }}
                                    </block>
                                </v>
                            </v>
                            <v class="q5" v-if="item.feedsLabelInfo.overPriceLabelList.length">
                                <bt :tagList="item.feedsLabelInfo.overPriceLabelList" tagScene="goods"></bt>
                            </v>
                            <!-- parse <template is="prom-tags" :data="{item:item}" v-else></template> -->
                            <block name="prom-tags" v-else>
                                <v class="ow" v-if="item.showLabelVo.overPriceLabelList.length">
                                    <v class="ox">
                                        <!-- parse <template is="label-base" :data="{label:label,__preClass:'__feeds-card-prom-tags-item'}" v-for="(label,index) in (item.showLabelVo.overPriceLabelList)" :key="index"></template> -->
                                        <block name="label-base" v-for="(label, index) in item.showLabelVo.overPriceLabelList" :key="index">
                                            <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                                            <block v-else-if="label.labelType === 2">
                                                <a
                                                    legalcatchtap
                                                    @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                                    :data-event-data="label.eventData"
                                                    :data-event-name="label.eventName"
                                                    :data-log="label.log"
                                                    :externalStyle="label.style"
                                                    :src="label.imgUrl"
                                                    :vClass="'ns ' + (__imgClass ? __imgClass : '')"
                                                    v-if="label.eventName"
                                                ></a>
                                                <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + (__imgClass ? __imgClass : '')" v-else></a>
                                            </block>
                                            <v
                                                :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                                :style="(style || '') + label.style"
                                                v-else-if="label.labelType === 1"
                                            >
                                                {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                                            </v>
                                        </block>
                                    </v>
                                </v>
                            </block>
                            <v class="q6">
                                <v :class="'qb ' + (item.isOver ? 'q7' : '')" v-if="item.fmtPrice !== '0'">
                                    <block v-if="showMinPriceOnly && item.goodsMinPrice >= 100">
                                        <text class="qc">¥</text>
                                        <text class="o6">{{ item.goodsMinPriceYuan }}</text>
                                        <text class="qd" v-if="item.goodsMinPrice !== item.goodsMaxPrice">起</text>
                                    </block>
                                    <block v-else>
                                        <text class="qc">¥</text>
                                        <text class="o6">{{ item.fmtPrice }}</text>
                                    </block>
                                </v>
                                <!-- parse <template is="price-tags" :data="{item:item}"></template> -->
                                <block name="price-tags">
                                    <v class="ot">
                                        <v class="ou" v-for="(label, index) in item.showLabelVo.afterPriceLabelList" :key="index">
                                            <v class="ov" v-if="index !== 0 && label.subLabelType !== 'custom'"></v>

                                            <!-- parse <template is="label-base" :data="{label:label,__preClass:'__feeds-card-price-tags-item'}"></template> -->
                                            <block name="label-base" v-if="false">
                                                <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                                                <block v-else-if="label.labelType === 2">
                                                    <a
                                                        legalcatchtap
                                                        @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                                        :data-event-data="label.eventData"
                                                        :data-event-name="label.eventName"
                                                        :data-log="label.log"
                                                        :externalStyle="label.style"
                                                        :src="label.imgUrl"
                                                        :vClass="'ns ' + (__imgClass ? __imgClass : '')"
                                                        v-if="label.eventName"
                                                    ></a>
                                                    <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + (__imgClass ? __imgClass : '')" v-else></a>
                                                </block>
                                                <v
                                                    :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                                    :style="(style || '') + label.style"
                                                    v-else-if="label.labelType === 1"
                                                >
                                                    {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                                                </v>
                                            </block>
                                        </v>
                                    </v>
                                </block>
                            </v>
                            <v :class="'q9 goods-list-class ' + (item.displayImageList.length === 3 ? 'q_' : '')" v-if="item.displayImageList && item.displayImageList.length > 0">
                                <v :class="'e9 ' + (item.isOver ? 'q-' : '')" v-for="(img, imgIdx) in item.displayImageList" :key="imgIdx">
                                    <j>
                                        <a :lazyLoad="index >= 4" mode="aspectFill" resizeWidth="318" :src="img.picUrl" vClass="o8 goods-item-class"></a>
                                    </j>

                                    <a :src="playIcon" vClass="ea" v-if="img.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && img.picUrl"></a>
                                </v>
                            </v>
                        </v>
                        <block v-if="feedsHpV1G2 || enableFeedsHpV1G2">
                            <!-- parse <include src="b/a.wxml"></include> -->
                            <block>
                                <swiper
                                    autoplay
                                    circular
                                    vertical
                                    class="nw"
                                    duration="300"
                                    easingFunction="easeInOutCubic"
                                    interval="3000"
                                    v-if="item.showCommentsDataStrList && item.showCommentsDataStrList.length"
                                >
                                    <swiper-item v-for="(item, index) in item.showCommentsDataStrList" :key="index">
                                        <v class="nx">
                                            “
                                            <text>{{ item }}</text>
                                            ”
                                        </v>
                                    </swiper-item>
                                </swiper>
                            </block>
                            <!-- parse <include src="b/b.wxml"></include> -->
                            <block>
                                <!-- parse <template is="helpSellFooterWithAvatar" :data="item:item,showHelpSellSelfGroup:showHelpSellSelfGroup,activityTypeText:activityTypeText,trackingInfo:trackingInfo,isFromCaptain:isFromCaptain,isHelpSellTab:isHelpSellTab,oneCreateHelpSellText:oneCreateHelpSellText,btnColor:indexFeedsSupportCardAb&&item.isSupplySupport?'#FF6722':''" v-if="item.canHelpSellOrHasSell"></template> -->
                                <block name="helpSellFooterWithAvatar" v-if="item.canHelpSellOrHasSell">
                                    <v class="pi" v-if="item.helpCaptList.length || item.helpSellCopyActivity.alreadyHelpSellCount">
                                        <v class="n6">
                                            <v class="n8" v-if="item.helpCaptList.length">
                                                <v class="n_" v-if="index < 3" v-for="(item, index) in item.helpCaptList" :key="index">
                                                    <j externalClass="es" :src="item.avatar"></j>
                                                </v>
                                            </v>
                                            <v class="n7" v-if="item.helpSellCopyActivity.alreadyHelpSellCount">
                                                {{ item.helpSellCopyActivity.alreadyHelpSellCount }}位团长正在帮卖
                                            </v>
                                        </v>
                                    </v>
                                    <!-- parse <template is="helpSellFooter" :data="{showHelpSellSelfGroup:showHelpSellSelfGroup,index:index,showShareHelpSellBtn:showShareHelpSellBtn,showHelpSellBtn:item.canCopyHelpSell,item:item,activityTypeText:activityTypeText,trackingInfo:trackingInfo,isFromCaptain:isFromCaptain,isHelpSellTab:isHelpSellTab,oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor}"></template> -->
                                    <block name="helpSellFooter">
                                        <v class="pf" :style="'padding-bottom: ' + (isOldRecall ? '24rpx' : '32rpx')">
                                            <v class="pd pe">
                                                <text v-if="item.isPreview">未发布</text>
                                                <block v-else-if="item.isOver">
                                                    <block v-if="item.participateCount">
                                                        <text class="n1">{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
                                                        <v class="fl"></v>
                                                    </block>
                                                    <text>已结束</text>
                                                </block>
                                                <text v-else-if="item.isDelete">已删除</text>
                                                <text v-else-if="item.notStarted">未开始</text>
                                                <text v-else-if="item.participateCount">{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
                                                <block v-else-if="item.followerList && item.followerList.length">正在{{ '帮卖' }}中</block>
                                                <block v-else>一群人正在{{ '帮卖' }}</block>
                                                <block v-if="!item.isOver && item.visitCountStr">
                                                    <v class="fl"></v>
                                                    <text>{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                                </block>
                                            </v>
                                            <v class="pg ph">
                                                <block v-if="item.helpSellCopyActivity && item.helpSellCopyActivity.helpSellActivityNo && !isOldRecall">
                                                    <v
                                                        @tap.native.stop.prevent="bp($event, { activityNo: item.helpSellCopyActivity.helpSellActivityNo })"
                                                        class="pa pc"
                                                        :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo"
                                                        v-if="showHelpSellSelfGroup"
                                                    >
                                                        查看我的团
                                                    </v>
                                                </block>
                                                <!-- parse <template is="helpSellBtn" :data="trackingInfo:trackingInfo,index:index,item:item,feedsScene:isFromCaptain?isHelpSellTab?'help_sell':'all':'',oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor" v-else-if="showHelpSellBtn"></template> -->
                                                <block name="helpSellBtn" v-else-if="item.canCopyHelpSell">
                                                    <v
                                                        @tap.native.stop.prevent="
                                                            navToCreate($event, {
                                                                activityNo: item.activityNo,
                                                                log: trackingInfo.editHelpSell,
                                                                logActivity_no: item.activityNo,
                                                                logKtt_idx: index
                                                            })
                                                        "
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
                                                        @tap.native.stop.prevent="
                                                            handleCreateHelpSell($event, {
                                                                activityNo: item.activityNo,
                                                                activitySrc,
                                                                captainUserNo: item.ownerUserNo,
                                                                helpSellRelationType: item.helpSellCopyActivity.helpSellRelationType,
                                                                log: trackingInfo.directHelpSell,
                                                                logActivity_no: item.activityNo,
                                                                logFeeds_scene: isFromCaptain ? (isHelpSellTab ? 'help_sell' : 'all') : '',
                                                                logKtt_idx: index
                                                            })
                                                        "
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
                                                        <e useNew :log="trackingInfo.directHelpSell">{{ '一键帮卖' }}</e>
                                                    </v>
                                                </block>
                                                <v @tap.native.stop.prevent="handleShare($event, { item })" class="o-" :data-item="item" v-else-if="showShareHelpSellBtn">
                                                    <v class="e1"></v>
                                                    分享
                                                </v>
                                            </v>
                                        </v>
                                        <block v-if="item.helpSellCopyActivity && item.helpSellCopyActivity.helpSellActivityNo && isOldRecall">
                                            <v
                                                @tap.native.stop.prevent="bp($event, { activityNo: item.helpSellCopyActivity.helpSellActivityNo })"
                                                class="nu"
                                                :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo"
                                                v-if="showHelpSellSelfGroup"
                                            >
                                                查看我的团
                                                <v class="nv">享流量加持</v>
                                            </v>
                                        </block>
                                        <v
                                            @tap.native.stop.prevent="handleCreateHelpSell($event, { activityNo: item.activityNo, log: trackingInfo.directHelpSell })"
                                            class="nu"
                                            :data-activity-no="item.activityNo"
                                            :data-log="trackingInfo.directHelpSell"
                                            v-else-if="item.canOneCreateHelpSell && isOldRecall"
                                        >
                                            <v>{{ '一键帮卖' }}</v>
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
                                                        <text :class="item.isDelete ? 'e3' : ''">{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                                    </block>
                                                </block>
                                            </text>
                                            <block v-else-if="item.isOver">
                                                <block v-if="item.participateCount">
                                                    <text>{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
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
                                                        <text :class="item.isDelete ? 'e3' : ''">{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                                    </block>
                                                </block>
                                            </text>
                                            <block v-else-if="item.notStarted">
                                                <!-- parse <template is="visitCount" :data="{visitCountStr:item.visitCountStr,isDelete:item.isDelete}"></template> -->
                                                <block name="visitCount" v-if="false">
                                                    <block v-if="item.visitCountStr">
                                                        <v class="fl" v-if="true"></v>
                                                        <text :class="item.isDelete ? 'e3' : ''">{{ item.activityFeedVo.visitCountStr }}人看过</text>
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
                                                    <text v-if="item.participateCount">{{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团</text>
                                                    <!-- parse <template is="visitCount" :data="{visitCountStr:item.visitCountStr,isDelete:item.isDelete,showSplit:item.participateCount}"></template> -->
                                                    <block name="visitCount" v-if="false">
                                                        <block v-if="item.visitCountStr">
                                                            <v class="fl" v-if="true"></v>
                                                            <text :class="item.isDelete ? 'e3' : ''">{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                                        </block>
                                                    </block>
                                                </block>
                                                <text v-else>
                                                    <block v-if="item.subActivityType == SUB_ACTIVITY_TYPE.LOTTERY">
                                                        <block v-if="item.drawStatus === LOTTERY_STATUS.ING">一群人正在赶来抽奖</block>
                                                        <block v-else-if="item.drawStatus === LOTTERY_STATUS.END">已开奖</block>
                                                        <block v-else>一群人正赶来{{ activityTypeText }}</block>
                                                    </block>
                                                    <block v-else-if="item.participateCount || (item.followerList && item.followerList.length) || isOwner">
                                                        正在{{ '帮卖' }}中
                                                    </block>
                                                    <block v-else>一群人正赶来{{ activityTypeText }}</block>
                                                </text>
                                            </v>
                                        </v>
                                        <v class="o5">
                                            <v
                                                @tap.native.stop.prevent="moreOperate($event, { item })"
                                                class="n2"
                                                :data-item="item"
                                                :style="'margin-right:' + (item.isOver ? '126rpx' : 0)"
                                                v-if="item.isOwner && showMoreOp"
                                            >
                                                <v class="f1"></v>
                                            </v>
                                            <v
                                                @tap.native.stop.prevent="lK($event, { item, log: trackingInfo.feedsShareEle })"
                                                class="n4"
                                                :data-item="item"
                                                :data-log="trackingInfo.feedsShareEle"
                                                v-if="!item.isOver && showShareBtn && !item.customBtnText && (!!item.isShare || item.feedsType === 2) && item.ActivityStatus !== 20"
                                            >
                                                <a src="wx/eb89" vClass="e1"></a>
                                                分享
                                            </v>
                                            <v
                                                @tap.native.stop.prevent="m6($event, { log: '8004836' })"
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
                            </block>
                        </block>
                        <block v-else>
                            <bo
                                :enableSwiper="enableSwiper"
                                :followerList="item.followerList"
                                :isAdmin="item.isAdmin"
                                :isOver="item.isOver"
                                :ownerUserNo="item.ownerUserNo"
                                v-if="!noFollowerList && item.followerList && item.followerList.length"
                            ></bo>
                            <v class="q0" v-if="item.helpSellCopyActivity.status && item.helpSellCopyActivity.alreadyHelpSellCount >= MIN_ALREADY_HELPSELL_COUNT">
                                {{ item.helpSellCopyActivity.alreadyHelpSellCount }}位团长正在帮卖
                                <v class="l-"></v>
                            </v>
                            <v :class="'rf goods-bottom-bar-class ' + (item.notStarted ? 'ri' : '') + ' '">
                                <v class="ei" v-if="item.notStarted">
                                    <block v-if="item.visitCountStr">
                                        <text>{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                        <v class="fl"></v>
                                    </block>
                                    <v class="e4">
                                        距开始
                                        <q notStart @activityStart="m5" :startTime="item.startAt" timeWrapStyle="kd"></q>
                                    </v>
                                </v>
                                <v :class="'ei ' + (!item.canHelpSellOrHasSell && !item.isPreview && !item.isDelete ? 'rg' : '') + ' ' + (item.isOver ? 'rh' : '')" v-else>
                                    <text :class="'n1 ' + (item.isOver ? 'rh' : '')" v-if="item.participateCount">
                                        {{ item.activityFeedVo.activityFeedVo.participateCount }}人跟团
                                    </text>
                                    <block v-if="item.visitCountStr">
                                        <v class="fl" v-if="item.participateCount"></v>
                                        <text :class="item.isOver ? 'rh' : ''">{{ item.activityFeedVo.visitCountStr }}人看过</text>
                                    </block>
                                    <block v-if="item.isPreview || item.isOver || item.isDelete">
                                        <v class="fl" v-if="item.participateCount || item.visitCountStr"></v>
                                        <text class="e2" v-if="item.isPreview">未发布</text>
                                        <text class="e3" v-else-if="item.isOver">已结束</text>
                                        <text class="e3" v-else-if="item.isDelete">已删除</text>
                                    </block>
                                </v>
                                <v class="pg" v-if="item.canCopyHelpSell">
                                    <!-- parse <template is="helpSellBtn" :data="trackingInfo:trackingInfo,item:item,feedsScene:isFromCaptain?isHelpSellTab?'help_sell':'all':'',isFromCaptain:isFromCaptain,isHelpSellTab:isHelpSellTab,oneCreateHelpSellText:oneCreateHelpSellText"></template> -->
                                    <block name="helpSellBtn" v-if="false">
                                        <v
                                            @tap.native.stop.prevent="
                                                navToCreate($event, {
                                                    activityNo: item.activityNo,
                                                    log: trackingInfo.editHelpSell,
                                                    logActivity_no: item.activityNo,
                                                    logKtt_idx: index
                                                })
                                            "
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
                                            @tap.native.stop.prevent="
                                                handleCreateHelpSell($event, {
                                                    activityNo: item.activityNo,
                                                    activitySrc,
                                                    captainUserNo: item.ownerUserNo,
                                                    helpSellRelationType: item.helpSellCopyActivity.helpSellRelationType,
                                                    log: trackingInfo.directHelpSell,
                                                    logActivity_no: item.activityNo,
                                                    logFeeds_scene: isFromCaptain ? (isHelpSellTab ? 'help_sell' : 'all') : '',
                                                    logKtt_idx: index
                                                })
                                            "
                                            class="pa pc"
                                            :data-activity-no="item.activityNo"
                                            :data-activity-src="activitySrc"
                                            :data-captain-user-no="item.ownerUserNo"
                                            :data-help-sell-relation-type="item.helpSellCopyActivity.helpSellRelationType"
                                            :data-log="trackingInfo.directHelpSell"
                                            :data-log-activity_no="item.activityNo"
                                            :data-log-feeds_scene="isFromCaptain ? (isHelpSellTab ? 'help_sell' : 'all') : ''"
                                            :data-log-ktt_idx="index"
                                            :style="'background: ' + btnColor + ';'"
                                            v-if="item.canOneCreateHelpSell && !isOldRecall"
                                        >
                                            <e useNew :log="trackingInfo.directHelpSell">{{ '一键帮卖' }}</e>
                                        </v>
                                    </block>
                                </v>
                                <v class="pg" v-else-if="(isFromCaptain || showHelpSellSelfGroup) && item.helpSellCopyActivity.helpSellActivityNo">
                                    <v @tap.native.stop.prevent="bp" class="pc pa">查看我的团</v>
                                </v>
                                <v class="pg" v-else>
                                    <v
                                        @tap.native.stop.prevent="moreOperate($event, { item })"
                                        class="rj"
                                        :data-item="item"
                                        :style="'margin-right:' + (item.isOver ? '126rpx' : 0)"
                                        v-if="item.isOwner && showMoreOp"
                                    >
                                        <v class="f1"></v>
                                    </v>
                                    <v
                                        @tap.native.stop.prevent="lK($event, { item, log: trackingInfo.feedsShareEle })"
                                        class="b-"
                                        :data-item="item"
                                        :data-log="trackingInfo.feedsShareEle"
                                        v-if="!item.customBtnText && !!item.isShare && !item.isOver"
                                    >
                                        <v class="e1"></v>
                                        分享
                                    </v>
                                    <v :class="'b- __' + item.customClass" v-if="item.customBtnText">{{ item.customBtnText }}</v>
                                    <a src="wx/ba4b" vClass="rk" v-if="item.isOver"></a>
                                </v>
                            </v>
                        </block>
                    </block>
                </v>
            </e>
            <a :src="item.activityMoodImg" vClass="pz" v-if="item.activityMoodImg"></a>
        </v>
        <!-- parse <template is="combination-feeds-list" :data="{item:item,feedIndex:index,log:7905262,enableSimilarRec:enableSimilarRec}"></template> -->
        <block name="combination-feeds-list">
            <v style="overflow: hidden; margin: 16rpx auto" v-if="item.combinationFeedsList && item.combinationFeedsList.length">
                <v class="oy">
                    <v :class="'oz ' + (item.combinationFeedsList[0].minorContent ? '' : 'o0')">
                        <v class="t">{{ item.helpSellTitle || '优质团购 猜你一定想开！' }}</v>
                        <v class="o5">
                            <swiper
                                circular
                                :autoplay="item.combinationFeedsList.length > 4"
                                class="o1"
                                displayMultipleItems="4"
                                duration="1600"
                                easingFunction="easeInOutCubic"
                                :interval="3500"
                                v-if="item.combinationFeedsList.length"
                            >
                                <swiper-item class="o2" v-for="(img, imgIndex) in item.combinationFeedsList" :key="imgIndex">
                                    <e
                                        useNew
                                        @onImpr="bh($event, { index: imgIndex, log: 7905262 })"
                                        @tap.native="bm($event, { index: imgIndex, log: 7905262 })"
                                        :data-index="imgIndex"
                                        :data-log="7905262"
                                        :interval="false"
                                        :mark:logActivity_no="item.activityNo"
                                        :mark:logRequest_id="img.requestId"
                                        observerClass="o4"
                                    >
                                        <v class="e9">
                                            <j>
                                                <a :lazyLoad="index >= 4" mode="aspectFill" resizeWidth="234" :src="img.image" vClass="o8"></a>
                                            </j>
                                            <v class="o7" v-if="img.content">{{ img.content }}</v>
                                        </v>
                                        <v class="o9" v-if="img.minorContent">{{ img.minorContent }}</v>
                                        <v class="o_">
                                            <block v-if="enableSimilarRec">赚</block>
                                            <text class="o6">¥{{ img.title }}</text>
                                        </v>
                                    </e>
                                </swiper-item>
                            </swiper>
                        </v>
                    </v>
                </v>
            </v>
        </block>
        <aa isHelpSell @close="hideAuthPhoneDialog" @success="bn" :showAuthPhoneInfo="showAuthPhoneInfo" v-if="showAuthPhoneDialog"></aa>
        <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import bo from './a/a';
import bp from '../../e/bf/a';
import j from '../../e/b6/b';
import aa from '../f/a';
import bq from '../../e/c6/a';
import br from '../../e/ed/a';
import q from '../../e/eg/b';
import bs from '../../mainAsy/a/bt';
import bt from '../../e/x/c/b';
import bu from '../../e/eb/a';
import a1 from '../../mainAsy/a/d';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    externalClasses: ['external-class', 'goods-list-class', 'goods-item-class', 'goods-bottom-bar-class'],
    b: [
        e.cj,
        (0, e.ck)({
            showFeedsOp: true,
            showSubscribe: true
        })
    ],
    d: {
        SUBSCRIBE_STATUS: e.cl,
        playIcon: (0, e.u)('wx/3138'),
        activityType: e.cm,
        currentHelpSellStatus: e.cn,
        feedsImgDisplayType: e.a0,
        showAllCoupon: false,
        CAN_MULTI_COPY_HS: e.co,
        MARK_OTHER_INFO: e.cp,
        FEEDS_TYPE: e.cq,
        showSubActivityTag: false,
        feedsCardSkinObj: {},
        feedsHpV1G2: false,
        isSelf: false,
        followerAvatarList: [],
        pageShow: true,
        indicatorDots: true,
        vertical: false,
        combinationScrollLeft: 165,
        enableSwiper: true,
        interval: 2000,
        duration: 500,
        ownerIsLiving: false,
        showHelpSellStrList: []
    },
    p: {
        index: [1, 0],
        enableFeedsHpV1G2: [2, false],
        longObserver: [2, false],
        rootTop: [1, 0],
        showMinPriceOnly: [2, false],
        item: [
            3,
            void 0,
            function (i) {
                var t = false;
                var a = this.activityTypeText;
                var { subActivityType: s, prizeDeco: o = {}, layoutInfo: r = [], ownerLiveInfo: n, showCommentsDataStrList: l } = this.item || {};
                if (s === e.S.SIGN_UP) {
                    a = '报名';
                    t = true;
                } else {
                    if (s === e.S.LOTTERY) {
                        (a = '抽奖'), (t = true);
                    } else {
                        if (s === e.S.TEST) {
                            (a = '测评'), (t = true);
                        }
                    }
                }
                var c = 1 === (0, e.k)(n, 'status');
                var h = {
                    feedsCardSkinObj:
                        (Object.values(o)
                            .filter((i) => 'SKIN' === (0, e.k)(i, 'material.type'))
                            .map((e) => e.material) || [])[0] || {},
                    showSubActivityTag: t,
                    activityTypeText: a,
                    isSelf: this.$getCurrentUserNo() === i.ownerUserNo,
                    feedsHpV1G2: r.includes('HP_V1_G2'),
                    ownerIsLiving: c,
                    showCommentsDataStrList: l
                };
                this.s(h);
            }
        ],
        trackingInfo: [3, void 0],
        showTopIcon: [2, false],
        showVipTag: [2, false],
        showMoreOp: [2, false],
        showAuthor: [2, true],
        feedsItemStyle: [0, ''],
        hadPromiseTag: [2, false],
        tab: [0, ''],
        cateId: [0, ''],
        noFollowerList: [2, false],
        noAvatarLink: [2, false],
        isFromCaptain: [2, false],
        isHelpSellTab: [2, false],
        showFeedsOp: [2, false],
        showCollectBtn: [2, false],
        showHelpSellSelfGroup: [2, false],
        showActivityBuyBtn: [2, false],
        showShareBtn: [2, true],
        hasDiscoverTab: [2, false],
        enableSwiper: [2, false],
        enablePosition: [2, false],
        indexFeedsSupportCardAb: [2, false]
    },
    lifetimes: {
        ready() {
            try {
                var { item: i } = this;
                if (i.feedsType === e.cq.COMBINATION) {
                    this.swiperTimes = 0;
                    this.m3();
                }
                this.s({
                    oneCreateHelpSellText: '一键帮卖'
                });
            } catch (i) {
                console.log('CatchClause', i);
                console.log('CatchClause', i);
                this.$errorV2({
                    error: i,
                    name: 'feedsItem_ready_error',
                    data: {
                        list: (0, e.k)(this.$currentPage, 'data.listData')
                    },
                    errorCode: 17727601
                });
            }
        }
    },
    pageLifetimes: {
        show: function () {
            if (this.item.feedsType === e.cq.COMBINATION) {
                this.s({
                    pageShow: true
                });
            }
        },
        hide: function () {
            if (this.item.feedsType === e.cq.COMBINATION) {
                this.s({
                    pageShow: false
                });
            }
            this.m4();
        }
    },
    m: {
        swiperChange() {
            var { swiperTimes: e } = this;
            this.swiperTimes++;
            if ((e + 1) % 2 == 0) {
                this.m3();
            }
        },
        m3() {
            var { item: e } = this;
            if ('customer-subject-discount_combination' === e.combinationSn) {
                this.s({
                    helpSellSwiperList: ['30万+团员参与了满减活动', '70万+团员平均每单立省10元', '40万+团员购买到了折扣商品']
                });
            } else {
                var i = [Math.floor(500 * Math.random() + 500), Math.floor(300 * Math.random() + 200), Math.floor(5 * Math.random() + 1)];
                var t = e.isBTab
                    ? [i[0] + '人在1秒前开团', i[1] + '人在' + i[2] + '秒前上新团购']
                    : [i[0] + '人正在一起逛', i[1] + '人在' + i[2] + '秒前下单', i[1] + '人在' + i[2] + '秒前付款'];
                this.s({
                    helpSellSwiperList: t
                });
            }
        },
        handleClick(i) {
            var { item: t, HELP_SELL_STATUS: a } = this;
            if ((0, e.k)(this.$currentPage, '_needJumpActivity') && i.mark) {
                Object.assign(i.mark, {
                    logpv_log_id: (0, e.k)(this.$currentPage, '$pvLogID'),
                    logis_activity_back: 1
                });
                (0, e.K)({
                    type: 'pv',
                    tags: {
                        cp: (0, e.k)(this.$currentPage, 'pageProperties.page_name') + '_pv_activity_click'
                    }
                });
            }
            this.standardLogClick(i);
            this.t('onClick', t);
            if (t && t.helpSellCopyActivity && t.helpSellCopyActivity.status === a.CAN_COPY && e.cm.DISTRIBUTION === t.activityType) {
                this.refreshNextShow();
            }
        },
        handleImpr(i) {
            if ((0, e.k)(this.$currentPage, '_needJumpActivity') && i.mark) {
                Object.assign(i.mark, {
                    logpv_log_id: (0, e.k)(this.$currentPage, '$pvLogID'),
                    logis_activity_back: 1
                });
                (0, e.K)({
                    type: 'pv',
                    tags: {
                        cp: (0, e.k)(this.$currentPage, 'pageProperties.page_name') + '_pv_activity_impr'
                    }
                });
            }
            this.addCombinationTimeout();
            this.bh(i);
            if (this.enablePosition) {
                var t = uni.createSelectorQuery().in(this);
                t.select('.index-feeds-item').boundingClientRect();
                t.selectViewport().scrollOffset();
                t.exec((e) => {
                    if (e && e[0] && e[1]) {
                        var { top: i, height: t } = e[0];
                        var a = i + e[1].scrollTop + t / 2;
                        this.t('onItemPosition', {
                            beforeHeight: a,
                            index: this.index
                        });
                    }
                });
            }
        },
        handleCardLeave() {
            this.m4();
        },
        addCombinationTimeout() {
            if (this.enableSimilarRec) {
                this.addCombinationTimeout = setTimeout(() => {
                    this.addCombinationFeedsList(2);
                }, 5000);
            }
        },
        m4() {
            if (this.addCombinationTimeout) {
                clearTimeout(this.addCombinationTimeout);
            }
        },
        handleOwnerClick() {
            var i;
            var t;
            var a;
            var s = this.item || {};
            var { trackingInfo: o, noAvatarLink: r, ownerIsLiving: n, hasDiscoverTab: l } = this;
            var c = n;
            if (!r) {
                if (o) {
                    (0, e.y)({
                        page_el_sn: o.feedsOwnerEle,
                        extParams: {
                            is_live: c
                        }
                    });
                }
                if (c) {
                    if (l) {
                        var h = {
                            type: e.cs.live
                        };
                        h.liveInfo = (null == s ? void 0 : s.ownerLiveInfo) || {};
                        var { isAdmin: d, ownerNickName: m, ownerAvatar: p, isSubscribe: v, ownerUserNo: u } = s;
                        h.ownerInfo = {
                            isAdmin: d,
                            ownerNickName: m,
                            ownerAvatar: p,
                            isSubscribe: v,
                            ownerUserNo: u
                        };
                        null === (i = this.$currentPage) || void 0 === i || i.$eventChannel.cancel(317);
                        null === (t = this.$currentPage) || void 0 === t || t.$eventChannel.emitPromise(317, h);
                        (0, e.O)({
                            url: e.L.videoSwiper
                        });
                        if (u) {
                            (0, e.cr)(u);
                        }
                    } else {
                        var w = null === (a = null == s ? void 0 : s.ownerLiveInfo) || void 0 === a ? void 0 : a.roomId;
                        if (w) {
                            (0, e.O)({
                                url: e.L.liveRoom,
                                params: {
                                    roomId: w
                                }
                            });
                        }
                        if (null == s ? void 0 : s.ownerUserNo) {
                            (0, e.cr)(null == s ? void 0 : s.ownerUserNo);
                        }
                    }
                } else {
                    if (s && s.ownerUserNo) {
                        (0, e.O)({
                            url: e.L.captain,
                            params: {
                                user_no: s.ownerUserNo
                            }
                        });
                        (0, e.cr)(s.ownerUserNo);
                    }
                }
            }
        },
        moreOperate(e) {
            var { item: i, index: t } = this;
            this.t('moreOperate', {
                item: i,
                index: t
            });
        },
        onCollect() {
            var { item: e, index: i } = this;
            this.t('onCollect', {
                item: e,
                index: i
            });
        }
    }
});
</script>
<style>
@import '@/d/i/a.css';
</style>
