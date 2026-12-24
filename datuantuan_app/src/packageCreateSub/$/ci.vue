<template>
    <view>
        <v class="external-class" :style="'width: ' + width + 'rpx; height:' + width + 'rpx; border-radius:' + borderRadius + 'rpx; overflow: hidden'">
            <j>
                <g lazyLoad externalStyle="width:100%;height:100%;" mode="aspectFill" :resizeWidth="(width / 2) * 3" :src="src"></g>
            </j>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import g from '../../e/bz/d';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    externalClasses: ['external-class'],
    p: {
        width: [1, 0],
        src: [0, ''],
        borderRadius: [1, 8]
    }
});
</script>
<style></style>
