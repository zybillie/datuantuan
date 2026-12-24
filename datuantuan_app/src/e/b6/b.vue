<template>
    <view>
        <v class="afm external-class">
            <v class="k3 mask-class"></v>
            <g externalClass="e_ img-class" :mode="mode" :src="src" v-if="src"></g>
            <slot></slot>
        </v>
    </view>
</template>

<script>
import g from '../bz/d';
import a from '../bv/e';
(0, require('../../c').p)({
    externalClasses: ['external-class', 'mask-class', 'img-class'],
    p: {
        src: [0, ''],
        mode: [0, 'scaleToFill']
    },
    m: {}
});
</script>
<style></style>
