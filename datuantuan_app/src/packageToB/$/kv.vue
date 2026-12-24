<template>
    <view>
        <k6 @close="hN" @confirm="setRemark" class="bcq" data-key="showRemarkPopup" :followerInfo="followerInfo" :initValue="followerInfo.fromRemark" v-if="showRemarkPopup"></k6>
        <p @close="cancel" maskBgColor="rgba(0,0,0,0.8)" :show="showOperationPanel">
            <v class="bcm" slot="body">
                <v
                    @tap.native.stop.prevent="hH"
                    :class="'item ' + (item.disabled ? 'b' : '')"
                    :data-index="index"
                    :data-value="item.value"
                    v-for="(item, index) in operations"
                    :key="index"
                >
                    <v>{{ item.label }}</v>
                </v>
                <v class="bcn"></v>
                <v @tap.native="hN" class="item" data-key="showOperationPanel">取消</v>
                <t></t>
            </v>
        </p>
        <c @close="hN" data-key="showConfirmDialog" :showClose="false" v-if="showConfirmDialog">
            <v class="bco">
                <v class="fo">
                    <v class="t">{{ confirmTextData.title }}</v>
                </v>
                <v class="aw2">
                    <v class="dd">{{ confirmTextData.contentText }}</v>
                </v>
                <v class="ha">
                    <v @tap.native="hN" class="a4p zx" data-key="showConfirmDialog">{{ confirmTextData.cancelText }}</v>
                    <v @tap.native="hL" class="a4p bcp">{{ confirmTextData.submitText }}</v>
                </v>
            </v>
        </c>
        <p show @close="handleShowAll" title="帮卖备注" v-if="showApplyRemarkPanel">
            <v class="bcv" slot="body">{{ applyRemark }}</v>
        </p>
    </view>
</template>

<style></style>
