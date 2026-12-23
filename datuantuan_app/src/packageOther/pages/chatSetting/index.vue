<template>
    <view>
        <r style="display: contents">
            <el usePlace title="客服管理"></el>
            <v class="fku" v-if="isB && fromBannerSetting">
                <v @tap.native="gotoChatSystemGuide" class="fkv">
                    了解客服聊天系统使用方法，及时处理售后信息
                    <text>立即查看</text>
                </v>
                <v @tap.native="nvToEditGroup" class="des" style="border: none">
                    <text class="t">快捷回复设置</text>
                    <v class="right">
                        <v class="d"></v>
                    </v>
                </v>
                <v @tap.native="forwardAutoReplySetting" class="des">
                    <text class="t">自动回复设置</text>
                    <v class="right">
                        <b4 dot pureText externalClass="nl" v-if="!showChatAutoReplyTips"></b4>
                        <v class="d"></v>
                    </v>
                </v>
                <v @tap.native="forwardChatSetting" class="des">
                    <text class="t">
                        消息接收人设置
                        <text class="abm">推荐</text>
                    </text>
                    <v class="right">
                        <b4 dot pureText externalClass="nl" v-if="!showChatManagerTips"></b4>
                        <v class="d"></v>
                    </v>
                </v>
                <v @tap.native="forwardChatTransfer" class="des">
                    <text class="t">
                        会话转移设置
                        <text class="abm">推荐</text>
                    </text>
                    <v class="right">
                        <b4 dot pureText externalClass="nl" v-if="!showChatTransferTips"></b4>
                        <v class="d"></v>
                    </v>
                </v>
                <v @tap.native="forwardCustomerServiceStatistics" class="des">
                    <text class="t">客服数据统计</text>
                    <v class="right">
                        <b4 dot pureText externalClass="nl" v-if="!showCustomerServiceStatistics"></b4>
                        <v class="d"></v>
                    </v>
                </v>
                <v @tap.native="forwardAfterSalesTel" class="des" v-if="!proxyUserNo">
                    <text class="t">售后电话设置</text>
                    <v class="right">
                        <b4 dot pureText externalClass="nl" v-if="!showAfterSalesTelTips"></b4>
                        <v class="d"></v>
                    </v>
                </v>
            </v>
            <v class="ct0" style="border: none" v-if="!isB && !isS">
                <v class="left">
                    <v class="t">接收该团长的群发消息</v>
                    <v class="dl">开启后，可获得更多优质团购通知</v>
                </v>
                <switch @change="changeValue" :checked="receiveMsgActive" color="#07C160" style="scale: 0.88"></switch>
            </v>
            <v v-if="!fromBannerSetting">
                <block v-if="fromLeaf">
                    <v class="ct0" v-for="(item, index) in noDisturbList" :key="index">
                        <v class="left">
                            <v class="t">{{ item.name }}</v>
                            <v class="dl">开启后，此类通知将用红点显示，不显示未读数字</v>
                        </v>

                        <switch @change="changeNoDisturbValue" :checked="item.noDisturb" color="#07C160" :data-account-id="item.accountId" style="scale: 0.88"></switch>
                    </v>
                </block>
                <v class="ct0" v-else>
                    <v class="left">
                        <v class="t">消息免打扰</v>
                        <v class="dl" v-if="isS">开启后，此类通知将用红点显示，不显示未读数字</v>
                        <v class="dl" v-else>开启后该{{ isB ? '团员' : '团长' }}信息将不会通过公众号推送，且不计入未读数</v>
                    </v>
                    <switch @change="changeNoDisturbValue" :checked="noDisturbActive" color="#07C160" style="scale: 0.88"></switch>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var s = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
var r = require('../../$/gk');
var o = e(e({}, a.ab.NO_RECEIVE_GROUP, ['已开启接收该团长的群发消息', '不再接收该团长的群发消息']), a.ab.NO_DISTURB, ['开启免打扰', '关闭免打扰']);
(0, i.p)({
    pageProperties: a.aa,
    data: {
        accountId: '',
        ownerUserNo: '',
        oppositeUserNo: '',
        isB: false,
        isS: false,
        receiveMsgActive: false,
        showChatManagerTips: false,
        showChatAutoReplyTips: false,
        showCsNicknameTips: false,
        showChatTransferTips: false,
        showAfterSalesTelTips: false,
        noDisturbActive: false,
        fromBannerSetting: false,
        showCustomerServiceStatistics: false,
        proxyUserNo: '',
        fromLeaf: false,
        noDisturbList: []
    },
    isFinished: true,
    onLoad(t) {
        var { is_b: e, from_banner_setting: i, accountId: a, isS: r, noDisturbActive: o, fromLeaf: n } = t;
        var { owner_user_no: c, opposite_user_no: u } = t;
        c = decodeURIComponent(c);
        u = decodeURIComponent(u);
        this.setData({
            isB: !!e,
            isS: !!r,
            accountId: a,
            noDisturbActive: 'true' === o,
            fromLeaf: 'true' === n,
            ownerUserNo: c,
            oppositeUserNo: u,
            fromBannerSetting: i,
            proxyUserNo: this.$getCurrentProxyUserNo()
        });
        if ('true' === n) {
            s.J.listenOnce(347, (t) => {
                var e = (null == t ? void 0 : t.noDisturbList) || [];
                this.setData({
                    noDisturbList: e
                });
            });
        }
        r || this.fromBannerSetting || this.queryReceiveMsgStatus();
        if (!e) {
            (0, s.aq)({
                page_el_sn: 4617752
            });
        }
    },
    onUnload() {
        s.J.cancel(347);
    },
    onShow() {
        if (this.$query.is_b) {
            try {
                var e = s.w.getStorageSync('53');
                if (e) {
                    this.setData(t({}, e));
                }
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
        }
    },
    setChatSetting(i, a) {
        var r = t(t({}, s.w.getStorageSync('53')), {}, e({}, i, a));
        s.w.setStorageSync('53', r);
    },
    forwardChatSetting() {
        this.setChatSetting('showChatManagerTips', true);
        (0, s.O)({
            url: s.L.messageReceiveOverview
        });
    },
    forwardAutoReplySetting() {
        this.setChatSetting('showChatAutoReplyTips', true);
        (0, s.O)({
            url: s.L.chatAutoReplySettingList,
            params: {
                owner_user_no: this.ownerUserNo
            }
        });
    },
    nvToEditGroup() {
        (0, s.O)({
            url: s.L.editReplyMsg,
            params: {}
        });
    },
    queryReceiveMsgStatus() {
        var t = this.isB ? '/api/ktt_chat/switch/bis/batch_query/switch_status' : '/api/ktt_chat/switch/batch_query/switch_status';
        this.$baseRequest({
            url: t,
            convertToCamel: true,
            convertRequestToSnake: true,
            data: {
                managedUid: this.oppositeUserNo,
                switchTypeList: [a.ab.NO_RECEIVE_GROUP, a.ab.NO_DISTURB]
            }
        })
            .then((t) => {
                if (t.success) {
                    var e = (0, s.k)(t, 'result.userManagementSwitchStatusVolist') || [];
                    var i = e.filter((t) => t.switchType === a.ab.NO_RECEIVE_GROUP)[0].isOpened;
                    var r = e.filter((t) => t.switchType === a.ab.NO_DISTURB)[0].isOpened;
                    this.setData({
                        receiveMsgActive: i,
                        noDisturbActive: r
                    });
                }
            })
            .catch(s.e);
    },
    changeValue(t) {
        var { value: e } = t.detail;
        (0, s.y)({
            page_el_sn: 4617753,
            extParams: {
                switch_type: e ? '1' : '2'
            }
        });
        this.updateReceiveMsgStatus({
            activeStatus: e,
            type: a.ab.NO_RECEIVE_GROUP
        });
    },
    changeNoDisturbValue(t) {
        var { isS: e } = this;
        var { value: i } = t.detail;
        var { accountId: r } = (0, s.g)(t);
        if (e) {
            return this.setInnerNoticeAccountSwitch(i, r);
        }
        this.updateReceiveMsgStatus({
            activeStatus: i,
            type: a.ab.NO_DISTURB
        });
    },
    updateReceiveMsgStatus: (0, s._)(function (t) {
        var { activeStatus: e, type: i } = t;
        var that = this;
        if (that.isFinished) {
            that.isFinished = false;
            var { oppositeUserNo: r, isB: n } = that;
            return (0, s.n)(
                (0, s.o)(
                    function () {
                        var t = n ? '/api/ktt_chat/switch/bis/update/switch_status' : '/api/ktt_chat/switch/update/switch_status';
                        return (0, s.f)(
                            that.$baseRequest({
                                url: t,
                                convertToCamel: true,
                                convertRequestToSnake: true,
                                data: {
                                    managedUid: r,
                                    switchType: i,
                                    isOpened: e
                                }
                            }),
                            function (t) {
                                if (t.success) {
                                    var a = o[i];
                                    var [r, n] = a;
                                    (0, s.h)({
                                        title: e ? r : n,
                                        icon: 'none'
                                    });
                                }
                            }
                        );
                    },
                    function () {
                        (0, s.h)({
                            title: '请稍后重试',
                            icon: 'none'
                        });
                    }
                ),
                function () {
                    that.isFinished = true;
                }
            );
        }
    }),
    setInnerNoticeAccountSwitch: (0, s._)(function (e, i) {
        var that = this;
        if (void 0 === i) {
            i = that.accountId;
        }
        return (0, s.G)(
            (0, s.o)(
                function () {
                    return (0, s.f)(
                        that.$baseRequest(
                            t(
                                t({}, a.ac),
                                {},
                                {
                                    convertRequestToSnake: true,
                                    data: {
                                        accountId: i,
                                        opened: e,
                                        switchType: 1
                                    }
                                }
                            )
                        ),
                        function (t) {
                            if (t.success) {
                                (0, s.h)({
                                    title: e ? '开启免打扰' : '关闭免打扰',
                                    icon: 'none'
                                });
                                s.J.trigger(278, {
                                    accountId: i,
                                    noDisturbActive: e
                                });
                            }
                        }
                    );
                },
                function () {
                    (0, s.h)({
                        title: '请稍后重试',
                        icon: 'none'
                    });
                }
            )
        );
    }),
    gotoChatSystemGuide() {
        (0, s.O)({
            url: s.L.web,
            params: {
                src: '' + (0, s.c6)() + r.h.chatSystemGuide,
                set_share: 1,
                share_title: '点击即懂的客服系统讲解',
                share_img: 'https://promotion.pddpic.com/promo/ktt/wx/8348.png.slim.png'
            }
        });
    },
    forwardChatTransfer() {
        this.setChatSetting('showChatTransferTips', true);
        (0, s.O)({
            url: s.L.chatTransfer
        });
    },
    forwardCustomerServiceStatistics() {
        this.setChatSetting('showCustomerServiceStatistics', true);
        (0, s.T)({
            pageName: 'ktt_customer_service_data_statistics'
        });
    },
    forwardAfterSalesTel() {
        this.setChatSetting('showAfterSalesTelTips', true);
        (0, s.O)({
            url: s.L.afterSalesTel
        });
    }
});
</script>
<style>
.fku {
    background: #fff;
}
.fku .fkv {
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 13px;
    justify-content: space-between;
    line-height: 17px;
    padding: 9px 16px;
}
.fku .fkv text {
    color: #9c9c9c;
}
.fku .des {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    width: 100%;
}
.fku .des .t {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
    margin-left: 32rpx;
}
.fku .des .t .abm {
    background-color: rgba(7, 193, 96, 0.12);
    color: #07c160;
    float: right;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 8rpx;
    text-align: center;
    width: 64rpx;
}
.fku .des .d {
    margin-right: 32rpx;
}
.fku .des .right {
    align-items: center;
    display: flex;
}
.fku .des .nl {
    margin-right: 32rpx;
}
.ct0 {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    padding: 32rpx 20rpx 32rpx 32rpx;
    width: 100%;
}
.ct0:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
}
.ct0 .left .t {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.ct0 .left .dl {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 16rpx;
    max-width: 564rpx;
}
</style>
