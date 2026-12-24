<template>
    <view>
        <r style="display: contents">
            <el usePlace title="账户提现"></el>
            <v>
                <v class="gm">
                    <v class="item">
                        <v class="left">到账账户</v>
                        <v class="right">
                            <a :src="kttBankAccountInfo.superBankIconUrl" vClass="cvd"></a>
                            {{ kttBankAccountInfo.superBankName }}
                        </v>
                    </v>
                    <v class="item">
                        <v class="left">持卡人</v>
                        <v class="right">{{ kttBankAccountInfo.bankAccountName }}</v>
                    </v>
                    <v class="item">
                        <v class="left">银行卡号</v>
                        <v class="right">{{ kttBankAccountInfo.bankAccountId }}</v>
                    </v>
                    <v class="item">
                        <v class="left">银行预留手机号</v>
                        <v class="right">{{ kttBankAccountInfo.bankPhone }}</v>
                    </v>
                </v>
                <v class="dh">
                    <v class="apx">
                        <v>提现金额</v>
                        <v class="cve">单笔提现额度¥{{ maxLimit }}</v>
                    </v>
                    <v class="ah4">
                        <v class="di">¥</v>
                        <text class="aam" v-if="!inputValue">请输入</text>
                        <input @blur="changeValue" @input="changeValue" class="bz4" data-type="inputValue" type="digit" :value="inputValue" />
                    </v>
                    <v class="cvf">
                        <v>当前可提现金额{{ availableWithdrawBalance }}元</v>
                        <v class="dl">建议账户预留部分资金，避免退款等原因导致余额不足，影响提现进度</v>
                    </v>
                </v>
                <v @tap.native="handleSubmit" :class="'btn ' + (inputValue ? '' : 'ab')">确认提现</v>
                <v class="ka">{{ withdrawTimesAnnouncement }}</v>
            </v>
            <i customWXContentSlot overDialog wxModal id="wx_confirm_finance_modal">
                <v class="cvh">
                    确定将
                    <text>¥{{ inputValue }}</text>
                    提现到尾号{{ endFourBankId }}的卡内吗
                </v>
            </i>
            <c @close="handleCloseModal" closeType="inner" v-if="showCodeModal">
                <v class="cvi">
                    <v class="t">输入短信验证码</v>
                    <v class="a6_">
                        已发送至手机号
                        <text>{{ kttBankAccountInfo.bankPhone }}</text>
                    </v>
                    <v class="cvj">
                        <input @blur="changeValue" @input="changeValue" class="cvk" data-type="phoneCode" placeholder="请输入验证码" :value="phoneCode" />
                        <v class="bal" v-if="readTime">重新发送({{ readTime }})</v>
                        <v @tap.native="sendKttWithdrawPhoneCode" class="cvl" v-else>重新发送</v>
                    </v>
                    <v @tap.native="createWithdrawal" :class="'btn aa ' + (phoneCode ? '' : 'ab')">确认提现</v>
                </v>
            </c>
            <c @close="handleClosePublicModal" closeType="act" :showClose="countTipTime <= 0 || disableWithdraw" v-if="showPublicModal">
                <v class="cvm">
                    <block v-if="withdrawSuccess">
                        <v class="apm"></v>
                        <v class="cvo">已成功发起提现</v>
                        <v class="cvp">可联系团长查看提现进度</v>
                    </block>
                    <v class="cvn" v-else></v>
                    <v class="cvq">
                        当前银行账户信息与入驻企业信息不一致，请您尽快
                        <text>联系团长</text>
                        更换为入驻企业主体的对公银行账户
                    </v>
                    <block v-if="disableWithdraw">
                        <v class="cvr">如团长暂无对公账户，建议及时到银行开立对公账户后进行绑定。</v>
                        <v @tap.native="handleClosePublicModal" class="btn cvg">我知道了</v>
                    </block>
                    <block v-else>
                        <v class="cvr">
                            如团长暂无对公账户，建议及时到银行开立对公账户后进行绑定。为了不影响您后续提现，团长需在
                            <text>{{ deadline }}</text>
                            前更换银行卡
                        </v>
                        <v @tap.native="handleClosePublicModal" class="btn cvg" v-if="withdrawSuccess">我知道了</v>
                        <v @tap.native="handleClosePublicModal" :class="'btn cvg ' + (countTipTime > 0 ? 'ab' : '')" v-else>
                            继续提现
                            <block v-if="countTipTime > 0">({{ countTipTime }}s)</block>
                        </v>
                    </block>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var a = require('../../../c');
var e = require('../../$/a5');
var n = require('../../c');
(0, e.p)({
    pageProperties: n.l,
    countDownId: 0,
    countTipId: 0,
    skipPhoneCode: false,
    transactionId: '',
    data: {
        readTime: 0,
        showCodeModal: false,
        maxLimit: '0',
        minLimit: '0',
        availableWithdrawBalance: '',
        withdrawTimesAnnouncement: '',
        kttBankAccountInfo: {},
        endFourBankId: '',
        inputValue: '',
        phoneCode: '',
        showPublicModal: false,
        disableWithdraw: false,
        withdrawSuccess: false,
        countTipTime: 0,
        deadline: ''
    },
    onLoad() {
        this.queryAdminWithdrawLandingInfo();
    },
    onUnload() {
        if (this.countDownId) {
            clearInterval(this.countDownId);
        }
        if (this.countTipId) {
            clearInterval(this.countTipId);
        }
    },
    queryAdminWithdrawLandingInfo: (0, a._)(function () {
        var t;
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest({
                    url: '/api/ktt/finance/query_admin_withdraw_landing_info',
                    method: 'POST',
                    $c: true,
                    $s: true,
                    $e: true
                })
                .catch(
                    (0, a._)(function (t) {
                        var { errorMsg: e } = t;
                        return (0, a.f)(
                            (0, a.aj)({
                                title: e || '网络错误，请重试'
                            }),
                            function () {
                                (0, a.dy)();
                            }
                        );
                    })
                ),
            function (n) {
                var { result: i } = n || {};
                if (i) {
                    var { maxLimit: o, minLimit: d, availableWithdrawBalance: r, withdrawTimesAnnouncement: c, kttBankAccountInfoVo: u, deadlineType: s, deadline: h } = i;
                    var l = 1 === s;
                    var w = 2 === s;
                    that.setData({
                        maxLimit: a.N.price(o, 100),
                        minLimit: a.N.price(d, 100),
                        availableWithdrawBalance: a.N.price(r, 100),
                        withdrawTimesAnnouncement: c,
                        kttBankAccountInfo: u,
                        endFourBankId: (null === (t = u.bankAccountId) || void 0 === t ? void 0 : t.slice(-4)) || '',
                        showPublicModal: l || w,
                        disableWithdraw: w,
                        countTipTime: l ? 3 : 0,
                        deadline: h
                    });
                    if (l) {
                        that.countDownTipTime();
                    }
                }
            }
        );
    }),
    countDownTipTime() {
        if (this.countTipId) {
            clearInterval(this.countTipId);
        }
        this.countTipId = setInterval(() => {
            this.countTipTime > 0
                ? this.setData({
                      countTipTime: this.countTipTime - 1
                  })
                : this.countTipId && clearInterval(this.countTipId);
        }, 1000);
    },
    createPreWithdrawal: (0, a._)(function () {
        var { inputValue: t, kttBankAccountInfo: e } = this;
        var { bankAccountName: n, bankAccountId: i, bankPhone: o, superBankName: d } = e;
        return (0, a.f)(
            this.$baseRequest({
                url: '/api/ktt/finance/create_admin_pre_withdraw',
                method: 'POST',
                $c: true,
                $s: true,
                $e: true,
                data: {
                    amount: Math.round(100 * parseFloat(t)),
                    superBankName: d,
                    bankPhone: o,
                    bankAccountId: i,
                    bankAccountName: n
                }
            }).catch(
                (0, a._)(function (t) {
                    var { errorMsg: e, errorCode: n } = t;
                    return (0, a.f)(
                        (0, a.aj)({
                            title: e || '网络错误，请重试'
                        }),
                        function () {
                            if (35013 === n) {
                                (0, a.dy)();
                            }
                        }
                    );
                })
            ),
            function (t) {
                var { result: { transactionId: a = '' } = {} } = t || {};
                return a;
            }
        );
    }),
    createWithdrawal: (0, a._)(function () {
        var that = this;
        var { phoneCode: e } = that;
        if (!that.skipPhoneCode) {
            var n = new a.bN();
            n.add('required', e, '请输入短信验证码');
            n.add('phoneVertifyCode', e, '请输入正确的短信验证码');
            var i = n.validate();
            if (i) {
                return void that.$showToast({
                    title: i
                });
            }
        }
        return (0, a.f)(
            that
                .$baseRequest({
                    url: '/api/ktt/finance/create_admin_withdraw',
                    method: 'POST',
                    $c: true,
                    $s: true,
                    data: {
                        transactionId: that.transactionId,
                        phoneCode: e
                    }
                })
                .catch(a.e),
            function (e) {
                var { result: { withdrawStatus: n = '', deadlineType: i = 0, deadline: o = '' } = {} } = e || {};
                return (0, a.D)(function () {
                    if (5 === n) {
                        return (0, a.D)(function () {
                            if (1 !== i) {
                                return (0, a.f)(
                                    (0, a.aj)({
                                        title: '已成功发起提现，可联系团长查看提现进度'
                                    }),
                                    function () {
                                        (0, a.dy)();
                                    }
                                );
                            }
                            that.setData({
                                showPublicModal: true,
                                withdrawSuccess: true,
                                deadline: o
                            });
                        });
                    }
                    if (n) {
                        that.$showToast({
                            title: '提现失败，请重试~'
                        });
                    }
                });
            }
        );
    }),
    queryAllowSkipPhoneCode: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest({
                    url: '/api/ktt/finance/allow_skip_withdraw_phone_code',
                    method: 'POST',
                    $c: true,
                    $s: true,
                    data: {
                        transactionId: that.transactionId
                    }
                })
                .catch(a.e),
            function (a) {
                var { result: { skipRet: e = false } = {} } = a || {};
                that.skipPhoneCode = e;
                return e;
            }
        );
    }),
    sendKttWithdrawPhoneCode: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest({
                    url: '/api/ktt/finance/send_admin_withdraw_phone_code',
                    method: 'POST',
                    $c: true,
                    $s: true,
                    data: {
                        transactionId: that.transactionId
                    }
                })
                .catch(a.e),
            function (a) {
                var { result: { sendRet: e = false } = {} } = a || {};
                if (e) {
                    that.$showToast({
                        title: '短信验证码已发送'
                    });
                    that.setData({
                        readTime: 60
                    });
                    that.countDownTime();
                }
            }
        );
    }),
    validateAmount() {
        var { inputValue: t, minLimit: e, maxLimit: n } = this;
        var i = new a.bN();
        i.add('required', t, '请输入提现金额');
        i.add('strictPrice', t, '请输入正确的提现金额');
        i.add('minValue', t, parseFloat(e), '提现金额不能小于' + e);
        i.add('maxValue', t, parseFloat(n), '提现金额不能大于' + n);
        var o = i.validate();
        return (
            !o ||
            (this.$showToast({
                title: o
            }),
            false)
        );
    },
    handleSubmit: (0, a._)(function () {
        var that = this;
        var { disableWithdraw: e } = that;
        if (e) {
            that.setData({
                showPublicModal: true
            });
        } else {
            that.transactionId = '';
            if (that.validateAmount()) {
                return (0, a.f)(
                    that.$showModal({
                        id: 'wx_confirm_finance_modal',
                        cancelText: '去修改',
                        confirmText: '确定提现'
                    }),
                    function (e) {
                        if (e.confirm) {
                            that.$showLoading({
                                title: '提现中'
                            });
                            return (0, a.f)(that.createPreWithdrawal().catch(a.e), function (e) {
                                if ((e = e || '')) {
                                    that.transactionId = e;
                                    return (0, a.f)(that.queryAllowSkipPhoneCode().catch(a.e), function () {
                                        that.$hideLoading();
                                        that.skipPhoneCode
                                            ? that.createWithdrawal()
                                            : (that.sendKttWithdrawPhoneCode(),
                                              that.setData({
                                                  showCodeModal: true
                                              }));
                                    });
                                }
                                that.$hideLoading();
                            });
                        }
                    }
                );
            }
        }
    }),
    countDownTime() {
        if (this.countDownId) {
            clearInterval(this.countDownId);
        }
        this.countDownId = setInterval(() => {
            this.readTime > 0
                ? this.setData({
                      readTime: this.readTime - 1
                  })
                : this.countDownId && clearInterval(this.countDownId);
        }, 1000);
    },
    handleCloseModal() {
        this.setData({
            showCodeModal: false
        });
    },
    changeValue(e) {
        var { value: n, type: i } = (0, a.g)(e);
        this.setData(t({}, i, n));
    },
    handleClosePublicModal() {
        var { countTipTime: t, withdrawSuccess: e } = this;
        e
            ? (0, a.dy)()
            : t > 0 ||
              this.setData({
                  showPublicModal: false
              });
    }
});
</script>
<style>
.gm {
    background: #fff;
    margin-top: 24rpx;
    width: 100%;
}
.gm .item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 1;
    padding: 0 32rpx;
}
.gm .item:last-child {
    border-bottom: none;
}
.gm .item .left {
    color: #151516;
    min-width: 120rpx;
}
.gm .item .right {
    align-items: center;
    color: #58595b;
    display: flex;
    margin-left: 40rpx;
}
.gm .item .right .cvd {
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.dh {
    background: #fff;
    margin-top: 24rpx;
    width: 100%;
}
.dh .apx {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 32rpx;
}
.dh .apx .cve {
    color: #9c9c9c;
}
.dh .ah4 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-family: ktt-number;
    font-size: 72rpx;
    line-height: 1;
    padding: 24rpx 32rpx;
    position: relative;
}
.dh .ah4 .aam {
    bottom: 40rpx;
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
    left: 92rpx;
    position: absolute;
}
.dh .ah4 .di {
    margin-right: 16rpx;
}
.dh .ah4 .bz4 {
    height: 80rpx;
    line-height: 80rpx;
    width: 600rpx;
}
.dh .cvf {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    padding: 32rpx;
}
.dh .cvf .dl {
    line-height: 34rpx;
    margin-top: 16rpx;
}
.btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: 32rpx auto 0;
    width: 702rpx;
}
.btn.cvg {
    width: 500rpx;
}
.btn.ab {
    background: rgba(7, 193, 96, 0.3);
}
.ka {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.cvh,
.ka {
    text-align: center;
}
.cvh {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
}
.cvh text {
    color: #ff6722;
}
.cvi {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 32rpx;
}
.cvi .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.cvi .a6_ {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 20rpx;
}
.cvi .a6_ text {
    color: #151516;
    margin-left: 8rpx;
}
.cvi .cvj {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    justify-content: space-between;
    margin-top: 36rpx;
    padding: 0 24rpx;
    width: 516rpx;
}
.cvi .cvj .cvk {
    color: #151516;
    height: 90rpx;
    line-height: 90rpx;
    width: 240rpx;
}
.cvi .cvj .bal {
    min-width: 176rpx;
}
.cvi .cvj .cvl {
    color: var(--theme-color-green, #07c160);
}
.cvi .aa {
    margin-top: 48rpx;
    width: 516rpx;
}
.cvm {
    background: #fff;
    border-radius: 24rpx;
    padding: 40rpx;
    width: 580rpx;
}
.cvm .cvn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3a4ccc.png.slim.png');
}
.cvm .apm,
.cvm .cvn {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 80rpx;
    margin: 0 auto;
    width: 80rpx;
}
.cvm .apm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d360c0.png.slim.png');
}
.cvm .cvo {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    margin-top: 24rpx;
}
.cvm .cvo,
.cvm .cvp {
    line-height: 1;
    text-align: center;
}
.cvm .cvp {
    color: #9c9c9c;
    font-size: 24rpx;
    margin: 16rpx auto 40rpx;
}
.cvm .cvq {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-top: 24rpx;
    text-align: center;
}
.cvm .cvq text {
    color: #ff6722;
}
.cvm .cvr {
    color: #58595b;
    font-size: 28rpx;
    line-height: 44rpx;
    margin-top: 24rpx;
}
.cvm .cvr text {
    color: #ff6722;
}
</style>
