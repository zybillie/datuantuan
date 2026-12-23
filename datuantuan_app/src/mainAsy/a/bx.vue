<template>
    <view>
        <v
            @tap.native="t5"
            @touchend.native="handleTouchEnd"
            @touchstart.native="handleTouchStart"
            @touchmove.native.stop.prevent="handleTouchMove"
            :class="'a84 ' + (show ? 'h4' : '')"
        >
            <v class="a85">
                <a @onError="t6" :src="message.pushImage" vClass="a86"></a>
                <v class="badge" v-if="message.pushType === 2">{{ message.unreadCount > 99 ? '99+' : message.unreadCount }}</v>
            </v>
            <v class="a87">
                <v class="a88">
                    <text class="a89">{{ message.pushTitle }}</text>
                    <text class="a8_">{{ formatTime }}</text>
                </v>
                <text class="a8-">{{ message.pushContent }}</text>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    startY: -1,
    p: {
        show: [2, false],
        message: [
            3,
            {
                pushTitle: '',
                pushContent: '',
                pushImage: '',
                pushPath: '',
                pushType: 2,
                pushTimeMs: 0,
                noticeAccount: {
                    accountId: null
                },
                unreadCount: 0
            },
            function (e) {
                if (e) {
                    var s;
                    var { pushTimeMs: a } = e;
                    if (a > 0) {
                        s = Date.now() - a <= 5000 ? '现在' : t.N.timeSpan(a / 1000, Date.now() / 1000) + '前';
                        this.s({
                            formatTime: s
                        });
                    }
                }
            }
        ]
    },
    lifetimes: {
        created() {
            this.startY = -1;
        }
    },
    observers: {
        show: function (t) {
            if (true === t) {
                this.countDown();
            }
        }
    },
    m: {
        countDown() {
            setTimeout(() => {
                t.J.triggerOnce(280);
            }, 5000);
        },
        t5() {
            var { message: e } = this;
            var { pushPath: s, pushType: a, noticeAccount: h } = e || {};
            var i = /^https?:\/\//.test(s);
            if (1 === a) {
                this.$baseRequest({
                    url: '/api/ktt_gateway/message/notice/mark/all/read',
                    $e: true,
                    data: {
                        assign_account_id_list: [h.accountId]
                    }
                }).catch(t.e);
            }
            t.J.triggerOnce(280);
            i
                ? (0, t.eC)({
                      path: s
                  })
                : (0, t.O)({
                      url: s
                  });
        },
        t6() {
            this.s({
                'message.pushImage': 'https://promotion.pddpic.com/promo/ktt/wx/a630.png.slim.png'
            });
        },
        handleTouchStart(t) {
            this.startY = t.changedTouches[0].pageY;
        },
        handleTouchMove(e) {
            var s = e.changedTouches[0].pageY;
            if (this.startY >= 0 && this.startY - s > 50) {
                this.startY = -1;
                t.J.triggerOnce(280);
            }
        },
        handleTouchEnd() {
            this.startY = -1;
        }
    }
});
</script>
<style>
.a84 {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    box-shadow: 0 0 12px 0 rgba(0, 0, 0, 0.12);
    display: flex;
    left: 24rpx;
    min-height: 132rpx;
    opacity: 0;
    overflow: hidden;
    padding: 24rpx;
    position: absolute;
    right: 24rpx;
    top: -360rpx;
    transition: all 0.5s ease;
    will-change: top;
    z-index: 99999;
}
.a84.h4 {
    opacity: 1;
    top: 0;
}
.a85 {
    margin-right: 24rpx;
    position: relative;
}
.a86 {
    border-radius: 12rpx;
    height: 84rpx;
    width: 84rpx;
}
.badge {
    align-items: center;
    background-color: #ff6722;
    border-radius: 18rpx;
    color: #fff;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    min-width: 36rpx;
    position: absolute;
    right: -10rpx;
    top: -10rpx;
}
.a87,
.badge {
    display: flex;
}
.a87 {
    flex: 1;
    flex-direction: column;
    overflow: hidden;
}
.a88 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 12rpx;
}
.a89 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 384rpx;
}
.a8_ {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 30rpx;
}
.a8- {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 26rpx;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
</style>
