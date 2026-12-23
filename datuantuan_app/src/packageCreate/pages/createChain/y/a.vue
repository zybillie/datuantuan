<template>
    <view>
        <v class="b4w">
            <ee
                noPreview
                @addImage="addThumbnail"
                @deleteGallery="deleteThumbnail"
                @onGalleryUrlChange="handleGalleryUrlChange"
                @onImgClick="showSelect"
                :galleryUrl="list"
                :grap="24"
                :itemHeight="196"
                :itemWidth="196"
                :length="100"
            ></ee>
        </v>
    </view>
</template>

<script>
import ee from '../../../../e/bx/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var n = require('../../../../c');
(0, n.p)({
    p: {
        itemContent: [
            3,
            {},
            function (t) {
                var { content: n = [] } = t;
                this.s({
                    list: n.map((t) => ({
                        url: t
                    }))
                });
            }
        ]
    },
    d: {
        list: []
    },
    m: {
        close: function () {
            this.t('close');
        },
        addThumbnail: function () {
            this.t('add', {
                unique: this.itemContent.unique
            });
        },
        handleGalleryUrlChange(e) {
            var { galleryUrl: i } = (0, n.g)(e);
            var { itemContent: a } = this;
            this.t('onContentChange', {
                itemContent: t(
                    t({}, a),
                    {},
                    {
                        content: i.map((t) => t.url)
                    }
                )
            });
        },
        deleteThumbnail: function (e) {
            var { itemContent: i } = this;
            var a = [...i.content];
            var { index: o } = (0, n.g)(e);
            a.splice(o, 1);
            this.t('onContentChange', {
                itemContent: t(
                    t({}, i),
                    {},
                    {
                        content: a
                    }
                )
            });
        },
        showSelect(t) {
            var { itemContent: e } = this;
            var { index: i } = (0, n.g)(t);
            this.t('changeMediaInfo', {
                itemContent: e,
                itemIndex: i
            });
        }
    }
});
</script>
<style>
.b4w {
    overflow: hidden;
    padding-top: 16rpx;
}
</style>
