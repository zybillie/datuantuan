<template>
    <view>
        <v :class="'fgu ' + (isLeft ? 'azt' : '')">
            <v class="fgw" v-if="sourceUserInfo.name && selfRole != GROUP_MEMBER && !isLeft">
                {{ messageItem.from.uid === messageItem.from.hostId ? '团长-' + sourceUserInfo.name : '管理员-' + sourceUserInfo.name }}
            </v>
            <v class="fgx" v-if="selfRole === GROUP_MEMBER && isLeft && csNicknameSet">{{ sourceUserInfo.name }}</v>
            <v @longpress.native="hD" :class="'fgz ' + (messageItem.from.userType === selfRole ? 'fg1' : '')" v-if="messageItem.type === MESSAGE_TYPE.TEXT && !videoUrl">
                <v class="fgv" v-if="isLeft"></v>
                <v class="fgy" v-else></v>
                <block v-for="(item, index) in messageItem.parsedComment || parsedComment" :key="index">
                    <text style="word-break: break-word" v-if="item.type === 1">
                        <text class="fg0" v-if="messageItem.templateName === 'ktt_auto_reply_card'">[自动回复]</text>
                        {{ item.content }}
                    </text>

                    <v :style="'display: inline-block; width: ' + lineHeight + 'px; height: ' + lineHeight + 'px'" v-if="item.type === 2">
                        <v
                            :class="'__' + item.imageClass"
                            :style="'background-image: url(' + emojiSource + ');transform-origin: 0 0; transform: scale(' + lineHeight / 64 + ');'"
                        ></v>
                    </v>
                </block>
                <pz
                    @handleLongpress="hD"
                    @switchMsgWithdrawOperation="hE"
                    :chatTextLinkWhite="chatTextLinkWhite"
                    :idx="idx"
                    :isLeft="isLeft"
                    :messageItem="messageItem"
                    :show="showMessageItemOperator"
                ></pz>
            </v>
            <py
                :bigCommanderUserNo="bigCommanderUserNo"
                @handleLongpress="hD"
                @send="send"
                @switchMsgWithdrawOperation="hE"
                :idx="idx"
                :isLeft="isLeft"
                :messageItem="messageItem"
                :selfRole="selfRole"
                :showMessageItemOperator="showMessageItemOperator"
                v-else-if="
                    messageItem.type === MESSAGE_TYPE.CARD ||
                    messageItem.type === MESSAGE_TYPE.FLOOR_CARD ||
                    messageItem.type === MESSAGE_TYPE.ENTERPRISE_WECHAT ||
                    messageItem.type === MESSAGE_TYPE.LEGO
                "
            ></py>
            <v @longpress.native="hD" @tap.native="showVideo" class="b4b" v-else-if="messageItem.type === MESSAGE_TYPE.TEXT && videoUrl">
                <a mode="aspectFit" :src="videoCover || defaultVideoCover" vClass="ix"></a>
                <a src="/static/packageOther/b/d/wx/e98b.png" vClass="ea"></a>
                <v class="fg6">
                    <a mode="aspectFill" :src="videoCover || defaultVideoCover" vClass="iy"></a>
                </v>
                <pz
                    noCopy
                    @handleLongpress="hD"
                    @switchMsgWithdrawOperation="hE"
                    :idx="idx"
                    :isLeft="isLeft"
                    :messageItem="messageItem"
                    :show="showMessageItemOperator & !isLeft"
                ></pz>
            </v>
            <v style="position: relative" v-else-if="messageItem.type === MESSAGE_TYPE.IMAGE">
                <p0
                    @longpress.native="hD($event, { url: messageItem.content })"
                    @load="imgLoad($event, { url: messageItem.content })"
                    @tap.native="handleviewImg($event, { url: messageItem.content })"
                    :data-url="messageItem.content"
                    externalClass="fg2"
                    :src="messageItem.content + '?imageMogr2/strip%7CimageView2/2/w/300/q/60'"
                    :style="'height:' + messageItem.info.height + 'rpx;width:' + messageItem.info.width + 'rpx'"
                ></p0>
                <pz
                    noCopy
                    @handleLongpress="hD"
                    @switchMsgWithdrawOperation="hE"
                    :idx="idx"
                    :isLeft="isLeft"
                    :messageItem="messageItem"
                    :show="showMessageItemOperator & !isLeft"
                ></pz>
            </v>
            <v :class="'fg7 ' + (isLeft ? 'fg8' : '')" v-if="messageItem.type === MESSAGE_TYPE.RICH_TEXT && messageItem.info.content.length">
                <v class="fgv" v-if="isLeft"></v>
                <v class="fgy" v-else></v>
                <v class="fg9" v-for="(item, index) in messageItem.info.content" :key="index">
                    <v class="t" v-if="item.type === 'text'">{{ item.text }}</v>

                    <v
                        @tap.native="handleClickMenuItem($event, { clickAction: item.clickAction, menuText: item.text, showText: item.clickShowText })"
                        class="fg_"
                        :data-click-action="item.clickAction"
                        :data-menu-text="item.text"
                        :data-show-text="item.clickShowText"
                        v-if="item.type === 'menu_item'"
                    >
                        {{ item.text }}
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import py from '../e/c';
import pz from '../f/a';
import p0 from '../c/a';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
require('../../../n/bh/a');
var t = require('../../c');
(0, e.p)({
    b: [t.m],
    p: {
        messageItem: [
            3,
            {},
            function (e) {
                if (e && e.type === t.M.TEXT) {
                    if (e.content.includes('QTCZX')) {
                        var i = e.content.split('#')[1];
                        var r = JSON.parse(i);
                        var a = r.video_url || '';
                        var s = r.cover.cover_url || '';
                        this.s({
                            videoUrl: a,
                            videoCover: s
                        });
                    } else if (!e.parsedComment) {
                        var o = this.parseEmoji(e.content);
                        this.s({
                            parsedComment: o
                        });
                    }
                } else {
                    if (e && e.type === t.M.CARD) {
                        this.formatShowPrice(e);
                    }
                }
            }
        ],
        chatTextLinkWhite: [3, {}],
        sourceUserInfo: [3, {}],
        parseEmoji: [5, () => {}],
        selfRole: [1, 0],
        query: [3, {}],
        userInfo: [3, {}],
        isLeft: [2, false],
        csNicknameSet: [2, false],
        showMessageItemOperator: [2, false],
        idx: [1, -1],
        bigCommanderUserNo: [0, '']
    },
    d: {
        MESSAGE_TYPE: t.M,
        GROUP_MEMBER: t.G,
        lineHeight: 24,
        emojiSource: 'https://promotion.pddpic.com/promo/ktt/wx/6b9b.png.slim.png',
        parsedComment: [],
        videoUrl: '',
        videoCover: '',
        defaultVideoCover: e.X
    },
    lifetimes: {
        attached() {},
        detached() {}
    },
    m: {
        handleviewImg(t) {
            var { url: i } = (0, e.g)(t);
            e.w.previewImage({
                current: i,
                urls: [i] || []
            });
        },
        imgLoad() {
            this.$hideLoading();
        },
        formatShowPrice(t) {
            var i;
            var r = (0, e.k)(t, 'info.templateList[0].element.linkUrl') || '{}';
            try {
                i = JSON.parse(r).showPrice;
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                i = false;
            }
            (0, e.c5)(t, 'info.templateList[0].element.showPrice', i);
            this.s({
                messageItem: t
            });
        },
        showVideo() {
            var { videoCover: e, videoUrl: t } = this;
            this.t('showVideo', {
                videoCover: e,
                videoUrl: t
            });
        },
        handleClickMenuItem(i) {
            var { clickAction: r = {}, showText: a = true, menuText: s } = (0, e.g)(i);
            var { messageItem: { templateName: o = '' } = {}, selfRole: m } = this;
            (0, e.K)({
                type: 'chat_click_menu_item',
                tags: {
                    chatClickMenuItem: o
                }
            });
            if (o !== t.C.KTT_CS_AUTO_REPLY_RICH_TEXT || m !== t.b) {
                var c = (0, e.k)(r, 'params.webKey') || '';
                var n = (0, e.k)(r, 'params.methodName') || '';
                var l = (0, e.k)(r, 'params.methodParam') || '';
                if (c) {
                    if (/^https?:\/\//.test(c)) {
                        (0, e.O)({
                            url: e.L.web,
                            params: {
                                src: c
                            }
                        });
                    } else {
                        (0, e.O)({
                            url: c
                        });
                    }
                } else {
                    if (a) {
                        this.t('handleClickMenuItem', {
                            methodName: n,
                            methodParam: l,
                            menuText: s
                        });
                    }
                }
                this.$click({
                    page_el_sn: t.R,
                    extParams: {
                        question_name: l
                    }
                });
                (0, e.K)({
                    type: 'robot_msg_click',
                    tags: {
                        robotMsgClick: 'true'
                    }
                });
            }
        },
        send(e) {
            var { clickAction: t } = e.detail;
            this.t('sendCardMsgFunc', {
                clickAction: t
            });
        }
    }
});
</script>
<style>
.__e2_02,
.__e2_04,
.__e2_05,
.__e2_06,
.__e2_09,
.__e2_11,
.__e2_12,
.__e2_14,
.__smiley_0,
.__smiley_1,
.__smiley_10,
.__smiley_11,
.__smiley_12,
.__smiley_13,
.__smiley_14,
.__smiley_15,
.__smiley_17,
.__smiley_18,
.__smiley_19,
.__smiley_2,
.__smiley_20,
.__smiley_21,
.__smiley_22,
.__smiley_23,
.__smiley_25,
.__smiley_26,
.__smiley_27,
.__smiley_28,
.__smiley_29,
.__smiley_3,
.__smiley_30,
.__smiley_31,
.__smiley_313,
.__smiley_314,
.__smiley_315,
.__smiley_316,
.__smiley_317,
.__smiley_318,
.__smiley_319,
.__smiley_32,
.__smiley_320,
.__smiley_321,
.__smiley_322,
.__smiley_33,
.__smiley_34,
.__smiley_36,
.__smiley_37,
.__smiley_38,
.__smiley_39,
.__smiley_4,
.__smiley_40,
.__smiley_41,
.__smiley_42,
.__smiley_44,
.__smiley_45,
.__smiley_46,
.__smiley_47,
.__smiley_48,
.__smiley_49,
.__smiley_5,
.__smiley_50,
.__smiley_51,
.__smiley_52,
.__smiley_54,
.__smiley_55,
.__smiley_56,
.__smiley_57,
.__smiley_6,
.__smiley_60,
.__smiley_61,
.__smiley_62,
.__smiley_63,
.__smiley_64,
.__smiley_65,
.__smiley_66,
.__smiley_67,
.__smiley_68,
.__smiley_7,
.__smiley_70,
.__smiley_74,
.__smiley_75,
.__smiley_76,
.__smiley_78,
.__smiley_79,
.__smiley_8,
.__smiley_80,
.__smiley_81,
.__smiley_82,
.__smiley_83,
.__smiley_84,
.__smiley_85,
.__smiley_89,
.__smiley_9,
.__smiley_92,
.__smiley_93,
.__smiley_94,
.__smiley_95,
.__u1F381,
.__u1F389,
.__u1F47B,
.__u1F4AA,
.__u1F602,
.__u1F604,
.__u1F612,
.__u1F614,
.__u1F61D,
.__u1F631,
.__u1F633,
.__u1F637,
.__u1F64F {
    background-repeat: no-repeat;
    display: inline-block;
}
.__e2_02 {
    background-position: -66px 0;
}
.__e2_02,
.__e2_04 {
    height: 64px;
    width: 64px;
}
.__e2_04 {
    background-position: -462px -396px;
}
.__e2_05 {
    background-position: 0-66px;
}
.__e2_05,
.__e2_06 {
    height: 64px;
    width: 64px;
}
.__e2_06 {
    background-position: -66px -66px;
}
.__e2_09 {
    background-position: -132px 0;
}
.__e2_09,
.__e2_11 {
    height: 64px;
    width: 64px;
}
.__e2_11 {
    background-position: -132px -66px;
}
.__e2_12 {
    background-position: 0-132px;
}
.__e2_12,
.__e2_14 {
    height: 64px;
    width: 64px;
}
.__e2_14 {
    background-position: -66px -132px;
}
.__smiley_0 {
    background-position: -132px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_1 {
    background-position: -660px -594px;
    height: 64px;
    width: 63px;
}
.__smiley_10 {
    background-position: -198px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_11 {
    background-position: -198px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_12 {
    background-position: 0-198px;
    height: 64px;
    width: 64px;
}
.__smiley_13 {
    background-position: -66px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_14 {
    background-position: -132px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_15 {
    background-position: -198px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_17 {
    background-position: -264px 0;
    height: 64px;
    width: 64px;
}
.__smiley_18 {
    background-position: -264px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_19 {
    background-position: -264px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_2 {
    background-position: -264px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_20 {
    background-position: 0-264px;
    height: 64px;
    width: 64px;
}
.__smiley_21 {
    background-position: -66px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_22 {
    background-position: -132px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_23 {
    background-position: -198px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_25 {
    background-position: -264px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_26 {
    background-position: -330px 0;
    height: 64px;
    width: 64px;
}
.__smiley_27 {
    background-position: -330px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_28 {
    background-position: -330px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_29 {
    background-position: -330px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_3 {
    background-position: -330px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_30 {
    background-position: 0-330px;
    height: 64px;
    width: 64px;
}
.__smiley_31 {
    background-position: -66px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_313 {
    background-position: -132px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_314 {
    background-position: -198px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_315 {
    background-position: -264px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_316 {
    background-position: -330px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_317 {
    background-position: -396px 0;
    height: 64px;
    width: 64px;
}
.__smiley_318 {
    background-position: -396px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_319 {
    background-position: -396px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_32 {
    background-position: -396px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_320 {
    background-position: -396px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_321 {
    background-position: -396px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_322 {
    background-position: 0-396px;
    height: 64px;
    width: 64px;
}
.__smiley_33 {
    background-position: -66px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_34 {
    background-position: -132px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_36 {
    background-position: -198px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_37 {
    background-position: -264px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_38 {
    background-position: -330px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_39 {
    background-position: -396px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_4 {
    background-position: -462px 0;
    height: 64px;
    width: 64px;
}
.__smiley_40 {
    background-position: -462px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_41 {
    background-position: -462px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_42 {
    background-position: -462px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_44 {
    background-position: -462px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_45 {
    background-position: -462px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_46 {
    background-position: 0 0;
    height: 64px;
    width: 64px;
}
.__smiley_47 {
    background-position: 0-462px;
    height: 64px;
    width: 64px;
}
.__smiley_48 {
    background-position: -66px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_49 {
    background-position: -132px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_5 {
    background-position: -198px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_50 {
    background-position: -264px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_51 {
    background-position: -330px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_52 {
    background-position: -396px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_54 {
    background-position: -462px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_55 {
    background-position: -528px 0;
    height: 64px;
    width: 64px;
}
.__smiley_56 {
    background-position: -528px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_57 {
    background-position: -528px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_6 {
    background-position: -528px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_60 {
    background-position: -528px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_61 {
    background-position: -528px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_62 {
    background-position: -528px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_63 {
    background-position: -528px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_64 {
    background-position: 0-528px;
    height: 64px;
    width: 64px;
}
.__smiley_65 {
    background-position: -66px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_66 {
    background-position: -132px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_67 {
    background-position: -198px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_68 {
    background-position: -264px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_7 {
    background-position: -330px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_70 {
    background-position: -396px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_74 {
    background-position: -462px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_75 {
    background-position: -528px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_76 {
    background-position: -594px 0;
    height: 64px;
    width: 64px;
}
.__smiley_78 {
    background-position: -594px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_79 {
    background-position: -594px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_8 {
    background-position: -594px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_80 {
    background-position: -594px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_81 {
    background-position: -594px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_82 {
    background-position: -594px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_83 {
    background-position: -594px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_84 {
    background-position: -594px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_85 {
    background-position: 0-594px;
    height: 64px;
    width: 64px;
}
.__smiley_89 {
    background-position: -66px -594px;
    height: 64px;
    width: 64px;
}
.__smiley_9 {
    background-position: -132px -594px;
    height: 64px;
    width: 64px;
}
.__smiley_92 {
    background-position: -198px -594px;
    height: 64px;
    width: 64px;
}
.__smiley_93 {
    background-position: -264px -594px;
    height: 64px;
    width: 64px;
}
.__smiley_94 {
    background-position: -330px -594px;
    height: 64px;
    width: 64px;
}
.__smiley_95 {
    background-position: -396px -594px;
    height: 64px;
    width: 64px;
}
.__u1F381 {
    background-position: -462px -594px;
}
.__u1F381,
.__u1F389 {
    height: 64px;
    width: 64px;
}
.__u1F389 {
    background-position: -528px -594px;
}
.__u1F47B {
    background-position: -594px -594px;
}
.__u1F47B,
.__u1F4AA {
    height: 64px;
    width: 64px;
}
.__u1F4AA {
    background-position: -660px 0;
}
.__u1F602 {
    background-position: -660px -66px;
}
.__u1F602,
.__u1F604 {
    height: 64px;
    width: 64px;
}
.__u1F604 {
    background-position: -660px -132px;
}
.__u1F612 {
    background-position: -660px -198px;
}
.__u1F612,
.__u1F614 {
    height: 64px;
    width: 64px;
}
.__u1F614 {
    background-position: -660px -264px;
}
.__u1F61D {
    background-position: -660px -330px;
}
.__u1F61D,
.__u1F631 {
    height: 64px;
    width: 64px;
}
.__u1F631 {
    background-position: -660px -396px;
}
.__u1F633 {
    background-position: -660px -462px;
}
.__u1F633,
.__u1F637 {
    height: 64px;
    width: 64px;
}
.__u1F637 {
    background-position: -198px 0;
}
.__u1F64F {
    background-position: -660px -528px;
    height: 64px;
    width: 64px;
}
.fgu {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
}
.fgu.azt {
    align-items: flex-start;
}
.fgu .fgv {
    border: 12rpx solid transparent;
    border-right-color: #fff;
    left: -22rpx;
    margin-top: 30rpx;
    position: absolute;
    top: 0rpx;
}
.fgu .fgw,
.fgu .fgx {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
    margin-bottom: 8rpx;
    margin-right: 20rpx;
    max-width: 266rpx;
    overflow: hidden;
    text-align: right;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fgu .fgx {
    margin-left: 20rpx;
    margin-right: 0;
    text-align: left;
}
.fgu .fgy {
    border: 12rpx solid transparent;
    border-left-color: #94eb69;
    margin-top: 30rpx;
    position: absolute;
    right: -22rpx;
    top: 0rpx;
}
.fgu .fgz {
    align-items: center;
    background-color: #fff;
    border-radius: 5rpx;
    border-radius: 8rpx;
    display: flex;
    flex-wrap: wrap;
    font-size: 34rpx;
    line-height: 42rpx;
    margin: 0 24rpx;
    max-width: 500rpx;
    padding: 24rpx;
    position: relative;
    word-break: break-all;
}
.fgu .fg0 {
    color: #0c8bcc;
}
.fgu .fg1 {
    background: #94eb69;
}
.fgu .fg2 {
    border-radius: 8rpx;
    margin: 0 24rpx;
    max-height: 280rpx;
    max-width: 280rpx;
}
.fgu .left {
    left: 24rpx;
}
.fgu .b4b {
    background: #d0d0d0;
    border-radius: 8rpx;
    height: 270rpx;
    margin: 0 24rpx;
    position: relative;
    width: 157rpx;
}
.fgu .b4b .ea {
    height: 76rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 76rpx;
    z-index: 10;
}
.fgu .b4b .ix {
    bottom: 0;
    height: 100%;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    width: 100%;
    z-index: 7;
}
.fgu .b4b .fg6 {
    height: 270rpx;
    overflow: hidden;
    position: relative;
    width: 157rpx;
}
.fgu .b4b .fg6 .iy {
    bottom: 0;
    filter: blur(10rpx);
    height: 100%;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    width: 100%;
    z-index: 2;
}
.fgu .fg7 {
    background: #94eb69;
    border-radius: 8rpx;
    margin: 0 24rpx;
    padding: 14rpx 0 0 20rpx;
    position: relative;
    width: 446rpx;
}
.fgu .fg7.fg8 {
    background: #fff;
}
.fgu .fg7 .fg9 {
    font-size: 32rpx;
    line-height: 44rpx;
}
.fgu .fg7 .fg9 .t {
    color: #000;
    padding-bottom: 10rpx;
    padding-right: 20rpx;
    word-break: break-all;
}
.fgu .fg7 .fg9 .fg_ {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: rgba(0, 118, 255, 0.9);
    display: flex;
    padding: 12rpx 20rpx 12rpx 0;
}
</style>
