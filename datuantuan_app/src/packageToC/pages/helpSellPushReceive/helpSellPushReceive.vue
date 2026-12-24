<template>
    <view>
        <r style="display: contents">
            <el usePlace title="邀请团员收货"></el>
            <v class="g2l">
                <g externalClass="h" mode="aspectFill" :src="curUserInfo.avatar"></g>
                <v class="j">{{ curUserInfo.nickName }}</v>
            </v>
            <v class="dc2">
                <v>团员仅可看到在您的团购买的订单，下图为示例</v>
                <v>已收到货的订单可提醒团员点击确认收货</v>
            </v>
            <v class="fw8"></v>
            <v class="zu">
                <t></t>
            </v>
            <v class="fe">
                <button @tap="handleShareBtnClick" class="b-" :openType="pushTicket ? 'share' : ''">
                    <e useNew :log="tracking.shareBtn" observerClass="a1u">
                        <v class="fd"></v>
                        分享给团员
                    </e>
                </button>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../c');
var s = {
    shareBtn: 8730445
};
(0, t.f_)({
    pageProperties: i.H,
    initProperties: {
        supplyUserNo: ''
    },
    data: {
        tracking: s,
        curUserInfo: {},
        pushTicket: ''
    },
    methods: {
        onSign() {
            var { supply_user_no: e = '' } = this.$query;
            this.supplyUserNo = e;
            (0, t.g2)();
            this.Zf = (0, t.bM)(this.Zf);
            this.Ze();
            this.Zf();
        },
        Ze: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.h(), function (t) {
                that.s({
                    curUserInfo: t
                });
            });
        }),
        Zf: (0, t._)(function () {
            var i;
            var that = this;
            that.$showLoading();
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, t.cS),
                            {},
                            {
                                data: {
                                    originShareUserNo: that.supplyUserNo
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    that.$hideLoading();
                    if (null === (i = null == e ? void 0 : e.result) || void 0 === i ? void 0 : i.ticket) {
                        that.s({
                            pushTicket: e.result.ticket
                        });
                    }
                }
            );
        }),
        handleShareBtnClick() {
            this.$click({
                page_el_sn: s.shareBtn
            });
            this.pushTicket || this.Zf();
        },
        onShareAppMessage() {
            return this.$share({
                defaultShareInfo: {
                    title: '收到货品，检查无误记得确认收货哦～',
                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/fe01.png.slim.png',
                    path: t.L.myToReceiveOrderList,
                    params: {
                        push_ticket: this.pushTicket
                    }
                }
            });
        }
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.g2l {
    align-items: center;
    display: flex;
    justify-content: center;
    margin: 64rpx 40rpx 0;
    overflow: hidden;
}
.g2l .h {
    border-radius: 8rpx;
    display: block;
    flex-shrink: 0;
    height: 46rpx;
    width: 46rpx;
}
.g2l .j {
    color: #151516;
    font-size: 30rpx;
    line-height: 46rpx;
    margin-left: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dc2 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 42rpx;
    margin-top: 24rpx;
    text-align: center;
}
.fw8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aef5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 600rpx;
    margin: 36rpx auto 0;
    width: 670rpx;
}
.zu {
    padding-top: 138rpx;
}
.fe,
.zu {
    width: 100%;
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
}
.fe .b- {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    padding: 0;
}
.fe .b-,
.fe .b-:after {
    border: none;
}
.fe .b- .a1u {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.fe .b- .fd {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e56b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 50rpx;
    margin-right: 10rpx;
    width: 50rpx;
}
</style>
