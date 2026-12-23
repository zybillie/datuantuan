<template>
    <view>
        <c @close="handleClose" closeType="inner">
            <v class="div">
                <v class="t">核销商品确认</v>
                <v class="h6v" v-if="hasGroupOrder">拼团订单核销后将自动免拼</v>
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
                    <v @tap.native="handleConfirm" class="lm">确认核销</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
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
    methods: {
        handleClose() {
            this.$emit('onClose');
        },
        handleConfirm() {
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
    border-radius: 24rpx;
    font-size: 30rpx;
    line-height: 1;
    overflow: hidden;
    padding: 64rpx 40rpx 40rpx;
    width: 634rpx;
}
.div .t {
    color: #000;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 36rpx;
    margin-bottom: 16rpx;
    text-align: center;
}
.div .h6v {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    text-align: center;
}
.div .acj {
    margin-top: 32rpx;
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
    color: #9c9c9c;
    font-weight: 700;
}
.div .ack .apx .h {
    border-radius: 4rpx;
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
