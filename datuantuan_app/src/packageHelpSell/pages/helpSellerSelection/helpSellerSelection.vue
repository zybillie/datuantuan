<template>
    <view>
        <r style="display: contents">
            <el usePlace title="帮卖团长筛选"></el>
            <v class="be5">
                <v class="aiy ex1">
                    <v class="b4s">
                        <v class="t">筛选设置</v>
                    </v>
                    <v class="ctr">
                        <v class="rt" v-if="timeRangeText">
                            <v class="left">筛选时间范围</v>
                            <v class="right">{{ timeRangeText }}</v>
                        </v>
                        <v class="rt" v-if="ruleTextList.length">
                            <v class="left">筛选条件</v>
                            <v class="right">
                                <block v-for="(item, index) in ruleTextList" :key="index">
                                    <text>{{ item }}</text>

                                    <v></v>
                                </block>
                            </v>
                        </v>
                        <v class="rt">
                            <v class="left">筛选条件规则</v>
                            <v class="right">{{ conditionText }}</v>
                        </v>
                    </v>
                </v>
                <v class="aiy table-card">
                    <v class="b4s">
                        <v class="t">筛选团长</v>
                    </v>
                    <v class="list-card" v-if="hasMore || filterHelpSellerList.length">
                        <s @loadMore="loadFilterHelpSellerList" :hasMore="hasMore" :loading="loading" noMoreText="" :rootMargin="300">
                            <v class="c_8">
                                <v class="ex2">
                                    <v class="mn">
                                        <v class="euu ex4"></v>
                                        <v class="euu">团长信息</v>
                                    </v>
                                    <v class="dju">
                                        <v @tap.native="handleSelect($event, { index })" class="mk" :data-index="index" v-for="(item, index) in filterHelpSellerList" :key="index">
                                            <v class="mm ex9">
                                                <m :select="item.selected"></m>
                                            </v>

                                            <v class="mm ex_">
                                                <v class="h">
                                                    <a :src="item.avatar" vClass="g3" :webp="false"></a>
                                                </v>
                                                <v class="j">{{ ownSellRecord.nickname }}</v>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                                <scroll-view enableFlex scrollX @scroll="handleScroll" :class="'dl_ ' + (showLeftShadow ? 'ex3' : '')">
                                    <v class="mn">
                                        <v class="euu ex5">帮卖金额</v>
                                        <v class="euu ex5">推荐团长</v>
                                        <v class="euu">成为帮卖团长天数</v>
                                    </v>
                                    <v class="dju">
                                        <v @tap.native="handleSelect($event, { index })" class="mk" :data-index="index" v-for="(item, index) in filterHelpSellerList" :key="index">
                                            <v class="mm ex6 ex7">¥{{ item.fmtHelpOrderAmt }}</v>

                                            <v class="mm ex6">{{ item.recUserCnt }}</v>

                                            <v class="mm ex8">{{ item.helpSellDay || 0 }}</v>
                                        </v>
                                    </v>
                                </scroll-view>
                            </v>
                        </s>
                    </v>
                </v>
            </v>
            <v class="tt" v-if="!hasMore && !filterHelpSellerList.length">
                <bw hintText="暂无数据"></bw>
            </v>
            <t deltaHeight="162"></t>
            <v class="dt1">
                <v class="ha">
                    <v @tap.native="handleSelectAll" class="ax2">
                        <m :select="selectAll"></m>
                        <text>全选</text>
                    </v>
                    <v @tap.native="handleUnbindHelpSell" class="lm">
                        确定解除帮卖关系
                        <block v-if="selectedList.length">({{ selectedList.length }})</block>
                    </v>
                </v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var l = require('../../../c');
var i = require('../../$/a5');
var s = require('../../c');
class r extends l.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(t({}, s.be), e),
            useListId: true,
            pageSize: 50,
            key: 'userNo',
            name: 'FilterHelpSellerList'
        });
    }
    formatList(e) {
        return ((null == e ? void 0 : e.helpSellConditionVolist) || []).map((e) =>
            t(
                t({}, e),
                {},
                {
                    fmtHelpOrderAmt: l.N.price(e.helpOrderAmt, 100),
                    selected: false
                }
            )
        );
    }
}
(0, i.p)({
    pageProperties: s.bd,
    helpSellerListModel: null,
    data: {
        timeRangeText: '',
        ruleTextList: [],
        conditionText: '',
        filterHelpSellerList: [],
        hasMore: true,
        loading: false,
        selectedList: [],
        selectAll: false,
        showLeftShadow: false
    },
    onLoad() {
        var that = this;
        l.J.listen(217, function (t) {
            if (void 0 === t) {
                t = {};
            }
            var {
                queryDateInfo: i = {},
                helpOrderAmt: s,
                helpOrderAmtCondition: r,
                recUserCnt: a,
                recUserCntCondition: o,
                conditionRule: n,
                helpSellDay: d,
                helpSellDayCondition: h
            } = t;
            var c = [];
            if (parseFloat(s) >= 0) {
                c.push('帮卖金额' + (1 === r ? '小于' : '大于') + '等于' + l.N.price(s, 100) + '元');
            }
            if (parseInt(a) >= 0) {
                c.push('推荐团长数' + (1 === o ? '小于' : '大于') + '等于' + a + '位');
            }
            if (parseInt(d) >= 0) {
                c.push('成为帮卖团长天数' + (1 === h ? '小于' : '大于') + '等于' + d + '天');
            }
            that.setData({
                timeRangeText: i.name,
                ruleTextList: c,
                conditionText: '满足' + (1 === n ? '任一项' : '每个') + '所设置条件'
            });
            that.getModel().reset();
            that.getModel().updateRequestParams({
                data: {
                    helpOrderAmt: s,
                    helpOrderAmtCondition: r,
                    recUserCnt: a,
                    recUserCntCondition: o,
                    conditionRule: n,
                    helpSellDay: d,
                    helpSellDayCondition: h,
                    queryDateType: i.key,
                    useScrollQuery: true
                }
            });
            that.loadFilterHelpSellerList();
        });
    },
    onUnload() {
        l.J.cancel(217);
    },
    handleSelect(t) {
        var { index: i } = (0, l.g)(t);
        var { selectedList: s, filterHelpSellerList: r } = this;
        var { selected: a, userNo: o } = r[i];
        if (a) {
            var n = s.findIndex((e) => e === o);
            if (n >= 0) {
                s.splice(n, 1);
            }
        } else {
            s.push(o);
        }
        this.setData(e(e({}, 'filterHelpSellerList[' + i + '].selected', !a), 'selectedList', s));
    },
    handleSelectAll() {
        var { selectAll: e, filterHelpSellerList: t, selectedList: l } = this;
        if (!e && t.length > 50) {
            this.$showToast({
                title: '最多一次可解除50位团长的帮卖关系',
                icon: 'none'
            });
            var i = 50 - l.length;
            if (i <= 0) {
                return;
            }
            for (var s = 0, r = t.length; i && s < r; s++) {
                t[s].selected || ((t[s].selected = true), i--);
            }
        } else {
            t.forEach((t) => (t.selected = !e));
        }
        this.setData({
            selectAll: !e,
            selectedList: e ? [] : t.filter((e) => e.selected).map((e) => e.userNo),
            filterHelpSellerList: t
        });
    },
    handleUnbindHelpSell: (0, l._)(function () {
        var that = this;
        var { selectedList: i } = that;
        if (i.length) {
            if (!(i.length > 50)) {
                return (0, l.f)(
                    that.$showModal({
                        content: '确定解除帮卖关系？'
                    }),
                    function (r) {
                        return (0, l.D)(function () {
                            if (r.confirm) {
                                that.$showLoading({
                                    title: '解除帮卖关系中...'
                                });
                                return (0, l.f)(
                                    that
                                        .$baseRequest(
                                            t(
                                                t({}, s.bf),
                                                {},
                                                {
                                                    data: {
                                                        userNoList: i
                                                    }
                                                }
                                            )
                                        )
                                        .catch(l.e),
                                    function (t) {
                                        (t && t.success) || that.$hideLoading();
                                        return (0, l.f)((0, l.cP)(3000), function () {
                                            that.getModel().reset();
                                            that.loadFilterHelpSellerList();
                                            that.$hideLoading();
                                            that.$showToast({
                                                title: '帮卖关系解除成功'
                                            });
                                            that.setData({
                                                selectedList: [],
                                                selectAll: false
                                            });
                                        });
                                    }
                                );
                            }
                        });
                    }
                );
            }
            that.$showToast({
                title: '最多一次可解除50位团长的帮卖关系',
                icon: 'none'
            });
        } else {
            that.$showToast({
                title: '请先选择团长',
                icon: 'none'
            });
        }
    }),
    getModel() {
        this.helpSellerListModel || (this.helpSellerListModel = new r());
        return this.helpSellerListModel;
    },
    loadFilterHelpSellerList() {
        var e = this.getModel();
        this.setData({
            loading: true
        });
        return e
            .getNextPage()
            .then((e) => {
                var { list: t = [], pageNumber: l, abort: i, hasMore: s } = e;
                if (!i) {
                    var r = t.filter((e) => e.isHelpSellNow);
                    this.setData({
                        hasMore: s,
                        loading: false,
                        filterHelpSellerList: 1 === l ? r : this.filterHelpSellerList.concat(r)
                    });
                }
            })
            .catch(() => {
                this.setData({
                    loading: false,
                    hasMore: false
                });
            });
    },
    handleScroll(e) {
        var { scrollLeft: t } = e.detail;
        var { showLeftShadow: l } = this;
        t > 5 && !l
            ? this.setData({
                  showLeftShadow: true
              })
            : t < 5 &&
              l &&
              this.setData({
                  showLeftShadow: false
              });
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
.be5 .aiy {
    background-color: #fff;
    margin-top: 24rpx;
}
.be5 .aiy:first-child {
    margin-top: 0;
}
.be5 .aiy .b4s {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 40rpx;
    padding: 28rpx 32rpx;
}
.be5 .aiy .b4s .t {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
}
.be5 .ex1 .ctr {
    padding: 12rpx 32rpx;
}
.be5 .ex1 .rt {
    display: flex;
    font-size: 28rpx;
    line-height: 52rpx;
}
.be5 .ex1 .rt .left {
    color: #151516;
    flex-shrink: 0;
    width: 192rpx;
}
.be5 .ex1 .rt .right {
    color: #58595b;
    flex-grow: 1;
}
.be5 .c_8 {
    align-items: center;
    display: flex;
}
.be5 .c_8 .ex2 {
    width: 340rpx;
}
.be5 .c_8 .dl_ {
    width: 410rpx;
}
.be5 .c_8 .dl_.ex3 {
    box-shadow: inset 12rpx 0 12rpx 0 rgba(0, 0, 0, 0.059);
}
.be5 .c_8 .mn {
    font-size: 30rpx;
}
.be5 .c_8 .dju {
    font-size: 26rpx;
}
.be5 .c_8 .mk,
.be5 .c_8 .mn {
    align-items: center;
    color: #151516;
    display: flex;
}
.be5 .c_8 .mm {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.be5 .c_8 .euu,
.be5 .c_8 .mm {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    height: 96rpx;
}
.be5 .c_8 .ex4 {
    width: 92rpx;
}
.be5 .c_8 .ex5,
.be5 .c_8 .ex6 {
    width: 144rpx;
}
.be5 .c_8 .ex7 {
    color: #ff6722;
}
.be5 .c_8 .ex8 {
    min-width: 272rpx;
}
.be5 .c_8 .ex9 {
    justify-content: center;
    width: 92rpx;
}
.be5 .c_8 .ex_ {
    padding-right: 24rpx;
    width: 248rpx;
}
.be5 .c_8 .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 56rpx;
    margin-right: 12rpx;
    overflow: hidden;
    position: relative;
    width: 56rpx;
}
.be5 .c_8 .h::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.be5 .c_8 .h .g3 {
    border-radius: 8rpx;
    display: block;
    height: 100%;
    width: 100%;
}
.be5 .c_8 .j {
    max-width: 156rpx;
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
.dt1 .ha {
    display: flex;
    padding: 24rpx;
}
.dt1 .ha .ax2 {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-grow: 1;
    font-size: 28rpx;
    padding-left: 8rpx;
}
.dt1 .ha .ax2 text {
    margin-left: 8rpx;
}
.dt1 .ha .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-shrink: 0;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 86rpx;
    margin-left: 24rpx;
    width: 538rpx;
}
.tt {
    background-color: #fff;
}
</style>
