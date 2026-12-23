<template>
    <view>
        <r style="display: contents">
            <el usePlace title="高级设置"></el>
            <v class="aiy">
                <v>
                    <v class="t">自动取消最早置顶团</v>
                    <v class="c-e">置顶超过上限时，优先取消最早置顶的团购</v>
                </v>
                <switch @tap="handleSwitchTopRemoveLowest" :checked="groupTopRemoveLowestEnable" color="#07C160" style="scale: 0.88"></switch>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var o = require('../../$/kq');
var a = require('../../$/a5');
var s = require('../../c');
(0, a.p)({
    pageProperties: s.ce,
    data: {
        groupTopRemoveLowestEnable: false
    },
    onLoad() {
        (0, o.g)({
            data: {
                settingGroup: 15
            }
        }).then((e) => {
            var { success: t, result: o } = e;
            if (t) {
                var { groupTopRemoveLowest: a } = o;
                this.setData({
                    groupTopRemoveLowestEnable: !!a
                });
            }
        });
    },
    handleSwitchTopRemoveLowest() {
        var { groupTopRemoveLowestEnable: o } = this;
        this.$showLoading();
        this.$baseRequest(
            e(
                e({}, t.f7),
                {},
                {
                    convertRequestToSnake: true,
                    data: {
                        groupTopRemoveLowest: o ? 0 : 1
                    }
                }
            )
        )
            .then(() => {
                this.$hideLoading();
                this.$showToast({
                    title: o ? '已关闭' : '已开启'
                });
                this.setData({
                    groupTopRemoveLowestEnable: !o
                });
            })
            .catch(() => {
                this.$hideLoading();
            });
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.aiy {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    line-height: 1;
    padding: 32rpx;
}
.aiy .t {
    color: #151516;
    font-size: 32rpx;
}
.aiy .c-e {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 14rpx;
}
</style>
