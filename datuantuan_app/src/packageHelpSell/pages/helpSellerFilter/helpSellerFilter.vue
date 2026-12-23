<template>
    <view>
        <r style="display: contents">
            <el usePlace title="批量取消帮卖团长"></el>
            <v class="w_">
                <v
                    @tap.native="q1($event, { path: 'viewUnbindHelpSellers', value: false })"
                    :class="'tab-item ' + (viewUnbindHelpSellers ? '' : 'lz')"
                    data-path="viewUnbindHelpSellers"
                    :data-value="false"
                >
                    <v class="a97">新增筛选</v>
                </v>
                <v
                    data-value
                    @tap.native="q1($event, { path: 'viewUnbindHelpSellers' })"
                    :class="'tab-item ' + (viewUnbindHelpSellers ? 'lz' : '')"
                    data-path="viewUnbindHelpSellers"
                >
                    <v class="a97">已解除关系团长</v>
                </v>
            </v>
            <block v-if="viewUnbindHelpSellers">
                <v class="eut" v-if="hasMore || unbindList[0].length">
                    <s @loadMore="I2" :hasMore="hasMore" :loading="loading" noMoreText="" :rootMargin="300">
                        <v class="c_8">
                            <v class="mn">
                                <v class="euu">团长信息</v>
                                <v class="euu">帮卖金额</v>
                                <v class="euu">解除帮卖时间</v>
                                <v class="euu">操作</v>
                            </v>
                            <v class="dju">
                                <block v-for="(list, index) in unbindList" :key="index">
                                    <v class="mk" v-for="(item, index1) in list" :key="index1">
                                        <v class="mm">
                                            <v class="h">
                                                <a :src="item.avatar" vClass="g3" :webp="false"></a>
                                            </v>
                                            <v class="j">{{ ownSellRecord.nickname }}</v>
                                        </v>

                                        <v class="mm">¥{{ item.fmtHelpOrderAmt }}</v>

                                        <v class="mm">{{ item.fmtOperateTime }}</v>

                                        <v
                                            @tap.native="I3($event, { index, unique, userNo: item.userNo })"
                                            class="mm btn"
                                            :data-index="index"
                                            :data-unique="unique"
                                            :data-user-no="item.userNo"
                                        >
                                            撤回
                                        </v>
                                    </v>
                                </block>
                            </v>
                        </v>
                    </s>
                </v>
                <v class="tt" v-else>
                    <bw hintText="暂无数据"></bw>
                </v>
            </block>
            <block v-else>
                <v class="aiy">
                    <v class="nj">
                        <v class="t">批量取消帮卖团长</v>
                        <v class="dd">这是一项对帮卖团长筛选后批量取消的功能，可在某一时间段内根据所设置的条件对帮卖团长的能力进行筛选，筛选出来后可选择其中团长取消帮卖身份。</v>
                    </v>
                </v>
                <v class="aiy">
                    <v @tap.native="IV" class="des">
                        <v class="b9f">筛选时间范围</v>
                        <v class="ep8">
                            <v v-if="activeTimeText">{{ activeTimeText }}</v>
                            <v class="v4" v-else>请选择</v>
                        </v>
                        <v class="ep9 d"></v>
                    </v>
                </v>
                <v class="aiy">
                    <v class="b4s">
                        <text class="t">筛选条件</text>
                        <text class="lq">(请至少设置一项)</text>
                    </v>
                    <v class="ctr">
                        <v class="des">
                            <v class="b9f">帮卖金额小于等于</v>
                            <v class="ep8">
                                <input
                                    @blur="IX"
                                    @input="q1"
                                    class="setting-input"
                                    data-path="helpOrderAmt"
                                    placeholder="请输入"
                                    placeholderClass="v4"
                                    type="digit"
                                    :value="helpOrderAmt"
                                />
                            </v>
                            <v class="ep9">元</v>
                        </v>
                        <v class="des">
                            <v class="b9f">推荐团长数小于等于</v>
                            <v class="ep8">
                                <input
                                    @blur="IY"
                                    @input="q1"
                                    class="setting-input"
                                    data-path="recUserCnt"
                                    placeholder="请输入"
                                    placeholderClass="v4"
                                    type="number"
                                    :value="recUserCnt"
                                />
                            </v>
                            <v class="ep9">人</v>
                        </v>
                        <v class="des">
                            <v class="b9f">成为帮卖团长天数大于等于</v>
                            <v class="ep8">
                                <input
                                    @blur="IZ"
                                    @input="q1"
                                    class="setting-input"
                                    data-path="helpSellDay"
                                    placeholder="请输入"
                                    placeholderClass="v4"
                                    type="number"
                                    :value="helpSellDay"
                                />
                            </v>
                            <v class="ep9">天</v>
                        </v>
                    </v>
                </v>
                <v class="aiy">
                    <v class="b4s">
                        <text class="t">筛选条件规则</text>
                    </v>
                    <v class="ctr">
                        <v @tap.native="I1" class="des">
                            <v class="b9f">条件规则</v>
                            <v class="ep8">
                                <v :class="helpSellDay ? 'v4' : ''" v-if="CHECK_RULE_MAP[checkRuleType]">{{ CHECK_RULE_MAP[checkRuleType] }}</v>
                                <v class="v4" v-else>请选择</v>
                            </v>
                            <v class="ep9 d"></v>
                        </v>
                    </v>
                </v>
                <v @tap.native="I4" class="eus">
                    <m height="32" :select="disableHelpSellRec" width="32"></m>
                    <v class="m2">不选中为我推荐团长的人</v>
                </v>
            </block>
            <t deltaHeight="162"></t>
            <v class="dt1" v-if="!viewUnbindHelpSellers">
                <v class="ha">
                    <v @tap.native="handleConfirm" class="lm btn">确定</v>
                </v>
                <t></t>
            </v>
            <d2
                haveBefore
                @close="setDataBooleanChange($event, { path: 'showOperatePanel' })"
                @onValueChange="handleOperateChange($event, { path: 'showOperatePanel' })"
                data-path="showOperatePanel"
                :haveBeforeBorder="false"
                :options="operatePanelOptions"
                :show="showOperatePanel"
            >
                <v class="euo" slot="before">请选择筛选条件规则</v>
            </d2>
            <p overHeader slow @close="setDataBooleanChange($event, { path: 'showTimePanel' })" data-path="showTimePanel" :show="showTimePanel">
                <v class="eup" slot="body">
                    <v class="fo">
                        <v class="t">选择考察时间</v>
                        <v @tap.native="setDataBooleanChange($event, { path: 'showTimePanel' })" class="bq" data-path="showTimePanel"></v>
                    </v>
                    <v class="br4">
                        <v class="euq">
                            <v
                                @tap.native="q1($event, { path: 'activeTimeIndex', value: index })"
                                :class="'eur ' + (activeTimeIndex === index ? 'lz' : '')"
                                data-path="activeTimeIndex"
                                :data-value="index"
                                v-for="(item, index) in timeSelectorList"
                                :key="index"
                            >
                                {{ item.name }}
                            </v>
                        </v>
                    </v>
                    <v class="ha">
                        <v @tap.native="IW" class="lm btn">确认</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.HELPSELL_CHECK_TYPE = void 0;
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../c');
function s(e) {
    return t(
        t({}, e),
        {},
        {
            fmtHelpOrderAmt: i.N.price(e.helpOrderAmt, 100),
            fmtOperateTime: i.N.formatTime(Math.floor(e.operateTime / 1000), 'YYYY/MM/dd')
        }
    );
}
class r extends i.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(t({}, a.aN), e),
            pageSizeKey: 'page_size',
            listIdKey: 'last_row_key',
            useListId: true,
            pageSize: 20,
            key: 'userNo',
            name: 'UnbindModel'
        });
    }
    setListId(e) {
        this.listId = e.lastRowKey || '';
    }
    formatList(e) {
        return (e.deletedHelpSellLogVolist || []).map(s);
    }
}
var l = (exports.HELPSELL_CHECK_TYPE = {
    CHECK_ONE: 1,
    CHECK_ALL: 2
});
var n = e(e({}, l.CHECK_ONE, '满足任一项所设置条件'), l.CHECK_ALL, '满足每个所设置条件');
(0, i.f_)({
    behaviors: [i.a],
    pageProperties: a.aO,
    initProperties: {
        model: null
    },
    data: {
        CHECK_RULE_MAP: n,
        operatePanelOptions: Object.keys(n).map((e) => ({
            key: e,
            title: n[e]
        })),
        timeSelectorList: [
            {
                name: '全部',
                key: 1
            },
            {
                name: '近1周',
                key: 2
            },
            {
                name: '近1个月',
                key: 3
            },
            {
                name: '近3个月',
                key: 4
            }
        ],
        viewUnbindHelpSellers: false,
        activeTimeText: '',
        activeTimeIndex: 0,
        helpOrderAmt: '',
        recUserCnt: '',
        helpSellDay: '',
        checkRuleType: -1,
        showOperatePanel: false,
        showTimePanel: false,
        disableHelpSellRec: true,
        hasMore: true,
        loading: false,
        unbindList: [[]],
        unbindMap: {}
    },
    methods: {
        onShow() {
            this.I2();
        },
        q1(t) {
            var { path: a, value: s } = (0, i.g)(t);
            this.s(e({}, a, s));
        },
        IV() {
            var { activeTimeText: e, timeSelectorList: t } = this;
            this.$click({
                page_el_sn: 5214915
            });
            var i = t.findIndex((t) => t.name === e);
            this.s({
                showTimePanel: true,
                activeTimeIndex: i >= 0 ? i : 0
            });
        },
        IW() {
            var { activeTimeIndex: e, timeSelectorList: t } = this;
            this.s({
                activeTimeText: t[e].name,
                showTimePanel: false
            });
        },
        IX(e) {
            var { value: t } = (0, i.g)(e);
            this.$click({
                page_el_sn: 5214916
            });
            String(t).trim()
                ? this.s({
                      helpOrderAmt: i.N.price(Math.max(100 * t, 0), 100)
                  })
                : this.s({
                      helpOrderAmt: ''
                  });
        },
        IY(e) {
            var { value: t } = (0, i.g)(e);
            this.$click({
                page_el_sn: 5214917
            });
            String(t).trim()
                ? ((t = Math.max(parseInt(t) || 0, 0)),
                  this.s({
                      recUserCnt: '' + t
                  }))
                : this.s({
                      recUserCnt: ''
                  });
        },
        IZ(e) {
            var { value: t } = (0, i.g)(e);
            var a = t.trim();
            var s = {
                helpSellDay: a
            };
            if (a) {
                s.checkRuleType = l.CHECK_ALL;
            }
            this.s(s);
        },
        I0() {
            var { helpOrderAmt: e, recUserCnt: t, helpSellDay: i } = this;
            return [i, e, t].filter((e) => '' !== e).length;
        },
        I1() {
            var { checkRuleType: e, helpSellDay: t } = this;
            this.$click({
                page_el_sn: 5214918
            });
            if (t) {
                this.$showToast({
                    title: '设置成为帮卖团长天数后不支持修改'
                });
            } else {
                var i = this.I0();
                e === l.CHECK_ONE && i < 2
                    ? this.$showToast({
                          title: '请设置至少2项筛选条件后才可修改规则',
                          icon: 'none'
                      })
                    : this.s({
                          showOperatePanel: true
                      });
            }
        },
        handleOperateChange(e) {
            var { value: t } = (0, i.g)(e);
            t = parseInt(t);
            var a = this.I0();
            t === l.CHECK_ALL && a < 2
                ? this.$showToast({
                      title: '此项需设置至少2项筛选条件',
                      icon: 'none'
                  })
                : this.s({
                      checkRuleType: t
                  });
        },
        handleConfirm() {
            if (this.validateConditionAndRule()) {
                this.$click({
                    page_el_sn: 5214919
                });
                i.J.trigger(217, this.getSubmitData());
                (0, i.O)({
                    url: i.L.helpSellerSelection
                });
            }
        },
        getModel() {
            this.model ||
                (this.model = new r({
                    data: {
                        sortType: 1
                    }
                }));
            return this.model;
        },
        I2() {
            var e = this.getModel();
            this.s({
                loading: true
            });
            e.getNextPage()
                .then((e) => {
                    var { abort: t, hasMore: i, list: a = [], pageNumber: s } = e;
                    t ||
                        this.s({
                            hasMore: i,
                            loading: false,
                            unbindList: 1 === s ? [a] : this.unbindList.concat([a])
                        });
                })
                .catch(() => {
                    this.s({
                        loading: false,
                        hasMore: false
                    });
                });
        },
        I3: (0, i._)(function (s) {
            var that = this;
            var { userNo: l, index: n, unique: o } = (0, i.g)(s);
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, a.aP),
                            {},
                            {
                                data: {
                                    userNo: l
                                }
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    if (t && t.success) {
                        that.$showToast({
                            title: '恢复关系成功',
                            icon: 'none'
                        });
                        var { unbindMap: i } = that;
                        var a = i[o] || [];
                        a.splice(n, 1);
                        that.s(e({}, 'unbindMap.' + o, a));
                    } else {
                        that.$showToast({
                            title: '恢复关系失败请重试',
                            icon: 'none'
                        });
                    }
                }
            );
        }),
        validateConditionAndRule() {
            var { checkRuleType: e, helpSellDay: t } = this;
            var i = this.I0();
            if (!n[e] || i < 1) {
                this.$showToast({
                    title: '请设置完整的筛选条件和条件规则',
                    icon: 'none'
                });
                return false;
            }
            if (e === l.CHECK_ALL && i < 2) {
                var a = t ? '请完善其他设置条件' : '筛选条件与条件规则不匹配，请修改';
                this.$showToast({
                    title: a,
                    icon: 'none'
                });
                return false;
            }
            return true;
        },
        getSubmitData() {
            var { helpOrderAmt: e, recUserCnt: t, checkRuleType: i, disableHelpSellRec: a, helpSellDay: s, timeSelectorList: r, activeTimeIndex: l } = this;
            var n = {
                queryDateInfo: r[l] || {},
                conditionRule: i,
                exceptPtk: a
            };
            if (parseFloat(e) >= 0) {
                Object.assign(n, {
                    helpOrderAmt: Math.round(100 * parseFloat(e)),
                    helpOrderAmtCondition: 1
                });
            }
            if (parseInt(t) >= 0) {
                Object.assign(n, {
                    recUserCnt: parseInt(t),
                    recUserCntCondition: 1
                });
            }
            if (parseInt(s) >= 0) {
                Object.assign(n, {
                    helpSellDay: parseInt(s),
                    helpSellDayCondition: 2
                });
            }
            return n;
        },
        I4: (0, i._)(function () {
            var that = this;
            var { disableHelpSellRec: t } = that;
            that.s({
                disableHelpSellRec: !t
            });
            return (0, i.D)(function () {
                if (t) {
                    return (0, i.f)(
                        that.$showModal({
                            title: '确定要选中为我推荐团长的人吗？',
                            content: '选中他们会让你的帮卖团长大大减少，可能影响你的销售额进一步增长',
                            confirmText: '取消选中',
                            cancelText: '仍要选中'
                        }),
                        function (t) {
                            if (t && t.confirm) {
                                that.s({
                                    disableHelpSellRec: true
                                });
                            }
                        }
                    );
                }
            });
        })
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.aiy {
    background-color: #fff;
    margin-top: 24rpx;
}
.aiy:first-child {
    margin-top: 0;
}
.aiy .b4s {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 44rpx;
    padding: 26rpx 32rpx;
}
.aiy .b4s .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.aiy .b4s .lq {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-left: 8rpx;
}
.aiy .des {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 42rpx;
    padding: 0 32rpx;
}
.aiy .des:last-child {
    border-bottom: 0;
}
.aiy .des .b9f {
    flex-shrink: 0;
    margin-right: 16rpx;
}
.aiy .des .ep8 {
    flex-grow: 1;
    text-align: right;
}
.aiy .des .ep9 {
    flex-shrink: 0;
    margin-left: 8rpx;
}
.aiy .des .v4 {
    color: #9c9c9c;
}
.w_ {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.w_ .tab-item {
    align-items: center;
    display: flex;
    flex: 1;
    justify-content: center;
}
.w_ .tab-item .a97 {
    border-bottom: 4rpx solid transparent;
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 96rpx;
}
.w_ .tab-item.lz .a97 {
    border-bottom-color: var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.nj {
    padding: 32rpx 32rpx 28rpx;
}
.nj .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.nj .dd {
    line-height: 40rpx;
    margin-top: 16rpx;
}
.euo,
.nj .dd {
    color: #58595b;
    font-size: 28rpx;
}
.euo {
    border-bottom: 1px solid #f4f4f4;
    line-height: 28rpx;
    padding: 34rpx 0;
    text-align: center;
}
.eup {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
}
.eup .fo {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 108rpx;
    padding: 0 32rpx;
    position: relative;
}
.eup .fo .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 1;
}
.eup .fo .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 32rpx;
    top: 30rpx;
    width: 48rpx;
}
.eup .euq {
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.eup .euq .eur {
    background-color: #f8f8f8;
    border-radius: 6rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 64rpx;
    line-height: 64rpx;
    text-align: center;
    width: 160rpx;
}
.eup .euq .eur.lz {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.eup .br4 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 522rpx;
}
.ha {
    display: flex;
    padding: 24rpx;
}
.ha .btn {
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
.ha .btn:first-child {
    margin-left: 0;
}
.ha .btn.lm {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.eus {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    padding: 32rpx;
}
.eus .m2 {
    margin-left: 16rpx;
}
.dt1 {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
}
.eut {
    display: flex;
    overflow-x: auto;
}
.eut .c_8 {
    background-color: #fff;
    flex-shrink: 0;
}
.eut .c_8 .mn {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 30rpx;
    padding: 0 32rpx;
}
.eut .c_8 .dju {
    font-size: 26rpx;
    padding: 24rpx 32rpx;
}
.eut .c_8 .mk,
.eut .c_8 .mn {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-wrap: nowrap;
    margin-top: 24rpx;
}
.eut .c_8 .mk:first-child,
.eut .c_8 .mn:first-child {
    margin-top: 0;
}
.eut .c_8 .euu,
.eut .c_8 .mm {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    margin-left: 24rpx;
}
.eut .c_8 .euu:nth-child(1),
.eut .c_8 .mm:nth-child(1) {
    margin-left: 0;
    width: 202rpx;
}
.eut .c_8 .euu:nth-child(2),
.eut .c_8 .mm:nth-child(2) {
    width: 136rpx;
}
.eut .c_8 .euu:nth-child(3),
.eut .c_8 .mm:nth-child(3) {
    width: 218rpx;
}
.eut .c_8 .euu:nth-child(4),
.eut .c_8 .mm:nth-child(4) {
    width: 60rpx;
}
.eut .c_8 .euu {
    height: 96rpx;
}
.eut .c_8 .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 56rpx;
    margin-right: 12rpx;
    overflow: hidden;
    position: relative;
    width: 56rpx;
}
.eut .c_8 .h::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.eut .c_8 .h .g3 {
    border-radius: 8rpx;
    display: block;
    height: 100%;
    width: 100%;
}
.eut .c_8 .j {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eut .c_8 .btn {
    color: var(--theme-color-green, #07c160);
}
</style>
