<template>
    <view>
        <p useCustomClose @close="hide" :show="show" title="邀您评价团长">
            <v slot="sup-title">
                <text class="gys">(共{{ questionDtlList.length }}题)</text>
            </v>
            <v class="gyt" slot="body">
                <v class="a34">
                    <text class="lj">团长:</text>
                    <a :src="ownerAvatar" vClass="tj"></a>
                    <text>{{ ownerNickname }}</text>
                </v>
                <v class="dd">
                    <v class="gyu">
                        <text class="gyv">{{ questionIndex + 1 }}. {{ currentQuestion.questionDesc }}</text>
                        <text class="arj">{{ currentQuestion.isMultiChoice > 0 ? '(多选)' : '(单选)' }}</text>
                    </v>
                    <v class="gyw">
                        <v
                            @tap.native="YA($event, { index, input: item.isSelfDefined })"
                            :class="(currentQuestion.isLongAnswer > 0 ? 'auv' : 'ad2') + ' ' + (item.active ? 'lz' : '')"
                            :data-index="index"
                            :data-input="item.isSelfDefined"
                            v-for="(item, index) in currentQuestion.answerDtlList"
                            :key="index"
                        >
                            {{ item.answerDesc }}
                        </v>
                        <v class="ckq" v-if="inputVisible">
                            <textarea
                                autoHeight
                                @blur="blur"
                                @focus="handleFocus"
                                @input="Qz"
                                class="ans"
                                cursorSpacing="50"
                                :focus="focusOn"
                                maxlength="50"
                                placeholder="请输入"
                                placeholderStyle="font-size: 28rpx;"
                                :value="inputValue"
                            ></textarea>
                        </v>
                    </v>
                </v>
                <v class="ha">
                    <v @tap.native="YB" :class="'ft1 ' + (replySelected.length > 0 ? '' : 'gyx') + ' '">{{ questionIndex + 1 < questionDtlList.length ? '下一题' : '提交' }}</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import __wtu_imp_t from '../../../e/b4/a/a';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../c');
(0, e.p)({
    p: {
        show: [2, false],
        evaluateData: [3, {}],
        orderSn: [0, ''],
        ownerUserNo: [0, '']
    },
    d: {
        questionDtlList: [],
        questionIndex: 0,
        replySelected: [],
        inputVisible: false,
        inputValue: '',
        ownerAvatar: '',
        ownerNickname: '',
        dtls: [],
        currentQuestion: {},
        answerDtlList: [],
        focusOn: false
    },
    lifetimes: {
        attached() {
            this.Yz();
        }
    },
    m: {
        Yz: (0, e._)(function () {
            var that = this;
            try {
                var { ownerAvatar: i, ownerNickname: s, questionDtlList: n } = that.evaluateData;
                var o = n[that.questionIndex];
                that.s({
                    ownerAvatar: i,
                    ownerNickname: s,
                    questionDtlList: n,
                    currentQuestion: o,
                    answerDtlList: o.answerDtlList
                });
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                that.t('close');
            }
            return (0, e.f)();
        }),
        handleFocus() {
            this.s({
                focusOn: true
            });
        },
        blur() {
            this.s({
                focusOn: false
            });
        },
        Qz(t) {
            var i = (0, e.g)(t, 'value');
            if (i.length > 49) {
                this.$showToast({
                    title: '最多可输入50字',
                    icon: 'none'
                });
            } else {
                this.s({
                    inputValue: i
                });
            }
        },
        hide(t) {
            if ('bg' !== (0, e.g)(t, 'closeType')) {
                this.submit();
                setTimeout(() => {
                    this.t('close');
                }, 200);
            }
        },
        YA(t) {
            var i;
            var { index: s } = (0, e.g)(t);
            var { questionDtlList: n, questionIndex: o, answerDtlList: a, currentQuestion: r } = this;
            var { replySelected: l } = this;
            var u = false;
            if (r.isMultiChoice && r.isMultiChoice > 0) {
                (null === (i = a[s]) || void 0 === i ? void 0 : i.active) ? ((l = l && l.filter((t) => t !== s)), (a[s].active = false)) : l.push(s);
            } else {
                a.forEach((t) => {
                    if (t && 'object' == typeof t) {
                        t.active = false;
                    }
                }),
                    (l = [s]);
            }
            l.forEach((t) => {
                var e;
                if (a[t] && 'object' == typeof a[t]) {
                    a[t].active = true;
                    if (null === (e = a[t]) || void 0 === e ? void 0 : e.isSelfDefined) {
                        u = true;
                    }
                }
            });
            n[o].answerDtlList = a;
            this.s({
                currentIndex: s,
                currentQuestion: n[o],
                replySelected: l,
                inputVisible: u,
                questionDtlList: n
            });
        },
        YB() {
            var { replySelected: t, inputValue: e, questionDtlList: i, inputVisible: s } = this;
            if (t.length < 1)
                this.$showToast({
                    title: '请回答问题',
                    icon: 'none'
                });
            else if (!s || e) {
                this.YC();
                var { questionIndex: n } = this;
                ++n >= i.length
                    ? this.submit(1)
                    : this.s({
                          questionIndex: n,
                          replySelected: [],
                          inputVisible: false,
                          inputValue: '',
                          currentIndex: -1,
                          currentQuestion: i[n],
                          answerDtlList: i[n].answerDtlList
                      });
            } else {
                this.$showToast({
                    title: '请输入您的回答',
                    icon: 'none'
                });
            }
        },
        YC() {
            var t;
            var { replySelected: e, answerDtlList: i, inputValue: s, questionDtlList: n, questionIndex: o, dtls: a } = this;
            var r = [];
            e.forEach((t) => {
                var e;
                var n;
                var o;
                var a = {
                    answerNo: null === (e = i[t]) || void 0 === e ? void 0 : e.answerNo,
                    answerDesc: null === (n = i[t]) || void 0 === n ? void 0 : n.answerDesc
                };
                if (null === (o = i[t]) || void 0 === o ? void 0 : o.isSelfDefined) {
                    a.answerOtherDesc = s;
                }
                r.push(a);
            });
            var l = {
                questionNo: null === (t = n[o]) || void 0 === t ? void 0 : t.questionNo,
                answerDtlList: r
            };
            a.push(l);
            this.s({
                dtls: a
            });
        },
        submit(s) {
            if (void 0 === s) {
                s = 0;
            }
            var { ownerUserNo: n, orderSn: o } = this;
            this.t('close');
            if (s < 1) {
                this.YC();
            }
            this.$baseRequest(
                t(
                    t({}, i.n),
                    {},
                    {
                        data: {
                            hasCommit: s,
                            ownerUserNo: n,
                            dtls: this.dtls,
                            orderSn: o
                        }
                    }
                )
            ).catch(e.e);
            if (s > 0) {
                this.$showToast({
                    title: '感谢您的反馈，我们会继续为您提供更好的服务',
                    icon: 'none'
                });
            }
        }
    }
});
</script>
<style>
.gys {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
    left: 256rpx;
    position: absolute;
    top: 0rpx;
}
.gyt {
    background: #fff;
    height: auto;
    padding-top: 40rpx;
}
.gyt .a34 {
    font-size: 26rpx;
    margin-bottom: 48rpx;
    padding-left: 32rpx;
    position: relative;
}
.gyt .a34 .lj {
    color: #9c9c9c;
    margin-right: 66rpx;
}
.gyt .a34 .tj {
    border-radius: 8rpx;
    height: 48rpx;
    left: 100rpx;
    position: absolute;
    top: -7rpx;
    width: 48rpx;
}
.gyt .dd {
    padding: 0 32rpx 80rpx;
}
.gyt .dd .gyu {
    margin-bottom: 40rpx;
}
.gyt .dd .gyu .gyv {
    color: #151516;
    font-size: 36rpx;
    font-weight: 500;
    line-height: 36rpx;
}
.gyt .dd .gyu .arj {
    color: #9c9c9c;
    font-size: 30rpx;
    margin-left: 22rpx;
}
.gyt .dd .gyw .auv {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 30rpx;
    height: 88rpx;
    line-height: 88rpx;
    margin-top: 20rpx;
    padding-left: 32rpx;
    width: 686rpx;
}
.gyt .dd .gyw .auv.lz {
    background: rgba(7, 193, 96, 0.1);
    color: #07c160;
}
.gyt .dd .gyw .ad2 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: inline-block;
    font-size: 28rpx;
    height: 72rpx;
    line-height: 72rpx;
    margin-right: 24rpx;
    margin-top: 32rpx;
    text-align: center;
    width: 212rpx;
}
.gyt .dd .gyw .ad2:nth-child(3n + 3) {
    margin-right: 0;
}
.gyt .dd .gyw .ad2:nth-child(-n + 3) {
    margin-top: 0;
}
.gyt .dd .gyw .ad2.lz {
    background: rgba(7, 193, 96, 0.1);
    color: #07c160;
}
.gyt .dd .gyw .ckq {
    background: #fff;
    border: 2rpx solid rgba(0, 0, 0, 0.1);
    border-radius: 8rpx;
    margin-top: 24rpx;
    min-height: 84rpx;
    padding: 12rpx 0 12rpx 20rpx;
    width: 686rpx;
}
.gyt .dd .gyw .ckq .ans {
    width: 100%;
}
.gyt .ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 136rpx;
    padding: 24rpx 32rpx 0;
}
.gyt .ha .ft1 {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 702rpx;
}
.gyt .ha .gyx {
    background: rgba(7, 193, 96, 0.3);
}
</style>
