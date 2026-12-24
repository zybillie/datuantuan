<template>
    <view>
        <r style="display: contents">
            <el usePlace :hideHome="curIndex === STEPNAME.refund || curIndex === STEPNAME.result" title="注销账号"></el>
            <block v-if="!networkError && !loading">
                <v class="lq" v-if="curIndex === STEPNAME.submit || curIndex === STEPNAME.audit">
                    快团团账户一旦被注销将不可恢复，请您在操作之前自行备份快团团账户相关的所有信息和数据。
                </v>
                <v class="fmv">
                    <v class="h9"></v>
                    <v :class="'csa ' + (sIdx === curIndex ? 'fmx' : '')" v-for="(item, sIdx) in STEPS" :key="sIdx">
                        <v class="fmw" v-if="sIdx >= curIndex">{{ sIdx + 1 }}</v>

                        <v class="arb" v-else></v>

                        <v class="d4">{{ item }}</v>
                    </v>
                </v>
                <block v-if="curIndex === STEPNAME.submit && !hasConfirmReason">
                    <v class="ctz">当前申请注销的账号：{{ nickname }}</v>
                    <v class="ap0">
                        <v class="t">
                            请选择注销原因
                            <text class="fmy">*</text>
                        </v>
                        <v class="fmz">
                            <v
                                @tap.native="handleReasonType($event, { type: item.type })"
                                :class="'fm0 ' + (reasonType === item.type ? 'gu' : '')"
                                :data-type="item.type"
                                v-for="(item, rIdx) in reasonOptions"
                                :key="rIdx"
                            >
                                {{ item.desc }}
                            </v>
                        </v>
                        <textarea
                            disableDefaultPadding
                            @input="handleReasonInput"
                            class="aq7"
                            maxlength="200"
                            placeholder="请输入补充描述"
                            placeholderStyle="color: #9c9c9c"
                            :value="reason"
                        ></textarea>
                    </v>
                </block>
                <v class="fm1" v-else-if="(curIndex === STEPNAME.submit && hasConfirmReason) || curIndex === STEPNAME.audit">
                    <v class="t">注销账号需满足以下条件，请仔细阅读</v>
                    <v class="rt" v-for="(item, cIdx) in CONDITIONS" :key="cIdx">
                        <v class="lj">{{ item.label }}</v>

                        <v class="dd">
                            <v v-if="cIdx !== 2 && cIdx !== 3">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</v>
                            <v class="fm2" v-else>
                                <v class="fm3" v-for="(ulContent, index) in item.content" :key="index">{{ ulContent }}</v>
                            </v>
                            <v class="gr" v-if="curIndex === STEPNAME.audit">
                                <v
                                    :class="'fm5 ' + (conditionRes[cIdx].tips ? 'fm6' : '')"
                                    v-for="(tip, index) in conditionRes[cIdx].tips || conditionRes[cIdx].errTips"
                                    :key="index"
                                >
                                    <v class="e_"></v>

                                    <v>{{ tip }}</v>
                                </v>
                                <v @tap.native="handleToAfterSale" class="fm4" v-if="cIdx === 5 && conditionRes[cIdx].errTips">点击可查看待处理订单</v>
                            </v>
                        </v>
                    </v>
                </v>
                <block v-else-if="curIndex === STEPNAME.refund">
                    <v class="rz cm8" v-if="!refundStatus">
                        <v class="gp"></v>
                        <v class="t">请确认退款信息</v>
                        <v class="dl">请尽快前往确认退款账户信息，务必仔细核对，避免账户信息错误导致退款失败</v>
                    </v>
                    <v class="rz fm7" v-else-if="refundStatus === REFUND_STATUS.ing">
                        <v class="gp"></v>
                        <v class="t">退款中</v>
                        <v class="dl">银行退款中，请耐心等待</v>
                        <v @tap.native="handleRefundDetail" class="btn">查看退款详情</v>
                    </v>
                    <v class="rz dal" v-else-if="refundStatus === REFUND_STATUS.success">
                        <v class="gp"></v>
                        <v class="t">退款成功，账户注销中</v>
                        <v class="dl">退款已打到您的银行账户中，请注意查收，有问题可以咨询客服</v>
                        <v @tap.native="handleRefundDetail" class="btn">查看退款详情</v>
                    </v>
                    <v class="rz fm8" v-else-if="refundStatus === REFUND_STATUS.fail">
                        <v class="gp"></v>
                        <v class="t">退款失败</v>
                        <v class="dl">退款信息有误，打款失败请重新确认退款信息</v>
                    </v>
                </block>
                <v class="rz arb" v-else-if="curIndex === STEPNAME.result">
                    <v class="gp"></v>
                    <v class="t">账户已注销</v>
                    <v class="dl">当前账户已注销，感谢您曾使用快团团！</v>
                </v>
                <v :class="(curIndex === STEPNAME.submit && !hasConfirmReason) || isSyncing ? 's-' : ''">
                    <v class="gw" v-if="curIndex === STEPNAME.submit && !hasConfirmReason">
                        <m @tap.native="handleAgree" :select="kttIsAgree"></m>
                        <text style="color: ##9c9c9c; margin-left: 8rpx">我已阅读并同意</text>
                        <text @tap="readMallLogoutProtocol" style="color: #58595b">《快团团账户注销须知》</text>
                    </v>
                    <v class="ah1" v-if="isSyncing">申请信息同步中， 请稍等</v>
                    <hw
                        @cancel="handleCancel"
                        @confirm="handleConfirm"
                        :cancelText="cancelText"
                        :confirmClass="'__' + (isSyncing ? 'disable' : '')"
                        :okText="okText"
                        :type="okText && cancelText ? 'cancel-confirm' : okText ? 'confirm' : 'cancel'"
                        v-if="okText || cancelText"
                    ></hw>
                </v>
            </block>
            <v class="tt" v-if="networkError">
                <v class="gp"></v>
                <v class="d4">正在处理中</v>
                <v class="d4">请耐心等待3-6个工作日</v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var n = require('../../$/a5');
var a = require('../../c');
var r = {
    submit: 0,
    audit: 1,
    refund: 2,
    result: 3
};
var o = {
    notStart: 0,
    ing: 24,
    success: 25,
    fail: 26
};
(0, n.p)({
    pageProperties: a.aW,
    data: {
        STEPNAME: r,
        STEPS: ['提交申请', '条件审核', '银行退款', '结果反馈'],
        CONDITIONS: [
            {
                label: '公示期',
                content: '注销账号需公示30天，公示期间将在个人中心展示“账号即将注销”'
            },
            {
                label: '店铺状态',
                content: '店铺状态无异常'
            },
            {
                label: '资金状态',
                content: ['货款账户提现余额<1元', '待分账账户余额=0元']
            },
            {
                label: '团购状态',
                content: ['无进行中的团购', '我的店铺关闭', '积分商城关闭']
            },
            {
                label: '经营状态',
                content: '近45天无订单'
            },
            {
                label: '订单状态',
                content: '无待处理中的订单'
            }
        ],
        REFUND_STATUS: o,
        curIndex: -1,
        okText: '',
        cancelText: '',
        loading: true,
        networkError: false,
        reason: '',
        reasonType: -1,
        kttIsAgree: false,
        hasConfirmReason: false,
        canConfirm: false,
        refundStatus: o.notStart,
        isSyncing: false
    },
    onLoad: (0, e._)(function () {
        var that = this;
        return (0, e.f)(that.queryStatus(), function () {
            that.setData({
                loading: false
            });
        });
    }),
    queryStatus: (0, e._)(function () {
        var that = this;
        var { logout_no: n = '' } = that.$query;
        return (0, e.a8)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/user/account/disable/query',
                    method: 'POST',
                    $e: true,
                    $c: true,
                    data: {
                        logout_no: n
                    }
                })
                .then((e) => {
                    var { result: n = {} } = e;
                    var {
                        status: a,
                        nickname: i,
                        reasonOptions: s,
                        canConfirm: u,
                        announceStartAt: c,
                        needAnnounce: l,
                        announceCheckRes: d,
                        mallCheckRes: f,
                        mallCheckDetail: h,
                        balanceCheckRes: p,
                        balanceCheckDetail: T,
                        groupCheckRes: g,
                        groupCheckDetail: k,
                        orderCheckRes: m,
                        orderCheckDetail: S,
                        afterSaleCheckRes: y,
                        afterSaleCheckDetail: b
                    } = n;
                    var C = {
                        curIndex: r.submit
                    };
                    switch (a) {
                        case 0:
                            C.curIndex = r.submit;
                            C.nickname = i;
                            C.reasonOptions = s;
                            break;
                        case 1:
                            C.curIndex = r.audit;
                            C.canConfirm = u;
                            break;
                        case 3:
                            C.curIndex = r.refund;
                            C.refundStatus = o.notStart;
                            C.isSyncing = false;
                            break;
                        case 4:
                            C.curIndex = r.result;
                            break;
                        case 5:
                            C.curIndex = r.refund;
                            C.refundStatus = o.notStart;
                            C.isSyncing = true;
                            break;
                        case 24:
                        case 25:
                        case 26:
                            C.curIndex = r.refund;
                            C.refundStatus = a;
                    }
                    if (1 === C.curIndex) {
                        var x = Math.max(0, Math.floor((Date.now() - (c || Date.now())) / 86400000));
                        C.conditionRes = [
                            l
                                ? d
                                    ? {
                                          tips: ['公示期已满']
                                      }
                                    : {
                                          errTips: ['公示期未满，已公示' + x + '天']
                                      }
                                : {
                                      tips: ['无需公示']
                                  },
                            f
                                ? {
                                      tips: ['店铺状态正常']
                                  }
                                : {
                                      errTips: that.getErrorTips(h)
                                  },
                            p
                                ? {
                                      tips: ['资金状态正常']
                                  }
                                : {
                                      errTips: that.getErrorTips(T)
                                  },
                            g
                                ? {
                                      tips: ['团购状态正常']
                                  }
                                : {
                                      errTips: that.getErrorTips(k)
                                  },
                            m
                                ? {
                                      tips: ['经营状态正常']
                                  }
                                : {
                                      errTips: that.getErrorTips(S)
                                  },
                            y
                                ? {
                                      tips: ['订单状态正常']
                                  }
                                : {
                                      errTips: that.getErrorTips(b)
                                  }
                        ];
                    }
                    that.setData(C);
                    that.setBottomAction();
                })
                .catch(() => {
                    that.setData({
                        networkError: true
                    });
                })
        );
    }),
    setBottomAction() {
        var t = '';
        var e = '';
        switch (this.curIndex) {
            case r.submit:
                t = this.hasConfirmReason ? '提交注销申请' : '下一步';
                break;
            case r.audit:
                e = '撤销申请';
                t = this.canConfirm ? '继续注销账号' : '去处理';
                break;
            case r.refund:
                if ([o.notStart, o.fail].includes(this.refundStatus)) {
                    t = '去确认退款信息';
                }
        }
        this.setData({
            okText: t,
            cancelText: e
        });
    },
    handleConfirm: (0, e._)(function () {
        var that = this;
        if (!that.isSyncing) {
            return (0, e.n)(
                (0, e.c3)(that.curIndex, [
                    [
                        function () {
                            return r.submit;
                        },
                        function () {
                            return (0, e.d)(
                                function () {
                                    if (that.hasConfirmReason) {
                                        var { reasonType: n, reason: a } = that;
                                        return (0, e.f)(
                                            that
                                                .handleApply({
                                                    opType: 1,
                                                    reasonType: n,
                                                    reason: a
                                                })
                                                .catch(e.e),
                                            function () {
                                                return (0, e.a8)(that.queryStatus());
                                            }
                                        );
                                    }
                                    return (0, e.D)(function () {
                                        if (that.validateReason()) {
                                            return (0, e.f)(that.signProtocol(), function (e) {
                                                if (e) {
                                                    that.setData({
                                                        hasConfirmReason: true
                                                    });
                                                }
                                            });
                                        }
                                    });
                                },
                                function () {}
                            );
                        }
                    ],
                    [
                        function () {
                            return r.audit;
                        },
                        function () {
                            return (0, e.d)(
                                function () {
                                    if (that.canConfirm) {
                                        return (0, e.f)(
                                            that.$showModal({
                                                content: '快团团账户一旦被注销将不可恢复，确认继续注销吗？',
                                                cancelText: '确认注销',
                                                confirmText: '取消申请'
                                            }),
                                            function (n) {
                                                return (0, e.D)(function () {
                                                    if (n.cancel) {
                                                        return (0, e.f)(
                                                            that
                                                                .handleApply({
                                                                    opType: 3
                                                                })
                                                                .catch(e.e),
                                                            function () {
                                                                return (0, e.a8)(that.queryStatus());
                                                            }
                                                        );
                                                    }
                                                });
                                            }
                                        );
                                    }
                                    (0, e.dz)({
                                        url: e.L.index
                                    });
                                },
                                function () {}
                            );
                        }
                    ],
                    [
                        function () {
                            return r.refund;
                        },
                        function () {
                            that.handleRefundDetail();
                        }
                    ]
                ]),
                function () {
                    that.setBottomAction();
                }
            );
        }
    }),
    signProtocol: (0, e._)(function () {
        var that = this;
        return (0, e.f)((0, e.f8)([e.a6.ktt_mall_logout]), function (e) {
            e ||
                that.$showToast({
                    title: '签署协议失败，请重试'
                });
            return e;
        });
    }),
    handleCancel: (0, e._)(function () {
        var that = this;
        return (0, e.D)(function () {
            if (that.curIndex === r.audit) {
                return (0, e.f)(
                    that.$showModal({
                        title: '确认撤销申请吗？',
                        content: '撤销后将终止当前的账号注销流程，并取消个人主页的账号注销公示',
                        cancelText: '暂不撤销'
                    }),
                    function (n) {
                        return (0, e.D)(function () {
                            if (n.confirm) {
                                return (0, e.f)(
                                    that
                                        .handleApply({
                                            opType: 2
                                        })
                                        .catch(e.e),
                                    function () {
                                        (0, e.dz)({
                                            url: e.L.index
                                        });
                                    }
                                );
                            }
                        });
                    }
                );
            }
        });
    }),
    handleApply(e) {
        if (void 0 === e) {
            e = {};
        }
        var { logout_no: n = '' } = this.$query;
        return this.$baseRequest({
            url: '/api/ktt_gateway/user/account/disable/apply',
            method: 'POST',
            $s: true,
            $c: true,
            data: t(
                t({}, e),
                {},
                {
                    logout_no: n
                }
            )
        });
    },
    handleAgree() {
        this.setData({
            kttIsAgree: !this.kttIsAgree
        });
    },
    readMallLogoutProtocol() {
        (0, e.a5)(e.a6.ktt_mall_logout);
    },
    handleReasonType(t) {
        var { type: n } = (0, e.g)(t);
        this.setData({
            reasonType: n
        });
    },
    handleReasonInput(t) {
        var { value: n } = (0, e.g)(t);
        this.setData({
            reason: n
        });
    },
    handleRefundDetail() {
        (0, e.c0)({
            scope: 9001
        });
        this.$addNextShowCallback(() => {
            this.queryStatus();
        });
    },
    validateReason() {
        return -1 === this.reasonType
            ? (this.$showToast({
                  title: '请选择注销原因'
              }),
              false)
            : !!this.kttIsAgree ||
                  (this.$showToast({
                      title: '请您阅读并统同意《快团团账户注销须知》'
                  }),
                  false);
    },
    getErrorTips: (t) => (t || []).map((t) => t.errorMsg),
    handleToAfterSale() {
        (0, e.O)({
            url: e.L.mallLogoutOrder
        });
    }
});
</script>
<style>
.lq {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 16rpx 32rpx;
    width: 750rpx;
}
.fmv {
    background-color: #fff;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
    position: relative;
    z-index: 0;
}
.fmv .csa {
    align-items: center;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
}
.fmv .csa .fmw {
    background-color: #ccc;
    border-radius: 50%;
    color: #fff;
    height: 34rpx;
    line-height: 34rpx;
    text-align: center;
    width: 34rpx;
}
.fmv .csa .d4 {
    color: #9c9c9c;
    line-height: 24rpx;
    margin-top: 24rpx;
}
.fmv .csa.fmx .fmw {
    background-color: var(--theme-color-green, #07c160);
}
.fmv .csa.fmx .d4 {
    color: var(--theme-color-green, #07c160);
}
.fmv .csa .arb {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e3a8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    width: 34rpx;
}
.fmv .h9 {
    border-top: 2rpx dashed #ccc;
    left: 80rpx;
    position: absolute;
    top: 49rpx;
    width: 580rpx;
    z-index: -1;
}
.ctz {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 30rpx;
    margin-top: 24rpx;
    overflow: hidden;
    padding: 40rpx 32rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ap0,
.ctz {
    background-color: #fff;
}
.ap0 {
    padding: 32rpx;
}
.ap0 .t {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 30rpx;
}
.ap0 .t .fmy {
    color: #fa5151;
    margin-left: 8rpx;
}
.ap0 .fmz {
    display: flex;
    margin-top: 24rpx;
}
.ap0 .fmz .fm0 {
    border: 2rpx solid #9c9c9c;
    border-radius: 8rpx;
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
    padding: 16rpx;
}
.ap0 .fmz .fm0:not(:first-child) {
    margin-left: 16rpx;
}
.ap0 .fmz .fm0.gu {
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.ap0 .aq7 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8px;
    height: 378rpx;
    margin: 32rpx 0;
    padding: 24rpx;
    width: 686rpx;
}
.s- {
    bottom: 0;
    position: fixed;
    width: 100%;
}
.s- .gw {
    align-items: center;
    background-color: #f0f0f0;
    display: flex;
    font-size: 22rpx;
    justify-content: center;
    line-height: 32rpx;
    padding-bottom: 16rpx;
}
.s- .__disable {
    opacity: 0.3;
}
.s- .ah1 {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 70rpx;
    padding: 0 24rpx;
    width: 100%;
}
.fm1 {
    background-color: #fff;
    margin-top: 24rpx;
}
.fm1 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 110rpx;
    padding: 0 32rpx;
}
.fm1 .rt {
    align-items: center;
    border-top: 2rpx solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 42rpx;
}
.fm1 .rt .lj {
    text-align: center;
    width: 190rpx;
}
.fm1 .rt .dd {
    border-left: 2rpx solid rgba(0, 0, 0, 0.03);
    flex: 1;
    padding: 24rpx 32rpx;
}
.fm1 .rt .dd .fm2 .fm3 {
    align-items: center;
    display: flex;
}
.fm1 .rt .dd .fm2 .fm3::before {
    background: #58595b;
    border-radius: 50%;
    content: '';
    height: 6rpx;
    margin-right: 8rpx;
    width: 6rpx;
}
.fm1 .rt .dd .gr {
    display: inline-block;
}
.fm1 .rt .dd .fm4 {
    align-items: center;
    color: #0af;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 8rpx;
}
.fm1 .rt .dd .fm4::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4730.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 30rpx;
    margin-left: 4rpx;
    width: 16rpx;
}
.fm1 .rt .dd .fm5 {
    background-color: rgba(250, 81, 81, 0.1);
    border-radius: 8rpx;
    color: #fa5151;
    display: flex;
    font-size: 24rpx;
    line-height: 40rpx;
    margin-top: 8rpx;
    padding: 0 8rpx;
}
.fm1 .rt .dd .fm5 .e_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b54f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-right: 8rpx;
    margin-top: 8rpx;
    min-width: 24rpx;
    width: 24rpx;
}
.fm1 .rt .dd .fm5.fm6 {
    background-color: rgba(7, 193, 96, 0.1);
    color: var(--theme-color-green, #07c160);
}
.fm1 .rt .dd .fm5.fm6 .e_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/12b9.png.slim.png');
}
.rz {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
}
.rz .gp {
    background-position:50%;background-repeat:no-repeat;background-size:contain;height:114rpx;margin-top:128rpx;width:114rpx}.rz .t{color:#151516;font-size:32rpx;font-weight:500;line-height:30rpx;margin-top:40rpx}.rz .dl{font-size:26rpx;line-height:38rpx;max-width:480rpx}.rz .btn,.rz .dl{color:#58595b;margin-top:32rpx;text-align:center}.rz .btn{border:2rpx solid rgba(0,0,0,.24);border-radius:8rpx;font-size:34rpx;height:90rpx;line-height:90rpx;width:630rpx}.rz.cm8{height:532rpx}.rz.cm8 .gp{background-image:url(https://promotion.pddpic.com/promo/ktt/wx/bfa1.png.slim.png');
}
.rz.fm7 {
    height: 664rpx;
}
.rz.fm7 .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b700.png.slim.png');
}
.rz.dal {
    height: 718rpx;
}
.rz.dal .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e882.png.slim.png');
}
.rz.fm8 {
    height: 530rpx;
}
.rz.fm8 .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7d48.png.slim.png');
}
.rz.arb {
    height: 660rpx;
}
.rz.arb .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e882.png.slim.png');
}
.tt {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    left: 0;
    position: fixed;
    top: 33vh;
    width: 100vw;
}
.tt .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/93b9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 128rpx;
    margin-bottom: 24rpx;
    width: 128rpx;
}
.tt .d4 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 40rpx;
    text-align: center;
}
</style>
