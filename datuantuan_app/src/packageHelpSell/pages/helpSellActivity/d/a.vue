<template>
    <view>
        <v class="evx" v-if="lhbAvatarList.length > 1 && hotSuggestGuideEntry">
            <v @tap.native="Ik" class="a30 hrw">
                <v class="bkj">
                    <block v-if="waitingRewardCount">{{ waitingRewardCount }}个龙虎榜将开奖</block>
                    <block v-else-if="newAddAwardCnt">今日新增{{ newAddAwardCnt }}个龙虎榜</block>
                    <block v-else-if="pkAwardCnt">{{ pkAwardCnt }}个龙虎榜正在PK</block>
                    <block v-else>去冲榜拿大奖</block>
                </v>
                <v class="e9">
                    <v class="uz" v-if="index < 3" v-for="(item, index) in lhbAvatarList" :key="index">
                        <j externalClass="h" :src="item"></j>
                    </v>
                </v>
            </v>
            <e useNew @tap.native="m2" log="8705596" observerClass="a30 hrx">
                <v class="bkj">年货专区新上线</v>
                <v class="e9">
                    <v class="uz" v-if="index < 3" v-for="(item, index) in hotImgList" :key="index">
                        <j externalClass="h" mode="aspectFill" :src="item"></j>
                    </v>
                </v>
            </e>
        </v>
        <v class="evx" v-else-if="lhbAvatarList.length && hotSuggestGuideEntry">
            <v @tap.native="Ik" class="dq2 hry">
                <j externalClass="hr0" :src="item" v-if="index === 0" v-for="(item, index) in lhbAvatarList" :key="index"></j>
            </v>
            <e useNew @tap.native="m2" log="8705596" observerClass="dq2 hrz">
                <j externalClass="hr0" :src="item" v-if="index === 0" v-for="(item, index) in hotImgList" :key="index"></j>
            </e>
        </v>
        <e useNew log="8705596" v-else-if="hotSuggestGuideEntry">
            <v @tap.native="m2" class="hr1 hr2">
                <v class="hr4">年货专区新上线</v>
                <v class="hr5">
                    <v class="hr6" v-if="index < 3" v-for="(item, index) in hotImgList" :key="index">
                        <j externalClass="hr7" mode="aspectFill" :src="item"></j>
                    </v>
                </v>
            </v>
        </e>
        <v @tap.native="Ik" class="hr1 hr3" v-else-if="lhbAvatarList.length">
            <v class="hr4">
                <block v-if="waitingRewardCount">{{ waitingRewardCount }}个龙虎榜将开奖</block>
                <block v-else-if="newAddAwardCnt">今日新增{{ newAddAwardCnt }}个龙虎榜</block>
                <block v-else-if="pkAwardCnt">{{ pkAwardCnt }}个龙虎榜正在PK</block>
            </v>
            <v class="hr5">
                <v class="hr6" v-if="index < 3" v-for="(item, index) in lhbAvatarList" :key="index">
                    <j externalClass="hr7" :src="item"></j>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../../e/b1/b';
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
var e = require('../../../c');
(0, t.p)({
    b: [e.N],
    d: {
        hotSuggestGuideEntry: false,
        hotImgList: []
    },
    lifetimes: {
        attached() {
            this.Il();
            this.loadSupplyReward();
            this.Im();
        }
    },
    m: {
        Ik() {
            (0, t.O)({
                url: t.L.helpSellRewardList
            });
        },
        Il() {
            var t = [
                'https://promotion.pddpic.com/promo/ktt/wx/1f48.jpeg',
                'https://promotion.pddpic.com/promo/ktt/wx/cc4b.jpeg',
                'https://promotion.pddpic.com/promo/ktt/wx/2d42.jpeg',
                'https://promotion.pddpic.com/promo/ktt/wx/e049.jpeg',
                'https://promotion.pddpic.com/promo/ktt/wx/5eb9.jpeg'
            ];
            var e = Math.floor(5 * Math.random());
            this.s({
                hotImgList: t.slice(e, 5).concat(t.slice(0, e))
            });
        },
        Im() {
            this.$baseRequest({
                url: '/api/ktt_rec/help_sell/rec_feeds/get_hot_spot_entrance',
                $c: true
            })
                .then((t) => {
                    var {
                        result: { showEntrance: e }
                    } = t;
                    this.s({
                        hotSuggestGuideEntry: e
                    });
                })
                .catch(t.e);
        },
        m2() {
            this.$click({
                page_el_sn: 8705596
            });
            (0, t.O)({
                url: t.L.hotTopicArea
            });
        }
    }
});
</script>
<style>
.evx {
    align-items: center;
    display: flex;
    justify-content: center;
    margin: 24rpx auto 0;
}
.evx .a30 {
    padding: 66rpx 18rpx 0;
}
.evx .a30.hrw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bfaf.png.slim.png');
}
.evx .a30.hrw,
.evx .a30.hrx {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 220rpx;
    width: 340rpx;
}
.evx .a30.hrx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0660.png.slim.png');
    margin-left: 22rpx;
}
.evx .a30 .bkj {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    padding-left: 8rpx;
}
.evx .a30 .e9 {
    column-gap: 8rpx;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 16rpx;
}
.evx .a30 .e9 .h,
.evx .a30 .e9 .uz {
    border-radius: 8rpx;
    height: 96rpx;
    width: 96rpx;
}
.evx .dq2 {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    padding: 0 18rpx;
}
.evx .dq2.hry {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1730.png.slim.png');
}
.evx .dq2.hry,
.evx .dq2.hrz {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 118rpx;
    width: 340rpx;
}
.evx .dq2.hrz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/710e.png.slim.png');
    margin-left: 22rpx;
}
.evx .dq2 .hr0 {
    border-radius: 8rpx;
    height: 82rpx;
    width: 82rpx;
}
.hr1 {
    align-items: flex-start;
    display: flex;
    justify-content: space-between;
    margin: 24rpx 24rpx 0;
    padding: 0 20rpx 0 24rpx;
}
.hr1.hr2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8a40.png.slim.png');
}
.hr1.hr2,
.hr1.hr3 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 134rpx;
    width: 702rpx;
}
.hr1.hr3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aa50.png.slim.png');
}
.hr1 .hr4 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    padding-left: 4rpx;
    padding-top: 78rpx;
}
.hr1 .hr5 {
    align-items: center;
    display: flex;
    padding-top: 20rpx;
}
.hr1 .hr5 .hr6,
.hr1 .hr5 .hr7 {
    border-radius: 8rpx;
    height: 94rpx;
    width: 94rpx;
}
.hr1 .hr5 .hr6 {
    margin-left: 8rpx;
}
</style>
