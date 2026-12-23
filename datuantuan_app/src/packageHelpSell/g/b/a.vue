<template>
    <view>
        <c @close="handleHelpSellExplationModal" closeType="inner" v-if="showHelpSellExplation">
            <v class="em0">
                <v class="t">主动申请帮卖</v>
                <v class="dd">该功能仅针对团长出，团长申请后会出现在待审核列表中，记得通过哦</v>
                <v @tap.native.stop.prevent="handleHelpSellExplationModal" class="fp">我知道了</v>
            </v>
        </c>
    </view>
</template>

<style></style>
