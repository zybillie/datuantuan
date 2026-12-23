<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="TITLE[settingType]"></el>
            <block v-if="settingType === SETTING_TYPE.AWARDS">
                <u_></u_>
                <v class="gwz">
                    <v class="gw0">
                        <v class="b11">晒单奖励</v>
                        <v class="h1">奖励由您决定是否发放，请放心设置</v>
                    </v>
                    <v class="gw1">
                        <v
                            @tap.native="handleSwitchShareOrderPrizeConfig($event, { type: SHARE_ORDER_PRIZE_TYPE.NO_PRIZE })"
                            class="gw2 b9j"
                            :data-type="SHARE_ORDER_PRIZE_TYPE.NO_PRIZE"
                        >
                            <v class="gw3">
                                <v class="gw5">
                                    <v :class="'gw6 ' + (shareOrderPrizeType === SHARE_ORDER_PRIZE_TYPE.NO_PRIZE ? 'lz' : '')"></v>
                                    <v class="gw7">暂不设置奖励</v>
                                </v>
                            </v>
                        </v>
                        <v class="gw2">
                            <v
                                @tap.native="handleSwitchShareOrderPrizeConfig($event, { type: SHARE_ORDER_PRIZE_TYPE.HAS_PRIZE })"
                                class="gw3 gw4"
                                :data-type="SHARE_ORDER_PRIZE_TYPE.HAS_PRIZE"
                            >
                                <v class="gw5">
                                    <v :class="'gw6 ' + (shareOrderPrizeType === SHARE_ORDER_PRIZE_TYPE.HAS_PRIZE ? 'lz' : '')"></v>
                                    <v class="gw7">奖励无门槛优惠券</v>
                                </v>
                                <v class="gw8">
                                    <input
                                        @confirm="handleSubmitConfigs"
                                        @input="handleInputShareOrderPrize"
                                        class="gw9"
                                        placeholder="请输入"
                                        placeholderClass="xb"
                                        type="digit"
                                        :value="shareOrderPrizeYuan"
                                    />
                                    <v class="gw_">元</v>
                                </v>
                            </v>
                            <v @tap.native="toggleValidTimeSettingPanel" class="gw-">
                                <v class="gxa">奖励有效期</v>
                                <v class="ddo">
                                    {{ VALID_TIME_TYPE_DESC[validTimeType] }}
                                    <v class="c9o"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </block>
            <v class="gwt" v-if="settingType === SETTING_TYPE.LIMIT">
                <v class="gwu">
                    <v class="gwv">评价文字</v>
                    <v class="gww">
                        <picker @change="handleChangeCommentsLimit" :range="COMMENTS_LIMIT_OPTIONS" rangeKey="text" :value="commentsLimitIndex">
                            <v class="gwx">{{ COMMENTS_LIMIT_OPTIONS[commentsLimitIndex].text }}</v>
                        </picker>
                        <v class="gwy"></v>
                    </v>
                </v>
                <v class="gwu">
                    <v class="gwv">评价图片</v>
                    <v class="gww">
                        <picker @change="handleChangePicLimit" :range="PIC_LIMIT_OPTIONS" rangeKey="text" :value="picLimitIndex">
                            <v class="gwx">{{ PIC_LIMIT_OPTIONS[picLimitIndex].text }}</v>
                        </picker>
                        <v class="gwy"></v>
                    </v>
                </v>
            </v>
            <t :deltaHeight="164"></t>
            <v class="cy5">
                <v @tap.native="handleSubmitConfigs" class="lm">保存设置</v>
                <t></t>
            </v>
            <va :activeType="validTimeType" @change="handleValidTimeTypeChange" @close="toggleValidTimeSettingPanel" :show="showValidTimeSettingPanel"></va>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var i = require('../../../@babel/runtime/a');
var t = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
var n = require('../../$/id');
var d = [
    {
        picUrl: (0, t.u)('wx/fe5a'),
        text: '邀请团员晒单'
    },
    {
        picUrl: (0, t.u)('wx/0a7a'),
        text: '团员分享晒单到群'
    },
    {
        picUrl: (0, t.u)('wx/484d'),
        text: '群成员跟团购买'
    }
];
(0, a.p)({
    pageProperties: r.e4,
    data: {
        TITLE: i(i({}, r.dW.AWARDS, '晒单奖励设置'), r.dW.LIMIT, '晒单要求设置'),
        SETTING_TYPE: {
            AWARDS: r.dW.AWARDS,
            LIMIT: r.dW.LIMIT
        },
        SHARE_ORDER_DESC: d,
        COMMENTS_LIMIT_OPTIONS: r.e5,
        PIC_LIMIT_OPTIONS: r.e6,
        SHARE_ORDER_PRIZE_TYPE: n.S,
        settingType: r.dW.AWARDS,
        commentsLimitIndex: 1,
        picLimitIndex: 2,
        shareOrderPrizeType: n.S.NO_PRIZE,
        shareOrderPrizeYuan: '',
        showValidTimeSettingPanel: false,
        validTimeType: r.e7.NO_LIMIT,
        VALID_TIME_TYPE_DESC: r.e8
    },
    onLoad() {
        this.initQuery();
        this.initData();
    },
    initQuery() {
        var { type: e, is_modify_share_order_settings: i } = this.$query;
        this.isModifyShareOrderSettings = '1' === i;
        this.setData({
            settingType: e || r.dW.AWARDS
        });
    },
    initData() {
        this.loadOrderCommentsConfig();
    },
    loadOrderCommentsConfig: (0, t._)(function () {
        var that = this;
        return (0, t.f)((0, r.dZ)().catch(t.e), function (i) {
            if (i && i.success) {
                var { wordNumBottomLimit: t = 0, picNumBottomLimit: a = 0, awardInfo: r = {} } = i.result || {};
                that.refillOrderCommentsConfig({
                    wordNumBottomLimit: t,
                    picNumBottomLimit: a,
                    awardInfo: r
                });
            }
        });
    }),
    refillOrderCommentsConfig(e) {
        var { wordNumBottomLimit: i, picNumBottomLimit: a, awardInfo: d } = e;
        var s = {};
        s.commentsLimitIndex = (0, r.dX)(i).index || 0;
        s.picLimitIndex = (0, r.dY)(a).index || 0;
        var { awardType: o, redPacketAmount: m, limitTime: u } = d || {};
        var h = r.e7.NO_LIMIT;
        if (u && 30 === Math.floor(u / 24 / 60 / 60 / 1000)) {
            h = r.e7.IN_30_DAYS;
        }
        if (u && 14 === Math.floor(u / 24 / 60 / 60 / 1000)) {
            h = r.e7.IN_14_DAYS;
        }
        if (u && 7 === Math.floor(u / 24 / 60 / 60 / 1000)) {
            h = r.e7.IN_7_DAYS;
        }
        s.shareOrderPrizeType = o;
        s.shareOrderPrizeYuan = o === n.S.HAS_PRIZE ? t.N.price(m, 100) : '';
        s.validTimeType = h;
        this.setData(s);
    },
    handleChangeCommentsLimit(e) {
        var { value: i = '0' } = (0, t.g)(e);
        this.$click({
            page_el_sn: 4863495
        });
        this.setData({
            commentsLimitIndex: parseInt(i, 10)
        });
    },
    handleChangePicLimit(e) {
        var { value: i = '0' } = (0, t.g)(e);
        this.$click({
            page_el_sn: 4863496
        });
        this.setData({
            picLimitIndex: parseInt(i, 10)
        });
    },
    handleSwitchShareOrderPrizeConfig(i) {
        var { type: a = n.S.NO_PRIZE } = (0, t.g)(i);
        if (this.shareOrderPrizeType !== a) {
            var r;
            this.$click({
                page_el_sn: ((r = a), r === n.S.NO_PRIZE ? 4863498 : r === n.S.HAS_PRIZE ? 4863499 : void 0)
            });
            var d = {};
            if (a === n.S.NO_PRIZE) {
                d.shareOrderPrizeYuan = '';
            }
            this.setData(
                e(
                    e({}, d),
                    {},
                    {
                        shareOrderPrizeType: a
                    }
                )
            );
        }
    },
    handleInputShareOrderPrize(e) {
        var { value: i = '' } = (0, t.g)(e);
        this.setData({
            shareOrderPrizeYuan: i
        });
        var a = Math.round(100 * (parseFloat(this.shareOrderPrizeYuan) || 0));
        this.validRedPacketAmount(a);
    },
    handleSubmitConfigs: (0, t._)(function () {
        var e = false;
        var that = this;
        that.$click({
            page_el_sn: 4863501
        });
        var a;
        var { settingType: d, shareOrderPrizeType: s, shareOrderPrizeYuan: o, commentsLimitIndex: m, picLimitIndex: u, validTimeType: h } = that;
        return (0, t.d)(
            function () {
                if (d === r.dW.AWARDS) {
                    var l = {
                        awardType: s || n.S.NO_PRIZE
                    };
                    if (s === n.S.HAS_PRIZE) {
                        var c = Math.round(100 * (parseFloat(o) || 0));
                        if (!c) {
                            that.$showToast({
                                title: '请输入团长红包奖励'
                            });
                            return void (e = true);
                        }
                        if (!that.validRedPacketAmount(c)) {
                            return void (e = true);
                        }
                        var I = null;
                        if (h === r.e7.IN_30_DAYS) {
                            I = 2592000000;
                        }
                        if (h === r.e7.IN_14_DAYS) {
                            I = 1209600000;
                        }
                        if (h === r.e7.IN_7_DAYS) {
                            I = 604800000;
                        }
                        Object.assign(l, {
                            redPacketAmount: c,
                            limitTime: I
                        });
                    }
                    return (0, t.f)(
                        (0, r.e9)({
                            data: {
                                awardInfo: l
                            }
                        }).catch(t.e),
                        function (e) {
                            a = e;
                        }
                    );
                }
                return (0, t.D)(function () {
                    if (d === r.dW.LIMIT) {
                        return (0, t.f)(
                            (0, r.ea)({
                                data: {
                                    wordNumBottomLimit: r.e5[m || 0].value || 0,
                                    picNumBottomLimit: r.e6[u || 0].value || 0
                                }
                            }).catch(t.e),
                            function (e) {
                                a = e;
                            }
                        );
                    }
                });
            },
            function (r) {
                return e
                    ? r
                    : a && a.success
                    ? (that.$showToast({
                          title: '设置成功'
                      }),
                      (0, t.f)((0, t.cP)(1000), function () {
                          that.isModifyShareOrderSettings
                              ? (0, t.dy)()
                              : (0, t.dz)({
                                    url: t.L.shareOrderManage
                                });
                      }))
                    : void 0;
            }
        );
    }),
    validRedPacketAmount: (e) =>
        !(
            e > 1000 &&
            ((0, t.h)({
                title: '单个红包金额最多不超过' + t.N.price(1000, 100) + '元'
            }),
            1)
        ),
    toggleValidTimeSettingPanel() {
        this.setData({
            showValidTimeSettingPanel: !this.showValidTimeSettingPanel
        });
    },
    handleValidTimeTypeChange(e) {
        var { type: i } = (0, t.g)(e);
        if (i !== this.validTimeType) {
            this.setData({
                validTimeType: i
            });
        }
    }
});
</script>
<style>
.gwt {
    background-color: #fff;
}
.gwt .gwu {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.gwt .gwu:first-child {
    border: none;
}
.gwt .gwv {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.gwt .gww {
    align-items: center;
    display: flex;
}
.gwt .gwx {
    color: #58595b;
    font-size: 30rpx;
    line-height: 30rpx;
    position: relative;
}
.gwt .gwx::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    left: auto;
    padding: 20rpx 0 20rpx 400rpx;
    position: absolute;
    right: 0;
    top: 50%;
    transform: translate(-50%, -50%);
    transform: translate(0, -50%);
    width: 100%;
}
.gwt .gwy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9049.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 12rpx;
    width: 16rpx;
}
.gwz {
    background-color: #fff;
    margin-top: 24rpx;
}
.gwz .gw0 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1.1;
    padding: 32rpx;
}
.gwz .gw0 .h1 {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
    margin-top: 14rpx;
}
.gwz .gw1 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gwz .gw2 {
    min-height: 99rpx;
    position: relative;
}
.gwz .gw2:not(:first-child):after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.gwz .gw2.b9j,
.gwz .gw3 {
    align-items: center;
    display: flex;
}
.gwz .gw3 {
    justify-content: space-between;
    padding: 15rpx 32rpx;
    width: 100%;
}
.gwz .gw3.gw4 {
    padding-top: 32rpx;
}
.gwz .gw5 {
    align-items: center;
    display: flex;
}
.gwz .gw6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5a6a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 12rpx;
    position: relative;
    width: 36rpx;
}
.gwz .gw6::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.gwz .gw6.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cdeb.png.slim.png');
}
.gwz .gw7 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.gwz .gw8 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 66rpx;
    padding: 18rpx 16rpx;
    width: 264rpx;
}
.gwz .gw9 {
    color: #ff6722;
    flex: auto;
    font-size: 30rpx;
    line-height: 30rpx;
}
.gwz .xb {
    color: #9c9c9c;
}
.gwz .gw_ {
    color: #58595b;
    flex: none;
    font-size: 30rpx;
    line-height: 30rpx;
    padding-left: 16rpx;
}
.gwz .gw- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 17rpx 27rpx 30rpx 78rpx;
}
.gwz .gw- .gxa {
    color: #151516;
}
.gwz .gw- .ddo,
.gwz .gw- .gxa {
    font-size: 26rpx;
    line-height: 30rpx;
}
.gwz .gw- .ddo {
    align-items: center;
    color: #58595b;
    display: flex;
}
.gwz .gw- .ddo .c9o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 5rpx;
    transform: rotate(90deg);
    width: 24rpx;
}
.cy5 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.cy5 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
