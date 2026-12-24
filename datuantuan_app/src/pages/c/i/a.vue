<template>
    <view>
        <v class="eh9" id="order-chain-list-self">
            <v class="fo">
                <v class="l4">跟团记录</v>
                <v class="hbv" v-if="activityType === allActivityType.DISTRIBUTION_HELPER && saleShowType">
                    <v class="df7">只看我带来的订单</v>
                    <switch @change="setShowSaleList" :checked="!showOtherSaleList" color="#07C160"></switch>
                </v>
            </v>
            <v class="first-line-observer"></v>
            <s @loadMore="loadMoreList" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="300" v-if="orderList.length">
                <v class="acj">
                    <v :class="'eh_ ' + (index === 0 && showAnimate ? 'hbw' : '')" v-for="(item, index) in orderList" :key="index">
                        <v :class="'eh- ' + (item.participateNo.length >= 5 ? 'hbx' : '')">{{ item.participateNo }}</v>

                        <v class="ct7">
                            <v class="eib">
                                <v class="ur">
                                    <j externalClass="eia" :src="item.avatar" v-if="item.avatar"></j>
                                </v>
                                <v class="eic">
                                    <v class="eid">
                                        <v class="et" v-if="isB">
                                            <text class="j2" v-if="item.userName">{{ item.userName }}</text>
                                            <v class="am0" v-if="!!item.remark">
                                                <text class="r0">(</text>
                                                <text class="am1">{{ item.remark }}</text>
                                                <text class="r0">)</text>
                                            </v>
                                        </v>
                                        <v class="amt" v-else-if="item.userName">{{ item.userName }}</v>
                                        <v class="right">
                                            <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                                            <block v-if="imgUtil.includes(allowFollowShowTypeList, followShowType)">
                                                <v :class="'__' + TAG_INFO[item]" v-for="(item, index1) in item.labelList" :key="index1"></v>
                                            </block>
                                            <v class="ehi" v-if="item.buyOrderCnt">拼团{{ item.buyOrderCnt }}次</v>
                                            <v class="eh8">{{ item.time }}</v>
                                        </v>
                                    </v>
                                    <v class="eie" v-if="item.isCancelFromB && isB">
                                        <v class="eif">
                                            <v class="d9b">已取消跟团</v>
                                        </v>
                                    </v>
                                    <block v-else>
                                        <v class="eie" v-if="item.orderGoodsSnapshotList && item.orderGoodsSnapshotList.length > 0">
                                            <block v-for="(goods, index1) in item.orderGoodsSnapshotList" :key="index1">
                                                <v class="hb0" v-if="isB && goods.isCancelFromB">
                                                    <v class="d9b">{{ goods.goodsName }}{{ goods.goodsSpecification ? '(' + goods.goodsSpecification + ')' : '' }}</v>
                                                    <v class="hb1" v-if="goods.cancelNumber">
                                                        已取消
                                                        <text v-if="!goods.isCancelFromB">{{ goods.cancelNumber }}件</text>
                                                    </v>
                                                </v>

                                                <v class="eif" v-else>
                                                    <v class="d9b">{{ goods.goodsName }}{{ goods.goodsSpecification ? '(' + goods.goodsSpecification + ')' : '' }}</v>
                                                    <v class="eig">+{{ goods.goodsNumber }}</v>
                                                    <v class="hb1" v-if="isB && goods.cancelNumber">
                                                        已取消
                                                        <text v-if="!goods.isCancelFromB">{{ goods.cancelNumber }}件</text>
                                                    </v>
                                                </v>

                                                <v class="hby" v-if="item.signUpCustomText">{{ item.signUpCustomText }}</v>
                                            </block>
                                        </v>
                                    </block>
                                </v>
                            </v>
                            <v class="hbz" v-if="item.applicationInfoList">
                                <gt showEllipsis :applicationInfoList="item.applicationInfoList"></gt>
                            </v>
                            <v class="fsl" v-if="isB && item.buyerMemo">
                                <v :class="'amy ' + (item.buyerMemoLength > UNFOLD_SIZE && !isUnfold ? 'hb2' : '')">团员备注: {{ item.buyerMemo }}</v>
                                <v @tap.native.stop.prevent="unfoldRemark" class="efp" v-if="item.buyerMemoLength > UNFOLD_SIZE && !isUnfold">
                                    <text>展开</text>
                                    <g :src="imgUtil.getCDNImgURL('wx/f325')"></g>
                                </v>
                            </v>
                            <v
                                class="hb3"
                                v-if="customPicture.showCustomPictures({ customPictureHiddenExpressMap: customPictureHiddenExpressMap, ...item, isB: isB, gray: $gray })"
                            >
                                <j
                                    @tap.native="previewPicture($event, { attachmentIndex: index, attachmentList: item.attachmentList })"
                                    :data-attachment-index="index"
                                    :data-attachment-list="item.attachmentList"
                                    externalClass="hb4"
                                    mode="aspectFill"
                                    :src="img"
                                    v-for="(img, index1) in item.attachmentList"
                                    :key="index1"
                                ></j>
                            </v>
                            <v class="hb5" v-if="item.verifyDesc">{{ item.verifyDesc }}</v>
                        </v>
                    </v>
                </v>
                <v @tap.native="handleExpend" class="dp-" v-if="!expended">
                    <v class="look-more-text">查看更多</v>
                    <v class="hy"></v>
                </v>
            </s>
            <v class="tt" v-else>
                <bw
                    bottomMarginRatio="0"
                    :hintText="emptyText"
                    topMarginRatio="0"
                    type="remove"
                    :url="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/fe88.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png'"
                ></bw>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import __wtu_imp_s from '../../../e/b4/h/b';
import bw from '../../../e/b4/f/c';
import gt from '../../../e/cy/a';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var s = require('../../$/ba');
require('../../../n/bh/a');
var r = {
    data() {
        return {};
    },
    mounted() {
        var e = (0, i.b4)().windowHeight;
        this.oclGoodsListObserver = this.createIntersectionObserver();
        this.oclGoodsListObserver
            .relativeToViewport({
                bottom: 3 * e
            })
            .observe('#order-chain-list-self', (e) => {
                this.handleOclGoodsListStart();
                this.clearOclGoodsListObserver();
            });
    },
    destroyed() {
        this.clearOclGoodsListObserver();
    },
    methods: {
        clearOclGoodsListObserver() {
            if (this.oclGoodsListObserver) {
                this.oclGoodsListObserver.disconnect();
            }
            this.oclGoodsListObserver = null;
        },
        handleOclGoodsListStart() {
            this.callTimes = 0;
            this.firstFetch();
        }
    }
};
var a = {
    url: '/api/ktt_order/business/search/group_order_list',
    $c: true,
    $s: true,
    auth: false,
    noRequestLog: true
};
var o = {
    url: '/api/ktt_order/customer/query/group_order_list',
    $c: true,
    $s: true,
    auth: false,
    noRequestLog: true
};
var n = function (e) {
    if (void 0 === e) {
        e = [];
    }
    return e.map(function (e) {
        if (void 0 === e) {
            e = {};
        }
        var r = [];
        var { expressType: a = i.bE.express, customPictureName: o = '' } = {};
        var n = '';
        if (e.customList && e.customList.length > 0) {
            e.customList
                .filter((e) => e.type === i.bF.PICTURE)
                .forEach((e) => {
                    a = e.type;
                    o = e.name;
                    if (e.attachmentList && e.attachmentList.length > 0) {
                        e.attachmentList.forEach((e) => {
                            r.push(e);
                        });
                    }
                });
            n = e.customList
                .filter((e) => e.type === i.bF.SIGN_UP_NAME || e.type === i.bF.SIGN_UP_CODE)
                .reduce((e, t) => {
                    var { name: i, value: s } = t || {};
                    e.push(i + ':' + s);
                    return e;
                }, [])
                .join(',');
        }
        for (var h = e.buyerMemo || '', c = 0, l = h.length || 0, d = 0; d < l; d++) {
            var u = h.charCodeAt(d);
            if ((c += u >= 0 && u <= 128 ? 1 : 2) > 32) {
                break;
            }
        }
        var p = '';
        if (1 === e.verificationStatus && e.verifiedAt) {
            p = i.N.formatTime(Math.floor(e.verifiedAt / 1000), 'YYYY-MM-dd hh:mm:ss') + '核销成功';
        }
        var m = e.applicationInfoList || [];
        return {
            time: (0, s.a)(e.createdAt),
            userName: e.username,
            avatar: e.avatar,
            participateNo: (e.participateNo || '') + '',
            orderGoodsSnapshotList: (e.subOrderList || []).map((e) =>
                t(
                    t({}, e),
                    {},
                    {
                        isCancelFromB: e.cancelStatus,
                        cancelNumber: e.alreadyCancelNumber
                    }
                )
            ),
            signUpCustomText: n,
            isCancelFromB: e.cancelStatus,
            remark: e.remark,
            vipTagImg: (0, i.h4)(e.vipLevel),
            attachmentList: r.slice(0, 3),
            buyerMemoLength: c,
            buyerMemo: h,
            verifyDesc: p,
            expressType: a,
            customPictureName: o,
            labelList: e.labelList || [],
            applicationInfoList: m.length ? m : '',
            buyOrderCnt: e.buyOrderCnt
        };
    });
};
(0, i.p)({
    callTimes: 0,
    b: [r],
    options: {
        styleIsolation: 'apply-shared'
    },
    p: {
        collectionActivityNo: [0, ''],
        active: [
            2,
            false,
            function (e) {
                if (e) {
                    this.firstFetch();
                }
            }
        ],
        followShowType: [1, 0],
        isB: [2, false],
        emptyText: [0, '一大波人正在赶来'],
        activityType: [1, 0],
        saleShowType: [
            1,
            0,
            function () {
                this.s({
                    showOtherSaleList: this.saleShowType
                });
            }
        ],
        expressList: [
            4,
            [],
            function (e) {
                var s = e
                    .map((e) =>
                        Array.isArray(e.customList)
                            ? t(
                                  t({}, e),
                                  {},
                                  {
                                      customList: e.customList.filter((e) => e.type === i.bF.PICTURE && e.isHidden)
                                  }
                              )
                            : null
                    )
                    .filter((e) => e && e.customList.length > 0)
                    .reduce((e, t) => ((e[t.expressType] = t.customList.reduce((e, t) => ((e[t.name] = true), e), {})), e), {});
                this.s({
                    customPictureHiddenExpressMap: s
                });
            }
        ]
    },
    d: {
        allActivityType: i.cm,
        showOtherSaleList: false,
        orderList: [],
        expended: false,
        hasMore: false,
        isLoading: false,
        clickCount: 0,
        isInScreen: false,
        allowFollowShowTypeList: [0, 2, 3],
        showAnimate: false,
        isUnfold: false,
        UNFOLD_SIZE: 32,
        customPictureHiddenExpressMap: {},
        TAG_INFO: e(e(e({}, 1, 'repeat-guest-tag'), 2, 'taste-guest-tag'), 3, 'hardcore-guest-tag')
    },
    created() {
        this.callTimes = 0;
        this.incomingList = [];
        this.listHelper = new i.ap({
            uniqueKey: 'participateNo'
        });
    },
    attached() {
        this.resetObserver();
    },
    detached() {
        if (this.observer) {
            this.observer.disconnect();
        }
    },
    ready() {
        if (this.active) {
            this.firstFetch();
        }
    },
    m: {
        firstFetch: (0, i._)(function () {
            var that = this;
            if (!that.hasFirstFetch) {
                that.hasFirstFetch = true;
                return (0, i.a8)(that.fetchFirstPage());
            }
        }),
        resetObserver() {
            this.observer = this.createIntersectionObserver();
            this.observer
                .relativeToViewport({
                    top: 70,
                    bottom: 70
                })
                .observe('.first-line-observer', (e) => {
                    var { intersectionRatio: t } = e || {};
                    0 === t
                        ? this.s({
                              isInScreen: false
                          })
                        : (this.s({
                              isInScreen: true
                          }),
                          (this.callTimes = 0),
                          this._onIncomingOrder());
                });
        },
        onIncomingOrder(e) {
            this.incomingList ? this.incomingList.push(e) : (this.incomingList = [e]);
            this.isFetching || this.loading || !this.isInScreen || this._onIncomingOrder();
        },
        _onIncomingOrder() {
            if (this.incomingList && !(this.incomingList.length <= 0) && !(this.showAnimate || this.callTimes > 20)) {
                this.callTimes = this.callTimes + 1;
                var e = this.incomingList.shift();
                var { orderList: t = [], expended: i } = this;
                if (e.participateNo) {
                    var s = t[0];
                    if (!s) {
                        this.incomingList = [];
                        return void this.refresh(i);
                    }
                    var r = +s.participateNo;
                    e.participateNo <= r
                        ? this.incomingList.length > 0 && this._onIncomingOrder()
                        : (t.unshift(n([e])[0]),
                          this.expended || t.pop(),
                          this.s(
                              {
                                  orderList: t,
                                  showAnimate: true
                              },
                              () => {
                                  setTimeout(() => {
                                      this.s({
                                          showAnimate: false
                                      });
                                      this._onIncomingOrder();
                                  }, 1200);
                              }
                          ),
                          e.participateNo !== r + 1 && this.refreshWithDebounce(i));
                }
            }
        },
        getListHelper() {
            this.listHelper ||
                (this.listHelper = new i.ap({
                    uniqueKey: 'participateNo'
                }));
            return this.listHelper;
        },
        setShowSaleList() {
            var { showOtherSaleList: e } = this;
            this.s({
                showOtherSaleList: !e
            });
            this.refresh();
        },
        refreshWithDebounce: (0, i.bV)(function (e) {
            this.refresh(e);
        }, 6000),
        refresh(e) {
            this.pageNumber = 1;
            this.getListHelper().reset();
            this.s({
                expended: !!e,
                hasMore: false,
                clickCount: 0
            });
            this.fetchFirstPage(e);
        },
        handleExpend() {
            this.loadMoreList();
        },
        resortOrderList(e, t) {
            if (void 0 === e) {
                e = [];
            }
            var { orderList: i = [] } = this;
            if (t) {
                return e;
            }
            var s = i[i.length - 1];
            if (!e.length || !s) {
                return e;
            }
            var { participateNo: r } = s;
            var a = parseInt(r, 10);
            return e.filter((e) => parseInt(e.participateNo, 10) < a);
        },
        fetchFirstPage: (0, i._)(function (e) {
            var that = this;
            return (0, i.o)(
                function () {
                    if (!that.isFetching) {
                        that.isFetching = true;
                        var { collectionActivityNo: r, showOtherSaleList: h, isB: c } = that;
                        var l = that.getListHelper();
                        that.pageNumber = 1;
                        l.reset();
                        var d = that.pageNumber;
                        var u = c ? a : o;
                        return (0, i.f)(
                            that.$baseRequest(
                                t(
                                    t({}, u),
                                    {},
                                    {
                                        timeout: 3000,
                                        auth: false,
                                        data: {
                                            activityNo: r,
                                            pageSize: 5,
                                            pageNumber: d,
                                            showAllHelpSellOrder: !!h
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                var r = (0, i.k)(t, 'result.list');
                                var a = n(r).filter((e) => e.participateNo);
                                var o = l.formatListData(that.resortOrderList(a, true));
                                that.pageNumber++;
                                var h = o.find((e) => 1 == +e.participateNo);
                                return (0, i.d)(
                                    function () {
                                        return h
                                            ? (0, i.a8)(
                                                  that.$setDataAsync({
                                                      orderList: o,
                                                      expended: true
                                                  })
                                              )
                                            : (0, i.D)(function () {
                                                  if (a.length) {
                                                      return (0, i.a8)(
                                                          that.$setDataAsync({
                                                              orderList: o,
                                                              expended: e || a.length < 5,
                                                              hasMore: e
                                                          })
                                                      );
                                                  }
                                                  that.s({
                                                      orderList: [],
                                                      hasMore: false
                                                  });
                                              });
                                    },
                                    function () {
                                        that.isFetching = false;
                                        that._onIncomingOrder();
                                    }
                                );
                            }
                        );
                    }
                },
                function () {
                    that.isFetching = false;
                    that._onIncomingOrder();
                }
            );
        }),
        loadMoreList() {
            this.s({
                isLoading: true
            });
            var { collectionActivityNo: e, showOtherSaleList: s, isB: r } = this;
            var h = this.getListHelper();
            var c = this.pageNumber;
            (0, i.b)(
                t(
                    t({}, r ? a : o),
                    {},
                    {
                        timeout: 3000,
                        auth: false,
                        data: {
                            activityNo: e,
                            pageSize: 5,
                            pageNumber: c,
                            showAllHelpSellOrder: !!s
                        }
                    }
                )
            )
                .then((e) => {
                    var t = (0, i.k)(e, 'result.list');
                    var s = n(t).filter((e) => e.participateNo);
                    var r = h.formatListData(this.resortOrderList(s));
                    this.pageNumber++;
                    s.length
                        ? (this.s({
                              orderList: this.orderList.concat(r)
                          }),
                          r.find((e) => 1 == +e.participateNo)
                              ? this.s({
                                    expended: true,
                                    hasMore: false
                                })
                              : s.length < 5 &&
                                this.s({
                                    expended: true,
                                    hasMore: true
                                }))
                        : this.s({
                              expended: true,
                              hasMore: false
                          });
                    this.s({
                        isLoading: false
                    });
                    this._onIncomingOrder();
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                    this._onIncomingOrder();
                });
        },
        previewPicture(e) {
            var { attachmentList: t = [], attachmentIndex: s = 0 } = (0, i.g)(e);
            if ((t = t.map((e) => (0, i.$)(e))).length > 0) {
                uni.previewImage({
                    current: t[s],
                    urls: t
                });
            }
        },
        unfoldRemark() {
            this.s({
                isUnfold: true
            });
        }
    }
});
</script>
<style>
@keyframes fade-in {
    0% {
        height: 0;
        margin-bottom: 0;
        opacity: 0;
    }
    50% {
        height: 100%;
        margin-bottom: 32rpx;
        opacity: 0;
    }
    100% {
        height: 100%;
        margin-bottom: 32rpx;
        opacity: 1;
    }
}
.eh9 {
    background-color: #fff;
    margin-top: 24rpx;
}
.eh9 .acj {
    padding: 0 22rpx 2rpx;
}
.eh9 .dp- {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 108rpx;
    justify-content: center;
    margin-top: -32rpx;
    width: 100%;
}
.eh9 .dp- .hy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0274.png.slim.png');
    background-size: contain;
    height: 20rpx;
    width: 32rpx;
}
.fo {
    align-items: center;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
}
.fo .l4 {
    color: #151516;
    font-size: calc(32rpx * var(--ktt-font-scale, 1));
    line-height: calc(112rpx * var(--ktt-font-scale, 1));
}
.fo .hbv {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: center;
    position: relative;
}
.fo .hbv .df7 {
    color: #58595b;
    font-size: 26rpx;
    margin-right: 8rpx;
}
.first-line-observer {
    background-color: initial;
    height: 1px;
    width: 100%;
}
.eh_ {
    align-items: flex-start;
    display: flex;
    margin-bottom: 32rpx;
    overflow: hidden;
    white-space: nowrap;
}
.eh_.hbw {
    animation: fade-in 1s linear 1;
}
.eh_ .eh- {
    color: #58595b;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 40rpx;
    line-height: 40rpx;
    margin-top: 12rpx;
    min-width: 70rpx;
    padding-right: 10rpx;
    text-align: center;
}
.eh_ .eh-.hbx {
    font-size: 22rpx;
}
.eh_ .ur {
    flex-shrink: 0;
}
.eh_ .eia {
    border-radius: 8rpx;
    height: 68rpx;
    margin-right: 16rpx;
    overflow: hidden;
    width: 68rpx;
}
.eh_ .ct7 {
    align-self: flex-start;
    flex: 1;
    overflow: hidden;
}
.eh_ .ct7 .eib {
    align-items: flex-start;
    display: flex;
}
.eh_ .ct7 .eib .eic {
    display: flex;
    flex-direction: column;
    width: 552rpx;
}
.eh_ .eid {
    align-items: center;
    display: flex;
    margin-bottom: 8rpx;
}
.eh_ .eid .right {
    display: flex;
    flex: 1;
}
.eh_ .eid .amt {
    color: #151516;
    line-height: 1.3;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eh_ .eid .amt,
.eh_ .eid .et {
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    overflow: hidden;
}
.eh_ .eid .et {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-shrink: 1;
}
.eh_ .eid .et .j2 {
    flex-shrink: 1;
    line-height: 1.3;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eh_ .eid .et .am0 {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    max-width: 200rpx;
    overflow: hidden;
}
.eh_ .eid .et .am0 .am1 {
    flex-shrink: 1;
    line-height: 48rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eh_ .eid .et .am0 .r0 {
    flex-shrink: 0;
}
.eh_ .eid .eh8 {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: calc(24rpx * var(--ktt-font-scale, 1));
    line-height: 1;
    margin-left: 8rpx;
}
.eh_ .eid .eh8:first-child {
    margin-left: 0;
}
.eh_ .eid .ado {
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 28rpx;
    margin-left: 6rpx;
    width: 48rpx;
}
.eh_ .eid .ehi {
    background: linear-gradient(#ff8533, #ff6619);
    background-image: linear-gradient(107deg, #ff8533, #ff6619);
    border-radius: 4rpx;
    color: #fff;
    font-size: 20rpx;
    font-weight: 700;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 4rpx;
    padding-left: 4rpx;
    padding-right: 4rpx;
}
.eh_ .eid .__repeat-guest-tag {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ab65.png.slim.png');
}
.eh_ .eid .__repeat-guest-tag,
.eh_ .eid .__taste-guest-tag {
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 6rpx;
    width: 68rpx;
}
.eh_ .eid .__taste-guest-tag {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a145.png.slim.png');
}
.eh_ .eid .__hardcore-guest-tag {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/922a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 6rpx;
    width: 88rpx;
}
.hby {
    max-width: 546rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.hbz {
    border-top: 1px solid #f4f4f4;
    margin-top: 24rpx;
    padding: 22rpx 0;
}
.eie {
    font-size: calc(26rpx * var(--ktt-font-scale, 1));
}
.eie,
.eie .hb0 {
    color: #9c9c9c;
}
.eie .hb0 .hb1 {
    margin-left: 6rpx;
}
.eie .eif,
.eie .hb0 {
    display: flex;
    font-size: 28rpx;
    line-height: 1.3;
    white-space: nowrap;
}
.eie .d9b {
    height: 36rpx;
    line-height: 36rpx;
    overflow: hidden;
    white-space: normal;
}
.eie .eig {
    color: #ff793d;
    margin-left: 6rpx;
}
.fsl {
    align-items: center;
    display: flex;
    margin-top: 12rpx;
}
.fsl .amy {
    color: #58595b;
    flex-shrink: 1;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 28rpx;
    white-space: normal;
}
.fsl .amy.hb2 {
    height: 28rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fsl .efp {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    font-weight: 400;
    margin-left: 16rpx;
}
.fsl .efp image {
    height: 22rpx;
    margin-left: 4rpx;
    width: 32rpx;
}
.hb3 {
    margin-top: 16rpx;
}
.hb3 .hb4 {
    border-radius: 4rpx;
    display: inline-block;
    height: 176rpx;
    margin-right: 8rpx;
    overflow: hidden;
    width: 176rpx;
}
.hb5 {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 12rpx;
}
.tt {
    height: 380rpx;
    position: relative;
}
</style>
