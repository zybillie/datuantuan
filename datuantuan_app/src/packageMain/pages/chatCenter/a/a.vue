<template>
    <view>
        <v class="tc">
            <v @tap.native="nh($event, { item: options[0] })" class="item" :data-item="options[0]" v-if="msgboxChatInfo.hasLeaderConversation">
                <v :class="'t ' + (currentRoleType == 'isB' ? 'h7' : '')">
                    <v class="htf">
                        <b4 pureText :content="msgboxChatInfo.csUnreadCount > 999 ? '999+' : msgboxChatInfo.csUnreadCount">我是团长</b4>
                    </v>
                </v>
            </v>
            <v @tap.native="nh($event, { item: options[1] })" class="item" :data-item="options[1]" v-if="msgboxChatInfo.hasMemberConversation">
                <v :class="'t ' + (currentRoleType == 'isC' ? 'h7' : '')">
                    <v class="htf">
                        <b4 pureText :content="msgboxChatInfo.visitorUnreadCount > 999 ? '999+' : msgboxChatInfo.visitorUnreadCount">我是团员</b4>
                    </v>
                </v>
            </v>
            <v
                @tap.native="nh($event, { item: options[2] })"
                class="item"
                :data-item="options[2]"
                v-if="msgboxChatInfo.hasLeaderConversation || msgboxChatInfo.hasMemberConversation"
            >
                <v :class="'t ' + (currentRoleType == 'isS' ? 'h7' : '')">
                    <v class="htf">
                        <b4 pureText :content="msgboxChatInfo.innerNoticeUnreadCount > 999 ? '999+' : msgboxChatInfo.innerNoticeUnreadCount">{{ options[2].text }}</b4>
                    </v>
                </v>
                <v class="hte" :style="tabCount == 2 ? 'right:26%' : 'right: 13%'" v-if="tabCount > 1 && showSystemTip && hasHotCake">每日爆款榜单</v>
            </v>
        </v>
    </view>
</template>

<script>
import b4 from '../../../../e/p/a';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
var i = {
    isB: 4820826,
    isC: 4820827,
    isS: 4820828
};
(0, t.p)({
    b: [
        (0, t.bI)({
            mapState: {
                msgboxChatInfo: t.hZ
            },
            options: {
                updateOrigin: false
            }
        })
    ],
    p: {
        isSelf: [2, true],
        options: [4, []],
        currentRoleType: [
            0,
            '',
            function (t) {
                this.imprTracking(t);
            }
        ],
        showChatSettingTips: [2, false],
        msgboxChatInfo: [
            3,
            {},
            function (t) {
                if (t) {
                    var i = 1;
                    if (t.hasLeaderConversation) {
                        i += 1;
                    }
                    if (t.hasMemberConversation) {
                        i += 1;
                    }
                    this.s({
                        tabCount: i
                    });
                }
            }
        ],
        showSystemTip: [2, false],
        hasHotCake: [2, false]
    },
    d: {
        tabCount: 1
    },
    m: {
        nh(i) {
            var { item: s } = (0, t.g)(i);
            if ('isS' === s.type) {
                this.t('closeSystemTips');
            }
            this.t('chooseChange', {
                item: s
            });
        },
        cancel() {
            this.t('cancel');
        },
        imprTracking(t) {
            this.$impr({
                page_el_sn: i[t]
            });
        }
    }
});
</script>
<style></style>
