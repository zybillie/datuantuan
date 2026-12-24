<template>
    <view>
        <v
            @tap.native="closeDialog($event, { closeType: 'bg' })"
            @touchmove.native.stop.prevent="onTouchMove($event, { closeType: 'bg' })"
            :class="'asl ' + (show ? 'asq' : '') + ' ' + (momentsVolist.length > 1 ? 'asm' : '')"
            data-close-type="bg"
            style="bottom: 240rpx"
            v-if="supportPreview"
        >
            <v class="asp" v-if="!momentsVolist.length">
                <v class="ass ast" v-if="supportPreview">{{ posterTitleText }}</v>
                <a src="wx/9a5d" vClass="bq" v-if="showClose"></a>
                <v class="asv" :style="'height: ' + swiperHeight + 'rpx;max-height: 386px;' + (loadFinish ? '' : 'display: none')">
                    <scroll-view scrollY :style="'height: ' + swiperHeight + 'rpx;max-height: 386px'">
                        <a
                            showImgLoading
                            @imgLoadFinish="sb"
                            :externalStyle="'width: ' + autoFixWidth + 'rpx; height:100%; border-radius: 8rpx; max-width:516rpx;margin: 0 auto'"
                            mode="widthFix"
                            :src="shareImage.url"
                        ></a>
                    </scroll-view>
                    <v
                        @tap.native="goToXCMaterial($event, { trackingKey: 'POSTER_GENERATE_XC_MATERIAL' })"
                        class="asw"
                        data-tracking-key="POSTER_GENERATE_XC_MATERIAL"
                        v-if="showXCMaterialEntry && loadFinish"
                    >
                        <e log="6081827">
                            <text>添加本团素材</text>
                        </e>
                        <a src="/static/e/dt/wx/36ed.png" vClass="asx"></a>
                    </v>
                </v>
                <v class="as2" :style="'width: ' + autoFixWidth + 'rpx;'">
                    <v @tap.native="afR" class="as3" v-if="hasEditBtn">修改样式</v>
                    <v @tap.native="YR" class="as3" v-if="shareImage.url">{{ downloadText }}</v>
                    <v @tap.native.stop.prevent="sc" class="as4" v-if="shareImage.url && canUseWxShareImageMenu">分享给好友</v>
                </v>
            </v>
            <v class="asp" v-else>
                <v class="asn aso">
                    <v class="ass swiper-title">{{ posterTitleText }}</v>
                    <a src="wx/9a5d" vClass="asu" v-if="showClose"></a>
                </v>
                <swiper
                    @animationfinish="UX"
                    :current="currentIndex"
                    duration="250"
                    :nextMargin="margin + 'rpx'"
                    :previousMargin="margin + 'rpx'"
                    :style="'width: 100%; height: ' + swiperHeight + 'rpx;'"
                >
                    <swiper-item class="asy" v-for="(item, index) in momentsVolist" :key="index">
                        <v class="gk" :style="'transform: scale(' + (currentIndex === index ? 1 : 1 - depth) + ')'">
                            <a
                                showImgLoading
                                @imgLoadFinish="sb"
                                :externalStyle="'width: ' + autoFixWidth + 'rpx;height:100%; border-radius: 8rpx;'"
                                mode="heightFix"
                                :src="item.imgUrlList[0].url"
                                v-if="item.type === RESOURCE_TYPE.POSTER"
                            ></a>
                            <v class="h_" v-else>
                                <v class="t" v-if="item.desc">{{ item.desc }}</v>
                                <scroll-view
                                    scrollY
                                    class="ux"
                                    :style="'height: ' + (swiperHeight - (item.descLines ? item.descLines * 40 + 90 : 60)) + 'rpx;'"
                                    v-if="item.imgUrlList.length > 1"
                                >
                                    <v class="si">
                                        <a
                                            showImgLoading
                                            mode="aspectFill"
                                            resizeWidth="336"
                                            :src="imgItem.url"
                                            vClass="as0"
                                            v-for="(imgItem, index1) in item.imgUrlList"
                                            :key="index1"
                                        ></a>
                                    </v>
                                </scroll-view>
                                <a showImgLoading mode="aspectFill" resizeWidth="315" :src="item.imgUrlList[0].url" vClass="id" v-if="item.imgUrlList.length === 1"></a>
                            </v>
                            <v
                                @tap.native.stop.prevent="goToXCMaterial($event, { trackingKey: 'POSTER_EDIT_XC_MATERIAL' })"
                                class="as1"
                                data-tracking-key="POSTER_EDIT_XC_MATERIAL"
                                v-if="showXCMaterialEntry && index === momentsVolist.length - 1 && loadFinish"
                            >
                                <e :log="curActBindMoments ? '6081826' : '6081827'">
                                    <text>{{ curActBindMoments ? '点击查看更多素材' : '添加本团素材' }}</text>
                                </e>
                                <a src="/static/e/dt/wx/36ed.png" vClass="asx"></a>
                            </v>
                        </v>
                    </swiper-item>
                </swiper>
                <v class="as6" v-if="momentsVolist.length > 1">
                    <v :class="'ly ' + (currentIndex === index ? 'lz' : '')" v-for="(item, index) in momentsVolist" :key="index"></v>
                </v>
                <v class="as8" :style="momentsVolist.length > 1 ? '' : 'margin-top: 32rpx'">
                    <block v-if="canUseWxShareImageMenu">
                        <v @tap.native.stop.prevent="YQ" class="btn as9">保存图片</v>
                        <v @tap.native.stop.prevent="sc" class="btn as_ as-">分享给好友</v>
                    </block>
                    <v @tap.native.stop.prevent="YQ" class="btn as9" v-else>{{ momentsVolist[currentIndex].type === RESOURCE_TYPE.POSTER ? '保存当前图片' : '保存当前图文' }}</v>
                </v>
            </v>
            <t v-if="!hasTabBr"></t>
        </v>
        <v
            @tap.native="closeDialog($event, { closeType: 'bg' })"
            @touchmove.native.stop.prevent="onTouchMove($event, { closeType: 'bg' })"
            :class="'ap5 ' + (show ? 'asq' : '')"
            data-close-type="bg"
            v-else
        >
            <v class="asp" v-if="!momentsVolist.length">
                <v class="ass ast" v-if="title">{{ '个人主页' }}</v>
                <a src="wx/9a5d" vClass="bq" v-if="showClose"></a>
                <v class="asv" :style="'height: ' + swiperHeight + 'rpx;max-height: 500px'">
                    <scroll-view scrollY :style="'height: ' + swiperHeight + 'rpx; max-height: 500px'">
                        <a
                            showImgLoading
                            @imgLoadFinish="sb"
                            :externalStyle="'width: ' + autoFixWidth + 'rpx; border-radius: 8rpx;display:flex; justify-content: center;margin: 0 auto'"
                            mode="widthFix"
                            :src="shareImage.url"
                        ></a>
                    </scroll-view>
                    <v
                        @tap.native="goToXCMaterial($event, { trackingKey: 'POSTER_GENERATE_XC_MATERIAL' })"
                        class="asw"
                        data-tracking-key="POSTER_GENERATE_XC_MATERIAL"
                        v-if="showXCMaterialEntry && loadFinish"
                    >
                        <e log="6081827">
                            <text>添加本团素材</text>
                        </e>
                        <a src="/static/e/dt/wx/36ed.png" vClass="asx"></a>
                    </v>
                </v>
                <v class="as5" :style="'width: ' + autoFixWidth + 'rpx;'">
                    <v @tap.native="afR" v-if="hasEditBtn">修改样式</v>
                    <v @tap.native="YR" class="download-btn-class" v-if="shareImage.url">{{ downloadText }}</v>
                    <v @tap.native.stop.prevent="sc" v-if="shareImage.url && canUseWxShareImageMenu">分享给好友</v>
                </v>
            </v>
            <v class="asp" v-else>
                <v class="asn">
                    <v class="ass swiper-title">{{ posterTitleText }}</v>
                    <a src="wx/9a5d" vClass="asu" v-if="showClose"></a>
                </v>
                <swiper
                    @animationfinish="UX"
                    :current="currentIndex"
                    duration="250"
                    :nextMargin="margin + 'rpx'"
                    :previousMargin="margin + 'rpx'"
                    :style="'width: 100%; height: ' + swiperHeight + 'rpx;'"
                >
                    <swiper-item class="asy" v-for="(item, index) in momentsVolist" :key="index">
                        <v class="gk" :style="'transform: scale(' + (currentIndex === index ? 1 : 1 - depth) + ')'">
                            <a
                                showImgLoading
                                @imgLoadFinish="sb"
                                :externalStyle="'width: ' + autoFixWidth + 'rpx; border-radius: 8rpx;'"
                                mode="widthFix"
                                :src="item.imgUrlList[0].url"
                                v-if="item.type === RESOURCE_TYPE.POSTER"
                            ></a>
                            <v class="h_" v-else>
                                <v class="t" v-if="item.desc">{{ item.desc }}</v>
                                <scroll-view
                                    scrollY
                                    class="ux"
                                    :style="'height: ' + (swiperHeight - (item.descLines ? item.descLines * 40 + 90 : 60)) + 'rpx;'"
                                    v-if="item.imgUrlList.length > 1"
                                >
                                    <v class="si">
                                        <a
                                            showImgLoading
                                            mode="aspectFill"
                                            resizeWidth="336"
                                            :src="imgItem.url"
                                            vClass="as0"
                                            v-for="(imgItem, index1) in item.imgUrlList"
                                            :key="index1"
                                        ></a>
                                    </v>
                                </scroll-view>
                                <a showImgLoading mode="aspectFill" resizeWidth="315" :src="item.imgUrlList[0].url" vClass="id" v-if="item.imgUrlList.length === 1"></a>
                            </v>
                            <v
                                @tap.native.stop.prevent="goToXCMaterial($event, { trackingKey: 'POSTER_EDIT_XC_MATERIAL' })"
                                class="as1"
                                data-tracking-key="POSTER_EDIT_XC_MATERIAL"
                                v-if="showXCMaterialEntry && index === momentsVolist.length - 1 && loadFinish"
                            >
                                <e :log="curActBindMoments ? '6081826' : '6081827'">
                                    <text>{{ curActBindMoments ? '点击查看更多素材' : '添加本团素材' }}</text>
                                </e>
                                <a src="/static/e/dt/wx/36ed.png" vClass="asx"></a>
                            </v>
                        </v>
                    </swiper-item>
                </swiper>
                <v class="as6" v-if="momentsVolist.length > 1">
                    <v :class="'ly ' + (currentIndex === index ? 'lz' : '')" v-for="(item, index) in momentsVolist" :key="index"></v>
                </v>
                <v @tap.native.stop.prevent="YQ" class="as7" :style="momentsVolist.length > 1 ? '' : 'margin-top: 32rpx'">
                    {{ momentsVolist[currentIndex].type === RESOURCE_TYPE.POSTER ? '保存当前图片' : '保存当前图文' }}
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_t from '../b4/a/a';
import __wtu_imp_e from '../b1/b';
import __wtu_imp_a from '../bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var { store: s = {} } = getApp();
var {
    main: { systemInfo: a }
} = s.getState && s.getState();
var { windowHeight: i } = (0, t.b4)();
var r = (0, t.aK)(a.SDKVersion, '2.14.3') >= 0;
var h = a.screenHeight / a.screenWidth > 2;
var n = a.model && -1 !== a.model.toLowerCase().indexOf('ipad') ? 0.56 : 0.75;
var o = (0, t.ab)(i - 270 - 45);
var l = {
    IMG: 0,
    VIDEO: 1,
    POSTER: 2
};
var c = 5519067;
(0, t.p)({
    externalClasses: ['download-btn-class'],
    p: {
        show: [2, true],
        shareRouterPosition: [0, ''],
        shareImage: [
            3,
            {},
            function (e, t) {
                var s;
                var { width: a } = this;
                if (this.show && (e && e.url) !== (t && t.url)) {
                    var i = h ? 520 : (e.width || a) * n;
                    this.s({
                        autoFixWidth: i
                    });
                    this.momentsForWxVolist.length
                        ? this.afS()
                        : (null === (s = this.multiShareImages) || void 0 === s ? void 0 : s.length) ||
                          this.s({
                              momentsVolist: []
                          });
                }
            }
        ],
        showClose: [2, false],
        subjectColor: [0, '#07c160'],
        width: [1, 630],
        height: [1, 890],
        hasEditBtn: [2, false],
        multiShareImages: [
            4,
            [],
            function (e) {
                if ((0, t.k)(e || [], 'length') || this.alwaysFmtMomentsInfo) {
                    this.afS();
                }
            }
        ],
        momentsForWxVolist: [4, []],
        downloadText: [0, '保存图片'],
        posterTitleText: [0, '分享海报预览'],
        defaultLocation: [1, 0],
        supportPreview: [2, false],
        showNumIndicator: [2, false],
        showXCMaterialEntry: [2, false],
        curActBindMoments: [2, false],
        alwaysFmtMomentsInfo: [2, false],
        useWxShareImageMenu: [
            2,
            false,
            function (e) {
                if (e && r) {
                    this.s({
                        canUseWxShareImageMenu: true
                    });
                }
            }
        ],
        title: [0, ''],
        newVersion: [2, false],
        type: [0, ''],
        dataShareInfo: [3, {}],
        shareParams: [3, {}]
    },
    d: {
        loadFinish: false,
        swiperHeight: o,
        autoFixWidth: 520,
        currentIndex: 0,
        RESOURCE_TYPE: l,
        momentsVolist: [],
        margin: 100,
        alphaDepth: 0.4,
        hasTabBr: false,
        depth: 0.15,
        canUseWxShareImageMenu: false
    },
    attached() {
        this.s({
            hasTabBr: t.cZ && (0, t.cZ)()
        });
    },
    m: {
        closeDialog(e) {
            var s = (0, t.g)(e);
            this.s({
                show: false,
                currentIndex: 0
            });
            this.t('closeShareImage', s);
        },
        YR() {
            var e;
            var { multiShareImages: s, momentsForWxVolist: a } = this;
            if (s.length || a.length) {
                var i = (0, t.k)(this.momentsVolist, '.' + this.currentIndex + '.imgUrlList.0.url');
                this.t('save', {
                    imgUrl: i
                });
            } else {
                this.t('save', {
                    imgUrl: null === (e = this.shareImage) || void 0 === e ? void 0 : e.url
                });
            }
            this.$click({
                page_el_sn: 5452693
            });
            this.YS();
        },
        YS() {
            var e;
            (0, t.eE)({
                shareRouter: '/' + (null === (e = this.$currentPage) || void 0 === e ? void 0 : e.route),
                shareRouterPosition: this.shareRouterPosition || 'others',
                shareStatus: 'success',
                shareType: 'poster'
            });
        },
        afR() {
            this.t('editPoster');
        },
        onTouchMove: () => false,
        UX(e) {
            var { current: s } = (0, t.g)(e);
            this.s({
                currentIndex: s
            });
        },
        handleSwiperChange(e) {
            var { current: s, source: a } = (0, t.g)(e);
            if (s) {
                this.$impr({
                    page_el_sn: c
                });
            }
            if ('touch' === a) {
                this.s({
                    currentIndex: s
                });
            }
        },
        YQ() {
            var { currentIndex: e, momentsVolist: t } = this;
            (t[e] || {}).type === l.POSTER
                ? this.YR()
                : (this.$click({
                      page_el_sn: c
                  }),
                  this.afT());
        },
        afS() {
            var { autoFixWidth: e, momentsForWxVolist: s, multiShareImages: a, showXCMaterialEntry: i } = this;
            var r = s.reduce((s, a) => {
                var { desc: i, fileResourceList: r } = a;
                var h = (r || []).filter((e) => e.type === l.IMG);
                if (i || h.length) {
                    var n = 0;
                    if (i) {
                        n = Math.min(Math.ceil((0, t.ei)(i, 28) / e), 3);
                    }
                    s.push({
                        desc: i,
                        imgUrlList: h,
                        descLines: n,
                        type: l.IMG
                    });
                }
                return s;
            }, []);
            if (i && r.length > 1) {
                r = r.slice(0, 1);
            }
            a && a.length
                ? (r = a
                      .reduce(
                          (e, t) => (
                              e.push({
                                  imgUrlList: [
                                      {
                                          url: t
                                      }
                                  ],
                                  type: l.POSTER
                              }),
                              e
                          ),
                          []
                      )
                      .concat(r))
                : (0, t.k)(this.shareImage, 'url') &&
                  r.unshift({
                      imgUrlList: [
                          {
                              url: this.shareImage.url
                          }
                      ],
                      type: l.POSTER
                  });
            this.s({
                currentIndex: this.defaultLocation,
                momentsVolist: r
            });
        },
        afT: (0, t._)(function () {
            var that = this;
            var { currentIndex: s, momentsVolist: a } = that;
            var { desc: i = '', imgUrlList: r = [] } = a[s] || {};
            if (i) {
                (0, t.P)({
                    data: i
                });
            }
            return r.length
                ? ((0, t.i)({
                      title: '保存中',
                      mask: true
                  }),
                  (0, t.f)(
                      (0, t.eH)({
                          list: r,
                          successToast: '文案已复制，图片保存成功，可以去朋友圈分享啦!'
                      }),
                      function () {
                          (0, t.j)();
                          that.closeDialog();
                      }
                  ))
                : ((0, t.h)({
                      title: '文案已复制，图片保存成功，可以去朋友圈分享啦',
                      icon: 'none'
                  }),
                  void that.t('closeShareImage'));
        }),
        sb(e) {
            var { autoFixWidth: s, supportPreview: a, swiperHeight: i, momentsVolist: r } = this;
            var h = (0, t.k)(e, 'detail.e');
            var { height: n, width: l } = (0, t.g)(h || e);
            if (l && n) {
                var c = s * (n / l);
                if (c > o && a) {
                    c = o;
                }
                r.length > 1 && i !== o && c >= i
                    ? this.s({
                          loadFinish: true
                      })
                    : this.s({
                          swiperHeight: c,
                          loadFinish: true
                      });
            }
        },
        sc() {
            this.$click({
                page_el_sn: 8254840
            });
            var { shareImage: s, momentsVolist: a, currentIndex: i } = this;
            var r = (0, t.k)(a, i + '.imgUrlList.0.url') || s.url || '';
            if (r) {
                var h = (0, t.k)(a, i + '.type');
                var n = {};
                if (h !== l.IMG) {
                    var o = this.r_();
                    o ? ((n.entrancePath = o), (n.needShowEntrance = true)) : (n.needShowEntrance = false);
                }
                r.startsWith('https://')
                    ? (0, t.eF)(r)
                          .then((s) => {
                              t.w
                                  .showShareImageMenu(
                                      e(
                                          {
                                              path: s.tempFilePath,
                                              style: 'v2'
                                          },
                                          n
                                      )
                                  )
                                  .catch(t.e)
                                  .finally(() => {
                                      this.closeDialog();
                                  });
                          })
                          .catch(t.e)
                    : t.w
                          .showShareImageMenu(
                              e(
                                  {
                                      path: r,
                                      style: 'v2'
                                  },
                                  n
                              )
                          )
                          .catch(t.e)
                          .finally(() => {
                              this.closeDialog();
                          });
            }
        },
        goToXCMaterial(e) {
            var { trackingKey: s } = (0, t.g)(e);
            this.$click({
                page_el_sn: t.a1[s]
            });
            this.t('goToXCMaterial');
            this.closeDialog();
        },
        r_() {
            var e;
            var s;
            var a;
            var { newVersion: i, type: r, dataShareInfo: h, shareParams: n = {}, shareRouterPosition: o } = this;
            a = i
                ? null === (e = this.$currentPage) || void 0 === e
                    ? void 0
                    : e.$share({
                          type: r || n.shareScene
                      })
                : null === (s = this.$currentPage) || void 0 === s
                ? void 0
                : s.onShareAppMessage({
                      from: 'shareImage',
                      target: {
                          dataset: {
                              shareType: 'custom',
                              type: r,
                              info: h,
                              currentIndex: this.currentIndex,
                              sharePosition: o,
                              shareWay: 'poster'
                          }
                      }
                  });
            var { path: l = '' } = a;
            if (l) {
                var c = l.replace('ref_share_channel=message', 'ref_share_channel=poster');
                var d = (0, t.bB)(c)._x_ref_share_src;
                if (d) {
                    if (!d.endsWith('poster')) {
                        var u = d.replace('_card', '_poster');
                        c = (0, t.eG)(c, {
                            _x_ref_share_src: u
                        });
                    }
                } else {
                    c = (0, t.eG)(c, {
                        _x_ref_share_src: (0, t.k)(this, '$currentPage.pageProperties.page_sn') + '_' + o + '_poster'
                    });
                }
                return c;
            }
        }
    }
});
</script>
<style></style>
