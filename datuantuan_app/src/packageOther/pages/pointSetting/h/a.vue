<template>
    <view>
        <v class="hxg">
            <v class="hxh">
                <v class="blx">团员积分获得方式</v>
                <v class="blz">
                    <v class="hxj">
                        <v class="ao5">
                            <v class="ic">每消费1元</v>
                            <v class="ciz">
                                奖励
                                <v class="feh">
                                    <input
                                        @blur="ruleChange"
                                        class="hw9"
                                        data-target-key="pointPerYuan"
                                        placeholder="请输入"
                                        placeholderClass="aam"
                                        type="number"
                                        :value="pointPerYuan"
                                    />
                                    <v class="v6">积分</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="hxj">
                        <v class="ao5">
                            <v class="ic">首次订阅</v>
                            <v class="ciz">
                                奖励
                                <v class="feh">
                                    <input
                                        @blur="ruleChange"
                                        class="hw9"
                                        data-target-key="subscribePoint"
                                        placeholder="请输入"
                                        placeholderClass="aam"
                                        type="number"
                                        :value="subscribePoint"
                                    />
                                    <v class="v6">积分</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="hxj">
                        <v class="ao5">
                            <v class="ic">跟团后分享至群聊</v>
                            <v class="ciz">
                                奖励
                                <v class="feh">
                                    <input
                                        @blur="ruleChange"
                                        class="hw9"
                                        data-target-key="shareAfterOrderPoint"
                                        placeholder="请输入"
                                        placeholderClass="aam"
                                        type="number"
                                        :value="shareAfterOrderPoint"
                                    />
                                    <v class="v6">积分</v>
                                </v>
                            </v>
                        </v>
                        <v class="hxk">
                            <wu
                                @download="showMaterial($event, { targetKey: 'shareAfterOrderPoint' })"
                                data-target-key="shareAfterOrderPoint"
                                targetKey="shareAfterOrderPoint"
                            ></wu>
                        </v>
                    </v>
                    <v class="hxj" v-if="canSetCommentsPoint">
                        <v class="ao5">
                            <v class="ic">收货后晒单</v>
                            <v class="ciz">
                                奖励
                                <v class="feh">
                                    <input
                                        @blur="ruleChange"
                                        class="hw9"
                                        data-target-key="commentsPoint"
                                        placeholder="请输入"
                                        placeholderClass="aam"
                                        type="number"
                                        :value="commentsPoint"
                                    />
                                    <v class="v6">积分</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="hxj">
                        <v class="ao5">
                            <v class="ic">每日打卡团长主页</v>
                            <v class="ciz">
                                奖励
                                <v class="feh">
                                    <input
                                        @blur="ruleChange"
                                        class="hw9"
                                        data-target-key="signInPoint"
                                        placeholder="请输入"
                                        placeholderClass="aam"
                                        type="number"
                                        :value="signInPoint"
                                    />
                                    <v class="v6">积分</v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="hxi">
                <v class="blx">团员积分使用限制</v>
                <v class="blz">
                    <v class="hxj">
                        <v class="ao5">
                            <v class="ic">每位团员每天最多</v>
                            <v class="ciz">
                                兑换
                                <v class="feh">
                                    <input
                                        @blur="ruleChange"
                                        class="hw9"
                                        data-target-key="prizeLimitPerDay"
                                        placeholder="请输入"
                                        placeholderClass="aam"
                                        type="number"
                                        :value="prizeLimitPerDay"
                                    />
                                    <v class="v6">次奖品</v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import wu from '../e/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        pointPerYuan: [0, ''],
        subscribePoint: [0, ''],
        prizeLimitPerDay: [0, ''],
        signInPoint: [0, ''],
        commentsPoint: [0, ''],
        shareAfterOrderPoint: [0, ''],
        canSetCommentsPoint: [2, false]
    },
    d: {},
    lifetimes: {
        attached() {},
        detached() {}
    },
    m: {
        ruleChange(t) {
            var { targetKey: a, value: r } = (0, e.g)(t);
            this.t('ruleChange', {
                targetKey: a,
                value: r
            });
        },
        showMaterial(t) {
            var { targetKey: a } = (0, e.g)(t);
            this.t('showMaterial', {
                targetKey: a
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
    height: 98rpx;
    padding: 32rpx;
}
.hxg .hxh .blz,
.hxg .hxi .blz {
    padding-left: 32rpx;
}
.hxg .hxh .blz .hxj,
.hxg .hxi .blz .hxj {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding-bottom: 22rpx;
    padding-right: 32rpx;
    padding-top: 22rpx;
}
.hxg .hxh .blz .ao5,
.hxg .hxi .blz .ao5 {
    align-items: center;
    display: flex;
    height: 66rpx;
    justify-content: space-between;
}
.hxg .hxh .blz .ao5 .ic,
.hxg .hxi .blz .ao5 .ic {
    color: #151516;
    font-size: 30rpx;
}
.hxg .hxh .blz .ao5 .ciz,
.hxg .hxi .blz .ao5 .ciz {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: flex-end;
}
.hxg .hxh .blz .ao5 .ciz .feh,
.hxg .hxi .blz .ao5 .ciz .feh {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 66rpx;
    justify-content: space-between;
    margin-left: 16rpx;
    padding: 0 16rpx;
    width: 240rpx;
}
.hxg .hxh .blz .ao5 .ciz .feh .hw9,
.hxg .hxi .blz .ao5 .ciz .feh .hw9 {
    caret-color: var(--theme-color-green, #07c160);
    color: #151516;
    flex: 1;
    font-size: 30rpx;
    width: 100%;
}
.hxg .hxh .blz .ao5 .ciz .feh .aam,
.hxg .hxi .blz .ao5 .ciz .feh .aam {
    color: #9c9c9c;
}
.hxg .hxh .blz .ao5 .ciz .feh .v6,
.hxg .hxi .blz .ao5 .ciz .feh .v6 {
    margin-left: 16rpx;
}
.hxg .hxh .blz .hxk,
.hxg .hxi .blz .hxk {
    margin-top: 12rpx;
}
</style>
