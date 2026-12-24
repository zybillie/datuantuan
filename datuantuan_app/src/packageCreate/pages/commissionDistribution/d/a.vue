<template>
    <view>
        <v class="h6">
            <v class="hn8">{{ '个人主页' }}</v>
            <v class="hn_">*交易服务费由你支付</v>
        </v>
        <v class="hn-">
            <v @tap.native="handleClickTap($event, { index })" class="gm" :data-index="index" v-if="!hiddenTab || tabIndex === index" v-for="(item, index) in content" :key="index">
                <v class="left" v-if="!hiddenTab">
                    <m :disabled="item.disabled" :select="tabIndex === index"></m>
                </v>

                <v class="right">
                    <v class="c_a">
                        {{ item.title }}
                        <v @tap.native.stop.prevent="agP($event, { index })" class="cjb" :data-index="index" v-if="item.description"></v>
                    </v>
                    <v class="a-m">{{ item.desc }}</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import m from '../../../../e/b4/c/a';
import a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
(0, e.p)({
    p: {
        title: [0, ''],
        content: [4, []],
        tabIndex: [1, 0],
        hiddenTab: [2, true]
    },
    m: {
        handleClickTap(t) {
            var { index: i } = (0, e.g)(t);
            var { content: a } = this;
            var { disableMsg: n } = a[i];
            if (n) {
                return this.$showToast({
                    title: n
                });
            }
            a[i].disabled ||
                this.t('handleClick', {
                    index: i
                });
        },
        agP(i) {
            var { index: a } = (0, e.g)(i);
            var { content: n } = this;
            var { description: d } = n[a];
            this.$showModal(
                t(
                    t({}, d),
                    {},
                    {
                        isInPage: true
                    }
                )
            );
        }
    }
});
</script>
<style>
.h6 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 104rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.h6 .hn8 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
}
.h6 .hn_ {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 28rpx;
}
.hn- {
    padding: 32rpx;
}
.hn- .gm {
    display: flex;
    margin-top: 32rpx;
}
.hn- .gm:first-child {
    margin-top: 0;
}
.hn- .gm .left {
    flex-shrink: 0;
    margin-right: 12rpx;
}
.hn- .gm .right {
    flex-grow: 1;
}
.hn- .gm .right .c_a {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 30rpx;
    margin-top: 4rpx;
}
.hn- .gm .right .cjb {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7c86.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 4rpx;
    width: 28rpx;
}
.hn- .gm .right .a-m {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 40rpx;
    margin-top: 16rpx;
}
</style>
