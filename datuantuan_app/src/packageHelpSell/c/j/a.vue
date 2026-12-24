<template>
    <view>
        <v class="emh">
            <j externalClass="eia" mode="aspectFill" :src="item.avatar"></j>
            <v class="boe">{{ item.nickName }}</v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {
        item: [3, {}]
    }
});
</script>
<style>
.emh {
    align-items: center;
    display: flex;
    flex-direction: column;
    width: 100%;
}
.emh .boe {
    color: #58595b;
    font-size: 24rpx;
    line-height: 34rpx;
    margin-top: 4rpx;
    max-width: 100%;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eia,
.emh .boe {
    overflow: hidden;
}
.eia {
    border-radius: 8rpx;
    height: 92rpx;
    width: 92rpx;
}
</style>
