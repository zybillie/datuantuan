<template>
    <view>
        <p @close="hide($event, { closeType: 'bg' })" data-close-type="bg" maskBgColor="rgba(0,0,0,0.7)" :show="show">
            <v :class="$isAcgTheme ? 'gc' : ''" slot="body" v-if="supportPreview">
                <df
                    @closeShareImage="hide"
                    @currentIndex="rT"
                    @onTapShare="rQ"
                    :shareCard="shareParams.multiShareParams.shareCard || shareParams"
                    :shareSaveImgSize="shareSaveImgSize"
                    :show="show"
                    :showUseLabel="showUseLabel"
                    :subjectColor="subjectColor"
                    :type="type"
                    v-if="currentPanelItem === PanelItem.shareCard && show"
                ></df>
                <slot name="out-panel"></slot>
                <dk @close="hide" @confirm="r1" :copyLinkItems="copyLinkList" v-if="showCopyLinkPanel && currentPanelItem === PanelItem.shortLink"></dk>
                <di
                    @close="hide"
                    :collectionActivityNo="collectionActivityNo"
                    :organizer="organizer"
                    :supplyInfo="supplyInfo"
                    track="7446289"
                    v-if="!relatedMmpMoments && currentPanelItem === PanelItem.material"
                ></di>
                <dh
                    :activityNo="collectionActivityNo || shareInfo.activityNo || shareParams.collectionActivityNo"
                    @copyPasswordFinish="copyPasswordFinish"
                    :goodsId="shareParams.goodsId || shareInfo.goodsId"
                    :hasHelpSellBtn="hasHelpSellBtn"
                    :shareParams="shareParams"
                    :sharedUserNo="sharedUserNo || shareInfo.sharedUserNo || shareParams.sharedUserNo"
                    v-if="wordPassword && currentPanelItem === PanelItem.wordPassword"
                ></dh>
                <v class="ats">
                    <v class="aub"></v>
                    <a @longpress.native="saveImage" mode="widthFix" :src="imageUrl" vClass="att" v-if="show && showPreviewImg && imageUrl"></a>
                    <slot name="top"></slot>
                    <scroll-view scrollX class="atm">
                        <v class="atu share-items-class" :style="'width: ' + (itemNum * 136 + 40) + 'rpx'">
                            <v class="atx" v-if="showShareCard">
                                <button
                                    @tap="parseEventDynamicCode($event, customMessageShare || PanelItem.shareCard !== currentPanelItem ? 'rP' : 'onTapShare')"
                                    :class="'aty at2 ' + (currentPanelItem === PanelItem.shareCard ? 'atq' : '')"
                                    :data-current-index="currentIndex"
                                    :data-info="dataShareInfo"
                                    :data-scene="shareParams.shareScene"
                                    :data-share-position="sharePosition || 'sharepanel'"
                                    data-share-type="custom"
                                    data-share-way="card"
                                    :data-type="type"
                                    :openType="customMessageShare || PanelItem.shareCard !== currentPanelItem ? '' : 'share'"
                                >
                                    <a vClass="at3"></a>
                                </button>
                                <v :class="'d4 ' + (PanelItem.shareCard === currentPanelItem ? 'at0' : '')">分享到微信</v>
                            </v>
                            <v @tap.native="createPoster" class="atx" v-if="!noTimeline">
                                <v :class="'aty ' + (currentPanelItem === PanelItem.sharePoster ? 'atq' : '')">
                                    <v class="at4"></v>
                                </v>
                                <v :class="'d4 ' + (PanelItem.sharePoster === currentPanelItem ? 'at0' : '')">
                                    <e useNew :log="TRACKING.posterSharePageElSn">分享海报</e>
                                </v>
                            </v>
                            <v @tap.native="rR" class="atx" v-if="acgPosterShare">
                                <v :class="'aty ' + (currentPanelItem === PanelItem.acgPosterShare ? 'atq' : '')">
                                    <v class="at5"></v>
                                </v>
                                <v :class="'d4 ' + (PanelItem.acgPosterShare === currentPanelItem ? 'at0' : '')">
                                    <e useNew :log="TRACKING.posterSharePageElSn">余量图</e>
                                </v>
                            </v>
                            <v @tap.native="r6" class="atx" v-if="showAddFansPoster">
                                <v :class="'aty ' + (currentPanelItem === PanelItem.fansPoster ? 'atq' : '')">
                                    <v class="at6"></v>
                                    <v class="atz">新</v>
                                </v>
                                <v :class="'d4 ' + (currentPanelItem === PanelItem.fansPoster ? 'at0' : '')">
                                    <e useNew :log="TRACKING.addFansPosterEle">加粉海报</e>
                                </v>
                            </v>
                            <v @tap.native="rW" class="atx" v-if="canShowShortLink && showShortLink">
                                <v :class="'aty ' + (currentPanelItem === PanelItem.shortLink ? 'atq' : '')">
                                    <v class="atn"></v>
                                </v>
                                <v :class="'d4 ' + (PanelItem.shortLink === currentPanelItem ? 'at0' : '')">
                                    <e useNew :log="TRACKING.shortLinkPageElSn">复制链接</e>
                                </v>
                            </v>
                            <v @tap.native="r3" class="atx" v-if="wordPassword">
                                <v :class="'aty ' + (currentPanelItem === PanelItem.wordPassword ? 'atq' : '')">
                                    <v class="ato"></v>
                                </v>
                                <v :class="'d4 ' + (PanelItem.wordPassword === currentPanelItem ? 'at0' : '')">
                                    <e useNew :log="TRACKING.activityMaterialElsn">分享口令</e>
                                </v>
                                <v :class="'at1 ' + (!relateInfo.showEntry && !showActivityMaterial && canShowShortLink ? 'left' : '')" v-if="!sharePanelGroupPasswordTip"></v>
                            </v>
                            <v @tap.native="forwardRelateWechatPage" class="atx" v-if="relateInfo.showEntry">
                                <v :class="'aty ' + (currentPanelItem === PanelItem.officialAccount ? 'atq' : '')">
                                    <v class="at7"></v>
                                </v>
                                <v :class="'d4 ' + (PanelItem.officialAccount === currentPanelItem ? 'at0' : '')">
                                    <e useNew :log="TRACKING.insertPublicAcountPageElSn">插入公众号</e>
                                </v>
                            </v>
                            <v @tap.native="r4" class="atx" v-if="showActivityMaterial">
                                <v :class="'aty ' + (currentPanelItem === PanelItem.material ? 'atq' : '')">
                                    <v class="atp"></v>
                                </v>
                                <v :class="'d4 ' + (PanelItem.material === currentPanelItem ? 'at0' : '')">
                                    <e useNew :log="TRACKING.activityMaterialElsn">本团素材</e>
                                </v>
                            </v>
                        </v>
                    </scroll-view>
                    <slot></slot>
                    <v class="s-" v-if="!hasTabBar"></v>
                </v>
            </v>
            <v :class="$isAcgTheme ? 'gc' : ''" slot="body" v-else>
                <df
                    @closeShareImage="hide"
                    @currentIndex="rT"
                    @onTapShare="rQ"
                    :shareCard="shareParams.multiShareParams.shareCard"
                    :shareSaveImgSize="shareSaveImgSize"
                    :show="show"
                    v-if="shareParams.multiShareParams.shareCard"
                ></df>
                <dk @close="hide" @confirm="r1" :copyLinkItems="copyLinkList" v-if="showCopyLinkPanel && currentPanelItem === PanelItem.shortLink"></dk>
                <dh
                    :activityNo="collectionActivityNo || shareInfo.activityNo || shareParams.collectionActivityNo"
                    @copyPasswordFinish="copyPasswordFinish"
                    :goodsId="shareParams.goodsId || shareInfo.goodsId"
                    :hasHelpSellBtn="hasHelpSellBtn"
                    :shareParams="shareParams"
                    :sharedUserNo="sharedUserNo || shareInfo.sharedUserNo || shareParams.sharedUserNo"
                    v-if="wordPassword && currentPanelItem === PanelItem.wordPassword"
                ></dh>
                <slot name="out-panel"></slot>
                <v class="atl">
                    <a @longpress.native="saveImage" mode="widthFix" :src="imageUrl" vClass="att" v-if="show && showPreviewImg && imageUrl"></a>
                    <slot name="top"></slot>
                    <scroll-view scrollX class="atm">
                        <v class="atu share-items-class" :style="'width: ' + (itemNum * 136 + 40) + 'rpx'">
                            <v class="atx" v-if="showShareCard">
                                <button
                                    @tap="parseEventDynamicCode($event, customMessageShare ? 'rP' : 'onTapShare')"
                                    class="aty at2"
                                    :data-current-index="currentIndex"
                                    :data-info="dataShareInfo"
                                    :data-scene="shareParams.shareScene"
                                    :data-share-position="sharePosition || 'sharepanel'"
                                    data-share-type="custom"
                                    data-share-way="card"
                                    :data-type="type"
                                    :openType="customMessageShare ? '' : 'share'"
                                >
                                    <a vClass="at3"></a>
                                </button>
                                <v class="d4">分享到微信</v>
                            </v>
                            <v @tap.native="createPoster" class="atx" v-if="!noTimeline">
                                <v class="aty">
                                    <v class="at4"></v>
                                </v>
                                <v class="d4">
                                    <e :log="TRACKING.posterSharePageElSn">分享海报</e>
                                </v>
                            </v>
                            <v @tap.native="rR" class="atx" v-if="acgPosterShare">
                                <v :class="'aty ' + (currentPanelItem === PanelItem.acgPosterShare ? 'atq' : '')">
                                    <v class="at5"></v>
                                </v>
                                <v :class="'d4 ' + (PanelItem.acgPosterShare === currentPanelItem ? 'at0' : '')">
                                    <e useNew :log="TRACKING.posterSharePageElSn">余量图</e>
                                </v>
                            </v>
                            <v @tap.native="rW" class="atx" v-if="canShowShortLink && showShortLink">
                                <v :class="'aty ' + (currentPanelItem === PanelItem.shortLink ? 'atq' : '')">
                                    <v class="atn"></v>
                                </v>
                                <v :class="'d4 ' + (PanelItem.shortLink === currentPanelItem ? 'at0' : '')">
                                    <e :log="TRACKING.shortLinkPageElSn">复制链接</e>
                                </v>
                            </v>
                            <v @tap.native="r3" class="atx" v-if="wordPassword">
                                <v :class="'aty ' + (currentPanelItem === PanelItem.wordPassword ? 'atq' : '')">
                                    <v class="ato"></v>
                                </v>
                                <v :class="'d4 ' + (PanelItem.wordPassword === currentPanelItem ? 'at0' : '')">
                                    <e useNew :log="TRACKING.activityMaterialElsn">分享口令</e>
                                </v>
                                <v :class="'at1 ' + (!relateInfo.showEntry && canShowShortLink ? 'left' : '')" v-if="!sharePanelGroupPasswordTip"></v>
                            </v>
                            <v @tap.native="forwardRelateWechatPage" class="atx" v-if="relateInfo.showEntry">
                                <v class="aty">
                                    <v class="at7"></v>
                                </v>
                                <v class="d4">
                                    <e :log="TRACKING.insertPublicAcountPageElSn">插入公众号</e>
                                </v>
                            </v>
                        </v>
                    </scroll-view>
                    <slot></slot>
                    <v class="p5"></v>
                    <v @tap.native="hide($event, { closeType: 'btn' })" class="u6" data-close-type="btn">取消</v>
                    <v class="s-" v-if="!hasTabBar"></v>
                </v>
            </v>
        </p>
        <dg @generatePoster="generatePoster" @generatePosterFail="generatePosterFail" :imageData="imageData" :show="showCanvas" trackShareType="sharePanel" v-if="showCanvas"></dg>
        <h
            :alwaysFmtMomentsInfo="alwaysFmtMomentsInfo"
            @closeShareImage="closeShareImage($event, { tagId: 'share-image' })"
            @save="saveImage($event, { tagId: 'share-image' })"
            :dataShareInfo="dataShareInfo"
            id="share-image"
            :momentsForWxVolist="
                shareParams.multiShareParams.sharePoster.momentsForWxVolist.length && showMmpMoments
                    ? shareParams.multiShareParams.sharePoster.momentsForWxVolist
                    : momentsForWxVolist
            "
            :multiShareImages="shareParams.multiShareParams.sharePoster.imageUrls || shareParams"
            :newVersion="newVersion"
            :posterTitleText="posterTitleText"
            :shareImage="shareImage"
            :shareParams="shareParams"
            :shareRouterPosition="sharePosition"
            :show="showShareImage && (!(supportPreview && PanelItem.sharePoster !== currentPanelItem) || !(supportPreview && PanelItem.acgPosterShare !== currentPanelItem))"
            :subjectColor="subjectColor"
            :supportPreview="supportPreview"
            :type="type"
            :useWxShareImageMenu="useWxShareImageMenu"
            v-if="!resetShareImage || show"
        ></h>
        <dj @close="r5" v-if="showPwdCopyGuide"></dj>
        <dl @close="r7" :shareParams="shareParams" :type="type" v-if="currentPanelItem === PanelItem.fansPoster"></dl>
    </view>
</template>

<script>
import __wtu_imp_h from '../dt/a';
import df from '../du/a';
import dg from '../bh/a';
import __wtu_imp_e from '../b1/b';
import p from '../b7/c';
import dh from '../eo/a';
import di from '../dl/a';
import dj from './c/a';
import dk from './b/a';
import dl from './a/a';
import __wtu_imp_a from '../bv/e';
var e = require('../../@babel/runtime/w');
var a = require('../../c');
var t = {
    shortLinkPageElSn: 5452692,
    cardSharePageElSn: 5452690,
    insertPublicAcountPageElSn: 5452714,
    posterSharePageElSn: 5452691,
    activityMaterialElsn: 7430765,
    addFansPosterEle: 9186990
};
var r = [
    {
        id: a.eI.INTERNAL,
        title: '微信内部链接',
        desc: '（会话、朋友圈等）',
        selected: true,
        dialogImg: (0, a.u)('wx/5544')
    },
    {
        id: a.eI.EXTERNAL,
        title: '微信外部链接',
        desc: '（短信、网页、邮件等场景）',
        dialogImg: (0, a.u)('wx/129a')
    }
];
var s = [12, 13, 14];
var { store: i = {} } = getApp();
var {
    main: { systemInfo: n }
} = i.getState && i.getState();
var h = (0, a.aK)(n.SDKVersion, '2.14.3') >= 0;
(0, a.p)({
    externalClasses: ['share-items-class', 'offset-item-class'],
    options: {
        multipleSlots: true
    },
    p: {
        shareTrackingInfo: [3, null],
        showShareCard: [2, true],
        hasHelpSellBtn: [2, false],
        wordPassword: [
            2,
            false,
            function (e) {
                if (e) {
                    this.rM();
                }
            }
        ],
        type: [0, ''],
        subjectColor: [0, '#07c160'],
        show: [
            2,
            false,
            function (e) {
                if (e) {
                    this.s({
                        currentIndex: 0,
                        currentPanelItem: 0
                    });
                    if (this.$currentPage && this.newVersion) {
                        this.rN();
                    } else {
                        this.rO();
                    }
                    this.rU();
                    this.rY();
                    this.rZ();
                    this.r2();
                } else {
                    if (this.showShareImage) {
                        this.s({
                            showShareImage: false
                        });
                    }
                }
            }
        ],
        canShowShortLink: [2, false],
        supportPreview: [2, false],
        useWxShareImageMenu: [2, false],
        directWxShareImage: [2, false],
        shareInfo: [3, {}],
        sharePosition: [0, 'sharepanel'],
        shareParams: [3, {}],
        relateInfo: [
            3,
            {
                showEntry: false,
                activityNo: '',
                userNo: ''
            },
            function (e) {
                if (e && (null == e ? void 0 : e.showEntry)) {
                    this.r2();
                }
            }
        ],
        showPreviewImg: [2, false],
        noTimeline: [2, false],
        acgPosterShare: [2, false],
        customMessageShare: [2, false],
        preLoad: [2, true],
        newVersion: [2, false],
        showMmpMoments: [2, false],
        externalLink: [2, false],
        showActivityMaterial: [2, false],
        relatedMmpMoments: [2, false],
        collectionActivityNo: [0, ''],
        organizer: [3, {}],
        supplyInfo: [3, {}],
        alwaysFmtMomentsInfo: [2, false],
        resetShareImage: [2, false],
        externalLinkData: [3, {}],
        sharedUserNo: [0, ''],
        showUseLabel: [2, true],
        showAddFansPoster: [2, false],
        shareSaveImgSize: [1, 0],
        posterTitleText: [0, '分享海报预览'],
        customCopyLinkList: [
            4,
            [],
            function (e) {
                if (e && e.length) {
                    this.s({
                        copyLinkList: e
                    });
                }
            }
        ]
    },
    d: {
        showShareImage: false,
        width: 630,
        height: 1156,
        imageData: {},
        showCanvas: false,
        dataShareInfo: null,
        name: '',
        imageUrl: '',
        generateFail: false,
        currentPanelItem: 0,
        itemNum: 1,
        PanelItem: {
            shareCard: 0,
            sharePoster: 1,
            shortLink: 2,
            officialAccount: 3,
            material: 4,
            wordPassword: 5,
            fansPoster: 6,
            acgPosterShare: 7
        },
        requestParams: {},
        currentIndex: 0,
        TRACKING: t,
        copyLinkList: r,
        shareImage: null,
        showCopyLinkPanel: false,
        copyLinkPanelZindex: {
            'z-index': 9999
        },
        recentName: '',
        showShortLink: true,
        clipPathMap: {},
        momentsForWxVolist: [],
        showPwdCopyGuide: false,
        sharePanelGroupPasswordTip: false
    },
    lifetimes: {
        attached() {
            this.s({
                hasTabBar: (0, a.cZ)()
            });
        }
    },
    m: {
        rM() {
            try {
                var e = a.w.getStorageSync('144');
                if (e) {
                    this.s({
                        sharePanelGroupPasswordTip: e
                    });
                }
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
        },
        rN: (0, a._)(function () {
            var e;
            var t;
            var that = this;
            var { shareParams: s, type: i, supportPreview: n, preLoad: h } = that;
            if (!n && h) {
                null === (e = that.$currentPage) ||
                    void 0 === e ||
                    e.$prepareShare(
                        {
                            cardMsgFromServer: s
                        },
                        i || s.shareScene
                    );
            }
            if (!that.noTimeline) {
                that.s({
                    shareImage: null
                });
                return (0, a.f)(
                    null === (t = that.$currentPage) || void 0 === t
                        ? void 0
                        : t.$prepareShare(
                              {
                                  posterMsgFromServer: s
                              },
                              i || s.shareScene
                          ),
                    function (e) {
                        var { nextPoster: a = {} } = e || {};
                        that.s({
                            shareImage: {
                                url: a.imageUrl,
                                width: 630,
                                height: 878
                            }
                        });
                    }
                );
            }
        }),
        getActivityNo() {
            var e = this.shareInfo || {};
            var a = this.shareParams || {};
            return e.activityNo || a.collectionActivityNo || a.activityNo;
        },
        rO: (0, a._)(function () {
            var that = this;
            if (that.preLoad) {
                var r = that.shareInfo || {};
                var s = that.shareParams || {};
                var i = that.getActivityNo();
                var n = s.path || r.path;
                var h = e(
                    e({}, r),
                    {},
                    {
                        title: r.title || s.title,
                        imageUrl: r.imageUrl || s.imageUrl,
                        activityNo: i,
                        path: n,
                        trackShareRouterPosition: 'sharePanel',
                        trackShareStatus: 'failure',
                        trackShareStartTime: new Date().getTime(),
                        subActivityType: r.subActivityType || s.subActivityType
                    }
                );
                that.s({
                    dataShareInfo: h
                });
                return (0, a.f)(
                    that
                        .$generalShareTicket(
                            {
                                noSignRetry: true,
                                data: {
                                    shareType: a.ef.SESSION,
                                    shareScene: r.shareScene || s.shareScene || 1,
                                    collectionActivityNo: i,
                                    ownerUserNo: s && s.ownerUserNo,
                                    parentOrderSn: s && s.parentOrderSn,
                                    goodsId: s && s.goodsId,
                                    orderGroupSn: s && s.orderGroupSn
                                }
                            },
                            false
                        )
                        .catch(a.e),
                    function (a) {
                        var { result: r = {} } = a || {};
                        h = e(
                            e({}, h),
                            {},
                            {
                                title: r && r.shareText,
                                imageUrl: r && r.imageUrl,
                                wxActivityId: (r && r.wxActivityId) || '',
                                shareResult: r,
                                trackShareStatus: 'success',
                                shareMissionSn: r && r.gamePlaySn
                            }
                        );
                        that.s({
                            dataShareInfo: h
                        });
                    }
                );
            }
            that.s({
                dataShareInfo: null
            });
        }),
        hide(e) {
            var { closeType: t } = (0, a.g)(e);
            setTimeout(() => {
                this.t('close', {
                    closeType: t
                });
            }, 200);
        },
        rP(e) {
            var r = (0, a.g)(e, 'info');
            var { supportPreview: s, customMessageShare: i, currentPanelItem: n, PanelItem: h } = this;
            i
                ? ((0, a.y)({
                      page_el_sn: t.cardSharePageElSn,
                      extParams: {
                          ktt_share_style: this.name
                      }
                  }),
                  this.t('onCustomMessageShare', {
                      customShareInfo: r
                  }))
                : s &&
                  n !== h.shareCard &&
                  this.s({
                      currentPanelItem: h.shareCard,
                      showShareImage: false
                  });
        },
        rQ(e) {
            var { saveImgSelect: t } = (0, a.g)(e);
            this.t('onShareMultiCard', {
                saveImgSelect: t
            });
            this.hide();
        },
        onTapShare() {
            var { shareTrackingInfo: e, name: r, recentName: s } = this;
            if (e) {
                (0, a.y)({
                    page_el_sn: e.share,
                    extParams: {
                        activity_no: e.activityNo,
                        ktt_share_style: r,
                        recent_share_style: s
                    }
                });
            }
            (0, a.y)({
                page_el_sn: t.cardSharePageElSn,
                extParams: {
                    ktt_share_style: r,
                    recent_share_style: s
                }
            });
            this.hide();
        },
        closeShareImage(e) {
            this.s({
                showShareImage: false,
                shareImage: {}
            });
            this.hide(e);
        },
        generatePoster(e) {
            this.r8({
                shareImage: e.detail,
                showShareImage: true,
                showCanvas: false,
                generateFail: false
            });
        },
        generatePosterFail: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$generalSharePoster({
                        data: e(
                            {
                                dataOnly: 0
                            },
                            that.requestParams
                        )
                    })
                    .catch(a.e),
                function (e) {
                    var { result: a } = e || {};
                    that.$hideLoading();
                    if (a) {
                        that.r8({
                            showCanvas: false,
                            showShareImage: true,
                            generateFail: true,
                            requestParams: {},
                            shareImage: {
                                url: a.imageUrl,
                                width: 630,
                                height: 878
                            }
                        });
                    }
                }
            );
        }),
        createPoster() {
            var { shareInfo: e, shareTrackingInfo: r, shareParams: s } = this;
            this.s({
                currentPanelItem: 1,
                posterTitleText: '分享海报预览'
            });
            if (r) {
                (0, a.y)({
                    page_el_sn: r.poster || t.posterSharePageElSn,
                    extParams: {
                        activity_no: r.activityNo
                    }
                });
            }
            (0, a.aE)(s || {}) && (0, a.aE)(e || {})
                ? (0, a.h)({
                      title: '生成图片失败，请稍后再试',
                      icon: 'none'
                  })
                : this.newVersion
                ? this.r8({
                      showShareImage: true
                  })
                : (0, a.k)(s, 'multiShareParams')
                ? (this.t('sharePosterbtnAction'),
                  this.r8({
                      showShareImage: true,
                      shareImage: {
                          url: (0, a.k)(s, 'multiShareParams.sharePoster.imageUrl'),
                          width: 630,
                          height: 878
                      }
                  }))
                : this.rS();
        },
        rR: (0, a._)(function () {
            var that = this;
            var { shareInfo: s, shareTrackingInfo: i, shareParams: n, sharePosition: h } = that;
            that.s({
                currentPanelItem: 7,
                posterTitleText: '余量图预览',
                showShareImage: false
            });
            if (i) {
                (0, a.y)({
                    page_el_sn: i.poster || t.posterSharePageElSn,
                    extParams: {
                        activity_no: i.activityNo
                    }
                });
            }
            if (!(0, a.aE)(n || {}) || !(0, a.aE)(s || {})) {
                that.$showLoading({
                    title: '图片生成中...'
                });
                var o = n;
                o.shareScene = 120;
                if (s.activityNo) {
                    o.collectionActivityNo = s.activityNo;
                }
                that.s({
                    'shareParams.multiShareParams.sharePoster.imageUrls': []
                });
                var l = e(
                    e(
                        {
                            dataOnly: 0
                        },
                        o
                    ),
                    {},
                    {
                        shareType: a.ef.TIMELINE
                    }
                );
                var c = (0, a.k)(that, '$currentPage.pageProperties.page_sn') + '_' + (h || 'sharepanel') + '_poster';
                l.transparentParams = e(
                    e({}, l.transparentParams || {}),
                    {},
                    {
                        _x_ref_share_src: c
                    }
                );
                return (0, a.G)(
                    (0, a.o)(
                        function () {
                            return (0, a.f)(
                                that.$generalSharePoster({
                                    data: l
                                }),
                                function (e) {
                                    var { result: a } = e || {};
                                    that.$hideLoading();
                                    that.r8({
                                        showShareImage: true,
                                        shareImage: {
                                            url: a && a.imageUrl,
                                            width: 630,
                                            height: 878
                                        },
                                        momentsForWxVolist: []
                                    });
                                }
                            );
                        },
                        function (e) {
                            that.$hideLoading();
                            (0, a.h)({
                                title: e.errorMsg,
                                icon: 'none'
                            });
                            that.$errorV2({
                                name: 'fail_generalSharePoster',
                                data: {
                                    e: e
                                },
                                errorCode: 17723201
                            });
                        }
                    )
                );
            }
            (0, a.h)({
                title: '生成图片失败，请稍后再试',
                icon: 'none'
            });
        }),
        rS: (0, a._)(function () {
            var that = this;
            that.$showLoading({
                title: '图片生成中...'
            });
            var r;
            var { shareInfo: s, shareParams: i, sharePosition: n } = that;
            if ((0, a.aE)(i)) {
                if (s.userNo) {
                    var h = s.shareScene;
                    that.s({
                        shareImage: null
                    });
                    r = {
                        shareScene: h || (s.isSelf ? 2 : 3),
                        ownerUserNo: s.isSelf ? '' : s.userNo,
                        params: s.params || {}
                    };
                } else {
                    r = {
                        shareScene: s.shareScene || 1,
                        collectionActivityNo: s.activityNo,
                        params: s.params || {}
                    };
                }
            } else {
                r = i;
            }
            var o = e(
                e(
                    {
                        dataOnly: 0
                    },
                    r
                ),
                {},
                {
                    shareType: a.ef.TIMELINE
                }
            );
            var l = (0, a.k)(that, '$currentPage.pageProperties.page_sn') + '_' + (n || 'sharepanel') + '_poster';
            o.transparentParams = e(
                e({}, o.transparentParams || {}),
                {},
                {
                    _x_ref_share_src: l
                }
            );
            return (0, a.G)(
                (0, a.o)(
                    function () {
                        return (0, a.f)(
                            that.$generalSharePoster({
                                data: o
                            }),
                            function (e) {
                                var { result: a } = e || {};
                                that.$hideLoading();
                                var s = (that.showMmpMoments && (null == a ? void 0 : a.momentsForWxVolist)) || [];
                                1 === o.dataOnly
                                    ? that.s({
                                          showCanvas: true,
                                          imageData: (a && a.imageData) || {},
                                          requestParams: r,
                                          momentsForWxVolist: s
                                      })
                                    : that.r8({
                                          showShareImage: true,
                                          shareImage: {
                                              url: a && a.imageUrl,
                                              width: 630,
                                              height: 878
                                          },
                                          momentsForWxVolist: s
                                      });
                            }
                        );
                    },
                    function (e) {
                        that.$hideLoading();
                        (0, a.h)({
                            title: '生成海报失败，请稍后再试',
                            icon: 'none'
                        });
                        that.$errorV2({
                            name: 'fail_generalSharePoster',
                            data: {
                                e: e
                            },
                            errorCode: 17723201
                        });
                    }
                )
            );
        }),
        rT(e) {
            var { currentIndex: t, name: r, recentName: s } = (0, a.g)(e);
            this.s({
                currentIndex: t,
                name: r,
                recentName: s
            });
        },
        forwardRelateWechatPage() {
            var { relateInfo: e } = this;
            (0, a.y)({
                page_el_sn: t.insertPublicAcountPageElSn
            });
            this.s({
                currentPanelItem: 3
            });
            var { activityNo: r, userNo: s, isTopicActivity: i } = e || {};
            var { userNo: n = '' } = (0, a.c7)() || {};
            this.$infoByBatch({
                msg: 'forwardRelateWechatPage',
                data: {
                    relateInfo: e,
                    activity_no: r || '',
                    user_no: s || ''
                }
            });
            (0, a.T)({
                pageName: 'ktt_relate_wechat',
                params: {
                    activity_no: r || '',
                    user_no: s || '',
                    ref_share_user_no: n,
                    is_top_activity: i
                }
            });
            if (this.supportPreview) {
                this.hide();
            }
        },
        saveImage(e) {
            var t;
            var { imgUrl: r } = (0, a.g)(e);
            var { shareImage: s, imageUrl: i, generateFail: n } = this;
            var h = r || i || (null == s ? void 0 : s.url);
            var o = /(\w+):\/\/tmp/.test(h);
            var l = /https?:\/\/.*?\.com/.test(h);
            t = !!o || !l;
            (0, a.Q)(h, {
                needDownload: !t,
                successToast: '图片保存成功，可以去朋友圈分享啦'
            })
                .then(() => {
                    this.s({
                        generateFail: false,
                        showShareImage: false
                    });
                    this.hide();
                })
                .catch((e) => {
                    this.$errorV2({
                        name: '保存海报到相册失败: sharePanel',
                        data: {
                            errMsg: e,
                            imageUrl: h,
                            needDownload: !t || n
                        },
                        errorCode: 17723201
                    });
                });
        },
        copyPasswordFinish(e) {
            var { isFromCopySuccess: t } = (0, a.g)(e);
            this.hide();
            if (t) {
                this.s({
                    showPwdCopyGuide: true
                });
            }
        },
        rU() {
            var that = this;
            if (this.canShowShortLink) {
                (0, a.b)({
                    url: '/api/ktt_gateway/kttshare/mini/program/short_link/check_entrance',
                    $s: true,
                    $c: true
                })
                    .then(function (a) {
                        var { result: t = {} } = void 0 === a ? {} : a;
                        var { hasEntrance: r } = t;
                        that.s({
                            showShortLink: !!r
                        });
                        if (r) {
                            that.r2();
                        }
                    })
                    .catch(a.e);
            }
        },
        rV(e) {
            var a;
            var t;
            if (void 0 === e) {
                e = 'shortLink';
            }
            var { newVersion: r, type: s, dataShareInfo: i, shareParams: n = {}, sharePosition: h } = this;
            return r
                ? null === (a = this.$currentPage) || void 0 === a
                    ? void 0
                    : a.$share({
                          type: s || n.shareScene
                      })
                : null === (t = this.$currentPage) || void 0 === t
                ? void 0
                : t.onShareAppMessage({
                      from: '',
                      target: {
                          dataset: {
                              shareType: 'custom',
                              type: s,
                              info: i,
                              currentIndex: this.currentIndex,
                              sharePosition: h,
                              shareWay: e
                          }
                      }
                  });
        },
        rW() {
            var { externalLink: e, customCopyLinkList: a } = this;
            this.s({
                currentPanelItem: 2
            });
            e || a.length
                ? this.s({
                      showCopyLinkPanel: true
                  })
                : this.genShortLink();
        },
        rX() {
            var e = this.getActivityNo();
            (0, a.O)({
                url: a.L.activityFeaturedMaterial,
                params: {
                    collection_activity_no: e
                }
            });
        },
        genShortLink() {
            var that = this;
            (0, a.y)({
                page_el_sn: t.shortLinkPageElSn
            });
            var r = this.rV();
            if (r && r.path) {
                var s = r.path.substr(1);
                s = s.replace('ref_share_channel=message', 'ref_share_channel=shortLink');
                return (0, a.ac)({
                    data: {
                        pageUrl: s,
                        pageTitle: r.title || ''
                    }
                })
                    .then(function (t) {
                        var { result: r = {} } = void 0 === t ? {} : t;
                        var { shortLink: s } = r;
                        s
                            ? (0, a.P)({
                                  data: s
                              })
                                  .then(() => {
                                      that.hide();
                                  })
                                  .catch(a.e)
                            : that.$showToast({
                                  title: '生成链接失败，请稍后重试'
                              });
                    })
                    .catch(() => {
                        this.$showToast({
                            title: '复制失败，请稍后重试'
                        });
                    });
            }
            this.$showToast({
                title: '生成路径失败，请稍后重试'
            });
        },
        rY() {
            (0, a.aq)({
                page_el_sn: t.cardSharePageElSn
            });
        },
        rZ() {
            var { shareTrackingInfo: e } = this;
            if (e && e.share) {
                this.$impr({
                    page_el_sn: e.share,
                    extParams: {
                        activity_no: e.activityNo
                    }
                });
            }
        },
        r0() {
            this.s({
                showCopyLinkPanel: false
            });
        },
        r1: (0, a._)(function (t) {
            var r = false;
            var that = this;
            var { sharePosition: n } = that;
            var { shareId: h } = (0, a.g)(t);
            return (0, a.d)(
                function () {
                    return h === a.eI.INTERNAL
                        ? (0, a.f)(that.genShortLink(), function () {
                              that.hide(t);
                          })
                        : (function () {
                              if (h === a.eI.EXTERNAL) {
                                  var { externalLinkData: o } = that;
                                  var l = {};
                                  if ((0, a.aE)(o)) {
                                      var c = that.getActivityNo();
                                      var { userNo: m } = (0, a.c7)() || {};
                                      if (!c) {
                                          that.$showToast({
                                              title: '缺少团号，请稍后重试'
                                          });
                                          return void (r = true);
                                      }
                                      l = {
                                          scene: 6,
                                          params: {
                                              activity_no: c,
                                              _x_ref_share_src: (0, a.k)(that, '$currentPage.pageProperties.page_sn') + '_' + (n || 'sharepanel') + '_outshortlink',
                                              ref_share_user_no: m
                                          }
                                      };
                                  } else {
                                      l = o;
                                      if (s.includes(o.scene)) {
                                          var d = (0, a.k)(that.shareParams, 'multiShareParams.shareCard.params.ticket');
                                          if (!d) {
                                              var g = that.$showToast({
                                                  title: '缺少必要参数，请稍后重试'
                                              });
                                              r = true;
                                              return g;
                                          }
                                          (0, a.c5)(l, 'params.ticket', d);
                                      }
                                  }
                                  return (0, a.f)(
                                      that.$baseRequest(
                                          e(
                                              e({}, a.ad),
                                              {},
                                              {
                                                  data: l
                                              }
                                          )
                                      ),
                                      function (e) {
                                          var s = (0, a.k)(e, 'result.scheme') || '';
                                          s
                                              ? (0, a.P)({
                                                    data: s
                                                })
                                                    .then(() => {
                                                        that.hide(t);
                                                    })
                                                    .catch(a.e)
                                              : (that.$showToast({
                                                    title: '生成链接失败，请稍后重试'
                                                }),
                                                (r = true));
                                      }
                                  );
                              }
                              that.t('onCopyLink', {
                                  shareId: h
                              });
                              that.hide(t);
                          })();
                },
                function (e) {
                    if (r) {
                        return e;
                    }
                    that.s({
                        showCopyLinkPanel: false
                    });
                }
            );
        }),
        r2() {
            var {
                showShareCard: e,
                noTimeline: a,
                canShowShortLink: t,
                showShortLink: r,
                relateInfo: s,
                PanelItem: i,
                wordPassword: n,
                showActivityMaterial: h,
                acgPosterShare: o
            } = this;
            var l = [
                {
                    type: i.shareCard,
                    show: e
                },
                {
                    type: i.sharePoster,
                    show: !a
                },
                {
                    type: i.shortLink,
                    show: t && r
                },
                {
                    type: i.material,
                    show: h
                },
                {
                    type: i.officialAccount,
                    show: null == s ? void 0 : s.showEntry
                },
                {
                    type: i.wordPassword,
                    show: n
                },
                {
                    type: i.acgPosterShare,
                    show: o
                }
            ];
            var c = (l = l.filter((e) => e.show)).length;
            this.s({
                itemNum: c
            });
        },
        r3() {
            var { sharePanelGroupPasswordTip: e } = this;
            this.s({
                currentPanelItem: 5
            });
            try {
                e ||
                    (a.w.setStorageSync('144', true),
                    this.s({
                        sharePanelGroupPasswordTip: true
                    }));
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
            this.$click({
                page_el_sn: t.activityMaterialElsn
            });
        },
        r4() {
            var { relatedMmpMoments: e } = this;
            this.s({
                currentPanelItem: 4
            });
            this.$click({
                page_el_sn: t.activityMaterialElsn
            });
            if (e) {
                this.hide();
                this.t('onGo2Material');
            }
        },
        r5() {
            this.s({
                showPwdCopyGuide: false
            });
        },
        r6() {
            this.$click({
                page_el_sn: t.addFansPosterEle
            });
            this.s({
                currentPanelItem: 6
            });
        },
        r7() {
            this.s({
                currentPanelItem: ''
            });
            this.hide();
        },
        r8(t) {
            if (void 0 === t) {
                t = {};
            }
            var { directWxShareImage: r, shareParams: s, momentsForWxVolist: i } = this;
            var n = (0, a.k)(s, 'multiShareParams.sharePoster.imageUrls') || [];
            var o = (0, a.k)(s, 'multiShareParams.sharePoster.momentsForWxVolist') || (0, a.k)(t, 'momentsForWxVolist') || i || [];
            var l = h && r && !n.length && !o.length;
            this.s(
                e(
                    e({}, t),
                    {},
                    {
                        showShareImage: !l
                    }
                )
            );
            if (l) {
                this.r9();
            }
        },
        r9() {
            var { shareImage: t } = this;
            var r = null == t ? void 0 : t.url;
            if (r) {
                var s = {};
                var i = this.r_();
                i ? ((s.entrancePath = i), (s.needShowEntrance = true)) : (s.needShowEntrance = false);
                r.startsWith('https://')
                    ? (0, a.eF)(r)
                          .then((t) => {
                              a.w
                                  .showShareImageMenu(
                                      e(
                                          {
                                              path: t.tempFilePath
                                          },
                                          s
                                      )
                                  )
                                  .catch(a.e)
                                  .finally(() => {
                                      this.closeShareImage();
                                  });
                          })
                          .catch(a.e)
                    : a.w
                          .showShareImageMenu(
                              e(
                                  {
                                      path: r
                                  },
                                  s
                              )
                          )
                          .catch(a.e)
                          .finally(() => {
                              this.closeShareImage();
                          });
            } else {
                this.s({
                    showShareImage: true
                });
            }
        },
        r_() {
            var { sharePosition: e } = this;
            var t = this.rV('poster');
            var { path: r = '' } = t || {};
            if (r) {
                var s = r.replace('ref_share_channel=message', 'ref_share_channel=poster');
                var i = (0, a.bB)(s)._x_ref_share_src;
                if (i) {
                    if (!i.endsWith('poster')) {
                        var n = i.replace('_card', '_poster');
                        s = (0, a.eG)(s, {
                            _x_ref_share_src: n
                        });
                    }
                } else {
                    s = (0, a.eG)(s, {
                        _x_ref_share_src: (0, a.k)(this, '$currentPage.pageProperties.page_sn') + '_' + e + '_poster'
                    });
                }
                return s;
            }
        }
    }
});
</script>
<style></style>
