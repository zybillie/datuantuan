<template>
    <view>
        <p slow @close="hidePanel" :show="show">
            <v class="ibf" slot="body">
                <v class="m6">
                    <v class="awl">{{ '个人主页' }}</v>
                    <v @tap.native.stop.prevent="hidePanel" class="bq"></v>
                </v>
                <v class="br4">
                    <v
                        @tap.native="handleStandardBlur($event, { path: 'value', value: item.value })"
                        class="item"
                        data-path="value"
                        :data-value="item.value"
                        v-for="(item, index) in options"
                        :key="index"
                    >
                        <v class="d5p">
                            <m class="r8" :select="value === item.value"></m>
                        </v>

                        <v class="cml">
                            <v class="lj">
                                <picker @change="handleChangeRange" :data-index="index" :range="item.range" :rangeKey="item.rangeKey" :value="item.rangeValue" v-if="item.range">
                                    <v class="bzn">
                                        {{ item.range[item.rangeValue][item.rangeKey] }}
                                        <v class="d"></v>
                                    </v>
                                </picker>
                                {{ item.label }}
                            </v>
                            <v class="dl">{{ item.desc }}</v>
                        </v>
                    </v>
                </v>
                <v class="rv">
                    <v class="pg">
                        <v @tap.native="handleConfirm" class="btn lm">确定</v>
                    </v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../../e/b7/c';
import m from '../../../../../e/b4/c/a';
import __wtu_imp_t from '../../../../../e/b4/a/a';
import __wtu_imp_a from '../../../../../e/bv/e';
var e = require('../../../../../@babel/runtime/a');
var a = require('../../../../../c');
require('../../../../../n/bh/a');
(0, a.p)({
    b: [a.s],
    p: {
        show: [
            2,
            false,
            function (e) {
                if (!e) {
                    this.resetData();
                }
            }
        ],
        type: [
            1,
            null,
            function () {
                this.resetData();
            }
        ],
        options: [4, []],
        title: [0, '']
    },
    d: {
        value: null
    },
    m: {
        handleConfirm() {
            var { value: e, options: a } = this;
            var t = a.findIndex((a) => a.value === e);
            var { range: i, rangeValue: n } = a[t];
            this.t('confirm', {
                type: e,
                index: t,
                rangeId: i && i[n].id,
                rangeValue: n
            });
            this.hidePanel();
        },
        handleChangeRange(t) {
            var { index: i, value: n } = (0, a.g)(t);
            this.s(e({}, 'options[' + i + '].rangeValue', n));
        },
        hidePanel() {
            this.t('close');
        },
        resetData() {
            var { type: e } = this;
            this.s({
                value: e
            });
        }
    }
});
</script>
<style>
.ibf {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    width: 750rpx;
}
.m6 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 108rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
}
.m6,
.m6 .awl {
    align-items: center;
    display: flex;
}
.m6 .awl {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
}
.m6 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.br4 {
    padding: 24rpx 32rpx 50rpx;
}
.br4 .item {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    margin-top: 24rpx;
    padding: 32rpx 24rpx;
}
.br4 .item:first-child {
    margin-top: 0;
}
.br4 .d5p {
    flex-shrink: 0;
    padding-right: 16rpx;
}
.br4 .cml {
    flex-grow: 1;
}
.br4 .lj {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 36rpx;
    line-height: 36rpx;
}
.br4 .lj,
.br4 .lj .bzn {
    align-items: center;
    display: flex;
}
.br4 .lj .bzn {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    font-size: 30rpx;
    font-weight: 400;
    height: 46rpx;
    margin-right: 16rpx;
    padding: 0 16rpx;
}
.br4 .lj .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 24rpx;
    margin-left: 16rpx;
    transform: rotate(90deg);
    width: 24rpx;
}
.br4 .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
}
.rv .pg {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.rv .pg .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
