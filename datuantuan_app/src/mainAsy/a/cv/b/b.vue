<template>
    <view>
        <v class="tt" v-if="loadError || loginFail">
            <bw hintText="页面加载失败，请刷新" type="network">
                <v @tap.native="vQ" class="aqf">刷新</v>
            </bw>
        </v>
        <block v-else-if="listData.length === 0 && !isLoading && !hasMore">
            <v class="he9" v-if="newcomerStraInfo.hasEntry && newcomerStraInfo.isExpire && newcomerStraInfo.isC">
                <g
                    @tap.native="navToRecommendedLeader($event, { log: '9416932' })"
                    data-log="9416932"
                    externalClass="auk"
                    src="https://promotion.pddpic.com/promo/ktt/wx/974a.png.slim.png"
                ></g>
                <v class="dd">您还没有关注的快团团社群</v>
                <e useNew log="9416932">
                    <g
                        @tap.native="navToRecommendedLeader($event, { log: '9416932' })"
                        data-log="9416932"
                        externalClass="he_"
                        src="https://promotion.pddpic.com/promo/ktt/wx/a45b.png.slim.png"
                    ></g>
                </e>
            </v>
            <v class="he-" v-else-if="newcomerStraInfo.hasEntry && !newcomerStraInfo.isExpire">
                <g externalClass="hff" src="https://promotion.pddpic.com/promo/ktt/wx/fa97.png.slim.png"></g>
                <v class="kd">
                    <q
                        afterStyle="hfe"
                        afterText="后结束"
                        dayStyle="hfd"
                        :endTime="newcomerStraInfo.endAt"
                        splitStyle="hfc"
                        :startTime="newcomerStraInfo.beginAt"
                        stressStyle="hfb"
                        timeWrapStyle="hfa"
                    ></q>
                </v>
                <v class="hfg">
                    <e useNew log="9957359">
                        <g @tap.native="goToNewcomerStrategy" externalClass="b_h" src="https://promotion.pddpic.com/promo/ktt/wx/264d.png.slim.png"></g>
                    </e>
                    <g
                        @tap.native="navToRecommendedLeader($event, { log: '9957360' })"
                        data-log="9957360"
                        externalClass="hfh"
                        src="https://promotion.pddpic.com/promo/ktt/wx/6f44.png.slim.png"
                    ></g>
                </v>
            </v>
            <v class="hfi" v-else-if="newcomerStraInfo.hasEntry && newcomerStraInfo.isExpire">
                <g externalClass="hfj" src="https://promotion.pddpic.com/promo/ktt/wx/a139.png.slim.png"></g>
                <v @tap.native="goToCreate" class="ac7">去开团</v>
            </v>
            <v class="tt" v-else>
                <bw content="当前暂无关注社群或可查看团购" title="欢迎来到快团团！" url="https://promotion.pddpic.com/promo/ktt/wx/954d.png.slim.png"></bw>
            </v>
        </block>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import e from '../../../../e/b1/b';
import bw from '../../../../e/b4/f/c';
import q from '../../../../e/eg/b';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        loadError: [2, false],
        loginFail: [2, false],
        listData: [4, []],
        isLoading: [2, false],
        hasMore: [2, false],
        newcomerStraInfo: [3, {}]
    },
    m: {
        vQ() {
            this.t('reload');
        },
        navToRecommendedLeader(e) {
            var { log: o } = (e.currentTarget || {}).dataset || {};
            this.t('navToRecommendedLeader', {
                log: o
            });
        },
        goToNewcomerStrategy() {
            this.t('goToNewcomerStrategy');
        },
        goToCreate() {
            this.t('goToCreate');
        }
    }
});
</script>
<style>
.tt {
    background-color: #f5f5f5;
}
.tt .aqf {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 32rpx;
    height: 80rpx;
    justify-content: center;
    margin-top: 48rpx;
    width: 192rpx;
}
.he9,
.tt .aqf {
    align-items: center;
    display: flex;
}
.he9 {
    background-color: #f5f5f5;
    flex-direction: column;
    position: relative;
    width: 100%;
}
.he9 .auk {
    height: 260rpx;
    margin-top: 250rpx;
    width: 260rpx;
}
.he9 .dd {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
}
.he9 .he_ {
    height: 240rpx;
    margin-top: 24rpx;
    width: 702rpx;
}
.he- {
    background: #fff;
    height: 100vh;
    position: relative;
}
.he- .kd {
    align-items: center;
    display: flex;
    justify-content: center;
    position: absolute;
    top: 694rpx;
    width: 100%;
    z-index: 199;
}
.he- .kd .hfa {
    color: #ffffe0;
    font-size: 22rpx;
}
.he- .kd .hfa,
.he- .kd .hfb {
    font-weight: 700;
    line-height: 1;
}
.he- .kd .hfb {
    align-items: center;
    background: #ffffe0;
    border-radius: 6rpx;
    color: #fa3d2c;
    display: flex;
    font-size: 18rpx;
    height: 32rpx;
    justify-content: center;
    width: 32rpx;
}
.he- .kd .hfc {
    color: #ffffe0;
    font-size: 22rpx;
    line-height: 1;
    margin: 0 4rpx;
}
.he- .kd .hfd {
    margin-right: 4rpx;
}
.he- .kd .hfe {
    margin-left: 4rpx;
}
.he- .hff {
    height: 872rpx;
    width: 750rpx;
}
.he- .hfg {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-top: -20rpx;
    top: 842rpx;
}
.he- .hfg .b_h {
    margin-bottom: 28rpx;
}
.he- .hfg .b_h,
.he- .hfg .hfh {
    height: 112rpx;
    width: 486rpx;
}
.hfi {
    z-index: 99;
}
.hfi .hfj {
    height: 694rpx;
    width: 100%;
}
.hfi .ac7 {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    line-height: 46rpx;
    margin: 0 32rpx;
    text-align: center;
    width: 686rpx;
}
</style>
