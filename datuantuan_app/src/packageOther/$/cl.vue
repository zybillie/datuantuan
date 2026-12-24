<template>
    <view>
        <i overDialog @cancel="cancel" @confirm="confirm" cancelText="仍然创建" confirmText="去修改" contentClass="lt">
            <v class="dd">
                <v class="dl">
                    满减优惠比例低于
                    <text>5%</text>
                    可能会损伤客户体验，建议修改哦
                </v>
                <v @tap.native.stop.prevent="oG" class="gm">
                    <m :select="noNotice"></m>
                    <text class="v1">不再提醒</text>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../e/cl/b';
import m from '../../e/b4/c/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    d: {
        noNotice: false
    },
    m: {
        cancel() {
            this.confirm();
            this.t('cancel');
        },
        confirm() {
            this.t('confirm', {
                noNotice: this.noNotice
            });
        },
        oG() {
            this.s({
                noNotice: !this.noNotice
            });
        }
    }
});
</script>
<style>
.lt {
    padding: 48rpx 32rpx !important;
}
.dl {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    text-align: center;
}
.dl text {
    color: #ff6722;
}
.gm {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 26rpx;
}
.gm .v1 {
    color: #9c9c9c;
    font-size: 32rpx;
    line-height: 1;
    margin-left: 8rpx;
}
</style>
