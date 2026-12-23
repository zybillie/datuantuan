<template>
    <view>
        <p slow @close="close" :show="show" title="配送服务">
            <v class="dns" slot="body">
                <v
                    @tap.native="toggleSelect($event, { expressType: item.expressType })"
                    class="y_"
                    :data-express-type="item.expressType"
                    v-for="(item, index) in expressList"
                    :key="index"
                >
                    <v class="amm">{{ EXPRESS_NAME[item.expressType] }}</v>

                    <v class="vr" v-if="item.expressType === expressType"></v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import t from '../../e/b4/a/a';
import a from '../../e/bv/e';
var e = require('../../c');
var s = require('./e9.js');
(0, e.p)({
    p: {
        show: [2, false],
        expressList: [4, []],
        expressType: [1, 0]
    },
    d: {
        EXPRESS_NAME: s.E
    },
    lifetimes: {},
    m: {
        close() {
            this.t('close');
        },
        toggleSelect(s) {
            var { expressType: r } = (0, e.g)(s);
            if (r !== this.expressType) {
                this.t('change', {
                    expressType: r
                });
            }
        }
    }
});
</script>
<style>
.dns {
    background-color: #fff;
    min-height: calc(40vh - 108rpx);
    position: relative;
    width: 100%;
}
.dns .y_ {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 38rpx 0 32rpx;
    width: 100%;
}
.dns .y_ .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
</style>
