<template>
    <view>
        <v :class="'ctl ' + (showOperate ? 'hss' : '')">
            <v @tap.native="parseEventDynamicCode($event, showSelect ? 'handleItem' : '')" class="b91">
                <v class="b0c" v-if="showSelect">
                    <v :class="'vr ' + (isSelected ? 'es2' : '')"></v>
                </v>
                <v class="h5">
                    <v @tap.native.stop.prevent="handleToCaptain" class="ur">
                        <j externalClass="h" :src="item.avatar"></j>
                    </v>
                    <v class="bkw">
                        <v class="ahj">
                            <v class="aiz">{{ ownSellRecord.nickname }}</v>
                            <a @tap.native="goToCargoGrade" :src="LEVEL_TO_ARROW[item.curCaptLevel.level]" vClass="cw7" :webp="false" v-if="item.curCaptLevel.level"></a>
                        </v>
                        <v class="f2z">
                            <v class="ea5">
                                团成员
                                <text>{{ item.followerCntStr }}</text>
                            </v>
                            <v class="ea5">
                                开团次
                                <text>{{ item.activityCntStr }}</text>
                            </v>
                            <v class="ea5">
                                跟团人次
                                <text>{{ item.followActivityCntStr }}</text>
                            </v>
                        </v>
                        <v class="hst" v-if="item.inviteNickname || item.remark">
                            <v class="b5j" v-if="item.inviteNickname">
                                <a src="/static/packageHelpSell/pages/helpSellWaitReview/b/wx/2d87.png" vClass="hsu" :webp="false"></a>
                                <v class="hsv">{{ item.inviteNickname }}</v>
                            </v>
                            <v class="am1" v-if="item.remark">备注：{{ item.remark }}</v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="hsw" v-if="showOperate">
                <v class="hsx">
                    {{ item.time }}申请
                    <text v-if="item.cancelHelpSellTag">(取消过关系)</text>
                </v>
                <v @tap.native="handleReject" class="by1 hsy">驳回</v>
                <v @tap.native="handlePass" class="by1 hsz">通过</v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    options: {
        addGlobalClass: true
    },
    p: {
        showOperate: [2, false],
        showSelect: [2, false],
        item: [3, {}],
        isSelected: [2, false]
    },
    d: {
        LEVEL_TO_ARROW: e.hP
    },
    m: {
        handleItem() {
            var { showOperate: e, item: a } = this;
            var { userNo: t } = a;
            e ||
                this.t('handleItem', {
                    userNo: t
                });
        },
        handlePass() {
            this.t('handlePass', {
                userNo: this.item.userNo
            });
        },
        handleReject() {
            this.t('handleReject', {
                userNo: this.item.userNo
            });
        },
        goToCargoGrade() {
            (0, e.O)({
                url: e.L.cargoGrade
            });
        },
        handleToCaptain() {
            (0, e.O)({
                url: e.L.captain,
                params: {
                    user_no: this.item.userNo
                }
            });
        }
    }
});
</script>
<style>
.cw7 {
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 12rpx;
    max-width: 178rpx;
}
.ctl {
    background: #fff;
    padding: 32rpx 0 0;
}
.ctl.hss {
    margin-bottom: 24rpx;
}
.ctl .b91 {
    align-items: flex-start;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 0 24rpx;
}
.ctl .b0c {
    height: 76rpx;
    padding-right: 24rpx;
    padding-top: 20rpx;
    width: 60rpx;
}
.ctl .h5 {
    align-items: flex-start;
    display: flex;
}
.ctl .h5 .h {
    border-radius: 8rpx;
    height: 76rpx;
    width: 76rpx;
}
.ctl .h5 .bkw {
    flex-grow: 1;
    padding-bottom: 10rpx;
    padding-left: 20rpx;
}
.ctl .h5 .bkw .ahj {
    align-items: center;
    display: flex;
    margin-bottom: 20rpx;
    max-width: 580rpx;
}
.ctl .h5 .bkw .ahj .aiz {
    color: #151516;
    font-size: 32rpx;
    line-height: 40rpx;
    margin-top: -3rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ctl .h5 .bkw .f2z {
    align-items: center;
    display: flex;
    margin-bottom: 16rpx;
}
.ctl .h5 .bkw .ea5 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-right: 24rpx;
}
.ctl .h5 .bkw .ea5:last-child {
    margin-right: 0;
}
.ctl .h5 .bkw .ea5 text {
    color: #58595b;
    margin-left: 8rpx;
}
.ctl .h5 .bkw .hst {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 22rpx;
    padding: 8rpx 0 14rpx;
}
.ctl .h5 .bkw .b5j {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
}
.ctl .h5 .bkw .b5j .hsu {
    height: 30rpx;
    width: 28rpx;
}
.ctl .h5 .bkw .b5j .hsv {
    margin-left: 4rpx;
}
.ctl .h5 .bkw .am1,
.ctl .h5 .bkw .b5j .hsv {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
}
.ctl .h5 .bkw .am1 {
    margin-top: 16rpx;
    max-width: 520rpx;
}
.ctl .hsw {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 24rpx;
}
.ctl .hsw .hsx {
    color: #9c9c9c;
    flex: 1;
    font-size: 26rpx;
}
.ctl .hsw .by1 {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 26rpx;
    height: 56rpx;
    justify-content: center;
    width: 144rpx;
}
.ctl .hsw .by1.hsy {
    border: 2rpx solid hsla(0, 0%, 61%, 0.5);
    color: #151516;
    margin-right: 16rpx;
}
.ctl .hsw .by1.hsz {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
</style>
