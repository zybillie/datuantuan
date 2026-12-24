<template>
    <view>
        <c @close="handleClose" closeType="inner">
            <v class="div">
                <block v-if="showActivity">
                    <v class="t">提货确认</v>
                    <v class="h6w">团长标记提货不作为团员收货凭证，建议引导团员扫码核销或确认收货</v>
                </block>
                <block v-else>
                    <v class="t">核销商品确认</v>
                    <v class="h6v" v-if="hasGroupOrder">拼团订单核销后将自动免拼</v>
                    <v class="h6w" v-else>建议引导团员扫码核销或确认收货</v>
                </block>
                <scroll-view scrollY class="acj">
                    <v class="ack" v-for="(parentOrder, index) in manageParentOrderList" :key="index">
                        <v class="apx">
                            <v class="dj">{{ parentOrder.participateNo }}</v>
                            <j externalClass="h" :src="parentOrder.avatar"></j>
                            <v class="j2">{{ parentOrder.nickName }}</v>
                        </v>

                        <v class="s- hhm">
                            <v class="dzy hhm" v-if="showActivity">{{ parentOrder.activityTitle }}</v>
                            <v class="eh_ hhm" v-for="(subOrder, index1) in parentOrder.subOrderList" :key="index1">
                                <v class="j2">{{ subOrder.goodsName }}{{ subOrder.goodsSpecification ? '(' + subOrder.goodsSpecification + ')' : '' }}</v>

                                <v class="g5">{{ subOrder.chooseNumber > 0 ? '+' : '' }}{{ subOrder.chooseNumber }}件</v>
                            </v>
                        </v>
                    </v>
                </scroll-view>
                <v class="ha">
                    <v @tap.native="handleConfirm" class="lm">{{ showActivity ? '确认提货' : '确认核销' }}</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var r = require('../../../c');
export default {
    components: {
        j,
        c,
        a
    },
    data() {
        return {
            parentOrder: {
                participateNo: '',
                avatar: '',
                nickName: '',
                activityTitle: '',
                subOrderList: []
            },

            subOrder: {
                goodsName: '',
                goodsSpecification: false,
                chooseNumber: 0
            }
        };
    },
    props: {
        manageParentOrderList: {
            type: Array,
            default: () => []
        },
        showActivity: {
            type: Boolean,
            default: true
        },
        hasGroupOrder: {
            type: Boolean,
            default: false
        }
    },
    mounted() {
        // 处理小程序 attached 生命周期
        this.attached();
    },
    methods: {
        attached() {
            (0, e.aq)({
                page_el_sn: r.d8.confirmVerifyDialog,

                extParams: {
                    type_of_veryfication_popup: 0
                }
            });
        },

        handleClose() {
            this.$emit('onClose');
        },

        handleConfirm() {
            (0, e.y)({
                page_el_sn: r.d8.confirmVerifyBtn
            });
            this.$emit('onConfirm');
        },

        move() {}
    },
    created: function () {}
};
</script>
<style>
.div {
    background-color: #fff;
    border-radius: 16rpx;
    font-size: 30rpx;
    line-height: 1;
    overflow: hidden;
    padding: 40rpx;
    width: 580rpx;
}
.div .t {
    color: #000;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.div .h6v {
    color: #9c9c9c;
    line-height: 1;
}
.div .h6v,
.div .h6w {
    font-size: 26rpx;
    margin-top: 16rpx;
    text-align: center;
}
.div .h6w {
    color: var(--theme-color-green, #07c160);
    line-height: 38rpx;
}
.div .acj {
    margin-top: 40rpx;
    max-height: 542rpx;
}
.div .ack {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
}
.div .ack:not(:last-of-type) {
    margin-bottom: 16rpx;
}
.div .ack .apx {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    padding: 24rpx;
}
.div .ack .apx .dj {
    color: #58595b;
}
.div .ack .apx .h {
    border-radius: 8rpx;
    height: 64rpx;
    margin-left: 28rpx;
    overflow: hidden;
    width: 64rpx;
}
.div .ack .apx .j2 {
    color: #151516;
    margin-left: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.div .ack .s- {
    padding-left: 64rpx;
}
.div .ack .s- .hhm {
    padding: 24rpx 24rpx 24rpx 0;
}
.div .ack .s- .hhm:not(:last-of-type) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.div .ack .s- .dzy {
    color: #151516;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.div .ack .s- .eh_ {
    align-items: flex-start;
    color: #58595b;
    display: flex;
    justify-content: space-between;
    line-height: 40rpx;
}
.div .ack .s- .j2 {
    color: #58595b;
    word-break: break-all;
}
.div .ack .s- .g5 {
    color: #58595b;
    flex-shrink: 0;
    margin-left: 10rpx;
}
.div .ha {
    background-color: #fff;
    margin-top: 40rpx;
}
.div .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
</style>
