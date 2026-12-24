<template>
    <view>
        <r style="display: contents">
            <el usePlace title="店铺设置"></el>
            <v class="deo">
                <v class="dep">
                    <v class="deq">长期售卖的产品更适合加进店铺中，方便用户浏览和下单</v>
                </v>
                <v class="der">
                    <v class="left">
                        <v class="t">店铺营业状态</v>
                        <v class="dl">营业时团长主页显示店铺入口</v>
                    </v>
                    <v @tap.native="toggleMallStatusPanelShow" class="right">
                        <v class="am6">{{ mallBizStatus === MALL_STATUS.PAUSED ? '暂停营业' : '正在营业' }}</v>
                        <v class="d"></v>
                    </v>
                </v>
                <v class="bpd" v-if="mallBizStatus === MALL_STATUS.ACTIVE">
                    <v class="b4s">店铺入口展示</v>
                    <v class="des">
                        <v class="det">
                            <v class="setting-label">团长主页-个人信息底部</v>
                            <switch disabled @tap="handleSwitchChange" :checked="mallPhpEntEnable" class="deu" color="#07C160" data-key="mallPhpEntEnable"></switch>
                        </v>
                        <v @tap.native="slectEntranceStyle($event, { status: 0 })" class="item" :data-status="0" v-if="mallPhpEntEnable">
                            <v class="left">
                                <v class="vr">
                                    <m :select="mallPhpEntLayout === 0"></m>
                                </v>
                            </v>
                            <a src="wx/a00b" vClass="dev"></a>
                        </v>
                        <v @tap.native="slectEntranceStyle($event, { status: 1 })" class="item" :data-status="1" v-if="mallPhpEntEnable">
                            <v class="left">
                                <v class="vr">
                                    <m :select="mallPhpEntLayout === 1"></m>
                                </v>
                            </v>
                            <a src="wx/f4bc" vClass="dew"></a>
                        </v>
                    </v>
                </v>
            </v>
            <t></t>
            <an id="_wxModal"></an>
            <kw @close="toggleMallStatusPanelShow" @succeed="setMallBizStatus" :mallBizStatus="mallBizStatus" :show="showMallStatusPanel"></kw>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var l = require('../../../c');
var n = require('../../$/a5');
var e = require('../../$/kq');
var i = require('../../c');
var r = require('../../$/gs');
var u = 5;
var o = {
    TOP: 0,
    BOTTOM: 1
};
var s = {
    default: 0,
    hasGoods: 1
};
(0, n.p)({
    pageProperties: i.cX,
    data: {
        LAYOUT_TYPE: o,
        MALL_STATUS: r.M,
        mallEntranceEnable: true,
        mallEntranceLayout: o.TOP,
        mallPhpEntLayout: s.default,
        mallPhpEntEnable: true,
        mallBizStatus: r.M.ACTIVE,
        limitMallGoodsNum: u,
        showMallStatusPanel: false
    },
    onLoad: (0, l._)(function () {
        this.getLimitGoodsNum();
        this.getSettingData();
        return (0, l.f)();
    }),
    getLimitGoodsNum: (0, l._)(function () {
        var that = this;
        return (0, l.f)((0, l.bg)().getConfig(), function (a) {
            var { activityMallEntrance: l } = a || {};
            var { minGoodsNum: n = u } = l || {};
            that.setData({
                limitMallGoodsNum: n
            });
        });
    }),
    getSettingData() {
        (0, e.g)({
            data: {
                settingGroup: 7
            }
        })
            .then((t) => {
                var {
                    mallPhpEntEnable: a = true,
                    mallBizStatus: l = r.M.ACTIVE,
                    mallPhpEntLayout: n = s.default,
                    mallEntranceSetting: { mallEntranceEnable: e = true, mallEntranceLayout: i = o.TOP } = {}
                } = (null == t ? void 0 : t.result) || {};
                this.setData({
                    mallEntranceEnable: e,
                    mallPhpEntLayout: n,
                    mallEntranceLayout: i,
                    mallPhpEntEnable: a,
                    mallBizStatus: l
                });
            })
            .catch(l.e);
    },
    handleSwitchChange: (0, l._)(function (t) {
        var that = this;
        var { key: e } = (0, l.g)(t);
        return (0, l.D)(function () {
            if (e !== that[e]) {
                var t = !that[e];
                return (0, l.f)(that.handleSubmit(a({}, e, t)), function (l) {
                    if (l) {
                        that.setData(a({}, e, t));
                    }
                });
            }
        });
    }),
    slectEntranceStyle: (0, l._)(function (t) {
        var that = this;
        var { status: n } = (0, l.g)(t);
        var { mallPhpEntLayout: e } = that;
        return (0, l.D)(function () {
            if (e !== n) {
                return (0, l.f)(
                    that.handleSubmit({
                        mallPhpEntLayout: n
                    }),
                    function (t) {
                        if (t) {
                            that.setData({
                                mallPhpEntLayout: n
                            });
                        }
                    }
                );
            }
        });
    }),
    toggleMallStatusPanelShow() {
        var { showMallStatusPanel: t } = this;
        this.setData({
            showMallStatusPanel: !t
        });
    },
    setMallBizStatus: (0, l._)(function (t) {
        var { status: a } = (0, l.g)(t);
        this.setData({
            mallBizStatus: a
        });
        return (0, l.f)();
    }),
    handleSubmit: (0, l._)(function (a) {
        var that = this;
        var { mallEntranceEnable: e, mallEntranceLayout: i, mallPhpEntEnable: r } = that;
        var u = t(
            {
                mallPhpEntEnable: r,
                mallEntranceEnable: e,
                mallEntranceLayout: i
            },
            a
        );
        return (0, l.f)(
            (0, l.ct)({
                data: u
            }).catch((t) => {
                that.$showToast({
                    title: t.errorMsg || '网络错误，请稍后重试'
                });
            }),
            function (t) {
                if (t) {
                    that.$showToast({
                        title: '设置成功'
                    });
                    l.J.trigger('editChainDetail', {});
                    u.mallEntranceEnable ||
                        u.mallPhpEntEnable ||
                        setTimeout(() => {
                            that.$showModal({
                                content: '团长主页的店铺入口已关闭，团员无法查看店铺',
                                confirmText: '我知道了',
                                showCancel: false
                            });
                        }, 1000);
                }
                return t;
            }
        );
    })
});
</script>
<style>
page {
    background-color: #fff;
}
.deo .dep .deq {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 32rpx;
}
.deo .der {
    background-color: #fff;
    display: flex;
    line-height: 1;
    padding: 32rpx;
}
.deo .der .t {
    color: #151516;
    font-size: 30rpx;
}
.deo .der .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.deo .der .left {
    flex-grow: 1;
}
.deo .der .right {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-shrink: 0;
}
.deo .der .right .d {
    margin-left: 4rpx;
}
.deo .bpd {
    background-color: #fff;
    margin-top: 24rpx;
}
.deo .bpd .b4s {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    padding: 27rpx 32rpx;
}
.deo .bpd .des {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 0 32rpx;
}
.deo .bpd .det {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    justify-content: space-between;
}
.deo .bpd .det .deu {
    position: relative;
    right: -8rpx;
}
.deo .bpd .item {
    align-items: stretch;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    margin-bottom: 20rpx;
    width: 686rpx;
}
.deo .bpd .item .left {
    align-items: center;
    display: flex;
    flex-grow: 1;
    flex-shrink: 0;
}
.deo .bpd .item .left .vr {
    border-radius: 100%;
    height: 36rpx;
    width: 36rpx;
}
.deo .bpd .item .dev {
    display: block;
    height: 482rpx;
    width: 618rpx;
}
.deo .bpd .item .dew {
    display: block;
    height: 720rpx;
    width: 618rpx;
}
</style>
