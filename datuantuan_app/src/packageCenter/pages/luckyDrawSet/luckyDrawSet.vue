<template>
    <view>
        <r style="display: contents">
            <el usePlace title="幸运抽奖设置"></el>
            <v class="lucky-draw-wrapper">
                <v class="aiy c8-">
                    <v class="b0m">
                        <text>抽奖设置完成后会在团长主页显示入口</text>
                        <v @tap.native="DW" class="c89">查看效果</v>
                    </v>
                    <v class="c8_">
                        <block v-for="(item, index) in stepList" :key="index">
                            <v class="d" v-if="index"></v>

                            <v :class="'cr- ' + (item.step === activeStep ? 'lz' : '')">
                                <v class="ka">{{ item.step }}</v>
                                <text>{{ item.label }}</text>
                            </v>
                        </block>
                    </v>
                </v>
                <kg @ruleSetted="DX" :lotteryInfo="lotteryInfo" :onlySpecifyType="onlySpecifyType" v-if="activeStep === SET_STEP.step1"></kg>
                <kh @prizeSetted="DY" :lotteryInfo="lotteryInfo" :prizeList="prizeList" v-else-if="activeStep === SET_STEP.step2"></kh>
                <ki @back="DZ" :isModify="isModify" :lotteryInfo="lotteryInfo" :prizeList="prizeList" v-else-if="activeStep === SET_STEP.step3"></ki>
                <t deltaHeight="162"></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var r = require('../../c');
var i = {
    step1: 1,
    step2: 2,
    step3: 3
};
(0, e.f_)({
    behaviors: [e.cj],
    pageProperties: r.bJ,
    data: {
        SET_STEP: i,
        stepList: [
            {
                step: i.step1,
                label: '设置规则'
            },
            {
                step: i.step2,
                label: '设置奖品'
            },
            {
                step: i.step3,
                label: '效果预览'
            }
        ],
        freqShowStore: {
            kttLuckyDrawGuide: false
        },
        activeStep: i.step1,
        isModify: false,
        lotteryInfo: {
            lotteryId: ''
        },
        prizeList: [],
        onlySpecifyType: false
    },
    methods: {
        onSign() {
            this.checkFrequencyShow('kttLuckyDrawGuide').then(() => {
                if (this.freqShowStore.kttLuckyDrawGuide) {
                    this.hideFrequencyShow('kttLuckyDrawGuide');
                    return this.DW();
                }
            });
            (0, e.g2)();
            var { lottery_id: t, is_modify: r, only_specify_type: i } = this.$query;
            this.s({
                'lotteryInfo.lotteryId': t || '',
                isModify: !!r,
                onlySpecifyType: !!i
            });
            if (t) {
                this.DS();
            } else {
                this.initLotteryInfo();
            }
        },
        initLotteryInfo: (0, e._)(function () {
            var that = this;
            return (0, e.f)(that.$baseRequest(r.bw).catch(e.e), function (e) {
                e = e || {};
                var { lotteryInfoList: i } = e.result || {};
                var s = (i || []).some((t) => t.participateUserType !== r.bs.specify);
                that.s({
                    onlySpecifyType: s,
                    lotteryInfo: r.bG.sourceToView({
                        participateUserType: r.bs.specify
                    })
                });
            });
        }),
        DW() {
            (0, e.T)({
                pageName: 'ktt_lucky_draw_guide',
                params: {
                    from_draw_set: 1
                }
            });
        },
        DX(t) {
            var { lotteryInfo: r } = (0, e.g)(t);
            this.s({
                activeStep: i.step2,
                lotteryInfo: Object.assign(this.lotteryInfo, r)
            });
        },
        DY(t) {
            var { back: r, prizeList: s } = (0, e.g)(t);
            this.s({
                activeStep: r ? i.step1 : i.step3,
                prizeList: s
            });
        },
        DZ() {
            this.s({
                activeStep: i.step2
            });
        },
        DS: (0, e._)(function () {
            var that = this;
            var {
                lotteryInfo: { lotteryId: s }
            } = that;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/lottery/bis/enable_editing',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            lotteryId: s
                        }
                    })
                    .catch(
                        (0, e._)(function (t) {
                            var { errorMsg: r = '' } = t;
                            return (0, e.f)(
                                (0, e.aj)({
                                    title: r || '网络异常，请稍后重试'
                                }),
                                function () {
                                    (0, e.dy)();
                                }
                            );
                        })
                    ),
                function (e) {
                    if (e && e.result) {
                        var { lotteryInfo: s = {}, lotteryPrizes: o = [] } = e.result;
                        that.s({
                            lotteryInfo: r.bG.sourceToView(
                                t(
                                    t({}, s),
                                    {},
                                    {
                                        lotteryName: s.lotteryName || '默认活动名称'
                                    }
                                )
                            ),
                            prizeList: o.map(r.bH.sourceToView)
                        });
                    }
                }
            );
        })
    }
});
</script>
<style>
.aiy {
    background-color: #fff;
    line-height: 1;
    margin-top: 24rpx;
}
.aiy:first-child {
    margin-top: 0;
}
.d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e46.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.b0m {
    align-items: center;
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 80rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.b0m .c89 {
    color: #9c9c9c;
}
.c8_ {
    background-color: #fff;
    display: flex;
    padding: 32rpx;
}
.c8_ .cr- {
    flex: 1;
    flex-direction: column;
    line-height: 1;
}
.c8_ .cr-,
.c8_ .cr- .ka {
    align-items: center;
    display: flex;
}
.c8_ .cr- .ka {
    background-color: #d6d6d6;
    border-radius: 50%;
    color: #fff;
    font-size: 28rpx;
    font-weight: 700;
    height: 40rpx;
    justify-content: center;
    width: 40rpx;
}
.c8_ .cr- text {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 16rpx;
}
.c8_ .cr-.lz {
    font-weight: 700;
}
.c8_ .cr-.lz .ka {
    background-color: #07c160;
}
.c8_ .cr-.lz text {
    color: #07c160;
}
.c8_ .d {
    flex-shrink: 0;
    margin-left: 0;
    margin-top: 8rpx;
}
.c8- {
    margin-bottom: 24rpx;
}
</style>
