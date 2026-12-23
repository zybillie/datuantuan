<template>
    <view>
        <c showClose @close="close" closeType="inner">
            <v class="a52">
                <v class="t">消息订阅升级</v>
                <v class="dl">以下团长需要重新订阅</v>
                <v class="a4m">
                    <v @tap.native="goToCaptain($event, { item })" class="item" :data-item="item" v-for="(item, index) in fmtCaptainList" :key="index">
                        <g lazyLoad externalClass="h" :src="item.avatar"></g>

                        <v class="j2">{{ ownSellRecord.nickname }}</v>
                    </v>
                    <v class="item" v-if="remainAmount">
                        <g lazyLoad externalClass="h" src="https://promotion.pddpic.com/promo/ktt/wx/cddc.png.slim.png"></g>
                        <v class="j2" style="color: #9c9c9c">等{{ remainAmount }}位</v>
                    </v>
                </v>
                <e useNew :log="tracking.reSubcribe">
                    <v @tap.native="handleSubscribe" class="btn">重新一键订阅</v>
                </e>
                <v @tap.native="af0" class="ah-">查看详情</v>
            </v>
        </c>
        <bp @onSubscribeChange="onSubscribeChange($event, { tagId: 'follow' })" id="follow" :locationSubscribeMessage="$gray.locationSubscribeMessage" useExternal="0"></bp>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import g from '../../e/bz/d';
import __wtu_imp_e from '../../e/b1/b';
import bp from '../../e/bf/a';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var e = require('../../c');
require('../../n/bh/a');
var a = {
    reSubcribe: 8520826,
    detail: 8520832,
    avatar: 8520825
};
(0, e.p)({
    p: {
        bizToastData: [
            4,
            [],
            function (t) {
                (0, e.aE)(t) || this.formatVal(t);
            }
        ]
    },
    d: {
        remainAmount: 0,
        fmtCaptainList: [],
        tracking: a,
        $gray: {
            locationSubscribeMessage: false
        }
    },
    m: {
        formatVal(e) {
            if (void 0 === e) {
                e = [];
            }
            var a = e;
            var i = 0;
            if (a.length > 4) {
                i = e.length - 3;
                a = e.slice(0, 3);
            }
            a = a.map((e) =>
                t(
                    t({}, e),
                    {},
                    {
                        nickname: (e.nickname || '').length > 4 ? e.nickname.substring(0, 4) : e.nickname
                    }
                )
            );
            this.s({
                remainAmount: i,
                fmtCaptainList: a
            });
        },
        onSubscribeChange() {
            this.t('close');
        },
        handleSubscribe() {
            var { $gray: t } = this;
            if (!t.locationSubscribeMessage) {
                return this.t('close');
            }
            this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
            if (this.followComponent) {
                this.followComponent.s({
                    isFollow: true,
                    hasFollow: true
                });
                this.followComponent.handleFollow();
            }
            this.$click({
                page_el_sn: a.reSubcribe
            });
        },
        close() {
            this.t('close');
        },
        af0() {
            (0, e.O)({
                url: e.L.myJoinGroup
            });
            this.$click({
                page_el_sn: a.detail
            });
        },
        goToCaptain(t) {
            var { item: i } = (0, e.g)(t);
            var { ownerUserNo: o } = i;
            (0, e.O)({
                url: e.L.captain,
                params: {
                    user_no: o
                }
            });
            this.$click({
                page_el_sn: a.avatar
            });
        }
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    }
});
</script>
<style>
.a52 {
    align-items: center;
    background: #fff;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    height: auto;
    line-height: 1;
    padding-bottom: 40rpx;
    padding-top: 48rpx;
    width: 580rpx;
}
.a52 .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    margin-bottom: 16rpx;
    text-align: center;
}
.a52 .dl {
    color: #58595b;
    font-size: 30rpx;
    margin-bottom: 56rpx;
}
.a52 .a4m {
    width: 478rpx;
}
.a52 .a4m,
.a52 .a4m .item {
    display: flex;
    justify-content: center;
}
.a52 .a4m .item {
    align-items: center;
    flex-direction: column;
    margin-right: 24rpx;
}
.a52 .a4m .item:last-of-type {
    margin-right: 0;
}
.a52 .a4m .item .h {
    border-radius: 4px;
    height: 56rpx;
    width: 56rpx;
}
.a52 .a4m .item .j2 {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 16rpx;
    text-align: center;
    width: 104rpx;
}
.a52 .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 56rpx;
    width: 500rpx;
}
.a52 .ah- {
    color: #07c160;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 32rpx;
}
</style>
