<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="feedsCardDataRecord" v-if="false">
            <v class="rx">
                <v class="ry" v-if="item.subActivityType !== SUB_ACTIVITY_TYPE.ACG_GOODS">
                    <v class="g5">
                        <text>实际收入</text>
                        <block v-if="viewGroupbalance">
                            <text class="r0">￥</text>
                            <text class="azy">{{ item.actualIncome || '' }}</text>
                        </block>
                        <text class="r1" v-else>*</text>
                    </v>
                    <v class="rz">
                        <text>退款金额</text>
                        <block v-if="viewGroupbalance">
                            <text class="r0">￥</text>
                            <text class="azy">{{ item.totalRefundAmount || '' }}</text>
                        </block>
                        <text class="r1" v-else>*</text>
                    </v>
                    <v class="c2f" v-if="item.alreadyHelpSellCount > 0 || item.alreadyHelpSellCount === 0">
                        <text>帮卖人数</text>
                        <text>{{ item.alreadyHelpSellCount }}</text>
                    </v>
                </v>
                <v class="r2">
                    <v class="r3">
                        <v>
                            <text>{{ item.subActivityType == SUB_ACTIVITY_TYPE.LOTTERY ? '跟团' : activityTypeText }}人数</text>
                            {{ item.participateCount || 0 }}
                        </v>
                        <v>
                            <text>取消{{ item.subActivityType == SUB_ACTIVITY_TYPE.LOTTERY ? '跟团' : activityTypeText }}</text>
                            {{ item.cancelCount || 0 }}
                        </v>
                        <v>
                            <text>查看人数</text>
                            {{ item.pageViewCount || 0 }}
                        </v>
                    </v>
                    <v class="r4" v-if="item.totalGoodsReplenishRemind">提醒补货 {{ item.totalGoodsReplenishRemind }}人次</v>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="combination-feeds-list" v-if="false">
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
                                        @onImpr="bh"
                                        @tap.native="bm"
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
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="prom-tags" v-if="false">
            <v class="ow" v-if="item.showLabelVo.overPriceLabelList.length">
                <v class="ox">
                    <!-- parse <template is="label-base" :data="{label:label,__preClass:'__feeds-card-prom-tags-item'}" v-for="(label,index) in (item.showLabelVo.overPriceLabelList)" :key="index"></template> -->
                    <block name="label-base" v-for="(label, index) in item.showLabelVo.overPriceLabelList" :key="index">
                        <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                        <block v-else-if="label.labelType === 2">
                            <a
                                legalcatchtap
                                @tap.native.stop.prevent="cG"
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
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="price-tags" v-if="false">
            <v class="ot">
                <v class="ou" v-for="(label, index) in item.showLabelVo.afterPriceLabelList" :key="index">
                    <v class="ov" v-if="index !== 0 && label.subLabelType !== 'custom'"></v>

                    <!-- parse <template is="label-base" :data="{label:label,__preClass:'__feeds-card-price-tags-item'}"></template> -->
                    <block name="label-base" v-if="false">
                        <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                        <block v-else-if="label.labelType === 2">
                            <a
                                legalcatchtap
                                @tap.native.stop.prevent="cG"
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
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="title-label" v-if="false">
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
                <v class="op" :style="'height: ' + 32 + 'rpx;top: ' + ((44 || 36) + 1 - (32 || 32)) / 2 + 'rpx'" v-if="item.showLabelVo.beforeTitleLabelList.length">
                    <v class="oq">
                        <!-- parse <template is="label-base" :data="{label:label}" v-for="(label,index) in (item.showLabelVo.beforeTitleLabelList)" :key="index"></template> -->
                        <block name="label-base" v-if="false" v-for="(label, index) in item.showLabelVo.beforeTitleLabelList" :key="index">
                            <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                            <block v-else-if="label.labelType === 2">
                                <a
                                    legalcatchtap
                                    @tap.native.stop.prevent="cG"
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
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="user-label" v-if="false">
            <!-- parse <template is="label-base" :data="{label:label,__preClass:'__base-tag __top-tag',__imgClass:'__top-tag __base-tag-icon'}" v-for="(label,index) in (labels)" :key="index"></template> -->
            <block name="label-base" v-if="false" v-for="(label, index) in item.actCardCaptLabels" :key="index">
                <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                <block v-else-if="label.labelType === 2">
                    <a
                        legalcatchtap
                        @tap.native.stop.prevent="cG"
                        :data-event-data="label.eventData"
                        :data-event-name="label.eventName"
                        :data-log="label.log"
                        :externalStyle="label.style"
                        :src="label.imgUrl"
                        :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                        v-if="label.eventName"
                    ></a>
                    <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')" v-else></a>
                </block>
                <v :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'" :style="(style || '') + label.style" v-else-if="label.labelType === 1">
                    {{ label.text }}
                </v>
            </block>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="label-base" v-if="false">
            <br
                :data="item.showLabelVo.bottomBannerLabelList[0].templateDom"
                :externalClass="'__feeds-card-prom-tags-item'"
                v-if="item.showLabelVo.bottomBannerLabelList[0].labelType === 3"
            />
            <block v-else-if="item.showLabelVo.bottomBannerLabelList[0].labelType === 2">
                <a
                    legalcatchtap
                    @tap.native.stop.prevent="cG"
                    :data-event-data="item.showLabelVo.bottomBannerLabelList[0].eventData"
                    :data-event-name="item.showLabelVo.bottomBannerLabelList[0].eventName"
                    :data-log="item.showLabelVo.bottomBannerLabelList[0].log"
                    :externalStyle="item.showLabelVo.bottomBannerLabelList[0].style"
                    :src="item.showLabelVo.bottomBannerLabelList[0].imgUrl"
                    :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                    v-if="item.showLabelVo.bottomBannerLabelList[0].eventName"
                ></a>
                <a
                    :externalStyle="item.showLabelVo.bottomBannerLabelList[0].style"
                    :src="item.showLabelVo.bottomBannerLabelList[0].imgUrl"
                    :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                    v-else
                ></a>
            </block>
            <v
                :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                :style="(style || '') + item.showLabelVo.bottomBannerLabelList[0].style"
                v-else-if="item.showLabelVo.bottomBannerLabelList[0].labelType === 1"
            >
                {{ item.showLabelVo.bottomBannerLabelList[0].text }}
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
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
                        <v @tap.native.stop.prevent="bp" class="pa pc" :data-activity-no="item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo" v-if="showHelpSellSelfGroup">
                            查看我的团
                        </v>
                    </block>
                    <!-- parse <template is="helpSellBtn" :data="trackingInfo:trackingInfo,index:index,item:item,feedsScene:isFromCaptain?isHelpSellTab?'help_sell':'all':'',oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor" v-else-if="showHelpSellBtn"></template> -->
                    <block name="helpSellBtn" v-else-if="item.activityFeedVo.canCopyHelpSell">
                        <v
                            @tap.native.stop.prevent="navToCreate"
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
                            @tap.native.stop.prevent="handleCreateHelpSell"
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
                    <v @tap.native.stop.prevent="handleShare" class="o-" :data-item="item.activityFeedVo" v-else-if="showShareHelpSellBtn">
                        <v class="e1"></v>
                        分享
                    </v>
                </v>
            </v>
            <block v-if="item.activityFeedVo.helpSellCopyActivity && item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo && isOldRecall">
                <v @tap.native.stop.prevent="bp" class="nu" :data-activity-no="item.activityFeedVo.helpSellCopyActivity.helpSellActivityNo" v-if="showHelpSellSelfGroup">
                    查看我的团
                    <v class="nv">享流量加持</v>
                </v>
            </block>
            <v
                @tap.native.stop.prevent="handleCreateHelpSell"
                class="nu"
                :data-activity-no="item.activityFeedVo.activityNo"
                :data-log="trackingInfo.directHelpSell"
                v-else-if="item.activityFeedVo.canOneCreateHelpSell && isOldRecall"
            >
                <v>{{ '一键帮卖' }}</v>
                <v class="nv">享流量加持</v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="helpSellFooterWithAvatar" v-if="false">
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
                            <v @tap.native.stop.prevent="bp" class="pa pc" :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo" v-if="true">查看我的团</v>
                        </block>
                        <!-- parse <template is="helpSellBtn" :data="trackingInfo:trackingInfo,index:index,item:item,feedsScene:isFromCaptain?isHelpSellTab?'help_sell':'all':'',oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor" v-else-if="showHelpSellBtn"></template> -->
                        <block name="helpSellBtn" v-else-if="item.canCopyHelpSell">
                            <v
                                @tap.native.stop.prevent="navToCreate"
                                class="pa pb"
                                :data-activity-no="item.activityNo"
                                :data-log="tracking.editHelpSell"
                                :data-log-activity_no="item.activityNo"
                                :data-log-ktt_idx="index"
                                v-if="!isOldRecall"
                            >
                                <e useNew :log="tracking.editHelpSell">编辑后帮卖</e>
                            </v>
                            <v
                                @tap.native.stop.prevent="handleCreateHelpSell"
                                class="pa pc"
                                :data-activity-no="item.activityNo"
                                :data-activity-src="activitySrc"
                                :data-captain-user-no="item.ownerUserNo"
                                :data-help-sell-relation-type="item.helpSellCopyActivity.helpSellRelationType"
                                :data-log="tracking.directHelpSell"
                                :data-log-activity_no="item.activityNo"
                                :data-log-feeds_scene="isFromCaptain ? (isHelpSellTab ? 'help_sell' : 'all') : ''"
                                :data-log-ktt_idx="index"
                                :style="'background: ' + (indexFeedsSupportCardAb && item.isSupplySupport ? '#FF6722' : '') + ';'"
                                v-if="item.canOneCreateHelpSell && !isOldRecall"
                            >
                                <e useNew :log="tracking.directHelpSell">{{ '一键帮卖' }}</e>
                            </v>
                        </block>
                        <v @tap.native.stop.prevent="handleShare" class="o-" :data-item="item" v-else-if="showShareHelpSellBtn">
                            <v class="e1"></v>
                            分享
                        </v>
                    </v>
                </v>
                <block v-if="item.helpSellCopyActivity && item.helpSellCopyActivity.helpSellActivityNo && isOldRecall">
                    <v @tap.native.stop.prevent="bp" class="nu" :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo" v-if="true">
                        查看我的团
                        <v class="nv">享流量加持</v>
                    </v>
                </block>
                <v
                    @tap.native.stop.prevent="handleCreateHelpSell"
                    class="nu"
                    :data-activity-no="item.activityNo"
                    :data-log="tracking.directHelpSell"
                    v-else-if="item.canOneCreateHelpSell && isOldRecall"
                >
                    <v>{{ '一键帮卖' }}</v>
                    <v class="nv">享流量加持</v>
                </v>
            </block>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="footerWithAvatarToC" v-if="false">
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
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="visitCount" v-if="false">
            <block v-if="item.visitCountStr">
                <v class="fl" v-if="true"></v>
                <text :class="item.isDelete ? 'e3' : ''">{{ item.visitCountStr }}人看过</text>
            </block>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="helpSellBtn" v-if="false">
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
                :style="'background: ' + btnColor + ';'"
                v-if="item.canOneCreateHelpSell && !isOldRecall"
            >
                <e useNew :log="trackingInfo.directHelpSell">{{ oneCreateHelpSellText }}</e>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="subscribe" v-if="false">
            <v @tap.native.stop.prevent="emptyFunction" class="oa" v-if="true">
                <e :log="!item.isSubscribe ? trackingInfo && trackingInfo.feedsSubscribeEle : ''">
                    <v class="ob">
                        <bp
                            needPendingAfterFollow
                            :activityNo="item.activityNo"
                            @changeSubscribeGuide="changeSubscribeGuide"
                            @onSubscribeChange="handleSubscribeChange"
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
                            @onImpr="bh"
                            :data-log="!lockSubStatus || !item.isSubscribe ? trackingInfo && trackingInfo.feedsSubscribeEle : ''"
                            :data-log-is_subscribe_msg_show="true"
                            style="position: absolute; width: 100%"
                            v-if="locationSubscribeMessage && lockSubStatusInited"
                        ></e>
                    </v>
                </e>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="feedsOp" v-if="false">
            <v @tap.native.stop.prevent="setDataBooleanChange" class="od" data-path="showPopover">
                <bq arrowClass="oe" @close="setDataBooleanChange" data-path="showPopover" popoverClass="of" v-if="showPopover">
                    <v @tap.native.stop.prevent="emptyFunction" class="og">
                        <block v-if="true">
                            <v @tap.native.stop.prevent="cH" class="oh">{{ item.isBookmarked ? '取消收藏' : '收藏' }}</v>
                            <v @tap.native.stop.prevent="cI" class="oh">查看详情</v>
                            <v @tap.native.stop.prevent="handleBlackGroup" class="oh">不看TA的团</v>
                        </block>
                        <v @tap.native.stop.prevent="handleBlackGroup" class="oh" v-else>不看TA的团</v>
                    </v>
                </bq>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="author-info" v-if="false">
            <v class="oi">
                <v class="oj ol">
                    <v class="om">
                        {{ name }}
                        <text v-if="item.remark">({{ item.remark }})</text>
                    </v>
                </v>
                <v class="oj ok">
                    <!-- parse <template is="user-label" :data="{labels:labels}"></template> -->
                    <block name="user-label">
                        <!-- parse <template is="label-base" :data="{label:label,__preClass:'__base-tag __top-tag',__imgClass:'__top-tag __base-tag-icon'}" v-for="(label,index) in (labels)" :key="index"></template> -->
                        <block name="label-base" v-if="false" v-for="(label, index) in item.actCardCaptLabels" :key="index">
                            <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                            <block v-else-if="label.labelType === 2">
                                <a
                                    legalcatchtap
                                    @tap.native.stop.prevent="cG"
                                    :data-event-data="label.eventData"
                                    :data-event-name="label.eventName"
                                    :data-log="label.log"
                                    :externalStyle="label.style"
                                    :src="label.imgUrl"
                                    :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                                    v-if="label.eventName"
                                ></a>
                                <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')" v-else></a>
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
        </block>
    </view>
</template>

<style>
@import '@/d/i/a.css';
</style>
