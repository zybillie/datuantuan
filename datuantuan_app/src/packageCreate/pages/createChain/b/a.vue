<template>
    <view>
        <p @close="cancel" :show="show">
            <v class="tb" slot="body">
                <v class="tc">
                    <v @tap.native.stop.prevent="nh($event, { index, item })" class="item" :data-index="index" :data-item="item" v-for="(item, index) in options" :key="index">
                        <v class="td" v-if="item.icon">
                            <image mode="aspectFit" :src="item.icon"></image>
                        </v>

                        <text>{{ item.text }}</text>
                    </v>
                </v>
                <v class="p5"></v>
                <v @tap.native="cancel" class="item _">取消</v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        options: [4, []],
        show: [2, false]
    },
    m: {
        nh(i) {
            var { item: t, index: c } = (0, e.g)(i);
            this.t('chooseChange', {
                item: t,
                index: c
            });
        },
        cancel() {
            this.t('cancel');
        }
    }
});
</script>
<style>
.tb {
    background-color: #fff;
    padding-bottom: calc(env(safe-area-inset-bottom));
    width: 100%;
}
.tb .tc .item:not(:last-child)::after {
    background-color: #f4f4f4;
    bottom: 1rpx;
    content: '';
    height: 1rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.tb .item {
    align-items: center;
    color: #000;
    display: flex;
    font-size: 36rpx;
    height: 102rpx;
    justify-content: center;
    line-height: 102rpx;
    position: relative;
    z-index: 1;
}
.tb .item._ {
    color: #58595b;
}
.tb .item .td {
    height: 36rpx;
    margin-right: 22rpx;
    width: 36rpx;
}
.tb .item .td image {
    display: block;
    height: 100%;
    width: 100%;
}
.tb .p5 {
    background-color: #f4f4f4;
    height: 12rpx;
    width: 100%;
}
</style>
