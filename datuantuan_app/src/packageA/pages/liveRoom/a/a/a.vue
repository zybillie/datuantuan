<template>
    <view>
        <v :class="'air ' + (isIphoneX ? 'iphoneX' : '')" v-if="liveInfo.status === LIVE_STATUS.END">
            <g webp externalClass="ais" :src="organizer.avatar + '?imageView2/2/w/192/q/80/format/webp'"></g>
            <v class="ait">{{ organizer.nickName }}</v>
            <v class="aip">直播已结束</v>
            <v @tap.native="goDetail" class="aiu">{{ canBack ? '返回' : organizer.userNo ? '返回团长主页' : '返回首页' }}{{ time ? '（' + time + '秒）' : '' }}</v>
        </v>
        <v class="aiv" v-if="liveInfo.status === LIVE_STATUS.NETWORKDOWN">
            <g externalClass="aiw" :src="NETWORK_ICON"></g>
            <v class="aip">手机网络有问题</v>
            <v class="aiu">请检查网络</v>
            <view @tap="qr" class="aix" hoverClass="hover-btn">刷新</view>
        </v>
    </view>
</template>

<script>
import g from '../../../../../e/bz/d';
import __wtu_imp_a from '../../../../../e/bv/e';
var e = require('../../../../c');
var i = require('../../../../../c');
var t = require('../../../../$/ld');
var a = (e) => e.route === i.L.liveRoom;
(0, i.p)({
    p: {
        liveInfo: [3, {}],
        organizer: [3, {}]
    },
    observers: {
        'liveInfo.status': function (i) {
            if (i === e.F.END) {
                var t = getCurrentPages();
                this.page = t[t.length - 1] || {};
                if (this.page.commonTracking) {
                    this.page.commonTracking('impr', 2673880);
                }
                this.timeId || this.count();
            }
        }
    },
    d: {
        LIVE_STATUS: e.F,
        time: 3,
        canBack: false
    },
    ready() {
        var e = this.wq();
        if (this.page.commonTracking) {
            this.page.commonTracking('impr', 2673620);
        }
        this.s({
            canBack: e
        });
    },
    detached() {
        clearTimeout(this.timeId);
    },
    m: {
        wq() {
            var e = getCurrentPages() || [];
            console.log('------', e);
            var i = e.find(a);
            this.page = i || {};
            return e.findIndex(a) > 0;
        },
        count() {
            this.timeId = setTimeout(() => {
                var e = this.time - 1;
                this.s({
                    time: e
                });
                if (e > 0) {
                    this.count();
                } else {
                    this.goDetail(true);
                }
            }, 1000);
        },
        goDetail(e) {
            var { organizer: a = {}, canBack: r } = this;
            console.log('nvback', r);
            this.wq();
            if (!e && this.page) {
                this.page.commonTracking('click', 2673880);
            }
            if (this.timeId) {
                clearTimeout(this.timeId);
            }
            this.s({
                time: 0
            });
            if (a.userNo) {
                (0, t.a)({
                    url: i.L.captain,
                    params: {
                        user_no: a.userNo
                    }
                });
            } else {
                (0, i.dz)({
                    url: i.L.index
                });
            }
        },
        qr() {
            this.t('refreshLive');
        }
    }
});
</script>
<style>
.air {
    bottom: 0;
    color: #fff;
    left: 0;
    position: absolute;
    right: 0;
    text-align: center;
    top: 0;
    z-index: 2;
}
.air .ais {
    border-radius: 50%;
    height: 128rpx;
    margin-top: 296rpx;
    width: 128rpx;
}
.air .ait {
    font-size: 26rpx;
    line-height: 26rpx;
    margin-left: 25vw;
    margin-top: 16rpx;
    max-width: 50vw;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.air .aip {
    font-size: 40rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-top: 60rpx;
}
.air .aiu {
    border: 2rpx solid #fff;
    border-radius: 45rpx;
    font-size: 34rpx;
    height: 90rpx;
    line-height: normal;
    margin: 100rpx auto;
    text-align: center;
    width: 440rpx;
}
.air .aiu,
.aiv {
    align-items: center;
    display: flex;
    justify-content: center;
}
.aiv {
    color: #fff;
    flex-direction: column;
    left: 0;
    position: absolute;
    top: 0;
    width: 100vw;
}
.aiv .aiw {
    height: 182rpx;
    margin-top: 400rpx;
    width: 234rpx;
}
.aiv .aip {
    font-size: 32rpx;
    line-height: 32rpx;
    margin-top: 64rpx;
}
.aiv .aiu {
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 20rpx;
}
.aiv .aix {
    align-items: center;
    background-color: #e02e24;
    border-radius: 8rpx;
    display: flex;
    font-size: 30rpx;
    height: 78rpx;
    justify-content: center;
    line-height: 30rpx;
    margin-top: 64rpx;
    width: 260rpx;
}
</style>
