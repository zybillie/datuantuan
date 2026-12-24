<template>
    <view>
        <v class="crw">
            <v class="cry">
                是否三证合一
                <v @tap.native="handleBusinessIntr" class="b0w"></v>
            </v>
            <v class="cr1">
                <v data-value @tap.native="changeValue" class="cr2" data-type="integrate">
                    <m :select="integrate"></m>
                    <v class="cr3">是</v>
                </v>
                <v @tap.native="changeValue" class="cr2" data-type="integrate" :data-value="false">
                    <m :select="!integrate"></m>
                    <v class="cr3">否</v>
                </v>
            </v>
        </v>
        <v class="crw" v-if="integrate">
            <v class="cry">社会统一信用代码</v>
            <f3
                focus
                @blur="changeValue"
                @input="changeValue"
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
    </view>
</template>

<style></style>
