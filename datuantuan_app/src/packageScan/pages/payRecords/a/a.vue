<template>
    <view>
        <v class="hx0">
            <v class="fqg">{{ record.displayDate }}</v>
            <v class="b8c">
                <v class="ddj">收入￥{{ record.dayReceiveAmt }}</v>
            </v>
            <v class="observer"></v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var t = require('../../../../c');
var { store: e = {} } = getApp();
var {
    main: { systemInfo: r }
} = e.getState && e.getState();
var { windowWidth: i = 375, windowHeight: o } = r;
(0, t.p)({
    p: {
        record: [3, {}],
        topHeight: Number
    },
    d: {},
    lifetimes: {
        attached() {
            var t;
            this.relativeTop = (void 0 === (t = this.topHeight + 140) && (t = 0), (t * i) / 750);
            this.observer = this.createIntersectionObserver({
                thresholds: [0, 1]
            });
            this.observer
                .relativeToViewport({
                    top: 0,
                    bottom: -(o - this.relativeTop)
                })
                .observe('.observer', (t) => this.Yj(t));
        },
        detached() {
            if (this.observer) {
                this.observer.disconnect();
                this.observer = null;
            }
        }
    },
    m: {
        Yj(t) {
            var { intersectionRatio: e } = t;
            if (0 === e) {
                this.Ic(t);
            } else {
                if (1 === e) {
                    this.Yk(t);
                }
            }
        },
        Yk(t) {
            var { boundingClientRect: e } = t;
            if (e.top > this.relativeTop / 2) {
                this.t('enter', {
                    record: this.record
                });
            }
        },
        Ic(t) {
            var { boundingClientRect: e } = t;
            if (e.top > 0) {
                this.t('leave', {
                    record: this.record
                });
            }
        }
    }
});
</script>
<style>
.hx0 {
    height: 140rpx;
    padding: 32rpx;
    position: relative;
}
.hx0 .fqg {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    margin-bottom: 20rpx;
}
.hx0 .b8c {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
}
.hx0 .b8c .ddj {
    margin-right: 16rpx;
}
.hx0 .observer {
    background: transparent;
    bottom: 0;
    height: 1px;
    left: 0;
    position: absolute;
    width: 100%;
}
</style>
