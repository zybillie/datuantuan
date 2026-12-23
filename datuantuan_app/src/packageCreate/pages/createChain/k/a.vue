<template>
    <view>
        <p show slow @close="close" title="使用优惠券">
            <v class="dns" slot="body">
                <v @tap.native="handleChange($event, { value: item.value })" class="arl" :data-value="item.value" v-for="(item, index) in OPTIONS" :key="index">
                    <v class="select-left">
                        <v class="j2">{{ item.name }}</v>
                        <v class="dl" v-if="item.desc">{{ item.desc }}</v>
                    </v>

                    <m :select="isForbid === item.value"></m>
                </v>
                <v class="jr">
                    <v @tap.native="confirm" class="btn">确定</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import m from '../../../../e/b4/c/a';
import t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var i = require('../../../../c');
require('../../../../n/bh/a');
(0, i.p)({
    p: {
        forbidDiscount: [
            2,
            false,
            function (i) {
                this.s({
                    isForbid: i
                });
            }
        ]
    },
    d: {
        OPTIONS: [
            {
                name: '允许',
                value: false
            },
            {
                name: '不允许',
                value: true,
                desc: '该团商品不可以使用所有优惠券'
            }
        ],
        isForbid: false
    },
    lifetimes: {
        attached() {}
    },
    m: {
        handleChange(s) {
            var { value: e } = (0, i.g)(s);
            this.s({
                isForbid: e
            });
        },
        close() {
            this.t('close');
        },
        confirm() {
            var { isForbid: i } = this;
            this.t('confirm', {
                isForbid: i
            });
        }
    }
});
</script>
<style>
.dns {
    background: #fff;
}
.dns .arl {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 40rpx 32rpx;
    width: 100%;
}
.dns .arl .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.dns .arl .dl {
    color: rgba(0, 0, 0, 0.3);
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 16rpx;
}
.dns .jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 32rpx;
    padding: 24rpx;
    width: 100%;
}
.dns .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
</style>
