<template>
    <view>
        <v class="ul">
            <v class="um"></v>
            <a src="wx/783e" vClass="un"></a>
            <v class="t">授权手机号查看</v>
            <v class="dl">为了给您提供更优质的服务，请授权后查看</v>
            <b8 @getPhoneNumber="getPhoneNumber" externalClass="uo" style="display: contents">
                <b9 text="授权手机号"></b9>
            </b8>
            <v class="up"></v>
        </v>
    </view>
</template>

<script>
import b8 from '../../e/bi/a';
import b9 from '../../e/b4/b/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {},
    d: {},
    m: {
        getPhoneNumber(e) {
            this.t('getPhoneNumber', e.detail);
        }
    }
});
</script>
<style>
.ul {
    background-color: #fff;
    bottom: 0;
    display: flex;
    flex-direction: column;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    z-index: 99999;
}
.um {
    flex: 1;
}
.un {
    display: block;
    height: 106rpx;
    margin: auto;
    width: 104rpx;
}
.t {
    color: #151516;
    font-size: 40rpx;
    font-weight: 500;
    line-height: 40rpx;
    margin-top: 48rpx;
}
.dl,
.t {
    text-align: center;
}
.dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 20rpx;
}
.uo {
    border: none;
    display: block;
    margin: 68rpx 40rpx 0;
    padding: 0;
}
.uo::after {
    content: unset;
}
.up {
    flex: 2;
}
</style>
