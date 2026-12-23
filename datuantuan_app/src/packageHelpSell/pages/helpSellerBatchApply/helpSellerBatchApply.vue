<template>
    <view>
        <r style="display: contents">
            <el usePlace title="精选供货团长"></el>
            <v class="es8" v-if="showPageData">
                <v :class="'es9 ' + (!promoterTitle ? 'es_' : '')">
                    <v class="es-" v-if="promoterTitle">
                        <v>{{ promoterTitle }}</v>
                    </v>
                </v>
                <e useNew @onImpr="listImpr">
                    <v class="eta" :style="'padding-bottom: ' + (!applied ? 138 : 0) + 'rpx;'">
                        <v class="c7g" v-if="promoterAvatar">
                            <v class="etb">
                                <a :src="promoterAvatar" vClass="etc" :webp="false"></a>
                            </v>
                            <v class="etd">
                                <v>{{ promoterNickname }}</v>
                                <v class="abm">团长</v>
                            </v>
                            <v class="ete" v-if="promoterDesc">
                                <v class="etf"></v>
                                <v>“{{ promoterDesc }}”</v>
                            </v>
                        </v>
                        <block v-if="!applied">
                            <v @tap.native="toggleSelect($event, { userNo: item.userNo })" class="ack" :data-user-no="item.userNo" v-for="(item, index) in list" :key="index">
                                <v class="left">
                                    <e useNew @onImpr="selectBtnImpr">
                                        <m :select="selectMap[item.userNo]"></m>
                                    </e>
                                </v>

                                <v class="right">
                                    <a :src="item.avatar" vClass="eia" :webp="false"></a>
                                    <v class="ct7">
                                        <v class="j2">
                                            <v class="d4">{{ ownSellRecord.nickname }}</v>
                                        </v>
                                        <v class="ah-">
                                            <v class="h9" v-for="(el, index1) in item.statData" :key="index1">
                                                {{ el.title }}:

                                                <text>{{ el.data }}</text>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <block v-else>
                            <v class="ack" v-for="(item, index) in afterApplyList" :key="index">
                                <v class="right">
                                    <a :src="item.avatar" vClass="eia" :webp="false"></a>
                                    <v class="ct7">
                                        <v class="j2">
                                            <v class="d4">{{ ownSellRecord.nickname }}</v>
                                            <v class="abm" v-if="resultMap[item.userNo] === STATUS.SUCCESS">已成为帮卖团长</v>
                                            <v class="abm etg" v-else>待成为帮卖团长</v>
                                        </v>
                                        <v class="ah-">
                                            <v class="h9" v-for="(el, index1) in item.statData" :key="index1">
                                                {{ el.title }}:

                                                <text>{{ el.data }}</text>
                                            </v>
                                        </v>
                                    </v>
                                    <e useNew @onImpr="goHelpSellImpr" v-if="resultMap[item.userNo] === STATUS.SUCCESS">
                                        <v @tap.native="goHelpSell($event, { userNo: item.userNo })" class="btn" :data-user-no="item.userNo">去帮卖</v>
                                    </e>
                                </v>
                            </v>
                        </block>
                        <e useNew @onImpr="reporterImpr">
                            <v @tap.native="goReporter" class="eth">投诉与建议</v>
                        </e>
                    </v>
                </e>
                <block v-if="!applied">
                    <t></t>
                    <v class="fe">
                        <e useNew @onImpr="bottomImpr">
                            <v class="awb">
                                <v @tap.native="toggleSelectAll" class="bix">
                                    <m :select="currentSelectCount > 0 && currentSelectCount >= list.length"></m>
                                    <v class="d4">全选</v>
                                </v>
                                <v @tap.native="submit" class="btn">一键申请帮卖({{ currentSelectCount }}/{{ list.length }})</v>
                            </v>
                        </e>
                        <t></t>
                    </v>
                </block>
                <block v-else-if="hasSupplyUser">
                    <t></t>
                    <v class="fe">
                        <v class="awb">
                            <v @tap.native="handleForwardCanHelpSell" class="btn uo">前往可帮卖的团</v>
                        </v>
                        <t></t>
                    </v>
                </block>
            </v>
            <an id="_wxModal"></an>
            <e7 :pageSn="pageSn" v-if="!needNvford"></e7>
            <d @close="C" :cntLimitNum="cntLimit" :supplyCntNum="supplyCnt" v-if="showSupplyLimitModal"></d>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../$/a5');
var a = require('../../c');
var s = require('../../$/ac');
var i = require('../../$/c');
var o = {
    FAIL: -1,
    CREATED: 0,
    APPLYING: 1,
    SUCCESS: 2
};
var n = 5545905;
var l = 5545904;
var u = 6190930;
(0, r.p)({
    pageProperties: a.au,
    mixins: [i.a, s.a, t.hu],
    data: {
        promoterTitle: '',
        promoterDesc: '',
        pageSn: a.au.page_sn,
        STATUS: o,
        afterApplyList: [],
        needNvford: true,
        resultMap: {},
        applied: false,
        promoterAvatar: '',
        promoterNickname: '',
        hasSupplyUser: false,
        list: [],
        selectMap: {},
        currentSelectCount: 0,
        bathPromoteEarnMoneyTemplateList: [],
        showPageData: false
    },
    onLoad: (0, t._)(function () {
        var e = false;
        var that = this;
        var { ticket: a, scene: s } = that.$query || {};
        var i = false;
        if (a) {
            that.ticket = a;
        } else {
            if (s && 't=' === s.slice(0, 2)) {
                that.ticket = s.slice(2);
            }
        }
        if (that.ticket) {
            that.$showLoading();
            that.initData();
            return (0, t.n)(
                (0, t.o)(function () {
                    return (0, t.f)(that.w(that.ticket), function (a) {
                        var { share_scene: s, share_user_no: o, rec_group_id: n } = a || {};
                        return (0, t.d)(
                            function () {
                                if (80 !== s) {
                                    return (0, t.f)(that.checkNewHelpSellCircle(), function (a) {
                                        var { result: { hasCircle: l } = {} } = a || {};
                                        l
                                            ? ((i = true),
                                              (0, t.bk)(
                                                  n
                                                      ? {
                                                            url: t.L.helpSellCircleCenter,
                                                            params: {
                                                                ticket_info: that.ticket,
                                                                group_id: n,
                                                                b2c: o === that.$getCurrentUserNo() ? '1' : ''
                                                            }
                                                        }
                                                      : {
                                                            url: t.L.helpSellCircleIntro,
                                                            params: {
                                                                ticket_info: that.ticket
                                                            }
                                                        }
                                              ),
                                              that.$hideLoading(),
                                              (e = true))
                                            : that
                                                  .$baseRequest({
                                                      url: '/api/ktt_gateway/ktt_marketing/bind/batch_rec',
                                                      $e: true,
                                                      data: {
                                                          share_scene: s,
                                                          share_user_no: o
                                                      }
                                                  })
                                                  .catch(t.e);
                                    });
                                }
                            },
                            function (e) {
                                that.setData({
                                    needNvford: i
                                });
                            }
                        );
                    });
                }, t.q),
                function (t) {
                    if (e) {
                        return t;
                    }
                    that.setData({
                        showPageData: true
                    });
                    that.$hideLoading();
                    that.checkSubscribe();
                    that.getSupplyUser();
                    that.loadRelaCntWithLimit();
                    i || that.aC('facePopup');
                }
            );
        }
        that.$showToast({
            title: '错误的邀请链接'
        });
    }),
    checkNewHelpSellCircle() {
        return this.$baseRequest({
            url: '/api/ktt_gateway/rec_owner_group/query_hsell_circle_intro',
            $c: true,
            $e: true,
            data: {
                ticket: this.ticket
            }
        });
    },
    initData: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.av),
                        {},
                        {
                            noErrorToast: true,
                            data: {
                                ticket: that.ticket
                            }
                        }
                    )
                )
                .catch(
                    (0, t._)(function (e) {
                        var { errorCode: a, errorMsg: s } = e || {};
                        return (0, t.D)(function () {
                            if (390003 === a) {
                                return (0, t.f)(
                                    (0, t.aj)({
                                        title: s
                                    }),
                                    function () {
                                        (0, t.bk)({
                                            url: t.L.index
                                        });
                                    }
                                );
                            }
                            that.$showToast({
                                title: s
                            });
                        });
                    })
                ),
            function (e) {
                var a = (0, t.k)(e, 'result.supplyOwnerStatVolist');
                var s = (0, t.k)(e, 'result.avatar');
                var i = (0, t.k)(e, 'result.nickname');
                var o = (0, t.k)(e, 'result.shareUserNo');
                var n = (0, t.k)(e, 'result.groupName') || '';
                var l = (0, t.k)(e, 'result.groupDesc') || '';
                that.setData({
                    promoterAvatar: s,
                    promoterNickname: i,
                    promoterUserNo: o,
                    promoterTitle: n,
                    promoterDesc: l,
                    list: a
                });
            }
        );
    }),
    toggleSelect(e) {
        this.$click({
            page_el_sn: l
        });
        var { userNo: r } = (0, t.g)(e) || '';
        if (r) {
            var { selectMap: a } = this;
            a[r] = !a[r];
            var s = Object.keys(a).filter((e) => a[e]).length;
            this.setData({
                selectMap: a,
                currentSelectCount: s
            });
        }
    },
    toggleSelectAll() {
        this.$click({
            page_el_sn: 5545900
        });
        var { selectMap: e, currentSelectCount: t, list: r = [] } = this;
        t >= r.length
            ? this.setData({
                  selectMap: {},
                  currentSelectCount: 0
              })
            : (r.forEach((t) => {
                  e[t.userNo] = true;
              }),
              this.setData({
                  selectMap: e,
                  currentSelectCount: r.length
              }));
    },
    submit: (0, t._)(function () {
        var that = this;
        that.$click({
            page_el_sn: 5545901
        });
        var { list: s, currentSelectCount: i, selectMap: n, supplyCnt: l, cntLimit: u } = that;
        if (u && l >= u) {
            that.setData({
                showSupplyLimitModal: true
            });
        } else {
            var c = Object.keys(n).filter((e) => n[e]) || [];
            if (!(i <= 0 || c.length <= 0)) {
                that.subscribeMessage();
                var p = {};
                that.$showLoading();
                return (0, t.n)(
                    (0, t.eO)(c, function (s) {
                        var i = c[s];
                        return (0, t.G)(
                            (0, t.o)(
                                function () {
                                    return (0, t.f)(
                                        that.$baseRequest(
                                            e(
                                                e({}, a.ax),
                                                {},
                                                {
                                                    data: {
                                                        ticket: that.ticket,
                                                        owner_user_no: i
                                                    }
                                                }
                                            )
                                        ),
                                        function (e) {
                                            var { userNo: t = i, status: r } = (e && e.result) || {};
                                            p[t] = r;
                                        }
                                    );
                                },
                                function (e) {
                                    var { errorCode: t, errorMsg: a } = e || {};
                                    390003 === t
                                        ? (that.$showToast({
                                              title: a
                                          }),
                                          (p[i] = o.FAIL))
                                        : 44002 === e.errorCode
                                        ? (p[i] = o.SUCCESS)
                                        : 44003 === e.errorCode
                                        ? (p[i] = o.APPLYING)
                                        : (e.errorCode, (p[i] = o.FAIL));
                                }
                            )
                        );
                    }),
                    function () {
                        that.setData({
                            applied: true,
                            resultMap: p,
                            afterApplyList: s.filter((e) => c.includes(e.userNo))
                        });
                        that.$hideLoading();
                        that.$showToast({
                            title: '已申请帮卖'
                        });
                        setTimeout(
                            (0, t._)(function () {
                                that.getSupplyUser();
                                return (0, t.G)(
                                    (0, t.o)(function () {
                                        return (0, t.f)(
                                            that.$baseRequest(
                                                e(
                                                    e({}, a.aw),
                                                    {},
                                                    {
                                                        data: {
                                                            owner_user_no_list: c
                                                        }
                                                    }
                                                )
                                            ),
                                            function (e) {
                                                ((0, t.k)(e, 'result.userNoList') || []).forEach((e) => {
                                                    p[e] = o.SUCCESS;
                                                });
                                                that.setData({
                                                    resultMap: p
                                                });
                                            }
                                        );
                                    }, t.q)
                                );
                            }),
                            1000
                        );
                    }
                );
            }
        }
    }),
    getSupplyUser() {
        if (!this.hasSupplyUser) {
            this.$baseRequest({
                url: '/api/ktt_gateway/user/user_promotion/has_ordinary_owner',
                $c: true,
                $e: true,
                noNeedProxy: true
            }).then((e) => {
                var { result: t } = e;
                if (t) {
                    this.setData({
                        hasSupplyUser: true
                    });
                }
            });
        }
    },
    goHelpSell(e) {
        this.$click({
            page_el_sn: n
        });
        var { userNo: r } = (0, t.g)(e);
        (0, t.O)({
            url: t.L.captain,
            params: {
                user_no: r
            }
        });
    },
    selectBtnImpr() {
        this.$impr({
            page_el_sn: l
        });
    },
    goHelpSellImpr() {
        this.$impr({
            page_el_sn: n
        });
    },
    listImpr() {
        this.$impr({
            page_el_sn: 5545902
        });
    },
    reporterImpr() {
        this.$impr({
            page_el_sn: u
        });
    },
    goReporter() {
        this.$click({
            page_el_sn: u
        });
        (0, t.O)({
            url: t.L.helpSellerBatchApplyReport,
            params: {
                user_no: this.promoterUserNo
            }
        });
    },
    bottomImpr() {
        this.$impr({
            page_el_sn: 5545899
        });
    },
    handleForwardCanHelpSell() {
        (0, t.O)({
            url: t.L.helpSellActivity
        });
    }
});
</script>
<style>
.es8 .es9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8140.png');
    background-position: top;
    background-repeat: no-repeat;
    background-size: cover;
    height: 460rpx;
    position: relative;
    width: 100%;
}
.es8 .es9.es_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/be4e.png.slim.png');
    height: 380rpx;
}
.es8 .es9 .es- {
    align-items: center;
    background-color: #ffed6c;
    border-radius: 8rpx;
    display: flex;
    height: 52rpx;
    justify-content: center;
    left: 50%;
    padding: 0 10rpx;
    position: absolute;
    top: 22rpx;
    transform: translateX(-50%);
}
.es8 .es9 .es- v,
.es8 .es9 .es- view {
    color: #589ac8;
    font-size: 36rpx;
    max-width: 432rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.es8 .eta {
    border-radius: 32rpx 32rpx 0 0;
    margin-bottom: 138rpx;
}
.es8 .eta .c7g {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    flex-direction: column;
    font-size: 28rpx;
    justify-content: center;
    margin-top: -40rpx;
    padding-bottom: 28rpx;
    width: 100%;
}
.es8 .eta .c7g .etb {
    border: 4rpx solid #fff;
    border-radius: 8rpx;
    height: 88rpx;
    position: relative;
    width: 88rpx;
}
.es8 .eta .c7g .etb .etc {
    border-radius: 8rpx;
    display: block;
    height: 100%;
    width: 100%;
}
.es8 .eta .c7g .etd {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 12rpx;
}
.es8 .eta .c7g .etd v,
.es8 .eta .c7g .etd view {
    max-width: 440rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.es8 .eta .c7g .etd .abm {
    background-color: rgba(7, 193, 96, 0.1);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 24rpx;
    margin-left: 8rpx;
    padding: 4rpx;
}
.es8 .eta .c7g .ete {
    background-color: #edfff5;
    border-radius: 18rpx;
    color: #151516;
    font-size: 30rpx;
    margin: 26rpx auto 0;
    max-height: 124rpx;
    padding: 24rpx;
    position: relative;
    width: 686rpx;
}
.es8 .eta .c7g .ete .etf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2a29.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 18rpx;
    left: 50%;
    position: absolute;
    top: -18rpx;
    transform: translateX(-50%);
    width: 56rpx;
}
.es8 .eta .c7g .ete > v,
.es8 .eta .c7g .ete > view {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.es8 .eta .ack {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 160rpx;
    justify-content: flex-start;
    padding-left: 32rpx;
}
.es8 .eta .ack .left {
    align-items: center;
    display: flex;
    justify-content: center;
    margin: 0 24rpx 0-8rpx;
}
.es8 .eta .ack .right {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-grow: 1;
    height: 100%;
    justify-content: flex-start;
}
.es8 .eta .ack .eia {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 96rpx;
    width: 96rpx;
}
.es8 .eta .ack .ct7 {
    margin: 0 20rpx;
    width: 440rpx;
}
.es8 .eta .ack .ct7 .j2 {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.es8 .eta .ack .ct7 .j2 .d4 {
    color: #151516;
    font-size: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.es8 .eta .ack .ct7 .j2 .abm {
    background-color: rgba(7, 193, 96, 0.06);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    flex-shrink: 0;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 8rpx;
    padding: 0 4rpx;
}
.es8 .eta .ack .ct7 .j2 .abm.etg {
    background-color: rgba(233, 165, 0, 0.08);
    color: #e9a500;
}
.es8 .eta .ack .ct7 .ah- {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-wrap: wrap;
    font-size: 24rpx;
    justify-content: flex-start;
}
.es8 .eta .ack .ct7 .ah- .h9 {
    flex-basis: 50%;
    white-space: nowrap;
}
.es8 .eta .ack .ct7 .ah- text {
    color: #58595b;
}
.es8 .eta .ack .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 110rpx;
}
.es8 .fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
}
.es8 .fe .btn {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.es8 .fe .awb {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.es8 .fe .awb .bix {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: flex-start;
}
.es8 .fe .awb .bix .d4 {
    margin-left: 16rpx;
}
.es8 .fe .awb .btn {
    width: 456rpx;
}
.es8 .eth,
.es8 .fe .awb .uo {
    width: 100%;
}
.es8 .eth {
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    height: 126rpx;
    padding-top: 40rpx;
    text-align: center;
}
</style>
