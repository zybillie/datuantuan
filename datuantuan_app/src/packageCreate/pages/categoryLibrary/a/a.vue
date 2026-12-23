<template>
    <view>
        <v class="b5j" v-if="formatRecommend.length">
            <v class="e1b">你可能想添加：</v>
            <v class="ci_">
                <v @tap.native="Gv($event, { value: item })" class="yb" :data-value="item" v-for="(item, index) in formatRecommend" :key="index">{{ item }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var r = require('../../../../c');
(0, r.p)({
    p: {
        recommend: [4, []],
        categories: [4, []]
    },
    d: {
        formatRecommend: []
    },
    observers: {
        'categories, recommend': function (e, r) {
            var m = e.reduce((e, r) => ((e[r.value] = true), e), {});
            var o = r.filter((e) => !m[e]);
            this.s({
                formatRecommend: o
            });
        }
    },
    m: {
        Gv(m) {
            this.t(
                'onRecommendChoose',
                e(
                    e({}, (0, r.g)(m)),
                    {},
                    {
                        isEnd: this.formatRecommend.length <= 1
                    }
                )
            );
        }
    }
});
</script>
<style>
.b5j {
    padding: 32rpx;
}
.b5j .e1b {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
}
.b5j .ci_ {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
}
.b5j .yb {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    line-height: 60rpx;
    margin: 24rpx 24rpx 0 0;
    padding: 0 24rpx;
}
</style>
