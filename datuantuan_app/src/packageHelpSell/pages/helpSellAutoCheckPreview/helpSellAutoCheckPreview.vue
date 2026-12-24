<template>
    <view>
        <r style="display: contents">
            <el usePlace title="自动审核"></el>
            <v class="be5">
                <v class="aiy ep_">
                    <v class="b4s ep7">
                        <v class="t">
                            <text>审核通过条件</text>
                            <text class="lq">(请至少设置一项)</text>
                        </v>
                        <v class="brd">
                            <v @tap.native="handleRuleTypeChange($event, { value: AUTO_CHECK_TYPE.CHECK_ONE })" class="bre" :data-value="AUTO_CHECK_TYPE.CHECK_ONE">
                                <m :select="passRule === AUTO_CHECK_TYPE.CHECK_ONE"></m>
                                <text class="lj">满足任一设置条件</text>
                            </v>
                            <v @tap.native="handleRuleTypeChange($event, { value: AUTO_CHECK_TYPE.CHECK_ALL })" class="bre" :data-value="AUTO_CHECK_TYPE.CHECK_ALL">
                                <m :select="passRule === AUTO_CHECK_TYPE.CHECK_ALL"></m>
                                <text class="lj">满足全部设置条件</text>
                            </v>
                        </v>
                    </v>
                    <v class="ctr">
                        <v class="des">
                            <v class="b9f">团成员人数需大于</v>
                            <v @tap.native="disabledBlock" class="ep8">
                                <input
                                    @blur="handleGroupMemberNumInput"
                                    @input="handleGroupMemberNumInput"
                                    class="setting-input"
                                    placeholder="请输入"
                                    placeholderClass="v4"
                                    type="number"
                                    :value="fansCntMin || null"
                                />
                            </v>
                            <v class="ep9">人</v>
                        </v>
                        <v class="des">
                            <v class="b9f">跟团次数需大于</v>
                            <v @tap.native="disabledBlock" class="ep8">
                                <input
                                    @blur="handleMemberOrderNumInput"
                                    @input="handleMemberOrderNumInput"
                                    class="setting-input"
                                    placeholder="请输入"
                                    placeholderClass="v4"
                                    type="number"
                                    :value="orderCntMin || null"
                                />
                            </v>
                            <v class="ep9">次</v>
                        </v>
                    </v>
                </v>
                <v class="aiy hmm">
                    <v class="b4s">
                        <text class="t">预计符合条件团长</text>
                        <v @tap.native="togglePreviewPanelShow" class="awm">
                            <text class="lk">{{ previewTotal }}人</text>
                            <v class="d" v-if="previewTotal"></v>
                        </v>
                    </v>
                    <v class="ctr">
                        <v class="ep-" v-if="conditionTexts.length">
                            满足以下{{ rulesNumText }}条件的团长将会自动通过审核
                            <v></v>
                            {{ conditionTexts[0] }}
                            <v></v>
                            <text v-if="conditionTexts.length > 1">{{ conditionTexts[1] }}</text>
                        </v>
                    </v>
                </v>
            </v>
            <t deltaHeight="162"></t>
            <v class="dt1">
                <v class="eqg">每日最多修改5次，请谨慎保存</v>
                <v class="ha">
                    <block v-if="autoEnable">
                        <v @tap.native="handleAuditCancel" class="u6 btn">关闭自动审核</v>
                        <v @tap.native="handleAuditSave" class="lm btn">保存</v>
                    </block>
                    <v @tap.native="handleAuditSave" class="lm btn" v-else>保存</v>
                </v>
                <e @onImpr="btnsImpr"></e>
                <t></t>
            </v>
            <p @close="togglePreviewPanelShow" :show="showPreviewPanel">
                <v class="eqa" slot="body">
                    <v class="m6">
                        <text class="t">以下符合条件的帮卖申请将直接通过</text>
                        <v @tap.native.stop.prevent="togglePreviewPanelShow" class="bq"></v>
                    </v>
                    <scroll-view scrollY class="br4">
                        <s @loadMore="loadCheckPreview" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" noMoreText="没有更多了" :rootMargin="200">
                            <v class="eqb" v-for="(item, index) in previewList" :key="index">
                                <v class="h">
                                    <a :src="item.avatar" vClass="g3" :webp="false"></a>
                                </v>

                                <v class="dd">
                                    <v class="bb-">
                                        <text class="j">{{ ownSellRecord.nickname }}</text>
                                    </v>
                                    <v class="eqc">
                                        <v>
                                            团成员数
                                            <text class="ka">{{ item.followerCnt }}</text>
                                        </v>
                                        <v>
                                            跟团人次
                                            <text class="ka">{{ item.followActivityCnt }}</text>
                                        </v>
                                    </v>
                                    <v class="eqd" v-if="item.inviteNickname">
                                        <v class="eqe"></v>
                                        <text>由{{ item.inviteNickname }}推荐</text>
                                    </v>
                                    <v class="eqf">备注：{{ item.remark }}</v>
                                </v>
                            </v>
                        </s>
                    </scroll-view>
                    <t deltaHeight="138"></t>
                    <v class="dt1">
                        <v class="ha">
                            <v @tap.native="togglePreviewPanelShow" class="u6 btn">返回修改</v>
                            <v @tap.native="togglePreviewPanelShow" class="lm btn">确定</v>
                        </v>
                        <t></t>
                    </v>
                </v>
            </p>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../$/a5');
var n = require('../../c');
var i = require('../../$/kq');
var s = require('../../$/v');
var r = 1000000;
var o = 5000000;
var l = 4961650;
(0, a.p)({
    mixins: [s.m],
    pageProperties: n.W,
    pageNumber: 1,
    lockings: {
        cancelBtn: false,
        confirmBtn: false
    },
    data: {
        AUTO_CHECK_TYPE: n.U,
        autoEnable: false,
        fansCntMin: 0,
        orderCntMin: 0,
        passRule: n.U.CHECK_ONE,
        rulesNumText: '',
        conditionTexts: [],
        showPreviewPanel: false,
        previewTotal: 0,
        previewList: [],
        hasMore: false,
        loading: false
    },
    onLoad() {
        this.getAutoCheckSettings();
    },
    getAutoCheckSettings: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, i.g)({
                data: {
                    setting_code: [3]
                }
            }).catch(e.e),
            function (a) {
                var i = (0, e.k)(a || {}, 'result.helpSellAuditSetting') || {};
                that.setData({
                    autoEnable: !!i.autoEnable,
                    fansCntMin: +i.fansCntMin,
                    orderCntMin: +i.orderCntMin,
                    passRule: +i.passRule || n.U.CHECK_ONE,
                    hasMore: !!i.autoEnable
                });
                that.setRulesText();
            }
        );
    }),
    loadCheckPreview: (0, e._)(function () {
        var that = this;
        that.setData({
            loading: true
        });
        var { fansCntMin: i, orderCntMin: s, passRule: r, previewList: o } = that;
        that.$baseRequest(
            t(
                t({}, n.X),
                {},
                {
                    noErrorToast: true,
                    convertRequestToSnake: true,
                    data: {
                        pageNumber: that.pageNumber,
                        pageSize: 10,
                        auditStatus: 0,
                        previewAuditSetting: {
                            autoEnable: true,
                            fansCntMin: i,
                            orderCntMin: s,
                            passRule: r
                        }
                    }
                }
            )
        )
            .then((t) => {
                var { total: e, recommendHelpSellInfoVolist: n } = (t || {}).result || {};
                that.setData({
                    hasMore: !!n.length,
                    loading: false,
                    previewTotal: e,
                    previewList: (1 === that.pageNumber ? [] : o).concat(n)
                });
                if (n.length) {
                    that.pageNumber++;
                }
            })
            .catch(() => {
                that.setData({
                    loading: false
                });
            });
        return (0, e.f)();
    }),
    handleRuleTypeChange(t) {
        var { value: a } = (0, e.g)(t);
        a = parseInt(a, 10);
        var { passRule: i, fansCntMin: s, orderCntMin: r } = this;
        if (a !== i) {
            a !== n.U.CHECK_ALL || (s && r)
                ? (this.setData({
                      passRule: a
                  }),
                  this.handlePreview())
                : this.$showToast({
                      title: '此项需先将团成员人数和跟团次数条件补充完整'
                  });
        }
    },
    handleGroupMemberNumInput(t) {
        var { value: a } = (0, e.g)(t);
        if ((a = Math.max(parseInt(a, 10), 0)) > r) {
            this.$showToast({
                title: '团成员人数限制不能超过1000000人'
            });
            a = Math.min(a, r);
        }
        this.setData({
            fansCntMin: a
        });
        this.handlePreview();
    },
    handleMemberOrderNumInput(t) {
        var { value: a } = (0, e.g)(t);
        if ((a = Math.max(parseInt(a, 10), 0)) > o) {
            this.$showToast({
                title: '跟团次数限制不能超过5000000次'
            });
            a = Math.min(a, o);
        }
        this.setData({
            orderCntMin: a
        });
        this.handlePreview();
    },
    togglePreviewPanelShow() {
        if (this.previewTotal) {
            this.setData({
                showPreviewPanel: !this.showPreviewPanel
            });
        }
    },
    handlePreview: (0, e.bX)(
        function () {
            this.setRulesText();
            if (this.validateConditionAndRule()) {
                this.pageNumber = 1;
                this.loadCheckPreview();
            }
        },
        300,
        {
            trailing: true
        }
    ),
    handleAuditSave() {
        var that = this;
        this.$click({
            page_el_sn: l
        });
        if (
            !this.lockings.confirmBtn &&
            this.validateConditionAndRule({
                showToast: true
            })
        ) {
            this.$click({
                page_el_sn: 5217690
            });
            this.lockings.confirmBtn = true;
            (0, e.i)({
                title: '请稍候',
                mask: true
            });
            var { fansCntMin: i, orderCntMin: s, passRule: r } = this;
            this.$baseRequest(
                t(
                    t({}, e.f7),
                    {},
                    {
                        convertRequestToSnake: true,
                        data: {
                            autoAuditSetting: {
                                autoEnable: true,
                                fansCntMin: i,
                                orderCntMin: s,
                                passRule: r || n.U.CHECK_ONE
                            }
                        }
                    }
                )
            )
                .then(
                    (0, e._)(function (t) {
                        (0, e.j)();
                        that.lockings.confirmBtn = false;
                        return (0, e.D)(function () {
                            if (t && t.success) {
                                that.enabled = true;
                                return (0, e.f)(
                                    (0, e.aj)({
                                        title: '自动审核' + (that.enabled ? '设置' : '开启') + '成功'
                                    }),
                                    function () {
                                        (0, e.dy)();
                                    }
                                );
                            }
                        });
                    })
                )
                .catch((t) => {
                    (0, e.j)();
                    this.lockings.confirmBtn = false;
                });
        }
    },
    handleAuditCancel() {
        var that = this;
        this.lockings.cancelBtn ||
            (this.$click({
                page_el_sn: 5217691
            }),
            (this.lockings.cancelBtn = true),
            this.$click({
                page_el_sn: 5217691
            }),
            (0, e.i)({
                title: '请稍候',
                mask: true
            }),
            this.$baseRequest(
                t(
                    t({}, e.f7),
                    {},
                    {
                        noErrorToast: true,
                        convertRequestToSnake: true,
                        data: {
                            autoAuditSetting: {
                                autoEnable: false
                            }
                        }
                    }
                )
            )
                .then(
                    (0, e._)(function (t) {
                        (0, e.j)();
                        that.lockings.cancelBtn = false;
                        return (0, e.D)(function () {
                            if (t && t.success) {
                                that.enabled = false;
                                return (0, e.f)(
                                    (0, e.aj)({
                                        title: '已关闭自动审核'
                                    }),
                                    function () {
                                        (0, e.dy)();
                                    }
                                );
                            }
                        });
                    })
                )
                .catch((t) => {
                    (0, e.j)();
                    this.lockings.cancelBtn = false;
                    this.$showToast({
                        title: '关闭失败，请重试'
                    });
                }));
    },
    btnsImpr() {
        this.$impr({
            page_el_sn: l
        });
    },
    validateConditionAndRule(t) {
        var { showToast: e = false } = void 0 === t ? {} : t;
        var { fansCntMin: a, orderCntMin: i, passRule: s } = this;
        return [n.U.CHECK_ONE, n.U.CHECK_ALL].includes(s) && (a || i)
            ? !!(s !== n.U.CHECK_ALL || (a && i)) ||
                  (e &&
                      this.$showToast({
                          title: '审核条件与审核规则不匹配，请修改'
                      }),
                  false)
            : (e &&
                  this.$showToast({
                      title: '请设置完整的审核条件和审核规则'
                  }),
              false);
    },
    setRulesText() {
        var { passRule: t, fansCntMin: e, orderCntMin: a } = this;
        this.setData({
            rulesNumText: t === n.U.CHECK_ALL ? '全部' : t === n.U.CHECK_ONE ? '任一' : '',
            conditionTexts:
                e && a ? ['1. 团成员人数需大于' + e + '人；', '2. 跟团次数需大于' + a + '次'] : e ? ['1. 团成员人数需大于' + e + '人'] : a ? ['1. 跟团次数需大于' + a + '次'] : []
        });
    }
});
</script>
<style>
.be5 .aiy {
    background-color: #fff;
    margin-top: 24rpx;
}
.be5 .aiy:first-child {
    margin-top: 0;
}
.be5 .aiy .b4s {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 42rpx;
    min-height: 96rpx;
    padding: 24rpx 32rpx;
}
.be5 .aiy .b4s.ep7 {
    display: block;
}
.be5 .aiy .b4s .t {
    color: #151516;
}
.be5 .aiy .b4s .lq {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-left: 8rpx;
}
.be5 .aiy .b4s .awm {
    align-items: center;
    display: flex;
}
.be5 .aiy .b4s .awm .lk {
    color: #58595b;
    line-height: 48rpx;
}
.be5 .aiy .b4s .awm .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b6d3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.be5 .aiy .des {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 42rpx;
    padding: 0 32rpx;
}
.be5 .aiy .des:last-child {
    border-bottom: 0;
}
.be5 .aiy .des .b9f {
    flex-shrink: 0;
    margin-right: 16rpx;
}
.be5 .aiy .des .ep8 {
    flex-grow: 1;
    text-align: right;
}
.be5 .aiy .des .ep8 input {
    color: #58595b;
}
.be5 .aiy .des .ep9 {
    flex-shrink: 0;
    margin-left: 8rpx;
}
.be5 .aiy .des .v4 {
    color: #9c9c9c;
}
.be5 .ep_ .b4s {
    padding: 28rpx 32rpx 32rpx;
}
.be5 .ep_ .brd {
    display: flex;
    margin-top: 26rpx;
}
.be5 .ep_ .brd .bre {
    display: flex;
    margin-left: 52rpx;
}
.be5 .ep_ .brd .bre:first-child {
    margin-left: 0;
}
.be5 .ep_ .brd .bre .lj {
    color: #151516;
    font-size: 30rpx;
    line-height: 36rpx;
    margin-left: 16rpx;
}
.be5 .ep- {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    padding: 24rpx 32rpx;
}
.eqa {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
}
.eqa .m6 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 36rpx;
    font-weight: 700;
    height: 108rpx;
    padding: 0 32rpx;
    position: relative;
}
.eqa .m6 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 30rpx;
    top: 30rpx;
    width: 48rpx;
}
.eqa .br4 {
    max-height: 712rpx;
}
.eqa .eqb {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.eqa .eqb:first-child {
    border-top: 0;
}
.eqa .eqb .h {
    overflow: hidden;
    position: relative;
}
.eqa .eqb .h::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.eqa .eqb .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 76rpx;
    width: 76rpx;
}
.eqa .eqb .h .g3 {
    display: block;
    height: 100%;
    width: 100%;
}
.eqa .eqb .dd {
    color: #58595b;
    flex-grow: 1;
    font-size: 26rpx;
    line-height: 1;
    margin-left: 20rpx;
}
.eqa .eqb .dd .bb- {
    display: flex;
    margin-top: -4rpx;
}
.eqa .eqb .dd .bb- .j {
    color: #151516;
    font-size: 30rpx;
    line-height: 36rpx;
}
.eqa .eqb .dd .eqc {
    display: flex;
    margin-top: 14rpx;
}
.eqa .eqb .dd .eqc v,
.eqa .eqb .dd .eqc view {
    margin-left: 32rpx;
}
.eqa .eqb .dd .eqc v .ka,
.eqa .eqb .dd .eqc view .ka {
    color: #151516;
    margin-left: 8rpx;
}
.eqa .eqb .dd .eqc v:first-child,
.eqa .eqb .dd .eqc view:first-child {
    margin-left: 0;
}
.eqa .eqb .dd .eqd {
    display: flex;
    line-height: 30rpx;
    margin-top: 16rpx;
}
.eqa .eqb .dd .eqd .eqe {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cd41.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.eqa .eqb .dd .eqf {
    margin-top: 16rpx;
    max-width: 590rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dt1 {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
}
.dt1 .eqg {
    background: #fff9e4;
    color: #58595b;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 24rpx;
    width: 100vw;
}
.dt1 .ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx;
}
.dt1 .ha .btn {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    display: flex;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 86rpx;
    margin-left: 24rpx;
}
.dt1 .ha .btn:first-child {
    margin-left: 0;
}
.dt1 .ha .btn.u6 {
    background-color: #fff;
    color: var(--theme-color-green, #07c160);
}
.dt1 .ha .btn.lm {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
</style>
