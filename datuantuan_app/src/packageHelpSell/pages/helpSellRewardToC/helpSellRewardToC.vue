<template>
    <view>
        <r style="display: contents">
            <el :showHeader="false" title="帮卖龙虎榜"></el>
            <v class="esj" v-if="ownerNickname">
                <v class="he"></v>
                <v class="bww">
                    <v class="bc1">
                        <block v-if="starting">
                            <a src="/static/packageHelpSell/pages/helpSellRewardToC/wx/0138.png" vClass="b2u" :webp="false"></a>
                            <text class="am6">进行中</text>
                        </block>
                        <block v-else-if="unStart">
                            <a src="/static/packageHelpSell/pages/helpSellRewardToC/wx/e6da.png" vClass="b2u" :webp="false"></a>
                            <text class="am6">待开始</text>
                        </block>
                        <block v-else-if="hasReward">
                            <a src="/static/packageHelpSell/pages/helpSellRewardToC/wx/1a47.png" vClass="b2u" :webp="false"></a>
                            <text class="am6">{{ showRewardRank ? '已开奖，恭喜上榜' : '已上榜，奖励结算中' }}</text>
                        </block>
                        <block v-else-if="cancel">
                            <a src="/static/packageHelpSell/pages/helpSellRewardToC/wx/db48.png" vClass="b2u" :webp="false"></a>
                            <text class="am6">供货团长已取消</text>
                        </block>
                        <block v-else>
                            <a src="/static/packageHelpSell/pages/helpSellRewardToC/wx/f2dd.png" vClass="b2u" :webp="false"></a>
                            <text class="am6">已结束</text>
                        </block>
                    </v>
                    <v class="esk esl">
                        <v class="esm">
                            <a src="wx/365b" vClass="btp" :webp="false"></a>
                            供货团长：
                        </v>
                        <v class="esm">
                            <j externalClass="esn" :src="supplierAvatar"></j>
                            <v class="eso">{{ ownerNickname }}</v>
                        </v>
                    </v>
                    <v class="esk" v-if="activityTitle">
                        <v class="esm">
                            <a src="wx/2c5c" vClass="btp" :webp="false"></a>
                            生效团购：
                        </v>
                        <v class="eso">{{ activityTitle }}</v>
                    </v>
                    <v class="esk">
                        <v class="esm">
                            <a src="wx/36e9" vClass="btp" :webp="false"></a>
                            活动时间：
                        </v>
                        <v class="eso">{{ startTimeDesc }}-{{ endTimeDesc }}</v>
                    </v>
                    <v class="dh">
                        <v class="bz6">
                            <v class="g5">¥{{ curGmvYuan }}</v>
                            <v class="dl">
                                当前帮卖金额
                                <a @tap.native="handleTips" src="/static/packageHelpSell/pages/helpSellRewardToC/wx/d4a0.png" vClass="azm" :webp="false"></a>
                            </v>
                        </v>
                        <v class="bz6" v-if="awardIndex === 0">
                            <v class="g5">¥{{ diffAmountYuan }}</v>
                            <v class="dl">距下一阶段还差</v>
                        </v>
                        <v class="bz6" v-else-if="ladderAward">
                            <v class="g5">{{ ladderAward }}</v>
                            <v class="dl">{{ hasReceiveCashReward ? '已' : showRewardRank ? '可' : '预计可' }}领取</v>
                        </v>
                    </v>
                </v>
                <v class="els">
                    <v class="t a6a">
                        <v class="ly"></v>
                        统计时间内帮卖金额
                    </v>
                    <v class="esp">
                        <v class="esq" v-for="(item, index) in ruleList" :key="index">
                            <v class="esr">
                                <v class="er8">
                                    达到
                                    <text>¥{{ item.ladderAmountYuan }}</text>
                                </v>
                            </v>

                            <v class="ess">
                                <v class="er8">
                                    {{ index === 0 ? '可得' : '可升级为' }}
                                    <text>{{ item.ladderAward }}</text>
                                </v>
                            </v>
                        </v>
                    </v>
                    <block v-if="ownerWxAccount">
                        <v class="t">
                            <v class="ly"></v>
                            领奖微信
                        </v>
                        <v class="ccl">
                            {{ ownerWxAccount }}
                            <v @tap.native="handleCopy" class="c-0">复制</v>
                        </v>
                    </block>
                    <block v-if="qrCode">
                        <v class="t">
                            <v class="ly"></v>
                            微信二维码
                            <text>(点击可查看大图)</text>
                        </v>
                        <v class="ccl">
                            <a @tap.native="previewImg" mode="aspectFill" :resizeWidth="174" :src="qrCode" vClass="m4" :webp="false"></a>
                        </v>
                    </block>
                    <block v-if="remark">
                        <v class="t">
                            <v class="ly"></v>
                            备注信息
                        </v>
                        <v class="ccl">{{ remark }}</v>
                    </block>
                </v>
                <v class="est">
                    <v @tap.native="handleLook" class="dp-">
                        <v class="j2">供货团长历史龙虎榜</v>
                        <v class="look-text">查看</v>
                        <v class="b9u"></v>
                    </v>
                    <v @tap.native="handleNoParticipate" class="dp-" v-if="prohibitActivityNoList.length">
                        <v class="j2">不参与帮卖龙虎榜的团</v>
                        <v class="look-text">查看</v>
                        <v class="b9u"></v>
                    </v>
                </v>
                <v class="s-">
                    <v @tap.native="handleToMyAct" class="btn" v-if="helpSellActivityNo">查看我的团</v>
                    <v @tap.native="handleHelpSell" class="btn" v-else-if="starting">去帮卖</v>
                    <block v-if="helpSellActivityNo || starting">
                        <v class="bze" v-if="leftTime">距离开奖还有{{ leftTime }}</v>
                        <v class="bze" v-else-if="copyHelpSellCount">{{ copyHelpSellCount }}人正参赛</v>
                    </block>
                    <t></t>
                </v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../../c');
var a = require('../../$/a5');
var t = require('../../c');
require('../../../n/bh/a');
(0, a.p)({
    pageProperties: t.an,
    awardActId: '',
    userNo: '',
    isGroupLhb: false,
    data: {
        term: '',
        ownerNickname: '',
        supplierAvatar: '',
        ladderAward: '',
        status: null,
        ownerWxAccount: '',
        curGmvYuan: '',
        ladderAmountYuan: '',
        startTimeDesc: '',
        endTimeDesc: '',
        diffAmountYuan: '',
        awardIndex: 0,
        ruleList: [],
        userInfo: {},
        isFirstPage: false,
        prohibitActivityNoList: [],
        activityTitle: '',
        starting: false,
        unStart: false,
        hasReward: false,
        cancel: false,
        activityNo: '',
        remark: '',
        qrCode: '',
        helpSellActivityNo: '',
        copyHelpSellCount: 0,
        leftTime: ''
    },
    onLoad: (0, r._)(function () {
        var that = this;
        var { award_act_id: a, user_no: t, is_group_lhb: i } = that.$query;
        that.awardActId = a;
        that.userNo = t;
        that.isGroupLhb = !!i;
        return (0, r.A)(r.bd, function (n) {
            var d = (0, r.k)(n || {}, 'userNo');
            if ((that.$getCurrentProxyUserNo() || d) === t) {
                (0, r.dz)({
                    url: r.L.helpSellRewardDetail,
                    params: {
                        award_act_id: a,
                        is_group_lhb: i ? '1' : ''
                    }
                });
            } else {
                i ? that.queryGroupRewardDetail() : that.loadRewardActDetail();
            }
        });
    }),
    loadRewardActDetail: (0, r._)(function () {
        var that = this;
        return (0, r.f)(
            that
                .$baseRequest(
                    e(
                        e({}, t.ao),
                        {},
                        {
                            data: {
                                award_act_id: that.awardActId,
                                owner_user_no: that.userNo
                            }
                        }
                    )
                )
                .catch(
                    (0, r._)(function (e) {
                        var { errorMsg: t, errorCode: i } = e;
                        return (0, r.f)(
                            (0, r.aj)({
                                title: t || '请稍后重试~',
                                icon: 'none'
                            }),
                            function () {
                                if (36200 === i) {
                                    (0, r.dz)({
                                        url: r.L.captain,
                                        params: {
                                            user_no: that.userNo
                                        }
                                    });
                                }
                            }
                        );
                    })
                ),
            function (i) {
                if (i && i.result) {
                    var {
                        curGmv: n,
                        ladderAmount: d,
                        startTime: o,
                        endTime: s,
                        awardIndex: l,
                        ruleList: u,
                        status: c,
                        remark: p = '',
                        qrCode: m = '',
                        rewardType: h,
                        ladderAward: w,
                        helpSellCnt: v,
                        alreadyReward: A
                    } = i.result;
                    var N = h === t.ad.CASH;
                    var R = (u || []).map((a) => {
                        var { ladderAward: t } = a;
                        return e(
                            e({}, a),
                            {},
                            {
                                ladderAmountYuan: r.N.price(a.ladderAmount, 100),
                                ladderAward: N ? r.N.price(t, 100) + '元' : t
                            }
                        );
                    });
                    that.setData(
                        e(
                            e({}, i.result),
                            {},
                            {
                                ladderAward: N && w ? r.N.price(w, 100) + '元' : w,
                                curGmvYuan: r.N.price(n, 100),
                                ladderAmountYuan: r.N.price(d, 100),
                                startTimeDesc: r.N.formatTime(o, 'YYYY/MM/dd'),
                                endTimeDesc: r.N.formatTime(s, 'YYYY/MM/dd'),
                                diffAmountYuan: 0 === l ? r.N.price(d - n, 100) : '',
                                ruleList: R,
                                starting: c === t.R.start,
                                unStart: c === t.R.unStart,
                                hasReward: (c === t.R.end || c === t.R.close) && 0 !== l,
                                hasReceiveCashReward: A,
                                showRewardRank: A || (c === t.R.end && !N),
                                cancel: c === t.R.cacnel,
                                remark: p,
                                qrCode: m,
                                copyHelpSellCount: v,
                                leftTime: that.getLeftTimeStr(s)
                            }
                        )
                    );
                }
            }
        );
    }),
    getLeftTimeStr(e) {
        var a = (0, r.am)() / 1000;
        var t = Math.max(e - a, 0);
        if (t > 259200 || t < 3600) {
            return '';
        }
        var i = Math.floor(t / 3600) % 24;
        var n = Math.floor(t / 86400);
        return (n ? n + '天' : '') + (i ? i + '小时' : '');
    },
    queryGroupRewardDetail: (0, r._)(function () {
        var that = this;
        return (0, r.f)(
            that
                .$baseRequest(
                    e(
                        e({}, t.ap),
                        {},
                        {
                            data: {
                                dragon_tiger_sn: that.awardActId
                            }
                        }
                    )
                )
                .catch((e) => {
                    var { errorMsg: t, errorCode: i } = e;
                    260770003 === i
                        ? (0, r.dz)({
                              url: r.L.index
                          })
                        : that.$showToast({
                              title: t || '请稍后重试~'
                          });
                }),
            function (i) {
                if (i && i.result) {
                    var {
                        nextStageGmv: n,
                        curHelpSellGmv: d,
                        missions: o,
                        ownerWxAccount: s,
                        status: l,
                        supplierNickname: u,
                        supplierAvatar: c,
                        activityTitle: p,
                        activityNo: m,
                        remark: h,
                        qrCode: w = '',
                        copyHelpSellCount: v,
                        helpSellActivityNo: A,
                        endTimestamp: N = 0,
                        startTimestamp: R,
                        rewardType: f,
                        curRewardDesc: y,
                        canReward: T
                    } = i.result;
                    var _ = 0;
                    var C = f === t.ad.CASH;
                    var L = (o || []).map((a, i) => {
                        var { targetGmv: n = 0, rewardAmount: o, rewardDesc: s = '', rewardType: l } = a;
                        var u = r.N.price(o, 100);
                        var c = l === t.ad.CUSTOM ? s : u + '元';
                        if (d >= n) {
                            _++;
                        }
                        return e(
                            e({}, a),
                            {},
                            {
                                index: i + 1,
                                ladderAmountYuan: r.N.price(n, 100),
                                ladderAward: c
                            }
                        );
                    });
                    var Y = (l === t.R.end || l === t.R.close) && 0 !== _;
                    that.setData({
                        status: l,
                        startTimeDesc: r.N.formatTime(R / 1000, 'YYYY/MM/dd'),
                        endTimeDesc: r.N.formatTime(N / 1000, 'YYYY/MM/dd'),
                        curGmvYuan: r.N.price(d, 100),
                        awardIndex: _,
                        ladderAward: C ? r.N.price(y, 100) + '元' : y,
                        diffAmountYuan: 0 === _ ? r.N.price(n, 100) : '',
                        ownerWxAccount: s,
                        ownerNickname: u,
                        supplierAvatar: c,
                        activityTitle: p,
                        ruleList: L,
                        starting: l === t.R.start,
                        unStart: l === t.R.unStart,
                        hasReward: Y,
                        showRewardRank: Y && !T,
                        hasReceiveCashReward: l === t.R.end,
                        cancel: l === t.R.cacnel,
                        activityNo: m,
                        remark: h,
                        qrCode: w,
                        copyHelpSellCount: v,
                        helpSellActivityNo: A,
                        leftTime: that.getLeftTimeStr(N / 1000)
                    });
                }
            }
        );
    }),
    handleCopy() {
        var { ownerWxAccount: e } = this;
        (0, r.P)({
            data: e
        });
    },
    handleToMyAct() {
        (0, r.O)({
            url: r.L.chainDetail,
            params: {
                collection_activity_no: this.helpSellActivityNo
            }
        });
    },
    handleHelpSell() {
        var e;
        var a;
        var { activityNo: t } = this;
        this.isGroupLhb
            ? 'ktt_activity' === (null === (a = null === (e = this.$currentPage.$referPage) || void 0 === e ? void 0 : e.pageProperties) || void 0 === a ? void 0 : a.page_name)
                ? (0, r.dy)()
                : (0, r.O)({
                      url: r.L.activity,
                      params: {
                          collection_activity_no: t
                      }
                  })
            : (0, r.O)({
                  url: r.L.partCommissionManage,
                  params: {
                      user_no: this.userNo
                  }
              });
    },
    handleLook() {
        this.$eventChannel.cancel(225);
        this.$eventChannel.once(225, (e) => {
            var { userNo: r, awardActId: a, isGroupLhb: t } = e;
            this.awardActId = a;
            this.userNo = r;
            this.isGroupLhb = t;
            t ? this.queryGroupRewardDetail() : this.loadRewardActDetail();
        });
        (0, r.O)({
            url: r.L.lhbRecordToC,
            params: {
                award_act_id: this.awardActId,
                user_no: this.userNo
            }
        });
    },
    handleTips() {
        this.$showModal({
            content: '活动期间截止当天0点的为团长帮卖的金额',
            showCancel: false,
            confirmText: '知道了'
        });
    },
    handleNoParticipate() {
        this.$eventChannel.cancel(249);
        this.$eventChannel.emitPromise(249, {
            selectList: this.prohibitActivityNoList
        });
        (0, r.O)({
            url: r.L.noParticipateLhb
        });
    },
    previewImg() {
        var e = (0, r.$)(this.qrCode);
        r.w.previewImage({
            current: e,
            urls: [e]
        });
    }
});
</script>
<style>
.esj,
page {
    background: #07c160;
}
.esj {
    padding-bottom: 162rpx;
}
.esj .he {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7dda.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 520rpx;
    width: 750rpx;
}
.esj .bww {
    background: #fff;
    border-radius: 16rpx;
    flex-direction: column;
    margin: -48rpx auto 0;
    padding: 40rpx 24rpx 24rpx;
    width: 718rpx;
}
.esj .bww,
.esj .bww .bc1 {
    align-items: center;
    display: flex;
}
.esj .bww .bc1 {
    color: #151516;
    font-size: 38rpx;
    font-weight: 700;
    line-height: 1;
}
.esj .bww .bc1 .b2u {
    height: 64rpx;
    margin-right: 16rpx;
    width: 64rpx;
}
.esj .bww .esk {
    align-items: center;
    color: #151516;
    display: flex;
    justify-content: space-between;
    margin-top: 18rpx;
    width: 100%;
}
.esj .bww .esk.esl {
    margin-top: 40rpx;
}
.esj .bww .esk .esm {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
}
.esj .bww .esk .esm .btp {
    height: 40rpx;
    margin-right: 12rpx;
    width: 40rpx;
}
.esj .bww .esk .esm .esn {
    border-radius: 50%;
    height: 44rpx;
    margin-right: 8rpx;
    width: 44rpx;
}
.esj .bww .esk .eso {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.esj .dh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7b26.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 164rpx;
    margin-top: 32rpx;
    width: 670rpx;
}
.esj .dh,
.esj .dh .bz6 {
    align-items: center;
    display: flex;
}
.esj .dh .bz6 {
    flex-direction: column;
    justify-content: center;
    padding: 0 32rpx;
    width: 334rpx;
}
.esj .dh .bz6 .g5 {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 1;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.esj .dh .bz6 .dl {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    margin-top: 16rpx;
}
.esj .dh .bz6 .dl .azm {
    height: 26rpx;
    margin-left: 8rpx;
    width: 26rpx;
}
.esj .els {
    background: #fff;
    border-radius: 16rpx;
    margin: 16rpx auto 0;
    padding: 40rpx 24rpx;
    width: 718rpx;
}
.esj .els .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 40rpx;
}
.esj .els .t.a6a {
    margin-top: 0;
}
.esj .els .t .ly {
    background: var(--theme-color-green, #07c160);
    border-radius: 50%;
    height: 8rpx;
    margin-right: 16rpx;
    width: 8rpx;
}
.esj .els .t text {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    margin-left: 4rpx;
}
.esj .els .esp {
    background: rgba(0, 0, 0, 0.02);
    border: 2rpx solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-left: 24rpx;
    margin-top: 24rpx;
    overflow: hidden;
    width: 644rpx;
}
.esj .els .esp .esq {
    align-items: stretch;
    border-top: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.esj .els .esp .esq:first-child {
    border-top: none;
}
.esj .els .esp .esq .esr,
.esj .els .esp .esq .ess {
    align-items: center;
    display: flex;
    padding: 0 24rpx;
}
.esj .els .esp .esq .esr {
    flex-shrink: 0;
    width: 230rpx;
}
.esj .els .esp .esq .ess {
    background: #fff;
    flex-grow: 1;
    padding: 14rpx 24rpx;
}
.esj .els .esp .esq .er8 {
    color: #151516;
    font-size: 26rpx;
    line-height: 36rpx;
    word-break: break-all;
}
.esj .els .esp .esq .er8 text {
    color: #ff6722;
}
.esj .els .ccl {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 20rpx;
    padding-left: 24rpx;
}
.esj .els .ccl .c-0 {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 18rpx;
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
    padding: 6rpx 12rpx;
}
.esj .els .ccl .m4 {
    border-radius: 8rpx;
    height: 116rpx;
    width: 116rpx;
}
.esj .est {
    background: #fff;
    border-radius: 16rpx;
    margin: 16rpx auto 0;
    width: 718rpx;
}
.esj .dp- {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 1;
    padding: 0 24rpx;
}
.esj .dp-:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.esj .dp- .j2 {
    color: #151516;
    flex-grow: 1;
}
.esj .dp- .b9u {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1917.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.esj .s- {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 9;
}
.esj .s- .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.esj .s- .btn,
.esj .s- .bze {
    align-items: center;
    color: #fff;
}
.esj .s- .bze {
    background: #fa5151;
    border-radius: 0 8rpx 0 8rpx;
    display: inline-flex;
    font-size: 20rpx;
    height: 32rpx;
    line-height: 1;
    padding: 0 8rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
}
</style>
