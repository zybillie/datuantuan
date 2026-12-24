<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="btnContent" v-if="false">
            <v class="a1t" :style="'height:' + lineHeightRpx * (line - 1) + 'rpx;'" v-if="!isExpend"></v>
            <v @tap.native.stop.prevent="oY" :class="'zs __' + 'to-expend' + ' ' + (!$appData.isAndroid && !isExpend ? 'a1w' : '')" :style="'color: ' + color">
                <v class="a1u" v-if="isExpend">
                    <text class="a1v">收起</text>
                    <v class="x0" v-if="showArrow"></v>
                </v>
                <v class="a1u" v-else>
                    <text class="a1v">展开</text>
                    <v class="hy" v-if="showArrow"></v>
                </v>
            </v>
        </block>
        <v class="apw">
            <v
                :class="'a1s ' + (!isExpend && $appData.isAndroid ? 'ellipsis' : '')"
                :style="tools.computeRootStyle(fontSizeRpx, lineHeightRpx, color, isExpend, line, breakAll, $appData.isAndroid)"
            >
                <!-- parse <template is="btnContent" :data="{btnClass:'to-expend',isExpend:isExpend,showArrow:showArrow,lineHeightRpx:lineHeightRpx,line:line,isAndroid:$appData.isAndroid,color:color}" v-if="showExpendBtn&&!isExpend"></template> -->
                <block name="btnContent" v-if="showExpendBtn && !isExpend">
                    <v class="a1t" :style="'height:' + lineHeightRpx * (line - 1) + 'rpx;'" v-if="!isExpend"></v>
                    <v @tap.native.stop.prevent="oY" :class="'zs __' + 'to-expend' + ' ' + (!$appData.isAndroid && !isExpend ? 'a1w' : '')" :style="'color: ' + color">
                        <v class="a1u" v-if="isExpend">
                            <text class="a1v">收起</text>
                            <v class="x0" v-if="showArrow"></v>
                        </v>
                        <v class="a1u" v-else>
                            <text class="a1v">展开</text>
                            <v class="hy" v-if="showArrow"></v>
                        </v>
                    </v>
                </block>
                <!-- parse <template is="btnContent" :data="{btnClass:'expended',isExpend:isExpend,showArrow:showArrow,lineHeightRpx:lineHeightRpx,line:line,isAndroid:$appData.isAndroid,color:color}" v-if="showExpendBtn&&isExpend"></template> -->
                <block name="btnContent" v-if="false" v-if="showExpendBtn && isExpend">
                    <v class="a1t" :style="'height:' + lineHeightRpx * (line - 1) + 'rpx;'" v-if="!isExpend"></v>
                    <v @tap.native.stop.prevent="oY" :class="'zs __' + 'to-expend' + ' ' + (!$appData.isAndroid && !isExpend ? 'a1w' : '')" :style="'color: ' + color">
                        <v class="a1u" v-if="isExpend">
                            <text class="a1v">收起</text>
                            <v class="x0" v-if="showArrow"></v>
                        </v>
                        <v class="a1u" v-else>
                            <text class="a1v">展开</text>
                            <v class="hy" v-if="showArrow"></v>
                        </v>
                    </v>
                </block>
                <v class="a1x">
                    <v class="d4">
                        <block v-if="content">
                            <block v-if="breakAll">{{ content }}</block>
                            <text v-else>{{ content }}</text>
                        </block>
                        <slot name="content" v-else></slot>
                    </v>
                    <!-- parse <template is="btnContent" :data="{btnClass:'expended-blank',isExpend:isExpend,showArrow:showArrow,lineHeightRpx:lineHeightRpx,line:line,isAndroid:$appData.isAndroid,color:color}" v-if="showExpendBtn&&isExpend"></template> -->
                    <block name="btnContent" v-if="false" v-if="showExpendBtn && isExpend">
                        <v class="a1t" :style="'height:' + lineHeightRpx * (line - 1) + 'rpx;'" v-if="!isExpend"></v>
                        <v @tap.native.stop.prevent="oY" :class="'zs __' + 'to-expend' + ' ' + (!$appData.isAndroid && !isExpend ? 'a1w' : '')" :style="'color: ' + color">
                            <v class="a1u" v-if="isExpend">
                                <text class="a1v">收起</text>
                                <v class="x0" v-if="showArrow"></v>
                            </v>
                            <v class="a1u" v-else>
                                <text class="a1v">展开</text>
                                <v class="hy" v-if="showArrow"></v>
                            </v>
                        </v>
                    </block>
                </v>
            </v>
            <v class="ae2">
                <v
                    class="a1s"
                    id="observer-root"
                    :style="tools.computeRootStyle(fontSizeRpx, lineHeightRpx, color, false, line, breakAll, $appData.isAndroid) + 'height:' + lineHeightRpx * line + 'rpx;'"
                >
                    <v class="a1x">
                        <v class="d4">
                            <block v-if="content">
                                <block v-if="breakAll">{{ content }}</block>
                                <text v-else>{{ content }}</text>
                            </block>
                            <slot name="content-observer" v-else></slot>
                            <text class="ej" id="observer-end">.</text>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    options: {
        multipleSlots: true
    },
    p: {
        content: [0, ''],
        fontSizeRpx: [1, 28],
        lineHeightRpx: [1, 40],
        color: [0, '#58595B'],
        line: [1, 2],
        showArrow: [2, true],
        breakAll: [2, true]
    },
    d: {
        isExpend: false,
        showExpendBtn: true
    },
    contentObserver: null,
    lifetimes: {
        attached() {
            this.init();
        },
        detached() {
            var e;
            var t;
            null === (t = null === (e = this.contentObserver) || void 0 === e ? void 0 : e.disconnect) || void 0 === t || t.call(e);
        }
    },
    m: {
        init() {
            this.contentObserver = this.createIntersectionObserver({
                initialRatio: 0,
                thresholds: [0, 1]
            });
            this.contentObserver.relativeTo('#observer-root');
            this.contentObserver.observe('#observer-end', (e) => {
                var { intersectionRatio: t } = e || {};
                var i = t <= 0.5;
                if (i !== this.showExpendBtn) {
                    this.s({
                        isExpend: false,
                        showExpendBtn: i
                    });
                }
            });
        },
        oY() {
            if (this.showExpendBtn) {
                this.s({
                    isExpend: !this.isExpend
                });
            }
        }
    }
});
</script>
<style>
.hy,
.x0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9048.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    width: 32rpx;
}
.x0 {
    transform: rotateZ(180deg);
}
.a1s,
.apw {
    position: relative;
    width: 100%;
}
.a1s {
    overflow: hidden;
}
.a1s.ellipsis {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    display: -webkit-box;
    text-overflow: ellipsis;
    white-space: normal;
}
.a1s .a1t {
    float: right;
}
.a1s .zs {
    margin-left: 16rpx;
}
.a1s .zs.__to-expend {
    clear: both;
    display: inline;
    float: right;
}
.a1s .zs.__expended {
    bottom: 0;
    margin-left: 0;
    position: absolute;
    right: 0;
}
.a1s .zs.__expended-blank {
    display: inline-block;
    opacity: 0;
    pointer-events: none;
}
.a1s .zs .a1u {
    align-items: center;
    display: flex;
}
.a1s .zs .a1u .a1v {
    color: #9c9c9c;
}
.a1s .zs.a1w {
    margin-left: 0;
}
.a1s .zs.a1w .a1u:before {
    content: '...';
    margin-right: 16rpx;
}
.a1s .a1x {
    pointer-events: none;
}
.a1s .a1x .d4 {
    display: inline;
}
.a1s .a1x .d4 .ej {
    position: absolute;
    right: 0;
}
.ae2 {
    opacity: 0;
    pointer-events: none;
    position: absolute;
    width: 100%;
}
@import '@/activityAsy/$/es.css';
</style>
