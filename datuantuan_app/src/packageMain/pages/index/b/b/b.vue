<template>
    <view>
        <jr needDisappear elementName="indexFeedsLoading" v-if="!needJumpActivity">
            <v @transitionend.native="onTransitionEnd" :class="'ibm ' + (hide ? 't6' : '')" v-if="show">
                <v :class="'he ' + (isDiscoverTab ? 'ibn' : '')" :style="'height: calc(100vh - ' + navBarHeight + 'px - 44rpx)'"></v>
                <v class="cpa">
                    <g externalClass="cpb" :resizeWidth="1000" :src="imgUtil.getCDNImgURL('wx/ba44')"></g>
                </v>
            </v>
        </jr>
        <block v-else>
            <v @transitionend.native="onTransitionEnd" :class="'ibm ' + (hide ? 't6' : '')" v-if="show">
                <v :class="'he ' + (isDiscoverTab ? 'ibn' : '')" :style="'height: calc(100vh - ' + navBarHeight + 'px - 44rpx)'"></v>
                <v class="cpa">
                    <g externalClass="cpb" :resizeWidth="1000" :src="imgUtil.getCDNImgURL('wx/ba44')"></g>
                </v>
            </v>
        </block>
    </view>
</template>

<script>
import g from '../../../../../e/bz/d';
import jr from '../../../../../e/en/a';
import a from '../../../../../e/bv/e';
(0, require('../../../../../c').p)({
    p: {
        show: [2, false],
        hide: [2, false],
        navBarHeight: [1, 0],
        isDiscoverTab: [2, false],
        needJumpActivity: [2, false]
    },
    m: {
        onTransitionEnd() {
            this.t('hide');
        }
    }
});
</script>
<style></style>
