<template>
    <view>
        <v class="crw">
            <v class="cry">姓名</v>
            <f3
                focus
                @blur="changeValue"
                @input="changeValue"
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
                @blur="changeValue"
                @input="changeValue"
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
                @blur="changeValue"
                @input="changeValue"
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
                @blur="changeValue"
                @input="changeValue"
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
                    <v data-value @tap.native="changeValue" class="cr2" data-type="operatorIdCardIsLong">
                        <m :select="operatorIdCardIsLong"></m>
                        <v class="cr3">长期</v>
                    </v>
                    <v @tap.native="changeValue" class="cr2" data-type="operatorIdCardIsLong" :data-value="false">
                        <m :select="!operatorIdCardIsLong"></m>
                        <v class="cr3">非长期</v>
                    </v>
                </v>
            </v>
            <v class="crw b5g" v-if="!operatorIdCardIsLong">
                <v class="crj">
                    <cb @change="handleExpiredTime" data-type="operatorIdCardEndTime" :value="operatorIdCardEndTime">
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
                    @onImgChange="handleImgChange"
                    :bucketTag="bucketTag"
                    :data="operatorIdCardFrontImgUrl"
                    data-type="operatorIdCardFrontImgUrl"
                    :itemHeight="200"
                    :itemWidth="330"
                ></cr>
                <cr
                    noProcessUrl
                    addTitle="身份证背面"
                    @onImgChange="handleImgChange"
                    :bucketTag="bucketTag"
                    :data="operatorIdCardBackImgUrl"
                    data-type="operatorIdCardBackImgUrl"
                    :itemHeight="200"
                    :itemWidth="330"
                ></cr>
            </v>
        </v>
    </view>
</template>

<style></style>
