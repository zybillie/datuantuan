<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="protocol" v-if="false">
            <v @tap.native.stop.prevent="toggleProtocol" class="gg9">
                <m :select="protocolSelected"></m>
                <v class="gg_">
                    我已阅读并同意
                    <text @tap.stop.prevent="read" class="cnt">《短信服务协议》</text>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="formArea" v-if="false">
            <v class="dt3">
                <v class="bq3 ghc" v-if="true">
                    <v class="lj">预计发送：</v>
                    <v class="ghb">
                        <v>
                            <text class="gg-">{{ smsBalanceInfo.expectSmsCnt }}</text>
                            条
                        </v>
                    </v>
                </v>
                <v class="bq3 ghd">
                    <v class="lj">账户余额：</v>
                    <v class="ghb">
                        <v class="ghe">
                            <text class="gg-">{{ smsBalanceInfo.balanceSmsCnt }}</text>
                            条
                        </v>
                        <v @tap.native.stop.prevent="openBalanceExplainModal" class="d3_"></v>
                        <v @tap.native.stop.prevent="frowardSmsLog" class="ghf">短信明细</v>
                    </v>
                </v>
                <v class="bq3 ghg">
                    <v class="lj">购买条数：</v>
                    <v class="ghb">
                        <input
                            @blur="handleBuyNumBlur"
                            @input="Ul"
                            :class="'ghh ' + (buyNumErrTip ? 'ghi' : '')"
                            :placeholder="'至少购买' + smsBalanceInfo.rechargeSmsCnt + '条'"
                            placeholderStyle="color: #9c9c9c;font-weight: normal;"
                            type="number"
                            :value="buyNum"
                        />
                        <v class="ghj" v-if="buyNumErrTip">{{ buyNumErrTip }}</v>
                    </v>
                </v>
                <v class="bq3 ghk">
                    <v class="lj">共计费用：</v>
                    <v class="ghb">
                        <v class="ghl">
                            ¥
                            <text class="gg-">{{ totalCostYuan }}</text>
                        </v>
                        <v class="ep">（{{ smsBalanceInfo.fmtSmsUnitPrize }}元/条）</v>
                    </v>
                </v>
            </v>
            <v class="dg_">
                *短信购买成功后，只能用于短信消费，概不退还，请谨慎操作；发送失败的短信条数可在下次发送短信时使用；拥有“短信通知”权限的管理员可以使用团长短信账户发送短信
            </v>
        </block>
        <block v-if="isSmsRechargePage">
            <v class="cb8">
                <!-- parse <template is="formArea" :data="{showExceptCnt:true,smsBalanceInfo:smsBalanceInfo,buyNum:buyNum,buyNumErrTip:buyNumErrTip,totalCostYuan:totalCostYuan}"></template> -->
                <block name="formArea">
                    <v class="dt3">
                        <v class="bq3 ghc" v-if="true">
                            <v class="lj">预计发送：</v>
                            <v class="ghb">
                                <v>
                                    <text class="gg-">{{ smsBalanceInfo.expectSmsCnt }}</text>
                                    条
                                </v>
                            </v>
                        </v>
                        <v class="bq3 ghd">
                            <v class="lj">账户余额：</v>
                            <v class="ghb">
                                <v class="ghe">
                                    <text class="gg-">{{ smsBalanceInfo.balanceSmsCnt }}</text>
                                    条
                                </v>
                                <v @tap.native.stop.prevent="openBalanceExplainModal" class="d3_"></v>
                                <v @tap.native.stop.prevent="frowardSmsLog" class="ghf">短信明细</v>
                            </v>
                        </v>
                        <v class="bq3 ghg">
                            <v class="lj">购买条数：</v>
                            <v class="ghb">
                                <input
                                    @blur="handleBuyNumBlur"
                                    @input="Ul"
                                    :class="'ghh ' + (buyNumErrTip ? 'ghi' : '')"
                                    :placeholder="'至少购买' + smsBalanceInfo.rechargeSmsCnt + '条'"
                                    placeholderStyle="color: #9c9c9c;font-weight: normal;"
                                    type="number"
                                    :value="buyNum"
                                />
                                <v class="ghj" v-if="buyNumErrTip">{{ buyNumErrTip }}</v>
                            </v>
                        </v>
                        <v class="bq3 ghk">
                            <v class="lj">共计费用：</v>
                            <v class="ghb">
                                <v class="ghl">
                                    ¥
                                    <text class="gg-">{{ totalCostYuan }}</text>
                                </v>
                                <v class="ep">（{{ smsBalanceInfo.fmtSmsUnitPrize }}元/条）</v>
                            </v>
                        </v>
                    </v>
                    <v class="dg_">
                        *短信购买成功后，只能用于短信消费，概不退还，请谨慎操作；发送失败的短信条数可在下次发送短信时使用；拥有“短信通知”权限的管理员可以使用团长短信账户发送短信
                    </v>
                </block>
            </v>
            <v class="zu">
                <t></t>
            </v>
            <v class="fe">
                <!-- parse <template is="protocol" :data="{protocolSelected:protocolSelected}"></template> -->
                <block name="protocol">
                    <v @tap.native.stop.prevent="toggleProtocol" class="gg9">
                        <m :select="protocolSelected"></m>
                        <v class="gg_">
                            我已阅读并同意
                            <text @tap.stop.prevent="read" class="cnt">《短信服务协议》</text>
                        </v>
                    </v>
                </block>
                <v class="pg">
                    <v @tap.native="handleConfirm" :class="'ban ' + (buyNumErr || !protocolSelected ? 'b' : '')">
                        <e useNew :log="tracking && tracking.confirmBtn">确认并支付</e>
                    </v>
                </v>
                <t></t>
            </v>
        </block>
        <v class="ak3" v-else>
            <v class="cj">{{ isDirectRecharge ? '短信充值' : '短信确认' }}</v>
            <v class="gha" v-if="isDirectRecharge && !smsNoticeNeedFee && smsNoticeNeedFeeStartTimeStr">
                可提前充值短信余额，{{ smsNoticeNeedFeeStartTimeStr }}后短信渠道发送的订单通知将消耗此账户余额
            </v>
            <!-- parse <template is="formArea" :data="showExceptCnt:!isDirectRecharge,smsBalanceInfo:smsBalanceInfo,buyNum:buyNum,buyNumErrTip:buyNumErrTip,totalCostYuan:totalCostYuan"></template> -->
            <block name="formArea" v-if="false">
                <v class="dt3">
                    <v class="bq3 ghc" v-if="true">
                        <v class="lj">预计发送：</v>
                        <v class="ghb">
                            <v>
                                <text class="gg-">{{ smsBalanceInfo.expectSmsCnt }}</text>
                                条
                            </v>
                        </v>
                    </v>
                    <v class="bq3 ghd">
                        <v class="lj">账户余额：</v>
                        <v class="ghb">
                            <v class="ghe">
                                <text class="gg-">{{ smsBalanceInfo.balanceSmsCnt }}</text>
                                条
                            </v>
                            <v @tap.native.stop.prevent="openBalanceExplainModal" class="d3_"></v>
                            <v @tap.native.stop.prevent="frowardSmsLog" class="ghf">短信明细</v>
                        </v>
                    </v>
                    <v class="bq3 ghg">
                        <v class="lj">购买条数：</v>
                        <v class="ghb">
                            <input
                                @blur="handleBuyNumBlur"
                                @input="Ul"
                                :class="'ghh ' + (buyNumErrTip ? 'ghi' : '')"
                                :placeholder="'至少购买' + smsBalanceInfo.rechargeSmsCnt + '条'"
                                placeholderStyle="color: #9c9c9c;font-weight: normal;"
                                type="number"
                                :value="buyNum"
                            />
                            <v class="ghj" v-if="buyNumErrTip">{{ buyNumErrTip }}</v>
                        </v>
                    </v>
                    <v class="bq3 ghk">
                        <v class="lj">共计费用：</v>
                        <v class="ghb">
                            <v class="ghl">
                                ¥
                                <text class="gg-">{{ totalCostYuan }}</text>
                            </v>
                            <v class="ep">（{{ smsBalanceInfo.fmtSmsUnitPrize }}元/条）</v>
                        </v>
                    </v>
                </v>
                <v class="dg_">
                    *短信购买成功后，只能用于短信消费，概不退还，请谨慎操作；发送失败的短信条数可在下次发送短信时使用；拥有“短信通知”权限的管理员可以使用团长短信账户发送短信
                </v>
            </block>
            <!-- parse <template is="protocol" :data="{protocolSelected:protocolSelected}"></template> -->
            <block name="protocol" v-if="false">
                <v @tap.native.stop.prevent="toggleProtocol" class="gg9">
                    <m :select="protocolSelected"></m>
                    <v class="gg_">
                        我已阅读并同意
                        <text @tap.stop.prevent="read" class="cnt">《短信服务协议》</text>
                    </v>
                </v>
            </block>
            <v @tap.native="handleConfirm" :class="'ban ' + (buyNumErr || !protocolSelected ? 'b' : '')">确认并支付</v>
        </v>
    </view>
</template>

<script>
import m from '../../../e/b4/c/a';
import __wtu_imp_t from '../../../e/b4/a/a';
import __wtu_imp_e from '../../../e/b1/b';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    options: {
        virtualHost: true
    },
    p: {
        isSmsRechargePage: [2, false],
        smsBalanceInfo: [3, {}],
        isDirectRecharge: [2, false],
        smsNoticeNeedFee: [2, false],
        smsNoticeNeedFeeStartTimeStr: [0, ''],
        tracking: [3, {}]
    },
    d: {
        buyNum: '',
        buyNumErrTip: '',
        buyNumErr: false,
        totalCostYuan: '0',
        protocolSelected: false
    },
    lifetimes: {
        attached() {
            this.handleConfirm = (0, e.bV)(this.handleConfirm);
            if (this.isSmsRechargePage || !this.isDirectRecharge) {
                var t = this.smsBalanceInfo.rechargeSmsCnt;
                this.s({
                    buyNum: t
                });
                this.checkBuyNum(t);
            } else {
                this.checkBuyNum('');
            }
        }
    },
    m: {
        close() {
            this.t('close');
        },
        openBalanceExplainModal() {
            this.$showModal({
                content: '历史发送失败的短信条数会归还到账户余额',
                showCancel: false,
                confirmText: '我知道了',
                isInPage: true
            });
        },
        Ul(t) {
            var { value: a } = (0, e.g)(t);
            this.checkBuyNum(a);
        },
        handleBuyNumBlur(t) {
            var { value: a } = (0, e.g)(t);
            this.s({
                buyNum: a
            });
            this.checkBuyNum(a);
        },
        toggleProtocol() {
            this.s({
                protocolSelected: !this.protocolSelected
            });
        },
        read() {
            (0, e.eA)(e.a6.KTT_SMS_PROTOCOL);
        },
        checkBuyNum(t) {
            var { smsBalanceInfo: a } = this;
            var s = new e.bN();
            s.add('required', t, '请填写购买条数');
            s.add('onlyNumber', t, '请输入整数');
            var r = s.validate();
            var i = '';
            if (!r) {
                var c = new e.bN();
                c.add('moreThan', t, a.rechargeSmsCnt - 1, '至少购买' + a.rechargeSmsCnt + '条');
                c.add('lessThan', t, 10001, '单次最多购买1万条');
                i = c.validate();
            }
            this.s({
                buyNumErrTip: i || '',
                buyNumErr: !(!r && !i),
                totalCostYuan: r ? '0' : (Math.round((a.smsUnitPriceCenti * t) / 10) / 100).toFixed(2)
            });
        },
        handleConfirm() {
            var { protocolSelected: e, buyNumErr: t, buyNum: a } = this;
            if (this.tracking.confirmBtn) {
                this.$click({
                    page_el_sn: this.tracking.confirmBtn
                });
            }
            if (!t && e) {
                this.t('confirm', {
                    buyNum: a
                });
            }
        },
        frowardSmsLog() {
            (0, e.O)({
                url: e.L.smsRechargeLog
            });
        }
    }
});
</script>
<style>
.dg_ {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 24rpx;
    line-height: 36rpx;
    padding: 24rpx;
}
.gg9 {
    align-items: center;
    display: flex;
}
.gg9 .gg_ {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-left: 12rpx;
}
.gg9 .gg_ .cnt {
    color: #07c160;
}
.gg- {
    font-family: ktt-number;
    font-weight: 400;
}
.ak3 {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.ak3 .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.ak3 .gha {
    background-color: #fff9e4;
    border-radius: 8rpx;
    color: #58595b;
    font-size: 24rpx;
    line-height: 34rpx;
    margin-top: 40rpx;
    padding: 18rpx 24rpx;
}
.ak3 .dt3 .bq3 {
    align-items: center;
    display: flex;
}
.ak3 .dt3 .bq3:not(:first-child) {
    margin-top: 24rpx;
}
.ak3 .dt3 .bq3 .lj {
    color: #58595b;
    flex-shrink: 0;
    font-size: 28rpx;
    line-height: 1;
    white-space: nowrap;
    width: 136rpx;
}
.ak3 .dt3 .bq3 .ghb {
    flex-grow: 1;
}
.ak3 .dt3 .bq3.ghc .ghb {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.ak3 .dt3 .bq3.ghd .ghb {
    align-items: center;
    display: flex;
}
.ak3 .dt3 .bq3.ghd .ghb .ghe {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.ak3 .dt3 .bq3.ghd .ghb .d3_ {
    height: 28rpx;
    margin-left: 8rpx;
    position: relative;
    width: 36rpx;
}
.ak3 .dt3 .bq3.ghd .ghb .d3_:after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ade8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    left: 0;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 36rpx;
}
.ak3 .dt3 .bq3.ghd .ghb .ghf {
    color: var(--theme-color-green, #07c160);
    flex-shrink: 0;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.ak3 .dt3 .bq3.ghg {
    align-items: flex-start;
}
.ak3 .dt3 .bq3.ghg .lj {
    line-height: 64rpx;
}
.ak3 .dt3 .bq3.ghg .ghb .ghh {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #151516;
    display: block;
    font-size: 28rpx;
    font-weight: 700;
    height: 64rpx;
    padding: 0 24rpx;
}
.ak3 .dt3 .bq3.ghg .ghb .ghh.ghi {
    border: 1px solid #fa5151;
}
.ak3 .dt3 .bq3.ghg .ghb .ghj {
    color: #fa5151;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.ak3 .dt3 .bq3.ghk .ghb {
    align-items: center;
    display: flex;
}
.ak3 .dt3 .bq3.ghk .ghb .ghl {
    color: #ff6722;
    font-size: 28rpx;
    line-height: 1;
}
.ak3 .dt3 .bq3.ghk .ghb .ep {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.ak3 .dt3 {
    margin-top: 40rpx;
}
.ak3 .dg_ {
    margin-top: 32rpx;
}
.ak3 .gg9 {
    margin-top: 48rpx;
}
.ak3 .ban {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 32rpx;
    text-align: center;
}
.ak3 .ban.b {
    opacity: 0.3;
}
.cb8 {
    padding: 32rpx 32rpx 0;
}
.cb8 .dt3 .bq3 {
    align-items: center;
    display: flex;
}
.cb8 .dt3 .bq3:not(:first-child) {
    margin-top: 24rpx;
}
.cb8 .dt3 .bq3 .lj {
    color: #58595b;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 1;
    white-space: nowrap;
    width: 136rpx;
}
.cb8 .dt3 .bq3 .ghb {
    flex-grow: 1;
}
.cb8 .dt3 .bq3.ghc .ghb {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.cb8 .dt3 .bq3.ghd .ghb {
    align-items: center;
    display: flex;
}
.cb8 .dt3 .bq3.ghd .ghb .ghe {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.cb8 .dt3 .bq3.ghd .ghb .d3_ {
    height: 30rpx;
    margin-left: 8rpx;
    position: relative;
    width: 36rpx;
}
.cb8 .dt3 .bq3.ghd .ghb .d3_:after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ade8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    left: 0;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 36rpx;
}
.cb8 .dt3 .bq3.ghd .ghb .ghf {
    color: var(--theme-color-green, #07c160);
    flex-shrink: 0;
    font-size: 30rpx;
    margin-left: 16rpx;
}
.cb8 .dt3 .bq3.ghg {
    align-items: flex-start;
}
.cb8 .dt3 .bq3.ghg .lj {
    line-height: 64rpx;
}
.cb8 .dt3 .bq3.ghg .ghb .ghh {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #151516;
    display: block;
    font-size: 30rpx;
    font-weight: 700;
    height: 64rpx;
    padding: 0 24rpx;
}
.cb8 .dt3 .bq3.ghg .ghb .ghh.ghi {
    border: 1px solid #fa5151;
}
.cb8 .dt3 .bq3.ghg .ghb .ghj {
    color: #fa5151;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.cb8 .dt3 .bq3.ghk .ghb {
    align-items: center;
    display: flex;
}
.cb8 .dt3 .bq3.ghk .ghb .ghl {
    color: #ff6722;
    font-size: 30rpx;
    line-height: 1;
}
.cb8 .dt3 .bq3.ghk .ghb .ep {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
}
.cb8 .dt3 .bq3:not(:first-child) {
    margin-top: 40rpx;
}
.cb8 .dt3 .bq3 .lj {
    width: 152rpx;
}
.cb8 .dg_,
.cb8 .dt3 .bq3.ghg .ghb .ghj {
    font-size: 28rpx;
}
.cb8 .dg_ {
    line-height: 48rpx;
    margin-top: 48rpx;
}
.zu {
    padding-top: 198rpx;
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 20;
}
.fe .gg9 {
    padding: 24rpx;
}
.fe .pg {
    padding: 0 24rpx;
}
.fe .pg .ban {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.fe .pg .ban.b {
    opacity: 0.3;
}
@import '@/packageToB/a/w/a.css';
</style>
