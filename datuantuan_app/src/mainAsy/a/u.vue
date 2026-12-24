<template>
    <view>
        <c useDefaultBg @close="handleClose" closeType="inner">
            <v class="gm">
                <v class="dd">
                    <v class="t">
                        恭喜又绑定
                        <text class="a4t">{{ bizToastData.latestBindCount }}位</text>
                        新团长
                    </v>
                    <v class="uq">
                        <v class="amh" v-for="(item, index) in showLatestBindUsers" :key="index">
                            <j externalClass="h" :src="item.avatar"></j>

                            <v class="j">{{ ownSellRecord.nickname }}</v>
                        </v>
                        <v class="amh" v-if="bizToastData.latestBindUsers.length >= 5">
                            <v class="a4u h"></v>
                        </v>
                    </v>
                    <v @tap.native="tO" class="gx">
                        绑定更多团长
                        <v class="lq">绑定越多赚越多</v>
                    </v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        bizToastData: [
            3,
            {},
            function (e) {
                if (void 0 === e) {
                    e = {};
                }
                var { latestBindUsers: s = [] } = e;
                this.s({
                    showLatestBindUsers: [...s].slice(0, 4)
                });
            }
        ]
    },
    d: {
        showLatestBindUsers: []
    },
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: 4552259
            });
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        handleClose() {
            this.t('close');
        },
        tO() {
            this.$click({
                page_el_sn: 4552260
            });
            if (this.$currentPage && this.$currentPage.pageProperties.page_name === e.bD.page_name) {
                this.t('close');
                return void (0, e.O)({
                    url: e.L.inviteToMakeMoneyV3,
                    params: {
                        is_from_invite_success: 1
                    }
                });
            }
            this.t('close');
            this.t('onInviteMore');
        }
    }
});
</script>
<style>
.gm {
    background-color: #fff;
    border-radius: 24rpx;
    padding: 48rpx 32rpx;
    position: relative;
    width: 580rpx;
}
.gm .dd {
    align-items: center;
    color: #151516;
    display: flex;
    flex-direction: column;
}
.gm .dd .a4t {
    color: #ff6722;
}
.gm .dd .t {
    font-size: 36rpx;
    font-weight: 700;
    line-height: 1;
}
.gm .dd .uq {
    align-items: flex-start;
    display: flex;
    margin-top: 48rpx;
}
.gm .dd .uq .amh {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.gm .dd .uq .amh:not(:last-of-type) {
    margin-right: 20rpx;
}
.gm .dd .uq .amh .h {
    border-radius: 8rpx;
    height: 80rpx;
    overflow: hidden;
    width: 80rpx;
}
.gm .dd .uq .amh .j {
    color: #58595b;
    font-size: 22rpx;
    margin-top: 16rpx;
    max-width: 88rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gm .dd .uq .amh .a4u {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e039.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
}
.gm .dd .gx {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 68rpx;
    position: relative;
    width: 516rpx;
}
.gm .dd .gx,
.gm .dd .gx .lq {
    color: #fff;
    text-align: center;
}
.gm .dd .gx .lq {
    background: #ff6722;
    border-radius: 18rpx 18rpx 18rpx 0;
    font-size: 22rpx;
    height: 36rpx;
    left: 332rpx;
    line-height: 36rpx;
    position: absolute;
    top: -20rpx;
    width: 172rpx;
}
</style>
