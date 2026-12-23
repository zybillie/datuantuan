<template>
    <view>
        <p slow @close="hidePanel" :show="show">
            <v class="b0v" slot="body">
                <v class="m6">
                    <v class="awl">
                        <text>{{ '个人主页' }}</text>
                        <v @tap.native="ag1" class="b0w" v-if="showIntro"></v>
                    </v>
                    <v @tap.native.stop.prevent="hidePanel" class="bq"></v>
                </v>
                <v class="br4">
                    <v
                        @tap.native="handleSubsNoticeSelect($event, { disabled: subsInformTypeMap[item].disabled, value: item })"
                        class="rt"
                        :data-disabled="subsInformTypeMap[item].disabled"
                        :data-value="item"
                        v-for="(item, index) in list"
                        :key="index"
                    >
                        <text class="lj">{{ subsInformTypeMap[item].text }}</text>

                        <m :disabled="subsInformTypeMap[item].disabled" :select="item === subsInformType"></m>
                    </v>
                </v>
                <v class="rv">
                    <v class="rw">
                        <v @tap.native="handleConfirm" class="lm">确定</v>
                    </v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import m from '../../../../e/b4/c/a';
import a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/a');
var s = require('../../../../c');
(0, s.p)({
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.s({
                        subsInformType: this.informType
                    });
                }
            }
        ],
        list: [4, [s.gU.INFORM_ALL, s.gU.INFORM_HELPSELLER, s.gU.INFORM_NORMAL_MEMBER, s.gU.NO_INFORM]],
        showIntro: [2, true],
        title: [0, ''],
        informType: [1, s.gU.INFORM_ALL],
        isDistribution: [
            2,
            false,
            function (i) {
                var e = !i;
                this.s(t({}, 'subsInformTypeMap.' + s.gU.INFORM_HELPSELLER + '.disabled', e));
            }
        ]
    },
    d: {
        subsInformType: s.gU.INFORM_ALL,
        subsInformTypeMap: t(
            t(
                t(
                    t({}, s.gU.INFORM_ALL, {
                        text: '推送全部订阅用户'
                    }),
                    s.gU.INFORM_HELPSELLER,
                    {
                        text: '仅推送帮卖团长',
                        disabled: true
                    }
                ),
                s.gU.INFORM_NORMAL_MEMBER,
                {
                    text: '仅推送普通团员(非帮卖)'
                }
            ),
            s.gU.NO_INFORM,
            {
                text: '不推送'
            }
        )
    },
    m: {
        handleSubsNoticeSelect(t) {
            var { value: i, disabled: e } = (0, s.g)(t);
            if (e) {
                if (i === s.gU.INFORM_HELPSELLER) {
                    if (this.activityType === s.cm.DISTRIBUTION_HELPER) {
                        this.$showToast({
                            title: '帮卖小团暂不支持本项设置'
                        });
                    } else {
                        this.isDistribution ||
                            this.$showToast({
                                title: '本项仅限开启帮卖的团购设置，请先开启帮卖'
                            });
                    }
                }
            } else {
                this.s({
                    subsInformType: i
                });
            }
        },
        handleConfirm() {
            var { subsInformType: t } = this;
            this.t('confirm', {
                informType: t
            });
            this.t('close');
        },
        hidePanel() {
            this.t('close');
        },
        ag1() {
            this.t('introIconTap');
        }
    }
});
</script>
<style>
.b0v {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    height: 812rpx;
    position: relative;
    width: 750rpx;
}
.b0v .m6 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 108rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
}
.b0v .m6,
.b0v .m6 .awl {
    align-items: center;
    display: flex;
}
.b0v .m6 text {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
}
.b0v .m6 .b0w {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ec71.png.slim.png');
    background-size: contain;
    display: inline-block;
    height: 36rpx;
    margin-left: 8rpx;
    width: 36rpx;
}
.b0v .m6 .b0w,
.b0v .m6 .bq {
    background-position: 50%;
    background-repeat: no-repeat;
}
.b0v .m6 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-size: 48rpx 48rpx;
    height: 60rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 60rpx;
}
.b0v .br4 .rt {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 34rpx;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.b0v .rv {
    bottom: 0;
    left: 0;
    padding-bottom: env(safe-area-inset-bottom);
    position: absolute;
    right: 0;
}
.b0v .rv .rw {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.b0v .rv .rw .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
