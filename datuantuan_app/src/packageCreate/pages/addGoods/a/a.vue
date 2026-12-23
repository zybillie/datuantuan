<template>
    <view>
        <v @tap.native="handleShowDialog" class="dot hn6">
            <text class="bfw">商品分类</text>
            <v class="hn7">{{ formatTabs[tabIndexs[0]].value }}</v>
            <v class="d"></v>
        </v>
        <p slow @close="hide" :show="show">
            <v class="w_" slot="body">
                <v class="w-">
                    <v @tap.native="handleAdd" class="xa">去添加</v>
                    <v class="hn8">请选择分类</v>
                    <v @tap.native="handleConfirm" class="xa">确定</v>
                </v>
                <picker-view @change="handleChange" style="width: 100%; height: 500rpx" :value="targetValue">
                    <picker-view-column>
                        <v class="tab-item" v-for="(item, index) in formatTabs" :key="index">{{ item.value }}</v>
                    </picker-view-column>
                </picker-view>
            </v>
        </p>
        <la @add="handleRecommendChoose" @close="agO" v-if="showAddCategory"></la>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import la from '../../../a/a/a';
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../c');
var t = require('../../../$/fn');
(0, a.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    p: {
        tabs: [
            4,
            [],
            function (a) {
                this.agN({
                    tabs: a
                });
            }
        ],
        tabKey: [
            0,
            '',
            function (a) {
                this.agN({
                    tabKey: a
                });
            }
        ],
        groupType: [1, t.G.normal]
    },
    d: {
        tabIndexs: [0],
        formatTabs: [],
        show: false,
        targetValue: [],
        showAddCategory: false
    },
    observers: {
        'tabKey, tabs': function (a, t) {
            var e = t;
            var s = 0;
            var h = e.reduce((t, e, h) => (e.isSysDefault && (s = h), (null == e ? void 0 : e.tabKey) === a ? h : t), null);
            this.s({
                'tabIndexs[0]': null === h ? s : h,
                formatTabs: e
            });
        }
    },
    lifetimes: {
        detached() {
            if (this.cancelCategoryChange) {
                this.cancelCategoryChange();
            }
        }
    },
    m: {
        agN(a) {
            var { tabs: t = this.tabs, tabKey: e = this.tabKey } = a;
            var s = t;
            var h = 0;
            var i = s.reduce((a, t, s) => (t.isSysDefault && (h = s), (null == t ? void 0 : t.tabKey) === e ? s : a), null);
            this.s({
                'tabIndexs[0]': null === i ? h : i,
                formatTabs: s
            });
        },
        handleChange(t) {
            var e = (0, a.g)(t, 'value');
            this.s({
                targetValue: e
            });
        },
        handleShowDialog() {
            this.s({
                show: true,
                targetValue: [this.tabIndexs[0]]
            });
        },
        handleConfirm() {
            var a;
            var { formatTabs: t, targetValue: e } = this;
            var s = e[0];
            if (s >= 0) {
                var h = null === (a = t[s]) || void 0 === a ? void 0 : a.tabKey;
                this.t('onCategoryChange', {
                    value: h
                });
            }
            this.hide();
        },
        hide() {
            this.s({
                show: false
            });
        },
        onCategoryChange(a) {
            this.t('onTabBarListChange', {
                value: a
            });
        },
        handleAdd() {
            this.s({
                show: false
            });
            this.groupType === t.G.mall
                ? this.s({
                      showAddCategory: true
                  })
                : (this.cancelCategoryChange && this.cancelCategoryChange(),
                  (this.cancelCategoryChange = a.J.listenOnce(112, this.onCategoryChange.bind(this))),
                  (0, a.O)({
                      url: a.L.categoryLibrary
                  }));
        },
        handleRecommendChoose(t) {
            var { value: e } = (0, a.g)(t);
            var s = (0, a.bO)();
            this.onCategoryChange(
                this.tabs.concat([
                    {
                        value: e,
                        tabKey: s,
                        isSysDefault: false
                    }
                ])
            );
            this.t('onCategoryChange', {
                value: s
            });
            this.agO();
        },
        agO() {
            this.s({
                showAddCategory: false
            });
        }
    }
});
</script>
<style>
.hn6 {
    align-items: center;
    display: flex;
}
.hn6 .hn7 {
    color: #58595b;
    flex-grow: 1;
    font-size: 30rpx;
    line-height: 1;
    text-align: left;
}
.w_ {
    background-color: #f4f4f4;
    color: #333;
    font-size: 44rpx;
    position: relative;
    text-align: center;
}
.w_ .w- {
    align-items: center;
    background-color: #fcfcfc;
    display: flex;
    height: 100rpx;
    justify-content: space-between;
}
.w_ .hn8 {
    color: #333;
    font-size: 32rpx;
}
.w_ .xa {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 100%;
    line-height: 100rpx;
    padding: 0 40rpx;
}
.w_ .tab-item {
    line-height: 70rpx;
}
</style>
