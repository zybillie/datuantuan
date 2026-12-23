<template>
    <view>
        <r style="display: contents">
            <el usePlace title="消息接收人"></el>
            <block v-if="isLoaded">
                <v class="fm_ fnb" v-if="onlineDivideList.length">
                    <v @tap.native="forwardChatMemberSetting($event, { type: ROLE_TYPE.ONLINE_DIVIDE })" class="fm-" :data-type="ROLE_TYPE.ONLINE_DIVIDE">
                        <v class="left">
                            <v class="t">消息接收人</v>
                            <v class="dl">当您设置的接收人在线时，将接收到团员消息</v>
                        </v>
                        <v class="right">
                            共{{ onlineDivideList.length }}人
                            <a src="/static/packageOther/pages/messageReceiveOverview/wx/e78a.png" vClass="e_"></a>
                        </v>
                    </v>
                    <v class="fna">
                        <a :src="item.avatar" vClass="h" v-for="(item, index) in onlineDivideList" :key="index"></a>
                    </v>
                </v>
                <v class="fm_" v-if="offlineList.length">
                    <v @tap.native="forwardChatMemberSetting($event, { type: ROLE_TYPE.OFFLINE })" class="fm-" :data-type="ROLE_TYPE.OFFLINE">
                        <v class="left">
                            <v class="t">离线消息接收人</v>
                            <v class="dl">团长和管理员均不在小程序及pc端聊天环境时时，消息将分配给您设置的人</v>
                        </v>
                        <v class="right">
                            共{{ offlineList.length }}人
                            <a src="/static/packageOther/pages/messageReceiveOverview/wx/e78a.png" vClass="e_"></a>
                        </v>
                    </v>
                    <v class="fna">
                        <a :src="item.avatar" vClass="h" v-for="(item, index) in offlineList" :key="index"></a>
                    </v>
                </v>
            </block>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../$/a5');
var a = require('../../c');
require('../../../n/bh/a');
var r = {
    OFFLINE: 1,
    ONLINE_DIVIDE: 2
};
(0, t.p)({
    pageProperties: a.aY,
    data: {
        ROLE_TYPE: r,
        offlineList: [],
        onlineDivideList: [],
        isLoaded: false
    },
    onSignIn() {
        this.queryMembersList();
    },
    onShow() {
        if (this.$hasShow) {
            this.queryMembersList();
        }
    },
    queryMembersList: (0, e._)(function () {
        var that = this;
        return (0, e.G)(
            (0, e.o)(
                function () {
                    return (0, e.f)(
                        that.$baseRequest({
                            url: '/api/ktt_chat/cs_manager/granted/role/list',
                            $c: true,
                            $e: true,
                            data: {
                                role_types: [r.OFFLINE, r.ONLINE_DIVIDE]
                            }
                        }),
                        function (a) {
                            var i = (0, e.k)(a || {}, 'result.csManagerRoleMap.' + r.OFFLINE);
                            var s = (0, e.k)(a || {}, 'result.csManagerRoleMap.' + r.ONLINE_DIVIDE);
                            that.setData({
                                offlineList: i || [].slice(0, 12),
                                onlineDivideList: s || [].slice(0, 12),
                                isLoaded: true
                            });
                        }
                    );
                },
                function () {
                    that.$showToast({
                        title: '系统异常，请稍后重试',
                        icon: 'none'
                    });
                }
            )
        );
    }),
    forwardChatMemberSetting(t) {
        var { type: a } = (0, e.g)(t);
        (0, e.T)({
            pageName: 'ktt_chat_manager_new',
            params: {
                chat_manager_type: a
            }
        });
    }
});
</script>
<style>
.fm_ {
    background-color: #fff;
    padding: 32rpx;
}
.fm_ .fm- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    width: 100%;
}
.fm_ .fm- .left .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.fm_ .fm- .left .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 16rpx;
    max-width: 508rpx;
}
.fm_ .fm- .right {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    line-height: 30rpx;
}
.fm_ .fm- .right .e_ {
    height: 48rpx;
    margin-left: 10rpx;
    width: 28rpx;
}
.fm_ .fna {
    background-color: rgba(0, 0, 0, 0.04);
    flex-wrap: wrap;
    margin-top: 32rpx;
    min-height: 128rpx;
    padding: 0 24rpx 24rpx;
    width: 686rpx;
}
.fm_ .fna,
.fm_ .fna .h {
    border-radius: 8rpx;
    display: flex;
}
.fm_ .fna .h {
    height: 80rpx;
    margin-right: 24rpx;
    margin-top: 24rpx;
    width: 80rpx;
}
.fnb {
    margin-bottom: 28rpx;
}
</style>
