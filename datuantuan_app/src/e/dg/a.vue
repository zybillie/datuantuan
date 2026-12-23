<template>
    <view>
        <v class="wx-recycle-item">
            <slot></slot>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
(0, require('../../c').p)({
    relations: {
        '../dh/a': {
            type: 'parent'
        }
    },
    p: {
        index: [1, 0],
        itemSize: [2, false]
    }
});
</script>
<style></style>
