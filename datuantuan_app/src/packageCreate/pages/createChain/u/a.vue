<template>
    <view>
        <p show slow @close="close" title="发货时间">
            <v class="hou" slot="body">
                <v class="b91">
                    <v>请准确填写发货时间，24或48小时发货将展示在团员下单页，与实际发货时间多次差距过大将不会展示给团员。</v>
                    <image class="x2" src="https://promotion.pddpic.com/promo/ktt/wx/c44b.png.slim.png"></image>
                </v>
                <scroll-view scrollY class="hov">
                    <v @tap.native="GI($event, { id: item.id })" class="b5g" :data-id="item.id" v-for="(item, index) in rangeData" :key="index">
                        <v class="j2">{{ item.name }}</v>

                        <v class="gr">{{ item.tips || '' }}</v>

                        <v class="h7" v-if="activeId === item.id"></v>
                    </v>
                </scroll-view>
                <v class="jr">
                    <v @tap.native="handleConfirm" class="btn">确定</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var i = require('../../../$/ht');
var t = require('../../../c');
(0, e.p)({
    p: {
        deliveryTimeType: [
            1,
            0,
            function (e) {
                if (e) {
                    this.s({
                        activeId: e
                    });
                }
            }
        ]
    },
    d: {
        rangeData: t.an.filter((e) => e.id !== i.E.None),
        activeId: i.E.None
    },
    lifetimes: {
        attached() {}
    },
    m: {
        close() {
            this.t('close');
        },
        GI(i) {
            var { id: t } = (0, e.g)(i);
            this.s({
                activeId: t
            });
        },
        handleConfirm() {
            var { activeId: e } = this;
            if (e) {
                this.close();
                this.t('changeDeliveryTime', {
                    deliveryTimeType: e
                });
            } else {
                this.$showToast({
                    title: '请选择发货时间'
                });
            }
        }
    }
});
</script>
<style>
.hou {
    background: #fff;
    width: 100%;
}
.hou .b91 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 26rpx;
    line-height: 38rpx;
    padding: 32rpx;
}
.hou .b91 .x2 {
    display: block;
    height: 290rpx;
    margin-top: 24rpx;
    width: 686rpx;
}
.hou .hov {
    height: 538rpx;
    width: 100%;
}
.hou .hov .b5g {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
    position: relative;
}
.hou .hov .b5g .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.hou .hov .b5g .gr {
    color: #ff6722;
    flex-grow: 1;
    font-size: 26rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.hou .hov .b5g .h7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3519.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
.hou .hov .b5g:not(:last-child):after {
    background: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 2rpx;
    left: 32rpx;
    position: absolute;
    width: 686rpx;
}
.hou .jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
    width: 100%;
}
.hou .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 702rpx;
}
</style>
