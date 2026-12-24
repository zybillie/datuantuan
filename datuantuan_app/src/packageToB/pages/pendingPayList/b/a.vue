<template>
    <view>
        <v @tap.native="handleSelect" class="h74">
            <v class="dx">
                <m :disabled="disabled" :select="select"></m>
            </v>
            <v class="user-detail">
                <v class="h75">
                    <g externalClass="a48" :src="noticeInfo.avatar"></g>
                    <v class="amt">{{ noticeInfo.nickname }}</v>
                    <v @tap.native.stop.prevent="goToChat($event, { userNo: noticeInfo.userNo })" class="hx9" :data-user-no="noticeInfo.userNo" v-if="noticeInfo.userNo"></v>
                </v>
                <v @tap.native.stop.prevent="sendNotice" :class="'eyx ' + (disabled ? 'ab' : '')">催付款</v>
            </v>
        </v>
    </view>
</template>

<script>
import m from '../../../../e/b4/c/a';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        noticeInfo: [3, {}],
        select: [2, false],
        disabled: [2, false]
    },
    d: {},
    m: {
        handleSelect() {
            var { userNo: e } = this.noticeInfo;
            this.t('onselect', {
                userNo: e
            });
        },
        sendNotice() {
            var { userNo: e } = this.noticeInfo;
            this.t('onsendNotice', {
                userNo: e
            });
        },
        goToChat() {
            var { userNo: t } = this.noticeInfo;
            (0, e.Y)({
                toUserNo: t
            });
        }
    }
});
</script>
<style>
.h74 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 128rpx;
    padding: 0 28rpx;
}
.h74:last-child {
    border-bottom: none;
}
.user-detail {
    flex-grow: 1;
    justify-content: space-between;
    margin-left: 20rpx;
}
.user-detail,
.user-detail .h75 {
    align-items: center;
    display: flex;
}
.user-detail .a48 {
    border-radius: 8rpx;
    height: 76rpx;
    width: 76rpx;
}
.user-detail .amt {
    color: #151516;
    font-size: 28rpx;
    margin-left: 12rpx;
    max-width: 360rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.user-detail .hx9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e448.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 12rpx;
    width: 40rpx;
}
.eyx {
    align-items: center;
    border: 1px solid #ff6722;
    border-radius: 8rpx;
    color: #ff6722;
    display: flex;
    height: 60rpx;
    justify-content: center;
    width: 116rpx;
}
.eyx.ab {
    opacity: 0.6;
}
</style>
