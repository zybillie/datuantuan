<template>
    <view>
        <r style="display: contents">
            <el usePlace title="不配送地区"></el>
            <v class="dfx">
                <v class="ck-">
                    <v class="dfy">
                        <v class="dfz">
                            <v class="df0">{{ provinceName }}</v>
                            <v class="df1">({{ selectedCityCount }}/{{ cityIdList.length }})</v>
                        </v>
                        <v class="dfp">
                            <v class="df2" v-for="(item, index) in cityIdList" :key="index">
                                <v @tap.native="handleTapCity($event, { cityId: item })" class="r8" :data-city-id="item">
                                    <m :select="cityMap[item].checkStatus === CheckStatus.SELECTED"></m>
                                </v>

                                <v @tap.native="handleTapCityDetail($event, { cityId: item })" class="df3" :data-city-id="item">
                                    {{ cityMap[item].region_name }}({{ cityMap[item].selectedDistinctCount || 0 }}/{{ cityMap[item].children.length }})
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <t></t>
                <v class="dfs bcp">
                    <v class="bk6">
                        <v @tap.native="handleTapAll" class="b-c">
                            <v class="r8">
                                <m :select="isSelectAll"></m>
                            </v>
                            全选
                        </v>
                        <v @tap.native="handleSubmit" class="btn">确定</v>
                    </v>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var e = require('../../$/a5');
var i = require('../../c');
var c = {
    UNSELECT: 1,
    SELECTED: 2,
    DISABLED: 3
};
(0, e.p)({
    pageProperties: i.d8,
    data: {
        CheckStatus: c,
        cityMap: {},
        provinceName: '',
        selectedCityCount: 0,
        cityIdList: [],
        isSelectAll: false
    },
    onLoad: (0, t._)(function () {
        var that = this;
        that.$eventChannel.on(258, (t) => {
            var i = {};
            var a = [];
            var l = 0;
            t.children.forEach((t) => {
                if (t.checkStatus === c.SELECTED) {
                    l += 1;
                }
                t.selectedDistinctCount = t.children.filter((t) => t.checkStatus === c.SELECTED).length;
                i[t.id] = t;
                a.push(t.id);
            });
            that.setData({
                provinceName: t.region_name,
                cityIdList: a,
                cityMap: i,
                selectedCityCount: l,
                isSelectAll: a.length === l
            });
        });
        return (0, t.f)();
    }),
    handleTapCity(e) {
        var { cityId: i } = (0, t.g)(e);
        var { cityIdList: a, cityMap: l } = this;
        var n = l[i].checkStatus === c.SELECTED;
        l[i].children.forEach((t) => {
            t.checkStatus = n ? c.UNSELECT : c.SELECTED;
        });
        l[i].selectedDistinctCount = n ? 0 : l[i].children.length;
        l[i].checkStatus = n ? c.UNSELECT : c.SELECTED;
        var s = a.filter((t) => l[t].checkStatus === c.SELECTED).length;
        this.setData({
            cityMap: l,
            selectedCityCount: s,
            isSelectAll: s === a.length
        });
    },
    handleTapCityDetail(e) {
        var { cityId: i } = (0, t.g)(e);
        var { cityIdList: a, cityMap: l } = this;
        this.$eventChannel.clear(261);
        this.$eventChannel.on(261, (t) => {
            l[i].children = t;
            var e = t.filter((t) => t.checkStatus === c.SELECTED).length;
            l[i].selectedDistinctCount = e;
            l[i].checkStatus = e > 0 ? c.SELECTED : c.UNSELECT;
            var n = a.filter((t) => l[t].checkStatus === c.SELECTED).length;
            this.setData({
                cityMap: l,
                selectedCityCount: n,
                isSelectAll: n === a.length
            });
        });
        this.$eventChannel.emitPromise(260, l[i]);
        (0, t.O)({
            url: t.L.settingNoShippingDistinct
        });
    },
    handleTapAll() {
        var { cityIdList: t, cityMap: e, isSelectAll: i } = this;
        t.forEach((t) => {
            e[t].checkStatus = i ? c.UNSELECT : c.SELECTED;
            e[t].selectedDistinctCount = i ? 0 : e[t].children.length;
            e[t].children.forEach((t) => {
                t.checkStatus = i ? c.UNSELECT : c.SELECTED;
            });
        });
        this.setData({
            cityMap: e,
            selectedCityCount: i ? 0 : t.length,
            isSelectAll: !i
        });
    },
    handleSubmit() {
        var { cityIdList: e, cityMap: i } = this;
        var c = e.map((t) => i[t]);
        this.$eventChannel.emit(259, c);
        (0, t.dy)();
    }
});
</script>
<style>
.dfx {
    padding-bottom: 162rpx;
}
.dfx .ck- {
    background-color: #fff;
}
.dfx .ck- .dfy .dfz {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: flex-start;
    padding-left: 24rpx;
}
.dfx .ck- .dfy .dfz .df0 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.dfx .ck- .dfy .dfz .df1 {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-left: 4rpx;
}
.dfx .ck- .dfy .dfp {
    flex-wrap: wrap;
    margin-left: 40rpx;
    padding: 20rpx 0;
}
.dfx .ck- .dfy .dfp,
.dfx .ck- .dfy .dfp .df2 {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.dfx .ck- .dfy .dfp .df2 {
    height: 72rpx;
    min-width: 50%;
}
.dfx .ck- .dfy .dfp .df2 .r8 {
    margin-right: 16rpx;
}
.dfx .ck- .dfy .dfp .df2 .df3 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: flex-start;
    white-space: nowrap;
}
.dfx .ck- .dfy .dfp .df2 .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f6aa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.dfx .dfs {
    background: #fff;
    border-top: 2rpx solid #f4f4f4;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 102;
}
.dfx .dfs .b-c,
.dfx .dfs .bk6 {
    align-items: center;
    display: flex;
    justify-content: flext-start;
}
.dfx .dfs .b-c {
    color: #151516;
    font-size: 28rpx;
    margin-right: 40rpx;
    white-space: nowrap;
}
.dfx .dfs .b-c .r8 {
    margin-right: 20rpx;
}
.dfx .dfs .btn {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 554rpx;
}
</style>
