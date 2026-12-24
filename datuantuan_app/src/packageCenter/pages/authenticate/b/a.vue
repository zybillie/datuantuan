<template>
    <view>
        <v class="upload-result" v-if="step === 1 && faceResult !== ''">
            <v class="cyq">
                <v v-if="faceResult === 'faceFail'">
                    <a :src="IMG_FAIR" vClass="cyr"></a>
                    <v class="cys">人脸识别失败</v>
                    <v class="cyt">{{ faceErrorMsg }}</v>
                </v>
                <v v-if="faceResult === 'policeFail'">
                    <a :src="IMG_FAIR" vClass="cyr"></a>
                    <v class="cys">认证失败</v>
                    <v class="cyt">{{ faceErrorMsg }}</v>
                </v>
            </v>
            <button @tap="back" class="a">{{ errorBack[faceResult] || '返回' }}</button>
            <v @tap.native="backFinance" class="cyv">返回我的资产</v>
        </v>
    </view>
</template>

<style></style>
