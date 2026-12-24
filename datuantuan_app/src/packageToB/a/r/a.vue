<template>
    <view>
        <p @close="close" :show="show">
            <v class="gf_" slot="body">
                <v class="t">
                    <text>{{ '个人主页' }}</text>
                    <v @tap.native="close" class="bq"></v>
                </v>
                <scroll-view scrollY class="gf-" :style="'height:' + dialogScrollViewHeight + 'rpx'">
                    <v
                        @tap.native="handleChangeRadio($event, { index, value: item.value })"
                        class="ggb"
                        :data-index="index"
                        :data-value="item.value"
                        v-for="(item, index) in timeListClone"
                        :key="index"
                    >
                        <v :class="'ggc ' + (item.checked ? 'lz' : '')"></v>

                        <text class="lj">{{ item.title }}</text>
                    </v>
                    <v @tap.native="showCustomTimeClone" class="ggb ggd" v-if="!showCustomTimeClone">
                        <g externalClass="a-u" :src="imgUtil.getCDNImgURL('wx/c553')"></g>
                        <v class="d4">自定义时间</v>
                    </v>
                    <v class="d7t" v-if="!showCustomTimeClone"></v>
                    <v class="ggb" v-if="showCustomTimeClone">
                        <v @tap.native="selectCustom" :class="'ggc ' + (isCustomTimeClone ? 'lz' : '')"></v>
                        <v class="ggf">
                            <v @tap.native="handleSelectCustom" class="ggg">开始时间</v>
                            <v class="ggh">
                                <v @tap.native="onStartClick" class="d4">{{ startDateClone }}</v>
                                <v class="d"></v>
                            </v>
                        </v>
                    </v>
                    <v class="ggb gge" v-if="showCustomTimeClone">
                        <v class="ggf">
                            <v @tap.native="handleSelectCustom" class="ggg">结束时间</v>
                            <v class="ggh">
                                <v @tap.native="onEndClick" class="d4">{{ endDateClone }}</v>
                                <v class="d"></v>
                            </v>
                        </v>
                    </v>
                </scroll-view>
                <v class="ha">
                    <button @tap="submit" class="btn lm">确定</button>
                </v>
                <t></t>
            </v>
        </p>
        <g3 hideText @change="handleStartTimeChange($event, { tagId: 'picker-start' })" :height="600" id="picker-start" :startTime="pickerStartTime" :value="startDateClone"></g3>
        <g3 hideText @change="handleEndTimeChange($event, { tagId: 'picker-end' })" :height="600" id="picker-end" :startTime="pickerStartTime" :value="endDateClone"></g3>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import __wtu_imp_t from '../../../e/b4/a/a';
import g3 from '../../$/ct';
import g from '../../../e/bz/d';
import a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
require('../../../n/bh/a');
export default {
    components: {
        p,
        t,
        g3,
        g,
        a
    },
    data() {
        return {
            pickerStartTime: '',
            timeListClone: '',
            startDateClone: '',
            endDateClone: '',
            showCustomTimeClone: false,
            isCustomTimeClone: false,
            quickSelectTimeClone: ''
        };
    },
    props: {
        showCustomTime: {
            type: Boolean,
            default: false
        },
        isCustomTime: {
            type: Boolean,
            default: false
        },
        startDate: {
            type: String,
            default: ''
        },
        endDate: {
            type: String,
            default: ''
        },
        show: {
            type: Boolean,
            default: false
        },
        quickSelectTime: {
            type: String,
            default: ''
        },
        timeList: {
            type: Array,
            default: () => []
        },
        title: {
            type: String,
            default: ''
        },
        dialogScrollViewHeight: {
            type: Number,
            default: 0
        },
        noYearWithNoon: {
            type: Boolean,
            default: false
        }
    },
    methods: {
        close() {
            this.$emit('close');
        },
        submit() {
            if (this.isCustomTime) {
                var { startDateClone: i, endDateClone: a } = this;
                var { timeListClone: s, noYearWithNoon: r } = this;
                var m = (0, e.bW)(i).getTime();
                if ((0, e.bW)(a).getTime() < m) {
                    return void (0, e.h)({
                        title: '开始时间不得晚于结束时间',
                        icon: 'none'
                    });
                }
                var o = {};
                if (r) {
                    var h = this.getNoYearWithNoonStr(i);
                    var n = this.getNoYearWithNoonStr(a);
                    Object.assign(o, {
                        title: h + '到' + n,
                        value: h + '到' + n
                    });
                }
                this.$emit('submit', {
                    detail: t(
                        t({}, o),
                        {},
                        {
                            isCustomTime: true,
                            showCustomTime: true,
                            timeList: s,
                            startDate: i,
                            endDate: a
                        }
                    )
                });
            } else {
                var { quickSelectTimeClone: l, timeListClone: u, startDateClone: d, endDateClone: c } = this;
                u.forEach((t) => {
                    t.checked = t.value === l;
                });
                this.$emit('submit', {
                    detail: {
                        isCustomTime: false,
                        showCustomTime: false,
                        title: l,
                        value: l,
                        timeList: u,
                        startDate: d,
                        endDate: c
                    }
                });
                this.setData({
                    timeListClone: u
                });
            }
        },
        showCustomTimeFun() {
            var t = e.N.formatTime(+new Date() / 1000, 'YYYY-MM-dd hh:mm');
            var i = e.N.formatTime(+new Date() / 1000 + 604800, 'YYYY-MM-dd hh:mm');
            this.setData({
                pickerStartTime: t,
                startDateClone: t,
                endDateClone: i,
                showCustomTimeClone: true,
                isCustomTimeClone: true,
                timeListClone: this.timeList.map((t) => ((t.checked = false), t))
            });
        },
        selectCustom(t) {
            this.setData({
                timeListClone: this.timeList.map((t) => ((t.checked = false), t)),
                isCustomTimeClone: true
            });
        },
        handleChangeRadio(t, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(t, _dataset);
            /* ---处理dataset end--- */
            var { value: i, index: a } = (0, e.g)(t);
            var { isCustomTimeClone: s } = this;
            this.setData({
                quickSelectTimeClone: i,
                timeListClone: this.timeList.map((t, e) => ((t.checked = a === e), t))
            });
            if (s) {
                this.setData({
                    isCustomTimeClone: false
                });
            }
        },
        handleSelectCustom() {
            var { isCustomTimeClone: t, timeListClone: e } = this;
            t ||
                this.setData({
                    timeListClone: e.map((t) => ((t.checked = false), t)),
                    isCustomTimeClone: true
                });
        },
        onStartClick() {
            this.startPicker || (this.startPicker = this.zpSelectComponent('#picker-start'));
            if (this.startPicker) {
                this.startPicker.toggle(true);
            }
        },
        onEndClick() {
            this.endPicker || (this.endPicker = this.zpSelectComponent('#picker-end'));
            if (this.endPicker) {
                this.endPicker.toggle(true);
            }
        },
        handleStartTimeChange(t, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(t, _dataset);
            /* ---处理dataset end--- */
            this.setData({
                startDateClone: t.detail.value
            });
        },
        handleEndTimeChange(t, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(t, _dataset);
            /* ---处理dataset end--- */
            this.setData({
                endDateClone: t.detail.value
            });
        },
        getNoYearWithNoonStr(t) {
            if (void 0 === t) {
                t = '';
            }
            if (t) {
                var e = t.substring(5).split(' ');
                var i = e[1].split(':')[0];
                e[1] = i < 12 ? '上午' : '下午';
                return e.join('');
            }
            return '';
        }
    },
    created: function () {},
    watch: {
        timeList: {
            handler: function (newVal, oldVal) {
                this.timeListClone = newVal;
            },

            immediate: true,
            deep: true
        },

        startDate: {
            handler: function (newVal, oldVal) {
                this.startDateClone = newVal;
            },

            immediate: true
        },

        endDate: {
            handler: function (newVal, oldVal) {
                this.endDateClone = newVal;
            },

            immediate: true
        },

        showCustomTime: {
            handler: function (newVal, oldVal) {
                this.showCustomTimeClone = newVal;
            },

            immediate: true
        },

        isCustomTime: {
            handler: function (newVal, oldVal) {
                this.isCustomTimeClone = newVal;
            },

            immediate: true
        },

        quickSelectTime: {
            handler: function (newVal, oldVal) {
                this.quickSelectTimeClone = newVal;
            },

            immediate: true
        }
    }
};
</script>
<style>
.gf_ {
    background: #fff;
}
.gf_ .t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    height: 108rpx;
    line-height: 108rpx;
    padding: 0 32rpx;
    width: 100%;
}
.gf_ .t,
.gf_ .t .bq {
    position: relative;
}
.gf_ .t .bq::after {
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
.gf_ .t .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ea49.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 32rpx;
    top: 30rpx;
    width: 48rpx;
    z-index: 10;
}
.gf_ .ha {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
.gf_ .ha button,
.gf_ .ha button::after {
    border: none;
    border-radius: 0;
}
.gf_ .ha .btn {
    border-radius: 8rpx;
    font-size: 34rpx;
    height: 90rpx;
    width: 100%;
}
.gf_ .ha .lm {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.ggb {
    align-items: center;
    display: flex;
    height: 112rpx;
    padding: 0 32rpx;
}
.ggb:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.ggb .ggc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/87e8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 16rpx;
    width: 36rpx;
}
.ggb .ggc.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
}
.ggb .lj {
    color: #58595b;
    display: block;
    font-size: 30rpx;
}
.ggd {
    color: var(--theme-color-green, #07c160);
}
.ggd .d4 {
    font-size: 30rpx;
    line-height: 32rpx;
}
.ggd .a-u {
    height: 26rpx;
    margin-right: 20rpx;
    width: 26rpx;
}
.gge {
    padding-left: 84rpx;
}
.ggf {
    display: flex;
    flex: 1;
    justify-content: space-between;
}
.ggg {
    color: #151516;
    font-size: 32rpx;
    font-weight: 400;
}
.ggh {
    align-items: center;
    display: flex;
}
.ggh .d4 {
    color: var(--theme-color-green, #07c160);
}
.ggh .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 12rpx;
    width: 24rpx;
}
</style>
