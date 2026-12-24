<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="pageTitle"></el>
            <v class="ad1">
                <v @tap.native="changeLabelPanel" :class="'gl3 ' + (layerType ? 'gl4' : '')" v-if="showFilterEntry">
                    {{ layerType ? layerLabel : '按标签筛选' }}
                    <v class="c9k"></v>
                </v>
                <v @tap.native.stop.prevent="switchTab($event, { tab: HELP_TAB.amountDown })" class="tab-item" :data-tab="HELP_TAB.amountDown">
                    <v :class="'j2 ' + (helpActiveTab === HELP_TAB.amountUp || helpActiveTab === HELP_TAB.amountDown ? 'ad4' : '')">帮卖金额</v>
                    <v class="ad6">
                        <v :class="'ad7 ad8 ' + (helpActiveTab === HELP_TAB.amountUp ? 'ad9' : '')"></v>
                        <v :class="'ad7 ad_ ' + (helpActiveTab === HELP_TAB.amountDown ? 'ad-' : '')"></v>
                    </v>
                </v>
                <v @tap.native.stop.prevent="switchTab($event, { tab: HELP_TAB.memberDown })" class="tab-item" :data-tab="HELP_TAB.memberDown">
                    <v :class="'j2 ' + (helpActiveTab === HELP_TAB.memberUp || helpActiveTab === HELP_TAB.memberDown ? 'ad4' : '')">成员数</v>
                    <v class="ad6">
                        <v :class="'ad7 ad8 ' + (helpActiveTab === HELP_TAB.memberUp ? 'ad9' : '')"></v>
                        <v :class="'ad7 ad_ ' + (helpActiveTab === HELP_TAB.memberDown ? 'ad-' : '')"></v>
                    </v>
                </v>
            </v>
            <s
                @loadMore="getNextPage"
                :hasMore="helpSellInfo.hasMore"
                :loading="helpSellInfo.loading"
                noMoreText="没有更多了"
                observerBgColor="#f0f0f0"
                :rootMargin="2000"
                v-if="helpSellInfo.list.length > 0 || helpSellInfo.hasMore"
            >
                <nv
                    useCheckBox
                    @onItemChoose="handleItemChoose"
                    :index="index"
                    :isSelected="selectMap[item.userNo]"
                    :item="item"
                    v-for="(item, index) in helpSellInfo.list"
                    :key="index"
                ></nv>
            </s>
            <v class="tt" v-else-if="!helpSellInfo.loadin">
                <bw hintText="暂无数据"></bw>
            </v>
            <v class="ha">
                <v class="eo8">
                    <v @tap.native="handleSelectAll" class="b-c">
                        <m :select="allSelected"></m>
                        <v class="lj">快选{{ selectedCountLimit }}</v>
                    </v>
                    <v @tap.native="handleReset" class="bm1 etn">清除已选</v>
                    <v @tap.native="handleConfirm" class="bm1 eto">确认(已选{{ selectedLen }})</v>
                </v>
                <t></t>
            </v>
            <t></t>
            <ce @emitter="selectMapObserver" :depsAry="[selectMap]"></ce>
            <p slow @close="closeLabelPanel" :show="showFilterLabelPanel" title="按标签筛选">
                <v class="br4" slot="body">
                    <v @tap.native="changeLayerType($event, { index })" class="f9" :data-index="index" v-for="(item, index) in LAYER_LIST" :key="index">
                        <v class="hkm">
                            <v class="lj">{{ item.label }}</v>
                            <v class="ef1">{{ item.desc }}</v>
                        </v>

                        <m :select="selectLayerType === item.type"></m>
                    </v>
                    <v class="jr">
                        <v @tap.native="handleChangeType" class="btn">确定</v>
                    </v>
                    <t></t>
                </v>
            </p>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var l = require('../../$/lk');
var i = require('../../c');
var s = require('../../$/ji');
var r = [
    {
        label: '高潜新秀',
        desc: '排名前20%团长，帮卖GMV涨幅前20%',
        type: 4
    },
    {
        label: '高粘性',
        desc: '连续12周帮卖团长',
        type: 6
    },
    {
        label: '新帮卖',
        desc: '近30天新成为帮卖',
        type: 7
    }
];
var n = {
    amountUp: 1,
    amountDown: 2,
    memberUp: 3,
    memberDown: 4
};
var c = {
    1001: '已帮卖团长',
    1002: '未帮卖团长'
};
var o = {
    1001: 1,
    1002: 2
};
var h = {
    text: '近7天',
    type: 1
};
class u extends t.B {
    constructor(e) {
        super({
            requestConfig: {
                url: '/api/ktt_gateway/business/statistics/activity/help_list/stat/query',
                $s: true,
                $c: true,
                timeLimit: h
            },
            pageNumberKey: 'pageNumber',
            pageSizeKey: 'pageSize',
            pageSize: 50,
            key: 'userNo',
            name: 'HelpSellModel'
        });
    }
    formatData(e) {
        var a = (0, t.am)();
        var { text: i } = this.requestConfig.timeLimit || {};
        var { helpSellList: s, hasMore: r } = e.result;
        this.hasMore = r;
        return s.map((e) => {
            var { layerTypeList: s = [] } = e;
            Object.assign(e, {
                helpSellAmountYuan: t.N.price(e.helpSellAmount, 100),
                recentOpenTimes: parseInt(e.recentHelpSellActivityOpenAt, 10) ? t.N.timeSpan((0, l.f)(e.recentHelpSellActivityOpenAt) / 1000, a / 1000) : '',
                recentViewTimes: parseInt(e.recentHelpSellActivityVisitAt, 10) ? t.N.timeSpan((0, l.f)(e.recentHelpSellActivityVisitAt) / 1000, a / 1000) : '',
                filterHelpSellAmountYuan: t.N.price(e.helpSellAmount7d, 100),
                filterActivityCnt: e.helpSellActivityOpenNum7d,
                helpSellCountTimeText: i,
                isPotent: s.includes(4),
                isHigh: s.includes(6),
                isNewer: s.includes(7)
            });
            return e;
        });
    }
}
var p = {
    list: [],
    hasMore: true,
    loading: false
};
(0, a.p)({
    pageProperties: i.aN,
    data: {
        pageTitle: '',
        HELP_TAB: n,
        helpActiveTab: n.amountDown,
        helpSellInfo: (0, t.dB)(p),
        selectMap: {},
        selectedLen: 0,
        type: 1,
        selectedCountLimit: 0,
        showFilterLabelPanel: false,
        showFilterEntry: false,
        LAYER_LIST: r,
        layerType: null,
        layerLabel: '',
        selectLayerType: null
    },
    userNoList: [],
    userNoMap: {},
    cancelFunc: null,
    onLoad: (0, t._)(function () {
        var that = this;
        that.initQuery();
        if (1002 == +that.scene) {
            that.queryHelpSellLayerManage();
        }
        return (0, t.f)(that.initSelectCountLimit(), function () {
            return (0, t.f)(that.loadToTarget(), function () {
                that.initSelectedReveiver();
            });
        });
    }),
    queryHelpSellLayerManage: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/business/statistics/help_sell/layer/manage',
                    $c: true
                })
                .catch(t.e),
            function (t) {
                if (t && t.result) {
                    var { helpSellLayerManageStatVo: a } = t.result;
                    var { effHelpSellCnt: l } = a || {};
                    that.setData({
                        showFilterEntry: l >= 100
                    });
                }
            }
        );
    }),
    initSelectCountLimit: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that.$baseRequest(
                e(
                    e({}, s.g),
                    {},
                    {
                        data: {
                            scene: that.scene,
                            activityNo: that.activityNo
                        }
                    }
                )
            ),
            function (e) {
                var { result: { selectedCountLimit: t } = {} } = e;
                that.setData({
                    selectedCountLimit: t
                });
            }
        );
    }),
    initSelectedReveiver() {
        this.$eventChannel.once(274, (e) => {
            (0, t.aE)(e) || this.selectByUserList(e);
        });
    },
    initQuery() {
        var { help_sell_send_scene: e, collection_activity_no: t } = this.$query;
        this.activityNo = t;
        this.scene = e;
        this.setData({
            pageTitle: c[e],
            type: o[e]
        });
    },
    getModel() {
        this.model || (this.model = new u());
        return this.model;
    },
    loadToTarget: (0, t._)(function () {
        var e = false;
        var that = this;
        var { selectedCountLimit: l } = that;
        var i = false;
        that.cancelFunc = () => {
            i = true;
        };
        that.$showLoading({
            title: '加载中...'
        });
        var s = l / 50;
        var r = 0;
        return (0, t.n)(
            (0, t.eT)(
                function () {
                    return !e && r < s;
                },
                function () {
                    return r++;
                },
                function () {
                    var {
                        helpSellInfo: { hasMore: l }
                    } = that;
                    return (0, t.D)(function () {
                        if (l && !i) {
                            return (0, t.a8)(that.getNextPage().catch(t.e));
                        }
                        e = true;
                    });
                }
            ),
            function () {
                that.$hideLoading();
            }
        );
    }),
    getNextPage() {
        var { helpActiveTab: e, type: t, layerType: a } = this;
        var l = this.getModel();
        this.setData({
            'helpSellInfo.loading': true
        });
        return l
            .getNextPage({
                data: {
                    sortType: e,
                    activityNo: this.activityNo,
                    type: t,
                    layerType: a
                }
            })
            .then((e) => {
                var { list: t, pageNumber: a, abort: l, hasMore: i } = e;
                if (!l) {
                    var s = 1 === a ? t : this.helpSellInfo.list.concat(t);
                    this.setData({
                        helpSellInfo: {
                            list: s,
                            loading: false,
                            hasMore: i
                        }
                    });
                    this.userNoList = s.map((e) => ((this.userNoMap[e.userNo] = e), e.userNo));
                }
            })
            .catch((e) => {
                this.setData({
                    'helpSellInfo.loading': false,
                    'helpSellInfo.hasMore': false
                });
            });
    },
    getSelectList() {
        var {
            selectMap: e,
            helpSellInfo: { list: t }
        } = this;
        return t.filter((t) => e[t.userNo]);
    },
    handleSelectAll() {
        var { userNoList: e } = this;
        var { allSelected: t, selectedCountLimit: a } = this;
        if (e.length) {
            var l;
            var i = !t;
            l = t ? {} : e.slice(0, a).reduce((e, t) => ((e[t] = true), e), {});
            this.setData({
                allSelected: i,
                selectMap: l
            });
        }
    },
    handleReset() {
        this.setData({
            allSelected: false,
            selectMap: {}
        });
    },
    handleItemChoose(e) {
        var { selectMap: a, selectedCountLimit: l } = this;
        var { value: i } = (0, t.g)(e) || {};
        var { userNo: s } = i;
        a[s] ? delete a[s] : (a[s] = true);
        if (Object.values(a).length > l) {
            this.$showToast({
                title: '单次最多选择' + l + '条'
            });
            return void delete a[s];
        }
        this.setData({
            selectMap: a
        });
    },
    selectByUserList(e) {
        if (void 0 === e) {
            e = [];
        }
        var { selectMap: a } = this;
        e.forEach((e) => {
            if (this.userNoMap[e]) {
                a[e] = true;
            }
        });
        t.J.trigger(273, Object.keys(a));
        this.setData({
            selectMap: a
        });
    },
    handleConfirm() {
        var { selectedLen: e, selectMap: a } = this;
        if (0 === e) {
            return this.$showToast({
                title: '请选择至少1条'
            });
        }
        t.J.trigger(273, Object.keys(a));
        (0, t.dy)();
    },
    switchTab: (0, t.bM)(
        (0, t._)(function (e) {
            var a;
            var that = this;
            var { tab: i } = (0, t.g)(e);
            var s = parseInt(i, 10);
            var { helpActiveTab: r } = that;
            a = r === s ? s - 1 : s;
            that.model.reset();
            that.setData({
                helpSellInfo: (0, t.dB)(p),
                helpActiveTab: a,
                layerType: null,
                layerLabel: ''
            });
            if (that.cancelFunc) {
                that.cancelFunc();
            }
            that.loadToTarget();
            return (0, t.f)();
        })
    ),
    selectMapObserver(e) {
        var { value: a } = (0, t.g)(e);
        this.setData({
            selectedLen: Object.values(a).length
        });
    },
    changeLabelPanel() {
        var { layerType: e } = this;
        this.setData({
            showFilterLabelPanel: true,
            selectLayerType: e
        });
    },
    closeLabelPanel() {
        this.setData({
            showFilterLabelPanel: false
        });
    },
    changeLayerType(e) {
        var { index: a } = (0, t.g)(e);
        var { type: l } = r[a];
        this.setData({
            selectLayerType: this.selectLayerType === l ? null : l
        });
    },
    handleChangeType() {
        var { selectLayerType: e, layerType: a } = this;
        if (e !== a) {
            var l = r.filter((t) => t.type === e);
            this.setData({
                layerType: e,
                layerLabel: (0, t.k)(l, '0.label') || '',
                helpActiveTab: e ? null : n.amountDown,
                showFilterLabelPanel: false,
                helpSellInfo: (0, t.dB)(p)
            });
            this.model.reset();
            if (this.cancelFunc) {
                this.cancelFunc();
            }
            this.loadToTarget();
        } else {
            this.closeLabelPanel();
        }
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
.ad1 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    width: 100%;
}
.ad1,
.ad1 .gl3 {
    align-items: center;
    display: flex;
}
.ad1 .gl3 {
    color: #58595b;
    flex-shrink: 0;
    font-size: 28rpx;
    height: 80rpx;
    justify-content: center;
    width: 250rpx;
}
.ad1 .gl3.gl4 {
    color: var(--theme-color-green, #07c160);
}
.ad1 .gl3.gl4 .c9k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e979.png.slim.png');
}
.ad1 .gl3 .c9k,
.ad1 .gl3.gl4 .c9k {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    width: 40rpx;
}
.ad1 .gl3 .c9k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2dda.png.slim.png');
    margin-left: 4rpx;
}
.ad1 .tab-item {
    align-items: center;
    display: flex;
    flex: 1;
    height: 80rpx;
    justify-content: center;
}
.ad1 .tab-item .j2 {
    color: #58595b;
    font-size: 28rpx;
    margin-right: 8rpx;
}
.ad1 .tab-item .j2.ad4 {
    color: var(--theme-color-green, #07c160);
}
.ad1 .tab-item .ad6 .ad7 {
    border-color: transparent;
    border-style: solid;
    border-width: 8rpx 7rpx;
}
.ad1 .tab-item .ad6 .ad7.ad8 {
    border-bottom-color: #ccc;
    border-top: none;
    margin-bottom: 4rpx;
}
.ad1 .tab-item .ad6 .ad7.ad9 {
    border-bottom-color: var(--theme-color-green, #07c160);
}
.ad1 .tab-item .ad6 .ad7.ad_ {
    border-bottom: none;
    border-top-color: #ccc;
}
.ad1 .tab-item .ad6 .ad7.ad- {
    border-top-color: var(--theme-color-green, #07c160);
}
.ha {
    background-color: #fff;
    bottom: 0;
    box-shadow: 0-1px 0 0#ededed;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.ha .eo8,
.ha .eo8 .b-c {
    align-items: center;
    display: flex;
}
.ha .eo8 .b-c {
    color: #58595b;
    font-size: 28rpx;
    padding: 0 48rpx 0 8rpx;
}
.ha .eo8 .lj {
    margin-left: 16rpx;
}
.ha .eo8 .bm1 {
    border-radius: 8rpx;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 258rpx;
}
.ha .eo8 .etn {
    background-color: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
}
.ha .eo8 .eto {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    margin-left: 22rpx;
}
.br4 {
    background: #fff;
}
.br4 .f9 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 138rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.br4 .f9 .lj {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.br4 .f9 .ef1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.br4 .jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 40rpx;
    padding: 24rpx;
}
.br4 .jr .btn {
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
</style>
