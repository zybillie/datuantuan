<template>
    <view>
        <r style="display: contents">
            <el usePlace title="编辑作品"></el>
            <v class="bkd">
                <v class="b3-">
                    <v class="bvx">
                        <textarea
                            @focus="handleInputFocus"
                            @input="handleUserInput"
                            class="a1x"
                            maxlength="40"
                            placeholder="添加作品描述"
                            placeholderClass="b4a"
                            :value="contentDesc"
                        ></textarea>
                    </v>
                    <v class="b4b">
                        <g externalClass="a2v" mode="aspectFill" :src="videoCover"></g>
                        <v @tap.native="uploadVideo" class="b4c">更换视频</v>
                    </v>
                </v>
                <v class="b4d">
                    <v @tap.native="selectLocation" class="b4e">
                        <v class="b4f">
                            <v class="aoi"></v>
                            <v class="b4g">你在哪里</v>
                        </v>
                        <v class="ev"></v>
                    </v>
                    <v class="b4h">
                        <v class="b4i" v-if="poiList.length">
                            <v
                                @tap.native="changePoiInfo($event, { idx: index })"
                                :class="'aoh ' + (selectPoiInfo.lat === item.lat && selectPoiInfo.lng === item.lng ? 'lz' : '')"
                                :data-idx="index"
                                v-for="(item, index) in poiList"
                                :key="index"
                            >
                                {{ item.poiName }}
                            </v>
                        </v>
                    </v>
                </v>
                <v class="b4j">
                    <v class="b4e">
                        <g externalClass="iq" src="https://promotion.pddpic.com/promo/ktt/wx/ee48.png.slim.png"></g>
                        <v class="ip">关联团购</v>
                    </v>
                    <v class="abi">浏览视频团购，有助于提高团购下单转化哦</v>
                    <v @tap.native="go2ChooseActivity" class="b4k" v-if="!activityNoList.length">
                        <g externalClass="ax3" src="https://promotion.pddpic.com/promo/ktt/wx/ef41.png.slim.png"></g>
                        <v class="b4l">点击添加团购</v>
                    </v>
                    <v class="bee" v-else>
                        <v class="hzh">
                            <g externalClass="s7" mode="aspectFill" :src="selectActivityInfo.activityCover"></g>
                        </v>
                        <v class="bd3">
                            <v class="ek">{{ selectActivityInfo.title }}</v>
                            <v class="b4m">
                                <v class="fm">
                                    <text class="azy">￥</text>
                                    {{ selectActivityInfo.fmtPrice }}
                                </v>
                                <v @tap.native="go2ChooseActivity" class="b4n">更换团购</v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="ha">
                    <v :class="'b4o ' + (tools.checkShowPreview(contentDesc, videoUrl) ? '' : 'b4p')">
                        <v @tap.native="handlePreview" class="btn axd" v-if="tools.checkShowPreview(contentDesc, videoUrl)">预览</v>
                        <v @tap.native="handleSubmit" class="btn lf">发布</v>
                    </v>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../$/a5');
var o = require('../../c');
(0, i.p)({
    pageProperties: o.X,
    data: {
        activityNoList: [],
        defaultCover: e.ar[0],
        poiList: [],
        selectPoiInfo: null,
        contentDesc: '',
        showChangePanel: false,
        videoUrl: '',
        videoCover: e.X,
        showPreviewBtn: false,
        contentNo: '',
        relatedActivityNo: '',
        selectActivityInfo: {},
        width: 0,
        height: 0
    },
    onLoad() {
        this.listenerEvent();
    },
    listenerEvent() {
        this.$eventChannel.once('videoEditorInfo', (t) => {
            var { videoUrl: e, videoCover: i, contentNo: o, contentDesc: n, relatedActivityNo: a, poiInfo: r, width: s, height: c } = t || {};
            var l = {
                videoCover: i,
                videoUrl: e,
                contentDesc: n,
                contentNo: o,
                width: s,
                height: c
            };
            if (r) {
                l.selectPoiInfo = r;
                l.poiList = [r];
                this.queryPoiList({
                    lat: r.lat,
                    lng: r.lng
                });
            } else {
                this.tryGetLocation();
            }
            if (a) {
                l.activityNoList = [a];
                l.relatedActivityNo = a;
                this.querySingleActivityInfo(a);
            }
            this.setData(l);
        });
    },
    handleInputFocus() {
        this.$click({
            page_el_sn: 7555887
        });
    },
    handleUserInput(t) {
        var { value: i } = (0, e.g)(t);
        if ((null == i ? void 0 : i.length) >= 40) {
            this.$showToast({
                title: '作品描述最多可输入40个字'
            });
        }
        this.setData({
            contentDesc: i
        });
    },
    queryPoiList: (0, e._)(function (t) {
        var { lng: i, lat: o } = t;
        var that = this;
        return (0, e.G)(
            (0, e.o)(function () {
                return (0, e.f)(
                    (0, e.eV)({
                        lat: o,
                        lng: i,
                        coord_type: 1
                    }),
                    function (t) {
                        return (0, e.D)(function () {
                            if (t) {
                                return (0, e.f)(
                                    that.$baseRequest({
                                        url: '/api/ktt_gateway/activity/site/query_poi_list',
                                        $e: true,
                                        $c: true,
                                        useGlobalProxy: true,
                                        data: {
                                            size: 5,
                                            scene: 'ktt_short_video',
                                            location_id: t
                                        }
                                    }),
                                    function (t) {
                                        if (t.result) {
                                            var { poiInfoVolist: e } = t.result;
                                            var i = (e || []).map(
                                                (t) => {
                                                    var { lat: e, lng: i, title: o } = t;
                                                    return {
                                                        lat: e,
                                                        lng: i,
                                                        poiName: o
                                                    };
                                                },
                                                {
                                                    poiNameList: [],
                                                    list: []
                                                }
                                            );
                                            var { list: o } = that.poiList.concat(i).reduce(
                                                (t, e) => {
                                                    var { poiName: i } = e;
                                                    t.poiNameList.includes(i) || (t.poiNameList.push(i), t.list.push(e));
                                                    return t;
                                                },
                                                {
                                                    poiNameList: [],
                                                    list: []
                                                }
                                            );
                                            that.setData({
                                                poiList: o
                                            });
                                        }
                                    }
                                );
                            }
                        });
                    }
                );
            }, e.q)
        );
    }),
    go2ChooseActivity() {
        var { activityNoList: t, contentNo: i } = this;
        this.$click({
            page_el_sn: 7555884
        });
        i
            ? this.$showToast({
                  title: '关联团购不可更换'
              })
            : (this.$eventChannel.cancel(254),
              this.$eventChannel.cancel(255),
              this.$eventChannel.emitPromise(254, {
                  activityNoList: t
              }),
              this.$eventChannel.once(255, (t) => {
                  var i;
                  var { selectList: o, activityInfo: n } = t;
                  if (o.length) {
                      var { goodsInfo: a, displayImageList: r = [], title: s, activityNo: c } = n[o[0]];
                      this.setData({
                          activityNoList: o,
                          selectActivityInfo: {
                              fmtPrice: null == a ? void 0 : a.fmtPrice,
                              activityNo: c,
                              activityCover: (null === (i = r[0]) || void 0 === i ? void 0 : i.picUrl) || e.ar,
                              title: s
                          }
                      });
                  } else {
                      this.setData({
                          activityNoList: [],
                          selectActivityInfo: {}
                      });
                  }
              }),
              (0, e.O)({
                  url: e.L.chooseGroupGoods,
                  params: {
                      max_select_cnt: 1
                  }
              }));
    },
    selectLocation: (0, e._)(function () {
        var that = this;
        var { selectPoiInfo: i } = that;
        var { lat: o, lng: n } = i || {};
        that.$click({
            page_el_sn: 7555886
        });
        var a = {};
        if (o && n) {
            a.latitude = +o;
            a.longitude = +n;
        }
        return (0, e.f)(e.w.chooseLocation(a).catch(e.e), function (e) {
            var { latitude: i, longitude: o, name: n, address: a } = e || {};
            if (i && o) {
                var r = {
                    lat: '' + i,
                    lng: '' + o,
                    poiName: n || a,
                    id: 1
                };
                that.setData({
                    poiList: [r],
                    selectPoiInfo: r
                });
                that.queryPoiList({
                    lat: i,
                    lng: o
                });
            }
        });
    }),
    togglePanel() {
        this.setData({
            showChangePanel: !this.showChangePanel
        });
    },
    uploadVideo: (0, e._)(function () {
        var that = this;
        var { contentNo: i } = that;
        that.$click({
            page_el_sn: 7555888
        });
        if (!i) {
            return (0, e.f)(
                (0, e.eZ)({
                    customizeDuration: 10,
                    size: 131072000
                }).catch(() => ({})),
                function (i) {
                    if (!(i.duration > 180)) {
                        return (function () {
                            if (i.tempFilePath) {
                                return (0, e.f)(
                                    (0, o.u)({
                                        path: i.tempFilePath,
                                        thumbPath: i.thumbTempFilePath
                                    }),
                                    function (e) {
                                        var { url: o, cover: n } = e;
                                        if (o) {
                                            that.setData({
                                                videoCover: n || '',
                                                videoUrl: o,
                                                width: i.width,
                                                height: i.height
                                            });
                                        }
                                    }
                                );
                            }
                        })();
                    }
                    (0, e.h)({
                        title: '请上传3分钟之内的视频'
                    });
                }
            );
        }
        that.$showToast({
            title: '视频内容不可更换'
        });
    }),
    handlePreview() {
        var { selectActivityInfo: i, videoCover: o, width: n, height: a } = this;
        this.$click({
            page_el_sn: 7555883
        });
        this.$eventChannel.cancel(328);
        this.$eventChannel.emitPromise(
            328,
            t(
                t({}, this.genSubmitParams()),
                {},
                {
                    videoCover: o,
                    type: 'preview',
                    activityInfo: i,
                    width: n,
                    height: a
                }
            )
        );
        (0, e.O)({
            url: e.L.videoSwiper,
            params: {
                preview_video: 1
            }
        });
    },
    handleSubmit: (0, e._)(function () {
        var that = this;
        var { contentDesc: o, videoUrl: n, contentNo: a, selectActivityInfo: r, videoCover: s } = that;
        var c = '';
        that.$click({
            page_el_sn: 7555882
        });
        n ? o || (c = '请填写作品描述') : (c = '请上传作品');
        if (!c) {
            return (0, e.G)(
                (0, e.o)(
                    function () {
                        var o = a ? '/api/ktt_group/creation_content/modify_creation_content' : '/api/ktt_group/creation_content/create_creation_content';
                        return (0, e.f)(
                            that.$baseRequest({
                                url: o,
                                convertToCamel: true,
                                convertRequestToSnake: true,
                                data: that.genSubmitParams(),
                                useGlobalProxy: true
                            }),
                            function (o) {
                                return (0, e.D)(function () {
                                    if (null == o ? void 0 : o.result) {
                                        return (0, e.f)(
                                            (0, e.aj)({
                                                title: a ? '修改成功' : '创建成功'
                                            }),
                                            function () {
                                                that.$eventChannel.emit(
                                                    329,
                                                    t(
                                                        t({}, that.genSubmitParams()),
                                                        {},
                                                        {
                                                            type: 'edit',
                                                            videoCover: s,
                                                            activityInfo: r
                                                        }
                                                    )
                                                );
                                                (0, e.dy)();
                                            }
                                        );
                                    }
                                });
                            }
                        );
                    },
                    function (t) {
                        that.$showToast({
                            title: t.errorMsg || '请稍后重试'
                        });
                    }
                )
            );
        }
        that.$showToast({
            title: c
        });
    }),
    tryGetLocation: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, e.bT)('scope.userLocation')
                .then(() => true)
                .catch(
                    (e) => (
                        that.$errorV2({
                            error: e,
                            allowLogged: true,
                            name: 'get_userLocation_fail',
                            errorCode: 17729001
                        }),
                        false
                    )
                ),
            function (i) {
                var o;
                return (0, e.d)(
                    function () {
                        if (i) {
                            return (0, e.f)(e.w.getLocation({}).catch(e.e), function (t) {
                                o = t;
                            });
                        }
                    },
                    function () {
                        if (o && o.latitude && o.longitude) {
                            that.queryPoiList({
                                lat: o.latitude,
                                lng: o.longitude
                            });
                        }
                    }
                );
            }
        );
    }),
    genSubmitParams() {
        var { contentDesc: t, videoUrl: e, selectPoiInfo: i, activityNoList: o, contentNo: n } = this;
        return {
            videoUrl: e,
            contentNo: n,
            contentDesc: t,
            poiInfo: i,
            relatedActivityNo: o[0]
        };
    },
    changePoiInfo(t) {
        var { idx: i } = (0, e.g)(t);
        var { poiList: o, selectPoiInfo: n } = this;
        var a = o[i];
        if (a.poiName === (null == n ? void 0 : n.poiName)) {
            a = null;
        }
        this.$click({
            page_el_sn: 7555885
        });
        this.setData({
            selectPoiInfo: a
        });
    },
    querySingleActivityInfo(t) {
        this.$baseRequest({
            url: '/api/ktt_group/activity_feeds/query_single_feed',
            $c: true,
            $s: true,
            useGlobalProxy: true,
            data: {
                activityNo: t
            }
        })
            .then((i) => {
                var o;
                if (null == i ? void 0 : i.result) {
                    var { activityFeed: n } = i.result;
                    var { activityTitle: a, goodsMinPrice: r, goodsMaxPrice: s, goodsPicList: c } = n;
                    this.setData({
                        selectActivityInfo: {
                            activityNo: t,
                            fmtPrice: r === s ? e.N.price(r, 100) : e.N.price(r, 100) + '-' + e.N.price(s, 100),
                            activityCover: (c && (null === (o = c[0]) || void 0 === o ? void 0 : o.picUrl)) || e.ar,
                            title: a
                        }
                    });
                }
            })
            .catch((t) => {
                console.log('err', t);
            });
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.bkd .b3- {
    align-items: center;
    display: flex;
    padding: 40rpx 32rpx 45rpx;
    position: relative;
}
.bkd .b3-::after {
    background-color: rgba(0, 0, 0, 0.06);
    bottom: 0;
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 32rpx;
}
.bkd .b3- .bvx {
    width: 422rpx;
}
.bkd .b3- .a1x {
    width: 100%;
    word-break: break-all;
}
.bkd .b3- .b4a {
    color: #9c9c9c;
    font-size: 30rpx;
}
.bkd .b3- .b4b {
    border-radius: 8rpx;
    height: 320rpx;
    margin-left: 32rpx;
    overflow: hidden;
    position: relative;
    width: 232rpx;
}
.bkd .b3- .b4b .a2v {
    height: 100%;
    width: 100%;
}
.bkd .b3- .b4b::after {
    background-color: rgba(0, 0, 0, 0.1);
    bottom: 0;
    content: '';
    left: 0;
    pointer-events: none;
    position: absolute;
    right: 0;
    top: 0;
}
.bkd .b3- .b4b .b4c {
    align-items: center;
    background: rgba(0, 0, 0, 0.7);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 30rpx;
    height: 58rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    width: 100%;
}
.bkd .b4d .b4e {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 28rpx 32rpx 0;
}
.bkd .b4d .b4e .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e8c.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 18rpx;
}
.bkd .b4d .b4f {
    align-items: center;
    display: flex;
}
.bkd .b4d .b4f .aoi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/90b1.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.bkd .b4d .b4f .b4g {
    color: #151516;
    font-size: 30rpx;
    margin-left: 4rpx;
}
.bkd .b4d .b4h {
    overflow-x: scroll;
}
.bkd .b4d .b4h .b4i {
    padding: 16rpx 32rpx 0;
    width: -webkit-max-content;
    width: max-content;
}
.bkd .b4d .b4h .aoh {
    align-items: center;
    border: 1px solid #bfbfbf;
    border-radius: 30rpx;
    color: #9c9c9c;
    display: inline-flex;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 30rpx;
    margin-right: 6rpx;
    padding: 8rpx 16rpx;
}
.bkd .b4d .b4h .aoh.lz {
    border-color: #07c160;
    color: #07c160;
}
.bkd .b4j {
    padding: 40rpx 32rpx 0;
}
.bkd .b4j .b4e {
    align-items: center;
    display: flex;
}
.bkd .b4j .b4e .iq {
    height: 28rpx;
    width: 32rpx;
}
.bkd .b4j .b4e .ip {
    color: #151516;
    font-size: 30rpx;
    margin-left: 8rpx;
}
.bkd .b4j .abi {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 30rpx;
    margin-top: 16rpx;
}
.bkd .b4j .b4k {
    align-items: center;
    background: #f0f0f0;
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    height: 160rpx;
    justify-content: center;
    margin-top: 24rpx;
}
.bkd .b4j .b4k .ax3 {
    height: 68rpx;
    width: 68rpx;
}
.bkd .b4j .b4k .b4l {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 30rpx;
}
.bkd .bee {
    align-items: center;
    background: #f0f0f0;
    border-radius: 8rpx;
    display: flex;
    margin-top: 24rpx;
}
.bkd .bee .s7 {
    border-radius: 8rpx;
    display: block;
    height: 160rpx;
    width: 160rpx;
}
.bkd .bee .bd3 {
    flex-grow: 1;
    height: 160rpx;
    padding: 16rpx;
}
.bkd .bee .bd3 .ek {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    color: #58595b;
    display: -webkit-box;
    font-size: 24rpx;
    height: 64rpx;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.bkd .bee .bd3 .b4m {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 22rpx;
}
.bkd .bee .bd3 .b4m .fm {
    color: #ff6722;
    font-size: 36rpx;
    font-weight: 700;
}
.bkd .bee .bd3 .b4m .fm .azy {
    font-size: 26rpx;
}
.bkd .bee .bd3 .b4m .b4n {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 42rpx;
    justify-content: center;
    width: 128rpx;
}
.bkd .ha {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
}
.bkd .ha .b4o {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.bkd .ha .b4o.b4p {
    border-top: none;
    padding: 0;
}
.bkd .ha .b4o.b4p .lf {
    border-radius: 0;
    flex-grow: 1;
    height: 108rpx;
}
.bkd .ha .btn {
    width: 340rpx;
}
.bkd .ha .axd {
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: #07c160;
}
.bkd .ha .axd,
.bkd .ha .lf {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.bkd .ha .lf {
    background: #07c160;
    color: #fff;
}
</style>
