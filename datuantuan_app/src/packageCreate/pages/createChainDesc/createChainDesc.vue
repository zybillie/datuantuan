<template>
    <view>
        <r style="display: contents">
            <el usePlace title="编辑图片和描述"></el>
            <v class="a-m">
                <v class="d36">
                    <v class="d38">
                        <v class="c_a">
                            {{ projectName }}描述
                            <text class="dp8">
                                <text class="dp9">{{ goodsDesc.length }}</text>
                                /{{ maxlength }}
                            </text>
                        </v>
                        <v class="dl">
                            <textarea
                                autoHeight
                                disableDefaultPadding
                                @blur="handleStandardBlur"
                                @input="L"
                                class="d37"
                                :data-maxlength="maxlength"
                                data-path="goodsDesc"
                                :disabled="!canEditGoodsDesc"
                                :maxlength="-1"
                                placeholder="请输入商品描述"
                                placeholderStyle="color: #9C9C9C;font-size: 30rpx;"
                                :value="goodsDesc"
                            ></textarea>
                        </v>
                    </v>
                    <v class="d38">
                        <v class="c_a">
                            {{ projectName }}图片
                            <text class="dp8">
                                <text class="dp9">{{ galleryUrl.length }}</text>
                                /9
                            </text>
                        </v>
                        <ee
                            @addImage="addImage"
                            @changeImage="changeImage"
                            @deleteGallery="deleteGallery"
                            @onGalleryUrlChange="handleGalleryUrlChange"
                            @onUploading="handleUploading"
                            :canEdit="canEditGalleryUrl"
                            :galleryUrl="galleryUrl"
                            :grap="24"
                            :itemBorderRadius="10"
                            :itemHeight="212"
                            :itemWidth="212"
                            :markInfo="imageMark"
                        ></ee>
                    </v>
                    <v class="d38">
                        <v class="c_a">
                            {{ projectName }}视频
                            <text class="dp8">
                                <text class="dp9">{{ videoList.length }}</text>
                                /1
                            </text>
                        </v>
                        <hv
                            :addHeight="212"
                            :addWidth="212"
                            @add="appendVideoByUnique"
                            @changeMediaInfo="changeMediaInfo"
                            @ended="endedVideoByUnique"
                            @onDelete="handleDeleteVideo"
                            :canEdit="canEditVideoList"
                            :isPlaying="isPlaying"
                            :itemContent="videoList[0]"
                            :videoType="2"
                        ></hv>
                    </v>
                    <!-- parse <template is="goodsTagsItem" :data="{labels:labels,extraClass:'item-main-line'}"></template> -->
                    <block name="goodsTagsItem" v-if="false">
                        <v :class="'dpk ' + ('edit-item' === 'item-small' ? 'dot' : 'edit-item' === 'item-main-line' ? 'd38' : 'edit-item' === 'edit-item' ? 'xe' : '')">
                            <text class="b42">标签</text>
                            <v @tap.native="gotoAddLabel($event, { editKey: EditKey.label })" class="c2w" :data-edit-key="EditKey.label">
                                <v class="dpl" v-if="(goodsInfo.labels || []).length">
                                    <v class="dpm" v-for="(item, index) in goodsInfo.labels || []" :key="index">{{ item }}</v>
                                </v>
                                <v class="c" v-else>添加标签会有效提升购买</v>
                                <v class="d"></v>
                            </v>
                        </v>
                    </block>
                </v>
                <v @tap.native="handleGoToImgMarkSet" class="d36">
                    <v class="d38 d39">
                        <v>
                            <v class="c_a">
                                图片装饰
                                <v @tap.native.stop.prevent="openMarkExplainDialog" class="d3_"></v>
                            </v>
                            <v class="h1">添加今日特价、店主推荐等标签</v>
                        </v>
                        <v class="a3d lz" v-if="imageMark && imageMark.markId">
                            已设置
                            <v class="d"></v>
                        </v>
                        <v class="a3d" v-else>
                            未设置
                            <v class="d"></v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="ha">
                <v @tap.native="handleSave" class="x4">保存</v>
            </v>
            <mf @close="closeMarkExplainDialog" v-if="showMarkExplainDialog"></mf>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var e = require('../../../c');
var t = require('../../$/a5');
var i = require('../../c');
(0, t.p)({
    mixins: [e.hm, i.Q],
    pageProperties: i.c5,
    data: {
        goodsDesc: '',
        galleryUrl: [],
        canEditGoodsDesc: true,
        canEditGalleryUrl: true,
        canEditVideoList: true,
        maxlength: i.P,
        videoList: [],
        subActivityType: e.S.NORMAL,
        projectName: '商品',
        GOODS_TAGS_PATH: 'labels',
        labels: [],
        imageMark: null,
        showMarkExplainDialog: false
    },
    onLoad: (0, e._)(function () {
        var that = this;
        that.removeGetEditInfoListener = e.J.listenOnce(127, that.init.bind(that));
        return (0, e.f)();
    }),
    onUnload() {
        if (this.removeGetEditInfoListener) {
            this.removeGetEditInfoListener();
        }
        e.J.cancel(194);
        e.J.cancel(196);
    },
    init(t) {
        var { galleryUrl: i, subActivityType: l } = t;
        this.setData(
            a(
                a({}, t),
                {},
                {
                    projectName: l === e.S.SIGN_UP ? '项目' : '商品',
                    galleryUrl: [...i],
                    imageMark: a({}, t.imageMark)
                }
            )
        );
    },
    handleSave() {
        setTimeout(() => {
            var { data: t } = this;
            e.J.triggerOnce(
                128,
                a(
                    a({}, t),
                    {},
                    {
                        galleryUrl: [...t.galleryUrl]
                    }
                )
            );
            (0, e.dy)();
        }, 30);
    },
    onGoodsDescBlur(a) {
        var { value: t } = (0, e.g)(a);
        this.setData({
            goodsDesc: t
        });
    },
    handleGalleryUrlChange(a) {
        var { galleryUrl: t } = (0, e.g)(a);
        this.setData({
            galleryUrl: t
        });
    },
    changeImage: (0, e._)(function (a) {
        var that = this;
        var { index: i } = (0, e.g)(a);
        var { galleryUrl: l } = that;
        return (0, e.f)(
            (0, e.bH)(1, {
                area: 1048576,
                anti: true,
                gifEnable: true
            }).catch(e.e),
            function (a) {
                if ((a = a || []) && a[0]) {
                    l.splice(i, 1, a[0]);
                    var e = l.some((a) => a.showChangeHint);
                    that.setData({
                        galleryUrl: l,
                        showOutChangeHint: e
                    });
                }
            }
        );
    }),
    addImage: (0, e._)(function () {
        var that = this;
        var { galleryUrl: t } = that;
        return (0, e.a8)(
            (0, e.bH)(9 - t.length, {
                anti: true,
                area: 1048576,
                gifEnable: true,
                onSizeChange: (e) => {
                    var i = [...t, ...e];
                    var l = {
                        galleryUrl: i,
                        showOutChangeHint: i.some((a) => a.showChangeHint)
                    };
                    that.setData(l);
                }
            }).catch(e.e)
        );
    }),
    handleDescInput(a) {
        var { value: t } = (0, e.g)(a);
        this.setData({
            goodsDesc: t
        });
    },
    deleteGallery(a) {
        var { index: t } = (0, e.g)(a);
        var { galleryUrl: i } = this;
        var l = [...i];
        l.splice(t, 1);
        this.setData({
            galleryUrl: l
        });
    },
    appendVideoByUnique(a) {
        var { url: t, localCover: i, tmpFilePath: l } = (0, e.g)(a);
        this.setData({
            videoList: [
                {
                    videoUrl: t,
                    localCover: i,
                    tmpFilePath: l
                }
            ]
        });
    },
    handleDeleteVideo() {
        this.setData({
            videoList: [],
            isPlaying: false
        });
    },
    handleGoToImgMarkSet() {
        var that = this;
        var { galleryUrl: t, imageMark: i, collectionActivityNo: l, goodsId: r } = this;
        e.J.cancel(194);
        e.J.trigger(194, {
            goodsImg: t && t.length > 0 ? t[0].url : '',
            imgMark: i,
            collectionActivityNo: l,
            goodsId: r
        });
        e.J.cancel(196);
        e.J.listen(196, function () {
            that.onImgMarkUpdate(...arguments);
        });
        (0, e.O)({
            url: e.L.imgMarkSet
        });
    },
    onImgMarkUpdate(a) {
        var { markInfo: e } = a;
        this.setData({
            imageMark: e
        });
    },
    openMarkExplainDialog() {
        this.setData({
            showMarkExplainDialog: true
        });
    },
    closeMarkExplainDialog() {
        this.setData({
            showMarkExplainDialog: false
        });
    }
});
</script>
<style>
.dpk {
    align-items: center;
    border-bottom: 1px solid #f4f4f4;
    display: flex;
    font-size: 32rpx;
    justify-content: space-around;
    line-height: 44rpx;
    padding: 24rpx 32rpx;
}
.dpk .b42 {
    color: #151516;
    flex-shrink: 0;
    width: 176rpx;
}
.dpk .c2w {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    line-height: 52rpx;
}
.dpk .c2w,
.dpk .c2w .c {
    flex-grow: 1;
}
.dpk .c2w .dpl {
    display: flex;
    flex-grow: 1;
}
.dpk .c2w .dpl .dpm {
    background-color: rgba(7, 193, 96, 0.08);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 26rpx;
    line-height: 28rpx;
    margin-right: 16rpx;
    padding: 12rpx 16rpx;
}
.dpk .d {
    flex-shrink: 0;
    margin-left: 8rpx;
}
page {
    background: #f5f5f5;
}
.d {
    margin-left: 8rpx;
}
.a-m {
    padding-bottom: calc(162rpx + env(safe-area-inset-bottom));
}
.d36 {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding: 0 0 0 32rpx;
}
.d36:last-child {
    margin-bottom: 0;
}
.dl {
    color: #58595b;
    font-size: 30rpx;
    line-height: 44rpx;
    margin-top: -11rpx;
    padding-right: 32rpx;
}
.d37 {
    min-height: 132rpx;
    width: 100%;
}
.d38 {
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.04);
    color: #151516;
    line-height: 1;
    padding: 32rpx 32rpx 32rpx 0;
}
.d38:first-child {
    box-shadow: none;
}
.d38 .c_a {
    font-size: 30rpx;
    padding-bottom: 24rpx;
}
.d38 .dp8 {
    color: #9c9c9c;
    margin-left: 8rpx;
}
.d38 .dp9 {
    color: #58595b;
}
.d38.d39 {
    justify-content: space-between;
}
.d38.d39,
.d38.d39 .c_a {
    align-items: center;
    display: flex;
}
.d38.d39 .c_a {
    padding-bottom: 16rpx;
}
.d38.d39 .c_a .d3_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eedb.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 8rpx;
    margin-top: -2rpx;
    width: 28rpx;
}
.d38.d39 .h1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.d38.d39 .a3d {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    line-height: 1.5;
}
.d38.d39 .a3d.lz {
    color: #58595b;
}
.dpk {
    padding: 28rpx 32rpx 28rpx 0;
}
.ha {
    background-color: #fff;
    bottom: 0;
    box-shadow: 0-1px 0 0#f0f0f0;
    left: 0;
    padding: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
    position: fixed;
    right: 0;
    z-index: 999;
}
.x4 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 1;
    padding: 28rpx 0;
    text-align: center;
}
@import '@/packageCreate/e/f/a.css';
</style>
