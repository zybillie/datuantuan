<template>
    <view>
        <v
            @touchmove.native.stop.prevent="parseEventDynamicCode($event, mask ? '_oI' : '')"
            @touchstart.native.stop.prevent="parseEventDynamicCode($event, mask ? '_oI' : '')"
            :class="'wd __' + (mask ? 'wt-mask' : '')"
            v-if="visible"
        >
            <v :class="'we __' + animClass">
                <v class="wf" :style="'-webkit-line-clamp: ' + lineClamp + ';'">{{ '个人主页' }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
var i = require('../../c');
require('../../n/bh/a');
(0, i.p)({
    hideTimer: null,
    hideAnimTimer: null,
    appearTimer: null,
    maskActive: false,
    d: {
        visible: false,
        mask: false,
        animClass: '',
        title: '',
        lineClamp: 4
    },
    m: {
        show(i) {
            var { title: e, duration: s = 2000, mask: t = false, maxLines: h = 4 } = i;
            if (e) {
                var m = this.maskActive || t;
                if (m) {
                    this.maskActive = true;
                }
                if (this.hideTimer) {
                    clearTimeout(this.hideTimer);
                    this.hideTimer = null;
                }
                if (this.hideAnimTimer) {
                    clearTimeout(this.hideAnimTimer);
                    this.hideAnimTimer = null;
                }
                if (this.appearTimer) {
                    clearTimeout(this.appearTimer);
                    this.appearTimer = null;
                }
                var r = h;
                if (this.visible) {
                    this.s({
                        mask: m,
                        title: e,
                        lineClamp: r,
                        animClass: 'wt-show'
                    });
                } else {
                    this.s({
                        visible: true,
                        mask: m,
                        animClass: '',
                        title: e,
                        lineClamp: r
                    });
                    this.appearTimer = setTimeout(() => {
                        this.appearTimer = null;
                        this.s({
                            animClass: 'wt-show'
                        });
                    }, 50);
                }
                this.hideTimer = setTimeout(() => {
                    this.hide();
                }, s);
            }
        },
        hide(i) {
            if (void 0 === i) {
                i = false;
            }
            if (this.hideTimer) {
                clearTimeout(this.hideTimer);
                this.hideTimer = null;
            }
            if (i) {
                if (this.hideAnimTimer) {
                    clearTimeout(this.hideAnimTimer);
                    this.hideAnimTimer = null;
                }
                this.s({
                    visible: false
                });
                return void (this.maskActive = false);
            }
            this.s({
                animClass: ''
            });
            this.hideAnimTimer = setTimeout(() => {
                this.hideAnimTimer = null;
                this.s({
                    visible: false
                });
                this.maskActive = false;
            }, 300);
        },
        _oI() {}
    },
    created() {
        this.hideTimer = null;
        this.hideAnimTimer = null;
        this.appearTimer = null;
        this.maskActive = false;
    },
    attached() {
        (0, i.dw)(this);
    },
    pageLifetimes: {
        show() {
            (0, i.dw)(this);
        }
    },
    detached() {
        if (this.hideTimer) {
            clearTimeout(this.hideTimer);
            this.hideTimer = null;
        }
        if (this.hideAnimTimer) {
            clearTimeout(this.hideAnimTimer);
            this.hideAnimTimer = null;
        }
        if (this.appearTimer) {
            clearTimeout(this.appearTimer);
            this.appearTimer = null;
        }
        (0, i.dx)(this);
    }
});
</script>
<style></style>
