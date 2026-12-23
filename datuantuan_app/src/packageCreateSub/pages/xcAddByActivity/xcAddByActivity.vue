<template>
    <view>
        <r style="display: contents">
            <el usePlace @tap.native="setDataBooleanChange($event, { path: 'showGuidePopup' })" data-path="showGuidePopup" v-if="!showMediaPreviewer">
                <v class="fo">
                    生成素材
                    <v class="cvy"></v>
                </v>
            </el>
            <bw hintText="暂无可选素材" v-if="!loading && !describes.length && !medias.length"></bw>
            <v class="efq gk" v-if="describes.length">
                <v class="t" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                    <v class="xz">
                        <text class="efn a5d efm">选择文案</text>
                    </v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'isExpend' })" :class="'c5z ' + (isExpend ? 'efp' : '')" data-path="isExpend" v-if="showExpend">
                        {{ isExpend ? '收起' : '展开' }}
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
            </v>
            <v class="eft gk" v-if="medias.length">
                <v class="t">
                    <v class="xz">
                        <text class="efn a5d efm">选择图片</text>
                        <text class="efo">(图片最多20张，视频最多1个)</text>
                    </v>
                </v>
                <v class="acj">
                    <v @tap.native="handlePreview($event, { index })" class="d-" :data-index="index" v-for="(item, index) in medias" :key="index">
                        <g lazyLoad :errorSrc="DEFAULT_GOODS_IMGS" externalStyle="width:100%;height:100%;" mode="aspectFit" resizeWidth="246" :src="item.poster || item.url"></g>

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
                        <v @tap.native="handleBack($event, { log: '5896552' })" class="bm1 a76" data-log="5896552">完成</v>
                    </e>
                </v>
            </c>
            <c @close="setDataBooleanChange($event, { path: 'showGuidePopup' })" closeType="inner" data-path="showGuidePopup" v-if="showGuidePopup">
                <v class="efw">
                    <e useNew log="5896542">
                        <v class="t">生成素材</v>
                        <v class="a_-">添加后将生成团购素材和快团团App动态</v>
                        <v @tap.native="handleAddByAlbum($event, { log: '5896543', path: 'showXcGuidePopup' })" class="efx" data-log="5896543" data-path="showXcGuidePopup">
                            <v class="left">
                                <v class="an_">1</v>
                                <v>素材的作用</v>
                            </v>
                            <v class="ev"></v>
                        </v>
                        <v @tap.native="handleToWeb($event, { log: '5896545' })" class="efx awo" data-log="5896545">
                            <v class="left">
                                <v class="an_">2</v>
                                为何生成快团团App动态？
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
            <nf :show="showXcGuidePopup" v-if="showXcGuidePopup"></nf>
            <!-- parse <include src="../../b/a/a.wxml"></include> -->
            <block>
                <c @close="setDataBooleanChange($event, { path: 'showAdminIntroPopup' })" closeType="inner" data-path="showAdminIntroPopup" v-if="showAdminIntroPopup">
                    <v class="ed_">
                        <e useNew log="5597219">
                            <v class="t">管理员不支持去小程序编辑</v>
                            <v class="ed-">
                                <v class="dh3">管理员如何编辑团长相册素材库?</v>
                                <v class="cr-">
                                    <a src="wx/adf0" vClass="hu"></a>
                                    <v>团长在【快团团App】将你设置为子账号</v>
                                </v>
                                <v class="cr-">
                                    <a src="wx/5a4b" vClass="hu"></a>
                                    <v>用你的账号登录【快团团App】并切换为子账号模式</v>
                                </v>
                                <v class="cr-">
                                    <a src="wx/7b5a" vClass="hu"></a>
                                    <v>你就可以使用【快团团App】编辑团长的相册素材了</v>
                                </v>
                            </v>
                            <v
                                @tap.native="setDataBooleanChange($event, { log: '5597219', path: 'showAdminIntroPopup' })"
                                class="a37"
                                data-log="5597219"
                                data-path="showAdminIntroPopup"
                            >
                                知道了
                            </v>
                        </e>
                    </v>
                </c>
            </block>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/y');
var s = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var i = require('../../../c');
var a = require('../../$/a5');
var o = require('../../$/e3');
var c = require('../../$/gk');
var r = require('../../c');
var n = ['momentsId'];
(0, a.p)({
    mixins: [i.gf, i.gl, r.c, i.hh, r.e],
    pageProperties: {
        page_sn: '107758',
        page_name: 'ktt_xc_add_by_activity'
    },
    data: {
        describes: [],
        medias: [],
        isExpend: false,
        loading: true,
        showSuccessPopup: false,
        showGuidePopup: false,
        DEFAULT_GOODS_IMGS: i.ar,
        showExpend: false,
        successDesc: '',
        imgCount: 0,
        videoCount: 0,
        describeCount: 0,
        showMediaPreviewer: false,
        previewIndex: 0,
        activityNo: 0
    },
    staticData: {
        describeChooseList: [],
        notRelated: false
    },
    onLoad: (0, i._)(function () {
        var that = this;
        var { collection_activity_no: s, not_related: t } = that.$query;
        that.setData({
            activityNo: s
        });
        Object.assign(that.staticData, {
            notRelated: !!t
        });
        that.$showLoading();
        that.$baseRequest({
            url: '/api/ktt_group/activity_query/image_text',
            $c: true,
            data: {
                activity_no: s
            }
        })
            .then((s) => {
                var {
                    result: { imageTextVos: t, title: a }
                } = s;
                var {
                    describes: c,
                    videos: r,
                    images: n
                } = t.reduce(
                    (e, s) => {
                        var { describes: t, videos: i, images: a } = e;
                        if (o.M.POSTER === s.type) {
                            a.push({
                                url: s.content
                            });
                        } else {
                            o.M.THUMBNAIL === s.type
                                ? (a = a.concat(
                                      s.contentList.map((e) => ({
                                          url: e
                                      }))
                                  ))
                                : o.M.DESCRIBE === s.type
                                ? t.push({
                                      content: s.content
                                  })
                                : o.M.VIDEO === s.type &&
                                  i.push({
                                      poster: s.cover,
                                      url: s.content,
                                      isVideo: true,
                                      type: 'video'
                                  });
                        }
                        return {
                            describes: t,
                            images: a,
                            videos: i
                        };
                    },
                    {
                        describes: [
                            {
                                content: a
                            }
                        ],
                        images: [],
                        videos: []
                    }
                );
                that.setData(
                    {
                        loading: false,
                        describes: c,
                        medias: r.concat(n)
                    },
                    () => {
                        var s = uni.createSelectorQuery().in(that);
                        if (s) {
                            s.select('.describe-list').boundingClientRect();
                            s.exec((s) => {
                                var t = (0, i.k)(s || {}, '0.height');
                                if (t && t > (0, i.I)(924) - 10) {
                                    that.setData({
                                        showExpend: true
                                    });
                                }
                            });
                        }
                    }
                );
            })
            .catch(i.e);
        that.$hideLoading();
        return (0, i.f)();
    }),
    getMomentsDesc(e) {
        var { describes: s } = this;
        return e.map((e) => s[e].content).join('\n');
    },
    handleDescribeChoose(e) {
        this.standardLogClick(e);
        var { index: s } = (0, i.g)(e);
        var { describes: a, describeCount: o } = this;
        var { describeChooseList: c } = this.staticData;
        var { choose: r } = a[s];
        if (r) {
            this.setData(
                a.reduce(
                    (e, s, t) => (s.choose > r && (e['describes[' + t + '].choose'] = s.choose - 1), e),
                    t(t({}, 'describes[' + s + '].choose', false), 'describeCount', o - 1)
                )
            );
            Object.assign(this.staticData, {
                describeChooseList: c.filter((e) => e !== s)
            });
        } else {
            var n = o + 1;
            if (!(this.getMomentsDesc(c.concat([s])).length <= 1500)) {
                return this.$showToast({
                    title: '最多支持1500个字'
                });
            }
            Object.assign(this.staticData, {
                describeChooseList: c.concat([s])
            });
            this.setData(t(t({}, 'describes[' + s + '].choose', n), 'describeCount', n));
        }
    },
    handleChoose(e) {
        this.standardLogClick(e);
        var { index: s } = (0, i.g)(e);
        var { medias: a, videoCount: o, imgCount: c } = this;
        var { choose: r, disable: n, isVideo: d } = a[s];
        var h = {};
        n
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
                              (e, s, t) => (
                                  s.isVideo
                                      ? ((e['medias[' + t + '].choose'] = false), (e['medias[' + t + '].disable'] = false))
                                      : s.choose > r && (e['medias[' + t + '].choose'] = s.choose - 1),
                                  e
                              ),
                              h
                          ))
                        : (Object.assign(h, {
                              imgCount: c - 1
                          }),
                          a.reduce(
                              (e, s, t) => (s.choose > r && (e['medias[' + t + '].choose'] = s.choose - 1), 20 !== c || s.isVideo || (e['medias[' + t + '].disable'] = false), e),
                              h
                          )),
                    Object.assign(h, t({}, 'medias[' + s + '].choose', false)))
                  : (d
                        ? (Object.assign(h, {
                              videoCount: o + 1
                          }),
                          a.reduce((e, s, t) => (s.isVideo && (e['medias[' + t + '].disable'] = true), e), h))
                        : (Object.assign(h, {
                              imgCount: c + 1
                          }),
                          19 === c && a.reduce((e, s, t) => (s.isVideo || s.choose || (e['medias[' + t + '].disable'] = true), e), h)),
                    Object.assign(h, t(t({}, 'medias[' + s + '].choose', o + c + 1), 'medias[' + s + '].disable', false))),
              this.setData(h));
    },
    handleBack: (0, i._)(function (e) {
        this.standardLogClick(e);
        (0, i.dy)();
        return (0, i.f)();
    }),
    handleAddByAlbum(e) {
        this.standardLogClick(e);
        (0, i.O)({
            url: i.L.addActivityFeaturedMaterialGuide
        });
    },
    handleCancel() {
        var that = this;
        this.$click({
            page_el_sn: '5896492'
        });
        var { momentsDesc: s, momentsResourceList: t, activityNo: a } = this.prepareCreateParams();
        var { notRelated: o } = this.staticData;
        if (t.length < 1) {
            return this.$showToast({
                icon: 'none',
                title: '请至少上传1张图片或1个视频'
            });
        }
        this.createMoments(
            this.getCreateParams({
                momentsDesc: s,
                momentsResourceList: t,
                activityNo: o ? '' : a
            })
        )
            .then(
                (0, i._)(function (s) {
                    var {
                        result: { status: t }
                    } = s;
                    that.handleCreateMomentSuccess({
                        status: t
                    });
                    var a = that.$eventChannel;
                    var o = a.emit;
                    return (0, i.f)(that.getMomentsId(), function (e) {
                        o.call(a, 43, {
                            momentsId: e
                        });
                    });
                })
            )
            .catch(i.e);
    },
    handleCreateMomentSuccess(e) {
        var { status: s } = void 0 === e ? {} : e;
        this.setData({
            successDesc: 1 === s ? '快团团App动态已发布' : '团购素材和快团团App动态已发布',
            showSuccessPopup: true
        });
    },
    prepareCreateParams() {
        var { describeChooseList: e } = this.staticData;
        var { medias: s } = this;
        var { collection_activity_no: t } = this.$query;
        return {
            activityNo: t,
            momentsDesc: this.getMomentsDesc(e),
            momentsResourceList: s
                .filter((e) => e.choose)
                .sort((e, s) => (s.isVideo || (!e.isVideo && s.choose > e.choose) ? 1 : e.isVideo || (!s.isVideo && s.choose > e.choose) ? -1 : 0))
                .map((e) =>
                    e.isVideo
                        ? {
                              url: e.url,
                              content: e.url,
                              type: 1,
                              cover: e.poster
                          }
                        : {
                              url: e.url,
                              type: 0
                          }
                )
        };
    },
    handleConfirm() {
        var { describeCount: t, imgCount: a, videoCount: o } = this;
        if (t || a || o) {
            this.$click({
                page_el_sn: '5896491'
            });
            var { notRelated: c } = this.staticData;
            this.$eventChannel.emitPromise(
                23,
                s(
                    s({}, this.prepareCreateParams()),
                    {},
                    {
                        notRelated: c
                    }
                )
            );
            this.$eventChannel.cancel(42);
            this.$eventChannel.onceOnShow(42, (s) => {
                var { momentsId: t } = s;
                var i = e(s, n);
                this.momentsId = t;
                this.handleCreateMomentSuccess(i);
            });
            (0, i.O)({
                url: i.L.xcAddMaterial
            });
        } else {
            this.$showToast({
                title: '请选择文案、图片或视频'
            });
        }
    },
    handleToWeb(e) {
        this.standardLogClick(e);
        (0, i.eC)({
            path: c.h.xcAddByActivity
        });
    },
    handleCloseSuccessPopup(e) {
        this.standardLogClick(e);
        this.setData({
            showSuccessPopup: false
        });
        this.momentsId = null;
        var { describes: t, medias: i } = this;
        this.setData(
            s(
                s(
                    {
                        imgCount: 0,
                        videoCount: 0,
                        describeCount: 0
                    },
                    t.reduce((e, s, t) => ((e['describes[' + t + '].choose'] = false), (e['describes[' + t + '].disable'] = false), e), {})
                ),
                i.reduce((e, s, t) => ((e['medias[' + t + '].choose'] = false), (e['medias[' + t + '].disable'] = false), e), {})
            )
        );
        Object.assign(this.staticData, {
            describeChooseList: []
        });
    },
    handlePreview(e) {
        var { index: s } = (0, i.g)(e);
        this.setData({
            showMediaPreviewer: true,
            previewIndex: 0,
            previewMedias: [this.medias[s]]
        });
    }
});
</script>
<style>
.ed_ {
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.ed_ .t {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 49rpx;
    text-align: center;
}
.ed_ .ed- {
    background-color: rgba(21, 21, 22, 0.03);
    border-radius: 16rpx;
    font-size: 30rpx;
    padding: 40rpx 32rpx;
}
.ed_ .ed- .dh3 {
    line-height: 42rpx;
    margin-bottom: 40rpx;
    text-align: center;
}
.ed_ .ed- .cr- {
    align-items: flex-start;
    color: #58595b;
    display: flex;
    line-height: 46rpx;
    margin-top: 24rpx;
}
.ed_ .ed- .hu {
    flex-shrink: 0;
    height: 40rpx;
    margin-right: 22rpx;
    margin-top: 2rpx;
    width: 40rpx;
}
.ed_ .a37 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 49rpx;
    text-align: center;
}
.ed_ .a37,
.fo {
    font-size: 34rpx;
}
.fo {
    align-items: center;
    display: flex;
    font-weight: 700;
    justify-content: center;
    width: 100%;
}
.fo .cvy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6d79.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 4rpx;
    width: 36rpx;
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
.gk .t .efo {
    color: #9c9c9c;
}
.gk .t .a5d {
    font-weight: 700;
}
.c5z {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
    justify-content: center;
}
.c5z::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c6d4.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 18rpx;
    margin-left: 6rpx;
    transform: rotate(90deg);
    width: 14rpx;
}
.c5z.efp::after {
    transform: rotate(-90deg) translateX(5rpx);
}
.efq {
    color: #464748;
    font-size: 28rpx;
    line-height: 44rpx;
    margin-bottom: 24rpx;
}
.efq,
.efq .cto {
    background: #fff;
}
.efq .cto {
    border: 1px solid rgba(0, 0, 0, 0.16);
    font-weight: 700;
    right: 16rpx;
    top: 16rpx;
}
.efq .t {
    background: #fff;
    position: -webkit-sticky;
    position: sticky;
    z-index: 201;
}
.efq .describe-list {
    padding: 0 32rpx 32rpx;
}
.efq .describe-list.ccw {
    max-height: 924rpx;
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
    padding-bottom: 22rpx;
}
.acj {
    display: flex;
    flex-wrap: wrap;
    padding-left: 32rpx;
}
.acj .d- {
    height: 164rpx;
    margin-bottom: 10rpx;
    margin-right: 10rpx;
    position: relative;
    width: 164rpx;
}
.acj .d- .efi {
    height: 72rpx;
    position: absolute;
    right: 0;
    top: 0;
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
    right: 4rpx;
    top: 4rpx;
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
    background-color: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.efu {
    opacity: 0.3;
}
.efw {
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    padding: 32rpx 48rpx 24rpx;
    width: 580rpx;
}
.efw .t {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 12rpx;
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
