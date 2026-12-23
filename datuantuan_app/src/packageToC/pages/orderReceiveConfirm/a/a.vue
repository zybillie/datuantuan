<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsImg" v-if="false">
            <v class="alb">
                <j>
                    <g :quality="100" :src="subOrderList[0].thumbUrl"></g>
                </j>
                <v class="ald" v-if="subOrderList[0].isGift">赠品</v>
            </v>
        </block>
        <v @tap.native="handleSelect" class="ads">
            <v class="ali">
                <m :disabled="disabled" :select="selected"></m>
            </v>
            <v class="adq">
                <v class="h8z">
                    <v class="ek">
                        <block v-if="item.isMallActivityNo">{{ item.ownerNickName }}的小店</block>
                        <block v-else-if="item.displayType === DISPLAY_TYPE.pointMall">{{ item.ownerNickName }}的积分商城</block>
                        <block v-else>{{ item.activityTitle }}</block>
                    </v>
                    <v
                        :class="'aot __' + LABEL_INFO[item.aggregateStatus].key"
                        v-if="showOrderStatus && (item.aggregateStatus === ORDER_STATUS.RECEIVED || item.aggregateStatus === ORDER_STATUS.CANCEL)"
                    >
                        {{ LABEL_INFO[item.aggregateStatus].value }}
                    </v>
                </v>
                <v class="br_">
                    <v class="fgs" v-if="subOrderList.length === 1">
                        <!-- parse <template is="goodsImg" :data="subOrderItem:subOrderList[0],item:item,SHIPPING_STATUS:SHIPPING_STATUS"></template> -->
                        <block name="goodsImg">
                            <v class="alb">
                                <j>
                                    <g :quality="100" :src="subOrderList[0].thumbUrl"></g>
                                </j>
                                <v class="ald" v-if="subOrderList[0].isGift">赠品</v>
                            </v>
                        </block>
                        <v class="ai0">
                            {{ subOrderList[0].goodsName }}
                            <block v-if="subOrderList[0].goodsSpecification">({{ subOrderList[0].goodsSpecification || '' }})</block>
                        </v>
                    </v>
                    <scroll-view enableFlex scrollX class="amb" v-else>
                        <v class="amd" v-for="(order, index) in subOrderList" :key="index">
                            <!-- parse <template is="goodsImg" :data="{subOrderItem:order,item:item,SHIPPING_STATUS:SHIPPING_STATUS}"></template> -->
                            <block name="goodsImg" v-if="false">
                                <v class="alb">
                                    <j>
                                        <g :quality="100" :src="subOrderList[0].thumbUrl"></g>
                                    </j>
                                    <v class="ald" v-if="subOrderList[0].isGift">赠品</v>
                                </v>
                            </block>

                            <v class="ai0">
                                {{ order.goodsName }}
                                <block v-if="order.goodsSpecification">({{ order.goodsSpecification || '' }})</block>
                            </v>

                            <v class="ame">+{{ order.goodsNumber }}件</v>
                        </v>
                        <v class="amc"></v>
                    </scroll-view>
                </v>
                <v class="e9-">
                    <v class="d1">{{ item.confirmAtStr }}</v>
                    <v class="al3">共{{ item.goodsNumber }}件</v>
                    <v class="ej5">
                        实付:
                        <text class="g5">¥{{ item.orderAmountStr }}</text>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import m from '../../../../e/b4/c/a';
import j from '../../../../e/b6/b';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
(0, e.p)({
    p: {
        item: [
            3,
            {},
            function () {
                this.update();
            }
        ],
        selected: [2, false],
        showOrderStatus: [2, false]
    },
    d: {
        DISPLAY_TYPE: e.bG,
        SHIPPING_STATUS: e.d9,
        LABEL_INFO: e.ez,
        ORDER_STATUS: e.U,
        disabled: false,
        subOrderList: []
    },
    m: {
        update() {
            var { parentOrderSn: r } = this.item || {};
            if (r) {
                this.s(
                    t(
                        t({}, this.n6()),
                        {},
                        {
                            disabled: !(0, e.eo)(this.item)
                        }
                    )
                );
            }
        },
        handleSelect() {
            var t;
            this.disabled ||
                this.t('toggleSelect', {
                    parentOrderSn: null === (t = this.item) || void 0 === t ? void 0 : t.parentOrderSn
                });
        },
        n6() {
            var { hasGift: r, giftOrderMap: i = {}, subOrderList: a = [] } = this.item;
            return {
                subOrderList: [
                    ...a,
                    ...(r
                        ? Object.values(i).map((e) =>
                              t(
                                  t({}, e),
                                  {},
                                  {
                                      isGift: true
                                  }
                              )
                          )
                        : [])
                ].map((r) =>
                    t(
                        t({}, r),
                        {},
                        {
                            thumbUrl: r.thumbUrl || (0, e.ed)()
                        }
                    )
                )
            };
        }
    }
});
</script>
<style>
.alb {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 96rpx;
    overflow: hidden;
    position: relative;
    width: 96rpx;
}
.alb .ald {
    align-items: center;
    background: #ff6722;
    border-radius: 8rpx 0 8rpx 0;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 28rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    top: 0;
    width: 60rpx;
}
.alb image {
    display: block;
    height: 100%;
    width: 100%;
}
.ads {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    padding: 24rpx 0 24rpx 24rpx;
}
.ads .ali {
    flex-shrink: 0;
}
.ads .adq {
    flex-grow: 1;
    margin-left: 24rpx;
    overflow: hidden;
}
.ads .adq .h8z {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding-right: 24rpx;
}
.ads .adq .h8z .ek {
    color: #151516;
    font-size: 28rpx;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ads .adq .h8z .aot {
    color: var(--theme-color-green, #07c160);
    flex-shrink: 0;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-left: 40rpx;
}
.ads .adq .h8z .aot.__cancel {
    color: #9c9c9c;
}
.ads .adq .br_ {
    margin-top: 16rpx;
}
.ads .adq .br_ .fgs {
    align-items: center;
    display: flex;
    margin-bottom: 24rpx;
    padding-right: 24rpx;
}
.ads .adq .br_ .fgs .ai0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-left: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.ads .adq .br_ .amb {
    display: flex;
    height: 184rpx;
}
.ads .adq .br_ .amb .amc {
    flex-shrink: 0;
    padding-right: 24rpx;
}
.ads .adq .br_ .amb .amd {
    flex-shrink: 0;
    overflow: hidden;
    width: 96rpx;
}
.ads .adq .br_ .amb .amd:not(:first-child) {
    margin-left: 16rpx;
}
.ads .adq .br_ .amb .ai0 {
    color: #151516;
    font-size: 24rpx;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.ads .adq .br_ .amb .ame {
    color: #58595b;
    font-size: 24rpx;
    list-style: 1;
    text-align: center;
}
.ads .adq .e9- {
    align-items: center;
    display: flex;
    padding-right: 24rpx;
}
.ads .adq .e9- .d1 {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 24rpx;
    line-height: 1;
}
.ads .adq .e9- .al3 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
}
.ads .adq .e9- .ej5 {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.ads .adq .e9- .ej5 .g5 {
    font-weight: 700;
    margin-left: 8rpx;
}
@import '@/packageToC/pages/orderReceiveConfirm/a/a.css';
</style>
