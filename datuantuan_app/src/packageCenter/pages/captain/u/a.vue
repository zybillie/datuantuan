<template>
    <view>
        <v class="hlx">
            <v class="bhv">
                <v class="awl">
                    <a src="/static/packageCenter/pages/captain/u/wx/1b48.png" vClass="hly"></a>
                </v>
                <v class="awm">
                    <v class="fl2">
                        <v class="hlz">{{ captainData.nickName }}</v>
                        <v class="hl0">
                            <v @tap.native="goToChat" class="btn a13">
                                <a src="/static/packageCenter/pages/captain/u/wx/ed40.png" vClass="gp"></a>
                                <text>客服</text>
                                <v class="nl" v-if="chatRedPointValue"></v>
                            </v>
                            <v @tap.native="Cm" class="btn ap2" v-if="isSelf || isAdmin">
                                <a src="/static/packageCenter/pages/captain/u/wx/8726.png" vClass="gp"></a>
                                <text>编辑</text>
                            </v>
                            <block v-else>
                                <bp
                                    needPendingAfterFollow
                                    :autoFollow="autoFollow"
                                    @onSubscribeChange="handleSubscribeChange"
                                    :followTrackingEle="followTrackingEle"
                                    :isFollow="hasFollow"
                                    :loadCaptainInfoFinish="loadCaptainInfoFinish"
                                    :locationSubscribeMessage="$gray.locationSubscribeMessage"
                                    :refSubCodeNo="refSubCodeNo"
                                    useExternal="0"
                                    :userNo="captainData.userNo"
                                >
                                    <v :class="'btn subs ' + (hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? 'co2' : '')">
                                        <a
                                            src="/static/packageCenter/pages/captain/u/wx/bbf3.png"
                                            vClass="gp"
                                            v-if="!(hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true))"
                                        ></a>
                                        <text>{{ hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? '已订阅' : '订阅' }}</text>
                                    </v>
                                </bp>
                                <i8
                                    @onSubscribeChange="handleSubscribeChange"
                                    @updateSubscribeRedpacketInfo="updateSubscribeRedpacketInfo"
                                    :followTrackingEle="followTrackingEle"
                                    :isFollow="hasFollow"
                                    :storageKey="followToastCenterKey"
                                    :subscribeChange="subscribeChange"
                                    :userNo="captainData.userNo"
                                    v-if="captainData.userNo"
                                ></i8>
                            </block>
                        </v>
                    </v>
                    <v class="abi">供应链精选爆款，高额帮卖佣金</v>
                </v>
            </v>
            <v class="hl1">
                <a src="/static/packageCenter/pages/captain/u/wx/0444.png" vClass="hl2"></a>
            </v>
            <v class="h5" v-if="isSelf || isAdmin">
                <v class="hkg hkh">
                    <v class="hki">
                        <v @tap.native="handleToHelpSell" class="e1o">
                            <a :src="captainData.showSupplyIntro ? imgUtil.getCDNImgURL('wx/4c32') : imgUtil.getCDNImgURL('wx/f94a')" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">{{ captainData.showSupplyIntro ? '帮卖介绍' : '团长介绍' }}</v>
                                <v class="abi">让团员更信任你</v>
                            </v>
                        </v>
                        <v class="_w"></v>
                        <v @tap.native="lb" class="hkj">
                            <a src="/static/packageCenter/pages/captain/u/wx/9ca6.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">团员晒单({{ total }})</v>
                                <v class="abi">看看大家的评价</v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="C5" class="hko" v-if="showXcMaterialEntry">
                        <v class="t">我的相册素材号</v>
                        <v class="ev"></v>
                    </v>
                </v>
            </v>
            <v class="h5" v-else-if="isHelpSell">
                <v class="hkg">
                    <v class="hki">
                        <v @tap.native="C6" class="e1o">
                            <a src="/static/packageCenter/pages/captain/u/wx/f94a.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">供货团长详请</v>
                                <v class="abi">官方货源 高佣金</v>
                            </v>
                        </v>
                        <v class="_w"></v>
                        <v @tap.native="lb" class="hkj">
                            <a src="/static/packageCenter/pages/captain/u/wx/9ca6.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">团员晒单({{ total }})</v>
                                <v class="abi">看看大家的评价</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="h5" v-else-if="captainData.showHelpSellSection">
                <v class="hkg hkh">
                    <v class="hki">
                        <v @tap.native="handleToHelpSell" class="e1o" v-if="captainData.showSupplyIntro">
                            <a src="/static/packageCenter/pages/captain/u/wx/4c32.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">申请帮卖</v>
                                <v class="abi">官方货源 高佣金</v>
                            </v>
                        </v>
                        <v class="_w" v-if="captainData.showSupplyIntro"></v>
                        <v @tap.native="lb" class="hkj">
                            <a src="/static/packageCenter/pages/captain/u/wx/9ca6.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">团员晒单({{ total }})</v>
                                <v class="abi">看看大家的评价</v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="C5" class="hko" v-if="showXcMaterialEntry">
                        <v class="t">我的相册素材号</v>
                        <v class="ev"></v>
                    </v>
                </v>
            </v>
            <v class="h5" v-else-if="captainData.showCaptainIntroSection || total">
                <v class="hkg">
                    <v class="hki">
                        <v @tap.native="handleToHelpSell" class="e1o" v-if="captainData.showCaptainIntro">
                            <a src="/static/packageCenter/pages/captain/u/wx/f94a.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">团长介绍</v>
                                <v class="abi">官方团队 值得信赖</v>
                            </v>
                        </v>
                        <v class="_w" v-if="captainData.showCaptainIntro"></v>
                        <v @tap.native="lb" class="hkj">
                            <a src="/static/packageCenter/pages/captain/u/wx/9ca6.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">团员晒单({{ total }})</v>
                                <v class="abi">看看大家的评价</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </v>
        <i customWXTitleSlot overDialog wxModal id="xc_apply_help_sell">
            <v class="xc-modal-title">申请成为帮卖团长</v>
            <v class="xc-modal-title">即可查看团长素材号内容</v>
        </i>
        <i customWXTitleSlot overDialog wxModal id="xc_unlock_help_sell">
            <v class="xc-modal-title">帮卖团长完成1单</v>
            <v class="xc-modal-title">可解锁团长相册素材</v>
        </i>
    </view>
</template>

<script>
import bp from '../../../../e/bf/a';
import i8 from '../../../../activityAsy/a/f';
import __wtu_imp_i from '../../../../e/cl/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../$/gw');
var a = require('../../../$/ar');
(0, e.p)({
    b: [e.v],
    p: {
        loadCaptainInfoFinish: [2, false],
        isSelf: [2, false],
        isAdmin: [2, false],
        captainData: [
            3,
            {},
            function (e) {
                if (e.userNo && this.loadCaptainInfoFinish) {
                    if (this._lastCaptainUserNo === e.userNo) {
                        return;
                    }
                    this._lastCaptainUserNo = e.userNo;
                    this.C3();
                    this.C4({
                        ownerUserNo: e.userNo
                    });
                }
            }
        ],
        followTrackingEle: [0, ''],
        autoFollow: [2, false],
        refSubCodeNo: [0, ''],
        hasFollow: [2, false],
        followToastCenterKey: [0, ''],
        isHelpSell: [2, false],
        canApplyHelpSell: [2, false],
        helpSellApplyIsUnderReview: [2, false],
        chatRedPointValue: [1, 0],
        total: [1, 0]
    },
    d: {
        showXcMaterialEntry: false,
        $gray: {
            locationSubscribeMessage: false
        },
        _lastCaptainUserNo: ''
    },
    m: {
        goToChat() {
            this.t('go2Chat');
        },
        Cm() {
            this.t('go2Edit');
        },
        handleSubscribeChange(t) {
            var { isFollow: a } = (0, e.g)(t);
            this.s({
                subscribeChange: true
            });
            this.t('onSubscribeChange', {
                isFollow: a
            });
        },
        updateSubscribeRedpacketInfo(t) {
            var { canReceiveSubscribeCoupon: a, subscribeRedPacketInfo: s, showSubscribeRedpacketDialog: o } = (0, e.g)(t);
            this.t('onSetRedPacketInfo', {
                canReceiveSubscribeCoupon: a,
                subscribeRedPacketInfo: s,
                showSubscribeRedpacketDialog: o
            });
        },
        C3() {
            this.$baseRequest({
                url: '/api/ktt_gateway/moments/show_moments_entry',
                $c: true,
                $e: true,
                data: {
                    owner_user_no: this.captainData.userNo
                }
            }).then((e) => {
                var {
                    result: { result: t }
                } = e;
                if (t) {
                    this.s({
                        showXcMaterialEntry: true
                    });
                }
            });
        },
        C4: (0, e._)(function (t) {
            var { activityNo: a = '', ownerUserNo: s = '' } = t;
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/order_comments/user/comments_entry',
                        $s: true,
                        $c: true,
                        $e: true,
                        logFilter: e.a2,
                        data: {
                            activityNo: a,
                            ownerUserNo: s,
                            showType: e.a3.ALL
                        }
                    })
                    .catch(e.e),
                function (e) {
                    var t = e ? e.result : {};
                    var { total: a } = t;
                    that.s({
                        total: a || 0
                    });
                    that.t('cacheCompData', {
                        name: 'officialAccountHeader',
                        data: {
                            total: that.total
                        }
                    });
                }
            );
        }),
        handleToHelpSell() {
            var { isSelf: t, captainData: a } = this;
            var { showCaptainIntro: s = false, showSupplyIntro: o = false } = a || {};
            t
                ? (0, e.O)(
                      s || o
                          ? {
                                url: e.L.helpSellIntroduceToC,
                                params: {
                                    user_no: a.userNo,
                                    intro_show_type: this.Dl()
                                }
                            }
                          : {
                                url: o ? e.L.selfIntroduceSet : e.L.helpSellIntroduce,
                                params: {
                                    user_no: a.userNo
                                }
                            }
                  )
                : (s || o) &&
                  (0, e.O)({
                      url: e.L.helpSellIntroduceToC,
                      params: {
                          user_no: a.userNo,
                          intro_show_type: this.Dl(),
                          hide_recommend_btn: '1'
                      }
                  });
        },
        Dl() {
            var { showCaptainIntro: e = false, showSupplyIntro: a = false } = this.captainData || {};
            return e && a ? t.I.BOTH : e ? t.I.SELF : a ? t.I.HELPSELL : t.I.NO_INCOMING;
        },
        lb() {
            var { captainData: t } = this;
            this.$click({
                page_el_sn: a.c.postCardEntry
            });
            (0, e.O)({
                url: e.L.postList,
                params: {
                    owner_user_no: t.userNo
                }
            });
        },
        _toXcPersonalCenter() {
            var { captainData: t } = this;
            (0, e.O)({
                url: e.L.xcPersonalCenter,
                params: {
                    user_no: t.userNo
                }
            });
        },
        _applyHelpSell() {
            this.$impr({
                page_el_sn: 5605501
            });
            this.$showModal({
                id: 'xc_apply_help_sell',
                confirmText: '立即申请'
            }).then((e) => {
                var { confirm: t } = e;
                if (t) {
                    this.handleToHelpSell();
                }
            });
        },
        C5() {
            var { isSelf: t, isAdmin: a, isHelpSell: s, captainData: o, helpSellApplyIsUnderReview: r } = this;
            var i = o.userNo;
            this.$click({
                page_el_sn: t ? 5597111 : 5597112
            });
            return t || a
                ? this._toXcPersonalCenter()
                : r
                ? void (0, e.h)({
                      title: '团长审核中，请耐心等待',
                      icon: 'none'
                  })
                : s
                ? void this.$baseRequest({
                      url: '/api/ktt_gateway/moments/moments_entry_status',
                      $c: true,
                      data: {
                          owner_user_no: i
                      }
                  }).then((e) => {
                      var {
                          result: { show: t, reason: a }
                      } = e;
                      return t
                          ? this._toXcPersonalCenter()
                          : 2 === a
                          ? (this.$impr({
                                page_el_sn: 5605502
                            }),
                            this.$showModal({
                                id: 'xc_unlock_help_sell',
                                confirmText: '去帮卖'
                            }).then((e) => {
                                var { confirm: t } = e;
                                if (t) {
                                    this.t('onHelpSell');
                                }
                            }))
                          : 3 === a
                          ? this._applyHelpSell()
                          : void 0;
                  })
                : this._applyHelpSell();
        },
        C6() {
            (0, e.O)({
                url: e.L.partCommissionManage,
                params: {
                    user_no: this.captainData.userNo
                }
            });
        }
    }
});
</script>
<style>
.hlx {
    background-color: #07c160;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6d23.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    padding-bottom: 24rpx;
    padding-top: 190rpx;
}
.hlx .bhv {
    align-items: center;
    display: flex;
    padding: 0 24rpx;
}
.hlx .awl {
    margin-right: -44rpx;
}
.hlx .awl .hly {
    height: 172rpx;
    width: 200rpx;
}
.hlx .awm {
    flex-grow: 1;
    position: relative;
}
.hlx .awm .fl2 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    position: relative;
    top: -10rpx;
}
.hlx .awm .hlz {
    color: #fffbe0;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    max-width: 336rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.hlx .awm .hl0 {
    align-items: center;
    display: flex;
}
.hlx .awm .hl0 .a13 {
    line-height: 1;
    margin-right: 12rpx;
    position: relative;
}
.hlx .awm .hl0 .a13 .gp {
    height: 24rpx;
    margin-right: 4rpx;
    width: 24rpx;
}
.hlx .awm .hl0 .a13 .nl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9938.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 18rpx;
    position: absolute;
    right: -6rpx;
    top: -6rpx;
    width: 18rpx;
}
.hlx .awm .hl0 .btn {
    align-items: center;
    border: 1px solid rgba(255, 251, 221, 0.5);
    border-radius: 8rpx;
    color: #fef9d4;
    display: flex;
    font-size: 24rpx;
    height: 44rpx;
    justify-content: center;
    line-height: 1;
    width: 96rpx;
}
.hlx .awm .hl0 .btn .gp {
    height: 28rpx;
    width: 28rpx;
}
.hlx .awm .hl0 .co2 {
    opacity: 0.8;
}
.hlx .awm .abi {
    color: #fffbdd;
    font-size: 24rpx;
}
.hlx .hl1 {
    height: 248rpx;
    margin: 0 24rpx;
}
.hlx .hl1 .hl2 {
    height: 100%;
    width: 100%;
}
.hlx .h5 {
    background-color: #07c160;
    padding: 24rpx 24rpx 0;
}
.hlx .h5 .hkg {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 16rpx 24rpx;
}
.hlx .h5 .hkg.hkh {
    padding: 14rpx 24rpx 24rpx;
}
.hlx .h5 .hki {
    align-items: center;
    display: flex;
    height: 104rpx;
}
.hlx .h5 .gp {
    height: 80rpx;
    width: 80rpx;
}
.hlx .h5 ._w {
    background: rgba(0, 0, 0, 0.08);
    height: 40rpx;
    margin: 0 14rpx;
    width: 1px;
}
.hlx .h5 .e1o,
.hlx .h5 .hkj {
    align-items: center;
    display: flex;
    flex-grow: 1;
    height: 100%;
    width: 312rpx;
}
.hlx .h5 .hkj {
    padding-left: 24rpx;
}
.hlx .h5 .hkm {
    color: #151516;
    margin-left: 12rpx;
}
.hlx .h5 .hkm .t {
    font-size: 28rpx;
    line-height: 1;
}
.hlx .h5 .hkm .abi {
    color: #9c9c9c;
}
.hlx .h5 .hkm .abi,
.hlx .h5 .hko {
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.hlx .h5 .hko {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    height: 72rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.hlx .h5 .hko .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5d43.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    transform: rotate(-90deg);
    width: 28rpx;
}
</style>
