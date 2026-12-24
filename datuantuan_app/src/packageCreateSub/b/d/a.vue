<template>
    <view>
        <movable-area
            @touchend="handleTouchEnd"
            :style="'width: ' + (itemWidth + grap) * countOneLine + 'rpx; height: ' + (lineCount * itemHeight + grap * (lineCount - 1)) + 'rpx'"
        >
            <movable-view
                @change="handleChange"
                @longpress="handleDragStart"
                :class="'movable-item-class eds ' + (index < countOneLine ? 'aee' : '') + ' ' + (dragTargetKey === data.key && draging ? 'p0' : '')"
                :damping="40"
                :data-index="index"
                :data-key="data.key"
                direction="all"
                :disabled="data.disabled || !draging"
                :style="'width: ' + itemWidth + 'rpx;height: ' + itemHeight + 'rpx'"
                :x="data.x"
                :y="data.y"
                v-for="(data, index) in sortList"
                :key="index"
            >
                <cr
                    noPreview
                    @deleteGallery="handleMediaDelete($event, { index })"
                    @onImgClick="handlePreviewMedia($event, { index })"
                    :canEdit="canEdit && !draging"
                    :data="data"
                    :data-index="index"
                    externalClass="close-class media-class"
                    :hideAddBtn="!canEdit || draging"
                    :itemHeight="itemHeight"
                    :itemWidth="itemWidth"
                    :useDefaultUpload="false"
                    v-if="data.type === MediaType.img"
                ></cr>

                <m9
                    customPlay
                    usePreviewMedia
                    :addHeight="118"
                    :addWidth="118"
                    @changeMediaInfo="handlePreviewMedia($event, { index })"
                    @onDelete="handleMediaDelete($event, { index })"
                    :controls="false"
                    :data-index="index"
                    :enableProgressGesture="false"
                    :height="itemHeight"
                    :itemContent="data"
                    :noVideoPlay="noVideoPlay"
                    :showPlayBtn="false"
                    v-else-if="data.type === MediaType.video"
                ></m9>

                <v @tap.native.stop.prevent="handleAddMedia($event, { log: logs.addMedia })" class="edn" :data-log="logs.addMedia" v-else-if="data.type === ADD_TYPE && canEdit">
                    <v class="ax3"></v>
                </v>
            </movable-view>
        </movable-area>
        <d2 @onValueChange="handleChooseMedia" :options="options" :show="showMediaOperatePanel"></d2>
        <m8 enableWXPreview @close="handleClosePreviewer" :current="curPreviewIndex" :sources="previewSources" v-if="showMediaPreviewer"></m8>
    </view>
</template>

<script>
import cr from '../../../e/by/a';
import d2 from '../../../e/cs/a';
import m9 from '../../$/ew';
import m8 from '../c/a';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var t = require('../../../c');
var i = require('../../$/q');
var o = {
    img: 0,
    video: 1,
    camera: 'camera',
    cameraVideo: 'cameraVideo',
    cameraImg: 'cameraImg'
};
var n = 'add';
var r = [
    {
        key: o.img,
        title: '选择照片'
    },
    {
        key: o.video,
        title: '选择视频'
    },
    {
        key: o.camera,
        title: '拍摄'
    },
    {
        key: o.cameraVideo,
        title: '拍视频'
    },
    {
        key: o.cameraImg,
        title: '拍照片'
    }
];
var d = a(a({}, o.img, 'image'), o.video, 'video');
(0, t.p)({
    b: [
        {
            data() {
                return {
                    MediaType: o,
                    ADD_TYPE: n,
                    options: r,
                    showMediaOperatePanel: false
                };
            },
            mixins: [i.m, t.cd],
            externalClasses: ['close-class', 'media-class'],
            props: {
                imgLength: {
                    type: Number,
                    value: 20
                },
                videoLength: {
                    type: Number,
                    value: 1
                },
                imgOptions: {
                    type: Object,
                    value: {
                        isRect: false,
                        anti: true,
                        area: 1048576
                    }
                },
                logs: {
                    type: Object,
                    value: {}
                },
                canEdit: {
                    type: Boolean,
                    value: true
                },
                noPreview: {
                    type: Boolean,
                    value: false
                },
                noVideoPlay: {
                    type: Boolean,
                    value: false
                },
                antiOptionType: {
                    type: Number,
                    value: 0
                },
                antiOptionRouteType: {
                    type: Number,
                    value: 0
                }
            },
            methods: {
                handleAddMedia(e) {
                    var { imgLength: a, videoLength: i, draging: n, list: d } = this;
                    if (!n) {
                        this.standardLogClick(e);
                        var s = d.filter((e) => e.type === o.video).length < i;
                        var h = d.filter((e) => e.type === o.img).length < a;
                        var l = s && h && (0, t.fu)();
                        this.setData({
                            showMediaOperatePanel: true,
                            options: r.filter(
                                (e) =>
                                    (e.key === o.video && s) ||
                                    (e.key === o.img && h) ||
                                    (e.key === o.camera && l) ||
                                    (!l && ((e.key === o.cameraImg && h) || (e.key === o.cameraVideo && s)))
                            )
                        });
                    }
                },
                handleChooseMedia(a) {
                    var { value: i } = (0, t.g)(a);
                    if (o.img === i) {
                        this.handleAddImage();
                    } else {
                        if (o.video === i) {
                            this.handleAddVideo();
                        } else {
                            o.camera === i
                                ? t.w
                                      .chooseMedia({
                                          count: 1,
                                          mediaType: ['image', 'video'],
                                          maxDuration: 60,
                                          sourceType: ['camera']
                                      })
                                      .then((a) => {
                                          if ('image' === a.type) {
                                              var { imgOptions: i, antiOptionType: o, antiOptionRouteType: n } = this;
                                              (0, t.ff)(
                                                  e(
                                                      e({}, i),
                                                      {},
                                                      {
                                                          antiOptions: e(
                                                              e(
                                                                  e({}, (null == i ? void 0 : i.antiOptions) || {}),
                                                                  o
                                                                      ? {
                                                                            type: o
                                                                        }
                                                                      : {}
                                                              ),
                                                              n
                                                                  ? {
                                                                        routeType: n
                                                                    }
                                                                  : {}
                                                          ),
                                                          images: a,
                                                          needShowLoading: false,
                                                          onFileUploadStart: this.onFileUploadStart(),
                                                          onItemChange: this.onItemChange()
                                                      }
                                                  )
                                              ).catch(t.e);
                                          } else {
                                              if ('video' === a.type) {
                                                  (0, t.hF)({
                                                      videos: a.tempFiles,
                                                      onSizeChange: this.onVideoSizeChange()
                                                  }).catch(t.e);
                                              }
                                          }
                                      })
                                : o.cameraImg === i
                                ? this.handleAddImage({
                                      sourceType: ['camera']
                                  })
                                : o.cameraVideo === i &&
                                  this.handleAddVideo({
                                      sourceType: ['camera']
                                  });
                        }
                    }
                },
                onVideoSizeChange() {
                    var { list: a } = this;
                    return (t) => {
                        this.onMoveListChange([
                            ...t.map((a) =>
                                e(
                                    e({}, a),
                                    {},
                                    {
                                        type: o.video
                                    }
                                )
                            ),
                            ...a
                        ]);
                    };
                },
                onFileUploadStart() {
                    var { list: a } = this;
                    return (t) => {
                        this.onMoveListChange([
                            ...a,
                            ...t.map((a) =>
                                e(
                                    e({}, a),
                                    {},
                                    {
                                        type: o.img
                                    }
                                )
                            )
                        ]);
                    };
                },
                onItemChange() {
                    return (e) => {
                        var { list: a } = this;
                        a.forEach((a) => {
                            if (a.unique === e.unique) {
                                Object.assign(a, e);
                            }
                        });
                        this.onMoveListChange(a);
                    };
                },
                handleAddImage(e) {
                    var { sourceType: a } = void 0 === e ? {} : e;
                    var { imgLength: i, list: n } = this;
                    var r = i - n.filter((e) => e.type === o.img).length;
                    this._handleAddImage({
                        count: r,
                        sourceType: a,
                        onFileUploadStart: this.onFileUploadStart(),
                        onItemChange: this.onItemChange()
                    }).catch(t.e);
                },
                _handleAddImage(a) {
                    var { count: i, onItemChange: o, onFileUploadStart: n, sourceType: r = ['album'] } = a;
                    var { imgOptions: d, antiOptionType: s, antiOptionRouteType: h } = this;
                    return (0, t.bH)(
                        i,
                        e(
                            e({}, d),
                            {},
                            {
                                sourceType: r,
                                needShowLoading: false,
                                onItemChange: o,
                                onFileUploadStart: n,
                                antiOptions: e(
                                    e(
                                        e({}, (null == d ? void 0 : d.antiOptions) || {}),
                                        s
                                            ? {
                                                  type: s
                                              }
                                            : {}
                                    ),
                                    h
                                        ? {
                                              routeType: h
                                          }
                                        : {}
                                )
                            }
                        )
                    );
                },
                handleAddVideo(e) {
                    var { sourceType: a } = void 0 === e ? {} : e;
                    var { videoLength: i, list: n } = this;
                    var r = i - n.filter((e) => e.type === o.video).length;
                    this._handleAddVideo({
                        count: r,
                        sourceType: a,
                        onSizeChange: this.onVideoSizeChange()
                    }).catch(t.e);
                },
                _handleAddVideo: (e) => {
                    var { count: a, onSizeChange: i, sourceType: o = ['album'] } = e;
                    return (0, t.hG)({
                        count: a,
                        sourceType: o,
                        onSizeChange: i
                    });
                },
                handleMediaDelete(e) {
                    var { list: a, canEdit: i } = this;
                    if (i) {
                        var o = (0, t.g)(e, 'index');
                        var n = [...a];
                        n.splice(o, 1);
                        this.onMoveListChange(n);
                    }
                },
                onMoveListChange(e) {
                    this.$emit('onMediaChange', {
                        detail: {
                            list: e.filter((e) => e.url || (e.path && !e.finished))
                        }
                    });
                },
                handlePreviewMedia(e) {
                    var { list: a } = this;
                    var { index: i } = (0, t.g)(e);
                    this.setData({
                        showMediaPreviewer: true,
                        previewSources: a.map((e) => {
                            var { url: a, type: i, coverUrl: n } = e;
                            return {
                                url: i === o.img ? (0, t.$)(a) : a,
                                type: d[i],
                                poster: n
                            };
                        }),
                        curPreviewIndex: i
                    });
                },
                handleClosePreviewer() {
                    this.setData({
                        showMediaPreviewer: false
                    });
                },
                preFormatList(a) {
                    var { imgLength: t, videoLength: i, canEdit: r } = this;
                    return a
                        .map((a) =>
                            e(
                                e({}, a),
                                {},
                                {
                                    key: a.url,
                                    disabled: a.type === o.video || !r
                                }
                            )
                        )
                        .concat(
                            a.length < t + i && r
                                ? {
                                      type: n,
                                      key: n,
                                      disabled: true
                                  }
                                : []
                        );
                },
                outputFormatList: (e) => e.filter((e) => e.type !== n)
            }
        }
    ],
    m: {}
});
</script>
<style>
.eds {
    border-radius: 4rpx;
    box-sizing: initial;
    display: inline-block;
    height: 200rpx;
    width: 200rpx;
    z-index: 1;
}
.eds.aee {
    padding-top: 0;
}
.eds.p0 {
    z-index: 2;
}
.edn {
    background-color: #f6f7f8;
    display: inline-block;
    padding-bottom: 2rpx;
    vertical-align: top;
    z-index: 0;
}
.edn,
.edn .ax3 {
    height: 100%;
    width: 100%;
}
.edn .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9501.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 35.79% 35.79%;
}
</style>
