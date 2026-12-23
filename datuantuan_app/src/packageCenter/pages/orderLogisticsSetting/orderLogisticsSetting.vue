<template>
    <view>
        <r style="display: contents">
            <el usePlace title="物流轨迹"></el>
            <v class="c-m">
                <v class="left">
                    <v class="t">物流轨迹展示</v>
                    <v class="dl">订单列表支持显示最新的一条物流轨迹</v>
                </v>
                <switch @tap="handleChangeShowType" :checked="showType == ORDER_LOGISTICS_SHOW_TYPE.SHOW" color="#07C160" style="scale: 0.88"></switch>
            </v>
            <v class="c-n" v-for="(item, index) in ATTENTION_INFO" :key="index">{{ item }}</v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../$/a5');
var r = require('../../$/kq');
var a = require('../../c');
var i = {
    NO_SHOW: 0,
    SHOW: 1
};
(0, t.p)({
    pageProperties: a.cl,
    data: {
        ATTENTION_INFO: ['注意事项：', '1. 开启后，订单列表中仅支持显示最新的一条物流轨迹。', '2. 若订单显示“暂无物流轨迹”，请先到物流列表页自查。'],
        showType: i.NO_SHOW,
        ORDER_LOGISTICS_SHOW_TYPE: i
    },
    onSignIn() {
        this.querySetting();
    },
    querySetting: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, r.g)({
                data: {
                    settingGroup: 5
                }
            }).catch(e.e),
            function (r) {
                var a = (0, e.k)(r || {}, 'result.expressTraceBizMod');
                that.setData({
                    showType: a
                });
            }
        );
    }),
    handleChangeShowType: (0, e._)(function () {
        var that = this;
        var { showType: r } = that;
        that.$click({
            page_el_sn: 5574159
        });
        return (0, e.G)(
            (0, e.o)(
                function () {
                    var a = r === i.SHOW ? i.NO_SHOW : i.SHOW;
                    return (0, e.f)(
                        (0, e.ct)({
                            data: {
                                expressTraceBizMod: a
                            }
                        }),
                        function (e) {
                            if (e) {
                                that.setData({
                                    showType: a
                                });
                                that.$showToast({
                                    title: '设置成功'
                                });
                            }
                        }
                    );
                },
                function () {
                    that.$showToast({
                        title: '设置失败，请稍后重试'
                    });
                }
            )
        );
    })
});
</script>
<style>
.c-m {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 136rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 0 15rpx 0 32rpx;
    width: 100%;
}
.c-m .left .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.c-m .left .dl {
    line-height: 26rpx;
    margin-top: 16rpx;
}
.c-m .left .dl,
.c-n {
    color: #9c9c9c;
    font-size: 26rpx;
}
.c-n {
    line-height: 36rpx;
    padding: 0 32rpx;
}
</style>
