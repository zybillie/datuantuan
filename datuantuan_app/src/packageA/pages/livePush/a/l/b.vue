<template>
    <view>
        <v catchtouchmove @tap.native="close" :class="'k3 ' + (userCardInfo.visible ? 'h4' : 't6')"></v>
        <v catchtouchmove :class="'ia6 ' + (userCardInfo.visible ? 'h4' : 't6')">
            <v class="h">
                <g externalClass="g3" :src="userCardInfo.avatar"></g>
            </v>
            <v class="amt">
                {{ userCardInfo.name }}
                <v :class="'ia7 ' + (userCardInfo.gender === 1 ? 'male' : 'ia8')"></v>
            </v>
            <v class="ia9">{{ helper.trimText(userCardInfo.personalizedSignature, 20) }}</v>
            <v class="ia_"></v>
            <v @tap.native="wp" class="ia-">禁言</v>
        </v>
    </view>
</template>

<script>
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var n = require('../../../../../c');
var r = require('../../../../c');
require('../../../../../n/bh/a');
(0, n.p)({
    p: {
        userCardInfo: [3, {}],
        showId: [0, '']
    },
    m: {
        close() {
            this.t('close');
        },
        wp() {
            var that = this;
            uni.showModal({
                title: '确定要禁言该团员吗',
                content: '禁言后，团员将无法在直播间评论',
                success: (0, n._)(function (t) {
                    return (0, n.D)(function () {
                        if (t.confirm) {
                            return (0, n.G)(
                                (0, n.o)(function () {
                                    return (0, n.f)(
                                        (0, r.j)({
                                            forbidUin: that.userCardInfo.targetUin
                                        }),
                                        function (r) {
                                            if (r.success) {
                                                (0, n.h)({
                                                    title: '禁言成功，可在设置查看禁言名单',
                                                    icon: 'none'
                                                });
                                            }
                                        }
                                    );
                                }, n.q)
                            );
                        }
                    });
                })
            });
        }
    }
});
</script>
<style>
.k3 {
    background: rgba(0, 0, 0, 0.4);
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    transition: opacity 0.3s;
    z-index: 10010;
}
.k3.h4 {
    opacity: 1;
}
.k3.t6 {
    opacity: 0;
    pointer-events: none;
}
.ia6 {
    background: #fff;
    border-radius: 20rpx 20rpx 0 0;
    bottom: 0;
    left: 0;
    line-height: 1;
    opacity: 1;
    padding-bottom: env(safe-area-inset-bottom);
    position: absolute;
    right: 0;
    text-align: center;
    transition: opacity 0.3s, transform 0.3s;
    z-index: 10011;
}
.ia6.t6 {
    opacity: 0;
    transform: translateY(600rpx);
}
.h {
    background: #fff;
    left: 300rpx;
    position: absolute;
    top: -76rpx;
}
.g3,
.h {
    border-radius: 16rpx;
}
.g3 {
    height: 144rpx;
    margin: 4rpx;
    width: 144rpx;
}
.amt {
    color: #151516;
    font-family: PingFangSC-Medium, PingFang SC;
    font-size: 34rpx;
    font-weight: 500;
    margin-top: 106rpx;
}
.ia7 {
    background: url('https://promotion.pddpic.com/mobile_live/2020-08-19/37e6bfb6-1399-4560-828d-b205748fc933.png.slim.png') no-repeat;
    background-size: contain;
    display: inline-block;
    height: 24rpx;
    margin-left: 4rpx;
    position: relative;
    top: 2rpx;
    width: 24rpx;
}
.ia8 {
    background: url('https://promotion.pddpic.com/mobile_live/2020-08-19/28d4947c-199d-4d5e-b6f6-3d73afd23149.png.slim.png') no-repeat;
    background-size: contain;
}
.ia9 {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 56rpx;
}
.ia_ {
    background: linear-gradient(90deg, hsla(0, 0%, 100%, 0), rgba(0, 0, 0, 0.05), hsla(0, 0%, 100%, 0));
    height: 2rpx;
    margin: 56rpx auto;
    width: 680rpx;
}
.ia- {
    align-items: center;
    border: 2rpx solid #9c9c9c;
    border-radius: 6rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 48rpx;
    justify-content: center;
    margin: 48rpx auto;
    width: 120rpx;
}
</style>
