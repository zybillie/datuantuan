<template>
    <view>
        <v class="a1p tag-list-class">
            <b_ externalClass="a02" :index="index" :item="item" v-for="(item, index) in tagList" :key="index"></b_>
            <slot></slot>
        </v>
    </view>
</template>

<script>
import b_ from './my';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    externalClasses: ['tag-list-class'],
    p: {
        tagList: [4, []]
    }
});
</script>
<style>
.a1p {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    margin-bottom: -8rpx;
}
.a1p .a02 {
    margin-bottom: 8rpx;
    margin-right: 8rpx;
}
</style>
