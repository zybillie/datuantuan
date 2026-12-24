<template>
    <view>
        <v
            @tap.native="Ln"
            :class="'ewy ' + (idx === 0 ? 'ctp' : '') + ' ' + (conversation.isCollected ? 'htg' : '')"
            v-if="conversation.message && conversation.convInfo && conversation.convInfo.name"
        >
            <v class="e9">
                <j externalClass="h">
                    <g lazyLoad externalStyle="width:100%;height:100%;" :src="conversation.convInfo.avatar"></g>
                </j>
                <b4 dot externalClass="e5b" v-if="tools.noDisturbUser(conversation.convUid, noDisturbUserList) && conversation.convInfo.unreadCount > 0"></b4>
                <b4
                    :content="conversation.convInfo.unreadCount > 99 ? '99+' : conversation.convInfo.unreadCount || 1"
                    externalClass="nl"
                    v-else-if="conversation.convInfo.unreadCount > 0"
                ></b4>
            </v>
            <v :class="'fn6 custom-chat-detail ' + (idx === 0 ? 'ctp' : '')">
                <v class="ew2">
                    <v class="fn7">
                        <text class="g4">{{ conversation.convInfo.name }}</text>
                        <v class="hth">
                            <v
                                :class="item.scene === SCENE_TAG.HELP_PROMOTION ? 'fjn' : 'hti'"
                                :style="'color:' + item.title_color + ';' + 'background-color:' + item.background_color + ';'"
                                v-if="SCENE_TAG_MAP[item.scene].showRole === role"
                                v-for="(item, index) in userTags"
                                :key="index"
                            >
                                <g externalClass="c56" :src="item.icon_url" v-if="item.icon_url"></g>

                                <text style="white-space: nowrap">{{ item.title }}</text>
                            </v>
                        </v>
                    </v>
                    <v class="cl_" v-if="conversation.message.type === MESSAGE_TYPE.TEXT && tools.isVideo(conversation.message.content)">[视频]</v>
                    <v class="cl_" v-else-if="conversation.message.type === MESSAGE_TYPE.TEXT || conversation.message.type === MESSAGE_TYPE.RICH_TEXT">
                        <text v-if="conversation.message.templateName === 'ktt_auto_reply_card'">[自动回复]</text>
                        <wt exClsHighlight="a4t" :keyword="keyword" :text="conversation.message.content" v-else></wt>
                    </v>
                    <v class="cl_" v-else-if="conversation.message.type === MESSAGE_TYPE.IMAGE">[图片]</v>
                    <v class="cl_" v-else-if="conversation.message.type === MESSAGE_TYPE.CARD && conversation.message.content === '团详卡片'">[团购链接]</v>
                    <v class="cl_" v-else-if="conversation.message.type === MESSAGE_TYPE.CARD && conversation.message.content === '订单卡片'">[订单链接]</v>
                    <v
                        class="cl_"
                        v-else-if="
                            conversation.message.type === MESSAGE_TYPE.FLOOR_CARD ||
                            conversation.message.type === MESSAGE_TYPE.CARD ||
                            conversation.message.type === MESSAGE_TYPE.LEGO
                        "
                    >
                        [{{ conversation.message.content }}]
                    </v>
                    <v class="cl_" v-else-if="conversation.message.type === MESSAGE_TYPE.WITHDRAW_MSG || conversation.message.type === 1002">
                        {{
                            conversation.convUid === conversation.message.from.hostId || conversation.convUid === conversation.message.from.uid
                                ? '对方撤回了一条消息'
                                : '您撤回了一条消息'
                        }}
                    </v>
                    <v class="cl_" v-else-if="conversation.message.type === MESSAGE_TYPE.ENTERPRISE_WECHAT">嗨~团长已开通【微信客服】,可点击链接立即发起咨询喔~</v>
                    <v class="cl_" v-else>{{ conversation.message.content }}</v>
                </v>
                <v class="k4">
                    <text class="d1" v-if="conversation.message.time">{{ conversation.message.time }}</text>
                    <g
                        externalClass="fn8"
                        src="https://promotion.pddpic.com/promo/ktt/wx/b555.png.slim.png"
                        v-if="tools.noDisturbUser(conversation.convUid, noDisturbUserList)"
                    ></g>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import b4 from '../../../../e/p/a';
import wt from '../../../../e/b4/g/a';
import j from '../../../../e/b6/b';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var s = require('../../../../c');
(0, s.p)({
    externalClasses: ['custom-chat-detail'],
    p: {
        conversation: [3, {}],
        idx: [1, 0],
        keyword: [0, ''],
        noDisturbUserList: [4, []],
        userTags: [4, []],
        role: [0, '']
    },
    d: {
        MESSAGE_TYPE: s.h_,
        SCENE_TAG: s.h$,
        SCENE_TAG_MAP: s.i0
    },
    m: {
        Ln() {
            this.t('onClickChat', {
                conversation: this.conversation
            });
        }
    }
});
</script>
<style></style>
