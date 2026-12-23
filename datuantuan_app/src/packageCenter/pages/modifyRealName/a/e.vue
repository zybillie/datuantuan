<template>
    <view>
        <v class="crw crx">
            <v class="cry">姓名</v>
            <v class="auth-item-right">
                <f3
                    focus
                    @blur="changeValue"
                    @input="changeValue"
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
                <v @tap.native="changeValue" class="cr2" data-type="oldIdCardType" :data-value="CARD_TYPE.INSIDE">
                    <m :select="CARD_TYPE.INSIDE === oldIdCardType"></m>
                    <v class="cr3">境内</v>
                </v>
                <v @tap.native="changeValue" class="cr2" data-type="oldIdCardType" :data-value="CARD_TYPE.OUTSIDE">
                    <m :select="CARD_TYPE.OUTSIDE === oldIdCardType"></m>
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
                    @onImgChange="handleImgChange"
                    :bucketTag="oldBucketTag"
                    :data="oldCardFrontImg"
                    data-type="oldCardFrontImg"
                    :itemHeight="200"
                    :itemWidth="330"
                ></cr>
                <cr
                    noProcessUrl
                    addTitle="证件背面"
                    @onImgChange="handleImgChange"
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
                @onImgChange="handleImgChange"
                :bucketTag="oldBucketTag"
                :data="oldHeldIdImg"
                data-type="oldHeldIdImg"
                :itemHeight="200"
                :itemWidth="330"
            ></cr>
        </v>
    </view>
</template>

<style></style>
