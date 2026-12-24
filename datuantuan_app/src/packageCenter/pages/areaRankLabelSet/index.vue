<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="sale-tag" v-if="false">
            <a mode="heightFix" :src="helpSellTag" vClass="cw7"></a>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="mouth-tag" v-if="false">
            <v class="a29">
                <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
            </v>
        </block>
        <r style="display: contents">
            <el :showHeader="false" title="设置标签"></el>
            <v class="cwb"></v>
            <v class="cwc">
                <v class="cwd"></v>
                <v class="cwe"></v>
                <v class="cwf">
                    <a :src="avatar" vClass="h"></a>
                    <v class="j">{{ nickname }}</v>
                    <v
                        class="cwg"
                        v-if="
                            currentTagList.length > 0 || (curLevel.level && showCaptLevelToC) || (wordMouthInfo.markId && wordMouthInfo.status === PUBLIC_PRAISR_STATUS.HAD_RECEIVE)
                        "
                    >
                        <v class="ok" v-if="wordMouthInfo.markId && wordMouthInfo.status === PUBLIC_PRAISR_STATUS.HAD_RECEIVE">
                            <!-- parse <template is="mouth-tag" :data="{wordMouthInfo:wordMouthInfo}"></template> -->
                            <block name="mouth-tag">
                                <v class="a29">
                                    <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
                                </v>
                            </block>
                        </v>
                        <v class="ok" v-if="curLevel.level && showCaptLevelToC">
                            <!-- parse <template is="sale-tag" :data="{helpSellTag:helpSellTag}"></template> -->
                            <block name="sale-tag">
                                <a mode="heightFix" :src="helpSellTag" vClass="cw7"></a>
                            </block>
                        </v>
                        <v class="ok" v-for="(item, index) in currentTagList" :key="index">
                            <b_ :item="item"></b_>
                        </v>
                    </v>
                    <v class="cwh" v-else>未设置团长标签</v>
                </v>
                <v class="cwo ck-" v-if="commonTip">{{ commonTip }}</v>
                <v class="area-rank-block ck-">
                    <v class="cwi">
                        <v class="cwj">区域排名标签</v>
                        <v class="cwk">
                            选择后将对外展示，彰显实力
                            <a @tap.native="BA" src="/static/packageCenter/pages/areaRankLabelSet/wx/d87e.png"></a>
                        </v>
                    </v>
                    <v
                        @tap.native="handleSelect($event, { disable: !item.labelText, type: item.rankLabelType })"
                        :class="'cwl cw3 ' + (index === 0 ? 'cwm' : 'cwn')"
                        :data-disable="!item.labelText"
                        :data-type="item.rankLabelType"
                        v-for="(item, index) in labels"
                        :key="index"
                    >
                        <v class="e7h">
                            <b_ :item="item" v-if="item.labelText"></b_>
                            <v class="a02" v-else>
                                <v class="cw4" v-if="item.rankLabelType == RANK_TYPE.PROVINCE">
                                    <text v-if="isCalculating">数据统计中，上月省排名会在统计结束后发布</text>
                                    <text v-else-if="!isCalculating && !province">在下方设置地址后，下月初可查看省排名</text>
                                    <text v-else-if="!isCalculating && province">省排名可于下月初查看</text>
                                </v>
                                <v class="cw4" v-if="item.rankLabelType == RANK_TYPE.CITY">
                                    <text v-if="isCalculating">数据统计中，上月市排名会在统计结束后发布</text>
                                    <text v-else-if="!isCalculating && !city">在下方设置地址后，下月初可查看市排名</text>
                                    <text v-else-if="!isCalculating && city">市排名可于下月初查看</text>
                                </v>
                            </v>
                        </v>

                        <v :class="'gu ' + (item.rankLabelType === currentSelectedRank ? 'lz' : '') + ' ' + (!item.labelText ? 'ab' : '')"></v>
                    </v>
                    <v class="cwp">
                        <v class="bs7">
                            <v class="left">本月排名预测</v>
                            <v class="right">
                                <v @tap.native="Bw" class="cwz">
                                    <v class="cw1" v-if="!province">设置地址，查看排名</v>
                                    <v class="cw0"></v>
                                    <v class="cw2" v-if="province">
                                        <text>{{ province }}</text>
                                        <text v-if="city">{{ city }}</text>
                                        <text v-if="district">{{ district }}</text>
                                    </v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </v>
                        <v class="cwq" v-if="isLast2HoursOfThisMonth">为倡导公平公正的氛围,月末最后2小时不更新实时排名</v>
                        <block v-if="!useSimpleData">
                            <v class="cw9" v-if="predRankDetailList.length > 1">
                                <v
                                    @tap.native="Bt($event, { targetType: item.type })"
                                    :class="'cw_ ' + (item.type === showPredRankType ? 'cw-' : '')"
                                    :data-target-type="item.type"
                                    v-for="(item, index) in predRankDetailList"
                                    :key="index"
                                >
                                    {{ item.text }}
                                </v>
                            </v>
                            <v class="cwr">
                                <v class="cws cwx">
                                    <v class="cwt b50">团长</v>
                                    <v :class="'cwt ' + (item.isSelf ? 'a4t' : '')" v-for="(item, index) in predRankMap[showPredRankType] || []" :key="index">
                                        <a :src="item.avatar" vClass="cwu"></a>

                                        {{ item.nickname }}

                                        <v class="cwv" v-if="item.isSelf">我</v>
                                    </v>
                                </v>
                                <v class="cws">
                                    <v class="cwt b50">排名</v>
                                    <v :class="'cwt ' + (item.isSelf ? 'a4t' : '')" v-for="(item, index) in predRankMap[showPredRankType] || []" :key="index">
                                        {{ item.rankPreview }}

                                        <v class="cv9 cv_" v-if="item.trendType === RANK_TREND.FAIR"></v>

                                        <v class="cv9 zt" v-else-if="item.trendType === RANK_TREND.UP"></v>

                                        <v class="cv9 x1" v-else-if="item.trendType === RANK_TREND.DOWN"></v>
                                    </v>
                                </v>
                                <v class="cws cwy">
                                    <v class="cwt b50">当月销售额</v>
                                    <v :class="'cwt ' + (item.isSelf ? 'a4t' : '')" v-for="(item, index) in predRankMap[showPredRankType] || []" :key="index">
                                        {{ item.gmvPreview }}

                                        <v class="cww" v-if="item.gmvDiff">(还差{{ item.gmvDiff }})</v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <v class="cv4" v-else-if="predRank.length > 0">
                            <v class="cv5" v-for="(item, index) in predRank" :key="index">
                                <v class="cv6">
                                    <v class="t r7">{{ item.region }}：</v>
                                    <v class="cv8">{{ item.curRank }}</v>
                                    <v class="cv9 cv_" v-if="item.trendType === RANK_TREND.FAIR"></v>
                                    <v class="cv9 zt" v-else-if="item.trendType === RANK_TREND.UP"></v>
                                    <v class="cv9 x1" v-else-if="item.trendType === RANK_TREND.DOWN"></v>
                                </v>

                                <v class="cv7" v-if="!isLast2HoursOfThisMonth && item.curGmvDiff">
                                    <v class="t">交易额距前1位还差：</v>
                                    <v class="cv8">{{ item.curGmvDiff }}</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="cw8" v-if="rankOptionVisible && viewCaptainRank">
                        <v class="switch-name">个人中心是否展示排名</v>
                        <switch @change="BD" :checked="!!showRankOption" color="#07C160" style="zoom: 0.7"></switch>
                    </v>
                </v>
                <v class="mouth-rank-block ck-" v-if="wordMouthInfo.markId">
                    <v class="cwi">
                        <v class="cwj">
                            帮卖口碑
                            <v @tap.native="BE" class="cw5">
                                查看规则
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="cwk">根据发货、售后等指标综合计算，每日更新</v>
                    </v>
                    <v class="cwl cw3">
                        <v class="word-left-part">
                            <!-- parse <template is="mouth-tag" :data="{wordMouthInfo:wordMouthInfo}"></template> -->
                            <block name="mouth-tag" v-if="false">
                                <v class="a29">
                                    <a mode="heightFix" :src="wordMouthInfo.iconUrl" vClass="a3s"></a>
                                </v>
                            </block>
                        </v>
                        <v class="cw6">
                            <block v-if="wordMouthInfo.status !== PUBLIC_PRAISR_STATUS.HAD_RECEIVE">
                                未解锁
                                <v class="a3e"></v>
                            </block>
                        </v>
                    </v>
                </v>
                <v class="sell-rank-block ck-" v-if="curLevel.level">
                    <v class="cwi">
                        <v class="cwj">
                            带货等级
                            <v @tap.native="goToCargoGrade" class="cw5">
                                查看规则
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="cwk">根据卖货能力综合打分，每日更新</v>
                    </v>
                    <v @tap.native="BF" class="cwl cw3">
                        <!-- parse <template is="sale-tag" :data="{helpSellTag:helpSellTag}"></template> -->
                        <block name="sale-tag" v-if="false">
                            <a mode="heightFix" :src="helpSellTag" vClass="cw7"></a>
                        </block>
                        <v :class="'gu ' + (saleTagSelected ? 'lz' : '')"></v>
                    </v>
                </v>
                <v class="cap-age-block ck-" v-if="ageLabelContent.tagOptId">
                    <v class="cwi">
                        <v class="cwj">团长年限荣誉</v>
                        <v class="cwk">根据团长经验及年限获得标签</v>
                    </v>
                    <v @tap.native="BG" class="cwl cw3">
                        <b_ :item="ageLabelContent"></b_>
                        <v :class="'gu ' + (ageLabelSelected ? 'lz' : '')"></v>
                    </v>
                </v>
                <v class="other-tags-block ck-" v-if="currentTagLength > 1">
                    <v class="cwi">
                        <v class="cwj">
                            其他标签
                            <v class="cw5">(可多选)</v>
                        </v>
                        <v class="cwk">汇总从活动等渠道获得的标签</v>
                    </v>
                    <block v-for="(tagKey, index) in TAG_ITEMS" :key="index">
                        <v
                            @tap.native="Bz($event, { idx: index, tagKey })"
                            class="cwl cw3"
                            :data-idx="index"
                            :data-tag-key="tagKey"
                            v-for="(item, index1) in tagMap[tagKey]"
                            :key="index1"
                        >
                            <v class="e7h">
                                <b_ :item="item"></b_>
                            </v>

                            <v :class="'gu ' + (item.hasChoose ? 'lz' : '')"></v>
                        </v>
                    </block>
                </v>
                <v class="cv-"></v>
                <t></t>
                <v class="cwa">
                    <v @tap.native="submit" class="hk">确认</v>
                    <t></t>
                </v>
            </v>
            <an id="_wxModal"></an>
            <jg @close="Bx" @confirm="By" :maxModifyCnt="maxModifyCnt" :modifiableCnt="modifiableCnt" v-if="showAddressConfirmDialog"></jg>
            <jh @close="Bs" :kttHeader="kttHeader" v-if="freqShowStore[FREQUENCY_SHOW_KEY.noPositionGuideMask]"></jh>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../c');
var n = require('../../$/gq');
var s = {
    content:
        '区域排名标签根据上月订单金额（自卖+我帮别人卖+别人帮我卖）得出，次月1号更新；本月预测排名根据本月月初到前一日的累计交易额得出。团长设置该标签后，会在团购详情及团长主页展示；若不设置，则不对外展示。',
    confirmText: '知道了',
    showCancel: false
};
var o = {
    content: '本年更换地址信息次数已用完',
    showCancel: false,
    confirmText: '知道了'
};
var r = {
    content: '为倡导公平公正的氛围，月末最后3天不支持修改地址，请于次月1号再来修改',
    showCancel: false,
    confirmText: '知道了'
};
var l = {
    NONE: 0,
    COUNTRY: 1,
    PROVINCE: 2,
    CITY: 4,
    DISTRICT: 8
};
var h = {
    NO: 0,
    YES: 1
};
var c = {
    LOCKED: 0,
    HAD_RECEIVE: 1
};
var u = 'ktcclop_5';
(0, t.f_)({
    behaviors: [t.cc, t.Z, t.cj],
    pageProperties: i.u,
    data: {
        RANK_TYPE: l,
        RANK_TREND: t.gG,
        FREQUENCY_SHOW_KEY: {
            noPositionGuideMask: 25
        },
        RANK_CALCULATING: h,
        TAG_ITEMS: ['gamePlayTagOption', 'userConfigTagOptionList', 'opConfigProTagList'],
        currentSelectedRank: l.NONE,
        province: '',
        city: '',
        district: '',
        lng: '',
        lat: '',
        labels: [],
        hadSelectedLabelCount: 0,
        maxTagChooseNum: 0,
        areaRankLabelCount: 0,
        currentTagLength: 1,
        predRank: [],
        modifiableCnt: 0,
        maxModifyCnt: 0,
        showAddressConfirmDialog: false,
        rankOptionVisible: false,
        showRankOption: null,
        viewCaptainRank: false,
        isCalculating: false,
        tagMap: {},
        freqShowStore: {
            25: false
        },
        commonTip: '',
        isLast3DaysOfThisMonth: false,
        isLast2HoursOfThisMonth: false,
        avatar: '',
        nickname: '',
        wordMouthInfo: {},
        PUBLIC_PRAISR_STATUS: c,
        curLevel: {},
        showCaptLevelToC: false,
        saleTagSelected: false,
        ageLabelContent: {},
        ageLabelSelected: false,
        showPredRankType: 0,
        useSimpleData: true,
        predRankDetailList: []
    },
    methods: {
        onSign: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.init(), function () {
                that.province || that.checkFrequencyShow(25);
                that.queryMyAdminPerm(false, () => {
                    that.s({
                        viewCaptainRank: !that.$getCurrentProxyUserNo() || !that.checkPerm('hidden_personal_rank_data', false, true)
                    });
                });
                (0, t.gH)()
                    .then((a) => {
                        var i = (0, t.gI)(a, 0).getTime() - 7200000;
                        var n = (0, t.gI)(a, -3);
                        var s = !a || a >= n.getTime();
                        var o = !a || a >= i;
                        that.s({
                            serverTime: a,
                            isLast3DaysOfThisMonth: s,
                            isLast2HoursOfThisMonth: o
                        });
                    })
                    .catch(() => {
                        that.$showToast({
                            title: '请稍后重试'
                        });
                        that.s({
                            isLast3DaysOfThisMonth: true,
                            isLast2HoursOfThisMonth: true
                        });
                    });
                that.queryTips();
            });
        }),
        queryTips: (0, t._)(function () {
            var that = this;
            return (0, t.G)(
                (0, t.o)(function () {
                    return (0, t.f)(
                        that.$baseRequest(
                            a(
                                a({}, t.gJ),
                                {},
                                {
                                    data: {
                                        page_id: that.pageProperties.page_sn + ''
                                    }
                                }
                            )
                        ),
                        function (a) {
                            var { tipsVos: t = [] } = a || {};
                            if (t.length > 0) {
                                that.s({
                                    commonTip: t[0].content || ''
                                });
                            }
                        }
                    );
                }, t.q)
            );
        }),
        Bs() {
            this.hideFrequencyShow(25);
        },
        processTagList(e) {
            if (void 0 === e) {
                e = {};
            }
            var { TAG_ITEMS: a, tagMap: t } = this;
            var i = 0;
            a.forEach((a) => {
                t[a] = e[a] || [];
                i += t[a].length;
            });
            return {
                tagLength: i,
                tagMap: t
            };
        },
        Bt(e) {
            var { targetType: a } = (0, t.g)(e);
            if (a !== this.showPredRankType) {
                this.s({
                    showPredRankType: a
                });
            }
        },
        Bu(e) {
            var { province: a = '', city: t = '', district: i = '', predRankV2: n = [] } = e || {};
            var s = {};
            n.forEach((e) => {
                s[e.rankLabelType] = e.preUserList;
            });
            var o = [];
            var r = l.NONE;
            if (a) {
                if (!s[l.PROVINCE]) {
                    return {
                        useSimpleData: true
                    };
                }
                o.push({
                    type: l.PROVINCE,
                    text: a
                });
                r = l.PROVINCE;
            }
            if (t) {
                if (!s[l.CITY]) {
                    return {
                        useSimpleData: true
                    };
                }
                o.push({
                    type: l.CITY,
                    text: t
                });
                r = l.CITY;
            }
            if (i) {
                if (!s[l.DISTRICT]) {
                    return {
                        useSimpleData: true
                    };
                }
                o.push({
                    type: l.DISTRICT,
                    text: i
                });
                r = l.DISTRICT;
            }
            return {
                predRankMap: s,
                predRankDetailList: o,
                showPredRankType: r,
                useSimpleData: !(a || t || i)
            };
        },
        init: (0, t._)(function () {
            var e;
            var that = this;
            var { lng: i, lat: s } = that;
            return (0, t.G)(
                (0, t.o)(
                    function () {
                        that.$showLoading();
                        return (0, t.f)(
                            (0, t.b)({
                                url: '/api/ktt_gateway/user/business/query_rank_setting',
                                $c: true,
                                $e: true,
                                $s: true,
                                data: {
                                    lng: i,
                                    lat: s
                                }
                            }),
                            function (i) {
                                var { result: s = {}, success: o } = i;
                                var { tagLength: r, tagMap: l } = that.processTagList(s);
                                if (o) {
                                    var u = (0, t.f0)(s.markExtInfo || []) || {};
                                    if (u.markId) {
                                        var { subType: d, status: p } = u || {};
                                        var g = p === c.LOCKED ? 62 : d;
                                        Object.assign(u, {
                                            iconUrl: (t.cp[g] || {}).icon || t.cp.defaultIcon
                                        });
                                    }
                                    var { useSimpleData: f, predRankMap: T, predRankDetailList: C, showPredRankType: m } = that.Bu(s);
                                    var v = that.Bv(s.commCaptLabelOption || []);
                                    that.s({
                                        currentSelectedRank: s.rankLabelType,
                                        province: s.province || '',
                                        city: s.city || '',
                                        district: s.district || '',
                                        useSimpleData: f,
                                        showPredRankType: m,
                                        predRankDetailList: C,
                                        labels: s.labels,
                                        maxTagChooseNum: s.maxTagChooseNum,
                                        predRank: s.predRank || [],
                                        predRankMap: T,
                                        modifiableCnt: s.modifiableCnt || 0,
                                        maxModifyCnt: s.maxModifyCnt,
                                        tagMap: l,
                                        currentTagLength: 1 + r,
                                        rankOptionVisible: null !== s.showRankOption && void 0 !== s.showRankOption,
                                        showRankOption: void 0 === s.showRankOption ? null : s.showRankOption,
                                        isCalculating: s.isCalculating == h.YES,
                                        avatar: s.avatar,
                                        nickname: s.nickname,
                                        curLevel: s.curLevel || {},
                                        helpSellTag: n.L[null === (e = s.curLevel) || void 0 === e ? void 0 : e.level],
                                        showCaptLevelToC: s.showCaptLevelToC || false,
                                        saleTagSelected: !!s.showCaptLevelToC,
                                        ageLabelContent: v,
                                        ageLabelSelected: !!(null == v ? void 0 : v.hasChoose),
                                        wordMouthInfo: u,
                                        currentTagList: s.tagList || []
                                    });
                                    that.BB();
                                }
                                that.$hideLoading();
                            }
                        );
                    },
                    function () {
                        (0, t.h)({
                            title: '数据异常，请稍后重试',
                            icon: 'none'
                        });
                    }
                )
            );
        }),
        Bv: function (e) {
            if (void 0 === e) {
                e = [];
            }
            return e.find((e) => e.tagOptId === u) || {};
        },
        Bw() {
            var { modifiableCnt: e, maxModifyCnt: t, isLast3DaysOfThisMonth: i } = this;
            if (t) {
                if (e > 0) {
                    if (i) {
                        return void this.$showModal(r);
                    }
                    this.s({
                        showAddressConfirmDialog: true
                    });
                } else {
                    this.$showModal(a({}, o));
                }
            } else {
                if (i) {
                    return void this.$showModal(r);
                }
                this.By();
            }
        },
        Bx() {
            this.s({
                showAddressConfirmDialog: false
            });
        },
        By: (0, t._)(function () {
            var that = this;
            that.Bx();
            return (0, t.f)(t.w.chooseLocation(), function (a) {
                var { latitude: t, longitude: i } = a || {};
                that.s(
                    {
                        lng: i,
                        lat: t
                    },
                    () => {
                        that.init();
                    }
                );
            });
        }),
        handleSelect(e) {
            var { type: a, disable: i } = (0, t.g)(e);
            if (!i) {
                var { currentSelectedRank: n } = this;
                var s = a !== n;
                this.BC(s, true) ||
                    ((n = a === n ? l.NONE : a),
                    this.s(
                        {
                            currentSelectedRank: n
                        },
                        () => {
                            this.BB();
                        }
                    ));
            }
        },
        Bz(a) {
            var { tagKey: i, idx: n } = (0, t.g)(a);
            var { tagMap: s } = this;
            var o = s[i][n];
            var r = !o.hasChoose;
            this.BC(r) ||
                ((o.hasChoose = !o.hasChoose),
                this.s(e({}, 'tagMap.' + i + '[' + n + ']', o), () => {
                    this.BB();
                }));
        },
        submit: (0, t.t)(
            (0, t._)(function () {
                var e;
                var that = this;
                var { currentSelectedRank: i, lng: n, lat: s, showRankOption: o, tagMap: r, hadSelectedLabelCount: l, maxTagChooseNum: h } = that;
                var { gamePlayTagOption: c, userConfigTagOptionList: d, opConfigProTagList: p } = r;
                if (!(l > h)) {
                    var g = [];
                    if (null === (e = that.ageLabelContent) || void 0 === e ? void 0 : e.tagOptId) {
                        g.push({
                            tag_opt_id: u,
                            has_choose: !!that.ageLabelSelected
                        });
                    }
                    return (0, t.G)(
                        (0, t.o)(
                            function () {
                                return (0, t.f)(
                                    (0, t.b)({
                                        url: '/api/ktt_gateway/user/business/modify_rank_setting',
                                        $c: true,
                                        $e: true,
                                        $s: true,
                                        data: {
                                            lng: n,
                                            lat: s,
                                            rank_label_type: i,
                                            game_play_tags: c.filter((e) => e.hasChoose).map((e) => e.scene),
                                            user_config_tags: d.filter((e) => e.hasChoose).map((e) => e.id),
                                            op_config_pro_tags: p.filter((e) => e.hasChoose).map((e) => e.tagNo),
                                            show_rank_option: null === o ? o : o ? 1 : 0,
                                            show_capt_level_to_c: that.saleTagSelected,
                                            comm_capt_label_mdf_list: g
                                        }
                                    }),
                                    function (e) {
                                        if (e.success) {
                                            (0, t.h)({
                                                title: '设置成功',
                                                icon: 'none'
                                            });
                                            setTimeout(() => {
                                                t.J.cancelEvent(159);
                                                t.J.trigger(159);
                                                (0, t.dy)();
                                            }, 2000);
                                        }
                                    }
                                );
                            },
                            function (e) {
                                var { errorMsg: a } = e;
                                (0, t.h)({
                                    title: a || '请稍后重试',
                                    icon: 'none'
                                });
                            }
                        )
                    );
                }
                (0, t.h)({
                    title: '最多只能设置' + h + '个标签',
                    icon: 'none'
                });
            }),
            2000
        ),
        BA() {
            this.$showModal(a({}, s));
        },
        BB() {
            var { currentSelectedRank: e, labels: a, tagMap: t, TAG_ITEMS: i } = this;
            var n = a.filter((a) => a.rankLabelType === e && a.labelText).length;
            var s = i.reduce((e, a) => e + t[a].filter((e) => !!e.hasChoose).length, 0);
            this.s({
                hadSelectedLabelCount: n + s,
                areaRankLabelCount: n
            });
        },
        BC(e, a) {
            var { hadSelectedLabelCount: i, maxTagChooseNum: n, areaRankLabelCount: s } = this;
            if (e) {
                if (s && a) {
                    return false;
                }
                if (i >= n) {
                    (0, t.h)({
                        title: '最多可选' + n + '个哦~',
                        icon: 'none'
                    });
                    return true;
                }
            }
        },
        BD(e) {
            var { value: a } = (0, t.g)(e);
            this.s({
                showRankOption: a
            });
        },
        BE() {
            (0, t.T)({
                pageName: 'ktt_help_sell_word_of_mouth',
                params: {
                    scene: 'person_center'
                }
            });
        },
        goToCargoGrade() {
            (0, t.O)({
                url: t.L.cargoGrade
            });
        },
        BF() {
            this.s({
                saleTagSelected: !this.saleTagSelected
            });
        },
        BG() {
            this.s({
                ageLabelSelected: !this.ageLabelSelected
            });
        }
    }
});
</script>
<style>
.cv4 {
    margin-top: 8rpx;
}
.cv5 {
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
    position: relative;
}
.cv5,
.cv5 .cv6,
.cv5 .cv7 {
    align-items: center;
    display: flex;
}
.cv5 .cv7 {
    left: 294rpx;
    position: absolute;
}
.cv5 .t {
    color: #9c9c9c;
}
.cv5 .r7 {
    max-width: 156rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.cv5 .cv8 {
    color: #58595b;
}
.cv9 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.cv_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1214.png.slim.png');
}
.zt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/669a.png.slim.png');
}
.x1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b44d.png.slim.png');
}
.cv- {
    height: 150rpx;
    width: 100%;
}
.cwa {
    background: #fff;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
}
.cwa .hk {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    width: 702rpx;
}
.gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9477.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
}
.ab {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6425.png.slim.png');
}
.cwb {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/dce5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 436rpx;
    width: 100%;
}
.cwc {
    background-color: #f0f0f0;
    margin-top: -208rpx;
    position: relative;
}
.cwc,
.cwc .cwd {
    border-radius: 24rpx 24rpx 0rpx 0rpx;
}
.cwc .cwd {
    background-image: linear-gradient(180deg, #fff, #fff 77%, #f0f0f0);
    height: 360rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
}
.cwc .cwe {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cd48.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 260rpx;
    position: absolute;
    right: 36rpx;
    top: -36rpx;
    width: 204rpx;
}
.cwc .cwf {
    display: inline-block;
    margin: -32rpx 0 20rpx 48rpx;
    max-width: 410rpx;
    position: relative;
}
.cwc .cwf .h {
    border: 4rpx solid #fff;
    border-radius: 16rpx;
    display: block;
    height: 120rpx;
    width: 120rpx;
}
.cwc .cwf .j {
    color: #151516;
    font-size: 36rpx;
    margin-top: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.cwc .cwf .cwg {
    align-items: flex-start;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    margin-top: 4rpx;
}
.cwc .cwf .ok {
    margin-right: 12rpx;
    margin-top: 12rpx;
}
.cwc .cwf .cwh {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.ck- {
    background-color: #fff;
    border: 2rpx solid #f0f0f0;
    border-radius: 16rpx;
    margin: 24rpx auto 0;
    padding: 24rpx;
    position: relative;
    width: 704rpx;
}
.ck- .cwi {
    line-height: 1;
}
.ck- .cwi .cwj {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: space-between;
}
.ck- .cwi .cwj,
.ck- .cwi .cwk {
    align-items: center;
    display: flex;
}
.ck- .cwi .cwk {
    color: #9c9c9c;
    font-size: 24rpx;
    justify-content: flex-start;
    margin-top: 16rpx;
}
.ck- .cwi .cwk image {
    height: 24rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.ck- .cwl {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 24rpx;
    padding-top: 24rpx;
}
.ck- .cwm {
    padding-top: 32rpx;
}
.ck- .cwn {
    border-top: 0;
    margin-top: 16rpx;
    padding-top: 16rpx;
}
.cwo {
    background-color: #fff9e4;
    border: none;
    color: #ff6722;
    font-size: 26rpx;
    padding: 18rpx 22rpx;
    width: 702rpx;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex: none;
    height: 22rpx;
    margin-left: 4rpx;
    width: 22rpx;
}
.cwp {
    background-image: linear-gradient(122deg, #fff4e1, #fffced);
    border: 2rpx solid #ffe6dd;
    border-radius: 16rpx;
    margin: 32rpx auto 0;
    padding: 24rpx;
    width: 656rpx;
}
.cwp .bs7 {
    align-content: center;
    display: flex;
    justify-content: space-between;
}
.cwp .bs7 .left {
    color: #151516;
    font-size: 26rpx;
    font-weight: 700;
}
.cwp .bs7 .right {
    color: #58595b;
    font-size: 26rpx;
}
.cwp .cwq {
    color: #58595b;
    font-size: 22rpx;
    margin-top: 16rpx;
}
.cwp .cwr {
    align-items: flex-start;
    background: hsla(0, 0%, 100%, 0.64);
    border: 2rpx solid #f1f1f1;
    border-radius: 8rpx;
    display: flex;
    justify-content: flex-start;
    margin-top: 16rpx;
    width: 606rpx;
}
.cwp .cwr .cws {
    color: #151516;
    flex: 1;
}
.cwp .cwr .cwt {
    align-items: center;
    display: flex;
    font-size: 24rpx;
    height: 92rpx;
    justify-content: flex-start;
    white-space: nowrap;
}
.cwp .cwr .cwt.b50 {
    color: #9c9c9c;
}
.cwp .cwr .cwt.a4t {
    background-color: #fff;
    border-color: #ff6722;
    border-style: solid none;
    border-width: 2rpx;
}
.cwp .cwr .cwt .cwu {
    border-radius: 4rpx;
    height: 44rpx;
    margin-right: 8rpx;
    width: 44rpx;
}
.cwp .cwr .cwt .cwv {
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 22rpx;
    line-height: 1;
    margin-left: 8rpx;
    padding: 4rpx;
}
.cwp .cwr .cwt .cww {
    color: #ff6722;
    font-size: 22rpx;
}
.cwp .cwr .cwx .cwt {
    padding-left: 24rpx;
}
.cwp .cwr .cwy .cwt {
    padding-right: 24rpx;
}
.cwp .cwr .cwx .a4t {
    border-left-style: solid;
    border-radius: 4rpx 0rpx 0rpx 4rpx;
}
.cwp .cwr .cwy .a4t {
    border-radius: 0rpx 4rpx 4rpx 0rpx;
    border-right-style: solid;
}
.cwz {
    align-items: center;
    display: flex;
    flex: auto;
    justify-content: flex-end;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.cwz .cw0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b4eb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex: none;
    height: 32rpx;
    width: 32rpx;
}
.cwz .cw1 {
    color: #9c9c9c;
    font-size: 26rpx;
}
.cwz .cw2 {
    color: #58595b;
    font-size: 26rpx;
    max-width: 390rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.cw3 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding-top: 24rpx;
}
.cw3 .cw4 {
    line-height: 26rpx;
}
.cw3 .cw4,
.cw5 {
    color: #58595b;
    font-size: 26rpx;
}
.cw5 {
    align-items: center;
    font-weight: 400;
    justify-content: flex-end;
}
.a29,
.cw5 {
    display: flex;
}
.a3s {
    height: 32rpx;
    width: auto;
}
.cw6 {
    align-items: center;
    color: rgba(128, 64, 0, 0.6);
    display: flex;
    font-size: 24rpx;
    justify-content: flex-end;
    line-height: 1;
}
.cw6 .a3e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/914b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.cw7 {
    display: block;
    height: 32rpx;
    max-width: 178rpx;
}
.cw8 {
    color: #151516;
    font-size: 26rpx;
    font-weight: 700;
    justify-content: space-between;
    margin-top: 24rpx;
}
.cw8,
.cw9 {
    align-items: center;
    display: flex;
}
.cw9 {
    justify-content: flex-start;
    margin-top: 8rpx;
}
.cw9 .cw_ {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-right: 40rpx;
    max-width: 180rpx;
    overflow: hidden;
    padding: 16rpx 0;
    position: relative;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.cw9 .cw_.cw- {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.cw9 .cw_.cw-:after {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 2rpx;
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
@import '@/packageCenter/pages/areaRankLabelSet/index.css';
</style>
