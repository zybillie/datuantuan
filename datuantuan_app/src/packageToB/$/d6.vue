<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="third" v-if="false">
            <v class="aqx third-progress">
                <v class="aqy">
                    <v :class="'aqz ' + (item.currentStepNo >= 3 ? 'lz' : '')">3</v>
                </v>
                <v class="aq1">
                    <v class="t">
                        <text :class="'xz ' + (item.currentStepNo >= 3 ? 'lz' : '')">到账成功</text>
                        <text class="d1" v-if="item.refundTime">{{ item.refundStartTime }}</text>
                    </v>
                    <v class="d4" v-if="item.refundDesc">{{ item.refundDesc }}</v>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="second" v-if="false">
            <v class="aqx second-progress">
                <v class="aqy">
                    <v :class="'aqz ' + (item.currentStepNo >= 2 ? 'lz' : '')">2</v>
                    <v :class="'aq0 ' + (item.currentStepNo > 2 ? 'lz' : '')"></v>
                </v>
                <v class="aq1">
                    <v class="t">
                        <text :class="'xz ' + (item.currentStepNo >= 2 ? 'lz' : '')">微信处理中</text>
                        <text class="d1" v-if="item.refundingTime">{{ item.refundStartTime }}</text>
                    </v>
                    <v class="d4" v-if="item.currentStepNo >= 2">
                        快团团已将退款资金交给微信支付处理，通常情况下，退款会原路退还至团员支付账户，微信零钱会在20分钟内到账，银行卡会在1-3个工作日内到账。
                    </v>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="first" v-if="false">
            <v class="aqx first-progress">
                <v class="aqy">
                    <v class="aqz lz">1</v>
                    <v :class="'aq0 ' + (item.currentStepNo > 1 ? 'lz' : '')"></v>
                </v>
                <v class="aq1">
                    <v class="t">
                        <text class="xz lz">团长同意退款</text>
                        <text class="d1" v-if="item.refundStartTime">{{ item.refundStartTime }}</text>
                    </v>
                    <v class="d4">快团团将会提交微信处理</v>
                </v>
            </v>
        </block>
        <p slow @close="close" :show="show" title="退款明细及进度">
            <v class="aqm" slot="body">
                <scroll-view scrollY class="scroll-container">
                    <v class="aqp" v-for="(item, index) in refundList" :key="index">
                        <v class="aqq">
                            <v @tap.native="triggerClick($event, { index })" class="aqr" :data-index="index">
                                <v class="ry">
                                    退款：
                                    <text :class="item.currentStepNo < 3 ? 'aqw' : ''">￥{{ item.refundAmountStr }}</text>
                                    <text class="aqs" v-if="item.platformTakeBackAmount && item.selected">（已扣除{{ item.platformTakeBackAmountStr }}元）</text>
                                </v>
                                <v class="aqt" v-if="!item.selected">{{ item.showTime }}</v>
                                <v :class="'aqu ' + (item.currentStepNo < 3 ? 'aqw' : '')">
                                    {{ item.showText }}
                                    <v :class="'aq2 ' + (item.selected ? 'h4' : '')"></v>
                                </v>
                            </v>
                            <v class="aqv" v-if="item.selected">
                                <!-- parse <template is="first" :data="{time:item.refundStartTime,step:item.currentStepNo}"></template> -->
                                <block name="first">
                                    <v class="aqx first-progress">
                                        <v class="aqy">
                                            <v class="aqz lz">1</v>
                                            <v :class="'aq0 ' + (item.currentStepNo > 1 ? 'lz' : '')"></v>
                                        </v>
                                        <v class="aq1">
                                            <v class="t">
                                                <text class="xz lz">团长同意退款</text>
                                                <text class="d1" v-if="item.refundStartTime">{{ item.refundStartTime }}</text>
                                            </v>
                                            <v class="d4">快团团将会提交微信处理</v>
                                        </v>
                                    </v>
                                </block>
                                <!-- parse <template is="second" :data="{time:item.refundingTime,step:item.currentStepNo}"></template> -->
                                <block name="second">
                                    <v class="aqx second-progress">
                                        <v class="aqy">
                                            <v :class="'aqz ' + (item.currentStepNo >= 2 ? 'lz' : '')">2</v>
                                            <v :class="'aq0 ' + (item.currentStepNo > 2 ? 'lz' : '')"></v>
                                        </v>
                                        <v class="aq1">
                                            <v class="t">
                                                <text :class="'xz ' + (item.currentStepNo >= 2 ? 'lz' : '')">微信处理中</text>
                                                <text class="d1" v-if="item.refundingTime">{{ item.refundStartTime }}</text>
                                            </v>
                                            <v class="d4" v-if="item.currentStepNo >= 2">
                                                快团团已将退款资金交给微信支付处理，通常情况下，退款会原路退还至团员支付账户，微信零钱会在20分钟内到账，银行卡会在1-3个工作日内到账。
                                            </v>
                                        </v>
                                    </v>
                                </block>
                                <!-- parse <template is="third" :data="{time:item.refundTime,text:item.refundDesc,step:item.currentStepNo}"></template> -->
                                <block name="third">
                                    <v class="aqx third-progress">
                                        <v class="aqy">
                                            <v :class="'aqz ' + (item.currentStepNo >= 3 ? 'lz' : '')">3</v>
                                        </v>
                                        <v class="aq1">
                                            <v class="t">
                                                <text :class="'xz ' + (item.currentStepNo >= 3 ? 'lz' : '')">到账成功</text>
                                                <text class="d1" v-if="item.refundTime">{{ item.refundStartTime }}</text>
                                            </v>
                                            <v class="d4" v-if="item.refundDesc">{{ item.refundDesc }}</v>
                                        </v>
                                    </v>
                                </block>
                            </v>
                        </v>

                        <v class="fl"></v>
                    </v>
                </scroll-view>
                <v class="fe">
                    <v @tap.native="close" class="aq3">返回</v>
                </v>
                <t bgColor="white"></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
function r(r) {
    if (void 0 === r) {
        r = {};
    }
    return (0, t.b)(
        e(
            e(
                {
                    url: '/api/ktt_order/business/refund/query_refund_trace'
                },
                r
            ),
            {},
            {
                $c: true
            }
        )
    ).then((e) => e.result);
}
function a(r) {
    if (void 0 === r) {
        r = {};
    }
    return (0, t.b)(
        e(
            e(
                {
                    url: '/api/ktt_order/customer/refund/query_refund_trace'
                },
                r
            ),
            {},
            {
                $c: true
            }
        )
    ).then((e) => e.result);
}
var i = (r) => {
    var { refundAmount: a, refundStartTime: i, refundingTime: n, refundTime: s, currentStepNo: u, platformTakeBackAmount: d = 0 } = r;
    var o = '';
    var c = '';
    if (3 === u) {
        (o = '到账成功'), (c = s);
    } else {
        2 === u ? ((o = '微信处理中'), (c = n)) : ((o = '团长同意退款'), (c = i));
    }
    return e(
        e({}, r),
        {},
        {
            refundAmountStr: t.N.price(a, 100),
            platformTakeBackAmountStr: t.N.price(d, 100),
            showText: o,
            showTime: c
        }
    );
};
export default {
    components: {
        p,
        t,
        a
    },
    data() {
        return {
            refundList: [],
            show: false
        };
    },
    props: {
        item: {
            type: Object,
            default: () => ({})
        },
        isB: {
            type: Boolean,
            default: false
        }
    },
    mounted() {
        // 处理小程序 attached 生命周期
        this.attached();
    },
    methods: {
        attached() {
            this.initData();
        },

        close() {
            this.$emit('close');
        },

        initData() {
            var { item: e, isB: n } = this;
            var s = n ? r : a;
            (0, t.i)();
            s({
                data: {
                    parent_order_sn: e.parentOrderSn
                }
            })
                .then((e) => {
                    var r = e;
                    r && r[0]
                        ? ((r[0].selected = true),
                          this.setData({
                              refundList: r.map(i)
                          }),
                          this.setData({
                              show: true
                          }))
                        : this.close();
                    (0, t.j)();
                })
                .catch(() => {
                    this.close();
                    (0, t.j)();
                });
        },

        triggerClick(e, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(e, _dataset);
            /* ---处理dataset end--- */
            var { index: r } = (0, t.g)(e);
            var { refundList: a } = this;
            this.setData({
                refundList: a.map((e, t) => (r === t && (e.selected = !e.selected), e))
            });
        }
    },
    created: function () {}
};
</script>
<style>
.aqm {
    background-color: #f0f0f0;
    overflow: hidden;
    width: 100%;
}
.aqm .scroll-container {
    height: 622rpx;
    overflow: auto;
}
.aqp {
    background-color: #fff;
}
.aqp .aqq {
    padding: 0 42rpx;
}
.aqp .aqq .aqr {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 100rpx;
    justify-content: space-between;
}
.aqp .aqq .aqr .ry {
    font-size: 32rpx;
    font-weight: 700;
}
.aqp .aqq .aqr .aqs {
    font-size: 28rpx;
    font-weight: 400;
}
.aqp .aqq .aqr .aqt {
    color: #9c9c9c;
}
.aqp .aqq .aqr .aqu {
    display: flex;
    font-weight: 700;
}
.aqp .aqq .aqv {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding-top: 30rpx;
}
.aqp .fl {
    background-color: #f0f0f0;
    height: 24rpx;
}
.aqw {
    color: var(--theme-color-green, #07c160);
}
.aqx {
    display: flex;
}
.aqx .aqy {
    margin-right: 10rpx;
    position: relative;
}
.aqx .aqy,
.aqx .aqy .aqz {
    display: flex;
    justify-content: center;
    width: 32rpx;
}
.aqx .aqy .aqz {
    align-items: center;
    background-color: #9c9c9c;
    border-radius: 50%;
    color: #fff;
    font-size: 24rpx;
    height: 32rpx;
    left: 0;
    position: absolute;
    top: 0;
    z-index: 1;
}
.aqx .aqy .aqz.lz {
    background-color: var(--theme-color-green, #07c160);
}
.aqx .aqy .aq0 {
    background-color: #9c9c9c;
    height: 100%;
    width: 4rpx;
}
.aqx .aqy .aq0.lz {
    background-color: var(--theme-color-green, #07c160);
}
.aqx .aq1 {
    color: #9c9c9c;
    flex: 1;
    font-size: 24rpx;
    line-height: 34rpx;
    padding-bottom: 40rpx;
}
.aqx .aq1 .t {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8rpx;
}
.aqx .aq1 .xz {
    color: #9c9c9c;
    font-weight: 700;
}
.aqx .aq1 .xz.lz {
    color: var(--theme-color-green, #07c160);
}
.aq2 {
    border-right: 2rpx solid #58595b;
    border-top: 2rpx solid #58595b;
    height: 16rpx;
    margin-left: 12rpx;
    margin-top: 6rpx;
    transform: rotate(135deg);
    width: 16rpx;
}
.aq2.h4 {
    margin-top: 14rpx;
    transform: rotate(-45deg);
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 138rpx;
    padding: 24rpx;
}
.fe .aq3 {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 36rpx;
    height: 100%;
    justify-content: center;
}
@import '@/packageToB/$/d6.css';
</style>
