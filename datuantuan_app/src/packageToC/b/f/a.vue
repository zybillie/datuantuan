<template>
    <view>
        <v @tap.native="goToLocalLivingActivity" class="item">
            <j>
                <a lazyLoad :externalStyle="item.isSoldOut ? 'opacity: 0.6' : ''" :src="item.imageList[0]" vClass="s7"></a>
                <v class="gy9" v-if="item.storeName">
                    <a src="wx/7749" vClass="gp"></a>
                    <v class="axz">{{ item.storeName }}</v>
                </v>
                <v class="e90" v-if="item.isSoldOut">已售罄</v>
            </j>
            <v class="s-">
                <v class="gy_">
                    <v :class="'t ' + (item.isSoldOut ? 'gy-' : '')">{{ item.goodsName }}</v>
                    <v class="coz" v-if="item.serviceTagList.length">
                        <block v-for="(tagName, index) in item.serviceTagList" :key="index">
                            <v class="gza" v-if="index > 0"></v>

                            <v class="abm">{{ tagName }}</v>
                        </block>
                    </v>
                </v>
                <v class="gzb">
                    <v :class="'fxy ' + (item.isSoldOut ? 'gy-' : '')">
                        <text>赚</text>
                        <text class="bfo">￥</text>
                        <text class="g5">{{ item.fmtEarnPrice }}</text>
                    </v>
                    <v class="ddz">
                        <v :class="'bla ' + (item.isSoldOut ? 'gy-' : '')">
                            售
                            <text class="bfo">￥</text>
                            {{ item.fmtSalePrice }}
                        </v>
                        <v class="gzc">
                            <text class="bfo">￥</text>
                            {{ item.fmtMarketPrice }}
                        </v>
                        <v :class="'an2 ' + (item.isSoldOut ? 'gy-' : '')" v-if="NOT_VIP_INFO.fmtDiscount">{{ item.fmtDiscount }}折</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import a from '../../../e/bv/e';
var i = require('../../../c');
(0, i.p)({
    p: {
        item: [3, {}],
        colName: [0, '']
    },
    m: {
        goToLocalLivingActivity() {
            var { item: t } = this;
            (0, i.O)({
                url: i.L.localLivingActivity,
                params: {
                    goods_id: t.goodsId,
                    owner_user_no: this.$getCurrentUserNo()
                }
            });
        }
    }
});
</script>
<style>
.item {
    background-color: #fff;
    border-radius: 6px;
    display: flex;
    flex-direction: column;
    margin-bottom: 16rpx;
    overflow: hidden;
}
.item .s7 {
    height: 342rpx;
    width: 342rpx;
}
.item .e90 {
    background: rgba(0, 0, 0, 0.6);
    border-radius: 50%;
    font-size: 26rpx;
    height: 122rpx;
    justify-content: center;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 122rpx;
}
.item .e90,
.item .gy9 {
    align-items: center;
    color: #fff;
    display: flex;
    position: absolute;
}
.item .gy9 {
    background-color: rgba(0, 0, 0, 0.4);
    bottom: 0;
    font-size: 22rpx;
    height: 46rpx;
    left: 0;
    padding: 10rpx 8rpx;
    width: 342rpx;
}
.item .gy9 .gp {
    flex-shrink: 0;
    height: 26rpx;
    width: 26rpx;
}
.item .gy9 .axz {
    margin-left: 6rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.item .s- {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 20rpx 16rpx 26rpx;
}
.item .s- .gy_ {
    width: 312rpx;
}
.item .s- .gy_ .t {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    color: #181818;
    display: -webkit-box;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 36rpx;
    max-height: 68rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
}
.item .s- .gy_ .t.gy- {
    color: #58595b;
}
.item .s- .gy_ .coz {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-wrap: wrap;
    margin-top: 16rpx;
    width: 100%;
}
.item .s- .gy_ .coz .abm {
    font-size: 22rpx;
    line-height: 22rpx;
}
.item .s- .gy_ .coz .gza {
    border-left: 1px solid #e0e0e0;
    height: 18rpx;
    margin: 0 12rpx;
}
.item .s- .gzb {
    margin-top: 16rpx;
    width: 312rpx;
}
.item .s- .gzb .fxy {
    align-items: flex-end;
    color: #ff6722;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    line-height: 26rpx;
}
.item .s- .gzb .fxy.gy- {
    color: #9c9c9c;
}
.item .s- .gzb .fxy .bfo {
    font-family: PingFangSC-Medium;
    font-size: 26rpx;
    font-weight: 500;
}
.item .s- .gzb .fxy .g5 {
    font-family: ktt-number;
    font-size: 32rpx;
    line-height: 32rpx;
    transform: translateY(2rpx);
}
.item .s- .gzb .ddz {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    font-family: PingFangSC-Regular;
    font-size: 22rpx;
    line-height: 24rpx;
    margin-top: 18rpx;
    width: 100%;
}
.item .s- .gzb .ddz .bfo {
    display: inline-block;
    margin: 0-4rpx;
    transform: translateY(1rpx);
}
.item .s- .gzb .ddz .bla {
    color: #58595b;
}
.item .s- .gzb .ddz .bla.gy- {
    color: #9c9c9c;
}
.item .s- .gzb .ddz .gzc {
    color: #9c9c9c;
    margin-left: 8rpx;
    text-decoration: line-through;
}
.item .s- .gzb .ddz .an2 {
    align-items: center;
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    flex-wrap: nowrap;
    font-size: 20rpx;
    height: 28rpx;
    margin-left: 8rpx;
    padding: 0 6rpx;
}
.item .s- .gzb .ddz .an2.gy- {
    border: 1px solid rgba(0, 0, 0, 0.239);
    color: #9c9c9c;
}
</style>
