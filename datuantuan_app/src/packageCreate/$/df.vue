<template>
    <view>
        <v class="lj">
            <v class="afs">
                <v class="f9" v-for="(item, index) in contentList" :key="index">
                    {{ item }}

                    <v @tap.native.stop.prevent="remove($event, { index })" class="aft" :data-index="index"></v>
                </v>
                <v @tap.native="manage" class="f9 dr">添加标签</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    d: {},
    p: {
        contentList: [4, []],
        itemContent: [3, {}],
        type: Number
    },
    m: {
        manage() {
            this.t('manageLabel', {
                unique: this.itemContent.unique
            });
        },
        remove(t) {
            var { index: i } = (0, e.g)(t);
            this.t('removeLabel', {
                index: i,
                unique: this.itemContent.unique
            });
        }
    }
});
</script>
<style>
.lj {
    overflow: hidden;
}
.lj .afs {
    padding-top: 24rpx;
}
.lj .afs .f9 {
    background-color: rgba(7, 193, 96, 0.12);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 26rpx;
    height: 58rpx;
    line-height: 58rpx;
    margin: 0 24rpx 24rpx 0;
    padding: 0 24rpx;
    position: relative;
    text-align: center;
    width: auto;
}
.lj .afs .f9.dr {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9d45.png.slim.png');
    background-position: 22rpx;
    background-repeat: no-repeat;
    background-size: 22rpx 22rpx;
    border: 1px solid rgba(7, 193, 96, 0.5);
    padding: 0 22rpx 0 52rpx;
}
.lj .afs .f9 .aft {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/07f3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 32rpx;
    height: 64rpx;
    position: absolute;
    right: 0;
    top: 0;
    transform: translate(50%, -50%);
    width: 64rpx;
}
</style>
