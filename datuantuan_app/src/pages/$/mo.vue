<template>
    <view>
        <c showClose @close="closeDialog" closeType="inner">
            <v class="bk">
                <v class="br">
                    <a @tap.native.stop.prevent="qC" mode="widthFix" :src="url" :vClass="orderChance ? '' : 'bvi'"></a>
                </v>
                <v class="o">
                    <v class="bvj">{{ firstTitle }}</v>
                    <v class="bvk">{{ secondTitle }}</v>
                </v>
                <v class="b_">
                    <v @tap.native="rotate" class="ca">{{ buttonText }}</v>
                </v>
                <v @tap.native="qD" class="bvl" v-if="noChance && showMyPrizeEntry">我的奖品</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        firstTitle: [0, '很遗憾'],
        secondTitle: [0, '你和奖品擦肩而过了'],
        buttonText: [0, '再抽一次'],
        url: [0, 'https://promotion.pddpic.com/promo/ktt/wx/4c4d.png.slim.png'],
        orderChance: [1, 0],
        noChance: [
            2,
            false,
            function (t) {
                this.formatInfo(t);
            }
        ],
        showMyPrizeEntry: [2, false]
    },
    d: {
        wheelId: ''
    },
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: this.noChance ? 4123690 : 4123688,
                extParams: {
                    wheelId: this.wheelId
                }
            });
        }
    },
    m: {
        formatInfo(t) {
            t
                ? this.s({
                      firstTitle: '下单得' + this.orderChance + '次机会',
                      secondTitle: this.orderChance ? '大奖数量有限，事不宜迟哦' : '期待下次的福利吧',
                      buttonText: this.orderChance ? '立即下单' : '好的',
                      url: 'https://promotion.pddpic.com/promo/ktt/wx/960c.png.slim.png'
                  })
                : this.s({
                      firstTitle: '很遗憾',
                      secondTitle: '你和奖品擦肩而过了',
                      buttonText: '再抽一次',
                      url: 'https://promotion.pddpic.com/promo/ktt/wx/4c4d.png.slim.png'
                  });
        },
        rotate() {
            this.$click({
                page_el_sn: this.noChance ? 4123690 : 4123688,
                extParams: {
                    wheelId: this.wheelId
                }
            });
            if (this.noChance) {
                var { orderChance: t } = this;
                var e = {};
                if (t) {
                    e.orderChance = t;
                }
                this.t('close', e);
            } else {
                this.t('success');
            }
        },
        closeDialog() {
            this.noChance ? this.t('close') : this.t('success');
        },
        qC() {},
        qD() {
            this.t('myPrize', {
                fromOrderChance: true
            });
        }
    }
});
</script>
<style>
.bk {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    position: relative;
    width: 590rpx;
}
.bk .br {
    align-items: center;
    display: flex;
    justify-content: center;
}
.bk .br image {
    height: 228rpx;
    width: 294rpx;
}
.bk .br .bvi {
    height: 96rpx;
    width: 96rpx;
}
.bk .o {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin: 24rpx 0 48rpx;
}
.bk .o .bvj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    margin-bottom: 20rpx;
}
.bk .o .bvk {
    color: #58595b;
    font-size: 30rpx;
}
.bk .b_ {
    display: flex;
    justify-content: space-between;
}
.bk .b_ .ca {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.bk .bvl {
    color: #07c160;
    font-size: 30rpx;
    margin-top: 32rpx;
    text-align: center;
}
</style>
