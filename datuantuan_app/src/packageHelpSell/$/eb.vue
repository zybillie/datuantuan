<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="ase">
                <v class="asf">{{ isInvite ? '邀请专属帮卖' : '邀请TA为专属帮卖' }}</v>
                <v class="asg">
                    <input @blur="afP" @input="handleChangeValue" class="ash" placeholder="请输入专属帮卖佣金比例" placeholderClass="c" type="digit" :value="inputValue" />
                    <text>%</text>
                </v>
                <v class="asi asj">
                    专属帮卖佣金比例最多为
                    <text>10%</text>
                </v>
                <v class="asi">
                    专属帮卖团长是你的私域帮卖，TA最多成为
                    <text>2个</text>
                    供货团长的专属帮卖，成为专属帮卖后无法参与平台活动
                </v>
                <v @tap.native="handleSubmit" class="ask">去邀请</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        isInvite: [2, false]
    },
    d: {
        inputValue: ''
    },
    m: {
        close() {
            this.t('close');
        },
        handleChangeValue(a) {
            var { value: t } = (0, e.g)(a);
            this.s({
                inputValue: t
            });
        },
        afP(a) {
            var { value: t } = (0, e.g)(a);
            this.afQ(t);
        },
        afQ(e) {
            var a = parseFloat(e) || 0;
            var t = '';
            if (isNaN(e) || a < 0.1) {
                a = 0.1;
                t = '专属帮卖佣金最小为0.1';
            } else if (a > 10) {
                a = 10;
                t = '专属帮卖佣金最大为10';
            } else {
                var i = String(e || '');
                var s = i.indexOf('.');
                var l = '';
                if (s >= 0) {
                    l = i.slice(s + 1);
                }
                if (l.length > 2) {
                    t = '小数点后最多输入两位';
                }
                a = a.toFixed(2);
            }
            if (t) {
                this.$showToast({
                    title: t,
                    icon: 'none'
                });
            }
            this.s({
                inputValue: a
            });
            return t;
        },
        handleSubmit() {
            var { inputValue: e } = this;
            this.afQ(e) ||
                this.t('handleShare', {
                    rateValue: e
                });
        }
    }
});
</script>
<style>
.ase {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.ase .asf {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.ase .asg {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    justify-content: space-between;
    margin-top: 32rpx;
    padding: 0 24rpx;
    width: 500rpx;
}
.ase .asg .ash {
    height: 90rpx;
    line-height: 90rpx;
    width: 400rpx;
}
.ase .asg .c {
    color: #9c9c9c;
}
.ase .asg text {
    font-weight: 700;
}
.ase .asi {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 10rpx;
    padding-left: 22rpx;
    position: relative;
}
.ase .asi text {
    color: #ff6722;
}
.ase .asi.asj {
    margin-top: 20rpx;
}
.ase .asi::before {
    background: #9c9c9c;
    border-radius: 50%;
    content: '';
    height: 6rpx;
    left: 4rpx;
    position: absolute;
    top: 16rpx;
    width: 6rpx;
}
.ase .ask {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 500rpx;
}
</style>
