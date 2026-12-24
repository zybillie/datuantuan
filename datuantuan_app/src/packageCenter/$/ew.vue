<template>
    <view>
        <v class="e-">
            <v class="a2t" :style="'height: ' + addHeight + 'rpx;width: ' + addWidth + 'rpx'" v-if="content === 'uploading'">
                <a :src="imgUtil.getCDNImgURL('wx/ac4f')"></a>
                加载中
            </v>
            <block v-else>
                <block v-if="videoUrl">
                    <v @tap.native="showSelect" class="a2u" v-if="!isPlaying && cover">
                        <a :externalStyle="'height: ' + height + 'rpx'" mode="aspectFit" :src="cover" vClass="a2v"></a>
                        <a :src="imgUtil.getCDNImgURL('wx/4ba6')" vClass="a2p" v-if="!noVideoPlay"></a>
                        <block v-else>
                            <a :src="imgUtil.getCDNImgURL('wx/6cf8')" vClass="ea"></a>
                            <a mode="aspectFill" :src="cover || defaultVideoCover" vClass="iy"></a>
                            <a :src="imgUtil.getCDNImgURL('wx/794d')" vClass="iz"></a>
                        </block>
                    </v>
                    <video
                        autoplay
                        showMuteBtn
                        @ended="playEnded"
                        :controls="controls"
                        :direction="0"
                        :enableProgressGesture="enableProgressGesture"
                        :showPlayBtn="showPlayBtn"
                        :src="videoUrl"
                        :style="'height: ' + height + 'rpx'"
                        v-else
                    ></video>
                </block>
                <v @tap.native="addVideo" class="aei" :style="'height: ' + addHeight + 'rpx;width: ' + addWidth + 'rpx'" v-else-if="canEdit">
                    <v class="aek">
                        <v :class="'ael ' + (addWidth < 130 ? 'aem' : '')"></v>
                        <v :class="'aen ' + (addWidth < 130 ? 'aeo' : '')">添加视频</v>
                    </v>
                </v>
                <v @tap.native="tw" class="aei" :style="'height: ' + addHeight + 'rpx;width: ' + addWidth + 'rpx'" v-else-if="!canEdit && showAddBtn">
                    <v class="aek">
                        <v :class="'ael ' + (addWidth < 130 ? 'aem' : '')"></v>
                        <v :class="'aen ' + (addWidth < 130 ? 'aeo' : '')">添加视频</v>
                    </v>
                </v>
                <v @tap.native="handleDelete" class="bq" v-if="!customDelete && canEdit && videoUrl"></v>
            </block>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var i = (0, e.eY)().isMac;
(0, e.p)({
    d: {
        tmpFilePath: '',
        cover: '',
        content: '',
        showVideo: false
    },
    p: {
        itemContent: [
            3,
            {},
            function (t) {
                var { tmpFilePath: n = '', cover: o = '', content: d = '', localCover: a = '', videoUrl: r = '' } = t || {};
                this.s({
                    videoUrl: i ? d || r : n || d || r,
                    tmpFilePath: n,
                    content: d,
                    cover: o || a || e.X
                });
            }
        ],
        isPlaying: [2, false],
        height: [1, 470],
        addHeight: [1, 202],
        addWidth: [1, 202],
        customAdd: [2, false],
        customPlay: [2, false],
        customDelete: [2, false],
        needUploadingCover: [2, true],
        videoType: [1, 1],
        needRisk: [2, true],
        canEdit: [2, true],
        noVideoPlay: [2, false],
        showAddBtn: [2, false]
    },
    m: {
        tw() {
            this.t('canNotEditAddClick');
        },
        addVideo: (0, e._)(function () {
            var that = this;
            var { needRisk: i, customAdd: n, needUploadingCover: o } = that;
            return n
                ? that.t('add')
                : (0, e.o)(
                      function () {
                          return (0, e.A)(e.eZ, function (n) {
                              return (0, e.d)(
                                  function () {
                                      if (n.tempFilePath) {
                                          that.t('onUploading');
                                          if (o) {
                                              that.s({
                                                  content: 'uploading'
                                              });
                                          }
                                          (0, e.i)({
                                              title: '上传中'
                                          });
                                          return (0, e.f)((0, e.e_)(n.tempFilePath), function (o) {
                                              var { url: d, md5: a } = o;
                                              if (!d) {
                                                  throw (
                                                      ((0, e.h)({
                                                          title: '视频上传失败，请重试',
                                                          icon: 'none'
                                                      }),
                                                      new Error('视频上传失败，请重试'))
                                                  );
                                              }
                                              if (i) {
                                                  that.sendVideoRisk({
                                                      url: d,
                                                      md5: a
                                                  });
                                              }
                                              var r = e.X;
                                              return (0, e.d)(
                                                  function () {
                                                      if (n.thumbTempFilePath) {
                                                          return (0, e.f)(
                                                              (0, e.at)({
                                                                  filePath: n.thumbTempFilePath
                                                              }).catch(e.e),
                                                              function (t) {
                                                                  var { originUrl: e } = t || {};
                                                                  r = e || r;
                                                              }
                                                          );
                                                      }
                                                  },
                                                  function () {
                                                      that.t('add', {
                                                          url: (0, e.dT)(d),
                                                          md5: a,
                                                          localCover: r,
                                                          tmpFilePath: n.tempFilePath
                                                      });
                                                  }
                                              );
                                          });
                                      }
                                  },
                                  function (i) {
                                      if (o) {
                                          that.s({
                                              content: ''
                                          });
                                      }
                                      (0, e.j)();
                                  }
                              );
                          });
                      },
                      function (i) {
                          that.t('chooseVideoFail', {
                              e: i
                          });
                          if (o) {
                              that.s({
                                  content: ''
                              });
                          }
                          (0, e.j)();
                      }
                  );
        }),
        playEnded: function () {
            this.customPlay ||
                this.s({
                    isPlaying: false
                });
            this.t('ended');
        },
        showSelect() {
            this.customPlay ||
                this.s({
                    isPlaying: true
                });
            this.t('changeMediaInfo', {
                itemContent: this.itemContent
            });
        },
        sendVideoRisk: (0, e._)(function (i) {
            var { url: n, md5: o } = i;
            return (0, e.a8)(
                (0, e.b)(
                    t(
                        t({}, e.e$),
                        {},
                        {
                            data: {
                                video_url: n,
                                md5: o,
                                video_type: this.videoType
                            }
                        }
                    )
                ).catch(e.e)
            );
        }),
        handleDelete() {
            this.t('onDelete');
        }
    }
});
</script>
<style>
@keyframes loading-animation-videoContent {
    0% {
        transform: rotateZ(0deg);
    }
    100% {
        transform: rotateZ(1turn);
    }
}
.e- {
    font-size: 0;
    position: relative;
}
.e- image,
.e- video {
    border-radius: 8rpx;
    height: 470rpx;
    width: 100%;
}
.e- .a2t {
    align-items: center;
    background-color: #f5f5f5;
    color: #9c9c9c;
    display: flex;
    flex-direction: column;
    font-size: 30rpx;
    height: 220rpx;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.e- .a2t image {
    animation: loading-animation-videoContent 1s linear 0s infinite;
    height: 40rpx;
    margin-bottom: 12rpx;
    vertical-align: -8rpx;
    width: 40rpx;
}
.e- .a2u {
    border-radius: 8rpx;
    display: block;
    overflow: hidden;
    position: relative;
    width: 100%;
}
.e- .a2u .a2p {
    height: 74rpx;
    width: 74rpx;
}
.e- .a2u .a2p,
.e- .a2u .ea {
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
}
.e- .a2u .ea {
    height: 76rpx;
    width: 76rpx;
    z-index: 10;
}
.e- .a2u .a2v {
    display: block;
    height: 470rpx;
    width: 100%;
}
.e- .a2u .iy {
    filter: blur(10rpx);
    z-index: 2;
}
.e- .a2u .iy,
.e- .a2u .iz {
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.e- .a2u .iz {
    opacity: 0.79;
    z-index: 5;
}
.e- .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/549a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    position: absolute;
    right: 0;
    top: 0;
    transform: translate(50%, -50%);
    width: 32rpx;
    z-index: 11;
}
.e- .aei {
    display: inline-block;
    height: 100%;
    vertical-align: top;
    width: 100%;
    z-index: 0;
}
.e- .aei .aek {
    align-items: center;
    border: 2rpx dashed rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: center;
    width: 100%;
}
.e- .aei .aek .ael {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0c0b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 68rpx;
    width: 68rpx;
}
.e- .aei .aek .aem {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5a5b.png.slim.png');
    height: 44rpx;
    width: 44rpx;
}
.e- .aei .aek .aen {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 8rpx;
}
.e- .aei .aek .aeo {
    font-size: 24rpx;
    line-height: 24rpx;
}
</style>
