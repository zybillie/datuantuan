<template>
    <view>
        <block v-if="!hiddenTopShare">
            <v class="a18" :style="styles" v-if="!mallStyle">
                <v @tap.native="tm" class="btn b5j" v-if="!hidePositiveInfo && showHelpSellBtn">
                    <a :src="imgUtil.getCDNImgURL('wx/0443')" vClass="a19"></a>
                    <v class="a14" v-if="showIconText">
                        <e :log="shareTrackingInfo.recommend">推荐赚</e>
                    </v>
                </v>
                <v @tap.native="goToChat" class="btn a13" v-if="!noChat">
                    <block v-if="chatRedPointValue">
                        <b4 dot externalClass="nl" v-if="isUndisturbed"></b4>
                        <b4 :content="chatRedPointValue > 999 ? '999+' : chatRedPointValue" externalClass="nl" v-else></b4>
                    </block>
                    <a
                        :src="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/904b.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/7148.png.slim.png'"
                        vClass="a19"
                    ></a>
                    <v class="a14" v-if="showIconText">客服</v>
                </v>
                <v @tap.native="to" class="btn a17" style="position: relative" v-if="showSubscribeInvite">
                    <v style="position: relative; height: 52rpx">
                        <e useNew :log="shareTrackingInfo.subscribeInvite" style="width: 52rpx; height: 52rpx">
                            <a
                                :src="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/c285.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/c888.png.slim.png'"
                                vClass="a19"
                            ></a>
                        </e>
                        <b4 :dot="!showSubscribeTips" externalClass="nl"></b4>
                    </v>
                    <v class="a14" v-if="showIconText">订阅邀请</v>
                    <v class="a2i" v-if="!showSubscribeTips">邀请团员订阅，开团消息及时通知</v>
                </v>
                <block v-if="canShare">
                    <v @tap.native="createPoster" class="btn a15" v-if="!noPoster">
                        <block v-if="showXCMaterialIcon">
                            <a :src="imgUtil.getCDNImgURL('wx/15f5')" vClass="a19"></a>
                            <v class="a14" v-if="showIconText">素材</v>
                        </block>
                        <block v-else>
                            <a :src="imgUtil.getCDNImgURL('wx/2d69')" vClass="a19"></a>
                            <v class="a14" v-if="showIconText">朋友圈</v>
                        </block>
                    </v>
                    <v @tap.native="rP" class="btn _g" v-if="customMessageShare">
                        <a :src="imgUtil.getCDNImgURL('wx/3f65')" vClass="a19"></a>
                        <v class="a14" v-if="showIconText">分享</v>
                    </v>
                    <button @tap="handleShare" class="btn _g" :data-info="shareInfo" data-share-position="topshare" :data-type="type" openType="share" v-else>
                        <a :src="imgUtil.getCDNImgURL('wx/3f65')" vClass="a19"></a>
                        <v class="a14" v-if="showIconText">分享</v>
                    </button>
                </block>
            </v>
            <v class="a1_" v-else>
                <v @tap.native="goToChat" class="a1- a2e">
                    <v class="a2b">
                        <a :src="imgUtil.getCDNImgURL('wx/24fa')" vClass="a2a"></a>
                    </v>
                    <v class="a2c">客服</v>
                </v>
                <v @tap.native="createPoster" class="a1- a2e">
                    <a :src="imgUtil.getCDNImgURL('wx/7bfa')" vClass="a2a"></a>
                    <v class="a2c">海报</v>
                </v>
                <v class="a1- a2f">
                    <v @tap.native="rP" class="a2h _g" v-if="customMessageShare">
                        <a :src="imgUtil.getCDNImgURL('wx/3fc4')" vClass="a2a inline"></a>
                        <text class="a2c">分享</text>
                    </v>
                    <button @tap="handleShare" class="a2h _g a2d" :data-info="shareInfo" data-share-position="topshare" :data-type="type" openType="share" v-else>
                        <a :src="imgUtil.getCDNImgURL('wx/3f65')" vClass="a2a inline"></a>
                        <text class="a2c a2g">分享</text>
                    </button>
                </v>
            </v>
        </block>
        <h
            newVersion
            showClose
            showNumIndicator
            @goToXCMaterial="goToXCMaterial"
            @save="saveImage"
            :curActBindMoments="curActBindMoments"
            :defaultLocation="defaultLocation"
            :momentsForWxVolist="showMmpMoments ? momentsForWxVolist : []"
            :multiShareImages="multiShareImages"
            :shareImage="shareImage"
            shareRouterPosition="topShare"
            :show="showShareImage"
            :showXCMaterialEntry="isB"
            :type="shareImagePathType"
            :useWxShareImageMenu="useWxShareImageMenu"
        ></h>
        <d9 @close="to" :shareCard="shareCard" :show="showSubscribePanel"></d9>
    </view>
</template>

<script>
import b4 from '../../e/p/a';
import h from '../../e/dt/a';
import __wtu_imp_e from '../../e/b1/b';
import d9 from '../../activityAsy/a/x';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var a = require('../../c');
(0, a.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    b: [a.c1],
    p: {
        mallStyle: [2, false],
        isUndisturbed: [2, false],
        canShare: [2, true],
        type: [0, ''],
        trackingInfo: [3, {}],
        styles: [0, ''],
        commanderUserNo: [0, ''],
        collectionActivityNo: [0, ''],
        showHelpSellBtn: [2, false],
        shareTrackingInfo: [3, null],
        shareParams: [
            3,
            {},
            function (e) {
                (0, a.aE)(e) || !this.showSubscribeInvite || this.isInitSubscribeShareCard || this.initSubscribeInviteShareCard();
            }
        ],
        noPoster: [2, false],
        noChat: [2, false],
        needRefresh: [2, false],
        customMessageShare: [2, false],
        chatRedPointValue: [1, 0],
        showIconText: [2, false],
        showMmpMoments: [2, false],
        hidePositiveInfo: [2, false],
        activityType: [1, a.cm.NORMAL],
        isB: [2, false],
        showXCMaterialIcon: [2, false],
        curActBindMoments: [2, false],
        hiddenTopShare: [2, false],
        showSubscribeInvite: [
            2,
            false,
            function (e) {
                if (e) {
                    try {
                        if (a.w.getStorageSync('127')) {
                            this.s({
                                showSubscribeTips: true
                            });
                        }
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                        this.$infoByBatch({
                            msg: 'showSubscribeInvite newVal error',
                            data: e
                        });
                    }
                }
            }
        ],
        useWxShareImageMenu: [2, false],
        shareImagePathType: [0, ''],
        acgPosterShare: [2, false]
    },
    wxmlToCanvas: null,
    d: {
        shareImage: null,
        showShareImage: false,
        width: 630,
        height: 1156,
        generateFail: false,
        defaultLocation: 0,
        showMomentsShareTips: false,
        showShareTipsForOwnerDistribution: false,
        showSubscribePanel: false,
        subscribeInviteShareLoading: true,
        shareCard: {},
        showSubscribeTips: false,
        multiShareImages: []
    },
    isInitSubscribeShareCard: false,
    lifetimes: {
        created() {
            this.isInitSubscribeShareCard = false;
        }
    },
    m: {
        checkShowCaptainSubscribePanel: (0, a._)(function () {
            var that = this;
            var r = a.w.getStorageSync('128');
            return (0, a.D)(function () {
                if (!r) {
                    return (0, a.d)(
                        function () {
                            if (!that.isInitSubscribeShareCard && !(0, a.aE)(that.shareParams)) {
                                return (0, a.a8)(that.initSubscribeInviteShareCard());
                            }
                        },
                        function () {
                            if (that.isInitSubscribeShareCard) {
                                that.addTask('facePopup', 20, () => {
                                    that.s({
                                        showSubscribePanel: true
                                    });
                                    a.w.setStorageSync('128', true);
                                });
                            }
                        }
                    );
                }
            });
        }),
        rP() {
            this.t('onCustomMessageShare');
        },
        initSubscribeInviteShareCard: (0, a._)(function () {
            var that = this;
            var { shareParams: r = {} } = that;
            if (r.shareScene) {
                if (!r.ownerUserNo) {
                    return that.$infoByBatch({
                        msg: 'initSubscribeInviteShareCard no shareParams.ownerUserNo',
                        data: r
                    });
                }
                that.s({
                    subscribeInviteShareLoading: true
                });
                var s = a.eX.call(that);
                s ||
                    that.$infoByBatch({
                        msg: 'initSubscribeInviteShareCard no thisPage',
                        data: r
                    });
                return (0, a.f)(
                    null == s
                        ? void 0
                        : s.$prepareShare(
                              {
                                  cardMsgFromServer: {
                                      path: a.L.captain,
                                      shareScene: 10001,
                                      params: {
                                          userNo: r.ownerUserNo,
                                          is_auto_subscribe: 1,
                                          owner_user_no: that.commanderUserNo || r.ownerUserNo
                                      }
                                  }
                              },
                              104
                          ),
                    function (a) {
                        var { nextMessage: r } = a || {};
                        that.s({
                            subscribeInviteShareLoading: false,
                            shareCard: r
                        });
                        that.isInitSubscribeShareCard = true;
                    }
                );
            }
        }),
        handleShare() {
            var { shareTrackingInfo: e } = this;
            if (e) {
                (0, a.y)({
                    page_el_sn: e.share,
                    extParams: {
                        activity_no: e.activityNo
                    }
                });
            }
        },
        createPoster: (0, a._)(function () {
            var that = this;
            var { collectionActivityNo: s, shareTrackingInfo: t, needRefresh: i, showMmpMoments: n, acgPosterShare: o } = that;
            var { shareImage: h } = that;
            if (t) {
                (0, a.y)({
                    page_el_sn: t.poster,
                    extParams: {
                        activity_no: t.activityNo
                    }
                });
            }
            if (i || n) {
                that.s({
                    shareImage: null,
                    showMomentsShareTips: false
                });
                h = null;
            }
            if (!h) {
                that.$showLoading({
                    title: '图片生成中...'
                });
                var c = {
                    collectionActivityNo: s,
                    shareScene: 1,
                    shareType: a.ef.TIMELINE
                };
                var { shareParams: S } = that;
                if (S && S.shareScene) {
                    c = S;
                }
                if (o) {
                    c.shareScene = 120;
                }
                var u = e(
                    e({}, c.transparentParams || {}),
                    {},
                    {
                        _x_ref_share_src: (0, a.k)(that, '$currentPage.pageProperties.page_sn') + '_topshare_poster'
                    }
                );
                return (0, a.f)(
                    that
                        .$generalSharePoster({
                            data: e(
                                e(
                                    {
                                        dataOnly: 0
                                    },
                                    c
                                ),
                                {},
                                {
                                    transparentParams: u
                                }
                            )
                        })
                        .catch(a.e),
                    function (e) {
                        var { result: a } = e || {};
                        that.$hideLoading();
                        if (a) {
                            var { shareImages: s, momentsForWxVolist: t, imageUrl: i } = a;
                            that.s({
                                showShareImage: true,
                                momentsForWxVolist: (n && t) || [],
                                shareImage: {
                                    url: i
                                },
                                multiShareImages: (s || []).map((e) => e.url)
                            });
                            that.t('posterShareClick');
                        }
                    }
                );
            }
            that.s({
                showShareImage: true
            });
        }),
        showShareMoments() {
            this.s({
                defaultLocation: 1
            });
            this.createPoster();
        },
        saveImage(e) {
            var { imgUrl: r } = (0, a.g)(e);
            if (r) {
                (0, a.Q)(r, {
                    successToast: '图片保存成功，可以去朋友圈分享啦'
                })
                    .then(() => {
                        this.s({
                            generateFail: false,
                            showShareImage: false
                        });
                    })
                    .catch((e) => {
                        this.$errorV2({
                            name: '保存海报到相册失败: topShare',
                            data: {
                                imageUrl: r,
                                errMsg: e
                            },
                            errorCode: 17723201
                        });
                    });
            }
        },
        goToChat() {
            this.t('goToChat');
        },
        tm() {
            var { shareTrackingInfo: e } = this;
            if (e) {
                (0, a.y)({
                    page_el_sn: e.recommend,
                    extParams: {
                        activity_no: e.activityNo,
                        icon_type: 'new'
                    }
                });
            }
            this.t('showRecommendDialog');
        },
        tn() {
            this.$impr({
                page_el_sn: a.a1.transMomentsTips
            });
        },
        goToXCMaterial() {
            this.t('goToXCMaterial');
        },
        to() {
            if (!this.subscribeInviteShareLoading) {
                var e = !this.showSubscribePanel;
                var r = {
                    showSubscribePanel: e
                };
                if (e && !this.showSubscribeTips) {
                    a.w.setStorageSync('127', true);
                    r.showSubscribeTips = true;
                }
                this.s(r);
                var { shareTrackingInfo: s } = this;
                if (s && e) {
                    this.$click({
                        page_el_sn: s.subscribeInvite
                    });
                }
            }
        }
    }
});
</script>
<style>
.btn {
    align-items: center;
    background: transparent;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-direction: column;
    flex-grow: 0;
    flex-shrink: 0;
    font-size: 34rpx;
    height: auto;
    justify-content: center;
    line-height: normal;
    padding: 0;
    text-align: center;
}
.btn.a13 {
    position: relative;
}
.btn:not(:first-child) {
    margin-left: 32rpx;
}
.btn::after {
    display: none;
}
.btn .a14 {
    color: #9c9c9c;
    font-size: 22rpx;
    font-weight: 400;
    height: 22rpx;
    line-height: 20rpx;
    margin-top: 4rpx;
    max-width: 80rpx;
    text-align: center;
    white-space: nowrap;
}
.a15 {
    position: relative;
}
.a13 .nl,
.a17 .nl {
    position: absolute;
    right: 0;
    top: 0;
}
.a18 {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    position: absolute;
    right: 32rpx;
    top: 14rpx;
    z-index: 103;
}
.a18 .a19 {
    height: 52rpx;
    width: 52rpx;
}
.a1_ {
    background-image: linear-gradient(180deg, hsla(0, 0%, 100%, 0.05), #fff);
    border-radius: 0 0 16rpx 16rpx;
    height: 64rpx;
    justify-content: space-between;
    margin-top: 32rpx;
    position: relative;
    width: 702rpx;
}
.a1-,
.a1_ {
    display: flex;
}
.a1- {
    align-items: center;
    flex: 1;
    justify-content: center;
}
.a2a {
    display: inline-block;
    height: 40rpx;
    width: 40rpx;
}
.a2b {
    align-items: center;
    display: flex;
    position: relative;
}
.a2c {
    color: #58595b;
    display: inline;
    font-size: 24rpx;
    font-weight: 400;
    margin-left: 8rpx;
}
.a2d {
    flex-direction: row !important;
    flex-flow: nowrap;
}
.a2e {
    margin: 0 auto 24rpx !important;
    position: relative;
}
.a2e::after {
    background-color: rgba(0, 0, 0, 0.12);
    content: '';
    height: 24rpx;
    position: absolute;
    right: 0;
    width: 1px;
}
.a2f {
    margin: 0 auto 24rpx !important;
}
.a2g {
    position: relative;
}
.a2h {
    align-items: center;
    background: transparent;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-direction: row;
    flex-grow: 0;
    flex-shrink: 0;
    font-size: 34rpx;
    height: auto;
    justify-content: center;
    line-height: normal;
    padding: 0;
    text-align: center;
}
.a2h:not(:first-child) {
    margin-left: 32rpx;
}
.a2h::after {
    display: none;
}
.a2h .a14 {
    color: #9c9c9c;
    font-size: 22rpx;
    font-weight: 400;
    height: 22rpx;
    line-height: 20rpx;
    margin-top: 4rpx;
    max-width: 80rpx;
    text-align: center;
}
.a2i {
    background-color: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    bottom: 86rpx;
    color: #fff;
    font-size: 24rpx;
    line-height: 1;
    padding: 8rpx;
    right: 4rpx;
    white-space: nowrap;
}
.a2i,
.a2i::after {
    position: absolute;
}
.a2i::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/00b9.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    bottom: -6rpx;
    content: '';
    height: 6rpx;
    right: 32rpx;
    transform: rotate(180deg);
    width: 16rpx;
}
</style>
