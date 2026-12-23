<template>
    <view>
        <v class="bvb">
            <g externalClass="m4" :src="item.user_info.avatar"></g>
            <v class="j2">{{ util.formatName(item.user_info.nickname) }}</v>
        </v>
    </view>
</template>

<script>
import g from '../../../../../../e/bz/d';
import a from '../../../../../../e/bv/e';
(0, require('../../../../../../c').p)({
    p: {
        item: [3, {}]
    },
    d: {},
    m: {}
});
</script>
<style>
.bvb {
    border-bottom: 1rpx solid #f4f4f4;
    height: 120rpx;
    margin-left: 34rpx;
    width: 716rpx;
}
.m4 {
    border-radius: 50%;
    float: left;
    height: 72rpx;
    margin-top: 24rpx;
    vertical-align: bottom;
    width: 72rpx;
}
.j2 {
    color: #151516;
    display: inline-block;
    font-size: 30rpx;
    height: 120rpx;
    line-height: 120rpx;
    margin-left: 16rpx;
    max-width: 260rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
