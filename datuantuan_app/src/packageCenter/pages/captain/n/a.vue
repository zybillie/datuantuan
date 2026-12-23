<template>
    <view>
        <c useDefaultBg @close="close" closeType="inner">
            <v class="hld">
                <a :src="captainData.avatar"></a>
                <v class="j">{{ captainData.nickName || captainData.userName || '' }}</v>
                <v class="gn">
                    邀请你成为【
                    <text>{{ displaySitName || '' }}</text>
                    】自提点管理员
                </v>
                <v class="hle" v-if="info.needSignProtocol">
                    <b8 inModal @getPhoneNumber="xR" externalClass="ali" style="display: contents" v-if="info.needAuth && !phoneNumberAuthed">
                        <m :select="protocolSelected"></m>
                    </b8>
                    <v @tap.native="Db" class="ali" v-else>
                        <m :select="protocolSelected"></m>
                    </v>
                    <v class="cl3">
                        <b8 inModal @getPhoneNumber="xR" externalClass="hlf" style="display: contents" v-if="info.needAuth && !phoneNumberAuthed">我已阅读并同意</b8>
                        <text @tap="Db" class="hlf" v-else>我已阅读并同意</text>
                        <text @tap.stop.prevent="rB" class="cnt">{{ PROTOCOL_NAME[PROTOCOL_TYPE.ktt_helpsell] }}</text>
                    </v>
                    <v class="lq" v-if="showProtocolTip"></v>
                </v>
                <v @tap.native="confirm" class="lm">接受邀请</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import b8 from '../../../../e/bi/a';
import m from '../../../../e/b4/c/a';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
(0, t.p)({
    b: [t.a4],
    p: {
        captainData: [3, {}],
        info: [3, {}]
    },
    d: {
        protocolSelected: false,
        showProtocolTip: false,
        signSuccess: false,
        displaySitName: '',
        PROTOCOL_NAME: t.cv,
        PROTOCOL_TYPE: t.a6,
        phoneNumberAuthed: false
    },
    lifetimes: {
        attached() {
            var { siteName: t = '' } = this.info || {};
            this.s({
                displaySitName: t.length > 15 ? t.slice(0, 14) + '...' : t
            });
        }
    },
    m: {
        Db() {
            this.s({
                protocolSelected: !this.protocolSelected,
                showProtocolTip: false
            });
        },
        rB() {
            (0, t.a5)(t.a6.ktt_helpsell);
        },
        Dc: (0, t._)(function () {
            return (0, t.a8)(
                (0, t.a9)({
                    protocols: [t.a6.ktt_helpsell]
                })
            );
        }),
        xR: (0, t._)(function (e) {
            var that = this;
            that.K(e, t.ca.IMM);
            return (0, t.f)(that.F(e), function (t) {
                if (t) {
                    that.s({
                        phoneNumberAuthed: true
                    });
                    that.Db();
                }
            });
        }),
        confirm: (0, t._)(function () {
            var that = this;
            var { ticket: o, needSignProtocol: i } = that.info;
            var { signSuccess: c, protocolSelected: n } = that;
            var s = i && !c;
            if (!s || n) {
                that.$showLoading();
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            return (0, t.d)(
                                function () {
                                    if (s) {
                                        return (0, t.f)(that.Dc(), function () {
                                            that.s({
                                                signSuccess: true
                                            });
                                        });
                                    }
                                },
                                function () {
                                    return (0, t.f)(
                                        that.$baseRequest({
                                            url: '/api/ktt/user/invite/accpet/site/manager',
                                            method: 'GET',
                                            data: {
                                                ticket: o
                                            }
                                        }),
                                        function () {
                                            that.$hideLoading();
                                            that.$showToast({
                                                title: '接受成功'
                                            });
                                            that.close();
                                        }
                                    );
                                }
                            );
                        },
                        function () {
                            that.$hideLoading();
                        }
                    )
                );
            }
            that.s({
                showProtocolTip: true
            });
        }),
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.hld {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 48rpx 40rpx 40rpx;
}
.hld image {
    border-radius: 8rpx;
    height: 80rpx;
    width: 80rpx;
}
.hld .j {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 14rpx;
    max-width: 100%;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hld .gn,
.hld .j {
    line-height: 46rpx;
}
.hld .gn {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    margin-top: 22rpx;
}
.hld .hle {
    display: flex;
    margin-top: 32rpx;
    position: relative;
}
.hld .hle .ali {
    background-color: initial;
    border: none;
    flex-shrink: 0;
    padding: 2rpx 0;
}
.hld .hle .ali::after {
    border: none;
}
.hld .hle .cl3 {
    margin-left: 12rpx;
}
.hld .hle .cl3,
.hld .hle .cl3 .hlf {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
}
.hld .hle .cl3 .hlf {
    background-color: initial;
    border: none;
    display: inline;
    padding: 0;
}
.hld .hle .cl3 .hlf::after {
    border: none;
}
.hld .hle .cl3 .cnt {
    color: var(--theme-color-green, #07c160);
}
.hld .hle .lq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/54b5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 46rpx;
    left: 0;
    position: absolute;
    top: -4rpx;
    transform: translateY(-100%);
    width: 232rpx;
}
.hld .lm {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 40rpx;
    text-align: center;
    width: 100%;
}
</style>
