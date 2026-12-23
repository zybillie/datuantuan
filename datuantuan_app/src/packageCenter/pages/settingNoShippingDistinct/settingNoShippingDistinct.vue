<template>
    <view>
        <r style="display: contents">
            <el usePlace title="不配送地区"></el>
            <v class="df4">
                <v class="ck-">
                    <v class="dfy">
                        <v class="dfz">
                            <v class="df0">{{ cityName }}</v>
                            <v class="df1">({{ selectedDistinctCount }}/{{ distinctIdList.length }})</v>
                        </v>
                        <v class="dfp">
                            <v
                                @tap.native="handleTapDistinct($event, { distinctId: item })"
                                class="df5"
                                :data-distinct-id="item"
                                v-for="(item, index) in distinctIdList"
                                :key="index"
                            >
                                <v class="r8">
                                    <m :select="distinctMap[item].checkStatus === CheckStatus.SELECTED"></m>
                                </v>

                                <v class="df6">{{ distinctMap[item].region_name }}</v>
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
var i = require('../../$/a5');
var e = require('../../c');
var s = {
    UNSELECT: 1,
    SELECTED: 2,
    DISABLED: 3
};
(0, i.p)({
    pageProperties: e.d8,
    data: {
        CheckStatus: s,
        distinctMap: {},
        provinceName: '',
        selectedDistinctCount: 0,
        distinctIdList: [],
        isSelectAll: false
    },
    onLoad: (0, t._)(function () {
        var that = this;
        that.$eventChannel.on(260, (t) => {
            var e = {};
            var a = [];
            var c = 0;
            t.children.forEach((t) => {
                if (t.checkStatus === s.SELECTED) {
                    c += 1;
                }
                e[t.id] = t;
                a.push(t.id);
            });
            that.setData({
                cityName: t.region_name,
                distinctIdList: a,
                distinctMap: e,
                selectedDistinctCount: c,
                isSelectAll: a.length === c
            });
        });
        return (0, t.f)();
    }),
    handleTapDistinct(i) {
        var { distinctId: e } = (0, t.g)(i);
        var { distinctIdList: a, distinctMap: c } = this;
        var n = c[e].checkStatus === s.SELECTED;
        c[e].checkStatus = n ? s.UNSELECT : s.SELECTED;
        var d = a.filter((t) => c[t].checkStatus === s.SELECTED).length;
        this.setData({
            distinctMap: c,
            selectedDistinctCount: d,
            isSelectAll: d === a.length
        });
    },
    handleTapAll() {
        var { distinctIdList: t, distinctMap: i, isSelectAll: e } = this;
        t.forEach((t) => {
            i[t].checkStatus = e ? s.UNSELECT : s.SELECTED;
        });
        this.setData({
            distinctMap: i,
            selectedDistinctCount: e ? 0 : t.length,
            isSelectAll: !e
        });
    },
    handleSubmit() {
        var { distinctIdList: i, distinctMap: e } = this;
        var s = i.map((t) => e[t]);
        this.$eventChannel.emit(261, s);
        (0, t.dy)();
    }
});
</script>
<style>
.df4 {
    padding-bottom: 162rpx;
}
.df4 .ck- {
    background-color: #fff;
}
.df4 .ck- .dfy .dfz {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: flex-start;
    padding-left: 24rpx;
}
.df4 .ck- .dfy .dfz .df0 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.df4 .ck- .dfy .dfz .df1 {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-left: 4rpx;
}
.df4 .ck- .dfy .dfp {
    flex-wrap: wrap;
    margin-left: 40rpx;
    padding: 20rpx 0;
}
.df4 .ck- .dfy .dfp,
.df4 .ck- .dfy .dfp .df5 {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.df4 .ck- .dfy .dfp .df5 {
    height: 80rpx;
    margin-right: 86rpx;
}
.df4 .ck- .dfy .dfp .df5 .r8 {
    margin-right: 16rpx;
}
.df4 .ck- .dfy .dfp .df5 .df6 {
    white-space: nowrap;
}
.df4 .dfs {
    background: #fff;
    border-top: 2rpx solid #f4f4f4;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 102;
}
.df4 .dfs .b-c,
.df4 .dfs .bk6 {
    align-items: center;
    display: flex;
    justify-content: flext-start;
}
.df4 .dfs .b-c {
    color: #151516;
    font-size: 28rpx;
    margin-right: 40rpx;
    white-space: nowrap;
}
.df4 .dfs .b-c .r8 {
    margin-right: 20rpx;
}
.df4 .dfs .btn {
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
