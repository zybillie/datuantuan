<template>
    <view>
        <v @tap.native="setValue($event, { value: style })" class="fl1" :data-value="style" v-for="(style, index) in wheelStyleList" :key="index">
            <m :select="wheelStyle === style"></m>

            <a :src="WHEEL_STYLE_MAP[style].logo" vClass="hpt"></a>

            <v class="dd">
                <v class="j2">{{ WHEEL_STYLE_MAP[style].name }}</v>
                <v class="lq">{{ WHEEL_STYLE_MAP[style].tip }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import m from '../../../../e/b4/c/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var l = require('../../../$/fr');
var t = require('../../../$/fu');
(0, e.p)({
    p: {
        wheelStyle: [1, l.W.wheel],
        wheelStyleList: [4, []]
    },
    d: {
        WHEEL_STYLE_MAP: t.W
    },
    m: {
        setValue(l) {
            var { value: t } = (0, e.g)(l);
            if (t !== this.wheelStyle) {
                this.t('wheelStyleChange', {
                    value: t
                });
            }
        }
    }
});
</script>
<style>
.fl1 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.fl1:first-child {
    border-top: none;
}
.fl1 .hpt {
    height: 76rpx;
    margin: 0 16rpx 0 32rpx;
    width: 76rpx;
}
.fl1 .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 38rpx;
}
.fl1 .lq {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 4rpx;
}
</style>
