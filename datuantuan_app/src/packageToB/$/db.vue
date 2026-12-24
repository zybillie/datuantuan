<template>
    <view>
        <v @tap.native="handleItemChoose" class="adi">
            <v class="dx" v-if="useCheckBox">
                <m :select="isSelected"></m>
            </v>
            <v @tap.native.stop.prevent="gotoCaptainPage" class="avatar-back">
                <j externalClass="h" :src="item.avatar" v-if="item.avatar"></j>
            </v>
            <v class="right">
                <v class="a88">
                    <v class="dd">
                        <v class="et">
                            <text class="j2">{{ ownSellRecord.nickname }}</text>
                            <text class="adk" v-if="item.remark">({{ item.remark }})</text>
                            <a src="wx/297a" vClass="adj" v-if="item.isEnterpriseTagUser"></a>
                            <v class="adl" v-if="item.isDedicated">专属</v>
                            <cp externalClass="vk" :organizer="item" v-if="showCargoGrade"></cp>
                            <v class="adm" v-if="item.isPotent"></v>
                            <v class="adn" v-if="item.isHigh"></v>
                            <v class="dr" v-if="item.isNewer"></v>
                        </v>
                        <v class="adz" v-if="!useCheckBox">
                            <a
                                @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })"
                                :data-user-no="item.userNo"
                                :src="imgUtil.getCDNImgURL('wx/d644')"
                                vClass="gp adp"
                            ></a>
                        </v>
                    </v>
                    <v class="adq">
                        <v class="adr">
                            <text class="ads">
                                总帮卖
                                <text class="dj">¥{{ item.helpSellAmountYuan }}</text>
                            </text>
                            <text class="ads">
                                成员
                                <text class="dj">{{ item.followerCntStr || item.followerCnt || 0 }}</text>
                            </text>
                            <text class="ads">
                                推荐团长
                                <text class="dj">{{ item.recUserCnt || 0 }}</text>
                            </text>
                        </v>
                        <v class="adr">
                            <text class="ads" v-if="item.recentOpenTimes">
                                最近开团
                                <text class="dj">{{ item.recentOpenTimes }}内</text>
                            </text>
                            <text class="ads" v-if="item.recentViewTimes">
                                最近浏览
                                <text class="dj">{{ item.recentViewTimes }}内</text>
                            </text>
                        </v>
                    </v>
                    <v class="adt" v-if="item.helpSellCountTimeText">
                        <text>{{ item.helpSellCountTimeText }}：帮卖金额</text>
                        <text class="adu">¥{{ item.filterHelpSellAmountYuan }}</text>
                        <text class="adv">(开团{{ item.filterActivityCnt || 0 }}次)</text>
                        <text class="adw" v-if="item.helpAmtSequentialRate">环比{{ item.helpAmtSequentialRate }}</text>
                    </v>
                    <v class="adx" v-if="item.regionInfo">
                        <a src="wx/cc20" vClass="ady"></a>
                        <v class="d4">{{ item.regionInfo }}</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import m from '../../e/b4/c/a';
import j from '../../e/b6/b';
import cp from './cf';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        item: [3, {}],
        index: [1, 0],
        ownerUserNo: [0, ''],
        isSelected: [2, false],
        useCheckBox: [2, false],
        showCargoGrade: [2, false]
    },
    m: {
        handleItemChoose() {
            this.t('onItemChoose', {
                value: this.item,
                index: this.index
            });
        },
        goToChat(a) {
            var { userNo: t } = (0, e.g)(a);
            this.$click({
                page_el_sn: 5214178
            });
            (0, e.Y)({
                toUserNo: t,
                convId: ''
            });
        },
        gotoCaptainPage() {
            var {
                item: { userNo: a }
            } = this;
            this.$click({
                page_el_sn: 5214183
            });
            (0, e.O)({
                url: e.L.captain,
                params: {
                    user_no: a
                }
            });
        }
    }
});
</script>
<style>
.adi {
    align-items: flex-start;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx;
    position: relative;
}
.adi .dx {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 76rpx;
    justify-content: center;
    margin-right: 24rpx;
    padding: 0 8rpx;
}
.adi .h {
    border-radius: 8rpx;
    height: 76rpx;
    width: 76rpx;
}
.adi .right {
    flex-grow: 1;
    padding-left: 20rpx;
}
.adi .right .dd {
    align-items: center;
    display: flex;
    position: relative;
    top: -4rpx;
}
.adi .right .dd .et {
    align-items: center;
    color: #151516;
    display: flex;
    flex-shrink: 1;
    flex-wrap: nowrap;
    font-size: 30rpx;
    margin-right: 8rpx;
    overflow: hidden;
}
.adi .right .dd .et .adj {
    height: 32rpx;
    margin-left: 4rpx;
    width: 56rpx;
}
.adi .right .dd .et .j2 {
    line-height: 40rpx;
    max-width: 190rpx;
}
.adi .right .dd .et .adk,
.adi .right .dd .et .j2 {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.adi .right .dd .et .adk {
    color: #9c9c9c;
    font-family: Helvetica;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
    max-width: 118rpx;
}
.adi .right .dd .et .adl {
    background: rgba(255, 103, 34, 0.16);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 22rpx;
    height: 30rpx;
    line-height: 30rpx;
    margin-left: 8rpx;
    padding: 0 4rpx;
}
.adi .right .dd .et .adm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9274.png.slim.png');
    width: 88rpx;
}
.adi .right .dd .et .adm,
.adi .right .dd .et .adn {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 8rpx;
}
.adi .right .dd .et .adn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5c54.png.slim.png');
    width: 68rpx;
}
.adi .right .dd .et .dr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3cc7.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 8rpx;
    width: 68rpx;
}
.adi .right .dd .gp {
    margin-left: 32rpx;
}
.adi .right .dd .adp {
    height: 40rpx;
    width: 40rpx;
}
.adi .right .adq {
    line-height: 1;
    margin-top: 2rpx;
}
.adi .right .adq:last-child {
    margin-bottom: 0;
}
.adi .right .adq .adr {
    display: flex;
    margin-top: 12rpx;
}
.adi .right .adq .ads {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-right: 16rpx;
}
.adi .right .adq .dj {
    margin-left: 4rpx;
}
.adi .right .adt {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: inline-flex;
    flex-wrap: wrap;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 12rpx;
    padding: 12rpx 16rpx;
}
.adi .right .adt .adu {
    margin: 0 4rpx;
}
.adi .right .adt .adv {
    color: #9c9c9c;
}
.adi .right .adt .adw {
    margin-left: 4rpx;
}
.adi .right .adx {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    justify-content: flex-start;
    margin-top: 12rpx;
}
.adi .right .adx .ady {
    height: 27rpx;
    margin-right: 8rpx;
    margin-top: -2rpx;
    width: 26rpx;
}
.adi .right .adx .d4 {
    font-size: 24rpx;
    line-height: 32rpx;
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.adi .right .adz {
    display: flex;
    position: absolute;
    right: 8rpx;
}
.vk {
    margin-left: 8rpx;
}
</style>
