<template>
    <view>
        <v :class="useListStyle ? 'emy' : 'common-style'">
            <block v-if="levelMap.total !== levelMap.quality || levelMap.total !== levelMap.speed || levelMap.total !== levelMap.afterSale">
                <v class="emw">
                    <v class="emx">商品质量</v>
                    <ef @onValueChange="ahc($event, { key: 'quality' })" data-key="quality" :onlyLook="onlyLook" :value="levelMap.quality"></ef>
                </v>
                <v class="emw">
                    <v class="emx">发货速度</v>
                    <ef @onValueChange="ahc($event, { key: 'speed' })" data-key="speed" :onlyLook="onlyLook" :value="levelMap.speed"></ef>
                </v>
                <v class="emw">
                    <v class="emx">售后效率</v>
                    <ef @onValueChange="ahc($event, { key: 'afterSale' })" data-key="afterSale" :onlyLook="onlyLook" :value="levelMap.afterSale"></ef>
                </v>
            </block>
            <v class="a9f" v-if="!onlyLook && !useListStyle">
                <v class="lj">猜你想说</v>
                <scroll-view enableFlex scrollX :class="'a9g ' + (fromCard ? 'a30' : '')">
                    <v
                        data-append
                        @tap.native="ahe($event, { log: trackingData.phraseEle, value: item })"
                        class="a9i"
                        :data-log="trackingData.phraseEle"
                        :data-value="item"
                        v-for="(item, index) in COMMENT_PHRASES"
                        :key="index"
                    >
                        {{ item }}
                    </v>
                    <v class="a9h"></v>
                </scroll-view>
            </v>
            <v class="ah4" v-if="!onlyLook || inputText">
                <textarea
                    @focus="handleFocus"
                    @input="ahe"
                    @tap="ahd"
                    class="aq7"
                    :disabled="onlyLook"
                    placeholder="交易过程中您遇到任何问题都可以写在这里"
                    placeholderClass="b4a"
                    :value="inputText"
                ></textarea>
            </v>
            <v class="amw" v-if="!onlyLook || imageList.length">
                <ee
                    addTitle="添加材料"
                    @addImage="handleAddImage"
                    @deleteGallery="handleDeleteImage"
                    @onGalleryUrlChange="handleImageChange"
                    :canEdit="!onlyLook"
                    closeClass="bq"
                    :countOneLine="3"
                    :galleryUrl="imageList || []"
                    :grap="24"
                    imgClass="doe"
                    itemClass="dtf"
                    :itemHeight="useListStyle ? 118 : 176"
                    :itemWidth="useListStyle ? 118 : 176"
                    :length="MAX_IMG_NUM"
                ></ee>
                <v class="gt" v-if="showAddDetailTip && levelMap.total <= 2 && levelMap.total > 0">建议补充相关凭证，便于团长改善服务</v>
            </v>
        </v>
    </view>
</template>

<script>
import ef from '../../../mainAsy/a/f';
import ee from '../../../e/bx/a';
import __wtu_imp_a from '../../../e/bv/e';
var a = require('../../../c');
(0, a.p)({
    p: {
        levelMap: [
            3,
            {},
            function (a) {
                var { inputText: t, imageList: e } = this;
                if (a.total <= 2 && a.total > 0 && !e.length && !t) {
                    this.s({
                        showAddDetailTip: true
                    });
                }
            }
        ],
        imageList: [
            4,
            [],
            function (a) {
                if (a.length) {
                    this.af7();
                }
            }
        ],
        inputText: [0, ''],
        useListStyle: Boolean,
        fromCard: Boolean,
        trackingData: [3, {}],
        onlyLook: [2, false]
    },
    d: {
        MAX_IMG_NUM: 3,
        COMMENT_PHRASES: a.fe
    },
    m: {
        ahc(t) {
            var { trackingData: e } = this;
            if (e.detailStarEle) {
                this.$click({
                    page_el_sn: e.detailStarEle
                });
            }
            var i = t.detail;
            var l = (0, a.g)(t, 'key');
            this.t('onLevelChange', {
                key: l,
                value: i
            });
        },
        af7() {
            var { showAddDetailTip: a } = this;
            if (a) {
                this.s({
                    showAddDetailTip: false
                });
            }
        },
        ahd() {
            var { trackingData: a } = this;
            if (a.inputEle) {
                this.$click({
                    page_el_sn: a.inputEle
                });
            }
        },
        ahe(t) {
            var { value: e, append: i, log: l } = (0, a.g)(t);
            if (l) {
                this.$click({
                    page_el_sn: l
                });
            }
            var { inputText: n = '' } = this;
            if (i) {
                e = n + (n.trim() ? '，' : '') + e;
            }
            this.af7();
            this.t('onTextChange', {
                value: e
            });
        },
        handleAddImage() {
            var { trackingData: a } = this;
            if (a.uploadMediaEle) {
                this.$click({
                    page_el_sn: a.uploadMediaEle
                });
            }
            this.t('onAddImage');
        },
        handleImageChange(t) {
            var { galleryUrl: e } = (0, a.g)(t);
            this.t('onImageChange', {
                imageList: e
            });
        },
        handleDeleteImage(t) {
            var { index: e } = (0, a.g)(t);
            this.t('onDeleteImage', {
                index: e
            });
        },
        handleFocus() {
            this.t('onFocusContent');
        }
    }
});
</script>
<style>
.emw {
    align-items: center;
    display: flex;
    height: 88rpx;
}
.emw .emx {
    color: #58595b;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-right: 32rpx;
}
.a9f {
    align-items: center;
    color: #58595b;
    display: flex;
    margin-top: 24rpx;
}
.a9f .lj {
    flex-shrink: 0;
    font-size: 30rpx;
    font-weight: 700;
    margin-right: 24rpx;
}
.a9f .a9g {
    display: flex;
    height: 64rpx;
    width: 574rpx;
}
.a9f .a9g.a30 {
    width: 520rpx;
}
.a9f .a9g .a9h {
    flex-shrink: 0;
    width: 1rpx;
}
.a9f .a9i {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 32rpx;
    flex-shrink: 0;
    font-size: 28rpx;
    height: 64rpx;
    line-height: 64rpx;
    margin-right: 16rpx;
    padding: 0 24rpx;
}
.ah4 {
    border-radius: 8rpx;
    height: 200rpx;
    margin-top: 24rpx;
}
.ah4 .aq7 {
    color: #151516;
    font-size: 30rpx;
    height: 100%;
    line-height: 40rpx;
    width: 100%;
}
.ah4 .b4a {
    color: #9c9c9c;
}
.amw {
    margin-top: 32rpx;
    position: relative;
}
.amw .gt {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    color: #fff;
    font-size: 24rpx;
    left: 0;
    line-height: 1;
    padding: 8rpx;
    position: absolute;
    top: -16rpx;
    transform: translateY(-100%);
}
.amw .gt::before {
    border-color: rgba(0, 0, 0, 0.8) transparent transparent;
    border-style: solid;
    border-width: 8rpx 12rpx 0;
    bottom: -8rpx;
    content: '';
    height: 0;
    left: 16rpx;
    position: absolute;
    width: 0;
}
.amw .gt {
    border-radius: 4rpx;
}
.emy .emx {
    font-size: 28rpx;
    font-weight: 400;
    margin-right: 28rpx;
}
.emy .amw {
    margin-top: 24rpx;
}
</style>
