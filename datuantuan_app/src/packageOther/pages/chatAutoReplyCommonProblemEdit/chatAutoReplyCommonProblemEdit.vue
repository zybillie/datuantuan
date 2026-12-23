<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="faqId ? '修改常见问题' : '添加常见问题'"></el>
            <v class="fje">
                <v class="t">问题</v>
                <input @input="PK" class="y4" :placeholder="question.length ? '' : '请输入问题（10字以内）'" :value="question" />
                <v class="fl"></v>
                <v class="t">回复</v>
                <textarea autoHeight @input="PJ" class="aq7" maxlength="210" placeholder="请输入自动回复内容" :value="answer"></textarea>
                <v class="y5">{{ answer.length }}/200</v>
            </v>
            <v class="hk">
                <v class="jr">
                    <v @tap.native="handleCancel" class="u6">{{ showDelete ? '移除' : '取消' }}</v>
                    <v @tap.native="handleSubmit" class="x4">保存</v>
                </v>
                <t :default="16" style="width: 100%"></t>
            </v>
            <t :default="0"></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../c');
var s = require('../../$/az');
var i = require('../../$/aq');
require('../../../n/bh/a');
var { setNeedFetch: n, setCurrentReplyInfo: r } = a.y;
var o = (0, t.bI)({
    mapState: (e) => ({
        currentReplyInfo: e.chatAutoReply.currentReplyInfo
    }),
    mapDispatch: {
        setCurrentReplyInfo: r,
        setNeedFetch: n
    }
});
(0, t.f_)({
    pageProperties: a.z,
    behaviors: [
        (0, i.i)(
            {},
            {
                chatAutoReplySet: a.v
            }
        ),
        o
    ],
    data: {
        editType: {
            0: '添加常见问题',
            1: '修改常见问题'
        },
        question: '',
        answer: '',
        faqId: '',
        currentReplyInfo: {},
        showDelete: false
    },
    methods: {
        onSignIn() {
            this.initQuery();
            this.PI();
        },
        initQuery() {
            var { auto_reply_problem_faq_id: e, show_delete: t } = this.$query;
            this.s({
                faqId: e,
                showDelete: !!t
            });
        },
        PI: (0, t._)(function () {
            var that = this;
            if (that.faqId) {
                return (0, t.f)(
                    that.$baseRequest(
                        e(
                            e({}, a.s),
                            {},
                            {
                                data: {
                                    faq_ids: [that.faqId]
                                }
                            }
                        )
                    ),
                    function (e) {
                        var { result: t, success: a = false } = e;
                        if (a) {
                            var { faqList: i = [] } = t;
                            var { question: n = '', answer: r = '' } = i[0];
                            that.s({
                                question: n,
                                answer: r
                            });
                        } else {
                            that.$showToast({
                                title: '获取失败，请稍后重试',
                                icon: 'none'
                            });
                        }
                    }
                );
            }
        }),
        PJ(e) {
            var { value: a } = (0, t.g)(e);
            if (a.length > 200) {
                a = a.substring(0, 200);
                this.$showToast({
                    title: '自动回复不可超过200字哦',
                    icon: 'none'
                });
            }
            this.s({
                answer: a
            });
        },
        PK(e) {
            for (var { value: a } = (0, t.g)(e); a.length > 10; ) {
                var i = (0, s.g)(a, 10);
                a = (0, s.g)(a, i.length - 1).join('');
                this.$showToast({
                    title: '问题字数不超过10字哦',
                    icon: 'none'
                });
            }
            this.s({
                question: a
            });
        },
        validator() {
            var { question: e, answer: t } = this;
            if (e) {
                if (t) {
                    return true;
                }
                this.$showToast({
                    title: '请输入自动回复哦',
                    icon: 'none'
                });
            } else {
                this.$showToast({
                    title: '请输入问题哦',
                    icon: 'none'
                });
            }
        },
        handleSubmit: (0, t._)(function () {
            var that = this;
            if (that.validator()) {
                var {
                    question: i,
                    answer: n,
                    faqId: r,
                    currentReplyInfo: { faqList: o = [] }
                } = that;
                var u = r ? a.B : a.D;
                return (0, t.f)(
                    that.$baseRequest(
                        e(
                            e({}, u),
                            {},
                            {
                                data: {
                                    question: i,
                                    answer: n,
                                    faq_id: r || void 0
                                }
                            }
                        )
                    ),
                    function (a) {
                        var { success: u = false } = a || {};
                        if (u) {
                            (0, t.K)({
                                type: 'chat_auto_reply',
                                tags: {
                                    chatAutoReply: 'problemEdit'
                                }
                            });
                            if (o.findIndex((e) => e.faqId === r) > -1) {
                                that.setNeedFetch(true);
                                var d = (0, t.dB)(o);
                                var f = d.find((e) => e.faqId === r);
                                f.question = i;
                                f.answer = n;
                                that.setCurrentReplyInfo(
                                    e(
                                        e({}, that.currentReplyInfo),
                                        {},
                                        {
                                            faqList: d
                                        }
                                    )
                                );
                            }
                            (0, t.dy)();
                        }
                    }
                );
            }
        }),
        delete() {
            var { currentReplyInfo: a = {}, faqId: s } = this;
            var { faqList: i } = a;
            var n = i.findIndex((e) => s === e.faqId);
            if (n > -1) {
                var r = (0, t.dB)(i);
                r.splice(n, 1);
                this.setNeedFetch(true);
                this.setCurrentReplyInfo(
                    e(
                        e({}, this.currentReplyInfo),
                        {},
                        {
                            faqList: r
                        }
                    )
                );
            }
        },
        handleCancel() {
            if (this.showDelete) {
                this.delete();
            }
            (0, t.dy)();
        }
    }
});
</script>
<style>
.fje {
    background-color: #fff;
    padding: 32rpx;
}
.fje .t {
    color: #151516;
    font-size: 32rpx;
    margin-bottom: 20rpx;
}
.fje .aq7 {
    min-height: 160rpx;
    width: 100%;
}
.fje .y4 {
    margin-bottom: 35rpx;
}
.fje .y5 {
    color: #9c9c9c;
    font-size: 30rpx;
    text-align: right;
}
.fje .fl {
    border-bottom: 1px solid #ededed;
    height: 1px;
    margin-bottom: 31rpx;
}
.hk {
    background: #fff;
    bottom: 0;
    flex-wrap: wrap;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.hk,
.hk .jr {
    display: flex;
}
.hk .jr {
    width: 100%;
}
.hk .jr .u6,
.hk .jr .x4 {
    align-items: center;
    background: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
}
.hk .jr .u6 {
    background: #fff;
    flex-grow: 1;
    margin-right: 20rpx;
}
.hk .jr .x4 {
    background: var(--theme-color-green, #07c160);
    color: #fff;
    flex-grow: 1;
}
</style>
