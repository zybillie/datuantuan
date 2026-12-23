<template>
    <view>
        <r style="display: contents">
            <el>
                <v class="bun" v-if="showPageData">
                    生成寄样贴纸
                    <g @tap.native.stop.prevent="UZ" externalClass="fn3" src="https://promotion.pddpic.com/promo/ktt/wx/ef09.png.slim.png"></g>
                </v>
            </el>
            <v v-if="showPageData">
                <v class="aga gj_">
                    <v class="c8z">选择团购</v>
                    <v @tap.native="handleSelectActivity" class="by_">
                        <v class="gu" v-if="activityTitle">{{ activityTitle }}</v>
                        <v class="dl" v-else>选择寄样产品对应的团购 (非必选)</v>
                        <v class="im"></v>
                    </v>
                </v>
                <v class="aga">
                    <v class="c8z">上传微信二维码</v>
                    <cr anti noProcessUrl addTitle="添加图片" @onImgChange="handleImgChange" :data="wxCodeImg" :itemHeight="116" :itemWidth="116"></cr>
                </v>
                <v class="bf4"></v>
                <v class="t">使用说明</v>
                <v class="e1h">
                    <v>1. 团购非必选项，如选择了团购，贴纸上可展示团购码，如未选择则只展示微信二维码。</v>
                    <v>2. 点击生成按钮可预览样式，选择心仪的贴纸样式下载。</v>
                    <v>3. 下载好贴纸素材后可去打印店制作成贴纸或卡片，推荐打印大小为70*107mm。</v>
                    <v>4. 打印完毕后，将贴纸贴在产品包裹上或将卡片放置在产品的包裹内。</v>
                </v>
                <e useNew log="9226404">
                    <hw @confirm="handleConfirm" okText="生成寄样贴纸"></hw>
                </e>
            </v>
            <c @close="handleClose" :showClose="false" v-if="showPosterDialog">
                <v class="asp">
                    <v class="b91">
                        寄样贴纸预览
                        <v @tap.native.stop.prevent="handleSave" class="bhw" v-if="isModify">保存</v>
                        <v @tap.native.stop.prevent="handleModify" class="bhw" v-else>修改</v>
                    </v>
                    <swiper @animationfinish="UX" :current="currentIndex" duration="250" nextMargin="100rpx" previousMargin="100rpx" style="width: 100%; height: 800rpx">
                        <swiper-item class="asy" v-for="(item, index) in shareImages" :key="index">
                            <v class="gk" :style="'transform: scale(' + (currentIndex === index ? 1 : 1 - depth) + ')'">
                                <g showImgLoading @imgLoadFinish="sb" externalStyle="width: 520rpx; border-radius: 8rpx;" mode="widthFix" :src="item.url"></g>
                                <v
                                    :class="'gj- ' + (item.name === POSTER_TYPE.ACT_QRCODE ? 'gka' : '') + ' ' + (item.name === POSTER_TYPE.ONLY_QRCODE ? 'gkb' : '')"
                                    v-if="isModify && currentIndex === index"
                                >
                                    <v class="ah4">
                                        <input
                                            @blur="L"
                                            @input="handleStandardBlur"
                                            class="bvx"
                                            :data-maxlength="8"
                                            data-maxlength-message="最多可以输入8个字"
                                            data-path="posterTitle"
                                            placeholder="标题最多8个字"
                                            placeholderStyle="color:#9c9c9c"
                                            :value="posterTitle"
                                        />
                                    </v>
                                    <v class="ah4 cvf" v-if="item.name !== POSTER_TYPE.ONLY_QRCODE">
                                        <input
                                            @blur="L"
                                            @input="handleStandardBlur"
                                            class="d37"
                                            :data-maxlength="16"
                                            data-maxlength-message="最多可以输入16个字"
                                            data-path="posterDesc"
                                            placeholder="标题最多16个字"
                                            placeholderStyle="color:#9c9c9c"
                                            :value="posterDesc"
                                        />
                                    </v>
                                </v>
                            </v>
                        </swiper-item>
                    </swiper>
                    <v class="as6" v-if="shareImages.length > 1">
                        <v :class="'ly ' + (currentIndex === index ? 'lz' : '')" v-for="(item, index) in shareImages" :key="index"></v>
                    </v>
                    <v :class="'jr ' + (shareImages.length > 1 ? '' : 'gkc')">
                        <block v-if="!isModify">
                            <v @tap.native.stop.prevent="saveImage" class="btn">
                                <e useNew log="9226405">保存图片</e>
                            </v>
                            <v @tap.native.stop.prevent="sc" class="btn b-">
                                <e useNew log="9226751">分享给好友</e>
                            </v>
                        </block>
                    </v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../c');
(0, e.f_)({
    pageProperties: t.ai,
    behaviors: [e.s],
    initProperties: {
        lastUrl: ''
    },
    data: {
        depth: 0.15,
        urrentIndex: 0,
        showPosterDialog: false,
        isModify: false,
        posterTitle: '',
        posterDesc: '',
        wxCodeImg: {
            url: ''
        },
        activityTitle: '',
        activityNo: '',
        POSTER_TYPE: {
            ACT_PIC: 'leader_sticker_activity_pic',
            ACT_QRCODE: 'leader_sticker_activity_qrcode',
            ONLY_QRCODE: 'leader_sticker_personal_qrcode'
        },
        shareImages: [],
        currentIndex: 0,
        showPageData: false
    },
    methods: {
        onSign() {
            this.UW();
        },
        UW() {
            var { is_from_intr: t } = this.$query;
            this.$baseRequest({
                url: '/api/ktt_gateway/user/biz/wx_qr_code/query',
                $c: true
            })
                .then((a) => {
                    var {
                        result: { qrCodeUrl: s }
                    } = a;
                    if (s || t) {
                        this.lastUrl = s;
                        this.s({
                            wxCodeImg: {
                                url: s
                            },
                            showPageData: true
                        });
                    } else {
                        (0, e.je)({
                            pageName: 'ktt_sticker_poster_intr'
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        showPageData: true
                    });
                });
        },
        UX(t) {
            var { current: a } = (0, e.g)(t);
            this.s({
                currentIndex: a
            });
        },
        handleModify() {
            this.s({
                isModify: true
            });
        },
        handleSave: (0, e._)(function () {
            var that = this;
            return (0, e.f)(that.UY(), function (e) {
                if (e) {
                    that.$showToast({
                        title: '保存成功'
                    });
                }
            });
        }),
        handleImgChange(t) {
            var { url: a } = (0, e.g)(t);
            this.s({
                wxCodeImg: {
                    url: a
                }
            });
        },
        handleSelectActivity() {
            var { activityNo: t } = this;
            this.$eventChannel.cancel(263);
            this.$eventChannel.emitPromise(263, {
                activityNoList: t ? [t] : [],
                canCancel: true
            });
            this.$eventChannel.cancel(264);
            this.$eventChannel.once(264, (e) => {
                var t;
                var a;
                var { activityList: s = [] } = e;
                this.s({
                    activityTitle: (null === (t = s[0]) || void 0 === t ? void 0 : t.activityTitle) || '',
                    activityNo: (null === (a = s[0]) || void 0 === a ? void 0 : a.activityNo) || '',
                    posterTitle: '',
                    posterDesc: ''
                });
            });
            (0, e.O)({
                url: e.L.crmSelectActivity
            });
        },
        handleConfirm: (0, e._)(function () {
            var that = this;
            that.$click({
                page_el_sn: 9226404
            });
            var {
                wxCodeImg: { url: a }
            } = that;
            if (a) {
                return (0, e.D)(function () {
                    if (that.lastUrl !== a) {
                        return (0, e.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_gateway/user/biz/wx_qr_code/save',
                                    $c: true,
                                    data: {
                                        qr_code_url: a
                                    }
                                })
                                .catch(e.e),
                            function (e) {
                                if (null == e ? void 0 : e.success) {
                                    that.lastUrl = a;
                                    that.UY();
                                }
                            }
                        );
                    }
                    that.UY();
                });
            }
            that.$showToast({
                title: '请上传微信二维码'
            });
        }),
        UY: (0, e._)(function () {
            var that = this;
            var { activityNo: a, posterTitle: s, posterDesc: i } = that;
            return (0, e.f)(
                that
                    .$generalShareTicket(
                        {
                            noSignRetry: true,
                            data: {
                                shareType: e.ef.TIMELINE,
                                shareScene: 112,
                                collectionActivityNo: a,
                                customTitle: s,
                                customContent: i
                            }
                        },
                        false
                    )
                    .catch((e) => {
                        var { errorMsg: a } = e;
                        that.$showToast({
                            title: a || '贴纸生成失败'
                        });
                    }),
                function (a) {
                    var { result: s = {} } = a || {};
                    var { imageData: i, shareImages: r } = s || {};
                    if (r) {
                        var { customContent: o = '', customTitle: c = '' } = i || {};
                        that.s({
                            shareImages: r,
                            showPosterDialog: true,
                            isModify: false,
                            posterTitle: (0, e.dX)(c),
                            posterDesc: (0, e.dX)(o)
                        });
                        return true;
                    }
                }
            );
        }),
        handleClose() {
            this.s({
                showPosterDialog: false
            });
        },
        saveImage() {
            this.$click({
                page_el_sn: 9226405
            });
            var { currentIndex: t, shareImages: a } = this;
            var { url: s } = a[t] || {};
            (0, e.Q)(s, {
                successToast: '图片保存成功，可以去朋友圈分享啦'
            })
                .then(() => {
                    this.s({
                        generateFail: false,
                        showShareImage: false
                    });
                    this.handleClose();
                })
                .catch(e.e);
        },
        sc() {
            this.$click({
                page_el_sn: 9226751
            });
            var { SDKVersion: t } = (0, e.b4)();
            if ((0, e.aK)(t, '2.14.3') >= 0) {
                var { currentIndex: a, shareImages: s } = this;
                var { url: i } = s[a] || {};
                if (i) {
                    i.startsWith('https://')
                        ? (0, e.eF)(i)
                              .then((t) => {
                                  e.w
                                      .showShareImageMenu({
                                          path: t.tempFilePath,
                                          style: 'v2'
                                      })
                                      .catch(e.e)
                                      .finally(() => {
                                          this.handleClose();
                                      });
                              })
                              .catch(e.e)
                        : e.w
                              .showShareImageMenu({
                                  path: i,
                                  style: 'v2'
                              })
                              .catch(e.e)
                              .finally(() => {
                                  this.handleClose();
                              });
                }
            } else {
                this.$showToast({
                    title: '请升级微信版本'
                });
            }
        },
        UZ() {
            (0, e.T)({
                pageName: 'ktt_sticker_poster_intr',
                params: {
                    is_from_create: 1
                }
            });
        }
    }
});
</script>
<style>
page {
    background: #fff;
}
.bun {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    width: 100%;
}
.bun .fn3 {
    height: 34rpx;
    margin-left: 4rpx;
    width: 34rpx;
}
.aga {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
    width: 100%;
}
.aga.gj_ {
    height: 96rpx;
    padding: 0 32rpx;
}
.aga .c8z {
    color: #151516;
}
.aga .by_,
.aga .c8z {
    font-size: 30rpx;
    line-height: 1;
}
.aga .by_ {
    align-items: center;
    color: #9c9c9c;
    display: flex;
}
.aga .by_ .gu {
    color: #58595b;
    max-width: 450rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.aga .by_ .im {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/274a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.bf4 {
    background: #f5f5f5;
    height: 24rpx;
}
.t {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 92rpx;
    padding: 0 32rpx;
}
.e1h {
    color: #58595b;
    font-size: 26rpx;
    line-height: 38rpx;
    padding: 24rpx 32rpx;
}
.e1h v,
.e1h view {
    margin-bottom: 20rpx;
}
.asp {
    width: 100vw;
}
.asp .b91 {
    color: #fff;
    font-size: 32rpx;
    line-height: 1;
    margin-bottom: 24rpx;
    padding-left: 280rpx;
}
.asp .b91,
.asp .b91 .bhw {
    align-items: center;
    display: flex;
}
.asp .b91 .bhw {
    border: 1px solid rgba(7, 193, 96, 0.4);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    font-weight: 700;
    height: 48rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 80rpx;
}
.asp .asy {
    flex-direction: row;
}
.asp .asy,
.asp .gk {
    display: flex;
    justify-content: center;
}
.asp .gk {
    align-items: center;
    align-items: stretch;
    overflow: hidden;
    position: relative;
    transition: transform 0.25s ease;
    width: 520rpx;
}
.asp .gk .gj- {
    left: 54rpx;
    position: absolute;
    top: 48rpx;
}
.asp .gk .gj-.gka {
    top: 184rpx;
}
.asp .gk .gj-.gkb {
    top: 178rpx;
}
.asp .gk .gj- .ah4 {
    align-items: center;
    background: #fff;
    border-radius: 8rpx;
    display: flex;
    height: 64rpx;
    justify-content: center;
    width: 412rpx;
}
.asp .gk .gj- .ah4.cvf {
    height: 48rpx;
    margin-top: 8rpx;
}
.asp .gk .gj- .bvx,
.asp .gk .gj- .d37 {
    text-align: center;
    width: 360rpx;
}
.asp .gk .gj- .bvx {
    color: #151516;
    font-size: 40rpx;
    font-weight: 700;
    height: 60rpx;
    line-height: 1;
}
.asp .gk .gj- .d37 {
    color: #58595b;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 1;
}
.asp .jr {
    align-items: center;
    display: flex;
    height: 90rpx;
    justify-content: center;
}
.asp .jr.gkc {
    margin-top: 24rpx;
}
.asp .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 248rpx;
}
.asp .jr .btn.b- {
    background: transparent;
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    margin-left: 24rpx;
}
.as6 {
    align-items: center;
    display: flex;
    justify-content: center;
    padding: 24rpx;
}
.as6 .ly {
    background-color: hsla(0, 0%, 100%, 0.4);
    border-radius: 50%;
    height: 12rpx;
    margin-right: 8rpx;
    width: 12rpx;
}
.as6 .ly.lz {
    background-color: #fff;
}
.as6 .ly:last-child {
    margin-right: 0;
}
</style>
