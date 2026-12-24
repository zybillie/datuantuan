<template>
    <view>
        <r style="display: contents">
            <el usePlace title="地区选择"></el>
            <v class="d6g">
                <v class="df0">
                    {{ region.regionName }}
                    <text class="eeo">({{ selectNum }}/{{ cityList.length }})</text>
                </v>
                <v class="d6h">
                    <v
                        @tap.native.stop.prevent="handleCityClick($event, { city: item, index })"
                        :class="'df2 ' + (item.regionName.length > 5 ? 'j6' : '')"
                        :data-city="item"
                        :data-index="index"
                        v-for="(item, index) in cityList"
                        :key="index"
                    >
                        <m useNewTheme :disabled="item.checkStatus === CheckStatus.DISABLED" :select="item.checkStatus !== CheckStatus.UNSELECT"></m>

                        <v class="df3">{{ item.regionName }}</v>
                    </v>
                </v>
                <v class="ha">
                    <v class="cy6">
                        <v @tap.native="handleSelectAll" class="azs">
                            <m :select="selectAll"></m>
                            <v class="dsz">全选</v>
                        </v>
                        <v @tap.native="handleConfirm" class="lm">
                            确定
                            <text v-if="selectNum > 0">（已选{{ selectNum }}个市）</text>
                        </v>
                    </v>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../$/a5');
var i = require('../../../c');
var a = require('../../c');
var s = {
    UNSELECT: 1,
    SELECTED: 2,
    DISABLED: 3
};
(0, e.p)({
    pageProperties: a.cl,
    data: {
        CheckStatus: s,
        region: {},
        cityList: [],
        selectNum: 0,
        selectAll: false
    },
    onLoad() {
        this.$eventChannel.once(79, (t) => {
            var { region: e } = t;
            this.initCityData(e);
        });
    },
    initCityData(t) {
        var { cityList: e } = t;
        this.setData(
            {
                region: t,
                cityList: e
            },
            this.updateSelectStatus
        );
    },
    updateSelectStatus() {
        var { cityList: t } = this;
        var e = t.filter((t) => t.checkStatus === s.UNSELECT).length;
        this.setData({
            selectNum: t.length - e,
            selectAll: e <= 0
        });
    },
    handleCityClick(t) {
        var { city: e, index: a } = (0, i.g)(t);
        if (e.checkStatus !== s.DISABLED) {
            var { cityList: c } = this;
            if (e.checkStatus === s.UNSELECT) {
                e.checkStatus = s.SELECTED;
            } else {
                e.checkStatus = s.UNSELECT;
            }
            c[a] = e;
            this.setData(
                {
                    cityList: c
                },
                () => {
                    this.updateSelectStatus();
                }
            );
        } else {
            this.$showToast({
                title: '此地区已设置其他运费规则，无法重复设置'
            });
        }
    },
    handleSelectAll() {
        var { selectAll: t, cityList: e } = this;
        var i = !t;
        var a = e.map((t) => (t.checkStatus === s.DISABLED || (t.checkStatus = i ? s.SELECTED : s.UNSELECT), t));
        this.setData(
            {
                cityList: a
            },
            () => {
                this.updateSelectStatus();
            }
        );
    },
    handleConfirm() {
        var { region: e, cityList: a } = this;
        var s = t(
            t({}, e),
            {},
            {
                cityList: a
            }
        );
        this.$eventChannel.emit(80, {
            region: s
        });
        (0, i.dy)();
    }
});
</script>
<style>
.d6g {
    background-color: #fff;
    line-height: 1;
    min-height: 100vh;
}
.d6g .df0 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    padding: 40rpx 32rpx;
}
.d6g .d6h {
    display: flex;
    flex-wrap: wrap;
    padding-left: 2rpx;
    padding-right: 4rpx;
}
.d6g .d6h .df2 {
    align-items: center;
    display: flex;
    margin-bottom: 40rpx;
    margin-left: 28rpx;
    margin-right: 28rpx;
    overflow: hidden;
    white-space: nowrap;
    width: 192rpx;
}
.d6g .d6h .df2.j6 {
    width: 440rpx;
}
.d6g .d6h .df2 .df3 {
    color: #151516;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.d6g .ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
}
.d6g .ha .cy6 {
    height: 138rpx;
    justify-content: space-between;
    padding: 24rpx;
}
.d6g .ha .cy6,
.d6g .ha .cy6 .azs {
    align-items: center;
    display: flex;
}
.d6g .ha .cy6 .azs .dsz {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.d6g .ha .cy6 .lm {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 456rpx;
}
</style>
