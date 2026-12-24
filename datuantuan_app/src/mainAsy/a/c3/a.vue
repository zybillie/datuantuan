<template>
    <view>
        <c @close="handleClose" closeType="inner">
            <v class="byi">
                <v class="cj">
                    <a src="wx/85a8"></a>
                    <v class="byj">团长手机号实名认证</v>
                </v>
                <v class="byk">
                    <v class="byl">
                        根据《中华人民共和国反电信网络诈骗法》相关规定，通讯运营商要求在使用手机号加密通信时，必须先向运营商进行
                        <text style="color: #ff6722">实名报备，否则无法拨通</text>
                        。
                    </v>
                </v>
                <v class="bym">
                    <v class="byn">快团团提供号码保护，团员或团长通过快团团电话联系您均为加密通信，为保证电话畅通，需要您提交手机号实名信息：</v>
                    <v class="byo">
                        <v class="byp" v-if="mobileDes">
                            <a src="wx/3d40"></a>
                            <v class="phone-number">
                                联系电话
                                <text style="color: #151516; font-weight: 400; margin-left: 12rpx">{{ mobileDes }}</text>
                            </v>
                        </v>
                        <v class="byp" v-if="afterSaleMobileDes">
                            <a src="wx/3d40"></a>
                            <v class="phone-number">
                                售后电话
                                <text style="color: #151516; font-weight: 400; margin-left: 12rpx">{{ afterSaleMobileDes }}</text>
                            </v>
                        </v>
                    </v>
                </v>
                <a @tap.native="goToPhoneNumberAuthentication" src="wx/4976" vClass="btn"></a>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        bizToastData: [3, {}]
    },
    d: {
        afterSaleMobileDes: '',
        afterSaleMobileId: '',
        mobileDes: '',
        mobileId: ''
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
            var { bizToastData: e } = this;
            var { afterSaleMobileDes: a, afterSaleMobileId: t, mobileDes: i, mobileId: l } = e;
            this.s({
                afterSaleMobileDes: a,
                afterSaleMobileId: t,
                mobileDes: i,
                mobileId: l
            });
        }
    },
    m: {
        handleClose() {
            this.t('close');
        },
        goToPhoneNumberAuthentication() {
            var { afterSaleMobileDes: a, afterSaleMobileId: t, mobileDes: i, mobileId: l } = this;
            this.handleClose();
            (0, e.O)({
                url: e.L.phoneNumberAuthentication,
                params: {
                    after_sale_mobile_des: a,
                    after_sale_mobile_id: t,
                    after_tel_authentication: t ? 1 : 0,
                    mobile_des: i,
                    mobile_id: l,
                    contact_tel_authentication: l ? 1 : 0
                }
            });
        }
    }
});
</script>
<style>
.byi {
    background: #fff;
    border-radius: 16rpx;
    flex-direction: column;
    padding: 40rpx;
    width: 580rpx;
}
.byi,
.byi .cj {
    align-items: center;
    display: flex;
}
.byi .cj .byj {
    color: #151516;
    font-family: PingFangSC-Medium;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.byi .cj image {
    height: 42rpx;
    margin-right: 4rpx;
    width: 42rpx;
}
.byi .byk {
    margin-top: 24rpx;
}
.byi .byk .byl {
    color: #58595b;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 44rpx;
}
.byi .bym {
    background: #f7f7f7;
    border-radius: 6rpx;
    margin-top: 10rpx;
    padding: 20rpx 24rpx;
}
.byi .bym .byn {
    color: #58595b;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 36rpx;
}
.byi .bym .byo {
    margin-top: 12rpx;
}
.byi .bym .byo .byp {
    align-items: center;
    color: #58595b;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 36rpx;
}
.byi .bym .byo .byp image {
    height: 28rpx;
    margin-right: 6rpx;
    width: 28rpx;
}
.byi .btn {
    height: 102rpx;
    margin-top: 28rpx;
    width: 500rpx;
}
</style>
