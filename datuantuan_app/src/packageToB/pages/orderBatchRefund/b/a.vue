<template>
    <view>
        <p slow @close="close" :show="show" title="选择商品退款">
            <v class="h3w" slot="body">
                <eg @onSearch="handleSearch" exClsSearchClass="h3x" placeholder="搜索商品名称" placeholderStyle="color: #9C9C9C"></eg>
                <scroll-view scrollY class="scroll-container">
                    <v @tap.native="T1($event, { index })" class="abe" :data-index="index" v-for="(item, index) in goodsList" :key="index">
                        <v class="j2">
                            <text class="d0">{{ item.displayName }}</text>
                        </v>

                        <v v-if="selectGoods.skuId === item.skuId">
                            <v class="gu"></v>
                        </v>
                    </v>
                </scroll-view>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import eg from '../../../../e/b4/k/b';
import __wtu_imp_t from '../../../../e/b4/a/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var i = require('../../../../c');
var s = require('../../../c');
var a = (t) => ((t.displayName = t.goodsName + (t.goodsSpecification ? '(' + t.goodsSpecification + ')' : '')), t);
(0, i.p)({
    p: {
        activityNo: [0, ''],
        show: [2, false],
        selectGoods: [
            3,
            {
                skuId: ''
            }
        ]
    },
    cacheGoodsList: [],
    d: {
        goodsList: []
    },
    attached() {
        this.initData();
    },
    m: {
        close() {
            this.t('close');
        },
        initData: (0, i._)(function () {
            var that = this;
            var e = [
                {
                    displayName: '全部商品',
                    skuId: ''
                }
            ];
            var { activityNo: c } = that;
            return (0, i.G)(
                (0, i.o)(function () {
                    return (0, i.f)(
                        that.$baseRequest(
                            t(
                                t({}, s.c4),
                                {},
                                {
                                    data: {
                                        activityNo: c
                                    }
                                }
                            )
                        ),
                        function (t) {
                            var i = t.result.map(a);
                            that.cacheGoodsList = i;
                            that.s({
                                goodsList: e.concat(i)
                            });
                        }
                    );
                }, i.q)
            );
        }),
        T1(t) {
            var { index: s } = (0, i.g)(t);
            var { goodsList: a } = this;
            var o = a[s];
            if (o) {
                this.t('change', {
                    goods: o
                });
                this.close();
            }
        },
        handleSearch(t) {
            var { value: s } = (0, i.g)(t);
            var a = ((t, i) => (t ? i.filter((i) => i.displayName.indexOf(t) > -1) : i))(s, this.cacheGoodsList);
            this.s({
                goodsList: a
            });
        }
    }
});
</script>
<style>
.h3w {
    background: #fff;
    overflow: hidden;
    width: 100%;
}
.h3w .scroll-container {
    height: 40vh;
}
.h3w .abe {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.h3w .abe .j2 {
    color: #151516;
    display: flex;
    font-size: 32rpx;
    line-height: 42rpx;
}
.h3w .abe .j2 .d0 {
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.h3w .abe .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 32rpx;
    width: 32rpx;
}
.h3x {
    padding: 24rpx 32rpx !important;
}
</style>
