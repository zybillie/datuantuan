<template>
    <view>
        <i overDialog wxModal contentClass="lt" id="checkSmsNoticePermModal" wrapClass="h1o">
            <v slot class="fk2">
                <block v-if="smsNoticePermInfo.forceCheckPerm">
                    <v class="t">
                        <v>暂无短信通知权限，请联系团长</v>
                        <v class="d90">
                            「
                            <g externalClass="bd9" mode="aspectFill" :src="curUserInfo.avatar" v-if="curUserInfo.avatar"></g>
                            <v class="b_d">{{ curUserInfo.nickName || '' }}</v>
                            」开通
                        </v>
                    </v>
                    <v class="dd">团长设置路径：「个人中心-团员-管理员-权限设置/订单管理，开启短信通知权限</v>
                </block>
                <block v-else-if="smsNoticePermInfo.willCheckPerm">
                    <v class="t">
                        {{ smsNoticePermInfo.forceCheckTimeStr }}起，仅开通【
                        <text class="an6">短信通知</text>
                        】权限的管理员可发送短信，请及时联系团长开通
                    </v>
                    <v class="dd">团长设置路径:「个人中心-团员-管理员-权限设置/订单管理」开启短信通知权限</v>
                </block>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../../../../e/cl/b';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
(0, require('../../../../../c').p)({
    p: {
        smsNoticePermInfo: [3, {}],
        curUserInfo: [3, {}]
    },
    d: {},
    m: {
        showModal() {
            var e;
            return null === (e = this.zpSelectComponent('#checkSmsNoticePermModal')) || void 0 === e
                ? void 0
                : e.showModal({
                      confirmText: '我知道了'
                  });
        }
    }
});
</script>
<style>
.h1o .lt {
    padding: 0 !important;
}
.fk2 {
    padding: 40rpx;
    text-align: left;
}
.fk2 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.fk2 .t .an6 {
    color: #ff6722;
}
.fk2 .t .d90 {
    align-items: center;
    display: flex;
    overflow: hidden;
}
.fk2 .t .d90 .bd9 {
    border-radius: 8rpx;
    display: block;
    height: 40rpx;
    margin: 0 8rpx;
    width: 40rpx;
}
.fk2 .t .d90 .b_d {
    max-width: 7em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fk2 .dd {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
}
</style>
