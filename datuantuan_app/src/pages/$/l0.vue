<template>
    <view>
        <p overHeader @close="closeDialog" :show="show">
            <v class="bnd" slot="body">
                <v class="bne">
                    <v class="t">选择{{ title }}</v>
                    <v @tap.native="closeDialog" class="bq"></v>
                </v>
                <scroll-view scrollY class="bnf">
                    <v @tap.native="selectOptionItem($event, { value: item })" class="bng" :data-value="item" v-for="(item, index) in displayOptionList" :key="index">
                        <v class="dd">{{ item }}</v>

                        <v class="bnh" v-if="value === item"></v>
                    </v>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        curCustomIndex: [1, -1],
        show: [
            2,
            false,
            function (t, s) {
                if (t && !s) {
                    this.reset();
                }
            }
        ],
        optionList: [4, []],
        value: [0, ''],
        title: [0, '']
    },
    d: {
        displayOptionList: []
    },
    m: {
        reset() {
            this.s({
                displayOptionList: this.optionList || []
            });
        },
        closeDialog() {
            this.t('close');
        },
        selectOptionItem(s) {
            var { value: i } = (0, t.g)(s);
            this.t('selectOptionItem', {
                value: i,
                index: this.curCustomIndex
            });
            this.s({
                value: i
            });
            setTimeout(() => {
                this.closeDialog();
            }, 200);
        }
    }
});
</script>
<style>
button,
button::after {
    border: none;
    border-radius: 0;
}
.bnd {
    background-color: #fff;
}
.bnd .bne {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 108rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.bnd .bne .t {
    color: #151516;
    font-size: 36rpx;
}
.bnd .bne .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/88a5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 29rpx 29rpx;
    box-sizing: initial;
    height: 29rpx;
    padding: 15rpx;
    transform: translate(15rpx, 0);
    width: 29rpx;
}
.bnd .bnf {
    max-height: 50vh;
    min-height: 40vh;
}
.bnd .bnf .bng {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 32rpx;
}
.bnd .bnf .bng .dd {
    color: rgba(0, 0, 0, 0.8);
    font-size: 30rpx;
}
.bnd .bnf .bng .bnh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
@media only screen and (min-device-height: 812px) {
    .bnd {
        padding-bottom: 92rpx;
    }
}
</style>
