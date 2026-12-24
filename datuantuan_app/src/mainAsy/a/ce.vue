<template>
    <view>
        <v @tap.native="vh" class="bae">
            <v class="baf">
                <v class="a27">
                    <v class="bag"></v>
                    团长热卖好货
                    <v class="lq">(仅展示已关注团长的团购)</v>
                </v>
                <v class="a3d">
                    更多
                    <v class="ev"></v>
                </v>
            </v>
            <v class="bah">
                <v
                    @tap.native.stop.prevent="vh($event, { activityNo: item.activityNo })"
                    class="fi"
                    :data-activity-no="item.activityNo"
                    v-for="(item, index) in activityList"
                    :key="index"
                >
                    <v class="fs">
                        <j>
                            <g externalClass="e_" mode="aspectFill" :resizeWidth="156" :src="item.goodsPic" v-if="item.goodsPic"></g>
                        </j>
                        <v class="a5t" v-if="item.tagName">{{ item.tagName }}</v>
                    </v>

                    <v class="ep">
                        ¥
                        <text>{{ item.priceRangeYuan }}</text>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../e/bz/d';
import j from '../../e/b6/b';
import a from '../../e/bv/e';
var t = require('../../c');
var i = 7790450;
(0, t.p)({
    p: {
        activityList: [4, []],
        hotSellRecommendSn: [0, ''],
        hotSellRequestId: [
            0,
            '',
            function (t) {
                if (t) {
                    this.onImpr();
                }
            }
        ],
        hotSellListId: [0, ''],
        hotSellUseCache: [2, false]
    },
    d: {
        HOT_SELL_CARD_EL_SN: i
    },
    lifetimes: {},
    m: {
        onImpr() {
            this.hotSellUseCache ||
                this.$impr({
                    page_el_sn: i,
                    extParams: {
                        activity_no_list: this.activityList.map((t) => t.activityNo),
                        request_id: this.hotSellRequestId,
                        list_id: this.hotSellListId
                    }
                });
        },
        vh(e) {
            var { activityNo: s } = (0, t.g)(e);
            var { hotSellRequestId: a, hotSellListId: l } = this;
            this.$click({
                page_el_sn: i,
                extParams: s
                    ? {
                          hot_activity_no: s,
                          request_id: a,
                          list_id: l
                      }
                    : {
                          request_id: a,
                          list_id: l
                      }
            });
            this.$addNextShowCallback(() => {
                this.t('reload');
            });
            (0, t.O)({
                url: t.L.hotSellActivityList,
                params: {
                    hot_sell_recommend_sn: this.hotSellRecommendSn || '',
                    activity_no: s || '',
                    _x_request_id: a || ''
                }
            });
        }
    }
});
</script>
<style>
.bae {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 16rpx 24rpx 0;
    overflow: hidden;
    padding: 22rpx 24rpx;
}
.bae .baf {
    justify-content: space-between;
}
.bae .baf,
.bae .baf .a27 {
    align-items: center;
    display: flex;
}
.bae .baf .a27 {
    color: #000;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.bae .baf .a27 .bag {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/625c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 8rpx;
    width: 26rpx;
}
.bae .baf .a27 .lq {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 1;
    margin-left: 6rpx;
}
.bae .baf .a3d {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
}
.bae .baf .a3d .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    background-size: cover;
    height: 24rpx;
    margin-left: 4rpx;
    width: 14rpx;
}
.bae .bah {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
}
.bae .bah .fi .fs {
    border-radius: 8rpx;
    height: 156rpx;
    overflow: hidden;
    position: relative;
    width: 156rpx;
}
.bae .bah .fi .fs .e_ {
    height: 100%;
    width: 100%;
}
.bae .bah .fi .fs .a5t {
    background-image: linear-gradient(90deg, #ff9303, #ff3a00 65%);
    border-radius: 0 13rpx 13rpx 0;
    color: #fff;
    font-size: 18rpx;
    height: 26rpx;
    left: 0;
    line-height: 26rpx;
    padding: 0 9rpx 0 5rpx;
    position: absolute;
    top: 0;
}
.bae .bah .fi .ep {
    color: #ff6722;
    font-size: 20rpx;
    line-height: 1;
    margin-top: 8rpx;
    text-align: center;
}
.bae .bah .fi .ep text {
    font-family: ktt-number;
    font-size: 28rpx;
    margin-left: 2rpx;
}
</style>
