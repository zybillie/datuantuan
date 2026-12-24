<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="hld">
                <v class="t">帮卖团长申请已提交</v>
                <v class="gr">{{ showTips }}</v>
                <v class="ha" v-if="fetchSuccess">
                    <v @tap.native="close" class="fp" v-if="closeText">{{ closeText }}</v>
                    <v @tap.native="confirm" class="lm">{{ confirmText }}</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import __wtu_imp_c from '../../../../e/b4/e/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var s = require('../../../../c');
var i = require('../../../$/r');
var a = require('../../../$/c');
var e = 'none';
var o = 'followCaptain';
var c = 'followOfficialAccount';
var l = 'both';
var r = {
    UNFOLLOW: 0,
    FOLLOW: 1
};
(0, s.p)({
    b: [i.m, a.b],
    p: {
        hasFollowCaptain: [
            2,
            false,
            function () {
                this.Dd();
            }
        ],
        captainUserNo: [0, '']
    },
    d: {
        fetchSuccess: false,
        confirmText: '我知道了',
        showTips: '',
        closeText: '取消',
        hasFollowOfficialAccount: false
    },
    lifetimes: {
        attached: (0, s._)(function () {
            var that = this;
            that.checkSubscribe();
            return (0, s.G)(
                (0, s.o)(function () {
                    return (0, s.f)(that.$baseRequest(t({}, s.ai)), function (t) {
                        t = t || {};
                        var { subscribeStatus: s = r.UNFOLLOW, mpArticleUrl: a } = t.result || {};
                        that.s({
                            fetchSuccess: true,
                            mpArticleSrc: a,
                            hasFollowOfficialAccount: s === r.FOLLOW
                        });
                        that.Dd();
                    });
                }, s.q)
            );
        })
    },
    followStatus: void 0,
    m: {
        Dd() {
            var { hasFollowOfficialAccount: t = false, hasFollowCaptain: s = false } = this;
            this.followStatus = t ? (s ? l : c) : s ? o : e;
            this.Df();
        },
        confirm() {
            var { hasFollowOfficialAccount: t = false, hasFollowCaptain: s = false } = this;
            this.subscribeMessage();
            t || this.De();
            s || this.followCaptain();
            this.close();
        },
        De() {
            if (this._bK) {
                this._bK();
            }
        },
        followCaptain() {
            var { captainUserNo: i } = this;
            (0, s.b)(
                t(
                    t({}, s.z),
                    {},
                    {
                        data: {
                            user_no: i,
                            type: 1
                        }
                    }
                )
            )
                .then(() => {
                    this.$showToast({
                        title: '订阅成功'
                    });
                    this.t('onSubscribeChange', {
                        isFollow: true
                    });
                })
                .catch(s.e);
        },
        close() {
            this.t('close');
        },
        Df() {
            var t = '去订阅';
            var s = '';
            var i = '取消';
            switch (this.followStatus) {
                case e:
                case c:
                    s = '订阅团长可及时收到团长同意申请通知';
                    break;
                case o:
                    s = '订阅公众号可及时收到团长同意申请通知';
                    break;
                case l:
                    s = '耐心等待团长通知哦';
                    t = '好的';
                    i = '';
            }
            this.s({
                confirmText: t,
                showTips: s,
                closeText: i
            });
        }
    }
});
</script>
<style>
.hld {
    background-color: #fff;
    border-radius: 20rpx;
    padding-top: 56rpx;
}
.hld .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    margin-bottom: 24rpx;
}
.hld .gr,
.hld .t {
    line-height: 1;
    text-align: center;
}
.hld .gr {
    color: #58595b;
    font-size: 28rpx;
    margin: 0 36rpx 40rpx;
}
.hld .ha {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
}
.hld .ha .fp,
.hld .ha .lm {
    font-size: 34rpx;
    line-height: 112rpx;
    text-align: center;
}
.hld .ha .fp {
    border-right: 1px solid rgba(0, 0, 0, 0.04);
    color: #9c9c9c;
    flex-grow: 1;
}
.hld .ha .lm {
    color: var(--theme-color-green, #07c160);
    flex-grow: 1;
}
</style>
