<template>
    <view>
        <r style="display: contents">
            <el title="追加商品"></el>
            <is
                inPage
                show
                @onSubmit="handleSubmit"
                :collectionActivityNo="activityNo"
                fromType="orderAddGoods"
                :topHeightRpx="kttHeader.navBarHeightRpx"
                :uniqueKey="activityNo"
            ></is>
            <i @confirm="closeFailedSubOrderModal" confirmText="我知道了" customButtonStyle="color:#7B4EFF" :showClose="false" title="追加成功" v-if="showFailedSubOrderModal">
                <v class="apb">商品剩余库存不足</v>
                <v class="ik">
                    实际下单件数
                    <text class="il">以订单展示为准</text>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var r = require('../../$/a5');
var t = require('../../c');
var o = require('../../$/k1');
require('../../../n/bh/a');
(0, r.p)({
    pageProperties: t.aa,
    behaviors: [e.Z],
    data: {
        activityNo: '',
        showFailedSubOrderModal: false
    },
    onSignIn() {
        var { collection_activity_no: e } = this.$query;
        this.setData({
            activityNo: e
        });
    },
    handleSubmit: (0, e._)(function (r) {
        var that = this;
        var { selectGoods: a } = (0, e.g)(r);
        return (0, e.A)(o.g, function (r) {
            if (r) {
                return (0, e.f)(
                    that.$baseRequest({
                        url: '/api/ktt_order_core/customer/ordering/acg/append_order',
                        method: 'POST',
                        $s: true,
                        $c: true,
                        data: {
                            parentSourceBizSn: r,
                            parentOrderSn: that.$query.parent_order_sn,
                            orderGoodsList: a.map((e) => ({
                                goodsId: e.goodsId,
                                skuId: e.skuId,
                                goodsNumber: e.goodsNum
                            }))
                        }
                    }),
                    function (r) {
                        if ((0, e.k)(r, 'result.hasFailedSubOrder')) {
                            that.setData({
                                showFailedSubOrderModal: true
                            });
                        } else {
                            that.$showToast({
                                title: '追加成功'
                            });
                            setTimeout(() => {
                                (0, e.dy)();
                            }, 500);
                        }
                    }
                );
            }
        });
    }),
    closeFailedSubOrderModal() {
        this.setData({
            showFailedSubOrderModal: false
        });
        (0, e.dy)();
    }
});
</script>
<style>
.apb,
.ik,
.il {
    color: #58595b;
    font-size: 32rpx;
}
.il {
    color: #ff6722 !important;
}
</style>
