<template>
    <view>
        <p slow @close="cancel" :show="show" title="跟团人显示">
            <v class="bk6" slot="body">
                <v class="bsf">
                    <v @tap.native.stop.prevent="fh($event, { index })" class="hod" :data-index="index" v-for="(item, index) in followTypeList" :key="index">
                        <v class="hoe">
                            <v :class="'atk ' + (selectedIndex === index ? 'h7' : '')"></v>
                            {{ item.value }}
                        </v>

                        <v class="hof">
                            <image class="ei-" :src="item.avatar" v-if="item.avatar"></image>
                            {{ item.desc }}
                        </v>
                    </v>
                </v>
                <v class="btn">
                    <v @tap.native="confirm" class="aa">确定</v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../c');
(0, e.p)({
    p: {
        show: [2, false],
        initIndex: [
            1,
            0,
            function () {
                this.s({
                    selectedIndex: this.initIndex
                });
            }
        ]
    },
    d: {
        followTypeList: t.bx,
        selectedIndex: 0
    },
    m: {
        fh(t) {
            var { index: i = 0 } = (0, e.g)(t);
            this.s({
                selectedIndex: i
            });
        },
        cancel() {
            var { initIndex: e } = this;
            this.t('onClose', {
                index: e
            });
            this.s({
                selectedIndex: e
            });
        },
        confirm() {
            this.t('onClose', {
                index: this.selectedIndex
            });
        }
    }
});
</script>
<style>
.bk6 {
    background: #fff;
    padding-bottom: env(safe-area-inset-bottom);
}
.bk6 .bsf {
    border-bottom: 24rpx solid #f0f0f0;
    padding: 0 32rpx 0 34rpx;
}
.bk6 .bsf .hod {
    align-items: center;
    display: flex;
    height: 102rpx;
    justify-content: space-between;
    width: 100%;
}
.bk6 .bsf .hod .hoe {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    line-height: 30rpx;
}
.bk6 .bsf .hod .hoe .atk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d38b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 36rpx 36rpx;
    display: inline-block;
    height: 36rpx;
    margin-right: 20rpx;
    width: 36rpx;
}
.bk6 .bsf .hod .hoe .h7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b744.png.slim.png');
}
.bk6 .bsf .hod .hof {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 30rpx;
}
.bk6 .bsf .hod .hof .ei- {
    height: 56rpx;
    margin-right: 16rpx;
    width: 56rpx;
}
.bk6 .btn {
    background: #fff;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.bk6 .btn .aa {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
</style>
