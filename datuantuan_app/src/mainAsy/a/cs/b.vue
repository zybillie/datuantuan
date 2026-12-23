<template>
    <view>
        <e useNew log="9957372" v-if="show">
            <c @close="close" closeType="inner">
                <v class="bxp">
                    <v class="t">用户调研</v>
                    <v class="bxq" v-if="!hasCompleted">
                        <v class="bxr">
                            <v class="bxs" v-for="(item, index) in questionList" :key="index">
                                <v class="bxt">
                                    {{ QUESTION_MAP[item.qid] }}
                                    <text class="arj">({{ item.maxSelectCnt === 1 ? '单选' : '多选' }}）</text>
                                </v>

                                <v class="answer-list" v-if="item.qid === 1106">
                                    <v
                                        @tap.native="fz($event, { maxSelectCnt: item.maxSelectCnt, qid: item.qid, type: answerItem.type, val: answerItem.optId })"
                                        :class="'bxu ' + (tools.checkSelect(selectMap[item.qid] || [], answerItem.optId) ? 'gu' : '')"
                                        :data-max-select-cnt="item.maxSelectCnt"
                                        :data-qid="item.qid"
                                        :data-type="answerItem.type"
                                        :data-val="answerItem.optId"
                                        v-for="(answerItem, index1) in item.options"
                                        :key="index1"
                                    >
                                        {{ answerItem.content }}
                                    </v>
                                    <v class="bxv" v-if="showQuesInput[item.qid]">
                                        <input
                                            @input="fB"
                                            class="y4"
                                            cursorSpacing="40"
                                            :data-qid="item.qid"
                                            maxlength="20"
                                            placeholder="请输入"
                                            placeholderClass="aam"
                                            :value="extraInput[item.qid]"
                                        />
                                    </v>
                                </v>

                                <v class="answer-list" v-if="item.qid === 1104">
                                    <v
                                        @tap.native="fz($event, { maxSelectCnt: item.maxSelectCnt, qid: item.qid, type: answerItem.type, val: answerItem.optId })"
                                        :class="'cbn ' + (tools.checkSelect(selectMap[item.qid] || [], answerItem.optId) ? 'gu' : '')"
                                        :data-max-select-cnt="item.maxSelectCnt"
                                        :data-qid="item.qid"
                                        :data-type="answerItem.type"
                                        :data-val="answerItem.optId"
                                        v-for="(answerItem, index1) in item.options"
                                        :key="index1"
                                    >
                                        {{ answerItem.content }}
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v class="ha">
                            <v @tap.native="handleSubmit" :class="'btn ' + (allQuesIsAnswer ? '' : 'ab')">确定</v>
                        </v>
                    </v>
                </v>
            </c>
        </e>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import __wtu_imp_e from '../../../e/b1/b';
import __wtu_imp_t from '../../../e/b4/a/a';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/a');
var e = require('../../../c');
var s = {
    fz(s) {
        var { val: i, qid: r, type: a, maxSelectCnt: n } = (0, e.g)(s);
        var u = this.selectMap[r] || [];
        var o = u.includes(i);
        if (n > 1) {
            if (u.length >= n && !o) {
                return void this.$showToast({
                    title: '最多只能选择' + n + '项'
                });
            }
            u = o ? u.filter((t) => t !== i) : u.concat(i);
        } else {
            u = [i];
        }
        var h = this.customInputOptions[r] || [];
        if (1 === a) {
            h = h.includes(i) ? h : h.concat(i);
        }
        this.setData(
            t(
                t({}, 'selectMap.' + r, u),
                'showQuesInput.' + r,
                u.some((t) => h.includes(t))
            )
        );
        this.fA();
        this.customInputOptions[r] = h;
    },
    fA() {
        var { questionList: t, selectMap: e, curStep: s = 0 } = this;
        var i = (1 / t.length) * 100;
        var r = '';
        var a = (s ? [t[s - 1]] : t).every((t) => {
            var { qid: s } = t;
            return !!(e[s] || []).length || ((r = '请选择你的答案'), false);
        });
        this.setData({
            allQuesIsAnswer: a,
            errorMsg: r,
            progress: a ? s * i : Math.max(s - 1, 0) * i,
            answerNum: a ? s : Math.max(s - 1, 0)
        });
    },
    fB(s) {
        var { qid: i, value: r } = (0, e.g)(s);
        if (r && r.length >= 20) {
            this.$showToast({
                title: '最多可输入20字'
            });
        }
        this.setData(t({}, 'extraInput.' + i, r));
        this.fA();
    },
    submit: (0, e._)(function (t, s) {
        if (void 0 === s) {
            s = false;
        }
        var that = this;
        var { hasCompleted: r } = that;
        return (0, e.o)(
            function () {
                that.$showLoading();
                return (0, e.f)(
                    that.$baseRequest({
                        url: '/api/ktt_gateway/user/new_user/guide/info_update',
                        $s: true,
                        $c: true,
                        data: t
                    }),
                    function (t) {
                        that.$hideLoading();
                        return (function () {
                            if (t.result) {
                                return (0, e.d)(
                                    function () {
                                        if (!s) {
                                            return (0, e.a8)(
                                                (0, e.aj)({
                                                    title: r ? '感谢你的反馈，我们会继续努力！' : '提交成功'
                                                })
                                            );
                                        }
                                    },
                                    function () {
                                        that.setData({
                                            errorMsg: '',
                                            extraInput: {},
                                            selectMap: {},
                                            curStep: 0,
                                            allQuesIsAnswer: false,
                                            bExtraQuestions: []
                                        });
                                        that.$emit('onRefres');
                                        that.$emit('refreshIcon');
                                        that.$emit('queryActivityBanner');
                                        that.$emit('close');
                                        return true;
                                    }
                                );
                            }
                        })();
                    }
                );
            },
            function (t) {
                that.$showToast({
                    title: t.errorMsg
                });
                that.$hideLoading();
            }
        );
    }),
    genSubmitParams(t) {
        var { extraInput: e, selectMap: s, questionScene: i, wxId: r } = this;
        var a = {
            answers: {
                scene: i,
                questions: t.reduce((t, i) => {
                    var { qid: r, maxSelectCnt: a, options: n } = i;
                    var u = s[r];
                    var o = n
                        .filter((t) => u.includes(t.optId))
                        .map((t) => {
                            var { type: s } = t;
                            if (1 === s) {
                                t.value = e[r] || '';
                            }
                            return t;
                        });
                    t.push({
                        qid: r,
                        maxSelectCnt: a,
                        options: o
                    });
                    return t;
                }, [])
            }
        };
        if (r) {
            a.wxId = r;
        }
        return a;
    }
};
(0, e.p)({
    p: {
        questionList: [4, []],
        show: [2, false]
    },
    d: {
        QUESTION_MAP: {
            1101: '1、请选择您的业务类型',
            1104: '2、使用快团团的需求',
            1105: '1. 你是通过什么渠道了解到快团团的？',
            1106: '你想在快团团买到什么商品？'
        },
        questionScene: 7,
        hasCompleted: false
    },
    b: [
        (0, e.b$)({
            d: {
                extraInput: {},
                showQuesInput: {},
                selectMap: {},
                allQuesIsAnswer: false,
                errorMsg: '请选择你的答案',
                progress: 0,
                answerNum: 0
            },
            m: s
        })
    ],
    customInputOptions: {},
    lifetimes: {
        created() {
            this.customInputOptions = {};
        }
    },
    m: {
        vK() {
            this.$baseRequest({
                url: '/api/ktt_gateway/user/new_user/questionnaire/query/v2',
                $c: true,
                $s: true,
                data: {
                    scene: 7
                }
            }).then((t) => {
                var { result: e = {} } = t || {};
                var { isFinished: s, questionnaire: i = {} } = e;
                var { questions: r = [] } = i;
                this.s({
                    hasCompleted: s,
                    questionList: r
                });
            });
        },
        handleSubmit() {
            this.$click({
                page_el_sn: 9957372
            });
            this.fA();
            this.errorMsg
                ? this.$showToast({
                      title: this.errorMsg
                  })
                : this.submit(this.genSubmitParams(this.questionList));
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.bxp {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.bxp .t {
    color: #151516;
    display: flex;
    font-family: PingFangSC-Medium;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 46rpx;
    margin-bottom: 16rpx;
    text-align: center;
}
.bxp .bxq,
.bxp .bxr {
    position: relative;
}
.bxp .bxr .bxs {
    background: #fff;
}
.bxp .bxr .bxs:first-child {
    margin-bottom: 16rpx;
}
.bxp .bxr .bxs:first-child .bxt {
    margin-top: 0;
}
.bxp .bxt {
    color: #58595b;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 42rpx;
    margin-bottom: 40rpx;
    text-align: center;
}
.bxp .bxt:last-child {
    margin-top: 0;
}
.bxp .bxt .arj {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
}
.bxp .bxu {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: inline-flex;
    font-size: 26rpx;
    height: 52rpx;
    justify-content: center;
    line-height: 1;
    margin-bottom: 16rpx;
    margin-right: 18rpx;
    width: 156rpx;
}
.bxp .bxu:nth-child(3n) {
    margin-right: 0;
}
.bxp .bxu.gu {
    background: rgba(7, 193, 96, 0.1);
    border: 2rpx solid rgba(0, 175, 86, 0.24);
    border-radius: 8rpx;
    color: #07c160;
}
.bxp .bxv {
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 80rpx;
    margin-bottom: 40rpx;
    padding-left: 20rpx;
}
.bxp .bxv .y4 {
    height: 100%;
    width: 100%;
}
.bxp .bxv .aam {
    color: #9c9c9c;
}
.bxp .ha {
    background-color: #fff;
}
.bxp .ha .btn {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.bxp .ha .btn.ab {
    opacity: 0.3;
}
</style>
