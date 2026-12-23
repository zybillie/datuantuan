<template>
    <view>
        <v class="gm">
            <a @imgLoadFinish="imgLoadFinish" @tap.native="handlePreviewImage" mode="aspectFill" :src="url"></a>
            <v class="k2" v-if="showMask">
                <a @tap.native="handlePreviewImage" src="wx/d7b5" vClass="k3"></a>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    p: {
        item: [3, {}],
        url: [0, '']
    },
    d: {
        showMask: true
    },
    m: {
        handlePreviewImage() {
            var { url: r = '', item: i = {} } = this;
            var { imgUrlList: a = [] } = i;
            e.w
                .previewImage({
                    urls: a,
                    current: r
                })
                .catch((e) => {});
        },
        imgLoadFinish() {
            this.s({
                showMask: false
            });
        }
    }
});
</script>
<style>
.gm {
    display: inline-block;
    height: 100%;
    position: relative;
    width: 100%;
}
.gm .k2 {
    align-items: center;
    background-color: #fff;
    bottom: 0;
    display: flex;
    justify-content: center;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.gm .k2 .k3 {
    animation: loading-animation-imageWithLoadMask 1s linear 0s infinite;
    height: 40rpx !important;
    width: 40rpx !important;
}
@keyframes loading-animation-imageWithLoadMask {
    0% {
        transform: rotateZ(0deg);
    }
    100% {
        transform: rotateZ(1turn);
    }
}
</style>
