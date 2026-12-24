<template>
    <view>
        <v class="buw" :style="'left: ' + screenWidthHf + '; top: ' + screenHeightHf + ';'" v-if="showLoadingToast">
            <a :src="imgUtil.getCDNImgURL('wx/201c')" vClass="k3"></a>
            <a :src="imgUtil.getCDNImgURL('wx/f692')" vClass="buz"></a>
            <v class="m2">{{ title }}…</v>
        </v>
    </view>
</template>

<script>
import a from '../../bv/e';
var i = require('../../../c');
var { screenHeight: e, screenWidth: t } = (0, i.b4)();
(0, i.dY)({
    properties: {},
    data: {
        title: '加载中',
        screenHeightHf: e ? ((0, i.dZ)(e || 0) / 2).toFixed(0) + 'rpx' : '50vh',
        screenWidthHf: t ? ((0, i.dZ)(t || 0) / 2).toFixed(0) + 'rpx' : '50vw',
        showLoadingToast: false
    },
    showLoadingTimer: null,
    created() {
        this.showLoadingTimer = null;
    },
    methods: {
        showLoading(i) {
            var { title: e = '加载中', delay: t = 1000 } = i;
            this.showLoadingTimer = setTimeout(() => {
                this.setData({
                    showLoadingToast: true
                });
            }, t);
            this.setData({
                title: e
            });
        },
        hideLoading() {
            if (this.showLoadingTimer) {
                clearTimeout(this.showLoadingTimer);
            }
            this.showLoadingTimer = null;
            this.setData({
                showLoadingToast: false
            });
        }
    }
});
</script>
<style></style>
