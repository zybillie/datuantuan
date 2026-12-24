<template>
    <view>
        <v class="hk7">
            <block v-if="wordMouthInfo.status === PUBLIC_PRAISR_STATUS.LOCKED && (isB || isAdmin)">
                <v @tap.native="tC" class="a26">
                    <a mode="heightFix" src="wx/5387" vClass="a3s"></a>
                    <v class="a3d">
                        <v class="d4">未解锁</v>
                        <v class="a3e"></v>
                        <v class="hky"></v>
                    </v>
                </v>
                <v @tap.native="handleToHelpSell" class="b9n">
                    <v class="b9z hk3">
                        <v class="hkz">
                            <v class="hk0" v-if="statAndRepoStatOption.length">
                                帮卖介绍：
                                <block v-for="(item, index) in statAndRepoStatOption" :key="index">
                                    <text class="eh2" v-if="index !== 0"></text>

                                    <text class="hk1">{{ item.title }}</text>

                                    <text class="hk2">{{ item.num }}</text>

                                    <text class="hk2">{{ item.baseUnit }}</text>
                                </block>
                            </v>
                            <v class="b9x intro-arrow">{{ captainData.introTextPreview || '我是团长' + captainData.userName + '，邀请您来帮卖' }}</v>
                        </v>
                        <v class="ev" v-if="captainData.showSupplyIntro"></v>
                    </v>
                </v>
            </block>
            <v class="b9n b9r" v-else-if="wordMouthInfo.status === PUBLIC_PRAISR_STATUS.HAD_RECEIVE">
                <v @tap.native.stop.prevent="parseEventDynamicCode($event, isHelpSell ? 'C6' : '')" class="bww">
                    <a mode="heightFix" :src="MARK_OTHER_INFO[wordMouthInfo.subType].icon" vClass="a3s"></a>
                    <swiper autoplay circular vertical class="a8z" duration="300" easingFunction="easeInOutCubic" interval="3000">
                        <swiper-item>
                            <v class="b9t">
                                已超越同期
                                <text>{{ MARK_OTHER_INFO[wordMouthInfo.subType].rate }}</text>
                                的团长
                            </v>
                        </swiper-item>
                        <swiper-item>
                            <v class="b9t">
                                <a src="wx/016a"></a>
                                已开启订单保护期
                            </v>
                        </swiper-item>
                    </swiper>
                    <block v-if="isHelpSell">
                        <v class="b9s">查看详情</v>
                        <a src="/static/packageCenter/pages/captain/g/wx/fa04.png" vClass="b9u"></a>
                    </block>
                    <v @tap.native.stop.prevent="e9" class="b9y hk5" v-else-if="!noBtn">申请帮卖</v>
                    <v @tap.native.stop.prevent="showApplyToast" class="b9y hk5" v-else-if="helpSellApplyIsUnderReview">申请中</v>
                </v>
                <v @tap.native.stop.prevent="parseEventDynamicCode($event, isHelpSell ? '' : 'handleToHelpSell')" class="b9o">
                    <v class="a81" :data-user-no="captainData.userNo">
                        <v class="b9p">
                            <v class="b9q">72小时发货率:</v>
                            <v class="gq">
                                <text>{{ shpRto }}</text>
                                %
                            </v>
                        </v>
                        <v class="b9p">
                            <v class="b9q">好评率:</v>
                            <v class="gq">
                                <text>{{ posEvalRto }}</text>
                                %
                            </v>
                        </v>
                        <v class="b9p">
                            <v class="b9q">售后率排名:</v>
                            <v class="gq">
                                前
                                <text>{{ weightedCrtAfsRto }}</text>
                                %
                            </v>
                        </v>
                    </v>
                    <v class="hky" v-if="!isHelpSell && (captainData.showSupplyIntro || isSelf || isAdmin)"></v>
                </v>
            </v>
            <v class="b9n" v-else-if="isHelpSell || captainData.showHelpSellSection || captainData.showSupplyIntro">
                <v @tap.native="C6" class="hk4" style="border-bottom: 0" v-if="isHelpSell">
                    <v class="b9v">供货团长详情</v>
                    <v class="b9q" v-if="bubbleList.length">
                        <block v-if="bubbleList[bubbleIndex].showCount">{{ bubbleList[bubbleIndex].count }}人评价他“{{ bubbleList[bubbleIndex].name }}”</block>
                        <block v-else>团长们评价他“{{ bubbleList[bubbleIndex].name }}”</block>
                    </v>
                    <v class="ev"></v>
                </v>
                <v @tap.native="handleToHelpSell" class="b9w" v-else-if="captainData.showHelpSellSection || captainData.showSupplyIntro">
                    <v :class="'bs7 ' + (isSelf && !captainData.introTextPreview ? 'hk6' : '')">
                        <v class="t">帮卖介绍</v>
                        <v class="b9y" v-if="isSelf && !captainData.introTextPreview">去填写</v>
                        <v
                            @tap.native.stop.prevent="e9($event, { tracking: trackingInfo.applyRecommendHelpSellEle })"
                            class="b9y"
                            :data-tracking="trackingInfo.applyRecommendHelpSellEle"
                            v-else-if="!noBtn"
                        >
                            申请帮卖
                        </v>
                        <v @tap.native.stop.prevent="showApplyToast" class="b9y" v-else-if="helpSellApplyIsUnderReview">申请中</v>
                    </v>
                    <v class="b9z" v-if="!(!captainData.introTextPreview && isSelf)">
                        <v class="hkz">
                            <v class="hk0" v-if="statAndRepoStatOption.length">
                                <block v-for="(item, index) in statAndRepoStatOption" :key="index">
                                    <text class="eh2" v-if="index !== 0"></text>

                                    <text class="hk1">{{ item.title }}</text>

                                    <text class="hk2">{{ item.num }}</text>

                                    <text class="hk2">{{ item.baseUnit }}</text>
                                </block>
                            </v>
                            <v class="b9x intro-arrow">{{ captainData.introTextPreview || '我是团长' + captainData.userName + '，邀请您来帮卖' }}</v>
                        </v>
                        <v class="ev" v-if="captainData.showSupplyIntro"></v>
                    </v>
                </v>
            </v>
            <v1
                @cacheCompData="C_"
                :isB="isB"
                :loadCaptainInfoFinish="loadCaptainInfoFinish"
                :ownerUserNo="captainData.userNo"
                :postOrderInfo="postOrderItemCacheData.postOrderInfo"
                :total="postOrderItemCacheData.total"
                :waitCopyMaterialNum="postOrderItemCacheData.waitCopyMaterialNum"
            ></v1>
            <v class="hk8" v-if="tabs && tabs.length">
                <v @tap.native="C9($event, { item })" class="tab-item" :data-item="item" v-for="(item, index) in tabs" :key="index">
                    <a :src="item.icon" vClass="a0n"></a>

                    <v class="hk9">
                        <v class="e_0">{{ item.text }}</v>
                        <v class="hk_" v-if="(tabs.length === 1 || tabs.length === 2) && item.ownerDes">{{ item.ownerDes }}</v>
                        <v class="ev"></v>
                    </v>

                    <v :class="'b1c ' + (tabs.length > 2 ? 'hk-' : '')" v-if="tabs.length > 1 && index !== tabs.length - 1"></v>
                </v>
            </v>
        </v>
        <i customWXTitleSlot overDialog wxModal id="xc_unlock_help_sell">
            <v class="xc-modal-title">帮卖团长完成1单</v>
            <v class="xc-modal-title">可解锁团长相册素材</v>
        </i>
        <ea isFromApplyHelpSell @close="bC" @submit="submitApplyHelpSellDialog" :organizer="captainData" v-if="auditHelpSell"></ea>
    </view>
</template>

<script>
import v1 from './b/a';
import __wtu_imp_i from '../../../../e/cl/b';
import ea from '../../../../activityAsy/a/d';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../c');
require('../../../../n/bh/a');
var e = require('../../../$/gw');
var a = require('../../../$/d');
var s = require('../../../$/x');
var o = require('../../../$/ar');
(0, t.p)({
    b: [s.p, a.b],
    p: {
        captainData: [
            3,
            {},
            function (t) {
                if (t && t.userNo && this.loadCaptainInfoFinish) {
                    if (this._lastCaptainUserNo === t.userNo) {
                        return;
                    }
                    this._lastCaptainUserNo = t.userNo;
                    this.C8();
                }
            }
        ],
        loadCaptainInfoFinish: [2, false],
        isHelpSell: [2, false],
        showHelpSellBtn: [2, false],
        statAndRepoStatOption: [4, []],
        hasMallEntrance: [2, false],
        isSelf: [2, false],
        wordMouthInfo: [3, {}],
        userInfo: [3, {}],
        isAdmin: [2, false],
        noBtn: [2, false],
        isB: [2, false],
        helpSellApplyIsUnderReview: [2, false],
        posEvalRto: [1, 0],
        shpRto: [1, 0],
        weightedCrtAfsRto: [1, 0],
        bubbleList: [4, []],
        tabs: [4, []],
        postOrderItemCacheData: [3, {}]
    },
    loaded: false,
    d: {
        PUBLIC_PRAISR_STATUS: {
            HAD_RECEIVE: 1,
            LOCKED: 0
        },
        auditHelpSell: false,
        MARK_OTHER_INFO: t.cp,
        _lastCaptainUserNo: ''
    },
    m: {
        checkMomentsEmpty(t) {
            return this.$baseRequest({
                url: '/api/ktt_gateway/moments/moments_entry_status',
                $c: true,
                data: {
                    owner_user_no: t.userNo
                }
            }).then((t) => {
                var { result: { show: e } = {} } = t;
                return e;
            });
        },
        C8: (0, t._)(function () {
            var e;
            var that = this;
            var { captainData: s } = that;
            var { userInfo: i, isHelpSell: n, isSelf: r, isB: l, showHelpSellBtn: p, hasMallEntrance: u, wordMouthInfo: h } = that;
            var c = [];
            return (0, t.f)(that.checkMomentsEmpty(s), function (m) {
                if ((n || l) && m) {
                    c.push({
                        icon: 'https://promotion.pddpic.com/promo/ktt/wx/87e0.png.slim.png',
                        text: '相册素材号',
                        tag: 'material'
                    });
                }
                if (p) {
                    var d = {
                        icon: 'https://promotion.pddpic.com/promo/ktt/wx/544a.png.slim.png',
                        text: '推荐赚',
                        tag: 'recommend',
                        ownerDes: ''
                    };
                    if (l) {
                        d.ownerDes = '可设置推荐佣金比例及管理推荐人';
                    }
                    c.push(d);
                    that.$impr({
                        page_el_sn: o.c.recommendHelpSellBtnEle
                    });
                }
                if (u) {
                    c.push({
                        icon: 'https://promotion.pddpic.com/promo/ktt/wx/ede6.png.slim.png',
                        text: '进店',
                        tag: 'mall'
                    });
                }
                if (2 === c.length && l) {
                    c.forEach((t) => {
                        if (t.ownerDes) {
                            t.ownerDes = '设置赚佣金';
                        }
                    });
                }
                that.s({
                    tabs: c
                });
                that.t('cacheCompData', {
                    name: 'captainMessageBlock',
                    data: {
                        tabs: c
                    }
                });
                return (0, t.G)(
                    (0, t.o)(function () {
                        return (0, t.D)(function () {
                            if (null == h ? void 0 : h.markId) {
                                return (0, t.d)(
                                    function () {
                                        return n || (i.isStrictCaptain && !r && !l) ? (0, t.a8)(that.bY(s.userNo)) : (0, t.a8)(that.loadExrcsInfo());
                                    },
                                    function () {
                                        var { posEvalRto: t, shpRto: e, weightedCrtAfsRto: s, bubbleList: o } = that;
                                        var i = {
                                            posEvalRto: t,
                                            shpRto: e,
                                            weightedCrtAfsRto: s
                                        };
                                        if (o) {
                                            i.bubbleList = o;
                                        }
                                        that.t('cacheCompData', {
                                            name: 'captainMessageBlock',
                                            data: i
                                        });
                                    }
                                );
                            }
                            if (null === (e = that.bubbleList) || void 0 === e ? void 0 : e.length) {
                                that.s({
                                    bubbleList: []
                                });
                                that.t('cacheCompData', {
                                    name: 'captainMessageBlock',
                                    data: {
                                        bubbleList: []
                                    }
                                });
                            }
                        });
                    }, t.q)
                );
            });
        }),
        C6() {
            (0, t.O)({
                url: t.L.partCommissionManage,
                params: {
                    user_no: this.captainData.userNo
                }
            });
        },
        handleToHelpSell() {
            var { captainData: a, isSelf: s, isAdmin: o } = this;
            if (a.showSupplyIntro || s || o) {
                (0, t.O)({
                    url: s || o ? t.L.helpSellIntroduce : t.L.helpSellIntroduceToC,
                    params: {
                        user_no: a.userNo,
                        intro_show_type: e.I.HELPSELL
                    }
                });
            }
        },
        C9(e) {
            var { isSelf: a, isAdmin: s } = this;
            var { item: o } = (0, t.g)(e);
            switch (null == o ? void 0 : o.tag) {
                case 'mall':
                    this.t('goToCaptainShop');
                    break;
                case 'recommend':
                    a || s
                        ? (0, t.O)({
                              url: t.L.setRecoCommison
                          })
                        : this.t('showRecommendDialog');
                    break;
                case 'material':
                    this.C5();
            }
        },
        C5() {
            var { isSelf: e, isAdmin: a, isHelpSell: s, captainData: o, helpSellApplyIsUnderReview: i } = this;
            var n = o.userNo;
            if (e || a) {
                (0, t.O)({
                    url: t.L.xcPersonalCenter,
                    params: {
                        user_no: o.userNo
                    }
                });
            } else {
                if (!i) {
                    return s
                        ? void this.$baseRequest({
                              url: '/api/ktt_gateway/moments/moments_entry_status',
                              $c: true,
                              data: {
                                  owner_user_no: n
                              }
                          }).then((e) => {
                              var { result: { show: a, reason: s } = {} } = e;
                              if (!a) {
                                  return 2 === s
                                      ? this.$showModal({
                                            id: 'xc_unlock_help_sell',
                                            confirmText: '去帮卖'
                                        }).then((t) => {
                                            var { confirm: e } = t;
                                            if (e) {
                                                this.t('onHelpSell');
                                            }
                                        })
                                      : 3 === s
                                      ? this.e9()
                                      : void 0;
                              }
                              (0, t.O)({
                                  url: t.L.xcPersonalCenter,
                                  params: {
                                      user_no: o.userNo
                                  }
                              });
                          })
                        : this.e9();
                }
                (0, t.h)({
                    title: '团长审核中，请耐心等待',
                    icon: 'none'
                });
            }
        },
        tC() {
            var { isB: e } = this;
            if (e) {
                (0, t.T)({
                    pageName: 'ktt_help_sell_word_of_mouth'
                });
            }
        },
        e9() {
            this.s({
                auditHelpSell: true
            });
        },
        showApplyToast() {
            (0, t.h)({
                title: '团长审核中，请耐心等待',
                icon: 'none'
            });
        },
        bC() {
            this.s({
                auditHelpSell: false
            });
        },
        submitApplyHelpSellDialog() {
            this.t('submitApplyHelpSellDialog');
        },
        C_(e) {
            var a = (0, t.g)(e);
            this.t('cacheCompData', a);
        }
    }
});
</script>
<style>
.a26 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/12b1.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 80rpx;
    justify-content: space-between;
    padding: 0 16rpx 0 24rpx;
    width: 100%;
}
.a26,
.a26 .a3d {
    align-items: center;
    display: flex;
}
.a26 .a3d .d4 {
    color: rgba(128, 64, 0, 0.6);
    font-size: 24rpx;
    line-height: 1;
}
.a26 .a3d .a3e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/577a.png.slim.png');
    height: 32rpx;
    margin: 0 6rpx 0 10rpx;
    width: 28rpx;
}
.a26 .a3d .a3e,
.hky {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.hky {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cc0a.png');
    height: 40rpx;
    width: 20rpx;
}
.a3s {
    height: 32rpx;
    width: auto;
}
.b9n.b9r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/88da.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    border-bottom: none;
    border-radius: 16rpx 16rpx 0 0;
    height: 162rpx;
    width: 702rpx;
}
.b9n.b9r .bww {
    align-items: center;
    display: flex;
    height: 86rpx;
    padding: 0 24rpx;
}
.b9n.b9r .bww .a8z {
    flex-grow: 1;
    height: 28rpx;
}
.b9n.b9r .bww .b9s,
.b9n.b9r .bww .b9t {
    color: rgba(0, 0, 0, 0.66);
    font-size: 24rpx;
    line-height: 28rpx;
}
.b9n.b9r .bww .b9t {
    align-items: center;
    display: flex;
    flex-grow: 1;
    margin-left: 12rpx;
}
.b9n.b9r .bww .b9t text {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
}
.b9n.b9r .bww .b9t image {
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.b9n.b9r .bww .b9u {
    height: 40rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.b9n.b9r .b9v {
    color: #84421b;
}
.b9n.b9r .b9q,
.b9n.b9r .b9w .b9x {
    color: #b27f5f;
}
.b9n.b9r .b9w .t {
    color: #84421b;
}
.b9n.b9r .b9w .b9y {
    border: 1px solid #ff6722;
    color: #ff6722;
}
.b9n.b9r .b9z {
    padding: 0rpx 24rpx;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/48eb.png.slim.png');
    height: 40rpx;
    width: 20rpx;
}
.b9z {
    align-items: flex-start;
    align-items: center;
    color: #58595b;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 4rpx 24rpx 30rpx;
}
.b9z .b9x {
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 620rpx;
}
.b9z .hkz {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    max-height: 80rpx;
    width: 620rpx;
}
.b9z .hkz .hk0 {
    align-items: center;
    font-size: 26rpx;
    height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 620rpx;
}
.b9z .hkz .hk0 .eh2 {
    background-color: rgba(0, 0, 0, 0.16);
    height: 22rpx;
    margin: 0 8rpx;
    width: 1px;
}
.b9z .hkz .hk0 .hk1 {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 26rpx;
    margin-right: 8rpx;
}
.b9z .hkz .hk0 .hk2 {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 28rpx;
}
.b9z.hk3 {
    padding: 24rpx 24rpx 30rpx;
}
.b9n,
.b9n .hk4 {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.b9n .hk4 {
    align-items: center;
    display: flex;
    height: 88rpx;
    padding: 0 24rpx;
}
.b9n .hk4 .b9v {
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 1;
}
.b9n .hk4 .b9q {
    font-size: 26rpx;
    line-height: 1;
    opacity: 0.6;
}
.b9n .hk4 .b9s {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-right: 12rpx;
}
.b9n .b9y {
    align-items: center;
    border: 1px solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    display: flex;
    font-size: 26rpx;
    height: 46rpx;
    justify-content: center;
    width: 130rpx;
}
.b9n .b9y.hk5 {
    border: 1px solid rgba(255, 77, 0, 0.5);
    color: #ff4d00;
}
.b9n .b9w .bs7 {
    align-items: center;
    color: #151516;
    display: flex;
    justify-content: space-between;
    line-height: 1;
    padding: 24rpx 24rpx 4rpx;
}
.b9n .b9w .bs7 .t {
    font-size: 28rpx;
}
.b9n .b9w .bs7.hk6 {
    padding: 24rpx;
}
.b9n .b9o {
    height: 76rpx;
    justify-content: space-between;
    padding: 2rpx 24rpx 0;
}
.b9n .b9o,
.b9n .b9o .a81,
.b9n .b9o .a81 .b9p {
    align-items: center;
    display: flex;
}
.b9n .b9o .a81 .b9p {
    margin-right: 24rpx;
}
.b9n .b9o .a81 .b9p:last-child {
    margin-right: 0;
}
.b9n .b9o .a81 .b9p .gq {
    color: rgba(0, 0, 0, 0.66);
    font-size: 22rpx;
    line-height: 28rpx;
}
.b9n .b9o .a81 .b9p .gq text {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
}
.b9n .b9o .a81 .b9p .b9q {
    color: rgba(0, 0, 0, 0.66);
    font-size: 22rpx;
    line-height: 1;
}
.hk7 {
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 16rpx auto 0;
    overflow: hidden;
    width: 702rpx;
}
.hk7 .hk8 {
    background: #fff;
    height: 88rpx;
    padding-right: 24rpx;
}
.hk7 .hk8,
.hk7 .hk8 .tab-item {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
}
.hk7 .hk8 .tab-item {
    align-items: center;
    flex-grow: 1;
    flex-shrink: 1;
    flex: 1;
    margin-left: 20rpx;
}
.hk7 .hk8 .tab-item .hk9 {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: row;
    justify-content: space-between;
}
.hk7 .hk8 .tab-item .hk9 .e_0 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 8rpx;
    margin-top: 2rpx;
    white-space: nowrap;
}
.hk7 .hk8 .tab-item .hk9 .hk_ {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 22rpx;
    font-weight: 400;
    line-height: 22rpx;
    padding-right: 8rpx;
    text-align: right;
}
.hk7 .hk8 .tab-item .a0n {
    height: 32rpx;
    width: 32rpx;
}
.hk7 .hk8 .tab-item .b1c {
    background: #f1f1f1;
    height: 28rpx;
    margin-left: 16rpx;
    width: 1px;
}
.hk7 .hk8 .tab-item .b1c.hk- {
    margin-left: 8rpx;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 22rpx;
}
</style>
