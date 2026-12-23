<template>
    <view>
        <i wxModal cancelText="确认关闭" confirmText="再想想" contentClass="gvj" id="closeConfirmModal">
            <v class="t" v-if="switchKey === MATERIAL_SWITCH_KEYS.COMMENTS_MATERIAL">关闭后，你和其他团长都无法复制对方的晒单，是否确认关闭?</v>
            <block v-else>
                <v class="t">关闭后，供货团长复制的晒单不会同步到你的团购，是否确认关闭？</v>
                <v @tap.native="toggleSyncMaterialDelete" class="chj">
                    <m height="32" :select="syncMaterialDelete" width="32"></m>
                    <v class="dl">同时删除来自供货团长复制的所有晒单</v>
                </v>
            </block>
        </i>
    </view>
</template>

<style></style>
