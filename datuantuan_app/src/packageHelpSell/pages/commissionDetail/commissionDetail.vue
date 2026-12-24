<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="pageTitle"></el>
            <v class="enc">
                <v class="end">
                    <v class="ene">
                        <v class="enf">
                            <j externalClass="eng" :src="commissionOverview.avatar"></j>
                            <v class="enh">{{ commissionOverview.nickname }}</v>
                            <a @tap.native.stop.prevent="goToChat" src="/static/packageHelpSell/pages/commissionDetail/wx/8e42.png" vClass="adp" :webp="false"></a>
                        </v>
                        <v class="eni" v-if="siteNo && isMention && siteInfoVoList.length">
                            <v class="enj"></v>
                            <v class="enk">{{ siteInfoVoList[0].siteName }}</v>
                        </v>
                    </v>
                    <v class="enl">
                        <v class="enm">
                            <block v-if="isMention">
                                <text class="enn">自提点佣金</text>
                                <text class="eno">¥</text>
                                <text class="enp">{{ commissionOverview.bonusAmountYuan || 0 }}</text>
                            </block>
                            <block v-else>
                                <text class="enn">帮卖收入</text>
                                <text class="eno">¥</text>
                                <text class="enp">{{ commissionOverview.helpSellCommissionInYuan || 0 }}</text>
                            </block>
                        </v>
                    </v>
                    <v class="enq" v-if="isMention">
                        <v class="enr">
                            <v class="ens">{{ commissionOverview.orderCnt || 0 }}</v>
                            <v class="ent">跟团单数</v>
                        </v>
                        <v class="enr">
                            <v class="ens">¥{{ commissionOverview.orderAmountYuan }}</v>
                            <v class="ent">订单总金额</v>
                        </v>
                        <v class="enr">
                            <v class="ens">{{ commissionOverview.siteBonusPercentRange }}</v>
                            <v class="ent">当时佣金比例</v>
                        </v>
                    </v>
                    <v class="enq" v-else>
                        <v class="enr">
                            <v class="ens">¥{{ commissionOverview.orderAmountYuan || 0 }}</v>
                            <v class="ent">订单总金额</v>
                        </v>
                        <v class="enr">
                            <v class="ens">¥{{ commissionOverview.helpCommissionYuan }}</v>
                            <v class="ent">帮卖佣金收入</v>
                        </v>
                        <v class="enr">
                            <v class="ens">¥{{ commissionOverview.extraCommissionYuan }}</v>
                            <v class="ent">专属佣金</v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="enu">
                <v class="env" v-if="siteNo && isMention">订单({{ commissionOverview.orderCnt || orderCommissionDetailVoList.length }})</v>
                <v @tap.native="HS" class="env" v-else-if="!siteNo && isMention">
                    {{ curCheckedSite.siteName || '全部自提点' }}
                    <v class="enw"></v>
                </v>
                <v class="env" v-else-if="!siteNo && !isMention">帮卖订单({{ commissionOverview.orderCnt || orderCommissionDetailVoList.length }})</v>
                <v class="order-list__list-content" v-if="orderCommissionDetailVoList.length">
                    <s @loadMore="HR" exClsNoMoreClass="bux" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="transparent" noMoreText="没有更多了">
                        <v class="enz" v-for="(item, index) in orderCommissionDetailVoList" :key="index">
                            <v class="en0">
                                <v class="en1">
                                    <v class="en3">
                                        <v class="en2" :src="item.avatar">
                                            <a :src="item.avatar" vClass="g3" :webp="false"></a>
                                        </v>
                                        <v class="en4">{{ ownSellRecord.nickname }}</v>
                                    </v>
                                    <v class="en5">
                                        <v class="en6">{{ item.commissionTime }}</v>
                                    </v>
                                </v>
                                <v class="en8">
                                    <v class="en9">
                                        <v class="ens">¥{{ item.orderAmountYuan || 0 }}</v>
                                        <v class="ent">订单金额</v>
                                    </v>
                                    <v class="en9" v-if="commissionOverview.supplyType !== SUPPLY_TYPE.FREE">
                                        <v class="ens">{{ item.commissionRateRange }}</v>
                                        <v class="ent">当时佣金比例</v>
                                    </v>
                                    <v class="en9">
                                        <v class="ens">¥{{ item.commissionAmountYuan || 0 }}</v>
                                        <v class="ent">佣金</v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </s>
                </v>
                <v class="enx" v-else>
                    <v class="eny"></v>
                    <v>暂无订单</v>
                </v>
            </v>
            <p slow @close="HT" :show="selectMentionPanelVisible" title="选择自提点">
                <v class="en_" slot="body">
                    <scroll-view scrollY class="en-">
                        <v @tap.native="HV($event, { index })" class="eoa" :data-index="index" v-for="(item, index) in siteInfoVoList" :key="index">
                            <v class="eob">{{ item.siteName }}</v>

                            <v class="eoc" v-if="item.isChecked"></v>
                        </v>
                    </scroll-view>
                    <v class="eod">
                        <button @tap="HW" class="eoe">确定</button>
                    </v>
                    <t></t>
                </v>
            </p>
        </r>
    </view>
</template>

<script>
var i = require('../../../c');
var e = require('../../c');
var s = function (i, e) {
    if (void 0 === i) {
        i = 0;
    }
    if (void 0 === e) {
        e = 1000;
    }
    return i / e;
};
var t = (e) => (
    (e.orderAmountYuan = i.N.price(e.orderAmount, 100)),
    (e.commissionAmountYuan = i.N.price(e.commissionAmount, 100)),
    (e.commissionRateRange = e.commissionMinRate === e.commissionMaxRate ? s(e.commissionMinRate) + '%' : s(e.commissionMinRate) + '-' + s(e.commissionMaxRate) + '%'),
    (e.commissionTime = i.N.formatTime(e.commissionTime, 'YYYY/MM/dd hh:mm')),
    e
);
(0, i.f_)({
    pageProperties: e.K,
    initProperties: {
        activityNo: '',
        userNo: '',
        senseType: -1,
        pageNo: 1
    },
    data: {
        SUPPLY_TYPE: e.S,
        pageTitle: '帮卖佣金明细',
        hasMore: true,
        isLoading: false,
        orderCommissionDetailVoList: [],
        isMention: false,
        selectMentionPanelVisible: false,
        commissionOverview: {},
        siteInfoVoList: [],
        curCheckedSite: null,
        siteNo: ''
    },
    methods: {
        onSign() {
            this.initQuery();
            this.initData();
        },
        initQuery() {
            this.activityNo = this.$query.collection_activity_no;
            this.userNo = this.$query.user_no;
            this.senseType = parseInt(this.$query.sense_type, 10);
            var i = this.senseType === e.j.MENTION;
            this.s({
                isMention: i,
                pageTitle: i ? '自提点佣金明细' : '帮卖佣金明细',
                siteNo: this.$query.site_no
            });
        },
        initData() {
            this.senseType === e.j.COPY_HELP_SELL || this.senseType === e.j.SHARE_HELP_SELL ? this.HP() : this.senseType === e.j.MENTION && this.HQ();
            this.HR();
        },
        HP: (0, i._)(function () {
            var that = this;
            var t = {
                activityNo: that.activityNo
            };
            if (that.userNo) {
                t.userNo = that.userNo;
            }
            return (0, i.f)(
                (0, e.k)({
                    data: t
                }).catch(i.e),
                function (e) {
                    if (e) {
                        var { avatar: t = '', nickname: o = '', helpCommission: n = 0, orderAmount: a = 0, extraCommission: r = 0, supplyType: c = 0 } = e || {};
                        var m = {
                            avatar: t,
                            nickname: o,
                            helpCommissionYuan: i.N.price(n, 100),
                            orderAmountYuan: i.N.price(a, 100),
                            extraCommissionYuan: i.N.price(r, 100),
                            helpSellCommissionInYuan: i.N.price(n + r, 100),
                            supplyType: c
                        };
                        that.s({
                            commissionOverview: m
                        });
                    } else {
                        that.s({
                            isLoading: false
                        });
                    }
                }
            );
        }),
        HQ: (0, i._)(function () {
            var that = this;
            var t = {
                activityNo: that.activityNo
            };
            if (that.userNo) {
                t.userNo = that.userNo;
            }
            if (that.siteNo) {
                t.siteNo = that.siteNo;
            }
            return (0, i.f)(
                (0, e.m)({
                    data: t
                }).catch(i.e),
                function (e) {
                    if (e) {
                        var {
                            avatar: t = '',
                            nickname: o = '',
                            bonusAmount: n = 0,
                            orderCnt: a = 0,
                            orderAmount: r = 0,
                            siteBonusPercentConfigMin: c = '0',
                            siteBonusPercentConfigMax: m = '0',
                            siteInfoVoList: u = []
                        } = e;
                        var h = {
                            avatar: t,
                            nickname: o,
                            bonusAmountYuan: i.N.price(n, 100),
                            orderCnt: a,
                            orderAmountYuan: i.N.price(r, 100),
                            siteBonusPercentRange: c === m ? c + '%' : c + '-' + m + '%'
                        };
                        that.s({
                            commissionOverview: h,
                            siteInfoVoList: u
                        });
                    } else {
                        that.s({
                            isLoading: false
                        });
                    }
                }
            );
        }),
        HR: (0, i._)(function (e) {
            var { siteNo: s = '' } = void 0 === e ? {} : e;
            var that = this;
            if (that.hasMore && !that.isLoading) {
                that.s({
                    isLoading: true
                });
                var n = 1 === that.pageNo;
                var a = {
                    activityNo: that.activityNo,
                    senseType: that.senseType,
                    pageNo: that.pageNo,
                    pageSize: 10
                };
                if (that.userNo) {
                    a.userNo = that.userNo;
                }
                if (that.siteNo || s) {
                    a.siteNo = that.siteNo || s;
                }
                return (0, i.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt/papeete/commission/query_commission_detail',
                            method: 'GET',
                            $c: true,
                            $s: true,
                            data: a
                        })
                        .catch(i.e),
                    function (i) {
                        if (i) {
                            var e = i.orderCommissionDetailVoList || [];
                            if (e.length) {
                                that.pageNo++;
                                var s = (n ? [] : that.orderCommissionDetailVoList).concat(e.map(t));
                                that.s({
                                    isLoading: false,
                                    orderCommissionDetailVoList: s
                                });
                            } else {
                                that.s({
                                    hasMore: false,
                                    isLoading: false
                                });
                            }
                        } else {
                            that.s({
                                isLoading: false
                            });
                        }
                    }
                );
            }
        }),
        HS() {
            if (this.siteInfoVoList.length) {
                this.s({
                    selectMentionPanelVisible: true
                });
            }
        },
        HT(i) {
            var { reset: e = true } = void 0 === i ? {} : i;
            if (e) {
                this.HU();
            }
            this.s({
                selectMentionPanelVisible: false
            });
        },
        HU() {
            this.s({
                siteInfoVoList: this.siteInfoVoList.map((i) => ((i.isChecked = false), i))
            });
        },
        HV(e) {
            var { index: s } = (0, i.g)(e);
            this.s({
                siteInfoVoList: this.siteInfoVoList.map((i, e) => (s === e ? ((i.isChecked = !i.isChecked), i) : ((i.isChecked = false), i)))
            });
        },
        HW() {
            var { curCheckedSite: i, siteInfoVoList: e } = this;
            var s = e.find((i) => i.isChecked) || {};
            (i && s.siteNo === i.siteNo) ||
                (this.s({
                    hasMore: true,
                    curCheckedSite: s
                }),
                (this.pageNo = 1),
                this.HR({
                    siteNo: s.siteNo
                }));
            this.HT({
                reset: false
            });
        },
        goToChat() {
            var e = (0, i.ae)();
            (0, i.Y)({
                toUserNo: this.userNo || e
            });
        }
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
button,
button::after {
    border: none;
}
.enc {
    background-color: #fff;
    flex: none;
    margin-bottom: 24rpx;
    padding: 32rpx;
}
.end {
    background: linear-gradient(315deg, #2bc672, #30d179);
    border-radius: 16rpx;
    overflow: hidden;
}
.ene {
    padding: 24rpx 24rpx 16rpx;
}
.ene,
.enf {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.enf .eng {
    border-radius: 4rpx;
    height: 48rpx;
    overflow: hidden;
    width: 48rpx;
}
.enf .enh {
    color: #fff;
    font-size: 26rpx;
    line-height: 26rpx;
    max-width: 260rpx;
    overflow: hidden;
    padding-left: 16rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eni {
    align-items: center;
    display: flex;
    max-width: 268rpx;
}
.eni .enj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f6ab.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex: none;
    height: 32rpx;
    width: 32rpx;
}
.eni .enk {
    color: #fff;
    font-size: 26rpx;
    line-height: 26rpx;
    overflow: hidden;
    text-align: right;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.enl {
    padding: 8rpx 0 36rpx;
}
.enl .enm {
    padding: 0 0 4rpx;
    text-align: center;
}
.enl .enm .enn {
    color: #fff;
    font-size: 26rpx;
    line-height: 26rpx;
    vertical-align: initial;
}
.enl .enm .eno {
    font-size: 48rpx;
    font-weight: 700;
    line-height: 48rpx;
    padding-left: 4rpx;
}
.enl .enm .eno,
.enl .enm .enp {
    color: #fff;
    font-family: ktt-number;
    vertical-align: initial;
}
.enl .enm .enp {
    font-size: 64rpx;
    line-height: 64rpx;
    padding-left: 8rpx;
}
.enq {
    align-items: center;
    border-top: 1px solid hsla(0, 0%, 100%, 0.06);
    display: flex;
}
.enq .enr {
    flex: 1;
    flex-basis: 33.3333%;
    margin: 28rpx 0;
    position: relative;
}
.enq .enr:not(:first-child)::after {
    background-color: hsla(0, 0%, 100%, 0.08);
    content: '';
    display: block;
    height: 48rpx;
    left: 0;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 2rpx;
}
.enq .enr .ens {
    color: hsla(0, 0%, 100%, 0.9);
    font-family: ktt-number;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 30rpx;
    text-align: center;
}
.enq .enr .ent {
    color: hsla(0, 0%, 100%, 0.8);
    font-size: 26rpx;
    line-height: 26rpx;
    padding-top: 12rpx;
    text-align: center;
}
.enu {
    flex: auto;
}
.enu .bux {
    background-color: initial;
    padding: 32rpx;
}
.env {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    padding: 32rpx;
}
.env .enw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d76f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    margin-left: 12rpx;
    transform: rotate(90deg);
    width: 12rpx;
}
.enx {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    text-align: center;
}
.enx .eny {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2919.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 216rpx;
    margin: 200rpx auto 0;
    width: 284rpx;
}
.enz {
    background-color: #fff;
    padding-bottom: 24rpx;
}
.enz:first-child {
    padding-top: 24rpx;
}
.en0 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin: 0 24rpx;
}
.en0 .en1 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx;
    position: relative;
}
.en0 .en2 {
    border-radius: 4rpx;
    height: 48rpx;
    overflow: hidden;
    width: 48rpx;
}
.en0 .en2 .g3 {
    display: block;
    height: 100%;
    width: 100%;
}
.en0 .en3 {
    align-items: center;
    display: flex;
}
.en0 .en3 .en4 {
    color: #151516;
    font-size: 28rpx;
    line-height: 28rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 300rpx;
}
.en0 .en3 .en4,
.en0 .en5 {
    padding-left: 16rpx;
}
.en0 .en5 .en6 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.en0 .en8 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.en0 .en9 {
    flex: 1;
    flex-basis: 33.3333%;
    padding: 30rpx 0;
}
.en0 .en9 .ens {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    text-align: center;
}
.en0 .en9 .ent {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
    padding-top: 12rpx;
    text-align: center;
}
.en_ {
    background-color: #fff;
}
.en_ .en- {
    height: 544rpx;
}
.en_ .en- .eoa {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    padding: 0 40rpx;
    position: relative;
}
.en_ .en- .eoa .eob {
    color: #58595b;
    font-size: 30rpx;
    line-height: 32rpx;
}
.en_ .en- .eoa .eoc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6a43.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    position: absolute;
    right: 32rpx;
    top: 50%;
    transform: translate(0, -50%);
    width: 44rpx;
}
.en_ .eod {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.en_ .eod .eoe {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
}
.adp {
    height: 40rpx;
    margin-left: 8rpx;
    width: 40rpx;
}
</style>
