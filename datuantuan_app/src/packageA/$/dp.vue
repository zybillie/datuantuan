<template>
    <view>
        <v class="ai6">
            <v @tap.native="afK" class="ai7">
                <v class="ai8">
                    <a :src="organizer.avatar"></a>
                </v>
                <v class="ai_">
                    <v class="ai-">{{ organizer.nickName }}</v>
                    <v class="aja" v-if="audienceCountTip">{{ audienceCountTip }}</v>
                </v>
                <v
                    @tap.native.stop.prevent="subscribeLive"
                    class="ai9"
                    v-if="!(isSubscribed && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true))"
                >
                    <v class="h9"></v>
                    <a :src="imgUtil.getCDNImgURL('wx/9806')" vClass="dn"></a>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var a = require('./ld.js');
var i = require('./jp.js');
(0, r.p)({
    b: [r.v],
    p: {
        organizer: [3, {}],
        audienceCountTip: [0, ''],
        isSubscribed: [2, false],
        track: [3, {}]
    },
    d: {
        userAvatar: '',
        userName: '',
        $gray: {
            locationSubscribeMessage: false
        }
    },
    m: {
        subscribeLive() {
            this.t('subscribeLive');
        },
        afK() {
            var that = this;
            var { organizer: t, track: u = {} } = this;
            var { userNo: c } = t || {};
            if (c) {
                (0, a.n)({
                    url: r.L.captain,
                    params: {
                        user_no: c
                    },
                    requireParams: ['user_no']
                });
                if (u.captainAvatar) {
                    this.$click({
                        page_el_sn: u.captainAvatar
                    });
                }
                this.$addNextShowCallback(
                    (0, r._)(function () {
                        return (0, r.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, i.p),
                                        {},
                                        {
                                            data: {
                                                userNo: that.organizer.userNo
                                            }
                                        }
                                    )
                                )
                                .catch(r.e),
                            function (e) {
                                var { result: r = {} } = e || {};
                                var { subscribed: a } = r;
                                that.t('changeSubscribed', {
                                    isSubscribed: a
                                });
                            }
                        );
                    })
                );
            }
        }
    }
});
</script>
<style>
.ai6 {
    line-height: 1;
}
.ai7 {
    align-items: center;
    background: rgba(0, 0, 0, 0.24);
    border-radius: 36rpx;
    display: flex;
    height: 72rpx;
    justify-content: flex-start;
    max-width: 400rpx;
    padding-right: 16rpx;
}
.ai7 .ai8 {
    height: 64rpx;
    margin-left: 4rpx;
    min-width: 64rpx;
    width: 64rpx;
}
.ai7 .ai8 image {
    border-radius: 50%;
    height: 64rpx;
    width: 64rpx;
}
.ai9 {
    align-items: center;
    display: flex;
    padding-left: 12rpx;
    padding-right: 10rpx;
}
.ai9 .h9 {
    background: #fff;
    height: 44rpx;
    width: 2rpx;
}
.ai9 .dn {
    height: 26rpx;
    margin-left: 16rpx;
    width: 78rpx;
}
.ai7 .ai_ {
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 72rpx;
    justify-content: center;
    overflow: hidden;
    padding-left: 10rpx;
    padding-right: 12rpx;
    text-align: left;
}
.ai7 .ai_ .ai- {
    color: #fff;
    font-size: 24rpx;
    font-weight: 700;
    max-width: 120rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ai7 .ai_ .aja {
    color: #fff;
    font-size: 20rpx;
    margin-top: 8rpx;
}
</style>
