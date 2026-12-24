<template>
    <view>
        <r style="display: contents">
            <el enableScrollTop usePlace title="已扣款订单"></el>
            <v class="be5">
                <v class="lq">
                    <v>以下订单未按承诺时间发货，已按约定执行扣款</v>
                    <v @tap.native="readKttStarPaneltyProtocol($event, { type: DATA_TYPE.PROTOCOL })" class="gun" :data-type="DATA_TYPE.PROTOCOL">查看协议</v>
                </v>
                <v class="aj6">
                    <v class="ub" v-if="deductionList.length > 0">
                        <s @loadMore="loadMoreDeductionList" :hasMore="hasMore" :loading="isFetching" :noMoreText="orderList.length > 0 ? '没有更多了' : ''" :rootMargin="1000">
                            <block v-for="(item, idx) in deductionList" :key="idx">
                                <u5
                                    @enter="enterDate"
                                    @leave="leaveDate"
                                    @selectedDate="dateSelect"
                                    :first="idx == 0"
                                    :record="item"
                                    :topHeight="kttHeader.navBarHeightRpx"
                                    v-if="item.showDateStr"
                                ></u5>

                                <u4 class="deduction-item-wrapper" :item="item"></u4>
                            </block>
                        </s>
                    </v>
                    <v class="ub" v-else>
                        <u5 first @selectedDate="dateSelect" :record="todaySelect" :topHeight="kttHeader.navBarHeightRpx"></u5>
                        <v class="tt">
                            <bw bottomMarginRatio="0" hintText="暂无扣款记录" type="order"></bw>
                        </v>
                    </v>
                </v>
                <v class="ftc">
                    <t></t>
                </v>
                <v class="fe">
                    <v @tap.native="openExportDateSelector" class="f4n">导出已扣款订单</v>
                    <t></t>
                </v>
            </v>
            <c @close="handleHideDialog" closeType="inner" v-if="dialogVisible">
                <v class="cl8">
                    <v class="cj">{{ curDialogData.title }}</v>
                    <scroll-view scrollY class="o">
                        <text>{{ curDialogData.content }}</text>
                    </scroll-view>
                    <button @tap="handleHideDialog" class="cl9">{{ curDialogData.btnText }}</button>
                </v>
            </c>
            <rd
                @confirm="handleExportDateSelect"
                @hide="closeExportDateSelector"
                confirmBtnText="导出到邮箱"
                dateItemActiveClass="guq"
                dateItemClass="gup"
                :defaultDateOptions="dateOptions"
                :show="showExportDateSelector"
                :validRules="dateValidRules"
            ></rd>
            <cy @close="closeExportDialog" @submit="submitEmail" exportType="PENALTY_ORDER" v-if="showExportDialog"></cy>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var n = require('../../../c');
var a = require('../../$/a5');
var i = require('../../c');
var s = require('../../$/cq');
var o = {
    url: '/api/ktt_penalty/query/list',
    method: 'POST',
    $c: true,
    $s: true
};
var r = function (e, t) {
    if (void 0 === e) {
        e = Date.now();
    }
    if (void 0 === t) {
        t = 'YYYY年MM月dd日';
    }
    return n.N.formatTime(e / 1000, t);
};
var c = function (e) {
    if (void 0 === e) {
        e = {};
    }
    var n = e.penaltySuccessTime ? r(+e.penaltySuccessTime, 'YYYY/MM/dd') : e.penaltySuccessTime;
    var a = (e.orderInfo || {}).promiseShippingTime ? r(+((e.orderInfo || {}).promiseShippingTime || 0), 'YYYY/MM/dd hh:mm:ss') : (e.orderInfo || {}).promiseShippingTime;
    var i = (e.orderInfo || {}).shippingTime ? r(+((e.orderInfo || {}).shippingTime || 0), 'YYYY/MM/dd hh:mm:ss') : '仍未发货';
    var s = r(+(e.penaltySuccessTime || 0), 'YYYY/MM/dd hh:mm:ss');
    return t(
        t({}, e),
        {},
        {
            penaltySuccessTimeStr: n,
            promiseShippingTimeStr: a,
            shippingTimeStr: i,
            deductionTimeStr: s
        }
    );
};
var d = {
    PROTOCOL: 4
};
var l = e({}, d.PROTOCOL, {
    title: '快团团明星团活动规则',
    content:
        '1总则\n    1.1为指导、规范供货团长（本规则中或称“明星团长”）报名、参加明星团活动（以下简称“活动”），保证活动正常有序进行，保障快团团及快团团团员的合法权益，特制定本规则。\n    1.2本规则是《快团团用户服务协议》的重要组成部分，适用于报名、参加明星团活动的明星团长，本规则未尽事宜，以《快团团用户服务协议》的约定为准。\n    1.3定义\n    1.3.1团品，是指明星团长实际参与明星团活动的商品，以明星团长在活动中提交申请并实际参与的商品为准。\n    1.3.2明星团活动，是指明星团长申请报名参与且经审查符合活动参与条件后，在快团团指定资源位或官方群等渠道发布团品的活动。快团团有权根据明星团长过往开团记录以及团品的类型等单方决定发布渠道。\n    1.3.3官方群，是指由快团团官方运营的微信群，包括但不限于官方帮卖群、官方母婴群、官方核心帮卖群等，明星团长具体可加入的群以快团团官方邀请为准。\n    1.4快团团在此特别提醒明星团长认真阅读本规则中的各条款（尤其以加粗下划线显示的内容），明星团长点击“我已阅读并同意，提交”按钮（前述按钮的具体表述可能会做适当调整，具体以页面展示为准）或明星团长实际参与明星团活动的即视为同意并接受本规则约束。\n    1.5明星团长理解本活动投入了大量人力成本、运营成本、技术开发维护成本、管理成本等，快团团有权根据活动实际运行情况、团员反馈、策略调整、风险判断等因素，对本规则进行调整或修改，明星团长继续参与活动的，则视为同意变更后的规则。\n    1.6快团团有权根据自身业务安排及活动开展情况随时取消本活动，无需承担任何责任。\n    2资格要求及证明文件\n    2.1资格要求。明星团长保证具有参与活动所需的行为能力及所有必要的资质和授权，保证其使用快团团小程序发起、组织团购不受任何限制，不会因此导致快团团、快团团其他用户（如团员或帮卖团长）及/或其他主体利益受损。\n    2.2证明文件及信息提交。为报名和参与活动所需，快团团有权要求明星团长根据其要求提供必要的证明文件及信息（如个人基本介绍或履历等，具体以快团团要求为准），并确保前述证明及信息真实、有效。基于快团团业务模式的特点，明星团长进一步同意为推广所需向帮卖团长或其他快团团用户展示其提供的证明文件或信息。\n    2.3证明文件及信息变更的通知。明星团长参与活动期间内，上述相关证明文件或信息发生任何变更，明星团长都应及时通知快团团并做相应更新。\n    3团品发布\n    3.1团品发布审核。成功报名本活动的团长，应在团品发布前3天（根据不同品类，前述时间可能会有所调整，具体以快团团要求为准）提供团品相关信息（见2.2条，具体以快团团要求为准）至快团团处进行备案，快团团有权根据团长过往开团情况，团品信息（如库存、市场受欢迎度）等综合独立判断是否准予团长发布该团品。未经快团团准许，团长不得发布任何团品，且发布当日不得临时新增团品。\n    3.2生鲜类寄样。团长如发起生鲜类食品团购的，包括但不限于水产肉类、新鲜蔬果、熟食、初级农产品等，快团团有权在团品发布前要求团长按快团团通知的寄样规则寄送样品给快团团。团长应确保向团员实际提供的商品与团长向快团团寄送的样品一致。\n    3.3官方母婴群发布限制。官方母婴群仅支持发布母婴类团品，被邀请入群的明星团长入群后仅可发布母婴类团品。如对团品类型存疑可咨询快团团工作人员。\n    3.4如实描述。明星团长发布团品时保证如实描述团品基本属性、产地、性能、规格、等级、有效期限、数量、瑕疵等有关商品信息，如存在需特别注意的事项、情况，明星团长应在团品标题、名称中进行重点标注。需特别注意的事项，包括但不限于团品在发布时已超过保质期一半的时间，外观、性质存在瑕疵或其他特殊情况，使用中的注意事项以及需特别提示的售后规则等。\n    4团品交付\n    4.1按约发货保证。明星团长承诺严格遵守诚实信用原则，按约履行发货义务，保障团员及/或帮卖团长体验，不从事任何违规发货行为。“发货”是指明星团长在发货时限内上传已支付团购订单真实有效的物流单号，且对应的单号物流信息应在发货时限内显示已揽件。\n    4.2发货时限。团品的默认发货时限为72小时，自团购订单完成支付时起算，如团长选择承诺更短的发货时限（24小时/48小时），则以其在快团团管理后台选择的发货时限为准。\n    4.3预售禁止。明星团长不得在快团团系统选择24/48/72小时的发货承诺时效后，在团购标题、团购详情等团购信息页面标注更长的发货时限，或为发货时限附加其他限制条件。\n    4.4违规处理规则\n    快团团有权根据《快团团用户服务协议》以及本规则，对明星团长的违规发货行为进行判定和处理。违规发货情形包括但不限于：\n    4.4.1延迟发货的处理\n    （1）延迟发货：明星团长未在发货时限内完成发货，即明星团长未在发货时限内上传已成交团购订单对应的真实物流单号至快团团，或虽然上传了物流单号，但其上传的物流单号在发货时限内未显示揽件信息的，则快团团有权将该订单自动标识为延迟发货订单。\n    （2）延迟发货订单的处理。明星团长发生延迟发货的，快团团有权从团长快团团账户余额（包括货款、保证金等，下同）中扣除对应的赔付金，并有权将同等金额以现金券形式发放给延迟发货订单所对应的团员。赔付标准统一为3元/单。\n    （3）快团团按照4.4.1（2）对明星团长延迟发货行为作出处理的同时，有权视情况对明星团长账户余额采取限制提现措施，直至全部延迟发货订单完成真实发货或退款成功，或快团团判断暂无其他风险。\n    （4）快团团依据本条规定对相关延迟发货订单作出处理，并不免除明星团长的发货义务，无论快团团是否已经实际从明星团长账户余额扣收赔付金并赔付给对应的团员，明星团长都应继续履行就相关延迟发货订单的发货义务。\n    4.4.2违反无痕发货的处理\n    （1）无痕发货：是指明星团长应确保面单以及包裹本身不得含有任何导致与团员建立联系的信息，亦不得从事任何与团员直接或间接进行联系的行为，包括但不限于以下情形：\n    a)物流面单、发货信息、产品包装、购物小票上不得出现明星团长相关的任何信息，包括但不限于明星团长的真实姓名、快团团账户名（包括简称）、微信昵称、微信二维码、真实手机号、明星团长组织或发起的任一团信息等信息，亦不得出现任何其他平台或渠道的信息、二维码等；\n    b)包装上或包装内不得夹带发票、好评卡、发货单和售后卡等可能透露明星团长信息、联系方式的物料；\n    c)明星团长不得给团员打电话、发送发货短信、营销短信或建立任何其他联系；\n    d)明星团长应采用脱敏手机号（如100****0000）进行发货，若发件人的联系方式是未经脱敏的手机号，明星团长应要求对应人员关闭前述手机号码的微信及其他联系渠道的搜索功能。\n    （2）违反无痕发货行为的处理。明星团长违反无痕发货的，快团团有权取消该团长参与明星团活动的资格。\n    5团品质量保证\n    5.1总体要求。明星团长保证团品符合《中华人民共和国产品质量法》等法律法规、规章、相关标准、本规则约定及《快团团用户服务协议》之规定（包括但不限于安全性，功能材质、标识标志、外观、包装与描述符合性等）。\n    5.2正品保证。明星团长必须保证团品来源真实、合法，未侵犯他人商标专用权、专利权、著作权或其他合法权益，不存在伪造团品产地，伪造或冒用他人厂名、厂址、认证标志、质量标志、名优标志、包装装潢等行为。\n    5.3品质保证。明星团长必须保证所有团品清洁、整齐、包装完好、适宜销售。团品属于国家强制性产品认证类目的，应当符合认证要求。凡有保质期的团品，在送达团员订单指定收货地时均在保质期内。对于临近保质期的团品，明星团长应在团品页面的显著位置作出说明。\n    5.4有限责任。明星团长理解并清楚，快团团小程序作为一款可供团长发起或组织团购的工具，存在海量用户、商品及信息，且相关信息与实物相分离，同时因为互联网技术及人力的局限性，快团团无法在事先对团品信息的真实性、合法性、准确性、及时性、有效性等进行审查，快团团要求明星团长提交备案的团品相关文件及信息仅为团品上架排期、分配发布渠道等所需，明星团长应自行承担团品信息非法、不实或超出效期等需承担的一切责任，不得使快团团遭受任何损失。 \n    6售后服务\n    6.1履约保证。为了保障明星团长的售后服务质量，快团团有权在团品发布前一天对明星团长的快团团账户中的一定金额（计算标准为团品发布前七天，帮卖团长帮明星团长卖货产生的订单总金额（不包含退款金额）的10%，最低1万元，最高10万元）采取限制提现措施，作为履约保证金（在本规则中或称“保证金”）。如余额不足的，团长应在接到快团团通知的24小时内及时补足，否则快团团有权取消该次团品发布。如明星团长按承诺完成全部团购订单的履约交付，不存在任何未处理完毕的售后或举报、纠纷，不存在任何违反本规则及《快团团用户服务协议》的行为，快团团有权在团品发布15天后，视情况决定是否对前述保证金（无息）解除限制提现措施。\n    6.2售后承诺。明星团长在开团时应保证在团详情中提前告知帮卖团长及团员售后规则，售后规则应至少包含：发货时间、错发漏发补偿方案以及售后退款流程等信息。若明星团长在团详情中作出其他承诺，也应严格按承诺履约。\n    6.3投诉率保证。团品发布72小时内售后投诉率不得超过5%，投诉率指的是72小时内客服投诉订单量/成交订单总量（不包含退款订单）。明星团长违反此条保证的，快团团有权视情况在短期内（3个月以上）或永久禁止明星团长继续参与本活动。\n    6.4售后处理时限。明星团长应在团员提交售后申请（包括但不限于仅退款、退货退款、换货）或帮卖团长通过团员前述售后申请的48小时内进行处理，如明星团长通过快团团系统选择承诺更短的售后处理时限的（24小时），则以其在快团团后台选择的售后处理时限为准。\n    6.4.1如团长发生售后处理超时的，快团团有权从团长快团团账户余额中扣除对应的赔付金，并有权将同等金额以现金券形式发放给售后处理超时订单所对应的团员。赔付标准统一为3元/单。\n    6.4.2快团团除按照6.4.1对明星团长售后超时行为进行处理外，还有权对订单直接作仅退款处理。\n    7明星团长责任\n    7.1明星团长违反本规则任一条的，应当自行负责处理由此产生的争议、纠纷、处罚、诉讼、仲裁、投诉、索赔等，并承担全部法律责任（包括但不限于赔偿由此给快团团、团员或任何他方造成的全部损失），确保快团团免于承受与此相关的任何索赔、责任追究或损失。同时，快团团有权制止明星团长的违法违约行为，追究明星团长的违约及/或侵权责任，包括但不限于对明星团长采取以下各类措施中的一项或多项：\n    （1） 暂时或永久取消该明星团长活动资格、团品发布权限；\n    （2）部分或全部团品不予通过审核、屏蔽、下架、禁售、删除；\n    （3）部分或全部团品移除资源位或禁止在官方群等指定渠道发布；\n    （4）提高保证金、扣除部分或全部保证金；\n    （5）对相关订单直接作仅退款处理；\n    （6）自该明星团长账户（包括保证金）及待结算款项中直接扣款以冲抵退款、罚款、赔付款及明星团长应付的所有款项或费用；\n    （7）《快团团用户服务协议》及本活动规则规定的其他违规处理措施。\n    7.2明星团长理解并同意，快团团为本活动投入了大量人力成本、运营成本、技术开发维护成本、管理成本等，本规则约定的各项违约处理措施，以及赔付金、处罚或违约金额均为合理计算的快团团及/或第三方损失，明星团长对违约责任约定的合理性有充分理解，不以任何理由主张前述赔付金、罚款或违约金过高而要求调整，如明星团长违约的，承诺放弃向人民法院申请要求调低赔付金或违约金的权利。\n    7.3明星团长同时违反《快团团用户服务协议》及/或其与快团团签订的其他协议、规则的，快团团有权依据相应协议/规则之约定同时另行对明星团长采取相应处理措施。\n    7.4本规则于2022年8月25日最新修订，并于2022年9月1日生效。',
    btnText: '我已阅读并同意该协议',
    dataType: d.PROTOCOL
});
var p = function (e, t) {
    if (void 0 === e) {
        e = Date.now();
    }
    if (void 0 === t) {
        t = 'YYYY年MM月dd日';
    }
    return n.N.formatTime(e / 1000, t);
};
(0, a.p)({
    pageProperties: i.dw,
    mixins: [n.h9, n.gf],
    data: {
        isFetching: false,
        hasMore: true,
        orderList: [],
        deductionList: [],
        penaltyTimeStart: 0,
        penaltyTimeEnd: +new Date(),
        todaySelect: {
            penaltySuccessTimeStr: p((0, n.am)(), 'YYYY/MM/dd'),
            penaltySuccessTime: (0, n.am)()
        },
        DATA_TYPE: d,
        curDialogData: l[d.PROTOCOL],
        curDataType: d.PROTOCOL,
        showExportDateSelector: false,
        dateOptions: [s.D.CUSTOM, s.D.THREE_DAYS, s.D.THIS_WEEK, s.D.LAST_MONTH, s.D.THIS_MONTH],
        dateValidRules: [s.c.IN_90_DAYS],
        showExportDialog: false,
        selectTime: {
            startDate: null,
            endDate: null
        }
    },
    pageNumber: 1,
    penaltyMap: {},
    onLoad() {
        this.initData();
        this.setData({
            todaySelect: c(this.todaySelect)
        });
    },
    initData: (0, n._)(function () {
        this.loadMoreDeductionList();
        return (0, n.f)();
    }),
    loadMoreDeductionList: (0, n._)(function () {
        var e;
        var that = this;
        if (!that.isFetching) {
            that.setData({
                isFetching: true
            });
            return (0, n.n)(
                (0, n.o)(function () {
                    return (0, n.f)(
                        that.$baseRequest(
                            t(
                                t({}, o),
                                {},
                                {
                                    data: {
                                        pageNumber: that.pageNumber,
                                        pageSize: 20,
                                        penaltyTimeEnd: that.penaltyTimeEnd
                                    }
                                }
                            )
                        ),
                        function (t) {
                            var n = ((null === (e = t.result) || void 0 === e ? void 0 : e.list) || []).map(
                                (e) => (
                                    e.penaltySuccessTime && that.penaltyMap[e.penaltySuccessTime]
                                        ? (that.penaltyMap[e.penaltySuccessTime].push(e), (e.showDateStr = false))
                                        : e.penaltySuccessTime && ((that.penaltyMap[e.penaltySuccessTime] = [e]), (e.showDateStr = true)),
                                    c(e)
                                )
                            );
                            n.length > 0
                                ? (that.setData({
                                      hasMore: true,
                                      deductionList: 1 === that.pageNumber ? n : that.deductionList.concat(n)
                                  }),
                                  that.pageNumber++)
                                : that.setData({
                                      hasMore: false
                                  });
                        }
                    );
                }, n.q),
                function () {
                    that.setData({
                        isFetching: false
                    });
                }
            );
        }
    }),
    checkArgeement(e) {
        var { type: t } = (0, n.g)(e);
        this.setData({
            dialogVisible: true,
            curDialogData: l[t],
            curDataType: t
        });
    },
    handleHideDialog() {
        this.setData({
            dialogVisible: false
        });
    },
    dateSelect(e) {
        var { newDate: t } = e.detail;
        t === this.penaltyTimeEnd
            ? uni.pageScrollTo({
                  scrollTop: 0,
                  duration: 300
              })
            : ((this.penaltyMap = {}),
              (this.pageNumber = 1),
              this.setData({
                  penaltyTimeEnd: t,
                  deductionList: [],
                  todaySelect: {
                      penaltySuccessTimeStr: p(+t, 'YYYY/MM/dd'),
                      penaltySuccessTime: +t
                  }
              }),
              this.initData());
    },
    readKttStarPaneltyProtocol: (0, n._)(function () {
        (0, n.a5)(n.a6.ktt_star_panelty);
        return (0, n.f)();
    }),
    openExportDateSelector() {
        this.setData({
            showExportDateSelector: true
        });
    },
    closeExportDateSelector() {
        this.setData({
            showExportDateSelector: false
        });
    },
    handleExportDateSelect(e) {
        var { startDate: t, endDate: a } = (0, n.g)(e);
        this.setData({
            showExportDialog: true,
            selectTime: {
                startDate: t,
                endDate: a
            }
        });
    },
    submitEmail: (0, n._)(function (e) {
        var that = this;
        var { email: s = '' } = (0, n.g)(e);
        if (s) {
            that.$showLoading();
            var { selectTime: o } = that;
            return (0, n.n)(
                (0, n.o)(
                    function () {
                        return (0, n.f)(
                            that.$baseRequest(
                                t(
                                    t({}, i.dx),
                                    {},
                                    {
                                        data: {
                                            emailAddress: s,
                                            penaltyTimeStart: o.startDate,
                                            penaltyTimeEnd: o.endDate + 1
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                that.$hideLoading();
                                if (e && e.success) {
                                    that.$showToast({
                                        title: '导出成功',
                                        icon: 'none'
                                    });
                                }
                            }
                        );
                    },
                    function () {
                        that.$hideLoading();
                    }
                ),
                function () {
                    that.closeExportDialog();
                }
            );
        }
    }),
    closeExportDialog() {
        this.setData({
            showExportDialog: false
        });
    }
});
</script>
<style>
.lq {
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    justify-content: space-between;
    padding: 18rpx 24rpx;
}
.lq,
.lq .gun {
    font-size: 26rpx;
}
.lq .gun {
    color: #9c9c9c;
    font-weight: 400;
    text-align: right;
}
.tt {
    margin: 180rpx auto;
    min-height: 33vh;
    position: relative;
}
.cl8 {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    width: 580rpx;
}
.cl8 .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 30rpx;
    padding: 48rpx 0 32rpx;
    text-align: center;
}
.cl8 .o {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    max-height: 40vh;
    min-height: 30vh;
    padding: 0 32rpx;
    width: 100%;
    word-break: break-all;
}
.cl8 .cl9 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 42rpx 32rpx 48rpx;
}
.ftc {
    padding-top: 138rpx;
}
.fe,
.ftc {
    width: 100%;
}
.fe {
    background-color: #fff;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 99;
}
.fe .f4n {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 100%;
}
.gup {
    background-color: rgba(0, 0, 0, 0.03) !important;
    color: #58595b !important;
    flex-grow: 1 !important;
    max-width: 160rpx !important;
    min-width: 158rpx !important;
    width: auto !important;
}
.gup:not(:nth-child(4n)) {
    margin-right: 16rpx !important;
}
.guq {
    background-color: rgba(7, 193, 96, 0.12) !important;
    color: var(--theme-color-green, #07c160) !important;
}
</style>
