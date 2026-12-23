<template>
    <view>
        <r style="display: contents">
            <el customBackHandle @back="handleBack" title="选择商品" :usePlace="settedGoodsList.length + unsettedGoodsList.length > 0"></el>
            <block v-if="settedGoodsList.length + unsettedGoodsList.length > 0">
                <v class="eda">
                    <v class="edb">全民轻松购物，阶梯价拉新效果提升75%</v>
                    <e @onImpr="onImprLadderPriceTeachBtn">
                        <v @tap.native="navToLadderPriceTeach" class="edc">
                            <v class="edd">查看案例</v>
                        </v>
                    </e>
                </v>
                <v class="d5w" v-if="settedGoodsList.length > 0">
                    <v class="ede">
                        <text style="margin-right: 4rpx">{{ settedGoodsList.length }}</text>
                        个商品已设置阶梯价
                    </v>
                    <v class="abd edf">
                        <v class="abe" v-if="isExpended || index < EXPEND_LIMIT" v-for="(item, index) in settedGoodsList" :key="index">
                            <m2 isSetted @cancelSetting="handleCancelSetting" @goToSetting="handleGoToSetting" class="right" :goodsInfo="goodsMap[item]"></m2>
                        </v>
                    </v>
                    <v @tap.native="handleExpend" class="d15" v-if="!isExpended && settedGoodsList.length > EXPEND_LIMIT">
                        查看全部
                        <v class="bsc"></v>
                    </v>
                </v>
                <v class="d5w" v-if="unsettedGoodsList.length > 0">
                    <v class="ede">
                        以下
                        <text style="margin: 0 4rpx">{{ unsettedGoodsList.length }}</text>
                        个商品可设置阶梯价
                        <v class="h1">已设置多规格/秒杀/助力低价购/拼团的商品不在列表中</v>
                    </v>
                    <v class="abd">
                        <v class="abe" v-for="(item, index) in unsettedGoodsList" :key="index">
                            <m2 @goToSetting="handleGoToSetting" class="right" :goodsInfo="goodsMap[item]"></m2>
                        </v>
                    </v>
                </v>
                <block v-if="showBottomBtn">
                    <v class="edg">
                        <t></t>
                    </v>
                    <v class="fe">
                        <v @tap.native="handleConfirm" class="zw">确定</v>
                        <t></t>
                    </v>
                </block>
            </block>
            <v class="tt" :style="'margin-top: ' + kttHeader.navBarHeightRpx + 'rpx'" v-else>
                <bw hintText="暂无商品" type="search"></bw>
            </v>
            <io
                @cancel="parseEventDynamicCode($event, confirmDialog.onCancel)"
                @confirm="parseEventDynamicCode($event, confirmDialog.onConfirm)"
                :cancelText="confirmDialog.cancelText"
                :confirmText="confirmDialog.confirmText"
                :title="confirmDialog.title"
                :useSlotBody="confirmDialog.dialogType === CONFIRM_DIALOG_TYPE.SOLD_NOTICE"
                v-if="confirmDialog.visible"
            >
                <v class="edh" slot="body" v-if="confirmDialog.dialogType === CONFIRM_DIALOG_TYPE.SOLD_NOTICE">
                    <v class="t">{{ confirmDialog.title }}</v>
                    <v class="dd" v-if="confirmDialog.goodsInfo.goodsStepPrice">
                        修改阶梯价规则发布后，将在已团数量上
                        <text>继续累加</text>
                        ，截团后执行最新规则，按
                        <text>已团总数量</text>
                        计算并给所有参团顾客退还差价
                    </v>
                    <v class="dd" v-else>
                        设置阶梯价发布后，将在已团数量上
                        <text>继续累加</text>
                        ，截团后按最终
                        <text>已团总数量</text>
                        计算并给所有参团顾客退还差价
                    </v>
                </v>
            </io>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var o = require('../../$/a5');
var i = require('../../../c');
var s = require('../../c');
var a = require('../../$/gk');
var n = {
    SOLD_NOTICE: 'SOLD_NOTICE'
};
var d = 4737044;
(0, o.p)({
    pageProperties: s.dU,
    mixins: [i.gf],
    data: {
        EXPEND_LIMIT: 3,
        CONFIRM_DIALOG_TYPE: n,
        isExpended: false,
        settedGoodsList: [],
        unsettedGoodsList: [],
        goodsMap: {},
        showBottomBtn: false,
        editedGoodsMap: {},
        confirmDialog: {
            visible: false
        },
        isModify: false,
        disableErrMsg: ''
    },
    cancelStepPriceInfoListener: null,
    cancelGoodsItemUpdateListener: null,
    onLoad() {
        this.addGoodsListListener();
    },
    onUnload() {
        if (this.cancelStepPriceInfoListener) {
            this.cancelStepPriceInfoListener();
        }
        if (this.cancelGoodsItemUpdateListener) {
            this.cancelGoodsItemUpdateListener();
        }
        i.J.cancelEvent(207);
    },
    addGoodsListListener() {
        this.cancelStepPriceInfoListener = i.J.listen(201, (e) => {
            var { goodsList: o, isModify: i, errMsg: s } = e;
            var a = [];
            var n = [];
            var d = {};
            (o || []).forEach((e) => {
                var { goodsStepPrice: o, unique: i } = e;
                (o ? a : n).push(i);
                d[i] = t({}, e);
            });
            this.setData({
                settedGoodsList: a,
                unsettedGoodsList: n,
                goodsMap: d,
                isModify: i,
                disableErrMsg: s || ''
            });
        });
    },
    handleExpend() {
        this.setData({
            isExpended: true
        });
    },
    handleCancelSetting(e) {
        var { unique: t } = (0, i.g)(e);
        if (t) {
            this.setData({
                confirmDialog: {
                    visible: true,
                    title: '确定要删除该阶梯价规则吗？',
                    cancelText: '取消',
                    confirmText: '确定',
                    onCancel: 'handleDeleteCancel',
                    onConfirm: 'handleDeleteConfirm',
                    unique: t
                }
            });
        }
    },
    handleDeleteCancel() {
        this.setData({
            confirmDialog: {
                visible: false
            }
        });
    },
    handleDeleteConfirm() {
        var { settedGoodsList: t, unsettedGoodsList: o, confirmDialog: i } = this;
        var { unique: s } = i;
        if (s) {
            this.setData(
                e(
                    e(
                        {
                            confirmDialog: {
                                visible: false
                            },
                            showBottomBtn: true,
                            settedGoodsList: t.filter((e) => e !== s),
                            unsettedGoodsList: o.concat([s])
                        },
                        'goodsMap.' + s + '.goodsStepPrice',
                        null
                    ),
                    'editedGoodsMap.' + s,
                    true
                )
            );
        }
    },
    handleGoToSetting(e) {
        var { unique: t } = (0, i.g)(e);
        var { isModify: o, disableErrMsg: s } = this;
        var a = this.goodsMap[t];
        s
            ? this.$showToast({
                  title: s
              })
            : t &&
              a &&
              (a.soldQuantity && o
                  ? this.setData({
                        confirmDialog: {
                            visible: true,
                            title: '该商品已团购' + a.soldQuantity + '件',
                            cancelText: '取消',
                            confirmText: '继续设置',
                            onCancel: 'handleSoldNoticeCancel',
                            onConfirm: 'handleSoldNoticeConfirm',
                            goodsInfo: a,
                            dialogType: n.SOLD_NOTICE
                        }
                    })
                  : this.goToSetting(a));
    },
    handleSoldNoticeCancel() {
        this.setData({
            confirmDialog: {
                visible: false
            }
        });
    },
    handleSoldNoticeConfirm() {
        var { goodsInfo: e } = this.confirmDialog;
        this.handleSoldNoticeCancel();
        this.goToSetting(e);
    },
    goToSetting(e) {
        if (e) {
            i.J.cancelEvent(207);
            if (this.cancelGoodsItemUpdateListener) {
                this.cancelGoodsItemUpdateListener();
            }
            this.cancelGoodsItemUpdateListener = i.J.listen(207, this.onGoodsInfoUpdate.bind(this));
            i.J.cancelEvent(203);
            i.J.trigger(203, {
                goodsInfo: e
            });
            (0, i.O)({
                url: i.L.stepPriceSetting
            });
        }
    },
    onGoodsInfoUpdate(t) {
        var { goodsInfo: o } = void 0 === t ? {} : t;
        if (o) {
            var { unique: i } = o;
            var { goodsMap: s, showBottomBtn: a, settedGoodsList: n, unsettedGoodsList: d } = this;
            var l = s[i];
            var c = e(e({}, 'goodsMap.' + i, o), 'editedGoodsMap.' + i, true);
            l.goodsStepPrice && !o.goodsStepPrice
                ? ((c.settedGoodsList = n.filter((e) => e !== i)), (c.unsettedGoodsList = d.concat([i])))
                : !l.goodsStepPrice && o.goodsStepPrice && ((c.settedGoodsList = n.concat([i])), (c.unsettedGoodsList = d.filter((e) => e !== i)));
            a || (c.showBottomBtn = true);
            this.setData(c);
        }
    },
    handleConfirm() {
        var { settedGoodsList: e, goodsMap: t, editedGoodsMap: o } = this;
        i.J.cancelEvent(202);
        i.J.trigger(202, {
            settedGoodsList: e,
            editedGoodsList: Object.keys(o),
            goodsMap: t
        });
        (0, i.dy)();
    },
    handleBack() {
        this.showBottomBtn
            ? this.setData({
                  confirmDialog: {
                      visible: true,
                      title: '您还未保存编辑，退出后本次修改不会保存',
                      cancelText: '确认退出',
                      confirmText: '返回保存',
                      onCancel: 'handleBackConfirm',
                      onConfirm: 'handleBackCancel'
                  }
              })
            : (0, i.dy)();
    },
    handleBackConfirm() {
        (0, i.dy)();
    },
    handleBackCancel() {
        this.setData({
            confirmDialog: {
                visible: false
            }
        });
    },
    navToLadderPriceTeach() {
        this.$click({
            page_el_sn: d
        });
        (0, i.eC)({
            path: a.h.ladderPriceTeach
        });
    },
    onImprLadderPriceTeachBtn() {
        this.$impr({
            page_el_sn: d
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.eda {
    align-items: center;
    background: #fff9e4;
    display: flex;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.eda .edb {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 26rpx;
}
.eda .edc {
    align-items: center;
    display: flex;
}
.eda .edc .edd {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.d5w {
    margin-bottom: 24rpx;
}
.d5w .ede {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    padding: 32rpx;
    width: 100%;
}
.d5w .ede .h1 {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 1;
    margin-top: 16rpx;
}
.d5w .abd {
    background-color: #fff;
    width: 100%;
}
.d5w .abd .abe {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
    width: 100%;
}
.d5w .abd .abe:last-child {
    border-bottom: none;
}
.d5w .abd .abe .right {
    overflow: hidden;
    width: 100%;
}
.d5w .abd.edf {
    padding-left: 32rpx;
}
.d5w .abd.edf .abe {
    padding: 32rpx 32rpx 32rpx 0;
}
.d5w .d15 {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.d5w .d15 .bsc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    margin-left: 8rpx;
    transform: rotateZ(90deg);
    width: 22rpx;
}
.edg {
    padding: 24rpx 0 114rpx;
}
.edg,
.fe {
    width: 100%;
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 10;
}
.fe .zw {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 90rpx;
    text-align: center;
}
.tt {
    background-color: #fff;
}
.edh {
    padding: 48rpx 32rpx 40rpx;
    text-align: center;
}
.edh .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.edh .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 24rpx;
}
.edh .dd text {
    color: #ff6722;
}
</style>
