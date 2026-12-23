<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="(isNewAuth ? '' : '更改') + '实名认证'"></el>
            <block v-if="showAuthPage">
                <v class="cxq" v-if="isNewAuth">
                    <v class="cyd" v-if="authType === AUTH_BODY_TYPE.BUSINESS">为保证顺利提现，请务必使用和微信相同的实名信息</v>
                    <block v-if="step === 2">
                        <block v-if="authType === AUTH_BODY_TYPE.BUSINESS">
                            <v class="crv c9q">
                                <v class="crt">个体工商户基本信息</v>
                                <!-- parse <include src="a/b.wxml"></include> -->
                                <block>
                                    <v class="crw">
                                        <v class="cry">
                                            是否三证合一
                                            <v @tap.native="handleBusinessIntr" class="b0w"></v>
                                        </v>
                                        <v class="cr1">
                                            <v data-value @tap.native="changeValue($event, { type: 'integrate' })" class="cr2" data-type="integrate">
                                                <m :select="integrate"></m>
                                                <v class="cr3">是</v>
                                            </v>
                                            <v @tap.native="changeValue($event, { type: 'integrate', value: false })" class="cr2" data-type="integrate" :data-value="false">
                                                <m :select="!integrate"></m>
                                                <v class="cr3">否</v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="crw" v-if="integrate">
                                        <v class="cry">社会统一信用代码</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'socialCreditUnicode' })"
                                            @input="changeValue($event, { type: 'socialCreditUnicode' })"
                                            data-type="socialCreditUnicode"
                                            :initValue="socialCreditUnicode"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入社会统一信用代码"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="crw" v-else>
                                        <v class="cry">营业执照注册号</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'businessLicenceRegisterNumber' })"
                                            @input="changeValue($event, { type: 'businessLicenceRegisterNumber' })"
                                            data-type="businessLicenceRegisterNumber"
                                            :initValue="businessLicenceRegisterNumber"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入营业执照注册号"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="dp">
                                        <v class="crw">
                                            <v class="cry">营业执照有效期至</v>
                                            <v class="cr1">
                                                <v data-value @tap.native="changeValue($event, { type: 'businessLicenceIsLong' })" class="cr2" data-type="businessLicenceIsLong">
                                                    <m :select="businessLicenceIsLong"></m>
                                                    <v class="cr3">长期</v>
                                                </v>
                                                <v
                                                    @tap.native="changeValue($event, { type: 'businessLicenceIsLong', value: false })"
                                                    class="cr2"
                                                    data-type="businessLicenceIsLong"
                                                    :data-value="false"
                                                >
                                                    <m :select="!businessLicenceIsLong"></m>
                                                    <v class="cr3">非长期</v>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="crw b5g" v-if="!businessLicenceIsLong">
                                            <v class="crj">
                                                <cb
                                                    @change="handleExpiredTime($event, { type: 'businessLicenceEndTime' })"
                                                    data-type="businessLicenceEndTime"
                                                    :value="businessLicenceEndTime"
                                                >
                                                    <v class="cus" :style="'color: ' + (businessLicenceEndTime ? '#58595B' : '#9c9c9c')">
                                                        <text v-if="businessLicenceEndTime">{{ businessLicenceEndTime }}</text>
                                                        <text v-else>请选择营业执照有效期</text>
                                                    </v>
                                                </cb>
                                            </v>
                                            <v class="d"></v>
                                        </v>
                                    </v>
                                    <v class="azh">
                                        <v class="cr4">营业执照照片</v>
                                        <v class="e9">
                                            <cr
                                                noProcessUrl
                                                addTitle="营业执照照片"
                                                @onImgChange="handleImgChange($event, { type: 'businessLicenceImgUrl' })"
                                                :bucketTag="bucketTag"
                                                :data="businessLicenceImgUrl"
                                                data-type="businessLicenceImgUrl"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                        </v>
                                    </v>
                                </block>
                            </v>
                            <v class="crv">
                                <v class="crt">个体工商户经营者信息</v>
                                <!-- parse <include src="a/d.wxml"></include> -->
                                <block>
                                    <v class="crw">
                                        <v class="cry">姓名</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'operatorName' })"
                                            @input="changeValue($event, { type: 'operatorName' })"
                                            data-type="operatorName"
                                            :initValue="operatorName"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入姓名"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">手机号码</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'operatorMobile' })"
                                            @input="changeValue($event, { type: 'operatorMobile' })"
                                            data-type="operatorMobile"
                                            :initValue="operatorMobile"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入手机号码"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                            type="number"
                                        ></f3>
                                    </v>
                                    <v class="crw">
                                        <v class="cry cr0">验证码</v>
                                        <input
                                            @blur="changeValue"
                                            @input="changeValue"
                                            class="ash"
                                            data-type="verifyCode"
                                            placeholder="请输入短信验证码"
                                            placeholderClass="c"
                                            style="width: 300rpx"
                                            type="digit"
                                            :value="verifyCode"
                                        />
                                        <v @tap.native="sendPhoneCode" class="cym" v-if="!countDownTime">获取验证码</v>
                                        <v class="cym" v-else>{{ countDownTime + '秒' }}</v>
                                    </v>
                                    <v class="crw" v-if="modifyType !== FROM_TYPE.PToNewB && modifyType !== FROM_TYPE.BToB && modifyType !== FROM_TYPE.PToOldB">
                                        <v class="cry">邮箱</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'operatorEmail' })"
                                            @input="changeValue($event, { type: 'operatorEmail' })"
                                            data-type="operatorEmail"
                                            :initValue="operatorEmail"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="非必填"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">身份证号</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'operatorIdCardNo' })"
                                            @input="changeValue($event, { type: 'operatorIdCardNo' })"
                                            data-type="operatorIdCardNo"
                                            :initValue="operatorIdCardNo"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入身份证号"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                            type="idcard"
                                        ></f3>
                                    </v>
                                    <v class="dp">
                                        <v class="crw">
                                            <v class="cry">身份证有效期至</v>
                                            <v class="cr1">
                                                <v data-value @tap.native="changeValue($event, { type: 'operatorIdCardIsLong' })" class="cr2" data-type="operatorIdCardIsLong">
                                                    <m :select="operatorIdCardIsLong"></m>
                                                    <v class="cr3">长期</v>
                                                </v>
                                                <v
                                                    @tap.native="changeValue($event, { type: 'operatorIdCardIsLong', value: false })"
                                                    class="cr2"
                                                    data-type="operatorIdCardIsLong"
                                                    :data-value="false"
                                                >
                                                    <m :select="!operatorIdCardIsLong"></m>
                                                    <v class="cr3">非长期</v>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="crw b5g" v-if="!operatorIdCardIsLong">
                                            <v class="crj">
                                                <cb
                                                    @change="handleExpiredTime($event, { type: 'operatorIdCardEndTime' })"
                                                    data-type="operatorIdCardEndTime"
                                                    :value="operatorIdCardEndTime"
                                                >
                                                    <v class="cus" :style="'color: ' + (operatorIdCardEndTime ? '#58595B' : '#9c9c9c')">
                                                        {{ operatorIdCardEndTime ? operatorIdCardEndTime : '请选择身份证有效期' }}
                                                    </v>
                                                </cb>
                                            </v>
                                            <v class="d"></v>
                                        </v>
                                    </v>
                                    <v class="azh">
                                        <v class="cr4">身份证照片</v>
                                        <v class="e9">
                                            <cr
                                                noProcessUrl
                                                addTitle="身份证人像面"
                                                @onImgChange="handleImgChange($event, { type: 'operatorIdCardFrontImgUrl' })"
                                                :bucketTag="bucketTag"
                                                :data="operatorIdCardFrontImgUrl"
                                                data-type="operatorIdCardFrontImgUrl"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                            <cr
                                                noProcessUrl
                                                addTitle="身份证背面"
                                                @onImgChange="handleImgChange($event, { type: 'operatorIdCardBackImgUrl' })"
                                                :bucketTag="bucketTag"
                                                :data="operatorIdCardBackImgUrl"
                                                data-type="operatorIdCardBackImgUrl"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                        </v>
                                    </v>
                                </block>
                            </v>
                        </block>
                        <block v-else>
                            <v class="crv c9q">
                                <v class="crt">企业法人基本信息</v>
                                <!-- parse <include src="a/a.wxml"></include> -->
                                <block>
                                    <v class="crw">
                                        <v class="cry">证件姓名</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'newName' })"
                                            @input="changeValue($event, { type: 'newName' })"
                                            data-type="newName"
                                            :initValue="newName"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入姓名"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <block v-if="modifyType !== FROM_TYPE.PToP">
                                        <v class="crw">
                                            <v class="cry">手机号码</v>
                                            <f3
                                                focus
                                                @blur="changeValue($event, { type: 'newMobile' })"
                                                @input="changeValue($event, { type: 'newMobile' })"
                                                data-type="newMobile"
                                                :initValue="newMobile"
                                                inputType="input"
                                                inputareaClass="ash"
                                                placeholder="请输入手机号码"
                                                placeholderStyle="color: #9c9c9c"
                                                switchType="typing"
                                                type="number"
                                            ></f3>
                                        </v>
                                        <v class="crw">
                                            <v class="cry">邮箱</v>
                                            <f3
                                                focus
                                                @blur="changeValue($event, { type: 'newEmail' })"
                                                @input="changeValue($event, { type: 'newEmail' })"
                                                data-type="newEmail"
                                                :initValue="newEmail"
                                                inputType="input"
                                                inputareaClass="ash"
                                                placeholder="请输入邮箱"
                                                placeholderStyle="color: #9c9c9c"
                                                switchType="typing"
                                            ></f3>
                                        </v>
                                    </block>
                                    <v class="crw">
                                        <v class="cry">证件类型</v>
                                        <v class="cr1">
                                            <v
                                                @tap.native="changeValue($event, { type: 'newIdCardType', value: CARD_TYPE.INSIDE })"
                                                class="cr2"
                                                data-type="newIdCardType"
                                                :data-value="CARD_TYPE.INSIDE"
                                            >
                                                <m :select="CARD_TYPE.INSIDE === newIdCardType"></m>
                                                <v class="cr3">境内</v>
                                            </v>
                                            <v
                                                @tap.native="changeValue($event, { type: 'newIdCardType', value: CARD_TYPE.OUTSIDE })"
                                                class="cr2"
                                                data-type="newIdCardType"
                                                :data-value="CARD_TYPE.OUTSIDE"
                                            >
                                                <m :select="CARD_TYPE.OUTSIDE === newIdCardType"></m>
                                                <v class="cr3">境外</v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">证件号码</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'newCardNo' })"
                                            @input="changeValue($event, { type: 'newCardNo' })"
                                            data-type="newCardNo"
                                            :initValue="newCardNo"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入证件号码"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                            :type="CARD_TYPE.INSIDE === newIdCardType ? 'idcard' : ''"
                                        ></f3>
                                    </v>
                                    <v class="dp">
                                        <v class="crw">
                                            <v class="cry">证件有效期至</v>
                                            <v class="cr1">
                                                <v data-value @tap.native="changeValue($event, { type: 'newIdCardIsLong' })" class="cr2" data-type="newIdCardIsLong">
                                                    <m :select="newIdCardIsLong"></m>
                                                    <v class="cr3">长期</v>
                                                </v>
                                                <v
                                                    @tap.native="changeValue($event, { type: 'newIdCardIsLong', value: false })"
                                                    class="cr2"
                                                    data-type="newIdCardIsLong"
                                                    :data-value="false"
                                                >
                                                    <m :select="!newIdCardIsLong"></m>
                                                    <v class="cr3">非长期</v>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="crw b5g" v-if="!newIdCardIsLong">
                                            <v class="crj">
                                                <cb @change="handleExpiredTime($event, { type: 'newIdCardEndTime' })" data-type="newIdCardEndTime" :value="newIdCardEndTime">
                                                    <v class="cus" :style="'color: ' + (newIdCardEndTime ? '#58595B' : '#9c9c9c')">
                                                        {{ newIdCardEndTime ? newIdCardEndTime : '请选择证件有效期' }}
                                                    </v>
                                                </cb>
                                            </v>
                                            <v class="d"></v>
                                        </v>
                                    </v>
                                    <v class="azh">
                                        <v class="cr4">证件照片</v>
                                        <v class="e9">
                                            <cr
                                                noProcessUrl
                                                addTitle="证件人像面"
                                                @onImgChange="handleImgChange($event, { type: 'newCardFrontImg' })"
                                                :bucketTag="bucketTag"
                                                :data="newCardFrontImg"
                                                data-type="newCardFrontImg"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                            <cr
                                                noProcessUrl
                                                addTitle="证件背面"
                                                @onImgChange="handleImgChange($event, { type: 'newCardBackImg' })"
                                                :bucketTag="bucketTag"
                                                :data="newCardBackImg"
                                                data-type="newCardBackImg"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                        </v>
                                    </v>
                                    <v class="azh" v-if="modifyType === FROM_TYPE.PToP">
                                        <v class="cr4">手持证件人像照片</v>
                                        <cr
                                            noProcessUrl
                                            addTitle="请保证人像和证件清晰"
                                            @onImgChange="handleImgChange($event, { type: 'newHeldIdImg' })"
                                            :bucketTag="bucketTag"
                                            :data="newHeldIdImg"
                                            data-type="newHeldIdImg"
                                            :itemHeight="200"
                                            :itemWidth="330"
                                        ></cr>
                                    </v>
                                </block>
                            </v>
                            <v class="crv">
                                <v class="crt">企业基本信息</v>
                                <!-- parse <include src="a/c.wxml"></include> -->
                                <block>
                                    <v class="crw">
                                        <v class="cry">
                                            主体类型
                                            <v @tap.native="handleIntrType" class="b0w"></v>
                                        </v>
                                        <v class="cr1">
                                            <v data-value @tap.native="changeValue($event, { type: 'integrate' })" class="cr2" data-type="integrate">
                                                <m :select="integrate"></m>
                                                <v class="cr3">工商企业</v>
                                            </v>
                                            <v @tap.native="changeValue($event, { type: 'integrate', value: false })" class="cr2" data-type="integrate" :data-value="false">
                                                <m :select="!integrate"></m>
                                                <v class="cr3">其他组织</v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">{{ integrate ? '公司名称' : '组织名称' }}</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'companyName' })"
                                            @input="changeValue($event, { type: 'companyName' })"
                                            data-type="companyName"
                                            :initValue="companyName"
                                            inputType="input"
                                            inputareaClass="ash"
                                            :placeholder="integrate ? '请输入公司名称' : '请输入组织名称'"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">{{ integrate ? '公司' : '组织' }}经营地址</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'companyAddress' })"
                                            @input="changeValue($event, { type: 'companyAddress' })"
                                            data-type="companyAddress"
                                            :initValue="companyAddress"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入精确到门牌号的详细地址"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">{{ integrate ? '公司' : '组织' }}注册地址</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'companyRegisterAddress' })"
                                            @input="changeValue($event, { type: 'companyRegisterAddress' })"
                                            data-type="companyRegisterAddress"
                                            :initValue="companyRegisterAddress"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入公司注册地址"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">{{ integrate || isNewAuth ? '社会统一信用代码' : '营业执照注册号' }}</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'socialCreditUnicode' })"
                                            @input="changeValue($event, { type: 'socialCreditUnicode' })"
                                            data-type="socialCreditUnicode"
                                            :initValue="socialCreditUnicode"
                                            inputType="input"
                                            inputareaClass="ash"
                                            :placeholder="'请输入' + (integrate || isNewAuth ? '社会统一信用代码' : '营业执照注册号')"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="crw" v-if="isNewAuth">
                                        <v class="cry">营业执照注册号</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'businessLicenceRegisterNumber' })"
                                            @input="changeValue($event, { type: 'businessLicenceRegisterNumber' })"
                                            data-type="businessLicenceRegisterNumber"
                                            :initValue="businessLicenceRegisterNumber"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入营业执照注册号"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="dp">
                                        <v class="crw">
                                            <v class="cry">营业执照有效期至</v>
                                            <v class="cr1">
                                                <v data-value @tap.native="changeValue($event, { type: 'businessLicenceIsLong' })" class="cr2" data-type="businessLicenceIsLong">
                                                    <m :select="businessLicenceIsLong"></m>
                                                    <v class="cr3">长期</v>
                                                </v>
                                                <v
                                                    @tap.native="changeValue($event, { type: 'businessLicenceIsLong', value: false })"
                                                    class="cr2"
                                                    data-type="businessLicenceIsLong"
                                                    :data-value="false"
                                                >
                                                    <m :select="!businessLicenceIsLong"></m>
                                                    <v class="cr3">非长期</v>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="crw b5g" v-if="!businessLicenceIsLong">
                                            <v class="crj">
                                                <cb
                                                    @change="handleExpiredTime($event, { type: 'businessLicenceEndTime' })"
                                                    data-type="businessLicenceEndTime"
                                                    :value="businessLicenceEndTime"
                                                >
                                                    <v class="cus" :style="'color: ' + (businessLicenceEndTime ? '#58595B' : '#9c9c9c')">
                                                        <text v-if="businessLicenceEndTime">{{ businessLicenceEndTime }}</text>
                                                        <text v-else>请选择营业执照有效期</text>
                                                    </v>
                                                </cb>
                                            </v>
                                            <v class="d"></v>
                                        </v>
                                    </v>
                                    <v class="azh">
                                        <v class="cr4">营业执照照片</v>
                                        <v class="e9">
                                            <cr
                                                noProcessUrl
                                                addTitle="营业执照照片"
                                                @onImgChange="handleImgChange($event, { type: 'businessLicenceImgUrl' })"
                                                :bucketTag="bucketTag"
                                                :data="businessLicenceImgUrl"
                                                data-type="businessLicenceImgUrl"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                        </v>
                                    </v>
                                    <block v-if="!integrate && isNewAuth">
                                        <v class="crw">
                                            <v class="cry">组织机构代码</v>
                                            <f3
                                                focus
                                                @blur="changeValue($event, { type: 'organisationCode' })"
                                                @input="changeValue($event, { type: 'organisationCode' })"
                                                data-type="organisationCode"
                                                :initValue="organisationCode"
                                                inputType="input"
                                                inputareaClass="ash"
                                                placeholder="请输入组织机构代码"
                                                placeholderStyle="color: #9c9c9c"
                                                switchType="typing"
                                            ></f3>
                                        </v>
                                        <v class="dp">
                                            <v class="crw">
                                                <v class="cry">组织机构有效期至</v>
                                                <v class="cr1">
                                                    <v data-value @tap.native="changeValue($event, { type: 'organisationIsLong' })" class="cr2" data-type="organisationIsLong">
                                                        <m :select="organisationIsLong"></m>
                                                        <v class="cr3">长期</v>
                                                    </v>
                                                    <v
                                                        @tap.native="changeValue($event, { type: 'organisationIsLong', value: false })"
                                                        class="cr2"
                                                        data-type="organisationIsLong"
                                                        :data-value="false"
                                                    >
                                                        <m :select="!organisationIsLong"></m>
                                                        <v class="cr3">非长期</v>
                                                    </v>
                                                </v>
                                            </v>
                                            <v class="crw b5g" v-if="!organisationIsLong">
                                                <v class="crj">
                                                    <cb
                                                        @change="handleExpiredTime($event, { type: 'organisationEndTime' })"
                                                        data-type="organisationEndTime"
                                                        :value="organisationEndTime"
                                                    >
                                                        <v class="cus" :style="'color: ' + (organisationEndTime ? '#58595B' : '#9c9c9c')">
                                                            {{ organisationEndTime ? organisationEndTime : '请选择组织机构有效期' }}
                                                        </v>
                                                    </cb>
                                                </v>
                                                <v class="d"></v>
                                            </v>
                                        </v>
                                        <v class="azh">
                                            <v class="cr4">组织机构代码证</v>
                                            <v class="e9">
                                                <cr
                                                    noProcessUrl
                                                    addTitle="组织机构代码证照片"
                                                    @onImgChange="handleImgChange($event, { type: 'organisationQualificationImgUrl' })"
                                                    :bucketTag="bucketTag"
                                                    :data="organisationQualificationImgUrl"
                                                    data-type="organisationQualificationImgUrl"
                                                    :itemHeight="200"
                                                    :itemWidth="330"
                                                ></cr>
                                            </v>
                                        </v>
                                        <v class="crw">
                                            <v class="cry">纳税人识别码</v>
                                            <f3
                                                focus
                                                @blur="changeValue($event, { type: 'taxpayerIdentityNumber' })"
                                                @input="changeValue($event, { type: 'taxpayerIdentityNumber' })"
                                                data-type="taxpayerIdentityNumber"
                                                :initValue="taxpayerIdentityNumber"
                                                inputType="input"
                                                inputareaClass="ash"
                                                placeholder="请输入纳税人识别码"
                                                placeholderStyle="color: #9c9c9c"
                                                switchType="typing"
                                            ></f3>
                                        </v>
                                        <v class="azh">
                                            <v class="cr4">税务登记证照片</v>
                                            <v class="e9">
                                                <cr
                                                    noProcessUrl
                                                    addTitle="税务登记证照片"
                                                    @onImgChange="handleImgChange($event, { type: 'taxRegisterQualificationImgUrl' })"
                                                    :bucketTag="bucketTag"
                                                    :data="taxRegisterQualificationImgUrl"
                                                    data-type="taxRegisterQualificationImgUrl"
                                                    :itemHeight="200"
                                                    :itemWidth="330"
                                                ></cr>
                                            </v>
                                        </v>
                                    </block>
                                </block>
                            </v>
                            <v class="crv">
                                <v class="crt">新主体管理员信息</v>
                                <!-- parse <include src="a/d.wxml"></include> -->
                                <block>
                                    <v class="crw">
                                        <v class="cry">姓名</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'operatorName' })"
                                            @input="changeValue($event, { type: 'operatorName' })"
                                            data-type="operatorName"
                                            :initValue="operatorName"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入姓名"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">手机号码</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'operatorMobile' })"
                                            @input="changeValue($event, { type: 'operatorMobile' })"
                                            data-type="operatorMobile"
                                            :initValue="operatorMobile"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入手机号码"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                            type="number"
                                        ></f3>
                                    </v>
                                    <v class="crw">
                                        <v class="cry cr0">验证码</v>
                                        <input
                                            @blur="changeValue"
                                            @input="changeValue"
                                            class="ash"
                                            data-type="verifyCode"
                                            placeholder="请输入短信验证码"
                                            placeholderClass="c"
                                            style="width: 300rpx"
                                            type="digit"
                                            :value="verifyCode"
                                        />
                                        <v @tap.native="sendPhoneCode" class="cym" v-if="!countDownTime">获取验证码</v>
                                        <v class="cym" v-else>{{ countDownTime + '秒' }}</v>
                                    </v>
                                    <v class="crw" v-if="modifyType !== FROM_TYPE.PToNewB && modifyType !== FROM_TYPE.BToB && modifyType !== FROM_TYPE.PToOldB">
                                        <v class="cry">邮箱</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'operatorEmail' })"
                                            @input="changeValue($event, { type: 'operatorEmail' })"
                                            data-type="operatorEmail"
                                            :initValue="operatorEmail"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="非必填"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">身份证号</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'operatorIdCardNo' })"
                                            @input="changeValue($event, { type: 'operatorIdCardNo' })"
                                            data-type="operatorIdCardNo"
                                            :initValue="operatorIdCardNo"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入身份证号"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                            type="idcard"
                                        ></f3>
                                    </v>
                                    <v class="dp">
                                        <v class="crw">
                                            <v class="cry">身份证有效期至</v>
                                            <v class="cr1">
                                                <v data-value @tap.native="changeValue($event, { type: 'operatorIdCardIsLong' })" class="cr2" data-type="operatorIdCardIsLong">
                                                    <m :select="operatorIdCardIsLong"></m>
                                                    <v class="cr3">长期</v>
                                                </v>
                                                <v
                                                    @tap.native="changeValue($event, { type: 'operatorIdCardIsLong', value: false })"
                                                    class="cr2"
                                                    data-type="operatorIdCardIsLong"
                                                    :data-value="false"
                                                >
                                                    <m :select="!operatorIdCardIsLong"></m>
                                                    <v class="cr3">非长期</v>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="crw b5g" v-if="!operatorIdCardIsLong">
                                            <v class="crj">
                                                <cb
                                                    @change="handleExpiredTime($event, { type: 'operatorIdCardEndTime' })"
                                                    data-type="operatorIdCardEndTime"
                                                    :value="operatorIdCardEndTime"
                                                >
                                                    <v class="cus" :style="'color: ' + (operatorIdCardEndTime ? '#58595B' : '#9c9c9c')">
                                                        {{ operatorIdCardEndTime ? operatorIdCardEndTime : '请选择身份证有效期' }}
                                                    </v>
                                                </cb>
                                            </v>
                                            <v class="d"></v>
                                        </v>
                                    </v>
                                    <v class="azh">
                                        <v class="cr4">身份证照片</v>
                                        <v class="e9">
                                            <cr
                                                noProcessUrl
                                                addTitle="身份证人像面"
                                                @onImgChange="handleImgChange($event, { type: 'operatorIdCardFrontImgUrl' })"
                                                :bucketTag="bucketTag"
                                                :data="operatorIdCardFrontImgUrl"
                                                data-type="operatorIdCardFrontImgUrl"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                            <cr
                                                noProcessUrl
                                                addTitle="身份证背面"
                                                @onImgChange="handleImgChange($event, { type: 'operatorIdCardBackImgUrl' })"
                                                :bucketTag="bucketTag"
                                                :data="operatorIdCardBackImgUrl"
                                                data-type="operatorIdCardBackImgUrl"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                        </v>
                                    </v>
                                </block>
                            </v>
                            <v class="crv">
                                <v class="crw">
                                    <v class="cry">预留手机号码</v>
                                    <f3
                                        focus
                                        @blur="changeValue($event, { type: 'mobile' })"
                                        @input="changeValue($event, { type: 'mobile' })"
                                        data-type="mobile"
                                        :initValue="mobile"
                                        inputType="input"
                                        inputareaClass="ash"
                                        placeholder="请输入预留手机号码"
                                        placeholderStyle="color: #9c9c9c"
                                        switchType="typing"
                                        type="number"
                                    ></f3>
                                </v>
                            </v>
                        </block>
                    </block>
                    <block v-else-if="step === 3">
                        <!-- parse <include src="../../a/a/b.wxml"></include> -->
                        <block>
                            <v class="gc8 cst" v-if="showFaceDemo">
                                <v class="wait-video">
                                    <v class="csg">
                                        <a :src="FACE_1" vClass="csi"></a>
                                    </v>
                                </v>
                                <v class="csm">
                                    <v class="cso">请在安静环境下，脸正对屏幕，微露肩膀，打开前置摄像头</v>
                                </v>
                                <v class="csp">
                                    <v class="csq">
                                        <a :src="FACE_2" vClass="csr"></a>
                                        <v class="css">避免镜头晃动</v>
                                    </v>
                                    <v class="csq">
                                        <a :src="FACE_3" vClass="csr"></a>
                                        <v class="css">避免光线不佳</v>
                                    </v>
                                    <v class="csq">
                                        <a :src="FACE_4" vClass="csr"></a>
                                        <v class="css">避免背景有框</v>
                                    </v>
                                    <v class="csq">
                                        <a :src="FACE_5" vClass="csr"></a>
                                        <v class="css">识别时不要戴眼镜</v>
                                    </v>
                                </v>
                                <button @tap="handleBackFace" class="a csu">我知道了，开始识别</button>
                            </v>
                        </block>
                        <!-- parse <include src="../../a/a/a.wxml"></include> -->
                        <block>
                            <v class="gc8" v-if="!showFaceDemo">
                                <v class="wait-video">
                                    <v class="csg">
                                        <a :src="FACE_1" vClass="csi"></a>
                                        <v @tap.native="handleSeeDemo" class="csh">完整视频录制规范</v>
                                        <v class="csj">请在安静环境下，正视屏幕，使用前置镜头录制自己朗读以下数字的视频（≤3秒）</v>
                                        <v class="csk">
                                            <v class="csl" v-for="(item, idx) in faceNumber" :key="idx">{{ item }}</v>
                                        </v>
                                        <button
                                            @tap="startFaceVideo"
                                            :class="'a ' + ((faceDetectStatus === 'ready' || faceDetectStatus === 'error') && readTime === 0 ? '' : 'b')"
                                            v-if="!noShowFaceBtn"
                                        >
                                            {{ faceDetectStatusText[faceDetectStatus] + (readTime > 0 ? '(' + readTime + '秒)' : '') }}
                                        </button>
                                    </v>
                                </v>
                                <v class="csm">
                                    <v class="csn">注意事项</v>
                                    <v class="cso">请保持微信获得您相机的使用权限，可前往设置-隐私-相机 开启</v>
                                </v>
                                <v class="csp">
                                    <v class="csq">
                                        <a :src="FACE_2" vClass="csr"></a>
                                        <v class="css">避免镜头晃动</v>
                                    </v>
                                    <v class="csq">
                                        <a :src="FACE_3" vClass="csr"></a>
                                        <v class="css">避免光线不佳</v>
                                    </v>
                                    <v class="csq">
                                        <a :src="FACE_4" vClass="csr"></a>
                                        <v class="css">避免背景有框</v>
                                    </v>
                                    <v class="csq">
                                        <a :src="FACE_5" vClass="csr"></a>
                                        <v class="css">识别时不要戴眼镜</v>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </block>
                    <hw @confirm="handleSubmitNewAuth" okText="下一步" v-if="step === 2">
                        <bn @checkboxChange="checkboxChange" :checked="kttIsAgree" slot="body" wrapStyle="padding: 18rpx 0 0 24rpx"></bn>
                    </hw>
                    <hw
                        @cancel="handleBackStep"
                        @confirm="startFaceVideo"
                        cancelText="上一步"
                        :confirmClass="(faceDetectStatus === 'ready' || faceDetectStatus === 'error') && readTime === 0 ? '' : 'c95'"
                        :okText="'认证并提交' + (readTime > 0 ? '(' + readTime + ')' : '')"
                        type="cancel-confirm"
                        v-else-if="step === 3 && !showFaceDemo"
                    ></hw>
                </v>
                <v class="cxq" v-else>
                    <v class="cyd" v-if="modifyType === FROM_TYPE.PToNewB || modifyType === FROM_TYPE.BToB || modifyType === FROM_TYPE.PToOldB">
                        <v class="auth-tips-item">1、为保障资金及信息安全，更换期间限制提现，请谨慎提交</v>
                        <v>2、为保证顺利提现，请务必使用和微信相同的实名信息</v>
                    </v>
                    <v class="cyd" v-else>为保障资金及信息安全，更换期间限制提现，请谨慎提交</v>
                    <block v-if="modifyType === FROM_TYPE.PToOldB">
                        <v class="crv c9q">
                            <v class="crt">个体工商户基本信息</v>
                            <!-- parse <include src="a/b.wxml"></include> -->
                            <block>
                                <v class="crw">
                                    <v class="cry">
                                        是否三证合一
                                        <v @tap.native="handleBusinessIntr" class="b0w"></v>
                                    </v>
                                    <v class="cr1">
                                        <v data-value @tap.native="changeValue($event, { type: 'integrate' })" class="cr2" data-type="integrate">
                                            <m :select="integrate"></m>
                                            <v class="cr3">是</v>
                                        </v>
                                        <v @tap.native="changeValue($event, { type: 'integrate', value: false })" class="cr2" data-type="integrate" :data-value="false">
                                            <m :select="!integrate"></m>
                                            <v class="cr3">否</v>
                                        </v>
                                    </v>
                                </v>
                                <v class="crw" v-if="integrate">
                                    <v class="cry">社会统一信用代码</v>
                                    <f3
                                        focus
                                        @blur="changeValue($event, { type: 'socialCreditUnicode' })"
                                        @input="changeValue($event, { type: 'socialCreditUnicode' })"
                                        data-type="socialCreditUnicode"
                                        :initValue="socialCreditUnicode"
                                        inputType="input"
                                        inputareaClass="ash"
                                        placeholder="请输入社会统一信用代码"
                                        placeholderStyle="color: #9c9c9c"
                                        switchType="typing"
                                    ></f3>
                                </v>
                                <v class="crw" v-else>
                                    <v class="cry">营业执照注册号</v>
                                    <f3
                                        focus
                                        @blur="changeValue($event, { type: 'businessLicenceRegisterNumber' })"
                                        @input="changeValue($event, { type: 'businessLicenceRegisterNumber' })"
                                        data-type="businessLicenceRegisterNumber"
                                        :initValue="businessLicenceRegisterNumber"
                                        inputType="input"
                                        inputareaClass="ash"
                                        placeholder="请输入营业执照注册号"
                                        placeholderStyle="color: #9c9c9c"
                                        switchType="typing"
                                    ></f3>
                                </v>
                                <v class="dp">
                                    <v class="crw">
                                        <v class="cry">营业执照有效期至</v>
                                        <v class="cr1">
                                            <v data-value @tap.native="changeValue($event, { type: 'businessLicenceIsLong' })" class="cr2" data-type="businessLicenceIsLong">
                                                <m :select="businessLicenceIsLong"></m>
                                                <v class="cr3">长期</v>
                                            </v>
                                            <v
                                                @tap.native="changeValue($event, { type: 'businessLicenceIsLong', value: false })"
                                                class="cr2"
                                                data-type="businessLicenceIsLong"
                                                :data-value="false"
                                            >
                                                <m :select="!businessLicenceIsLong"></m>
                                                <v class="cr3">非长期</v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="crw b5g" v-if="!businessLicenceIsLong">
                                        <v class="crj">
                                            <cb
                                                @change="handleExpiredTime($event, { type: 'businessLicenceEndTime' })"
                                                data-type="businessLicenceEndTime"
                                                :value="businessLicenceEndTime"
                                            >
                                                <v class="cus" :style="'color: ' + (businessLicenceEndTime ? '#58595B' : '#9c9c9c')">
                                                    <text v-if="businessLicenceEndTime">{{ businessLicenceEndTime }}</text>
                                                    <text v-else>请选择营业执照有效期</text>
                                                </v>
                                            </cb>
                                        </v>
                                        <v class="d"></v>
                                    </v>
                                </v>
                                <v class="azh">
                                    <v class="cr4">营业执照照片</v>
                                    <v class="e9">
                                        <cr
                                            noProcessUrl
                                            addTitle="营业执照照片"
                                            @onImgChange="handleImgChange($event, { type: 'businessLicenceImgUrl' })"
                                            :bucketTag="bucketTag"
                                            :data="businessLicenceImgUrl"
                                            data-type="businessLicenceImgUrl"
                                            :itemHeight="200"
                                            :itemWidth="330"
                                        ></cr>
                                    </v>
                                </v>
                            </block>
                        </v>
                        <v class="crv">
                            <v class="crt">个体工商户经营者信息</v>
                            <!-- parse <include src="a/d.wxml"></include> -->
                            <block>
                                <v class="crw">
                                    <v class="cry">姓名</v>
                                    <f3
                                        focus
                                        @blur="changeValue($event, { type: 'operatorName' })"
                                        @input="changeValue($event, { type: 'operatorName' })"
                                        data-type="operatorName"
                                        :initValue="operatorName"
                                        inputType="input"
                                        inputareaClass="ash"
                                        placeholder="请输入姓名"
                                        placeholderStyle="color: #9c9c9c"
                                        switchType="typing"
                                    ></f3>
                                </v>
                                <v class="crw">
                                    <v class="cry">手机号码</v>
                                    <f3
                                        focus
                                        @blur="changeValue($event, { type: 'operatorMobile' })"
                                        @input="changeValue($event, { type: 'operatorMobile' })"
                                        data-type="operatorMobile"
                                        :initValue="operatorMobile"
                                        inputType="input"
                                        inputareaClass="ash"
                                        placeholder="请输入手机号码"
                                        placeholderStyle="color: #9c9c9c"
                                        switchType="typing"
                                        type="number"
                                    ></f3>
                                </v>
                                <v class="crw">
                                    <v class="cry cr0">验证码</v>
                                    <input
                                        @blur="changeValue"
                                        @input="changeValue"
                                        class="ash"
                                        data-type="verifyCode"
                                        placeholder="请输入短信验证码"
                                        placeholderClass="c"
                                        style="width: 300rpx"
                                        type="digit"
                                        :value="verifyCode"
                                    />
                                    <v @tap.native="sendPhoneCode" class="cym" v-if="!countDownTime">获取验证码</v>
                                    <v class="cym" v-else>{{ countDownTime + '秒' }}</v>
                                </v>
                                <v class="crw" v-if="modifyType !== FROM_TYPE.PToNewB && modifyType !== FROM_TYPE.BToB && modifyType !== FROM_TYPE.PToOldB">
                                    <v class="cry">邮箱</v>
                                    <f3
                                        focus
                                        @blur="changeValue($event, { type: 'operatorEmail' })"
                                        @input="changeValue($event, { type: 'operatorEmail' })"
                                        data-type="operatorEmail"
                                        :initValue="operatorEmail"
                                        inputType="input"
                                        inputareaClass="ash"
                                        placeholder="非必填"
                                        placeholderStyle="color: #9c9c9c"
                                        switchType="typing"
                                    ></f3>
                                </v>
                                <v class="crw">
                                    <v class="cry">身份证号</v>
                                    <f3
                                        focus
                                        @blur="changeValue($event, { type: 'operatorIdCardNo' })"
                                        @input="changeValue($event, { type: 'operatorIdCardNo' })"
                                        data-type="operatorIdCardNo"
                                        :initValue="operatorIdCardNo"
                                        inputType="input"
                                        inputareaClass="ash"
                                        placeholder="请输入身份证号"
                                        placeholderStyle="color: #9c9c9c"
                                        switchType="typing"
                                        type="idcard"
                                    ></f3>
                                </v>
                                <v class="dp">
                                    <v class="crw">
                                        <v class="cry">身份证有效期至</v>
                                        <v class="cr1">
                                            <v data-value @tap.native="changeValue($event, { type: 'operatorIdCardIsLong' })" class="cr2" data-type="operatorIdCardIsLong">
                                                <m :select="operatorIdCardIsLong"></m>
                                                <v class="cr3">长期</v>
                                            </v>
                                            <v
                                                @tap.native="changeValue($event, { type: 'operatorIdCardIsLong', value: false })"
                                                class="cr2"
                                                data-type="operatorIdCardIsLong"
                                                :data-value="false"
                                            >
                                                <m :select="!operatorIdCardIsLong"></m>
                                                <v class="cr3">非长期</v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="crw b5g" v-if="!operatorIdCardIsLong">
                                        <v class="crj">
                                            <cb
                                                @change="handleExpiredTime($event, { type: 'operatorIdCardEndTime' })"
                                                data-type="operatorIdCardEndTime"
                                                :value="operatorIdCardEndTime"
                                            >
                                                <v class="cus" :style="'color: ' + (operatorIdCardEndTime ? '#58595B' : '#9c9c9c')">
                                                    {{ operatorIdCardEndTime ? operatorIdCardEndTime : '请选择身份证有效期' }}
                                                </v>
                                            </cb>
                                        </v>
                                        <v class="d"></v>
                                    </v>
                                </v>
                                <v class="azh">
                                    <v class="cr4">身份证照片</v>
                                    <v class="e9">
                                        <cr
                                            noProcessUrl
                                            addTitle="身份证人像面"
                                            @onImgChange="handleImgChange($event, { type: 'operatorIdCardFrontImgUrl' })"
                                            :bucketTag="bucketTag"
                                            :data="operatorIdCardFrontImgUrl"
                                            data-type="operatorIdCardFrontImgUrl"
                                            :itemHeight="200"
                                            :itemWidth="330"
                                        ></cr>
                                        <cr
                                            noProcessUrl
                                            addTitle="身份证背面"
                                            @onImgChange="handleImgChange($event, { type: 'operatorIdCardBackImgUrl' })"
                                            :bucketTag="bucketTag"
                                            :data="operatorIdCardBackImgUrl"
                                            data-type="operatorIdCardBackImgUrl"
                                            :itemHeight="200"
                                            :itemWidth="330"
                                        ></cr>
                                    </v>
                                </v>
                            </block>
                        </v>
                        <hw @confirm="submitPToOldBModify" :okText="shouldLiveness ? '去人脸认证' : '提交'"></hw>
                    </block>
                    <block v-else>
                        <v class="cr9">
                            <block v-for="(item, index) in STEP_LIST" :key="index">
                                <v class="cr_" v-if="index"></v>

                                <v :class="'cr- ' + (item.step === step ? 'csc' : '')">
                                    <v class="csa">{{ item.step }}</v>
                                    <v class="csb">{{ item.name }}</v>
                                </v>
                            </block>
                        </v>
                        <v>
                            <v class="crv" v-if="step === 1">
                                <v class="crt" v-if="modifyType === FROM_TYPE.EToE">原主体管理人信息</v>
                                <!-- parse <include src="a/e.wxml"></include> -->
                                <block>
                                    <v class="crw crx">
                                        <v class="cry">姓名</v>
                                        <v class="auth-item-right">
                                            <f3
                                                focus
                                                @blur="changeValue($event, { type: 'oldName' })"
                                                @input="changeValue($event, { type: 'oldName' })"
                                                data-type="oldName"
                                                :initValue="oldName"
                                                inputType="input"
                                                inputareaClass="ash"
                                                placeholder="请输入姓名"
                                                placeholderStyle="color: #9c9c9c"
                                                switchType="typing"
                                            ></f3>
                                            <v class="crz" v-if="mallOriginName">原主体姓名：{{ mallOriginName }}</v>
                                        </v>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">证件类型</v>
                                        <v class="cr1">
                                            <v
                                                @tap.native="changeValue($event, { type: 'oldIdCardType', value: CARD_TYPE.INSIDE })"
                                                class="cr2"
                                                data-type="oldIdCardType"
                                                :data-value="CARD_TYPE.INSIDE"
                                            >
                                                <m :select="CARD_TYPE.INSIDE === oldIdCardType"></m>
                                                <v class="cr3">境内</v>
                                            </v>
                                            <v
                                                @tap.native="changeValue($event, { type: 'oldIdCardType', value: CARD_TYPE.OUTSIDE })"
                                                class="cr2"
                                                data-type="oldIdCardType"
                                                :data-value="CARD_TYPE.OUTSIDE"
                                            >
                                                <m :select="CARD_TYPE.OUTSIDE === oldIdCardType"></m>
                                                <v class="cr3">境外</v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="crw">
                                        <v class="cry">证件号码</v>
                                        <f3
                                            focus
                                            @blur="changeValue($event, { type: 'oldCardNo' })"
                                            @input="changeValue($event, { type: 'oldCardNo' })"
                                            data-type="oldCardNo"
                                            :initValue="oldCardNo"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入证件号码"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                        ></f3>
                                    </v>
                                    <v class="azh">
                                        <v class="cr4">证件照片</v>
                                        <v class="e9">
                                            <cr
                                                noProcessUrl
                                                addTitle="证件人像面"
                                                @onImgChange="handleImgChange($event, { type: 'oldCardFrontImg' })"
                                                :bucketTag="oldBucketTag"
                                                :data="oldCardFrontImg"
                                                data-type="oldCardFrontImg"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                            <cr
                                                noProcessUrl
                                                addTitle="证件背面"
                                                @onImgChange="handleImgChange($event, { type: 'oldCardBackImg' })"
                                                :bucketTag="oldBucketTag"
                                                :data="oldCardBackImg"
                                                data-type="oldCardBackImg"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                        </v>
                                    </v>
                                    <v class="azh">
                                        <v class="cr4">手持证件人像照片</v>
                                        <cr
                                            noProcessUrl
                                            addTitle="请保证人像和证件清晰"
                                            @onImgChange="handleImgChange($event, { type: 'oldHeldIdImg' })"
                                            :bucketTag="oldBucketTag"
                                            :data="oldHeldIdImg"
                                            data-type="oldHeldIdImg"
                                            :itemHeight="200"
                                            :itemWidth="330"
                                        ></cr>
                                    </v>
                                </block>
                            </v>
                            <block v-else-if="step === 2">
                                <v class="crv" v-if="modifyType === FROM_TYPE.PToP">
                                    <!-- parse <include src="a/a.wxml"></include> -->
                                    <block>
                                        <v class="crw">
                                            <v class="cry">证件姓名</v>
                                            <f3
                                                focus
                                                @blur="changeValue($event, { type: 'newName' })"
                                                @input="changeValue($event, { type: 'newName' })"
                                                data-type="newName"
                                                :initValue="newName"
                                                inputType="input"
                                                inputareaClass="ash"
                                                placeholder="请输入姓名"
                                                placeholderStyle="color: #9c9c9c"
                                                switchType="typing"
                                            ></f3>
                                        </v>
                                        <block v-if="modifyType !== FROM_TYPE.PToP">
                                            <v class="crw">
                                                <v class="cry">手机号码</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'newMobile' })"
                                                    @input="changeValue($event, { type: 'newMobile' })"
                                                    data-type="newMobile"
                                                    :initValue="newMobile"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入手机号码"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                    type="number"
                                                ></f3>
                                            </v>
                                            <v class="crw">
                                                <v class="cry">邮箱</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'newEmail' })"
                                                    @input="changeValue($event, { type: 'newEmail' })"
                                                    data-type="newEmail"
                                                    :initValue="newEmail"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入邮箱"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                        </block>
                                        <v class="crw">
                                            <v class="cry">证件类型</v>
                                            <v class="cr1">
                                                <v
                                                    @tap.native="changeValue($event, { type: 'newIdCardType', value: CARD_TYPE.INSIDE })"
                                                    class="cr2"
                                                    data-type="newIdCardType"
                                                    :data-value="CARD_TYPE.INSIDE"
                                                >
                                                    <m :select="CARD_TYPE.INSIDE === newIdCardType"></m>
                                                    <v class="cr3">境内</v>
                                                </v>
                                                <v
                                                    @tap.native="changeValue($event, { type: 'newIdCardType', value: CARD_TYPE.OUTSIDE })"
                                                    class="cr2"
                                                    data-type="newIdCardType"
                                                    :data-value="CARD_TYPE.OUTSIDE"
                                                >
                                                    <m :select="CARD_TYPE.OUTSIDE === newIdCardType"></m>
                                                    <v class="cr3">境外</v>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="crw">
                                            <v class="cry">证件号码</v>
                                            <f3
                                                focus
                                                @blur="changeValue($event, { type: 'newCardNo' })"
                                                @input="changeValue($event, { type: 'newCardNo' })"
                                                data-type="newCardNo"
                                                :initValue="newCardNo"
                                                inputType="input"
                                                inputareaClass="ash"
                                                placeholder="请输入证件号码"
                                                placeholderStyle="color: #9c9c9c"
                                                switchType="typing"
                                                :type="CARD_TYPE.INSIDE === newIdCardType ? 'idcard' : ''"
                                            ></f3>
                                        </v>
                                        <v class="dp">
                                            <v class="crw">
                                                <v class="cry">证件有效期至</v>
                                                <v class="cr1">
                                                    <v data-value @tap.native="changeValue($event, { type: 'newIdCardIsLong' })" class="cr2" data-type="newIdCardIsLong">
                                                        <m :select="newIdCardIsLong"></m>
                                                        <v class="cr3">长期</v>
                                                    </v>
                                                    <v
                                                        @tap.native="changeValue($event, { type: 'newIdCardIsLong', value: false })"
                                                        class="cr2"
                                                        data-type="newIdCardIsLong"
                                                        :data-value="false"
                                                    >
                                                        <m :select="!newIdCardIsLong"></m>
                                                        <v class="cr3">非长期</v>
                                                    </v>
                                                </v>
                                            </v>
                                            <v class="crw b5g" v-if="!newIdCardIsLong">
                                                <v class="crj">
                                                    <cb @change="handleExpiredTime($event, { type: 'newIdCardEndTime' })" data-type="newIdCardEndTime" :value="newIdCardEndTime">
                                                        <v class="cus" :style="'color: ' + (newIdCardEndTime ? '#58595B' : '#9c9c9c')">
                                                            {{ newIdCardEndTime ? newIdCardEndTime : '请选择证件有效期' }}
                                                        </v>
                                                    </cb>
                                                </v>
                                                <v class="d"></v>
                                            </v>
                                        </v>
                                        <v class="azh">
                                            <v class="cr4">证件照片</v>
                                            <v class="e9">
                                                <cr
                                                    noProcessUrl
                                                    addTitle="证件人像面"
                                                    @onImgChange="handleImgChange($event, { type: 'newCardFrontImg' })"
                                                    :bucketTag="bucketTag"
                                                    :data="newCardFrontImg"
                                                    data-type="newCardFrontImg"
                                                    :itemHeight="200"
                                                    :itemWidth="330"
                                                ></cr>
                                                <cr
                                                    noProcessUrl
                                                    addTitle="证件背面"
                                                    @onImgChange="handleImgChange($event, { type: 'newCardBackImg' })"
                                                    :bucketTag="bucketTag"
                                                    :data="newCardBackImg"
                                                    data-type="newCardBackImg"
                                                    :itemHeight="200"
                                                    :itemWidth="330"
                                                ></cr>
                                            </v>
                                        </v>
                                        <v class="azh" v-if="modifyType === FROM_TYPE.PToP">
                                            <v class="cr4">手持证件人像照片</v>
                                            <cr
                                                noProcessUrl
                                                addTitle="请保证人像和证件清晰"
                                                @onImgChange="handleImgChange($event, { type: 'newHeldIdImg' })"
                                                :bucketTag="bucketTag"
                                                :data="newHeldIdImg"
                                                data-type="newHeldIdImg"
                                                :itemHeight="200"
                                                :itemWidth="330"
                                            ></cr>
                                        </v>
                                    </block>
                                </v>
                                <block v-else-if="modifyType === FROM_TYPE.PToNewB || modifyType === FROM_TYPE.BToB">
                                    <v class="crv">
                                        <v class="crt">个体工商户基本信息</v>
                                        <!-- parse <include src="a/b.wxml"></include> -->
                                        <block>
                                            <v class="crw">
                                                <v class="cry">
                                                    是否三证合一
                                                    <v @tap.native="handleBusinessIntr" class="b0w"></v>
                                                </v>
                                                <v class="cr1">
                                                    <v data-value @tap.native="changeValue($event, { type: 'integrate' })" class="cr2" data-type="integrate">
                                                        <m :select="integrate"></m>
                                                        <v class="cr3">是</v>
                                                    </v>
                                                    <v @tap.native="changeValue($event, { type: 'integrate', value: false })" class="cr2" data-type="integrate" :data-value="false">
                                                        <m :select="!integrate"></m>
                                                        <v class="cr3">否</v>
                                                    </v>
                                                </v>
                                            </v>
                                            <v class="crw" v-if="integrate">
                                                <v class="cry">社会统一信用代码</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'socialCreditUnicode' })"
                                                    @input="changeValue($event, { type: 'socialCreditUnicode' })"
                                                    data-type="socialCreditUnicode"
                                                    :initValue="socialCreditUnicode"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入社会统一信用代码"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="crw" v-else>
                                                <v class="cry">营业执照注册号</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'businessLicenceRegisterNumber' })"
                                                    @input="changeValue($event, { type: 'businessLicenceRegisterNumber' })"
                                                    data-type="businessLicenceRegisterNumber"
                                                    :initValue="businessLicenceRegisterNumber"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入营业执照注册号"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="dp">
                                                <v class="crw">
                                                    <v class="cry">营业执照有效期至</v>
                                                    <v class="cr1">
                                                        <v
                                                            data-value
                                                            @tap.native="changeValue($event, { type: 'businessLicenceIsLong' })"
                                                            class="cr2"
                                                            data-type="businessLicenceIsLong"
                                                        >
                                                            <m :select="businessLicenceIsLong"></m>
                                                            <v class="cr3">长期</v>
                                                        </v>
                                                        <v
                                                            @tap.native="changeValue($event, { type: 'businessLicenceIsLong', value: false })"
                                                            class="cr2"
                                                            data-type="businessLicenceIsLong"
                                                            :data-value="false"
                                                        >
                                                            <m :select="!businessLicenceIsLong"></m>
                                                            <v class="cr3">非长期</v>
                                                        </v>
                                                    </v>
                                                </v>
                                                <v class="crw b5g" v-if="!businessLicenceIsLong">
                                                    <v class="crj">
                                                        <cb
                                                            @change="handleExpiredTime($event, { type: 'businessLicenceEndTime' })"
                                                            data-type="businessLicenceEndTime"
                                                            :value="businessLicenceEndTime"
                                                        >
                                                            <v class="cus" :style="'color: ' + (businessLicenceEndTime ? '#58595B' : '#9c9c9c')">
                                                                <text v-if="businessLicenceEndTime">{{ businessLicenceEndTime }}</text>
                                                                <text v-else>请选择营业执照有效期</text>
                                                            </v>
                                                        </cb>
                                                    </v>
                                                    <v class="d"></v>
                                                </v>
                                            </v>
                                            <v class="azh">
                                                <v class="cr4">营业执照照片</v>
                                                <v class="e9">
                                                    <cr
                                                        noProcessUrl
                                                        addTitle="营业执照照片"
                                                        @onImgChange="handleImgChange($event, { type: 'businessLicenceImgUrl' })"
                                                        :bucketTag="bucketTag"
                                                        :data="businessLicenceImgUrl"
                                                        data-type="businessLicenceImgUrl"
                                                        :itemHeight="200"
                                                        :itemWidth="330"
                                                    ></cr>
                                                </v>
                                            </v>
                                        </block>
                                    </v>
                                    <v class="crv">
                                        <v class="crt">个体工商户经营者信息</v>
                                        <!-- parse <include src="a/d.wxml"></include> -->
                                        <block>
                                            <v class="crw">
                                                <v class="cry">姓名</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'operatorName' })"
                                                    @input="changeValue($event, { type: 'operatorName' })"
                                                    data-type="operatorName"
                                                    :initValue="operatorName"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入姓名"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="crw">
                                                <v class="cry">手机号码</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'operatorMobile' })"
                                                    @input="changeValue($event, { type: 'operatorMobile' })"
                                                    data-type="operatorMobile"
                                                    :initValue="operatorMobile"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入手机号码"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                    type="number"
                                                ></f3>
                                            </v>
                                            <v class="crw">
                                                <v class="cry cr0">验证码</v>
                                                <input
                                                    @blur="changeValue"
                                                    @input="changeValue"
                                                    class="ash"
                                                    data-type="verifyCode"
                                                    placeholder="请输入短信验证码"
                                                    placeholderClass="c"
                                                    style="width: 300rpx"
                                                    type="digit"
                                                    :value="verifyCode"
                                                />
                                                <v @tap.native="sendPhoneCode" class="cym" v-if="!countDownTime">获取验证码</v>
                                                <v class="cym" v-else>{{ countDownTime + '秒' }}</v>
                                            </v>
                                            <v class="crw" v-if="modifyType !== FROM_TYPE.PToNewB && modifyType !== FROM_TYPE.BToB && modifyType !== FROM_TYPE.PToOldB">
                                                <v class="cry">邮箱</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'operatorEmail' })"
                                                    @input="changeValue($event, { type: 'operatorEmail' })"
                                                    data-type="operatorEmail"
                                                    :initValue="operatorEmail"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="非必填"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="crw">
                                                <v class="cry">身份证号</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'operatorIdCardNo' })"
                                                    @input="changeValue($event, { type: 'operatorIdCardNo' })"
                                                    data-type="operatorIdCardNo"
                                                    :initValue="operatorIdCardNo"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入身份证号"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                    type="idcard"
                                                ></f3>
                                            </v>
                                            <v class="dp">
                                                <v class="crw">
                                                    <v class="cry">身份证有效期至</v>
                                                    <v class="cr1">
                                                        <v
                                                            data-value
                                                            @tap.native="changeValue($event, { type: 'operatorIdCardIsLong' })"
                                                            class="cr2"
                                                            data-type="operatorIdCardIsLong"
                                                        >
                                                            <m :select="operatorIdCardIsLong"></m>
                                                            <v class="cr3">长期</v>
                                                        </v>
                                                        <v
                                                            @tap.native="changeValue($event, { type: 'operatorIdCardIsLong', value: false })"
                                                            class="cr2"
                                                            data-type="operatorIdCardIsLong"
                                                            :data-value="false"
                                                        >
                                                            <m :select="!operatorIdCardIsLong"></m>
                                                            <v class="cr3">非长期</v>
                                                        </v>
                                                    </v>
                                                </v>
                                                <v class="crw b5g" v-if="!operatorIdCardIsLong">
                                                    <v class="crj">
                                                        <cb
                                                            @change="handleExpiredTime($event, { type: 'operatorIdCardEndTime' })"
                                                            data-type="operatorIdCardEndTime"
                                                            :value="operatorIdCardEndTime"
                                                        >
                                                            <v class="cus" :style="'color: ' + (operatorIdCardEndTime ? '#58595B' : '#9c9c9c')">
                                                                {{ operatorIdCardEndTime ? operatorIdCardEndTime : '请选择身份证有效期' }}
                                                            </v>
                                                        </cb>
                                                    </v>
                                                    <v class="d"></v>
                                                </v>
                                            </v>
                                            <v class="azh">
                                                <v class="cr4">身份证照片</v>
                                                <v class="e9">
                                                    <cr
                                                        noProcessUrl
                                                        addTitle="身份证人像面"
                                                        @onImgChange="handleImgChange($event, { type: 'operatorIdCardFrontImgUrl' })"
                                                        :bucketTag="bucketTag"
                                                        :data="operatorIdCardFrontImgUrl"
                                                        data-type="operatorIdCardFrontImgUrl"
                                                        :itemHeight="200"
                                                        :itemWidth="330"
                                                    ></cr>
                                                    <cr
                                                        noProcessUrl
                                                        addTitle="身份证背面"
                                                        @onImgChange="handleImgChange($event, { type: 'operatorIdCardBackImgUrl' })"
                                                        :bucketTag="bucketTag"
                                                        :data="operatorIdCardBackImgUrl"
                                                        data-type="operatorIdCardBackImgUrl"
                                                        :itemHeight="200"
                                                        :itemWidth="330"
                                                    ></cr>
                                                </v>
                                            </v>
                                        </block>
                                    </v>
                                </block>
                                <block v-if="modifyType === FROM_TYPE.PToE || modifyType === FROM_TYPE.EToE || modifyType === FROM_TYPE.BToE">
                                    <v class="crv">
                                        <v class="crt">企业法人基本信息</v>
                                        <!-- parse <include src="a/a.wxml"></include> -->
                                        <block>
                                            <v class="crw">
                                                <v class="cry">证件姓名</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'newName' })"
                                                    @input="changeValue($event, { type: 'newName' })"
                                                    data-type="newName"
                                                    :initValue="newName"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入姓名"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <block v-if="modifyType !== FROM_TYPE.PToP">
                                                <v class="crw">
                                                    <v class="cry">手机号码</v>
                                                    <f3
                                                        focus
                                                        @blur="changeValue($event, { type: 'newMobile' })"
                                                        @input="changeValue($event, { type: 'newMobile' })"
                                                        data-type="newMobile"
                                                        :initValue="newMobile"
                                                        inputType="input"
                                                        inputareaClass="ash"
                                                        placeholder="请输入手机号码"
                                                        placeholderStyle="color: #9c9c9c"
                                                        switchType="typing"
                                                        type="number"
                                                    ></f3>
                                                </v>
                                                <v class="crw">
                                                    <v class="cry">邮箱</v>
                                                    <f3
                                                        focus
                                                        @blur="changeValue($event, { type: 'newEmail' })"
                                                        @input="changeValue($event, { type: 'newEmail' })"
                                                        data-type="newEmail"
                                                        :initValue="newEmail"
                                                        inputType="input"
                                                        inputareaClass="ash"
                                                        placeholder="请输入邮箱"
                                                        placeholderStyle="color: #9c9c9c"
                                                        switchType="typing"
                                                    ></f3>
                                                </v>
                                            </block>
                                            <v class="crw">
                                                <v class="cry">证件类型</v>
                                                <v class="cr1">
                                                    <v
                                                        @tap.native="changeValue($event, { type: 'newIdCardType', value: CARD_TYPE.INSIDE })"
                                                        class="cr2"
                                                        data-type="newIdCardType"
                                                        :data-value="CARD_TYPE.INSIDE"
                                                    >
                                                        <m :select="CARD_TYPE.INSIDE === newIdCardType"></m>
                                                        <v class="cr3">境内</v>
                                                    </v>
                                                    <v
                                                        @tap.native="changeValue($event, { type: 'newIdCardType', value: CARD_TYPE.OUTSIDE })"
                                                        class="cr2"
                                                        data-type="newIdCardType"
                                                        :data-value="CARD_TYPE.OUTSIDE"
                                                    >
                                                        <m :select="CARD_TYPE.OUTSIDE === newIdCardType"></m>
                                                        <v class="cr3">境外</v>
                                                    </v>
                                                </v>
                                            </v>
                                            <v class="crw">
                                                <v class="cry">证件号码</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'newCardNo' })"
                                                    @input="changeValue($event, { type: 'newCardNo' })"
                                                    data-type="newCardNo"
                                                    :initValue="newCardNo"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入证件号码"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                    :type="CARD_TYPE.INSIDE === newIdCardType ? 'idcard' : ''"
                                                ></f3>
                                            </v>
                                            <v class="dp">
                                                <v class="crw">
                                                    <v class="cry">证件有效期至</v>
                                                    <v class="cr1">
                                                        <v data-value @tap.native="changeValue($event, { type: 'newIdCardIsLong' })" class="cr2" data-type="newIdCardIsLong">
                                                            <m :select="newIdCardIsLong"></m>
                                                            <v class="cr3">长期</v>
                                                        </v>
                                                        <v
                                                            @tap.native="changeValue($event, { type: 'newIdCardIsLong', value: false })"
                                                            class="cr2"
                                                            data-type="newIdCardIsLong"
                                                            :data-value="false"
                                                        >
                                                            <m :select="!newIdCardIsLong"></m>
                                                            <v class="cr3">非长期</v>
                                                        </v>
                                                    </v>
                                                </v>
                                                <v class="crw b5g" v-if="!newIdCardIsLong">
                                                    <v class="crj">
                                                        <cb
                                                            @change="handleExpiredTime($event, { type: 'newIdCardEndTime' })"
                                                            data-type="newIdCardEndTime"
                                                            :value="newIdCardEndTime"
                                                        >
                                                            <v class="cus" :style="'color: ' + (newIdCardEndTime ? '#58595B' : '#9c9c9c')">
                                                                {{ newIdCardEndTime ? newIdCardEndTime : '请选择证件有效期' }}
                                                            </v>
                                                        </cb>
                                                    </v>
                                                    <v class="d"></v>
                                                </v>
                                            </v>
                                            <v class="azh">
                                                <v class="cr4">证件照片</v>
                                                <v class="e9">
                                                    <cr
                                                        noProcessUrl
                                                        addTitle="证件人像面"
                                                        @onImgChange="handleImgChange($event, { type: 'newCardFrontImg' })"
                                                        :bucketTag="bucketTag"
                                                        :data="newCardFrontImg"
                                                        data-type="newCardFrontImg"
                                                        :itemHeight="200"
                                                        :itemWidth="330"
                                                    ></cr>
                                                    <cr
                                                        noProcessUrl
                                                        addTitle="证件背面"
                                                        @onImgChange="handleImgChange($event, { type: 'newCardBackImg' })"
                                                        :bucketTag="bucketTag"
                                                        :data="newCardBackImg"
                                                        data-type="newCardBackImg"
                                                        :itemHeight="200"
                                                        :itemWidth="330"
                                                    ></cr>
                                                </v>
                                            </v>
                                            <v class="azh" v-if="modifyType === FROM_TYPE.PToP">
                                                <v class="cr4">手持证件人像照片</v>
                                                <cr
                                                    noProcessUrl
                                                    addTitle="请保证人像和证件清晰"
                                                    @onImgChange="handleImgChange($event, { type: 'newHeldIdImg' })"
                                                    :bucketTag="bucketTag"
                                                    :data="newHeldIdImg"
                                                    data-type="newHeldIdImg"
                                                    :itemHeight="200"
                                                    :itemWidth="330"
                                                ></cr>
                                            </v>
                                        </block>
                                    </v>
                                    <v class="crv">
                                        <v class="crt">企业基本信息</v>
                                        <!-- parse <include src="a/c.wxml"></include> -->
                                        <block>
                                            <v class="crw">
                                                <v class="cry">
                                                    主体类型
                                                    <v @tap.native="handleIntrType" class="b0w"></v>
                                                </v>
                                                <v class="cr1">
                                                    <v data-value @tap.native="changeValue($event, { type: 'integrate' })" class="cr2" data-type="integrate">
                                                        <m :select="integrate"></m>
                                                        <v class="cr3">工商企业</v>
                                                    </v>
                                                    <v @tap.native="changeValue($event, { type: 'integrate', value: false })" class="cr2" data-type="integrate" :data-value="false">
                                                        <m :select="!integrate"></m>
                                                        <v class="cr3">其他组织</v>
                                                    </v>
                                                </v>
                                            </v>
                                            <v class="crw">
                                                <v class="cry">{{ integrate ? '公司名称' : '组织名称' }}</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'companyName' })"
                                                    @input="changeValue($event, { type: 'companyName' })"
                                                    data-type="companyName"
                                                    :initValue="companyName"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    :placeholder="integrate ? '请输入公司名称' : '请输入组织名称'"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="crw">
                                                <v class="cry">{{ integrate ? '公司' : '组织' }}经营地址</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'companyAddress' })"
                                                    @input="changeValue($event, { type: 'companyAddress' })"
                                                    data-type="companyAddress"
                                                    :initValue="companyAddress"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入精确到门牌号的详细地址"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="crw">
                                                <v class="cry">{{ integrate ? '公司' : '组织' }}注册地址</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'companyRegisterAddress' })"
                                                    @input="changeValue($event, { type: 'companyRegisterAddress' })"
                                                    data-type="companyRegisterAddress"
                                                    :initValue="companyRegisterAddress"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入公司注册地址"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="crw">
                                                <v class="cry">{{ integrate || isNewAuth ? '社会统一信用代码' : '营业执照注册号' }}</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'socialCreditUnicode' })"
                                                    @input="changeValue($event, { type: 'socialCreditUnicode' })"
                                                    data-type="socialCreditUnicode"
                                                    :initValue="socialCreditUnicode"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    :placeholder="'请输入' + (integrate || isNewAuth ? '社会统一信用代码' : '营业执照注册号')"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="crw" v-if="isNewAuth">
                                                <v class="cry">营业执照注册号</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'businessLicenceRegisterNumber' })"
                                                    @input="changeValue($event, { type: 'businessLicenceRegisterNumber' })"
                                                    data-type="businessLicenceRegisterNumber"
                                                    :initValue="businessLicenceRegisterNumber"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入营业执照注册号"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="dp">
                                                <v class="crw">
                                                    <v class="cry">营业执照有效期至</v>
                                                    <v class="cr1">
                                                        <v
                                                            data-value
                                                            @tap.native="changeValue($event, { type: 'businessLicenceIsLong' })"
                                                            class="cr2"
                                                            data-type="businessLicenceIsLong"
                                                        >
                                                            <m :select="businessLicenceIsLong"></m>
                                                            <v class="cr3">长期</v>
                                                        </v>
                                                        <v
                                                            @tap.native="changeValue($event, { type: 'businessLicenceIsLong', value: false })"
                                                            class="cr2"
                                                            data-type="businessLicenceIsLong"
                                                            :data-value="false"
                                                        >
                                                            <m :select="!businessLicenceIsLong"></m>
                                                            <v class="cr3">非长期</v>
                                                        </v>
                                                    </v>
                                                </v>
                                                <v class="crw b5g" v-if="!businessLicenceIsLong">
                                                    <v class="crj">
                                                        <cb
                                                            @change="handleExpiredTime($event, { type: 'businessLicenceEndTime' })"
                                                            data-type="businessLicenceEndTime"
                                                            :value="businessLicenceEndTime"
                                                        >
                                                            <v class="cus" :style="'color: ' + (businessLicenceEndTime ? '#58595B' : '#9c9c9c')">
                                                                <text v-if="businessLicenceEndTime">{{ businessLicenceEndTime }}</text>
                                                                <text v-else>请选择营业执照有效期</text>
                                                            </v>
                                                        </cb>
                                                    </v>
                                                    <v class="d"></v>
                                                </v>
                                            </v>
                                            <v class="azh">
                                                <v class="cr4">营业执照照片</v>
                                                <v class="e9">
                                                    <cr
                                                        noProcessUrl
                                                        addTitle="营业执照照片"
                                                        @onImgChange="handleImgChange($event, { type: 'businessLicenceImgUrl' })"
                                                        :bucketTag="bucketTag"
                                                        :data="businessLicenceImgUrl"
                                                        data-type="businessLicenceImgUrl"
                                                        :itemHeight="200"
                                                        :itemWidth="330"
                                                    ></cr>
                                                </v>
                                            </v>
                                            <block v-if="!integrate && isNewAuth">
                                                <v class="crw">
                                                    <v class="cry">组织机构代码</v>
                                                    <f3
                                                        focus
                                                        @blur="changeValue($event, { type: 'organisationCode' })"
                                                        @input="changeValue($event, { type: 'organisationCode' })"
                                                        data-type="organisationCode"
                                                        :initValue="organisationCode"
                                                        inputType="input"
                                                        inputareaClass="ash"
                                                        placeholder="请输入组织机构代码"
                                                        placeholderStyle="color: #9c9c9c"
                                                        switchType="typing"
                                                    ></f3>
                                                </v>
                                                <v class="dp">
                                                    <v class="crw">
                                                        <v class="cry">组织机构有效期至</v>
                                                        <v class="cr1">
                                                            <v
                                                                data-value
                                                                @tap.native="changeValue($event, { type: 'organisationIsLong' })"
                                                                class="cr2"
                                                                data-type="organisationIsLong"
                                                            >
                                                                <m :select="organisationIsLong"></m>
                                                                <v class="cr3">长期</v>
                                                            </v>
                                                            <v
                                                                @tap.native="changeValue($event, { type: 'organisationIsLong', value: false })"
                                                                class="cr2"
                                                                data-type="organisationIsLong"
                                                                :data-value="false"
                                                            >
                                                                <m :select="!organisationIsLong"></m>
                                                                <v class="cr3">非长期</v>
                                                            </v>
                                                        </v>
                                                    </v>
                                                    <v class="crw b5g" v-if="!organisationIsLong">
                                                        <v class="crj">
                                                            <cb
                                                                @change="handleExpiredTime($event, { type: 'organisationEndTime' })"
                                                                data-type="organisationEndTime"
                                                                :value="organisationEndTime"
                                                            >
                                                                <v class="cus" :style="'color: ' + (organisationEndTime ? '#58595B' : '#9c9c9c')">
                                                                    {{ organisationEndTime ? organisationEndTime : '请选择组织机构有效期' }}
                                                                </v>
                                                            </cb>
                                                        </v>
                                                        <v class="d"></v>
                                                    </v>
                                                </v>
                                                <v class="azh">
                                                    <v class="cr4">组织机构代码证</v>
                                                    <v class="e9">
                                                        <cr
                                                            noProcessUrl
                                                            addTitle="组织机构代码证照片"
                                                            @onImgChange="handleImgChange($event, { type: 'organisationQualificationImgUrl' })"
                                                            :bucketTag="bucketTag"
                                                            :data="organisationQualificationImgUrl"
                                                            data-type="organisationQualificationImgUrl"
                                                            :itemHeight="200"
                                                            :itemWidth="330"
                                                        ></cr>
                                                    </v>
                                                </v>
                                                <v class="crw">
                                                    <v class="cry">纳税人识别码</v>
                                                    <f3
                                                        focus
                                                        @blur="changeValue($event, { type: 'taxpayerIdentityNumber' })"
                                                        @input="changeValue($event, { type: 'taxpayerIdentityNumber' })"
                                                        data-type="taxpayerIdentityNumber"
                                                        :initValue="taxpayerIdentityNumber"
                                                        inputType="input"
                                                        inputareaClass="ash"
                                                        placeholder="请输入纳税人识别码"
                                                        placeholderStyle="color: #9c9c9c"
                                                        switchType="typing"
                                                    ></f3>
                                                </v>
                                                <v class="azh">
                                                    <v class="cr4">税务登记证照片</v>
                                                    <v class="e9">
                                                        <cr
                                                            noProcessUrl
                                                            addTitle="税务登记证照片"
                                                            @onImgChange="handleImgChange($event, { type: 'taxRegisterQualificationImgUrl' })"
                                                            :bucketTag="bucketTag"
                                                            :data="taxRegisterQualificationImgUrl"
                                                            data-type="taxRegisterQualificationImgUrl"
                                                            :itemHeight="200"
                                                            :itemWidth="330"
                                                        ></cr>
                                                    </v>
                                                </v>
                                            </block>
                                        </block>
                                    </v>
                                    <v class="crv">
                                        <v class="crt">新主体管理员信息</v>
                                        <!-- parse <include src="a/d.wxml"></include> -->
                                        <block>
                                            <v class="crw">
                                                <v class="cry">姓名</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'operatorName' })"
                                                    @input="changeValue($event, { type: 'operatorName' })"
                                                    data-type="operatorName"
                                                    :initValue="operatorName"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入姓名"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="crw">
                                                <v class="cry">手机号码</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'operatorMobile' })"
                                                    @input="changeValue($event, { type: 'operatorMobile' })"
                                                    data-type="operatorMobile"
                                                    :initValue="operatorMobile"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入手机号码"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                    type="number"
                                                ></f3>
                                            </v>
                                            <v class="crw">
                                                <v class="cry cr0">验证码</v>
                                                <input
                                                    @blur="changeValue"
                                                    @input="changeValue"
                                                    class="ash"
                                                    data-type="verifyCode"
                                                    placeholder="请输入短信验证码"
                                                    placeholderClass="c"
                                                    style="width: 300rpx"
                                                    type="digit"
                                                    :value="verifyCode"
                                                />
                                                <v @tap.native="sendPhoneCode" class="cym" v-if="!countDownTime">获取验证码</v>
                                                <v class="cym" v-else>{{ countDownTime + '秒' }}</v>
                                            </v>
                                            <v class="crw" v-if="modifyType !== FROM_TYPE.PToNewB && modifyType !== FROM_TYPE.BToB && modifyType !== FROM_TYPE.PToOldB">
                                                <v class="cry">邮箱</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'operatorEmail' })"
                                                    @input="changeValue($event, { type: 'operatorEmail' })"
                                                    data-type="operatorEmail"
                                                    :initValue="operatorEmail"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="非必填"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                ></f3>
                                            </v>
                                            <v class="crw">
                                                <v class="cry">身份证号</v>
                                                <f3
                                                    focus
                                                    @blur="changeValue($event, { type: 'operatorIdCardNo' })"
                                                    @input="changeValue($event, { type: 'operatorIdCardNo' })"
                                                    data-type="operatorIdCardNo"
                                                    :initValue="operatorIdCardNo"
                                                    inputType="input"
                                                    inputareaClass="ash"
                                                    placeholder="请输入身份证号"
                                                    placeholderStyle="color: #9c9c9c"
                                                    switchType="typing"
                                                    type="idcard"
                                                ></f3>
                                            </v>
                                            <v class="dp">
                                                <v class="crw">
                                                    <v class="cry">身份证有效期至</v>
                                                    <v class="cr1">
                                                        <v
                                                            data-value
                                                            @tap.native="changeValue($event, { type: 'operatorIdCardIsLong' })"
                                                            class="cr2"
                                                            data-type="operatorIdCardIsLong"
                                                        >
                                                            <m :select="operatorIdCardIsLong"></m>
                                                            <v class="cr3">长期</v>
                                                        </v>
                                                        <v
                                                            @tap.native="changeValue($event, { type: 'operatorIdCardIsLong', value: false })"
                                                            class="cr2"
                                                            data-type="operatorIdCardIsLong"
                                                            :data-value="false"
                                                        >
                                                            <m :select="!operatorIdCardIsLong"></m>
                                                            <v class="cr3">非长期</v>
                                                        </v>
                                                    </v>
                                                </v>
                                                <v class="crw b5g" v-if="!operatorIdCardIsLong">
                                                    <v class="crj">
                                                        <cb
                                                            @change="handleExpiredTime($event, { type: 'operatorIdCardEndTime' })"
                                                            data-type="operatorIdCardEndTime"
                                                            :value="operatorIdCardEndTime"
                                                        >
                                                            <v class="cus" :style="'color: ' + (operatorIdCardEndTime ? '#58595B' : '#9c9c9c')">
                                                                {{ operatorIdCardEndTime ? operatorIdCardEndTime : '请选择身份证有效期' }}
                                                            </v>
                                                        </cb>
                                                    </v>
                                                    <v class="d"></v>
                                                </v>
                                            </v>
                                            <v class="azh">
                                                <v class="cr4">身份证照片</v>
                                                <v class="e9">
                                                    <cr
                                                        noProcessUrl
                                                        addTitle="身份证人像面"
                                                        @onImgChange="handleImgChange($event, { type: 'operatorIdCardFrontImgUrl' })"
                                                        :bucketTag="bucketTag"
                                                        :data="operatorIdCardFrontImgUrl"
                                                        data-type="operatorIdCardFrontImgUrl"
                                                        :itemHeight="200"
                                                        :itemWidth="330"
                                                    ></cr>
                                                    <cr
                                                        noProcessUrl
                                                        addTitle="身份证背面"
                                                        @onImgChange="handleImgChange($event, { type: 'operatorIdCardBackImgUrl' })"
                                                        :bucketTag="bucketTag"
                                                        :data="operatorIdCardBackImgUrl"
                                                        data-type="operatorIdCardBackImgUrl"
                                                        :itemHeight="200"
                                                        :itemWidth="330"
                                                    ></cr>
                                                </v>
                                            </v>
                                        </block>
                                    </v>
                                </block>
                            </block>
                            <block v-else-if="step === 3">
                                <v class="crv c9s">
                                    <v class="c9t">提交变更协议流程:</v>
                                    <v class="c9u">1. 点击“下载协议” 打印成纸质文件</v>
                                    <v class="c9w">
                                        <v @tap.native="handleDownload" class="c9x">下载协议</v>
                                    </v>
                                    <v class="c9u">
                                        2. 按要求填写申请表信息
                                        <text class="c9v">({{ newMallInfo.showName }}是：{{ newMallInfo.mallName }})</text>
                                    </v>
                                    <v class="c9w">
                                        <v @tap.native="handleLook" class="c9x">查看示例</v>
                                        <v @tap.native="openContact" class="c9x">咨询客服</v>
                                    </v>
                                    <v class="c9u">3. 拍照或扫描上传并保留原件</v>
                                    <v class="c9y">
                                        <v
                                            @tap.native="changeValue($event, { type: 'protocolFileType', value: PROTOCOL_FILE_TYPE.IMG })"
                                            class="c9z"
                                            data-type="protocolFileType"
                                            :data-value="PROTOCOL_FILE_TYPE.IMG"
                                        >
                                            <m :select="protocolFileType === PROTOCOL_FILE_TYPE.IMG"></m>
                                            <v class="c90">照片</v>
                                        </v>
                                        <v
                                            @tap.native="changeValue($event, { type: 'protocolFileType', value: PROTOCOL_FILE_TYPE.PDF })"
                                            class="c9z"
                                            data-type="protocolFileType"
                                            :data-value="PROTOCOL_FILE_TYPE.PDF"
                                        >
                                            <m :select="protocolFileType === PROTOCOL_FILE_TYPE.PDF"></m>
                                            <v class="c90">PDF</v>
                                        </v>
                                    </v>
                                    <v @tap.native="uploadPdfProtocol" class="c91" v-if="protocolFileType === PROTOCOL_FILE_TYPE.PDF">
                                        <a
                                            :src="
                                                protocolPdf
                                                    ? 'https://promotion.pddpic.com/promo/ktt/wx/4fc0.png.slim.png'
                                                    : 'https://promotion.pddpic.com/promo/ktt/wx/bb98.png.slim.png'
                                            "
                                            vClass="upload-pdf-icon"
                                        ></a>
                                        <v class="c92">变更协议PDF文件</v>
                                    </v>
                                    <v class="c93" v-else>
                                        <cr
                                            noProcessUrl
                                            addTitle="协议正面"
                                            @onImgChange="handleImgChange($event, { type: 'protocolFrontImg' })"
                                            :bucketTag="bucketTag"
                                            :data="protocolFrontImg"
                                            data-type="protocolFrontImg"
                                            :itemHeight="200"
                                            :itemWidth="330"
                                        ></cr>
                                        <cr
                                            noProcessUrl
                                            addTitle="协议背面"
                                            @onImgChange="handleImgChange($event, { type: 'protocolBackImg' })"
                                            :bucketTag="bucketTag"
                                            :data="protocolBackImg"
                                            data-type="protocolBackImg"
                                            :itemHeight="200"
                                            :itemWidth="330"
                                        ></cr>
                                    </v>
                                </v>
                                <v class="c94">
                                    <a src="wx/56b9"></a>
                                    务必及时上传有效的变更协议，否则无法完成实名变更流程
                                </v>
                            </block>
                            <hw @confirm="handleFirst" okText="下一步" v-if="step === 1"></hw>
                            <hw @cancel="handleBackStep" @confirm="handleModifySubmit" cancelText="上一步" okText="提交后下一步" type="cancel-confirm" v-else-if="step === 2"></hw>
                            <hw
                                @cancel="handleBackStep"
                                @confirm="submitOmsModify"
                                cancelText="上一步"
                                :okText="shouldLiveness ? '去人脸认证' : '提交'"
                                type="cancel-confirm"
                                v-else
                            ></hw>
                        </v>
                    </block>
                </v>
            </block>
            <an id="_wxModal"></an>
            <i customWXContentSlot overDialog wxModal id="wx_confirm_intr_modal">
                <v class="cr5">
                    <v>【工商企业】：持有的是工商营业执照，支持工商企业及农民专业合作入驻，不支持个体工商户入驻此店铺类型</v>
                    <v class="cr6">【其他组织】：持有的是其他组织登记证书，（例如：律师事务所许可证书、事业单位法人登记证书、民办非企业单位登记证书等）</v>
                </v>
            </i>
            <a1 @close="hideAuthSignProtocol" @success="X" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var r = require('../../../c');
var t = require('../../$/a5');
var o = require('../../c');
var i = (0, r.b4)();
var d = {
    INSIDE: 0,
    OUTSIDE: 1
};
var n = '9999-12-31';
var s = a(
    a(
        a(
            a(
                a(a({}, o.aJ.PToP, 'https://promotion.pddpic.com/promo/ktt/mht/324690.png.slim.png'), o.aJ.PToE, 'https://promotion.pddpic.com/promo/ktt/mht/d61788.png.slim.png'),
                o.aJ.EToE,
                a(
                    a(
                        a({}, o.c1.ACTIVE, 'https://promotion.pddpic.com/promo/ktt/mht/f9f0dd.png.slim.png'),
                        o.c1.CANCELLED,
                        'https://promotion.pddpic.com/promo/ktt/mht/f643eb.jpeg.slim.jpeg'
                    ),
                    o.c1.REVOKED,
                    'https://promotion.pddpic.com/promo/ktt/mht/75d9e5.png.slim.png'
                )
            ),
            o.aJ.PToNewB,
            'https://promotion.pddpic.com/promo/ktt/mht/d978ec.png.slim.png'
        ),
        o.aJ.BToB,
        'https://promotion.pddpic.com/promo/ktt/mht/cd4a95.png.slim.png'
    ),
    o.aJ.BToE,
    'https://promotion.pddpic.com/promo/ktt/mht/654b3f.png.slim.png'
);
var l = a(
    a(
        a(
            a(
                a(a({}, o.aJ.PToP, 'https://cd.pddpic.com/upload/ktt/mht/ea4c52.pdf'), o.aJ.PToE, 'https://cd.pddpic.com/upload/ktt/mht/ed7b34.pdf'),
                o.aJ.EToE,
                a(
                    a(a({}, o.c1.ACTIVE, 'https://cd.pddpic.com/upload/ktt/mht/80ee0e.pdf'), o.c1.CANCELLED, 'https://cd.pddpic.com/upload/ktt/mht/f10c09.pdf'),
                    o.c1.REVOKED,
                    'https://cd.pddpic.com/upload/ktt/mht/893b6a.pdf'
                )
            ),
            o.aJ.PToNewB,
            'https://cd.pddpic.com/upload/ktt/mht/9e7d2f.pdf'
        ),
        o.aJ.BToB,
        'https://cd.pddpic.com/upload/ktt/mht/561ba7.pdf'
    ),
    o.aJ.BToE,
    'https://cd.pddpic.com/upload/ktt/mht/4739f6.pdf'
);
var m = {
    IMG: 1,
    PDF: 2
};
(0, t.p)({
    pageProperties: o.c0,
    mixins: [o.M, o.N, r.fZ, o.H],
    hasShowRiskModal: false,
    protocolTemplateType: o.c1.ACTIVE,
    data: {
        CARD_TYPE: d,
        oldName: '',
        oldCardNo: '',
        oldIdCardType: d.INSIDE,
        oldCardFrontImg: {
            imgUrl: '',
            url: ''
        },
        oldCardBackImg: {
            imgUrl: '',
            url: ''
        },
        oldHeldIdImg: {
            imgUrl: '',
            url: ''
        },
        newName: '',
        newCardNo: '',
        newIdCardType: d.INSIDE,
        newCardFrontImg: {
            imgUrl: '',
            url: ''
        },
        newCardBackImg: {
            imgUrl: '',
            url: ''
        },
        newHeldIdImg: {
            imgUrl: '',
            url: ''
        },
        newIdCardIsLong: false,
        newIdCardEndTime: '',
        mobile: '',
        protocolBackImg: {
            imgUrl: '',
            url: ''
        },
        protocolFrontImg: {
            imgUrl: '',
            url: ''
        },
        protocolPdf: '',
        protocolFileType: m.IMG,
        PROTOCOL_FILE_TYPE: m,
        newMobile: '',
        newEmail: '',
        integrate: true,
        companyName: '',
        companyAddress: '',
        companyRegisterAddress: '',
        socialCreditUnicode: '',
        businessLicenceRegisterNumber: '',
        businessLicenceEndTime: '',
        businessLicenceIsLong: false,
        businessLicenceImgUrl: {
            imgUrl: '',
            url: ''
        },
        organisationCode: '',
        organisationEndTime: '',
        organisationIsLong: false,
        organisationQualificationImgUrl: {
            imgUrl: '',
            url: ''
        },
        taxpayerIdentityNumber: '',
        taxRegisterQualificationImgUrl: {
            imgUrl: '',
            url: ''
        },
        operatorName: '',
        operatorMobile: '',
        verifyCode: '',
        operatorEmail: '',
        operatorIdCardNo: '',
        operatorIdCardEndTime: '',
        operatorIdCardIsLong: false,
        operatorIdCardFrontImgUrl: {
            imgUrl: '',
            url: ''
        },
        operatorIdCardBackImgUrl: {
            imgUrl: '',
            url: ''
        },
        step: 1,
        STEP_LIST: [
            {
                name: '填写原账户信息',
                step: 1
            },
            {
                name: '填写新账户信息',
                step: 2
            },
            {
                name: '提交变更协议',
                step: 3
            }
        ],
        modifyType: o.aJ.PToP,
        FROM_TYPE: o.aJ,
        isNewAuth: false,
        authType: '',
        bucketTag: 'pdd_ims',
        oldBucketTag: 'pdd_ims',
        shouldLiveness: true,
        verifyToken: '',
        mallOriginName: '',
        newMallInfo: {
            showName: '',
            mallName: ''
        },
        AUTH_BODY_TYPE: o.I
    },
    onLoad() {
        this.fQ();
        var { is_create_new: e, modify_type: a, auth_type: t } = this.$query;
        if (e) {
            this.setData({
                modifyType: t === o.I.COMPANY ? o.aJ.PToE : o.aJ.PToNewB,
                step: 2,
                isNewAuth: true,
                authType: t
            });
        } else {
            var i = parseFloat(a) || o.aJ.PToP;
            Object.values(o.aJ).includes(i)
                ? this.initData({
                      modifyType: i
                  })
                : (0, r.dy)();
        }
    },
    initData(e) {
        var { modifyType: a = o.aJ.PToP } = e;
        this.setData({
            modifyType: a
        });
        this.queryMallMainEntityChangeInfo();
        this.queryMallInfo();
        this.queryKttNewMallInfo();
    },
    queryMallInfo: (0, r._)(function () {
        var that = this;
        return (0, r.f)(that.$baseRequest(o.Q).catch(r.e), function (a) {
            a = a || {};
            var { operatorName: r, auditStatus: t } = a;
            if (t === o.aK.PASS) {
                that.setData({
                    mallOriginName: r
                });
            }
        });
    }),
    queryKttNewMallInfo: (0, r._)(function () {
        var that = this;
        return (0, r.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/earth/cmall/mall_name',
                    $c: true,
                    $s: true
                })
                .catch(r.e),
            function (a) {
                var { showName: t, mallName: o } = (0, r.k)(a, 'result') || {};
                that.setData({
                    newMallInfo: {
                        showName: t || '',
                        mallName: o || ''
                    }
                });
            }
        );
    }),
    queryMallMainEntityChangeInfo: (0, r._)(function () {
        var e;
        var a;
        var t;
        var that = this;
        var { modifyType: d } = that;
        return (0, r.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/earth/cmall/oms/query_main_entity_change_info',
                    $c: true,
                    $s: true,
                    $e: true,
                    data: {
                        scene: d
                    }
                })
                .catch(r.e),
            function (r) {
                that.protocolTemplateType =
                    null !== (a = null === (e = null == r ? void 0 : r.result) || void 0 === e ? void 0 : e.protocolTemplateType) && void 0 !== a ? a : o.c1.ACTIVE;
                if (null === (t = null == r ? void 0 : r.result) || void 0 === t ? void 0 : t.hasData) {
                    var {
                        contentTransferMap: s,
                        personToPersonChangeInfo: l,
                        person2EnterpriseChangeInfo: m,
                        enterprise2EnterpriseChangeInfo: c,
                        person2IndividualDiffInfo: u,
                        individual2IndividualInfo: p,
                        individual2EnterpriseInfo: g,
                        person2IndividualSameInfo: h
                    } = r.result;
                    var I = (s || []).reduce((e, a) => {
                        var { key: r, value: t } = a;
                        e[r] = t;
                        return e;
                    }, {});
                    var f = {};
                    d === o.aJ.PToP
                        ? (f = l)
                        : d === o.aJ.PToE
                        ? (f = m)
                        : d === o.aJ.EToE
                        ? (f = c)
                        : d === o.aJ.PToOldB
                        ? (f = h)
                        : d === o.aJ.PToNewB
                        ? (f = u)
                        : d === o.aJ.BToB
                        ? (f = p)
                        : d === o.aJ.BToE && (f = g);
                    var {
                        oldName: T,
                        oldCardNo: w,
                        oldIdCardType: v,
                        oldCardFrontImg: C,
                        oldCardBackImg: N,
                        oldHeldIdImg: y,
                        newName: E,
                        newCardNo: b,
                        newIdCardType: _,
                        newCardFrontImg: U,
                        newCardBackImg: P,
                        newHeldIdImg: k,
                        newCardEndTime: B,
                        protocolFrontImg: L,
                        protocolBackImg: q,
                        protocolPdf: D,
                        protocolFileType: J,
                        operatorMobile: O,
                        operatorEmail: F,
                        companyAddress: M,
                        companyRegisterAddress: $,
                        newMobile: R,
                        operatorIdCardEndTime: S,
                        businessLicenceImgUrl: A,
                        newEmail: j,
                        operatorIdCardNo: x,
                        operatorIdCardFrontImgUrl: V,
                        socialCreditUnicode: H,
                        verifyCode: Q,
                        operatorIdCardBackImgUrl: K,
                        newIdCardEndTime: Y,
                        integrate: G,
                        operatorName: z,
                        companyName: X,
                        businessLicenceEndTime: W
                    } = f || {};
                    var Z = B === n || Y === n;
                    var ee = S === n;
                    var ae = W === n;
                    var re = {
                        oldName: T,
                        oldCardNo: w,
                        oldIdCardType: v,
                        oldCardFrontImg: {
                            imgUrl: C || '',
                            url: I[C] || ''
                        },
                        oldCardBackImg: {
                            imgUrl: N || '',
                            url: I[N] || ''
                        },
                        oldHeldIdImg: {
                            imgUrl: y || '',
                            url: I[y] || ''
                        },
                        newName: E,
                        newCardNo: b,
                        newIdCardType: _,
                        newCardFrontImg: {
                            imgUrl: U || '',
                            url: I[U] || ''
                        },
                        newCardBackImg: {
                            imgUrl: P || '',
                            url: I[P] || ''
                        },
                        newHeldIdImg: {
                            imgUrl: k || '',
                            url: I[k] || ''
                        },
                        newIdCardIsLong: Z,
                        newIdCardEndTime: Z ? '' : B || Y,
                        protocolFrontImg: {
                            imgUrl: L || '',
                            url: I[L] || ''
                        },
                        protocolBackImg: {
                            imgUrl: q || '',
                            url: I[q] || ''
                        },
                        protocolPdf: D,
                        protocolFileType: J
                    };
                    if (d !== o.aJ.PToP) {
                        Object.assign(re, {
                            operatorMobile: O,
                            operatorEmail: F,
                            companyAddress: M,
                            companyRegisterAddress: $,
                            newMobile: R,
                            operatorIdCardEndTime: ee ? '' : S,
                            operatorIdCardIsLong: ee,
                            businessLicenceImgUrl: {
                                imgUrl: A || '',
                                url: I[A] || ''
                            },
                            newEmail: j,
                            operatorIdCardNo: x,
                            operatorIdCardFrontImgUrl: {
                                imgUrl: V || '',
                                url: I[V] || ''
                            },
                            socialCreditUnicode: H,
                            verifyCode: Q,
                            operatorIdCardBackImgUrl: {
                                imgUrl: K || '',
                                url: I[K] || ''
                            },
                            integrate: G,
                            operatorName: z,
                            companyName: X,
                            businessLicenceEndTime: ae ? '' : W,
                            businessLicenceIsLong: ae
                        });
                    }
                    that.setData(re);
                }
            }
        );
    }),
    changeValue(e) {
        var { value: t, type: o } = (0, r.g)(e);
        this.setData(a({}, o, 'string' == typeof t ? t.trim() : t));
    },
    handleImgChange(e) {
        var { url: t, type: o, filePath: i } = (0, r.g)(e);
        this.setData(
            a({}, o, {
                url: i,
                imgUrl: t
            })
        );
    },
    handleExpiredTime(e) {
        var { value: t, type: o } = (0, r.g)(e);
        this.setData(a({}, o, t));
    },
    validateOldInfo() {
        var e = new r.bN();
        var { oldName: a, oldCardNo: t, oldCardFrontImg: o, oldCardBackImg: i, oldHeldIdImg: n, oldIdCardType: s } = this;
        e.add('required', a, '请输入变更前账户姓名');
        e.add('required', t, '请输入变更前账户证件号码');
        if (s === d.INSIDE) {
            e.add('equal', t.length, 18, '变更前账户证件号码位数不对');
        }
        e.add('required', o.imgUrl, '请上传变更前账户证件照片人像面');
        e.add('required', i.imgUrl, '请上传变更前账户证件背面');
        e.add('required', n.imgUrl, '请上传变更前账户手持证件相片');
        var l = e.validate();
        return (
            !l ||
            (this.$showToast({
                title: l
            }),
            false)
        );
    },
    validateNewBaseInfo() {
        var {
            newName: e,
            newMobile: a,
            newEmail: t,
            newIdCardType: i,
            newCardNo: n,
            newIdCardIsLong: s,
            newIdCardEndTime: l,
            newCardFrontImg: m,
            newCardBackImg: c,
            newHeldIdImg: u,
            modifyType: p
        } = this;
        var g = new r.bN();
        var h = (0, r.am)();
        var I = p === o.aJ.PToP ? '新账户' : '企业法人';
        g.add('required', e, '请输入' + I + '证件姓名');
        if (p !== o.aJ.PToP) {
            g.add('required', a, '请输入企业法人手机号码');
            g.add('equal', a.length, 11, '请输入11位企业法人手机号码');
            g.add('required', t, '请输入企业法人邮箱');
        }
        g.add('required', n, '请输入' + I + '证件号码');
        if (i === d.INSIDE) {
            g.add('equal', n.length, 18, I + '证件号码位数不对');
            var f = (0, o.T)(n);
            p === o.aJ.PToP ? g.add('dateRange', f, o.W, o.c2, '不满足新账户个人实名年龄范围') : g.add('minValue', f, o.X, '不满足企业法人实名年龄范围');
        }
        s || (g.add('required', l, '请选择' + I + '证件有效期'), g.add('minValue', (0, r.gD)(l), h, '证件有效期不能小于当前时间'));
        g.add('required', m.imgUrl, '请上传' + I + '证件照片人像面');
        g.add('required', c.imgUrl, '请上传' + I + '证件背面');
        if (p === o.aJ.PToP) {
            g.add('required', u.imgUrl, '请上传新账户手持证件相片');
        }
        var T = g.validate();
        return (
            !T ||
            (this.$showToast({
                title: T
            }),
            false)
        );
    },
    validateNewBusinessInfo() {
        var { integrate: e, socialCreditUnicode: a, businessLicenceIsLong: t, businessLicenceEndTime: o, businessLicenceImgUrl: i, businessLicenceRegisterNumber: d } = this;
        var n = new r.bN();
        e ? n.add('required', a, '请输入社会统一信用代码') : n.add('required', d, '请输入营业执照注册号');
        if (!t) {
            var s = (0, r.am)();
            n.add('required', o, '请选择营业执照有效期');
            n.add('minValue', (0, r.gD)(o), s, '营业执照有效期不能小于当前时间');
        }
        n.add('required', i.imgUrl, '请上传营业执照照片');
        var l = n.validate();
        return (
            !l ||
            (this.$showToast({
                title: l
            }),
            false)
        );
    },
    validateNewEnterpriseInfo() {
        var {
            integrate: e,
            companyName: a,
            companyAddress: t,
            companyRegisterAddress: o,
            socialCreditUnicode: i,
            businessLicenceRegisterNumber: d,
            businessLicenceIsLong: n,
            businessLicenceEndTime: s,
            businessLicenceImgUrl: l,
            organisationCode: m,
            organisationIsLong: c,
            organisationEndTime: u,
            organisationQualificationImgUrl: p,
            taxpayerIdentityNumber: g,
            taxRegisterQualificationImgUrl: h,
            isNewAuth: I
        } = this;
        var f = (0, r.am)();
        var T = new r.bN();
        T.add('required', a, '请输入公司名称');
        T.add('required', t, '请输入公司经营地址');
        T.add('required', i, '请输入' + (e || I ? '社会统一信用代码' : '营业执照注册号'));
        n || (T.add('required', s, '请选择营业执照有效期'), T.add('minValue', (0, r.gD)(s), f, '营业执照有效期不能小于当前时间'));
        T.add('required', l.imgUrl, '请上传营业执照照片');
        T.add('required', o, '请输入公司注册地址');
        if (I) {
            T.add('required', d, '请输入营业执照注册号');
            e ||
                (T.add('required', m, '请输入组织机构代码'),
                c || (T.add('required', u, '请选择组织机构有效期'), T.add('minValue', (0, r.gD)(u), f, '组织机构有效期不能小于当前时间')),
                T.add('required', p.imgUrl, '请上传组织机构代码证'),
                T.add('required', g, '请输入纳税人识别码'),
                T.add('required', h.imgUrl, '请上传税务登记证照片'));
        }
        var w = T.validate();
        return (
            !w ||
            (this.$showToast({
                title: w
            }),
            false)
        );
    },
    validateNewOperatorInfo() {
        var {
            operatorName: e,
            operatorMobile: a,
            verifyCode: t,
            operatorIdCardNo: i,
            operatorIdCardIsLong: d,
            operatorIdCardEndTime: n,
            operatorIdCardFrontImgUrl: s,
            operatorIdCardBackImgUrl: l,
            isNewAuth: m,
            mobile: c
        } = this;
        var u = new r.bN();
        var p = (0, r.am)();
        u.add('required', e, '请输入新主体管理员姓名');
        u.add('required', a, '请输入新主体管理员手机号码');
        u.add('equal', a.length, 11, '请输入11位管理员手机号码');
        u.add('required', t, '请输入验证码');
        u.add('phoneVertifyCode', t, '验证码格式不正确');
        u.add('required', i, '请输入新主体管理员身份证号');
        u.add('equal', i.length, 18, '新主体管理员身份证号位数不对');
        var g = (0, o.T)(i);
        u.add('dateRange', g, o.X, o.c2, '不满足企业管理员实名年龄范围');
        d || (u.add('required', n, '请选择新主体管理员身份证有效期'), u.add('minValue', (0, r.gD)(n), p, '新主体管理员身份证有效期不能小于当前时间'));
        u.add('required', s.imgUrl, '请上传新主体管理员身份证人像面');
        u.add('required', l.imgUrl, '请上传新主体管理员身份证背面');
        if (c && m) {
            u.add('equal', c.length, 11, '请输入11位预留手机号码');
        }
        var h = u.validate();
        return (
            !h ||
            (this.$showToast({
                title: h
            }),
            false)
        );
    },
    getOriginBaseData() {
        var { oldName: e, oldCardNo: a, oldCardFrontImg: r, oldCardBackImg: t, oldHeldIdImg: o, oldIdCardType: i } = this;
        return {
            oldName: e,
            oldCardNo: a,
            oldIdCardType: i,
            oldCardFrontImg: r.imgUrl,
            oldCardBackImg: t.imgUrl,
            oldHeldIdImg: o.imgUrl
        };
    },
    getNewBaseData() {
        var {
            newName: e,
            newMobile: a,
            newEmail: r,
            newIdCardType: t,
            newCardNo: i,
            newIdCardIsLong: d,
            newIdCardEndTime: s,
            newCardFrontImg: l,
            newCardBackImg: m,
            newHeldIdImg: c,
            modifyType: u
        } = this;
        var p = {
            newName: e,
            newCardNo: i,
            newIdCardType: t,
            newCardFrontImg: l.imgUrl,
            newCardBackImg: m.imgUrl
        };
        u === o.aJ.PToP
            ? Object.assign(p, {
                  newCardEndTime: d ? n : s,
                  newHeldIdImg: c.imgUrl
              })
            : Object.assign(p, {
                  newMobile: a,
                  newEmail: r,
                  newIdCardEndTime: d ? n : s
              });
        return p;
    },
    getNewBusinessData() {
        var { integrate: a, socialCreditUnicode: r, businessLicenceIsLong: t, businessLicenceEndTime: o, businessLicenceImgUrl: i, businessLicenceRegisterNumber: d } = this;
        return e(
            {
                integrate: a,
                businessLicenceImgUrl: i.imgUrl,
                businessLicenceEndTime: t ? n : o
            },
            a
                ? {
                      socialCreditUnicode: r
                  }
                : {
                      businessLicenceRegisterNumber: d
                  }
        );
    },
    getNewEnterpriseData() {
        var {
            integrate: e,
            companyName: a,
            companyAddress: r,
            companyRegisterAddress: t,
            socialCreditUnicode: o,
            businessLicenceRegisterNumber: i,
            businessLicenceIsLong: d,
            businessLicenceEndTime: s,
            businessLicenceImgUrl: l,
            organisationCode: m,
            organisationIsLong: c,
            organisationEndTime: u,
            organisationQualificationImgUrl: p,
            taxpayerIdentityNumber: g,
            taxRegisterQualificationImgUrl: h,
            isNewAuth: I
        } = this;
        var f = {
            companyAddress: r,
            companyRegisterAddress: t,
            businessLicenceImgUrl: l.imgUrl,
            socialCreditUnicode: o,
            integrate: e,
            companyName: a,
            businessLicenceEndTime: d ? n : s
        };
        if (I) {
            Object.assign(f, {
                organisationEndTime: c ? n : u,
                businessLicenceRegisterNumber: i,
                organisationCode: m,
                organisationQualificationImgUrl: p.imgUrl,
                taxpayerIdentityNumber: g,
                taxRegisterQualificationImgUrl: h.imgUrl
            });
        }
        return f;
    },
    getNewOperatorData() {
        var {
            operatorName: e,
            operatorEmail: a,
            operatorMobile: r,
            verifyCode: t,
            operatorIdCardNo: o,
            operatorIdCardIsLong: i,
            operatorIdCardEndTime: s,
            operatorIdCardFrontImgUrl: l,
            operatorIdCardBackImgUrl: m
        } = this;
        return {
            operatorName: e,
            operatorMobile: r,
            operatorEmail: a,
            operatorIdCardEndTime: i ? n : s,
            operatorIdCardNo: o,
            operatorIdCardFrontImgUrl: l.imgUrl,
            verifyCode: t,
            operatorIdCardBackImgUrl: m.imgUrl,
            operatorIdCardType: d.INSIDE
        };
    },
    handleFirst() {
        if (this.validateOldInfo()) {
            this.setData({
                step: 2
            });
        }
    },
    handleBackStep() {
        var { step: e } = this;
        this.setData({
            step: e > 1 ? e - 1 : 1
        });
    },
    handleModifySubmit() {
        var { modifyType: a, newCardNo: r } = this;
        if (a === o.aJ.PToP) {
            if (!this.validateNewBaseInfo()) {
                return;
            }
            var t = (0, o.T)(r);
            if (t >= o.W && t < o.X && !this.hasShowRiskModal) {
                this.hasShowRiskModal = true;
                return void this.$showModal(
                    e(
                        e({}, o.Y),
                        {},
                        {
                            showCancel: false,
                            confirmText: '知道了'
                        }
                    )
                );
            }
        } else if (a === o.aJ.PToNewB || a === o.aJ.BToB) {
            if (!this.validateNewBusinessInfo()) {
                return;
            }
            if (!this.validateNewOperatorInfo()) {
                return;
            }
        } else if (a === o.aJ.PToE || a === o.aJ.EToE || a === o.aJ.BToE) {
            if (!this.validateNewBaseInfo()) {
                return;
            }
            if (!this.validateNewEnterpriseInfo()) {
                return;
            }
            if (!this.validateNewOperatorInfo()) {
                return;
            }
        }
        this.submitPersonOrEnterprise(true);
    },
    submitPToOldBModify() {
        if (this.validateNewBusinessInfo() && this.validateNewOperatorInfo()) {
            var { shouldLiveness: e } = this;
            if (e) {
                this.submitPersonOrEnterprise(true);
            }
            this.submitOmsModify();
        }
    },
    submitPersonOrEnterprise: (0, r._)(function (a) {
        if (void 0 === a) {
            a = false;
        }
        var that = this;
        var { newIdCardType: i, protocolFrontImg: n, protocolBackImg: s, protocolFileType: l, protocolPdf: c, verifyToken: u, modifyType: p } = that;
        var g = {
            isCommitToAudit: !a,
            verifyToken: a ? '' : u
        };
        var h = e(e({}, that.getNewBusinessData()), that.getNewOperatorData());
        var I = e(e(e({}, that.getNewBaseData()), that.getNewEnterpriseData()), that.getNewOperatorData());
        var f = true;
        var T = '';
        p === o.aJ.PToP
            ? (Object.assign(g, e({}, that.getNewBaseData())), (f = i === d.INSIDE), (T = '/api/ktt_gateway/earth/cmall/oms/create_person_to_person'))
            : p === o.aJ.PToNewB
            ? (Object.assign(g, h), (T = '/api/ktt_gateway/earth/cmall/oms/create_person_to_individual_diff'))
            : p === o.aJ.PToOldB
            ? (Object.assign(g, h), (T = '/api/ktt_gateway/earth/cmall/oms/create_person_to_individual_same'))
            : p === o.aJ.BToB
            ? (Object.assign(g, h), (T = '/api/ktt_gateway/earth/cmall/oms/create_individua_to_individual'))
            : p === o.aJ.PToE
            ? (Object.assign(g, I), (T = '/api/ktt_gateway/earth/cmall/oms/create_person_to_enterprise'))
            : p === o.aJ.BToE
            ? (Object.assign(g, I), (T = '/api/ktt_gateway/earth/cmall/oms/create_individual_to_enterprise'))
            : p === o.aJ.EToE && (Object.assign(g, I), (T = '/api/ktt_gateway/earth/cmall/oms/create_enterprise_to_enterprise'));
        if (p !== o.aJ.PToOldB) {
            Object.assign(
                g,
                e(
                    {
                        protocolFileType: l
                    },
                    that.getOriginBaseData()
                )
            );
            l === m.IMG
                ? Object.assign(
                      g,
                      e(
                          {
                              protocolFrontImg: n.imgUrl
                          },
                          s.imgUrl
                              ? {
                                    protocolBackImg: s.imgUrl
                                }
                              : {}
                      )
                  )
                : Object.assign(g, {
                      protocolPdf: c
                  });
        }
        return (0, r.f)(
            that
                .$baseRequest({
                    url: T,
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    data: g
                })
                .catch(() => {
                    that.setData({
                        shouldLiveness: f
                    });
                }),
            function (e) {
                return (0, r.D)(function () {
                    if (null == e ? void 0 : e.success) {
                        return (0, r.D)(function () {
                            if (!a) {
                                return (0, r.f)(
                                    (0, r.aj)({
                                        title: '提交成功'
                                    }),
                                    function () {
                                        (0, r.dz)({
                                            url: r.L.authRealNameResult
                                        });
                                    }
                                );
                            }
                            that.setData({
                                step: 3,
                                shouldLiveness: f
                            });
                        });
                    }
                });
            }
        );
    }),
    submitOmsModify: (0, r._)(function () {
        var that = this;
        var { protocolFrontImg: a, protocolFileType: t, protocolPdf: i, newIdCardType: n, shouldLiveness: s, modifyType: l } = that;
        if (l !== o.aJ.PToOldB) {
            var c = new r.bN();
            t === m.IMG ? c.add('required', a.imgUrl, '请上传协议正面图片') : c.add('required', i, '请上传协议PDF文件');
            var u = c.validate();
            if (u) {
                return void that.$showToast({
                    title: u
                });
            }
        }
        if ((n !== d.OUTSIDE || l !== o.aJ.PToP) && s) {
            that.$showLoading();
            return (0, r.f)(that.getLivenessToken().catch(r.e), function (a) {
                a = a || '';
                that.$hideLoading();
                if (a) {
                    that.$addNextShowCallback(
                        (0, r._)(function () {
                            var t = l === o.aJ.PToP ? '新主体' : '新主体管理员';
                            return (0, r.f)(
                                that
                                    .$baseRequest({
                                        url: '/api/ktt_gateway/earth/cmall/liveness/query_verification_result',
                                        method: 'POST',
                                        $c: true,
                                        data: {
                                            verification_token: a
                                        }
                                    })
                                    .catch(r.e),
                                function (o) {
                                    var { result: i } = o || {};
                                    return (0, r.D)(function () {
                                        if (i) {
                                            that.setData({
                                                shouldLiveness: false,
                                                verifyToken: a
                                            });
                                            return (0, r.f)(
                                                that.$showModal({
                                                    title: '已完成信息填写和' + t + '活体认证，确认无误后点击提交即可',
                                                    content: '注意：审核完成前，无法撤销申请，请谨慎提交。',
                                                    confirmText: '提交',
                                                    cancelText: '取消'
                                                }),
                                                function (a) {
                                                    if (null == a ? void 0 : a.confirm) {
                                                        that.submitPersonOrEnterprise(false);
                                                    }
                                                }
                                            );
                                        }
                                    });
                                }
                            );
                        })
                    );
                    (0, r.eC)({
                        path: r.aC.authDomain + '/living-validation/living-validation.html?token=' + a
                    });
                }
            });
        }
        that.submitPersonOrEnterprise(false);
    }),
    getLivenessToken: (0, r._)(function () {
        var a;
        var t;
        var { modifyType: i, operatorName: d, operatorIdCardNo: n, operatorIdCardFrontImgUrl: s, newName: l, newCardNo: m, newCardFrontImg: c } = this;
        t =
            i === o.aJ.PToP
                ? {
                      name: l,
                      id_card: m,
                      id_card_front_url: c.imgUrl
                  }
                : {
                      name: d,
                      id_card: n,
                      id_card_front_url: s.imgUrl
                  };
        return (0, r.f)(
            this.$baseRequest({
                url: '/api/ktt_gateway/earth/cmall/liveness/get_verify_token',
                $s: true,
                data: e(
                    {
                        biz_type: 1
                    },
                    t
                )
            }).catch(r.e),
            function (e) {
                return (null === (a = null == e ? void 0 : e.result) || void 0 === a ? void 0 : a.token) || '';
            }
        );
    }),
    handleError(e) {
        var { errorMsg: a, errorCode: r } = e;
        var t = 8000013 === r ? '不满足实名年龄范围' : a;
        this.$showToast({
            title: t || '网络异常，请稍后重试~'
        });
    },
    handleLook() {
        var { modifyType: e } = this;
        var a = e === o.aJ.EToE ? s[e][this.protocolTemplateType] : s[e];
        r.w.previewImage({
            current: a,
            urls: [a]
        });
    },
    handleDownload: (0, r._)(function () {
        var that = this;
        var { modifyType: a, newMallInfo: t } = that;
        var d = t.showName;
        var n = t.mallName;
        var s = a === o.aJ.EToE ? l[a][that.protocolTemplateType] : l[a];
        return (0, r.D)(function () {
            if (!((0, r.aK)(i.SDKVersion, '2.16.1') < 0)) {
                return (0, r.f)(
                    (0, r.eF)(s).catch(() => {
                        that.$showToast({
                            title: '下载文件失败',
                            icon: 'none'
                        });
                    }),
                    function (t) {
                        if (t && t.tempFilePath) {
                            var i = '';
                            a === o.aJ.PToP
                                ? (i = '个人转个人')
                                : a === o.aJ.PToNewB
                                ? (i = '个人转个体工商')
                                : a === o.aJ.PToE
                                ? (i = '个人转企业')
                                : a === o.aJ.BToB
                                ? (i = '个体工商转个体工商')
                                : a === o.aJ.BToE
                                ? (i = '个体工商转企业')
                                : a === o.aJ.EToE && (i = o.c3[that.protocolTemplateType]);
                            r.w
                                .shareFileMessage({
                                    filePath: t.tempFilePath,
                                    fileName: '快团团账户主体(' + d + '是' + n + ')变更申请(' + i + ').pdf'
                                })
                                .then(() => {
                                    that.$showToast({
                                        title: '分享成功',
                                        icon: 'none'
                                    });
                                })
                                .catch(() => {
                                    that.$showToast({
                                        title: '分享文件失败',
                                        icon: 'none'
                                    });
                                });
                        }
                    }
                );
            }
            (0, r.P)({
                data: s
            }).catch(r.e);
        });
    }),
    handleSubmitNewAuth: (0, r.bM)(
        (0, r._)(function () {
            var e;
            var that = this;
            var { kttIsAgree: t, authType: i } = that;
            if (i === o.I.BUSINESS) {
                if (!that.validateNewBusinessInfo()) {
                    return;
                }
                if (!that.validateNewOperatorInfo()) {
                    return;
                }
                e = '/api/ktt_gateway/earth/cmall/individual_business_settle/check';
            } else {
                if (!that.validateNewBaseInfo()) {
                    return;
                }
                if (!that.validateNewEnterpriseInfo()) {
                    return;
                }
                if (!that.validateNewOperatorInfo()) {
                    return;
                }
                e = '/api/ktt_gateway/earth/cmall/enterprise_settle/check';
            }
            return (0, r.f)(
                !t && that.checkProtocol(),
                function (o) {
                    if (t || o) {
                        that.signProtocol();
                        return (0, r.a8)(
                            that
                                .$baseRequest({
                                    url: e,
                                    convertToCamel: true,
                                    convertRequestToSnake: true,
                                    noErrorToast: true,
                                    data: that.getNewAuthParams()
                                })
                                .then(() => {
                                    that.doFaceNumber();
                                    that.setData({
                                        step: 3,
                                        noShowFaceBtn: true
                                    });
                                })
                                .catch((e) => {
                                    that.handleError(e);
                                })
                        );
                    }
                },
                !!t
            );
        })
    ),
    getNewAuthParams() {
        var { authType: a, mobile: r } = this;
        return a === o.I.BUSINESS
            ? e(e({}, this.getNewBusinessData()), this.getNewOperatorData())
            : e(
                  e(e(e({}, this.getNewBaseData()), this.getNewEnterpriseData()), this.getNewOperatorData()),
                  {},
                  {
                      reservedMobile: r
                  }
              );
    },
    detectFace: (0, r._)(function (e) {
        var that = this;
        var { operatorName: t, operatorIdCardNo: i, authType: d } = that;
        that.setData({
            faceErrorMsg: ''
        });
        that.$showLoading({
            title: '人脸识别中'
        });
        that.doFaceNumber();
        return (0, r.f)((0, o.$)(e).catch(r.e), function (e) {
            if (e && true === e.success) {
                return (0, r.f)(that.pollingFaceResult().catch(r.e), function (e) {
                    if (!e) {
                        var { faceErrorMsg: n } = that;
                        that.$hideLoading();
                        return void (
                            n &&
                            that.$showToast({
                                title: n
                            })
                        );
                    }
                    return (0, r.f)(
                        (0, o.a0)({
                            name: t,
                            id_card: i
                        }).catch((e) => {
                            var { errorMsg: r } = e;
                            that.$hideLoading();
                            that.$showToast({
                                title: r || '认证失败，请重试~'
                            });
                        }),
                        function (e) {
                            var { result: t } = e || {};
                            if (t) {
                                var i =
                                    d === o.I.BUSINESS ? '/api/ktt_gateway/earth/cmall/individual_business_settle/submit' : '/api/ktt_gateway/earth/cmall/enterprise_settle/submit';
                                return (0, r.f)(
                                    that
                                        .$baseRequest({
                                            url: i,
                                            convertToCamel: true,
                                            convertRequestToSnake: true,
                                            noErrorToast: true,
                                            data: that.getNewAuthParams()
                                        })
                                        .catch((e) => {
                                            that.handleError(e);
                                        }),
                                    function (e) {
                                        that.$hideLoading();
                                        return (0, r.D)(function () {
                                            if (e && e.success) {
                                                return (0, r.f)(
                                                    (0, r.aj)({
                                                        title: '提交成功',
                                                        icon: 'none'
                                                    }),
                                                    function () {
                                                        (0, r.dz)({
                                                            url: r.L.authRealNameResult,
                                                            params: {
                                                                is_create_new: 1,
                                                                is_from_auth_select: that.$query.is_from_auth_select
                                                            }
                                                        });
                                                    }
                                                );
                                            }
                                        });
                                    }
                                );
                            }
                            that.$hideLoading();
                        }
                    );
                });
            }
            that.$hideLoading();
        });
    }),
    openContact() {
        (0, r.es)();
    },
    sendPhoneCode() {
        this._sendPhoneCode(this.operatorMobile);
    },
    choosePdfFile: (0, r._)(function () {
        var that = this;
        return (0, r.f)(
            r.w
                .chooseMessageFile({
                    count: 1,
                    type: 'file',
                    extension: ['pdf']
                })
                .catch((a) => {
                    that.$error({
                        e: a,
                        msg: 'chooseMessageFile fail'
                    });
                }),
            function (e) {
                if (e) {
                    return e.tempFiles[0] || {};
                }
            }
        );
    }),
    uploadPdfProtocol: (0, r._)(function () {
        var that = this;
        return (0, r.f)(that.choosePdfFile().catch(r.e), function (a) {
            var { path: t } = a || {};
            if (t) {
                return (0, r.f)((0, r.bP)('pdd_ims', t).catch(r.e), function (a) {
                    var { url: r = '' } = a || {};
                    that.setData({
                        protocolPdf: r
                    });
                });
            }
        });
    }),
    handleIntrType() {
        this.$showModal({
            id: 'wx_confirm_intr_modal',
            showCancel: false,
            confirmText: '确认'
        });
    },
    handleBusinessIntr() {
        this.$showModal({
            title: '什么是三证合一',
            content: '若您的营业执照右上角或左上角写的是18位的统一社会信用代码，则是三证合一；若您的营业执照上右上角写的是15位的注册号，则不是三证合一',
            confirmText: '知道了',
            showCancel: false
        });
    }
});
</script>
<style>
.csg {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    padding-bottom: 40rpx;
    position: relative;
    width: 100%;
}
.csg .csh {
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    height: 36rpx;
    line-height: 36rpx;
    position: absolute;
    right: 44rpx;
    top: 24rpx;
}
.csg .csi {
    height: 324rpx;
    width: 702rpx;
}
.csg .csj {
    font-size: 28rpx;
    height: 80rpx;
    line-height: 40rpx;
    margin: 40rpx auto;
    text-align: center;
    width: 558rpx;
}
.csg .csk {
    display: flex;
    justify-content: center;
    margin-bottom: 40rpx;
}
.csg .csl {
    border: 1px solid #9c9c9c;
    border-radius: 4px;
    color: #151516;
    font-size: 72rpx;
    height: 100rpx;
    line-height: 100rpx;
    margin: 0 8rpx;
    text-align: center;
    width: 80rpx;
}
.csg button {
    width: 650rpx;
}
.csm {
    margin: 0 auto;
    text-align: center;
    width: 558rpx;
}
.csn {
    color: #58595b;
    font-size: 32rpx;
    line-height: 36rpx;
    margin-bottom: 16rpx;
    margin-top: 40rpx;
}
.cso {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
}
.csp {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 24rpx;
    width: 100%;
}
.csq {
    margin: 10rpx;
    width: 316rpx;
}
.csp .csr {
    height: 168rpx;
    width: 316rpx;
}
.csp .css {
    color: #58595b;
    font-size: 28rpx;
    text-align: center;
}
.cst .csg {
    background-color: #f0f0f0 !important;
    height: 324rpx;
    margin-bottom: 40rpx;
    padding-bottom: 0;
}
.csu {
    margin-top: 48rpx;
    width: 650rpx !important;
}
.cyd {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 32rpx;
}
.cr9,
.cyd {
    width: 100%;
}
.cr9 {
    background: #fff;
    display: flex;
    padding: 32rpx 24rpx;
}
.cr9 .cr_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9566.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin: 0 10rpx;
    width: 24rpx;
}
.cr9 .cr- {
    align-items: center;
    display: flex;
    flex-direction: column;
    width: 204rpx;
}
.cr9 .cr- .csa {
    background: #d6d6d6;
    border-radius: 50%;
    color: #fff;
    font-size: 32rpx;
    font-weight: 700;
    height: 48rpx;
    line-height: 48rpx;
    text-align: center;
    width: 48rpx;
}
.cr9 .cr- .csb {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 20rpx;
}
.cr9 .cr-.csc .csa {
    background: var(--theme-color-green, #07c160);
}
.cr9 .cr-.csc .csb {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.cxq {
    padding-bottom: 24rpx;
}
.cxq .crt {
    align-items: center;
    background: #fff;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    padding-left: 32rpx;
}
.cxq .crv {
    background: #fff;
    margin-top: 24rpx;
}
.cxq .crv.c9q {
    margin-top: 0;
}
.cxq .crv .dp {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 0;
}
.cxq .crv .dp .crw {
    border-top: none;
    height: auto;
}
.cxq .crv .crw {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
}
.cxq .crv .crw.b5g {
    justify-content: flex-end;
    margin-top: 24rpx;
}
.cxq .crv .crw.crx {
    align-items: flex-start;
    height: auto;
    min-height: 96rpx;
    padding-top: 16rpx;
}
.cxq .crv .crw.crx .ash,
.cxq .crv .crw.crx .cry {
    height: 62rpx;
    line-height: 62rpx;
}
.cxq .crv .crw.crx .crz {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    padding-bottom: 32rpx;
    text-align: right;
}
.cxq .crv .crw .cry {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
}
.cxq .crv .crw .cry.cr0 {
    flex-grow: 1;
}
.cxq .crv .crw .b0w {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ec71.png.slim.png');
    height: 36rpx;
    width: 36rpx;
}
.cxq .crv .crw .b0w,
.cxq .crv .crw .d {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    margin-left: 8rpx;
}
.cxq .crv .crw .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    height: 48rpx;
    width: 24rpx;
}
.cxq .crv .crw .crj {
    display: flex;
    font-size: 30rpx;
    justify-content: flex-end;
    width: 380rpx;
}
.cxq .crv .crw .cr1,
.cxq .crv .crw .cr1 .cr2 {
    align-items: center;
    display: flex;
}
.cxq .crv .crw .cr1 .cr2:first-child {
    margin-right: 60rpx;
}
.cxq .crv .crw .cr1 .cr2 .cr3 {
    color: #151516;
    font-size: 30rpx;
    margin-left: 16rpx;
}
.cxq .crv .crw .ash {
    color: #151516;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
    overflow: hidden;
    text-align: right;
    white-space: nowrap;
    width: 440rpx;
}
.cxq .crv .crw .c {
    color: #9c9c9c;
}
.cxq .crv .crw .cym {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 96rpx;
    line-height: 96rpx;
    margin-left: 12rpx;
    text-align: right;
}
.cxq .crv.c9s {
    padding: 32rpx;
}
.cxq .crv.c9s .c9t {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.cxq .crv.c9s .c9u {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 32rpx;
}
.cxq .crv.c9s .c9u .c9v {
    color: #ff6722;
}
.cxq .crv.c9s .c9w {
    align-items: center;
    display: flex;
    margin-top: 24rpx;
    padding: 0 28rpx;
}
.cxq .crv.c9s .c9x {
    align-items: center;
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    margin-right: 24rpx;
    padding: 0 12rpx;
}
.cxq .crv.c9s .c9y {
    margin-top: 24rpx;
    padding-left: 28rpx;
}
.cxq .crv.c9s .c9y,
.cxq .crv.c9s .c9z {
    align-items: center;
    display: flex;
    margin-right: 44rpx;
}
.cxq .crv.c9s .c90 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 30rpx;
    margin-left: 12rpx;
}
.cxq .crv.c9s .c91 {
    align-items: center;
    border: 2rpx dashed rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    height: 196rpx;
    justify-content: center;
    margin-top: 24rpx;
    width: 332rpx;
}
.cxq .crv.c9s .c91 image {
    height: 58rpx;
    width: 58rpx;
}
.cxq .crv.c9s .c91 .c92 {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 14rpx;
}
.cxq .crv.c9s .c93 {
    justify-content: space-between;
    margin-top: 24rpx;
}
.cxq .c94,
.cxq .crv.c9s .c93 {
    align-items: center;
    display: flex;
}
.cxq .c94 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 32rpx;
    padding-left: 30rpx;
}
.cxq .c94 image {
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.cxq .azh {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 36rpx 32rpx;
}
.cxq .azh .cr4 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-bottom: 24rpx;
}
.cxq .azh .e9 {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.c95 {
    background: #84e0af !important;
}
.cr5 {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    text-align: left;
}
.cr5 .cr6 {
    margin-top: 24rpx;
}
</style>
