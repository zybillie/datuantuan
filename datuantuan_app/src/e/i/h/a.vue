<template>
    <view>
        <v @transitionend.native="hide" :class="'btr ' + (firstLoaded ? 't6' : '')" :style="'top: ' + (112 - 2) + 'rpx;'"></v>
    </view>
</template>

<script>
import a from '../../bv/e';
(0, require('../../../c').p)({
    p: {
        firstLoaded: [2, false]
    },
    lifetimes: {
        detached() {
            this.t('destroy');
        }
    },
    m: {
        hide() {
            this.t('hide');
        }
    }
});
</script>
<style></style>
