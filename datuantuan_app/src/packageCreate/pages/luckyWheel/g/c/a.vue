<template>
    <view>
        <p slow @close="close" :show="show" title="选择奖品类型">
            <v class="ibh" slot="body">
                <v class="ddd">
                    <v
                        @tap.native="changeType($event, { type: item.type })"
                        :class="'ibi ' + (item.type === PRIZE_TYPE.self || item.type === PRIZE_TYPE.goods ? 'ibj' : '')"
                        :data-type="item.type"
                        v-for="(item, index) in PRIZE_LIST"
                        :key="index"
                    >
                        <v class="dde">
                            <a :src="item.icon" vClass="gp"></a>
                            <v class="ek9">
                                <v class="j2" v-if="item.name">{{ item.name }}</v>
                                <v class="gr" v-if="item.tips">{{ item.tips }}</v>
                            </v>
                        </v>

                        <v class="gu" v-if="selectType === item.type"></v>
                    </v>
                </v>
                <v class="jr">
                    <v @tap.native="addPrizeData" class="btn">确认</v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../../e/b7/c';
import a from '../../../../../e/bv/e';
var e = require('../../../../../c');
var t = require('../../../../c');
(0, e.p)({
    p: {
        show: [2, false]
    },
    d: {
        PRIZE_LIST: t.dj,
        selectType: t.d7.coupon,
        PRIZE_TYPE: t.d7
    },
    m: {
        close() {
            this.t('close');
        },
        changeType(t) {
            var { type: s } = (0, e.g)(t);
            this.s({
                selectType: s
            });
        },
        addPrizeData() {
            this.t('addPrizeData', {
                type: this.selectType
            });
            this.close();
        }
    }
});
</script>
<style>
.ibh {
    background: #fff;
}
.ibh .ddd {
    height: 534rpx;
}
.ibh .ddd .ibi {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 114rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.ibh .ddd .ibi.ibj {
    height: 156rpx;
}
.ibh .ddd .ibi .dde {
    align-items: center;
    display: flex;
}
.ibh .ddd .ibi .dde .gp {
    height: 46rpx;
    margin-top: -2rpx;
    width: 44rpx;
}
.ibh .ddd .ibi .dde .ek9 {
    margin-left: 16rpx;
}
.ibh .ddd .ibi .dde .j2 {
    color: #151516;
    font-size: 34rpx;
    height: 34rpx;
    line-height: 34rpx;
}
.ibh .ddd .ibi .dde .gr {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
    margin-top: 16rpx;
}
.ibh .ddd .ibi .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0e6e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 46rpx;
    width: 44rpx;
}
.ibh .jr {
    padding: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
}
.ibh .jr .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 92rpx;
    justify-content: center;
}
</style>
