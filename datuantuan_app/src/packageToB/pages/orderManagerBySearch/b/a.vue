<template>
    <view>
        <c useDefaultBg @close="handleClose" closeType="inner">
            <v class="div">
                <v class="fo">
                    <v class="t">核销所有商品</v>
                    <v class="gr">将核销当前团所有商品，请确认后操作</v>
                </v>
                <scroll-view scrollY class="acj">
                    <s @loadMore="X5" :hasMore="hasMore" :loading="isFetching" noMoreText="">
                        <v class="ack" v-for="(item, index) in goodsList" :key="index">
                            <v class="j2">{{ item.showName }}</v>

                            <v class="g5">+{{ item.goodsNumberToVerify }}件</v>
                        </v>
                    </s>
                </scroll-view>
                <v class="ha">
                    <v @tap.native="handleConfirm" :class="'lm ' + (canConfirm ? 'h6u' : '')">
                        确认核销
                        <text v-if="leftTime">({{ leftTime }})</text>
                    </v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import s from '../../../../e/b4/h/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var i = require('../../../../c');
var t = require('../../../c');
(0, i.p)({
    p: {
        activityNo: [0, '']
    },
    d: {
        leftTime: 5,
        canConfirm: false,
        isFetching: false,
        goodsList: [],
        hasMore: true
    },
    page: 1,
    lifetimes: {
        attached() {
            (0, i.aq)({
                page_el_sn: t.d8.confirmVerifyDialog,
                extParams: {
                    type_of_veryfication_popup: 1
                }
            });
            this.loadFromFirstPage();
            this.X6();
        }
    },
    m: {
        handleClose() {
            this.t('onClose');
        },
        handleConfirm: (0, i.bX)(function () {
            var { canConfirm: e } = this;
            if (e) {
                (0, i.y)({
                    page_el_sn: t.d8.confirmVerifyBtn
                });
                this.t('onConfirm');
            }
        }, 2000),
        move() {},
        loadFromFirstPage: (0, i._)(function () {
            var that = this;
            that.page = 1;
            that.s({
                hasMore: true
            });
            that.X5();
            return (0, i.f)();
        }),
        X5: (0, i._)(function () {
            var that = this;
            var { isFetching: a, hasMore: o, activityNo: r } = that;
            if (!a && o) {
                that.s({
                    isFetching: true
                });
                return (0, i.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, t.cV),
                                {},
                                {
                                    data: {
                                        activityNo: r,
                                        pageSize: t.cU,
                                        pageNumber: that.page
                                    },
                                    noErrorToast: false
                                }
                            )
                        )
                        .catch(i.e),
                    function (e) {
                        if (e && e.success) {
                            var { goodsOrderStatisticsList: i = [] } = e.result || {};
                            var a = (0, t.cW)(i).filter((e) => e.goodsNumberToVerify && e.goodsNumberToVerify > 0);
                            that.s({
                                goodsList: (1 === that.page ? [] : that.goodsList).concat(a),
                                hasMore: !!i.length,
                                isFetching: false
                            });
                            that.page++;
                        } else {
                            that.s({
                                isFetching: false
                            });
                        }
                    }
                );
            }
        }),
        X6() {
            var { canConfirm: e, leftTime: i } = this;
            e ||
                (i <= 0
                    ? this.s({
                          canConfirm: true
                      })
                    : setTimeout(() => {
                          this.s({
                              leftTime: i - 1
                          });
                          this.X6();
                      }, 1000));
        }
    }
});
</script>
<style>
.div {
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    overflow: hidden;
    width: 590rpx;
}
.div .fo {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    height: 154rpx;
    padding-top: 44rpx;
    text-align: center;
}
.div .fo .t {
    font-size: 34rpx;
    font-weight: 700;
}
.div .fo .gr {
    color: #ff6722;
    font-size: 26rpx;
    margin-top: 16rpx;
}
.div .acj {
    height: 376rpx;
    padding: 10rpx 40rpx 0;
}
.div .ha {
    background-color: #fff;
    padding: 24rpx 44rpx 24rpx 46rpx;
}
.div .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    opacity: 0.3;
    text-align: center;
}
.div .lm.h6u {
    opacity: 1;
}
.ack {
    align-items: flex-end;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    padding: 24rpx 0;
}
.ack .j2 {
    flex: 1;
    line-height: 32rpx;
    word-break: break-all;
}
.ack .g5 {
    color: #151516;
    font-weight: 700;
    white-space: nowrap;
}
::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
</style>
