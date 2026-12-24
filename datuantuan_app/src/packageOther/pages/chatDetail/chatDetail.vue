<template>
    <view>
        <r style="display: contents">
            <el hiddenBorder usePlace>
                <v class="fjh" :style="'padding-right: ' + titleRight + 'rpx'" v-if="selfRole === GROUP_MEMBER">
                    <v class="fji">
                        <v :class="'fgx ' + (topLabelList.length ? '' : 'fjj')">{{ otherConvInfo.convInfo.name }}</v>
                        <v class="gb" v-if="topLabelList.length">
                            <v class="lj" v-for="(item, index) in topLabelList" :key="index">{{ item }}</v>
                        </v>
                    </v>
                    <a
                        @tap.native="forwardToMain($event, { log: '9532102', userNo: toUserNo })"
                        data-log="9532102"
                        :data-user-no="toUserNo"
                        :externalStyle="'left:' + (menuButtonLeft - 100) + 'rpx;'"
                        src="wx/4e43"
                        vClass="fjk"
                        v-if="toUserNo"
                    ></a>
                </v>
                <v class="fjl" :style="'padding-right: ' + titleRight + 'rpx'" v-else>
                    <v @tap.native="copy($event, { content: otherConvInfo.convInfo.name })" class="fjm" :data-content="otherConvInfo.convInfo.name">
                        <v class="j2">{{ otherConvInfo.convInfo.name }}</v>
                        <v class="fjn" v-if="promotionSign">推客</v>
                    </v>
                    <v class="fjo">
                        <block v-if="showCustomeHeaderInfo">
                            <v class="fjq" v-if="customerHeaderInfo.orderCnt">跟团数:{{ customerHeaderInfo.orderCnt }}次</v>
                            <v class="fjp" v-if="customerHeaderInfo.orderAmount">总消费:￥{{ customerHeaderInfo.orderAmount }}</v>
                        </block>
                        <block v-else-if="customerInfo.showType === HEADER_INFO_TYPE.MEMBER">
                            <v class="fjq" v-if="customerInfo.orderCnt">跟团数:{{ customerInfo.orderCnt }}次</v>
                            <v class="fjp" v-if="customerInfo.orderAmount">总消费:￥{{ customerInfo.orderAmount }}</v>
                        </block>
                        <block v-else-if="customerInfo.showType === HEADER_INFO_TYPE.HELPSELL">
                            <v class="fjq" v-if="customerInfo.helpSellOrderCnt">帮卖单数:{{ customerInfo.helpSellOrderCnt }}次</v>
                            <v class="fjp" v-if="customerInfo.helpSellOrderAmount">总帮卖金额:￥{{ customerInfo.helpSellOrderAmount }}</v>
                        </block>
                    </v>
                </v>
            </el>
            <block v-if="!isRiskUser">
                <v class="b0m" v-if="showRiskTips">对方账号存在异常，请仔细核对，请勿私下转账交易</v>
                <qd @subscribeStatusChange="subscribeStatusChange" :groupCommanderInfo="otherConvInfo" v-if="!isB"></qd>
                <scroll-view
                    scrollAnchoring
                    scrollY
                    @tap="msgListContainerAction"
                    @scrolltoupper="pullUpLoadList"
                    class="message-scroll-view"
                    :scrollTop="scrollTop"
                    :style="'height:' + (chatListHeight - (keyboardHeight || functionBoardHeight) - (showSubscribe && !isB ? 156 : 0)) + 'rpx'"
                    upperThreshold="200"
                >
                    <view skipVCompress class="ac0" v-if="showPullUpLoading">正在加载中..</view>
                    <view skipVCompress id="chatListScrollComponent" style="padding-bottom: 34px">
                        <v :class="messageItem.message.hidden ? '' : 'message-item'" v-for="(messageItem, idx) in messageList" :key="idx">
                            <qh :messageItem="messageItem" v-if="messageItem.message.templateName === CARD_METHOD_NAME.KTT_INFO_TEXT_RISK_TIP_CARD"></qh>

                            <v class="record-is-left" v-else-if="messageItem.message.from.userType === otherConvInfo.convUserType">
                                <block v-if="messageItem.message.type !== MESSAGE_TYPE.WITHDRAW_MSG">
                                    <a
                                        @tap.native="parseEventDynamicCode($event, !isB ? 'forwardToMain' : '')"
                                        :data-user-no="messageItem.message.from.hostId"
                                        :src="otherConvInfo.convInfo.avatar"
                                        vClass="h"
                                        v-if="
                                            messageItem.message.templateName !== 'ktt_visitor_enter_conv_auto_send_order_card' &&
                                            messageItem.message.templateName !== 'ktt_visitor_enter_conv_auto_send_group_card'
                                        "
                                    ></a>
                                    <p4
                                        isLeft
                                        :bigCommanderUserNo="$bigCommanderUserNo"
                                        @handleClickMenuItem="handleClickMenuItem"
                                        @handleLongpress="msgContentLongPress"
                                        @sendCardMsgFunc="throttleSendCard"
                                        @showVideo="showVideo"
                                        :chatTextLinkWhite="chatTextLinkWhite"
                                        :messageItem="messageItem.message"
                                        :parseEmoji="parseEmoji"
                                        :selfRole="selfRole"
                                        :showMessageItemOperator="messageItemOperatorShowMap[messageItem.message.msgId]"
                                        :sourceUserInfo="messageItem.sourceUserInfo"
                                    ></p4>
                                </block>
                                <v class="fkm" v-else-if="messageItem.message && messageItem.message.type === MESSAGE_TYPE.WITHDRAW_MSG">对方撤回了一条消息</v>
                            </v>

                            <v
                                class="fjr"
                                v-else-if="messageItem.message && messageItem.message.from.userType === selfRole && messageItem.message.type !== MESSAGE_TYPE.WITHDRAW_MSG"
                            >
                                <v class="fjs">
                                    <p4
                                        :bigCommanderUserNo="$bigCommanderUserNo"
                                        @handleClickMenuItem="handleClickMenuItem"
                                        @handleLongpress="msgContentLongPress"
                                        @sendCardMsgFunc="throttleSendCard"
                                        @showVideo="showVideo"
                                        @switchMsgWithdrawOperation="switchMsgWithdrawOperation"
                                        :chatTextLinkWhite="chatTextLinkWhite"
                                        :idx="idx"
                                        :messageItem="messageItem.message"
                                        :ownerUserNo="$bigCommanderUserNo"
                                        :parseEmoji="parseEmoji"
                                        :query="$query"
                                        :selfRole="selfRole"
                                        :showMessageItemOperator="messageItemOperatorShowMap[messageItem.message.msgId]"
                                        :sourceUserInfo="messageItem.sourceUserInfo"
                                        :userInfo="userInfo"
                                    ></p4>
                                    <a
                                        @tap.native="parseEventDynamicCode($event, isB ? 'forwardToMain' : '')"
                                        :data-user-no="messageItem.message.from.hostId"
                                        :src="bigCommanderUserData.avatar || userInfo.avatar"
                                        vClass="h"
                                        v-if="!imgUtil.includes(noAvatarTemplateNames, messageItem.message.templateName)"
                                    ></a>
                                </v>
                                <v class="fjt" v-if="!imgUtil.includes(noAvatarTemplateNames, messageItem.message.templateName)">
                                    {{ messageItem.message.msgId > hasReadMarkTime ? '未读' : '已读' }}
                                </v>
                            </v>

                            <block v-else-if="messageItem.isCard">
                                <p8
                                    :activityCardInfo="messageItem.activityCardInfo"
                                    @send="throttleSendCard($event, { index: idx })"
                                    :data-index="idx"
                                    v-if="messageItem.activityCardInfo.timeStr && messageItem.showActivityCard"
                                ></p8>
                                <p9
                                    @send="throttleSendCard($event, { index: idx })"
                                    :data-index="idx"
                                    :isB="isB"
                                    :parentOrderSn="messageItem.orderItem.parentOrderSn"
                                    :subOrderList="messageItem.orderItem.subOrderList"
                                    v-if="messageItem.orderItem.subOrderList.length > 0 && messageItem.orderItem.parentOrderSn && messageItem.showOrderCard"
                                ></p9>
                                <e useNew :log="TRACKING.SUBSCRIBE_CARD" v-if="messageItem.noReplyCard">
                                    <qg @subscribe="triggerSubscribe" :isSubscribed="noReplySubscribed"></qg>
                                </e>
                            </block>

                            <v class="fkm" v-else-if="messageItem.message && messageItem.message.type === MESSAGE_TYPE.WITHDRAW_MSG">
                                {{ '您撤回了一条消息' + (withdrawMsgReEditMap[messageItem.message.msgId] ? '，' : '') }}
                                <text @tap="handleReEditMsg" :data-msgid="messageItem.message.msgId" style="color: #07c160" v-if="withdrawMsgReEditMap[messageItem.message.msgId]">
                                    重新编辑
                                </text>
                            </v>

                            <v class="fju" v-else>{{ messageItem.content }}</v>
                        </v>
                    </view>
                </scroll-view>
                <v class="fjv">
                    <v class="fka" v-if="!isForbidden && !$query.hideToolBar">
                        <v @tap.native="navToConcatOfficial" class="fkg" v-if="hasAfsEntry">联系官方售后</v>
                        <e @onImpr="onHoverCallImpr">
                            <v
                                @tap.native="handleClick($event, { clickPageElSn: '5554472', from: 'tool', type: 'phone-hovering' })"
                                class="fke"
                                data-click-page-el-sn="5554472"
                                data-from="tool"
                                data-type="phone-hovering"
                                v-if="!hideEntry"
                            >
                                联系团长售后
                            </v>
                        </e>
                        <v @tap.native="toggleUserPortrailPanel" class="fkf" v-if="selfRole === GROUP_COMMANDER && hasViewMembersPerm">客户画像</v>
                        <v @tap.native="showOrderAction" class="fkj no-margin-left">
                            <a src="/static/packageOther/pages/chatDetail/wx/efcd.png" vClass="fkk"></a>
                            <v class="fkl">{{ selfRole === GROUP_COMMANDER ? 'Ta的订单' : '我的订单' }}</v>
                        </v>
                        <v @tap.native="showQuicklyReplyShow" class="fkj fki" v-if="selfRole === GROUP_COMMANDER">快捷回复</v>
                        <v @tap.native="hotRecommendAction" class="fkb" v-if="selfRole === GROUP_MEMBER">爆款推荐</v>
                        <v @tap.native="helpSellEvalutaion" class="fkd" v-if="selfRole === GROUP_MEMBER && showHelpSellEvaluation">
                            帮卖评价
                            <v class="nl" v-if="showHelpSellRedPoint"></v>
                        </v>
                        <v @tap.native.stop.prevent="handleClick($event, { type: 'setting' })" class="fkc" data-type="setting" v-if="selfRole !== GROUP_COMMANDER">提醒设置</v>
                        <v @tap.native.stop.prevent="handleSendLocalLifeAssistant" class="fkh" v-if="showLocalLifeAssistant">本地生活助手</v>
                    </v>
                    <v class="fil">
                        <v class="fjw">
                            <label class="fjx" for="">
                                <input
                                    confirmHold
                                    holdKeyboard
                                    :adjustPosition="false"
                                    @blur="onBlur"
                                    @confirm="onConfirm"
                                    @focus="onFocus"
                                    @input="onInput"
                                    :class="'fj1 ' + (showMediaClickBtn ? 'fj2' : 'fj3')"
                                    confirmType="send"
                                    :cursor="cursor"
                                    cursorSpacing="8px"
                                    :focus="focus"
                                    :maxlength="500"
                                    :style="'min-height:20px; max-height: ' + (inputMaxHeight + 10) + 'px;'"
                                    :value="inputMsg"
                                />
                            </label>
                        </v>
                        <view @tap="showEmoji" class="fjy fj0" hoverClass="lz">
                            <a
                                noProcessUrl
                                mode="aspectFit"
                                src="https://funimg.pddpic.com/wxappimg/2020-08-26/3b941e89-58ee-4a40-ae84-b887ca1ba7cc.svg"
                                vClass="reply_tool_pic"
                            ></a>
                        </view>
                        <view @tap="showFunction" class="fjy fjz" hoverClass="lz" v-if="showMediaClickBtn">
                            <a mode="aspectFit" src="/static/packageOther/pages/chatDetail/wx/0def.png" vClass="reply_tool_pic"></a>
                        </view>
                        <v @tap.native="sendMsg" class="ekr" v-else>发送</v>
                    </v>
                    <v :class="'fj4 ' + (functionShow || emojiShow ? 'ar8' : '')" :style="'height: ' + (keyboardHeight - $appData.areaBottom || functionBoardHeight) + 'rpx;'">
                        <view class="reply_panel" v-if="emojiShow">
                            <p7 @delemoji="deleteEmoji" @insertemoji="insertEmoji" @send="onsend" class="mp-emoji" :height="EMOJI_HEIGHT" :source="emojiSource"></p7>
                        </view>
                        <view class="fj5" v-if="functionShow">
                            <v class="fj6">
                                <swiper @change="handleSwiperChange" class="e7" :style="'height: ' + FUNCTION_HEIGHT + 'rpx'">
                                    <swiper-item
                                        v-for="(currentPageItem, index) in getMediaInfo.getMediaSpaceInfo(
                                            isB,
                                            isSelf,
                                            isForbidden,
                                            hasSetCouponPerm,
                                            $query.isShowChatTransferItem,
                                            hideEntry
                                        )"
                                        :key="index"
                                    >
                                        <v
                                            @tap.native.stop.prevent="handleClick($event, { clickPageElSn: item.clickPageElSn, type: item.type })"
                                            class="fj8"
                                            :data-click-page-el-sn="item.clickPageElSn"
                                            :data-type="item.type"
                                            v-for="(item, index1) in currentPageItem"
                                            :key="index1"
                                        >
                                            <e @onImpr="onMediaSpaceImpr($event, { impr: item.imprPageElSn })" :data-impr="item.imprPageElSn">
                                                <v class="fj9">
                                                    <v class="fj_">
                                                        <a :src="item.url" vClass="fj-"></a>
                                                    </v>
                                                    <v class="d4">{{ item.text }}</v>
                                                </v>
                                            </e>
                                        </v>
                                    </swiper-item>
                                </swiper>
                                <v
                                    class="lx"
                                    v-if="getMediaInfo.getMediaSpaceInfo(isB, isSelf, isForbidden, hasSetCouponPerm, $query.isShowChatTransferItem, hideEntry).length > 1"
                                >
                                    <v
                                        :class="'ly ' + (currentDotsIndex === index ? 'fj7' : '')"
                                        v-for="(item, index) in getMediaInfo.getMediaSpaceInfo(
                                            isB,
                                            isSelf,
                                            isForbidden,
                                            hasSetCouponPerm,
                                            $query.isShowChatTransferItem,
                                            hideEntry
                                        )"
                                        :key="index"
                                    ></v>
                                </v>
                            </v>
                        </view>
                    </v>
                    <t></t>
                </v>
                <v
                    @tap.native="gotoLive"
                    class="au"
                    :style="'top: ' + (NAV_BAR_HEIGHT_RPX + 24 + (showSubscribe && !isB ? 126 : 0)) + 'rpx;'"
                    v-if="selfRole === GROUP_MEMBER && liveSign"
                >
                    <a mode="widthFix" src="/static/packageOther/pages/chatDetail/wx/0d63.gif" vClass="by2"></a>
                    <v class="aw">直播中</v>
                    <v class="d"></v>
                </v>
            </block>
            <qa
                @close="handleCloseOrderListDialog"
                @loadMore="getOrderList"
                @setOrderInfo="setOrderInfo"
                :hasMore="orderListHasMore"
                :isB="isB"
                :orderList="orderList"
                :showOrderListDialog="showOrderListDialog"
            ></qa>
            <p_ @closeQuicklyReplyPanel="closeQuicklyReplyPanel" @sendMsg="onSendMsg" :quicklyReplyShow="quicklyReplyShow"></p_>
            <qf
                @close="toggleUserPortrailPanel"
                @noViewPermission="closeViewMemberPerm"
                :followerUserNo="toUserNo"
                :isHelpSeller="customerInfo.relationType === USER_RELATION_TYPE.HELP_SELL"
                :showUserPortrail="showUserPortrail"
                v-if="selfRole === GROUP_COMMANDER && hasViewMembersPerm"
            ></qf>
            <qb
                :activityList="activityList"
                @close="handleCloseActivityListDialog"
                @handleSearchActivity="handleSearchActivity"
                @loadMore="getActivityList"
                @sendActivityCard="throttleSendCard"
                :hasMore="activityListHasMore"
                :isB="isB"
                :showActivityDialog="showActivityDialog"
                :userNo="toUserNo"
            ></qb>
            <qc
                @close="setDataBooleanChange($event, { path: 'showCouponSetDialog' })"
                clickPageElSn="5446438"
                data-path="showCouponSetDialog"
                :followerUserNo="toUserNo"
                :sceneType="EXCLUSIVE_COUPON_SCENE.chat"
                v-if="showCouponSetDialog"
            ></qc>
            <o0 @closePanel="handleClose" @transferChatSuccess="transferChatSuccess" :hadSelectConvIdList="[convId]" :show="showTransferChatPanel" :userList="[toUserNo]"></o0>
            <d2
                haveBefore
                @close="switchMsgWithdrawOperation"
                @onValueChange="handleOperateChange"
                :haveBeforeBorder="false"
                :options="operatePanelOptions"
                :show="showOperatePanel"
            >
                <v class="euo" slot="before">是否撤回该条消息</v>
            </d2>
            <ce @emitter="onShowEnterpriseWeChatMsg" :depsAry="[otherConvInfo, isInitHistory]" :keyIdxJSON="keyIdxJSON" v-if="showEnterpriseWeChatCompulter"></ce>
            <qe :contactUrl="contactUrl" v-if="showEnterpriseWeChatDialog"></qe>
            <an id="_wxModal"></an>
            <cd
                @subscribe="handleSubscribe"
                @subscribeInfo="handleSubscribeInfo"
                :bizData="subscribeBizData"
                :imgSrc="SUBSCRIBE_GIF_MAP.OLD"
                scene="chat_detail_no_reply"
                templateName="chatDetail"
                :trigger="subscribeTrigger"
                useExternal="0"
            ></cd>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var s = require('../../../c');
var a = require('../../$/m1');
var i = require('../../$/m2');
var r = require('../../$/a5');
var o = require('../../c');
var n = require('../../$/ld');
var h = require('../../$/ga');
require('../../../n/bh/a');
var d = require('../../$/v');
require('@ktt/titan-cli');
var c = require('../../$/h');
var l = (0, s._)(function () {
    return (0, s.f)(
        (0, s.eZ)({
            customizeDuration: u
        }),
        function (e) {
            if (!(e.duration > u)) {
                return (function () {
                    if (e.tempFilePath) {
                        (0, s.i)({
                            title: '上传中'
                        });
                        return (0, s.f)((0, s.e_)(e.tempFilePath).catch(s.e), function (t) {
                            var a;
                            var i = false;
                            var { url: r } = t || {};
                            if (r) {
                                return (0, s.n)(
                                    (0, s.o)(
                                        function () {
                                            return (0, s.f)(g(r), function (e) {
                                                a = e;
                                            });
                                        },
                                        function () {
                                            (0, s.h)({
                                                title: '视频上传失败，请重试',
                                                icon: 'none'
                                            });
                                            i = true;
                                        }
                                    ),
                                    function (t) {
                                        var o = false;
                                        return i
                                            ? t
                                            : (0, s.d)(
                                                  function () {
                                                      if (a) {
                                                          var t = '';
                                                          return (0, s.d)(
                                                              function () {
                                                                  if (e.thumbTempFilePath) {
                                                                      return (0, s.f)(
                                                                          (0, s.at)({
                                                                              filePath: e.thumbTempFilePath
                                                                          }).catch(s.e),
                                                                          function (e) {
                                                                              var { originUrl: s } = e || {};
                                                                              t = s || t;
                                                                          }
                                                                      );
                                                                  }
                                                              },
                                                              function () {
                                                                  (0, s.j)();
                                                                  o = true;
                                                                  return {
                                                                      url: r,
                                                                      cover: t || s.X
                                                                  };
                                                              }
                                                          );
                                                      }
                                                  },
                                                  function (e) {
                                                      if (o) {
                                                          return e;
                                                      }
                                                      (0, s.j)();
                                                  }
                                              );
                                    }
                                );
                            }
                            (0, s.h)({
                                title: '视频上传失败，请重试',
                                icon: 'none'
                            });
                        });
                    }
                })();
            }
            (0, s.h)({
                title: '超过视频时长限制（' + u + '秒），无法发送',
                icon: 'none'
            });
        }
    );
});
var g = (0, s._)(function (e) {
    return (0, s.f)(
        (0, s.b)(
            t(
                t({}, o.P),
                {},
                {
                    data: {
                        video_url: e
                    }
                }
            )
        ),
        function (e) {
            if (e.success) {
                if ((0, s.k)(e, 'result.checkResult') === m) {
                    return true;
                }
                throw {
                    message: 'check failed ' + e
                };
            }
        }
    );
});
var u = 15;
var m = 1;
var _ = t(
    {
        data: {
            showHelpSellEvaluation: false,
            showHelpSellRedPoint: true
        }
    },
    {
        helpSellEvalutaion(e) {
            s.w.setStorageSync('83', false);
            (0, s.O)({
                url: s.L.evaluateSingleSupply,
                params: {
                    user_no: this.toUserNo
                }
            });
        },
        getStorageHelpSellRedPoint: (0, s._)(function () {
            var that = this;
            return (0, s.f)(
                s.w
                    .getStorage({
                        key: '83'
                    })
                    .catch(() => ({})),
                function (t) {
                    var { data: s } = t;
                    if (false !== s) {
                        s = true;
                    }
                    that.setData({
                        showHelpSellRedPoint: s
                    });
                }
            );
        })
    }
);
var f = t(
    {
        data: {
            showTransferChatPanel: false
        }
    },
    {
        transferChatSuccess(e) {
            var { hadSelectConvIdList: t } = (0, s.g)(e);
            s.J.trigger(256, {
                hadSelectConvIdList: t
            });
        },
        handleClose() {
            this.setData({
                showTransferChatPanel: false
            });
        },
        perConversationTransfer: (0, s._)(function () {
            var that = this;
            return (0, s.G)(
                (0, s.o)(
                    function () {
                        return (0, s.f)(
                            that.$baseRequest(
                                t(
                                    t({}, o.Q),
                                    {},
                                    {
                                        data: {
                                            conv_id: that.convId
                                        }
                                    }
                                )
                            ),
                            function () {
                                that.getInitialMessage();
                                (0, s.h)({
                                    title: '转移会话成功',
                                    icon: 'success',
                                    duration: 3000
                                });
                            }
                        );
                    },
                    function () {
                        (0, s.h)({
                            title: '其他客服正在接待',
                            icon: 'none',
                            duration: 3000
                        });
                    }
                )
            );
        })
    }
);
var v = {
    lastMsgId: '',
    currentOperateTarget: {},
    onShow() {
        try {
            var e = s.w.getStorageSync('96');
            if (e) {
                var t = this.filterInvalidReEditMsg(e);
                this.setData({
                    withdrawMsgReEditMap: t
                });
                s.w.setStorageSync('96', t);
            }
        } catch (e) {
            console.log('CatchClause', e);
            console.log('CatchClause', e);
            this.$error({
                msg: 'messageItem operator storagesync error',
                e: e
            });
        }
    },
    filterInvalidReEditMsg(e) {
        var t = Date.now() / 1000;
        return Object.keys(e).reduce((s, a) => {
            var { ts: i } = e[a];
            if (t <= i) {
                s[a] = e[a];
            }
            return s;
        }, {});
    },
    msgContentLongPress(e) {
        var { msgId: t, isShow: a = true } = (0, s.g)(e);
        var { messageItemOperatorShowMap: i } = this;
        i[t] = a;
        if (this.lastMsgId !== t) {
            i[this.lastMsgId] = false;
        }
        this.setData({
            messageItemOperatorShowMap: i
        });
        this.lastMsgId = t;
    },
    handleOperateChange: (0, s._)(function (e) {
        var { value: t = 1 } = void 0 === e ? {} : e;
        var that = this;
        return (0, s.D)(function () {
            if (1 === t) {
                return (0, s.a8)(that.widthDrawMsg());
            }
        });
    }),
    widthDrawMsg: (0, s._)(function () {
        var that = this;
        var {
            messageItem: { msgId: a, convId: i, content: r, type: n },
            idx: h
        } = that.currentOperateTarget;
        var { access_token: d } = that.userInfo || {};
        var c = {
            'User-Type': that.selfRole,
            'Client-Type': 4,
            'host-id': that.$bigCommanderUserNo,
            accesstoken: d
        };
        return (0, s.f)(
            that
                .$baseRequest(
                    t(
                        t({}, o.U),
                        {},
                        {
                            header: c,
                            data: {
                                convId: i,
                                msgId: a
                            }
                        }
                    )
                )
                .catch(s.e),
            function (t) {
                var { success: i } = t || {};
                if (i) {
                    var { messageList: o } = that;
                    o[h].message.type = s.h_.WITHDRAW_MSG;
                    o[h].message.content = '您撤回了一条消息';
                    that.setData({
                        messageList: o
                    });
                    if (n === s.h_.TEXT && -1 === r.indexOf('video_url')) {
                        that.setWithdrawOldContent(a, r);
                    }
                }
            }
        );
    }),
    setWithdrawOldContent(a, i) {
        var r = t(
            t({}, s.w.getStorageSync('96')),
            {},
            e({}, a, {
                content: i,
                ts: Date.now() / 1000 + 120
            })
        );
        this.setData({
            withdrawMsgReEditMap: r
        });
        s.w.setStorageSync('96', r);
    },
    handleReEditMsg(e) {
        var { msgid: t } = (0, s.g)(e);
        var { withdrawMsgReEditMap: a } = this;
        var { content: i } = a[t];
        this.setData(
            {
                inputMsg: i
            },
            () => {
                this.setData({
                    focus: true,
                    cursor: i.length
                });
            }
        );
    },
    switchMsgWithdrawOperation(e) {
        var { messageItem: t, idx: a } = (0, s.g)(e);
        var { showOperatePanel: i } = this;
        this.setData({
            showOperatePanel: !i
        });
        this.currentOperateTarget = {
            messageItem: t,
            idx: a
        };
    }
};
var p = t(
    {
        data: {
            messageItemOperatorShowMap: {},
            withdrawMsgReEditMap: {},
            showOperatePanel: false,
            operatePanelOptions: [
                {
                    key: 1,
                    title: '确定',
                    color: '#FA5151'
                }
            ]
        }
    },
    v
);
var C = {
    CS_SEND_ORDER_CARD: 'cs_send_order_card',
    CS_SEND_GROUP_CARD: 'cs_send_group_card',
    KTT_VISITOR_CLICK_RECOMMEND_GROUP: 'ktt_visitor_click_recommend_group',
    VISITOR_SEND_ORDER_CARD: 'visitor_send_order_card',
    VISITOR_SEND_GROUP_CARD: 'visitor_send_group_card',
    VISITOR_ENTER_CONV_AUTO_SEND_ORDER: 'visitor_enter_conv_auto_send_order',
    VISITOR_ENTER_CONV_AUTO_SEND_GROUP: 'visitor_enter_conv_auto_send_group',
    KTT_CS_INVITE_HELP_SELL_CARD: 'ktt_cs_invite_help_sell_card',
    KTT_CS_SEND_EXCLUSIVE_COUPON_CARD: 'ktt_cs_send_exclusive_coupon_card',
    KTT_CS_INVITE_BIND_NEW_CARD: 'ktt_cs_invite_bind_new_card',
    KTT_CS_REMIND_ADD_MATERIAL: 'ktt_cs_remind_add_material',
    KTT_CS_LOCAL_LIFE_CUSTOMER_SERVICE: 'ktt_cs_local_life_customer_service',
    KTT_INFO_TEXT_RISK_TIP_CARD: 'ktt_info_text_risk_tip_card'
};
var app = getApp();
var y = app.globalData.store;
var {
    main: { systemInfo: S, userInfo: T }
} = y.getState && y.getState();
var D = {
    CONTENT_VIOLATION: 60008,
    OTHER_IS_HANDLING: 60007,
    SEND_MSG_ERROR: 60006,
    KTT_SEND_CARD_NO_SELF: 2000020,
    SIDE_SEND_IMG: 80000
};
(0, r.p)({
    pageProperties: o.V,
    mixins: [s.gl, d.m, f, _, s.h9, s.jf, p, s.g0, c.m],
    msgListObj: {},
    activityListPage: 1,
    isActivityListLoading: false,
    tapRecommendChance: 0,
    lastGroupCommanderFromUid: '',
    data: t(
        t(
            {},
            {
                WINDOW_HEIGHT: S.screenHeight,
                WINDOW_WIDTH: S.windowWidth,
                NAV_BAR_HEIGHT: (0, s.H)().navBarHeight,
                NAV_BAR_HEIGHT_RPX: (0, s.H)().navBarHeight * (750 / S.windowWidth),
                WARNING_HEIGHT: 42,
                INPUT_TOOL_BAR_HEIGHT: 120,
                TOOL_BAR_HEIGHT: 92,
                FUNCTION_HEIGHT: 520,
                EMOJI_HEIGHT: 520
            }
        ),
        {},
        {
            SUBSCRIBE_GIF_MAP: s.cy,
            GROUP_COMMANDER: s.i3,
            GROUP_MEMBER: s.i2,
            HEADER_INFO_TYPE: {
                MEMBER: 1,
                HELPSELL: 2
            },
            EXCLUSIVE_COUPON_SCENE: h.E,
            USER_RELATION_TYPE: {
                HELP_SELL: 1,
                NORMAL_MEMBER: 2
            },
            CARD_METHOD_NAME: C,
            TRACKING: o.T,
            inputMaxHeight: 0,
            keyboardHeight: 0,
            chatListHeight: 0,
            $bigCommanderUserNo: '',
            listTransferStyle: '',
            MESSAGE_TYPE: s.h_,
            showPullUpLoading: false,
            pullUpListHasMore: true,
            functionShow: false,
            emojiShow: false,
            inputMsg: '',
            toUserNo: '',
            focus: false,
            $appData: {},
            bigCommanderUserData: {},
            mpArticleUrl: '',
            convId: '',
            noAvatarTemplateNames: ['ktt_visitor_enter_conv_auto_send_order_card', 'ktt_visitor_enter_conv_auto_send_group_card', 'ktt_visitor_click_recommend_group'],
            hasReadMarkTime: '',
            isB: '',
            cursor: 0,
            userInfo: T,
            customerInfo: {},
            safeGet: s.k,
            selfRole: s.i2,
            emojiSource: 'https://promotion.pddpic.com/promo/ktt/wx/6b9b.png.slim.png',
            otherConvInfo: {},
            messageList: [],
            parseEmoji: {},
            conversations: [],
            showMediaClickBtn: true,
            $query: {},
            $gray: {
                kttOfficalCustomerServiceUserNo: ''
            },
            hasSetCouponPerm: false,
            showOrderEntry: false,
            orderList: [],
            orderListPage: 1,
            showOrderListDialog: false,
            orderListHasMore: true,
            functionBoardHeight: 0,
            activitySearchKey: '',
            activityList: [],
            currentDotsIndex: 0,
            showActivityDialog: false,
            activityListHasMore: true,
            isSelf: false,
            quicklyReplyShow: false,
            showCouponSetDialog: false,
            toCCsNickname: '',
            toBCsNickname: '',
            promotionSign: false,
            liveSign: false,
            userTags: null,
            showEnterpriseWeChatCompulter: true,
            isInitHistory: false,
            keyIdxJSON: '{"otherConvInfo":0,"isInitHistory":1}',
            showEnterpriseWeChatDialog: false,
            contactUrl: '',
            showUserPortrail: false,
            hasViewMembersPerm: false,
            showLocalLifeAssistant: false,
            subscribeTrigger: false,
            noReplySubscribed: false,
            topLabelList: [],
            chatTextLinkWhite: null,
            hideEntry: true,
            isRiskUser: false,
            showRiskTips: false,
            hasAfsEntry: false
        }
    ),
    withoutTranslate: true,
    liveInfo: {},
    inReception: true,
    noReplyTimer: 0,
    noReplyCardCnt: 0,
    isAppHide: false,
    onShow() {
        uni.canIUse('offKeyboardHeightChange') ? ((this.useOnFocus = false), this.onKeyBoardChange()) : (this.useOnFocus = true);
        this.getStorageHelpSellRedPoint();
        if (this.hasShow) {
            this.ax();
        }
        if (this.isAppHide) {
            this.checkNewMessage();
            this.isAppHide = false;
        }
        if (this.$hasShow) {
            this.checkRiskUser();
        }
    },
    checkNewMessage() {
        this.getHistoryMessage()
            .then((e) => {
                if (e.list.length) {
                    var { messageList: t } = this;
                    this.orderAndGroupDoWeight(e.list);
                    e.list.reverse();
                    if ((0, s.k)(e.list, e.list.length - 1 + '.message.msg_id') !== (0, s.k)(t, t.length - 1 + '.message.msgId')) {
                        this.setData({
                            messageList: []
                        });
                        this.resetMsgListObj([]);
                        this.messagePipeLine((0, s.gA)(e.list), true, 'isFirstLoad').then((e) => {
                            setTimeout(() => {
                                this.scrollToBottom();
                            }, 500);
                        });
                        if (this.inReception) {
                            this.markRead(e.list[e.list.length - 1].message);
                        }
                        this.initCardInfo();
                    }
                }
            })
            .catch((e) => {
                this.$error({
                    e: e,
                    msg: 'fail: checkNewMessage'
                });
            });
    },
    onHide() {
        this.resetAllKeyBoardStatus();
        if (uni.canIUse('offKeyboardHeightChange')) {
            this.offKeyBoardChange();
        }
    },
    subscribeStatusChange(e) {
        var { showSubscribe: t = false } = (0, s.g)(e);
        this.setData(
            {
                showSubscribe: t
            },
            () => {
                if (t) {
                    this.scrollToBottom();
                }
            }
        );
    },
    onAppHide() {
        this.isAppHide = true;
    },
    initAppOnHideListen() {
        if (uni.canIUse('onAppHide')) {
            uni.onAppHide(this.onAppHide);
        }
    },
    getChatTextLinkWhite: (0, s._)(function () {
        var that = this;
        return (0, s.f)((0, s.bg)().getConfig().catch(s.e), function (t) {
            var a = (0, s.k)(t, 'chatTextLinkWhite.value');
            that.setData({
                chatTextLinkWhite: a
            });
        });
    }),
    onLoad: (0, s._)(function () {
        var that = this;
        var { left: t } = (0, s.dE)();
        that.getChatTextLinkWhite();
        that.setData({
            titleRight: 750 - (0, s.ab)(t) + 24,
            menuButtonLeft: (0, s.ab)(t)
        });
        var { toUserNo: a, isB: i = '', is_forbidden: r, init_input_msg: n } = that.$query;
        var { userNo: h } = that.userInfo;
        return (0, s.d)(
            function () {
                if (i) {
                    return (0, s.f)(
                        (0, o.W)({
                            data: {
                                visitor_user_no: a
                            }
                        }),
                        function (t) {
                            var { transferMode: s, inReception: a = true } = t;
                            that.$query.isShowChatTransferItem = 1 === s;
                            that.inReception = a;
                            that.initLocalLifeAssistant();
                        }
                    );
                }
            },
            function () {
                that.handleEventListener();
                that.setData({
                    $query: that.$query,
                    inputMsg: n || ''
                });
                var t = that.zpSelectComponent('.mp-emoji');
                that.emojiNames = t.getEmojiNames();
                that.setData({
                    parseEmoji: t.parseEmoji
                });
                var d = s.i2;
                if (i) {
                    d = s.i3;
                }
                var c = that.$getCurrentProxyUserNo();
                var l = true;
                var g = '';
                i ? (c ? ((l = false), (g = c)) : (g = h)) : (g = a);
                that.setData({
                    isForbidden: r,
                    $bigCommanderUserNo: g,
                    isB: !!i,
                    toUserNo: a,
                    selfRole: d,
                    isSelf: l,
                    showEnterpriseWeChatCompulter: !i
                });
                that.checkRiskUser();
                (0, s.K)({
                    type: 'chat_enter_chat_detail',
                    tags: {
                        ChateEnterChatDetail: true
                    }
                });
                that.$infoByBatch({
                    name: 'chatDetailincoming',
                    data: {}
                });
                that.initLoadChatConfig();
                that.initPersonalPerms();
                that.initUserTags();
                that.queryShowContactTeamEntry();
                that.queryPersonalHomePageTagForChat();
                that.$impr({
                    page_el_sn: o.T.ENTRY_TYPE,
                    extParams: {
                        entering_is_b: that.isB ? 1 : 0
                    }
                });
                that.initAppOnHideListen();
            }
        );
    }),
    checkRiskUser: (0, s._)(function () {
        var that = this;
        var { toUserNo: t } = that;
        return (0, s.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_chat/conversation/chat/user/risk_level',
                    $c: true,
                    $e: true,
                    data: {
                        target_user_no: t
                    }
                })
                .catch(s.e),
            function (t) {
                var a = (0, s.k)(t, 'result.levels') || [];
                var i = a.includes(2);
                that.setData({
                    isRiskUser: i,
                    showRiskTips: a.includes(1)
                });
                return (0, s.D)(function () {
                    if (i) {
                        return (0, s.f)(
                            that
                                .$showModal({
                                    title: '对方账号存在异常，已被限制聊天',
                                    showCancel: false,
                                    confirmText: '知道了'
                                })
                                .catch(s.e),
                            function () {
                                (0, s.bk)({
                                    url: s.L.index
                                });
                            }
                        );
                    }
                });
            }
        );
    }),
    initEnterpriseWeChatMsg: (0, s._)(function () {
        var that = this;
        var { toUserNo: t } = that;
        return (0, s.f)(that.initContactUrl(t), function () {
            if (that.enterpriseWeChatContactUrl) {
                that.pushEnterpriseWeChatMsg();
                that.setData({
                    contactUrl: that.enterpriseWeChatContactUrl
                });
            }
        });
    }),
    initLocalLifeAssistant: (0, s._)(function () {
        var that = this;
        return (0, s.f)(that.$baseRequest(t({}, o.X)).catch(s.e), function (t) {
            var { success: s, result: a } = t || {};
            if (s) {
                var { userType: i } = a;
                (1 !== i && 2 !== i) ||
                    that.setData({
                        showLocalLifeAssistant: true
                    });
            }
        });
    }),
    switchEnterpriseWeChatDialog() {
        this.setData({
            showEnterpriseWeChatDialog: !this.showEnterpriseWeChatDialog
        });
    },
    onShowEnterpriseWeChatMsg(e) {
        var { otherConvInfo: t } = (0, s.g)(e);
        this.$query.isB ||
            (this.isInitHistory &&
                !(0, s.aE)(t) &&
                (this.initEnterpriseWeChatMsg(),
                this.setData({
                    showEnterpriseWeChatCompulter: false
                })));
    },
    pushEnterpriseWeChatMsg() {
        var { otherConvInfo: { convUserType: e, convInfo: { name: t, avatar: a } = {} } = {}, messageList: i, convId: r, $bigCommanderUserNo: n } = this;
        var h = o.t.getTimeStamp(
            [
                {
                    message: {
                        type: s.h_.ENTERPRISE_WECHAT,
                        content: this.enterpriseWeChatContactUrl,
                        info: {
                            data: {
                                title: '嗨~团长已开通【微信客服】,可点击链接立即发起咨询喔~',
                                imageUrl: (0, s.u)('wx/d13a'),
                                button: {
                                    text: '立即咨询'
                                }
                            }
                        },
                        conv_id: r,
                        from: {
                            userType: e,
                            hostId: n
                        },
                        ts: (Date.now() / 1000).toFixed(0)
                    },
                    sourceUserInfo: {
                        avatar: a,
                        name: t
                    }
                }
            ],
            this.msgQueue
        );
        this.setData(
            {
                messageList: i.concat(h)
            },
            () => {
                this.scrollToBottom();
            }
        );
    },
    initPersonalPerms: (0, s._)(function () {
        var that = this;
        return (0, s.f)(Promise.all([that.al('ktt_redpacket', false, false), that.al('view_members', false, false)]), function (t) {
            var [s, a] = t;
            that.setData({
                hasSetCouponPerm: s,
                hasViewMembersPerm: a
            });
        });
    }),
    initLoadChatConfig: (0, s._)(function () {
        var that = this;
        var { convId: t = '', convUid: a = '' } = that.$query;
        t = decodeURIComponent(t);
        a = decodeURIComponent(a);
        that.setScreenInitData();
        that.msgQueue = [];
        return (0, s.d)(
            function () {
                if (!t) {
                    return (0, s.f)(that.getConverId(), function (e) {
                        t = (0, s.k)(e, 'result.convId') || '';
                    });
                }
            },
            function () {
                that.setData({
                    convId: t
                });
                if (app.globalData.imsdk) {
                    that.imsdk = app.globalData.imsdk;
                    var a = that.$bigCommanderUserNo;
                    var i = (0, s.k)(that.imsdk, 'options.hostId');
                    var r = (0, s.k)(that.imsdk, 'options.userType');
                    i !== a || r !== that.selfRole
                        ? (that.imsdk.close && that.imsdk.close(true), that.initChatSdk())
                        : (that.onChatListSocketMsg(),
                          that.enterConversation({
                              from: 'onready'
                          }));
                } else {
                    that.initChatSdk();
                }
                that.getPersonData();
                that.handleImsdkInit();
                that.loadShowHelpSellEvaluation();
            }
        );
    }),
    initUserTags: (0, s._)(function () {
        var that = this;
        that.$eventChannel.once(279, (t) => {
            that.setData({
                userTags: t
            });
        });
        var { selfRole: t } = that;
        var { userTags: a } = that;
        return (0, s.d)(
            function () {
                if (null === a) {
                    var { toUserNo: t } = that;
                    return (0, s.f)(that.g2([t]), function () {
                        var { userTagsMap: s } = that;
                        if (s[t]) {
                            a = s[t];
                            that.setData({
                                userTags: a
                            });
                        }
                    });
                }
            },
            function () {
                if (Array.isArray(a)) {
                    var i = {};
                    a.forEach((a) => {
                        var { scene: r } = a;
                        r === s.h$.HELP_PROMOTION ? (i.promotionSign = true) : r === s.h$.LIVE && t === s.i2 && ((i.liveSign = true), that.initLiveRoomInfo());
                    });
                    (0, s.aE)(i) || that.setData(i);
                }
            }
        );
    }),
    initLiveRoomInfo: (0, s._)(function () {
        var that = this;
        var { toUserNo: a } = that;
        return (0, s.f)(
            that
                .$baseRequest(
                    t(
                        t({}, o.Y),
                        {},
                        {
                            data: {
                                user_no: a
                            }
                        }
                    )
                )
                .catch(s.e),
            function (t) {
                var { result: s = {}, success: a = false } = t || {};
                if (a) {
                    var { liveInfoV2Vo: { roomId: i = '', kttShowId: r = '', externalSourceId: o = '' } = {} } = s;
                    that.liveInfo = {
                        roomId: i,
                        kttShowId: r,
                        externalSourceId: o
                    };
                }
            }
        );
    }),
    copy: (0, s.t)(function (e) {
        var { content: t } = (0, s.g)(e);
        if (t) {
            (0, s.P)({
                data: t
            });
        }
    }, 300),
    getPersonData: (0, s._)(function () {
        var that = this;
        var { isB: a } = that;
        return (0, s.D)(function () {
            if (a) {
                return (0, s.D)(function () {
                    if (!(0, s.cf)(that.$bigCommanderUserNo)) {
                        return (0, s.G)(
                            (0, s.o)(function () {
                                return (0, s.f)(
                                    that.$baseRequest(
                                        t(
                                            t({}, s.fW),
                                            {},
                                            {
                                                data: {
                                                    userNo: that.$bigCommanderUserNo
                                                }
                                            }
                                        )
                                    ),
                                    function (t) {
                                        var s = t.result || {};
                                        that.setData({
                                            bigCommanderUserData: s
                                        });
                                    }
                                );
                            }, s.q)
                        );
                    }
                    that.setData({
                        bigCommanderUserData: T
                    });
                });
            }
        });
    }),
    loadShowHelpSellEvaluation: (0, s._)(function () {
        var that = this;
        return (0, s.G)(
            (0, s.o)(function () {
                return (0, s.f)(
                    that.$baseRequest(
                        t(
                            t({}, o.Z),
                            {},
                            {
                                data: {
                                    supplier_user_no: that.toUserNo
                                }
                            }
                        )
                    ),
                    function (t) {
                        that.setData({
                            showHelpSellEvaluation: t.result
                        });
                    }
                );
            }, s.q)
        );
    }),
    loadCustomerGroupInfo: (0, s._)(function () {
        var that = this;
        return (0, s.D)(function () {
            if (that.isB) {
                return (0, s.G)(
                    (0, s.o)(function () {
                        return (0, s.f)(
                            that.$baseRequest(
                                t(
                                    t({}, o.a1),
                                    {},
                                    {
                                        data: {
                                            owner_no: that.$bigCommanderUserNo,
                                            follow_no: that.toUserNo
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                (t = t.result).orderAmount = s.N.price(t.orderAmount, 100);
                                t.helpSellOrderAmount = s.N.price(t.helpSellOrderAmount, 100);
                                that.setData({
                                    customerInfo: t
                                });
                            }
                        );
                    }, s.q)
                );
            }
        });
    }),
    showQuicklyReplyShow() {
        this.setData({
            quicklyReplyShow: true
        });
        this.resetAllKeyBoardStatus();
    },
    onSendMsg(e) {
        if (void 0 === e) {
            e = {};
        }
        var t = (0, s.k)(e, 'detail');
        this.sendMsg(null, {
            msgContent: t
        });
        this.setData({
            quicklyReplyShow: false
        });
    },
    handleKeyboardChange(e) {
        var a = {
            keyboardHeight: (0, s.ab)(e.height)
        };
        if (e.height) {
            a = t(
                t({}, a),
                {},
                {
                    showEmoji: 0,
                    showFunction: 0,
                    functionBoardHeight: 0
                }
            );
        }
        this.setData(a, () => {
            this.scrollToBottom();
        });
    },
    onKeyBoardChange() {
        uni.onKeyboardHeightChange(this.handleKeyboardChange);
    },
    offKeyBoardChange() {
        uni.offKeyboardHeightChange(this.handleKeyboardChange);
    },
    resetAllKeyBoardStatus() {
        this.setData({
            focus: 0,
            keyboardHeight: 0,
            showEmoji: 0,
            showFunction: 0,
            functionBoardHeight: 0
        });
    },
    showOrderAction() {
        this.setData({
            focus: false
        });
        this.setData({
            showOrderListDialog: true
        });
    },
    hotRecommendAction() {
        if (this.tapRecommendChance > 2)
            this.$showToast({
                title: '点击太频繁了哦~',
                icon: 'none'
            });
        else if (!this.isB) {
            var e = {
                methodName: C.KTT_VISITOR_CLICK_RECOMMEND_GROUP,
                methodParam: JSON.stringify({
                    host_user_no: this.$bigCommanderUserNo
                }),
                additionalParams: {
                    host_user_no: this.$bigCommanderUserNo
                }
            };
            this.tapRecommendChance++;
            this._sendCardMsgFunc({
                clickAction: e
            });
        }
    },
    calcChatListHeight() {
        var { INPUT_TOOL_BAR_HEIGHT: e, WINDOW_HEIGHT: t, NAV_BAR_HEIGHT_RPX: a, $appData: i = {}, TOOL_BAR_HEIGHT: r } = this;
        var o = i.areaBottom;
        var n = (0, s.ab)(t) - e - a - r - o;
        if (n !== this.chatListHeight) {
            this.setData({
                chatListHeight: n
            });
        }
    },
    downLoadImgUrl(e) {
        (0, s.eF)(e)
            .then((e) => {
                var t = e.tempFilePath;
                this.setData({
                    emojiSource: t
                });
            })
            .catch(s.e);
    },
    setScreenInitData() {
        (0, s.gV)()
            .then((e) => {
                this.setData({
                    WINDOW_HEIGHT: e.screenHeight,
                    WINDOW_WIDTH: e.windowWidth,
                    NAV_BAR_HEIGHT_RPX: (0, s.ab)((0, s.H)().navBarHeight || 88)
                });
                this.calcChatListHeight();
            })
            .catch((e) => {
                this.calcChatListHeight();
            });
    },
    onUnload() {
        s.J.cancel(180);
        s.J.cancel(181);
        s.J.cancel(279);
        this.leaveConversation();
        this.loadUnhandledMsg();
        if (this.leaveNeedCloseSocket && this.imsdk && this.imsdk.socket) {
            if (this.imsdk) {
                this.imsdk.close(true);
            }
            this.$infoByBatch({
                name: 'chatDetailleavingclosed',
                data: {}
            });
        }
        this.$infoByBatch({
            name: 'chatDetailleaving',
            data: {}
        });
        s.J.cancel(163);
        s.J.trigger(162, {
            needUpdateMsg: this.messageList[this.messageList.length - 1]
        });
        if (this.noReplyTimer) {
            clearTimeout(this.noReplyTimer);
        }
        if (uni.canIUse('offKeyboardHeightChange')) {
            this.offKeyBoardChange();
        }
        if (uni.canIUse('offAppHide')) {
            uni.offAppHide(this.onAppHide);
        }
    },
    loadUnhandledMsg: (0, s._)(function () {
        var that = this;
        that.isB ? (0, s.i7)(that.$bigCommanderUserNo) : (0, s.i7)(that.userInfo.userNo);
        return (0, s.f)();
    }),
    getConverId: (0, s._)(function () {
        var that = this;
        var { isB: a, toUserNo: i } = that;
        var r = {
            user_type: a ? s.i3 : s.i2
        };
        a ? ((r.user_no = i), (r.activity_user_no = that.$bigCommanderUserNo)) : (r.user_no = i);
        return (0, s.o)(function () {
            return (0, s.f)(
                that.$baseRequest(
                    t(
                        t({}, o._),
                        {},
                        {
                            data: r
                        }
                    )
                )
            );
        }, s.q);
    }),
    showTransferDialog: (0, s._)(function (e) {
        var that = this;
        return (function () {
            if (!that.isShowTransferModal) {
                that.isShowTransferModal = true;
                return (0, s.f)(
                    that.$showModal({
                        content: e + '正在处理此会话，转移权限由我处理这段会话?'
                    }),
                    function (e) {
                        that.isShowTransferModal = false;
                        if (e.confirm) {
                            var s;
                            var { messageList: a = [] } = that;
                            if (a.length > 0) {
                                s = a[a.length - 1].message;
                            }
                            return that.perConversationTransfer().then((e) => {
                                if (s) {
                                    that.markRead(s);
                                    that.inReception = true;
                                }
                            });
                        }
                    }
                );
            }
        })();
    }),
    initChatSdk() {
        var { selfRole: e, isB: a } = this;
        var { access_token: i, uid: r, userNo: o } = this.userInfo;
        var n = 'production';
        if ('test' === s.aC.env) {
            n = 'development';
        }
        var h = t(
            t({}, s.ii),
            {},
            {
                mode: n,
                projectName: s.ij,
                uid: r,
                userNo: o,
                userType: e,
                accessToken: i,
                onmsg: (e) => {
                    (0, s.K)({
                        type: 'chat_receive_msg_status',
                        tags: {
                            ChatReceiveMsgStatus: true,
                            OnMsgChatTemplateName: (0, s.k)(e, 'template_name')
                        }
                    });
                    this.handleOnMsg(e);
                    this.$infoByBatch({
                        name: 'onmsg',
                        data: {
                            message: e
                        }
                    });
                },
                onsystem: (e) => {
                    this.handleSystemMsg(e);
                },
                onerror: (e) => {
                    this.handleOnerror(e);
                },
                onlogin: (e) => {
                    this.enterConversation({
                        from: 'login'
                    });
                },
                onclose: (e) => {
                    this.leaveConversation();
                    this.$infoByBatch({
                        name: 'onclose',
                        data: {}
                    });
                },
                onconversations: (e) => {
                    this.handleConversations(e);
                }
            }
        );
        if (a) {
            h.hostId = this.$bigCommanderUserNo;
        }
        this.imsdk = new s.ik(h);
        this.leaveNeedCloseSocket = true;
    },
    enterConversation(e) {
        var { from: t = '' } = e;
        var { convId: s } = this;
        if (s) {
            var a = {
                convId: s,
                referPageSn: '70184',
                referPageName: 'ktt',
                clientType: 4,
                referPageExtraInfo: {
                    from: 'chatDetail'
                }
            };
            try {
                if (this.imsdk && this.imsdk.enterConversation && this.imsdk.socket) {
                    this.imsdk.enterConversation(a).then((e) => {
                        this.setData({
                            hasReadMarkTime: e.otherLastRead
                        });
                    });
                }
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                this.$error({
                    e: t,
                    msg: 'fail: 进入会话sdk抛错'
                });
            }
        } else {
            this.$error({
                e: '进入会话缺少convId',
                msg: 'fail: 进入会话sdk抛错from=' + t
            });
        }
    },
    leaveConversation() {
        var e = {
            convId: this.convId,
            referPageSn: '70184',
            referPageName: 'ktt',
            clientType: 4,
            referPageExtraInfo: {
                from: 'chatDetail'
            }
        };
        if (this.imsdk && this.imsdk.socket && e.convId && this.imsdk.leaveConversation) {
            this.imsdk.leaveConversation(e);
        }
    },
    handleImsdkInit() {
        var { convId: e } = this;
        if (this.imsdk && this.imsdk.getConversation && e) {
            this.imsdk
                .getConversation({
                    convId: e
                })
                .then((e) => {
                    var t = this.selfRole;
                    e.convUserType === s.i3 ? (t = s.i2) : e.convUserType === s.i2 && (t = s.i3);
                    this.setData({
                        otherConvInfo: e,
                        selfRole: t
                    });
                })
                .catch((e) => {});
        }
        this.getInitialMessage();
        this.isForbidden || (this.isB && this.loadCustomerGroupInfo(), this.getOrderList(), this.getActivityList());
    },
    validator(e) {
        if (void 0 === e) {
            e = '';
        }
        var t = false;
        e.trim() ||
            (this.$showModal({
                title: '不能发送空白消息',
                showCancel: false
            }),
            (t = true));
        if (t) {
            s.w.hideKeyboard();
            this.setData({
                showMediaClickBtn: true,
                inputMsg: ''
            });
        }
        return !t;
    },
    onImsdkChange() {},
    onChatListSocketMsg() {
        s.J.cancelEvent(163);
        s.J.listen(163, (e) => {
            if (e) {
                switch (e.type) {
                    case 'onmsg':
                        this.handleOnMsg(e.message);
                        break;
                    case 'onconversations':
                        this.handleConversations(e.conversations);
                        break;
                    case 'onsystem':
                        this.handleSystemMsg(e && e.systenMsg);
                        break;
                    case 'onerror':
                        this.handleOnerror(e.e);
                }
            }
        });
    },
    handleOnerror(e) {
        if ((e.error_code || e.errorCode) === D.SEND_MSG_ERROR) {
            (0, s.h)({
                title: '消息发送失败！',
                icon: 'none'
            });
        }
    },
    handleSystemMsg(e) {
        if (e && 13 === e.chat_type_id) {
            var t = (0, s.k)(e, 'state_data.op_msg_id');
            this.setData({
                hasReadMarkTime: t
            });
        }
    },
    handleConversations(e) {
        var { convId: t } = this;
        var s = this.imsdk.getConversationSyncMessages(t);
        if (1 === e.length && e[0].convId === this.convId) {
            s.forEach((e) => {
                this.handleOnMsg(e);
            });
        }
    },
    handleOnMsg: (0, s._)(function (e) {
        var that = this;
        if (1001 !== e.type) {
            return (0, s.D)(function () {
                if (e.conv_id === that.convId) {
                    that.markRead(e);
                    return (0, s.f)(that.formatNewMsgOne(e), function (e) {
                        that.messagePipeLine([e], true, 'accept');
                        that.scrollToBottom();
                        if (that.noReplyTimer) {
                            clearTimeout(that.noReplyTimer);
                        }
                    });
                }
            });
        }
    }),
    scrollToBottom() {
        this.setData({
            scrollTop: 999999999
        });
    },
    getHistoryMessage(e) {
        var { convId: t } = this;
        var s = {
            convId: t,
            size: 20,
            startMsgId: e
        };
        if (e) {
            s.startMsgId = e;
        }
        return this.imsdk && this.imsdk.getHistoryMessage
            ? this.imsdk.getHistoryMessage(s)
            : Promise.reject({
                  errorMsg: '获取历史消息失败'
              });
    },
    msgListContainerAction() {
        var { messageItemOperatorShowMap: e } = this;
        var t = {
            functionShow: false,
            emojiShow: false,
            keyboardHeight: 0,
            functionBoardHeight: 0,
            focus: false
        };
        if (e[this.lastMsgId]) {
            e[this.lastMsgId] = false;
            t.messageItemOperatorShowMap = e;
        }
        this.setData(t);
    },
    judgeWithDrawInfo(e, t) {
        var a = this.messageList;
        if (Array.isArray(e) && 1 === e.length) {
            var { userNo: i } = this.userInfo;
            var r = e[0] || {};
            var { message: { type: o, info: { msgId: n } = {}, to: { uid: h } = {} } = {} } = r;
            if (o === s.io) {
                var d = a.findIndex((e) => e.message && e.message.msgId === n);
                if (d > -1) {
                    var c = '您撤回了一条消息';
                    if (h === i) {
                        c = '对方撤回了一条消息';
                    }
                    r.message.content = c;
                    r.message.type = s.h_.WITHDRAW_MSG;
                    r.message.msgId = n;
                    a[d] = r;
                    this.setData(
                        {
                            messageList: a
                        },
                        () => {
                            t();
                        }
                    );
                    this.resetMsgListObj(a);
                }
                return true;
            }
        }
    },
    messagePipeLine(e, t, s) {
        return new Promise((s, a) => {
            e = this.doMsgListWeight(e);
            var i = o.t.getTimeStamp(e, this.msgQueue);
            i.forEach((e) => {
                o.t.handleNewMsgImgSize(e.message);
            });
            var r = this.messageList;
            var n = [];
            this.judgeWithDrawInfo(i, s) ||
                ((n = t ? r.concat(i) : i.concat(r)),
                this.setData(
                    {
                        messageList: n
                    },
                    () => {
                        s();
                    }
                ),
                this.resetMsgListObj(n));
        });
    },
    resetMsgListObj(e) {
        if (Array.isArray(e)) {
            0 === e.length
                ? (this.msgListObj = {})
                : e.forEach((e) => {
                      var t = this.safeGetMsgId(e);
                      if (t) {
                          this.msgListObj[t] = e;
                      }
                  });
        }
    },
    doMsgListWeight(e) {
        if (Array.isArray(e)) {
            var t = [];
            e.forEach((e) => {
                var s = this.safeGetMsgId(e);
                (s && this.msgListObj[s]) || t.push(e);
            });
            return t;
        }
        if (e) {
            var s = this.safeGetMsgId(e);
            return s && this.msgListObj[s] ? null : e;
        }
        return null;
    },
    safeGetMsgId: function (e) {
        if (void 0 === e) {
            e = {};
        }
        return (0, s.k)(e, 'message.msgId');
    },
    markRead(e) {
        var t = (0, s.k)(e, 'msg_id') || (0, s.k)(e, 'msgId');
        this.$infoByBatch({
            name: 'chatDetailleaving',
            data: {
                msgId: t
            }
        });
        if (t && this.convId) {
            this.imsdk.setMarkRead({
                convId: this.convId,
                msgId: t
            });
        }
    },
    orderAndGroupDoWeight(e) {
        e.forEach((e) => {
            if (['ktt_visitor_enter_conv_auto_send_group_card', 'ktt_visitor_enter_conv_auto_send_order_card'].includes(e.message && e.message.template_name)) {
                this.hasOnceShowCard ? (e.message.hidden = true) : ((this.hasOnceShowCard = true), (e.message.hidden = false));
            }
        });
    },
    getInitialMessage() {
        if (this.messageList && this.messageList.length) {
            this.setData({
                messageList: []
            });
            this.resetMsgListObj([]);
        }
        this.getHistoryMessage()
            .then((e) => {
                if (e.list.length) {
                    this.orderAndGroupDoWeight(e.list);
                    e.list.reverse();
                    this.messagePipeLine((0, s.gA)(e.list), true, 'isFirstLoad').then((e) => {
                        this.scrollToBottom();
                    });
                    if (this.inReception) {
                        this.markRead(e.list[e.list.length - 1].message);
                    }
                }
                this.initCardInfo();
                this.setData({
                    isInitHistory: true
                });
            })
            .catch((e) => {
                this.$error({
                    e: e,
                    msg: 'fail: 获取历史消息失败'
                });
            });
    },
    closeQuicklyReplyPanel() {
        this.setData({
            quicklyReplyShow: false
        });
    },
    setNoReplyTimer() {
        var { $bigCommanderUserNo: e, isB: t } = this;
        if (!(this.noReplyCardCnt >= 3 || t)) {
            var a;
            var i;
            var r = Date.now();
            try {
                var o = s.w.getStorageSync('124') || {};
                i = o.expireTime || 0;
                if ((a = i < r ? {} : o.userNoMap || {})[e] >= 3) {
                    return void (this.noReplyCardCnt = 3);
                }
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                this.$infoByBatch({
                    msg: 'setNoReplyTimer getStorageSync error',
                    data: e
                });
            }
            if (this.noReplyTimer) {
                clearTimeout(this.noReplyTimer);
            }
            this.noReplyTimer = setTimeout(() => {
                try {
                    var { messageList: e, $bigCommanderUserNo: t } = this;
                    e.push({
                        noReplyCard: true,
                        isCard: true
                    });
                    this.setData(
                        {
                            messageList: e,
                            subscribeBizData: {
                                groupUserNo: t
                            }
                        },
                        () => {
                            this.scrollToBottom();
                        }
                    );
                    this.noReplyCardCnt++;
                    var { toUserNo: o } = this;
                    var n = a[o] || 0;
                    a[o] = ++n;
                    var h = {
                        userNoMap: a
                    };
                    h.expireTime = !i || i < r ? (0, s.dC)() + 86400000 : i;
                    s.w.setStorageSync('124', h);
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$infoByBatch({
                        msg: 'setNoReplyTimer setStorageSync error',
                        data: e
                    });
                }
            }, 60000);
        }
    },
    sendMsg: (0, s.bM)(
        (0, s._)(function (e, t) {
            if (void 0 === t) {
                t = {};
            }
            var that = this;
            if (that.validator(that.inputMsg || t.msgContent)) {
                if (that.enterpriseWeChatContactUrl) {
                    s.w.hideKeyboard();
                    return that.switchEnterpriseWeChatDialog();
                }
                that.$click({
                    page_el_sn: o.T.SEND_MSG,
                    extParams: {
                        send_is_b: that.isB ? 1 : 0
                    }
                });
                var { convId: i, inputMsg: r, toCCsNickname: n, isB: h, toUserNo: d } = that || {};
                var c = {
                    convId: i,
                    type: s.h_.TEXT,
                    content: t.msgContent || r
                };
                if (c.type !== s.h_.TEXT) {
                    c.info = {};
                }
                var l = (0, s.c7)();
                if (!h && d) {
                    (0, s.cr)(d);
                }
                return that.imsdk
                    ? that.imsdk
                          .sendMsg(c)
                          .then((e) => {
                              that.setData({
                                  showMediaClickBtn: true,
                                  inputMsg: ''
                              });
                              var t = {
                                  message: e,
                                  sourceUserInfo: {
                                      avatar: l.avatar,
                                      name: n || l.nickName
                                  }
                              };
                              that.messagePipeLine([(0, s.gA)(t)], true, 'isSend').then(() => {
                                  that.enterpriseWeChatContactUrl ? that.pushEnterpriseWeChatMsg() : that.setNoReplyTimer();
                              });
                              that.scrollToBottom();
                              (0, s.K)({
                                  type: 'chat_send_msg_status',
                                  tags: {
                                      ChatSendMsgStatus: true
                                  }
                              });
                              return e;
                          })
                          .catch((e) => {
                              (e.error_code || e.errorCode) === D.OTHER_IS_HANDLING
                                  ? that.otherPeopleIsServeing(e)
                                  : that.setData({
                                        showMediaClickBtn: true,
                                        inputMsg: ''
                                    });
                          })
                    : (that.$error({
                          e: 'no-imsdk',
                          msg: 'imsdk丢失'
                      }),
                      that.setData({
                          showMediaClickBtn: true,
                          inputMsg: ''
                      }),
                      Promise.resolve());
            }
        })
    ),
    otherPeopleIsServeing: (0, s._)(function (e) {
        var that = this;
        that.setData({
            focus: false
        });
        (0, s.K)({
            type: 'chat_send_msg_status',
            tags: {
                ChatSendMsgStatus: false
            }
        });
        if ([D.OTHER_IS_HANDLING, D.KTT_SEND_CARD_NO_SELF].includes(e.error_code || e.errorCode)) {
            that.$hideLoading();
            (0, s.K)({
                type: 'chat_other_is_receive',
                tags: {
                    ChatOtherIsReceive: true
                }
            });
            var a = e.errorMsg.split(']')[0].split('[')[1];
            return that.showTransferDialog(a || e.errorMsg);
        }
        (0, s.h)({
            title: e.errorMsg,
            icon: 'none',
            duration: 3000
        });
        return (0, s.f)();
    }),
    showFunctionEmojiCalc(e, t) {
        this.setData({
            focus: false
        });
        var s = {};
        'emoji' === e
            ? (s = {
                  emojiShow: true,
                  focus: false,
                  functionShow: false,
                  functionBoardHeight: t
              })
            : 'function' === e &&
              (s = {
                  emojiShow: false,
                  functionShow: true,
                  focus: false,
                  functionBoardHeight: t
              });
        this.setData(s, () => {
            this.scrollToBottom();
        });
    },
    showEmoji() {
        var { EMOJI_HEIGHT: e } = this;
        this.showFunctionEmojiCalc('emoji', e);
    },
    showFunction() {
        var { FUNCTION_HEIGHT: e } = this;
        this.showFunctionEmojiCalc('function', e);
    },
    pullUpLoadList: (0, s._)(function (e) {
        var that = this;
        if (that.pullUpListHasMore && true !== that.pullLock) {
            that.pullLock = true;
            var r = 0;
            var o = uni.createSelectorQuery();
            o.select('#chatListScrollComponent').boundingClientRect();
            o.selectViewport().scrollOffset();
            o.exec((e) => {
                if (e && e[0]) {
                    var t = (0, s.k)(e || {}, '0.height') || 0;
                    r = t;
                }
            });
            that.toggleShowUpLoading(true);
            var n = that.messageList.filter((e) => !!e.message);
            if (!(n.length <= 0)) {
                var h = n[0].message.msgId;
                return (0, s.G)(
                    (0, a._)(
                        function () {
                            return (0, s.o)(
                                function () {
                                    return (0, s.f)(that.getHistoryMessage(h), function (e) {
                                        if (0 !== e.list.length) {
                                            that.orderAndGroupDoWeight(e.list);
                                            e.list.reverse();
                                            that.messagePipeLine((0, s.gA)(e.list), false).then(() => {
                                                var e = uni.createSelectorQuery();
                                                e.select('#chatListScrollComponent').boundingClientRect();
                                                e.selectViewport().scrollOffset();
                                                e.exec((e) => {
                                                    if (e && e[0]) {
                                                        var s = e[0].height;
                                                        that.setData(
                                                            {
                                                                scrollTop: s - r
                                                            },
                                                            () => {
                                                                that.pullLock = false;
                                                            }
                                                        );
                                                    }
                                                });
                                            });
                                            that.setData({
                                                pullUpListHasMore: e.hasMore
                                            });
                                        }
                                    });
                                },
                                function () {
                                    that.setData({
                                        pullUpListHasMore: true
                                    });
                                }
                            );
                        },
                        function (e, s) {
                            that.toggleShowUpLoading(false);
                            return (0, i._)(e, s);
                        }
                    )
                );
            }
            that.setData({
                pullUpListHasMore: false,
                showPullUpLoading: false
            });
        }
    }),
    toggleShowUpLoading(e) {
        this.setData({
            showPullUpLoading: e
        });
    },
    processSideSendImg(e) {
        var t;
        var a;
        var {
            convId: i,
            selfRole: r,
            userInfo: { nickName: n, avatar: h }
        } = this;
        var { imageData: { info: { width: d, height: c } = {} } = {}, uploadImageUrl: l } = e || {};
        t = {
            type: s.h_.IMAGE,
            content: l,
            conv_id: i,
            from: {
                userType: r
            },
            info: {
                width: d,
                height: c
            },
            ts: (Date.now() / 1000).toFixed(0)
        };
        o.t.handleNewMsgImgSize(t);
        a = o.t.getTimeStamp(
            [
                {
                    message: t,
                    sourceUserInfo: {
                        avatar: h,
                        name: n
                    }
                }
            ],
            this.msgQueue
        );
        this.setData(
            {
                messageList: this.messageList.concat(a)
            },
            () => {
                this.scrollToBottom();
            }
        );
    },
    handleSendImage(e) {
        if (void 0 === e) {
            e = {};
        }
        var that = this;
        this.imsdk
            .sendImage(e)
            .then(
                (0, s._)(function (a) {
                    return (0, s.d)(
                        function () {
                            if (a) {
                                var { messageList: i } = that;
                                a = o.t.handleNewMsgImgSize(a);
                                return (0, s.f)(that.formatNewMsgOne(a), function (a) {
                                    a.content = (0, s.k)(e, 'info.filePath');
                                    if ((a = that.doMsgListWeight(a))) {
                                        i.push(a);
                                        that.setData({
                                            messageList: i
                                        });
                                        that.resetMsgListObj(i);
                                        that.scrollToBottom();
                                        that.setNoReplyTimer();
                                    }
                                });
                            }
                        },
                        function () {
                            that.$hideLoading();
                        }
                    );
                })
            )
            .catch((e) => {
                try {
                    switch (e.errorCode || e.error_code) {
                        case D.OTHER_IS_HANDLING:
                            this.otherPeopleIsServeing(e).then((e) => {});
                            break;
                        case D.CONTENT_VIOLATION:
                            this.$hideLoading();
                            this.$showToast({
                                title: e.errorMsg || '内容违规'
                            });
                            break;
                        case D.SIDE_SEND_IMG:
                            this.$hideLoading();
                            this.processSideSendImg(e);
                            break;
                        default:
                            this.$hideLoading();
                    }
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$error({
                        e: e,
                        msg: 'handleSendImage catch process error'
                    });
                }
            });
    },
    handleClick: (0, s._)(function (e) {
        var that = this;
        var { type: a, clickPageElSn: i, from: r } = e.currentTarget.dataset;
        if (i) {
            var n = {
                page_el_sn: i
            };
            if (r) {
                n.extParams = {
                    from: r
                };
            }
            that.$click(n);
        }
        return (0, s.D)(function () {
            if ('album' === a) {
                return (0, s.f)(
                    (0, s.as)({
                        count: 1,
                        sizeType: ['original', 'compressed'],
                        sourceType: ['album', 'camera']
                    }),
                    function (e) {
                        that.$showLoading({
                            title: '发送中'
                        });
                        var a = e.tempFilePaths[0];
                        return (0, s.G)(
                            (0, s.o)(
                                function () {
                                    return (0, s.f)(
                                        s.w.getImageInfo({
                                            src: a
                                        }),
                                        function (e) {
                                            var { width: s, height: i } = e;
                                            var r = {
                                                convId: that.convId,
                                                info: {
                                                    width: s,
                                                    height: i,
                                                    filePath: a,
                                                    filename: 'img',
                                                    localPath: ''
                                                }
                                            };
                                            that.handleSendImage(r);
                                        }
                                    );
                                },
                                function () {
                                    that.$hideLoading();
                                    that.$showToast({
                                        title: '图片发送失败，请重试'
                                    });
                                }
                            )
                        );
                    }
                );
            }
            if ('video' === a)
                that.$showModal({
                    content: '仅支持发送15秒以内的视频',
                    showCancel: false,
                    complete: (0, s._)(function () {
                        (0, s.y)({
                            page_el_sn: 4585277
                        });
                        return (0, s.G)(
                            (0, s.o)(function () {
                                (0, s.aq)({
                                    page_el_sn: 4585280
                                });
                                return (0, s.A)(l, function (e) {
                                    var a = (e = e || {}).url || '';
                                    var i = e.cover || '';
                                    if (a && i) {
                                        var r = {
                                            ktt_msg_type: 965001,
                                            video_url: a,
                                            cover: {
                                                cover_url: i,
                                                height: 0,
                                                width: 0
                                            }
                                        };
                                        that.inputMsg = 'QTCZX#' + JSON.stringify(r);
                                        that.sendMsg();
                                        (0, s.K)({
                                            type: 'chat_send_video',
                                            tags: {
                                                sendVideo: true
                                            }
                                        });
                                    }
                                });
                            }, s.q)
                        );
                    })
                });
            else if ('setting' === a) that.goToSetting();
            else if ('orderList' === a)
                that.setData({
                    showOrderListDialog: true
                });
            else if ('activity' === a)
                that.setData({
                    showActivityDialog: true
                });
            else if ('helpSell' === a) {
                var { toUserNo: e } = that;
                var i = {
                    methodName: C.KTT_CS_INVITE_HELP_SELL_CARD,
                    methodParam: JSON.stringify({
                        visitor_user_no: e
                    }),
                    additionalParams: {
                        visitorUserNo: e
                    }
                };
                that._sendCardMsgFunc({
                    clickAction: i
                });
            } else if ('coupon' === a)
                that.setDataBooleanChange({
                    currentTarget: {
                        dataset: {
                            path: 'showCouponSetDialog'
                        }
                    }
                });
            else if ('transferChat' === a)
                that.setData({
                    showTransferChatPanel: true
                });
            else if ('phone' === a || 'phone-hovering' === a) {
                var r = {
                    currentTarget: {
                        dataset: {
                            sceneType: 4,
                            userNo: that.$bigCommanderUserNo
                        }
                    }
                };
                if ('phone-hovering' === a) {
                    that.$click({
                        page_el_sn: o.T.HOVER_CALL,
                        extParams: {}
                    });
                }
                that.bU(r);
            }
        });
    }),
    onHoverCallImpr() {
        this.$impr({
            page_el_sn: o.T.HOVER_CALL,
            extParams: {}
        });
    },
    handleCloseOrderListDialog() {
        this.setData({
            showOrderListDialog: false
        });
    },
    goToSetting() {
        var { toUserNo: e, isB: t } = this;
        (0, s.O)({
            url: s.L.chatSetting,
            params: {
                owner_user_no: this.$bigCommanderUserNo,
                opposite_user_no: e,
                is_b: t ? 1 : ''
            }
        });
    },
    formatNewMsgOne(e) {
        var t = (0, s.c7)();
        var { toCCsNickname: a, isB: i } = this;
        var r = {
            message: e,
            sourceUserInfo: {
                avatar: t.avatar,
                name: i ? a || t.nickName : ''
            }
        };
        return (0, s.gA)(r);
    },
    onBlur(e) {
        this.setData(
            {
                cursor: e.detail.cursor,
                keyboardHeight: 0,
                focus: false,
                inputMsg: this.inputMsg
            },
            () => {
                this.scrollToBottom();
            }
        );
    },
    onInput(e) {
        var t = e.detail.value;
        t && !this.inputMsg
            ? this.setData({
                  showMediaClickBtn: false
              })
            : !t &&
              this.inputMsg &&
              this.setData({
                  showMediaClickBtn: true
              });
        this.inputMsg = t;
    },
    onConfirm(e) {
        var { value: t } = e.detail;
        this.sendMsg(t);
    },
    onFocus(e) {
        this.setData({
            focus: true
        });
        if (!this.useOnFocus) {
            var a = {};
            var { height: i = 0 } = e.detail;
            if (i) {
                a = {
                    showEmoji: 0,
                    showFunction: 0,
                    functionBoardHeight: 0
                };
            }
            this.setData(
                t(
                    t({}, a),
                    {},
                    {
                        keyboardHeight: (0, s.ab)(i)
                    }
                ),
                () => {
                    this.scrollToBottom();
                }
            );
        }
    },
    insertEmoji(e) {
        var t = e.detail.emotionName;
        var { cursor: s, inputMsg: a } = this;
        var i = a.slice(0, s) + t + a.slice(s);
        this.setData({
            inputMsg: i,
            showMediaClickBtn: false,
            cursor: s + t.length
        });
    },
    onsend() {
        var e = this.inputMsg;
        var t = this.parseEmoji(e);
        this.setData({
            parsedComment: t,
            showMediaClickBtn: true,
            inputMsg: ''
        });
    },
    handleClickMenuItem(e) {
        var that = this;
        var { methodName: s, methodParam: a, menuText: i } = e.detail;
        this.inputMsg = i;
        this.sendMsg().then(function (e) {
            if (void 0 === e) {
                e = {};
            }
            if (e.msgId) {
                var i = {
                    additionalParams: {
                        hostUserNo: that.$bigCommanderUserNo
                    },
                    methodName: s,
                    methodParam: a
                };
                that._sendCardMsgRequest({
                    data: i
                });
            }
        });
    },
    deleteEmoji: function () {
        var e = this.cursor;
        var t = this.inputMsg;
        var s = '';
        var a = 0;
        var i = 6;
        var r = e - i;
        if (r < 0) {
            r = 0;
            i = e;
        }
        var o = t.slice(r, e);
        var n = o.match(/\[([\u4e00-\u9fa5\w]+)\]$/g);
        if (n) {
            var h = n[0];
            var d = i - h.length;
            if (this.emojiNames.indexOf(h) >= 0) {
                var c = o.replace(h, '');
                s = t.slice(0, r) + c + t.slice(e);
                a = r + d;
            }
        } else {
            var l = e - 1;
            if (l < 0) {
                l = 0;
            }
            s = t.slice(0, l) + t.slice(e);
            a = l;
        }
        this.setData({
            inputMsg: s,
            showMediaClickBtn: !s,
            cursor: a
        });
    },
    throttleSendCard: (0, s.t)(function (e) {
        this.sendCardMsgFunc(e);
    }, 1000),
    getOrderList: (0, s._)(function () {
        var that = this;
        var { selfRole: a, orderListPage: i, toUserNo: r } = that;
        var n = {
            page: i,
            size: 10,
            user_type: a,
            host_user_no: that.$bigCommanderUserNo,
            visitor_user_no: r
        };
        return (0, s.G)(
            (0, s.o)(
                function () {
                    return (0, s.f)(
                        that.$baseRequest(
                            t(
                                t({}, o.$),
                                {},
                                {
                                    data: n
                                }
                            )
                        ),
                        function (t) {
                            var { result: s, success: a } = t;
                            var r = that.orderList.concat(s.parentOrderList || []);
                            if (a) {
                                that.setData({
                                    showOrderEntry: s.showOrderEntry,
                                    orderList: r,
                                    orderListPage: i + 1,
                                    orderListHasMore: s.parentOrderList.length > 0
                                });
                            }
                        }
                    );
                },
                function (e) {
                    (0, s.aB)({
                        name: 'get chat order list error',
                        data: e
                    });
                }
            )
        );
    }),
    setOrderInfo(e) {
        var { data: t } = (0, s.g)(e);
        var { messageList: a } = this;
        var i = {
            isCard: true,
            orderItem: t,
            showOrderCard: true
        };
        if (a.length >= 0) {
            a.length > 0 && a[a.length - 1].isCard && a[a.length - 1].orderItem ? (a[a.length - 1] = i) : a.push(i);
        }
        this.setData({
            messageList: a,
            scrollTop: 9999999999
        });
    },
    initCardInfo() {
        s.J.listen(180, (e) => {
            (0, s.K)({
                type: 'chat_card',
                tags: {
                    chatCard: 'activityDisplay'
                }
            });
            var t = {
                isCard: true,
                activityCardInfo: e,
                showActivityCard: true
            };
            var { messageList: a } = this;
            a.push(t);
            this.setData({
                messageList: a
            });
            this.resetMsgListObj(a || []);
            if (this.$query.is_need_auto_send) {
                var i = {
                    methodName: C.VISITOR_ENTER_CONV_AUTO_SEND_GROUP,
                    methodParam: JSON.stringify({
                        activity_no: e.collectionActivityNo
                    }),
                    additionalParams: {
                        activityNo: e.collectionActivityNo
                    }
                };
                this._sendCardMsgFunc({
                    clickAction: i
                });
            }
        });
        s.J.listen(181, (e) => {
            (0, s.K)({
                type: 'chat_card',
                tags: {
                    chatCard: 'orderDisplay'
                }
            });
            var t = {
                isCard: true,
                orderItem: e.orderItem,
                showOrderCard: true
            };
            var { messageList: a } = this;
            a.push(t);
            this.setData({
                messageList: a
            });
            if (this.$query.is_need_auto_send) {
                var i = (0, s.k)(e, 'orderItem.parentOrderSn') || '';
                var r = {
                    methodName: C.VISITOR_ENTER_CONV_AUTO_SEND_ORDER,
                    methodParam: JSON.stringify({
                        parent_order_sn: i
                    }),
                    additionalParams: {
                        parentOrderSn: i
                    }
                };
                this._sendCardMsgFunc({
                    clickAction: r
                });
            }
        });
    },
    getActivityList: (0, s._)(function () {
        var that = this;
        var { activityListHasMore: t } = that;
        if (t && !that.isActivityListLoading) {
            that.isActivityListLoading = true;
            return (0, s.n)(
                (0, s.o)(function () {
                    return (0, s.f)(that.queryActivityList(), function (t) {
                        var a = (t || []).map(
                            (e) => (
                                (e.priceString =
                                    e.goodsMinPrice === e.goodsMaxPrice
                                        ? s.N.price(e.goodsMaxPrice, 100)
                                        : s.N.price(e.goodsMinPrice, 100) + '-' + s.N.price(e.goodsMaxPrice, 100)),
                                (e.thumbUrl = (0, s.k)(e.displayImageList, '[0].picUrl') || (0, s.ed)()),
                                e
                            )
                        );
                        that.setData({
                            activityList: that.activityList.concat(a),
                            activityListHasMore: t.length > 0
                        });
                        that.activityListPage = that.activityListPage + 1;
                    });
                }, s.q),
                function () {
                    that.isActivityListLoading = false;
                }
            );
        }
    }),
    handleSearchActivity(e) {
        var { value: t } = e.detail;
        this.isActivityListLoading = false;
        this.activityListPage = 1;
        this.activityListHasMore = true;
        this.activityList = [];
        this.activitySearchKey = t;
        this.getActivityList();
    },
    handleCloseActivityListDialog() {
        this.setData({
            showActivityDialog: false
        });
    },
    queryActivityList: (0, s._)(function () {
        var that = this;
        var { activitySearchKey: t } = that;
        var { toUserNo: a, isB: i } = that.$query;
        if (i) {
            var r = {
                data: {
                    page_size: 5,
                    page_number: that.activityListPage,
                    query_type: -1,
                    keyword: t
                }
            };
            return (0, s.f)((0, s.ga)(r), function (e) {
                return (0, s.k)(e, 'result.activityFeeds');
            });
        }
        return (0, s.f)(
            (0, o.a0)({
                data: {
                    page_size: 5,
                    page_number: that.activityListPage,
                    query_type: -1,
                    title_like: t,
                    user_no: a,
                    list_id: 1 === that.activityListPage ? '' : that.cListId,
                    previous_request_id: 1 === that.activityListPage ? '' : that.cRequestId
                }
            }),
            function (t) {
                that.cListId = (0, s.k)(t, 'result.listId');
                that.cRequestId = (0, s.k)(t, 'result.requestId');
                return (0, s.k)(t, 'result.list');
            }
        );
    }),
    showVideo(e) {
        var { videoCover: t, videoUrl: a } = e.detail;
        (0, s.O)({
            url: s.L.videoPlay,
            params: {
                video_cover: t,
                video_url: a
            }
        });
    },
    sendCardMsgFunc(e) {
        var { index: t } = (0, s.g)(e);
        if (!isNaN(t)) {
            var { messageList: a } = this;
            a.splice(t, 1);
            this.setData({
                messageList: a
            });
        }
        var i = (0, s.k)(e, 'detail.clickAction') || {};
        this._sendCardMsgFunc({
            clickAction: i
        });
    },
    _sendCardMsgFunc(e) {
        var { clickAction: t = {} } = void 0 === e ? {} : e;
        this._sendCardMsgRequest({
            data: t
        });
    },
    _sendCardMsgRequest: (0, s._)(function (e) {
        var { data: a } = e;
        var that = this;
        return (0, s.n)(
            (0, s.o)(
                function () {
                    return (0, s.f)(
                        that.$baseRequest(
                            t(
                                t({}, s.eD),
                                {},
                                {
                                    data: a
                                }
                            )
                        ),
                        function (e) {
                            e.success
                                ? that.setNoReplyTimer()
                                : ((0, s.h)({
                                      title: e.errorMsg || '消息发送失败！',
                                      icon: 'none'
                                  }),
                                  that.$error({
                                      e: e.errorMsg,
                                      msg: 'end card error'
                                  }));
                        }
                    );
                },
                function (e) {
                    (0, s.K)({
                        type: 'chat_card',
                        tags: {
                            chatCard: 'chatCardSendFailed'
                        }
                    });
                    [D.OTHER_IS_HANDLING, D.KTT_SEND_CARD_NO_SELF].includes(e.error_code || e.errorCode)
                        ? that.otherPeopleIsServeing(e)
                        : (0, s.h)({
                              title: e.errorMsg || '消息发送失败！',
                              icon: 'none'
                          });
                    (0, s.aB)({
                        name: 'send card error',
                        data: e
                    });
                }
            ),
            function () {
                that.cardClickTracking(a);
            }
        );
    }),
    forwardToMain(e) {
        var { userNo: t, log: a } = (0, s.g)(e);
        if (a) {
            this.$click({
                page_el_sn: a
            });
        }
        if (t !== this.$gray.kttOfficalCustomerServiceUserNo) {
            (0, s.O)({
                url: s.L.captain,
                params: {
                    user_no: t
                }
            });
        }
    },
    cardClickTracking(e) {
        var t = e.methodName;
        var s = null;
        switch (t) {
            case C.CS_SEND_ORDER_CARD:
            case C.VISITOR_SEND_ORDER_CARD:
                s = {
                    page_el_sn: o.T.SEND_ORDER_CARD,
                    extParams: {
                        groubs_is_b: t === C.CS_SEND_ORDER_CARD ? 1 : 0
                    }
                };
                break;
            case C.CS_SEND_GROUP_CARD:
            case C.VISITOR_SEND_GROUP_CARD:
                s = {
                    page_el_sn: o.T.SEND_GROUP_CARD,
                    extParams: {
                        sending_is_b: t === C.CS_SEND_GROUP_CARD ? 1 : 0
                    }
                };
        }
        if (s) {
            this.$click(s);
        }
    },
    onMediaSpaceImpr(e) {
        var { impr: t } = (0, s.g)(e);
        if (t) {
            this.$impr({
                page_el_sn: t
            });
        }
    },
    handleSwiperChange(e) {
        var { current: t } = (0, s.g)(e);
        this.setData({
            currentDotsIndex: t
        });
    },
    gotoLive() {
        if (!(0, s.aE)(this.liveInfo)) {
            var { roomId: e, kttShowId: t, externalSourceId: a } = this.liveInfo;
            (0, s.K)({
                type: 'live_audience',
                tags: {
                    liveAudience: 'chatDetail'
                }
            });
            s.J.cancel(279);
            (0, n.n)({
                url: s.L.liveRoom,
                params: {
                    roomId: e,
                    live_show_id: t,
                    external_source_id: a
                },
                requireParams: ['roomId']
            });
        }
    },
    toggleUserPortrailPanel() {
        this.setData({
            showUserPortrail: !this.showUserPortrail
        });
        this.resetAllKeyBoardStatus();
    },
    closeViewMemberPerm() {
        this.setData({
            hasViewMembersPerm: false
        });
    },
    handleSendLocalLifeAssistant: (0, s._)(function () {
        var that = this;
        return (0, s.f)(
            that.$showModal({
                title: '是否确认发送?',
                content: '「本地生活小助手」咨询卡片'
            }),
            function (t) {
                if (t.confirm) {
                    that.sendAngelTemplate(C.KTT_CS_LOCAL_LIFE_CUSTOMER_SERVICE);
                }
            }
        );
    }),
    sendAngelTemplate(e) {
        var { toUserNo: t } = this;
        var s = {
            methodName: 'fixed_content_card',
            additionalParams: {
                host_user_no: this.$bigCommanderUserNo,
                visitor_user_no: decodeURIComponent(t),
                is_angel_template: false,
                template_name: e,
                source_direction: 0
            }
        };
        this._sendCardMsgFunc({
            clickAction: s
        });
    },
    triggerSubscribe() {
        this.setData({
            subscribeTrigger: !this.subscribeTrigger
        });
        this.$click({
            page_el_sn: o.T.SUBSCRIBE_CARD
        });
    },
    handleSubscribe(e) {
        var { action: t } = (0, s.g)(e);
        ('allAccept' !== t && 'allAuth' !== t) ||
            this.setData({
                noReplySubscribed: true
            });
    },
    handleSubscribeInfo(e) {
        var { allReject: t } = (0, s.g)(e);
        if (t) {
            if (this.noReplyTimer) {
                clearTimeout(this.noReplyTimer);
            }
            this.noReplyCardCnt = 3;
        }
    },
    handleEventListener() {
        s.J.listen(345, (e) => {
            var { orderCnt: t, orderAmount: s } = e;
            this.setData({
                showCustomeHeaderInfo: true,
                customerHeaderInfo: {
                    orderAmount: s,
                    orderCnt: t
                }
            });
        });
    },
    queryPersonalHomePageTagForChat() {
        var { toUserNo: e, isB: t } = this;
        t ||
            this.$baseRequest({
                url: '/api/ktt_gateway/chat/personal_home_page_tag/query',
                $c: true,
                $e: true,
                data: {
                    user_no: e
                }
            })
                .then((e) => {
                    var { followerCount: t, orderCount: a, soMuchBuyAgain: i, oldCaptain: r, hasAfsEntry: o } = (null == e ? void 0 : e.result) || {};
                    var n = [];
                    t || a ? (n = [t ? '团成员' + (0, s.fJ)(t, true) : '', a ? '跟团人次' + (0, s.fJ)(a, true) : '']) : (i || r) && (n = [i, r]);
                    this.setData({
                        topLabelList: n.filter((e) => !!e),
                        hasAfsEntry: o
                    });
                })
                .catch(s.e);
    },
    queryShowContactTeamEntry() {
        var { toUserNo: e, selfRole: t } = this;
        this.$baseRequest({
            url: '/api/ktt_gateway/user/biz/vm/hide_cas_chat_entry',
            $c: true,
            $e: true,
            data: {
                user_no: e,
                self_role: t
            }
        })
            .then((e) => {
                var { hideEntry: t } = (null == e ? void 0 : e.result) || {};
                this.setData({
                    hideEntry: t
                });
            })
            .catch(s.e);
    },
    navToConcatOfficial() {
        (0, s.es)();
    }
});
</script>
<style>
page {
    background: #ededed;
    height: 100%;
    width: 100%;
}
v,
view {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
.b0m {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
    width: 100%;
}
.fjh {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding-left: 104rpx;
}
.fjh .fji {
    flex-grow: 1;
}
.fjh .fgx {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 320rpx;
}
.fjh .fgx.fjj {
    font-size: 34rpx;
    line-height: 44rpx;
}
.fjh .gb {
    flex-wrap: wrap;
    margin-top: 8rpx;
    overflow: hidden;
}
.fjh .gb,
.fjh .gb .lj {
    align-items: center;
    display: flex;
    height: 30rpx;
}
.fjh .gb .lj {
    background: rgba(255, 103, 34, 0.1);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 22rpx;
    line-height: 1;
    padding: 0 6rpx;
}
.fjh .gb .lj:not(:first-child) {
    margin-left: 8rpx;
}
.fjh .fjk {
    height: 64rpx;
    position: absolute;
    width: 84rpx;
}
.fjl {
    flex-direction: column;
    padding-left: 144rpx;
    width: 100vw;
}
.fjl,
.fjl .fjm {
    align-items: center;
    display: flex;
    justify-content: center;
}
.fjl .fjm {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    height: 36rpx;
    line-height: 36rpx;
    margin-bottom: 6rpx;
    overflow: hidden;
    text-align: center;
    width: 100%;
}
.fjl .fjm .j2 {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fjl .fjm .fjn {
    border-left: 1px solid hsla(0, 0%, 61%, 0.6);
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 30rpx;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 12rpx;
    padding-left: 11rpx;
    padding-right: 6rpx;
}
.fjl .fjo {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: center;
    text-align: center;
}
.fjl .fjp {
    margin-left: 12rpx;
}
.fjl .fjp,
.fjl .fjq {
    color: #58595b;
    font-size: 22rpx;
    font-weight: 400;
    height: 22rpx;
    line-height: 22rpx;
}
.ac0 {
    align-items: center;
    color: #acacac;
    display: flex;
    font-size: 26rpx;
    height: 80rpx;
    justify-content: center;
    width: 100%;
}
.message-scroll-view {
    background: #ededed;
}
.message-scroll-view .message-item {
    padding-top: 40rpx;
    width: 750rpx;
}
.message-scroll-view .fjr,
.message-scroll-view .record-is-left {
    display: flex;
    margin: 0 24rpx;
}
.message-scroll-view .fjr {
    flex-direction: column;
    justify-content: flex-end;
}
.message-scroll-view .fjr .fjs {
    display: flex;
    justify-content: flex-end;
}
.message-scroll-view .fjr .fjt {
    color: #9c9c9c;
    font-size: 12px;
    padding-right: 104rpx;
    padding-top: 8rpx;
    text-align: right;
}
.message-scroll-view .h {
    border-radius: 10rpx;
    display: inline-block;
    height: 80rpx;
    width: 80rpx;
}
.message-scroll-view .fju {
    align-items: center;
    border-radius: 8rpx;
    color: #acacac;
    display: flex;
    flex-wrap: wrap;
    font-size: 26rpx;
    justify-content: center;
    line-height: 32rpx;
    padding: 0 32rpx;
    text-align: center;
    word-break: break-all;
}
.fjv {
    background-color: #f9f9f9;
    bottom: 0;
    position: fixed;
    width: 100%;
}
.fjv .fil {
    align-items: center;
    display: flex;
    font-size: 0;
    min-height: 120rpx;
    padding-left: 24rpx;
    padding-right: 20rpx;
    position: relative;
}
.fjv .fil .fjw .fjx {
    background-color: #fff;
    border-radius: 10rpx;
    display: block;
}
.fjv .fil .fjw .fjx textarea {
    margin: 16rpx 0rpx;
}
.fjv .fil .fjy {
    height: 64rpx;
    overflow: hidden;
    width: 64rpx;
}
.fjv .fil .ekr {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 30rpx;
    height: 30px;
    line-height: 30px;
    margin-left: 18rpx;
    text-align: center;
    width: 110rpx;
}
.fjv .fjz {
    margin-left: 22rpx;
}
.fjv .fj0 {
    margin-left: 19rpx;
}
.fj1 {
    border-radius: 8rpx;
    box-sizing: initial;
    caret-color: #94eb69;
    font-size: 32rpx;
    line-height: 31rpx;
    padding: 24rpx;
}
.fj1.fj2 {
    width: 500rpx;
}
.fj1.fj3 {
    width: 446rpx;
}
.fjy image {
    height: 64rpx;
    width: 64rpx;
}
.fjy:last-child {
    margin-right: 0;
}
.fj4 {
    overflow: hidden;
    position: relative;
}
.fj5 {
    height: 100%;
}
.ar8 {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
}
.fj6 {
    height: 100%;
    position: relative;
    text-align: justify;
}
.lx {
    align-items: center;
    bottom: 24rpx;
    display: flex;
    justify-content: center;
    position: absolute;
    width: 100%;
}
.lx .ly {
    background-color: rgba(0, 0, 0, 0.12);
    border-radius: 50%;
    height: 14rpx;
    margin-right: 20rpx;
    width: 14rpx;
}
.lx .ly:last-of-type {
    margin-right: 0;
}
.lx .ly.fj7 {
    background-color: rgba(0, 0, 0, 0.5);
}
.fj8 {
    display: inline-block;
    padding: 32rpx 0 32rpx 48rpx;
    vertical-align: middle;
}
.fj8:nth-child(4n) {
    padding-right: 46rpx;
}
.fj8 .fj9 {
    align-items: center;
    display: flex;
    flex-direction: column;
    width: 128rpx;
}
.fj8 .fj_ {
    background: #fff;
    border-radius: 30rpx;
    height: 128rpx;
    padding: 32rpx;
    position: relative;
    width: 128rpx;
}
.fj8 .d4 {
    color: #7b7b7b;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 14rpx;
    text-align: center;
    white-space: nowrap;
}
.fj8:active .fj- {
    display: inline-block;
}
.fj- {
    height: 64rpx;
    width: 64rpx;
}
.fka {
    align-items: center;
    background: #ededed;
    display: flex;
    flex-direction: row;
    height: 92rpx;
    overflow-x: scroll;
    padding-left: 24rpx;
}
.fka > v,
.fka > view {
    flex-shrink: 0;
}
.fka .fkb,
.fka .fkc,
.fka .fkd,
.fka .fke,
.fka .fkf,
.fka .fkg,
.fka .fkh {
    align-items: center;
    background: #fff;
    border-radius: 30rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 28rpx;
    margin-right: 16rpx;
    width: 192rpx;
}
.fka .fkg {
    width: 244rpx;
}
.fka .fkg::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b544.png.slim.png');
    background-position: 50%;
}
.fka .fkf::before,
.fka .fkg::before {
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: block;
    height: 36rpx;
    margin-right: 10rpx;
    width: 36rpx;
}
.fka .fkf::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/025a.png.slim.png');
}
.fka .fkc::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6c2f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: block;
    height: 36rpx;
    margin-right: 10rpx;
    width: 36rpx;
}
.fka .fke {
    margin-left: 0;
    width: 248rpx;
}
.fka .fke::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0641.png.slim.png');
}
.fka .fkb::before,
.fka .fke::before {
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: block;
    height: 36rpx;
    margin-right: 10rpx;
    width: 36rpx;
}
.fka .fkb::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1b4a.png.slim.png');
}
.fka .fkd {
    position: relative;
}
.fka .fkd .nl {
    background-color: #ff6722;
    border-radius: 50%;
    height: 15rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 15rpx;
}
.fka .fkd::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1b4a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: block;
    height: 36rpx;
    margin-right: 10rpx;
    width: 36rpx;
}
.fka .fkh {
    width: 272rpx;
}
.fka .fkh::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7256.png');
}
.fka .fkh::before,
.fki::before {
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: block;
    height: 36rpx;
    margin-right: 10rpx;
    width: 36rpx;
}
.fki::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/94ea.png.slim.png');
}
.fkj {
    align-items: center;
    background: #fff;
    border-radius: 30rpx;
    color: #58595b;
    display: flex;
    flex-direction: row;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    margin-right: 20rpx;
    text-align: center;
    width: 192rpx;
}
.fkj .fkk {
    height: 36rpx;
    margin-left: 16rpx;
    width: 36rpx;
}
.fkj .fkl {
    color: #58595b;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
    width: 129rpx;
}
.au {
    align-items: center;
    background-color: #fff;
    border-radius: 100px 0 0 100px;
    display: flex;
    height: 72rpx;
    justify-content: center;
    position: absolute;
    right: 0;
    width: 190rpx;
}
.au .by2 {
    height: 32rpx;
    width: 32rpx;
}
.au .aw,
.au .by2 {
    margin-right: 8rpx;
}
.au .aw {
    color: #151516;
    line-height: 1;
}
.au .aw,
.euo {
    font-size: 28rpx;
}
.euo {
    border-bottom: 1px solid rgba(0, 0, 0, 0.031);
    color: #58595b;
    line-height: 28rpx;
    padding: 34rpx 0;
}
.euo,
.fkm {
    text-align: center;
}
.fkm {
    color: #9c9c9c;
    font-size: 24rpx;
    width: 100%;
}
</style>
