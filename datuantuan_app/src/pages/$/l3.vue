<template>
    <view>
        <ee
            noPreview
            @addImage="handleAddImage"
            @deleteGallery="handleDelete"
            @onGalleryUrlChange="handleGalleryUrlChange"
            :galleryUrl="imgList"
            :grap="grap"
            :hideAddBtn="false"
            :isRect="isRect"
            :itemBorderRadius="4"
            :itemHeight="116"
            :itemWidth="116"
            :length="length"
        ></ee>
    </view>
</template>

<script>
import ee from '../../e/bx/a';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
var i = require('./gr.js');
(0, e.p)({
    p: {
        imgList: [4, []],
        length: [1, 9],
        isRect: [2, true],
        grap: [1, 14]
    },
    m: {
        handleAddImage: (0, e._)(function () {
            var that = this;
            var { length: a, imgList: r, isRect: l } = that;
            return (0, e.a8)(
                (0, e.bH)(a - r.length, {
                    anti: true,
                    isRect: l,
                    minSize: 0,
                    antiOptions: {
                        routeType: e.R.BASE_PICTURE_RISK,
                        pictureTypeCode: i.A.HELP_SELL_INTRODUCE
                    },
                    onSizeChange: (e) => {
                        that.l3([...r, ...e]);
                    }
                }).catch(e.e)
            );
        }),
        handleDelete(i) {
            var { index: t } = (0, e.g)(i);
            var a = [...this.imgList];
            a.splice(t, 1);
            this.l3([...a]);
        },
        handleGalleryUrlChange(i) {
            var { galleryUrl: t } = (0, e.g)(i);
            this.l3([...t]);
        },
        l3(e) {
            this.t('change', {
                imgList: e
            });
        }
    }
});
</script>
<style></style>
