<template>
    <view>
        <v class="h_5" :style="tagWithFold || (!finishCalc && tagListWithWrap) ? 'height: 36rpx;overflow: hidden;' : ''" v-if="tagList.length">
            <bu :tagList="tagList"></bu>
            <v @tap.native="ael" class="c9o h_6" v-if="tagWithFold || (!finishCalc && tagListWithWrap)"></v>
        </v>
        <v :class="(finishCalc ? 'h_y' : 'h_1') + ' ' + (tagList.length ? 'h_0' : 'h_z')" v-if="tagList.length && introTextPreview && isInitStatus">
            <v @tap.native="handleToHelpSell" class="h_3 __ellipsis-1">{{ (showHelpSellSection ? '帮卖介绍：' : '团长介绍：') + introTextPreview }}</v>
            <v class="h_p h_2" v-if="!finishCalc">
                <v class="e0o">
                    <v class="b9x" id="calc-title">{{ introTextPreview }}</v>
                </v>
            </v>
            <block v-if="!isHelpSell && (showHelpSellSection || showSupplyIntro)">
                <v
                    @tap.native.stop.prevent="e9($event, { tracking: trackingInfo.applyRecommendHelpSellEle })"
                    class="b9y"
                    :data-tracking="trackingInfo.applyRecommendHelpSellEle"
                    v-if="!(noBtn || isSelf)"
                >
                    申请帮卖
                </v>
                <v @tap.native.stop.prevent="showApplyToast" class="b9y" v-else-if="helpSellApplyIsUnderReview">申请中</v>
            </block>
        </v>
        <v :class="'h_x ' + (finishCalc ? 'h_y' : 'h_1') + ' ' + (tagList.length ? 'h_0' : 'h_z')" v-else-if="showCaptainIntro && !showSupplyIntro && showToggle">
            <v @tap.native="handleToHelpSell" class="h_4 __ellipsis-1">{{ (showHelpSellSection ? '帮卖介绍：' : '团长介绍：') + introTextPreview }}</v>
            <v class="h_p h_2" v-if="!finishCalc">
                <v class="e0o">
                    <v class="b9x" id="calc-title">{{ introTextPreview }}</v>
                </v>
            </v>
            <v @tap.native="aen" class="c9o" v-if="showToggle && (showCaptainIntro || showSupplyIntro)"></v>
        </v>
        <v :class="'h_p ' + (tagList.length ? 'h_0' : 'h_z')" v-else-if="introTextPreview">
            <v class="h_q">
                <v class="t">{{ showHelpSellSection ? '帮卖介绍' : '团长介绍' }}</v>
                <block v-if="!isHelpSell && (showHelpSellSection || showSupplyIntro)">
                    <v
                        @tap.native.stop.prevent="e9($event, { tracking: trackingInfo.applyRecommendHelpSellEle })"
                        class="b9y"
                        :data-tracking="trackingInfo.applyRecommendHelpSellEle"
                        v-if="!(noBtn || isSelf)"
                    >
                        申请帮卖
                    </v>
                    <v @tap.native.stop.prevent="showApplyToast" class="b9y" v-else-if="helpSellApplyIsUnderReview">申请中</v>
                </block>
            </v>
            <v class="e0o">
                <v @tap.native="handleToHelpSell" :class="'b9x ' + (showToggle ? ' h_r s_' : 'h_w')">
                    <block v-if="showMoreBtn && !showToggle">
                        <v class="a1t"></v>
                        <v class="h_s">
                            <text class="h_t">...</text>
                            <text class="h_u">更多</text>
                            <v class="h_v"></v>
                        </v>
                    </block>
                    <v :class="'__' + (finishCalc && (tagWithFold || showToggle) ? elipsisLine : '')" id="calc-title">{{ introTextPreview }}</v>
                </v>
                <v @tap.native="aen" class="c9o" v-if="showToggle && (showCaptainIntro || showSupplyIntro)"></v>
            </v>
        </v>
        <ea isFromApplyHelpSell @close="bC" @submit="submitApplyHelpSellDialog" :organizer="captainData" v-if="auditHelpSell"></ea>
    </view>
</template>

<script>
import ea from '../../../../activityAsy/a/d';
import bu from '../../../../e/eb/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../c');
var e = require('../../../$/b8');
require('../../../../n/bh/a');
var a = require('../../../$/ar');
var i = require('../../../$/gw');
(0, t.p)({
    b: [e.a, t.cd],
    p: {
        isSelf: [2, false],
        isAdmin: [2, false],
        enableXcMaterial: [2, false],
        newCaptainStyle: [2, false],
        tagList: [
            4,
            [],
            function (t) {
                if (t && t.length) {
                    this.calcShowTitle();
                }
            }
        ],
        captainData: [
            3,
            {},
            function (t) {
                if (t) {
                    var { showHelpSellSection: e, showSupplyIntro: a, showCaptainIntro: i, showCaptainIntroSection: s, helpSellAvatar: l, helpSellCntTxt: n } = t;
                    this.s({
                        showHelpSellSection: e,
                        showSupplyIntro: a,
                        showCaptainIntro: i,
                        showCaptainIntroSection: s,
                        helpSellAvatar: l,
                        helpSellCntTxt: n
                    });
                }
            }
        ],
        isHelpSell: [2, false],
        from: [0, ''],
        introImgPreview: [
            4,
            [],
            function (t) {
                this.s({
                    introPreviewImgs: (t || []).slice(0, 5)
                });
            }
        ],
        noBtn: [2, false],
        hadHelpSelled: [2, false],
        introTextPreview: [
            0,
            '',
            function (t, e) {
                if (t !== e) {
                    this.calcShowTitle();
                }
            }
        ],
        hasHelpSellRate: [2, false],
        helpSellApplyIsUnderReview: [2, false],
        trackingInfo: [3, {}],
        tagListWithWrap: [2, false]
    },
    lifetimes: {
        attached() {
            if (this.enableXcMaterial) {
                this.$baseRequest({
                    url: '/api/ktt_gateway/moments/show_moments_entry',
                    $c: true,
                    $e: true,
                    data: {
                        owner_user_no: this.captainData.userNo
                    }
                }).then((t) => {
                    var { result: { result: e, imgUrlList: a = [] } = {} } = t;
                    if (e) {
                        this.s({
                            showXcMaterialEntry: true,
                            imgUrlList: a
                        });
                    }
                });
            }
        }
    },
    d: {
        introPreviewImgs: [],
        showHelpSellSection: false,
        showSupplyIntro: false,
        titleText: '',
        showCaptainIntro: false,
        showCaptainIntroSection: false,
        helpSellAvatar: [],
        helpSellCntTxt: '',
        finishCalc: false,
        showToggle: true,
        tagWithFold: false,
        isInitStatus: true,
        showXcMaterialEntry: false
    },
    m: {
        ael() {
            this.s({
                tagWithFold: false,
                isInitStatus: false
            });
            this.aen();
        },
        aem() {
            this.s({
                finishCalc: false,
                showToggle: true,
                tagWithFold: false,
                isInitStatus: true
            });
        },
        calcShowTitle() {
            this.aem();
            var e = uni.createSelectorQuery().in(this).in(this);
            e.select('#fold-with-tag').boundingClientRect();
            e.select('#calc-title').boundingClientRect();
            e.exec((e) => {
                var a;
                var i = (0, t.k)(e || {}, '0.height') || 0;
                var s = (0, t.k)(e || {}, '1.height') || 0;
                var l = Math.floor((0, t.I)(36));
                var n = {
                    finishCalc: true
                };
                if (i) {
                    Object.assign(n, {
                        tagWithFold: !!(i > l)
                    });
                }
                if (s) {
                    Object.assign(n, {
                        tagWithFold: this.tagListWithWrap || !!(s > l && (null === (a = this.tagList) || void 0 === a ? void 0 : a.length)),
                        showToggle: s > l,
                        showMoreBtn: s > 3 * l,
                        elipsisLine: 'ellipsis-1'
                    });
                }
                this.s(n);
            });
        },
        aen() {
            this.s({
                showToggle: false,
                isInitStatus: false,
                elipsisLine: 'ellipsis-3'
            });
        },
        handleToHelpSell() {
            var { isSelf: e, captainData: i, titleText: s, from: l } = this;
            if ('activityDetail' === l) {
                this.$click({
                    page_el_sn: a.c.activityDetailRecommend,
                    extParams: {
                        introduce_type: s
                    }
                });
            }
            if (e || this.showCaptainIntro || this.showSupplyIntro) {
                (0, t.O)({
                    url: t.L.helpSellIntroduceToC,
                    params: {
                        user_no: i.userNo,
                        intro_show_type: this.Dl()
                    }
                });
            }
        },
        Dl() {
            var { showCaptainIntro: t, showSupplyIntro: e } = this;
            return t && e ? i.I.BOTH : t ? i.I.SELF : e ? i.I.HELPSELL : i.I.NO_INCOMING;
        },
        aeo() {
            var { showSupplyIntro: e, showCaptainIntro: a, captainData: i } = this;
            e
                ? a ||
                  (0, t.O)({
                      url: t.L.selfIntroduceSet,
                      params: {
                          user_no: i.userNo
                      }
                  })
                : (0, t.O)({
                      url: t.L.helpSellIntroduce,
                      params: {
                          user_no: i.userNo
                      }
                  });
        },
        showApplyToast() {
            (0, t.h)({
                title: '团长审核中，请耐心等待',
                icon: 'none'
            });
        },
        _toXcPersonalCenter() {
            var { captainData: e } = this;
            (0, t.O)({
                url: t.L.xcPersonalCenter,
                params: {
                    user_no: e.userNo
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
            }).then((t) => {
                var { confirm: e } = t;
                if (e) {
                    this.s({
                        auditHelpSell: true
                    });
                }
            });
        },
        C5(t) {
            var { isSelf: e, isAdmin: a, isHelpSell: i, captainData: s, helpSellApplyIsUnderReview: l } = this;
            var n = s.userNo;
            this.standardLogClick(t);
            return e || a
                ? this._toXcPersonalCenter()
                : l
                ? this.showApplyToast()
                : i
                ? void this.$baseRequest({
                      url: '/api/ktt_gateway/moments/moments_entry_status',
                      $c: true,
                      data: {
                          owner_user_no: n
                      }
                  }).then((t) => {
                      var { result: { show: e, reason: a } = {} } = t;
                      return e
                          ? this._toXcPersonalCenter()
                          : 2 === a
                          ? (this.$impr({
                                page_el_sn: 5605502
                            }),
                            this.$showModal({
                                id: 'xc_unlock_help_sell',
                                confirmText: '去帮卖'
                            }).then((t) => {
                                var { confirm: e } = t;
                                if (e) {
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
            (0, t.O)({
                url: t.L.partCommissionManage,
                params: {
                    user_no: this.captainData.userNo
                }
            });
        }
    }
});
</script>
<style>
.h_p .h_q {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 44rpx;
    justify-content: space-between;
}
.h_p #calc-title {
    white-space: nowrap;
}
.h_p .t {
    color: rgba(88, 89, 91, 0.85);
    font-size: 26rpx;
    font-weight: 500;
}
.h_p .e0o {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding-top: 12rpx;
    width: 100%;
}
.h_p .e0o .b9x {
    color: rgba(88, 89, 91, 0.7);
    flex-shrink: 1;
    font-size: 26rpx;
    line-height: 36rpx;
    max-width: 100%;
    white-space: pre-wrap;
}
.h_p .e0o .b9x.h_r {
    width: 600rpx;
}
.h_p .e0o .a1t {
    float: right;
    height: 80rpx;
}
.h_p .e0o .h_s {
    align-items: center;
    clear: both;
    color: rgba(7, 193, 96, 0.7);
    display: flex;
    flex-direction: row;
    float: right;
    font-size: 24rpx;
    font-weight: 400;
    height: 24rpx;
    justify-content: flex-end;
    line-height: 36rpx;
    position: relative;
    text-align: right;
    top: -1px;
}
.h_p .e0o .h_s .h_t {
    color: rgba(88, 89, 91, 0.7);
    display: inline-block;
    font-size: 24rpx;
}
.h_p .e0o .h_s .h_u {
    margin-left: 24rpx;
}
.h_p .e0o .h_s .h_v {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e018.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 32rpx;
    margin-left: 8rpx;
    width: 18rpx;
}
.h_p .e0o .s_ {
    height: 36rpx;
    overflow: hidden;
}
.h_p .e0o .h_w {
    max-height: 108rpx;
    overflow: hidden;
}
.__ellipsis-1 {
    white-space: nowrap;
}
.__ellipsis-1,
.__ellipsis-3 {
    overflow: hidden;
    text-overflow: ellipsis;
}
.__ellipsis-3 {
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    white-space: normal;
    word-break: break-all;
}
.h_x .c9o {
    margin-top: 12rpx;
}
.b9y {
    border: 1px solid rgba(7, 193, 96, 0.32);
    border-radius: 8rpx;
    color: #07c160;
    flex-shrink: 0;
    font-size: 24rpx;
    justify-content: center;
    margin-left: 12rpx;
    width: 108rpx;
}
.b9y,
.h_y {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 44rpx;
}
.h_y {
    justify-content: space-between;
    overflow: hidden;
    width: 100%;
}
.h_z {
    margin-top: 12rpx;
}
.h_0 {
    margin-top: 24rpx;
}
.h_1 {
    height: 44rpx;
    overflow: hidden;
    position: relative;
}
.h_1 .h_2 {
    opacity: 0;
}
.h_1 .b9y {
    background-color: #fff;
    position: absolute;
    right: 0;
    top: 0;
}
.h_3,
.h_4 {
    color: rgba(88, 89, 91, 0.7);
    font-size: 24rpx;
    font-weight: 400;
    line-height: 44rpx;
}
.h_4 {
    width: 622rpx;
}
.c9o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bff9.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 20rpx;
    margin-left: 8rpx;
    width: 40rpx;
}
.h_5 {
    align-items: flex-start;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    margin-top: 12rpx;
}
.h_5 .h_6 {
    margin-top: 6rpx;
}
</style>
