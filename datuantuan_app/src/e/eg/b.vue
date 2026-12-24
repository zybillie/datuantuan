<template>
    <view>
        <v :change:prop="countdownWxs.propObserver" class="countdown-container" :prop="timeData">
            <v class="dp time-wrap-style" id="time-count-down">
                <text class="font-text pre-style" v-if="preText">{{ preText }}</text>
                <block v-if="hasDay">
                    <text class="a1y day-style day-stress-style"></text>
                    <text class="day-style day-split-style">天</text>
                </block>
                <block v-if="!onlyShowDay">
                    <block v-if="!hideHour">
                        <text class="a1z stress-style"></text>
                        <text class="_w split-style">:</text>
                    </block>
                    <text class="a10 stress-style"></text>
                    <text class="_w split-style">:</text>
                    <text class="a11 stress-style"></text>
                    <block v-if="secAccuracy">
                        <text class="_w split-style">.</text>
                        <text class="a12 stress-style"></text>
                    </block>
                </block>
                <text class="font-text after-style" v-if="afterText">{{ afterText }}</text>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
(0, t.p)({
    externalClasses: ['day-style', 'day-stress-style', 'day-split-style', 'split-style', 'stress-style', 'time-wrap-style', 'after-style', 'pre-style'],
    p: {
        startTime: [
            1,
            0,
            function (e) {
                if (e) {
                    this.initData();
                }
            }
        ],
        notStart: [2, false],
        endTime: [
            1,
            0,
            function (e) {
                if (e) {
                    this.initData();
                }
            }
        ],
        preText: [0, ''],
        afterText: [0, ''],
        secAccuracy: [1, 0],
        onlyShowDay: [2, false],
        hideHour: [2, false]
    },
    d: {
        timeData: {
            serverTime: Date.now(),
            currentTime: Date.now(),
            startTime: 0,
            endTime: 0,
            notStart: false,
            secAccuracy: 0,
            isDetached: false,
            pageHide: false
        },
        hasDay: false
    },
    lifetimes: {
        detached() {
            this.s({
                'timeData.isDetached': true
            });
        }
    },
    pageLifetimes: {
        show() {
            this.s({
                'timeData.pageHide': false
            });
        },
        hide() {
            this.s({
                'timeData.pageHide': true
            });
        }
    },
    m: {
        initData() {
            var { startTime: a, endTime: i, notStart: s, secAccuracy: r, timeData: c } = this;
            this.s({
                timeData: e(
                    e({}, c),
                    {},
                    {
                        serverTime: (0, t.am)() || Date.now(),
                        currentTime: Date.now(),
                        startTime: a,
                        endTime: i,
                        notStart: s,
                        secAccuracy: r
                    }
                )
            });
        },
        updateShowDay(e) {
            var { hasDay: t } = e || {};
            this.s({
                hasDay: t
            });
        }
    }
});
</script>
<style></style>
