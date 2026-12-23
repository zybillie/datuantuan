<template>
    <view>
        <c useDefaultBg @close="handleCancel" closeType="inner" v-if="ready">
            <v class="hlh">
                <v class="cj">邀请您绑定账号关系</v>
                <v class="erk">
                    <v class="ctz">
                        <a mode="aspectFill" :src="inviterAvatar" vClass="h"></a>
                        <v class="cbu hli">{{ inviterNickname }}</v>
                    </v>
                    <a mode="aspectFit" src="bn/c3a959" vClass="ern"></a>
                    <v class="ctz">
                        <a mode="aspectFill" :src="selfAvatarUrl" vClass="h"></a>
                        <v class="cbu">我</v>
                    </v>
                </v>
                <v class="f93">
                    <v class="ai2">1.绑定账号关系仅适用于帮卖关系迁移，不涉及别的场景应用；</v>
                    <v class="ai2">2.绑定关系后，原账号发起帮卖迁移，即可向原账号下所有帮卖团长发送对应迁移通知；</v>
                    <v class="ai2">3.迁移不涉及原账号帮卖关系之外的逻辑的调整，不影响管理员等关系；如原账号帮卖有专属帮卖佣金等设置，迁移至新账号需重新设置；</v>
                </v>
                <v @tap.native="handleConfirm" class="lm">确认绑定</v>
                <v @tap.native="handleCancel" class="bu-">拒绝</v>
            </v>
        </c>
        <wo @close="Dh" @confirm="Dh" :nickname="inviterNickname" v-if="showSuccess"></wo>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import wo from '../s/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
var i = require('../../../$/ko');
var a = {
    url: i.S + '/accept_migration_bind',
    convertToCamel: true,
    convertRequestToSnake: true
};
var s = {
    url: i.S + '/query_migration_bind_invite_info',
    convertToCamel: true,
    convertRequestToSnake: true
};
(0, e.p)({
    p: {
        ticket: [0, '']
    },
    d: {
        ready: false,
        showSuccess: false,
        inviterAvatar: '',
        inviterNickname: '',
        selfAvatarUrl: ''
    },
    submitting: false,
    isDetached: false,
    lifetimes: {
        attached() {
            this.Dg();
        },
        detached() {
            this.isDetached = true;
        }
    },
    m: {
        Dg: (0, e._)(function () {
            var that = this;
            var { ticket: a } = that;
            if (a) {
                return (0, e.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, s),
                                {},
                                {
                                    data: {
                                        ticket: a
                                    }
                                }
                            )
                        )
                        .catch(e.e),
                    function (t) {
                        if (!that.isDetached) {
                            if (null == t ? void 0 : t.result) {
                                var { status: e, bindMsg: a, originInfo: s, targetInfo: n } = t.result;
                                1 !== e
                                    ? ('number' == typeof e &&
                                          e >= 2 &&
                                          e <= 5 &&
                                          a &&
                                          that.$showToast({
                                              title: a
                                          }),
                                      that.t('close'))
                                    : that.s({
                                          ready: true,
                                          inviterAvatar: (null == s ? void 0 : s.avatar) || '',
                                          inviterNickname: (null == s ? void 0 : s.nickName) || '',
                                          selfAvatarUrl: (null == n ? void 0 : n.avatar) || ''
                                      });
                            } else {
                                that.t('close');
                            }
                        }
                    }
                );
            }
            that.t('close');
        }),
        handleCancel() {
            this.t('close');
        },
        handleConfirm: (0, e._)(function () {
            var that = this;
            var { ticket: s } = that;
            if (s && !that.submitting) {
                that.submitting = true;
                return (0, e.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, a),
                                {},
                                {
                                    data: {
                                        ticket: s
                                    }
                                }
                            )
                        )
                        .catch(e.e),
                    function (t) {
                        that.submitting = false;
                        that.isDetached ||
                            (t &&
                                that.s({
                                    ready: false,
                                    showSuccess: true
                                }));
                    }
                );
            }
        }),
        Dh() {
            this.s({
                showSuccess: false
            });
            this.t('close');
        }
    }
});
</script>
<style>
.hlh {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 40rpx 40rpx 32rpx;
}
.hlh .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.hlh .erk {
    align-items: flex-start;
    display: flex;
    justify-content: center;
    margin-top: 24rpx;
}
.hlh .ctz {
    align-items: center;
    display: flex;
    flex-direction: column;
    width: 140rpx;
}
.hlh .cbu {
    color: #58595b;
    font-size: 24rpx;
    line-height: 34rpx;
    margin-top: 8rpx;
    max-width: 140rpx;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hlh .hli {
    color: var(--theme-color-green, #07c160);
}
.hlh .f93 {
    margin-top: 24rpx;
    width: 500rpx;
}
.hlh .ai2 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 40rpx;
    text-align: left;
}
.hlh .ai2 + .ai2 {
    margin-top: 16rpx;
}
.hlh .lm {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    margin-top: 24rpx;
}
.hlh .bu-,
.hlh .lm {
    align-items: center;
    display: flex;
    justify-content: center;
    width: 500rpx;
}
.hlh .bu- {
    color: var(--theme-color-green, #07c160);
    font-size: 32rpx;
    height: 60rpx;
    margin-top: 16rpx;
}
.h {
    border-radius: 8rpx;
    display: block;
    height: 112rpx;
    width: 112rpx;
}
.ern {
    height: 60rpx;
    margin: 26rpx 24rpx 0;
    width: 100rpx;
}
</style>
