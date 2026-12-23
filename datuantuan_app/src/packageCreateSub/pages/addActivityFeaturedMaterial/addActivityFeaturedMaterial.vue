<template>
    <view>
        <r style="display: contents">
            <el usePlace title="添加素材"></el>
            <v class="bk6">
                <v class="gr">
                    <v>素材仅【团长本人】【团长的帮卖团长】可见，团员不可见</v>
                </v>
                <v class="jr">
                    <v @tap.native="handleAddByAlbum($event, { log: '7121966' })" class="btn" data-log="7121966">从素材库添加</v>
                    <v @tap.native="handleAddMaterial($event, { log: '7121967' })" class="btn" data-log="7121967">从本地添加</v>
                </v>
                <v class="efk">
                    从本团添加
                    <v @tap.native="handleUserGuideClick" class="efl"></v>
                </v>
                <v class="efq gk" v-if="describes.length">
                    <v class="t">
                        <v class="xz">
                            <text class="efn efm">选择文案</text>
                        </v>
                    </v>
                    <v :class="'describe-list ' + (isExpend ? '' : 'ccw') + ' ' + (showExpend ? 'efr' : '')">
                        <v
                            @tap.native="handleDescribeChoose($event, { index, log: '5896524' })"
                            class="efs"
                            :data-index="index"
                            data-log="5896524"
                            v-for="(item, index) in describes"
                            :key="index"
                        >
                            <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>

                            <v class="cto cgx" v-if="item.choose">{{ item.choose }}</v>

                            <v class="cto" v-else></v>
                        </v>
                    </v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'isExpend' })" :class="'c5z ' + (isExpend ? 'efp' : 'ccw')" data-path="isExpend" v-if="showExpend">
                        {{ isExpend ? '收起' : '展开' }}
                    </v>
                </v>
                <v class="eft gk" v-if="medias.length">
                    <v class="t">
                        <v class="xz">
                            <text class="efn efm">选择图片</text>
                            <text class="efo">(图片最多20张，视频最多1个)</text>
                        </v>
                    </v>
                    <v class="acj">
                        <v @tap.native="handlePreview($event, { index })" class="d-" :data-index="index" v-for="(item, index) in medias" :key="index">
                            <g
                                lazyLoad
                                :errorSrc="DEFAULT_GOODS_IMGS"
                                externalStyle="width:100%;height:100%;"
                                mode="aspectFit"
                                resizeWidth="246"
                                :src="item.poster || item.url"
                            ></g>

                            <v class="aod" v-if="item.isVideo"></v>

                            <v class="vl" v-if="item.choose"></v>

                            <v class="efj" v-else-if="item.disable"></v>

                            <v @tap.native.stop.prevent="handleChoose($event, { index, log: '5896493' })" class="efi" :data-index="index" data-log="5896493">
                                <v class="cto cgx" v-if="item.choose">{{ item.choose }}</v>
                                <v class="cto" v-else></v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <m8
                enableWXPreview
                @close="setDataBooleanChange($event, { path: 'showMediaPreviewer' })"
                :current="previewIndex"
                data-path="showMediaPreviewer"
                :sources="previewMedias"
                v-if="showMediaPreviewer"
            ></m8>
            <c @close="handleCloseSuccessPopup" closeType="inner" v-if="showSuccessPopup">
                <v class="efv">
                    <e useNew log="5896547">
                        <v class="t">素材添加成功</v>
                        <v class="a_-">添加成功后同步生成快团团App动态</v>
                        <v @tap.native="handleCloseSuccessPopup($event, { log: '5896550' })" class="bm1 uo" data-log="5896550">继续生成素材</v>
                        <v @tap.native="handleComplish($event, { log: '5896552' })" class="bm1 a76" data-log="5896552">完成</v>
                    </e>
                </v>
            </c>
            <c @close="handleCloseUserGuidePopup" closeType="inner" v-if="showGuidePopup">
                <v class="efw">
                    <e useNew log="5896547">
                        <v class="t">生成素材</v>
                        <v class="a_-">添加后将生成团购素材和快团团App动态</v>
                        <v @tap.native="handleMaterialUseClick($event, { log: '5896550' })" class="efx" data-log="5896550">
                            <v class="left">
                                <v class="an_">1</v>
                                <v class="dd">素材的作用</v>
                            </v>
                            <v class="ev"></v>
                        </v>
                        <v @tap.native="handleHowToGenAlbumStuff($event, { log: '5896552' })" class="efx awo" data-log="5896552">
                            <v class="left">
                                <v class="an_">2</v>
                                <v class="dd">为何生成快团团App动态？</v>
                            </v>
                            <v class="ev"></v>
                        </v>
                    </e>
                </v>
            </c>
            <hw
                @cancel="handleConfirm"
                @confirm="handleCancel"
                :cancelClass="!describeCount && !imgCount && !videoCount ? 'efu' : ''"
                cancelText="编辑后添加"
                :confirmClass="!imgCount && !videoCount ? 'efu' : ''"
                okText="直接添加"
                type="cancel-confirm"
                v-if="describes.length || medias.length"
            ></hw>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var i = require('../../../@babel/runtime/y');
var s = require('../../../c');
var a = require('../../$/e3');
var o = require('../../$/a5');
var n = require('../../c');
var r = require('../../$/gk');
var c = ['momentsId'];
var d = ['momentsId'];
(0, o.p)({
    mixins: [s.hh, s.gl, n.c],
    pageProperties: n.A,
    data: {
        activityNo: null,
        chooseListLength: 0,
        isFilterChoose: false,
        describes: [],
        medias: [],
        DEFAULT_GOODS_IMGS: s.ar,
        videoCount: 0,
        describeCount: 0,
        imgCount: 0,
        showExpend: false,
        showSuccessPopup: false,
        showGuidePopup: false
    },
    listControl: null,
    onLoad() {
        var { collection_activity_no: e } = this.$query;
        this.setData({
            activityNo: e
        });
        this.$showLoading();
        this.$baseRequest({
            url: '/api/ktt_group/activity_query/image_text',
            $c: true,
            data: {
                activity_no: e
            }
        })
            .then((e) => {
                var { result: t } = e || {};
                if (t) {
                    var { imageTextVos: i, title: o } = t;
                    var {
                        describes: n,
                        videos: r,
                        images: c
                    } = i.reduce(
                        (e, t) => {
                            var { describes: i, videos: s, images: o } = e;
                            if (a.M.POSTER === t.type) {
                                o.push({
                                    url: t.content
                                });
                            } else {
                                a.M.THUMBNAIL === t.type
                                    ? (o = o.concat(
                                          ((null == t ? void 0 : t.contentList) || []).map((e) => ({
                                              url: e
                                          }))
                                      ))
                                    : a.M.DESCRIBE === t.type
                                    ? i.push({
                                          content: t.content
                                      })
                                    : a.M.VIDEO === t.type &&
                                      s.push({
                                          poster: t.cover,
                                          url: t.content,
                                          isVideo: true,
                                          type: 'video'
                                      });
                            }
                            return {
                                describes: i,
                                images: o,
                                videos: s
                            };
                        },
                        {
                            describes: [
                                {
                                    content: o
                                }
                            ],
                            images: [],
                            videos: []
                        }
                    );
                    this.setData(
                        {
                            loading: false,
                            describes: n,
                            medias: [...r, ...c]
                        },
                        () => {
                            var e = uni.createSelectorQuery().in(this);
                            if (e) {
                                e.select('.describe-list').boundingClientRect();
                                e.exec((e) => {
                                    var t = (0, s.k)(e || {}, '0.height');
                                    if (t && t > (0, s.I)(508) - 10) {
                                        this.setData({
                                            showExpend: true
                                        });
                                    }
                                });
                            }
                        }
                    );
                }
            })
            .catch(s.e);
        this.$hideLoading();
    },
    staticData: {
        describeChooseList: []
    },
    handleAddByAlbum() {
        this.$currentPage.$eventChannel.emitPromise(40, {
            isLibraryStyle: true
        });
        var { init_with_none_material: e } = this.$query;
        (0, s.O)({
            url: s.L.xcTimelineMaterial,
            params: {
                collection_activity_no: this.activityNo,
                init_with_none_material: e || ''
            }
        });
    },
    handleAddMaterial(e) {
        this.standardLogClick(e);
        this.$eventChannel.cancel(43);
        this.$eventChannel.cancel(42);
        this.$eventChannel.onceOnShow(42, (e) => {
            var { momentsId: t } = e;
            var s = i(e, c);
            this.momentsId = t;
            this.handleCreateMomentSuccess(s);
        });
        var { init_with_none_material: t } = this.$query;
        (0, s.O)({
            url: s.L.xcAddMaterial,
            params: {
                collection_activity_no: this.activityNo,
                init_with_none_material: t || ''
            }
        });
    },
    handlePreview(e) {
        var { index: t } = (0, s.g)(e);
        this.setData({
            showMediaPreviewer: true,
            previewIndex: 0,
            previewMedias: [this.medias[t]]
        });
    },
    handleChoose(e) {
        this.standardLogClick(e);
        var { index: i } = (0, s.g)(e);
        var { medias: a, videoCount: o, imgCount: n } = this;
        var { choose: r, disable: c, isVideo: d } = a[i];
        var h = {};
        c
            ? d
                ? this.$showToast({
                      title: '最多选择1个视频'
                  })
                : this.$showToast({
                      title: '最多选择20张图片'
                  })
            : (r
                  ? (d
                        ? (Object.assign(h, {
                              videoCount: o - 1
                          }),
                          a.reduce(
                              (e, t, i) => (
                                  (null == t ? void 0 : t.isVideo)
                                      ? ((e['medias[' + i + '].choose'] = false), (e['medias[' + i + '].disable'] = false))
                                      : t.choose > r && (e['medias[' + i + '].choose'] = t.choose - 1),
                                  e
                              ),
                              h
                          ))
                        : (Object.assign(h, {
                              imgCount: n - 1
                          }),
                          a.reduce(
                              (e, t, i) => (t.choose > r && (e['medias[' + i + '].choose'] = t.choose - 1), 20 !== n || t.isVideo || (e['medias[' + i + '].disable'] = false), e),
                              h
                          )),
                    Object.assign(h, t({}, 'medias[' + i + '].choose', false)))
                  : (d
                        ? (Object.assign(h, {
                              videoCount: o + 1
                          }),
                          a.reduce((e, t, i) => (t.isVideo && (e['medias[' + i + '].disable'] = true), e), h))
                        : (Object.assign(h, {
                              imgCount: n + 1
                          }),
                          19 === n && a.reduce((e, t, i) => (t.isVideo || t.choose || (e['medias[' + i + '].disable'] = true), e), h)),
                    Object.assign(h, t(t({}, 'medias[' + i + '].choose', o + n + 1), 'medias[' + i + '].disable', false))),
              this.setData(h));
    },
    handleDescribeChoose(e) {
        this.standardLogClick(e);
        var { index: i } = (0, s.g)(e);
        var { describes: a, describeCount: o } = this;
        var { describeChooseList: n } = this.staticData;
        var { choose: r } = a[i];
        if (r) {
            this.setData(
                a.reduce(
                    (e, t, i) => (t.choose > r && (e['describes[' + i + '].choose'] = t.choose - 1), e),
                    t(t({}, 'describes[' + i + '].choose', false), 'describeCount', o - 1)
                )
            );
            Object.assign(this.staticData, {
                describeChooseList: n.filter((e) => e !== i)
            });
        } else {
            var c = o + 1;
            if (!(this.getMomentsDesc(n.concat([i])).length <= 1500)) {
                return this.$showToast({
                    title: '最多支持1500个字'
                });
            }
            Object.assign(this.staticData, {
                describeChooseList: n.concat([i])
            });
            this.setData(t(t({}, 'describes[' + i + '].choose', c), 'describeCount', c));
        }
    },
    getMomentsDesc(e) {
        var { describes: t } = this;
        return e.map((e) => t[e].content).join('\n');
    },
    momentsId: null,
    handleConfirm() {
        var { describeCount: t, imgCount: a, videoCount: o } = this;
        if (t || a || o) {
            this.$click({
                page_el_sn: '7121970'
            });
            this.$eventChannel.emitPromise(23, e({}, this.prepareCreateParams()));
            this.$eventChannel.cancel(42);
            this.$eventChannel.onceOnShow(42, (e) => {
                var { momentsId: t } = e;
                var s = i(e, d);
                this.momentsId = t;
                this.handleCreateMomentSuccess(s);
            });
            var { init_with_none_material: n } = this.$query;
            (0, s.O)({
                url: s.L.xcAddMaterial,
                params: {
                    init_with_none_material: n || ''
                }
            });
        } else {
            this.$showToast({
                title: '请选择文案、图片或视频'
            });
        }
    },
    mapMomentsWithKtt: (0, s._)(function (t, i, a) {
        return (0, s.f)(
            this.$baseRequest(
                e(
                    e({}, n.m),
                    {},
                    {
                        noErrorToast: a,
                        data: {
                            activityNo: t,
                            momentsIdList: i
                        }
                    }
                )
            ).catch(s.e),
            function (e) {
                return e || {};
            }
        );
    }),
    handleCancel() {
        var that = this;
        this.$click({
            page_el_sn: '7121969'
        });
        var { momentsDesc: t, momentsResourceList: i, activityNo: a } = this.prepareCreateParams();
        if (i.length < 1) {
            return this.$showToast({
                icon: 'none',
                title: '请至少选择1张图片或1个视频'
            });
        }
        this.createMoments(
            this.getCreateParams({
                momentsDesc: t,
                momentsResourceList: i,
                activityNo: a
            })
        )
            .then(
                (0, s._)(function (t) {
                    var {
                        result: { status: i }
                    } = t;
                    that.handleCreateMomentSuccess({
                        status: i
                    });
                    var a = that.$eventChannel;
                    var o = a.emit;
                    return (0, s.f)(that.getMomentsId(), function (e) {
                        o.call(a, 43, {
                            momentsId: e
                        });
                    });
                })
            )
            .catch(s.e);
    },
    prepareCreateParams() {
        var { describeChooseList: e } = this.staticData;
        var { medias: t } = this;
        var { collection_activity_no: i } = this.$query;
        return {
            activityNo: i,
            momentsDesc: this.getMomentsDesc(e),
            momentsResourceList: t
                .filter((e) => e.choose)
                .sort((e, t) => (t.isVideo || (!e.isVideo && t.choose > e.choose) ? 1 : e.isVideo || (!t.isVideo && t.choose > e.choose) ? -1 : 0))
                .map((e) =>
                    e.isVideo
                        ? {
                              url: e.url,
                              content: e.url,
                              type: 1,
                              cover: null == e ? void 0 : e.poster
                          }
                        : {
                              url: e.url,
                              type: 0
                          }
                )
        };
    },
    handleCreateMomentSuccess(e) {
        var { status: t } = void 0 === e ? {} : e;
        this.setData({
            successDesc: 1 === t ? '快团团App动态已发布' : '团购素材和快团团App动态已发布',
            showSuccessPopup: true
        });
    },
    handleCloseSuccessPopup(t) {
        this.standardLogClick(t);
        this.setData({
            showSuccessPopup: false
        });
        this.momentsId = null;
        var { describes: i, medias: s } = this;
        this.setData(
            e(
                e(
                    {
                        imgCount: 0,
                        videoCount: 0,
                        describeCount: 0
                    },
                    i.reduce((e, t, i) => ((e['describes[' + i + '].choose'] = false), (e['describes[' + i + '].disable'] = false), e), {})
                ),
                s.reduce((e, t, i) => ((e['medias[' + i + '].choose'] = false), (e['medias[' + i + '].disable'] = false), e), {})
            )
        );
        Object.assign(this.staticData, {
            describeChooseList: []
        });
    },
    handleComplish(e) {
        this.standardLogClick(e);
        var { activityNo: t } = this;
        var { init_with_none_material: i } = this.$query;
        this.setData({
            showSuccessPopup: false
        });
        (0, s.dz)({
            url: s.L.activityFeaturedMaterial,
            params: {
                collection_activity_no: t,
                active_tab: 'timeline',
                init_with_none_material: i || ''
            }
        });
    },
    handleBack(e) {
        var t;
        var i;
        this.standardLogClick(e);
        (null === (i = null === (t = this.$referPage) || void 0 === t ? void 0 : t.pageProperties) || void 0 === i ? void 0 : i.page_name) === n.d.page_name
            ? (0, s.dy)({
                  delta: 2
              })
            : (0, s.dy)();
    },
    handleUserGuideClick(e) {
        this.standardLogClick(e);
        this.setData({
            showGuidePopup: true
        });
    },
    handleCloseUserGuidePopup(e) {
        this.standardLogClick(e);
        this.setData({
            showGuidePopup: false
        });
    },
    handleMaterialUseClick(e) {
        this.standardLogClick(e);
        var { init_with_none_material: t } = this.$query;
        (0, s.O)({
            url: s.L.addActivityFeaturedMaterialGuide,
            params: {
                init_with_none_material: t || ''
            }
        });
    },
    handleHowToGenAlbumStuff(e) {
        this.standardLogClick(e);
        (0, s.eC)({
            path: r.h.xcAddByActivity
        });
    }
});
</script>
<style>
.bk6 {
    color: #58595b;
}
.gr {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    padding: 0 32rpx;
}
.gr,
.jr {
    align-items: center;
    display: flex;
    justify-content: space-between;
    width: 100%;
}
.jr {
    background: #fff;
    margin-bottom: 24rpx;
    padding: 24rpx 32rpx;
}
.jr .btn {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 32rpx;
    height: 90rpx;
    justify-content: center;
    width: 334rpx;
}
.jr .btn image {
    height: 38rpx;
    margin-right: 8rpx;
    width: 38rpx;
}
.efk {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 500;
    justify-content: flex-start;
    line-height: 36rpx;
    padding: 10rpx 32rpx 34rpx;
    width: 100vw;
}
.efk .efl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c74a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    margin-top: 4rpx;
    width: 32rpx;
}
.gk {
    border-radius: 16rpx;
    margin-left: 16rpx;
    margin-right: 16rpx;
}
.gk .t {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    justify-content: space-between;
    padding: 32rpx;
}
.gk .t .efm {
    font-size: 32rpx;
}
.gk .t .xz {
    align-items: center;
    display: flex;
}
.gk .t .efn {
    color: #151516;
}
.c5z,
.gk .t .efo {
    color: #9c9c9c;
}
.c5z {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    margin-bottom: 20rpx;
    position: relative;
}
.c5z.ccw {
    bottom: 25rpx;
}
.c5z.efp {
    padding: 20rpx 0;
}
.c5z::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 28rpx;
    margin-left: 6rpx;
    transform: rotate(90deg);
    width: 28rpx;
}
.c5z.efp::after {
    transform: rotate(-90deg);
}
.efq {
    color: #464748;
    font-size: 28rpx;
    line-height: 44rpx;
    margin-bottom: 16rpx;
}
.efq,
.efq .cto {
    background: #fff;
}
.efq .cto {
    border: 1px solid rgba(0, 0, 0, 0.16);
    font-weight: 700;
    right: 16rpx;
    top: 26rpx;
}
.efq .t {
    position: -webkit-sticky;
    position: sticky;
    z-index: 201;
}
.efq .describe-list {
    border-radius: 16rpx;
    padding: 0 32rpx 32rpx;
}
.efq .describe-list.efr {
    padding: 0 32rpx 0rpx !important;
}
.efq .describe-list.ccw {
    max-height: 508rpx;
    overflow: hidden;
    position: relative;
}
.efq .describe-list.ccw.efr::after {
    background: linear-gradient(180deg, hsla(0, 0%, 100%, 0) 0, #fff 55%, #fff);
    bottom: 0;
    content: '';
    height: 96rpx;
    left: 0;
    position: absolute;
    right: 0;
}
.efq .describe-list .efs {
    border: 1px dashed rgba(0, 0, 0, 0.1);
    border-radius: 8rpx;
    margin-bottom: 24rpx;
    padding: 24rpx 72rpx 24rpx 24rpx;
    position: relative;
    word-break: break-all;
}
.efq .describe-list .efs:last-child {
    margin-bottom: 0;
}
.eft {
    background: #fff;
    margin-bottom: 16rpx;
    padding-bottom: 22rpx;
}
.acj {
    display: flex;
    flex-wrap: wrap;
    padding-left: 32rpx;
}
.acj .d- {
    height: 156rpx;
    margin-bottom: 10rpx;
    margin-right: 10rpx;
    position: relative;
    width: 156rpx;
}
.acj .d- .efi {
    height: 72rpx;
    position: absolute;
    right: 0rpx;
    top: 0rpx;
    width: 72rpx;
}
.acj .d- .vl {
    background-color: rgba(0, 0, 0, 0.4);
}
.acj .d- .efj,
.acj .d- .vl {
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.acj .d- .efj {
    background-color: hsla(0, 0%, 100%, 0.8);
}
.acj .d- .aod {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1344.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 74rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 74rpx;
}
.cto {
    background: rgba(0, 0, 0, 0.06);
    border: 1px solid #fff;
    border-radius: 50%;
    height: 40rpx;
    position: absolute;
    right: 8rpx;
    top: 8rpx;
    width: 40rpx;
}
.cto.cgx {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
}
.efu {
    opacity: 0.3;
}
.efv {
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.efv .t {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 20rpx;
    text-align: center;
}
.efv .a_- {
    color: #58595b;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-bottom: 48rpx;
    text-align: center;
}
.efv .bm1 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 24rpx;
    text-align: center;
}
.efv .uo {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.efv .uo,
.efw {
    background-color: #fff;
}
.efw {
    border-radius: 16rpx;
    color: #151516;
    padding: 32rpx 48rpx 24rpx;
    width: 580rpx;
}
.efw .t {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 20rpx;
    text-align: center;
}
.efw .a_- {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 25rpx;
    margin-bottom: 24rpx;
    text-align: center;
}
.efw .efx {
    border-radius: 16rpx;
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    height: 96rpx;
    justify-content: space-between;
    line-height: 32rpx;
    padding-bottom: 32rpx;
    padding-top: 32rpx;
}
.efw .efx,
.efw .efx .left {
    align-items: center;
    display: flex;
}
.efw .efx .left {
    justify-content: space-around;
}
.efw .efx .left .dd {
    color: #58595b;
    font-size: 30rpx;
    line-height: 32rpx;
}
.efw .efx .left .an_ {
    align-items: center;
    border-radius: 50%;
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    margin-right: 12rpx;
    width: 32rpx;
}
.efw .bm1,
.efw .efx .left .an_ {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.efw .bm1 {
    border-radius: 8rpx;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 24rpx;
    text-align: center;
}
.efw .uo {
    background-color: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e8c.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 18rpx;
}
.awo {
    border-top: 2rpx solid rgba(0, 0, 0, 0.03);
}
</style>
