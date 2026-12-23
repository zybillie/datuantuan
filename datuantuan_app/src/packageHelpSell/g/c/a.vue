<template>
    <view>
        <v class="tab-wrap">
            <v @tap.native="changeTab" :class="'a1f ' + (isGroupLhbTab ? '' : 'a0l')" :data-value="false">周期龙虎榜</v>
            <v data-value @tap.native="changeTab" :class="'a1f ' + (isGroupLhbTab ? 'a0l' : '')">团购龙虎榜</v>
        </v>
    </view>
</template>

<style></style>
