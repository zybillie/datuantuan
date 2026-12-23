<template>
    <view>
        <swiper
            autoplay
            circular
            vertical
            class="nw"
            duration="300"
            easingFunction="easeInOutCubic"
            interval="3000"
            v-if="item.showCommentsDataStrList && item.showCommentsDataStrList.length"
        >
            <swiper-item v-for="(item, index) in item.showCommentsDataStrList" :key="index">
                <v class="nx">
                    “
                    <text>{{ item }}</text>
                    ”
                </v>
            </swiper-item>
        </swiper>
    </view>
</template>

<style></style>
