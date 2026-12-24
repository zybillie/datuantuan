<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团员信息"></el>
            <v @touchend.native="$onPageViewTouchEnd" class="be5">
                <block v-if="hasFollerDetailAuth">
                    <!-- parse <include src="../../$/ku.wxml"></include> -->
                    <block>
                        <v class="aiy fo">
                            <v class="dy">
                                <j externalClass="bb8" :src="avatar || followerInfo.avatar">
                                    <v :class="'bb9 ' + (followerInfo.isBlacklist ? 'bb_' : '')" v-if="avatarText">{{ avatarText }}</v>
                                </j>
                                <v class="right">
                                    <v class="bb-">
                                        <text class="j">{{ nickName || followerInfo.nickName }}</text>
                                        <v
                                            class="abm ado"
                                            :style="'background-image: url(' + imgUtil.getCDNImgURL(followerInfo.vipTagImg) + ');'"
                                            v-if="followerInfo.vipTagImg"
                                        ></v>
                                        <v class="abm bb5" v-if="followerInfo.subscribed">订</v>
                                        <v class="abm bb7" v-if="followerInfo.isDedicated">专属</v>
                                        <v class="abm bb6" v-else-if="followerInfo.isHelpSell && !noShowHelpSellTag">帮</v>
                                    </v>
                                    <v class="bca">
                                        <v class="bcb" v-if="followerInfo.fromRemark">备注：{{ followerInfo.fromRemark }}</v>
                                        <v class="bcb v4" v-else>设置备注</v>
                                        <v @tap.native="hN($event, { key: 'showRemarkPopup' })" class="bcc" data-key="showRemarkPopup"></v>
                                    </v>
                                    <v class="bcd bce" v-if="beHelpSellSourceStr">
                                        <text>来源：</text>
                                        <block v-if="recUserNo">
                                            <text>由</text>
                                            <v @tap.native.stop.prevent="hR" class="bcf">{{ beHelpSellSourceStr }}</v>
                                            <text>推荐</text>
                                        </block>
                                        <text v-else>{{ beHelpSellSourceStr }}</text>
                                    </v>
                                    <v @tap.native.stop.prevent="parseEventDynamicCode($event, showMoreApplyRemark ? 'handleShowAll' : '')" class="bcg" v-if="applyRemark">
                                        <text>帮卖备注：</text>
                                        <text class="bch">{{ applyRemark }}</text>
                                        <v class="a4u" v-if="showMoreApplyRemark"></v>
                                    </v>
                                </v>
                            </v>
                            <block v-if="!isCaptainFollower && !noShowOperate">
                                <v class="bci">
                                    <v @tap.native="hM" class="a4p lz" v-if="showCouponBtn">发专属红包</v>
                                    <v
                                        @tap.native="hH($event, { value: ADMIN_OPERATYION_ID })"
                                        :class="'a4p ' + (!followerInfo.isAdmin ? 'lz' : '') + ' ' + (isCaptain || isSelfAdmin ? '' : 'b')"
                                        :data-value="ADMIN_OPERATYION_ID"
                                    >
                                        {{ followerInfo.isAdmin ? '取消' : '设为' }}管理员
                                    </v>
                                    <v
                                        @tap.native="hH($event, { value: HELPSELL_OPERATYION_ID })"
                                        :class="'a4p ' + (!followerInfo.isHelpSell ? 'lz' : '')"
                                        :data-value="HELPSELL_OPERATYION_ID"
                                    >
                                        {{ followerInfo.isHelpSell ? '取消' : '设为' }}帮卖团长
                                    </v>
                                    <v @tap.native="hN($event, { key: 'showOperationPanel' })" class="a4p bcj" data-key="showOperationPanel"></v>
                                </v>
                                <v @tap.native="hP" :class="'m0 ' + (showCouponBtn ? 'bck' : '')" v-if="!isAdminPermPage && followerInfo.isAdmin">
                                    <text class="lj">管理员权限</text>
                                    <v class="lk">
                                        已有{{ adminAuthCnt }}项
                                        <v class="bcl" v-if="!isAdminPermPage"></v>
                                    </v>
                                </v>
                            </block>
                        </v>
                    </block>
                    <v class="aiy gm0">
                        <v class="item">
                            <v class="lk">
                                <text class="azy">¥</text>
                                {{ followStatData.orderAmount }}
                            </v>
                            <v class="lj">消费总额</v>
                        </v>
                        <v class="item">
                            <v class="lk">
                                <text class="azy">¥</text>
                                {{ followStatData.orderAmountBack }}
                            </v>
                            <v class="lj">退款金额</v>
                        </v>
                        <v class="item">
                            <v class="lk">{{ followStatData.orderCnt }}</v>
                            <v class="lj">跟团次数</v>
                        </v>
                        <v class="item">
                            <v class="lk">{{ followStatData.visitCnt }}</v>
                            <v class="lj">查看次数</v>
                        </v>
                        <v class="item">
                            <v class="lk">{{ followStatData.bringUserCnt }}</v>
                            <v class="lj">带来人数</v>
                        </v>
                        <v class="item">
                            <v class="lk gm1">{{ followStatData.lastBuyTime }}</v>
                            <v class="lj">最近购买时间</v>
                        </v>
                        <v class="item" v-if="followStatData.mallPoint !== null">
                            <v class="lk">{{ followStatData.mallPoint }}</v>
                            <v class="lj">可用积分</v>
                        </v>
                    </v>
                    <v class="aiy cow">
                        <v class="fym">
                            <v
                                @tap.native="handleTabChange($event, { type: item.value })"
                                class="tab-container"
                                :data-type="item.value"
                                v-for="(item, index) in tabList"
                                :key="index"
                            >
                                <v :class="'a97 ' + (activeTab === item.value ? 'lz' : '')">{{ item.label }}</v>
                            </v>
                        </v>
                        <cm :activeTab="activeTab" :followerUserNo="followerUserNo" :isBlacklist="followerInfo.isBlacklist" v-if="activeTab === ACTIVITY_TAB.value"></cm>
                        <t6
                            :activeTab="activeTab"
                            :followerUserNo="followerUserNo"
                            :isCaptainSelf="isCaptainSelf"
                            :wxAvatar="followerInfo.avatar"
                            :wxNickname="followerInfo.nickName"
                            v-else-if="activeTab === ORDER_TAB.value"
                        ></t6>
                        <t7 :activeTab="activeTab" :followerUserNo="followerUserNo" v-else-if="activeTab === COUPON_TAB.value"></t7>
                        <f0 :activeTab="activeTab" :followerUserNo="followerUserNo" v-else-if="activeTab === GOODS_TAB.value"></f0>
                    </v>
                </block>
            </v>
            <!-- parse <include src="../../$/kv.wxml"></include> -->
            <block>
                <k6
                    @close="hN($event, { key: 'showRemarkPopup' })"
                    @confirm="setRemark($event, { key: 'showRemarkPopup' })"
                    class="bcq"
                    data-key="showRemarkPopup"
                    :followerInfo="followerInfo"
                    :initValue="followerInfo.fromRemark"
                    v-if="showRemarkPopup"
                ></k6>
                <p @close="cancel" maskBgColor="rgba(0,0,0,0.8)" :show="showOperationPanel">
                    <v class="bcm" slot="body">
                        <v
                            @tap.native.stop.prevent="hH($event, { index, value: item.value })"
                            :class="'item ' + (item.disabled ? 'b' : '')"
                            :data-index="index"
                            :data-value="item.value"
                            v-for="(item, index) in operations"
                            :key="index"
                        >
                            <v>{{ item.label }}</v>
                        </v>
                        <v class="bcn"></v>
                        <v @tap.native="hN($event, { key: 'showOperationPanel' })" class="item" data-key="showOperationPanel">取消</v>
                        <t></t>
                    </v>
                </p>
                <c @close="hN($event, { key: 'showConfirmDialog' })" data-key="showConfirmDialog" :showClose="false" v-if="showConfirmDialog">
                    <v class="bco">
                        <v class="fo">
                            <v class="t">{{ confirmTextData.title }}</v>
                        </v>
                        <v class="aw2">
                            <v class="dd">{{ confirmTextData.contentText }}</v>
                        </v>
                        <v class="ha">
                            <v @tap.native="hN($event, { key: 'showConfirmDialog' })" class="a4p zx" data-key="showConfirmDialog">{{ confirmTextData.cancelText }}</v>
                            <v @tap.native="hL" class="a4p bcp">{{ confirmTextData.submitText }}</v>
                        </v>
                    </v>
                </c>
                <p show @close="handleShowAll" title="帮卖备注" v-if="showApplyRemarkPanel">
                    <v class="bcv" slot="body">{{ applyRemark }}</v>
                </p>
            </block>
            <an id="_wxModal"></an>
            <qc
                @close="setDataBooleanChange($event, { path: 'showCouponSetDialog' })"
                @exclusiveCouponCreated="handleExclusiveCouponCreated($event, { path: 'showCouponSetDialog' })"
                clickPageElSn="5446410"
                data-path="showCouponSetDialog"
                :followerUserNo="followerUserNo"
                :sceneType="EXCLUSIVE_COUPON_SCENE.member"
                v-if="showCouponSetDialog"
            ></qc>
            <i canBgClose overDialog wxModal confirmOpenType="share" id="couponShareModel"></i>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var a = require('../../$/a5');
var t = require('../../c');
var r = require('../../$/ku');
require('../../../n/bh/a');
require('@ktt/titan-cli');
var i = require('../../$/ga');
(0, a.p)({
    mixins: [r.g, e.gZ, e.gl, e.h9],
    pageProperties: t.b4,
    pending: false,
    tackingInfo: t.ba,
    data: {
        ACTIVITY_TAB: t.be,
        ORDER_TAB: t.bb,
        GOODS_TAB: t.bc,
        COUPON_TAB: t.b9,
        tabList: [],
        activeTab: t.be.value,
        showCouponBtn: false,
        showCouponSetDialog: false,
        couponSetData: {},
        EXCLUSIVE_COUPON_SCENE: i.E
    },
    onLoad(a) {
        if (void 0 === a) {
            a = {};
        }
        var r = a.follower_user_no;
        this.initData(r);
        (0, e.g2)();
        var { isCaptainFollower: i } = this;
        i ||
            (this.$getCurrentProxyUserNo()
                ? this.queryMyAdminPerm(false, () => {
                      this.setData({
                          showCouponBtn: this.checkPerm('ktt_redpacket', false)
                      });
                  })
                : this.setData({
                      showCouponBtn: true
                  }));
        var n = t.bf.concat();
        if (i) {
            n = n.filter((e) => e.value !== t.b9.value);
        }
        this.setData({
            tabList: n
        });
    },
    onShareAppMessage() {
        return this.$share({
            type: e.gn.exclusiveShare
        });
    },
    handleTabChange(a) {
        var { type: r } = (0, e.g)(a);
        var { activeTab: i } = this;
        if (r !== i) {
            this.setData({
                activeTab: r
            });
            var n = {
                page_el_sn: 0
            };
            switch (r) {
                case t.be.value:
                    n.page_el_sn = t.ba.SHOW_ACTIVITY;
                    break;
                case t.bb.value:
                    n.page_el_sn = t.ba.SHOW_ORDER;
                    break;
                case t.b9.value:
                    n.page_el_sn = t.ba.COUPONS;
                    n.coupon_status = 1;
                    break;
                case t.bc.value:
                    n.page_el_sn = t.ba.SHOW_GOODS;
            }
            this.$click(n);
        }
    },
    handleExclusiveCouponCreated: (0, e._)(function (a) {
        var that = this;
        var { result: r } = (0, e.g)(a);
        var i = (0, e.k)(r || {}, 'exclusiveRedPacketInfo.eventNo');
        if (i) {
            return (0, e.f)(that.generalShareInfo(i), function () {
                that.$showModal({
                    id: 'couponShareModel',
                    title: '发送成功',
                    content: '该团员将收到系统消息提醒，你也可以分享给团员提醒他使用',
                    confirmText: '去分享',
                    showCancel: false
                });
            });
        }
    }),
    generalShareInfo(a) {
        if (void 0 === a) {
            a = '';
        }
        return (0, e.h0)(this, a);
    }
});
</script>
<style>
.abm {
    border-radius: 4rpx;
    font-size: 22rpx;
    height: 30rpx;
    line-height: 30rpx;
    margin-left: 4px;
    min-width: 30rpx;
    overflow: hidden;
    text-align: center;
}
.ado {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    width: 52rpx;
}
.bb5 {
    background-color: rgba(7, 193, 96, 0.16);
    color: var(--theme-color-green, #07c160);
}
.bb6 {
    background-color: rgba(255, 103, 34, 0.16);
}
.bb6,
.bb7 {
    color: #ff6722;
}
.bb7 {
    background: rgba(255, 103, 34, 0.16);
    flex-shrink: 0;
    padding: 0 4rpx;
}
.fo {
    background-color: #fff;
    overflow: hidden;
}
.fo .dy {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.fo .dy .bb8 {
    border-radius: 8rpx;
    height: 104rpx;
    margin-right: 18rpx;
    overflow: hidden;
    position: relative;
    width: 104rpx;
}
.fo .dy .bb8 .bb9 {
    align-items: center;
    background-color: #ff6722;
    bottom: 0;
    color: #ededed;
    display: flex;
    font-size: 20rpx;
    height: 28rpx;
    justify-content: center;
    left: 0;
    line-height: 20rpx;
    position: absolute;
    width: 100%;
}
.fo .dy .bb8 .bb9.bb_ {
    background-color: rgba(0, 0, 0, 0.4);
}
.fo .dy .right {
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
    justify-content: space-between;
}
.fo .dy .right .bb-,
.fo .dy .right .bca {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    justify-content: flex-start;
    width: 100%;
}
.fo .dy .right .bb- {
    height: 54rpx;
    line-height: 54rpx;
}
.fo .dy .right .bb- .j {
    font-size: 30rpx;
    font-weight: 700;
    max-width: 378rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .dy .right .bca {
    height: 52rpx;
    line-height: 52rpx;
}
.fo .dy .right .bca .bcb {
    color: #58595b;
    font-size: 28rpx;
    max-width: 524rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .dy .right .bca .bcb.v4 {
    color: #9c9c9c;
}
.fo .dy .right .bca .bcc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5d4c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.fo .dy .right .bcd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 20rpx;
    max-width: 540rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .dy .right .bcd.bce {
    display: flex;
}
.fo .dy .right .bcd.bce .bcf {
    display: inline-block;
    max-width: 340rpx;
    overflow: hidden;
    text-decoration: underline;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .dy .right .bcg {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    margin-top: 20rpx;
}
.fo .dy .right .bcg .bch {
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .dy .right .bcg .a4u {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c728.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 16rpx;
    width: 20rpx;
}
.fo .dy .right .bca + .bcd {
    margin-top: 10rpx;
}
.fo .bci {
    display: flex;
    width: 100%;
}
.fo .bci .a4p {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-grow: 8;
    font-size: 30rpx;
    height: 96rpx;
    justify-content: center;
    line-height: 30rpx;
    position: relative;
}
.fo .bci .a4p::after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 50rpx;
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 1px;
}
.fo .bci .a4p.lz {
    color: #58595b;
}
.fo .bci .a4p.b {
    opacity: 0.5;
}
.fo .bci .bcj {
    flex-grow: 5;
}
.fo .bci .bcj::after {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/244a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: static;
    transform: none;
    width: 48rpx;
}
.fo .m0 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 72rpx;
    justify-content: space-between;
    line-height: 28rpx;
    margin: 0 32rpx 32rpx;
    padding: 0 32rpx;
    position: relative;
}
.fo .m0::before {
    border: 12rpx solid transparent;
    border-bottom-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 0;
    left: 117rpx;
    position: absolute;
    top: 0;
    transform: translate(-50%, -100%);
    width: 0;
}
.fo .m0.bck::before {
    left: 268rpx;
}
.fo .m0 .lk {
    align-items: center;
    display: flex;
    height: 32rpx;
    line-height: 32rpx;
}
.fo .m0 .lk .bcl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/388b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 18rpx;
}
.bcm {
    background-color: #fff;
    padding-bottom: 0;
    width: 100vw;
}
.bcm .item {
    color: #000;
    font-size: 34rpx;
    height: 112rpx;
    line-height: 102rpx;
    text-align: center;
}
.bcm .item.b {
    opacity: 0.5;
}
.bcm .item + .item {
    border-top: 1px solid #f4f4f4;
}
.bcm .bcn {
    background-color: #f7f7f7;
    height: 16rpx;
}
.bco {
    background: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    width: 580rpx;
}
.bco .fo {
    padding: 48rpx 32rpx 0;
}
.bco .fo .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    text-align: center;
}
.bco .aw2 {
    padding: 24rpx 32rpx 48rpx;
}
.bco .aw2 .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    text-align: center;
}
.bco .ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.bco .ha .a4p {
    font-size: 34rpx;
    height: 112rpx;
    line-height: 112rpx;
    text-align: center;
    width: 50%;
}
.bco .ha .zx {
    color: #9c9c9c;
}
.bco .ha .bcp {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.bcv {
    background: #fff;
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    min-height: 440rpx;
    padding: 32rpx;
}
.be5 .aiy + .aiy {
    margin-top: 24rpx;
}
.gm0 {
    background-color: #fff;
    display: flex;
    flex-wrap: wrap;
    padding: 40rpx 0;
    width: 100%;
}
.gm0 .item {
    flex: 1 1 33%;
    margin-top: 32rpx;
    max-width: 33.33%;
    text-align: center;
}
.gm0 .item:nth-of-type(-n + 3) {
    margin-top: 0;
}
.gm0 .item .lk {
    align-items: flex-end;
    color: #151516;
    display: flex;
    font-family: ktt-number;
    font-size: 36rpx;
    font-weight: 700;
    height: 36rpx;
    justify-content: center;
    line-height: 36rpx;
}
.gm0 .item .lk.gm1 {
    font-size: 34rpx;
}
.gm0 .item .lk .azy {
    font-size: 24rpx;
    height: 28rpx;
    line-height: 28rpx;
}
.gm0 .item .lj {
    color: #9c9c9c;
    font-size: 26rpx;
    height: 26rpx;
    line-height: 26rpx;
    margin-top: 18rpx;
}
.cow .fym {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    overflow-x: auto;
    width: 100%;
}
.cow .fym .tab-container {
    display: flex;
    flex: 1 1 33%;
    height: 100%;
    justify-content: center;
}
.cow .fym .tab-container .a97 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 100%;
}
.cow .fym .tab-container .a97.lz {
    border-bottom: 4rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
