<template>
    <view>
        <v class="gfa" v-if="commissionList.length > 0">
            <v class="commission-content">
                <v class="e0b">
                    <v class="dd" v-for="(item, index) in commissionList" :key="index">
                        <v class="esr">发放对象</v>

                        <v class="c3q">
                            <v class="dy">
                                <g externalClass="h" :src="item.avatar"></g>
                                <v class="j2">{{ item.nickName }}</v>
                            </v>
                            <text class="gfb">¥{{ item.totalCommission }}</text>
                        </v>

                        <v class="gfg">
                            <v class="gfh">
                                <v class="gfi">
                                    <text>￥</text>
                                    <text v-if="item.copyFixedCommission > 0">{{ item.copyFixedCommission || 0 }}</text>
                                    <text v-else>{{ item.orderHelpSellCommission || 0 }}</text>
                                </v>
                                <v class="c6q">帮卖佣金</v>
                            </v>
                            <v class="gfh">
                                <v class="gfi">￥{{ item.helpSiteCommission || '0' }}</v>
                                <v class="c6q">自提点佣金</v>
                            </v>
                            <v class="gfh">
                                <v class="gfi">￥{{ item.recommendCommission || '0' }}</v>
                                <v class="c6q">推荐佣金</v>
                            </v>
                            <v class="gfh">
                                <v class="gfi">￥{{ item.extraFixedCommission || '0' }}</v>
                                <v class="c6q">团长专属佣金</v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="gfd" v-if="commissionList.length > 5">
                    <v @tap.native="loadMoreNumbers" class="gfe">{{ noMoreText }}</v>
                    <v class="gff" v-if="noMoreText !== '没有更多了'"></v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../e/bz/d';
import a from '../../../e/bv/e';
export default {
    components: {
        g,
        a
    },
    data() {
        return {};
    },
    props: {
        commissionList: {
            default: () => [],
            type: Array
        },
        noMoreText: {
            default: '',
            type: String
        }
    },
    methods: {
        loadMoreNumbers() {
            this.$emit('reqNumbersList');
        }
    },
    created: function () {}
};
</script>
<style>
.gfa {
    background: #fff;
    padding: 32rpx 0;
}
.gfa .e0b .dd {
    background-color: #f7f7f7;
    border-radius: 8rpx;
    margin: 24rpx auto 0;
    padding: 24rpx 0;
    width: 686rpx;
}
.gfa .e0b .dd:first-child {
    margin-top: 0;
}
.gfa .e0b .dd .esr {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    padding-left: 24rpx;
}
.gfa .e0b .dd .c3q {
    display: flex;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 0 24rpx;
}
.gfa .e0b .dd .c3q .dy {
    align-items: center;
    display: flex;
}
.gfa .e0b .dd .c3q .dy .h {
    border-radius: 8rpx;
    height: 56rpx;
    margin-right: 16rpx;
    width: 56rpx;
}
.gfa .e0b .dd .c3q .dy .j2 {
    color: #151516;
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
    max-width: 300rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gfa .e0b .dd .c3q .gfb {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
}
.gfa .gfd {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: row;
    height: 76rpx;
    justify-content: center;
}
.gfa .gfd .gfe {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-right: 4rpx;
}
.gfa .gfd .gff {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2abd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    width: 26rpx;
}
.gfg {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 20rpx;
}
.gfg,
.gfg .gfh {
    align-items: center;
    display: flex;
    justify-content: center;
}
.gfg .gfh {
    flex-direction: column;
    padding: 32rpx 0;
    width: 170rpx;
}
.gfg .gfi {
    color: #151516;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-bottom: 12rpx;
}
.gfg .c6q {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
}
</style>
