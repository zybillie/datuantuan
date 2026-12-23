<template>
    <view>
        <v @tap.native="gotoSetPerm($event, { item })" class="bsh" :data-item="item">
            <v class="es">
                <a :src="item.avatar" vClass="gej"></a>
                <v class="geh b34" v-if="item.isDeleted">已退社群</v>
                <v class="geh d7o" v-else-if="item.userNo === curUserNo">团长</v>
                <v class="geh d7p" v-else-if="item.isAdmin">管理员</v>
                <v class="geh cuh" v-else-if="item.isBlacklist">
                    <v class="gei"></v>
                </v>
            </v>
            <v class="gek">
                <v class="gel">
                    <v class="gem">
                        <v :class="'et ' + (item.vipTagImg && item.isHelpSell && item.isSubscribe ? 'ad2' : '')">
                            <text class="j2">{{ ownSellRecord.nickname }}</text>
                            <v class="am0" v-if="!!item.remark">
                                <text class="r0">(</text>
                                <text class="am1">{{ item.remark }}</text>
                                <text class="r0">)</text>
                            </v>
                        </v>
                        <v class="abm ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                        <text class="abm bb7" v-if="item.isDedicated">专属</text>
                        <text class="abm bb6" v-else-if="item.isHelpSell">帮</text>
                        <a @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })" :data-user-no="item.userNo" :src="imgUtil.getCDNImgURL('wx/100e')" vClass="adp"></a>
                    </v>
                    <v class="gep">
                        <v>{{ permListStr }}</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        item: [
            3,
            {},
            function (e) {
                var t;
                var { permissionVolist: i = [] } = e;
                var s = i.filter((e) => e.selected).map((e) => e.permissionDesc);
                t = 0 === s.length ? '未设置特殊权限' : s.length === i.length ? '已设置全部特殊权限' : '已设置' + s.slice(0, 2).join('、') + '等权限';
                this.s({
                    permListStr: t
                });
            }
        ],
        curUserNo: [0, ''],
        index: [1, 0]
    },
    d: {
        permListStr: ''
    },
    m: {
        gotoSetPerm(e) {
            this.t('gotoSetPerm', {
                item: this.item,
                index: this.index
            });
        },
        goToChat(t) {
            var { userNo: i } = (0, e.g)(t);
            (0, e.Y)({
                toUserNo: i
            });
        }
    }
});
</script>
<style>
.abm {
    border-radius: 4rpx;
    font-size: 22rpx;
    height: 30rpx;
    line-height: 30rpx;
    margin-left: 4px;
    min-width: 30rpx;
    overflow: hidden;
    text-align: center;
}
.ado {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    width: 52rpx;
}
.bb6 {
    background-color: rgba(255, 103, 34, 0.16);
}
.bb6,
.bb7 {
    color: #ff6722;
}
.bb7 {
    background: rgba(255, 103, 34, 0.16);
    flex-shrink: 0;
    padding: 0 4rpx;
}
.bsh {
    background: #fff;
    border-radius: 8rpx;
    box-sizing: border-box;
    display: flex;
    padding: 18rpx 24rpx;
    position: relative;
    width: 100%;
}
.bsh:last-child:after {
    content: none;
}
.bsh:after {
    background-color: #f4f4f4;
    bottom: 0;
    height: 1px;
    left: 50%;
    transform: translateX(-50%) scaleY(0.5);
    width: 670rpx;
}
.bsh .es::after,
.bsh:after {
    content: '';
    position: absolute;
}
.bsh .es::after {
    background: rgba(0, 0, 0, 0.03);
    height: 100%;
    left: 0;
    pointer-events: none;
    top: 0;
    width: 100%;
}
.bsh .es {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 84rpx;
    margin: 6rpx 24rpx 6rpx 0;
    overflow: hidden;
    position: relative;
    width: 84rpx;
}
.bsh .es .geh {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 20rpx;
    height: 28rpx;
    justify-content: center;
    left: 0;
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
.bsh .es .geh.cuh .gei {
    border: 2rpx solid #fff;
    border-radius: 50%;
    height: 20rpx;
    overflow: hidden;
    position: relative;
    transform: rotateZ(45deg);
    width: 20rpx;
}
.bsh .es .geh.cuh .gei::after {
    background-color: #fff;
    content: '';
    height: 2rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.bsh .es > .gej {
    display: block;
    height: 100%;
    width: 100%;
}
.bsh .gek {
    align-items: center;
    flex-grow: 1;
}
.bsh .gek,
.bsh .gek .gel {
    display: flex;
    justify-content: space-between;
}
.bsh .gek .gel {
    flex-direction: column;
    position: relative;
    width: 594rpx;
}
.bsh .gek .gel .gem {
    align-items: center;
    display: flex;
    width: 550rpx;
}
.bsh .gek .gel .adp {
    height: 40rpx;
    position: absolute;
    right: 0;
    width: 40rpx;
}
.bsh .gek .gel .et {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
}
.bsh .gek .gel .et,
.bsh .gek .gel .et .j2 {
    flex-shrink: 1;
    line-height: 44rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bsh .gek .gel .et .am0 {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    max-width: 210rpx;
    overflow: hidden;
}
.bsh .gek .gel .et .am0 .am1 {
    flex-shrink: 1;
    line-height: 44rpx;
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
    flex-shrink: 0;
    height: 28rpx;
    margin-left: 6rpx;
    width: 58rpx;
}
.bsh .gek .gel .gep {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 8rpx;
}
</style>
