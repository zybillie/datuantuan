<template>
    <view>
        <v :class="'f8f ' + ($isAcgTheme ? 'gc' : '')">
            <v class="hj1"></v>
            <v @tap.native="Cw" class="hj3" v-if="captainData.captainIntroStatus === EditStatus.COMPLETE || isSelf || isAdmin">
                <v class="hj4">{{ (isSelf || isAdmin) && !captainData.publicCaptainTextPreview && !captainData.showCaptainIntro ? '填写企业介绍' : '企业介绍' }}</v>
                <v class="hj5"></v>
            </v>
            <v class="hj6">
                <v class="hj7"></v>
                <v class="hj8">
                    <v class="hj9">
                        <a :src="captainData.avatar" vClass="g3"></a>
                        <v class="hj_">
                            <v class="hj-">
                                <v class="amt">{{ captainData.nickName }}</v>
                                <a src="wx/297a" vClass="adj"></a>
                            </v>
                            <v class="c06" v-if="captainData.followerCount || captainData.orderCount">
                                <v class="hkb">
                                    成员
                                    <text>{{ captainData.followerCount }}</text>
                                    <text class="ka" v-if="captainData.followerCount >= 10 && !isSelf && !isAdmin">+</text>
                                </v>
                                <block v-if="captainData.orderCount">
                                    <v class="_w"></v>
                                    <v class="hka">
                                        跟团人次
                                        <text>{{ captainData.orderCount }}</text>
                                        <text class="ka" v-if="captainData.orderCount >= 10 && !isSelf && !isAdmin">+</text>
                                    </v>
                                </block>
                            </v>
                            <v class="hkd">
                                <v @tap.native="Cm" class="hkc" v-if="isSelf || isAdmin">编辑主页</v>
                                <v class="g12" v-else>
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
                                        <v :class="'oc ' + (hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? 'co2' : 'ee')">
                                            <v class="co1" v-if="!(hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true))"></v>
                                            <text>
                                                {{ hasFollow && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? '已订阅' : '订阅' }}
                                            </text>
                                        </v>
                                    </bp>
                                    <i8
                                        shortSubscribeTip
                                        @onSubscribeChange="handleSubscribeChange"
                                        @updateSubscribeRedpacketInfo="updateSubscribeRedpacketInfo"
                                        :followTrackingEle="followTrackingEle"
                                        :isFollow="hasFollow"
                                        position="left"
                                        :storageKey="followToastCenterKey"
                                        :subscribeChange="subscribeChange"
                                        :userNo="captainData.userNo"
                                        v-if="captainData.userNo"
                                    ></i8>
                                </v>
                                <v class="hke">
                                    <v @tap.native="goToChat" class="a13"></v>
                                </v>
                                <v class="hke">
                                    <v @tap.native="createPoster" class="bdx"></v>
                                </v>
                                <v class="hke">
                                    <v class="hj2"></v>
                                    <button class="hkf" data-share-position="topshare" openType="share"></button>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="c0o" v-if="(wordMouthInfo && wordMouthInfo.markId) || (pointMallEntryInfo.visible && !captainData.showHelpSellSection) || showHelpSellBtn">
                    <jn
                        isBrand
                        @goToMyMemberCard="handleGoMyMemberCard"
                        @goToPointMall="goToPointMall"
                        @showRecommendDialog="showRecommendDialog"
                        :hidePositiveInfo="hidePositiveInfo"
                        :isB="isAdmin || isSelf"
                        :isHelpSell="isHelpSell && !isAdmin"
                        :isSelf="isSelf"
                        :markExtInfo="captainData.markExtInfo"
                        :pointMallEntryInfo="pointMallEntryInfo"
                        :showHelpSellBtn="showHelpSellBtn"
                        :userNo="captainData.userNo"
                        :vipEntryInfo="vipEntryInfo"
                    ></jn>
                </v>
            </v>
            <v class="h5" v-if="isSelf || isAdmin">
                <v class="hkg hkh">
                    <v class="hki">
                        <v @tap.native="handleToHelpSell" class="e1o">
                            <a src="/static/packageCenter/pages/captain/d/wx/4c32.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">{{ captainData.introTextPreview ? '帮卖介绍' : '填写帮卖介绍' }}</v>
                                <v class="abi">让团员更信任你</v>
                            </v>
                        </v>
                        <v class="_w"></v>
                        <v @tap.native="lb" class="hkj">
                            <a src="/static/packageCenter/pages/captain/d/wx/9ca6.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">团员晒单</v>
                                <v class="abi">看看大家的评价</v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="C5" class="hko" v-if="showXcMaterialEntry">
                        <v class="t">{{ isSelf || isAdmin ? '我的相册素材号' : 'TA的相册素材号' }}</v>
                        <v class="ev"></v>
                    </v>
                </v>
            </v>
            <v class="h5" v-else-if="isHelpSell">
                <v class="hkg">
                    <v class="hki">
                        <v @tap.native="C6" class="e1o">
                            <a src="/static/packageCenter/pages/captain/d/wx/f94a.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">供货团长详请</v>
                                <v class="abi">官方货源 高佣金</v>
                            </v>
                        </v>
                        <v class="_w"></v>
                        <v @tap.native="lb" class="hkj">
                            <a src="/static/packageCenter/pages/captain/d/wx/9ca6.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">团员晒单</v>
                                <v class="abi">看看大家的评价</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="h5" v-else-if="captainData.showHelpSellSection">
                <v :class="'hkg ' + (showXcMaterialEntry ? 'hkh' : '') + ' '">
                    <v class="hki">
                        <v @tap.native="handleToHelpSell" @tap.native.stop.prevent="handleToHelpSell" class="e1o" v-if="captainData.showSupplyIntro">
                            <a src="/static/packageCenter/pages/captain/d/wx/4c32.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="hkn">
                                    <v class="t">申请帮卖</v>
                                    <v class="a28" v-if="helpSellApplyIsUnderReview"></v>
                                </v>
                                <v class="abi">官方货源 高佣金</v>
                            </v>
                        </v>
                        <v class="_w" v-if="captainData.showSupplyIntro"></v>
                        <v @tap.native="lb" class="hkj">
                            <a src="/static/packageCenter/pages/captain/d/wx/9ca6.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">团员晒单</v>
                                <v class="abi">看看大家的评价</v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="C5" class="hko" v-if="showXcMaterialEntry">
                        <v class="t">{{ isSelf || isAdmin ? '我的相册素材号' : 'TA的相册素材号' }}</v>
                        <v class="ev"></v>
                    </v>
                </v>
            </v>
            <v class="h5" v-else-if="captainData.showCaptainIntroSection || total">
                <v class="hkg">
                    <v class="hki">
                        <v @tap.native="handleToMall" class="e1o" v-if="hasMallEntrance">
                            <a src="/static/packageCenter/pages/captain/d/wx/58d6.png" vClass="gp"></a>
                            <v class="hkm">
                                <v class="t">TA的店铺</v>
                                <v class="abi">查看更多好货</v>
                            </v>
                        </v>
                        <v class="_w" v-if="hasMallEntrance"></v>
                        <v @tap.native="lb" :class="'hkj ' + (hasMallEntrance ? '' : 'hkk')">
                            <v class="hkl">
                                <a src="/static/packageCenter/pages/captain/d/wx/9ca6.png" vClass="gp"></a>
                                <v class="hkm">
                                    <v class="t">团员晒单</v>
                                    <v class="abi">看看大家的评价</v>
                                </v>
                            </v>
                            <v class="fx" v-if="!hasMallEntrance">
                                <a :src="item.url" vClass="a0n" v-if="index < 3" v-for="(item, index) in commentsList[0].commentsInfo.elementsInfo" :key="index"></a>
                                <v class="ev"></v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="be0" v-if="captainData.userNo && isSelf">
                <cs isBrandHeader refresh guideContainerStyle="margin-top: 20rpx" :publicNumber="ACTION_PROP.CAPTAIN" :userNo="captainData.userNo"></cs>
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
import cs from '../../../../mainAsy/a/ci';
import bp from '../../../../e/bf/a';
import i8 from '../../../../activityAsy/a/f';
import i from '../../../../e/cl/b';
import jn from '../../../$/ey';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../$/gv');
var a = require('../../../$/gw');
var s = require('../../../$/ar');
(0, e.p)({
    b: [e.v],
    p: {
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
        loadCaptainInfoFinish: [2, false],
        hasFollow: [2, false],
        autoFollow: [2, false],
        showHelpSellBtn: [2, false],
        wordMouthInfo: [3, {}],
        refSubCodeNo: [0, ''],
        vipEntryInfo: [3, {}],
        hasMallEntrance: [2, false],
        isB: [2, false],
        isAdmin: [2, false],
        pointMallEntryInfo: [3, {}],
        hidePositiveInfo: [3, {}],
        isHelpSell: [2, false],
        isSelf: [2, false],
        helpSellApplyIsUnderReview: [2, false],
        followTrackingEle: [0, ''],
        followToastCenterKey: [0, ''],
        canApplyHelpSell: [2, false],
        chatRedPointValue: [1, 0],
        showXcMaterialEntry: [2, false],
        total: [1, 0],
        commentsList: [4, []]
    },
    d: {
        ACTION_PROP: e.bJ,
        EditStatus: t.E,
        auditHelpSell: false,
        $gray: {
            locationSubscribeMessage: false
        },
        _lastCaptainUserNo: ''
    },
    m: {
        createPoster() {
            this.t('createPoster');
        },
        goToPointMall() {
            this.t('goToPointMall');
        },
        handleGoMyMemberCard() {
            this.t('goToMyMemberCard');
        },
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
                method: 'POST',
                $c: true,
                $e: true,
                data: {
                    owner_user_no: this.captainData.userNo
                }
            }).then((e) => {
                var {
                    result: { result: t }
                } = e;
                this.s({
                    showXcMaterialEntry: t
                });
                this.t('cacheCompData', {
                    name: 'brandHeader',
                    data: {
                        showXcMaterialEntry: this.showXcMaterialEntry
                    }
                });
            });
        },
        showRecommendDialog() {
            this.t('showRecommendDialog');
        },
        C4: (0, e._)(function (t) {
            var { activityNo: a = '', ownerUserNo: s = '' } = t;
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/order_comments/user/comments_entry',
                        method: 'POST',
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
                    var { total: a, commentsList: s } = t || {};
                    that.s({
                        total: a || 0,
                        commentsList: s
                    });
                    that.t('cacheCompData', {
                        name: 'brandHeader',
                        data: {
                            total: that.total,
                            commentsList: that.commentsList
                        }
                    });
                }
            );
        }),
        showApplyToast() {
            (0, e.h)({
                title: '团长审核中，请耐心等待',
                icon: 'none'
            });
        },
        handleToMall() {
            this.t('handleToMall');
        },
        Cw() {
            this.$click({
                page_el_sn: 5580887
            });
            var { captainData: s, isSelf: o, isAdmin: i } = this;
            var { userNo: r, captainIntroStatus: l } = s;
            o || i
                ? (0, e.O)({
                      url: l === t.E.COMPLETE ? e.L.helpSellIntroduceToC : e.L.selfIntroduceSet,
                      params: {
                          user_no: r,
                          intro_show_type: a.I.SELF,
                          title: '企业介绍',
                          is_brand: '1'
                      }
                  })
                : l === t.E.COMPLETE &&
                  (0, e.O)({
                      url: e.L.helpSellIntroduceToC,
                      params: {
                          user_no: r,
                          intro_show_type: a.I.SELF,
                          title: '企业介绍',
                          is_brand: '1'
                      }
                  });
        },
        handleToHelpSell() {
            var { captainData: t, isSelf: s, isAdmin: o } = this;
            if ((null == t ? void 0 : t.showSupplyIntro) || s || o) {
                (0, e.O)({
                    url: s || o ? e.L.helpSellIntroduce : e.L.helpSellIntroduceToC,
                    params: {
                        user_no: t.userNo,
                        intro_show_type: a.I.HELPSELL
                    }
                });
            }
        },
        lb() {
            var { captainData: t } = this;
            this.$click({
                page_el_sn: s.c.postCardEntry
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
            var { isSelf: t, isAdmin: a, isHelpSell: s, captainData: o, helpSellApplyIsUnderReview: i } = this;
            var r = o.userNo;
            this.$click({
                page_el_sn: t ? 5597111 : 5597112
            });
            return t || a
                ? this._toXcPersonalCenter()
                : i
                ? void (0, e.h)({
                      title: '团长审核中，请耐心等待',
                      icon: 'none'
                  })
                : s
                ? void this.$baseRequest({
                      url: '/api/ktt_gateway/moments/moments_entry_status',
                      method: 'POST',
                      $c: true,
                      data: {
                          owner_user_no: r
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
.hj1 {
    background-image: linear-gradient(180deg, #fff, #f4f4f4);
    bottom: -24rpx;
    height: 100%;
    position: absolute;
    width: 750rpx;
}
.f8f {
    background: #fff;
    position: relative;
    width: 100%;
}
.f8f.gc .hj2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1ed5.png.slim.png') !important;
}
.f8f .hj3 {
    align-items: center;
    backdrop-filter: blur(7px);
    background: hsla(0, 0%, 49%, 0.4);
    border: 2rpx solid hsla(0, 0%, 100%, 0.4);
    border-radius: 200rpx 0 0 200rpx;
    border-right: 0;
    color: #fff;
    display: flex;
    flex-direction: row;
    font-size: 24rpx;
    height: 64rpx;
    justify-content: flex-end;
    line-height: 64rpx;
    padding: 0 14rpx 0rpx 24rpx;
    position: absolute;
    right: 0;
    text-align: right;
    top: -234rpx;
}
.f8f .hj3 .hj4 {
    margin-top: 2rpx;
}
.f8f .hj3 .hj5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/04a4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 16rpx;
}
.f8f .hj6 {
    background: transparent;
    position: relative;
    width: 750rpx;
}
.f8f .hj6 .hj7 {
    backdrop-filter: blur(8px);
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cce8.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 16rpx;
    box-sizing: border-box;
    height: 306rpx;
    left: 24rpx;
    position: absolute;
    top: -80rpx;
    width: 702rpx;
}
.f8f .hj6 .hj8 {
    position: relative;
    top: -80rpx;
}
.f8f .hj6 .hj9 {
    height: 100%;
    width: 100%;
}
.f8f .hj6 .hj9 .g3 {
    align-items: baseline;
    background: #fff;
    border: 1px solid #fff;
    border-radius: 8rpx;
    display: flex;
    height: 116rpx;
    justify-content: space-between;
    left: 294rpx;
    position: absolute;
    top: -46rpx;
    width: 116rpx;
}
.f8f .hj6 .hj_ {
    position: relative;
    top: 88rpx;
}
.f8f .hj6 .hj_ .hj- {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: center;
    padding-top: 4rpx;
    width: 100%;
}
.f8f .hj6 .hj_ .hj- .amt {
    color: #333;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 40rpx;
    max-width: 550rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.f8f .hj6 .hj_ .hj- .adj {
    height: 32rpx;
    margin-left: 4rpx;
    margin-top: -2rpx;
    width: 56rpx;
}
.f8f .hj6 .hj_ .c06 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 14rpx;
    width: 100%;
}
.f8f .hj6 .hj_ .c06 .hka text,
.f8f .hj6 .hj_ .c06 .hkb text {
    margin-left: 4rpx;
}
.f8f .hj6 .hj_ .c06 text {
    color: #58595b;
}
.f8f .hj6 .hj_ .c06 ._w {
    background-color: rgba(0, 0, 0, 0.16);
    height: 20rpx;
    margin: 0 16rpx;
    width: 1px;
}
.f8f .hj6 .hj_ .hkc {
    border: 2rpx solid rgba(7, 193, 96, 0.4);
    border-radius: 8rpx;
    color: #07c160;
    font-size: 24rpx;
    height: 56rpx;
    width: 140rpx;
}
.f8f .hj6 .hj_ .hkc,
.f8f .hj6 .hj_ .hkd {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: center;
}
.f8f .hj6 .hj_ .hkd {
    margin: 32rpx;
}
.f8f .hj6 .hj_ .hkd .g12 {
    position: relative;
}
.f8f .hj6 .hj_ .hkd .hke {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.08);
    border-radius: 8rpx;
    display: flex;
    height: 56rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 56rpx;
}
.f8f .hj6 .hj_ .hkd .a13 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d3c3.png.slim.png');
}
.f8f .hj6 .hj_ .hkd .a13,
.f8f .hj6 .hj_ .hkd .bdx {
    background-color: initial;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 40rpx;
}
.f8f .hj6 .hj_ .hkd .bdx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5ad5.png.slim.png');
}
.f8f .hj6 .hj_ .hkd .hj2 {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/678d.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    position: absolute;
    width: 40rpx;
}
.f8f .hj6 .hj_ .hkd .hkf {
    background: transparent;
    border: none;
    height: 40rpx;
    margin: 0;
    width: 40rpx;
}
.f8f .hj6 .hj_ .hkd .hkf::after {
    border: none;
}
.f8f .hj6 .hj_ .hkd .oc {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    font-weight: 500;
    height: 56rpx;
    justify-content: center;
    padding: 0 16rpx;
    right: 32rpx;
    top: 34rpx;
    width: 124rpx;
}
.f8f .hj6 .hj_ .hkd .oc.ee .co1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8c72.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 20rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.f8f .hj6 .hj_ .hkd .oc.co2 {
    opacity: 0.3;
    padding: 10rpx 16rpx;
}
.f8f .c0o,
.f8f .h5 {
    margin-bottom: 24rpx;
}
.f8f .h5 {
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 0 8rpx 0 rgba(0, 0, 0, 0.03);
    margin-left: 24rpx;
    position: relative;
    width: 702rpx;
}
.f8f .h5 .hkg {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 16rpx 24rpx;
}
.f8f .h5 .hkg.hkh {
    padding: 14rpx 24rpx 24rpx;
}
.f8f .h5 .hki {
    align-items: center;
    display: flex;
    height: 104rpx;
}
.f8f .h5 .gp {
    height: 80rpx;
    width: 80rpx;
}
.f8f .h5 ._w {
    background: rgba(0, 0, 0, 0.08);
    height: 40rpx;
    margin: 0 30rpx;
    width: 1px;
}
.f8f .h5 .e1o,
.f8f .h5 .hkj {
    align-items: center;
    display: flex;
    flex-grow: 1;
    height: 100%;
    width: 312rpx;
}
.f8f .h5 .hkk {
    justify-content: space-between;
}
.f8f .h5 .hkl {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.f8f .h5 .hkm {
    color: #151516;
    font-size: 28rpx;
    line-height: 32rpx;
    margin-left: 12rpx;
}
.f8f .h5 .hkm .hkn {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
}
.f8f .h5 .hkm .hkn .a28 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b048.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 4rpx;
    width: 72rpx;
}
.f8f .h5 .hkm .t {
    font-size: 28rpx;
    line-height: 1;
}
.f8f .h5 .hkm .abi {
    color: #9c9c9c;
}
.f8f .h5 .hkm .abi,
.f8f .h5 .hko {
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.f8f .h5 .hko {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    height: 72rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.f8f .h5 .hko .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f094.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    transform: rotate(-90deg);
    width: 28rpx;
}
.f8f .be0 {
    margin-bottom: 24rpx;
    position: relative;
}
.fx {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 96rpx;
    justify-content: space-between;
    padding-left: 24rpx;
}
.fx .a0n {
    border-radius: 8rpx;
    height: 60rpx;
    margin-right: 8rpx;
    width: 60rpx;
}
.fx .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 22rpx;
}
</style>
