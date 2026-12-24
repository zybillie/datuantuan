<template>
    <view>
        <a
            @tap.native.stop.prevent="handleTap"
            :externalStyle="adjustWidthRpx ? 'width:' + adjustWidthRpx + 'rpx;' : ''"
            :mode="adjustWidthRpx ? 'aspectFill' : 'heightFix'"
            :src="item.src"
            vClass="bwm external-class"
            v-if="item.asImage"
        ></a>
        <a externalStyle="width: 146.54rpx" :src="item.iconV2" vClass="bwm external-class" v-else-if="item.specialTagStyle === 2"></a>
        <v
            @tap.native.stop.prevent="handleTap"
            :class="'a02 external-class ' + (item.iconV2 ? 'bwo' : '')"
            :style="item.colorV2 ? 'color: ' + item.colorV2 + ';' : ''"
            v-else-if="item.titleV2"
        >
            <v class="bwp" :style="'border-color: ' + item.colorV2 + ';'" v-if="item.colorV2"></v>
            <a :src="item.iconV2" vClass="bwq" v-if="item.iconV2"></a>
            {{ item.titleV2 }}
            <v class="d" :style="item.arrowStyle" v-if="item.bindClick"></v>
        </v>
        <a :externalStyle="item.style" mode="heightFix" :src="item.imgUrl" vClass="a02 bwn external-class" v-else-if="item.imgUrl"></a>
        <v
            @tap.native.stop.prevent="handleTap($event, { idx: index })"
            :class="'a02 a1n external-class ' + (item.bgImg ? 'bwr' : '')"
            :data-idx="index"
            :style="
                'background-color: ' +
                (item.backgroundColor ? item.backgroundColor : 'rgba(7,193,96,0.1)') +
                '; color: ' +
                (item.titleColor ? item.titleColor : '#07C160') +
                '; ' +
                (item.bgImg ? 'background-image: url(+item.bgImg+);' : '')
            "
            v-else
        >
            <a mode="heightFix" :src="item.icon" vClass="bws" v-if="item.icon"></a>
            {{ item.title }}
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    externalClasses: ['external-class'],
    p: {
        item: [
            3,
            [],
            function (t) {
                var { width: a, height: i } = t || {};
                if (a && i) {
                    var e = (a / i) * 32;
                    this.s({
                        adjustWidthRpx: e
                    });
                }
            }
        ]
    },
    d: {
        adjustWidthRpx: 0
    },
    m: {
        handleTap() {
            var { onClick: t } = this.item;
            if (t) {
                t();
            }
        }
    }
});
</script>
<style>
.bwm {
    display: block;
    max-width: 178rpx;
}
.a02,
.bwm {
    height: 32rpx;
}
.a02 {
    align-items: center;
    display: flex;
    flex-wrap: nowrap;
    font-size: 24rpx;
    line-height: 1;
    max-width: 554rpx;
    overflow: hidden;
    padding: 8rpx;
    position: relative;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a02.bwn {
    max-width: auto;
    padding: 0;
}
.a02.bwo {
    padding: 4rpx 4rpx 4rpx 36rpx;
}
.a02 .bwp {
    border: 1px solid transparent;
    border-radius: 4rpx;
    bottom: 0;
    right: 0;
}
.a02 .bwp,
.a02 .bwq {
    left: 0;
    position: absolute;
    top: 0;
}
.a02 .bwq {
    height: 32rpx;
    width: 32rpx;
}
.a02 .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a0f9.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 16rpx;
    margin-left: 4rpx;
    margin-right: 4rpx;
    width: 8rpx;
}
.a1n {
    border-radius: 4rpx;
    padding: 4rpx 8rpx;
}
.a1n.bwr {
    background-repeat: no-repeat;
    background-size: 100%;
}
.a1n .bws {
    height: 24rpx;
    margin-right: 4rpx;
    width: 24rpx;
}
</style>
