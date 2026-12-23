<template>
    <view>
        <r style="display: contents">
            <el usePlace title="余额"></el>
            <swiper autoplay circular vertical @change="bE" class="nw" duration="1000" easingFunction="linear" :interval="tipsSwiperInterval" v-if="tipsVos.length">
                <swiper-item @touchmove.stop.prevent="bG" v-for="(item, index) in tipsVos" :key="index">
                    <v @tap.native="bH($event, { item })" class="c33" :data-item="item">
                        <v class="a83">
                            <h5 :content="item.content" :fontSize="tipsSwiperMarqueeFontSize" :isActive="tipsSwiperCurrent === index" :maxWidth="tipsSwiperMarqueeMaxWidth"></h5>
                        </v>
                        <v class="a42" v-if="item.url">查看</v>
                    </v>
                </swiper-item>
            </swiper>
            <v class="index-page c34">
                <v class="c35">
                    <v class="c36">总金额</v>
                    <v class="c37">
                        <text>¥</text>
                        {{ canAdminViewBalance ? amount : '-' }}
                    </v>
                    <v class="c39" v-if="frozenAmtForBizYuan">其中¥{{ frozenAmtForBizYuan }}冻结中，不可提现或支付</v>
                    <v @tap.native="DF" class="c38" v-else-if="withdrawableAmt !== amount">
                        <text class="g5">可提现：¥{{ withdrawableAmt }}</text>
                        <v class="nl" v-if="showFeedBackRedPoint"></v>
                        <v class="ev"></v>
                    </v>
                    <v class="c4c" v-if="feeBackInfo.show">
                        <v class="c4d"></v>
                        <v class="c4e">
                            <text>{{ feeBackInfo.displayText }}</text>
                            <text class="c4f">￥{{ feeBackInfo.feeAmount }}</text>
                        </v>
                    </v>
                    <v @tap.native="Dz" class="c4h" v-if="chargeEntry && !isAdmin">
                        <text>去支付</text>
                        <a src="/static/packageCenter/pages/finance/wx/151c.png"></a>
                    </v>
                    <v class="c4g" v-else></v>
                    <block v-if="canAdminBankWithdraw">
                        <v class="c3_">
                            <v class="gr">{{ wxWithdraw.withdrawGuideBankBubbleText || '6:30~23:30，极速到账更安全' }}</v>
                        </v>
                        <v class="c3-">
                            <button @tap="Dw" :class="'a c4a ' + (auditStatus === AUDIT_STATUS.CHECKING || auditStatus === null ? 'b' : '')">提现至银行卡(推荐)</button>
                        </v>
                    </block>
                    <v @tap.native="Dv" class="c4b" v-if="!isAdmin">提现至零钱</v>
                </v>
                <v class="be0">
                    <cs :publicNumber="ACTION_PROP.FINANCE"></cs>
                </v>
                <block v-if="!isAdmin">
                    <block v-if="auditStatus === AUDIT_STATUS.PASS">
                        <v class="crv">
                            <v @tap.native="DE" class="c4i">
                                <v class="c4l">
                                    <v>主体信息修改</v>
                                    <v class="c4m" v-if="exemptStatus === 3">免登声明被驳回</v>
                                </v>
                                <v class="d"></v>
                            </v>
                            <v class="c4j" v-if="isEditRealName && (modifyRefuseReason || isModifyChecking)">
                                <v class="c4k"></v>
                                <text v-if="modifyRefuseReason">修改失败原因: {{ modifyRefuseReason }}</text>
                                <text v-else-if="isModifyChecking">实名修改正在审核中，预计7-15个工作日可完成审核~</text>
                            </v>
                        </v>
                        <v class="crv">
                            <v @tap.native="handleModifyName($event, { type: 'modfiy' })" class="c4i" data-type="modfiy">
                                <v class="c4l">主体变更</v>
                                <v class="d"></v>
                            </v>
                            <v class="c4j" v-if="!isEditRealName && (modifyRefuseReason || isModifyChecking)">
                                <v class="c4k"></v>
                                <text v-if="modifyRefuseReason">更换失败原因: {{ modifyRefuseReason }}</text>
                                <text v-else-if="isModifyChecking">实名更换正在审核中，预计7-15个工作日可完成审核~</text>
                            </v>
                        </v>
                    </block>
                    <v class="crv" v-else>
                        <v @tap.native="DM" class="c4i">
                            <v class="c4l">实名认证</v>
                            <v class="d"></v>
                        </v>
                        <v
                            class="c4j"
                            v-if="
                                auditStatus === AUDIT_STATUS.CHECKING ||
                                livenessStatus === LIVENESS_STATUS.WAIT ||
                                (auditStatus === AUDIT_STATUS.REJECT && (refuseReasonList.length > 0 || auditMsg))
                            "
                        >
                            <v class="c4k"></v>
                            <block v-if="auditStatus === AUDIT_STATUS.REJECT && (refuseReasonList.length > 0 || auditMsg)">
                                <text>失败原因:</text>
                                <text v-if="refuseReasonList.length === 0 && auditMsg">{{ auditMsg }}</text>
                                <text v-if="refuseReasonList.length > 0" v-for="(item, index) in refuseReasonList" :key="index">
                                    {{ index + 1 + '.' + item }}
                                </text>
                            </block>
                            <text v-else-if="auditStatus === AUDIT_STATUS.CHECKING">您的身份正在审核中，预计2-3个工作日可完成审核~</text>
                            <text v-else-if="livenessStatus === LIVENESS_STATUS.WAIT">您的人脸正在审核中，预计1-2个工作日可完成审核~</text>
                        </v>
                    </v>
                </block>
                <v @tap.native="Dx" class="c4i" v-if="!isAdmin">
                    <v class="c4l">资产明细</v>
                    <v class="d"></v>
                </v>
                <v @tap.native="Dy" class="c4i" v-if="!isAdmin">
                    <v class="c4l">提现进度</v>
                    <v class="d"></v>
                </v>
                <v @tap.native="DA" class="c4i" v-if="canAdminExportBill">
                    <v class="c4l">导出账单</v>
                    <v class="d"></v>
                </v>
                <v @tap.native="DC" class="c4i" v-if="!isAdmin">
                    <v class="c4l">发票管理</v>
                    <v class="d"></v>
                </v>
                <j8
                    :isAuditPass="auditStatus === AUDIT_STATUS.PASS"
                    :limitAmountYuan="limitAmountYuan"
                    :withdrawGuide5Text="wxWithdraw.withdrawGuide5Text"
                    :withdrawLimitAmount="withdrawLimitAmount"
                ></j8>
                <t></t>
            </v>
            <cs
                @closeDialog="setDataBooleanChange($event, { path: 'showPublicNumberGuide' })"
                data-path="showPublicNumberGuide"
                :publicNumber="ACTION_PROP.FINANCE_DIALOG"
                v-if="showPublicNumberGuide"
            ></cs>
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
            <p slow @close="DI" :show="showModifyPanel" title="请选择更换主体类型">
                <v class="csx" slot="body">
                    <v class="csy">
                        <v
                            @tap.native="DG($event, { path: 'modifyAuthType', type: item.type })"
                            class="crw cs0"
                            data-path="modifyAuthType"
                            :data-type="item.type"
                            v-for="(item, index) in modifyAuthList"
                            :key="index"
                        >
                            <v class="cry">{{ item.name }}</v>

                            <v class="csj">{{ item.tips }}</v>

                            <v class="csz" v-if="item.type === modifyAuthType"></v>
                        </v>
                        <v class="cs1" v-if="modifyAuthType === AUTH_BODY_TYPE.COMPANY">认证为企业主体后，暂不支持更换为个人或个体工商主体</v>
                        <v class="cs1" v-else-if="modifyAuthType === AUTH_BODY_TYPE.BUSINESS">实名认证为个体工商户主体后，暂不支持更换为个人主体</v>
                    </v>
                    <v class="cs2">
                        <v @tap.native.stop.prevent="handleModifySubmit" class="cs3">确认</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <p overHeader slow @close="DJ" :show="showPToBPanel" title="请选择更换方式">
                <v class="csx" slot="body">
                    <v class="csy" style="height: 334rpx">
                        <v
                            @tap.native="DG($event, { path: 'pToBType', type: item.type })"
                            class="crw cs0"
                            data-path="pToBType"
                            :data-type="item.type"
                            v-for="(item, index) in PTOB_LIST"
                            :key="index"
                        >
                            <v class="cry">{{ item.name }}</v>

                            <v class="csj"></v>

                            <v class="csz" v-if="item.type === pToBType"></v>
                        </v>
                    </v>
                    <v class="cs2">
                        <v @tap.native.stop.prevent="DK" class="cs3">确认</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <c @close="setDataBooleanChange($event, { path: 'showBillModal' })" closeType="inner" data-path="showBillModal" v-if="showBillModal">
                <v class="c4w">
                    <a src="wx/9c81" vClass="c4x"></a>
                    <v class="c4y">您有正在开具中的发票</v>
                    <v class="c4z">发票开具完成后才可提交实名变更，请耐心等待或联系客服。</v>
                    <v @tap.native="DC($event, { path: 'showBillModal' })" class="c43" data-path="showBillModal">去查看</v>
                </v>
            </c>
            <c @close="setDataBooleanChange($event, { path: 'showNegativeBillModal' })" closeType="inner" data-path="showNegativeBillModal" v-if="showNegativeBillModal">
                <v class="c4w">
                    <a src="wx/dbd6" vClass="c4x"></a>
                    <v class="c4y">您有未结清的负数账单</v>
                    <v class="c40">您有需要结清的已产生的负数账单如下，请确认处理方式，未结清的负数账单在实名变更后将由新主体继承。</v>
                    <v class="a6q">
                        <scroll-view scrollY class="a5l">
                            <v class="c41" v-for="(item, index) in negativeBillList" :key="index">
                                {{ item.billType }}:

                                <text>{{ item.amountYuan }}</text>

                                元
                            </v>
                        </scroll-view>
                    </v>
                    <v @tap.native="handleContinue" class="c43">暂不处理，确认由新主体继承</v>
                    <v @tap.native="openContact" class="c42">去线下处理</v>
                </v>
            </c>
            <a1 @close="hideAuthSignProtocol" @success="X" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <e7 :pageSn="pageSn" v-if="showCommonToast"></e7>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../c');
var n = {
    url: '/api/ktt_gateway/api/user/mall/query_mall_audit_info',
    $c: true
};
var s = new Date().getDate();
var o = s >= 1 && s <= 15;
var r = {
    riskReviewBtnEle: 4462391,
    againReviewBtnEle: 4462392,
    chargeBtnEle: 5312723,
    wxWithdrawBtnEle: 5312722,
    bankWithdrawBtnEle: 5312721
};
var h = [
    {
        type: i.aJ.PToOldB,
        name: '个体工商户经营者为原主体'
    },
    {
        type: i.aJ.PToNewB,
        name: '个体工商户经营者为新主体'
    }
];
(0, a.f_)({
    pageProperties: a.h1,
    behaviors: [
        (0, a.bI)({
            mapState: {
                userInfo: a.bL,
                bUserInfo: a.bY
            }
        }),
        a.cc,
        a.h2,
        a.a,
        i.aG,
        a.c1,
        a.f$,
        i.aH
    ],
    data: {
        ACTION_PROP: a.bJ,
        withdrawableAmt: 0,
        refuseReasonList: [],
        startMonth: '2019-10-01',
        pageNumber: 1,
        hasMore: true,
        selectMonth: a.N.formatTime(false, 'YYYY-MM-dd'),
        withdrawList: [],
        ticketTime: null,
        tips: '资金到账时间预计有1分钟延迟，请耐心等待',
        emailAddress: '',
        lastMonth: new Date().getMonth() || 12,
        showWithdrawDialog: false,
        feeBackInfo: {
            show: false,
            feeAmount: 0,
            displayText: ''
        },
        livenessStatus: null,
        feeAmount: 0,
        showFeeBackInfo: false,
        financeProblemTip: '',
        needLiveness: false,
        isHitRisk: false,
        mallId: '',
        wxWithdraw: {},
        limitAmountYuan: '',
        chargeEntry: false,
        trackingInfo: r,
        canBindCard: false,
        modifyAuthType: '',
        showModifyPanel: false,
        subjectType: i.aI.PERSON,
        frozenAmtForBizYuan: '',
        showFeedBackRedPoint: false,
        isModifyChecking: false,
        isAdmin: false,
        canAdminViewBalance: false,
        canAdminBankWithdraw: false,
        canAdminExportBill: false,
        modifyRefuseReason: '',
        showBillModal: false,
        showNegativeBillModal: false,
        negativeBillList: [],
        showPublicNumberGuide: true,
        pageSn: a.h1.page_sn,
        showCommonToast: false,
        showAdviserModal: false,
        PTOB_LIST: h,
        pToBType: i.aJ.PToOldB,
        exemptStatus: 0
    },
    initProperties: {
        feedBackRedPointLoaded: false
    },
    methods: {
        onLoad() {
            var { show_auth_modal: t, is_from_modify: e } = this.$query;
            this.s({
                showCommonToast: !t && !e
            });
            this.initData().then(() => {
                var { auditStatus: a } = this;
                if (t || e) {
                    if (a !== i.aK.PASS) {
                        this.DM();
                    } else {
                        this.handleModifyName();
                    }
                }
            });
            this.Dr();
            this.Dp();
            this.queryTips();
            this.fR();
            (0, a.g2)();
            this.Ds();
            this.bD({
                fontSize: 26,
                maxWidth: 694
            });
            this.aC('facePopup');
        },
        onShow() {
            if (this.$hasShow) {
                this.initData();
            }
        },
        initData: (0, a._)(function () {
            var that = this;
            (0, a.i)({
                title: '加载中',
                mask: true
            });
            return (0, a.f)(Promise.all([that.getAmount(), (0, a.b)(n), that.$baseRequest(i.O), that.$baseRequest(i.aO), that.DB(), that.fS()]).catch(a.e), function (e) {
                var [i, n = {}, s = {}, o = {}, r, h] = e || [];
                var d = (n || {}).result || {};
                var u = d.mallId || '';
                var { balance: l = 0 } = o.result || {};
                var c = a.N.price(l >= 0 ? l : 0, 100);
                var {
                    wxWithdrawDailyLimit: f,
                    bindBank: w,
                    mallLivenessStatus: m,
                    canBankWithdraw: p,
                    canNotWxWithdrawReason: y,
                    wxWithdrawLimitWithBindBank: B,
                    withdrawGuideTopYellowText: D
                } = (s || {}).result || {};
                var T = c > 0 ? '您有' + c + '元预计1分钟后到账，请耐心等待' : D || '资金到账时间预计有1分钟延迟，请耐心等待';
                var { amount: g, withdrawableAmt: v, frozenAmtForBizYuan: A } = i || {};
                that.s({
                    amount: g,
                    withdrawableAmt: v,
                    frozenAmtForBizYuan: A,
                    isBandCard: w,
                    auditStatus: (d && d.auditStatus) || 0,
                    auditMsg: (d && d.cMallAuditInfo && d.cMallAuditInfo.auditMsg) || '',
                    refuseReasonList: (d && d.cMallAuditInfo && d.cMallAuditInfo.refuseReasonList) || [],
                    mallId: u,
                    pageNumber: 1,
                    wxWithdraw: s.result || {},
                    livenessStatus: m,
                    tips: T,
                    tipsVos: that.bF(
                        [
                            {
                                tipsType: -1001,
                                content: T
                            }
                        ].concat(that.tipsVos || []),
                        'tipsType'
                    ),
                    withdrawLimitAmount: a.N.price(f, 100),
                    needLiveness: !p || 3 === y || 5 === y || 11 === y || 6 === y || 13 === y,
                    isHitRisk: !!s && null === s.result,
                    limitAmountYuan: B > 0 ? a.N.price(B, 100) : ''
                });
                that.queryMyAdminPerm(true, () => {
                    var e = that.$getCurrentProxyUserNo();
                    that.s({
                        canAdminExportBill: that.checkPerm('export_bill', false),
                        canAdminBankWithdraw: that.checkPerm('bank_withdraw', false),
                        canAdminViewBalance: that.checkPerm('view_balance', false),
                        isAdmin: !!e && !(0, a.cf)(e)
                    });
                });
                (0, a.j)();
                that.Dn();
            });
        }),
        Dn() {
            this.$baseRequest({
                url: '/api/ktt_gateway/charge_entry/query_validation',
                $c: true,
                $e: true
            })
                .then((t) => {
                    this.s({
                        chargeEntry: !!t.result.showChargeEntry
                    });
                })
                .catch(() => {
                    this.s({
                        chargeEntry: false
                    });
                });
        },
        onCurrentProxyChange() {
            this.onShow();
        },
        Do() {
            return this.$baseRequest(
                e(
                    e({}, i.aL),
                    {},
                    {
                        data: {
                            need_pop_info: 1,
                            action_type: 1
                        }
                    }
                )
            );
        },
        Dp: (0, a._)(function () {
            var that = this;
            if (o) {
                return (0, a.o)(
                    function () {
                        return (0, a.f)(that.Do().catch(a.e), function (e) {
                            if (2 === (e = e || {}).status && 1 === e.needPop) {
                                var i = {
                                    show: true,
                                    feeAmount: a.N.price(e.feeAmount, 100) || 0
                                };
                                1 === e.bizType
                                    ? ((i.displayText = e.month ? e.month + '月手续费到账' : ''),
                                      that.s({
                                          feeBackInfo: i
                                      }))
                                    : 0 === e.bizType
                                    ? ((i.displayText = e.month ? e.month + '月邀请提成' : ''),
                                      that.s({
                                          feeBackInfo: i
                                      }))
                                    : that.Dq();
                            }
                        });
                    },
                    function () {
                        that.Dq();
                    }
                );
            }
        }),
        Dq() {
            this.s({
                'feeBackInfo.show': false
            });
        },
        getAmount: (0, a._)(function () {
            var t = '-';
            var i = 0;
            var n = '';
            return (0, a.f)(
                this.$baseRequest(
                    e(
                        e({}, a.fW),
                        {},
                        {
                            data: {}
                        }
                    )
                )
                    .then((e) => {
                        var { availableBalance: s, withdrawableAmt: o, frozenAmtForBiz: r } = e.result || {};
                        t = a.N.price(s, 100);
                        i = a.N.price(o, 100);
                        n = r ? a.N.price(r, 100) : '';
                    })
                    .catch(a.e),
                function () {
                    return {
                        amount: t,
                        withdrawableAmt: i,
                        frozenAmtForBizYuan: n
                    };
                }
            );
        }),
        Dr: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/collection_activity/activity/withdraw/valid_billing_start_date',
                        $e: true
                    })
                    .catch(a.e),
                function (e) {
                    var i = e ? e.result : {};
                    if (i && i.date) {
                        that.s({
                            startMonth: a.N.formatTime(Math.floor(i.date / 1000), 'YYYY-MM-dd')
                        });
                    }
                    var n = a.N.formatTime(false, 'YYYY-MM-dd');
                    that.s({
                        endMonth: n
                    });
                }
            );
        }),
        Ds: (0, a._)(function () {
            var that = this;
            if (!that.feedBackRedPointLoaded) {
                that.feedBackRedPointLoaded = true;
                return (0, a.f)(that.$baseRequest(i.aP).catch(a.e), function (e) {
                    var i = (0, a.k)(e || {}, 'hasNew') || false;
                    if (i) {
                        var n = (0, a.aF)(() => a.w.getStorageSync('106'), '');
                        that.s({
                            showFeedBackRedPoint: i && new Date().toDateString() !== n
                        });
                    }
                });
            }
        }),
        Dt() {
            var { isBandCard: t, auditStatus: e, livenessStatus: i, withdrawableAmt: n, wxWithdraw: s, hasApply: o, canBindCard: r } = this;
            var {
                needUserName: h,
                operatorName: d,
                userName: u,
                wxWithdrawDailyLimit: l,
                canWxWithdraw: c,
                wxSingleWithdrawLimit: f,
                guideToCardWithdrawAmount: w,
                duringGuideToCardWithdrawTime: m
            } = s;
            a.J.cancel(200);
            a.J.trigger(200, {
                needUserName: h,
                userName: u || '',
                operatorName: d,
                amount: n,
                isBandCard: t,
                auditStatus: e,
                livenessStatus: i,
                wxWithdrawDailyLimit: a.N.price(l, 100),
                wxSingleWithdrawLimit: a.N.price(f, 100),
                canWxWithdraw: c,
                canBindCard: r,
                hasApply: o,
                guideToCardWithdrawAmount: w,
                duringGuideToCardWithdrawTime: m
            });
        },
        Du: (0, a._)(function (t) {
            var that = this;
            var { mallId: n, isHitRisk: s } = that;
            var o = (0, a.ae)();
            if (n) {
                if ((that.$getCurrentProxyUserNo() || o) === o) {
                    if (!s) {
                        return (0, a.f)(that.checkProtocol(), function (n) {
                            if (n) {
                                var { isBandCard: s, needLiveness: o, wxWithdraw: r, limitAmountYuan: h } = that;
                                var { canWxWithdraw: d, canNotWxWithdrawReason: u } = r;
                                that.Dt();
                                return (function () {
                                    if (t) {
                                        return d
                                            ? (0, a.f)(that.fZ(i.aQ.wx), function (t) {
                                                  if (t) {
                                                      (0, a.O)({
                                                          url: a.L.weChatFinance
                                                      });
                                                  }
                                              })
                                            : (0, a.D)(function () {
                                                  if ((!o && 10 !== u && 12 !== u) || that.withdrawStatus()) {
                                                      return (0, a.D)(function () {
                                                          if ((4 !== u && 7 !== u) || s) {
                                                              var t = {
                                                                  content: '今日微信零钱提现额度已用完，请明日再提',
                                                                  cancelText: '取消',
                                                                  confirmText: '提现至银行卡'
                                                              };
                                                              if (8 === u) {
                                                                  t = {
                                                                      title: '您的零钱提现额度已用完，请提现到银行卡',
                                                                      content: '银行卡极速到账期间，零钱累计额度' + h + '元，为了您的资金安全，请使用银行卡提现',
                                                                      cancelText: '取消',
                                                                      confirmText: '提现到银行卡'
                                                                  };
                                                              }
                                                              return (0, a.f)(that.$showModal(t), function (t) {
                                                                  if (t.confirm) {
                                                                      that.Dw();
                                                                  }
                                                              });
                                                          }
                                                          return (0, a.f)(
                                                              that.$showModal({
                                                                  title: '提示',
                                                                  content: '为保证您的资金安全，请完成绑卡',
                                                                  confirmText: '前往绑卡'
                                                              }),
                                                              function (t) {
                                                                  if (t.confirm) {
                                                                      that.fY();
                                                                  }
                                                              }
                                                          );
                                                      });
                                                  }
                                              });
                                    }
                                    that.fY({
                                        needRisk: true
                                    });
                                })();
                            }
                        });
                    }
                    that.$showToast({
                        title: '账户异常，请稍后重试~'
                    });
                } else {
                    that.$showToast({
                        title: '管理员不可提现团长资金'
                    });
                }
            } else {
                that.$showToast({
                    title: '暂无可提现资产'
                });
            }
        }),
        Dv() {
            this.$click({
                page_el_sn: r.wxWithdrawBtnEle
            });
            var { subjectType: t } = this;
            t !== i.aI.COMPANY
                ? this.Du(true)
                : this.$showToast({
                      title: '企业主体不支持微信提现，请您前往银行卡提现'
                  });
        },
        Dw: (0, a._)(function (t) {
            var e = false;
            var that = this;
            var { isAdmin: s, canAdminBankWithdraw: o, isBandCard: h } = that;
            if (t) {
                that.$click({
                    page_el_sn: r.bankWithdrawBtnEle
                });
            }
            return (0, a.d)(
                function () {
                    if (s && o) {
                        return (0, a.d)(
                            function () {
                                if (h) {
                                    return (0, a.f)(that.checkProtocol(), function (t) {
                                        if (t) {
                                            return (0, a.f)(that.fZ(i.aQ.card), function (t) {
                                                t
                                                    ? (0, a.O)({
                                                          url: a.L.adminBankFinance
                                                      })
                                                    : (e = true);
                                            });
                                        }
                                        e = true;
                                    });
                                }
                                that.$showToast({
                                    title: '请联系团长，先完成绑卡再提现'
                                });
                            },
                            function (t) {
                                if (e) {
                                    return t;
                                }
                                e = true;
                            }
                        );
                    }
                },
                function (t) {
                    if (e) {
                        return t;
                    }
                    that.Du();
                }
            );
        }),
        Dx() {
            if (
                this.DD({
                    title: '暂无资产明细记录'
                })
            ) {
                this.fY({
                    scope: 4001,
                    isJump: true
                });
            }
        },
        Dy() {
            if (
                this.DD({
                    title: '暂无提现记录'
                })
            ) {
                this.fY({
                    scope: 1002,
                    isJump: true
                });
            }
        },
        Dz() {
            this.$click({
                page_el_sn: r.chargeBtnEle
            });
            (0, a.O)({
                url: a.L.rechargeFinance
            });
        },
        queryTips: (0, a._)(function () {
            var that = this;
            return (0, a.G)(
                (0, a.o)(function () {
                    return (0, a.f)(
                        that.$baseRequest(
                            e(
                                e({}, a.gJ),
                                {},
                                {
                                    data: {
                                        page_id: that.pageProperties.page_sn + ''
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var { tipsVos: a = [] } = e || {};
                            that.s({
                                tipsVos: that.bF(that.tipsVos.concat(a), 'tipsType')
                            });
                        }
                    );
                }, a.q)
            );
        }),
        DA() {
            if (this.canAdminExportBill) {
                (0, a.T)({
                    pageName: 'ktt_export_bill'
                });
            }
        },
        DB: (0, a._)(function () {
            var that = this;
            return (0, a.f)(that.$baseRequest(i.aS).catch(a.e), function (e) {
                var { result: a } = e || {};
                if (a) {
                    var { hasApplyHmt: n, person2PersonInfoV2: s = {}, canBindCard: o, subjectType: r } = a;
                    var { status: h, tips: d = [], changeScene: u } = s;
                    var l = h === i.aR.FAIL && d.length ? d.join('；') : '';
                    that.s({
                        hasApply: n || h === i.aR.CHECK,
                        canBindCard: o,
                        subjectType: r,
                        modifyRefuseReason: l,
                        isModifyChecking: h === i.aR.CHECK,
                        isEditRealName: 9 === u || 10 === u
                    });
                }
            });
        }),
        DC() {
            if (this.DD()) {
                this.Dt();
                this.fY({
                    scope: 5001
                });
            }
        },
        DD(t) {
            if (void 0 === t) {
                t = {};
            }
            var { title: e = '' } = t;
            return this.mallId
                ? !(
                      this.$getCurrentProxyUserNo() &&
                      !(0, a.cf)(this.$getCurrentProxyUserNo()) &&
                      ((0, a.h)({
                          title: '管理员不可查看',
                          icon: 'none'
                      }),
                      1)
                  )
                : ((0, a.h)({
                      title: e || '暂无记录',
                      icon: 'none'
                  }),
                  false);
        },
        DE() {
            var { isModifyChecking: t } = this;
            t
                ? this.$showToast({
                      title: '正在实名审核中'
                  })
                : (0, a.O)({
                      url: a.L.editRealName
                  });
        },
        handleModifyName: (0, a._)(function () {
            var that = this;
            var { isBandCard: n, isModifyChecking: s, auditStatus: o } = that;
            if (!that.$getCurrentProxyUserNo() || (0, a.cf)(that.$getCurrentProxyUserNo())) {
                if (o === i.aK.PASS) {
                    if (s) {
                        that.$showToast({
                            title: '正在实名审核中'
                        });
                    } else {
                        if (!n) {
                            return (0, a.f)(that.$baseRequest(i.aT).catch(a.e), function (i) {
                                if (i) {
                                    var { canCreate: n, hasProcessingBill: s, negativeBillList: o = [], isRevoke: r } = i.result || {};
                                    s
                                        ? that.s({
                                              showBillModal: true
                                          })
                                        : r
                                        ? that.$showToast({
                                              title: '企业主体为吊销状态不支持主体变更'
                                          })
                                        : n
                                        ? (null == o ? void 0 : o.length)
                                            ? that.s({
                                                  showNegativeBillModal: true,
                                                  negativeBillList: o.map((t) =>
                                                      e(
                                                          e({}, t),
                                                          {},
                                                          {
                                                              amountYuan: a.N.price(t.amount, 100)
                                                          }
                                                      )
                                                  )
                                              })
                                            : that.DH()
                                        : that.$showToast({
                                              title: '暂不能修改实名'
                                          });
                                }
                            });
                        }
                        that.$showToast({
                            title: '更换实名需先解除已绑定的银行卡'
                        });
                    }
                }
            } else {
                that.$showToast({
                    title: '管理员不可查看',
                    icon: 'none'
                });
            }
        }),
        DF() {
            if (this.showFeedBackRedPoint) {
                a.w.setStorage({
                    key: '106',
                    data: new Date().toDateString()
                });
                this.s({
                    showFeedBackRedPoint: false
                });
            }
            (0, a.O)({
                url: a.L.amountDetail
            });
        },
        DG(e) {
            var { type: i, path: n } = (0, a.g)(e);
            this.s(t({}, n, i));
        },
        DH() {
            var { subjectType: t } = this;
            var e = i.aM;
            t === i.aI.BUSINESS ? (e = i.aM.filter((t) => t.type !== i.I.PERSONAL)) : t === i.aI.COMPANY && (e = i.aM.filter((t) => t.type === i.I.COMPANY));
            this.s({
                showModifyPanel: true,
                modifyAuthList: e
            });
        },
        DI() {
            this.s({
                showModifyPanel: false,
                showPToBPanel: false
            });
        },
        DJ() {
            this.s({
                showPToBPanel: false
            });
        },
        handleModifySubmit() {
            var { modifyAuthType: t, subjectType: e } = this;
            var a = t === i.I.PERSONAL;
            var n = t === i.I.BUSINESS;
            var s = t === i.I.COMPANY;
            e === i.aI.PERSON
                ? a
                    ? this.DL(i.aJ.PToP)
                    : n
                    ? this.s({
                          showPToBPanel: true
                      })
                    : s && this.DL(i.aJ.PToE)
                : e === i.aI.BUSINESS
                ? n
                    ? this.DL(i.aJ.BToB)
                    : s && this.DL(i.aJ.BToE)
                : e === i.aI.COMPANY && this.DL(i.aJ.EToE);
        },
        DK() {
            var { pToBType: t } = this;
            this.DL(t);
        },
        DL(t) {
            this.DI();
            (0, a.O)({
                url: a.L.modifyRealName,
                params: {
                    modify_type: t,
                    is_from_forward: 1
                }
            });
        },
        DM() {
            if (!this.$getCurrentProxyUserNo() || (0, a.cf)(this.$getCurrentProxyUserNo())) {
                var { auditStatus: t, livenessStatus: e, hasApply: n } = this;
                t === i.aK.CHECKING || e === i.aN.WAIT || n
                    ? this.$showToast({
                          title: '实名认证审核中, 请稍后再试',
                          icon: 'none'
                      })
                    : (this.Dt(), this.withdrawStatus());
            } else {
                this.$showToast({
                    title: '管理员不可操作',
                    icon: 'none'
                });
            }
        },
        handleContinue() {
            this.s({
                showNegativeBillModal: false
            });
            this.DH();
        },
        openContact() {
            (0, a.es)();
        }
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
.csx .csy .crw.cs0 {
    justify-content: center;
}
.csx .csy .crw.cs0 .csj {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 28rpx;
    margin-left: 12rpx;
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
.nw {
    background: #fff9e4;
    height: 70rpx;
}
.nw .c33,
.nw swiper-item {
    height: 100%;
}
.nw .c33 {
    align-items: center;
    display: flex;
    line-height: 1;
    padding: 0 32rpx 0 24rpx;
}
.nw .a83 {
    color: #ff7300;
    flex: auto;
    font-size: 26rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.nw .a42 {
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    flex: none;
    font-size: 26rpx;
    height: 42rpx;
    line-height: 38rpx;
    margin-left: 8rpx;
    text-align: center;
    width: 76rpx;
}
.c34 {
    padding-bottom: 24rpx;
}
.c34 .c35 {
    background: #fff;
    padding: 60rpx 0 36rpx;
    text-align: center;
    width: 100%;
}
.c34 .c35 .d {
    height: 20rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.c34 .be0 {
    background: #fff9e4;
    margin-bottom: 24rpx;
    padding: 0 6rpx;
}
.c34 .c36 {
    color: #58595b;
    font-size: 32rpx;
    font-weight: 400;
    height: 44rpx;
    line-height: 44rpx;
}
.c34 .c37 {
    color: #151516;
    font-family: ktt-number;
    font-size: 68rpx;
    height: 80rpx;
    line-height: 80rpx;
    margin-top: 32rpx;
}
.c34 .c37 text {
    font-size: 44rpx;
}
.c34 .c38 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    margin-top: 20rpx;
}
.c34 .c38 .nl {
    background-color: #ff6722;
    border-radius: 50%;
    height: 12rpx;
}
.c34 .c38 .ev,
.c34 .c38 .nl {
    margin-left: 8rpx;
    width: 12rpx;
}
.c34 .c38 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3aa5.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
}
.c34 .c39 {
    color: #979797;
    font-size: 26rpx;
    line-height: 36rpx;
}
.c34 .c3_ {
    flex-direction: column;
}
.c34 .c3_,
.c34 .gr {
    align-items: center;
    display: flex;
}
.c34 .gr {
    background-color: #ff6722;
    border-radius: 8rpx;
    color: #fff;
    font-size: 24rpx;
    justify-content: center;
    line-height: 1;
    margin: 0 auto 14rpx;
    padding: 8rpx;
    position: relative;
    width: auto;
}
.c34 .gr::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/919b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    bottom: -6rpx;
    content: '';
    height: 6rpx;
    left: 50%;
    position: absolute;
    width: 16rpx;
}
.c34 .c3- {
    position: relative;
}
.c34 .c4a {
    border-radius: 8rpx;
    font-size: 34rpx;
    font-weight: 700;
    height: 90rpx;
    line-height: 90rpx;
    width: 402rpx;
}
.c34 .c4b {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    padding: 24rpx 0;
}
.c34 .c4c {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.c34 .c4c .c4d {
    border-color: transparent transparent rgba(0, 0, 0, 0.05);
    border-style: solid;
    border-width: 4rpx 10rpx 8rpx;
}
.c34 .c4c .c4e {
    background-color: rgba(0, 0, 0, 0.05);
    border-radius: 8rpx;
    padding: 14rpx 24rpx;
}
.c34 .c4c .c4e text {
    color: #58595b;
    font-family: PingFangSC-Regular, PingFang SC;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 36rpx;
}
.c34 .c4c .c4e text.c4f {
    color: #151516;
    font-weight: 600;
}
.c34 .c4g {
    margin-bottom: 40rpx;
}
.c34 .c4h {
    align-items: center;
    display: inline-flex;
    margin: 32rpx auto 40rpx;
}
.c34 .c4h text {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    line-height: 1;
}
.c34 .c4h image {
    height: 24rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.c34 .crv {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    min-height: 92rpx;
    padding: 32rpx;
}
.c34 .crv .c4i {
    border-bottom: none;
    padding: 0;
}
.c34 .crv .c4j {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 34rpx;
    margin: 16rpx auto 0;
    padding: 12rpx;
    position: relative;
    width: 702rpx;
    word-break: break-all;
}
.c34 .crv .c4j .c4k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e347.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 30rpx;
    margin-right: 10rpx;
    transform: translateY(-2rpx);
    vertical-align: bottom;
    width: 32rpx;
}
.c34 .crv .c4j::before {
    border: 12rpx solid transparent;
    border-bottom-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 0;
    left: 54rpx;
    position: absolute;
    top: 0;
    transform: translate(-50%, -100%);
    width: 0;
}
.c34 .c4i {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
    width: 100%;
}
.c34 .c4i:last-child {
    border-bottom: none;
}
.c34 .c4i .c4l {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    justify-content: space-between;
    width: 658rpx;
}
.c34 .c4i .c4m {
    color: #fa5151;
    font-family: PingFangSC-Regular;
    font-size: 32rpx;
    font-weight: 400;
    text-align: right;
}
.c4w {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 32rpx 32rpx 48rpx;
}
.c4w .c4x {
    height: 80rpx;
    width: 80rpx;
}
.c4w .c4y {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 42rpx;
    margin-top: 24rpx;
}
.c4w .c4z {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    text-align: center;
}
.c4w .c40,
.c4w .c4z {
    margin-top: 16rpx;
    width: 516rpx;
}
.c4w .c40 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
}
.c4w .a6q {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 24rpx;
    padding: 24rpx;
    width: 516rpx;
}
.c4w .a5l {
    max-height: 320rpx;
}
.c4w .c41 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
}
.c4w .c41 text {
    color: #ff6722;
}
.c4w .c42 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 24rpx;
    text-align: center;
    width: 516rpx;
}
.c43 {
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
</style>
