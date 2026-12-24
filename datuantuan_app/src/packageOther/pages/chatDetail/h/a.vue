<template>
    <view>
        <p slow :show="quicklyReplyShow">
            <v class="hvw" slot="body">
                <v class="hvy">
                    <scroll-view scrollX style="height: 104rpx; width: 640rpx; white-space: nowrap">
                        <v
                            @tap.native="selectGroupAction($event, { item })"
                            class="hv0"
                            :data-item="item"
                            v-if="!(item.quickReplyMessageVolist.length == 0 && index == 0)"
                            v-for="(item, index) in quickReplyGroupVolist"
                            :key="index"
                        >
                            <v :class="'flp ' + (item.groupId === selectedGroup.groupId ? 'h7' : '')">{{ item.groupName }}</v>

                            <v :class="'hv1 ' + (item.groupId === selectedGroup.groupId ? 'h7' : '')"></v>
                        </v>
                    </scroll-view>
                    <v @tap.native="nvToEditGroup" class="hvz"></v>
                </v>
                <scroll-view scrollY style="height: 70vh; width: 100vw; white-space: nowrap">
                    <v class="hv2" v-for="(item, index) in selectedGroup.quickReplyMessageVolist" :key="index">
                        <v @tap.native="sendMsg($event, { item })" class="flg" :data-item="item">{{ item.messageContent }}</v>

                        <v @tap.native="sendMsg($event, { item })" class="hv3" :data-item="item">发送</v>
                    </v>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
require('../../../../n/bh/a');
var s = require('../../../c');
(0, t.p)({
    p: {
        quicklyReplyShow: [
            2,
            false,
            function (e, t) {
                if (e) {
                    this.reqQuickReply();
                }
            }
        ]
    },
    d: {
        selectedGroup: {},
        recentlyMsg: {},
        quickReplyGroupVolist: []
    },
    lifetimes: {
        ready() {},
        detached() {}
    },
    m: {
        reqQuickReply: (0, t._)(function () {
            var that = this;
            return (0, t.G)(
                (0, t.o)(
                    function () {
                        return (0, t.f)(
                            (0, t.b)(
                                e(
                                    e({}, s.a2),
                                    {},
                                    {
                                        data: {}
                                    }
                                )
                            ),
                            function (e) {
                                e = (0, t.k)(e || {}, 'result.quickReplyGroupVolist');
                                var s = 0;
                                if (0 === ((0, t.k)(e, '0.quickReplyMessageVolist') || []).length) {
                                    s = 1;
                                }
                                if (e) {
                                    that.s({
                                        quickReplyGroupVolist: e,
                                        recentlyMsg: e[s] || []
                                    });
                                    var { selectedGroup: r } = that;
                                    r.groupName ||
                                        that.s({
                                            selectedGroup: e[s]
                                        });
                                }
                            }
                        );
                    },
                    function () {
                        (0, t.h)({
                            title: '快捷回复请求失败，请重新打开',
                            icon: 'none'
                        });
                    }
                )
            );
        }),
        sendMsg: (0, t._)(function (i) {
            var that = this;
            var { item: u = {} } = (0, t.g)(i);
            var { messageId: l } = u;
            var { recentlyMsg: n = {} } = that;
            return (0, t.d)(
                function () {
                    if (l) {
                        return (0, t.G)(
                            (0, t.o)(function () {
                                return (0, t.f)(
                                    (0, t.b)(
                                        e(
                                            e({}, s.a3),
                                            {},
                                            {
                                                data: {
                                                    message_id: l
                                                }
                                            }
                                        )
                                    ),
                                    function () {
                                        (0, t.K)({
                                            type: 'quickly_reply_send_msg',
                                            tags: {
                                                quicklyReplySendMsg: true
                                            }
                                        });
                                    }
                                );
                            }, t.q)
                        );
                    }
                },
                function () {
                    if (l && u && n.quickReplyMessageVolist) {
                        var e = n.quickReplyMessageVolist.filter((e) => e.messageId !== l) || [];
                        if (e.length >= 10) {
                            e = e.slice(0, 9);
                        }
                        e.unshift(u);
                        that.s({
                            'recentlyMsg.quickReplyMessageVolist': e
                        });
                        that.s({
                            'quickReplyGroupVolist[0]': n
                        });
                    }
                    that.t('sendMsg', u.messageContent);
                }
            );
        }),
        nvToEditGroup(e) {
            (0, t.O)({
                url: t.L.editReplyMsg,
                params: {}
            });
            this.t('closeQuicklyReplyPanel');
        },
        selectGroupAction(e) {
            var { item: s } = (0, t.g)(e);
            this.s({
                selectedGroup: s
            });
        }
    }
});
</script>
<style>
.hvw {
    background: #fff;
    height: calc(70vh + 104rpx);
    width: 750rpx;
}
.hvw .hvy {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    position: relative;
    width: 100%;
}
.hvw .hvy .hvz {
    background: #fff;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3950.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 48rpx;
    box-shadow: -2px -1px 6px #eee;
    height: 104rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 104rpx;
}
.hvw .hv0 {
    display: inline-block;
    font-size: 32rpx;
    height: 104rpx;
    padding: 0rpx 30rpx;
    position: relative;
}
.hvw .hv0 .flp {
    color: #151516;
    height: 100rpx;
    line-height: 100rpx;
    white-space: nowrap;
}
.hvw .hv0 .hv1 {
    height: 4rpx;
}
.hvw .hv0 .flp.h7 {
    color: #07c160;
}
.hvw .hv0 .hv1.h7 {
    background-color: #07c160;
    height: 4rpx;
}
.hvw .hv2 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    height: 128rpx;
    justify-content: space-between;
}
.hvw .hv2 .flg {
    color: #58595b;
    flex: 1;
    overflow: hidden;
    padding-left: 30rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hvw .hv2 .flg,
.hvw .hv2 .hv3 {
    font-size: 28rpx;
    font-weight: 400;
    height: 128rpx;
    line-height: 128rpx;
}
.hvw .hv2 .hv3 {
    color: #07c160;
    flex-grow: 0;
    flex-shrink: 0;
    text-align: center;
    width: 130rpx;
}
</style>
