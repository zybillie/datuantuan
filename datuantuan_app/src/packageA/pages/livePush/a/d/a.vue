<template>
    <view>
        <v class="dw" :style="'padding-top: ' + kttHeader.statusBarHeight + 'px; height: ' + kttHeader.navBarHeight + 'px;'">
            <v class="iad" :style="'width:' + kttHeader.menuLeft + 'px;'" v-if="status === 'ready' || status === 'unauth' || status === 'prepare' || status === 'living'">
                <v @tap.native="wd" class="dml"></v>
                <v class="iab" v-if="status === 'living'">
                    <v class="fo">
                        <v class="iag">
                            <g :src="organizer.avatar"></g>
                        </v>
                        <v class="bhv">
                            <v class="ho8">{{ organizer.nickName }}</v>
                            <v class="iah" v-if="onlineCount && onlineCount > 0">在线{{ onlineCount }}</v>
                        </v>
                    </v>
                    <v @tap.native="wc" class="g0" v-if="!isFromObs"></v>
                </v>
            </v>
            <v class="iac" v-else-if="status === 'end'">
                <v @tap.native="goHome" class="iae"></v>
                <v class="iaf" v-if="exitTime > 1">回到首页</v>
            </v>
        </v>
        <v class="b35" v-if="status === 'end'">
            <v class="b36">
                <g :src="organizer.avatar"></g>
            </v>
            <v class="b37">
                <v class="b38">{{ organizer.nickName }}</v>
                <v class="b39">直播已结束</v>
                <v @tap.native="back" class="b3_">返回直播页面 {{ exitTime > 0 ? exitTime + '(秒)' : '' }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var e = require('../../../../../c');
(0, e.p)({
    b: [e.Z],
    liveEndCountDownTimer: null,
    p: {
        status: [
            0,
            'ready',
            function (e) {
                if ('end' === e) {
                    this.handleLiveEndCountDown();
                }
            }
        ],
        roomId: [0, ''],
        realtimeCount: [0, ''],
        organizer: [3, {}],
        onlineCount: [0, ''],
        isFromObs: [2, false]
    },
    d: {
        exitTime: 3
    },
    detached() {
        if (this.liveEndCountDownTimer) {
            clearInterval(this.liveEndCountDownTimer);
        }
    },
    m: {
        wc() {
            this.$click({
                page_el_sn: 2681331,
                extParams: {
                    room_id: this.roomId
                }
            });
            this.t('endlive');
        },
        back() {
            this.$click({
                page_el_sn: 2673880
            });
            this.t('back');
        },
        wd() {
            (0, e.dy)();
        },
        handleLiveEndCountDown() {
            var { exitTime: e } = this;
            this.liveEndCountDownTimer = setTimeout(() => {
                if (e > 0) {
                    this.s({
                        exitTime: e - 1
                    });
                    this.handleLiveEndCountDown();
                } else {
                    this.back();
                }
            }, 1000);
        },
        goHome() {
            this.$click({
                page_el_sn: 2673620
            });
            var i = e.L.index;
            (0, e.bk)({
                url: i
            });
        }
    }
});
</script>
<style>
.dw {
    position: relative;
    width: 100%;
    z-index: 10;
}
.dw .iab {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
    padding-right: 24rpx;
}
.dw .iac {
    height: 100%;
    position: relative;
}
.dw .iad {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 100%;
    justify-content: space-between;
}
.dml,
.g0,
.iae {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/7740.png.slim.png') 50%no-repeat;
    background-size: 64rpx;
    height: 64rpx;
    margin-left: 24rpx;
    width: 64rpx;
    z-index: 10;
}
.dml {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/728b.png.slim.png') 50%no-repeat;
    background-color: rgba(0, 0, 0, 0.24);
    background-size: 16rpx 30rpx;
}
.dml,
.iae {
    border-radius: 50%;
}
.iae {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/9583.png.slim.png') 50%no-repeat;
    background-color: rgba(0, 0, 0, 0.24);
    background-size: contain;
}
.iaf {
    border: 1rpx solid #fff;
    border-radius: 16rpx;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    left: 72rpx;
    position: absolute;
    text-align: center;
    top: 0;
    width: 120rpx;
    z-index: 2000;
}
.fo,
.iaf {
    align-items: center;
    color: #fff;
    display: flex;
}
.fo {
    background: rgba(0, 0, 0, 0.24);
    border-radius: 36rpx;
    height: 72rpx;
    justify-content: flex-start;
    margin-left: 24rpx;
    max-width: 400rpx;
    padding-right: 16rpx;
}
.fo .iag {
    margin-left: 4rpx;
    min-width: 64rpx;
}
.fo .iag,
.fo .iag image {
    height: 64rpx;
    width: 64rpx;
}
.fo .iag image {
    border-radius: 50%;
}
.fo .bhv {
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 72rpx;
    justify-content: center;
    max-width: 238rpx;
    overflow: hidden;
    padding-left: 10rpx;
    padding-right: 12rpx;
    text-align: left;
}
.fo .bhv .ho8 {
    color: #fff;
    font-size: 24rpx;
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .bhv .iah {
    color: #fff;
    font-size: 20rpx;
}
.b35 {
    margin-top: 296rpx;
    position: relative;
    width: 100vw;
    z-index: 100;
}
.b36 {
    text-align: center;
}
.b36 image {
    border-radius: 50%;
    height: 128rpx;
    width: 128rpx;
}
.b37 {
    color: #fff;
    margin-top: 16rpx;
    text-align: center;
}
.b38 {
    font-size: 30rpx;
}
.b39 {
    font-size: 46rpx;
    font-weight: 600;
    margin-top: 60rpx;
}
.b3_ {
    border: 1rpx solid hsla(0, 0%, 100%, 0.5);
    border-radius: 45rpx;
    display: inline-block;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 88rpx;
    margin-top: 100rpx;
    padding: 0 56rpx;
    text-align: center;
}
</style>
