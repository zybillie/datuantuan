<template>
    <view>
        <e useNew @onImpr="tt" v-if="topingList && topingList.length > 0">
            <v class="baf" v-if="currentPageSn === 95906">常看团长</v>
            <v :class="'external-class ' + (currentPageSn === 95906 ? 'bx1' : '')">
                <scroll-view enableFlex scrollWithAnimation scrollX :scrollLeft="scrollLeft">
                    <v class="bxg">
                        <v
                            @tap.native="clickOftenItem($event, { index, userNo: item.userNo, tagId: 'often-toping-' + index })"
                            class="bxh"
                            :data-index="index"
                            :data-user-no="item.userNo"
                            :id="'often-toping-' + index"
                            v-for="(item, index) in topingList"
                            :key="index"
                        >
                            <v class="bxi" v-if="oftenBuyOwnerUserNo === item.userNo">
                                <a src="wx/59f9" vClass="d"></a>
                            </v>

                            <j externalClass="bxj" :src="item.avatar"></j>

                            <v class="bxy" v-if="item.hasOrder">跟团过</v>

                            <text :class="'bxk ' + (oftenBuyOwnerUserNo === item.userNo ? 'lz' : '')">{{ item.nickName }}</text>
                        </v>
                        <v @tap.native="vL" class="bxh" v-if="topingList.length >= 5">
                            <j externalClass="bxj" src="https://promotion.pddpic.com/promo/ktt/wx/1558.png.slim.png"></j>
                            <v class="bxz">
                                <text class="bx0">全部团长</text>
                                <a src="wx/08ab" vClass="d"></a>
                            </v>
                        </v>
                        <v class="bxh bx2"></v>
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
var e = require('../../../c');
var t = '';
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        pageElSn: [0, ''],
        pageSectionSn: [0, ''],
        oftenBuyOwnerUserNo: [0, '']
    },
    d: {
        topingList: [],
        scrollLeft: 0,
        currentPageSn: 0
    },
    lifetimes: {
        attached() {
            this.s({
                currentPageSn: (0, e.k)(this.$currentPage, 'pageProperties.page_sn') || 0
            });
            this.vB();
        }
    },
    m: {
        vB: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/activity/query_often_buy_owner_list',
                        $c: true,
                        $e: true
                    })
                    .catch(e.e),
                function (a) {
                    var n = (0, e.k)(a, 'result.list') || [];
                    var { pageSectionSn: i } = that;
                    that.s({
                        topingList: n.length > 1 ? n : []
                    });
                    if (n && n.length > 0) {
                        that.vC(i);
                    }
                }
            );
        }),
        clickOftenItem(a) {
            var { userNo: n } = (0, e.g)(a);
            var { pageElSn: i, oftenBuyOwnerUserNo: s, currentPageSn: r } = this;
            var c = n;
            n === s ? (c = '') : t !== c && this.changeTab(a);
            if (c) {
                t = c;
            }
            this.$click({
                page_el_sn: i
            });
            95906 === r
                ? (0, e.O)({
                      url: e.L.captain,
                      params: {
                          user_no: n
                      }
                  })
                : this.t('clickOftenItem', {
                      userNo: c
                  });
        },
        tt() {
            var { pageSectionSn: e } = this;
            this.vC(e);
        },
        vC(e) {
            var { topingList: t = [] } = this;
            var a = {
                num: t.length
            };
            this.$impr({
                page_el_sn: e,
                extParams: a
            });
        },
        changeTab(t) {
            var {
                dataset: { index: a },
                offsetLeft: n
            } = t.currentTarget;
            var { windowWidth: i } = uni.getSystemInfoSync();
            var s = uni.createSelectorQuery().in(this);
            s.select('#often-toping-' + a).boundingClientRect();
            s.exec((t) => {
                if (t[0]) {
                    var { width: a } = t[0];
                    var s = n + a / 2 - i / 2 + (0, e.I)(20);
                    this.s({
                        scrollLeft: s
                    });
                }
            });
        },
        vL() {
            var { currentPageSn: t } = this;
            95906 === t
                ? this.$click({
                      page_el_sn: 9747344
                  })
                : this.$click({
                      page_el_sn: 9747331
                  });
            (0, e.O)({
                url: e.L.myJoinGroup
            });
        }
    }
});
</script>
<style>
.bxg {
    padding-bottom: 24rpx;
    padding-left: 24rpx;
    padding-top: 28rpx;
}
.bxg,
.bxh {
    align-items: center;
    display: flex;
}
.bxh {
    flex-direction: column;
    margin-right: 16rpx;
    position: relative;
}
.bxh .bxy {
    background: #ff6722;
    border-radius: 0 0 8rpx 8rpx;
    color: #fff;
    font-size: 16rpx;
    font-weight: 500;
    height: 20rpx;
    line-height: 20rpx;
    opacity: 0.8;
    text-align: center;
    top: 72rpx;
    transform: translate(-50%, -20rpx);
    width: 72rpx;
}
.bxh .bxi,
.bxh .bxy {
    left: 50%;
    position: absolute;
}
.bxh .bxi {
    background: rgba(7, 193, 96, 0.08);
    border: 2rpx solid #07c160;
    border-radius: 8rpx;
    height: 88rpx;
    top: -8rpx;
    transform: translateX(-50%);
    width: 88rpx;
    z-index: 2;
}
.bxh .bxi .d {
    height: 32rpx;
    position: absolute;
    right: -2rpx;
    top: -2rpx;
    width: 32rpx;
}
.bxh .bxj {
    border-radius: 7.2rpx;
    height: 72rpx !important;
    width: 72rpx !important;
}
.bxh .bxz {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 10rpx;
    width: 130rpx;
}
.bxh .bxz .bx0 {
    color: #07c160;
    font-size: 22rpx;
}
.bxh .bxz .d {
    height: 26rpx;
    width: 14rpx;
}
.bxh .bxk {
    color: #58595b;
    font-size: 22rpx;
    margin-top: 10rpx;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 130rpx;
}
.bxh .bxk.lz {
    color: #07c160;
}
.baf {
    color: #151516;
    font-size: 28rpx;
    font-weight: 500;
    margin-bottom: 20rpx;
    padding-left: 32rpx;
}
.bx1 .bxg {
    padding-bottom: 16rpx !important;
    padding-left: 0;
    padding-top: 0;
}
.bx1 .bxg .bxh {
    margin-right: 12rpx;
}
.bx1 .bxg .bxh:first-of-type {
    margin-left: 32rpx;
}
.bx1 .bxg .bxh .bxk {
    width: 122rpx;
}
.bx1 .bxg .bx2 {
    height: 72rpx;
    width: 16rpx;
}
</style>
