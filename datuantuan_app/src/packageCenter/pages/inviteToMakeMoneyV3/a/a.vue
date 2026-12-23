<template>
    <view>
        <p slow @close="close" :show="show">
            <v class="hl3" slot="body">
                <v @tap.native="close" class="hl4">
                    <v class="bq"></v>
                </v>
                <v class="gk">
                    <v class="hl5">
                        <v class="h">
                            <a :src="baseInfo.avatar"></a>
                        </v>
                        <v class="gn">
                            <v class="j2">
                                {{ baseInfo.nickname }}
                                <v @tap.native="goChat" class="e5"></v>
                            </v>
                            <v class="c7r">
                                <v class="c7v">
                                    {{ displayMonth }}月预估奖励：
                                    <text>¥{{ missionData.totalBonusStr }}</text>
                                </v>
                                <v class="d1">有效期至:{{ missionData.expireTimeStr }}</v>
                            </v>
                        </v>
                    </v>
                    <scroll-view scrollY class="er6">
                        <v class="hl6">
                            <v class="hl7" v-for="(item, index) in missionList" :key="index">
                                <v class="bbe">
                                    <v :class="'hl_ ' + (item.isFirst ? 'hl8' : '') + ' ' + (item.isLast ? 'hl9' : '')">
                                        <v :class="'btv ' + (item.isFirstActive ? 'hl8' : '') + ' ' + (item.isLastActive ? 'hl9' : '')" v-if="item.isActive"></v>
                                    </v>
                                </v>

                                <v class="bo_">
                                    <v class="dd">
                                        <v class="cbf" v-if="item.isActive"></v>
                                        <v class="ly" v-else></v>
                                        <v>
                                            累计到账
                                            <text :class="item.isActive ? 'lz' : ''">¥{{ item.sumAmountStr }}</text>
                                        </v>
                                    </v>
                                    <v class="ah-">{{ item.targetCustomer }}人跟团且交易额达¥{{ item.targetGmvStr }}</v>
                                </v>
                            </v>
                            <v class="hl-">
                                <v class="lq">· 每月月初结算上月奖励，自动打款到账户，数据每天更新1次</v>
                                <v class="lq">· 按新团长的绑定时间点对应新老活动规则，详见规则</v>
                            </v>
                        </v>
                    </scroll-view>
                    <v class="awb">
                        <button @tap="handleTabShare" class="yt hma" :data-invite-action="inviteAction.LEARNING_ENTER" openType="share">分享课程</button>
                        <button @tap="handleTabShare" class="yt" :data-invite-action="inviteAction.INVITE">提醒TA卖货</button>
                    </v>
                    <t></t>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var i = require('../../../../@babel/runtime/w');
var s = require('../../../../c');
var t = require('../../../c');
(0, s.p)({
    p: {
        show: [
            2,
            false,
            function (i) {
                if (i) {
                    this.$impr({
                        page_el_sn: 9027984
                    });
                }
            }
        ],
        missionData: [
            3,
            {},
            function (e) {
                if (e.ladderMission) {
                    var n = (e.ladderMission.missionNodes || []).map((n, o) =>
                        i(
                            i({}, n),
                            {},
                            {
                                sumAmountStr: s.N.price(n.sumAmount, 100),
                                targetGmvStr: s.N.price(n.targetGmv, 100),
                                isActive: n.status === t.bm.FINISHED,
                                isFirst: 0 === o,
                                isLast: o === e.ladderMission.missionNodes.length - 1
                            }
                        )
                    );
                    n.forEach((i, s) => {
                        if (i.isActive && 0 === s) {
                            n[s].isFirstActive = true;
                        }
                        !i.isActive || (s !== n.length - 1 && n[s + 1].isActive) || (n[s].isLastActive = true);
                    });
                    this.s({
                        baseInfo: e.userInfo,
                        missionList: n
                    });
                }
            }
        ],
        displayMonth: [0, '']
    },
    d: {
        baseInfo: {},
        missionList: [],
        inviteAction: s.f6
    },
    m: {
        close() {
            this.t('close');
        },
        goChat() {
            (0, s.Y)({
                toUserNo: this.baseInfo.userNo
            });
        },
        handleTabShare(i) {
            var { inviteAction: t } = (0, s.g)(i);
            this.t('innerTabShare', {
                inviteAction: t
            });
        }
    }
});
</script>
<style>
.hl3 .hl4 {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    padding: 16rpx;
}
.hl3 .hl4 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5346.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.hl3 .gk {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
}
.hl3 .hl5 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 152rpx;
    justify-content: flex-start;
    padding: 0 32rpx;
    width: 100%;
}
.hl3 .hl5 .h {
    border-radius: 8rpx;
    height: 88rpx;
    overflow: hidden;
    width: 88rpx;
}
.hl3 .hl5 .h image {
    height: 100%;
    width: 100%;
}
.hl3 .hl5 .gn {
    flex-grow: 1;
    margin-left: 16rpx;
}
.hl3 .hl5 .gn .j2 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    justify-content: flex-start;
}
.hl3 .hl5 .gn .j2 .e5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4b32.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 42rpx;
    margin-left: 12rpx;
    width: 42rpx;
}
.hl3 .hl5 .gn .c7r {
    align-items: center;
    display: flex;
    justify-content: space-between;
    line-height: 1;
}
.hl3 .hl5 .gn .c7r .c7v {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 14rpx;
}
.hl3 .hl5 .gn .c7r .c7v text {
    color: #ff6722;
    font-family: ktt-number;
}
.hl3 .hl5 .gn .c7r .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 10rpx;
}
.hl3 .er6 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 1;
    max-height: 60vh;
    overflow: hidden;
}
.hl3 .er6 .hl6 {
    padding: 24rpx 34rpx;
}
.hl3 .er6 .hl7 {
    height: 114rpx;
    position: relative;
}
.hl3 .er6 .hl7 .bbe {
    height: 114rpx;
    left: 12rpx;
    position: absolute;
    top: 0;
}
.hl3 .er6 .hl7 .bbe .hl8 {
    border-top-left-radius: 8rpx;
    border-top-right-radius: 8rpx;
}
.hl3 .er6 .hl7 .bbe .hl9 {
    border-bottom-left-radius: 8rpx;
    border-bottom-right-radius: 8rpx;
}
.hl3 .er6 .hl7 .bbe .hl_ {
    background-color: #e8e8e8;
    height: 114rpx;
    width: 16rpx;
}
.hl3 .er6 .hl7 .bbe .btv {
    background-color: #ff6722;
    height: 100%;
    width: 100%;
}
.hl3 .er6 .hl7 .bo_ {
    height: 100%;
    margin-left: 58rpx;
    padding-top: 40rpx;
}
.hl3 .er6 .hl7 .bo_ .dd {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: flex-start;
    position: relative;
}
.hl3 .er6 .hl7 .bo_ .dd .ly {
    background-color: #e8e8e8;
    border-radius: 16rpx;
    height: 32rpx;
    left: -56rpx;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 32rpx;
}
.hl3 .er6 .hl7 .bo_ .dd .cbf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a60a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    left: -58rpx;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 40rpx;
}
.hl3 .er6 .hl7 .bo_ .dd text {
    font-family: ktt-number;
    font-weight: 700;
}
.hl3 .er6 .hl7 .bo_ .dd text.lz {
    color: #ff6722;
}
.hl3 .er6 .hl7 .bo_ .ah- {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 12rpx;
}
.hl3 .er6 .hl- {
    margin-top: 32rpx;
}
.hl3 .er6 .lq {
    color: #9c9c9c;
    font-size: 22rpx;
}
.hl3 .er6 .lq:first-of-type {
    margin-bottom: 10rpx;
}
.hl3 .awb {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.hl3 .awb .yt {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 0;
    padding: 0;
    text-align: center;
    width: 340rpx;
}
.hl3 .awb .hma {
    background-color: #fff;
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
</style>
