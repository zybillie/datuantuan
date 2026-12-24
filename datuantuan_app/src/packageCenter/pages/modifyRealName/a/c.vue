<template>
    <view>
        <v class="crw">
            <v class="cry">
                主体类型
                <v @tap.native="handleIntrType" class="b0w"></v>
            </v>
            <v class="cr1">
                <v data-value @tap.native="changeValue" class="cr2" data-type="integrate">
                    <m :select="integrate"></m>
                    <v class="cr3">工商企业</v>
                </v>
                <v @tap.native="changeValue" class="cr2" data-type="integrate" :data-value="false">
                    <m :select="!integrate"></m>
                    <v class="cr3">其他组织</v>
                </v>
            </v>
        </v>
        <v class="crw">
            <v class="cry">{{ integrate ? '公司名称' : '组织名称' }}</v>
            <f3
                focus
                @blur="changeValue"
                @input="changeValue"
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
                @blur="changeValue"
                @input="changeValue"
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
                @blur="changeValue"
                @input="changeValue"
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
                @blur="changeValue"
                @input="changeValue"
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
                @blur="changeValue"
                @input="changeValue"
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
                    <v data-value @tap.native="changeValue" class="cr2" data-type="businessLicenceIsLong">
                        <m :select="businessLicenceIsLong"></m>
                        <v class="cr3">长期</v>
                    </v>
                    <v @tap.native="changeValue" class="cr2" data-type="businessLicenceIsLong" :data-value="false">
                        <m :select="!businessLicenceIsLong"></m>
                        <v class="cr3">非长期</v>
                    </v>
                </v>
            </v>
            <v class="crw b5g" v-if="!businessLicenceIsLong">
                <v class="crj">
                    <cb @change="handleExpiredTime" data-type="businessLicenceEndTime" :value="businessLicenceEndTime">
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
                    @onImgChange="handleImgChange"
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
                    @blur="changeValue"
                    @input="changeValue"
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
                        <v data-value @tap.native="changeValue" class="cr2" data-type="organisationIsLong">
                            <m :select="organisationIsLong"></m>
                            <v class="cr3">长期</v>
                        </v>
                        <v @tap.native="changeValue" class="cr2" data-type="organisationIsLong" :data-value="false">
                            <m :select="!organisationIsLong"></m>
                            <v class="cr3">非长期</v>
                        </v>
                    </v>
                </v>
                <v class="crw b5g" v-if="!organisationIsLong">
                    <v class="crj">
                        <cb @change="handleExpiredTime" data-type="organisationEndTime" :value="organisationEndTime">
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
                        @onImgChange="handleImgChange"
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
                    @blur="changeValue"
                    @input="changeValue"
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
                        @onImgChange="handleImgChange"
                        :bucketTag="bucketTag"
                        :data="taxRegisterQualificationImgUrl"
                        data-type="taxRegisterQualificationImgUrl"
                        :itemHeight="200"
                        :itemWidth="330"
                    ></cr>
                </v>
            </v>
        </block>
    </view>
</template>

<style></style>
