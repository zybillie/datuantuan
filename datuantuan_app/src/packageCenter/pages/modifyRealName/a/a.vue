<template>
    <view>
        <v class="crw">
            <v class="cry">证件姓名</v>
            <f3
                focus
                @blur="changeValue"
                @input="changeValue"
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
                    @blur="changeValue"
                    @input="changeValue"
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
                    @blur="changeValue"
                    @input="changeValue"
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
                <v @tap.native="changeValue" class="cr2" data-type="newIdCardType" :data-value="CARD_TYPE.INSIDE">
                    <m :select="CARD_TYPE.INSIDE === newIdCardType"></m>
                    <v class="cr3">境内</v>
                </v>
                <v @tap.native="changeValue" class="cr2" data-type="newIdCardType" :data-value="CARD_TYPE.OUTSIDE">
                    <m :select="CARD_TYPE.OUTSIDE === newIdCardType"></m>
                    <v class="cr3">境外</v>
                </v>
            </v>
        </v>
        <v class="crw">
            <v class="cry">证件号码</v>
            <f3
                focus
                @blur="changeValue"
                @input="changeValue"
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
                    <v data-value @tap.native="changeValue" class="cr2" data-type="newIdCardIsLong">
                        <m :select="newIdCardIsLong"></m>
                        <v class="cr3">长期</v>
                    </v>
                    <v @tap.native="changeValue" class="cr2" data-type="newIdCardIsLong" :data-value="false">
                        <m :select="!newIdCardIsLong"></m>
                        <v class="cr3">非长期</v>
                    </v>
                </v>
            </v>
            <v class="crw b5g" v-if="!newIdCardIsLong">
                <v class="crj">
                    <cb @change="handleExpiredTime" data-type="newIdCardEndTime" :value="newIdCardEndTime">
                        <v class="cus" :style="'color: ' + (newIdCardEndTime ? '#58595B' : '#9c9c9c')">{{ newIdCardEndTime ? newIdCardEndTime : '请选择证件有效期' }}</v>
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
                    @onImgChange="handleImgChange"
                    :bucketTag="bucketTag"
                    :data="newCardFrontImg"
                    data-type="newCardFrontImg"
                    :itemHeight="200"
                    :itemWidth="330"
                ></cr>
                <cr
                    noProcessUrl
                    addTitle="证件背面"
                    @onImgChange="handleImgChange"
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
                @onImgChange="handleImgChange"
                :bucketTag="bucketTag"
                :data="newHeldIdImg"
                data-type="newHeldIdImg"
                :itemHeight="200"
                :itemWidth="330"
            ></cr>
        </v>
    </view>
</template>

<style></style>
