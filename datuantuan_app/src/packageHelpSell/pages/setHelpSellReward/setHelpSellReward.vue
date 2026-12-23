<template>
    <view>
        <r style="display: contents">
            <el usePlace title="设置帮卖龙虎榜"></el>
            <v class="e0y">
                <v class="e0z">
                    <v class="bne">
                        <v class="e00">
                            <text>帮卖龙虎榜</text>
                            <v @tap.native="handleShowIntr" class="azm"></v>
                        </v>
                        <v @tap.native="handleLookAll" class="a42">
                            <text>查看历史龙虎榜</text>
                            <v class="b9u"></v>
                        </v>
                    </v>
                    <v class="c67">是一种帮卖奖励，可在设定周期内设置帮卖团长的可领取奖励的帮卖金额，从而激励帮卖团长更积极帮卖</v>
                </v>
                <v class="buj q_ aiy" v-if="!isModify && !isGroupLhb">
                    <v class="a5d">设置龙虎榜类型</v>
                    <v class="buj q_ d55">
                        <v @tap.native="handleChangeType($event, { type: LHB_TYPE.ALL })" :class="'buj q_ ' + (lhbType === LHB_TYPE.ALL ? 'cmm' : '')" :data-type="LHB_TYPE.ALL">
                            <m :select="lhbType === LHB_TYPE.ALL"></m>
                            <v class="em1">周期通用</v>
                        </v>
                        <v
                            @tap.native="handleChangeType($event, { type: LHB_TYPE.SINGLE })"
                            :class="'buj q_ e0x ' + (lhbType === LHB_TYPE.SINGLE ? 'cmm' : '')"
                            :data-type="LHB_TYPE.SINGLE"
                        >
                            <m :select="lhbType === LHB_TYPE.SINGLE"></m>
                            <v class="em1">单个团购</v>
                        </v>
                    </v>
                </v>
                <v class="af-">
                    <v class="de0">设置奖励规则</v>
                    <v
                        @tap.native="parseEventDynamicCode($event, !isModify && canChooseActivity ? 'handleChangeActivity' : '')"
                        class="aga"
                        v-if="isGroupLhb || lhbType === LHB_TYPE.SINGLE"
                    >
                        <v class="dxh">生效团购</v>
                        <v class="buj q_" v-if="!isModify && canChooseActivity && !groupTitle">
                            去选择
                            <v class="b9u"></v>
                        </v>
                        <v class="buj q_" v-else>
                            <v class="aiz">{{ groupTitle || '暂未设置团购标题' }}</v>
                            <v class="b9u"></v>
                        </v>
                    </v>
                    <v class="aga e01">
                        <v class="dxh">
                            统计时间
                            <v @tap.native="handleExplainTime" class="cqr"></v>
                        </v>
                        <v class="bzx">
                            <v class="dp">
                                <v @tap.native="handleChangeTime" class="cus" style="color: #ff6722" v-if="status === REWARD_STATUS.start">{{ startTimeStr }}</v>
                                <cb @change="changeStartTime" :value="startTimeStr" v-else>
                                    <v class="cus" :style="'color: ' + (startTimeStr ? '#ff6722' : '#9c9c9c')">{{ startTimeStr ? startTimeStr : '开始时间' }}</v>
                                </cb>
                                <v class="b9u"></v>
                            </v>
                            <v class="dp">
                                <v @tap.native="handleChangeTime" class="cus" style="color: #ff6722" v-if="status === REWARD_STATUS.start">{{ endTimeStr }}</v>
                                <cb @change="changeEndTime" :value="endTimeStr" v-else>
                                    <v class="cus" :style="'color: ' + (endTimeStr ? '#ff6722' : '#9c9c9c')">{{ endTimeStr ? endTimeStr : '结束时间' }}</v>
                                </cb>
                                <v class="b9u"></v>
                            </v>
                        </v>
                    </v>
                    <v class="aga">
                        <v class="dxh">奖励设置</v>
                        <v
                            @tap.native="changeRewardType($event, { type: false })"
                            :class="'b0c ' + (!isAmountReward ? 'gv' : '')"
                            :data-type="false"
                            v-if="isGroupLhb || !isModify || !isAmountReward"
                        >
                            <m :select="!isAmountReward"></m>
                            <text>其他奖励</text>
                        </v>
                        <v data-type @tap.native="changeRewardType" :class="'b0c ' + (isAmountReward ? 'gv' : '')" v-if="isGroupLhb || !isModify || (isModify && isAmountReward)">
                            <m :select="isAmountReward"></m>
                            <text>金额</text>
                        </v>
                    </v>
                    <v class="e04">
                        <v class="els">
                            <v class="e05">
                                <v class="er8">在统计时间内帮卖金额</v>
                                <v class="esp" v-for="(item, index) in rewardList" :key="index">
                                    <v class="dh">
                                        <text>满</text>
                                        <f3
                                            focus
                                            @blur="handleAmountBlur($event, { index })"
                                            @input="handleAmount($event, { index })"
                                            :data-index="index"
                                            :initValue="item.ladderAmount"
                                            inputType="input"
                                            inputareaClass="ash"
                                            placeholder="请输入"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                            type="digit"
                                        ></f3>
                                        <text>元</text>
                                    </v>

                                    <v class="dh e06">
                                        <text>得</text>
                                        <block v-if="isAmountReward">
                                            <f3
                                                focus
                                                @blur="handleRewardBlur($event, { index })"
                                                @input="handleReward($event, { index })"
                                                :data-index="index"
                                                :initValue="item.rewardAmount"
                                                inputType="input"
                                                inputareaClass="ash e07"
                                                placeholder="请输入金额"
                                                placeholderStyle="color: #9c9c9c"
                                                switchType="typing"
                                                type="digit"
                                            ></f3>
                                            <text>元</text>
                                        </block>
                                        <f3
                                            focus
                                            @blur="handleRewardBlur($event, { index })"
                                            @input="handleReward($event, { index })"
                                            :data-index="index"
                                            :initValue="item.ladderAward"
                                            inputType="input"
                                            inputareaClass="ash e07"
                                            placeholder="请输入奖品名称"
                                            placeholderStyle="color: #9c9c9c"
                                            switchType="typing"
                                            type="text"
                                            v-else
                                        ></f3>
                                    </v>

                                    <v @tap.native="handleDelete($event, { index })" class="e08" :data-index="index" v-if="rewardList.length === index + 1 && index !== 0">
                                        <v class="bq"></v>
                                    </v>
                                </v>
                                <v @tap.native="handleAdd" class="akt" v-if="rewardList.length < MAX_SIZE">
                                    <v class="ax3"></v>
                                    <v>添加阶梯奖励</v>
                                </v>
                            </v>
                            <v class="gn">
                                <block v-if="!isAmountReward">阶梯式奖励请按照金额由少到多、奖励由小到大进行设置</block>
                                <block v-else>
                                    我们支持了批量发放金额奖励功能，开奖后将会以站内信形式通知您，您可在帮卖龙虎榜详情中完成批量奖励支付，帮卖团长获奖后在余额内提现将收取千六手续费
                                </block>
                            </v>
                        </v>
                    </v>
                    <v class="aga">
                        <v class="dxh">
                            <v>领奖微信</v>
                            <v @tap.native="handleWxTips" class="azm"></v>
                        </v>
                        <f3
                            focus
                            @blur="changeWxValue"
                            @input="changeWxValue"
                            cursorSpacing="40"
                            :initValue="ownerWxAccount"
                            inputType="input"
                            inputareaClass="e03"
                            placeholder="请输入微信号或同号手机"
                            placeholderStyle="color: #9c9c9c"
                            switchType="typing"
                        ></f3>
                    </v>
                    <v class="aga">
                        <v class="dxh">
                            <v>备注信息</v>
                        </v>
                        <f3
                            focus
                            @blur="handleStandardBlur($event, { maxlength: '40', path: 'remark' })"
                            @input="L($event, { maxlength: '40', path: 'remark' })"
                            cursorSpacing="40"
                            data-maxlength="40"
                            data-path="remark"
                            :initValue="remark"
                            inputType="input"
                            inputareaClass="e03"
                            placeholder="请输入所需填写信息"
                            placeholderStyle="color: #9c9c9c"
                            switchType="typing"
                        ></f3>
                    </v>
                    <v class="aga" style="height: 164rpx">
                        <v class="dxh">
                            <v>微信二维码</v>
                        </v>
                        <cr
                            anti
                            :antiOptions="antiOptions"
                            @deleteGallery="handleClearQrCode"
                            @onImgChange="handleImgChange"
                            :data="editInfo"
                            :itemHeight="116"
                            :itemWidth="116"
                        ></cr>
                    </v>
                </v>
                <v @tap.native="handleChoose" class="aga e02" v-if="!isGroupLhb && lhbType === LHB_TYPE.ALL">
                    <v class="dxh">不参与的团</v>
                    <v class="ebv" v-if="prohibitActNoList.length">已设置{{ prohibitActNoList.length }}个</v>
                    <v class="ebv" v-else>去设置</v>
                    <v class="b9u"></v>
                </v>
                <t></t>
                <v class="aya">
                    <v @tap.native="handleNext" class="btn">下一步</v>
                    <t></t>
                </v>
            </v>
            <od @close="handleShowIntr" @handleSetLhb="handleShowIntr" :isGroupLhb="isGroupLhb || lhbType === LHB_TYPE.SINGLE" v-if="showLhbPanel"></od>
            <an id="_wxModal"></an>
            <i customWXContentSlot overDialog @confirm="handleExplainTime" confirmText="知道了" contentClass="lt" title="统计时间说明" v-if="showTimeModal">
                <v class="e09">
                    <v>开始时间: 你选择当天的0点(如: 10月1日开始，则为10月1日 0:00:00）</v>
                    <v class="bl_">结束时间: 你选择当天的23:39:59(如10月31日结束，则为10月31日23:59:59)</v>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var r = require('../../$/a5');
var i = require('../../$/ld');
var d = require('../../c');
var n = {
    ladderAmount: '',
    ladderAward: '',
    rewardAmount: ''
};
var o = {
    ALL: 'all',
    SINGLE: 'single'
};
class s extends a.B {
    constructor() {
        super({
            requestConfig: {
                url: '/api/ktt_group/activity_feeds/query_may_set_group_award_feeds',
                auth: false,
                $e: true,
                $c: true,
                $s: true
            },
            pageSize: 5,
            key: 'activityNo',
            name: 'GroupAwardFeeds'
        });
    }
    formatList(t) {
        return t.activityList.map((t) => (0, a.fX)(t));
    }
    filterList(t) {
        return super.filterList(t).filter((t) => !t.dragonTigerSn);
    }
}
(0, r.p)({
    pageProperties: d.bI,
    mixins: [a.gZ, a.hm, a.gm],
    awardActId: '',
    collectionActivityNo: '',
    hasNavPage: false,
    cloudLhbData: {},
    data: {
        showLhbPanel: false,
        startTimeStr: '',
        startTimeStamp: 0,
        endTimeStamp: 0,
        endTimeStr: '',
        ownerWxAccount: '',
        remark: '',
        rewardList: [e({}, n)],
        status: null,
        MAX_SIZE: 30,
        freqShowStore: {
            showLhbModal: false
        },
        REWARD_STATUS: d.R,
        prohibitActNoList: [],
        showTimeModal: false,
        isGroupLhb: false,
        lhbType: o.ALL,
        LHB_TYPE: o,
        isAmountReward: false,
        groupTitle: '',
        isModify: false,
        canChooseActivity: false,
        antiOptions: {
            routeType: a.R.BATCH_CONTENT_CHECK,
            type: a.c.KTT_HELP_SELL_CYCLE_QR_CODE_CHECK
        },
        editInfo: {
            url: ''
        }
    },
    onLoad: (0, a._)(function () {
        var that = this;
        var { award_act_id: e, collection_activity_no: r, is_group_lhb: i, group_title: d } = that.$query;
        that.awardActId = e;
        that.collectionActivityNo = r;
        that.setData({
            isGroupLhb: !!i,
            groupTitle: d,
            isModify: !!e,
            canChooseActivity: !r && !d,
            lhbType: i ? o.SINGLE : o.ALL
        });
        return (function () {
            if (!e) {
                return (0, a.f)(that.getCloudLhbInfo(), function () {
                    if (!(Object.keys(that.cloudLhbData).length > 0)) {
                        return (0, a.f)(that.checkFrequencyShow('showLhbModal'), function () {
                            if (that.freqShowStore.showLhbModal) {
                                that.setData({
                                    showLhbPanel: true
                                });
                                that.hideFrequencyShow('showLhbModal');
                            }
                        });
                    }
                });
            }
            i ? that.loadGroupRewardAct() : that.loadRewardAct();
        })();
    }),
    handleImgChange(t) {
        var { url: e } = (0, a.g)(t);
        this.setData({
            'editInfo.url': e
        });
    },
    handleClearQrCode() {
        this.setData({
            'editInfo.url': ''
        });
    },
    handleChangeActivity() {
        var t;
        var e;
        var r;
        null === (t = this.$currentPage) ||
            void 0 === t ||
            t.$eventChannel.emitPromise(263, {
                activityNoList: this.collectionActivityNo ? [this.collectionActivityNo] : [],
                ListModel: s,
                showOneOnlyHint: true
            });
        null === (e = this.$currentPage) || void 0 === e || e.$eventChannel.cancel(264);
        null === (r = this.$currentPage) ||
            void 0 === r ||
            r.$eventChannel.once(264, (t) => {
                var { activityList: e = [] } = t;
                this.collectionActivityNo = e[0].activityNo;
                this.setData({
                    groupTitle: e[0].activityTitle
                });
            });
        (0, a.O)({
            url: a.L.crmSelectActivity
        });
    },
    handleChangeType(t) {
        var { type: e } = (0, a.g)(t);
        if (e !== this.lhbType) {
            this.setData({
                lhbType: e,
                isAmountReward: false
            });
        }
    },
    loadRewardAct: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, d.ac),
                        {},
                        {
                            data: {
                                award_act_id: that.awardActId
                            }
                        }
                    )
                )
                .catch(a.e),
            function (r) {
                if (r && r.result) {
                    var { awardActivityVolist: i } = r.result;
                    var {
                        startTime: n,
                        endTime: o,
                        ruleList: s,
                        ownerWxAccount: l,
                        status: h,
                        prohibitActivityNoList: c = [],
                        remark: u = '',
                        qrCode: m = '',
                        rewardType: w
                    } = i[0] || {};
                    var A = w === d.ad.CASH;
                    var p = (s || []).map((t) => {
                        var r = A ? a.N.price(t.ladderAward, 100) : t.ladderAward;
                        return e(
                            e({}, t),
                            {},
                            {
                                ladderAmount: a.N.price(t.ladderAmount, 100),
                                ladderAward: r,
                                rewardAmount: r
                            }
                        );
                    });
                    that.setData({
                        rewardList: p,
                        startTimeStr: a.N.formatTime(n, 'YYYY/MM/dd'),
                        endTimeStr: a.N.formatTime(o, 'YYYY/MM/dd'),
                        ownerWxAccount: l,
                        startTimeStamp: n,
                        endTimeStamp: o,
                        status: h,
                        remark: u,
                        prohibitActNoList: c,
                        isAmountReward: A,
                        editInfo: {
                            url: m || ''
                        }
                    });
                }
            }
        );
    }),
    loadGroupRewardAct: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, d.ae),
                        {},
                        {
                            data: {
                                dragon_tiger_sn: that.awardActId
                            }
                        }
                    )
                )
                .catch(a.e),
            function (e) {
                if (e && e.result) {
                    var { startTime: r, endTime: i, status: n, ownerWxAccount: o, activityTitle: s, missions: l = [], remark: h = '', qrCode: c } = e.result;
                    var u = false;
                    var m = l.map((t) => {
                        var { targetGmv: e, rewardAmount: r, rewardDesc: i = '', rewardType: n } = t;
                        u = n === d.ad.CASH;
                        return {
                            ladderAmount: a.N.price(e, 100),
                            ladderAward: u ? '' : i,
                            rewardAmount: u ? a.N.price(r, 100) : ''
                        };
                    });
                    var { startTimeStamp: w } = that.formatStartDate(r);
                    var { endTimeStamp: A } = that.formatEndDate(i);
                    that.setData({
                        rewardList: m,
                        startTimeStr: r,
                        endTimeStr: i,
                        ownerWxAccount: o,
                        startTimeStamp: w,
                        endTimeStamp: A,
                        status: n,
                        activityTitle: s,
                        isAmountReward: u,
                        remark: h,
                        editInfo: {
                            url: c || ''
                        }
                    });
                }
            }
        );
    }),
    changeWxValue(t) {
        var { value: e } = (0, a.g)(t);
        this.setData({
            ownerWxAccount: e
        });
    },
    handleAdd() {
        var { rewardList: t } = this;
        if (!(t.length > 30)) {
            var a = t.concat(e({}, n));
            this.setData({
                rewardList: a
            });
        }
    },
    handleDelete(t) {
        var { index: e } = (0, a.g)(t);
        var { rewardList: r } = this;
        r.length <= 1 ||
            (r.splice(e, 1),
            this.setData({
                rewardList: r
            }));
    },
    changeStartTime(t) {
        var { value: e } = (0, a.g)(t);
        this.setData(this.formatStartDate(e));
    },
    changeEndTime(t) {
        var { value: e } = (0, a.g)(t);
        this.setData(this.formatEndDate(e));
    },
    formatStartDate(t) {
        var e = {};
        var { endTimeStamp: r } = this;
        var i = (0, a.fE)((0, a.bW)(t));
        if (r && i > r) {
            e.endTimeStamp = (0, a.gD)((0, a.bW)(t));
            e.endTimeStr = a.N.time(e.endTimeStamp / 1000, 'YYYY-MM-dd');
        }
        e.startTimeStamp = i;
        e.startTimeStr = a.N.time(i / 1000, 'YYYY-MM-dd');
        return e;
    },
    formatEndDate(t) {
        var e = {};
        var r = (0, a.gD)((0, a.bW)(t));
        if (r < this.startTimeStamp) {
            e.startTimeStamp = (0, a.fE)((0, a.bW)(t));
            e.startTimeStr = a.N.time(e.startTimeStamp / 1000, 'YYYY-MM-dd');
        }
        e.endTimeStr = a.N.time(r / 1000, 'YYYY-MM-dd');
        e.endTimeStamp = r;
        return e;
    },
    handleAmount(e) {
        var { value: r, index: i } = (0, a.g)(e);
        this.setData(t({}, 'rewardList[' + i + '].ladderAmount', r));
    },
    handleAmountBlur(e) {
        var { value: r, index: i } = (0, a.g)(e);
        var d = new a.bN();
        d.add('shouldBePrice', r, '请输入正确的金额');
        var n = d.validate();
        if (n) {
            this.$showToast({
                title: n,
                icon: 'none'
            });
        } else {
            var { rewardList: o } = this;
            (o || []).some((t, e) => r === t.ladderAmount && e !== i)
                ? this.$showToast({
                      title: '不能设置相同的帮卖金额',
                      icon: 'none'
                  })
                : this.setData(t({}, 'rewardList[' + i + '].ladderAmount', r));
        }
    },
    handleReward(e) {
        var { value: r, index: i } = (0, a.g)(e);
        this.isAmountReward ? this.setData(t({}, 'rewardList[' + i + '].rewardAmount', r)) : this.setData(t({}, 'rewardList[' + i + '].ladderAward', r));
    },
    handleRewardBlur(e) {
        var { value: r, index: i } = (0, a.g)(e);
        this.isAmountReward
            ? this.setData(t({}, 'rewardList[' + i + '].rewardAmount', r))
            : (r.length > 50 &&
                  this.$showToast({
                      title: '奖品名称不能大于50个字',
                      icon: 'none'
                  }),
              this.setData(t({}, 'rewardList[' + i + '].ladderAward', r)));
    },
    handleNext() {
        var { startTimeStamp: t, endTimeStamp: e, ownerWxAccount: r, rewardList: i, isAmountReward: d, lhbType: n } = this;
        var s = new Date().getTime();
        var l = new a.bN();
        l.add('required', t, '请选择开始时间');
        l.add('required', e, '请选择结束时间');
        l.add('minValue', e, s, '结束时间不能早于今天');
        l.add('minValue', e - t, 259199000, '统计时间范围不能小于3天');
        l.add('maxValue', e - t, 7948800000, '统计时间范围不能超过92天');
        (i || []).forEach((t, e) => {
            var { ladderAmount: a, ladderAward: r, rewardAmount: n } = t;
            var o = i[e - 1] || {};
            l.add('shouldBePrice', a, '第' + (e + 1) + '个阶梯奖励帮卖金额不正确');
            l.add('moreThan', a, parseFloat(o.ladderAmount) || 0, '请按阶梯顺序设置帮卖金额');
            d
                ? (l.add('required', n, '请设置第' + (e + 1) + '个阶梯奖励金额'),
                  l.add('shouldBePrice', n, '第' + (e + 1) + '个阶梯奖励金额不正确'),
                  l.add('moreThan', n, parseFloat(o.rewardAmount) || 0, '请按阶梯顺序设置奖励金额'))
                : (l.add('required', r, '请设置第' + (e + 1) + '个阶梯奖励奖品名称'), l.add('maxValue', r.length, '第' + (e + 1) + '个阶梯奖励奖品名称超过50个字'));
        });
        l.add('required', r, '请输入领奖微信');
        var h = l.validate();
        h
            ? this.$showToast({
                  title: h,
                  icon: 'none'
              })
            : (n === o.SINGLE ? this.createOrModifyGroupLhb() : this.createOrModifyLhb(), this.awardActId || this.setCloudLhbInfo());
    },
    createOrModifyGroupLhb: (0, a._)(function () {
        var t;
        var that = this;
        var { editInfo: i, startTimeStamp: n, endTimeStamp: o, ownerWxAccount: s, rewardList: l, isAmountReward: h, remark: c, canChooseActivity: u } = that;
        var m = l.map((t) => {
            var { ladderAmount: e, ladderAward: a, rewardAmount: r } = t;
            return {
                target_gmv: Math.round(100 * parseFloat(e)),
                reward_desc: h ? '' : a,
                reward_amount: h ? Math.round(100 * parseFloat(r)) : null
            };
        });
        var w = {};
        that.awardActId
            ? ((t = d.bJ), (w.dragon_tiger_sn = that.awardActId), (w.updated_ladder_missions = m))
            : ((t = d.bK), (w.activity_no = that.collectionActivityNo), (w.ladder_missions = m));
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, t),
                        {},
                        {
                            data: e(
                                {
                                    remark: c,
                                    start_time: Math.floor(n / 1000),
                                    end_time: Math.floor(o / 1000),
                                    owner_wx_account: s,
                                    reward_type: h ? d.ad.CASH : d.ad.CUSTOM,
                                    qr_code: i.url || ''
                                },
                                w
                            )
                        }
                    )
                )
                .catch(a.e),
            function (t) {
                var e = (0, a.k)(t, 'success');
                var i = (0, a.k)(t, 'result.dragonTigerSn');
                if (e) {
                    that.awardActId ||
                        that.$eventChannel.emit(318, {
                            dragonTigerSn: i
                        });
                    u
                        ? (0, a.dz)({
                              url: a.L.helpSellRewardDetail,
                              params: {
                                  award_act_id: i,
                                  is_group_lhb: 1
                              }
                          })
                        : (0, a.dy)();
                }
            }
        );
    }),
    createOrModifyLhb: (0, a._)(function () {
        var that = this;
        var { isAmountReward: r, editInfo: i, startTimeStamp: n, endTimeStamp: o, ownerWxAccount: s, rewardList: l, prohibitActNoList: h, remark: c } = that;
        var u = l.map((t, e) => {
            var { ladderAmount: a, ladderAward: i, rewardAmount: d } = t;
            return {
                index: e + 1,
                ladder_amount: Math.round(100 * parseFloat(a)),
                ladder_award: r ? '' : i,
                ladder_award_amount: r ? Math.round(100 * parseFloat(d)) : null
            };
        });
        var m = d.bL;
        var w = {};
        if (that.awardActId) {
            m = d.ag;
            w.award_act_id = that.awardActId;
            w.op = 1;
        }
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, m),
                        {},
                        {
                            data: e(
                                {
                                    help_sell_award_detail_list: u,
                                    owner_wx_account: s,
                                    start_time: n,
                                    end_time: o,
                                    remark: c,
                                    prohibit_act_no_list: h.filter((t) => t),
                                    reward_type: r ? d.ad.CASH : d.ad.CUSTOM,
                                    qr_code: i.url || ''
                                },
                                w
                            )
                        }
                    )
                )
                .catch(a.e),
            function (e) {
                return (function () {
                    if (e && e.success) {
                        return (0, a.f)(
                            (0, a.aj)({
                                title: '设置成功',
                                icon: 'none'
                            }),
                            function () {
                                that.awardActId
                                    ? (0, a.dy)()
                                    : (0, a.dz)({
                                          url: a.L.helpSellRewardDetail,
                                          params: {
                                              is_create_new: '1'
                                          }
                                      });
                            }
                        );
                    }
                })();
            }
        );
    }),
    handleShowIntr() {
        this.setData({
            showLhbPanel: !this.showLhbPanel
        });
    },
    handleWxTips() {
        this.$showModal({
            content: '帮卖团长达到奖励后加该微信领取对应奖励',
            showCancel: false,
            confirmText: '知道了'
        });
    },
    handleChangeTime() {
        this.$showToast({
            title: '进行中的活动不允许修改时间',
            icon: 'none'
        });
    },
    handleLookAll() {
        (0, i.n)({
            url: a.L.helpSellRewardRecord
        });
    },
    handleChoose() {
        var { prohibitActNoList: t } = this;
        var e = !this.awardActId && !this.hasNavPage;
        this.hasNavPage = true;
        this.$eventChannel.cancel(248);
        this.$eventChannel.cancel(249);
        this.$eventChannel.once(248, (t) => {
            var { selectList: e } = t;
            this.setData({
                prohibitActNoList: e
            });
        });
        this.$eventChannel.emitPromise(249, {
            selectList: t,
            showLastModal: e
        });
        (0, a.O)({
            url: a.L.chooseJoinActivity
        });
    },
    handleExplainTime() {
        this.setData({
            showTimeModal: !this.showTimeModal
        });
    },
    changeRewardType(t) {
        var { type: e } = (0, a.g)(t);
        this.setData({
            isAmountReward: e
        });
    },
    getCloudLhbInfo: (0, a._)(function () {
        var that = this;
        var { isGroupLhb: r } = that;
        return (0, a.f)(that.getCloudStorage(1008).catch(a.e), function (i) {
            if (i) {
                that.cloudLhbData = i;
                var { nearType: d = o.ALL } = i;
                var n = r ? o.SINGLE : d;
                var s = (0, a.k)(i, n) || {};
                var { operateTime: l } = s;
                if (l) {
                    that.$showModal({
                        title: '是否自动填充上次设置？',
                        content: '您' + l + '设置过龙虎榜',
                        cancelText: '取消',
                        confirmText: '自动填充'
                    }).then((a) => {
                        var { confirm: r } = a;
                        if (r) {
                            that.setData(
                                e(
                                    e({}, s),
                                    {},
                                    {
                                        lhbType: n
                                    }
                                )
                            );
                        }
                    });
                }
            }
        });
    }),
    setCloudLhbInfo() {
        var { lhbType: e, editInfo: r, ownerWxAccount: i, rewardList: d, isAmountReward: n, remark: s, prohibitActNoList: l } = this;
        var h = {
            editInfo: r,
            ownerWxAccount: i,
            rewardList: d,
            isAmountReward: n,
            remark: s,
            operateTime: a.N.formatTime(Date.now() / 1000, 'MM-dd hh:mm').replace(/-/g, '/')
        };
        if (e === o.ALL) {
            Object.assign(h, {
                prohibitActNoList: l
            });
        }
        this.setCloudStorage({
            scene: 1008,
            data: Object.assign({}, this.cloudLhbData, t(t({}, e, h), 'nearType', e))
        });
    }
});
</script>
<style>
.buj {
    display: flex;
}
.q_ {
    align-items: center;
    justify-content: space-between;
}
.aiy {
    background-color: #fff;
    color: #151516;
    line-height: 1;
    margin-top: 24rpx;
    padding: 40rpx 32rpx 40rpx 30rpx;
}
.a5d {
    font-weight: 700;
}
.em1 {
    margin-left: 16rpx;
}
.e0x {
    margin-left: 48rpx;
}
.d55 {
    font-size: 28rpx;
}
.cmm {
    color: var(--theme-color-green, #07c160);
}
.e0y {
    padding-bottom: 162rpx;
}
.e0y .azm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7b2d.png.slim.png');
    height: 28rpx;
    width: 28rpx;
}
.e0y .azm,
.e0y .b9u {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    margin-left: 8rpx;
}
.e0y .b9u {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/da49.png.slim.png');
    height: 48rpx;
    width: 24rpx;
}
.e0y .e0z {
    background: #fff;
    padding: 32rpx;
}
.e0y .e0z .bne {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.e0y .e0z .bne .e00 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
}
.e0y .e0z .bne .a42 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
}
.e0y .e0z .c67 {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
}
.e0y .af- {
    background: #fff;
    margin-top: 24rpx;
}
.e0y .de0 {
    line-height: 1;
    padding: 36rpx 32rpx;
}
.e0y .de0,
.e0y .dxh {
    color: #151516;
    font-size: 32rpx;
}
.e0y .dxh {
    align-items: center;
    display: flex;
    flex-grow: 1;
}
.e0y .dxh .cqr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e7bc.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 2rpx;
    width: 32rpx;
}
.e0y .aga {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.e0y .aga.e01 {
    height: 128rpx;
}
.e0y .aga.e02 {
    background: #fff;
    border-top: none;
    margin-top: 24rpx;
}
.e0y .aga .bzx {
    color: #9c9c9c;
}
.e0y .aga .bzx .dp {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.e0y .aga .bzx .dp.b9u {
    margin-left: 16rpx;
}
.e0y .aga .bzx .cus {
    font-size: 30rpx;
    line-height: 1;
}
.e0y .aga .e03 {
    color: #151516;
    height: 96rpx;
    line-height: 96rpx;
    overflow: hidden;
    text-align: right;
    white-space: nowrap;
    width: 400rpx;
}
.e0y .aga .ebv {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 30rpx;
    line-height: 1;
    text-align: right;
}
.e0y .aga .aiz {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    max-width: 450rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.e0y .aga .b0c {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
}
.e0y .aga .b0c.gv {
    color: var(--theme-color-green, #07c160);
}
.e0y .aga .b0c:last-child {
    margin-left: 48rpx;
}
.e0y .aga .b0c text {
    margin-left: 16rpx;
}
.e0y .e04 {
    padding: 0 32rpx 32rpx;
}
.e0y .e04 .els {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    width: 686rpx;
}
.e0y .e04 .els .e05 {
    padding: 24rpx;
}
.e0y .e04 .els .e05 .er8 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
}
.e0y .e04 .els .e05 .esp {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
}
.e0y .e04 .els .e05 .esp:first-child {
    margin-top: 24rpx;
}
.e0y .e04 .els .e05 .esp .dh {
    align-items: center;
    background: #fff;
    border: 2rpx solid #ededed;
    border-radius: 6rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    padding: 0 16rpx;
}
.e0y .e04 .els .e05 .esp .dh.e06 {
    margin-left: 8rpx;
}
.e0y .e04 .els .e05 .esp .dh .ash {
    color: #ff6722;
    height: 60rpx;
    line-height: 60rpx;
    margin: 0 16rpx;
    overflow: hidden;
    white-space: nowrap;
    width: 94rpx;
}
.e0y .e04 .els .e05 .esp .dh .ash.e07 {
    color: #151516;
    width: 260rpx;
}
.e0y .e04 .els .e05 .esp .e08 {
    padding: 10rpx 0 10rpx 12rpx;
}
.e0y .e04 .els .e05 .esp .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/792a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 40rpx;
}
.e0y .e04 .els .e05 .akt {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    margin-top: 22rpx;
}
.e0y .e04 .els .e05 .akt .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/434b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.e0y .e04 .els .gn {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #ff6722;
    font-size: 26rpx;
    line-height: 40rpx;
    padding: 12rpx 24rpx;
}
.e0y .aya {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 9;
}
.e0y .aya .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.lt {
    padding: 48rpx 32rpx 44rpx !important;
}
.e09 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
    text-align: left;
    width: 516rpx;
}
.e09 .bl_ {
    margin-top: 40rpx;
}
</style>
