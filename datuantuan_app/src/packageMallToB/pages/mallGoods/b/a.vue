<template>
    <view>
        <v class="a1e" :style="'padding-top: ' + kttHeader.navBarHeightRpx + 'rpx;margin-top:-' + kttHeader.navBarHeightRpx + 'rpx'">
            <v
                @tap.native="changeTab($event, { index, tab: item.tabKey })"
                :class="'a1f ' + (item.tabKey === selectTabKey ? 'a1g' : '')"
                :data-index="index"
                :data-tab="item.tabKey"
                v-for="(item, index) in tabs"
                :key="index"
            >
                <v class="a97">{{ item.value }}</v>
            </v>
            <v @tap.native="ahj" class="a1f huu">分类管理</v>
            <v class="huv"></v>
            <t></t>
        </v>
    </view>
</template>

<script>
import __wtu_imp_t from '../../../../e/b4/a/a';
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
var t = require('../../../$/gj');
(0, e.p)({
    p: {
        tabs: [4, []],
        allTabsList: [4, []],
        selectTabKey: [0, ''],
        kttHeader: [3, {}],
        activityNo: [0, ''],
        soldType: [1, t.G.SOLDING]
    },
    m: {
        changeTab(a) {
            var { tab: t, index: i } = (0, e.g)(a);
            this.t('onChangeTab', {
                tab: t,
                tabIndex: i
            });
        },
        ahj() {
            var { tabs: t } = this;
            if (1 !== t.length) {
                e.J.trigger(49, t.slice(1));
                e.J.cancel(48);
                e.J.listen(48, (e) => {
                    this.handleTabsChange(
                        e.map((e, t) =>
                            a(
                                a({}, e),
                                {},
                                {
                                    index: t,
                                    value: e.oldCategory,
                                    newValue: e.value
                                }
                            )
                        )
                    );
                });
                (0, e.O)({
                    url: e.L.mallCategory
                });
            }
        },
        handleTabsChange: (0, e._)(function (a) {
            var that = this;
            that.$showLoading();
            var { soldType: i } = that;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_goods/modify_category',
                        $c: true,
                        $s: true,
                        data: {
                            activityNo: that.activityNo,
                            categoryVolist: a.map((a) => {
                                var { newValue: e, value: t } = a;
                                return {
                                    oldCategory: t,
                                    newCategory: e
                                };
                            }),
                            goodsStatus: i
                        }
                    })
                    .catch(e.e),
                function (e) {
                    if (e && e.success) {
                        that.t('onTabBarListChange', {
                            tabs: a
                        });
                    }
                    that.$hideLoading();
                }
            );
        })
    }
});
</script>
<style>
.a1e {
    background-color: #f4f4f4;
    height: 100vh;
    height: calc(100vh - 306rpx);
    overflow-y: auto;
    position: absolute;
    width: 178rpx;
}
.a1e .a1f {
    color: #151516;
    font-size: 30rpx;
    line-height: 36rpx;
    padding: 30rpx 2rpx 30rpx 4rpx;
    position: relative;
    text-align: center;
}
.a1e .a1f .a97 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    max-width: 178rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.a1e .a1f.a1g {
    background: #fff;
    color: var(--theme-color-green, #07c160);
}
.a1e .a1f.a1g::before {
    background: var(--theme-color-green, #07c160);
    content: '';
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 8rpx;
}
.a1e .huu {
    align-items: center;
    color: #151516;
    display: flex;
    justify-content: center;
}
.a1e .huu::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9889.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: inline-block;
    height: 18rpx;
    width: 18rpx;
}
.a1e .huv {
    background-color: initial;
    height: 138rpx;
    width: 100%;
}
</style>
