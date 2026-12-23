<template>
    <view>
        <v class="fgk" :style="'height: ' + height + 'rpx; background-color: ' + backgroundColor">
            <v :class="'fgg ' + (hasSafeBottom ? 'fgl' : '')" :style="'padding-left: ' + padding + 'px; padding-right: ' + padding + 'px;'">
                <v
                    @tap.native="insertEmoji($event, { idx: index })"
                    class="fgh"
                    :data-idx="index"
                    :style="'padding-right: ' + ((index + 1) % perLine ? extraPadding : 0) + 'px'"
                    v-for="(item, index) in emotions"
                    :key="index"
                >
                    <v :class="'fgi __' + item.style" :style="'background-image: url(' + source + ');'"></v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
require('../../../n/bh/a');
var t = require('../../c');
(0, e.p)({
    options: {
        addGlobalClass: true,
        pureDataPattern: /^_/
    },
    p: {
        padding: [1, 15],
        backgroundColor: [0, '#f9f9f9'],
        showSend: [2, true],
        showDel: [2, true],
        showHistory: [2, true],
        height: [1, 300],
        source: [0, '']
    },
    d: {
        history: [],
        emotions: t.e,
        extraPadding: 0,
        perLine: 0
    },
    lifetimes: {
        attached: function () {
            var t = this.padding;
            var i = (0, e.b4)();
            var o = i.windowWidth;
            var n = Math.floor((o - 2 * t) / 45);
            var a = Math.floor((o - 2 * t - 40 * n) / (n - 1));
            this.s({
                perLine: n,
                extraPadding: a,
                hasSafeBottom: i.model.indexOf('iPhone X') >= 0
            });
        }
    },
    m: {
        getEmojiNames: function () {
            return t.a;
        },
        parseEmoji: t.p,
        insertEmoji: function (e) {
            var t = this;
            var i = e.currentTarget.dataset.idx;
            var o = t.emotions[i].cn;
            this.LRUCache(t.history, t.perLine, i);
            this.s({
                history: t.history
            });
            this.t('insertemoji', {
                emotionName: o
            });
        },
        deleteEmoji: function () {
            this.t('delemoji');
        },
        send: function () {
            this.t('send');
        },
        LRUCache: function (e, t, i) {
            var o = e.indexOf(i);
            if (o >= 0) {
                e.splice(o, 1);
                e.unshift(i);
            } else {
                if (e.length < t) {
                    e.push(i);
                } else {
                    if (e.length === t) {
                        e[t - 1] = i;
                    }
                }
            }
        }
    }
});
</script>
<style>
.__e2_02,
.__e2_04,
.__e2_05,
.__e2_06,
.__e2_09,
.__e2_11,
.__e2_12,
.__e2_14,
.__smiley_0,
.__smiley_1,
.__smiley_10,
.__smiley_11,
.__smiley_12,
.__smiley_13,
.__smiley_14,
.__smiley_15,
.__smiley_17,
.__smiley_18,
.__smiley_19,
.__smiley_2,
.__smiley_20,
.__smiley_21,
.__smiley_22,
.__smiley_23,
.__smiley_25,
.__smiley_26,
.__smiley_27,
.__smiley_28,
.__smiley_29,
.__smiley_3,
.__smiley_30,
.__smiley_31,
.__smiley_313,
.__smiley_314,
.__smiley_315,
.__smiley_316,
.__smiley_317,
.__smiley_318,
.__smiley_319,
.__smiley_32,
.__smiley_320,
.__smiley_321,
.__smiley_322,
.__smiley_33,
.__smiley_34,
.__smiley_36,
.__smiley_37,
.__smiley_38,
.__smiley_39,
.__smiley_4,
.__smiley_40,
.__smiley_41,
.__smiley_42,
.__smiley_44,
.__smiley_45,
.__smiley_46,
.__smiley_47,
.__smiley_48,
.__smiley_49,
.__smiley_5,
.__smiley_50,
.__smiley_51,
.__smiley_52,
.__smiley_54,
.__smiley_55,
.__smiley_56,
.__smiley_57,
.__smiley_6,
.__smiley_60,
.__smiley_61,
.__smiley_62,
.__smiley_63,
.__smiley_64,
.__smiley_65,
.__smiley_66,
.__smiley_67,
.__smiley_68,
.__smiley_7,
.__smiley_70,
.__smiley_74,
.__smiley_75,
.__smiley_76,
.__smiley_78,
.__smiley_79,
.__smiley_8,
.__smiley_80,
.__smiley_81,
.__smiley_82,
.__smiley_83,
.__smiley_84,
.__smiley_85,
.__smiley_89,
.__smiley_9,
.__smiley_92,
.__smiley_93,
.__smiley_94,
.__smiley_95,
.__u1F381,
.__u1F389,
.__u1F47B,
.__u1F4AA,
.__u1F602,
.__u1F604,
.__u1F612,
.__u1F614,
.__u1F61D,
.__u1F631,
.__u1F633,
.__u1F637,
.__u1F64F {
    background-repeat: no-repeat;
    display: inline-block;
}
.__e2_02 {
    background-position: -66px 0;
}
.__e2_02,
.__e2_04 {
    height: 64px;
    width: 64px;
}
.__e2_04 {
    background-position: -462px -396px;
}
.__e2_05 {
    background-position: 0-66px;
}
.__e2_05,
.__e2_06 {
    height: 64px;
    width: 64px;
}
.__e2_06 {
    background-position: -66px -66px;
}
.__e2_09 {
    background-position: -132px 0;
}
.__e2_09,
.__e2_11 {
    height: 64px;
    width: 64px;
}
.__e2_11 {
    background-position: -132px -66px;
}
.__e2_12 {
    background-position: 0-132px;
}
.__e2_12,
.__e2_14 {
    height: 64px;
    width: 64px;
}
.__e2_14 {
    background-position: -66px -132px;
}
.__smiley_0 {
    background-position: -132px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_1 {
    background-position: -660px -594px;
    height: 64px;
    width: 63px;
}
.__smiley_10 {
    background-position: -198px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_11 {
    background-position: -198px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_12 {
    background-position: 0-198px;
    height: 64px;
    width: 64px;
}
.__smiley_13 {
    background-position: -66px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_14 {
    background-position: -132px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_15 {
    background-position: -198px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_17 {
    background-position: -264px 0;
    height: 64px;
    width: 64px;
}
.__smiley_18 {
    background-position: -264px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_19 {
    background-position: -264px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_2 {
    background-position: -264px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_20 {
    background-position: 0-264px;
    height: 64px;
    width: 64px;
}
.__smiley_21 {
    background-position: -66px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_22 {
    background-position: -132px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_23 {
    background-position: -198px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_25 {
    background-position: -264px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_26 {
    background-position: -330px 0;
    height: 64px;
    width: 64px;
}
.__smiley_27 {
    background-position: -330px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_28 {
    background-position: -330px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_29 {
    background-position: -330px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_3 {
    background-position: -330px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_30 {
    background-position: 0-330px;
    height: 64px;
    width: 64px;
}
.__smiley_31 {
    background-position: -66px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_313 {
    background-position: -132px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_314 {
    background-position: -198px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_315 {
    background-position: -264px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_316 {
    background-position: -330px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_317 {
    background-position: -396px 0;
    height: 64px;
    width: 64px;
}
.__smiley_318 {
    background-position: -396px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_319 {
    background-position: -396px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_32 {
    background-position: -396px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_320 {
    background-position: -396px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_321 {
    background-position: -396px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_322 {
    background-position: 0-396px;
    height: 64px;
    width: 64px;
}
.__smiley_33 {
    background-position: -66px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_34 {
    background-position: -132px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_36 {
    background-position: -198px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_37 {
    background-position: -264px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_38 {
    background-position: -330px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_39 {
    background-position: -396px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_4 {
    background-position: -462px 0;
    height: 64px;
    width: 64px;
}
.__smiley_40 {
    background-position: -462px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_41 {
    background-position: -462px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_42 {
    background-position: -462px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_44 {
    background-position: -462px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_45 {
    background-position: -462px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_46 {
    background-position: 0 0;
    height: 64px;
    width: 64px;
}
.__smiley_47 {
    background-position: 0-462px;
    height: 64px;
    width: 64px;
}
.__smiley_48 {
    background-position: -66px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_49 {
    background-position: -132px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_5 {
    background-position: -198px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_50 {
    background-position: -264px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_51 {
    background-position: -330px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_52 {
    background-position: -396px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_54 {
    background-position: -462px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_55 {
    background-position: -528px 0;
    height: 64px;
    width: 64px;
}
.__smiley_56 {
    background-position: -528px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_57 {
    background-position: -528px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_6 {
    background-position: -528px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_60 {
    background-position: -528px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_61 {
    background-position: -528px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_62 {
    background-position: -528px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_63 {
    background-position: -528px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_64 {
    background-position: 0-528px;
    height: 64px;
    width: 64px;
}
.__smiley_65 {
    background-position: -66px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_66 {
    background-position: -132px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_67 {
    background-position: -198px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_68 {
    background-position: -264px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_7 {
    background-position: -330px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_70 {
    background-position: -396px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_74 {
    background-position: -462px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_75 {
    background-position: -528px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_76 {
    background-position: -594px 0;
    height: 64px;
    width: 64px;
}
.__smiley_78 {
    background-position: -594px -66px;
    height: 64px;
    width: 64px;
}
.__smiley_79 {
    background-position: -594px -132px;
    height: 64px;
    width: 64px;
}
.__smiley_8 {
    background-position: -594px -198px;
    height: 64px;
    width: 64px;
}
.__smiley_80 {
    background-position: -594px -264px;
    height: 64px;
    width: 64px;
}
.__smiley_81 {
    background-position: -594px -330px;
    height: 64px;
    width: 64px;
}
.__smiley_82 {
    background-position: -594px -396px;
    height: 64px;
    width: 64px;
}
.__smiley_83 {
    background-position: -594px -462px;
    height: 64px;
    width: 64px;
}
.__smiley_84 {
    background-position: -594px -528px;
    height: 64px;
    width: 64px;
}
.__smiley_85 {
    background-position: 0-594px;
    height: 64px;
    width: 64px;
}
.__smiley_89 {
    background-position: -66px -594px;
    height: 64px;
    width: 64px;
}
.__smiley_9 {
    background-position: -132px -594px;
    height: 64px;
    width: 64px;
}
.__smiley_92 {
    background-position: -198px -594px;
    height: 64px;
    width: 64px;
}
.__smiley_93 {
    background-position: -264px -594px;
    height: 64px;
    width: 64px;
}
.__smiley_94 {
    background-position: -330px -594px;
    height: 64px;
    width: 64px;
}
.__smiley_95 {
    background-position: -396px -594px;
    height: 64px;
    width: 64px;
}
.__u1F381 {
    background-position: -462px -594px;
}
.__u1F381,
.__u1F389 {
    height: 64px;
    width: 64px;
}
.__u1F389 {
    background-position: -528px -594px;
}
.__u1F47B {
    background-position: -594px -594px;
}
.__u1F47B,
.__u1F4AA {
    height: 64px;
    width: 64px;
}
.__u1F4AA {
    background-position: -660px 0;
}
.__u1F602 {
    background-position: -660px -66px;
}
.__u1F602,
.__u1F604 {
    height: 64px;
    width: 64px;
}
.__u1F604 {
    background-position: -660px -132px;
}
.__u1F612 {
    background-position: -660px -198px;
}
.__u1F612,
.__u1F614 {
    height: 64px;
    width: 64px;
}
.__u1F614 {
    background-position: -660px -264px;
}
.__u1F61D {
    background-position: -660px -330px;
}
.__u1F61D,
.__u1F631 {
    height: 64px;
    width: 64px;
}
.__u1F631 {
    background-position: -660px -396px;
}
.__u1F633 {
    background-position: -660px -462px;
}
.__u1F633,
.__u1F637 {
    height: 64px;
    width: 64px;
}
.__u1F637 {
    background-position: -198px 0;
}
.__u1F64F {
    background-position: -660px -528px;
    height: 64px;
    width: 64px;
}
.fgg {
    -webkit-overflow-scrolling: touch;
    box-sizing: border-box;
    font-size: 0;
    height: 100%;
    overflow-y: auto;
    padding: 0 10px;
    white-space: normal;
    width: 100%;
}
.fgh {
    height: 40px;
    line-height: 40px;
    padding-bottom: 5px;
    position: relative;
    width: 40px;
}
.fgh,
.fgi {
    display: inline-block;
}
.fgi {
    left: 4px;
    position: absolute;
    top: 4px;
    transform: scale(0.5);
    transform-origin: 0 0;
}
.fgk {
    position: relative;
    width: 100%;
}
.fgl {
    padding-bottom: 34px;
}
.fgk v,
.fgk view {
    box-sizing: initial;
}
</style>
