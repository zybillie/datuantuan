<template>
    <view>
        <c @close="close" :canBgClose="false" closeType="inner" :showClose="showClose">
            <v class="ba6" v-if="dialogType === DIALOG_TYPE.SUPPLY_GROUP_NOTICE">
                <v class="att"></v>
                <v class="t">供货团长开团通知服务升级</v>
                <v class="dl">开团必通知，推送频次自定义</v>
                <v @tap.native="vm" class="btn">我要升级</v>
            </v>
            <v class="ba7" v-else-if="dialogType === DIALOG_TYPE.SUBSCRIBE_GUIDE">
                <v class="t">服务升级教程</v>
                <g lazyLoad externalClass="ba8" mode="aspectFill" :src="imgUtil.getCDNImgURL('wx/eb46.gif')"></g>
                <v class="s-">
                    <v @tap.native="vn" class="btn ba9">下次再说</v>
                    <v @tap.native="handleContinue" class="btn ba_">继续</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var e = require('../../c');
var s = {
    SUPPLY_GROUP_NOTICE: 0,
    SUBSCRIBE_GUIDE: 1
};
(0, e.p)({
    p: {},
    d: {
        DIALOG_TYPE: s,
        dialogType: s.SUPPLY_GROUP_NOTICE,
        showClose: true
    },
    m: {
        vm: function () {
            var that = this;
            return (0, e.A)(e.F, function (t) {
                var { feedsMinaSubAllAuth: o, newGoodsTmpAccept: l } = t;
                if (o) {
                    if (l) {
                        that.$showToast({
                            title: '升级成功'
                        }),
                            that.t('close');
                    } else {
                        that.t('showSubscribeGuide'),
                            that.$impr({
                                page_el_sn: e.fH.poster
                            });
                    }
                } else {
                    that.s({
                        dialogType: s.SUBSCRIBE_GUIDE
                    });
                    that.$impr({
                        page_el_sn: e.fH.guide
                    });
                }
            });
        },
        vn() {
            this.t('close');
        },
        close() {
            this.t('close');
        },
        handleContinue() {
            this.t('showSubscribeGuide');
            this.$click({
                page_el_sn: e.fH.guide
            });
        }
    }
});
</script>
<style>
.ba6 {
    align-items: center;
    background-color: #fff;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    line-height: 1;
    padding-bottom: 40rpx;
    width: 580rpx;
}
.ba6 .att {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/92f9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 282rpx;
    margin-bottom: 54rpx;
    width: 580rpx;
}
.ba6 .t {
    color: #151516;
    font-size: 38rpx;
    font-weight: 700;
    margin-bottom: 24rpx;
}
.ba6 .dl {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    margin-bottom: 56rpx;
}
.ba6 .btn {
    background-color: #07c160;
    border-radius: 4px;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 500rpx;
}
.ba7 {
    width: 588rpx;
}
.ba7 .t {
    color: #fff;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 1;
    margin-bottom: 32rpx;
    text-align: center;
}
.ba7 .ba8 {
    height: 360rpx;
    margin-bottom: 40rpx;
    width: 588rpx;
}
.ba7 .s- {
    display: flex;
    justify-content: space-between;
}
.ba7 .s- .btn {
    border-radius: 4px;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 282rpx;
}
.ba7 .s- .btn.ba9 {
    background-color: initial;
    border: 1px solid #07c160;
    color: #07c160;
}
.ba7 .s- .btn.ba_ {
    background-color: #07c160;
    color: #fff;
}
</style>
