<template>
    <view>
        <r style="display: contents">
            <el usePlace title="帮卖小团会员设置"></el>
            <v class="die">
                <v class="des">
                    帮卖小团是否享受会员折扣
                    <switch @change="toggleSetting" :checked="enable" color="#07C160" data-item-name="enable"></switch>
                </v>
                <v class="des">
                    帮卖小团是否积累成长值
                    <switch @change="toggleSetting" :checked="scoreEnable" color="#07C160" data-item-name="scoreEnable"></switch>
                </v>
            </v>
            <v class="m2">
                <v class="t">温馨提示：</v>
                <v class="h9">1. 打开全局设置，您帮卖的所有团购可以享受会员折扣，您可在团详情页针对单个团购设置是否享受会员折扣</v>
                <v class="h9">2. 关闭全局设置，您帮卖的所有团购不可享受会员折扣，曾开启过折扣的小团也会同步关闭折扣设置</v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var a = require('../../../c');
var t = require('../../$/a5');
var n = require('../../c');
(0, t.p)({
    pageProperties: n.dm,
    data: {
        enable: false,
        scoreEnable: false
    },
    staticData: {
        init: false
    },
    onLoad() {
        var that = this;
        a.J.listen(175, function (a) {
            var { helpSellEnable: t = false, helpSellScoreEnable: n = false } = void 0 === a ? {} : a;
            that.setData({
                enable: t,
                scoreEnable: n
            });
            that.staticData.init = true;
        });
        this.staticData.init ||
            (0, n.bS)({
                noErrorToast: true,
                convertToCamel: true
            })
                .then((e) => {
                    var { helpSellEnable: a, helpSellScoreEnable: t } = e;
                    this.setData({
                        enable: !!a,
                        scoreEnable: !!t
                    });
                })
                .catch(a.e);
    },
    onUnload() {
        a.J.cancel(175);
    },
    toggleSetting: (0, a._)(function (t) {
        var that = this;
        var { itemName: l } = (0, a.g)(t);
        var { enable: r, scoreEnable: o } = that;
        that.$showLoading({
            title: '设置中',
            mask: true
        });
        return (0, a.n)(
            (0, a.o)(
                function () {
                    return (0, a.f)(
                        (0, n.dn)({
                            data: Object.assign(
                                {
                                    enable: r ? 1 : 0,
                                    scoreEnable: o ? 1 : 0
                                },
                                e({}, l, that[l] ? 0 : 1)
                            )
                        }),
                        function () {
                            that.$showToast({
                                title: '设置成功'
                            });
                            that.setData(e({}, l, !that[l]));
                        }
                    );
                },
                function () {
                    that.setData(e({}, l, that[l]));
                }
            ),
            function () {
                that.$hideLoading();
            }
        );
    })
});
</script>
<style>
.die {
    background-color: #fff;
    width: 100%;
}
.die .des {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    justify-content: space-between;
    min-height: 112rpx;
    padding: 0 32rpx;
    width: 100%;
}
.m2 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 72rpx 32rpx;
}
.m2 .t {
    margin-bottom: 24rpx;
}
.m2 .h9 {
    margin-bottom: 34rpx;
}
</style>
