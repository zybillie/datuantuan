<template>
    <view>
        <c @close="pK" :exClsBgClass="isTransparentBg ? 'acg' : ''" :showClose="false" styles="width: 100%; height: 100%;" v-if="visible">
            <page-meta pageStyle="overflow: hidden"></page-meta>
            <v @tap.native="pK" class="acd">
                <view
                    v-if="index === step"
                    :style="'position: absolute; left: 0; right: 0; ' + stepUtil.getPosition(windowHeight, tabBarPage ? 0 : $appData.areaBottom, item, marginGap)"
                    v-for="(item, index) in imgList"
                    :key="index"
                >
                    <a
                        :externalStyle="
                            'width: ' +
                            (item.fullScreen ? '100vw' : item.width ? item.width + 'rpx' : '100%') +
                            ';' +
                            (item.fullScreen ? 'height: 100vh;' : '') +
                            'margin-top: ' +
                            (item.marginTop || 0) +
                            'rpx;margin-bottom: ' +
                            (item.marginBottom || 0) +
                            'rpx; margin-left: ' +
                            (item.left ? item.left + 'rpx' : 'auto')
                        "
                        :mode="item.fullScreen ? 'contain' : 'widthFix'"
                        :src="useSmall && item.smallUrl ? item.smallUrl : item.url"
                        vClass="ace"
                    ></a>
                </view>
            </v>
            <cover-view @tap.stop.prevent="pK" class="acf"></cover-view>
        </c>
    </view>
</template>

<script>
import c from '../b4/e/a';
import a from '../bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    p: {
        imgList: [4, []],
        visible: [2, false],
        isTransparentBg: [2, false],
        marginGap: [1, 24],
        tabBarPage: [2, false],
        overHeader: [2, true]
    },
    d: {
        step: 0,
        windowHeight: (0, e.ab)((0, e.k)((0, e.b4)() || {}, 'windowHeight') || 1136),
        useSmall: (0, e.ab)((0, e.k)((0, e.b4)() || {}, 'windowHeight') || 1136) < 1334
    },
    m: {
        handleClose() {
            this.s({
                visible: false
            });
        },
        pK() {
            var { imgList: e, step: i } = this;
            if (e.length - 1 > i) {
                this.s({
                    step: i + 1
                });
                this.t('change', i + 1);
            } else {
                this.t('end');
                this.handleClose();
            }
        }
    }
});
</script>
<style></style>
