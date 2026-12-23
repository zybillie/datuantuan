<template>
    <view>
        <v class="aiy" :style="'background-image: url(' + imgUtil.getCDNImgURL(VIP_CARDS_BG[vipBaseInfo.vipLevel || 0]) + ');'">
            <v class="b4s" v-if="vipBaseInfo.isVip">
                <v class="c_i">VIP{{ vipBaseInfo.vipLevel }}</v>
                <v class="c_j">购物享受{{ vipBaseInfo.discount / 10 }}折</v>
            </v>
            <v class="b4s" v-else>
                <v class="c_j c_k">升级成为会员，购物最高享{{ vipBaseInfo.maxDiscount / 10 }}折优惠</v>
                <v class="abm">即将获得vip权益</v>
            </v>
            <v class="bki">
                <v class="a34">
                    <a :src="ownerAvatar" vClass="c_n"></a>
                    <v class="aiz">{{ ownerNickname }}</v>
                </v>
                <v class="full-level" v-if="vipBaseInfo.isHighestLevel">
                    <v class="c_o">恭喜你！已成为团长满级会员</v>
                    <v class="c_p">待团长开启新权益后，可优先享受</v>
                </v>
                <v class="not-full-level" v-else>
                    <v class="c_t">
                        <v class="c_v">V{{ vipBaseInfo.vipLevel || 0 }}</v>
                        <v class="c_w">
                            <v class="c_x" :style="'width:' + ((vipBaseInfo.score || 0) / vipBaseInfo.nextScoreThreshold) * 100 + '%'"></v>
                            <v class="c_y"></v>
                        </v>
                        <v class="c_u">V{{ (vipBaseInfo.vipLevel || 0) + 1 }}</v>
                    </v>
                    <v class="c_z">
                        <text>
                            当前
                            <text class="a5d">{{ vipBaseInfo.score || 0 }}</text>
                            成长值，
                        </text>
                        <text>{{ vipBaseInfo.isVip ? '升级' : '成为会员' }}还需</text>
                        <text>{{ vipBaseInfo.nextScoreThreshold - (vipBaseInfo.score || 0) }}成长值</text>
                    </v>
                </v>
                <v @tap.native="na" class="hjh">去逛逛</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var r = require('../../../../c');
var e = require('../../../c');
(0, r.p)({
    p: {
        ownerUserNo: [0, ''],
        ownerAvatar: [0, ''],
        ownerNickname: [0, ''],
        vipBaseInfo: [3, {}]
    },
    d: {
        VIP_CARDS_BG: e.V
    },
    m: {
        na() {
            (0, r.O)({
                url: r.L.captain,
                params: {
                    user_no: this.ownerUserNo
                }
            });
        }
    }
});
</script>
<style>
.aiy {
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 16rpx;
    height: 342rpx;
    overflow: hidden;
    width: 686rpx;
}
.aiy,
.aiy .b4s {
    position: relative;
}
.aiy .b4s {
    align-items: center;
    color: #fff;
    display: flex;
    height: 80rpx;
    line-height: 1;
}
.aiy .b4s .c_i {
    font-size: 36rpx;
    font-weight: 700;
    padding-left: 32rpx;
}
.aiy .b4s .c_j {
    font-size: 26rpx;
    padding-left: 4rpx;
}
.aiy .b4s .c_k {
    padding-left: 32rpx;
}
.aiy .b4s .abm {
    background-color: rgba(0, 0, 0, 0.3);
    border-radius: 0 14rpx 0 8rpx;
    font-size: 24rpx;
    padding: 6rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.aiy .bki {
    color: rgba(0, 0, 0, 0.7);
    padding: 24rpx 32rpx;
    width: 100%;
}
.aiy .bki .a34 {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 76rpx;
    overflow: hidden;
}
.aiy .bki .a34 .c_n {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 76rpx;
    width: 76rpx;
}
.aiy .bki .a34 .aiz {
    font-size: 28rpx;
    font-weight: 700;
    margin-left: 12rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.aiy .bki .hjh {
    background: hsla(0, 0%, 100%, 0.8);
    border-radius: 32rpx;
    bottom: 50rpx;
    color: #58595b;
    font-size: 30rpx;
    height: 62rpx;
    line-height: 62rpx;
    position: absolute;
    right: 28rpx;
    text-align: center;
    width: 138rpx;
}
.aiy .bki .c_o {
    color: rgba(0, 0, 0, 0.6);
    font-size: 32rpx;
    font-weight: 700;
    margin-top: 34rpx;
}
.aiy .bki .c_p {
    color: rgba(0, 0, 0, 0.6);
    font-size: 24rpx;
    margin-top: 12rpx;
}
.aiy .bki .c_t {
    align-items: center;
    display: flex;
    flex-direction: row;
    font-size: 24rpx;
    height: 24rpx;
    line-height: 1;
    margin-top: 66rpx;
}
.aiy .bki .c_t .c_u {
    color: rgba(0, 0, 0, 0.3);
}
.aiy .bki .c_t .c_v {
    color: rgba(0, 0, 0, 0.7);
}
.aiy .bki .c_t .c_w {
    height: 8rpx;
    margin: 0 8rpx;
    position: relative;
    width: 372rpx;
}
.aiy .bki .c_t .c_w .c_x {
    background-color: rgba(0, 0, 0, 0.4);
    border-radius: 200rpx;
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
}
.aiy .bki .c_t .c_w .c_y {
    background-color: rgba(0, 0, 0, 0.08);
    border-radius: 200rpx;
    height: 100%;
    width: 100%;
}
.aiy .bki .c_z {
    color: rgba(0, 0, 0, 0.6);
    font-size: 24rpx;
    line-height: 1;
    margin-top: 6rpx;
}
.aiy .bki .c_z .a5d {
    font-size: 32rpx;
    font-weight: 700;
}
</style>
