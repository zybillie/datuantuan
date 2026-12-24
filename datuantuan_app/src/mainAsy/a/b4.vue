<template>
    <view>
        <v @touchmove.native.stop.prevent="emptyFunction" :class="'zy ' + (show ? 'h4' : '')">
            <v @tap.native.stop.prevent="switchGuidePanel" class="h5">
                <v @tap.native.stop.prevent="emptyFunction">
                    <g lazyLoad externalClass="ih" mode="widthFix" :src="guideSrc"></g>
                    <button @tap.stop.prevent="goToSetting" class="b-" style="width: 512rpx">去设置</button>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    p: {
        show: [2, false],
        guideSrc: [
            0,
            (0, e.u)('wx/4b87'),
            function (e) {
                if (e) {
                    this.s({
                        subscribeBizData: {
                            groupUserNo: e
                        }
                    });
                }
            }
        ]
    },
    d: {
        SUBSCRIBE_STATUS: e.cl
    },
    templateList: [],
    lifetimes: {
        created() {
            this.templateList = [];
        }
    },
    m: {
        emptyFunction() {},
        switchGuidePanel() {
            var t = !this.show;
            this.t('changeSubscribeGuide', {
                showSubscribeGuide: t
            });
            if (t) {
                this.$impr({
                    page_el_sn: e.dG.resubscribeGuidePanelBlock
                });
            }
        },
        setTemplateList(e) {
            this.templateList = e;
        },
        goToSetting() {
            e.w.openSetting();
        }
    }
});
</script>
<style>
.zy {
    align-items: center;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: center;
    left: 0;
    opacity: 0;
    position: fixed;
    top: 0;
    transition: opacity 0.3s;
    visibility: hidden;
    width: 100%;
    z-index: 999999;
}
.zy.h4 {
    opacity: 1;
    visibility: visible;
}
.zy .h5 {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: center;
    width: 100%;
}
.zy .h5 .b- {
    background: #07c160;
    border-radius: 4px;
    color: #fff;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 24rpx;
    text-align: center;
    width: 520rpx;
}
.zy .h5 .ih {
    width: 512rpx;
}
</style>
