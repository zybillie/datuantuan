Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.m = exports.V = exports.O = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/a');
var n = require('../../c');
var i = require('./f.js');
var a = require('./aa.js');
var s = require('./gr.js');
var o = require('./gx.js');
var r = require('./gy.js');
var u = (exports.O = {
    IMAGE_CONTENT: '1',
    IMAGE_OPERATE: '2',
    VIDEO_OPERATE: '3'
});
var d = (exports.V = {
    PLAY: 1,
    REPLACE_VIDEO: 2,
    REPLACE_IMAGE: 3,
    DELETE: 4
});
var p = {
    imageContentMap: {},
    editIndex: 0,
    imageContentList: [],
    IntroMediaType: o.I,
    IntroMediaTypeName: r.I
};
var h = {
    handleFirstContentBlur(e) {
        var { value: i } = (0, n.g)(e);
        var { unique: a } = this.insertImageContent(
            {
                detail: {
                    positionIndex: 0
                }
            },
            {
                type: o.I.DESCRIBE
            }
        );
        this.setData(t({}, 'imageContentMap.' + a + '.contentList', [i]));
    },
    insertImageContent(e, t) {
        var { type: i } = t;
        var { positionIndex: a = -1 } = (0, n.g)(e);
        var s = this.getContentByType(i);
        var { imageContentList: o } = this;
        this._updateImageContentList(a, {
            list: [s],
            imageContentList: o
        });
        return s;
    },
    getContentByType: (e) => ({
        contentList: [],
        type: e,
        unique: (0, n.bO)()
    }),
    _updateImageContentList(t, n) {
        var { list: i, isUpdate: a } = n;
        var s = {};
        var o = t;
        var { imageContentMap: r, imageContentList: u } = this;
        var d = [...u];
        var p = i.map((e) => {
            var { unique: t } = e;
            s['imageContentMap.' + t] = e;
            return t;
        });
        if (-1 === t) {
            a ? d.splice(d.length - 1, 1, ...p) : (d.push(...p), (o = d.length - 1));
        } else {
            a ? d.splice(t, 1, ...p) : d.splice(t, 0, ...p);
        }
        this.setData(
            e(
                {
                    imageContentList: [...new Set(d)]
                },
                s
            )
        );
        Object.keys(r).forEach((e) => {
            if (-1 === d.indexOf(e)) {
                delete r[e];
            }
        });
        if (this.imageContentObserver) {
            this.imageContentObserver();
        }
        return o;
    },
    getImageOptions: (e) => {
        var { unique: t, scene: n, index: i = 0 } = e;
        return [
            {
                key: 1,
                title: '查看图片',
                unique: t,
                scene: n,
                index: i
            },
            {
                key: 2,
                title: '替换图片',
                unique: t,
                scene: n,
                index: i
            }
        ];
    },
    addPoster(t) {
        var { positionIndex: n = -1 } = void 0 === t ? {} : t;
        var { imageContentList: i } = this;
        this._addImage(9, {
            onSizeChange: (t) => {
                this._updateImageContentList(n, {
                    list: t.map((t) => {
                        var { url: n, unique: i } = t;
                        return e(
                            e({}, this.getContentByType(o.I.POSTER)),
                            {},
                            {
                                contentList: [n],
                                unique: i
                            }
                        );
                    }),
                    imageContentList: i
                });
            }
        });
    },
    _addImage: function (t, i) {
        if (void 0 === i) {
            i = {};
        }
        return (0, n.bH)(
            t,
            e(
                {
                    isRect: false,
                    anti: true,
                    antiOptions: {
                        routeType: n.R.BASE_PICTURE_RISK,
                        pictureTypeCode: s.A.HELP_SELL_INTRODUCE
                    }
                },
                i
            )
        );
    },
    addThumbnails: (0, n._)(function (e) {
        var that = this;
        return (0, n.f)(
            (0, n.as)({
                count: 9,
                sizeType: ['original', 'compressed'],
                sourceType: ['album', 'camera']
            }).catch(n.e),
            function (n) {
                if (n) {
                    var { unique: i } = that.insertImageContent(e, {
                        type: o.I.THUMBNAIL
                    });
                    that._insertThumbnail({
                        data: n,
                        unique: i
                    });
                }
            }
        );
    }),
    _insertThumbnail(i) {
        var { data: a, unique: o, preList: r = [] } = i;
        (0, n.ff)({
            images: a,
            anti: true,
            antiOptions: {
                routeType: n.R.BASE_PICTURE_RISK,
                pictureTypeCode: s.A.HELP_SELL_INTRODUCE
            },
            onSizeChange: (n) => {
                n = n.map((t) =>
                    e(
                        e({}, t),
                        {},
                        {
                            showChangeHint: false
                        }
                    )
                );
                this.setData(t({}, 'imageContentMap.' + o + '.contentList', [...r, ...n]));
            }
        });
    },
    handlePosterClick(e) {
        var { unique: t } = (0, n.g)(e);
        var i = this.getImageOptions({
            unique: t,
            scene: o.I.POSTER
        });
        this.handleShowOperatePanel({
            options: i,
            type: u.IMAGE_OPERATE
        });
    },
    addThumbnailByItem: (0, n._)(function (e) {
        var that = this;
        var { unique: i } = (0, n.g)(e);
        var { imageContentMap: a } = that;
        var s = (0, n.k)(a, i + '.contentList');
        return (0, n.f)(
            (0, n.as)({
                count: 100 - s.length,
                sizeType: ['original', 'compressed'],
                sourceType: ['album', 'camera']
            }).catch(n.e),
            function (e) {
                if (e) {
                    that._insertThumbnail({
                        data: e,
                        unique: i,
                        preList: s
                    });
                }
            }
        );
    }),
    handleThumbnailClick(e) {
        var { unique: t, index: i } = (0, n.g)(e);
        var a = this.getImageOptions({
            unique: t,
            scene: o.I.THUMBNAIL,
            index: i
        });
        this.handleShowOperatePanel({
            options: a,
            type: u.IMAGE_OPERATE
        });
    },
    onAddDescClick(t) {
        var { positionIndex: n = -1 } = t;
        var i = [
            e(
                e({}, this.getContentByType(o.I.DESCRIBE)),
                {},
                {
                    contentList: [''],
                    type: o.I.DESCRIBE
                }
            )
        ];
        var { imageContentList: a } = this;
        this._updateImageContentList(n, {
            list: i,
            imageContentList: a
        });
    },
    handleOperateChange(i) {
        var { value: a, type: s, option: r } = (0, n.g)(i);
        var { editIndex: p, imageContentMap: h, imageContentList: I } = this;
        var m = p + 1;
        if (s === u.IMAGE_CONTENT)
            a === o.I.POSTER
                ? this.addPoster({
                      positionIndex: m
                  })
                : a === o.I.THUMBNAIL
                ? this.addThumbnails({
                      detail: {
                          positionIndex: m
                      }
                  })
                : a === o.I.DESCRIBE
                ? this.insertImageContent(
                      {
                          detail: {
                              positionIndex: m
                          }
                      },
                      {
                          type: o.I.DESCRIBE
                      }
                  )
                : a === o.I.VIDEO &&
                  this.addVideo({
                      positionIndex: m
                  });
        else if (s === u.IMAGE_OPERATE) {
            if (1 === a) {
                var { unique: g, scene: l, index: c } = r;
                if (l === o.I.POSTER) {
                    var C = h[g].contentList[0];
                    uni.previewImage({
                        current: C,
                        urls: [C]
                    });
                } else if (l === o.I.THUMBNAIL) {
                    var E = h[g].contentList.map((e) => e.url);
                    uni.previewImage({
                        current: E[c],
                        urls: E
                    });
                }
            } else if (2 === a) {
                var { unique: L, scene: T, index: f } = r;
                T === o.I.POSTER
                    ? this._addImage(1, {
                          onSizeChange: (e) => {
                              var [{ url: n }] = e;
                              this.setData(t({}, 'imageContentMap.' + L + '.contentList', [n]));
                          }
                      })
                    : T === o.I.THUMBNAIL &&
                      this._addImage(1, {
                          onSizeChange: (n) => {
                              n = n.map((t) =>
                                  e(
                                      e({}, t),
                                      {},
                                      {
                                          showChangeHint: false
                                      }
                                  )
                              );
                              this.setData(t({}, 'imageContentMap.' + L + '.contentList[' + f + ']', n[0]));
                          }
                      });
            }
        } else if (s === u.VIDEO_OPERATE) {
            var { content: v, unique: _ } = r;
            var y = this.getIndexByUnique(_);
            a === d.PLAY
                ? this.setData({
                      currentPlayingUrl: v
                  })
                : a === d.REPLACE_IMAGE
                ? this._addImage(1, {
                      onSizeChange: (t) => {
                          this._updateImageContentList(y, {
                              list: t.map((t) => {
                                  var { url: n } = t;
                                  return e(
                                      e({}, this.getContentByType(o.I.POSTER)),
                                      {},
                                      {
                                          contentList: [n],
                                          unique: _
                                      }
                                  );
                              }),
                              imageContentList: I,
                              isUpdate: true
                          });
                      }
                  })
                : a === d.REPLACE_VIDEO
                ? this.addVideo({
                      positionIndex: y,
                      isUpdate: true
                  })
                : a === d.DELETE &&
                  this.positionDelete({
                      detail: {
                          index: y,
                          path: 'imageContentList'
                      }
                  });
        }
    },
    addVideo: (0, n._)(function (t) {
        var { positionIndex: i = -1, isUpdate: a = false } = void 0 === t ? {} : t;
        var that = this;
        var { imageContentList: r, imageContentMap: u } = that;
        var d = r.filter((e) => u[e].type === o.I.VIDEO).length;
        return (function () {
            if (!(d >= 15)) {
                return (0, n.f)(
                    that.$showModal({
                        content: '上传视频可能需要较长的时间，建议手机连接WIFI环境以免流量损耗（视频大小请控制在20MB以内）',
                        showCancel: false
                    }),
                    function () {
                        return (0, n.f)((0, n.eZ)().catch(n.e), function (t) {
                            return (function () {
                                if (t) {
                                    return (function () {
                                        if (t.tempFilePath) {
                                            that.$showLoading({
                                                title: '上传中'
                                            });
                                            return (0, n.f)((0, n.e_)(t.tempFilePath).catch(n.e), function (u) {
                                                var { url: d, md5: p } = u || {};
                                                if (d) {
                                                    that.sendVideoRisk({
                                                        url: d,
                                                        md5: p
                                                    });
                                                    var h = '';
                                                    return (0, n.d)(
                                                        function () {
                                                            if (t.thumbTempFilePath) {
                                                                return (0, n.f)(
                                                                    (0, n.at)({
                                                                        filePath: t.thumbTempFilePath
                                                                    }).catch(n.e),
                                                                    function (e) {
                                                                        var { originUrl: t } = e || {};
                                                                        h = t || h;
                                                                    }
                                                                );
                                                            }
                                                        },
                                                        function () {
                                                            that._updateImageContentList(i, {
                                                                list: [
                                                                    e(
                                                                        e({}, that.getContentByType(o.I.VIDEO)),
                                                                        {},
                                                                        {
                                                                            tmpFilePath: t.tempFilePath,
                                                                            content: d,
                                                                            videoMD5: p,
                                                                            cover: h || n.X
                                                                        }
                                                                    )
                                                                ],
                                                                imageContentList: r,
                                                                isUpdate: a
                                                            });
                                                            that.$hideLoading();
                                                        }
                                                    );
                                                }
                                                that.$showToast({
                                                    title: '视频上传失败，请重试'
                                                });
                                            });
                                        }
                                    })();
                                }
                            })();
                        });
                    }
                );
            }
            that.$showToast({
                title: '最多支持上传15个视频',
                icon: 'none'
            });
        })();
    }),
    sendVideoRisk: (0, n._)(function (t) {
        var { url: i, md5: a } = t;
        return (0, n.a8)(
            this.$baseRequest(
                e(
                    e({}, n.e$),
                    {},
                    {
                        data: {
                            video_url: i,
                            md5: a,
                            video_type: 1
                        }
                    }
                )
            ).catch(n.e)
        );
    }),
    getIndexByUnique(e) {
        var { imageContentList: t } = this;
        return t.indexOf(e);
    }
};
exports.m = e(
    {
        mixins: [i.a, a.m],
        data: e({}, p)
    },
    h
);
