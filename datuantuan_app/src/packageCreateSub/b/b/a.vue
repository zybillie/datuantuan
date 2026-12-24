<template>
    <view>
        <v class="eea" :style="momentsResourceList.length === 4 ? 'padding-right:64rpx' : ''" v-if="momentsResourceList && momentsResourceList.length">
            <j
                @tap.native.stop.prevent="handlePreviewImg($event, { index })"
                :data-index="index"
                :externalClass="'eeb ' + (momentsResourceList.length === 1 ? 'eed' : 'eec')"
                v-if="isFeedsItemDetail || (!isFeedsItemDetail && index < 9)"
                v-for="(item, index) in momentsResourceList"
                :key="index"
            >
                <a
                    mode="aspectFill"
                    :resizeWidth="momentsResourceList.length === 1 ? 388 : 282"
                    :src="item.url"
                    :vClass="momentsResourceList.length === 1 ? 'eed' : 'uz'"
                    v-if="item.type === 0"
                ></a>

                <block v-else>
                    <a
                        mode="aspectFill"
                        :resizeWidth="momentsResourceList.length === 1 ? 388 : 282"
                        :src="item.coverUrl"
                        :vClass="momentsResourceList.length === 1 ? 'eed' : 'uz'"
                    ></a>
                    <a src="wx/e98b" vClass="ea"></a>
                </block>

                <v class="eee" v-if="momentsResourceList.length > 9 && index == 8">
                    <v class="eef">+{{ momentsResourceList.length - 9 }}</v>
                </v>

                <v
                    @tap.native.stop.prevent="handleSelect($event, { index })"
                    :class="'gu ' + (momentsResourceList.length === 1 ? 'eeg' : '') + ' ' + (selectedMap[item.url] ? 'gv' : '')"
                    :data-index="index"
                    v-else-if="showSelect"
                ></v>
            </j>
        </v>
        <m8
            enableWXPreview
            @close="setDataBooleanChange($event, { path: 'showMediaPreviewer' })"
            :current="previewIndex"
            data-path="showMediaPreviewer"
            :sources="momentsImgaes"
            v-if="showMediaPreviewer"
        ></m8>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import m8 from '../c/a';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    b: [e.a],
    p: {
        momentsResourceList: [4, []],
        isFeedsItemDetail: [2, false],
        index: [1, 0],
        showSelect: [2, false],
        selectedMap: [3, {}]
    },
    d: {
        showMediaPreviewer: false,
        momentsImgaes: [],
        previewIndex: 0
    },
    m: {
        handlePreviewImg(t) {
            var { index: i } = (0, e.g)(t);
            var { momentsResourceList: r } = this;
            this.t('handlePreview');
            this.s({
                showMediaPreviewer: true,
                previewIndex: i,
                momentsImgaes: r.map((e) => {
                    var { url: t, type: i, coverUrl: r } = e;
                    return 1 === i
                        ? {
                              url: t,
                              type: 'video',
                              poster: r
                          }
                        : {
                              url: t,
                              type: 'image'
                          };
                })
            });
        },
        handleSelect(t) {
            var { index: i } = (0, e.g)(t);
            this.t('handleSelect', {
                idx: i,
                index: this.index
            });
        }
    }
});
</script>
<style>
.uz {
    height: 100%;
    width: 100%;
}
.eea {
    display: flex;
    flex-wrap: wrap;
    max-width: 600rpx;
}
.eea .eeb {
    margin-bottom: 12rpx;
    margin-right: 12rpx;
}
.eea .eec {
    height: 188rpx;
    width: 188rpx;
}
.eea .eed {
    max-height: 388rpx;
    max-width: 388rpx;
}
.eea .ea {
    height: 82rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 82rpx;
}
.eea .eee {
    align-items: center;
    background: hsla(0, 0%, 4%, 0.549);
    display: flex;
    flex-direction: row;
    height: 188rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    top: 0;
    width: 188rpx;
}
.eea .eee .eef {
    color: #fff;
    font-size: 40rpx;
}
.eea .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fe25.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 56rpx;
    height: 56rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 56rpx;
    z-index: 11;
}
.eea .gu.eeg {
    height: 72rpx;
    width: 72rpx;
}
.eea .gu.gv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d7c4.png.slim.png');
}
</style>
