<template>
    <view>
        <v class="tr container-class" :mark:trackingExtParams="item.trackingExtParams">
            <e
                useNew
                @onImpr="bh($event, { log: tracking.ACTIVITY_CARD, logActivity_no: item.activityNo, logKtt_idx: index })"
                :data-log="tracking.ACTIVITY_CARD"
                :data-log-activity_no="item.activityNo"
                :data-log-ktt_idx="index"
                :mark:logRequest_id="item.requestId"
            >
                <v
                    @tap.native="handleNavToActivity($event, { item, log: tracking.ACTIVITY_CARD, logActivity_no: item.activityNo, logKtt_idx: index })"
                    class="ef"
                    :data-item="item"
                    :data-log="tracking.ACTIVITY_CARD"
                    :data-log-activity_no="item.activityNo"
                    :data-log-ktt_idx="index"
                >
                    <!-- parse <template is="title-label" :data="{item:item,line:2,fontSize:32,lineHeight:44,titleBottomBg:'#fff',showTimeSpan:true}"></template> -->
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
                    <v class="q1">
                        <v class="q2">
                            <v class="q3"></v>
                            <v class="d4">服务承诺</v>
                        </v>
                        <v class="h9"></v>
                        <v class="q4">
                            <text>{{ item.guaranteeStr }}</text>
                        </v>
                    </v>
                    <!-- parse <template is="prom-tags" :data="{item:item}"></template> -->
                    <block name="prom-tags" v-if="false">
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
                    <v class="adb">
                        <v class="ep">
                            ¥
                            <text class="a0g">{{ item.goodsPriceYuan }}</text>
                        </v>
                        <!-- parse <template is="price-tags" :data="{item:item}"></template> -->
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
                    <v class="a0h" v-if="item.goodsPicList.length">
                        <v class="a0i" v-for="(picItem, picIndex) in item.goodsPicList" :key="picIndex">
                            <a mode="aspectFill" :src="picItem.picUrl" vClass="aco"></a>

                            <a :src="ICON_PLAY" vClass="ea" v-if="picItem.type === FEEDS_IMG_DISPLAY_TYPE.VIDEO_COVER_NO_ICON && picItem.picUrl"></a>
                        </v>
                    </v>
                </v>
            </e>
            <v style="padding: 0 24rpx">
                <!-- parse <template is="helpSellFooterWithAvatar" :data="{item:item,index:index,showHelpSellSelfGroup:true,activityTypeText:activityTypeText,trackingInfo:tracking,oneCreateHelpSellText:oneCreateHelpSellText,activitySrc:activitySrc}"></template> -->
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
                                    <v
                                        @tap.native.stop.prevent="bp($event, { activityNo: item.helpSellCopyActivity.helpSellActivityNo })"
                                        class="pa pc"
                                        :data-activity-no="item.helpSellCopyActivity.helpSellActivityNo"
                                        v-if="true"
                                    >
                                        查看我的团
                                    </v>
                                </block>
                                <!-- parse <template is="helpSellBtn" :data="trackingInfo:trackingInfo,index:index,item:item,feedsScene:isFromCaptain?isHelpSellTab?'help_sell':'all':'',oneCreateHelpSellText:oneCreateHelpSellText,isOldRecall:isOldRecall,btnColor:btnColor" v-else-if="showHelpSellBtn"></template> -->
                                <block name="helpSellBtn" v-else-if="item.canCopyHelpSell">
                                    <v
                                        @tap.native.stop.prevent="
                                            navToCreate($event, { activityNo: item.activityNo, log: tracking.editHelpSell, logActivity_no: item.activityNo, logKtt_idx: index })
                                        "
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
                                        @tap.native.stop.prevent="
                                            handleCreateHelpSell($event, {
                                                activityNo: item.activityNo,
                                                activitySrc,
                                                captainUserNo: item.ownerUserNo,
                                                helpSellRelationType: item.helpSellCopyActivity.helpSellRelationType,
                                                log: tracking.directHelpSell,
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
                                v-if="true"
                            >
                                查看我的团
                                <v class="nv">享流量加持</v>
                            </v>
                        </block>
                        <v
                            @tap.native.stop.prevent="handleCreateHelpSell($event, { activityNo: item.activityNo, log: tracking.directHelpSell })"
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
            </v>
        </v>
        <aa isHelpSell @close="hideAuthPhoneDialog" @success="bn" :showAuthPhoneInfo="showAuthPhoneInfo" v-if="showAuthPhoneDialog"></aa>
        <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
    </view>
</template>

<script>
import aa from '../../d/f/a';
import e from '../../e/b1/b';
import j from '../../e/b6/b';
import a1 from '../../mainAsy/a/d';
import a from '../../e/bv/e';
var i = require('../../c');
(0, i.p)({
    externalClasses: ['container-class'],
    b: [(0, i.ck)()],
    p: {
        activitySrc: [0, ''],
        item: [3, {}],
        index: [1, 0],
        bUserNo: [0, ''],
        tracking: [3]
    },
    d: {
        ICON_PLAY: (0, i.u)('wx/3138'),
        FEEDS_IMG_DISPLAY_TYPE: i.a0,
        MIN_ALREADY_HELP_SELL_COUNT: 5
    },
    pageLifetimes: {},
    lifetimes: {},
    m: {
        handleNavToActivity(e) {
            var { activityNo: t, displayType: a, requestId: s } = this.item;
            this.standardLogClick(e);
            (0, i.bK)(t, {
                displayType: a,
                activityParams: {
                    _x_request_id: s
                }
            });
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
    flex-grow: 1;
    flex-shrink: 0;
    justify-content: flex-end !important;
}
.pf .ph,
.pi {
    align-items: center;
    display: flex;
}
.pi {
    justify-content: space-between;
    margin-top: 24rpx;
}
.pi .n6 {
    align-items: center;
    background-image: linear-gradient(90deg, hsla(0, 0%, 91%, 0.6), hsla(0, 0%, 95%, 0) 110%);
    border-radius: 10rpx;
    display: flex;
    font-size: 22rpx;
    font-weight: 700;
    padding: 10rpx 4rpx;
    width: 100%;
}
.pi .n6 .n7 {
    color: var(--theme-color-green, #07c160);
    font-size: 22rpx;
    padding-left: 8rpx;
}
.pi .n8 {
    align-items: center;
    display: flex;
    height: 44rpx;
}
.pi .n_ {
    border-radius: 8rpx;
    margin-left: -20rpx;
}
.pi .n_:first-child {
    margin-left: 0;
}
.pi .es {
    border: 2rpx solid #fff;
    border-radius: 8rpx;
    height: 44rpx;
    width: 44rpx;
}
.on {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    position: relative;
    width: 100%;
}
.on .oo {
    bottom: 0;
    height: 2px;
    left: 0;
    position: absolute;
    right: 0;
}
.on .op {
    display: inline-block;
    position: relative;
    vertical-align: top;
}
.on .op .oq {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: center;
}
.on .or {
    align-items: center;
    background: linear-gradient(90deg, hsla(0, 0%, 100%, 0), #fff 38rpx);
    bottom: 0;
    color: #9c9c9c;
    display: inline-flex;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    font-weight: 400;
    padding-left: 52rpx;
    position: absolute;
    right: 0;
}
.on .or .os {
    flex-shrink: 0;
    height: 28rpx;
    width: 28rpx;
}
.on .or .fl {
    background: rgba(0, 0, 0, 0.08);
    flex-shrink: 0;
    height: 24rpx;
    margin: 0 15rpx;
    width: 2rpx;
}
.ot {
    flex: 1;
    flex-wrap: wrap;
    height: 32rpx;
    margin-top: 2rpx;
    overflow: hidden;
}
.ot,
.ot .ou {
    align-items: flex-start;
    display: flex;
}
.ot .ou {
    flex-shrink: 0;
    margin-bottom: 8rpx;
}
.ot .__feeds-card-price-tags-item {
    font-family: PingFangSC-Medium;
    font-size: 28rpx;
    font-weight: 500;
    margin-right: 0;
    padding-right: 8rpx;
}
.ot .__feeds-card-price-tags-item:not(:first-child) {
    padding-left: 8rpx;
}
.ot .ov {
    background-color: rgba(0, 0, 0, 0.16);
    height: 24rpx;
    transform: translateY(4rpx);
    width: 1px;
}
.ow {
    margin-bottom: -8rpx;
    margin-top: 18rpx;
}
.ow .ox {
    display: flex;
    flex-wrap: wrap;
    max-height: 76rpx;
    overflow: hidden;
}
.ow .ox .__feeds-card-prom-tags-item,
.ow .ox .ns {
    margin-bottom: 8rpx;
}
.__feeds-card-prom-tags-item {
    border: 1px solid rgba(255, 103, 34, 0.5);
    color: #ff6722;
}
image {
    display: block;
    height: 100%;
    width: 100%;
}
.tr {
    background-color: #fff;
    background-position: top;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 16rpx;
    margin: 16rpx auto 0;
    width: 702rpx;
}
.tr .ef {
    padding: 24rpx 24rpx 0;
}
.tr .ef .q1 {
    margin: 16rpx 0;
}
.tr .ef .q1,
.tr .ef .q1 .q2 {
    align-items: center;
    display: flex;
}
.tr .ef .q1 .q2 {
    color: #07c160;
    font-size: 24rpx;
    line-height: 24rpx;
}
.tr .ef .q1 .q2 .q3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9c4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.tr .ef .q1 .h9 {
    background: #000;
    height: 18rpx;
    margin: 0 18rpx;
    opacity: 0.12;
    width: 2rpx;
}
.tr .ef .q1 .q4 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
}
.tr .ef .adb {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 20rpx;
    margin-top: 12rpx;
}
.tr .ef .adb .ep {
    color: #ff6722;
    flex-shrink: 0;
    font-family: ktt-number;
    font-size: 28rpx;
    line-height: 1;
    margin-right: 8rpx;
}
.tr .ef .adb .ep .a0g {
    font-size: 44rpx;
    margin-left: 4rpx;
}
.tr .ef .a0h {
    align-items: center;
    display: flex;
    width: 100%;
}
.tr .ef .a0h .a0i {
    height: 210rpx;
    width: 210rpx;
}
.tr .ef .a0h .a0i:not(:first-child) {
    margin-left: 12rpx;
}
.tr .ef .a0h .a0i {
    border-radius: 8rpx;
    overflow: hidden;
    position: relative;
}
.tr .ef .a0h .a0i::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.tr .ef .a0h .a0i .aco {
    display: block;
    height: 100%;
    width: 100%;
}
.tr .ef .a0h .a0i .ea {
    height: 64rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 64rpx;
}
@import '@/d/i/a.css';
</style>
