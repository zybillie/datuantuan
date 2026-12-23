<template>
    <view>
        <v class="hxg">
            <v class="hxh">
                <v class="blx">团员积分获得方式</v>
                <v class="blz">
                    <v @tap.native="handleRuleModify($event, { targetKey: 'pointPerYuan' })" class="ao5" data-target-key="pointPerYuan">
                        <v class="ic">
                            每消费1元，奖励
                            <text class="ka">{{ pointPerYuan }}</text>
                            积分
                        </v>
                        <v class="hxl"></v>
                    </v>
                    <v @tap.native="handleRuleModify($event, { targetKey: 'subscribePoint' })" class="ao5" data-target-key="subscribePoint">
                        <v class="ic">
                            首次订阅，奖励
                            <text class="ka">{{ subscribePoint }}</text>
                            积分
                        </v>
                        <v class="hxl"></v>
                    </v>
                    <v @tap.native="handleRuleModify($event, { targetKey: 'shareAfterOrderPoint' })" class="ao5" data-target-key="shareAfterOrderPoint">
                        <v class="ic">
                            {{ shareConditionType === 1 ? '跟团后分享' : '跟团后分享至群聊' }}，奖励
                            <text class="ka">{{ shareAfterOrderPoint }}</text>
                            积分
                        </v>
                        <v class="hxl"></v>
                    </v>
                    <v @tap.native="handleRuleModify($event, { targetKey: 'commentsPoint' })" class="ao5" data-target-key="commentsPoint" v-if="canSetCommentsPoint">
                        <v class="ic">
                            收货后晒单，奖励
                            <text class="ka">{{ commentsPoint }}</text>
                            积分
                        </v>
                        <v class="hxl"></v>
                    </v>
                    <v @tap.native="handleRuleModify($event, { targetKey: 'signInPoint' })" class="ao5" data-target-key="signInPoint">
                        <v class="ic">
                            每日打卡团长主页，奖励
                            <text class="ka">{{ signInPoint }}</text>
                            积分
                        </v>
                        <v class="hxl"></v>
                    </v>
                </v>
            </v>
            <v class="hxi">
                <v class="blx">团员积分使用限制</v>
                <v class="blz">
                    <v @tap.native="handleRuleModify($event, { targetKey: 'prizeLimitPerDay' })" class="ao5" data-target-key="prizeLimitPerDay">
                        <v class="ic">
                            每位团员每天最多兑换
                            <text class="ka">{{ prizeLimitPerDay }}</text>
                            次奖品
                        </v>
                        <v class="hxl"></v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        pointPerYuan: [0, ''],
        subscribePoint: [0, ''],
        prizeLimitPerDay: [0, ''],
        signInPoint: [0, ''],
        commentsPoint: [0, ''],
        canSetCommentsPoint: [2, false],
        shareAfterOrderPoint: [0, ''],
        hasChatPointProgram: [2, false],
        shareConditionType: [1, 0]
    },
    d: {},
    lifetimes: {},
    m: {
        handleRuleModify(t) {
            var { targetKey: i } = (0, e.g)(t);
            this.t('ruleModify', {
                targetKey: i
            });
        }
    }
});
</script>
<style>
.hxg .hxh,
.hxg .hxi {
    background-color: #fff;
    margin-top: 24rpx;
}
.hxg .hxh .blx,
.hxg .hxi .blx {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    padding: 32rpx;
}
.hxg .hxh .blz,
.hxg .hxi .blz {
    padding: 0 32rpx;
}
.hxg .hxh .blz .ao5,
.hxg .hxi .blz .ao5 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 110rpx;
    justify-content: space-between;
}
.hxg .hxh .blz .ao5 .ic,
.hxg .hxi .blz .ao5 .ic {
    color: #151516;
    font-size: 30rpx;
}
.hxg .hxh .blz .ao5 .ic .ka,
.hxg .hxi .blz .ao5 .ic .ka {
    color: #ff6722;
}
.hxg .hxh .blz .ao5 .hxl,
.hxg .hxi .blz .ao5 .hxl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ffee.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
</style>
