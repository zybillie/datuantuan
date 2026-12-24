<template>
    <view>
        <v class="aeg" :style="'width: ' + itemWidth + 'rpx;height: ' + itemHeight + 'rpx'">
            <v
                @tap.native.stop.prevent="addImage"
                class="aei"
                :style="itemBorderRadius ? 'border-radius:' + itemBorderRadius + 'rpx' : ''"
                v-if="!(data.url || (data.path && !data.finished)) && (showAddBtn || canEdit || !hideAddBtn)"
            >
                <a :src="addBgImg" vClass="aej" v-if="addBgImg"></a>
                <v class="aek" v-else>
                    <v :class="'ael ' + (itemWidth < 130 ? 'aem' : '')"></v>
                    <v :class="'aen ' + (itemWidth < 130 ? 'aeo' : '')">{{ addTitle }}</v>
                </v>
            </v>
            <block v-else-if="data.url || (data.path && !data.finished)">
                <v :class="'fs ' + (noGrayBg ? '' : 'aer')" v-if="data.url">
                    <a
                        lazyLoad
                        @tap.native.stop.prevent="previewGalleries"
                        mode="aspectFill"
                        :noProcessUrl="noProcessUrl"
                        :resizeWidth="itemWidth * 1.5"
                        :src="data.url"
                        vClass="aef img-class"
                    ></a>
                    <ch :imgWidthRpx="itemWidth" :markInfo="markInfo" v-if="markInfo && markInfo.markId"></ch>
                </v>
                <v class="aeh" v-else-if="data.path">
                    <image class="aef img-class" mode="aspectFill" :src="data.path"></image>
                </v>
                <v @tap.native.stop.prevent="deleteGallery" class="bq close-class" v-if="canEdit"></v>
                <v class="aep aeq" :style="data.hint.style" v-if="data.hint">
                    <a :externalStyle="data.hint.logoStyle" :src="data.hint.logo" v-if="data.hint.logo"></a>
                    {{ data.hint.text }}
                </v>
                <v @tap.native="changeImage" class="aep" v-else-if="data.showChangeHint && canEdit">建议点击替换</v>
            </block>
        </v>
    </view>
</template>

<script>
import ch from '../bw/b';
import a from '../bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    externalClasses: ['close-class', 'img-class'],
    p: {
        data: [3, {}],
        hideAddBtn: [2, true],
        canEdit: [2, true],
        itemHeight: [1, 200],
        itemWidth: [1, 200],
        itemBorderRadius: [1, 0],
        useDefaultUpload: [2, true],
        noPreview: [2, false],
        addTitle: [0, '添加图片'],
        addBgImg: [0, ''],
        markInfo: [3, {}],
        isRect: [2, false],
        bucketTag: [0, 'monica'],
        noProcessUrl: [2, false],
        anti: [2, false],
        antiOptions: [3, {}],
        noGrayBg: [2, false],
        showAddBtn: [2, false]
    },
    d: {},
    m: {
        uploadImg: (0, t._)(function () {
            var that = this;
            var { isRect: e, bucketTag: i, anti: s, antiOptions: n } = that;
            return (0, t.f)(
                (0, t.bH)(1, {
                    isRect: e,
                    bucketTag: i,
                    anti: s,
                    antiOptions: n
                }),
                function (t) {
                    if ((t = t || [{}]) && t.length) {
                        var [{ url: e, filePath: i }] = t;
                        if (e) {
                            that.t('onImgChange', {
                                url: e,
                                filePath: i
                            });
                        }
                    }
                }
            );
        }),
        addImage() {
            var { useDefaultUpload: t, canEdit: a, showAddBtn: e } = this;
            if (a || !e) {
                if (a) {
                    if (t) {
                        this.uploadImg();
                    }
                    this.t('addImage');
                }
            } else {
                this.t('canNotEditAddClick');
            }
        },
        previewGalleries() {
            var {
                data: { url: a, showChangeHint: e },
                noPreview: i
            } = this;
            var s = (0, t.$)(a);
            if (e) {
                return this.changeImage();
            }
            i ||
                t.w.previewImage({
                    current: s,
                    urls: [s]
                });
            this.t('onImgClick');
        },
        changeImage() {
            if (this.useDefaultUpload) {
                this.uploadImg();
            }
            this.t('changeImage');
        },
        deleteGallery() {
            if (this.useDefaultUpload) {
                this.t('onImgChange', {
                    url: ''
                });
            }
            this.t('deleteGallery');
        }
    }
});
</script>
<style></style>
