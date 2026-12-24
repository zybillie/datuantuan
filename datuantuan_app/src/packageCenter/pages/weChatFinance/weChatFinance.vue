<template>
    <view>
        <r style="display: contents">
            <el usePlace title="提现"></el>
            <k1 v-if="!!withSuccess"></k1>
            <v class="c35">
                <block v-if="!withSuccess">
                    <v class="ctz">
                        <v class="item">
                            <text class="j2">到账账户</text>
                            <text class="dl">微信零钱</text>
                        </v>
                        <v class="item">
                            <text class="j2">账户实名</text>
                            <input @input="changeName" :class="'dl ' + (userName ? 'dif' : '')" placeholder="请输入绑定微信支付的实名" placeholderClass="c" :value="userName" />
                        </v>
                    </v>
                    <v class="gk">
                        <v class="bfw">
                            提现金额
                            <text>（0手续费）</text>
                        </v>
                        <v class="g5">
                            <text class="gp">￥</text>
                            <text class="aam" v-if="!withdrawAmount">请输入</text>
                            <input @input="changeAmount" :class="'ep ' + (amount ? 'clv' : '')" type="digit" :value="withdrawAmount" />
                        </v>
                        <v class="h9"></v>
                        <v class="c8o">
                            <text class="cw-">当前可提现金额￥{{ amount }}，</text>
                            <v @tap.native="withdrawAll" class="dih">全部提现</v>
                        </v>
                    </v>
                    <v @tap.native="submit" class="lf">确认提现</v>
                    <v class="dii" v-if="showSaleTips">注：为保证您的财产安全，此处实名信息与店铺实名信息相同；若微信支付不可使用，建议您使用银行卡提现。</v>
                </block>
                <block v-else>
                    <v class="fq">
                        <v class="left">
                            <v class="dij"></v>
                            <v class="bp4"></v>
                            <v class="dij"></v>
                            <v class="bp4"></v>
                            <v class="gp"></v>
                        </v>
                        <v class="dd">
                            <v class="dl">发起提现申请</v>
                            <v class="dl">审核阶段</v>
                            <v class="dl dal">{{ tips }}</v>
                        </v>
                    </v>
                    <v class="dik">
                        <v class="dil">
                            <text class="j2">提现金额</text>
                            <text class="j2">￥{{ withdrawAmount }}</text>
                        </v>
                        <v class="dil">
                            <text class="j2">到账微信账户</text>
                            <text class="j2">{{ userName }}</text>
                        </v>
                    </v>
                    <v @tap.native="backFinance" class="lf">完成</v>
                </block>
            </v>
            <!-- parse <include src="../../a/b/a.wxml"></include> -->
            <block>
                <p slow @close="fW" :show="showSelectAuth" :title="showPersonalAuth ? '请选择您的身份' : '请选择主体类型'" titleClass="csv">
                    <v class="csw" slot="sup-title" v-if="!showPersonalAuth">(提现需要完成实名认证)</v>
                    <v class="csx" slot="body">
                        <v class="csy">
                            <v @tap.native="fX($event, { type: item.type })" class="crw" :data-type="item.type" v-for="(item, index) in authList" :key="index">
                                <v class="cry">
                                    {{ item.name }}
                                    <text v-if="item.tips">{{ item.tips }}</text>
                                </v>

                                <v class="csz" v-if="item.type === authType"></v>
                            </v>
                            <v class="cs1" v-if="authType === AUTH_BODY_TYPE.COMPANY">认证为企业主体后，暂不支持更换为个人或个体工商主体</v>
                            <v class="cs1" v-else-if="authType === AUTH_BODY_TYPE.BUSINESS">实名认证为个体工商户主体后，暂不支持更换为个人主体</v>
                        </v>
                        <v class="cs2">
                            <v @tap.native.stop.prevent="handleNext" class="cs3" v-if="showPersonalAuth">下一步</v>
                            <v @tap.native.stop.prevent="f2" class="cs3" v-else>确认</v>
                        </v>
                        <t></t>
                    </v>
                </p>
                <c useDefaultBg @close="f0" closeType="inner" v-if="showRiskReview">
                    <v class="cs4">
                        <v class="cs6">资金正在财务结算流程中</v>
                        <v class="cs9">{{ riskViewInfo.tipInfo }}</v>
                        <v @tap.native="f0" class="cta" v-if="!needContactCustomer">好的</v>
                        <v @tap.native.stop.prevent="f6" class="cta" v-if="needContactCustomer">联系客服</v>
                        <v @tap.native="f1" class="ctd">我为什么不能提现</v>
                    </v>
                </c>
                <c @close="f7" :showClose="false" v-if="showAdviserModal">
                    <v class="cti">
                        <a showMenuByLongpress src="wx/92f6" vClass="ah5"></a>
                        <a showMenuByLongpress :src="contactQrCode" vClass="ctj"></a>
                    </v>
                </c>
                <c useDefaultBg @close="f0" closeType="inner" v-if="showManualReview">
                    <v class="cs4 cs5">
                        <block v-if="auditReject.rejectType">
                            <v class="cs6">
                                <a src="wx/21b0"></a>
                                您的审核暂未通过
                            </v>
                            <block v-if="auditReject.rejectType === REJECT_TYPE.COMP">
                                <v class="cs7">
                                    原因：
                                    <text>您未处理或已拒绝的售后订单比例过高</text>
                                </v>
                                <v class="cs8">请您及时处理售后订单后再次尝试，审核通过后即可正常提现。</v>
                            </block>
                            <block v-else-if="auditReject.rejectType === REJECT_TYPE.PER">
                                <v class="cs7">
                                    原因：
                                    <text>部分订单未发货或团员未确认收货</text>
                                </v>
                                <v class="cs8">
                                    <text>您可以尽快发货并上传物流单号。</text>
                                    处理完成后您可以再次提交申请，审核通过后即可正常提现。
                                </v>
                            </block>
                            <block v-else-if="auditReject.rejectType === REJECT_TYPE.RISK">
                                <v class="cs9">系统评估您的资金交易存在异常，暂时限制您的账户资金提现能力，请您及时向团员退还货款！</v>
                                <v class="cs9">
                                    具体依据请参考
                                    <text @tap.stop.prevent="f4">《快团团用户服务协议》</text>
                                    及平台发布相关规则。
                                </v>
                            </block>
                            <v class="cs9" v-else-if="auditReject.rejectType === REJECT_TYPE.LIMIT">
                                因账号违反法律法规或发布违禁团品，根据
                                <text @tap.stop.prevent="f4">《快团团用户服务协议》</text>
                                <text @tap="handleViewBanRule">《快团团禁发商品及信息管理规范》</text>
                                等规则，快团团有权对您的账户资金采取限制提现等措施，请您及时向团员退还货款！
                            </v>
                            <v @tap.native="f5" class="cta ctb">{{ auditReject.btnText }}</v>
                        </block>
                        <block v-else>
                            <v class="cs6">尊敬的快团团用户</v>
                            <v class="cs9">
                                <block v-if="approvalStatus === APPROVAL_STATUS.WAIT">您的提现申请已提交！预计1-3个工作日到账</block>
                                <block v-else-if="approvalStatus === APPROVAL_STATUS.NEED_FILE">请立即点击【补充材料】按照指引填写资料，审核通过即可正常提现</block>
                                <block v-else-if="approvalStatus === APPROVAL_STATUS.PENDING">您的材料已提交！审核通过后即可正常提现</block>
                                <block v-else>您的提现申请已提交！为了保障您的资金安全，请耐心等待官方审核。</block>
                            </v>
                            <v class="cs_">*此审核为快团团官方正常资金审核，审核通过后，即可正常提现。</v>
                            <v @tap.native="f3" class="cta ctb">
                                <block v-if="approvalStatus === APPROVAL_STATUS.NEED_FILE">补充材料</block>
                                <block v-else-if="approvalStatus === APPROVAL_STATUS.REFUSE">知道了</block>
                                <block v-else-if="approvalStatus === APPROVAL_STATUS.PENDING">审核中</block>
                                <block v-else>确定</block>
                            </v>
                        </block>
                    </v>
                </c>
            </block>
            <an id="_wxModal"></an>
            <c @close="closeRemind" closeType="inner" v-if="showRemindModal">
                <v class="dim">
                    <v class="din"></v>
                    <v class="dio">快团团安全助手提醒您</v>
                    <v class="dip">您的提现金额较大，建议使用银行卡提现，极速到账更安全</v>
                    <v @tap.native="handleWithdrawCard" class="aab">提现到银行卡(推荐)</v>
                    <v @tap.native="handleSubmit" class="diq">仍然提现到零钱</v>
                </v>
            </c>
            <i customWXContentSlot overDialog wxModal id="wx_confirm_withdrw_modal">
                <v class="dir">
                    基于您的交易情况，建议保留
                    <text>{{ recommendRemainAmountYuan }}</text>
                    元，便于处理后续的订单售后问题
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var e = require('../../$/a5');
var i = require('../../c');
(0, e.p)({
    pageProperties: i.dp,
    mixins: [i.dq],
    data: {
        needUserName: true,
        amount: null,
        withdrawAmount: '',
        withSuccess: false,
        userName: '',
        tips: '到账成功',
        isBandCard: false,
        auditStatus: null,
        userInfo: {},
        showSaleTips: false,
        $gray: {
            kttOfficalCustomerServiceUserNo: ''
        },
        showRemindModal: false
    },
    onLoad: (0, t._)(function (a) {
        var that = this;
        t.J.listen(200, (a) => {
            var {
                needUserName: t,
                userName: i,
                operatorName: r,
                amount: n,
                auditStatus: d,
                isBandCard: s,
                livenessStatus: o,
                wxWithdrawDailyLimit: u,
                wxSingleWithdrawLimit: h,
                hasApply: m,
                guideToCardWithdrawAmount: l,
                duringGuideToCardWithdrawTime: w,
                canBindCard: c
            } = a;
            that.setData({
                needUserName: t && !r,
                userName: i || r,
                amount: n,
                isBandCard: s,
                auditStatus: d,
                livenessStatus: o,
                wxWithdrawDailyLimit: u,
                showSaleTips: !i && r,
                wxSingleWithdrawLimit: h,
                hasApply: m,
                guideToCardWithdrawAmount: l,
                duringGuideToCardWithdrawTime: w,
                canBindCard: c
            });
        });
        that.submit = (0, t.bX)(that.submit, 1000);
        return (0, t.f)();
    }),
    onShow() {
        this.fU();
    },
    changeName(a) {
        this.setData({
            userName: a.detail.value
        });
    },
    changeAmount(a) {
        this.setData({
            withdrawAmount: a.detail.value
        });
    },
    withdrawAll() {
        this.setData({
            withdrawAmount: this.amount
        });
    },
    submit: (0, t._)(function () {
        var a;
        var that = this;
        var { withdrawAmount: i, amount: r, userName: n, wxWithdrawDailyLimit: d, wxSingleWithdrawLimit: s, guideToCardWithdrawAmount: o, duringGuideToCardWithdrawTime: u } = that;
        var h = Math.round(100 * parseFloat(i, 10)) || 0;
        var m = Math.round(100 * parseFloat(r, 10)) || 0;
        var l = Math.round(100 * parseFloat(d, 10)) || 0;
        var w = Math.round(100 * parseFloat(s, 10)) || 0;
        if (/^\d+(\.\d{1,2})?$/.test(i)) {
            n
                ? h < 100
                    ? (a = '提现至微信零钱时，金额不能少于1元')
                    : h > m
                    ? (a = '提现金额不能大于账户可提现金额')
                    : h > w
                    ? (a = '零钱提现单笔限额' + s + '元，请修改提现金额')
                    : h > l && (a = '每日提现限额' + d + '元，可修改金额或提现到银行卡')
                : (a = '请填写转账账户姓名');
        } else {
            a = '请输入正确金额';
        }
        if (!a) {
            that.$click({
                page_el_sn: 3433204
            });
            var c = Math.min(Math.max(Math.round(0.1 * m), 10000), m);
            var p = m - h;
            return (0, t.d)(
                function () {
                    if (p < c) {
                        that.setData({
                            recommendRemainAmountYuan: t.N.price(c, 100)
                        });
                        return (0, t.f)(
                            that.$showModal({
                                id: 'wx_confirm_withdrw_modal',
                                cancelText: '继续提现',
                                confirmText: '使用推荐金额'
                            }),
                            function (a) {
                                if (a.confirm) {
                                    h = m - c;
                                    that.setData({
                                        withdrawAmount: t.N.price(h, 100)
                                    });
                                }
                            }
                        );
                    }
                },
                function () {
                    h >= o && u
                        ? that.setData({
                              showRemindModal: true
                          })
                        : that.handleSubmit();
                }
            );
        }
        that.$showToast({
            title: a,
            icon: 'none'
        });
    }),
    handleSubmit: (0, t._)(function (e) {
        var that = this;
        if (e) {
            that.$click({
                page_el_sn: 5312719
            });
        }
        var { withdrawAmount: n, userName: d } = that;
        var s = Math.round(100 * parseFloat(n)) || 0;
        return (0, t.f)(
            (0, t.b)(
                a(
                    a({}, i.dr),
                    {},
                    {
                        data: {
                            amount: s,
                            realName: d
                        }
                    }
                )
            ),
            function (a) {
                var t = a.result || {};
                var e = +t.withdrawStatus;
                if (2 === e || 3 === e) {
                    that.setData({
                        withSuccess: 2 === e || 3 === e,
                        tips: 3 === e ? '到账成功' : '微信处理中',
                        showRemindModal: false
                    });
                } else {
                    var i = t.errorMsg || '提现失败';
                    that.$showToast({
                        title: i,
                        icon: 'none'
                    });
                }
            }
        );
    }),
    closeRemind() {
        this.setData({
            showRemindModal: false
        });
    },
    backFinance() {
        (0, t.dy)();
    },
    clearAmount() {
        this.setData({
            withdrawAmount: ''
        });
    },
    handleWithdrawCard() {
        this.$click({
            page_el_sn: 5312718
        });
        this.closeRemind();
        this.fY({
            needRisk: true
        });
    }
});
</script>
<style>
.csv {
    align-items: center;
    display: flex;
}
.csw {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
    margin-left: 4rpx;
}
.csx {
    background: #fff;
    overflow: hidden;
}
.csx .csy {
    height: 482rpx;
    position: relative;
}
.csx .csy .crw {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 94rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.csx .csy .crw .cry {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.csx .csy .crw .cry text {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-left: 12rpx;
}
.csx .csy .crw .csz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1b28.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
.csx .cs1 {
    align-items: center;
    background: #fff9e4;
    bottom: 0;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    left: 0;
    line-height: 34rpx;
    padding-left: 32rpx;
    position: absolute;
    width: 750rpx;
}
.csx .cs2 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.csx .cs2 .cs3 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.cs4,
.csx .cs2 .cs3 {
    align-items: center;
    display: flex;
}
.cs4 {
    background: #fff;
    border-radius: 16rpx;
    flex-direction: column;
    padding: 48rpx 44rpx 40rpx;
    width: 590rpx;
}
.cs4.cs5 {
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.cs4 .cs6 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 500;
    justify-content: center;
    line-height: 34rpx;
}
.cs4 .cs6 image {
    height: 54rpx;
    margin-right: 16rpx;
    width: 54rpx;
}
.cs4 .cs7,
.cs4 .cs8 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
}
.cs4 .cs7 text {
    color: #ff6722;
    font-weight: 700;
}
.cs4 .cs8 text {
    color: #151516;
    font-weight: 700;
}
.cs4 .cs9 {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 42rpx;
    margin-top: 24rpx;
    white-space: pre-wrap;
}
.cs4 .cs9 text,
.cs4 .cs_ {
    color: var(--theme-color-green, #07c160);
}
.cs4 .cs_ {
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 24rpx;
}
.cs4 .cta {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    line-height: 90rpx;
    margin-top: 40rpx;
    width: 502rpx;
}
.cs4 .cta.ctb {
    width: 516rpx;
}
.cs4 .ctd {
    color: #3334f2;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 32rpx;
    text-decoration: underline;
}
.cti {
    position: relative;
}
.cti,
.cti .ah5 {
    height: 706rpx;
    width: 528rpx;
}
.cti .ctj {
    height: 261rpx;
    left: 50%;
    position: absolute;
    top: 264rpx;
    transform: translateX(-50%);
    width: 261rpx;
}
page {
    background: #f5f5f5;
}
v,
view {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
.c35 {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.c35 .ctz {
    background: #fff;
    width: 100%;
}
.c35 .ctz .item {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding-left: 32rpx;
    position: relative;
    width: 100%;
}
.c35 .ctz .item:first-child {
    border-bottom: 2rpx solid #f4f4f4;
}
.c35 .ctz .item .j2 {
    color: #151516;
    font-size: 30rpx;
}
.c35 .ctz .item .dl {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 96rpx;
    margin-left: 30rpx;
    width: 488rpx;
}
.c35 .ctz .item .dl.dif {
    width: 300rpx;
}
.c35 .ctz .item .c {
    color: #9c9c9c;
}
.c35 .gk {
    background: #fff;
    margin-top: 24rpx;
    width: 100%;
}
.c35 .gk .bfw {
    color: #151516;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
    padding: 0 32rpx;
}
.c35 .gk .bfw text {
    font-size: 26rpx;
}
.c35 .gk .g5 {
    align-items: center;
    background: #fff;
    display: flex;
    height: 128rpx;
    padding: 0 32rpx;
    position: relative;
}
.c35 .gk .g5 .gp {
    color: #151516;
    font-size: 72rpx;
    font-weight: 700;
}
.c35 .gk .g5 .aam {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
    left: 120rpx;
    position: absolute;
}
.c35 .gk .g5 .ep {
    color: #151516;
    font-size: 72rpx;
    height: 94rpx;
    line-height: 94rpx;
    margin-left: 16rpx;
    width: 500rpx;
}
.c35 .gk .g5 .ep.clv {
    font-weight: 700;
}
.c35 .gk .c8o {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 26rpx;
    height: 96rpx;
    padding: 0 32rpx;
}
.c35 .gk .c8o .cw- {
    color: #58505b;
    font-weight: 400;
}
.c35 .gk .c8o .dih {
    color: var(--theme-color-green, #07c160);
}
.c35 .lf {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 32rpx;
    width: 702rpx;
}
.c35 .dii {
    color: #ff7300;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 36rpx;
    margin-top: 24rpx;
    width: 702rpx;
}
.c35 .fq {
    background: #fff;
    border-radius: 8rpx;
    padding: 40rpx 0 40rpx 22rpx;
    width: 702rpx;
}
.c35 .fq,
.c35 .fq .left {
    align-items: center;
    display: flex;
}
.c35 .fq .left {
    flex-direction: column;
}
.c35 .fq .left .dij {
    background: hsla(0, 0%, 61%, 0.5);
    border-radius: 50%;
    height: 16rpx;
    margin-top: 8rpx;
    width: 16rpx;
}
.c35 .fq .left .dij:first-child {
    margin-top: 12rpx;
}
.c35 .fq .left .bp4 {
    background: #f4f4f4;
    height: 60rpx;
    margin-top: 8rpx;
    width: 4rpx;
}
.c35 .fq .left .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d0ac.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-top: 8rpx;
    width: 32rpx;
}
.c35 .fq .dd {
    margin-left: 16rpx;
}
.c35 .fq .dd .dl {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
    margin-top: 52rpx;
}
.c35 .fq .dd .dl:first-child {
    margin-top: 0;
}
.c35 .fq .dd .dl.dal {
    color: var(--theme-color-green, #07c160);
    margin-top: 60rpx;
}
.c35 .dik {
    background: #fff;
    border-radius: 8rpx;
    flex-direction: column;
    margin-top: 24rpx;
    width: 702rpx;
}
.c35 .dik,
.c35 .dik .dil {
    align-items: center;
    display: flex;
}
.c35 .dik .dil {
    height: 96rpx;
    justify-content: space-between;
    width: 642rpx;
}
.c35 .dik .dil text {
    color: #58505b;
    font-size: 30rpx;
    font-weight: 400;
}
.c35 .dik .dil:first-child {
    border-bottom: 2rpx solid #f4f4f4;
}
.dim {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.dim .din {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d3d5.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 106rpx;
    width: 92rpx;
}
.dim .dio {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-top: 42rpx;
}
.dim .dip {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
    text-align: center;
}
.dim .aab {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 48rpx;
    width: 516rpx;
}
.dim .diq {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.dir {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
}
.dir text {
    color: #ff6722;
}
</style>
