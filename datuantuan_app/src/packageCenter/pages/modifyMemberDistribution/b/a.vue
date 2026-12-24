<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <e @onImpr="onImpr"></e>
            <v class="yo" v-if="targetVipLevel === 0">
                <v class="t">
                    确认
                    <text>取消</text>
                    {{ selectUserList.length }}人的
                    <text>会员资格</text>
                    吗？
                </v>
                <v class="dfa">
                    调整后，
                    <text>{{ selectUserList.length }}人</text>
                    的会员资格将被取消，不再享受会员权益，点击确认立即生效。
                </v>
            </v>
            <v class="yo" v-else-if="targetVipLevel === -1">
                <v class="t">
                    确认将
                    <text>{{ selectUserList.length }}人</text>
                    调整至
                    <text>会员黑名单</text>
                    吗？
                </v>
                <v class="dfa">调整后，成长值清零，且不再累计成长值，不再享受会员折扣</v>
            </v>
            <v class="yo" v-else-if="notVipCount === selectUserList.length">
                <v class="t">
                    确认将{{ notVipCount }}人
                    <text>添加至会员</text>
                    吗？
                </v>
                <v class="dfa">
                    调整后，
                    <text>{{ notVipCount }}人</text>
                    将会调整至
                    <text>VIP{{ targetVipLevel }}</text>
                    ，购物享受
                    <text>{{ targetDiscountStr }}</text>
                    ，点击确认立即生效。
                </v>
            </v>
            <v class="yo" v-else-if="increaseCount === selectUserList.length">
                <v class="t">
                    确认将
                    <text>{{ increaseCount }}人</text>
                    升级至
                    <text>VIP{{ targetVipLevel }}</text>
                    吗？
                </v>
                <v class="dfa">
                    调整后，{{ increaseCount }}人将会升级至VIP{{ targetVipLevel }}，购物享受
                    <text>{{ targetDiscountStr }}</text>
                    , 点击确认立即生效。
                </v>
            </v>
            <v class="yo" v-else-if="decreaseCount === selectUserList.length">
                <v class="t">
                    确认将
                    <text>{{ decreaseCount }}人</text>
                    降级至
                    <text>VIP{{ targetVipLevel }}</text>
                    吗？
                </v>
                <v class="dfa">
                    调整后，{{ decreaseCount }}人将会降级至VIP{{ targetVipLevel }}，购物享受
                    <text>{{ targetDiscountStr }}</text>
                    , 点击确认立即生效。
                </v>
            </v>
            <v class="yo" v-else>
                <v class="t">
                    确认将
                    <text>{{ selectUserList.length }}人</text>
                    调整至
                    <text>VIP{{ targetVipLevel }}</text>
                    吗？
                </v>
                <v class="dfa">
                    调整后，{{ selectUserList.length }}人将会调整至VIP{{ targetVipLevel }}，购物享受
                    <text>{{ targetDiscountStr }}</text>
                    , 点击确认立即生效。
                </v>
            </v>
            <v @tap.native="openAdjustRuleDialog" class="hnh">
                <v class="e28"></v>
                会员调整说明
            </v>
            <v class="lm">
                <v @tap.native="close" class="_">再想想</v>
                <v @tap.native="confirm" class="aa">确认</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import __wtu_imp_e from '../../../../e/b1/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../c');
(0, e.p)({
    p: {
        selectUserList: [4, []],
        vipLevelInfoList: [4, []],
        userMap: [3, {}],
        targetVipLevel: [1, null]
    },
    d: {
        increaseCount: 0,
        decreaseCount: 0,
        notVipCount: 0,
        targetDiscountStr: ''
    },
    attached() {
        var { userMap: e, selectUserList: t, targetVipLevel: i, vipLevelInfoList: s } = this;
        var o = 0;
        var r = 0;
        var n = 0;
        t.forEach((t) => {
            var { vipLevel: s } = e[t];
            if (i > s) {
                o++;
            } else {
                if (i < s) {
                    r++;
                }
            }
            if (0 === s) {
                n++;
            }
        });
        this.s({
            increaseCount: o,
            decreaseCount: r,
            notVipCount: n,
            targetDiscountStr: (s[i - 1] || {}).fmtDiscount
        });
    },
    m: {
        close() {
            this.t('close');
        },
        confirm() {
            this.$click({
                page_el_sn: t.bT.secondSubmitDialog
            });
            this.t('confirm');
        },
        openAdjustRuleDialog() {
            this.t('openAdjustRuleDialog');
        },
        onImpr() {
            this.$impr({
                page_el_sn: t.bT.secondSubmitDialog
            });
        }
    }
});
</script>
<style>
.yo {
    padding: 56rpx 44rpx 0;
}
.yo .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    text-align: center;
}
.yo .t text {
    color: #ff6722;
}
.yo .dfa {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
    text-align: center;
}
.yo .dfa text {
    color: #ff6722;
}
.hnh {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    margin-bottom: 28rpx;
    width: 100%;
}
.hnh .e28 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b4e0.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-right: 12rpx;
    width: 26rpx;
}
.lm {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
}
.lm,
.lm ._,
.lm .aa {
    align-items: center;
    display: flex;
}
.lm ._,
.lm .aa {
    font-size: 34rpx;
    height: 96rpx;
    justify-content: center;
    width: 50%;
}
.lm ._ {
    border-right: 1px solid rgba(0, 0, 0, 0.04);
    color: #9c9c9c;
}
.lm .aa {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
