<template>
    <view>
        <c @close="closeDialog" :canBgClose="false" closeType="inner">
            <v class="jy">
                <block v-if="backDialogInfo.type === BACK_DIALOG_MAP.COUPON">
                    <v class="t">
                        你有该团购可用
                        <text style="color: #ff6722">优惠券</text>
                    </v>
                    <v class="jz">确定放弃优惠并退出吗?</v>
                    <v class="j0">
                        <v class="left">
                            <v class="j1">
                                <text class="j5">¥</text>
                                <text class="j6">{{ backDialogInfo.couponAmount }}</text>
                            </v>
                            <text class="j3">{{ backDialogInfo.couponTitle }}</text>
                        </v>
                        <v class="right">
                            <v class="j1">
                                <a :src="organizer.avatar" vClass="h"></a>
                                <text class="j2">{{ organizer.userName }}</text>
                            </v>
                            <text class="gr">限该团长团购可用</text>
                            <v class="j3">
                                <text>仅剩</text>
                                <q :endTime="endTime" :startTime="startTime" timeWrapStyle="j4"></q>
                            </v>
                        </v>
                    </v>
                </block>
                <block v-else-if="backDialogInfo.type === BACK_DIALOG_MAP.ACTIVITY_COMING_TO_END">
                    <block v-if="backDialogInfo.groupLabelList && backDialogInfo.groupLabelList.length > 0">
                        <v class="t">
                            该团购在
                            <q :endTime="endTime" :startTime="startTime" timeWrapStyle="j9"></q>
                            后结束
                        </v>
                        <v class="jz">好评如潮, 确定放弃购买吗?</v>
                        <v class="j7">
                            <v class="j8" v-for="(item, index) in utils.getListBySlice(backDialogInfo.groupLabelList, 4)" :key="index">{{ utils.getLabelContent(item) }}</v>
                        </v>
                    </block>
                    <block v-else>
                        <v class="t">
                            该团购
                            <text style="color: #ff6722">即将结束</text>
                        </v>
                        <v class="jz" v-if="pageViewCount">{{ utils.getNumberContent(pageViewCount) }}人在抢，确定放弃购买吗?</v>
                        <v class="kb">
                            <a src="wx/e10b" vClass="kc"></a>
                            <q :endTime="endTime" splitStyle="kf" stressStyle="ke" timeWrapStyle="kd"></q>
                        </v>
                    </block>
                </block>
                <block v-else-if="backDialogInfo.type === BACK_DIALOG_MAP.MEMBERS_MORE_THAN_THREE">
                    <block v-if="backDialogInfo.groupLabelList && backDialogInfo.groupLabelList.length > 0">
                        <v class="t">
                            该团购已获
                            <text style="color: #ff6722">{{ utils.getNumberContent(backDialogInfo.groupCommentsNum) }}</text>
                            个好评
                        </v>
                        <v class="jz">好评如潮, 确定放弃购买吗?</v>
                        <v class="j7">
                            <v class="j8" v-for="(item, index) in utils.getListBySlice(backDialogInfo.groupLabelList, 4)" :key="index">{{ utils.getLabelContent(item) }}</v>
                        </v>
                    </block>
                    <block v-else>
                        <v class="t">该团购有多人正在抢购</v>
                        <v class="jz">确定放弃购买吗?</v>
                        <v class="jv">
                            <v class="e9">
                                <a :src="item" vClass="h" v-for="(item, index) in backDialogInfo.defaultAvatarList" :key="index"></a>
                            </v>
                            <v class="j_">
                                <a src="wx/5658" vClass="j-"></a>
                                <text class="ka">{{ utils.getNumberContent(pageViewCount) }}</text>
                                <text class="d4">人正在抢购</text>
                            </v>
                        </v>
                    </block>
                </block>
                <block v-else>
                    <v class="t">确认离开吗？</v>
                    <v class="dl">{{ backDialogInfo.title }}</v>
                </block>
                <v class="jr">
                    <v @tap.native="closeDialog" class="kg">{{ backDialogInfo.type === BACK_DIALOG_MAP.COUPON ? '去使用' : '留下逛逛' }}</v>
                    <v @tap.native="handleBack" class="jt">仍要退出</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import q from '../../e/eg/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        backDialogInfo: [
            3,
            {},
            function (e) {
                this.getServerTime();
                if (e.type) {
                    this.imprTracking(e.type);
                }
            }
        ],
        organizer: [3, {}],
        pageViewCount: [1, 0],
        endTime: [1, 0],
        startTime: [1, 0]
    },
    componentId: e.al.activityBack,
    d: {
        BACK_DIALOG_MAP: {
            COUPON: 1,
            ACTIVITY_COMING_TO_END: 2,
            MEMBERS_MORE_THAN_THREE: 3,
            NORMAL: 4
        },
        serverTime: 0
    },
    m: {
        getServerTime() {
            var a = (0, e.am)();
            this.s({
                serverTime: a
            });
        },
        closeDialog() {
            this.$click({
                page_el_sn: 5554535,
                extParams: {
                    coupon_type: this.backDialogInfo.type
                }
            });
            this.t('close');
        },
        handleBack() {
            this.$click({
                page_el_sn: 5554534,
                extParams: {
                    coupon_type: this.backDialogInfo.type
                }
            });
            (0, e.an)();
        },
        imprTracking(e) {
            this.$impr({
                page_el_sn: 5554533,
                extParams: {
                    coupon_type: e
                }
            });
        }
    }
});
</script>
<style>
.jy {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    flex-direction: column;
    padding: 56rpx 40rpx 40rpx;
    width: 580rpx;
}
.jy,
.jy .t {
    display: flex;
}
.jy .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 600;
    line-height: 34rpx;
    margin-bottom: 24rpx;
}
.jy .jz,
.jy .t {
    text-align: center;
}
.jy .jz {
    color: #58595b;
    font-size: 30rpx;
    line-height: 30rpx;
}
.jy .j0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/014d.png.slim.png');
    background-size: cover;
    display: flex;
    height: 176rpx;
    margin-top: 40rpx;
    width: 500rpx;
}
.jy .j0 .right {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-left: 24rpx;
    width: 300rpx;
}
.jy .j0 .right .j1 {
    align-items: center;
    display: flex;
}
.jy .j0 .right .j1 .h {
    border-radius: 8rpx;
    height: 44rpx;
    margin-right: 8rpx;
    width: 44rpx;
}
.jy .j0 .right .j1 .j2 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 224rpx;
}
.jy .j0 .right .j3 {
    display: flex;
}
.jy .j0 .right .j3 .j4,
.jy .j0 .right .j3 text {
    color: #ff5719;
    font-size: 24rpx;
    line-height: 1;
}
.jy .j0 .right .gr {
    color: #58595b;
    font-size: 20rpx;
    margin-bottom: 8rpx;
    margin-top: 12rpx;
}
.jy .j0 .left {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 176rpx;
}
.jy .j0 .left .j1 .j5 {
    color: #ff6722;
    font-size: 34rpx;
    font-weight: 700;
}
.jy .j0 .left .j1 .j6 {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 56rpx;
}
.jy .j0 .left .j3 {
    color: #ff6722;
    font-size: 22rpx;
}
.jy .j7 {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 28rpx;
}
.jy .j7 .j8 {
    background: rgba(7, 193, 96, 0.1);
    border-radius: 8rpx;
    color: #07c160;
    font-size: 26rpx;
    height: 48rpx;
    line-height: 48rpx;
    margin-right: 12rpx;
    margin-top: 12rpx;
    padding-left: 16rpx;
    padding-right: 16rpx;
    text-align: center;
}
.jy .j9 {
    color: #ff6722 !important;
    font-size: 34rpx !important;
}
.jy .jv {
    background: rgba(255, 103, 34, 0.05);
    border: 2rpx solid rgba(255, 103, 34, 0.15);
    border-radius: 8rpx;
    height: 128rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 500rpx;
}
.jy .jv,
.jy .jv .e9 {
    align-items: center;
    display: flex;
}
.jy .jv .e9 {
    margin-left: 25rpx;
}
.jy .jv .e9 .h {
    border: 2rpx solid #fff;
    border-radius: 25rpx;
    height: 50rpx;
    margin-left: -25rpx;
    width: 50rpx;
}
.jy .jv .j_ {
    align-items: center;
    display: flex;
}
.jy .jv .j_ .j- {
    height: 36rpx;
    width: 44rpx;
}
.jy .jv .j_ .ka {
    font-family: ktt-number;
    font-weight: 700;
}
.jy .jv .j_ .d4,
.jy .jv .j_ .ka {
    color: #ff6722;
    font-size: 30rpx;
}
.jy .kb {
    align-items: center;
    background: rgba(255, 103, 34, 0.05);
    background-size: cover;
    border: 2rpx solid rgba(255, 103, 34, 0.15);
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    height: 180rpx;
    margin-top: 40rpx;
    width: 500rpx;
}
.jy .kb .kc {
    height: 26rpx;
    margin: 30rpx auto 16rpx;
    width: 246rpx;
}
.jy .kb .kd {
    align-items: center;
    display: flex;
    justify-content: center;
}
.jy .kb .ke {
    background: rgba(255, 103, 34, 0.08);
    border-radius: 8rpx;
    color: #ff6722;
    font-size: 40rpx;
    width: 88rpx;
}
.jy .kb .ke,
.jy .kb .kf {
    align-items: center;
    display: flex;
    font-family: ktt-number;
    height: 74rpx;
    justify-content: center;
    line-height: 1;
}
.jy .kb .kf {
    color: #ff7d2d;
    font-size: 48rpx;
    margin-top: -4rpx;
    width: 30rpx;
}
.jy .kg {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
}
.jy .jt,
.jy .kg {
    text-align: center;
    width: 500rpx;
}
.jy .jt {
    color: #07c160;
    font-size: 30rpx;
    height: 42rpx;
    line-height: 42rpx;
    margin-top: 32rpx;
}
.jy .jr {
    margin-top: 40rpx;
}
</style>
