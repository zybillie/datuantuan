<template>
    <view>
        <v class="a1q">
            <v :class="'desc-all ' + (showAll ? '' : 'a1r')" :style="'-webkit-line-clamp: ' + line + ';'">{{ content }}</v>
            <v class="desc-hidden">{{ content }}</v>
        </v>
        <v
            @tap.native.stop.prevent="setDataBooleanChange($event, { path: 'showAll' })"
            class="expend-class aoo"
            data-path="showAll"
            v-if="showFolderControl && showAllBtn && (!showAll || showFolder)"
        >
            {{ showAll ? '收起' : '展开' }}
            <v :class="'d ' + (showAll ? 'zt' : '')" v-if="showArrow"></v>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    externalClasses: ['expend-class'],
    b: [e.a],
    p: {
        content: [
            0,
            '',
            function () {
                this.calculateHeight();
            }
        ],
        showArrow: [2, false],
        showFolder: [2, true],
        showFolderControl: [2, true],
        line: [1, 2],
        showAll: [2, false]
    },
    d: {
        showAll: false
    },
    lifetimes: {
        ready() {
            this.ready = true;
            this.calculateHeight();
        }
    },
    m: {
        calculateHeight() {
            if (this.ready) {
                var t = uni.createSelectorQuery().in(this);
                t.select('.desc-all').boundingClientRect();
                t.select('.desc-hidden').boundingClientRect();
                t.exec((t) => {
                    var s = (0, e.k)(t || {}, '0.height');
                    var l = (0, e.k)(t || {}, '1.height');
                    if (s && l) {
                        if (l > s) {
                            this.s({
                                showAllBtn: true
                            }),
                                this.t('onShowControl', {
                                    show: true
                                });
                        } else {
                            this.s({
                                showAllBtn: false
                            }),
                                this.t('onShowControl', {
                                    show: false
                                });
                        }
                    }
                });
            }
        }
    }
});
</script>
<style></style>
