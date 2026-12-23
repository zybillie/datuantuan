<template>
    <view>
        <r style="display: contents">
            <el usePlace @back="handleBack" :customBackHandle="!showSelectBlock" :title="'个人主页'"></el>
            <v :class="'dgn ' + (!showSelectBlock ? 'dgp' : 'dgo')">
                <v class="bm_" v-if="showSelectBlock">
                    <v class="t">选择主题皮肤</v>
                    <v class="dgq" v-for="(item, index) in mallThemeOption" :key="index">
                        <v @tap.native="handleSelect($event, { index })" class="dgx" :data-index="index">
                            <v :class="'vr ' + (item.selected ? 'lz' : '')"></v>
                        </v>

                        <v
                            @tap.native="parseEventDynamicCode($event, item.themeName === '自定义皮肤' ? 'addNewTheme' : '')"
                            class="dgy"
                            :style="'background-image: url(' + item.themeMainImg + ')'"
                        >
                            <v class="dl">{{ item.themeName }}</v>
                            <v @tap.native.stop.prevent="showChangeScope" class="dgz" v-if="item.selected">
                                <v class="dg0">{{ skinType }}</v>
                                <a src="wx/ab27" vClass="dg1"></a>
                            </v>
                            <v @tap.native.stop.prevent="handlePreview($event, { index })" class="bh1" :data-index="index">预览皮肤</v>
                        </v>
                    </v>
                    <v @tap.native="addNewTheme" class="dgr" v-if="mallThemeOption[mallThemeOption.length - 1].themeName !== '自定义皮肤'">
                        <v class="dgx">
                            <v class="vr"></v>
                        </v>
                        <v class="dgs">
                            <a src="wx/0f14" vClass="dgt"></a>
                            <a src="wx/4448" vClass="dgu"></a>
                            <v class="dgv">从相册选择</v>
                            <v class="dgw">建议尺寸(750*400)</v>
                        </v>
                    </v>
                </v>
                <v class="dat" v-else>
                    <v class="t">{{ previewItem.themeName }}</v>
                    <v class="hf8">
                        <swiper @change="handleChange" class="e7" :current="current" previousMargin="66rpx">
                            <swiper-item :class="'l0 ' + (current !== index ? 'dg5' : '')" v-for="(item, index) in previewItem.perviewImgList" :key="index">
                                <v class="dg2" v-if="previewItem.themeName === '自定义皮肤'">
                                    <a
                                        @tap.native="lU($event, { idx: index })"
                                        :data-idx="index"
                                        mode="aspectFill"
                                        :src="index == 0 ? previewItem.groupHeadImg : previewItem.homePageHeadImg"
                                        vClass="dg3"
                                    ></a>
                                    <a
                                        @tap.native="lU($event, { idx: index })"
                                        :data-idx="index"
                                        mode="aspectFill"
                                        :src="
                                            index == 1
                                                ? 'https://promotion.pddpic.com/promo/ktt/wx/61c8.png.slim.png'
                                                : 'https://promotion.pddpic.com/promo/ktt/wx/a718.png.slim.png'
                                        "
                                        vClass="dg4"
                                    ></a>
                                </v>

                                <a @tap.native="lU($event, { idx: index })" :data-idx="index" mode="widthFix" :src="item" vClass="e_" v-else></a>
                            </swiper-item>
                        </swiper>
                    </v>
                    <v class="lx dg7">
                        <v :class="'ly ' + (current === index ? 'lz' : '')" v-for="(item, index) in previewItem.perviewImgList" :key="index"></v>
                    </v>
                </v>
                <v class="fe">
                    <v class="lx dg6" v-if="!showSelectBlock">
                        <v :class="'ly ' + (current === index ? 'lz' : '')" v-for="(item, index) in previewItem.perviewImgList" :key="index"></v>
                    </v>
                    <v class="c8j">
                        <v data-is-change-theme @tap.native="handleConfirm" class="lm">使用皮肤</v>
                    </v>
                    <t></t>
                </v>
            </v>
            <d2
                showBottomArea
                showSelectIcon
                @chooseChange="handleItemActionConfirm"
                :disableScroll="operatePanelDisableScroll"
                :options="actionList"
                :show="showItemActionPanel"
                :showCancel="false"
                title="皮肤设置的页面"
                :value="mallThemeEffectScene"
            ></d2>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
var l = require('../../$/kq');
var m = {
    0: '两个页面同时使用',
    1: '仅在团购页内使用',
    2: '仅在团长主页内使用'
};
(0, i.p)({
    mixins: [t.gf],
    pageProperties: a.dd,
    data: {
        current: 0,
        title: '主题皮肤设置',
        showSelectBlock: true,
        previewItem: {},
        showAddSelfDefine: true,
        skinType: '两个页面同时使用',
        mallThemeOption: [],
        mallThemeEffectScene: 0
    },
    onLoad() {
        this.querySkinInfo();
    },
    querySkinInfo() {
        var that = this;
        this.$showLoading();
        (0, l.g)({
            data: {
                mall_theme_effect_scene: '',
                settingGroup: 9
            },
            noErrorToast: true
        })
            .then(function (i) {
                var a;
                var l;
                if (void 0 === i) {
                    i = {};
                }
                var o = (0, t.k)(i || {}, 'result.mallThemeSetting.mallThemeOption') || [];
                var n = null === (l = null === (a = null == i ? void 0 : i.result) || void 0 === a ? void 0 : a.mallThemeSetting) || void 0 === l ? void 0 : l.mallThemeEffectScene;
                that.$hideLoading();
                if (o.length) {
                    o.forEach((e) => {
                        Object.assign(e, {
                            perviewImgList: [e.activityPreviewImg, e.homePagePreviewImg]
                        });
                    });
                    that.setData({
                        mallThemeOption: o,
                        mallThemeEffectScene: n,
                        skinType: m[n]
                    });
                }
            })
            .catch((e) => {
                this.$hideLoading();
                (0, t.h)({
                    title: '网络异常，请稍后重试',
                    icon: 'none'
                });
            });
    },
    handleItemActionConfirm(e) {
        var i;
        var { key: a } = (0, t.g)(e);
        var { mallThemeOption: l = {} } = this;
        this.setData({
            mallThemeEffectScene: a,
            skinType: m[a]
        });
        var o = (0, t.k)(l, '' + (l.length - 1));
        var n = {
            mallThemeEffectScene: a,
            customMallThemeInfo: {
                themeMainImg: o.themeMainImg,
                op: 2,
                mallTheme: (null == o ? void 0 : o.mallTheme) || (null === (i = null == o ? void 0 : o.customMallThemeInfo) || void 0 === i ? void 0 : i.mallTheme),
                groupHeadImg: this.formateImgUrl(null == o ? void 0 : o.groupHeadImg, '?imageMogr2/strip%7CimageView2/1/w/1125/h/600/q/80'),
                homePageHeadImg: this.formateImgUrl(null == o ? void 0 : o.homePageHeadImg, '?imageMogr2/strip%7CimageView2/1/w/1125/h/870/q/80')
            }
        };
        this.handleConfirm(null, [n]);
    },
    handleSelect(e) {
        var { index: i } = (0, t.g)(e);
        var { mallThemeOption: a } = this;
        a.forEach((e, t) => {
            e.selected = i === t;
        });
        this.setData({
            mallThemeOption: a
        });
    },
    handlePreview(e) {
        var { index: i } = (0, t.g)(e);
        var { mallThemeOption: a } = this;
        a.forEach((e, t) => {
            e.previewSelected = i === t;
        });
        this.setData({
            previewItem: a[i],
            title: '预览皮肤',
            showSelectBlock: false,
            current: 0,
            mallThemeOption: a
        });
    },
    handleChange(e) {
        var { current: i } = (0, t.g)(e);
        this.setData({
            current: i
        });
    },
    formateImgUrl: function (e, t) {
        if (void 0 === e) {
            e = '';
        }
        if (void 0 === t) {
            t = '';
        }
        return (e.split('?')[0] || '') + t;
    },
    formateMallThemeOptionItem(e) {
        var i;
        var a = {
            customMallThemeInfo: {
                op: 1,
                groupHeadImg: this.formateImgUrl(e, '?imageMogr2/strip%7CimageView2/1/w/1125/h/600/q/80'),
                homePageHeadImg: this.formateImgUrl(e, '?imageMogr2/strip%7CimageView2/1/w/1125/h/870/q/80'),
                themeMainImg: this.formateImgUrl(e, '?imageMogr2/strip%7CimageView2/1/w/618/h/240/q/80')
            },
            perviewImgList: ['https://promotion.pddpic.com/promo/ktt/wx/b8ce.png.slim.png', 'https://promotion.pddpic.com/promo/ktt/wx/b8ce.png.slim.png'],
            groupHeadImg: this.formateImgUrl(e, '?imageMogr2/strip%7CimageView2/1/w/1125/h/600/q/80'),
            homePageHeadImg: this.formateImgUrl(e, '?imageMogr2/strip%7CimageView2/1/w/1125/h/870/q/80'),
            themeMainImg: this.formateImgUrl(e, '?imageMogr2/strip%7CimageView2/1/w/618/h/240/q/80'),
            selected: false,
            themeName: '自定义皮肤',
            mallThemeEffectScene: this.mallThemeEffectScene || 0
        };
        var { mallThemeOption: l } = this;
        var m = (0, t.k)(l, '' + (l.length - 1));
        if ('自定义皮肤' === (null == m ? void 0 : m.themeName)) {
            var o = (null == m ? void 0 : m.mallTheme) || (null === (i = null == m ? void 0 : m.customMallThemeInfo) || void 0 === i ? void 0 : i.mallTheme);
            a.customMallThemeInfo.mallTheme = o;
            a.selected = m.selected;
            a.customMallThemeInfo.op = 2;
            l[l.length - 1] = a;
        } else {
            l = [...this.mallThemeOption, a];
        }
        this.setData({
            mallThemeOption: l
        });
        return a;
    },
    addNewTheme(e) {
        var that = this;
        (0, t.hg)(
            (0, t._)(function () {
                return (0, t.f)(
                    (0, t.as)({
                        count: 1,
                        sizeType: ['original', 'compressed'],
                        sourceType: ['album', 'camera']
                    }),
                    function (e) {
                        that.$showLoading({
                            title: '上传中'
                        });
                        return (0, t.n)(
                            (0, t.fv)(e.tempFilePaths, function (e) {
                                return (0, t.f)(
                                    (0, t.at)({
                                        filePath: e
                                    }).catch(t.e),
                                    function (e) {
                                        var { originUrl: t } = e || {};
                                        if (t) {
                                            var a = that.formateMallThemeOptionItem(t);
                                            that.handleConfirm(null, [a]);
                                        }
                                    }
                                );
                            }),
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }
                );
            })
        );
    },
    handleBack() {
        var { showSelectBlock: e } = this;
        e
            ? (0, t.dy)()
            : this.setData({
                  showSelectBlock: true,
                  title: '主题皮肤设置'
              });
    },
    showChangeScope() {
        this.setData({
            actionList: [
                {
                    title: '仅在团购页内使用',
                    justifyContent: 'space-between',
                    paddingLeft: '32',
                    key: 1
                },
                {
                    title: '仅在团长主页内使用',
                    justifyContent: 'space-between',
                    paddingLeft: '32',
                    key: 2
                },
                {
                    title: '两个页面同时使用',
                    justifyContent: 'space-between',
                    paddingLeft: '32',
                    key: 0
                }
            ],
            showItemActionPanel: true
        });
    },
    handleConfirm(i, l) {
        var m;
        var that = this;
        var { isChangeTheme: n } = (0, t.g)(i);
        var { showSelectBlock: h, mallThemeOption: r } = this;
        var s = {};
        n
            ? (s = {
                  mallTheme: null === (m = (l = r.filter((e, t) => (h || (e.selected = e.previewSelected), e.selected)) || [])[0]) || void 0 === m ? void 0 : m.mallTheme
              })
            : l && (l.mallTheme && delete l.mallTheme, (s = l[0]));
        (0, t.b)(
            e(
                e({}, a.d5),
                {},
                {
                    data: s
                }
            )
        )
            .then(function (e) {
                var i;
                if (void 0 === e) {
                    e = {};
                }
                if (e.success) {
                    n
                        ? ((0, t.h)({
                              title: '设置成功',
                              icon: 'none'
                          }),
                          that.setData({
                              title: '主题皮肤设置',
                              mallThemeOption: r,
                              showSelectBlock: true
                          }))
                        : (null === (i = null == l ? void 0 : l[0]) || void 0 === i ? void 0 : i.themeName) && that.querySkinInfo();
                }
            })
            .catch((e) => {
                (0, t.h)({
                    title: '请稍后重试',
                    icon: 'none'
                });
            });
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.dgn.dgo {
    padding: 32rpx 0 0 0rpx;
}
.dgn.dgp {
    padding-top: 32rpx;
}
.dgn .t {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 30rpx;
    margin-bottom: 32rpx;
    padding-left: 32rpx;
}
.dgn .bm_ {
    padding-bottom: 300rpx;
}
.dgn .dgq {
    margin-bottom: 24rpx;
}
.dgn .dgq,
.dgn .dgr {
    align-items: center;
    display: flex;
}
.dgn .dgr {
    flex-direction: row;
    justify-content: flex-start;
}
.dgn .dgr .dgs {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 240rpx;
    justify-content: center;
    position: relative;
    width: 618rpx;
}
.dgn .dgr .dgs .dgt {
    height: 240rpx;
    position: absolute;
    width: 618rpx;
}
.dgn .dgr .dgs .dgu {
    background: transparent;
    height: 67rpx;
    width: 67rpx;
}
.dgn .dgr .dgs .dgv {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 500;
    height: 28rpx;
    line-height: 28rpx;
    margin-top: 12rpx;
    width: 200rpx;
}
.dgn .dgr .dgs .dgv,
.dgn .dgr .dgs .dgw {
    background: transparent;
    text-align: center;
}
.dgn .dgr .dgs .dgw {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    height: 24rpx;
    line-height: 24rpx;
    margin-top: 16rpx;
    width: 250rpx;
}
.dgn .dgx {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 240rpx;
    justify-content: center;
    width: 100rpx;
}
.dgn .dgx .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d38b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.dgn .dgx .lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ed48.png.slim.png');
}
.dgn .dgy {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 8rpx;
    height: 240rpx;
    position: relative;
    width: 618rpx;
}
.dgn .dgy .dgz {
    align-items: center;
    background: rgba(0, 0, 0, 0.4);
    border-radius: 20rpx 0 0 20rpx;
    display: flex;
    flex-direction: row;
    height: 40rpx;
    justify-content: flex-end;
    padding: 0 28rpx 0 18rpx;
    position: absolute;
    right: 2rpx;
    top: 26rpx;
}
.dgn .dgy .dgz .dg0 {
    color: #fff;
    font-size: 24rpx;
    height: 24rpx;
    line-height: 24rpx;
    padding-right: 4rpx;
    text-align: right;
}
.dgn .dgy .dgz .dg1 {
    height: 40rpx;
    width: 20rpx;
}
.dgn .dl {
    font-size: 28rpx;
    left: 32rpx;
    line-height: 28rpx;
    top: 32rpx;
}
.dgn .bh1,
.dgn .dl {
    color: #fff;
    position: absolute;
}
.dgn .bh1 {
    align-items: center;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid hsla(0, 0%, 100%, 0.8);
    border-radius: 8rpx;
    bottom: 32rpx;
    display: flex;
    font-size: 26rpx;
    height: 48rpx;
    justify-content: center;
    line-height: 26rpx;
    right: 32rpx;
    width: 128rpx;
}
.dgn .c8j {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin: auto;
    padding: 24rpx;
}
.dgn .c8j .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    width: 702rpx;
}
.dgn .dat {
    position: relative;
}
.dgn .dat .t {
    text-align: center;
}
.dgn .dat .e7 {
    height: 1126rpx;
    width: 100%;
}
.dgn .dat .e7 .e_ {
    border-radius: 16rpx;
    box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.14);
    height: 100%;
    width: 560rpx;
}
.dgn .dat .e7 .dg2 {
    display: flex;
    flex-direction: column;
}
.dgn .dat .e7 .dg2 .dg3 {
    border-radius: 8rpx 8rpx 0 0rpx;
    height: 308rpx;
    width: 560rpx;
}
.dgn .dat .e7 .dg2 .dg4 {
    height: 789rpx;
    margin-top: -44rpx;
    width: 560rpx;
}
.dgn .dat .e7 .l0 {
    display: flex;
    height: 100%;
    justify-content: center;
    width: 610rpx !important;
}
.dgn .dat .e7 .l0.dg5 {
    opacity: 0.5;
}
.dgn .fe {
    bottom: 0;
    left: 0;
    position: fixed;
}
.dgn .lx {
    align-items: center;
    background: linear-gradient(hsla(0, 0%, 100%, 0.5), #fff);
    display: flex;
    justify-content: center;
    width: 100%;
}
.dgn .lx .ly {
    background-color: rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    height: 8rpx;
    width: 20rpx;
}
.dgn .lx .ly.lz {
    background-color: var(--theme-color-green, #07c160);
    width: 32rpx;
}
.dgn .lx .ly:last-child {
    margin-left: 12rpx;
}
.dgn .dg6 {
    height: 72rpx;
}
.dgn .dg7 {
    display: none;
}
@media only screen and (min-device-height: 812px) {
    .dgn .dg6 {
        display: none;
    }
    .dgn .dg7 {
        bottom: 10rpx;
        display: flex;
        position: absolute;
    }
}
</style>
