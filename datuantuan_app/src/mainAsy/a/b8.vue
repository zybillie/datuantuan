<template>
    <view>
        <c
            @close="close"
            closeType="inner"
            :styles="
                ($appData.isAndroid ? (privateRemarkFocus ? 'top: calc(50% - 268rpx)' : '') : '') +
                ' ' +
                (keyboardHeight == 0 || !privateRemarkFocus ? '' : 'top: calc(50% - 268rpx)')
            "
        >
            <v class="a__">
                <v class="t">{{ isModify ? '修改' : '添加' }}团长备注</v>
                <v class="a_-">
                    团长备注
                    <v class="am1">(对团员可见)</v>
                </v>
                <v class="a-a">
                    <textarea
                        fixed
                        :adjustPosition="!$appData.isAndroid"
                        @blur="uZ"
                        @focus="u0"
                        @input="uY"
                        :focus="remarkFocus"
                        :maxlength="MAX_INPUT_LENGTH"
                        placeholder="请输入团长备注"
                        placeholderClass="a-c"
                        :value="remark"
                    ></textarea>
                    <v class="y5">
                        <v class="a4t">{{ remark.length }}</v>
                        /{{ MAX_INPUT_LENGTH }}
                    </v>
                </v>
                <v class="vi">
                    <v class="e9 a-e" v-for="(item, index) in businessRemarkMediaList" :key="index">
                        <j externalClass="vj" mode="aspectFill" :src="item.type === ELEMENTS_INFO_TYPE.VIDEO ? item.coverUrl : item.url"></j>

                        <v class="ea" v-if="item.type === ELEMENTS_INFO_TYPE.VIDEO"></v>

                        <v @tap.native="handleDeleteMedia($event, { index })" class="bq" :data-index="index"></v>
                    </v>
                    <v @tap.native="handleTapAddImg" class="a-e a-f" v-if="businessRemarkMediaList.length < MAX_IMG_NUM"></v>
                </v>
                <block v-if="canEditPrivateRemark">
                    <v @tap.native="u4" class="a-d" v-if="!showPrivate">
                        <v class="ax3"></v>
                        添加私密备注
                    </v>
                    <block v-else>
                        <v class="a_-">
                            私密备注
                            <v class="am1">(仅本团长可见)</v>
                        </v>
                        <v class="a-a">
                            <textarea
                                fixed
                                :adjustPosition="!$appData.isAndroid"
                                @blur="u2"
                                @focus="u3"
                                @input="u1"
                                cursorSpacing="100"
                                :focus="privateRemarkFocus"
                                :maxlength="MAX_INPUT_LENGTH"
                                placeholder="请输入私密备注"
                                placeholderClass="a-b"
                                :value="privateRemark"
                            ></textarea>
                            <v class="y5">
                                <v class="a4t">{{ privateRemark.length }}</v>
                                /{{ MAX_INPUT_LENGTH }}
                            </v>
                        </v>
                    </block>
                </block>
                <v @tap.native="submit" class="lf">确认</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import j from '../../e/b6/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
var a = 200;
(0, e.p)({
    p: {
        isModify: Boolean,
        remark: [0, ''],
        privateRemark: [
            0,
            '',
            function (e) {
                if (e) {
                    this.s({
                        showPrivate: true
                    });
                }
            }
        ],
        businessRemarkMediaList: [4, []],
        canEditPrivateRemark: Boolean,
        isSelectPrivateRemark: [2, false]
    },
    componentId: e.al.remarkDialog,
    d: {
        remark: '',
        privateRemark: '',
        showPrivate: false,
        MAX_INPUT_LENGTH: a,
        remarkFocus: false,
        privateRemarkFocus: false,
        keyboardHeight: 0,
        MAX_IMG_NUM: 4,
        ELEMENTS_INFO_TYPE: e.d4
    },
    lifetimes: {
        attached() {
            this.submit = (0, e.t)(this.submit, 1500);
            var { isSelectPrivateRemark: a } = this;
            if (a) {
                this.s({
                    privateRemarkFocus: true
                });
            } else {
                this.s({
                    remarkFocus: true
                });
            }
        }
    },
    m: {
        close() {
            this.t('close');
        },
        submit() {
            var { remark: e, privateRemark: a, canEditPrivateRemark: i, businessRemarkMediaList: t } = this;
            this.t('submit', {
                remark: e,
                privateRemark: a,
                canEditPrivateRemark: i,
                businessRemarkMediaList: t
            });
        },
        uY(e) {
            var { value: i } = e.detail;
            this.s({
                remark: i.slice(0, a)
            });
        },
        uZ(e) {
            var { value: i } = e.detail;
            this.s({
                remark: i.slice(0, a),
                remarkFocus: false,
                keyboardHeight: 0
            });
        },
        u0(e) {
            this.s({
                remarkFocus: true,
                keyboardHeight: e.detail.height
            });
        },
        u1(e) {
            var { value: i } = e.detail;
            this.s({
                privateRemark: i.slice(0, a)
            });
        },
        u2(e) {
            var { value: i } = e.detail;
            this.s({
                privateRemark: i.slice(0, a),
                privateRemarkFocus: false
            });
        },
        u3() {
            this.s({
                privateRemarkFocus: true
            });
        },
        u4() {
            this.s({
                showPrivate: true
            });
        },
        handleDeleteMedia(a) {
            var i = (0, e.g)(a, 'index');
            var { businessRemarkMediaList: t } = this;
            t.splice(i, 1);
            this.s({
                businessRemarkMediaList: t
            });
        },
        handleTapAddImg: (0, e.t)(function () {
            if ((0, e.fu)()) {
                this.handleAddMedia();
            } else {
                this.handleAddImg();
            }
        }, 300),
        handleAddImg: (0, e._)(function () {
            var that = this;
            var { businessRemarkMediaList: i, MAX_IMG_NUM: t } = that;
            var r = t - i.length;
            return (0, e.f)(
                (0, e.as)({
                    count: r,
                    sizeType: ['original', 'compressed'],
                    sourceType: ['album', 'camera']
                }).catch(e.e),
                function (t) {
                    var { tempFilePaths: r = [] } = t || {};
                    if (0 !== r.length) {
                        that.$showLoading({
                            mask: true
                        });
                        var s = false;
                        return (0, e.n)(
                            (0, e.fv)(r, function (a) {
                                return (0, e.f)(
                                    (0, e.at)({
                                        filePath: a,
                                        anti: false
                                    }).catch(e.e),
                                    function (a) {
                                        var { originUrl: t = '' } = a || {};
                                        t
                                            ? i.push({
                                                  url: t,
                                                  type: e.d4.IMAGE
                                              })
                                            : (s = true);
                                    }
                                );
                            }),
                            function () {
                                that.$hideLoading();
                                if (s) {
                                    that.$showToast({
                                        title: '传失败，请重试'
                                    });
                                }
                                that.s({
                                    businessRemarkMediaList: i
                                });
                            }
                        );
                    }
                }
            );
        }),
        handleAddMedia: (0, e._)(function () {
            var that = this;
            var { businessRemarkMediaList: i, MAX_IMG_NUM: t } = that;
            var r = t - i.length;
            return (0, e.f)(
                e.w
                    .chooseMedia({
                        count: r,
                        mediaType: ['mix'],
                        maxDuration: 60,
                        sourceType: ['album', 'camera'],
                        sizeType: ['original', 'compressed']
                    })
                    .catch(e.e),
                function (t) {
                    var { tempFiles: r = [] } = t || {};
                    if (0 !== r.length) {
                        that.$showLoading({
                            mask: true
                        });
                        var s = false;
                        return (0, e.n)(
                            (0, e.fv)(r, function (a) {
                                var { tempFilePath: t, fileType: r, thumbTempFilePath: n } = a;
                                return (0, e.D)(function () {
                                    return 'image' === r
                                        ? (0, e.f)(
                                              (0, e.at)({
                                                  filePath: t,
                                                  anti: false
                                              }).catch(e.e),
                                              function (a) {
                                                  var { originUrl: t = '' } = a || {};
                                                  t
                                                      ? i.push({
                                                            url: t,
                                                            type: e.d4.IMAGE
                                                        })
                                                      : (s = true);
                                              }
                                          )
                                        : (0, e.D)(function () {
                                              if ('video' === r) {
                                                  return (0, e.f)((0, e.e_)(t), function (a) {
                                                      var { url: t } = a;
                                                      return (0, e.D)(function () {
                                                          if (t) {
                                                              var a = '';
                                                              return (0, e.d)(
                                                                  function () {
                                                                      if (n) {
                                                                          return (0, e.f)(
                                                                              (0, e.at)({
                                                                                  filePath: n
                                                                              }).catch(e.e),
                                                                              function (e) {
                                                                                  var { originUrl: i } = e || {};
                                                                                  if (i) {
                                                                                      a = i;
                                                                                  }
                                                                              }
                                                                          );
                                                                      }
                                                                  },
                                                                  function () {
                                                                      i.push({
                                                                          url: t,
                                                                          coverUrl: a,
                                                                          type: e.d4.VIDEO
                                                                      });
                                                                  }
                                                              );
                                                          }
                                                          s = true;
                                                      });
                                                  });
                                              }
                                          });
                                });
                            }),
                            function () {
                                that.$hideLoading();
                                if (s) {
                                    that.$showToast({
                                        title: '传失败，请重试'
                                    });
                                }
                                that.s({
                                    businessRemarkMediaList: i
                                });
                            }
                        );
                    }
                }
            );
        })
    }
});
</script>
<style>
.a__ {
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.a__ .t {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    padding-bottom: 8rpx;
    text-align: center;
}
.a__ .a_- {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 32rpx;
}
.a__ .a_- .am1 {
    color: #9c9c9c;
    margin-left: 8rpx;
}
.a__ .a-a {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 20rpx;
    padding: 6rpx 24rpx 24rpx;
}
.a__ .a-a textarea {
    color: #58595b;
    font-size: 30rpx;
    height: 168rpx;
    line-height: 42rpx;
    width: 100%;
}
.a__ .a-a .a-b,
.a__ .a-a .a-c {
    color: #9c9c9c;
}
.a__ .a-a .y5 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: flex-end;
    line-height: 1;
    margin: 4rpx 0 0 auto;
}
.a__ .a-a .y5 .a4t {
    color: #58595b;
}
.a__ .a-d {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 32rpx;
}
.a__ .a-d .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6bd5.png.slim.png');
    background-size: contain;
    height: 26rpx;
    margin-right: 8rpx;
    width: 26rpx;
}
.a__ .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 40rpx;
    text-align: center;
}
.vi {
    background-color: rgba(0, 0, 0, 0.03);
    display: flex;
    flex-wrap: wrap;
    padding-bottom: 24rpx;
    padding-left: 24rpx;
}
.vi .a-e {
    height: 116rpx;
    margin-right: 24rpx;
    width: 116rpx;
}
.vi .a-e:nth-of-type(3n) {
    margin-right: 0;
}
.vi .a-e:nth-of-type(n + 4) {
    margin-top: 22rpx;
}
.vi .e9 {
    position: relative;
}
.vi .e9 .vj {
    border-radius: 8rpx;
    height: 100%;
    width: 100%;
}
.vi .e9 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1369.png.slim.png');
    height: 32rpx;
    right: 0rpx;
    top: 0rpx;
    transform: translate(50%, -50%);
    width: 32rpx;
    z-index: 10;
}
.vi .e9 .bq,
.vi .e9 .ea {
    background-size: contain;
    position: absolute;
}
.vi .e9 .ea {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8356.png.slim.png');
    height: 48rpx;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 48rpx;
}
.vi .a-f {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2ce9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 116rpx;
    width: 116rpx;
}
</style>
