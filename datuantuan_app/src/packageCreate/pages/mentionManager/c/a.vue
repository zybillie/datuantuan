<template>
    <view>
        <v @tap.native="handleItemClick($event, { item })" class="bsh" :data-item="item">
            <v class="es">
                <a :src="item.avatar" vClass="g3"></a>
                <v class="geh b34" v-if="item.isDeleted">已退社群</v>
                <v class="geh d7o" v-else-if="item.userNo === curUserNo">团长</v>
                <v class="geh d7p" v-else-if="item.isAdmin">管理员</v>
                <v class="geh cuh" v-else-if="item.isBlacklist">已屏蔽</v>
            </v>
            <v class="gek">
                <v class="gel">
                    <v class="gem">
                        <v class="et">
                            <text class="j2">{{ ownSellRecord.nickname }}</text>
                            <v class="am0" v-if="!!item.remark">
                                <text class="r0">(</text>
                                <text class="am1">{{ item.remark }}</text>
                                <text class="r0">)</text>
                            </v>
                        </v>
                        <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                        <text class="hk9 hqu" v-if="item.isSubscribe">订</text>
                        <text class="hk9 hqt" v-if="item.isHelpSell">帮</text>
                    </v>
                    <v @tap.native.stop.prevent="handleSetManager($event, { item })" class="agb" :data-item="item">设置</v>
                </v>
                <v class="gep">
                    <v class="geq" v-if="item.recentVisitStr">{{ item.recentVisitStr }}前{{ item.activeText || '查看' }}</v>
                    <v class="ger">{{ item.recentVisitActivityName || '' }}</v>
                </v>
                <v class="gen">
                    <v :class="'geo ' + (showOrderAmt ? 'gfj' : '')">
                        <a src="/static/packageCreate/pages/mentionManager/c/wx/4ad0.png" vClass="gp"></a>
                        {{ item.orderAmtStr }}
                    </v>
                    <v :class="'geo ' + (showOrderCnt ? 'gfj' : '')">
                        <a src="/static/packageCreate/pages/mentionManager/c/wx/808c.png" vClass="gp"></a>
                        {{ item.orderCnt }}
                    </v>
                    <v :class="'geo ' + (showVisitCnt ? 'gfj' : '')">
                        <a src="/static/packageCreate/pages/mentionManager/c/wx/e669.png" vClass="gp"></a>
                        {{ item.visitCnt }}
                    </v>
                    <v :class="'geo ' + (showBringCnt ? 'gfj' : '')">
                        <a src="/static/packageCreate/pages/mentionManager/c/wx/ea42.png" vClass="gp"></a>
                        {{ item.bringUserCnt }}
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        item: [3, {}],
        curUserNo: [0, ''],
        index: [1, 0]
    },
    m: {
        handleSetManager(t) {
            var { item: i } = (0, e.g)(t);
            this.t('setManager', {
                item: i,
                index: this.index
            });
        }
    }
});
</script>
<style>
.bsh {
    align-items: center;
    display: flex;
}
.bsh .es {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 100rpx;
    margin: 6rpx 16rpx 6rpx 0;
    overflow: hidden;
    position: relative;
    width: 100rpx;
}
.bsh .es .geh {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.4);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 20rpx;
    height: 28rpx;
    justify-content: center;
    left: 0;
    line-height: 28rpx;
    position: absolute;
    width: 100%;
}
.bsh .es .geh.d7o,
.bsh .es .geh.d7p {
    background-color: #ff6722;
}
.bsh .es .geh.b34 {
    background-color: #000;
    opacity: 0.5;
}
.bsh .es .geh.cuh {
    background-color: rgba(0, 0, 0, 0.4);
}
.bsh .es .g3 {
    display: block;
    height: 100%;
    width: 100%;
}
.bsh .gek {
    flex-grow: 1;
}
.bsh .gek .gel {
    align-items: center;
    display: flex;
    height: 42rpx;
    justify-content: space-between;
    line-height: 42rpx;
    position: relative;
    width: 100%;
}
.bsh .gek .gel .gem {
    align-items: center;
    display: flex;
    margin-right: 16rpx;
    max-width: 454rpx;
    overflow: hidden;
}
.bsh .gek .gel .agb {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 46rpx;
    justify-content: center;
    position: absolute;
    right: 0;
    top: 0;
    width: 100rpx;
}
.bsh .gek .gel .et {
    align-items: center;
    color: #151516;
    display: flex;
    flex-shrink: 1;
    font-size: 30rpx;
    overflow: hidden;
}
.bsh .gek .gel .et .j2 {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bsh .gek .gel .et .am0 {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    max-width: 202rpx;
    overflow: hidden;
}
.bsh .gek .gel .et .am0 .am1 {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bsh .gek .gel .et .am0 .r0 {
    flex-shrink: 0;
}
.bsh .gek .gel .ado {
    background-repeat: no-repeat;
    background-size: contain;
    width: 52rpx;
}
.bsh .gek .gel .ado,
.bsh .gek .gel .hk9 {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 30rpx;
    margin-left: 8rpx;
    overflow: hidden;
}
.bsh .gek .gel .hk9 {
    font-size: 24rpx;
    font-weight: 700;
    line-height: 30rpx;
    text-align: center;
    width: 30rpx;
}
.bsh .gek .gel .hk9.hqt {
    background: rgba(255, 103, 34, 0.16);
    color: #ff6722;
}
.bsh .gek .gel .hk9.hqu {
    background: rgba(7, 193, 96, 0.16);
    color: var(--theme-color-green, #07c160);
}
.bsh .gek .gen {
    align-items: center;
    display: flex;
    height: 32rpx;
    line-height: 32rpx;
}
.bsh .gek .gen .geo {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    margin-right: 16rpx;
}
.bsh .gek .gen .geo.gfj {
    color: var(--theme-color-green, #07c160);
}
.bsh .gek .gen .geo:last-of-type {
    margin-right: 0;
}
.bsh .gek .gen .geo .gp {
    display: block;
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.bsh .gek .gep {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    max-width: 454rpx;
}
.bsh .gek .gep .geq {
    flex-shrink: 0;
    margin-right: 8rpx;
}
.bsh .gek .gep .ger {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
