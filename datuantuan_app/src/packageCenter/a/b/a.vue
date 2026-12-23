<template>
    <view>
        <p slow @close="fW" :show="showSelectAuth" :title="showPersonalAuth ? '请选择您的身份' : '请选择主体类型'" titleClass="csv">
            <v class="csw" slot="sup-title" v-if="!showPersonalAuth">(提现需要完成实名认证)</v>
            <v class="csx" slot="body">
                <v class="csy">
                    <v @tap.native="fX" class="crw" :data-type="item.type" v-for="(item, index) in authList" :key="index">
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
    </view>
</template>

<style></style>
