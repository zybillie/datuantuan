<template>
    <view>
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
    </view>
</template>

<style></style>
