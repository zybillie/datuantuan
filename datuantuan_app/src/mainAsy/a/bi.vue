<template>
    <view>
        <c @close="close" :showClose="false">
            <v class="a6r">
                <v class="a6s">
                    <v class="a6u">
                        <text v-if="isCreate || isRestart">当前有红包补贴可使用</text>
                        <text v-else>恭喜获得红包补贴</text>
                    </v>
                    <v class="g5">
                        <text class="ka">{{ subsidyInfo.remainBudgetAmountDesc }}</text>
                        <text class="azy">元</text>
                    </v>
                    <v class="hi">开团即可使用，系统帮你默认设置</v>
                    <v @tap.native="close" class="a6t"></v>
                </v>
                <v class="a6v">
                    <v class="vy">
                        <v class="lj">单个红包金额：</v>
                        <v class="dd">{{ subsidyInfo.packetAmountDesc }}元</v>
                    </v>
                    <v class="vy">
                        <v class="lj">红包个数：</v>
                        <v class="dd">{{ subsidyInfo.packetNum }}个</v>
                    </v>
                    <v class="vy">
                        <v class="lj">预计花费：</v>
                        <v class="dd">
                            {{ subsidyInfo.spendAmountDesc }}元
                            <text>(余额{{ subsidyInfo.remainBudgetAmountDesc }}元)</text>
                        </v>
                    </v>
                </v>
                <v class="a6w">
                    <v @tap.native="t1" class="a6x jq">
                        <text v-if="isCreate">使用红包，发布团购</text>
                        <text v-else-if="isRestart">使用红包，开启团购</text>
                        <text v-else>使用红包去开团</text>
                    </v>
                    <v @tap.native="t2" class="a6x a6y">
                        <text v-if="isCreate">暂时不用红包，发布团购</text>
                        <text v-else-if="isRestart">暂时不用红包，开启团购</text>
                        <text v-else>暂时不用红包，去开团</text>
                    </v>
                </v>
            </v>
            <v class="abi">红包设置可在[团购设置]-[快团团红包]内修改</v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    d: {},
    p: {
        isCreate: [2, false],
        isRestart: [2, false],
        subsidyInfo: [3, {}]
    },
    m: {
        close() {
            this.t('close');
        },
        t1() {
            var { isRestart: t } = this;
            if (t) {
                this.t('create');
            } else {
                this.t('create', {
                    redpacket: true
                });
            }
        },
        t2() {
            var { isCreate: t, isRestart: e } = this;
            if (t || e) {
                this.t('close');
            } else {
                this.t('create', {
                    redpacket: false
                });
            }
        }
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    }
});
</script>
<style>
.a6r {
    align-items: flex-start;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    width: 590rpx;
}
.a6r .a6s {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/988b.png.slim.png');
    background-size: contain;
    height: 360rpx;
    position: relative;
    width: 590rpx;
}
.a6r .a6s .a6t {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1959.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.a6r .a6s .a6u {
    color: #ff4f3b;
    font-size: 36rpx;
    font-weight: 500;
    line-height: 36rpx;
    padding-top: 48rpx;
    text-align: center;
}
.a6r .a6s .g5 {
    align-items: flex-end;
    display: flex;
    height: 72rpx;
    justify-content: center;
    margin-top: 12rpx;
}
.a6r .a6s .g5 text {
    color: #ff4f3b;
    font-weight: 600;
}
.a6r .a6s .g5 .ka {
    font-size: 72rpx;
    height: 72rpx;
    line-height: 72rpx;
}
.a6r .a6s .g5 .azy {
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
    margin-bottom: 6rpx;
}
.a6r .a6s .hi {
    color: #bf7948;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
    text-align: center;
}
.a6r .a6v {
    padding-left: 44rpx;
}
.a6r .a6v .vy {
    align-items: center;
    display: flex;
    margin-bottom: 20rpx;
}
.a6r .a6v .vy .dd,
.a6r .a6v .vy .lj {
    color: #bf7948;
    font-size: 28rpx;
    line-height: 28rpx;
}
.a6r .a6v .vy .dd text {
    color: #bf7948;
    margin-left: 4rpx;
}
.a6r .a6w {
    flex-direction: column;
    margin-top: 40rpx;
    width: 100%;
}
.a6r .a6w,
.a6r .a6x {
    align-items: center;
    display: flex;
    justify-content: center;
}
.a6r .a6x {
    border-radius: 8rpx;
    height: 90rpx;
    width: 500rpx;
}
.a6r .a6x.jq {
    background: #ff6722;
    color: #fff;
    font-size: 34rpx;
}
.a6r .a6x.a6y {
    background-color: #fff;
    color: #bf7948;
    font-size: 28rpx;
    line-height: 28rpx;
}
.abi {
    color: #dbcfcd;
    font-size: 28rpx;
    margin-top: 32rpx;
    text-align: center;
}
</style>
