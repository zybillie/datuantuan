<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="chatBtn" v-if="false">
            <g @tap.native.stop.prevent="n7" externalClass="e5" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/130b')" v-if="showChatBtn"></g>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="helpSellName" v-if="false">
            <v class="c2f" v-if="helpSellName">
                (
                <v class="e7_">{{ helpSellName }}</v>
                帮卖订单)
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="orderStatusAtRight" v-if="false">
            <v class="h-a">
                <c0 :status="item.aggregateStatus"></c0>
                <b4 pureText :content="item.supplyAndPurchaseStatus" externalClass="aoq"></b4>
            </v>
        </block>
        <v @tap.native="n4" class="alr" v-if="item.displayType === DISPLAY_TYPE.localLifeServer">
            <v class="l_">
                <v class="left">
                    <bv :avatarUrl="item.avatar || ''" externalClass="h" :userNo="item.userNo || ''"></bv>
                    <v class="g4">{{ displayNickName }}</v>
                    <!-- parse <template is="helpSellName" :data="{helpSellName:helpSellName}"></template> -->
                    <block name="helpSellName">
                        <v class="c2f" v-if="helpSellName">
                            (
                            <v class="e7_">{{ helpSellName }}</v>
                            帮卖订单)
                        </v>
                    </block>
                    <!-- parse <template is="chatBtn" :data="{showChatBtn:showChatBtn}"></template> -->
                    <block name="chatBtn">
                        <g @tap.native.stop.prevent="n7" externalClass="e5" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/130b')" v-if="showChatBtn"></g>
                    </block>
                </v>
                <!-- parse <template is="orderStatusAtRight" :data="{item:item}"></template> -->
                <block name="orderStatusAtRight">
                    <v class="h-a">
                        <c0 :status="item.aggregateStatus"></c0>
                        <b4 pureText :content="item.supplyAndPurchaseStatus" externalClass="aoq"></b4>
                    </v>
                </block>
            </v>
        </v>
        <v @tap.native="n4" class="gm" v-else>
            <v class="apx">
                <v class="left" v-if="item.displayType === DISPLAY_TYPE.wheel">
                    <v class="h-b">{{ item.payTimeStr }}</v>
                </v>
                <v class="left" v-else>
                    <v class="f4c">
                        跟团号：
                        <v class="gcw">{{ item.participateNo }}</v>
                    </v>
                    <!-- parse <template is="helpSellName" :data="{helpSellName:helpSellName}"></template> -->
                    <block name="helpSellName" v-if="false">
                        <v class="c2f" v-if="helpSellName">
                            (
                            <v class="e7_">{{ helpSellName }}</v>
                            帮卖订单)
                        </v>
                    </block>
                </v>
                <!-- parse <template is="orderStatusAtRight" :data="{item:item}"></template> -->
                <block name="orderStatusAtRight" v-if="false">
                    <v class="h-a">
                        <c0 :status="item.aggregateStatus"></c0>
                        <b4 pureText :content="item.supplyAndPurchaseStatus" externalClass="aoq"></b4>
                    </v>
                </block>
            </v>
            <v class="dy">
                <bv :avatarUrl="item.avatar || ''" externalClass="h" :userNo="item.userNo || ''"></bv>
                <v class="ahj">
                    <v class="g4">{{ displayNickName }}</v>
                    <v class="gcy" v-if="item.buyerRemark">({{ item.buyerRemark }})</v>
                </v>
                <g externalClass="ado" mode="aspectFit" :src="imgUtil.getCDNImgURL(item.vipTagImg)" v-if="item.vipTagImg"></g>
                <!-- parse <template is="chatBtn" :data="{showChatBtn:showChatBtn}"></template> -->
                <block name="chatBtn" v-if="false">
                    <g @tap.native.stop.prevent="n7" externalClass="e5" mode="aspectFit" :src="imgUtil.getCDNImgURL('wx/130b')" v-if="showChatBtn"></g>
                </block>
            </v>
            <v @tap.native.stop.prevent="n8" class="eh" v-if="showActivity">
                <v class="a8x">
                    <v class="no" v-if="item.subActivityType === SUB_ACTIVITY_TYPE.SIGN_UP">报名</v>
                    <v class="aly" v-else-if="item.subActivityType === SUB_ACTIVITY_TYPE.LOTTERY">抽奖</v>
                    <v class="aly" v-else-if="item.subActivityType === SUB_ACTIVITY_TYPE.TEST">测评</v>
                    <v class="ek">
                        <text v-if="item.displayType === DISPLAY_TYPE.mall">(店铺)</text>
                        {{ displayActivityTitle }}
                    </v>
                </v>
                <v class="h-c" v-if="item.displayType !== DISPLAY_TYPE.wheel">
                    查看
                    <g externalClass="h-d" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/7e8c.png"></g>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import b4 from '../../../../p/a';
import g from '../../../../bz/d';
import c0 from '../../../../c0/a';
import bv from '../../../../n/a';
import __wtu_imp_a from '../../../../bv/e';
var t = require('../../../../../c');
(0, t.p)({
    b: [t.dc],
    p: {
        item: [
            3,
            {},
            function () {
                if (this.hasAttached) {
                    this.update();
                }
            }
        ],
        showActivity: [2, false],
        ignoreEmoji: [2, false],
        index: [1, 0]
    },
    d: {
        SUB_ACTIVITY_TYPE: t.S,
        DISPLAY_TYPE: t.bG,
        helpSellName: '',
        showChatBtn: false,
        displayActivityTitle: '',
        displayNickName: ''
    },
    hasAttached: false,
    lifetimes: {
        attached() {
            this.hasAttached = true;
            this.update();
        }
    },
    m: {
        n4() {
            this.t('onTapWrap');
        },
        n7() {
            this.eK();
        },
        n8() {
            var { activityNo: i, ownerUserNo: a, displayType: e } = this.item;
            if (e !== t.bG.wheel) {
                (0, t.bK)(i, {
                    ownerUserNo: a,
                    displayType: e
                });
            }
        },
        update() {
            var { item: i } = this;
            if (null == i ? void 0 : i.parentOrderSn) {
                var a = Object.assign(this.n_(), this.n9());
                (0, t.d2)(a, this) || this.s(a);
            }
        },
        n9() {
            var { activityTitle: i, nickName: a } = this.item || {};
            var e = (0, t.dd)({
                item: this.item
            });
            return {
                displayActivityTitle: (0, t.da)(i, this.ignoreEmoji),
                displayNickName: (0, t.da)(a),
                helpSellName: (0, t.da)(e)
            };
        },
        n_() {
            var { item: i } = this;
            return {
                showChatBtn: (0, t.de)(i)
            };
        }
    }
});
</script>
<style>
@import '@/e/x/a/f/c/a.css';
</style>
