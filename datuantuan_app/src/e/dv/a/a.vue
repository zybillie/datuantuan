<template>
    <view>
        <v
            @tap.native="close($event, { closeType: 'bg' })"
            @touchmove.native.stop.prevent="onTouchMove($event, { closeType: 'bg' })"
            class="asl"
            data-close-type="bg"
            v-if="posterUrl"
        >
            <v @tap.native.stop.prevent="onTouchMove" class="asp">
                <v class="t">加粉海报预览</v>
                <v class="asv" :style="loadFinish ? '' : 'display: none'">
                    <g showImgLoading @imgLoadFinish="sb" externalStyle="width: 520rpx; height:100%; border-radius: 8rpx;" mode="widthFix" :src="posterUrl"></g>
                    <block v-if="isModify">
                        <v @tap.native.stop.prevent="handleSave" class="bvv"></v>
                        <v class="ah4">
                            <v class="bvw">
                                <input
                                    @blur="L"
                                    @input="handleStandardBlur"
                                    class="bvx"
                                    :data-maxlength="7"
                                    data-maxlength-message="最多可以输入7个字"
                                    data-path="title"
                                    placeholder="标题最多7个字"
                                    placeholderStyle="color:#9c9c9c"
                                    :value="title"
                                />
                            </v>
                            <v class="bvw">
                                <input
                                    @blur="L"
                                    @input="handleStandardBlur"
                                    class="bvx bvy"
                                    :data-maxlength="10"
                                    data-maxlength-message="最多可以输入10个字"
                                    data-path="goodsName"
                                    placeholder="商品标题4-10个字"
                                    placeholderStyle="color:#9c9c9c"
                                    :value="goodsName"
                                />
                            </v>
                        </v>
                    </block>
                    <v @tap.native.stop.prevent="handleModify" class="bhw" v-else></v>
                </v>
                <v class="jr" v-if="isModify"></v>
                <v class="jr" v-else>
                    <v @tap.native.stop.prevent="saveImage" class="b-">
                        保存图片
                        <v class="gr" v-if="showTips"></v>
                    </v>
                    <v @tap.native.stop.prevent="sc" class="b- as4">分享给好友</v>
                </v>
            </v>
            <t v-if="!hasTabBr"></t>
        </v>
    </view>
</template>

<script>
import g from '../../bz/d';
import __wtu_imp_t from '../../b4/a/a';
import __wtu_imp_a from '../../bv/e';
var e = require('../../../@babel/runtime/w');
var s = require('../../../c');
(0, s.p)({
    b: [s.s, s.cj],
    p: {
        shareParams: [3, {}],
        type: [0, '']
    },
    d: {
        title: '',
        goodsName: '',
        isModify: false,
        posterUrl: '',
        freqShowStore: {
            addFansPosterSaveTips: {
                show: false,
                frequency: 2
            }
        },
        showTips: false
    },
    lifetimes: {
        ready() {
            this.sa();
            this.checkFrequencyShow('addFansPosterSaveTips').then(() => {
                if (this.freqShowStore.addFansPosterSaveTips.show) {
                    this.hideFrequencyShow('addFansPosterSaveTips');
                    this.s({
                        showTips: true
                    });
                    setTimeout(() => {
                        this.s({
                            showTips: false
                        });
                    }, 6000);
                }
            });
        }
    },
    m: {
        close() {
            this.t('close');
        },
        onTouchMove: () => false,
        sa: (0, s._)(function (e) {
            if (void 0 === e) {
                e = false;
            }
            var that = this;
            var { shareParams: a, title: r, goodsName: i } = that;
            var { collectionActivityNo: h } = a || {};
            return (0, s.f)(
                that
                    .$generalShareTicket(
                        {
                            noSignRetry: true,
                            data: {
                                shareType: s.ef.TIMELINE,
                                shareScene: 111,
                                collectionActivityNo: h,
                                customTitle: r,
                                customContent: i
                            }
                        },
                        false
                    )
                    .catch((e) => {
                        var { errorMsg: s } = e;
                        that.$showToast({
                            title: s || '海报生成失败'
                        });
                    }),
                function (s) {
                    var { result: a = {} } = s || {};
                    var r = null == a ? void 0 : a.imageUrl;
                    if (r) {
                        if (e) {
                            that.$showToast({
                                title: '保存成功'
                            });
                        }
                        that.s({
                            posterUrl: r,
                            isModify: false
                        });
                    }
                    return r;
                }
            );
        }),
        handleModify() {
            this.s({
                isModify: true
            });
        },
        handleSave() {
            var { title: e, goodsName: s } = this;
            e
                ? s
                    ? this.sa(true)
                    : this.$showToast({
                          title: '请输入商品标题'
                      })
                : this.$showToast({
                      title: '请输入标题'
                  });
        },
        sb(e) {
            var t = (0, s.k)(e, 'detail.e');
            var { height: a, width: r } = (0, s.g)(t || e);
            if (r && a) {
                this.s({
                    loadFinish: true
                });
            }
        },
        saveImage() {
            var { posterUrl: e } = this;
            (0, s.Q)(e, {
                successToast: '图片保存成功，可以去朋友圈分享啦'
            })
                .then(() => {
                    this.s({
                        generateFail: false,
                        showShareImage: false
                    });
                    this.close();
                })
                .catch((s) => {
                    this.$errorV2({
                        name: '保存海报到相册失败: addFansPoster',
                        data: {
                            imageUrl: e,
                            errMsg: s
                        },
                        errorCode: 17723201
                    });
                });
        },
        sc() {
            var { SDKVersion: t } = (0, s.b4)();
            if ((0, s.aK)(t, '2.14.3') >= 0) {
                var { posterUrl: a } = this;
                if (a) {
                    var r = this.r_();
                    var i = {
                        entrancePath: r,
                        needShowEntrance: !!r
                    };
                    a.startsWith('https://')
                        ? (0, s.eF)(a)
                              .then((t) => {
                                  s.w
                                      .showShareImageMenu(
                                          e(
                                              {
                                                  path: t.tempFilePath,
                                                  style: 'v2'
                                              },
                                              i
                                          )
                                      )
                                      .catch(s.e)
                                      .finally(() => {
                                          this.close();
                                      });
                              })
                              .catch(s.e)
                        : s.w
                              .showShareImageMenu(
                                  e(
                                      {
                                          path: a,
                                          style: 'v2'
                                      },
                                      i
                                  )
                              )
                              .catch(s.e)
                              .finally(() => {
                                  this.close();
                              });
                }
            } else {
                this.$showToast({
                    title: '请升级微信版本'
                });
            }
        },
        r_() {
            var e;
            var { type: s, shareParams: t = {} } = this;
            var a =
                null === (e = this.$currentPage) || void 0 === e
                    ? void 0
                    : e.$share({
                          type: s || t.shareScene
                      });
            var { path: r = '' } = a || {};
            if (r) {
                return r.replace('ref_share_channel=message', 'ref_share_channel=poster');
            }
        }
    }
});
</script>
<style></style>
