<template>
    <view>
        <c @close="close" closeType="act" v-if="showLuckyOrderDialog">
            <v class="blp">
                <swiper autoplay circular vertical class="nw" :indicatorDots="false" :interval="3000" v-if="awardRecordList.length">
                    <swiper-item v-for="(item, index) in awardRecordList" :key="index">
                        <v class="blq">
                            <v class="blr">
                                <j externalClass="bls" :src="item.avatar"></j>
                                <v class="blt">
                                    <v class="g4">{{ item.nickName }}</v>
                                    {{ item.awardTime }}领到免单
                                </v>
                            </v>
                        </v>
                    </swiper-item>
                </swiper>
                <v class="akg">
                    最高¥
                    <text>{{ couponPackAmount }}</text>
                </v>
                <v class="blu">
                    <v class="lucky-text">免单津贴以券包形式发放</v>
                    <v class="h9"></v>
                    <v @tap.native="handleShowRule" class="blv">
                        查看规则
                        <g src="https://promotion.pddpic.com/promo/ktt/wx/563a.png.slim.png"></g>
                    </v>
                </v>
                <v @tap.native="close($event, { log: '9667013' })" class="btn" data-log="9667013"></v>
            </v>
        </c>
        <c @close="closeRuleDialog" closeType="inner" v-else>
            <v class="blw">
                <v class="blx">规则</v>
                <scroll-view scrollY class="bly">
                    <v class="blz">
                        1.在设置了「立享免单」活动的团购中，团员下单订单金额如满足团长设置的活动门槛，就可以参与一次立享免单活动。活动期间内，参与本活动的团员在规定时间内
                        <text>邀请指定数量的好友助力即可获得团长发放的免单津贴，免单津贴以优惠券包的形式发放</text>
                        ，优惠券包内优惠券的种类、面额、使用范围、有效期等以实际发放为准，详见个人中心-优惠券。注意：跨团下单不参与立享免单活动。
                    </v>
                    <v class="blz">
                        2.
                        <text>仅满足一定金额门槛的订单才有参加本活动的资格，且每个订单仅可参与1次立享免单活动，每个人可领10次立享免单券包。</text>
                    </v>
                    <v class="blz">3.若奖励库存清零，请团员联系团长沟通解决。</v>
                    <v class="blz">4.每个助力者仅可为1个团员的1个立享免单活动助力1次，每个助力者每天最多可助力3次立享免单活动。</v>
                    <v class="blz">
                        5.团员发起的立享免单活动助力尚未成功时，如团员发起活动的这个订单“申请退款 / 申请退货退款 / 已退款 /
                        已退货退款”时，团员本次发起的立享免单活动结束，好友不可继续助力。
                    </v>
                    <v class="blz">
                        <v>6. 用户行为规范</v>
                        <v>(1) 总体原则</v>
                        <v>
                            用户应严格遵守法律法规的规定，以及《快团团用户服务协议》和本规则约定，遵循诚实信用原则，不从事任何违反国家法律法规、违反本规则，或任何扰乱快团团秩序，违反公序良俗、侵害社会公共利益、他人利益以及活动方利益的行为。
                        </v>
                        <v>(2) 违规行为的禁止</v>
                        <v>
                            <text>用户不得从事任何违规、异常或不正当的行为（以下统称“违规行为”），亦不得违反《快团团用户服务协议》之约定，违规行为包括但不限于：</text>
                        </v>
                        <v>①通过任何不正当手段达成交易或参与活动，如使用插件、外挂等工具或借助非自然流量或非正常社交关系完成好友助力任务（如使用专业助力群）；</v>
                        <v>②从事虚假交易；</v>
                        <v>③盗用身份、提供虚假信息；</v>
                        <v>④套取活动道具、套取补贴；。</v>
                        <v>⑤从事赌博、洗钱、违规套现、刷信誉等行为；</v>
                        <v>⑥利用技术漏洞或规则漏洞下单、获取福利、补贴；</v>
                        <v>⑦恶意退款；</v>
                        <v>⑧超出真实的消费需求购买商品；</v>
                        <v>⑨批量或非出于交易目的注册账号、买号、养号；</v>
                        <v>⑩从事其他违反《快团团用户服务协议》、活动规则或扰乱快团团管理秩序的行为。</v>
                        <v>(3) 违规行为的判定</v>
                        <v>
                            3.1 <
                            text>您授权并同意，活动方有权通过风控系统对用户是否存在前述违规行为进行判定，有权依据用户注册/登录信息、用户行为、普通人的正常交易习惯、互联网领域行业惯例、生活常识等大数据进行综合分析评估，并采取如下一种或多种违规处理措施：
                        </v>
                        <v>①判定用户相关行为无效，包括但不限于用户自身及其好友助力行为；</v>
                        <v>② 自动拦截违规行为或屏蔽相关信息；</v>
                        <v>③ 限制或取消用户的活动资格；</v>
                        <v>④不予发放奖励或收回用户已领取（包含已使用以及未使用的）的奖励或以优惠券满减优惠券替代现金奖励或无门槛优惠券等其他形式发放奖励；</v>
                        <v>⑤撤销相关交易或活动福利；</v>
                        <v>⑥其他活动方为维护活动秩序、防止产生损失或依据有关协议/规则而采取的处理措施。</v>
                        <v>
                            3.2 <
                            text>请您理解，前述风控系统会随着活动发展、规则演变以及用户异常行为的增加和变化而发生变化，用户接受并认可风控系统对其行为的分析和判定，同时用户认可该系统涉及活动方的核心商业秘密，如若系统判定数据和逻辑被公开，会被恶意利用进行规避，损害活动方及其他活动参与方的利益。
                        </v>
                        <v>
                            (4) 若活动需要其他用户（包括但不限于助力好友、分享好友）共同参与完成的，
                            <text>本活动过程中的其他用户为活动发起用户的关联用户；活动方有权对活动发起用户及关联用户进行统一处理</text>
                            ，若发现关联用户存在或曾经存在前述违规行为的，活动方有权依据本规则以及《快团团用户服务协议》之约定，统一采取违规处理措施。
                        </v>
                    </v>
                    <v class="blz">
                        <v>7. 其他</v>
                        <v>
                            (1)如出现不可抗力或情势变更的情况（包括但不限于重大灾害或疫情事件、活动受政府机关指令需要停止举办或调整的、活动遭受严重网络攻击或因系统故障需要暂停举办的），则活动方可依相关法律法规的规定或活动规则的说明主张免责。
                        </v>
                        <v>
                            (2)
                            在法律法规允许的范围内，活动方有权对本活动规则进行变动或调整，相关变动或调整将公布在活动规则页面上，用户继续参与活动则视为同意并接受变动或者调整后的活动规则。
                            <text>如本规则约定与《快团团用户服务协议》不一致的，以本规则约定为准；本规则未尽事宜，详见《快团团用户服务协议》。</text>
                        </v>
                        <v>
                            (3)
                            用户若对活动规则中的任何条款或活动过程中的相关页面信息有任何疑问的，可咨询客服。若不同意活动规则任何条款或对活动过程中的页面信息（包括活动方变动或调整后的活动规则和页面信息）有异议的，请用户立即停止参与活动。
                        </v>
                    </v>
                </scroll-view>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import j from '../../../e/b6/b';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = [
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/7e45.png.slim.png',
        nickName: '晨***醒',
        awardTime: '5分钟前'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/3b7c.png.slim.png',
        nickName: '哪***子',
        awardTime: '3小时前'
    },
    {
        avatar: 'https://promotion.pddpic.com/promo/ktt/wx/8293.png.slim.png',
        nickName: '有**好',
        awardTime: '9小时前'
    }
];
(0, a.p)({
    p: {
        assistOrderFreeSn: [
            0,
            '',
            function (e) {
                if (e) {
                    this.lD();
                    this.lE();
                }
            }
        ],
        showLuckyOrderDialog: [2, false]
    },
    d: {
        couponPackAmount: ''
    },
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: 9667013
            });
        }
    },
    m: {
        lD: (0, a._)(function () {
            var that = this;
            var { assistOrderFreeSn: r } = that;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/assist_order_free/bis/award_bubble/query',
                        $c: true,
                        data: {
                            assist_order_free_sn: r
                        }
                    })
                    .catch(a.e),
                function (r) {
                    if (null == r ? void 0 : r.result) {
                        var { awardRecordList: i } = r.result;
                        var o = (i || []).map((t) =>
                            e(
                                e({}, t),
                                {},
                                {
                                    awardTime: (0, a.ao)(t.awardTime)
                                }
                            )
                        );
                        that.s({
                            awardRecordList: o.length ? o : t
                        });
                    }
                }
            );
        }),
        lE() {
            var { assistOrderFreeSn: e } = this;
            this.$baseRequest({
                url: '/api/ktt_gameplay/assist_order_free/bis/base_info/detail_query',
                $c: true,
                data: {
                    assist_order_free_sn: e
                }
            })
                .then((e) => {
                    var { assistOrderFreeBaseInfoVo: t } = (null == e ? void 0 : e.result) || {};
                    var { inviteConfig: s } = t || {};
                    var { couponPackAmount: r } = (null == s ? void 0 : s.couponPack) || {};
                    this.s({
                        couponPackAmount: a.N.price(r, 100)
                    });
                })
                .catch(a.e);
        },
        close(e) {
            var { log: t } = (0, a.g)(e);
            if (t) {
                this.$click({
                    page_el_sn: t
                });
            }
            this.t('close');
        },
        handleShowRule() {
            this.t('handleShowRule');
        },
        closeRuleDialog() {
            this.t('close', {
                isRule: true
            });
        }
    }
});
</script>
<style>
.blp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/837b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 830rpx;
    padding-top: 272rpx;
    position: relative;
    width: 582rpx;
}
.blp .nw {
    height: 42rpx;
    margin: 0 auto;
    width: 500rpx;
}
.blp .nw .blq {
    justify-content: center;
}
.blp .nw .blq,
.blp .nw .blr {
    align-items: center;
    display: flex;
}
.blp .nw .blr {
    background: #fff0f2;
    border-radius: 32rpx;
    height: 42rpx;
    padding: 0 10rpx 0 4rpx;
}
.blp .nw .blr .bls {
    border-radius: 50%;
    height: 36rpx;
    width: 36rpx;
}
.blp .nw .blr .blt {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 22rpx;
    line-height: 1;
    margin-left: 6rpx;
}
.blp .nw .blr .blt .g4 {
    margin-right: 6rpx;
    max-width: 80rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.blp .akg {
    align-items: center;
    background: linear-gradient(144deg, #ff7919, #ff0d21);
    border-radius: 18rpx 18rpx 18rpx 0;
    color: #fff;
    display: inline-flex;
    font-size: 24rpx;
    font-weight: 700;
    height: 36rpx;
    left: 332rpx;
    padding: 0 8rpx;
    position: absolute;
    top: 346rpx;
    z-index: 9;
}
.blp .akg text {
    font-family: ktt-number;
    font-size: 26rpx;
    font-weight: 400;
}
.blp .blu {
    align-items: center;
    bottom: 232rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
    left: 0;
    line-height: 1;
    position: absolute;
    width: 100%;
}
.blp .blu .h9 {
    background: #fff;
    height: 18rpx;
    margin: 0 10rpx;
    opacity: 0.5;
    width: 2rpx;
}
.blp .blu .blv {
    align-items: center;
    display: flex;
}
.blp .blu .blv image {
    height: 20rpx;
    margin-left: 4rpx;
    width: 12rpx;
}
.blp .btn {
    bottom: 0;
    height: 220rpx;
    left: 0;
    position: absolute;
    width: 580rpx;
    z-index: 11;
}
.blw {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx 0;
    width: 580rpx;
}
.blw .blx {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.blw .bly {
    height: 60vh;
    margin-top: 32rpx;
    width: 100%;
}
.blw .bly .blz {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 0 40rpx;
}
.blw .bly .blz:not(:first-child) {
    margin-top: 16rpx;
}
</style>
