<template>
    <view>
        <r style="display: contents">
            <el usePlace title="添加短信内容"></el>
            <v class="ck- gh9">
                <v class="fo">
                    <v class="t">短信内容</v>
                    <v @tap.native="navToMsgTemplate" class="gh8">更换模版</v>
                </v>
                <v class="dd">{{ curTemplate.showContent }}</v>
            </v>
            <v class="ck- gh_ gh7">
                <v class="fo">
                    <v class="t">发送时间</v>
                </v>
                <v class="dd">
                    <v>计划创建成功后立即发送（同一团员每日只会收到团长的一条营销类短信）</v>
                    <v class="gr">提示：短信发送时间为早9:00-晚10:00，晚上10:00后提交会在次日早9点发送，早上9点前提交会在当日9点发送</v>
                    <v class="gr bw8">短信成本由团长自行承担，短信费用为¥{{ fmtSmsUnitPrize }}/条</v>
                </v>
            </v>
            <v @tap.native="toggleAgreeProtocol" class="gw">
                <v :class="'gp ' + (kttIsAgree ? 'b4-' : '')"></v>
                <v>我已阅读并同意</v>
                <v @tap.native.stop.prevent="read" class="gh-">《短信服务与协议》</v>
            </v>
            <t :deltaHeight="140 + 24"></t>
            <v class="cy5">
                <button @tap="handleConfirm" class="lm">确认</button>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
require('../../../n/bh/a');
(0, a.p)({
    pageProperties: r.t,
    data: {
        categoryModels: [],
        categoryTemplatesMap: {},
        kttIsAgree: false,
        fmtSmsUnitPrize: '0.05'
    },
    onLoad() {
        this.initData();
    },
    onUnload() {
        this.$eventChannel.cancel(267);
    },
    initData: (0, t._)(function () {
        var that = this;
        return (0, t.f)(that.loadSmsTemplate(), function () {
            return (0, t.f)(
                that.$eventChannel.once(268, (t) => {
                    var { template: a, expectSendUserNum: r } = t;
                    that.setData({
                        expectSendUserNum: r
                    });
                    if (a) {
                        that.setData({
                            curTemplate: a,
                            kttIsAgree: true
                        });
                        Object.entries(that.categoryTemplatesMap || {}).some((t) => {
                            var [r, s] = t;
                            var n = s.some((e) => e.templateId === a.templateId);
                            if (n) {
                                that.setData({
                                    curCategoryId: r
                                });
                            }
                            return n;
                        });
                    }
                }),
                function () {
                    that.loadSmsCost();
                }
            );
        });
    }),
    loadSmsTemplate: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            (0, r.u)({
                data: {
                    scene: 1
                }
            }),
            function (r) {
                if (r && r.success) {
                    var { categoryModels: s = [], categoryTemplatesMap: n = {} } = r.result || {};
                    that.setData({
                        categoryModels: s.map((a) =>
                            e(
                                e({}, a),
                                {},
                                {
                                    categoryId: (0, t.b_)(a.categoryId)
                                }
                            )
                        ),
                        categoryTemplatesMap: n
                    });
                    if (!that.curCategoryId && that.categoryModels && that.categoryModels.length) {
                        var { categoryId: o } = that.categoryModels[0] || {};
                        that.setData({
                            curCategoryId: o
                        });
                    }
                    if (!that.curTemplate && n[that.curCategoryId] && n[that.curCategoryId].length) {
                        that.setData({
                            curTemplate: n[that.curCategoryId][0]
                        });
                    }
                }
            }
        );
    }),
    toggleAgreeProtocol() {
        this.setData({
            kttIsAgree: !this.kttIsAgree
        });
    },
    navToMsgTemplate() {
        this.$eventChannel.emitPromise(266, {
            template: this.curTemplate
        });
        this.$eventChannel.cancel(265);
        this.$eventChannel.once(265, (e) => {
            var { template: t } = e;
            if (t) {
                this.setData({
                    curTemplate: t
                });
            }
        });
        (0, t.O)({
            url: t.L.msgTemplate
        });
    },
    handleConfirm() {
        if (this.kttIsAgree) {
            if (this.curTemplate) {
                this.$eventChannel.emit(267, {
                    template: this.curTemplate
                });
                setTimeout(() => {
                    (0, t.dy)();
                }, 250);
            }
        } else {
            this.$showToast({
                title: '请先同意协议'
            });
        }
    },
    read(e) {
        (0, t.eA)(t.a6.KTT_SMS_PROTOCOL);
    },
    loadSmsCost: (0, t._)(function () {
        var that = this;
        var a = that.curTemplate.templateId;
        var s = that.expectSendUserNum;
        if (a && s) {
            return (0, t.f)(
                (0, r.v)({
                    data: {
                        templateId: a,
                        expectSendUserNum: s
                    }
                }),
                function (t) {
                    if (t && t.success) {
                        var { fmtSmsUnitPrize: a = '' } = t.result || {};
                        that.setData({
                            fmtSmsUnitPrize: a
                        });
                    }
                }
            );
        }
    })
});
</script>
<style>
button,
button::after {
    border: none;
}
.ck- {
    background-color: #fff;
    line-height: 1;
}
.gh7 {
    margin-top: 24rpx;
}
.fo {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.fo .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.fo .gh8 {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    font-size: 26rpx;
    padding: 12rpx;
}
.gh9 .dd,
.gh_ .dd {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    padding: 32rpx;
}
.gh_ .gr {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    padding-top: 8rpx;
}
.gh_ .bw8 {
    color: #ff6722;
}
.gw {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    padding: 32rpx;
}
.gw .gp {
    flex: none;
    position: relative;
}
.gw .gp::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.gw .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6599.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.gw .gp.b4- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/28b4.png.slim.png');
}
.gw .gp {
    margin-right: 12rpx;
}
.gw .gh- {
    color: #07c160;
}
.cy5 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.cy5 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
}
</style>
