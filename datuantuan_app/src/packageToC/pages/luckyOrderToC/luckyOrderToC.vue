<template>
    <view>
        <r style="display: contents">
            <el @showHeaderChange="showHeaderChange" :showHeader="false" :usePlace="false">
                <v class="bhv" v-if="showHeaderInfo">
                    <v @tap.native="ZL" class="g4e">
                        <a :src="ownerUserInfo.avatar" vClass="a48"></a>
                        <v class="fu-">{{ ownerUserInfo.nickname }}</v>
                    </v>
                </v>
            </el>
            <v class="g2m" v-if="showPageData">
                <v class="bww">
                    <v @tap.native="ZS" class="b7f"></v>
                    <v :class="'fxr ' + (isEnd ? 'g4f' : '')">
                        <v class="b91">
                            <block v-if="isSelf">
                                <block v-if="isAssistSuccess">
                                    <block v-if="isEnd">
                                        <v class="ahb">
                                            <a src="wx/4647" vClass="g4j"></a>
                                            <text>活动结束, 已领取免单津贴</text>
                                            <a src="wx/0d6a" vClass="g4j"></a>
                                        </v>
                                        <v class="dh">
                                            <text>¥</text>
                                            {{ couponPackAmount }}
                                        </v>
                                    </block>
                                    <v class="g5d" v-else>
                                        <v class="ewd">
                                            <text>¥</text>
                                            {{ couponPackAmount }}
                                        </v>
                                        <v class="g5e">
                                            <v class="ewa">已领取</v>
                                            <v class="ewe">免单津贴</v>
                                        </v>
                                    </v>
                                </block>
                                <block v-else>
                                    <v class="ahb" v-if="isEnd">
                                        <a src="wx/4647" vClass="g4j"></a>
                                        <text>活动结束, 感谢参与</text>
                                        <a src="wx/0d6a" vClass="g4j"></a>
                                    </v>
                                    <v class="avk" v-else-if="isLessThan24">
                                        <a src="wx/8483" vClass="g4i"></a>
                                        <q :endTime="endTime" splitStyle="_p" :startTime="startTime" stressStyle="_n"></q>
                                        <v class="c7y">后失效</v>
                                        <a src="wx/429d" vClass="g4i"></a>
                                    </v>
                                    <v class="g4k">
                                        <v class="akg">
                                            最高¥
                                            <text>{{ couponPackAmount }}</text>
                                        </v>
                                    </v>
                                </block>
                            </block>
                            <block v-else>
                                <v class="ahb" v-if="isEnd">
                                    <a src="wx/4647" vClass="g4j"></a>
                                    <text>活动结束, 感谢参与</text>
                                    <a src="wx/0d6a" vClass="g4j"></a>
                                </v>
                                <v class="a35" v-else>
                                    <j externalClass="g4g" :src="inviteUserInfo.avatar"></j>
                                    <v class="g4h">{{ isAssistSuccess ? '我已获得免单津贴' : '我在领免单, 求助力' }}</v>
                                </v>
                                <v class="dh" v-if="isAssistSuccess && !isEnd">
                                    <text>¥</text>
                                    {{ couponPackAmount }}
                                </v>
                                <v class="g4k" v-else>
                                    <v class="akg">
                                        最高¥
                                        <text>{{ couponPackAmount }}</text>
                                    </v>
                                </v>
                            </block>
                        </v>
                        <v class="g4l">
                            <v class="g4m" v-for="(item, index) in assistAvatarList" :key="index">
                                <j externalClass="g4n" :src="item.avatar" v-if="item.avatar"></j>

                                <v class="g4o" v-else></v>
                            </v>
                        </v>
                        <v class="g4p">
                            <block v-if="isAssistSuccess">
                                好友助力成功,
                                <text>已领取奖励</text>
                            </block>
                            <block v-else-if="diffAssistant === assistCnt">
                                邀
                                <text>{{ assistCnt }}</text>
                                位好友助力领免单津贴
                            </block>
                            <block v-else>
                                还差
                                <text>{{ diffAssistant }}</text>
                                位好友助力就能成功
                            </block>
                        </v>
                    </v>
                    <v v-if="isSelf">
                        <e useNew log="9667590" v-if="isAssistSuccess">
                            <a @tap.native="ZL($event, { log: '9667590' })" data-log="9667590" src="wx/35d5" vClass="gx"></a>
                        </e>
                        <e useNew log="9667591" v-else-if="isEnd">
                            <a @tap.native="ZL($event, { log: '9667591' })" data-log="9667591" src="wx/505a" vClass="gx"></a>
                        </e>
                        <e useNew log="9667589" v-else>
                            <button @tap="ZU" class="b-" openType="share"></button>
                        </e>
                    </v>
                    <v v-else>
                        <e useNew log="9667597" v-if="isEnd">
                            <a @tap.native="ZL($event, { log: '9667597' })" data-log="9667597" src="wx/505a" vClass="gx"></a>
                        </e>
                        <e useNew log="9667596" v-else-if="hasAssist || isAssistSuccess">
                            <a @tap.native="ZK($event, { activityNo, log: '9667596' })" :data-activity-no="activityNo" data-log="9667596" src="wx/9400" vClass="gx"></a>
                        </e>
                        <block v-else>
                            <e useNew log="9667594">
                                <a @tap.native="ZO($event, { log: '9667594' })" data-log="9667594" src="wx/8f08" vClass="gx"></a>
                            </e>
                            <e useNew log="9667595" observerClass="g5h" v-if="showAssistBtn">
                                <button @tap="ZV" class="b- g5i" openType="share"></button>
                            </e>
                        </block>
                    </v>
                    <swiper autoplay circular vertical class="nw" :indicatorDots="false" :interval="3000" v-if="awardRecordList.length && !isEnd">
                        <swiper-item v-for="(item, index) in awardRecordList" :key="index">
                            <v class="blr">
                                <j externalClass="bls" :src="item.avatar"></j>
                                <v class="blt">
                                    <v class="g4">{{ item.nickName }}</v>
                                    {{ item.awardTime }}领到
                                    <text>免单</text>
                                </v>
                            </v>
                        </swiper-item>
                    </swiper>
                </v>
                <v :class="'vc ' + (showAssistBtn ? '' : 'g4s')">
                    <v class="dy">
                        逛逛【
                        <v class="j">{{ ownerUserInfo.nickname }}</v>
                        】的热卖团购
                    </v>
                    <v class="abd">
                        <e useNew log="9667642" v-for="(item, index) in feedsList" :key="index">
                            <v
                                @tap.native="ZK($event, { activityNo: item.activityNo, log: '9667642' })"
                                :class="'abe ' + (index === 0 ? 'g4t' : '')"
                                :data-activity-no="item.activityNo"
                                data-log="9667642"
                            >
                                <v class="t">{{ item.activityTitle }}</v>
                                <v class="g4u">
                                    <v class="left">
                                        <v class="ep">
                                            ¥
                                            <text class="ka">{{ item.price }}</text>
                                        </v>
                                    </v>
                                    <v class="g4w">{{ item.participateCount + '次跟团' }}</v>
                                </v>
                                <v class="g4x">
                                    <v class="g4y" v-for="(goodsPic, index1) in item.goodsPicList" :key="index1">
                                        <j>
                                            <a mode="aspectFill" resizeWidth="318" :src="goodsPic.picUrl" vClass="e_"></a>
                                        </j>

                                        <a src="wx/ea43" vClass="g4z" v-if="goodsPic.type === 1"></a>
                                    </v>
                                </v>
                            </v>
                        </e>
                    </v>
                </v>
                <e useNew log="9667643" v-if="feedsList && feedsList.length > 0">
                    <v @tap.native="ZL($event, { log: '9667643' })" class="fqv" data-log="9667643">
                        查看团长更多好货
                        <a src="wx/2afb" vClass="g40"></a>
                    </v>
                </e>
                <t :deltaHeight="36"></t>
            </v>
            <c @close="ZM" closeType="act" v-if="showCouponDialog">
                <v class="kk">
                    <v class="g41"></v>
                    <v class="g42">
                        <v class="bq9">
                            恭喜获得共计
                            <text class="ara">{{ couponPackAmount }}</text>
                            <text>元</text>
                            免单券
                        </v>
                        <v class="akd" v-for="(item, index) in couponList" :key="index">
                            <v class="g43">
                                <text>¥</text>
                                {{ item.discountAmountYuan }}
                            </v>

                            <v class="jn">
                                <v class="ko">
                                    <block v-if="item.couponType === 0">无门槛</block>
                                    <block v-else>满{{ item.minAmountYuan }}可用</block>
                                </v>
                                <v class="kp">{{ item.expireTime }}后过期</v>
                            </v>

                            <v class="a8b">x{{ item.couponNum }}</v>
                        </v>
                        <v class="g44">该团长全部团购可用,「个人中心-优惠券」查看</v>
                        <e useNew log="9667592">
                            <v @tap.native="ZL($event, { log: '9667592' })" class="ahu" data-log="9667592"></v>
                        </e>
                    </v>
                </v>
            </c>
            <c @close="ZN" closeType="act" v-if="showAssistDialog">
                <v class="g45">
                    <v class="g46">
                        <j externalClass="g47" :src="inviteUserInfo.avatar"></j>
                        <a src="wx/6516" vClass="g48"></a>
                    </v>
                    <e useNew log="9667598">
                        <v @tap.native="ZO($event, { log: '9667598' })" class="g49" data-log="9667598">
                            <v class="akg g4q">
                                最高¥
                                <text>{{ couponPackAmount }}</text>
                            </v>
                        </v>
                    </e>
                </v>
            </c>
            <c @close="ZR" closeType="act" v-if="showWantToFreeDialog">
                <v class="g4_">
                    <v class="g4-">
                        <j externalClass="g5a" :src="inviteUserInfo.avatar"></j>
                        <a src="wx/a941" vClass="g5b"></a>
                    </v>
                    <v @tap.native="ZP" class="g5c">
                        <v class="g5d">
                            <v class="ewd">
                                <text>¥</text>
                                {{ couponPackAmount }}
                            </v>
                            <v class="g5e">
                                <v class="ewa">已领取</v>
                                <v class="ewe">免单津贴</v>
                            </v>
                        </v>
                    </v>
                    <e useNew @onImpr="ZT">
                        <v class="g5f">
                            <text>{{ countThreeSecond }}s</text>
                            后自动跳转至团购详情页
                        </v>
                    </e>
                </v>
            </c>
            <c @close="ZQ" closeType="act" v-if="showEndDialog">
                <v class="end-dialog">
                    <v @tap.native="ZL($event, { log: '9667600' })" class="g5g" data-log="9667600">
                        <v class="akg g4r">
                            最高¥
                            <text>{{ couponPackAmount }}</text>
                        </v>
                    </v>
                    <e useNew @onImpr="ZT($event, { log: '9667600' })" data-log="9667600">
                        <v class="g5f">
                            <text>{{ countThreeSecond }}s</text>
                            后自动跳转至团长主页
                        </v>
                    </e>
                </v>
            </c>
            <c @close="ZS" closeType="inner" v-if="showRuleDialog">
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
        </r>
    </view>
</template>

<script>
var s = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../c');
var e = [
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
(0, t.f_)({
    pageProperties: i.$,
    behaviors: [],
    initProperties: {
        countDownId: 0
    },
    data: {
        orderFreeMissionSn: '',
        assistOrderFreeSn: '',
        activityNo: '',
        activityTitle: '',
        status: 0,
        couponPackAmount: '',
        totalRewards: 0,
        sentRewards: 0,
        assistCnt: 0,
        assistType: 0,
        couponList: [],
        assistAvatarList: [],
        isLessThan24: false,
        startTime: 0,
        endTime: 0,
        serverTime: Date.now(),
        ownerUserInfo: {},
        inviteUserInfo: {},
        isSelf: false,
        isEnd: false,
        isAssistSuccess: false,
        diffAssistant: 0,
        hasAssist: false,
        awardRecordList: [],
        showCouponDialog: false,
        showAssistDialog: false,
        showWantToFreeDialog: false,
        showEndDialog: false,
        showAssistBtn: false,
        showRuleDialog: false,
        countThreeSecond: 3,
        showHeaderInfo: true,
        showPageData: false
    },
    methods: {
        onSign() {
            this.initData();
        },
        initData: (0, t._)(function () {
            var that = this;
            that.$showLoading();
            return (0, t.f)(that.ZH().catch(t.e), function () {
                return (0, t.f)(that.ZI(true).catch(t.e), function () {
                    that.$hideLoading();
                    that.ZJ();
                    that.lD();
                });
            });
        }),
        onUnload() {
            if (this.countDownId) {
                clearInterval(this.countDownId);
            }
        },
        ZH: (0, t._)(function () {
            var that = this;
            var { parent_order_sn: i, assist_order_free_sn: e, order_free_mission_sn: a, is_need_start: o } = that.$query;
            that.s({
                orderFreeMissionSn: a
            });
            return (0, t.D)(function () {
                if (o && !a) {
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gameplay/assist_order_free/cus/assist_mission/start',
                                $c: true,
                                data: {
                                    assist_order_free_sn: e,
                                    parent_order_sn: i
                                }
                            })
                            .catch(t.e),
                        function (t) {
                            var { result: i } = t || {};
                            if (null == i ? void 0 : i.missionSn) {
                                that.s({
                                    orderFreeMissionSn: null == i ? void 0 : i.missionSn
                                });
                            }
                        }
                    );
                }
            });
        }),
        ZI: (0, t._)(function (i) {
            if (void 0 === i) {
                i = false;
            }
            var that = this;
            var { orderFreeMissionSn: a } = that;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/assist_order_free/cus/assist_mission/query',
                        $c: true,
                        data: {
                            mission_sn: a
                        }
                    })
                    .catch(t.e),
                function (a) {
                    if (null == a ? void 0 : a.result) {
                        var {
                            assistOrderFreeBaseInfoVo: o,
                            missionAssistantUserList: r,
                            ownerUserInfo: n,
                            inviteUserInfo: c,
                            assistMissionVo: u,
                            assistUserResultVo: d
                        } = a.result;
                        var { assistOrderFreeSn: l, activityNo: h, activityTitle: p, startTime: _, endTime: m, status: v, inviteConfig: w, assistConfig: f } = o || {};
                        var { couponPackAmount: g, totalRewards: D, sentRewards: T, couponList: A } = (null == w ? void 0 : w.couponPack) || {};
                        var { assistCnt: I, assistType: y } = f || {};
                        var { currentAssistant: S, targetAssistant: $ } = u || {};
                        var { hasAssist: k } = d || {};
                        var Z = (A || []).reduce((i, e) => {
                            var { discountAmount: a, minAmount: o, expireTime: r } = e;
                            i[a]
                                ? (i[a].couponNum = i[a].couponNum + 1)
                                : (i[a] = s(
                                      s({}, e),
                                      {},
                                      {
                                          couponNum: 1,
                                          discountAmountYuan: t.N.price(a, 100),
                                          minAmountYuan: t.N.price(o, 100),
                                          expireTime: t.N.formatTime(r / 1000, 'YYYY/MM/dd hh:mm')
                                      }
                                  ));
                            return i;
                        }, {});
                        var N = Object.values(Z).sort((s, t) => t.discountAmount - s.discountAmount);
                        var L = (0, t.am)();
                        var R = (0, t.ae)() === c.userNo;
                        var M = !!$ && $ === S;
                        var b = 2 === v || L >= m || T >= D;
                        var F = {};
                        R && M && i
                            ? (F.showCouponDialog = true)
                            : !R && i && (b ? (F.showEndDialog = true) : M || k ? M && (F.showWantToFreeDialog = true) : (F.showAssistDialog = true));
                        var P = new Array(I).fill('').map((s, t) => (null == r ? void 0 : r[t]) || {});
                        that.s(
                            s(
                                s(
                                    {
                                        assistOrderFreeSn: l,
                                        activityNo: h,
                                        activityTitle: p,
                                        status: v,
                                        couponPackAmount: t.N.price(g, 100),
                                        totalRewards: D,
                                        sentRewards: T,
                                        assistCnt: I,
                                        assistType: y,
                                        couponList: N,
                                        assistAvatarList: P,
                                        isLessThan24: m - L < 86400000,
                                        startTime: _,
                                        endTime: m,
                                        serverTime: L,
                                        ownerUserInfo: n,
                                        inviteUserInfo: c,
                                        isSelf: R,
                                        isEnd: b,
                                        isAssistSuccess: M,
                                        diffAssistant: $ - S,
                                        hasAssist: k
                                    },
                                    F
                                ),
                                {},
                                {
                                    showAssistBtn: !(R || b || M || k),
                                    showPageData: true
                                }
                            )
                        );
                    }
                }
            );
        }),
        ZJ: (0, t._)(function () {
            var that = this;
            var { ownerUserInfo: i } = that;
            if (null == i ? void 0 : i.userNo) {
                return (0, t.f)(
                    that.$baseRequest({
                        url: '/api/ktt_group/activity_feeds/query_hot_feeds',
                        $c: true,
                        data: {
                            owner_user_no: i.userNo,
                            page_number: 1,
                            page_size: 10
                        }
                    }),
                    function (i) {
                        var { result: { activityFeedList: e = [] } = {} } = i;
                        var a = e.map(function (s) {
                            if (void 0 === s) {
                                s = {};
                            }
                            var i = t.N.price(s.goodsMaxPrice, 100);
                            var e = t.N.price(s.goodsMinPrice, 100);
                            s.price = s.goodsMinPrice === s.goodsMaxPrice ? i : e + '~' + i;
                            return s;
                        });
                        that.s({
                            feedsList: a
                        });
                    }
                );
            }
        }),
        ZK(s) {
            var { log: i, activityNo: e } = (0, t.g)(s);
            if (i) {
                this.$click({
                    page_el_sn: i
                });
            }
            (0, t.O)({
                url: t.L.activity,
                params: {
                    collection_activity_no: e,
                    _x_rec_universal_src: '113'
                }
            });
        },
        ZL(s) {
            var { log: i } = (0, t.g)(s);
            if (i) {
                this.$click({
                    page_el_sn: i
                });
            }
            this.ZM();
            var { ownerUserInfo: e } = this;
            (0, t.O)({
                url: t.L.captain,
                params: {
                    user_no: e.userNo || ''
                }
            });
        },
        ZM() {
            this.s({
                showCouponDialog: false
            });
        },
        ZN() {
            this.s({
                showAssistDialog: false
            });
        },
        ZO: (0, t.bM)(
            (0, t._)(function (s) {
                var that = this;
                var { log: e } = (0, t.g)(s);
                if (e) {
                    that.$click({
                        page_el_sn: e
                    });
                }
                var { orderFreeMissionSn: a } = that;
                return (0, t.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gameplay/assist_order_free/cus/assist_mission/process',
                            $c: true,
                            $e: true,
                            data: {
                                mission_sn: a
                            }
                        })
                        .catch((s) => {
                            var { errorCode: t, errorMsg: e } = s || {};
                            260996009 === t
                                ? that.s({
                                      showAssistDialog: false,
                                      showEndDialog: true
                                  })
                                : that.$showToast({
                                      title: e || '请稍后再试～'
                                  });
                        }),
                    function (s) {
                        return (0, t.D)(function () {
                            if (null == s ? void 0 : s.result) {
                                return (0, t.f)(
                                    (0, t.aj)({
                                        title: '助力成功'
                                    }),
                                    function () {
                                        that.s({
                                            showAssistDialog: false,
                                            hasAssist: true
                                        });
                                        that.navToActivity();
                                    }
                                );
                            }
                        });
                    }
                );
            })
        ),
        navToActivity() {
            var { activityNo: s } = this;
            this.$addNextShowCallback(() => {
                this.ZI();
            });
            (0, t.O)({
                url: t.L.activity,
                params: {
                    collection_activity_no: s,
                    _x_rec_universal_src: '113'
                }
            });
        },
        ZP() {
            this.$click({
                page_el_sn: 9667599
            });
            this.ZR();
            this.navToActivity();
        },
        ZQ() {
            this.s({
                showEndDialog: false
            });
            if (this.countDownId) {
                clearInterval(this.countDownId);
            }
        },
        lD: (0, t._)(function () {
            var that = this;
            var { assistOrderFreeSn: a } = that;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/assist_order_free/bis/award_bubble/query',
                        $c: true,
                        data: {
                            assist_order_free_sn: a
                        }
                    })
                    .catch(t.e),
                function (a) {
                    if (null == a ? void 0 : a.result) {
                        var { awardRecordList: o } = a.result;
                        var r = (o || []).map((i) =>
                            s(
                                s({}, i),
                                {},
                                {
                                    awardTime: (0, t.ao)(i.awardTime)
                                }
                            )
                        );
                        that.s({
                            awardRecordList: r.length ? r : e
                        });
                    }
                }
            );
        }),
        onShareAppMessage() {
            var { orderFreeMissionSn: s, assistOrderFreeSn: i } = this;
            return this.$share({
                defaultShareInfo: {
                    title: '我正在领免单，请求助力，就差你了～',
                    path: t.L.luckyOrderToC,
                    params: {
                        assist_order_free_sn: i,
                        order_free_mission_sn: s
                    },
                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/9d4f.png.slim.png'
                }
            });
        },
        ZR() {
            this.s({
                showWantToFreeDialog: false
            });
            if (this.countDownId) {
                clearInterval(this.countDownId);
            }
        },
        ZS() {
            this.s({
                showRuleDialog: !this.showRuleDialog
            });
        },
        ZT() {
            var { showWantToFreeDialog: s, showEndDialog: t } = this;
            this.$impr({
                page_el_sn: s ? 9667599 : 9667600
            });
            this.s({
                countThreeSecond: 3
            });
            if (this.countDownId) {
                clearInterval(this.countDownId);
            }
            this.countDownId = setInterval(() => {
                this.countThreeSecond > 0
                    ? this.s({
                          countThreeSecond: this.countThreeSecond - 1
                      })
                    : (clearInterval(this.countDownId), s ? (this.ZR(), this.navToActivity()) : t && (this.ZQ(), this.ZL()));
            }, 1000);
        },
        ZU() {
            this.$click({
                page_el_sn: 9667589
            });
        },
        ZV() {
            this.$click({
                page_el_sn: 9667595
            });
        },
        showHeaderChange(s) {
            var { show: i } = (0, t.g)(s);
            this.s({
                showHeaderInfo: !i
            });
        }
    }
});
</script>
<style>
.bhv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/21cb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    margin: 0 auto;
    padding-left: 124rpx;
    width: 320rpx;
}
.bhv,
.bhv .g4e {
    align-items: center;
    display: flex;
    height: 44rpx;
}
.bhv .g4e {
    justify-content: center;
    width: 192rpx;
}
.bhv .g4e .a48 {
    border-radius: 4rpx;
    height: 28rpx;
    width: 28rpx;
}
.bhv .g4e .fu- {
    color: #fff;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 6rpx;
    max-width: 132rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bww {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9f8a.png.slim.png');
    background-size: cover;
    height: 1076rpx;
    padding-top: 330rpx;
    position: relative;
    width: 750rpx;
}
.bww,
.bww .b7f {
    background-position: 50%;
    background-repeat: no-repeat;
}
.bww .b7f {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bbd8.png.slim.png');
    background-size: contain;
    height: 40rpx;
    position: absolute;
    right: 0;
    top: 266rpx;
    width: 72rpx;
    z-index: 11;
}
.bww .g4f {
    opacity: 0.5;
}
.bww .b91 {
    flex-direction: column;
    height: 216rpx;
}
.bww .b91,
.bww .b91 .a35 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.bww .b91 .a35 {
    margin-bottom: 14rpx;
}
.bww .b91 .a35 .g4g {
    border: 2rpx solid #fff;
    border-radius: 8rpx;
    height: 38rpx;
    width: 38rpx;
}
.bww .b91 .a35 .g4h {
    color: #151516;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.bww .b91 .avk {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-bottom: 12rpx;
}
.bww .b91 .avk .g4i {
    height: 4rpx;
    margin: 0 8rpx;
    width: 30rpx;
}
.bww .b91 .avk ._n {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/504a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    color: #ff1919;
    display: flex;
    font-family: ktt-number;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    line-height: 1;
    width: 40rpx;
}
.bww .b91 .avk ._p {
    color: #ff1919;
    font-size: 32rpx;
    line-height: 1;
    padding-bottom: 4rpx;
    text-align: center;
    width: 18rpx;
}
.bww .b91 .avk .c7y {
    color: #ff1919;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.bww .b91 .dh {
    color: #ff1919;
    font-family: ktt-number;
    font-size: 104rpx;
    line-height: 1;
    text-align: center;
}
.bww .b91 .dh text {
    font-size: 84rpx;
    font-weight: 700;
    line-height: 1;
}
.bww .b91 .ahb {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
    line-height: 1;
    margin-bottom: 12rpx;
}
.bww .b91 .ahb .g4j {
    height: 6rpx;
    margin: 0 8rpx;
    width: 30rpx;
}
.bww .b91 .g4k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d5da.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 96rpx;
    position: relative;
    width: 454rpx;
}
.bww .g4l {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 68rpx;
}
.bww .g4l .g4m:not(:first-child) {
    margin-left: 20rpx;
}
.bww .g4l .g4n {
    border: 2rpx solid #fff;
    border-radius: 50%;
    height: 88rpx;
    width: 88rpx;
}
.bww .g4l .g4o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7fa3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 88rpx;
    width: 88rpx;
}
.bww .g4p {
    color: #fff;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 18rpx;
    text-align: center;
}
.bww .g4p text {
    color: #ff6;
}
.bww .gx {
    display: block;
    height: 172rpx;
    margin: 76rpx auto 0;
    width: 674rpx;
}
.bww .nw {
    height: 42rpx;
    left: 24rpx;
    position: absolute;
    top: 800rpx;
    width: 360rpx;
    z-index: 11;
}
.bww .nw .blr {
    align-items: center;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 32rpx;
    display: inline-flex;
    height: 42rpx;
    padding: 0 12rpx 0 2rpx;
}
.bww .nw .blr .bls {
    border-radius: 50%;
    height: 38rpx;
    width: 38rpx;
}
.bww .nw .blr .blt {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 22rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.bww .nw .blr .blt text {
    color: #ff6;
}
.bww .nw .blr .blt .g4 {
    margin-right: 6rpx;
    max-width: 100rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.akg {
    align-items: center;
    background: linear-gradient(144deg, #ff7919, #ff0d21);
    border-radius: 18rpx 18rpx 18rpx 0;
    color: #fff;
    display: inline-flex;
    font-size: 24rpx;
    font-weight: 700;
    height: 36rpx;
    left: 266rpx;
    padding: 0 8rpx;
    position: absolute;
    top: 12rpx;
    z-index: 9;
}
.akg text {
    font-family: ktt-number;
    font-size: 26rpx;
    font-weight: 400;
}
.akg.g4q {
    left: 332rpx;
    top: 196rpx;
}
.akg.g4r {
    left: 332rpx;
    opacity: 0.5;
    top: 182rpx;
}
.vc {
    background: linear-gradient(180deg, #fff 8%, #f0f0f0 21%);
    border-radius: 16rpx 16rpx 0 0;
    margin-top: -32rpx;
    position: relative;
    z-index: 11;
}
.vc.g4s {
    margin-top: -80rpx;
}
.vc .dy {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 40rpx;
    position: relative;
}
.vc .dy::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0146.png.slim.png');
    margin-right: 8rpx;
}
.vc .dy::after,
.vc .dy::before {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 2rpx;
    width: 40rpx;
}
.vc .dy::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5448.png.slim.png');
    margin-left: 8rpx;
}
.vc .dy .j {
    max-width: 260rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.vc .abe {
    background-color: #fff;
    border-radius: 16rpx;
    line-height: 1;
    margin: 0 auto 20rpx;
    padding: 24rpx;
    position: relative;
    width: 702rpx !important;
}
.vc .abe.g4t {
    background-clip: padding-box, border-box;
    background-image: linear-gradient(#fff, #fff), linear-gradient(rgba(0, 0, 0, 0.03), transparent);
    background-origin: padding-box, border-box;
    border: 2rpx solid transparent;
}
.vc .abe .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    margin-bottom: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.vc .abe .g4u {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 20rpx;
}
.vc .abe .g4u .left {
    display: flex;
}
.vc .abe .g4u .left .ep {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 700;
}
.vc .abe .g4u .left .ep .ka {
    font-size: 44rpx;
}
.vc .abe .g4u .g4w {
    color: #9c9c9c;
    font-size: 24rpx;
}
.vc .abe .g4x {
    display: flex;
    justify-content: space-between;
}
.vc .abe .g4x .g4y {
    height: 212rpx;
    position: relative;
    width: 212rpx;
}
.vc .abe .g4x .g4y .e_ {
    border-radius: 4rpx;
    height: 212rpx;
    width: 212rpx;
}
.vc .abe .g4x .g4y .g4z {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
    z-index: 1;
}
.fqv {
    align-items: center;
    color: #07c160;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 16rpx;
    padding: 16rpx 0;
}
.fqv .g40 {
    height: 36rpx;
    width: 20rpx;
}
.kk,
.kk .g41 {
    position: relative;
}
.kk .g41 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cf49.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 214rpx;
    width: 582rpx;
    z-index: 11;
}
.kk .g42 {
    align-items: center;
    background: linear-gradient(180deg, #fff1d6, #fff 20%);
    border-radius: 48rpx;
    display: flex;
    flex-direction: column;
    margin-top: -62rpx;
    padding-top: 80rpx;
    width: 580rpx;
}
.kk .g42 .bq9 {
    color: #151516;
    font-size: 44rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 14rpx;
}
.kk .g42 .bq9 text {
    color: #ff1919;
}
.kk .g42 .bq9 .ara {
    font-family: ktt-number;
    font-size: 68rpx;
    font-weight: 400;
    line-height: 1;
}
.kk .g42 .akd {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/95e4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    height: 120rpx;
    margin-top: 10rpx;
    position: relative;
    width: 516rpx;
}
.kk .g42 .akd .g43 {
    color: #ff1919;
    font-family: ktt-number;
    font-size: 60rpx;
    line-height: 1;
    text-align: center;
    width: 204rpx;
}
.kk .g42 .akd .g43 text {
    font-size: 40rpx;
    font-weight: 700;
}
.kk .g42 .akd .jn {
    padding-left: 28rpx;
}
.kk .g42 .akd .jn .ko {
    color: #fff;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.kk .g42 .akd .jn .kp {
    color: #fff;
    font-size: 20rpx;
    line-height: 1;
    margin-top: 10rpx;
    opacity: 0.8;
}
.kk .g42 .akd .a8b {
    align-items: center;
    background: rgba(255, 34, 34, 0.12);
    border-radius: 0 0 8rpx 0;
    color: #ff1919;
    display: inline-flex;
    font-size: 24rpx;
    font-weight: 700;
    height: 34rpx;
    justify-content: center;
    left: 4rpx;
    line-height: 1;
    position: absolute;
    top: 8rpx;
    width: 50rpx;
}
.kk .g42 .g44 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 20rpx;
}
.kk .g42 .ahu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0a13.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 194rpx;
    width: 580rpx;
}
.g45 .g46 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.g45 .g46 .g47 {
    border: 1px solid #fff;
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.g45 .g46 .g48 {
    height: 82rpx;
    margin-left: 10rpx;
    width: 486rpx;
}
.g45 .g49 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/41d3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 638rpx;
    position: relative;
    width: 582rpx;
}
.g4_ .g4- {
    align-items: center;
    display: flex;
    justify-content: center;
}
.g4_ .g4- .g5a {
    border: 2rpx solid #fff;
    border-radius: 8rpx;
    height: 80rpx;
    width: 80rpx;
}
.g4_ .g4- .g5b {
    height: 92rpx;
    margin-left: 10rpx;
    width: 386rpx;
}
.g4_ .g5c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3ccd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 638rpx;
    margin-top: 6rpx;
    padding-top: 180rpx;
    width: 582rpx;
}
.g5d {
    align-items: center;
    display: flex;
    justify-content: center;
}
.g5d .ewd {
    color: #ff1919;
    font-family: ktt-number;
    font-size: 104rpx;
    line-height: 1;
}
.g5d .ewd text {
    font-size: 84rpx;
    line-height: 1;
}
.g5d .g5e {
    margin-left: 4rpx;
}
.g5d .g5e .ewa {
    align-items: center;
    background: linear-gradient(144deg, #ff7919, #ff0d21);
    border-radius: 18rpx 18rpx 18rpx 0;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    font-weight: 700;
    height: 36rpx;
    justify-content: center;
    width: 92rpx;
}
.g5d .g5e .ewe {
    color: #ff1919;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 8rpx;
}
.g5f {
    color: #fff;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 32rpx;
    text-align: center;
}
.g5f text {
    color: #ff6;
}
.g5g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4a39.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 624rpx;
    position: relative;
    width: 582rpx;
}
.g5h {
    padding: 8rpx 0;
}
.b- {
    align-items: center;
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8242.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border: none;
    display: flex;
    height: 172rpx;
    justify-content: center;
    margin: 76rpx auto 0;
    width: 674rpx;
}
.b-::after {
    content: none;
}
.b-.g5i {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/607f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin: -8rpx auto 0;
    position: relative;
    width: 138rpx;
}
.b-.g5i::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 10rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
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
