<template>
    <view>
        <v @tap.native="handleSetTimelineMaterial" class="dot d0q">
            <v class="bfw d1l">
                <text id="timeline">添加团购素材</text>
            </v>
            <v class="dym">
                <v class="cyy" v-if="timelineMaterialCount">已设置{{ timelineMaterialCount }}条</v>
                <v class="dps" v-else>用于分享社群及朋友圈</v>
                <v class="d"></v>
            </v>
        </v>
    </view>
</template>

<style></style>
