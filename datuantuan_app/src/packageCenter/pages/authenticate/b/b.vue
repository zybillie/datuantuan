<template>
    <view>
        <v class="cye" v-if="step === 0">
            <v class="cyj">
                <v class="cyk">
                    <text class="lj">真实姓名</text>
                    <input
                        @blur="onNameChange"
                        @input="onNameChange"
                        class="cyl"
                        data-field="name"
                        :disabled="nameIsFromWx ? true : false"
                        placeholder="请输入您的真实姓名"
                        placeholderClass="c"
                        :value="idCardInfo.name"
                    />
                </v>
                <v class="cyk" v-if="!idCardInfo.operatorMobile">
                    <text class="lj">手机号</text>
                    <input
                        @blur="onMobileChange"
                        @input="onMobileChange"
                        class="cyl"
                        data-field="number"
                        placeholder="请输入您的手机号"
                        placeholderClass="c"
                        type="digit"
                        :value="idCardInfo.operatorMobile || mobilePhone"
                    />
                </v>
                <v class="cyk" v-if="!idCardInfo.operatorMobile">
                    <text class="lj">验证码</text>
                    <input
                        @blur="onVerfyChange"
                        @input="onVerfyChange"
                        class="cyl numer-phone"
                        data-field="number"
                        placeholder="请输入短信验证码"
                        placeholderClass="c"
                        style="width: 300rpx"
                        type="digit"
                        :value="verfyCode"
                    />
                    <v @tap.native="sendPhoneCode" class="cym" v-if="!countDownTime">获取验证码</v>
                    <v class="cym" v-else>{{ countDownTime + '秒' }}</v>
                </v>
                <v class="cyk">
                    <text class="lj">身份证号</text>
                    <input
                        @blur="onIdNumberChange"
                        @input="onIdNumberChange"
                        class="cyl"
                        data-field="number"
                        maxlength="18"
                        placeholder="请输入身份证号码，用于身份核验"
                        placeholderClass="c"
                        style="width: 528rpx"
                        type="idcard"
                        :value="idCardInfo.number"
                    />
                </v>
                <v class="dp">
                    <v class="crw">
                        <v class="cry">身份证有效期至</v>
                        <v class="cr1">
                            <v @tap.native="changeIdCardValue" class="cr2" data-type="idCardIsLong" :data-value="1">
                                <m :select="idCardIsLong"></m>
                                <v class="cr3">长期</v>
                            </v>
                            <v @tap.native="changeIdCardValue" class="cr2" data-type="idCardIsLong" :data-value="0">
                                <m :select="!idCardIsLong"></m>
                                <v class="cr3">非长期</v>
                            </v>
                        </v>
                    </v>
                    <v class="crw b5g" v-if="!idCardIsLong">
                        <v class="crj">
                            <cb @change="handleExpiredTime" data-type="idCardEndTime" :value="idCardEndTime">
                                <v class="cus" :style="'color: ' + (idCardEndTime ? '#58595B' : '#9c9c9c')">{{ idCardEndTime ? idCardEndTime : '请选择身份证有效期' }}</v>
                            </cb>
                        </v>
                        <v class="cyw"></v>
                    </v>
                </v>
                <v class="azh">
                    <v class="cr4">上传身份证照片</v>
                    <v class="e9">
                        <cr
                            noProcessUrl
                            addTitle="身份证人像面"
                            @onImgChange="handleImgChange"
                            bucketTag="pdd_ims"
                            :data="idCardFrontUrl"
                            data-type="idCardFrontUrl"
                            :itemHeight="200"
                            :itemWidth="330"
                        ></cr>
                        <cr
                            noProcessUrl
                            addTitle="身份证背面"
                            @onImgChange="handleImgChange"
                            bucketTag="pdd_ims"
                            :data="idCardBackUrl"
                            data-type="idCardBackUrl"
                            :itemHeight="200"
                            :itemWidth="330"
                        ></cr>
                    </v>
                </v>
            </v>
            <v @tap.native="fT" class="ac3">
                <v class="cyx">不需要办理市场主体登记的情形</v>
                <v class="cyy" v-if="!needSelectExempt">已选择</v>
                <v class="cx0" v-else>未选择</v>
                <v class="cyz"></v>
            </v>
            <t deltaHeight="138"></t>
            <v class="cs2">
                <bn noNeedProxy @checkboxChange="checkboxChange" :checked="kttIsAgree"></bn>
                <button @tap="setTimeSubmitCardAndPhone" class="a">{{ steps[step] }}</button>
                <t></t>
            </v>
        </v>
    </view>
</template>

<style></style>
