<template>
    <view>
        <v class="gkt">
            <v class="gjo">
                <v class="t">团购推荐</v>
                <v @tap.native="UU" class="ezc"></v>
            </v>
            <v class="e9e" v-if="recoActivity && recoActivity.activityNo">
                <v class="tr">
                    <v class="cln">{{ recoActivity.activityTitle }}</v>
                    <v class="gku">
                        <v class="ep">
                            <text class="eo">¥</text>
                            <text class="g5">{{ recoActivity.goodsPriceRange }}</text>
                        </v>
                        <v class="ad3">{{ recoActivity.createTime }}</v>
                    </v>
                    <v class="clo">
                        <v class="a0i" v-for="(item, index) in recoActivity.goodsPicList" :key="index">
                            <g externalClass="aco" mode="aspectFill" :src="item.picUrl"></g>

                            <g externalClass="ea" :src="ICON_PLAY" v-if="item.type === FEEDS_IMG_DISPLAY_TYPE.VIDEO_COVER_NO_ICON && item.picUrl"></g>
                        </v>
                    </v>
                </v>
                <v class="h2f">
                    <v @tap.native="H2" class="h2g">删除</v>
                    <v @tap.native="fJ" class="h2g">更换为其他团购</v>
                    <v @tap.native="UV" class="h2g" v-if="hasRecoTopicAct">更换为专题团</v>
                </v>
            </v>
            <v class="h2e" v-else-if="recoTopicActivity && recoTopicActivity.activityTopicNo">
                <ny :item="recoTopicActivity"></ny>
                <v class="h2f">
                    <v @tap.native="H1" class="h2g">删除</v>
                    <v @tap.native="fJ" class="h2g" v-if="hasRecoAct">更换为团购</v>
                    <v @tap.native="UV" class="h2g">更换为其他专题团</v>
                </v>
            </v>
            <v class="h2h" v-else-if="hasRecoAct || hasRecoTopicAct">
                <v @tap.native="fJ" :class="'a1a ' + (hasRecoTopicAct ? '' : 'h2i')" v-if="hasRecoAct">
                    <v class="ax3"></v>
                    选择团购
                </v>
                <v @tap.native="UV" :class="'a1a ' + (hasRecoAct ? '' : 'h2i')" v-if="hasRecoTopicAct">
                    <v class="ax3"></v>
                    选择专题团
                </v>
            </v>
            <v class="h2j" v-else>暂无可用团购或专题团</v>
        </v>
    </view>
</template>

<script>
import ny from '../../../$/eu';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
(0, t.p)({
    p: {
        hasRecoAct: [2, false],
        recoActivity: [3, {}],
        hasRecoTopicAct: [2, false],
        recoTopicActivity: [3, {}]
    },
    d: {
        FEEDS_IMG_DISPLAY_TYPE: t.a0,
        ICON_PLAY: (0, t.u)('wx/3138')
    },
    m: {
        UU() {
            this.$showModal({
                content: '团员收到优惠券后，系统会推荐团员浏览这个团；暂无推荐团购时，会推荐团长浏览团长主页',
                showCancel: false,
                confirmText: '知道了',
                isInPage: true
            });
        },
        H2() {
            this.t('recoActivityChange', {
                recoActivity: null
            });
        },
        fJ() {
            var i;
            var c;
            var e;
            var { activityNo: n } = this.recoActivity || {};
            null === (i = this.$currentPage) ||
                void 0 === i ||
                i.$eventChannel.emitPromise(263, {
                    activityNoList: n ? [n] : []
                });
            null === (c = this.$currentPage) || void 0 === c || c.$eventChannel.cancel(264);
            null === (e = this.$currentPage) ||
                void 0 === e ||
                e.$eventChannel.once(264, (t) => {
                    var { activityList: i = [] } = t;
                    var c = i[0];
                    if (c) {
                        this.H1();
                        this.t('recoActivityChange', {
                            recoActivity: c
                        });
                    }
                });
            (0, t.O)({
                url: t.L.crmSelectActivity
            });
        },
        H1() {
            this.t('recoTopicActivityChange', {
                recoTopicActivity: null
            });
        },
        UV() {
            var i;
            var c;
            var e;
            var { activityTopicNo: n } = this.recoTopicActivity || {};
            null === (i = this.$currentPage) ||
                void 0 === i ||
                i.$eventChannel.emitPromise(263, {
                    isTopicActivity: true,
                    activityNoList: n ? [n] : []
                });
            null === (c = this.$currentPage) || void 0 === c || c.$eventChannel.cancel(264);
            null === (e = this.$currentPage) ||
                void 0 === e ||
                e.$eventChannel.once(264, (t) => {
                    var { activityList: i = [] } = t;
                    var c = i[0];
                    if (c) {
                        this.H2();
                        this.t('recoTopicActivityChange', {
                            recoTopicActivity: c
                        });
                    }
                });
            (0, t.O)({
                url: t.L.crmSelectActivity
            });
        }
    }
});
</script>
<style>
.gkt {
    background-color: #fff;
    line-height: 1;
    margin-top: 24rpx;
}
.gkt .gjo {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
    position: relative;
}
.gkt .gjo .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.gkt .gjo .ezc {
    position: relative;
}
.gkt .gjo .ezc::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.gkt .gjo .ezc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0819.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 4rpx;
    width: 32rpx;
}
.gkt .e9e {
    padding: 32rpx;
}
.gkt .e9e .tr {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    padding: 32rpx;
}
.gkt .e9e .tr .cln {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 48rpx;
    line-height: 1.5;
    margin: -12rpx 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gkt .e9e .tr .gku {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 16rpx 0 10rpx;
}
.gkt .e9e .tr .ep {
    color: #ff6722;
    font-family: ktt-number;
}
.gkt .e9e .tr .ep .eo {
    font-weight: 28rpx;
}
.gkt .e9e .tr .ep .g5 {
    font-size: 40rpx;
    font-weight: 700;
}
.gkt .e9e .tr .ad3 {
    color: #9c9c9c;
    font-size: 26rpx;
}
.gkt .e9e .tr .clo {
    align-items: center;
    display: flex;
}
.gkt .e9e .tr .a0i {
    height: 200rpx;
    width: 200rpx;
}
.gkt .e9e .tr .a0i:not(:first-child) {
    margin-left: 12rpx;
}
.gkt .e9e .tr .a0i {
    border-radius: 8rpx;
    overflow: hidden;
    position: relative;
}
.gkt .e9e .tr .a0i::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.gkt .e9e .tr .a0i .aco {
    display: block;
    height: 100%;
    width: 100%;
}
.gkt .e9e .tr .a0i .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
.gkt .h2e {
    padding: 32rpx;
}
.gkt .h2f {
    justify-content: flex-end;
    margin-top: 32rpx;
}
.gkt .h2f,
.gkt .h2f .h2g {
    align-items: center;
    display: flex;
}
.gkt .h2f .h2g {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    min-width: 120rpx;
    padding: 0 16rpx;
}
.gkt .h2f .h2g:not(:last-child) {
    margin-right: 24rpx;
}
.gkt .h2h {
    justify-content: space-between;
    padding: 32rpx;
}
.gkt .h2h,
.gkt .h2h .a1a {
    align-items: center;
    display: flex;
}
.gkt .h2h .a1a {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    flex-grow: 1;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    min-width: 316rpx;
}
.gkt .h2h .a1a:not(:last-child) {
    margin-right: 24rpx;
}
.gkt .h2h .a1a.h2i {
    width: 100%;
}
.gkt .h2h .a1a .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3249.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.gkt .h2j {
    color: #9c9c9c;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
    padding: 0 32rpx;
}
</style>
