<template>
    <view>
        <v class="ed-">
            <block v-for="(item, index) in list" :key="index">
                <v class="_w" v-if="index >= 1"></v>

                <v :class="'csa ' + (index <= current ? 'lz' : '')">
                    <m select height="32" width="32" v-if="index < current"></m>
                    <v class="emv" v-else>{{ index + 1 }}</v>
                    <v class="hx">{{ item }}</v>
                </v>
            </block>
        </v>
    </view>
</template>

<script>
import m from '../../../e/b4/c/a';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {
        current: [1, 0],
        list: [4, []]
    }
});
</script>
<style>
.ed- {
    align-items: center;
    display: flex;
    justify-content: center;
}
.ed- ._w {
    background-color: rgba(0, 0, 0, 0.16);
    height: 1px;
    margin: 0 23rpx;
    width: 82rpx;
}
.ed- ._w.lz {
    background-color: var(--theme-color-green, #07c160);
}
.ed- .csa {
    align-items: center;
    color: #999;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
}
.ed- .csa.lz {
    color: #000;
    font-weight: 700;
}
.ed- .csa.lz .emv {
    background-color: rgba(7, 193, 96, 0.2);
    color: var(--theme-color-green, #07c160);
}
.ed- .csa .emv {
    align-items: center;
    background-color: #999;
    border-radius: 50%;
    color: #fff;
    display: flex;
    font-size: 20rpx;
    height: 32rpx;
    justify-content: center;
    width: 32rpx;
}
.ed- .csa .hx {
    margin-left: 12rpx;
}
</style>
