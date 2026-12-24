<template>
    <view>
        <p slow @close="close" :show="show" title="退款设置">
            <v class="br4" slot="body">
                <v class="lq">设置后仅针对新开团购生效</v>
                <v @tap.native="handleSelect($event, { type: item.type })" class="item" :data-type="item.type" v-for="(item, index) in options" :key="index">
                    <v class="j2">{{ item.desc }}</v>

                    <v class="gu" v-if="selectedType === item.type"></v>
                </v>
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
        show: [2, false],
        options: [4, []],
        selectedType: [1, 0]
    },
    d: {},
    m: {
        handleSelect(t) {
            var { type: s } = (0, e.g)(t);
            this.t('change', {
                type: s
            });
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.br4 {
    background: #fff;
    padding-bottom: 116rpx;
    width: 100%;
}
.br4 .lq {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 24rpx;
    width: 100%;
}
.br4 .item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.br4 .item .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.br4 .item .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6afb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
</style>
