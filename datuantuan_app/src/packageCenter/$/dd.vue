<template>
    <view>
        <v class="observer v-class" :style="style">
            <slot></slot>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
(0, t.p)({
    externalClasses: ['v-class'],
    options: {
        virtualHost: true
    },
    retachListener: void 0,
    hasObserve: false,
    observer: void 0,
    p: {
        style: [0, ''],
        rootBottom: [1, 0],
        rootTop: [
            1,
            0,
            function (e, t) {
                if (e !== t && this.longObserver) {
                    this.retachObserver();
                }
            }
        ],
        log: [0, ''],
        intersectionRatio: [1, 0.7],
        extParams: [3, {}],
        needObserve: [2, true],
        longObserver: [2, false],
        leaveObserver: [2, false]
    },
    impr: false,
    m: {
        pV(t) {
            if (this.pW(t)) {
                if (!this.impr) {
                    var { log: r, longObserver: s, leaveObserver: i } = this;
                    if (r) {
                        this.$impr({
                            page_el_sn: r,
                            extParams: this.extParams
                        });
                    } else {
                        this.t('onImpr', e({}, this.extParams));
                    }
                    this.impr = true;
                    !this.observer || s || i || this.observer.disconnect();
                }
                this.t('onEnter');
            } else {
                if (this.impr && this.leaveObserver && this.observer) {
                    this.observer.disconnect();
                }
                this.t('onLeave');
            }
        },
        pW(e) {
            return e.intersectionRatio >= this.intersectionRatio;
        },
        retachObserver() {
            this.pX();
            var { intersectionRatio: e } = this;
            this.observer = this.createIntersectionObserver({
                thresholds: [e]
            });
            this.observer
                .relativeToViewport({
                    bottom: (0, t.I)(this.rootBottom),
                    top: (0, t.I)(this.rootTop)
                })
                .observe('.observer', (e) => this.pV(e));
        },
        pX() {
            if (this.observer) {
                this.observer.disconnect();
                this.observer = null;
                this.impr = false;
            }
        }
    },
    attached() {
        if (this.$currentPage && (0, t.cZ)('/' + this.$currentPage.route)) {
            this.retachListener = t.J.listen(272, () => {
                if (this.needObserve && this.$currentPage && this.$currentPage.$visible) {
                    this.retachObserver();
                    this.hasObserve = true;
                }
            });
        }
        if (this.needObserve && !this.hasObserve) {
            this.retachObserver();
        }
    },
    detached() {
        this.pX();
        if (this.retachListener) {
            this.retachListener();
        }
    }
});
</script>
<style></style>
