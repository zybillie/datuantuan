<template>
    <view>
        <r style="display: contents">
            <el usePlace title="隐私设置"></el>
            <v class="ciu">
                <kr
                    @switch="handleSwitch"
                    :checked="settingMap.fansStatShowMod.value"
                    desc="关闭后，团长主页、团详情页将不展示该数据"
                    name="fansStatShowMod"
                    title="展示成员数、跟团人次"
                ></kr>
            </v>
            <v class="ciu" v-if="showCaptLevelEntryInSetting">
                <v>
                    <kr
                        @switch="handleSwitch"
                        :checked="settingMap.showCaptLevelToC.value"
                        desc="关闭后，别人将无法看到你的带货等级"
                        name="showCaptLevelToC"
                        title="展示带货等级"
                    ></kr>
                </v>
                <v @tap.native="goToCargoGrade" class="vy">
                    <v class="j2">查看我的带货等级</v>
                    <v class="nj">
                        <v class="ev"></v>
                    </v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../c');
var a = require('../../$/a5');
var n = require('../../c');
var o = {
    fansStatShowMod: {
        value: false,
        type: Number
    },
    showCaptLevelToC: {
        value: false,
        type: Boolean,
        openToast: '对外展示带货等级已打开',
        closeToast: '对外展示带货等级已关闭，仅自己可见'
    }
};
(0, a.p)({
    pageProperties: n.cq,
    data: {
        settingMap: o,
        isSelected: true,
        showCaptLevelEntryInSetting: false
    },
    onLoad() {
        var that = this;
        this.$eventChannel.once(309, function (t) {
            if (void 0 === t) {
                t = {};
            }
            var { settingMap: a } = that;
            var { showCaptLevelEntryInSetting: n } = t;
            Object.keys(t).forEach((e) => {
                if (a[e]) {
                    a[e].value = t[e];
                }
            });
            that.setData({
                settingMap: a,
                showCaptLevelEntryInSetting: n
            });
        });
    },
    handleSwitch: (0, t._)(function (a) {
        var that = this;
        var { value: i, name: s } = (0, t.g)(a);
        var r = o[s];
        var { type: c } = r;
        var l = i;
        if (c === Number) {
            l = +i;
        }
        return (0, t.G)(
            (0, t.o)(
                function () {
                    return (0, t.f)(
                        (0, t.ct)({
                            data: e({}, s, l)
                        }),
                        function (t) {
                            if (t) {
                                var a = r[i ? 'openToast' : 'closeToast'];
                                that.$showToast({
                                    title: a || '修改成功',
                                    icon: 'none'
                                });
                                that.setData(e({}, 'settingMap.' + s + '.value', i));
                            }
                        }
                    );
                },
                function () {
                    that.$showToast({
                        title: '修改失败',
                        icon: 'none'
                    });
                }
            )
        );
    }),
    goToCargoGrade() {
        this.$eventChannel.cancel(315);
        this.$eventChannel.once(315, (e) => {
            this.setData(e);
        });
        (0, t.O)({
            url: t.L.cargoGrade
        });
    },
    onUnload() {
        this.$eventChannel.cancel(315);
    }
});
</script>
<style>
.ciu {
    margin-bottom: 24rpx;
}
.ciu > v,
.ciu > view {
    position: relative;
}
.ciu > v:not(:last-of-type)::after,
.ciu > view:not(:last-of-type)::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    display: block;
    height: 1px;
    left: 32rpx;
    position: absolute;
    width: calc(100% - 32rpx);
}
.vy {
    background-color: #fff;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    height: 96rpx;
    justify-content: space-between;
    overflow: hidden;
    padding: 0 32rpx;
    position: relative;
}
.vy,
.vy .j2 {
    align-items: center;
    display: flex;
}
.vy .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.vy .nj {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.vy .nj .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/43f6.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    position: relative;
    width: 24rpx;
}
</style>
