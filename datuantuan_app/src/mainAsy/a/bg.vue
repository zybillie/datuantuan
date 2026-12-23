<template>
    <view>
        <c @close="cancel" closeType="act">
            <v class="a6p">
                <v class="gl"></v>
                <v class="a6q">
                    <scroll-view scrollY class="a5l">
                        <v class="age" v-for="(item, index) in list" :key="index">
                            <j class="e_" :src="item.goodsPicUrl"></j>

                            <v class="gn">
                                <v class="j2">{{ item.activityTitle }}</v>
                                <v class="ep">￥{{ item.priceYuan }}</v>
                            </v>
                        </v>
                    </scroll-view>
                </v>
                <v @tap.native.stop.prevent="confirm" class="btn"></v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import j from '../../e/b6/b';
import __wtu_imp_a from '../../e/bv/e';
var i = require('../../c');
require('../../n/bh/a');
(0, i.p)({
    p: {
        bizToastData: [
            3,
            [],
            function (t) {
                if (t) {
                    this.s({
                        list: (t || []).map((t) => {
                            var { goodsPicList: c, activityTitle: e, goodsMaxPrice: r, goodsMinPrice: s } = t;
                            var a = i.N.price(s, 100);
                            return {
                                goodsPicUrl: (0, i.k)(c || [], '0.picUrl') || (0, i.ed)(),
                                activityTitle: e,
                                priceYuan: s === r ? a : a + '起'
                            };
                        })
                    });
                }
            }
        ]
    },
    d: {
        list: []
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        cancel() {
            this.t('close');
        },
        confirm() {
            (0, i.O)({
                url: i.L.starApplyLanding
            });
            this.cancel();
        }
    }
});
</script>
<style>
.a6p {
    background: linear-gradient(180deg, #41d68f 1%, #0dbd5f);
    border-radius: 32rpx;
    padding: 0;
    width: 580rpx;
}
.a6p .gl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a172.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 168rpx;
    width: 580rpx;
}
.a6p .a6q {
    background: linear-gradient(83deg, rgba(255, 249, 159, 0.41) 4%, rgba(255, 204, 251, 0.34) 49%, rgba(174, 255, 102, 0.37));
    border: 2rpx solid rgba(255, 233, 181, 0.7);
    border-radius: 16rpx;
    margin: 0 auto;
    padding: 16rpx;
    width: 536rpx;
}
.a6p .a5l {
    max-height: 420rpx;
}
.a6p .a5l .age {
    align-items: center;
    background: #fff;
    border-top: 2rpx solid #e8e8e8;
    display: flex;
    padding: 16rpx;
    width: 500rpx;
}
.a6p .a5l .age:first-child {
    border-radius: 8rpx 8rpx 0 0;
    border-top: none;
}
.a6p .a5l .age:last-child {
    border-radius: 0 0 8rpx 8rpx;
}
.a6p .a5l .age .e_ {
    height: 80rpx;
    width: 80rpx;
}
.a6p .a5l .age .gn {
    font-size: 24rpx;
    line-height: 36rpx;
    padding-left: 12rpx;
}
.a6p .a5l .age .gn .j2 {
    color: #000;
    font-weight: 700;
    max-width: 376rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a6p .a5l .age .gn .ep {
    color: #ff6722;
    margin-top: 8rpx;
}
.a6p .btn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/111c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 156rpx;
    width: 580rpx;
}
</style>
