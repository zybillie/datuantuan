<template>
    <view>
        <r style="display: contents">
            <el usePlace title="发放奖励"></el>
            <v class="be5">
                <v class="tab-container" :style="'top: ' + navBarHeight + 'px'">
                    <v @tap.native="switchTab($event, { target: PAY_TYPE.UNPAY })" :class="'a1f ' + (curTabKey === PAY_TYPE.UNPAY ? 'lz' : '')" :data-target="PAY_TYPE.UNPAY">
                        <v class="by5">待支付</v>
                    </v>
                    <v @tap.native="switchTab($event, { target: PAY_TYPE.PAID })" :class="'a1f ' + (curTabKey === PAY_TYPE.PAID ? 'lz' : '')" :data-target="PAY_TYPE.PAID">
                        <v class="by5">已支付</v>
                    </v>
                </v>
                <v class="list-container" v-if="list.length > 0">
                    <s @loadMore="onLoadMore" :hasMore="hasMore" :noMoreText="list.length > 0 ? '没有更多了' : ''" :rootMargin="1000">
                        <v @tap.native="handleSelect($event, { userNo: item.userNo })" class="ack" :data-user-no="item.userNo" v-for="(item, index) in list" :key="index">
                            <v class="eyt" v-if="curTabKey === PAY_TYPE.UNPAY">
                                <m :select="selectedMap[item.userNo]"></m>
                            </v>

                            <v class="zt" :style="'margin-left: ' + (curTabKey === PAY_TYPE.UNPAY ? '51rpx' : 0)">
                                <v class="dy">
                                    <a mode="aspectFill" :src="item.avatar" vClass="h" :webp="false"></a>
                                    <v class="j">{{ ownSellRecord.nickname }}</v>
                                </v>
                                <v class="eyu">帮卖金额¥{{ item.helpSellGmvStr }}</v>
                            </v>

                            <v class="x1">
                                {{ curTabKey === PAY_TYPE.UNPAY ? '待' : '已' }}支付金额
                                <text>¥</text>
                                <text class="g5">{{ item.rewardAmountStr }}</text>
                            </v>
                        </v>
                    </s>
                </v>
                <v class="tt" v-else-if="!hasMore">
                    <bw bottomMarginRatio="0" :hintText="'暂无' + (curTabKey === PAY_TYPE.UNPAY ? '待' : '已') + '支付奖励'"></bw>
                </v>
                <t :deltaHeight="138"></t>
                <v class="tl" v-if="curTabKey === PAY_TYPE.UNPAY">
                    <v class="gm">
                        <v @tap.native="handleSelectAll" class="left">
                            <m :select="isSelectedAll"></m>
                            <v class="eyv">选前{{ MAX_SELECT }}单</v>
                        </v>
                        <v class="right">
                            <v class="eyw">
                                总计：
                                <v class="g5">
                                    ¥
                                    <text>{{ totalPayAmountStr }}</text>
                                </v>
                            </v>
                            <v @tap.native="handlePay" class="eyx">去支付</v>
                        </v>
                    </v>
                    <t></t>
                </v>
            </v>
            <p slow @close="closeUnablePayPanel" :show="showUnablePayPanel">
                <v class="eyy" slot="body">
                    <v class="eyz">
                        暂无法支付以下
                        <text>{{ invalidUserList.length }}</text>
                        位团长奖励
                        <v @tap.native="closeUnablePayPanel" class="bq"></v>
                    </v>
                    <scroll-view scrollY class="ey0">
                        <v class="boa" v-for="(item, index) in invalidUserList" :key="index">
                            <j externalClass="h" :src="item.avatar"></j>

                            <v class="j2">{{ item.nickName }}</v>
                        </v>
                    </scroll-view>
                    <v @tap.native="handlePay($event, { type: 'invalid' })" class="btn" data-type="invalid" v-if="showInvalidPayBtn">
                        支付剩余奖励
                        <text>¥{{ remainPayAmountStr }}</text>
                    </v>
                    <t></t>
                </v>
            </p>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
var i = require('../../$/lh');
var { navBarHeight: s } = (0, t.H)();
var n = {
    UNPAY: 0,
    PAID: 1
};
class l extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gameplay/dragon_tiger_billboard/page_query/reward_user',
                    $c: true,
                    $s: true
                },
                t
            ),
            pageSize: 20,
            pageNumberKey: 'page',
            pageSizeKey: 'size',
            key: 'userNo',
            name: 'RewardUserModel'
        });
    }
    formatList(a) {
        return ((null == a ? void 0 : a.helpSellLeaderList) || []).map((a) =>
            e(
                e({}, a),
                {},
                {
                    helpSellGmvStr: t.N.price(a.helpSellGmv, 100),
                    rewardAmountStr: t.N.price(a.rewardAmount, 100)
                }
            )
        );
    }
}
class o extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(e({}, r.a9), t),
            pageSize: 20,
            key: 'userNo',
            name: 'RewardModel'
        });
    }
    formatList(a) {
        return a.awardListVolist.map((a) =>
            e(
                e({}, a),
                {},
                {
                    rewardAmount: a.ladderAward,
                    helpSellGmvStr: t.N.price(a.gmv, 100),
                    rewardAmountStr: t.N.price(a.ladderAward, 100)
                }
            )
        );
    }
}
(0, a.p)({
    pageProperties: r.bn,
    data: {
        MAX_SELECT: 20,
        isSelectedAll: false,
        navBarHeight: s,
        list: [],
        selectedMap: {},
        totalPayAmount: 0,
        totalPayAmountStr: '0',
        PAY_TYPE: n,
        curTabKey: n.UNPAY,
        hasMore: true,
        isGroupLhb: false,
        showUnablePayPanel: false,
        invalidUserList: [],
        remainPayAmountStr: '',
        showInvalidPayBtn: false,
        invliadUserMap: {}
    },
    tigerSn: '',
    model: void 0,
    pending: false,
    paying: false,
    onLoad() {
        var { is_group_lhb: e } = this.$query;
        this.setData({
            isGroupLhb: !!e
        });
        this.tigerSn = this.$query.dragon_tiger_sn || '';
        this.tigerSn || (0, t.dy)();
        this.initData();
    },
    switchTab(e) {
        var { target: a } = (0, t.g)(e);
        if (this.curTabKey !== a) {
            this.setData(
                {
                    curTabKey: a
                },
                this.initData
            );
        }
    },
    initData() {
        this.getModel()
            .reset()
            .updateRequestParams({
                data: {
                    type: this.curTabKey
                }
            });
        this.setData({
            list: []
        });
        this.onLoadMore();
    },
    getModel() {
        this.model ||
            (this.model = this.isGroupLhb
                ? new l({
                      data: {
                          dragonTigerSn: this.tigerSn
                      }
                  })
                : new o({
                      data: {
                          awardActId: this.tigerSn
                      }
                  }));
        return this.model;
    },
    onLoadMore: (0, t._)(function () {
        var that = this;
        that.$showLoading();
        return (0, t.f)(
            that
                .getModel()
                .getNextPage()
                .then((t) => {
                    var { abort: a, pageNumber: r, list: i = [] } = t;
                    a ||
                        that.setData({
                            list: 1 === r ? i : that.list.concat(i),
                            hasMore: i.length > 0
                        });
                })
                .catch(t.e),
            function () {
                that.$hideLoading();
            }
        );
    }),
    handleSelect(e) {
        if (this.curTabKey === n.UNPAY) {
            var { userNo: a } = (0, t.g)(e);
            var { list: r, selectedMap: i, isSelectedAll: s } = this;
            if (i[a]) {
                delete i[a];
            } else {
                if (s) {
                    return void this.$showToast({
                        title: '单次最多选择20单',
                        icon: 'none'
                    });
                }
                i[a] = true;
            }
            var l = r.filter((e) => i[e.userNo]);
            var o = 0;
            l.forEach((e) => {
                o += +e.rewardAmount || 0;
            });
            this.setData({
                selectedMap: i,
                isSelectedAll: l.length >= 20,
                totalPayAmount: o,
                totalPayAmountStr: t.N.price(o, 100)
            });
        }
    },
    handleSelectAll() {
        var { list: e, isSelectedAll: a, selectedMap: r } = this;
        if (a) {
            this.setData({
                selectedMap: {},
                isSelectedAll: false,
                totalPayAmount: 0,
                totalPayAmountStr: ''
            });
        } else {
            var i = e.filter((e) => r[e.userNo]);
            e.forEach((e) => {
                if (i.length < 20) {
                    i.push(e);
                    r[e.userNo] = true;
                }
            });
            var s = 0;
            i.forEach((e) => {
                s += +e.rewardAmount || 0;
            });
            this.setData({
                selectedMap: r,
                isSelectedAll: true,
                totalPayAmount: s,
                totalPayAmountStr: t.N.price(s, 100)
            });
        }
    },
    handlePay: (0, t._)(function (a) {
        var s = false;
        var that = this;
        var { type: o } = (0, t.g)(a);
        if (!that.paying) {
            that.paying = true;
            var { selectedMap: d, isGroupLhb: u, invliadUserMap: c } = that;
            var h = 'invalid' === o ? c : {};
            var p = Object.keys(d).filter((e) => d[e] && !h[e]);
            return p.length <= 0
                ? (that.$showToast({
                      title: '未选择帮卖团长',
                      icon: 'none'
                  }),
                  void (that.paying = false))
                : (0, t.n)(
                      (0, t.o)(function () {
                          return (0, t.f)(
                              that
                                  .$baseRequest(
                                      u
                                          ? e(
                                                e({}, r.bo),
                                                {},
                                                {
                                                    noErrorToast: true,
                                                    data: {
                                                        dragonTigerSn: that.tigerSn,
                                                        pageSn: r.bn.page_sn,
                                                        userNoList: p
                                                    }
                                                }
                                            )
                                          : {
                                                url: '/api/ktt_gateway/helpsell/award/redeem_reward',
                                                $c: true,
                                                $s: true,
                                                $e: true,
                                                data: {
                                                    awardActId: that.tigerSn,
                                                    pageSn: r.bn.page_sn,
                                                    userNoList: p
                                                }
                                            }
                                  )
                                  .catch((e) => {
                                      var { errorCode: t, errorMsg: a } = e;
                                      70003 === t
                                          ? that.checkInvalidUser()
                                          : that.$showToast({
                                                title: a || '支付失败，请重试~'
                                            });
                                      return Promise.reject(e);
                                  }),
                              function (e) {
                                  var { paySn: a, orderType: r } = e.result || {};
                                  if (!a) {
                                      that.$showToast({
                                          title: '创建订单失败，请重试',
                                          icon: 'none'
                                      });
                                      that.paying = false;
                                      return void (s = true);
                                  }
                                  var o = new i.W({
                                      orderSn: a,
                                      createType: r
                                  });
                                  return (0, t.f)(o.start(), function () {
                                      that.setData({
                                          selectedMap: {},
                                          invliadUserMap: {},
                                          showUnablePayPanel: false
                                      });
                                      that.switchTab({
                                          detail: {
                                              target: n.PAID
                                          }
                                      });
                                  });
                              }
                          );
                      }, t.q),
                      function (e) {
                          if (s) {
                              return e;
                          }
                          that.paying = false;
                      }
                  );
        }
    }),
    checkInvalidUser: (0, t._)(function () {
        var that = this;
        var { selectedMap: i, isGroupLhb: s, list: n } = that;
        var l = Object.keys(i).filter((e) => i[e]);
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        {
                            convertToCamel: true,
                            convertRequestToSnake: true
                        },
                        s
                            ? {
                                  url: '/api/ktt_gameplay/dragon_tiger_billboard/check/invalid_help_sell_user',
                                  data: {
                                      dragonTigerSn: that.tigerSn,
                                      pageSn: r.bn.page_sn,
                                      userNoList: l
                                  }
                              }
                            : {
                                  url: '/api/ktt_gateway/helpsell/award/query_reward_invalid_user',
                                  data: {
                                      awardActId: that.tigerSn,
                                      pageSn: r.bn.page_sn,
                                      userNoList: l
                                  }
                              }
                    )
                )
                .catch(t.e),
            function (e) {
                if (null == e ? void 0 : e.result) {
                    var { invalidUserInfoList: r } = e.result;
                    var s = (r || []).reduce((e, t) => ((e[t.userNo] = true), e), {});
                    var l = n.filter((e) => i[e.userNo] && !s[e.userNo]);
                    var o = 0;
                    l.forEach((e) => {
                        o += +e.rewardAmount || 0;
                    });
                    that.setData({
                        invalidUserList: r,
                        showUnablePayPanel: true,
                        remainPayAmountStr: t.N.price(o, 100),
                        invliadUserMap: s,
                        showInvalidPayBtn: !!l.length
                    });
                }
            }
        );
    }),
    closeUnablePayPanel() {
        this.setData({
            showUnablePayPanel: false
        });
    }
});
</script>
<style>
.tab-container {
    align-items: center;
    background-color: #fff;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 1;
}
.tab-container .a1f {
    height: 100%;
    width: 50%;
}
.tab-container .a1f .by5 {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: center;
    margin: auto;
    width: -webkit-fit-content;
    width: fit-content;
}
.tab-container .a1f text {
    font-size: 24rpx;
}
.tab-container .a1f.lz {
    color: var(--theme-color-green, #07c160);
}
.tab-container .a1f.lz .by5 {
    border-bottom: 2px solid var(--theme-color-green, #07c160);
}
.list-container .ack {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 26rpx auto 0;
    padding: 0 24rpx;
    position: relative;
    width: 718rpx;
}
.list-container .ack .eyt {
    left: 20rpx;
    position: absolute;
    top: 34rpx;
}
.list-container .ack .zt {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 102rpx;
    justify-content: space-between;
}
.list-container .ack .zt .dy {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.list-container .ack .zt .dy .h {
    background-color: #ff6722;
    border-radius: 8rpx;
    height: 56rpx;
    width: 56rpx;
}
.list-container .ack .zt .dy .j {
    color: #151516;
    font-size: 32rpx;
    margin-left: 16rpx;
    max-width: 300rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.list-container .ack .zt .eyu {
    color: #9c9c9c;
    font-size: 28rpx;
}
.list-container .ack .x1 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 80rpx;
    justify-content: flex-end;
}
.list-container .ack .x1 text {
    color: #ff6722;
    margin-left: 4rpx;
}
.list-container .ack .x1 .g5 {
    font-size: 36rpx;
    margin-left: 0;
}
.tt {
    min-height: 33vh;
    position: relative;
}
.tl {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
}
.tl .gm {
    height: 108rpx;
    justify-content: space-between;
}
.tl .gm,
.tl .gm .left {
    align-items: center;
    display: flex;
}
.tl .gm .left {
    justify-content: flex-start;
    padding-left: 24rpx;
}
.tl .gm .left .eyv {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.tl .gm .right {
    height: 100%;
    margin-left: 24rpx;
}
.tl .gm .right,
.tl .gm .right .eyw {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.tl .gm .right .eyw {
    color: #151516;
    font-size: 28rpx;
    margin-right: 18rpx;
}
.tl .gm .right .eyw .g5 {
    color: #ff6722;
    font-size: 34rpx;
}
.tl .gm .right .eyw .g5 text {
    font-size: 40rpx;
}
.tl .gm .right .eyx {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 100%;
    justify-content: center;
    width: 242rpx;
}
.eyy {
    background: #fff;
    border-radius: 24rpx 24rpx 0 0;
    overflow: hidden;
}
.eyy .eyz {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 36rpx;
    font-weight: 700;
    height: 108rpx;
    justify-content: center;
    line-height: 1;
    position: relative;
    width: 100%;
}
.eyy .eyz text {
    color: #ff6722;
}
.eyy .eyz .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/45db.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 32rpx;
    top: 32rpx;
    width: 48rpx;
}
.eyy .ey0 {
    max-height: calc(70vh - 108rpx);
    min-height: 270rpx;
}
.eyy .ey0 .boa {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx 32rpx;
}
.eyy .ey0 .boa .h {
    border-radius: 8rpx;
    height: 56rpx;
    width: 56rpx;
}
.eyy .ey0 .boa .j2 {
    color: #58595b;
    font-size: 30rpx;
    margin-left: 12rpx;
    max-width: 600rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eyy .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 108rpx;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.eyy .btn text {
    font-family: ktt-number;
}
</style>
