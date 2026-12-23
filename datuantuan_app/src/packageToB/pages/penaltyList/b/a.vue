<template>
    <view>
        <v class="h7o" :style="'top:' + topHeight + 'rpx'">
            <v :class="first ? 'h7p' : showSelect ? 'h7p' : 'h7q'">{{ record.penaltySuccessTimeStr }}</v>
            <picker
                @change="changeEndDate"
                class="h7r"
                headerText="请选择开始日期"
                mode="date"
                style="top: 0; height: 68rpx; width: 90%"
                :value="newDate"
                v-if="first || showSelect"
            >
                <v style="color: transparent; height: 68rpx">{{ record.penaltySuccessTimeStr }}</v>
            </picker>
            <v class="observer"></v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var { store: t = {} } = getApp();
var {
    main: { systemInfo: s }
} = t.getState && t.getState();
var { windowWidth: i = 375, windowHeight: a } = s;
(0, e.p)({
    p: {
        record: [3, {}],
        topHeight: Number,
        first: Boolean
    },
    d: {
        showSelect: false,
        startDate: '',
        endDate: '2022-08-22',
        newDate: 0
    },
    relativeTop: 0,
    observer: {},
    lifetimes: {
        attached() {
            var e;
            this.newDate = this.record.penaltySuccessTime;
            this.relativeTop = (void 0 === (e = this.topHeight + 68) && (e = 0), (e * i) / 750);
            this.observer = this.createIntersectionObserver({
                thresholds: [0, 1]
            });
            this.observer
                .relativeToViewport({
                    top: 0,
                    bottom: -(a - this.relativeTop)
                })
                .observe('.observer', (e) => this.Yj(e));
        },
        detached() {
            if (this.observer) {
                this.observer.disconnect();
                this.observer = null;
            }
        }
    },
    m: {
        Yj(e) {
            var { intersectionRatio: t } = e;
            if (0 === t) {
                this.Ic(e);
            } else {
                if (t > 0.9) {
                    this.Yk(e);
                }
            }
        },
        Yk(e) {
            var { boundingClientRect: t } = e;
            if (t.top > this.relativeTop / 2) {
                this.s({
                    showSelect: true
                });
            }
        },
        Ic(e) {
            var { boundingClientRect: t } = e;
            if (t.top > 0) {
                this.s({
                    showSelect: false
                });
            }
        },
        changeEndDate(t) {
            this.s({
                newDate: t.detail.value
            });
            this.t('selectedDate', {
                newDate: (0, e.C)('string' == typeof this.newDate ? this.newDate : new Date(Number(this.newDate)))
            });
        }
    }
});
</script>
<style>
.h7o {
    background: #f0f0f0;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    font-weight: 400;
    padding-bottom: 16rpx;
    padding-left: 24rpx;
    padding-top: 24rpx;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 20;
}
.h7o .h7p {
    align-items: center;
    display: flex;
}
.h7o .h7p::after {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/ef88.png.slim.png');
    background-size: 100%auto;
    content: '';
    height: 20rpx;
    margin-left: 4rpx;
    width: 40rpx;
}
.h7o .h7q::after {
    content: '';
}
.h7o .h7r,
.h7o .observer {
    position: absolute;
}
.h7o .observer {
    background: transparent;
    bottom: 0;
    height: 1px;
    left: 0;
    width: 100%;
}
</style>
