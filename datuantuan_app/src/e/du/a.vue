<template>
    <view>
        <v @tap.native="closeDialog" :class="'ata ' + (shareCard.imageUrls.length > 1 ? 'asm' : '') + ' ' + ($isAcgTheme ? 'gc' : '')">
            <v class="atc">分享卡片预览</v>
            <dd
                @animationfinish="animationfinish"
                @change="change"
                :current="currentIndex"
                duration="300"
                :externalStyle="'width: 100%; height: ' + swiperHeight + 'px'"
                :nextMargin="previousmargin + 'rpx'"
                :previousMargin="previousmargin + 'rpx'"
                :scaleDepth="depth"
            >
                <de v-for="(item, index) in shareCard.shareImages" :key="index">
                    <v class="atb">
                        <v class="atd" :style="'--ktt-i: ' + index">
                            <v class="h_" :id="'__img-list-wrap-' + index">
                                <v class="h-">
                                    <a src="wx/7896" vClass="ia"></a>
                                    <v class="t">快团团</v>
                                </v>
                                <v class="ic">{{ shareCard.title }}</v>
                                <a @onError="lr" :src="item.url" vClass="id"></a>
                                <v class="ie"></v>
                                <v class="if">
                                    <a src="wx/9c61" vClass="ia"></a>
                                    <v class="t">小程序</v>
                                </v>
                                <v class="ig" :style="'opacity: ' + (currentIndex === index ? 0 : alphaDepth)"></v>
                                <button
                                    @tap="lt"
                                    class="ib"
                                    :data-current-index="imageUrlsIndex"
                                    data-share-type="custom"
                                    :data-type="type || 'multiShareTemplate'"
                                    openType="share"
                                ></button>
                                <block v-if="showUseLabel">
                                    <a lazyLoad :src="imgUtil.getCDNImgURL('wx/c842')" vClass="ate" v-if="item.lastUse"></a>
                                    <a lazyLoad :src="imgUtil.getCDNImgURL('wx/4bb9')" vClass="ate" v-else-if="item.recommandUse"></a>
                                </block>
                            </v>
                        </v>
                    </v>
                </de>
            </dd>
            <v class="as6" v-if="shareCard.imageUrls.length > 1">
                <v :class="'ly ' + (currentIndex === index ? 'lz' : '')" v-for="(item, index) in shareCard.imageUrls" :key="index"></v>
            </v>
            <v class="ati" v-else></v>
            <v @tap.native.stop.prevent="afW" class="atj" v-if="shareSaveImgSize">
                <m exClsUnselectedIconClass="atk" :select="saveImgSelect"></m>
                <text>下载团购前{{ shareSaveImgSize }}张图片到相册</text>
            </v>
            <button
                @tap="lt"
                class="b-"
                :data-current-index="imageUrlsIndex"
                data-multi-share-position="bottomGreenBtn"
                data-share-type="custom"
                :data-type="type || 'multiShareTemplate'"
                openType="share"
                :style="'background:' + ($isAcgTheme ? '#7B4EFF' : subjectColor)"
            >
                立即分享
            </button>
        </v>
    </view>
</template>

<script>
import __wtu_imp_m from '../b4/c/a';
import dd from '../b3/d';
import de from '../b3/c';
import __wtu_imp_a from '../bv/e';
var e = require('../../c');
require('../../n/bh/a');
var a = 7128517;
var t = 'shareMultiCards';
(0, e.p)({
    p: {
        type: [0, ''],
        show: [
            2,
            false,
            function (s, r) {
                if (s && s !== r) {
                    var { shareCard: i = {} } = this;
                    var n = (0, e.k)(i, 'sharePosition') || t;
                    var h = (0, e.k)(i, 'shareImages[0]') || {};
                    this.$impr({
                        page_el_sn: a,
                        extParams: {
                            sharePosition: n,
                            ktt_share_style: h.name,
                            recent_share_style: this.recentName || ''
                        }
                    });
                }
            }
        ],
        subjectColor: [0, '#07c160'],
        shareCard: [
            3,
            {},
            function (a) {
                if (a && a.imageUrl && !(null == a ? void 0 : a.imageUrls)) {
                    a.imageUrls = [a.imageUrl];
                    a.shareImages = [
                        {
                            name: 'default',
                            url: a.imageUrl
                        }
                    ];
                }
                if ((0, e.k)(a, 'shareImages.length')) {
                    this.afU(a.shareImages);
                    this.afV(a);
                }
                a
                    ? this.s(
                          {
                              shareCard: a
                          },
                          this.setLayout
                      )
                    : this.s({
                          currentIndex: 0,
                          imageUrlsIndex: 0
                      });
            }
        ],
        showUseLabel: [2, true],
        shareSaveImgSize: [1, 0]
    },
    d: {
        currentIndex: 0,
        previousmargin: 100,
        depth: 0.15,
        imageUrlsIndex: 0,
        alphaDepth: 0.8,
        swiperHeight: 310,
        saveImgSelect: false
    },
    m: {
        afU(e) {
            if (void 0 === e) {
                e = [];
            }
            this.lastLocation = uni.getStorageSync('65');
            if (this.lastLocation) {
                var a = e.findIndex((e) => this.lastLocation === e.name);
                if (a > -1) {
                    var t = e[a];
                    t.lastUse = true;
                    e.splice(a, 1);
                    e.unshift(t);
                    this.t('currentIndex', {
                        currentIndex: a,
                        name: t.name,
                        recentName: t.name
                    });
                    this.recentName = t.name;
                } else {
                    this.t('currentIndex', {
                        currentIndex: 0,
                        name: e[0].name,
                        recentName: this.recentName || ''
                    });
                    a = 0;
                }
                this.s({
                    imageUrlsIndex: a
                });
            } else {
                this.t('currentIndex', {
                    currentIndex: 0,
                    name: e[0].name,
                    recentName: this.recentName || ''
                });
                this.s({
                    imageUrlsIndex: 0
                });
            }
        },
        afV: (0, e._)(function (a) {
            if (void 0 === a) {
                a = {};
            }
            var that = this;
            return (0, e.f)((0, e.bg)().getConfig(), function (e) {
                var { sharePanelCardRecommend: { name: s = '' } = {} } = e || {};
                var { shareImages: r = [] } = a;
                if (s) {
                    var i = r.find((e) => e.name === s);
                    if (i && !i.lastUse) {
                        i.recommandUse = true;
                        that.s({
                            shareCard: a
                        });
                    }
                }
            });
        }),
        setLayout() {
            uni.createSelectorQuery()
                .in(this)
                .select('#__img-list-wrap-0')
                .boundingClientRect()
                .exec((a) => {
                    var t = (0, e.k)(a || {}, '0.height');
                    if (t) {
                        this.s({
                            swiperHeight: t
                        });
                    }
                });
        },
        closeDialog() {
            this.t('closeShareImage');
        },
        lt(s) {
            var { shareCard: r, currentIndex: i, saveImgSelect: n } = this;
            this.t('onTapShare', {
                saveImgSelect: n
            });
            var h = (0, e.k)(r, 'sharePosition') || t;
            var m = (0, e.k)(r, 'shareImages[' + i + ']') || {};
            var { multiSharePosition: l } = (0, e.g)(s);
            this.$click({
                page_el_sn: a,
                extParams: {
                    sharePosition: h,
                    ktt_share_style: m.name,
                    recent_share_style: this.recentName || ''
                }
            });
            if (l) {
                this.$click({
                    page_el_sn: 7126252
                });
            }
        },
        change(a) {
            var { current: t } = (0, e.g)(a);
            var { shareCard: s } = this;
            var r = (0, e.k)(s, 'shareImages[' + t + ']') || {};
            var i = ((0, e.k)(s, 'imageUrls') || []).findIndex((e) => e === r.url);
            this.s({
                currentIndex: t,
                imageUrlsIndex: i
            });
        },
        animationfinish(s) {
            var { current: r } = (0, e.g)(s);
            var { shareCard: i } = this;
            (0, e.K)({
                type: 'share_multi_card',
                tags: {
                    multiShare: 'scroll'
                }
            });
            var n = (0, e.k)(i, 'shareImages[' + r + ']') || {};
            var h = (0, e.k)(i, 'imageUrls') || [];
            var m = (0, e.k)(i, 'sharePosition') || t;
            uni.setStorage({
                key: '65',
                data: n.name
            });
            var l = h.findIndex((e) => e === n.url);
            this.s({
                currentIndex: r,
                imageUrlsIndex: l
            });
            this.t('currentIndex', {
                currentIndex: l,
                name: n.name,
                recentName: this.recentName || ''
            });
            this.$impr({
                page_el_sn: a,
                extParams: {
                    sharePosition: m,
                    ktt_share_style: n.name,
                    recent_share_style: this.recentName || ''
                }
            });
        },
        lr(a) {
            (0, e.K)({
                type: 'share_image_preload',
                tags: {
                    type: 'fail'
                }
            });
        },
        afW() {
            this.s({
                saveImgSelect: !this.saveImgSelect
            });
        }
    }
});
</script>
<style></style>
