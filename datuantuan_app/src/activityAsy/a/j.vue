<template>
    <view>
        <c @close="closeDialog" :showClose="false" v-if="!showShareImage">
            <v class="bk">
                <v class="bo">
                    <v class="bp">{{ fillLogistics ? '恭喜抽中' + prizeLevelText + '等奖' : '领取成功' }}</v>
                </v>
                <v @tap.native="closeDialog" class="bq"></v>
                <block v-if="prizeInfo.prizeType === LW_PRIZE_TYPE.CUSTOM_PRIZE">
                    <v class="br">
                        <v class="bs">
                            获得
                            <text class="bt">{{ prizeInfo.customPrize.customPrizeName }}</text>
                        </v>
                    </v>
                    <v class="bv">
                        <v class="bw" v-if="prizeInfo.customPrize.redeemCode">兑换码：{{ prizeInfo.customPrize.redeemCode }}</v>
                        <v class="bl" v-if="prizeInfo.customPrize.prizePics[0]">
                            <a :src="prizeInfo.customPrize.prizePics[0]" vClass="bm"></a>
                        </v>
                        <v class="bx">
                            请保存图片后
                            <text class="by">{{ shelfLife }}</text>
                            天内联系团长兑换
                        </v>
                        <v class="bz">
                            团长微信号：{{ wxId }}
                            <v @tap.native="k2" class="b0">复制</v>
                        </v>
                        <v class="b1"></v>
                    </v>
                    <v class="b_">
                        <v @tap.native="k1" class="cb">保存中奖图片</v>
                    </v>
                </block>
                <block v-else-if="prizeInfo.prizeType === LW_PRIZE_TYPE.PHYSICAL_PRIZE">
                    <v class="br">
                        <v class="bs">
                            {{ fillLogistics ? '' : '已' }}获得
                            <text class="bt">{{ prizeInfo.goodsPrize.goodsPrizeName }}</text>
                        </v>
                    </v>
                    <v class="bn" v-if="prizeInfo.goodsPrize.prizePics[0]">
                        <a :src="prizeInfo.goodsPrize.prizePics[0]" vClass="bm"></a>
                    </v>
                    <v class="bv" v-if="!fillLogistics">
                        <v>{{ prizeInfo.goodsPrize.prizeStatus === PHYSICAL_PRIZE_STATUS.SUCCESS ? '可在跟团订单中查看奖品发放情况' : '请联系团长提供收货信息' }}</v>
                    </v>
                    <v class="b_ b9">
                        <v @tap.native.stop.prevent="k0" class="cb" v-if="fillLogistics && prizeInfo.goodsPrize.prizeStatus === PHYSICAL_PRIZE_STATUS.LOGISTICS">
                            {{ prizeInfo.goodsPrize.prizeStatus === PHYSICAL_PRIZE_STATUS.LOGISTICS ? '填写物流信息' : '立即领取' }}
                        </v>
                        <block v-else>
                            <button plain @tap="share" class="b-" data-type="luckyWheel" openType="share" type="primary" v-if="!selfMock">炫耀一下</button>
                            <v @tap.native="rotate" class="ca">再抽一次</v>
                        </block>
                    </v>
                </block>
                <block v-else>
                    <v class="br">
                        <v class="bs">
                            获得
                            <text class="bt">{{ amountText }}元</text>
                            {{ prizeInfo.prizeType === LW_PRIZE_TYPE.CASH_COUPON ? couponText : '满减优惠券' }}
                        </v>
                    </v>
                    <v class="o">
                        <v class="b2">
                            <v class="b3">
                                <v>¥</v>
                                <v class="b4">{{ amountText }}</v>
                            </v>
                            <v class="b5">{{ couponText }}</v>
                        </v>
                        <v class="detail-panel">
                            <v class="b8">{{ timeText }}后过期</v>
                            <v class="b7">可在该团长的团购中使用</v>
                        </v>
                    </v>
                    <v class="b_">
                        <button plain @tap="share" class="b-" data-type="luckyWheel" openType="share" type="primary" v-if="!selfMock">炫耀一下</button>
                        <v @tap.native="rotate" class="ca">再抽一次</v>
                    </v>
                </block>
            </v>
        </c>
        <h @closeShareImage="closeShareImage" @save="saveImage" :shareImage="shareImage" :show="showShareImage"></h>
        <i overDialog @cancel="k3" @confirm="k4" cancelText="再想想" confirmText="确认" v-if="showDetainmentModal">
            <v class="cc">
                <v class="cd">物流信息未提交，确认离开？</v>
                <v class="ce">请在团购结束前填写物流信息，否则奖品失效；离开后可在【转盘-我的奖品】中填写物流信息</v>
            </v>
        </i>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import h from '../../e/dt/a';
import __wtu_imp_i from '../../e/cl/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
var t = require('../$/g4');
var i = require('../$/g3');
var a = require('../$/g5');
(0, e.p)({
    p: {
        prizeInfo: [
            3,
            {},
            function (e) {
                if (e && e.prizeLevel) {
                    this.kZ(e);
                }
            }
        ],
        selfMock: [2, false]
    },
    lifetimes: {
        attached() {
            var e = 4123627;
            if (this.prizeInfo.prizeType === t.L.CUSTOM_PRIZE) {
                e = 4123608;
            } else {
                if (this.prizeInfo.prizeType === t.L.PHYSICAL_PRIZE) {
                    e = 4633531;
                }
            }
            this.$impr({
                page_el_sn: e,
                extParams: {
                    wheelId: this.wheelId
                }
            });
        },
        detached() {
            e.J.cancel(209);
        }
    },
    d: {
        LW_PRIZE_TYPE: t.L,
        PHYSICAL_PRIZE_STATUS: a.P,
        prizeLevelText: '',
        couponText: '无门槛优惠券',
        amountText: 0,
        wxId: '',
        wheelId: '',
        shelfLife: 0,
        showShareImage: false,
        shareImage: '',
        fillLogistics: true,
        showDetainmentModal: false
    },
    m: {
        kZ(a) {
            var r = e.N.price(a.couponPrize && a.couponPrize.minAmount, 100);
            var s = (((a.customPrize && a.customPrize.redeemDeadline) || 0) - new Date().getTime()) / 86400000;
            this.s({
                prizeLevelText: i.L[a.prizeLevel],
                couponText: a.prizeType === t.L.CASH_COUPON ? '无门槛券' : '满' + r + '可用',
                amountText: e.N.price(a.couponPrize && a.couponPrize.discountAmount, 100),
                timeText: e.N.formatTime(Math.floor(a.couponPrize && a.couponPrize.endTime / 1000), 'YYYY/MM/dd hh:mm'),
                wxId: (a.customPrize && a.customPrize.redeemWxId) || '暂无',
                shelfLife: Math.ceil(s > 0 ? s : 0),
                shareImage: ''
            });
        },
        k0(t) {
            if (this.k5()) {
                var { prizeInfo: i } = this;
                if (i.goodsPrize.prizeStatus === a.P.LOGISTICS) {
                    e.J.cancel(209);
                    e.J.listen(209, () => {
                        i.goodsPrize.prizeStatus = a.P.SUCCESS;
                        this.s({
                            fillLogistics: false,
                            prizeInfo: i
                        });
                        this.$impr({
                            page_el_sn: 4633682,
                            extParams: {
                                wheelId: this.wheelId
                            }
                        });
                    });
                    (0, e.O)({
                        url: e.L.logisticsInfo,
                        params: {
                            lw_record_sn: i.recordSn,
                            collection_activity_no: i.shadowActivityNo
                        }
                    });
                }
            }
        },
        k1: (0, e._)(function () {
            var that = this;
            if (that.k5()) {
                var { prizeInfo: i, shareImage: a } = that;
                if (!a) {
                    that.$click({
                        page_el_sn: 4123608,
                        extParams: {
                            wheelId: that.wheelId
                        }
                    });
                    that.$showLoading({
                        title: '图片生成中...'
                    });
                    return (0, e.G)(
                        (0, e.o)(
                            function () {
                                return (0, e.f)(
                                    that.$generalSharePoster({
                                        data: {
                                            shareScene: 29,
                                            shareType: 1,
                                            sceneBizSn: i.recordSn
                                        }
                                    }),
                                    function (e) {
                                        var { result: i } = e;
                                        that.$hideLoading();
                                        that.s({
                                            showShareImage: true,
                                            shareImage: {
                                                url: i.imageUrl,
                                                width: 630,
                                                height: 1054
                                            }
                                        });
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
                    showShareImage: true
                });
            }
        }),
        saveImage: (0, e._)(function () {
            var that = this;
            var { shareImage: i } = that;
            (0, e.Q)(i.url)
                .then(() => {
                    that.s({
                        generateFail: false,
                        showShareImage: false
                    });
                })
                .catch(e.e);
            return (0, e.f)();
        }),
        closeShareImage() {
            this.s({
                showShareImage: false
            });
        },
        k2() {
            (0, e.P)({
                data: this.wxId
            });
        },
        rotate() {
            this.t('success');
        },
        share() {
            var { prizeInfo: e } = this;
            var i = e.prizeType === t.L.PHYSICAL_PRIZE ? 4633682 : 4123627;
            this.$click({
                page_el_sn: i,
                extParams: {
                    wheelId: this.wheelId,
                    button: 1
                }
            });
        },
        closeDialog() {
            (0, e.k)(this.prizeInfo, 'goodsPrize.prizeStatus') === a.P.LOGISTICS
                ? this.s({
                      showDetainmentModal: true
                  })
                : this.t('success');
        },
        k3() {
            this.s({
                showDetainmentModal: false
            });
        },
        k4() {
            this.t('success');
        },
        k5() {
            var t = this.selfMock;
            if (t) {
                (0, e.h)({
                    title: '团长体验抽奖效果时不可操作'
                });
            }
            return !t;
        }
    }
});
</script>
<style>
.bk {
    background: #fff;
    border-radius: 16rpx;
    padding: 42rpx 40rpx 50rpx;
    width: 590rpx;
}
.bk,
.bk .bl {
    position: relative;
}
.bk .bl {
    margin-top: 18rpx;
    overflow: hidden;
}
.bk .bl::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.bk .bl,
.bk .bl .bm {
    border-radius: 8rpx;
    height: 160rpx;
    width: 160rpx;
}
.bk .bl .bm {
    display: block;
}
.bk .bn {
    margin-left: 176rpx;
    margin-top: 18rpx;
    overflow: hidden;
    position: relative;
}
.bk .bn::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.bk .bn,
.bk .bn .bm {
    border-radius: 8rpx;
    height: 160rpx;
    width: 160rpx;
}
.bk .bn .bm {
    display: block;
}
.bk .bo {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/06d8.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 240rpx;
    margin-left: 16rpx;
    position: absolute;
    top: -170rpx;
    width: 480rpx;
}
.bk .bo .bp {
    color: #fffaf5;
    font-size: 36rpx;
    font-weight: 600;
    line-height: 36rpx;
    margin-top: 146rpx;
    text-align: center;
    text-shadow: 0rpx 2rpx 10rpx rgba(238, 69, 1, 0.9);
}
.bk .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dee.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.bk .br {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 50rpx;
}
.bk .br .bs {
    color: #151516;
    font-size: 40rpx;
    font-weight: 500;
    line-height: 40rpx;
    margin-bottom: 6rpx;
    text-align: center;
}
.bk .br .bs .bt {
    color: #ff6722;
}
.bk .bv {
    color: #58595b;
    flex-direction: column;
    font-size: 28rpx;
    margin: 16rpx 0rpx 36rpx;
    position: relative;
    width: 100%;
}
.bk .bv,
.bk .bv .bw {
    align-items: center;
    display: flex;
    font-weight: 400;
    justify-content: center;
}
.bk .bv .bw {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #151516;
    font-size: 30rpx;
    height: 54rpx;
    padding: 12rpx 16rpx;
}
.bk .bv .bx {
    margin-top: 44rpx;
}
.bk .bv .bx .by {
    color: #ff6722;
    margin: 0 4rpx;
}
.bk .bv .bz {
    margin-top: 16rpx;
}
.bk .bv .bz,
.bk .bv .bz .b0 {
    align-items: center;
    display: flex;
}
.bk .bv .bz .b0 {
    border: 2rpx solid hsla(0, 0%, 61%, 0.5);
    border-radius: 4rpx;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    line-height: 24rpx;
    margin-left: 8rpx;
    width: 64rpx;
}
.bk .bv .b1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/41ca.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 132rpx;
    margin-top: 50rpx;
    width: 480rpx;
}
.bk .o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7145.png.slim.png');
    background-size: 100% 100%;
    color: #151516;
    font-size: 34rpx;
    height: 164rpx;
    line-height: 48rpx;
    margin: 30rpx 0rpx 36rpx;
    position: relative;
    width: 100%;
    width: 510rpx;
}
.bk .o,
.bk .o .b2 {
    align-items: center;
    display: flex;
}
.bk .o .b2 {
    flex-direction: column;
    justify-content: center;
    width: 192rpx;
}
.bk .o .b2 .b3 {
    align-items: baseline;
    color: rgba(0, 0, 0, 0.65);
    display: flex;
    font-size: 32rpx;
    font-weight: 500;
    justify-content: center;
    margin-top: 10rpx;
}
.bk .o .b2 .b3 .b4 {
    font-size: 64rpx;
    margin-left: 4rpx;
}
.bk .o .b2 .b5 {
    color: #5a554a;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
}
.bk .o .detail-panel {
    padding-left: 18rpx;
    width: 318rpx;
}
.bk .o .detail-panel .b7 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.bk .o .detail-panel .b8 {
    color: #58595b;
    font-size: 24rpx;
    font-weight: 500;
    line-height: 24rpx;
}
.bk .b9 {
    margin-top: 48rpx;
}
.bk .b_ {
    display: flex;
    justify-content: space-between;
}
.bk .b_ .b- {
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    margin-right: 30rpx;
}
.bk .b_ .b-,
.bk .b_ .ca {
    align-items: center;
    display: flex;
    flex-grow: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.bk .b_ .ca,
.bk .b_ .cb {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
}
.bk .b_ .cb {
    align-items: center;
    display: flex;
    flex-grow: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.cc {
    margin: -12rpx 32rpx -20rpx;
}
.cc .cd {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
}
.cc .ce {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 24rpx;
}
</style>
