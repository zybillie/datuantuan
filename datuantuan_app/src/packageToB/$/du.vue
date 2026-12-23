<template>
    <view>
        <v class="aox">
            <v class="ao3" v-if="recordExtended">
                <v class="aoz">
                    <v class="ao0">核销记录</v>
                    <v @tap.native="rr" class="ao7">
                        收起
                        <v class="d zt"></v>
                    </v>
                </v>
                <v class="ao4">
                    <v class="ao5" v-for="(item, index) in orderVerifyList" :key="index">
                        {{ item.fmtVerifyDate }} 核销人：{{ item.nickName }} 核销商品：

                        <v class="abd" v-if="el.verifyCount !== 0" v-for="(el, idx) in item.goodsDetailList" :key="idx">
                            {{ idx > 0 ? ',' : '' }}

                            <text>{{ el.goodsName }}</text>

                            <text v-if="el.specName && el.specName.length > 0">({{ el.specName }})</text>

                            <text class="ao2">{{ el.verifyCount > 0 ? '+' + el.verifyCount : el.verifyCount }}</text>
                        </v>
                    </v>
                    <v class="ao6" v-if="orderVerifyShowText">{{ orderVerifyShowText }}</v>
                </v>
            </v>
            <v class="aoy" v-else>
                <v class="ao0">核销记录</v>
                <v @tap.native="rp" class="ao7">
                    展开
                    <v class="d x1"></v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var r = require('../../c');
(0, r.p)({
    p: {
        isB: Boolean,
        item: [3, {}]
    },
    d: {
        recordExtended: false,
        orderVerifyShowText: '',
        orderVerifyList: []
    },
    m: {
        rp() {
            this.s({
                recordExtended: true
            });
            this.rq();
        },
        rq: (0, r._)(function () {
            var that = this;
            var { isB: i, item: o } = that;
            var s = i ? '/api/ktt_order/business/query/verification_history' : '/api/ktt_order/customer/query/order_verification_list';
            return (0, r.G)(
                (0, r.o)(function () {
                    return (0, r.f)(
                        that.$baseRequest({
                            url: s,
                            convertToCamel: true,
                            convertRequestToSnake: true,
                            data: {
                                parentOrderSn: o.parentOrderSn,
                                pageNumber: 1,
                                pageSize: 20
                            }
                        }),
                        function (i) {
                            var o = (i.result || {}).list || [];
                            var s = '';
                            if (o.length >= 20) {
                                s = '【只支持查询最近20条记录】';
                            }
                            if (o.length <= 0) {
                                s = '暂无核销记录';
                            }
                            that.s({
                                orderVerifyShowText: s,
                                orderVerifyList: o.map((t) =>
                                    e(
                                        e({}, t),
                                        {},
                                        {
                                            goodsDetailList: (t.goodsDetailList || []).map((r) =>
                                                e(
                                                    e({}, r),
                                                    {},
                                                    {
                                                        specName: (r.specName || []).join(',')
                                                    }
                                                )
                                            ),
                                            fmtVerifyDate: t.verifyDate ? r.N.formatTime(Math.floor(t.verifyDate / 1000), 'YYYY-MM-dd hh:mm:ss') : ''
                                        }
                                    )
                                )
                            });
                        }
                    );
                }, r.q)
            );
        }),
        rr() {
            this.s({
                recordExtended: false,
                orderVerifyList: [],
                orderVerifyShowText: ''
            });
        }
    }
});
</script>
<style>
.aox {
    background-color: #fff;
    color: #58595b;
    font-size: 28rpx;
    padding: 0 26rpx;
    position: relative;
}
.aox .aoy,
.aox .aoz {
    display: flex;
    justify-content: space-between;
    line-height: 1;
    padding: 26rpx 0;
}
.aox .aoy .ao0,
.aox .aoz .ao0 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.aox .ao3 .ao4 {
    color: #9c9c9c;
    padding-bottom: 24rpx;
}
.aox .ao3 .ao4 .ao5:not(:last-child) {
    margin-bottom: 12rpx;
}
.aox .ao3 .ao4 .ao5 {
    line-height: 1.5;
}
.aox .ao3 .ao4 .ao5 .abd {
    display: inline;
    word-break: break-all;
}
.aox .ao3 .ao4 .ao5 .ao2 {
    color: #ff6722;
}
.aox .ao3 .ao6 {
    color: #9c9c9c;
}
.aox .ao7 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
}
.aox .ao7 .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.aox .ao7 .d.x1 {
    transform: rotate(90deg);
}
.aox .ao7 .d.zt {
    transform: rotate(-90deg);
}
</style>
