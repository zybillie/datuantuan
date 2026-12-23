<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="a-g">
                <v class="t">
                    <text>
                        是否{{ subActivityType === 9 && toC ? '撤排' : '取消' }}
                        <text class="dj">{{ selectedCancelNumber }}</text>
                        件商品
                    </text>
                </v>
                <v class="a_-" v-if="subActivityType === 9 && toC">商品撤排后不可恢复，请谨慎操作</v>
                <v class="a_-" v-else>商品取消后将归还库存，无法核销</v>
                <scroll-view scrollY class="a-h">
                    <v class="a-i" v-for="(item, index) in selectedCancelSubOrder" :key="index">
                        <v class="a-j">
                            {{ item.goodsName }}
                            <text v-if="item.goodsSpecification">({{ item.goodsSpecification }})</text>
                        </v>

                        <v class="aqr">
                            <text>{{ subActivityType === 9 && toC ? '撤排' : '取消' }}{{ item.operateCancelNumber }}件</text>
                        </v>
                    </v>
                </scroll-view>
                <v class="s-">
                    <button @tap="close" class="_">取消</button>
                    <button @tap="submit" class="aa">确定</button>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    p: {
        selectedCancelSubOrder: [4, []],
        subActivityType: [1, 0],
        toC: [2, false]
    },
    componentId: e.al.cancelConfirmDialog,
    d: {
        selectedCancelNumber: 0
    },
    lifetimes: {
        attached() {
            this.u5();
        }
    },
    m: {
        u5() {
            var { selectedCancelSubOrder: e = [] } = this;
            var t = 0;
            e.forEach((e) => {
                t += e.operateCancelNumber || 0;
            });
            this.s({
                selectedCancelNumber: t
            });
        },
        close() {
            this.t('close');
        },
        submit() {
            this.t('submit');
        }
    }
});
</script>
<style>
button,
button::after {
    background-color: initial;
    border: none;
    border-radius: 0;
    margin: 0;
}
.a-g {
    background-color: #fff;
    border-radius: 16rpx;
    width: 590rpx;
}
.a-g .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 1;
    padding: 48rpx 0 20rpx;
    text-align: center;
}
.a-g .t .dj {
    color: #ff6722;
}
.a-g .a_- {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    text-align: center;
}
.a-g .a-h,
.a-g .a_- {
    padding-bottom: 48rpx;
}
.a-g .a-h {
    max-height: 50vh;
    min-height: 100rpx;
}
.a-g .a-h .a-i {
    align-items: center;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.a-g .a-h .a-i:not(:last-child) {
    padding-bottom: 16rpx;
}
.a-g .a-h .a-i .a-j {
    color: #58595b;
    flex: 1;
    margin-right: 52rpx;
    word-break: break-all;
}
.a-g .a-h .a-i .aqr {
    color: #151516;
    flex: none;
}
.a-g .s- {
    align-items: center;
    border-radius: 0 0 16rpx 16rpx;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 34rpx;
    overflow: hidden;
    width: 100%;
}
.a-g .s- ._ {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    flex: 1;
    width: 50%;
}
.a-g .s- .aa {
    color: var(--theme-color-green, #07c160);
    flex: 1;
    font-weight: 500;
    width: 50%;
}
</style>
