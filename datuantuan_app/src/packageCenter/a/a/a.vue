<template>
    <view>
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
    </view>
</template>

<style></style>
