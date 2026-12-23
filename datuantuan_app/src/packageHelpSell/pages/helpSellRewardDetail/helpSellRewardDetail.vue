<template>
    <view>
        <r style="display: contents">
            <el usePlace title="设置帮卖龙虎榜"></el>
            <v class="er2">
                <v class="t-">
                    <v class="dd">如需导出获奖名单数据，请前往快团团电脑端操作</v>
                    <v @tap.native.stop.prevent="handleCopyPcLink" class="er3">复制网址</v>
                </v>
                <v class="amj">
                    <v class="er4">
                        <v class="er5">
                            <v>帮卖龙虎榜</v>
                            <v @tap.native="handleShowIntr" class="d4w"></v>
                        </v>
                        <a @tap.native="handleShowOp" src="/static/packageHelpSell/pages/helpSellRewardDetail/wx/c346.png" vClass="dlp" :webp="false"></a>
                        <v class="cxm" v-if="showOp">
                            <v @tap.native="handleCancel" class="by1 u6" v-if="status === REWARD_STATUS.start || status === REWARD_STATUS.unStart">取消设置</v>
                            <v @tap.native="handleLookAll" class="by1">历史龙虎榜</v>
                        </v>
                    </v>
                    <block v-if="status === REWARD_STATUS.unStart">
                        <a src="/static/packageHelpSell/pages/helpSellRewardDetail/wx/c8c3.png" vClass="b2u" :webp="false"></a>
                        <v class="am6">待开始</v>
                    </block>
                    <block v-else-if="status === REWARD_STATUS.start">
                        <a src="/static/packageHelpSell/pages/helpSellRewardDetail/wx/f5d4.png" vClass="b2u" :webp="false"></a>
                        <v class="am6">进行中</v>
                    </block>
                    <block v-else-if="status === REWARD_STATUS.cacnel">
                        <a src="/static/packageHelpSell/pages/helpSellRewardDetail/wx/616a.png" vClass="b2u" :webp="false"></a>
                        <v class="am6">已取消</v>
                    </block>
                    <block v-else-if="canGrant">
                        <a src="/static/packageHelpSell/pages/helpSellRewardDetail/wx/3bab.png" vClass="b2u" :webp="false"></a>
                        <v class="am6">已开奖，请发放</v>
                    </block>
                    <block v-else-if="status">
                        <a src="/static/packageHelpSell/pages/helpSellRewardDetail/wx/3bab.png" vClass="b2u" :webp="false"></a>
                        <v class="am6">已结束，奖励结算中</v>
                    </block>
                </v>
                <v class="br1">
                    <v class="b6">奖励规则</v>
                    <v class="beq" v-if="isGroupLhb">
                        <v class="esb">生效团购</v>
                        <v class="b7">{{ activityTitle }}</v>
                    </v>
                    <v class="beq">
                        <v class="esb">统计时间</v>
                        <v class="b7">{{ startTimeDesc }}-{{ endTimeDesc }}</v>
                    </v>
                    <v class="els">
                        <v class="esb">奖励方式</v>
                        <v class="er6">
                            <v class="er7">统计时间内帮卖金额</v>
                            <v class="er8" v-if="index < 3 || showAll" v-for="(item, index) in rewardList" :key="index">
                                {{ index + 1 }}.达到

                                <text>¥{{ item.ladderAmountYuan }}</text>

                                {{ index === 0 ? '可得' : '可升级为' }}

                                <text>{{ item.ladderAward }}</text>
                            </v>
                            <v @tap.native="handleShowAll" class="c8n" v-if="!showAll && rewardList.length > 3">
                                <v>展开全部</v>
                                <v class="er9"></v>
                            </v>
                        </v>
                    </v>
                    <v class="beq">
                        <v class="esb">领奖微信</v>
                        <v class="b7">{{ ownerWxAccount }}</v>
                    </v>
                    <v class="els" v-if="remark">
                        <v class="esb">备注信息</v>
                        <v class="er6">
                            <v class="er7">{{ remark }}</v>
                        </v>
                    </v>
                    <v class="els" v-if="qrCode">
                        <v class="esb">微信二维码</v>
                        <v class="er6">
                            <a @tap.native="previewImg" mode="aspectFill" :resizeWidth="174" :src="qrCode" vClass="m4" :webp="false"></a>
                        </v>
                    </v>
                    <v class="beq" v-if="prohibitActivityNoList.length">
                        <v class="esb">不参与的团</v>
                        <v class="b7">已设置{{ prohibitActivityNoList.length }}个</v>
                    </v>
                </v>
                <v class="br1" v-if="amountList.length">
                    <v class="b6">
                        <v class="t">
                            可发放的团长
                            <a
                                @tap.native="setDataBooleanChange($event, { path: 'showQuestionDialog' })"
                                data-path="showQuestionDialog"
                                src="wx/6c3a"
                                vClass="cvy"
                                :webp="false"
                            ></a>
                        </v>
                        <v class="dl">本期龙虎榜可发放的团长明细如下，已发放开奖通知</v>
                    </v>
                    <s @loadMore="loadRewardList" :hasMore="hasMore" :loading="isLoading" noMoreText="">
                        <v class="c2f" v-for="(amountItem, index) in amountListReverse" :key="index">
                            <v class="er_">
                                <v class="elu">{{ index + 1 }}.帮卖金额达到{{ amountItem.ladderAmountYuan }}元</v>
                                <v class="er-">
                                    <text>{{ amountItem.indexTotal }}</text>
                                    位团长
                                </v>
                            </v>

                            <v class="esa" v-for="(item, index1) in amountMap[amountItem.ladderAmountYuan]" :key="index1">
                                <v @tap.native="handleToHelpSell($event, { userNo: item.userNo })" class="h" :data-user-no="item.userNo">
                                    <j externalClass="h" :src="item.avatar"></j>
                                </v>

                                <v class="aiz">
                                    <v class="g4">{{ ownSellRecord.nickname }}</v>
                                </v>

                                <v class="group-amount">{{ item.gmvYuan }}元</v>
                            </v>
                        </v>
                    </s>
                </v>
                <t></t>
                <v class="s-">
                    <v class="jr">
                        <block v-if="status === REWARD_STATUS.start || status === REWARD_STATUS.unStart">
                            <v @tap.native="handleModify" class="btn">修改</v>
                            <button @tap="handleShare" class="btn b-">分享</button>
                        </block>
                        <block v-else>
                            <block v-if="rewardIsCash && (status === REWARD_STATUS.close || status === REWARD_STATUS.end)">
                                <button @tap="handleShare" class="btn">分享</button>
                                <v @tap.native="parseEventDynamicCode($event, canGrant ? 'handleToPay' : '')" :class="'btn b- ' + (canGrant ? '' : 'b')">立即发奖</v>
                            </block>
                            <button @tap="handleShare" class="btn b- dnq" v-else>分享</button>
                        </block>
                    </v>
                    <t></t>
                </v>
            </v>
            <c @close="handleCloseShareModal" :showClose="false" v-if="showShareModal">
                <v class="ci5">
                    <a src="/static/packageHelpSell/pages/helpSellRewardDetail/wx/3bab.png" vClass="apm" :webp="false"></a>
                    <v class="cvo">龙虎榜设置成功</v>
                    <button @tap="handleShare" class="b-">分享</button>
                </v>
            </c>
            <c @close="setDataBooleanChange($event, { path: 'showQuestionDialog' })" data-path="showQuestionDialog" :showClose="false" v-if="showQuestionDialog">
                <v class="esd">
                    <v class="t">帮卖金额 = 活动统计期间的帮卖订单金额 - 后续产生的退款</v>
                    <v class="dl">获奖团长按帮卖金额排序，数据每日更新</v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'showQuestionDialog' })" class="uo" data-path="showQuestionDialog">我知道了</v>
                </v>
            </c>
            <od @close="handleShowIntr" :isGroupLhb="isGroupLhb" :showSetBtn="false" v-if="showLhbPanel"></od>
            <eu newVersion noTimeline @close="hideSharePanel" :shareParams="shareParams" :show="showSharePanel"></eu>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var e = require('../../../c');
var t = require('../../$/a5');
var r = require('../../c');
class s extends e.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: a(a({}, r.a9), e),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 20,
            key: 'avatar',
            name: 'RewardModel'
        });
    }
    formatData(t) {
        var { awardListVolist: r } = t.result;
        return r.map((t) =>
            a(
                a({}, t),
                {},
                {
                    gmvYuan: e.N.price(t.gmv, 100),
                    ladderAmountYuan: e.N.price(t.ladderAmount, 100)
                }
            )
        );
    }
}
class i extends e.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: a(a({}, r.aa), e),
            pageNumberKey: 'page',
            pageSizeKey: 'size',
            pageSize: 20,
            key: 'avatar',
            name: 'GroupRewardModel'
        });
    }
    formatData(t) {
        var { helpSellLeaderList: r = [] } = t.result;
        return r.map((t) =>
            a(
                a({}, t),
                {},
                {
                    indexTotal: t.curStageTotal,
                    gmvYuan: e.N.price(t.helpSellGmv, 100),
                    ladderAmountYuan: e.N.price(t.targetGmv, 100)
                }
            )
        );
    }
}
(0, t.p)({
    mixins: [e.gl],
    pageProperties: r.ab,
    awardActId: '',
    rewardModel: null,
    groupRewardModel: null,
    isModify: false,
    withTicket: true,
    data: {
        rewardList: [],
        status: null,
        startTimeDesc: '',
        endTimeDesc: '',
        REWARD_STATUS: r.R,
        showAll: false,
        ownerWxAccount: '',
        hasMore: false,
        isLoading: false,
        amountList: [],
        amountListReverse: [],
        amountMap: {},
        showLhbPanel: false,
        showOp: false,
        userInfo: {
            userNo: ''
        },
        proxyUserInfo: {},
        showShareModal: false,
        prohibitActivityNoList: [],
        activityTitle: '',
        rewardIsCash: false,
        isGroupLhb: false,
        remark: '',
        showQuestionDialog: false,
        shareParams: {},
        showSharePanel: false,
        qrCode: ''
    },
    onLoad() {
        var { award_act_id: a, is_create_new: t, is_group_lhb: r } = this.$query;
        this.awardActId = a;
        this.setData({
            showShareModal: !!t,
            isGroupLhb: !!r
        });
        this.initData();
        this.loadRewardList();
        (0, e.g2)();
    },
    onShow() {
        if (this.isModify) {
            this.isModify = false;
            this.initData();
        }
    },
    setSharePanelParams(a) {
        if (void 0 === a) {
            a = {};
        }
        var t = {
            shareScene: 101,
            path: e.L.helpSellRewardToC,
            params: a
        };
        this.setData({
            shareParams: t
        });
    },
    hideSharePanel() {
        this.setData({
            showSharePanel: false
        });
    },
    handleShare() {
        this.setData({
            showShareModal: false,
            showSharePanel: true
        });
    },
    initData() {
        if (this.isGroupLhb) {
            this.loadGroupRewardAct();
        } else {
            this.loadRewardAct();
        }
    },
    loadRewardAct: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            that
                .$baseRequest(
                    a(
                        a({}, r.ac),
                        {},
                        {
                            data: {
                                award_act_id: that.awardActId || ''
                            }
                        }
                    )
                )
                .catch(e.e),
            function (s) {
                if (s && s.result) {
                    var { awardActivityVolist: i } = s.result;
                    var {
                        awardActId: d,
                        status: o,
                        startTime: n,
                        endTime: h,
                        ruleList: l,
                        ownerWxAccount: u,
                        prohibitActivityNoList: c = [],
                        remark: p = '',
                        qrCode: w = '',
                        rewardType: m
                    } = i[0] || {};
                    var g = m === r.ad.CASH;
                    var A = (l || []).map((t) => {
                        var { ladderAward: r } = t;
                        return a(
                            a({}, t),
                            {},
                            {
                                ladderAmountYuan: e.N.price(t.ladderAmount, 100),
                                ladderAward: g ? e.N.price(r, 100) + '元' : r
                            }
                        );
                    });
                    that.awardActId = d;
                    that.setData({
                        rewardList: A,
                        awardActId: d,
                        status: o,
                        startTimeDesc: e.N.formatTime(n, 'YYYY/MM/dd'),
                        endTimeDesc: e.N.formatTime(h, 'YYYY/MM/dd'),
                        ownerWxAccount: u,
                        prohibitActivityNoList: c,
                        remark: p,
                        qrCode: w,
                        rewardIsCash: g,
                        canGrant: r.R.end === o
                    });
                }
            }
        );
    }),
    loadGroupRewardAct: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            that
                .$baseRequest(
                    a(
                        a({}, r.ae),
                        {},
                        {
                            data: {
                                dragon_tiger_sn: that.awardActId
                            }
                        }
                    )
                )
                .catch(e.e),
            function (a) {
                if (a) {
                    var s = false;
                    var {
                        activityNo: i,
                        startTime: d,
                        missions: o = [],
                        endTime: n,
                        ownerWxAccount: h,
                        status: l,
                        activityTitle: u,
                        remark: c = '',
                        qrCode: p = '',
                        canReward: w
                    } = a.result;
                    var m = o.map((a) => {
                        var { targetGmv: t, rewardAmount: i, rewardDesc: d, rewardType: o } = a;
                        if (o === r.ad.CASH) {
                            s = true;
                        }
                        return {
                            ladderAmountYuan: e.N.price(t, 100),
                            ladderAward: o === r.ad.CASH ? e.N.price(i, 100) + '元' : d
                        };
                    });
                    var g = l === r.R.end || l === r.R.close;
                    that.setSharePanelParams({
                        collectionActivityNo: i,
                        award_act_id: that.awardActId,
                        is_group_lhb: 1,
                        user_no: that.$getCurrentProxyUserNo() || that.userInfo.userNo
                    });
                    that.setData({
                        rewardList: m,
                        startTimeDesc: d,
                        endTimeDesc: n,
                        status: l,
                        ownerWxAccount: h,
                        activityTitle: u,
                        rewardIsCash: s,
                        remark: c,
                        qrCode: p,
                        canGrant: g && w
                    });
                }
            }
        );
    }),
    handleShowAll() {
        this.setData({
            showAll: true
        });
    },
    handleModify() {
        this.isModify = true;
        var { activityTitle: a, isGroupLhb: t } = this;
        (0, e.O)({
            url: e.L.setHelpSellReward,
            params: {
                award_act_id: this.awardActId,
                is_group_lhb: t ? 1 : '',
                group_title: t ? a : ''
            }
        });
    },
    getModel() {
        return this.isGroupLhb ? this.getGroupRewardModel() : this.getRewardModel();
    },
    getRewardModel() {
        this.rewardModel ||
            (this.rewardModel = new s({
                data: {
                    award_act_id: this.awardActId
                }
            }));
        return this.rewardModel;
    },
    getGroupRewardModel() {
        this.groupRewardModel ||
            (this.groupRewardModel = new i({
                data: {
                    dragon_tiger_sn: this.awardActId
                }
            }));
        return this.groupRewardModel;
    },
    loadRewardList() {
        if (this.awardActId) {
            var a = this.getModel();
            this.setData({
                isLoading: true
            });
            var { amountList: e, amountMap: t } = this;
            a.getNextPage()
                .then((a) => {
                    var { originList: r = [], list: s = [], pageNumber: i } = a;
                    if (1 === i) {
                        e = [];
                        t = {};
                    }
                    s.forEach((a) => {
                        var { ladderAmountYuan: r, indexTotal: s = 0, index: i = 0 } = a;
                        t[r]
                            ? t[r].push(a)
                            : (e.push({
                                  index: i,
                                  ladderAmountYuan: r,
                                  indexTotal: s
                              }),
                              (t[r] = [a]));
                    });
                    this.setData({
                        amountList: e,
                        amountListReverse: [...e].reverse(),
                        amountMap: t,
                        hasMore: r.length > 0,
                        isLoading: false
                    });
                })
                .catch(() => {
                    this.setData({
                        isLoading: false,
                        hasMore: false
                    });
                });
        }
    },
    handleCancel: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            that.$showModal({
                title: '确认取消已设龙虎榜吗？',
                content: '取消后可能影响帮卖团长帮卖积极性，请谨慎取消。',
                cancelText: '再想想',
                confirmText: '确认'
            }),
            function (s) {
                if (s.confirm) {
                    var { isGroupLhb: i } = that;
                    var d = i
                        ? a(
                              a({}, r.af),
                              {},
                              {
                                  data: {
                                      dragon_tiger_sn: that.awardActId
                                  }
                              }
                          )
                        : a(
                              a({}, r.ag),
                              {},
                              {
                                  data: {
                                      award_act_id: that.awardActId,
                                      op: 2
                                  }
                              }
                          );
                    return (0, e.f)(that.$baseRequest(d).catch(e.e), function (a) {
                        if (a && a.success) {
                            that.setData({
                                status: r.R.cacnel,
                                showOp: false
                            });
                            that.$showToast({
                                title: '活动已取消',
                                icon: 'none'
                            });
                        }
                    });
                }
            }
        );
    }),
    handleShowIntr() {
        this.setData({
            showLhbPanel: !this.showLhbPanel
        });
    },
    handleLookAll() {
        this.setData({
            showOp: false
        });
        (0, e.k)(this.$query, 'refer_page_name') === r.ah.page_name
            ? (0, e.dy)()
            : (this.$eventChannel.cancel(226),
              this.$eventChannel.once(226, (a) => {
                  var { awardActId: e, isGroupLhb: t } = a;
                  this.awardActId = e;
                  this.setData({
                      amountList: [],
                      amountMap: {},
                      isGroupLhb: t
                  });
                  var r = t
                      ? {
                            dragon_tiger_sn: e
                        }
                      : {
                            award_act_id: e
                        };
                  this.getModel().reset();
                  this.getModel().updateRequestParams({
                      data: r
                  });
                  this.initData();
                  this.loadRewardList();
              }),
              (0, e.O)({
                  url: e.L.helpSellRewardRecord
              }));
    },
    handleShowOp() {
        this.setData({
            showOp: !this.showOp
        });
    },
    onShareAppMessage(a) {
        var { scene: t } = (0, e.g)(a);
        if (101 === t) {
            return this.$share({
                type: 101
            });
        }
        var { proxyUserInfo: r, userInfo: s } = this;
        var i = this.$getCurrentProxyUserNo() ? (0, e.k)(r, 'nickName') : (0, e.k)(s, 'nickName');
        var d = this.$getCurrentProxyUserNo() || s.userNo;
        var o = i.length > 4 ? (0, e.eK)(i, 4) + '...' : i;
        this.$prepareShare({
            card: {
                imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/514d.png.slim.png',
                title: o + '分享了周期龙虎榜，超级大奖等你拿！',
                path: e.L.helpSellRewardToC,
                params: {
                    award_act_id: this.awardActId,
                    user_no: d
                }
            }
        });
        return this.$share();
    },
    handleCloseShareModal() {
        this.setData({
            showShareModal: false
        });
    },
    handleToHelpSell(a) {
        var { userNo: t } = (0, e.g)(a);
        (0, e.O)({
            url: e.L.helpSellDetail,
            params: {
                help_sell_user_no: t
            }
        });
    },
    handleToPay() {
        (0, e.O)({
            url: e.L.lhbRewardPay,
            params: {
                dragon_tiger_sn: this.awardActId,
                is_group_lhb: this.isGroupLhb ? 1 : ''
            }
        });
    },
    handleCopyPcLink() {
        (0, e.P)({
            data: 'https://ktt.pinduoduo.com'
        });
    },
    previewImg() {
        var a = (0, e.$)(this.qrCode);
        e.w.previewImage({
            current: a,
            urls: [a]
        });
    }
});
</script>
<style>
.er2 {
    padding-bottom: 162rpx;
}
.er2 .t- {
    align-items: center;
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    justify-content: space-between;
    padding: 16rpx 24rpx;
}
.er2 .t- .dd {
    font-size: 26rpx;
    line-height: 34rpx;
}
.er2 .t- .er3 {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    padding: 6rpx 10rpx;
}
.er2 .amj {
    background: #fff;
    flex-direction: column;
    padding: 32rpx 32rpx 48rpx;
}
.er2 .amj,
.er2 .amj .er4 {
    align-items: center;
    display: flex;
    position: relative;
}
.er2 .amj .er4 {
    justify-content: space-between;
    width: 100%;
}
.er2 .amj .er4 .er5 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
}
.er2 .amj .er4 .er5 .d4w {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7b2d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.er2 .amj .er4 .dlp {
    height: 48rpx;
    width: 48rpx;
}
.er2 .amj .er4 .cxm {
    background: #fff;
    border-radius: 8rpx;
    box-shadow: 0 0 16rpx 0 rgba(0, 0, 0, 0.2);
    padding: 0 24rpx;
    position: absolute;
    right: 0;
    top: 60rpx;
}
.er2 .amj .er4 .cxm .by1 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 84rpx;
    justify-content: center;
    width: 192rpx;
}
.er2 .amj .er4 .cxm .by1.u6 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.er2 .amj .er4 .cxm::after {
    border-bottom: 12rpx solid #fff;
    border-left: 12rpx solid transparent;
    border-right: 12rpx solid transparent;
    content: '';
    position: absolute;
    right: 16rpx;
    top: -12rpx;
}
.er2 .amj .b2u {
    height: 104rpx;
    margin-top: 30rpx;
    width: 104rpx;
}
.er2 .amj .am6 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 24rpx;
}
.er2 .br1 {
    background: #fff;
    margin-top: 24rpx;
}
.er2 .br1 .b6 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    padding: 32rpx;
}
.er2 .br1 .b6 .t {
    align-items: center;
    display: flex;
}
.er2 .br1 .b6 .cvy {
    height: 36rpx;
    width: 36rpx;
}
.er2 .br1 .b6 .dl {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    margin-top: 24rpx;
}
.er2 .br1 .els {
    align-items: flex-start;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx 32rpx 24rpx;
}
.er2 .br1 .els .er6 .er7 {
    line-height: 1;
    margin-bottom: 16rpx;
}
.er2 .br1 .els .er6 .er7,
.er2 .br1 .els .er6 .er8 {
    color: #58595b;
    font-size: 30rpx;
    word-break: break-all;
}
.er2 .br1 .els .er6 .er8 {
    line-height: 44rpx;
}
.er2 .br1 .els .er6 .er8 text {
    color: #ff6722;
}
.er2 .br1 .els .er6 .c8n {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    margin-top: 24rpx;
}
.er2 .br1 .els .er6 .c8n .er9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0d49.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.er2 .br1 .els .m4 {
    border-radius: 8rpx;
    height: 116rpx;
    width: 116rpx;
}
.er2 .br1 .c2f {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.er2 .br1 .c2f .er_ {
    align-items: center;
    display: flex;
    font-size: 32rpx;
    justify-content: space-between;
    line-height: 1;
}
.er2 .br1 .c2f .er_ .elu {
    color: #151516;
}
.er2 .br1 .c2f .er_ .er- {
    color: #58595b;
}
.er2 .br1 .c2f .er_ .er- text {
    color: #151516;
}
.er2 .br1 .c2f .esa {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    margin-top: 16rpx;
}
.er2 .br1 .c2f .esa:first-child {
    margin-top: 32rpx;
}
.er2 .br1 .c2f .esa .h {
    border-radius: 8rpx;
    height: 48rpx;
    width: 48rpx;
}
.er2 .br1 .c2f .esa .aiz {
    align-items: center;
    display: flex;
    flex-grow: 1;
    line-height: 28rpx;
    padding-left: 16rpx;
}
.er2 .br1 .c2f .esa .g4 {
    margin-right: 8rpx;
    max-width: 344rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.er2 .esb {
    color: #151516;
    flex-shrink: 0;
    font-size: 32rpx;
    line-height: 1;
    width: 200rpx;
}
.er2 .beq {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
}
.er2 .beq .b7 {
    color: #58595b;
    flex-grow: 1;
    font-size: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.er2 .s- {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 9;
}
.er2 .s- .jr {
    justify-content: space-between;
}
.er2 .s- .jr,
.er2 .s- .jr .btn {
    align-items: center;
    display: flex;
}
.er2 .s- .jr .btn {
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: 0;
    padding: 0;
    width: 340rpx;
}
.er2 .s- .jr .btn.b- {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
.er2 .s- .jr .btn.dnq {
    width: 702rpx;
}
.er2 .s- .jr .btn.b {
    opacity: 0.3;
}
.ci5 {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 56rpx 32rpx 48rpx;
}
.ci5 .apm {
    height: 104rpx;
    width: 104rpx;
}
.ci5 .cvo {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    margin: 48rpx 0;
}
.ci5 .b- {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 516rpx;
}
.b- {
    border: none;
}
.b-::after {
    content: none;
}
.esd {
    background: #fff;
    border-radius: 16rpx;
    padding-top: 48rpx;
    width: 580rpx;
}
.esd .t {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    padding: 0 32rpx;
}
.esd .dl,
.esd .t {
    text-align: center;
}
.esd .dl {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 32rpx;
}
.esd .uo {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #07c160;
    display: flex;
    font-size: 34rpx;
    height: 110rpx;
    justify-content: center;
}
</style>
