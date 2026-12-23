<template>
    <view>
        <r style="display: contents">
            <el usePlace title="自动回复设置"></el>
            <v @tap.native="goToDetail($event, { id: item.id })" class="ack" :data-id="item.id" v-for="(item, index) in SETTING_LIST" :key="index">
                <v class="apx">
                    <v class="t">{{ item.title }}</v>
                    <v class="by2">
                        <text class="d4">{{ REPLY_STATUS.ON === item.replyStatus ? '已启用' : '未启用 ' }}</text>
                        <v class="d"></v>
                    </v>
                </v>

                <v class="dl">{{ item.desc }}</v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var o = require('../../c');
var r = require('../../$/aq');
var { setAutoReplyInfo: i, setNeedFetch: s } = o.y;
var n = (0, t.bI)({
    mapState: (e) => ({
        autoReplyInfo: e.chatAutoReply.autoReplyInfo,
        SETTING_LIST: (0, o.O)(e)
    }),
    mapDispatch: {
        setAutoReplyInfo: i,
        setNeedFetch: s
    }
});
(0, t.f_)({
    pageProperties: o.L,
    behaviors: [
        (0, r.i)(
            {},
            {
                chatAutoReplySet: o.v
            }
        ),
        n
    ],
    initProperties: {
        hostUserNo: ''
    },
    data: {
        REPLY_STATUS: o.N
    },
    methods: {
        onSignIn() {
            this.initQuery();
            this.init();
        },
        initQuery() {
            var { owner_user_no: e } = this.$query;
            this.hostUserNo = decodeURIComponent(e);
        },
        init: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, o.J),
                            {},
                            {
                                data: {
                                    hostUserNo: that.hostUserNo
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    var { result: o = {}, success: i = false, errorMsg: s = '获取自动回复信息失败，请稍后重试' } = e || {};
                    return (0, t.D)(function () {
                        if (!i) {
                            return (0, t.f)(
                                (0, t.aj)({
                                    title: s,
                                    icon: 'none'
                                }),
                                function () {
                                    (0, t.dy)();
                                }
                            );
                        }
                        that.setAutoReplyInfo(o);
                        that.setNeedFetch(false);
                    });
                }
            );
        }),
        goToDetail(e) {
            var { id: o } = (0, t.g)(e);
            this.$addNextShowCallback(() => {
                this.init();
            });
            (0, t.O)({
                url: t.L.chatAutoReplySetting,
                params: {
                    owner_user_no: this.hostUserNo,
                    auto_reply_cur_key: o
                }
            });
        }
    }
});
</script>
<style>
.ack {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding: 32rpx;
}
.ack .apx {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16rpx;
}
.ack .apx .t {
    color: #151516;
    font-size: 32rpx;
}
.ack .apx .by2 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
}
.ack .apx .by2 .d4 {
    margin-right: 8rpx;
}
.ack .dl {
    color: #9c9c9c;
    font-size: 28rpx;
}
</style>
