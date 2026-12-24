<template>
    <view>
        <p slow @close="close" :show="showUserPortrail">
            <v class="eib" slot="body">
                <v class="m6">
                    <v class="l4">客户画像</v>
                    <v @tap.native="close" class="g0"></v>
                </v>
                <scroll-view scrollY :scrollTop="scrollTop" :style="'height: ' + scrollViewHeight + 'rpx'" v-if="followerInfo.nickName">
                    <v>
                        <v class="hv-" v-if="isHelpSeller">
                            <v
                                @tap.native="handleTabClick($event, { userType: item.value })"
                                :class="'tab-item ' + (item.value === selectUserType ? 'lz' : '')"
                                :data-user-type="item.value"
                                v-for="(item, index) in USER_TAB_LIST"
                                :key="index"
                            >
                                <v class="e_0">{{ item.label }}</v>
                            </v>
                        </v>
                        <v class="hwa">
                            <!-- parse <include src="../../../$/ku.wxml"></include> -->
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
                        </v>
                        <v class="hwb">
                            <v class="aiy gm0" v-if="selectUserType === USER_TYPE.MEMBER">
                                <v class="item">
                                    <v class="lk">
                                        <text class="azy">¥</text>
                                        {{ followStatData.orderAmount }}
                                    </v>
                                    <v class="lj">消费总额</v>
                                </v>
                                <v class="item">
                                    <v class="lk">{{ followStatData.orderCnt }}</v>
                                    <v class="lj">跟团次数</v>
                                </v>
                                <v class="item">
                                    <v class="lk">{{ followStatData.lastBuyTime }}</v>
                                    <v class="lj">最近购买时间</v>
                                </v>
                            </v>
                            <v class="aiy gm0" v-else>
                                <v class="item">
                                    <v class="lk">
                                        <text class="azy">¥</text>
                                        {{ helpSellOrderAmtYuan }}
                                    </v>
                                    <v class="lj">帮卖订单金额</v>
                                </v>
                                <v class="item">
                                    <v class="lk">{{ helpSellOrderCnt }}</v>
                                    <v class="lj">帮卖订单数</v>
                                </v>
                                <v class="item">
                                    <v class="lk">{{ memberCnt }}</v>
                                    <v class="lj">成员数</v>
                                </v>
                                <v class="item">
                                    <v class="lk">{{ monthOpenNum }}</v>
                                    <v class="lj">近30天开团次数</v>
                                </v>
                                <v class="item">
                                    <v class="lk">{{ recentActivityOpenStr }}</v>
                                    <v class="lj">最近开团时间</v>
                                </v>
                                <v class="item">
                                    <v class="lk">{{ helpSellTime }}天</v>
                                    <v class="lj">已成为帮卖</v>
                                </v>
                            </v>
                        </v>
                        <v :class="'sub-detail ' + (isHelpSeller ? 'hwg' : '')">
                            <v class="hwc" v-if="selectUserType === USER_TYPE.MEMBER">
                                <v class="ga1">TA的动态</v>
                                <cm activeTab="0" emptyListExternal="hwe" :followerUserNo="followerUserNo" listContainerExternal="hwd"></cm>
                            </v>
                            <k8 emptyWrapExternal="hwf" :helpSellUserNo="followerUserNo" stickyTop="auto" v-else></k8>
                        </v>
                    </v>
                </scroll-view>
            </v>
        </p>
        <k6
            @close="hN($event, { key: 'showRemarkPopup' })"
            @confirm="setRemark($event, { key: 'showRemarkPopup' })"
            class="bcq"
            data-key="showRemarkPopup"
            :followerInfo="followerInfo"
            :initValue="followerInfo.fromRemark"
            v-if="showRemarkPopup"
        ></k6>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import j from '../../../../e/b6/b';
import k6 from '../../../$/cw';
import cm from '../../../$/b7';
import k8 from '../../../$/c7';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var l = require('../../../../c');
var r = require('../../../$/ku');
var t = require('../../../$/h1');
var { screenHeight: s } = (0, l.b4)();
var i = (0, l.ab)(s || 0);
var n = Math.floor(0.7 * i - 108);
var a = {
    MEMBER: 1,
    HELPSELL: 2
};
var o = [
    {
        value: a.HELPSELL,
        label: '帮卖团长信息'
    },
    {
        value: a.MEMBER,
        label: '团员信息'
    }
];
(0, l.p)({
    b: [r.f, l.cj],
    p: {
        showUserPortrail: [2, false],
        followerUserNo: [
            0,
            '',
            function (e) {
                if (e) {
                    this.initUserInfo();
                }
            }
        ],
        isHelpSeller: [
            2,
            false,
            function (e) {
                if (e) {
                    this.s({
                        selectUserType: a.HELPSELL
                    });
                    this.getHelpSellerInfo();
                }
            }
        ]
    },
    helpSellUserInfo: {},
    lifetimes: {
        created() {
            this.helpSellUserInfo = {};
        }
    },
    d: {
        USER_TYPE: a,
        selectUserType: a.MEMBER,
        USER_TAB_LIST: o,
        noShowOperate: true,
        scrollTop: 0,
        scrollViewHeight: n
    },
    m: {
        setPermissionlistCallback() {},
        initUserInfo() {
            this.hG(true).catch((e) => {
                var { errorCode: l } = e || {};
                (35013 !== l && 39000 !== l) || this.t('noViewPermission');
            });
        },
        close() {
            this.t('close');
            var l = {};
            if (this.isHelpSeller) {
                l.selectUserType = a.HELPSELL;
            }
            this.s(
                e(
                    {
                        scrollTop: 0
                    },
                    l
                )
            );
        },
        handleTabClick(e) {
            var { userType: r } = (0, l.g)(e);
            var t = {
                beHelpSellSourceStr: '',
                nickName: '',
                avatar: '',
                selectUserType: r
            };
            if (r === a.HELPSELL) {
                t = Object.assign({}, t, this.helpSellUserInfo);
            }
            this.s(t);
        },
        getHelpSellerInfo: (0, l._)(function () {
            var that = this;
            return (0, l.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/business/statistics/help_sell/detail',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            userNo: that.followerUserNo
                        }
                    })
                    .then(function (e) {
                        if (void 0 === e) {
                            e = {};
                        }
                        return e || {};
                    })
                    .catch(l.e),
                function (r) {
                    if (r) {
                        var { userStat: s, userInfo: i } = r.result || {};
                        var { commissionIn: n, helpSellOrderAmt: a, helpSellOrderCnt: o, memberCnt: c, monthOpenNum: S, recentActivityOpenAtTs: h } = s || {};
                        var { helpSellTime: p, beHelpSellSourceStr: u, nickName: m, avatar: f } = i || {};
                        that.helpSellUserInfo = {
                            beHelpSellSourceStr: u,
                            avatar: f,
                            nickName: m
                        };
                        that.s({
                            commissionInYuan: l.N.price(n, 100),
                            helpSellOrderAmtYuan: l.N.price(a, 100),
                            helpSellOrderCnt: o,
                            memberCnt: c,
                            helpSellTime: p,
                            beHelpSellSourceStr: u,
                            nickName: m,
                            avatar: f,
                            monthOpenNum: S,
                            recentActivityOpenStr: h && 1000 !== h ? (0, t.f)(h, true) : '暂无'
                        });
                    }
                }
            );
        })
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
.eib {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
}
.m6 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    padding: 36rpx 32rpx;
    position: relative;
}
.m6 .g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9946.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 30rpx;
    width: 48rpx;
}
.hv- {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 10;
}
.hv-,
.tab-item {
    align-items: center;
    display: flex;
}
.tab-item {
    color: #58595b;
    flex-grow: 1;
    font-size: 32rpx;
    justify-content: center;
}
.tab-item .e_0 {
    line-height: 96rpx;
    position: relative;
}
.tab-item.lz {
    color: #07c160;
    font-weight: 700;
}
.tab-item.lz .e_0::after {
    background-color: #07c160;
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.hwa .bb8 {
    height: 112rpx !important;
    width: 112rpx !important;
}
.hwa .fo .dy {
    border-bottom: none;
    padding-bottom: 0;
}
.hwb {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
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
    font-size: 28rpx;
    font-weight: 700;
    height: 28rpx;
    justify-content: center;
    line-height: 28rpx;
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
.hwc .ga1 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    margin-bottom: -6rpx;
    padding: 26rpx 0 0 32rpx;
}
.hwd {
    min-height: calc(70vh - 616rpx) !important;
}
.hwe {
    padding: 100rpx 0 0 !important;
}
.hwf {
    height: calc(70vh - 612rpx) !important;
}
.hwg .hwd {
    min-height: calc(70vh - 612rpx) !important;
}
.hwg .hwf {
    height: calc(70vh - 720rpx) !important;
}
.hwg .hwe {
    padding: 100rpx 0 0 !important;
}
</style>
