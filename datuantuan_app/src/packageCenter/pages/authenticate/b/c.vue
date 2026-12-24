<template>
    <view>
        <v class="upload-result" v-if="step === 2">
            <v class="cyq">
                <v v-if="result === 1">
                    <a :src="IMG_SUCCESS" vClass="cyr"></a>
                    <v class="cys">实名认证成功</v>
                    <v class="cyt">您可以直接返回，继续认证前的操作</v>
                </v>
                <v v-else-if="result === 0">
                    <a :src="IMG_CHECK" vClass="cyr"></a>
                    <v class="cys">认证审核中</v>
                    <v class="cyt">审核将在2个工作日内完成，请耐心等待</v>
                </v>
                <v v-else-if="result === 2">
                    <a :src="IMG_FAIR" vClass="cyr"></a>
                    <v class="cys">认证失败</v>
                    <v class="cyt">{{ failMessage }}</v>
                </v>
            </v>
            <button @tap="back" class="a">返回</button>
        </v>
    </view>
</template>

<style></style>
