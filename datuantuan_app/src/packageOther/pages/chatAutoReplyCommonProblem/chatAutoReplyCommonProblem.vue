<template>
    <view>
        <r style="display: contents">
            <el usePlace title="常见问题"></el>
            <v class="fi-">
                <v class="bxr">
                    <v class="fja" v-for="(item, index) in faqList" :key="index">
                        <v @tap.native="select($event, { faqid: item.faqId, idx: index })" class="left" :data-faqid="item.faqId" :data-idx="index">
                            <m :select="selectedListMap[item.faqId]"></m>
                            <v class="fjb">
                                <v class="bxs">{{ item.question }}</v>
                                <v class="fjc">{{ item.answer }}</v>
                            </v>
                        </v>

                        <v @tap.native="PH($event, { faqid: item.faqId })" class="ak4" :data-faqid="item.faqId">删除</v>

                        <v @tap.native="PG($event, { faqid: item.faqId })" class="ak4" :data-faqid="item.faqId">修改</v>
                    </v>
                </v>
                <v class="fjd">
                    <v @tap.native="PG" class="ax2">
                        <v class="d21"></v>
                        <text class="c2o">新增常见问题</text>
                    </v>
                </v>
                <v class="hk">
                    <v @tap.native="handleSubmit" class="lf">确认(已选{{ selectedList.length }})</v>
                    <t :default="32"></t>
                </v>
                <t :default="0"></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../c');
var s = require('../../$/aq');
require('../../../n/bh/a');
var { setNeedFetch: r, setCurrentReplyInfo: n } = a.y;
var i = (0, t.bI)({
    mapState: (e) => ({
        currentReplyInfo: e.chatAutoReply.currentReplyInfo
    }),
    mapDispatch: {
        setCurrentReplyInfo: n,
        setNeedFetch: r
    }
});
(0, t.f_)({
    pageProperties: a.r,
    behaviors: [
        (0, s.i)(
            {},
            {
                chatAutoReplySet: a.v
            }
        ),
        i
    ],
    data: {
        faqList: [],
        selectedListMap: {},
        selectedList: [],
        currentReplyInfo: {
            faqList: [],
            replyId: ''
        }
    },
    methods: {
        onSignIn: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.PF(), function () {
                that.initSelectedList();
            });
        }),
        PF: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.$baseRequest(e({}, a.s)), function (e) {
                var { result: { faqList: t = [] } = {}, success: a } = e || {};
                if (a) {
                    that.s({
                        faqList: t
                    });
                }
            });
        }),
        initSelectedList() {
            var {
                currentReplyInfo: { faqList: e }
            } = this;
            var t = {};
            e.forEach((e) => {
                t[e.faqId] = e;
            });
            this.s({
                selectedListMap: t,
                selectedList: Object.keys(t)
            });
        },
        PG(e) {
            if (20 === this.faqList.length) {
                return this.$showToast({
                    title: '最多添加20个常见问题哦',
                    icon: 'none'
                });
            }
            var { faqid: a } = (0, t.g)(e);
            this.$addNextShowCallback(() => {
                this.PF();
            });
            (0, t.O)({
                url: t.L.chatAutoReplyCommonProblemEdit,
                params: {
                    auto_reply_problem_faq_id: a
                }
            });
        },
        select(e) {
            var { faqid: a, idx: s } = (0, t.g)(e);
            var { selectedListMap: r, faqList: n } = this;
            if (r[a]) {
                delete r[a];
            } else {
                r[a] = n[s];
            }
            var i = Object.keys(r);
            if (i.length > 5) {
                this.$showToast({
                    title: '最多选择5个常见问题哦～',
                    icon: 'none'
                });
                return void delete r[a];
            }
            this.s({
                selectedListMap: r,
                selectedList: i
            });
        },
        handleSubmit: (0, t._)(function () {
            var that = this;
            var { currentReplyInfo: { replyId: r, textContent: n, replyStatus: i } = {}, selectedListMap: c } = that;
            return (0, t.D)(function () {
                if (r) {
                    return (0, t.f)(
                        that.$baseRequest(
                            e(
                                e({}, a.w),
                                {},
                                {
                                    data: {
                                        reply_id: r,
                                        reply_status: i,
                                        text_content: n,
                                        faq_ids: that.selectedList
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var { success: a = false } = e || {};
                            if (a) {
                                (0, t.K)({
                                    type: 'chat_auto_reply',
                                    tags: {
                                        chatAutoReply: 'problemListSave'
                                    }
                                }),
                                    that.setNeedFetch(true),
                                    (0, t.dy)();
                            } else {
                                that.$showToast({
                                    title: '保存失败，请稍后重试',
                                    icon: 'none'
                                });
                            }
                        }
                    );
                }
                that.setCurrentReplyInfo(
                    e(
                        e({}, that.currentReplyInfo),
                        {},
                        {
                            faqList: Object.values(c)
                        }
                    )
                );
                that.setNeedFetch(false);
                (0, t.dy)();
            });
        }),
        PH: (0, t._)(function (s) {
            var that = this;
            var { faqid: n } = (0, t.g)(s);
            return (0, t.f)(
                that.$showModal({
                    content: '确定删除么',
                    showCancel: true,
                    cancelText: '取消',
                    confirmText: '确定'
                }),
                function (s) {
                    return (0, t.D)(function () {
                        if (s.confirm) {
                            return (0, t.f)(
                                that.$baseRequest(
                                    e(
                                        e({}, a.x),
                                        {},
                                        {
                                            data: {
                                                faq_id: n
                                            }
                                        }
                                    )
                                ),
                                function (a) {
                                    var { success: s = false } = a || {};
                                    return (0, t.D)(function () {
                                        if (s) {
                                            var {
                                                currentReplyInfo: { replyId: a }
                                            } = that;
                                            if (a) {
                                                that.setNeedFetch(true);
                                            }
                                            var {
                                                currentReplyInfo: { faqList: i = [] }
                                            } = that;
                                            var c = i.findIndex((e) => e.faqId === n);
                                            if (c > -1) {
                                                var o = (0, t.dB)(i);
                                                o.splice(c, 1);
                                                that.setCurrentReplyInfo(
                                                    e(
                                                        e({}, that.currentReplyInfo),
                                                        {},
                                                        {
                                                            faqList: o
                                                        }
                                                    )
                                                );
                                            }
                                            return (0, t.f)(that.PF(), function () {
                                                that.initSelectedList();
                                            });
                                        }
                                    });
                                }
                            );
                        }
                    });
                }
            );
        })
    }
});
</script>
<style>
.fi- {
    padding-bottom: 200rpx;
}
.fi- .bxr {
    background: #fff;
}
.fi- .bxr .fja {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.fi- .bxr .fja .left {
    display: flex;
    flex-grow: 1;
    padding: 32rpx 0 32rpx 32rpx;
}
.fi- .bxr .fja .left .fjb {
    margin-left: 18rpx;
}
.fi- .bxr .fja .left .fjb .bxs {
    color: #151516;
    font-size: 30rpx;
}
.fi- .bxr .fja .left .fjb .fjc {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 24rpx;
    white-space: pre-wrap;
}
.fi- .bxr .fja .ak4 {
    color: #9c9c9c;
    font-size: 30rpx;
    padding: 32rpx 32rpx 32rpx 0;
    white-space: nowrap;
}
.fi- .fjd {
    background-color: #fff;
    display: flex;
    padding: 18rpx 32rpx;
}
.fi- .fjd .ax2 {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 6rpx;
    display: flex;
    height: 60rpx;
    justify-content: center;
    padding: 0 16rpx;
}
.fi- .d21 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9d45.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-right: 8rpx;
    width: 24rpx;
}
.fi- .c2o {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    line-height: 28rpx;
}
.fi- .hk {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
}
.fi- .hk .lf {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    width: 702rpx;
}
</style>
