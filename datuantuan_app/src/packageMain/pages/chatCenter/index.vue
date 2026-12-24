<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="mobilizable" v-if="false">
            <oy
                @buttontap="KW($event, { convId: conversation.convId, conversationType: 'collectConversations', productIndex: idx })"
                @hide="gS($event, { convId: conversation.convId, conversationType: 'collectConversations', productIndex: idx })"
                @show="gR($event, { convId: conversation.convId, conversationType: 'collectConversations', productIndex: idx })"
                :buttons="isB ? tools.slideButtonsB(conversation) : tools.slideButtonsC()"
                :convId="conversation.convId"
                :data-conv-id="conversation.convId"
                :data-conversation-type="'collectConversations'"
                :data-product-index="idx"
                :disable="manualTransferring"
                :duration="200"
                :restore="manualTransferring"
                :show="conversation.show"
            >
                <v
                    @tap.native="parseEventDynamicCode($event, manualTransferring && 'collectConversations' !== 'collectConversations' ? 'gY' : '')"
                    :class="'e4p ' + (manualTransferring ? 'e4q' : '')"
                    :data-conv-id="conversation.convId"
                    :data-conversation-type="'collectConversations'"
                    :data-product-index="idx"
                    :style="manualTransferring && 'collectConversations' === 'collectConversations' ? 'background-color: #f5f5f5;' : ''"
                >
                    <v
                        :class="
                            'vr ' +
                            (imgUtil.includes(transferChatSelected, conversation.convUid) ? 'lz' : '') +
                            ' ' +
                            (manualTransferring && 'collectConversations' === 'collectConversations' ? 'c3t' : '')
                        "
                        :data-conversation="conversation"
                        v-if="manualTransferring"
                    ></v>
                    <ox
                        @onClickChat="parseEventDynamicCode($event, manualTransferring ? '' : 'K_')"
                        :conversation="conversation"
                        customChatDetail="e4r"
                        :idx="idx"
                        :noDisturbUserList="isB ? noDisturbUserNoListB : noDisturbUserNoListC"
                        :role="currentRoleType"
                        :style="manualTransferring ? 'flex:1;' : ''"
                        :userTags="userTagsMap[conversation.convUid]"
                    ></ox>
                </v>
            </oy>
        </block>
        <r style="display: contents">
            <el hideHome usePlace>
                <v class="l4">
                    消息
                    <v @tap.native="Lm" class="ar_" v-if="currentRoleType !== 'isB'"></v>
                </v>
            </el>
            <cs :publicNumber="ACTION_PROP.CHAT_CENTER" :userNo="userInfo.userNo"></cs>
            <v class="b51" :style="'top: ' + navBarHeight + 'px'">
                <he
                    @cancel="closeRolesEditorSheet"
                    @chooseChange="onTabChange"
                    @closeSystemTips="closeSystemTips"
                    :currentRoleType="currentRoleType"
                    :hasHotCake="hasHotCake"
                    :isSelf="isSelf"
                    :msgboxChatInfo="msgboxChatInfo"
                    :options="roleOptions"
                    :showChatSettingTips="showChatSettingTips"
                    :showSystemTip="freqShowStore.systemMsgTips.show"
                ></he>
            </v>
            <v class="e4t" v-if="currentRoleType !== 'isS'">
                <v @tap.native="Lf" class="byr" v-if="currentRoleType === 'isB'">
                    <v class="e4u">
                        <v class="epk"></v>
                        <v class="v4">{{ transferMode === TRANSFER_MODE.HANDLE ? '' : '搜索' }}快团团昵称/微信昵称/聊天记录</v>
                    </v>
                </v>
                <cq
                    backStyle="background:rgba(0, 0, 0, 0.03)!important"
                    @onSearch="handleSearch"
                    :externalClass="(currentRoleType === 'isB' ? 'search-wrap-optons' : 'byr') + ' '"
                    placeholder="搜索快团团昵称/微信昵称"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchValue"
                    v-else-if="currentRoleType === 'isC'"
                ></cq>
                <v @tap.native="gZ" class="cy0" v-if="currentRoleType === 'isB' && transferMode === TRANSFER_MODE.HANDLE">
                    <g externalClass="e4v" :src="imgUtil.getCDNImgURL('wx/d941')"></g>
                    <v class="b9g" v-if="freqShowStore.showChatTransferTips.show">批量转移会话</v>
                </v>
                <v @tap.native="goToSetting" class="cy0" v-if="currentRoleType === 'isB'">
                    <g externalClass="e4w" :src="imgUtil.getCDNImgURL('wx/6dc7')"></g>
                    <v
                        class="e4x"
                        v-if="
                            (freqShowStore.showChatSettingTips.show && transferMode === TRANSFER_MODE.HANDLE) ||
                            (transferMode === TRANSFER_MODE.AUTO && freqShowStore.showChatTransferTips.show)
                        "
                    >
                        客服设置和客服数据都在这里
                    </v>
                </v>
            </v>
            <v class="e4-" v-if="currentRoleType === 'isC'">
                <v @tap.native="K_($event, { conversation })" class="e5a" :data-conversation="conversation" v-for="(conversation, idx) in cSystemConv" :key="idx">
                    <v class="e9">
                        <j externalClass="h">
                            <g lazyLoad externalStyle="width:100%;height:100%;" :src="conversation.convInfo.avatar"></g>
                        </j>
                        <b4 dot externalClass="e5b" v-if="tools.noDisturbUser(conversation.convUid, cNoDisturbInnerNoticeList) && conversation.convInfo.unreadCount > 0"></b4>
                        <b4
                            :content="conversation.convInfo.unreadCount > 99 ? '99+' : conversation.convInfo.unreadCount || 1"
                            externalClass="nl"
                            v-else-if="conversation.convInfo.unreadCount > 0"
                        ></b4>
                    </v>

                    <v class="g4">{{ conversation.convInfo.name }}</v>
                </v>
            </v>
            <block v-if="currentRoleType === 'isB'">
                <v class="e4y">
                    <v @tap.native="gU($event, { selected: 'all' })" :class="'e4z ' + (selectedChatStatus == 'all' ? 'h7' : '')" data-selected="all">全部会话</v>
                    <v @tap.native="gU($event, { selected: 'unread' })" :class="'e40 ' + (selectedChatStatus == 'unread' ? 'h7' : '')" data-selected="unread">未读会话</v>
                </v>
                <v class="eyn" v-if="showSubscribeBar && !alwayRejectSubscribeMessage">
                    <v class="eyo">担心不在线漏回消息？点击订阅消息定时通知</v>
                    <v class="eyp">
                        <e useNew :log="tracking.SUBSCRIBE_GUIDE_BAR">
                            <v @tap.native="triggerSubscribe" class="bj_">订阅</v>
                        </e>
                        <g @tap.native="Lj" externalClass="bq" src="https://promotion.pddpic.com/promo/ktt/wx/e041.png.slim.png"></g>
                    </v>
                </v>
            </block>
            <s
                @loadMore="parseEventDynamicCode($event, searchValue ? 'loadMoreGroup' : 'Ld')"
                :hasMore="searchValue ? hasMoreLeaderGroup : isB && selectedChatStatus === 'unread' ? unreadHasMore : hasMore"
                :isLoading="isLoadingLeaderGroup"
                noMoreText=""
                :rootMargin="200"
                :styles="
                    manualTransferring &&
                    !(
                        (currentRoleType === 'isS' && systemConv && systemConv.length === 0) ||
                        (currentRoleType !== 'isS' && noConversations) ||
                        (!hasUnreadList && selectedChatStatus === 'unread' && currentRoleType == 'isB')
                    )
                        ? 'padding-bottom:208rpx;padding-bottom:calc(208rpx + constant(safe-area-inset-bottom));padding-bottom:calc(208rpx + env(safe-area-inset-bottom));'
                        : ''
                "
            >
                <block v-if="currentRoleType === 'isS'">
                    <v class="system-list-item" style="position: relative" v-for="(conversation, idx) in systemConv" :key="idx">
                        <e :log="tracking.VIRTUAL_GROUP" style="position: absolute; width: 100%" v-if="conversation.accountId === 'ktt_group_chat'"></e>

                        <ox @onClickChat="K_" :conversation="conversation" :idx="idx" :noDisturbUserList="noDisturbInnerNoticeList"></ox>
                    </v>
                </block>
                <v class="ahz" v-else>
                    <block v-if="currentRoleType === 'isB'">
                        <v
                            class="e4s"
                            v-if="
                                conversation.isCollected &&
                                (selectedChatStatus === 'all' || conversation.isUnreadListItem) &&
                                tools.showCurrentRoleConv(currentRoleType, conversation.convUserType)
                            "
                            v-for="(conversation, idx) in conversations"
                            :key="idx"
                        >
                            <!-- parse <template is="mobilizable" :data="{conversation:conversation,slideButtons:slideButtons,idx:idx,currentRoleType:currentRoleType,conversations:conversations,searchValue:searchValue,isB:isB,noDisturbUserNoListB:noDisturbUserNoListB,noDisturbUserNoListC:noDisturbUserNoListC,dataConversationType:'collectConversations',manualTransferring:manualTransferring,transferChatSelected:transferChatSelected,selectedChatStatus:selectedChatStatus,userTagsMap:userTagsMap}"></template> -->
                            <block name="mobilizable">
                                <oy
                                    @buttontap="KW($event, { convId: conversation.convId, conversationType: 'collectConversations', productIndex: idx })"
                                    @hide="gS($event, { convId: conversation.convId, conversationType: 'collectConversations', productIndex: idx })"
                                    @show="gR($event, { convId: conversation.convId, conversationType: 'collectConversations', productIndex: idx })"
                                    :buttons="isB ? tools.slideButtonsB(conversation) : tools.slideButtonsC()"
                                    :convId="conversation.convId"
                                    :data-conv-id="conversation.convId"
                                    :data-conversation-type="'collectConversations'"
                                    :data-product-index="idx"
                                    :disable="manualTransferring"
                                    :duration="200"
                                    :restore="manualTransferring"
                                    :show="conversation.show"
                                >
                                    <v
                                        @tap.native="parseEventDynamicCode($event, manualTransferring && 'collectConversations' !== 'collectConversations' ? 'gY' : '')"
                                        :class="'e4p ' + (manualTransferring ? 'e4q' : '')"
                                        :data-conv-id="conversation.convId"
                                        :data-conversation-type="'collectConversations'"
                                        :data-product-index="idx"
                                        :style="manualTransferring && 'collectConversations' === 'collectConversations' ? 'background-color: #f5f5f5;' : ''"
                                    >
                                        <v
                                            :class="
                                                'vr ' +
                                                (imgUtil.includes(transferChatSelected, conversation.convUid) ? 'lz' : '') +
                                                ' ' +
                                                (manualTransferring && 'collectConversations' === 'collectConversations' ? 'c3t' : '')
                                            "
                                            :data-conversation="conversation"
                                            v-if="manualTransferring"
                                        ></v>
                                        <ox
                                            @onClickChat="parseEventDynamicCode($event, manualTransferring ? '' : 'K_')"
                                            :conversation="conversation"
                                            customChatDetail="e4r"
                                            :idx="idx"
                                            :noDisturbUserList="isB ? noDisturbUserNoListB : noDisturbUserNoListC"
                                            :role="currentRoleType"
                                            :style="manualTransferring ? 'flex:1;' : ''"
                                            :userTags="userTagsMap[conversation.convUid]"
                                        ></ox>
                                    </v>
                                </oy>
                            </block>
                        </v>
                    </block>
                    <v v-if="currentRoleType === 'isC'">
                        <v @tap.native="forwardOfficialCustomer" class="system-list-item" style="position: relative">
                            <v class="e5c">
                                <g externalClass="e5d" src="https://promotion.pddpic.com/promo/ktt/wx/21cf.png.slim.png"></g>
                                <v class="j" :style="' border-bottom: ' + (conversations.length ? '2rpx solid rgba(0, 0, 0, 0.04)' : 'none')">官方客服</v>
                            </v>
                        </v>
                    </v>
                    <v
                        class="e4s"
                        v-if="
                            tools.calcListShowStatus(conversation, selectedChatStatus, isB) &&
                            tools.showCurrentRoleConv(currentRoleType, conversation.convUserType || conversation.message.convUserType)
                        "
                        v-for="(conversation, idx) in conversations"
                        :key="idx"
                    >
                        <!-- parse <template is="mobilizable" :data="{slideButtons:slideButtons,conversation:conversation,conversations:conversations,idx:idx,currentRoleType:currentRoleType,searchValue:searchValue,isB:isB,noDisturbUserNoListB:noDisturbUserNoListB,noDisturbUserNoListC:noDisturbUserNoListC,dataConversationType:'conversations',manualTransferring:manualTransferring,transferChatSelected:transferChatSelected,selectedChatStatus:selectedChatStatus,userTagsMap:userTagsMap}"></template> -->
                        <block name="mobilizable" v-if="false">
                            <oy
                                @buttontap="KW($event, { convId: conversation.convId, conversationType: 'collectConversations', productIndex: idx })"
                                @hide="gS($event, { convId: conversation.convId, conversationType: 'collectConversations', productIndex: idx })"
                                @show="gR($event, { convId: conversation.convId, conversationType: 'collectConversations', productIndex: idx })"
                                :buttons="isB ? tools.slideButtonsB(conversation) : tools.slideButtonsC()"
                                :convId="conversation.convId"
                                :data-conv-id="conversation.convId"
                                :data-conversation-type="'collectConversations'"
                                :data-product-index="idx"
                                :disable="manualTransferring"
                                :duration="200"
                                :restore="manualTransferring"
                                :show="conversation.show"
                            >
                                <v
                                    @tap.native="parseEventDynamicCode($event, manualTransferring && 'collectConversations' !== 'collectConversations' ? 'gY' : '')"
                                    :class="'e4p ' + (manualTransferring ? 'e4q' : '')"
                                    :data-conv-id="conversation.convId"
                                    :data-conversation-type="'collectConversations'"
                                    :data-product-index="idx"
                                    :style="manualTransferring && 'collectConversations' === 'collectConversations' ? 'background-color: #f5f5f5;' : ''"
                                >
                                    <v
                                        :class="
                                            'vr ' +
                                            (imgUtil.includes(transferChatSelected, conversation.convUid) ? 'lz' : '') +
                                            ' ' +
                                            (manualTransferring && 'collectConversations' === 'collectConversations' ? 'c3t' : '')
                                        "
                                        :data-conversation="conversation"
                                        v-if="manualTransferring"
                                    ></v>
                                    <ox
                                        @onClickChat="parseEventDynamicCode($event, manualTransferring ? '' : 'K_')"
                                        :conversation="conversation"
                                        customChatDetail="e4r"
                                        :idx="idx"
                                        :noDisturbUserList="isB ? noDisturbUserNoListB : noDisturbUserNoListC"
                                        :role="currentRoleType"
                                        :style="manualTransferring ? 'flex:1;' : ''"
                                        :userTags="userTagsMap[conversation.convUid]"
                                    ></ox>
                                </v>
                            </oy>
                        </block>
                    </v>
                </v>
            </s>
            <v
                class="tt"
                :style="manualTransferring ? 'margin-bottom:' + tabBarHeight + 'px' : ''"
                v-if="
                    (currentRoleType === 'isS' && systemConv && systemConv.length === 0) ||
                    (currentRoleType !== 'isS' && noConversations) ||
                    (!hasUnreadList && selectedChatStatus === 'unread' && currentRoleType == 'isB')
                "
            >
                <bw hintText="暂无消息" type="message" v-if="initLoadFinish"></bw>
            </v>
            <v class="e41" v-if="loadingStatus"></v>
            <oz @cancel="gZ" @confirm="showTransferChatPanel" :show="manualTransferring" :transferChatSelected="transferChatSelected" :transferSize="transferSize"></oz>
            <v @tap.native="scrollToTop" class="c16" v-if="showScrollToTop"></v>
            <v class="e45" v-if="currentRoleType == 'isC' && msgboxChatInfo.hasMemberConversation && hotFeedsListData.length && !isLoadingLeaderGroup">
                <e useNew log="9483694">
                    <v class="e46"></v>
                </e>
                <v class="e47" id="activity-container">
                    <s @loadMore="bs" :hasMore="hotFeedsHasMore" :loading="hotFeedsLoading" noMoreText="没有更多了" :rootMargin="200">
                        <h0
                            enableFeedsHpV1G2
                            showHelpSellSelfGroup
                            @onClick="navToGroupByEvent($event, { listName: 'hotFeedsListData' })"
                            @onShare="bt($event, { listName: 'hotFeedsListData' })"
                            @updateFeedsItemEvent="ci($event, { listName: 'hotFeedsListData' })"
                            data-list-name="hotFeedsListData"
                            :externalClass="index === 0 ? 'e48' : ''"
                            :index="index"
                            :item="item"
                            :trackingInfo="hotTrackingInfo"
                            v-for="(item, index) in hotFeedsListData"
                            :key="index"
                        ></h0>
                    </s>
                </v>
            </v>
            <v class="e49" v-if="currentRoleType == 'isB' && msgboxChatInfo.hasLeaderConversation && hotFeedsListBData.length && !isLoadingLeaderGroup">
                <v class="e4_"></v>
                <v class="e47" id="activity-container">
                    <s @loadMore="gO" :hasMore="hotFeedsBHasMore" :loading="hotFeedsBLoading" noMoreText="没有更多了" :rootMargin="200">
                        <h0
                            enableFeedsHpV1G2
                            showHelpSellSelfGroup
                            @onClick="navToGroupByEvent($event, { listName: 'hotFeedsListBData' })"
                            @onShare="bt($event, { listName: 'hotFeedsListBData' })"
                            @updateFeedsItemEvent="ci($event, { listName: 'hotFeedsListBData' })"
                            data-list-name="hotFeedsListBData"
                            :externalClass="index === 0 ? 'e48' : ''"
                            :index="index"
                            :item="item"
                            recChainSrc="200012"
                            :trackingInfo="hotTrackingInfo"
                            v-for="(item, index) in hotFeedsListBData"
                            :key="index"
                        ></h0>
                    </s>
                </v>
            </v>
            <t></t>
            <eu canShowShortLink externalLink newVersion @close="bu" :shareParams="hotShareParams" :show="hotShowShare" :type="hotShareParams.shareScene"></eu>
            <o0
                @closePanel="showTransferChatPanel"
                @transferChatSuccess="transferChatSuccess"
                :hadSelectConvIdList="hadSelectConvIdList"
                :show="showTransferChatPanel"
                :userList="transferChatSelected"
            ></o0>
            <an id="_wxModal"></an>
            <!-- parse <include src="../../../e/db/a.wxml"></include> -->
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
            <d8
                @changeSubscribeGuide="tf($event, { tagId: 'subscribeGuide' })"
                @onSubscribeChange="updateLockSubStatus($event, { tagId: 'subscribeGuide' })"
                @subscribeInfo="handleSubscribeInfo($event, { tagId: 'subscribeGuide' })"
                @updateLockSubStatus="updateLockSubStatus($event, { tagId: 'subscribeGuide' })"
                :guideSrc="imgUtil.getCDNImgURL('wx/af4b')"
                id="subscribeGuide"
                scene="chat_center_no_reply"
                templateName="chatCenter"
                :triggerSubscribe="triggerSubscribe"
                :unAuthGuideSrc="imgUtil.getCDNImgURL('wx/1148.gif')"
                unAuthGuideTitle=""
            ></d8>
            <o1 @close="closeRepeatSubscribe" @repeatSubscribe="triggerSubscribe" :subscribeTimes="subscribeTimes" :totalTimes="totalSubscribeTimes" v-if="repeatSubcribeShow"></o1>
        </r>
    </view>
</template>

<script>
import el from '../../../e/b5/c';
import ox from './c/a';
import oy from './f/a';
import he from './a/a';
import oz from './h/a';
import bw from '../../../e/b4/f/c';
import __wtu_imp_s from '../../../e/b4/h/b';
import cq from '../../../e/dq/a';
import cs from '../../../mainAsy/a/ci';
import o0 from '../../../mainAsy/a/bz';
import an from '../../../e/ep/b';
import c2 from '../../../e/db/c';
import o1 from '../../../mainAsy/a/cw';
import __wtu_imp_e from '../../../e/b1/b';
import h0 from '../../../d/j/c';
import __wtu_imp_t from '../../../e/b4/a/a';
import eu from '../../../e/dv/d';
import d8 from '../../../mainAsy/a/cj';
import b4 from '../../../e/p/a';
import j from '../../../e/b6/b';
import __wtu_imp_g from '../../../e/bz/d';
import __wtu_imp_r from '../../../e/c2/a';
import __wtu_imp_a from '../../../e/bv/e';
e = require('../../../@babel/runtime/a');
t = require('../../../@babel/runtime/y');
s = require('../../../@babel/runtime/w');
var i = require('../../../c');
require('../../../n/bh/a');
var a = {
    msgQueue: [],
    getNowTime: function () {
        return Date.now();
    },
    getZeroTime: function (e, t, s) {
        if (void 0 === e) {
            e = 0;
        }
        if (void 0 === t) {
            t = 0;
        }
        if (void 0 === s) {
            s = 0;
        }
        var a = (0, i.cX)(new Date(this.getNowTime()));
        return (0, i.dA)(a.year, a.month, a.date, e, t, s);
    },
    formateDate(e, t) {
        var s = this.getZeroTime() / 1000;
        var a = s - 86400;
        var n = s - 172800;
        var o = s - 604800;
        if (e) {
            if (e > s) {
                return this.getFormateDate(1000 * e, 'hh:mm');
            }
            if (e > a) {
                return '昨天';
            }
            if (e > n) {
                return '前天';
            }
            if (e > o) {
                var r = (0, i.cX)(new Date(1000 * e)).day;
                return '星期' + '天一二三四五六'.charAt(r);
            }
            return this.getFormateDate(1000 * e, t);
        }
        return '';
    },
    getFormateDate: function (e, t) {
        e || (e = this.getNowTime());
        var s = (0, i.cX)(new Date(e));
        var a = s.year.toString();
        var n = ('0' + (s.month + 1)).slice(-2);
        var o = ('0' + s.date).slice(-2);
        var r = ('0' + s.hours).slice(-2);
        var c = ('0' + s.minutes).slice(-2);
        var d = ('0' + s.seconds).slice(-2);
        return t
            ? t
                  .replace(/(Y+)/g, function (e) {
                      var t = e.length;
                      return t ? a.slice(-t) : '';
                  })
                  .replace(/(M+)/g, function (e) {
                      var t = e.length;
                      return t ? n.slice(-t) : '';
                  })
                  .replace(/(D+)/g, function (e) {
                      var t = e.length;
                      return t ? o.slice(-t) : '';
                  })
                  .replace(/(h+)/g, function (e) {
                      var t = e.length;
                      return t ? r.slice(-t) : '';
                  })
                  .replace(/(m+)/g, function (e) {
                      var t = e.length;
                      return t ? c.slice(-t) : '';
                  })
                  .replace(/(s+)/g, function (e) {
                      var t = e.length;
                      return t ? d.slice(-t) : '';
                  })
            : [a, n, o].join('/') + ' ' + r + ':' + c;
    }
};
var n = {
    isFetching: false,
    pageNumber: void 0,
    handleSearch: (0, i.bX)(
        function (e) {
            var { value: t } = (0, i.g)(e);
            if (t) {
                this.pageNumber = 1;
                this.setData({
                    searchValue: t,
                    conversations: [],
                    isLoadingLeaderGroup: false,
                    hasMoreLeaderGroup: true
                });
                this.loadMoreGroup();
            } else {
                var { isB: s } = this;
                this.pageNumber = 1;
                this.setData({
                    conversations: [],
                    hasMoreLeaderGroup: true,
                    isLoadingLeaderGroup: false,
                    searchValue: ''
                });
                var a = s ? 'isB' : 'isC';
                this._handleTabChange(a);
            }
        },
        1000,
        {
            trailing: true
        }
    ),
    loadMoreGroup: (0, i._)(function () {
        var that = this;
        var { isB: t, searchValue: a, isLoadingLeaderGroup: n, hasMoreLeaderGroup: o } = that;
        var r = {
            url: '/api/ktt_gateway/business/follow/common_search',
            $s: true,
            $c: true,
            $e: true,
            data: {
                pageNumber: that.pageNumber,
                pageSize: 10,
                keyword: a,
                searchType: 2
            }
        };
        var c = s(
            s({}, i.i1),
            {},
            {
                noNeedProxy: true,
                data: {
                    pageNumber: that.pageNumber,
                    pageSize: 10,
                    keyword: a
                }
            }
        );
        return (0, i.o)(
            function () {
                if (!n && o) {
                    that.setData({
                        isLoadingLeaderGroup: true
                    });
                    return (0, i.f)(that.$baseRequest(t ? r : c), function (s) {
                        var a = t ? (0, i.k)(s, 'result.followers') : s.result;
                        var n = that.formatGroupList(a);
                        that.pageNumber++;
                        that.setData({
                            isLoadingLeaderGroup: false,
                            hasMoreLeaderGroup: 10 === a.length,
                            conversations: 1 === that.pageNumber ? n : that.conversations.concat(n),
                            noConversations: 1 === that.pageNumber && !n.length
                        });
                    });
                }
            },
            function () {
                that.setData({
                    isLoadingLeaderGroup: false
                });
            }
        );
    }),
    formatGroupList: function (e, t) {
        if (void 0 === e) {
            e = [];
        }
        return e.map((e) => ({
            convUid: e.userNo,
            message: {
                convUserType: 'isB' === t ? i.i2 : i.i3
            },
            convInfo: {
                name: e.nickName || e.nickname,
                avatar: e.avatar,
                unreadCount: 0
            }
        }));
    }
};
var { isFetching: o, pageNumber: r } = n;
var c = t(n, ['isFetching', 'pageNumber']);
var d = (0, i.b$)({
    d: {
        isLoadingLeaderGroup: false,
        hasMoreLeaderGroup: true,
        searchValue: ''
    },
    m: c,
    initProperties: {
        isFetching: false,
        pageNumber: void 0
    }
});
var h = {
    HANDLE: 1,
    AUTO: 2
};
var { windowHeight: u, screenHeight: l } = (0, i.b4)();
var g = {
    TRANSFER_MODE: h,
    transferMode: h.HANDLE,
    showTransferChatPanel: false,
    transferChatSelected: [],
    transferSize: 50,
    hadSelectConvIdList: [],
    selectedChatStatus: 'all',
    fetchSign: '',
    pageNum: 1,
    unreadHasMore: false,
    tabBarHeight: l - u
};
var v = {
    gR(t) {
        var { productIndex: s } = (0, i.g)(t);
        var a = this.conversations[s] || {};
        a.show = true;
        this.setData(e({}, 'conversations[' + s + ']', a));
    },
    gS(t) {
        var { productIndex: s } = (0, i.g)(t);
        var a = this.conversations[s] || {};
        a.show = false;
        this.setData(e({}, 'conversations[' + s + ']', a));
    },
    gT() {
        var e = this.conversations;
        e.forEach((e) => {
            e.show = false;
        });
        this.setData({
            conversations: e
        });
    },
    gU(e) {
        var { selected: t } = (0, i.g)(e);
        this.setData({
            selectedChatStatus: t
        });
        this.gT();
        if (this.manualTransferring) {
            this.gZ();
        }
        if ('unread' === t) {
            this.gV();
        }
        (0, i.i4)();
    },
    gV() {
        this.setData({
            unreadHasMore: false,
            pageNum: 1,
            fetchSign: '',
            hasUnreadList: false,
            initLoadFinish: false
        });
        if (this.conversationsMap) {
            Object.values(this.conversationsMap).forEach((e) => {
                e.isUnreadListItem = false;
            });
        }
        this.fetchUnReadMsg(true);
    },
    fetchUnReadMsg: (0, i.bM)(
        (0, i._)(function (e) {
            if (void 0 === e) {
                e = false;
            }
            var that = this;
            return (0, i.o)(
                function () {
                    var { pageNum: a, fetchSign: n, unreadHasMore: o } = that;
                    if (e || o) {
                        return (0, i.f)(
                            that.$baseRequest(
                                s(
                                    s({}, i.i5),
                                    {},
                                    {
                                        data: {
                                            pageNum: a,
                                            fetchSign: n,
                                            pageSize: 20
                                        }
                                    }
                                )
                            ),
                            function (s) {
                                var n = (0, i.k)(s, 'result.fetchSign');
                                var o = (0, i.k)(s, 'result.hasMore');
                                var r = (0, i.k)(s, 'result.convList') || [];
                                if (r.length && e) {
                                    that.setData({
                                        hasUnreadList: true
                                    });
                                }
                                that.setData({
                                    fetchSign: n,
                                    pageNum: a + 1,
                                    unreadHasMore: o,
                                    initLoadFinish: true
                                });
                                that.handleNewConversation(r, {
                                    isUnreadListItem: true
                                });
                            }
                        );
                    }
                },
                function () {
                    that.setData({
                        unreadHasMore: false,
                        pageNum: 1,
                        fetchSign: '',
                        initLoadFinish: true
                    });
                }
            );
        })
    ),
    gW: function () {
        var that = this;
        return (0, i.f)(
            (0, i.o)(function () {
                return (0, i.f)(that.$baseRequest(s({}, i.i6)), function (t) {
                    if (t.success) {
                        var { transferMode: i } = t.result;
                        var a = {};
                        i === h.AUTO
                            ? ((a = {
                                  manualTransferring: false,
                                  transferChatSelected: []
                              }),
                              (that.transferChatSelectedMap = {}),
                              (that.autoTransfer = true))
                            : (that.autoTransfer = false);
                        that.setData(
                            s(
                                {
                                    transferMode: i
                                },
                                a
                            )
                        );
                        return t.result;
                    }
                });
            }, i.q)
        );
    },
    gX() {
        i.J.cancel(256);
        i.J.listen(256, (e) => {
            var { hadSelectConvIdList: t } = e;
            t.forEach((e) => {
                delete this.conversationsMap[e];
                if (this.imsdk) {
                    this.imsdk.deleteConvId(e);
                }
            });
            var s = this.conversationsMap ? Object.values(this.conversationsMap) : [];
            (0, i.i7)(this.$bigCommanderUserNo);
            this.setData({
                conversations: s,
                noConversations: 0 === s.length
            });
        });
    },
    gY(e) {
        var { productIndex: t } = (0, i.g)(e);
        var s = this.conversations[t];
        if (Object.hasOwnProperty.call(this.transferChatSelectedMap, s.convUid)) {
            delete this.transferChatSelectedMap[s.convUid];
        } else {
            var { transferChatSelected: a, transferSize: n } = this;
            if (a.length + 1 > n) {
                return this.$showToast({
                    title: '超过可选人数上限',
                    icon: 'none'
                });
            }
            this.transferChatSelectedMap[s.convUid] = s;
        }
        this.setData({
            transferChatSelected: Object.keys(this.transferChatSelectedMap),
            hadSelectConvIdList: Object.values(this.transferChatSelectedMap).map((e) => e.convId)
        });
    },
    showTransferChatPanel() {
        this.setData({
            showTransferChatPanel: !this.showTransferChatPanel
        });
    },
    gZ() {
        var e = {
            manualTransferring: !this.manualTransferring
        };
        if (false === this.manualTransferring) {
            e.transferChatSelected = [];
            this.transferChatSelectedMap = {};
        }
        this.setData(e);
        this.hideFrequencyShow('showChatTransferTips');
    },
    transferChatSuccess(e) {
        var { hadSelectConvIdList: t } = (0, i.g)(e);
        i.J.trigger(256, {
            hadSelectConvIdList: t
        });
        this.gZ();
    },
    g0() {
        if (this.autoTransfer) {
            this.$baseRequest(s({}, i.i8));
        }
    },
    perConversationTransfer(e) {
        return this.$baseRequest(
            s(
                s({}, i.i9),
                {},
                {
                    data: {
                        conv_id: e
                    }
                }
            )
        ).catch(i.e);
    }
};
var m = (0, i.b$)({
    d: s({}, g),
    m: s({}, v)
});
var f = (0, i.b$)({
    d: {
        showScrollToTop: false
    },
    m: s(
        {},
        {
            g1: (0, i.bV)(function (e) {
                this.setData({
                    showScrollToTop: e >= 1800
                });
            }, 100),
            scrollToTop() {
                uni.pageScrollTo({
                    scrollTop: 0
                });
            }
        }
    )
});
var p = 'test' === i.aC.env ? [i.fA.MESSAGE_UNREAD_REMINDER[0]] : [i.fA.MESSAGE_UNREAD_REMINDER[1]];
var b = (0, i.b$)({
    d: {
        hotFeedsListData: [],
        hotFeedsHasMore: false,
        hotFeedsLoading: false,
        hotShowShare: false,
        hotShareParams: {},
        hotTrackingInfo: {
            feedsItemEle: 9483695,
            feedsShareEle: 9482374,
            feedsOwnerEle: 9483696
        },
        hotFeedsListBData: [],
        hotFeedsBHasMore: false,
        hotFeedsBLoading: false
    },
    initProperties: {
        listId: '',
        requestId: '',
        pageNumber: 1,
        pageSize: 20
    },
    m: {
        formatList(e) {
            var { list: t } = e;
            return (t || []).map((e) =>
                s(
                    {
                        displayImageList: e.displayImageList,
                        title: e.title
                    },
                    (0, i.fX)(e)
                )
            );
        },
        gM() {
            this.pageNumber = 1;
            this.listId = '';
            this.requestId = '';
            this.bs();
            this.gO();
        },
        reloadOrderList() {
            this.pageNumber = 1;
            this.listId = '';
            this.requestId = '';
            this.bs();
        },
        gN() {
            this.pageNumber = 1;
            this.listId = '';
            this.requestId = '';
            this.gO();
        },
        bs() {
            var { hotFeedsLoading: e } = this;
            e ||
                (this.s({
                    hotFeedsLoading: true
                }),
                this.$baseRequest({
                    url: '/api/ktt_gateway/activity/feeds/activity_common',
                    $c: true,
                    $s: true,
                    $e: true,
                    data: {
                        page_number: this.pageNumber,
                        page_size: this.pageSize,
                        list_id: this.listId,
                        previous_request_id: this.requestId,
                        query_help_sell: false
                    }
                })
                    .then((e) => {
                        if (e && e.result) {
                            var { hasMore: t, listId: s, requestId: i } = e.result;
                            this.listId = s;
                            this.requestId = i;
                            var a = this.formatList(e.result);
                            var n = {
                                hotFeedsHasMore: t,
                                hotFeedsLoading: false
                            };
                            1 === this.pageNumber ? (n.hotFeedsListData = a) : (n.hotFeedsListData = this.hotFeedsListData.concat(a));
                            if (t) {
                                this.pageNumber++;
                            }
                            this.s(n);
                        }
                    })
                    .catch((e) => {
                        this.s({
                            hotFeedsHasMore: false,
                            hotFeedsLoading: false
                        });
                        this.$showToast({
                            title: e.errMsg
                        });
                    }));
        },
        gO() {
            var { hotFeedsBLoading: e } = this;
            e ||
                (this.s({
                    hotFeedsBLoading: true
                }),
                this.$baseRequest({
                    url: '/api/ktt_gateway/activity/feeds/activity_common',
                    $c: true,
                    $s: true,
                    $e: true,
                    data: {
                        page_number: this.pageNumber,
                        page_size: this.pageSize,
                        list_id: this.listId,
                        previous_request_id: this.requestId,
                        query_help_sell: true
                    }
                })
                    .then((e) => {
                        if (e && e.result) {
                            var { hasMore: t, listId: s, requestId: i } = e.result;
                            this.listId = s;
                            this.requestId = i;
                            var a = this.formatList(e.result);
                            var n = {
                                hotFeedsBHasMore: t,
                                hotFeedsBLoading: false
                            };
                            1 === this.pageNumber ? (n.hotFeedsListBData = a) : (n.hotFeedsListBData = this.hotFeedsListBData.concat(a));
                            if (t) {
                                this.pageNumber++;
                            }
                            this.s(n);
                        }
                    })
                    .catch((e) => {
                        this.s({
                            hotFeedsBHasMore: false,
                            hotFeedsBLoading: false
                        });
                        this.$showToast({
                            title: e.errMsg
                        });
                    }));
        },
        bt(e) {
            var { activityNo: t } = (0, i.g)(e);
            this.s({
                hotShowShare: true,
                hotShareParams: {
                    shareScene: 9,
                    collectionActivityNo: t || '',
                    path: i.L.activity,
                    params: {
                        collection_activity_no: t || ''
                    }
                }
            });
        },
        bu() {
            this.s({
                hotShowShare: false,
                hotShareParams: {}
            });
        }
    }
});
var app = getApp();
var { navBarHeight: y } = (0, i.H)();
var L = Object.values(i.h_);
var __wtu_S = {
    VIRTUAL_GROUP: 7949744,
    SUBSCRIBE_GUIDE_BAR: 8054121
};
var I = ['ktt_order_verification', 'ktt_logistics_inform_c', 'ktt_discount_inform_c', 'ktt_system_inform_c'];
(0, i.f_)({
    MAIN_TAB: true,
    pageProperties: i.ia,
    globalProxySync: true,
    initProperties: {
        initRoleType: 'isS',
        maxTryLoginTimes: 4,
        currentLoginTime: 0,
        hadInitChat: false,
        transferChatSelectedMap: {},
        reSignInIng: false,
        conversationsMap: void 0,
        autoTransfer: void 0,
        imsdk: void 0,
        subscribeGuideComp: null,
        cancelHostIdUpdate: void 0
    },
    behaviors: [
        (0, i.bI)({
            mapState: {
                userInfo: i.bL,
                msgboxChatInfo: i.hZ
            },
            options: {
                updateOrigin: false
            }
        }),
        d,
        i.cj,
        m,
        f,
        i.ib,
        i.eg,
        i.eb,
        i.ic,
        i.dF,
        b
    ],
    data: {
        $bigCommanderUserNo: '',
        ACTION_PROP: i.bJ,
        isB: '',
        WARNING_HEIGHT: i.id,
        GROUP_COMMANDER: i.i3,
        GROUP_MEMBER: i.i2,
        conversations: [],
        systemConv: [],
        hasHotCake: false,
        isSelf: true,
        tracking: S,
        navBarHeight: y,
        noConversations: false,
        collectionConvLength: 0,
        unreadCollectionConvLength: 0,
        currentRoleType: 'isS',
        roleOptions: i.ie,
        collectConversations: [],
        showHotCake: true,
        offset: 0,
        hasMore: false,
        freqShowStore: {
            systemMsgTips: {
                show: false,
                showCount: 5,
                frequency: 2
            },
            showChatSettingTips: {
                show: false,
                priority: 1
            },
            showChatTransferTips: {
                show: false,
                priority: 2
            }
        },
        $gray: {
            addOfficialEntrance: 0
        },
        officialChatMsg: {},
        initLoadFinish: false,
        noDisturbUserNoListB: [],
        noDisturbUserNoListC: [],
        noDisturbInnerNoticeList: [],
        hasNoDisturbLoadedB: false,
        hasNoDisturbLoadedC: false,
        manualTransferring: false,
        triggerSubscribe: false,
        showSubscribeBar: false,
        subscribeTimes: 0,
        totalSubscribeTimes: 20,
        alwayRejectSubscribeMessage: false,
        showSupplyGroupSubscribeDialog: false,
        cSystemConv: [],
        cNoDisturbInnerNoticeListL: []
    },
    methods: {
        onShow: (0, i._)(function () {
            var e;
            var that = this;
            that.$hasShow ||
                that.checkShowProfileDialog({
                    profileScene: 'chatCenterOnShow'
                });
            that.searchValue || (that.loadSystemConversation(), that.getSystemConversationListByType());
            if (that.$bigCommanderUserNo) {
                (0, i.i7)(that.$bigCommanderUserNo);
            }
            null === (e = that.updateStoreRedPoint) || void 0 === e || e.call(that);
            if (that.$hasShow) {
                that.s({
                    hasNoDisturbLoadedB: false,
                    hasNoDisturbLoadedC: false
                });
                that.K0('onShow');
                that.checkSettingBackCaptainSubscribe();
            }
            return (0, i.d)(
                function () {
                    if ('isB' === that.currentRoleType) {
                        return (0, i.f)(that.gW(), function () {
                            i.J.trigger(269, that.g0.bind(that));
                            i.J.trigger(270);
                        });
                    }
                },
                function () {
                    that.aI({
                        maxShowNum: 1
                    });
                    return (0, i.f)(that.aJ(), function () {
                        return (0, i.f)(that.checkFrequencyShow('systemMsgTips'), function () {
                            if ((0, i.k)(that.freqShowStore, 'systemMsgTips.show')) {
                                setTimeout(() => {
                                    if (that.hideFrequencyShow) {
                                        that.hideFrequencyShow('systemMsgTips');
                                    }
                                }, 5000);
                            }
                            !that.$getCurrentProxyUserNo() || that.isB || that.reSignInIng || 'isC' !== that.currentRoleType || that._handleTabChange('isB');
                            that.gX();
                        });
                    });
                }
            );
        }),
        onLoad() {
            this.Lh();
        },
        onSignIn: (0, i._)(function () {
            var that = this;
            that.reSignInIng = true;
            return (0, i.f)(that.getInitRoles(), function () {
                that.gM();
                if ('isS' !== that.currentRoleType) {
                    return (0, i.d)(
                        function () {
                            if ('isB' === that.currentRoleType) {
                                return (0, i.a8)(that.gW());
                            }
                        },
                        function () {
                            that.preInitChat();
                            that.initChat();
                            that.reSignInIng = false;
                            (0, i.K)({
                                type: 'chat_enter_chat_center',
                                tags: {
                                    ChatEnterChatCenter: true
                                }
                            });
                            i.J.cancel(162);
                            i.J.listen(162, (t) => {
                                if (that.imsdk && !that.searchValue) {
                                    var s = (0, i.k)(t, 'needUpdateMsg.message') || {};
                                    that.K8({
                                        message: s,
                                        isFromDetail: true
                                    });
                                }
                            });
                            that.$infoByBatch({
                                name: 'chatcenterincoming',
                                data: {}
                            });
                            that.onSystemMsg();
                            that.K0('onSignIn');
                            that.Ll();
                        }
                    );
                }
            });
        }),
        onSign() {},
        onHide() {
            this.Lg();
        },
        onUnload() {
            this.Lg();
            i.J.cancel(162);
            i.J.cancel(188);
            i.J.cancel(278);
            i.J.cancel(256);
            if (this.imsdk && this.imsdk.socket && this.imsdk.close) {
                this.imsdk.close(true);
            }
            app.globalData.imsdk = null;
            this.$infoByBatch({
                name: 'chatcenterleaving',
                data: {}
            });
        },
        KW: (0, i._)(function (e) {
            var that = this;
            var { index: s, convId: a, productIndex: n } = (0, i.g)(e);
            var { isB: o } = that;
            return (0, i.D)(function () {
                if (!o && 0 === s) {
                    return (0, i.f)(
                        that.$showModal({
                            title: '确定删除消息吗？',
                            content: '删除后将无法恢复哦'
                        }),
                        function (e) {
                            if (e.confirm) {
                                that.KY(a, n);
                            }
                        }
                    );
                }
                0 === s ? that.K5(e) : that.KX(e);
            });
        }),
        getConverId(e) {
            return this.$baseRequest(
                s(
                    s({}, i.ig),
                    {},
                    {
                        data: {
                            user_type: i.i3,
                            user_no: e,
                            activity_user_no: this.$bigCommanderUserNo
                        }
                    }
                )
            );
        },
        KX: (0, i._)(function (t) {
            var a;
            var that = this;
            var { productIndex: o } = (0, i.g)(t);
            var { convId: r } = (0, i.g)(t);
            var c = that.conversations[o] || {};
            c.show = false;
            return (0, i.o)(function () {
                return (0, i.d)(
                    function () {
                        if (!r) {
                            return (0, i.f)(that.getConverId(c.convUid), function (e) {
                                r = (0, i.k)(e, 'result.convId') || '';
                                a = true;
                            });
                        }
                    },
                    function () {
                        return (0, i.f)(
                            that.$baseRequest(
                                s(
                                    s({}, i.iq),
                                    {},
                                    {
                                        header: {},
                                        data: {
                                            conv_id: r,
                                            mark_type: c.isCollected ? 20 : 10
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                if (t.success) {
                                    c.isCollected
                                        ? (that.s({
                                              collectionConvLength: --that.collectionConvLength
                                          }),
                                          (0, i.k)(c, 'convInfo.unreadCount') &&
                                              that.s({
                                                  unreadCollectionConvLength: --that.unreadCollectionConvLength
                                              }))
                                        : (that.s({
                                              collectionConvLength: ++that.collectionConvLength
                                          }),
                                          (0, i.k)(c, 'convInfo.unreadCount') &&
                                              that.s({
                                                  unreadCollectionConvLength: ++that.unreadCollectionConvLength
                                              }));
                                    if (a) {
                                        var { conversations: s } = that;
                                        if (that.conversationsMap) {
                                            delete that.conversationsMap[c.convUid];
                                        }
                                        return void that.s({
                                            conversations: s.filter((e, t) => t !== +o)
                                        });
                                    }
                                    c.isCollected = !c.isCollected;
                                    that.s(e({}, 'conversations[' + o + ']', c));
                                }
                            }
                        );
                    }
                );
            }, i.q);
        }),
        KY: (0, i._)(function (e, t) {
            var a;
            var that = this;
            var { conversations: o } = that;
            var r = o[t] || {};
            var c = (0, i.k)(r, 'message.msgId');
            return (0, i.G)(
                (0, i.o)(function () {
                    return (0, i.f)(
                        that.$baseRequest(
                            s(
                                s({}, i.ir),
                                {},
                                {
                                    header: {},
                                    data: {
                                        conv_id: e,
                                        msg_id: c
                                    }
                                }
                            )
                        ),
                        function (e) {
                            if (e.success) {
                                (0, i.h)({
                                    title: '删除成功',
                                    icon: 'none'
                                });
                                var t = (0, i.k)(r, 'convInfo.unreadCount');
                                (0, i.c5)(r, 'convInfo.unreadCount', 0);
                                r.deleted = true;
                                that.KZ();
                                if (t > 0) {
                                    (0, i.i7)(that.$bigCommanderUserNo);
                                    null === (a = that.updateStoreRedPoint) || void 0 === a || a.call(that);
                                }
                            } else {
                                (0, i.h)({
                                    title: '删除失败，请重试',
                                    icon: 'none'
                                });
                            }
                        }
                    );
                }, i.q)
            );
        }),
        KZ() {
            var e = (this.conversationsMap ? Object.values(this.conversationsMap) : []).filter((e) => !e.deleted);
            e.sort((e, t) => t.message.ts - e.message.ts);
            this.s({
                conversations: e
            });
        },
        K0: (0, i._)(function (t) {
            var that = this;
            var { userInfo: a, currentRoleType: n } = that;
            var o = 'isB' === n;
            var r = o ? '/api/ktt_chat/switch/bis/batch_query/switch/managed_uid' : '/api/ktt_chat/switch/batch_query/switch/managed_uid';
            return (0, i.o)(function () {
                if (!o || that.$bigCommanderUserNo) {
                    return (0, i.f)(
                        that.$baseRequest({
                            url: r,
                            convertToCamel: true,
                            convertRequestToSnake: true,
                            data: {
                                managerUid: o ? decodeURIComponent(that.$bigCommanderUserNo) : a.userNo,
                                switchType: i.is.NO_DISTURB,
                                isOpened: true
                            }
                        }),
                        function (t) {
                            var i = o ? 'noDisturbUserNoListB' : 'noDisturbUserNoListC';
                            var a = o ? 'hasNoDisturbLoadedB' : 'hasNoDisturbLoadedC';
                            that.s(e(e({}, '' + i, t.result.userNoList), '' + a, true));
                        }
                    );
                }
                that.$infoByBatch({
                    name: 'switch/managed_uid 找不到userNo',
                    data: {
                        userInfo: a,
                        source: t
                    }
                });
            }, i.q);
        }),
        preInitChat() {
            this.$showLoading({
                title: '正在加载...'
            });
            this.K2();
        },
        onPageScroll(e) {
            this.g1(e.scrollTop);
        },
        K1: (0, i.bX)(function () {
            var that = this;
            this.currentLoginTime = this.currentLoginTime + 1;
            var t = this.currentLoginTime;
            (0, i.ih)({
                success: (0, i._)(function (s) {
                    var a = s.access_token;
                    var n = s.uid;
                    if (t === that.currentLoginTime) {
                        if (that.imsdk.socket) {
                            that.imsdk.socket.updateInfo({
                                uid: String(n),
                                accesstoken: a
                            });
                        }
                        return (0, i.f)(that.getInitRoles(), function () {
                            that.preInitChat();
                            that.initChat({
                                uid: n,
                                accesstoken: a
                            });
                        });
                    }
                })
            });
        }, 2500),
        initChat(e) {
            if (void 0 === e) {
                e = {};
            }
            var that = this;
            var { userInfo: a = {}, isB: n, selectedChatStatus: o } = this;
            var { access_token: r = '', uid: c = '', userNo: d = '' } = a;
            var h = 'test' === i.aC.env ? 'development' : 'production';
            if (n) {
                this.K3();
                if ('unread' === o) {
                    this.gV();
                }
            }
            var u = s(
                s({}, i.ii),
                {},
                {
                    mode: h,
                    projectName: i.ij,
                    userType: n ? i.i3 : i.i2,
                    uid: e.uid || c,
                    userNo: d,
                    accessToken: e.accesstoken || r,
                    onmsg: (e) => {
                        this.$infoByBatch({
                            name: 'onmsg',
                            data: {
                                message: e
                            }
                        });
                        var t = (0, i.k)(e, 'to.host_id');
                        if (!t || t === this.$bigCommanderUserNo || !n) {
                            (0, i.K)({
                                type: 'chat_receive_msg_status',
                                tags: {
                                    ChatReceiveMsgStatus: true,
                                    OnMsgChatTemplateName: (0, i.k)(e, 'template_name')
                                }
                            });
                            var s = false;
                            if (L.includes(e.type)) {
                                s = true;
                            }
                            this.K8({
                                message: e,
                                isFromAutoTrans: true,
                                isFromDetail: false,
                                needAddUnread: s
                            });
                        }
                    },
                    onsystem: (e) => {
                        i.J.trigger(163, {
                            type: 'onsystem',
                            systenMsg: e
                        });
                    },
                    onerror: (e) => {
                        (0, i.K)({
                            type: 'chat_receive_msg_status',
                            tags: {
                                ChatReceiveMsgStatus: false
                            }
                        });
                        i.J.trigger(163, {
                            type: 'onerror',
                            e: e
                        });
                        if ([40001, 1001].includes(e.errorCode || e.error_code)) {
                            this.$infoByBatch({
                                name: 'chatCenterRelogin',
                                data: {
                                    error: e.errorCode || e.error_code
                                }
                            });
                            if (this.currentLoginTime < this.maxTryLoginTimes) {
                                this.K1();
                            }
                        }
                        this.$infoByBatch({
                            name: 'onerror',
                            data: {
                                error: e
                            }
                        });
                    },
                    onlogin: () => {
                        this.g0();
                    },
                    onclose: () => {
                        this.$infoByBatch({
                            name: 'onclose',
                            data: {}
                        });
                    },
                    onconversations: (0, i._)(function (e, s) {
                        var a;
                        var { hasMore: n, offset: o, type: r } = s;
                        that.$infoByBatch({
                            name: 'onconversations'
                        });
                        that.$hideLoading();
                        return (0, i.D)(function () {
                            if (Array.isArray(e)) {
                                return (0, i.d)(
                                    function () {
                                        if (e.filter((e) => (0, i.k)(e, 'convInfo.unreadCount') > 0).length) {
                                            return (0, i.a8)(null === (a = that.updateStoreRedPoint) || void 0 === a ? void 0 : a.call(that));
                                        }
                                    },
                                    function () {
                                        if (r === i.ix) {
                                            that.K9();
                                        }
                                        that.handleNewConversation(e);
                                        var s = {
                                            hasMore: n,
                                            offset: o + 1
                                        };
                                        if (0 === o) {
                                            s.initLoadFinish = true;
                                        }
                                        that.s(s);
                                        i.J.trigger(163, {
                                            type: 'onconversations',
                                            conversations: e
                                        });
                                    }
                                );
                            }
                        });
                    })
                }
            );
            if (this.imsdk && this.imsdk.socket) {
                u.titanInstance = this.imsdk.socket;
            }
            if (n) {
                if (!this.$bigCommanderUserNo) {
                    this.$infoByBatch({
                        name: '我是团长缺少hostid: no hostId',
                        data: {
                            message: '' + this.$query
                        }
                    });
                    return void this.$hideLoading();
                }
                u.hostId = this.$bigCommanderUserNo;
            }
            try {
                if (this.imsdk && this.imsdk.socket) {
                    this.imsdk.removeTitanListener();
                }
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
            this.imsdk = new i.ik(u);
            app.globalData.imsdk = this.imsdk;
        },
        handleNewConversation(e, t) {
            if (void 0 === e) {
                e = [];
            }
            var { isCollected: s, isUnreadListItem: a } = void 0 === t ? {} : t;
            this.conversationsMap = this.conversationsMap || {};
            var n = [];
            e.forEach((e) => {
                if (13 !== e.convUserType) {
                    var t = (0, i.k)(e, 'message.to.host_id');
                    if (t && t !== this.$bigCommanderUserNo && this.isB) {
                        return;
                    }
                    e.message = e.message || {};
                    var o = this.conversationsMap[e.convId] || this.conversationsMap[e.convUid];
                    if (s) {
                        e.isCollected = true;
                    }
                    if (a) {
                        e.isUnreadListItem = true;
                        if (o) {
                            o.isUnreadListItem = true;
                        }
                    }
                    if (!o || s) {
                        if (Object.prototype.hasOwnProperty.call(e, 'currentReceivedCs')) {
                            var { nickname: r } = e.currentReceivedCs;
                            e.message = {
                                content: '该会话正在由客服【' + (r.length > 4 ? r.substr(0, 4) + '...' : r) + '】接待',
                                type: 0
                            };
                        }
                        e.message = this.Lc(e.message);
                        this.conversationsMap[e.convId || e.convUid] = e;
                    } else {
                        o === this.conversationsMap[e.convUid] && o.isCollected
                            ? ((e.isCollected = true), (e.message = this.Lc(e.message)), (this.conversationsMap[e.convId] = e), delete this.conversationsMap[e.convUid])
                            : (this.conversationsMap[e.convId] = o);
                    }
                    n.push(e.convUid);
                }
            });
            var o = (this.conversationsMap ? Object.values(this.conversationsMap) : []).filter((e) => !e.deleted);
            o.sort((e, t) => t.message.ts - e.message.ts);
            this.s({
                conversations: o,
                noConversations: o && 0 === o.length
            });
            this.g2(n);
        },
        scrollToBottom() {
            this.s({
                scrollTop: 999999999
            });
        },
        K2() {
            var { currentRoleType: e } = this;
            if ('isB' !== e) {
                this.s({
                    manualTransferring: false
                });
            }
            this.conversationsMap = {};
            this.s({
                conversations: [],
                collectionConvLength: 0,
                unreadCollectionConvLength: 0
            });
            if (this.imsdk && this.imsdk.socket) {
                this.imsdk.removeTitanListener();
            }
        },
        closeSystemTips() {
            this.s({
                hasHotCake: false
            });
        },
        K3: (0, i._)(function () {
            var that = this;
            var t = {
                page: 1,
                size: 50,
                host_user_no: that.$bigCommanderUserNo
            };
            return (0, i.G)(
                (0, i.o)(function () {
                    return (0, i.f)(
                        that.$baseRequest(
                            s(
                                s({}, i.it),
                                {},
                                {
                                    header: {},
                                    data: s({}, t)
                                }
                            )
                        ),
                        function (t) {
                            t = t || {};
                            var { convList: s = [] } = t.result || {};
                            that.handleNewConversation(s, {
                                isCollected: true
                            });
                            if (s && s.length) {
                                that.s({
                                    collectionConvLength: s.length
                                });
                                var i = s.filter((e) => e.convInfo.unreadCount);
                                if (i.length) {
                                    that.s({
                                        unreadCollectionConvLength: i.length
                                    });
                                }
                            }
                        }
                    );
                }, i.q)
            );
        }),
        onTabChange(e) {
            if (void 0 === e) {
                e = {};
            }
            if (e.roleType) {
                this._handleTabChange(e.roleType);
            } else {
                var { item: t = {} } = (0, i.g)(e);
                var { type: s } = t;
                this._handleTabChange(s);
            }
            if ((e.roleType && 'isC' === e.roleType) || 'isC' === (0, i.g)(e).item.type) {
                this.s({
                    hotFeedsListData: []
                });
                this.reloadOrderList();
            }
            if ((e.roleType && 'isB' === e.roleType) || 'isB' === (0, i.g)(e).item.type) {
                this.s({
                    hotFeedsListBData: []
                });
                this.gO();
            }
            (0, i.i4)();
        },
        K4() {
            this.hideFrequencyShow('systemMsgTips');
        },
        K5: (0, i._)(function (t) {
            var that = this;
            var { productIndex: n, convId: o } = (0, i.g)(t);
            var { access_token: r = '' } = that.userInfo || {};
            var c = that.conversations[n] || {};
            var d = (0, i.k)(c, 'convInfo.unreadCount');
            var h = (0, i.k)(c, 'message.msgId');
            c.show = false;
            if (h) {
                return (0, i.D)(function () {
                    if (!d) {
                        return (0, i.G)(
                            (0, i.o)(function () {
                                var t = {
                                    'User-Type': i.i3,
                                    'Client-Type': 4,
                                    'host-id': that.$bigCommanderUserNo,
                                    accesstoken: r
                                };
                                return (0, i.f)(
                                    that.$baseRequest(
                                        s(
                                            s({}, i.iy),
                                            {},
                                            {
                                                header: t,
                                                data: {
                                                    convId: o
                                                }
                                            }
                                        )
                                    ),
                                    function (t) {
                                        t.success
                                            ? ((0, i.c5)(c, 'convInfo.unreadCount', 1), that.s(e({}, 'conversations[' + n + ']', c)), (0, i.i7)(that.$bigCommanderUserNo))
                                            : (0, i.h)({
                                                  title: '标记失败',
                                                  icon: 'none'
                                              });
                                    }
                                );
                            }, i.q)
                        );
                    }
                    that.K6({
                        targetConvIndex: n
                    });
                });
            }
        }),
        K6(t) {
            var { targetConvIndex: s, conversation: a } = t;
            a || (a = this.conversations[s]);
            var n = a.convId;
            var o = a.message.msgId;
            this.imsdk.setMarkRead({
                convId: n,
                msgId: o
            });
            (0, i.c5)(a, 'convInfo.unreadCount', 0);
            if (void 0 !== s) {
                this.s(e({}, 'conversations[' + s + ']', a));
            }
            (0, i.i7)(this.$bigCommanderUserNo);
        },
        _handleTabChange(e) {
            var { selectedChatStatus: t, hasNoDisturbLoadedB: s, hasNoDisturbLoadedC: a } = this;
            if ('isB' === e && 'unread' === t) {
                this.s({
                    unreadHasMore: false,
                    pageNum: 1,
                    fetchSign: ''
                });
            }
            this.s({
                isB: 'isB' === e,
                currentRoleType: e,
                conversations: [],
                hasMoreLeaderGroup: true,
                isLoadingLeaderGroup: false,
                searchValue: '',
                hasMore: false,
                offset: 0,
                initLoadFinish: 'isS' === e
            });
            if ('isS' === e) {
                this.K7();
            } else {
                try {
                    this.preInitChat();
                    this.initChat();
                    this.g0();
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$error({
                        e: e,
                        msg: 'set localStorage fail'
                    });
                }
            }
            (0, i.i7)(this.$bigCommanderUserNo);
            if (('isB' === e && !s) || ('isC' === e && !a)) {
                this.K0('_handleTabChange');
            }
        },
        getInsertedSystemConv(e, t) {
            try {
                if ((0, i.aE)(t)) {
                    return e;
                }
                var s = e.findIndex((e) => 'ktt_official_message_inform' === e.accountId);
                -1 === s ? e.push(t) : (e[s] = t);
                return e;
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                this.$error({
                    e: e,
                    msg: 'getInsertedSystemConv error'
                });
            }
            return e;
        },
        K7() {
            if (this.$gray.addOfficialEntrance) {
                (0, i.il)().then((e) => {
                    var t = (0, i.k)(e, 'result.convId');
                    if (t) {
                        (0, i.im)({
                            convId: t
                        }).then((e) => {
                            var t;
                            var s;
                            var i;
                            var n;
                            var o;
                            var r;
                            var c =
                                (null === (s = null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.convInfo) || void 0 === s ? void 0 : s.unreadCount) || 0;
                            var d =
                                (null === (n = null === (i = null == e ? void 0 : e.result) || void 0 === i ? void 0 : i.message) || void 0 === n ? void 0 : n.ts) ||
                                Date.now() / 1000;
                            var h = null === (r = null === (o = null == e ? void 0 : e.result) || void 0 === o ? void 0 : o.message) || void 0 === r ? void 0 : r.content;
                            if (h) {
                                var u = {
                                    accountId: 'ktt_official_message_inform',
                                    convInfo: {
                                        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/21cf.png.slim.png',
                                        name: '官方客服',
                                        unreadCount: c
                                    },
                                    message: {
                                        time: a.formateDate(d),
                                        content: h
                                    }
                                };
                                var l = this.getInsertedSystemConv(this.systemConv, u);
                                this.s({
                                    systemConv: l,
                                    officialChatMsg: u
                                });
                            }
                        });
                    }
                });
            }
        },
        checkSettingBackCaptainSubscribe: (0, i._)(function () {
            var e;
            var that = this;
            return (0, i.f)(that.settingBackSubscribeStatusChange([p]), function (s) {
                var [i] = s;
                var { showSupplyGroupSubscribeDialog: a } = that;
                if (i && a) {
                    that.$showToast({
                        title: '设置成功，请点击订阅'
                    });
                    that.s({
                        showSupplyGroupSubscribeDialog: false
                    });
                    var n = that.getSubscribeGuideComp();
                    if (n && (null === (e = null == n ? void 0 : n.data) || void 0 === e ? void 0 : e.showSubscribeGuidePanel)) {
                        null == n || n.switchGuidePanel();
                    }
                }
            });
        }),
        tf(e) {
            var { showSubscribeGuide: t } = (0, i.g)(e);
            this.s({
                showSupplyGroupSubscribeDialog: t
            });
        },
        getSubscribeGuideComp() {
            this.subscribeGuideComp || (this.subscribeGuideComp = this.zpSelectComponent('#subscribeGuide'));
            return this.subscribeGuideComp;
        },
        K8(e) {
            var t;
            var { message: a = {}, isFromAutoTrans: n = false, isFromDetail: o = false, needAddUnread: r = false } = void 0 === e ? {} : e;
            if (1001 !== a.type || !n) {
                var c = this.Lc(a);
                var d = this.conversationsMap[c.convId];
                var h = true;
                if (a.type === i.io && a.info && a.info.msg_id < d.message.msgId) {
                    h = false;
                }
                if (d) {
                    if (d.deleted) {
                        d.deleted = false;
                    }
                    if (o) {
                        d.convInfo = s(
                            s({}, d.convInfo),
                            {},
                            {
                                unreadCount: 0
                            }
                        );
                    }
                    if (r && (0, i.k)(c, 'from.hostId') !== this.$bigCommanderUserNo && d.message.msgId < c.msgId) {
                        d.convInfo = s(
                            s({}, d.convInfo),
                            {},
                            {
                                unreadCount: (d.convInfo.unreadCount || 0) + 1
                            }
                        );
                        var { isB: u, noDisturbUserNoListB: l, noDisturbUserNoListC: g } = this;
                        (u ? l : g).includes(d.convUid) ||
                            ((0, i.ip)({
                                baseParam: this.msgboxChatInfo,
                                addCount: 1,
                                type: u ? i.i3 : i.i2
                            }),
                            null === (t = this.updateStoreRedPoint) || void 0 === t || t.call(this));
                    }
                    if (h) {
                        d.message = c;
                    }
                }
                this.KZ();
                i.J.trigger(163, {
                    type: 'onmsg',
                    message: a
                });
            }
        },
        K9() {
            var { convId: e, from: t, fromUserNo: s, roleType: i } = this.$query;
            var { isB: a } = this;
            if (e && 'wx' === t && (('1' === i && a) || ('2' === i && !a))) {
                this.La({
                    convId: decodeURIComponent(e),
                    convUid: s
                });
            }
        },
        K_(e) {
            var { conversation: t } = (0, i.g)(e);
            'ktt_official_message_inform' === (null == t ? void 0 : t.accountId)
                ? (0, i.es)()
                : 'ktt_group_chat' === (null == t ? void 0 : t.accountId)
                ? ((0, i.O)({
                      url: i.L.captainChatGroup
                  }),
                  this.$click({
                      page_el_sn: S.VIRTUAL_GROUP
                  }))
                : this.La(t);
        },
        La(e) {
            var { isB: t, userTagsMap: s } = this;
            var a = e.convUid;
            return 'systemMsg' === e.messageType
                ? this.Lb(e)
                : (this.$eventChannel.cancel(279),
                  this.$eventChannel.emitPromise(279, s[e.convUid] || null),
                  t
                      ? void (0, i.Y)({
                            toUserNo: a,
                            convId: e.convId
                        })
                      : (0, i.gr)({
                            toUserNo: a,
                            convId: e.convId
                        }));
        },
        Lb(e) {
            if (void 0 === e) {
                e = {};
            }
            var { accountId: t, convInfo: s, hasLeaf: a, leafConvList: n } = e;
            if (a && (null == n ? void 0 : n.length)) {
                var o = this.Le(n);
                i.J.trigger(346, {
                    convInfo: s,
                    noticeList: o
                });
                return void (0, i.O)({
                    url: i.L.systemChatDetail,
                    params: {
                        asLeaf: true,
                        accountId: t
                    }
                });
            }
            var { noDisturb: r } = s || {};
            var c = {
                accountId: t,
                noDisturb: r
            };
            (0, i.O)({
                url: i.L.systemChatDetail,
                params: c
            });
        },
        Lc: (e) => (e && e.ts && (e.time = a.formateDate(e.ts, 'YYYY年MM月DD日')), (0, i.gA)(e)),
        Ld: (0, i.bM)(
            (0, i._)(function () {
                var that = this;
                var { offset: t, hasMore: s, selectedChatStatus: a, currentRoleType: n } = that;
                return 'isS' === n
                    ? that.s({
                          hasMore: false
                      })
                    : 'isB' === n && 'unread' === a
                    ? that.fetchUnReadMsg()
                    : s
                    ? (that.imsdk &&
                          that.imsdk
                              .getConversationList({
                                  offset: t,
                                  size: i.iu
                              })
                              .then((s) => {
                                  var i = s.data;
                                  that.handleNewConversation(i);
                                  that.s({
                                      offset: t + 1,
                                      hasMore: s.hasMore,
                                      initLoadFinish: true
                                  });
                              })
                              .catch((t) => {
                                  that.s({
                                      hasMore: false,
                                      initLoadFinish: true
                                  });
                                  that.$error({
                                      e: t,
                                      msg: 'load more conversations failed!'
                                  });
                              }),
                      (0, i.f)())
                    : void 0;
            })
        ),
        loadSystemConversation: (0, i._)(function () {
            var that = this;
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        return (0, i.f)(
                            that.$baseRequest(
                                s(
                                    s({}, i.iv),
                                    {},
                                    {
                                        data: {
                                            account_id: that.$bigCommanderUserNo
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                if (t) {
                                    var s = (0, i.k)(t, 'result.list') || [];
                                    var a = that.Le(s).filter((e) => -1 === I.indexOf(e.accountId));
                                    var n = null == a ? void 0 : a.filter((e) => e.noDisturb).map((e) => e.accountId);
                                    if (a.find((e) => 'ktt_daily_recommend_inform' === e.accountId)) {
                                        that.s({
                                            hasHotCake: true
                                        });
                                    }
                                    var o = that.getInsertedSystemConv(a, that.officialChatMsg);
                                    that.s({
                                        systemConv: o,
                                        noDisturbInnerNoticeList: n,
                                        initLoadFinish: true
                                    });
                                    if ('isS' === that.currentRoleType) {
                                        that.K7();
                                    }
                                }
                            }
                        );
                    },
                    function () {
                        that.s({
                            initLoadFinish: true
                        });
                    }
                )
            );
        }),
        Le: (e) =>
            e.map((e) => {
                var t;
                var n;
                var o;
                return s(
                    s({}, e),
                    {},
                    {
                        chatTypeId: 13,
                        convUserType: 9,
                        messageType: 'systemMsg',
                        accountId: (0, i.k)(e, 'noticeAccount.accountId'),
                        convUid: (0, i.k)(e, 'noticeAccount.accountId'),
                        hasLeaf: (0, i.k)(e, 'noticeAccount.hasLeaf'),
                        time: a.formateDate(((null == e ? void 0 : e.latestPushTimeMs) || 0) / 1000),
                        noDisturb: e.noDisturb || false,
                        convInfo: {
                            avatar: null === (t = null == e ? void 0 : e.noticeAccount) || void 0 === t ? void 0 : t.avatar,
                            name: null === (n = null == e ? void 0 : e.noticeAccount) || void 0 === n ? void 0 : n.nickname,
                            nickname: null === (o = null == e ? void 0 : e.noticeAccount) || void 0 === o ? void 0 : o.nickname,
                            unreadCount: e.unreadCount,
                            noDisturb: e.noDisturb
                        },
                        message: {
                            type: 0,
                            content: e.latestDigest,
                            ts: e.latestPushTime,
                            time: a.formateDate(((null == e ? void 0 : e.latestPushTimeMs) || 0) / 1000)
                        }
                    }
                );
            }),
        onSystemMsg() {
            i.J.listen(188, (e) => {
                var t = this.Le([e]);
                if (t && t.length) {
                    var s = t[0] || {};
                    var { systemConv: i } = this;
                    i.forEach((e) => {
                        if (e.accountId === s.accountId) {
                            e = t;
                        }
                    });
                    this.s({
                        systemConv: i
                    });
                }
            });
            i.J.listen(278, (e) => {
                var t;
                var { accountId: s, noDisturbActive: i } = e;
                var { noDisturbInnerNoticeList: a } = this;
                t = i ? [...a, s] : a.filter((e) => (null == e ? void 0 : e.accountId) !== s);
                this.s({
                    noDisturbInnerNoticeList: t
                });
            });
        },
        goToSetting() {
            this.hideFrequencyShow('showChatSettingTips');
            if (this.transferMode === h.AUTO) {
                this.hideFrequencyShow('showChatTransferTips');
            }
            (0, i.O)({
                url: i.L.chatSetting,
                params: {
                    owner_user_no: this.$bigCommanderUserNo,
                    is_b: 'isB' === this.currentRoleType,
                    from_banner_setting: 1
                }
            });
            (0, i.i4)();
        },
        getInitRoles: (0, i._)(function () {
            var that = this;
            var { from: t, toUserNo: s, roleType: a } = that.$query;
            var { isB: n } = that;
            var o = 'isS';
            var r = that.$getCurrentProxyUserNo();
            return (0, i.A)(i.bd, function (c) {
                var d = (0, i.k)(c || {}, 'userNo');
                var h = '';
                return (0, i.d)(
                    function () {
                        if ('wx' !== t) {
                            h = r || c.userNo;
                            return (0, i.f)((0, i.i7)(h), function (e) {
                                var { hasLeaderConversation: t, hasMemberConversation: s } = e;
                                t ? ((o = 'isB'), (n = true)) : s && ((o = 'isC'), (n = false));
                            });
                        }
                        '1' === a ? ((h = s), r !== s && d !== s && that.p(s), (o = 'isB'), (n = true)) : ((h = r || c.userNo), (o = 'isC'), (n = false));
                    },
                    function () {
                        that.s({
                            $bigCommanderUserNo: h,
                            currentRoleType: o,
                            isB: n
                        });
                        that.initRoleType = o;
                        return {
                            currentRoleType: o,
                            isB: n
                        };
                    }
                );
            });
        }),
        Lf() {
            (0, i.O)({
                url: i.L.chatSearch,
                params: {
                    chat_search_type: this.currentRoleType
                }
            });
        },
        Lg() {
            var e;
            this._as('117', ['msgboxChatInfo'], {
                _initRoleType: this.initRoleType,
                ownerUserNo: null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$getCurrentUserNo()
            });
        },
        Lh() {
            var e;
            var t = this._at('117');
            if (t) {
                var i = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$getCurrentUserNo();
                if (i && (null == t ? void 0 : t.ownerUserNo) === i) {
                    var { renderCache: a, _initRoleType: n } = t;
                    this.s(
                        s(
                            s({}, a),
                            {},
                            {
                                currentRoleType: n
                            }
                        )
                    );
                } else {
                    this._au('117');
                }
            }
        },
        triggerSubscribe() {
            this.s({
                triggerSubscribe: !this.triggerSubscribe
            });
            this.$click({
                page_el_sn: S.SUBSCRIBE_GUIDE_BAR
            });
        },
        Li() {
            this.s({
                showSubscribeBar: !this.showSubscribeBar
            });
        },
        Lj() {
            this.Li();
            this.Lk();
        },
        updateLockSubStatus() {
            var e = {
                showSubscribeBar: false
            };
            this.Lk();
            var { subscribeTimes: t, totalSubscribeTimes: s } = this;
            if (t < s) {
                var i = t + 1;
                e.subscribeTimes = i;
                e.repeatSubcribeShow = !(i >= s);
                this.s(e);
                this.$showToast({
                    title: '订阅成功'
                });
            }
        },
        Lk() {
            i.w.setStorage({
                key: '123',
                data: {
                    validTime: (0, i.gD)()
                }
            });
        },
        Ll() {
            var e = uni.getStorageSync('123');
            if (e) {
                var { validTime: t } = e;
                if (Date.now() > t) {
                    this.s({
                        showSubscribeBar: true
                    });
                }
            } else {
                this.s({
                    showSubscribeBar: true
                });
            }
        },
        closeRepeatSubscribe() {
            this.s({
                repeatSubcribeShow: false
            });
        },
        handleSubscribeInfo(e) {
            var { allReject: t } = (0, i.g)(e);
            this.s({
                alwayRejectSubscribeMessage: t
            });
        },
        onShareAppMessage() {
            return this.$share({
                type: 9,
                extUrlParams: {
                    _x_ref_share_src: (0, i.k)(this, 'pageProperties.page_sn') + '_sharepanel_card'
                }
            });
        },
        navToGroupByEvent(e) {
            var { activityNo: t, displayType: s } = (0, i.g)(e);
            (0, i.bK)(t, {
                displayType: s,
                activityParams: {
                    _x_rec_universal_src: '108'
                }
            });
        },
        getSystemConversationListByType: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest(
                        s(
                            s({}, i.iw),
                            {},
                            {
                                data: {
                                    inner_notice_account_type: 1
                                }
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    if (t) {
                        var s = (0, i.k)(t, 'result.list') || [];
                        var a = that.Le(s);
                        var n = null == a ? void 0 : a.filter((e) => e.noDisturb).map((e) => e.accountId);
                        that.s({
                            cSystemConv: a,
                            cNoDisturbInnerNoticeList: n,
                            initLoadFinish: true
                        });
                    }
                }
            );
        }),
        Lm: (0, i.bM)(
            (0, i._)(function () {
                var that = this;
                var { currentRoleType: t, msgboxChatInfo: s } = that;
                var { memberInnerNoticeUnreadCount: a, innerNoticeUnreadCount: n } = s;
                if (('isC' !== t || a) && ('isS' !== t || n)) {
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/message/notice/dialogue/read_all',
                                $c: true,
                                data: {
                                    scene: 'isC' === t ? 10 : 8
                                }
                            })
                            .catch(i.e),
                        function (s) {
                            if (null == s ? void 0 : s.success) {
                                that.$showToast({
                                    title: '已将所有系统通知标为已读'
                                });
                                (0, i.i7)(that.$bigCommanderUserNo);
                                'isC' === t ? that.getSystemConversationListByType() : that.loadSystemConversation();
                            }
                        }
                    );
                }
                that.$showToast({
                    title: '暂无未读系统通知'
                });
            })
        ),
        forwardOfficialCustomer() {
            (0, i.es)();
        }
    }
});
</script>
<style>
@import '@/packageMain/pages/chatCenter/index.css';
</style>
