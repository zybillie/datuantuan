<template>
    <view>
        <p slow @close="close" :show="show" title="已到账奖励">
            <v class="hgk" slot="body">
                <block v-if="inited">
                    <scroll-view scrollY class="by5" v-if="list.length > 0">
                        <s @loadMore="DO" :hasMore="hasMore" noMoreBgColor="#fff" :rootMargin="200">
                            <v class="ack" v-for="(item, index) in list" :key="index">
                                <v class="d1">{{ item.month }}</v>

                                <v class="g5">
                                    提成奖励
                                    <text>+{{ item.bonusStr }}元</text>
                                </v>
                            </v>
                        </s>
                    </scroll-view>
                    <bw :hintText="'暂无已到账奖励'" type="order" v-else></bw>
                </block>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import s from '../../../../e/b4/h/b';
import __wtu_imp_t from '../../../../e/b4/a/a';
import bw from '../../../../e/b4/f/c';
import p from '../../../../e/b7/c';
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var i = require('../../../c');
var n = (i) =>
    e(
        e({}, i),
        {},
        {
            bonusStr: t.N.price(i.bonus, 100)
        }
    );
(0, t.p)({
    p: {
        show: [
            2,
            false,
            function (e) {
                if (e) {
                    this.DO();
                }
            }
        ]
    },
    d: {
        inited: false,
        list: [],
        page: 1,
        hasMore: true
    },
    fetching: false,
    m: {
        close() {
            this.t('close');
        },
        DO: (0, t._)(function () {
            var that = this;
            var { page: r, hasMore: a, list: c } = that;
            if (!that.fetching && a) {
                that.fetching = true;
                return (0, t.n)(
                    (0, t.o)(function () {
                        return (0, t.f)(
                            that.$baseRequest(
                                e(
                                    e({}, i.bo),
                                    {},
                                    {
                                        data: {
                                            page: r,
                                            size: i.bh
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                var t = (e.list || []).map(n);
                                that.s({
                                    inited: true,
                                    list: 1 === r ? t : c.concat(t),
                                    hasMore: t.length >= i.bh,
                                    page: r + 1
                                });
                            }
                        );
                    }, t.q),
                    function () {
                        that.fetching = false;
                    }
                );
            }
        })
    }
});
</script>
<style>
.hgk {
    background-color: #fff;
    min-height: 50vh;
}
.hgk .by5 {
    max-height: 70vh;
}
.hgk .ack {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 98rpx;
    justify-content: space-between;
    padding: 0 24rpx;
    width: 100%;
}
.hgk .ack text {
    color: #ff6722;
    font-weight: 700;
}
</style>
