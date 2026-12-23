<template>
    <view>
        <r style="display: contents">
            <el usePlace title="分类管理"></el>
            <v class="edr">
                <v :class="'bun ' + (opStatus !== OP_STATUS.INIT && opStatus !== OP_STATUS.BATCH ? 'c48' : '')" :style="'top: ' + navBarHeight + 'px'">
                    <block v-if="opStatus === OP_STATUS.INIT">
                        <v class="t">商品分类</v>
                        <v @tap.native="handleBatchClass" class="by1">批量分类</v>
                        <v @tap.native="handleSortOrder" class="by1">调整顺序</v>
                    </block>
                    <block v-else-if="opStatus === OP_STATUS.BATCH">
                        <v class="t">批量分类</v>
                        <v @tap.native="handleQuitBatch" class="by1" v-if="showQuitBtn">退出操作</v>
                    </block>
                    <block v-else>
                        <v class="t">
                            调整顺序
                            <v class="c49">长按拖拽可移动顺序</v>
                        </v>
                        <v @tap.native="handleSubmitSort" class="by1">完成</v>
                    </block>
                </v>
                <movable-area @touchend="handleTouchEnd" class="tab-container" :style="'height: ' + sortTabs.length * itemHeight + 'px;'" v-if="opStatus === OP_STATUS.SORT">
                    <movable-view
                        @change="handleChange"
                        :class="'tab-item eds ' + (targetId === item.tabId && dragging ? 'p0' : '')"
                        :damping="40"
                        direction="vertical"
                        :disabled="!dragging"
                        :style="'height: ' + itemHeight + 'px;'"
                        :y="item.y"
                        v-for="(item, index) in sortTabs"
                        :key="index"
                    >
                        <v class="ahj">
                            <v class="a0o">{{ item.tabName }}</v>
                            ({{ item.doingSize }})
                        </v>

                        <v @touchstart.native="handleDragStart($event, { id: item.tabId, index })" class="dlh" :data-id="item.tabId" :data-index="index" v-if="!item.disable">
                            <v class="cpe"></v>
                        </v>
                    </movable-view>
                </movable-area>
                <block v-else>
                    <v class="tab-wrap" v-for="(tabKey, index) in tabs" :key="index">
                        <v class="tab-item">
                            <v @tap.native="handleChangeExpand($event, { tabKey })" class="ahj" :data-tab-key="tabKey">
                                <v class="a0o">{{ tabsMap[tabKey].tabName }}</v>
                                ({{ tabsMap[tabKey].doingSize }})
                            </v>
                            <block v-if="opStatus === OP_STATUS.INIT && !tabsMap[tabKey].disable">
                                <v @tap.native="handleShowModifyModal($event, { tabKey })" class="bhw" :data-tab-key="tabKey">修改</v>
                                <v class="h9"></v>
                            </block>
                            <v @tap.native="handleChangeExpand($event, { tabKey })" class="c0b" :data-tab-key="tabKey">
                                <v :class="'bn- ' + (tabsMap[tabKey].isExpand ? '' : 'edt')"></v>
                            </v>
                        </v>

                        <v class="a61" v-if="tabsMap[tabKey].isExpand">
                            <v
                                @tap.native="handleSelectGoods($event, { unique })"
                                class="adc"
                                :data-unique="unique"
                                v-for="(unique, index1) in tabsMap[tabKey].doingList"
                                :key="index1"
                            >
                                <m class="bix" :select="selectedMap[unique]" v-if="opStatus === OP_STATUS.BATCH"></m>

                                <v :class="'abe ' + (opStatus === OP_STATUS.BATCH ? 'edu' : '')">
                                    <j externalClass="fj" :src="goodsMap[unique].goodsCover"></j>
                                    <v class="adg">
                                        <v class="d0">{{ goodsMap[unique].goodsName }}</v>
                                        <v class="ep">¥{{ goodsMap[unique].fmtPrice }}</v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </block>
                <hw @confirm="handleConfirm" okText="更换分类为" v-if="opStatus === OP_STATUS.BATCH"></hw>
                <t v-else></t>
            </v>
            <ld showChangeCategory @close="handleChangeCategoryModal" @submit="changeCategory" @update="queryCategory" :categoryList="categoryList" v-if="showChangeCategory"></ld>
            <la @close="handleCloseModifyModal" @edit="handleModifyName" :categoryId="modifyTabKey" :categoryName="tabsMap[modifyTabKey].tabName" v-if="showAddCategory"></la>
            <i overDialog wxModal id="promotionChangeModal">
                <v>
                    所选商品包含活动商品（秒杀/拼团/助力/阶梯价），更换普通商品分类后活动
                    <text>自动失效</text>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var e = require('../../$/kx');
var s = require('../../c');
var i = require('../../$/a5');
require('../../../n/bh/a');
var { navBarHeight: o } = (0, a.H)();
var r = {
    INIT: 1,
    BATCH: 2,
    SORT: 3
};
(0, i.p)({
    pageProperties: s.dY,
    data: {
        editingIndex: -1,
        tabs: [],
        tabsMap: {},
        goodsMap: {},
        opStatus: r.INIT,
        OP_STATUS: r,
        showQuitBtn: false,
        selectedMap: {},
        showChangeCategory: false,
        showAddCategory: false,
        itemHeight: (0, a.I)(96),
        sortTabs: [],
        categoryList: [],
        categoryMap: {},
        navBarHeight: o
    },
    onLoad() {
        if (this.cancelTabsManage) {
            this.cancelTabsManage();
        }
        this.cancelTabsManage = a.J.listenOnce(130, (t) => {
            var { tabs: a, tabsMap: e, displayMarketTabKey: s, goodsMap: i = {}, onlyBatch: o = false } = t;
            this.setData({
                tabs: a.filter((t) => e[t].doingSize),
                filterTabs: a.filter((t) => !e[t].doingSize),
                tabsMap: e,
                displayMarketTabKey: s,
                goodsMap: i,
                opStatus: o ? r.BATCH : r.INIT
            });
        });
        this.queryCategory();
    },
    onUnload() {
        if (this.cancelTabsManage) {
            this.cancelTabsManage();
        }
    },
    handleBatchClass() {
        this.$click({
            page_el_sn: 6430240
        });
        this.setData({
            opStatus: r.BATCH,
            showQuitBtn: true
        });
    },
    handleQuitBatch() {
        this.setData({
            opStatus: r.INIT
        });
    },
    handleChangeExpand(e) {
        var { tabKey: s } = (0, a.g)(e);
        var { tabsMap: i } = this;
        i[s] = t(
            t({}, i[s]),
            {},
            {
                isExpand: !i[s].isExpand
            }
        );
        this.setData({
            tabsMap: i
        });
    },
    handleSelectGoods(t) {
        var { unique: e } = (0, a.g)(t);
        var { opStatus: s, selectedMap: i } = this;
        if (s === r.BATCH) {
            i[e] = !i[e];
            this.setData({
                selectedMap: i
            });
        }
    },
    queryCategory: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that.$baseRequest(s.I).catch(() => {}),
            function (o) {
                if (o && o.result) {
                    var { list: r = [] } = o.result;
                    var d = {};
                    var n = (r || []).map((a) => {
                        var i = a.isSysDefault ? s.dZ : a.categoryName;
                        var o = (0, e.t)(i);
                        d[o] = true;
                        return t(
                            t({}, a),
                            {},
                            {
                                categoryName: i
                            }
                        );
                    });
                    that.categoryList = n;
                    that.setData({
                        categoryList: (0, a.dB)(n),
                        categoryMap: d
                    });
                }
            }
        );
    }),
    handleChangeCategoryModal() {
        var { showChangeCategory: t, categoryMap: e, tabs: s, tabsMap: i } = this;
        if (t) {
            this.setData({
                showChangeCategory: false
            });
        } else {
            var o = (0, a.dB)(this.categoryList);
            s.forEach((t) => {
                if (!e[t]) {
                    var { tabName: a } = i[t];
                    o.unshift({
                        categoryName: a
                    });
                }
            });
            this.setData({
                showChangeCategory: true,
                categoryList: o
            });
        }
    },
    handleConfirm: (0, a._)(function () {
        var that = this;
        var { selectedMap: e, goodsMap: s } = that;
        var i = Object.keys(e).filter((t) => e[t]);
        if (i.length) {
            that.$click({
                page_el_sn: 6430286
            });
            var o = i.filter((t) => s[t].isPromotion).length;
            return (0, a.D)(function () {
                if (o) {
                    return (0, a.f)(
                        that.$showModal({
                            title: '确定更换商品分类吗？',
                            id: 'promotionChangeModal'
                        }),
                        function (a) {
                            if (a.confirm) {
                                that.handleChangeCategoryModal();
                            }
                        }
                    );
                }
                that.handleChangeCategoryModal();
            });
        }
        that.$showToast({
            title: '请选择商品'
        });
    }),
    changeCategory(s) {
        var { categoryName: i } = (0, a.g)(s);
        var o = i.trim();
        var r = (0, e.t)(o);
        var { tabsMap: d, tabs: n, selectedMap: h, filterTabs: g, goodsMap: l } = this;
        Object.keys(d).forEach((a) => {
            var { doingList: e } = d[a];
            var s = e.filter((t) => !h[t]);
            d[a] = t(
                t({}, d[a]),
                {},
                {
                    doingList: s,
                    doingSize: s.length
                }
            );
        });
        d[r] ||
            (d[r] = {
                doingList: [],
                deleteList: [],
                tabName: i
            });
        var c = Object.keys(h).filter((t) => h[t]);
        var b = d[r].doingList.concat(c);
        d[r] = t(
            t({}, d[r]),
            {},
            {
                doingList: b,
                doingSize: b.length
            }
        );
        if (n.findIndex((t) => t === r) < 0) {
            n.push(r);
        }
        this.clearProGoods = c.filter((t) => l[t].isPromotion);
        this.setData({
            tabsMap: d,
            tabs: n.filter((t) => d[t].doingSize),
            filterTabs: g.concat(
                n.filter((t) => {
                    var { deleteList: a, doingSize: e } = d[t];
                    return !e && a && a.length;
                })
            ),
            selectedMap: {}
        });
        this.$showToast({
            title: '更换成功'
        });
        this.submit();
    },
    handleCloseModifyModal() {
        this.setData({
            showAddCategory: false
        });
    },
    handleShowModifyModal(t) {
        var { tabKey: e } = (0, a.g)(t);
        this.setData({
            modifyTabKey: e,
            showAddCategory: true
        });
    },
    handleModifyName(s) {
        var { categoryName: i } = (0, a.g)(s);
        var { tabs: o, tabsMap: r, modifyTabKey: d } = this;
        var n = o.findIndex((t) => t === d);
        var h = (0, e.t)(i);
        if (h === d) {
            this.$showToast({
                title: '修改成功'
            });
            return void this.setData({
                showAddCategory: false
            });
        }
        if (o.includes(h)) {
            this.$showToast({
                title: '分类已存在'
            });
        } else {
            o[n] = h;
            if (r[h]) {
                var g = r[h].doingList.concat(r[d].doingList);
                var l = r[h].deleteList.concat(r[d].deleteList);
                r[h] = t(
                    t({}, r[h]),
                    {},
                    {
                        doingSize: g.length,
                        doingList: g,
                        deleteList: l
                    }
                );
            } else {
                r[h] = t(
                    t({}, (0, a.dB)(r[d])),
                    {},
                    {
                        tabName: i
                    }
                );
            }
            delete r[d];
            this.setData({
                tabsMap: r,
                tabs: o,
                showAddCategory: false
            });
            this.$showToast({
                title: '修改成功'
            });
            this.submit();
        }
    },
    handleSortOrder() {
        this.$click({
            page_el_sn: 6430241
        });
        var { tabs: e, tabsMap: s, itemHeight: i } = this;
        var o = e.map((a, e) =>
            t(
                t({}, s[a]),
                {},
                {
                    y: e * i,
                    tabId: a
                }
            )
        );
        this.originList = (0, a.dB)(o);
        this.setData({
            opStatus: r.SORT,
            sortTabs: o
        });
    },
    handleDragStart(t) {
        var { index: e, id: s } = (0, a.g)(t);
        this.dragging ||
            this.setData({
                targetId: s,
                targetIndex: e,
                lastIndex: e,
                dragging: true
            });
    },
    handleChange(e) {
        var { y: s, source: i } = (0, a.g)(e);
        var { dragging: o, targetIndex: r, lastIndex: d, itemHeight: n, displayMarketTabKey: h } = this;
        if ('touch' === i && o) {
            var g = (0, a.dB)(this.originList);
            var l = Math.floor((s + n / 2) / n);
            if (l !== d) {
                if (l !== r && !(h === g[0].tabId && l < 1)) {
                    var c = g.splice(r, 1)[0];
                    g.splice(l, 0, c);
                }
                var b = this.formatSortList(g);
                this.setData(
                    t(
                        {
                            lastIndex: l
                        },
                        b.reduce(
                            (t, a, e) =>
                                e !== l
                                    ? ((t['sortTabs[' + e + ']'] = a), t)
                                    : (Object.keys(a).forEach((s) => {
                                          ['y'].includes(s) || (t['sortTabs[' + e + '].' + s] = a[s]);
                                      }),
                                      t),
                            {}
                        )
                    )
                );
            }
        }
    },
    handleTouchEnd() {
        var { dragging: t, sortTabs: e } = this;
        if (t) {
            var s = this.formatSortList(e);
            this.originList = (0, a.dB)(s);
            this.setData({
                dragging: false,
                sortTabs: s
            });
        }
    },
    formatSortList(a) {
        return a.map((a, e) =>
            t(
                t({}, a),
                {},
                {
                    y: e * this.itemHeight
                }
            )
        );
    },
    handleSubmitSort() {
        this.setData({
            opStatus: r.INIT,
            tabs: this.sortTabs.map((t) => t.tabId)
        });
        this.submit(true);
    },
    submit(t) {
        if (void 0 === t) {
            t = false;
        }
        var { tabs: e, tabsMap: s, filterTabs: i } = this;
        a.J.triggerOnce(131, {
            newTabs: [...new Set(e.concat(i))],
            newTabsMap: s,
            isSort: t,
            clearProGoods: this.clearProGoods || []
        });
        this.clearProGoods = null;
    }
});
</script>
<style>
.edr {
    min-height: 100vh;
}
.edr,
.edr .bun {
    background: #fff;
}
.edr .bun {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 11;
}
.edr .bun .t {
    color: #151516;
    flex-grow: 1;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.edr .bun .by1 {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    height: 50rpx;
    line-height: 50rpx;
    margin-left: 16rpx;
    min-width: 100rpx;
    padding: 0 12rpx;
    text-align: center;
}
.edr .c48 {
    height: 140rpx !important;
}
.edr .c49 {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-top: 16rpx;
    text-align: justify;
}
.edr .tab-container {
    width: 100%;
}
.edr .tab-wrap {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.edr .tab-item {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
    width: 100%;
}
.edr .tab-item.eds {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    margin-left: 32rpx;
    padding: 0;
    width: 718rpx;
}
.edr .tab-item.p0 {
    box-shadow: 0 4rpx 12rpx 0#f4f4f4;
    z-index: 2;
}
.edr .tab-item .ahj {
    align-items: center;
    color: #151516;
    display: flex;
    flex-grow: 1;
    font-size: 32rpx;
    line-height: 1.2;
}
.edr .tab-item .ahj .a0o {
    max-width: 480rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.edr .tab-item .dlh {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx 0 64rpx;
}
.edr .tab-item .cpe {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/13db.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.edr .tab-item .bhw {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 96rpx;
    padding-right: 32rpx;
}
.edr .tab-item .h9 {
    background: rgba(0, 0, 0, 0.12);
    height: 28rpx;
    width: 2rpx;
}
.edr .tab-item .c0b {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding-left: 32rpx;
}
.edr .tab-item .bn- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e3f7.png.slim.png');
}
.edr .tab-item .bn-,
.edr .tab-item .bn-.edt {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    width: 32rpx;
}
.edr .tab-item .bn-.edt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9e04.png.slim.png');
}
.edr .a61 {
    padding: 0 32rpx 32rpx;
}
.edr .adc {
    align-items: center;
    display: flex;
    margin-top: 8rpx;
    width: 100%;
}
.edr .adc:first-child {
    margin-top: 0;
}
.edr .adc .bix {
    height: 36rpx;
    margin-right: 24rpx;
    width: 36rpx;
}
.edr .abe {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
    padding: 16rpx;
}
.edr .abe.edu {
    width: 626rpx;
}
.edr .abe .fj {
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.edr .abe .adg {
    flex-grow: 1;
    margin-left: 16rpx;
}
.edr .abe .adg .d0 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 560rpx;
}
.edr .abe .adg .ep {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 26rpx;
    line-height: 28rpx;
    margin-top: 6rpx;
}
</style>
