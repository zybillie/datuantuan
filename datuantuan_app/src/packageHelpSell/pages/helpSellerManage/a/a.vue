<template>
    <view>
        <v class="gm-">
            <v class="ey4">
                <j @tap.native.stop.prevent="gotoCaptainPage" externalClass="h" :src="item.avatar"></j>
                <v @tap.native.stop.prevent="handleItemChoose" class="right">
                    <v class="f6">
                        <v class="dy">
                            <v class="bwv agn">
                                <v class="et">
                                    <text class="j2">{{ ownSellRecord.nickname }}</text>
                                    <text class="adk" v-if="item.remark">({{ item.remark }})</text>
                                    <a src="wx/297a" vClass="adj" :webp="false" v-if="item.isEnterpriseTagUser"></a>
                                    <v class="am0" v-if="!!item.fromRemark">
                                        <text class="r0">(</text>
                                        <text class="am1">{{ item.fromRemark }}</text>
                                        <text class="r0">)</text>
                                    </v>
                                </v>
                                <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                                <v class="abm bb7" v-if="item.isDedicated">专属</v>
                                <a
                                    @tap.native.stop.prevent="handleShowPublicPraise($event, { userNo: item.userNo })"
                                    :data-user-no="item.userNo"
                                    mode="heightFix"
                                    :src="MARK_OTHER_INFO[item.wordMouthTagInfo.subType].icon"
                                    vClass="e2p"
                                    :webp="false"
                                    v-if="item.showWordMouthTag"
                                ></a>
                            </v>
                        </v>
                        <v class="hs_">
                            <text class="rec-rate">帮卖佣金</text>
                            <text class="hs-">￥{{ item.helpSellCommissionAmount || 0 }}</text>
                        </v>
                        <v class="hs9">
                            <v class="hs_">
                                <text class="rec-rate">推荐佣金</text>
                                <text class="hs-">￥{{ item.totalCommission || 0 }}</text>
                                <text class="hta">(佣金比例{{ item.commissionRate || 0 }}%)</text>
                            </v>
                            <v @tap.native.stop.prevent="handlePromotion($event, { user: item })" class="htb" :data-user="item">
                                <text class="htc">去推荐</text>
                                <a src="wx/e213" vClass="htd" :webp="false"></a>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="dlh">
                <a
                    @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })"
                    :data-user-no="item.userNo"
                    src="/static/packageHelpSell/pages/helpSellerManage/a/wx/57dd.png"
                    vClass="gp"
                    :webp="false"
                ></a>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../$/v');
(0, e.p)({
    b: [t.p],
    p: {
        item: [3, {}],
        index: [1, 0],
        ownerUserNo: [0, '']
    },
    d: {
        MARK_OTHER_INFO: e.cp,
        recList: [],
        hasMore: true,
        isLoading: false,
        expended: false,
        total: 0,
        totalCommission: 0
    },
    m: {
        goToChat(t) {
            var { userNo: a } = (0, e.g)(t);
            var { item: { wxcContact: o = '' } = {} } = this;
            e.gr.call(this, {
                contactUrl: o,
                toUserNo: a
            });
        },
        gotoCaptainPage() {
            var {
                item: { userNo: t }
            } = this;
            this.$click({
                page_el_sn: 5214035
            });
            (0, e.O)({
                url: e.L.captain,
                params: {
                    user_no: t
                }
            });
        },
        handleItemChoose() {
            this.t('onItemChoose', {
                value: this.item,
                index: this.index
            });
        },
        handleShowPublicPraise(t) {
            var { userNo: a } = (0, e.g)(t);
            this.t('handleShowPublicPraise', {
                userNo: a
            });
        },
        handlePromotion(t) {
            var { user: a } = (0, e.g)(t);
            this.t('handlePromotion', {
                user: a
            });
        }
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
.bb7 {
    background: rgba(255, 103, 34, 0.16);
    color: #ff6722;
    flex-shrink: 0;
    padding: 0 4rpx;
}
.gm- {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
    position: relative;
}
.gm- .ey4 {
    align-items: flex-start;
    display: flex;
}
.gm- .ey4 .h {
    border-radius: 8rpx;
    height: 76rpx;
    overflow: hidden;
    width: 76rpx;
}
.gm- .ey4 .right {
    align-items: center;
    display: flex;
    flex: 1;
    justify-content: space-between;
    padding-left: 20rpx;
}
.gm- .ey4 .right .f6 .dy {
    margin-bottom: 15rpx;
    position: relative;
    top: -4rpx;
}
.gm- .ey4 .right .f6 .dy,
.gm- .ey4 .right .f6 .dy .bwv {
    align-items: center;
    display: flex;
}
.gm- .ey4 .right .f6 .dy .bwv.agn {
    width: 456rpx;
}
.gm- .ey4 .right .f6 .dy .et {
    align-items: center;
    color: #151516;
    display: flex;
    flex-shrink: 1;
    font-size: 30rpx;
    margin-right: 8rpx;
    overflow: hidden;
}
.gm- .ey4 .right .f6 .dy .et .adj {
    flex: 0 0 auto;
    height: 32rpx;
    margin-left: 4rpx;
    width: 56rpx;
}
.gm- .ey4 .right .f6 .dy .et .j2 {
    line-height: 40rpx;
    max-width: 190rpx;
}
.gm- .ey4 .right .f6 .dy .et .adk,
.gm- .ey4 .right .f6 .dy .et .j2 {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gm- .ey4 .right .f6 .dy .et .adk {
    color: #9c9c9c;
    font-family: Helvetica;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
    max-width: 118rpx;
}
.gm- .ey4 .right .f6 .dy .et .am0 {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    max-width: 190rpx;
    overflow: hidden;
}
.gm- .ey4 .right .f6 .dy .et .am0 .am1 {
    flex-shrink: 1;
    line-height: 48rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gm- .ey4 .right .f6 .dy .et .am0 .r0 {
    flex-shrink: 0;
}
.gm- .ey4 .right .f6 .dy .ado {
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 28rpx;
    width: 48rpx;
}
.gm- .ey4 .right .f6 .dy .e2p {
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 8rpx;
    width: auto;
}
.gm- .ey4 .right .f6 .hs9 {
    align-items: center;
    display: flex;
    margin-top: 12rpx;
}
.gm- .ey4 .right .f6 .hs_ {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-right: 24rpx;
}
.gm- .ey4 .right .f6 .hs_ .hs- {
    color: #ff6722;
    margin-left: 8rpx;
}
.gm- .ey4 .right .f6 .hs_ .hta {
    color: #9c9c9c;
}
.gm- .dlh {
    position: absolute;
    right: 32rpx;
    top: 24rpx;
}
.gm- .dlh .gp {
    height: 40rpx;
    width: 40rpx;
}
.htb {
    align-items: center;
    display: flex;
    font-size: 13px;
    margin-left: -12rpx;
}
.htb .htc {
    color: #07c160;
    font-size: 26rpx;
    margin-right: 6rpx;
}
.htb .htd {
    height: 20rpx;
    width: 11rpx;
}
</style>
