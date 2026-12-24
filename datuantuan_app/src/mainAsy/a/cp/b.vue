<template>
    <view>
        <e useNew @onImpr="tt" v-if="topingList && topingList.length > 0">
            <v class="bxf external-class">
                <text class="t">常帮卖团长</text>
                <scroll-view enableFlex scrollWithAnimation scrollX :scrollLeft="scrollLeft">
                    <v class="bxg">
                        <v
                            @tap.native="clickTopingItem($event, { index, userNo: item.userNo, tagId: 'toping-' + index })"
                            class="bxh"
                            :data-index="index"
                            :data-user-no="item.userNo"
                            :id="'toping-' + index"
                            v-for="(item, index) in topingList"
                            :key="index"
                        >
                            <v class="bxi" v-if="oftenSoldSupplyOwnerUerNo === item.userNo">
                                <a src="wx/59f9" vClass="d"></a>
                            </v>

                            <j externalClass="bxj" :src="item.avatar"></j>

                            <text :class="'bxk ' + (oftenSoldSupplyOwnerUerNo === item.userNo ? 'lz' : '')">{{ item.nickName }}</text>
                        </v>
                    </v>
                </scroll-view>
            </v>
        </e>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import __wtu_imp_e from '../../../e/b1/b';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../c');
var e = '';
(0, t.p)({
    externalClasses: ['external-class'],
    p: {
        pageElSn: [0, ''],
        tab: [0, ''],
        pageSectionSn: [0, ''],
        tableName: [
            0,
            '',
            function (t) {
                if ((this.allTopingList || []).length > 0) {
                    this.vA(t);
                }
            }
        ],
        oftenSoldSupplyOwnerUerNo: [0, '']
    },
    allTopingList: [],
    d: {
        topingList: [],
        scrollLeft: 0
    },
    lifetimes: {
        attached() {
            this.vB();
        }
    },
    m: {
        vA(t) {
            var e = this.allTopingList || [];
            var a = [...e];
            if ([5, 300].includes(Number(t))) {
                a = e.length > 1 ? e : [];
            }
            this.s({
                topingList: a
            });
        },
        vB: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/help_sell/query_help_sell_topping',
                        $c: true,
                        $e: true
                    })
                    .catch(t.e),
                function (a) {
                    var i = (0, t.k)(a, 'result.list') || [];
                    var { pageSectionSn: n, tableName: s } = that;
                    that.allTopingList = i;
                    that.vA(s);
                    var { topingList: l } = that;
                    if (l && l.length > 0) {
                        that.vC(s, n);
                    }
                }
            );
        }),
        clickTopingItem(a) {
            var { userNo: i } = (0, t.g)(a);
            var { pageElSn: n, tableName: s, tab: l, oftenSoldSupplyOwnerUerNo: r } = this;
            var o = i;
            i === r ? (o = '') : e !== o && this.changeTab(a);
            if (o) {
                e = o;
            }
            var c = {
                table_name: s
            };
            if (l) {
                c.tab = l;
            }
            this.$click({
                page_el_sn: n,
                extParams: c
            });
            this.t('clickTopingItem', {
                userNo: o
            });
        },
        tt() {
            var { tableName: t, pageSectionSn: e } = this;
            this.vC(t, e);
        },
        vC(t, e) {
            var { tab: a, topingList: i = [] } = this;
            var n = {
                table_name: t,
                num: i.length
            };
            if (a) {
                n.tab = a;
            }
            this.$impr({
                page_el_sn: e,
                extParams: n
            });
        },
        changeTab(e) {
            var {
                dataset: { index: a },
                offsetLeft: i
            } = e.currentTarget;
            var { windowWidth: n } = uni.getSystemInfoSync();
            var s = uni.createSelectorQuery().in(this);
            s.select('#toping-' + a).boundingClientRect();
            s.exec((e) => {
                if (e[0]) {
                    var { width: a } = e[0];
                    var s = i + a / 2 - n / 2 + (0, t.I)(20);
                    this.s({
                        scrollLeft: s
                    });
                }
            });
        }
    }
});
</script>
<style>
.bxf {
    background: #fff;
    border-radius: 16rpx;
    margin-left: auto;
    margin-right: auto;
    margin-top: 16rpx;
    position: relative;
    width: 702rpx;
}
.bxf .bxg {
    align-items: center;
    display: flex;
    flex-wrap: nowrap;
    padding-bottom: 24rpx;
    padding-top: 12rpx;
}
.bxf .bxg,
.bxf .t {
    padding-left: 24rpx;
}
.bxf .t {
    color: #9c9c9c;
    display: block;
    font-size: 22rpx;
    padding-top: 24rpx;
}
.bxf .bxh {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-right: 16rpx;
    position: relative;
    width: 130rpx;
}
.bxf .bxh .bxi {
    background: rgba(7, 193, 96, 0.08);
    border: 2rpx solid #07c160;
    border-radius: 8rpx;
    height: 88rpx;
    left: 50%;
    position: absolute;
    top: -8rpx;
    transform: translateX(-50%);
    width: 88rpx;
    z-index: 2;
}
.bxf .bxh .bxi .d {
    height: 32rpx;
    position: absolute;
    right: -2rpx;
    top: -2rpx;
    width: 32rpx;
}
.bxf .bxh .bxj {
    border-radius: 7.2rpx;
    height: 72rpx !important;
    width: 72rpx !important;
}
.bxf .bxh .bxk {
    color: #58595b;
    font-size: 22rpx;
    line-height: 1.5;
    margin-top: 10rpx;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 130rpx;
}
.bxf .bxh .bxk.lz {
    color: #07c160;
}
</style>
