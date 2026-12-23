<template>
    <view>
        <scroll-view scrollX class="hlk">
            <v :class="'tab-wrap ' + (isScrollTab ? 'hll' : '')">
                <v
                    @tap.native="handleChangeTab($event, { id: item.id, log: item.track })"
                    class="tab-item"
                    :data-id="item.id"
                    :data-log="item.track"
                    v-for="(item, index) in tabList"
                    :key="index"
                >
                    <v :class="'hlm ' + (selectedSortTypeId === item.id ? 'a0l' : '')" v-if="item.image">
                        <a :externalStyle="item.style" :src="item.image"></a>
                    </v>

                    <v :class="'a1f ' + (helpSellTabType == 'all' && selectedSortTypeId === item.id ? 'a0l' : '')" v-else>{{ item.name }}</v>
                </v>
                <v @tap.native="handleChangeHelpSellTab($event, { log: '7556062', type: 'topic' })" class="tab-item" data-log="7556062" data-type="topic" v-if="showTopic">
                    <v class="a1f a0l" v-if="helpSellTabType == 'topic'">
                        <a
                            :src="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/a37b.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/5e43.png.slim.png'"
                            vClass="hln"
                        ></a>
                    </v>
                    <v class="a1f" v-else>
                        <a src="wx/c349" vClass="hln"></a>
                    </v>
                </v>
                <v
                    @tap.native="handleChangeHelpSellTab($event, { log: '7556063', type: 'helpSell' })"
                    class="tab-item"
                    data-log="7556063"
                    data-type="helpSell"
                    v-if="isHelpSell && !isAdmin"
                >
                    <v :class="'a1f ' + (helpSellTabType == 'helpSell' ? 'a0l' : '')">帮卖</v>
                </v>
                <v @tap.native="handleChangeHelpSellTab($event, { log: '7556064', type: 'video' })" class="tab-item" data-log="7556064" data-type="video" v-if="showVideo">
                    <v :class="'a1f ' + (helpSellTabType == 'video' ? 'a0l' : '')">视频</v>
                </v>
            </v>
        </scroll-view>
        <v class="hlo" v-if="helpSellTabType == 'all' && selectedSortTypeId === SORT_ID.SALE">
            <v
                @tap.native="Dk($event, { id: item.id, log: item.track })"
                :class="'hlp ' + (saleTabKey === item.id ? 'hlq' : '')"
                :data-id="item.id"
                :data-log="item.track"
                v-for="(item, index) in saleTabList"
                :key="index"
            >
                {{ item.name }}
            </v>
        </v>
        <e useNew log="9690474" observerClass="hlr" v-if="helpSellTabType === 'all' && activityCategoryStatList.length > 1 && selectedSortTypeId !== SORT_ID.DOUBLE_11">
            <tg
                :activeKey="activityCategory"
                @change="Dj"
                externalClass="b6k"
                :scrollContentClass="'hlu ' + ($isAcgTheme ? 'gc' : '')"
                tabKeyName="categoryId"
                :tabs="activityCategoryStatList"
            >
                <v :class="'fyt ' + (item.categoryId === activityCategory ? 'hlv' : '')" :slot="index" v-for="(item, index) in activityCategoryStatList" :key="index">
                    {{ item.categoryName }}
                </v>
                <v class="hlw" slot="sort-after-content"></v>
            </tg>
            <v class="hls">
                <v class="hlt"></v>
                <v @tap.native="showGroupCatePanel" class="byw">
                    <a src="wx/d338"></a>
                </v>
            </v>
        </e>
    </view>
</template>

<script>
import tg from '../../../$/d9';
import __wtu_imp_e from '../../../../e/b1/b';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../c');
var a = require('../../../c');
var e = require('../../../$/ar');
(0, t.p)({
    b: [t.cd],
    p: {
        helpSellTabType: [0, 'all'],
        showTopic: [
            2,
            false,
            function (t) {
                if (t) {
                    this.Di();
                }
            }
        ],
        showVideo: [
            2,
            false,
            function (t) {
                if (t) {
                    this.Di();
                }
            }
        ],
        isHelpSell: [
            2,
            true,
            function (t) {
                if (t) {
                    this.Di();
                }
            }
        ],
        isAdmin: [2, false],
        activityCategoryStatList: [4, []],
        activityCategory: [1, -1],
        showPageDouble11: [
            2,
            false,
            function (t) {
                if (t) {
                    this.s({
                        tabList: a.ag
                    });
                }
            }
        ]
    },
    d: {
        tabList: a.ah,
        isScrollTab: false,
        saleTabList: a.ai,
        saleTabKey: a.aj.LAST_30_DAYS,
        SORT_ID: a.aa,
        selectedSortTypeId: a.aa.DEFAULT
    },
    lifetimes: {
        attached() {}
    },
    m: {
        Di() {
            var { tabList: t, showVideo: a, showTopic: e, isHelpSell: i, isAdmin: s } = this;
            if ([i && !s, e, a].filter((t) => t).length + t.length > 5) {
                this.s({
                    isScrollTab: true
                });
            }
        },
        handleChangeTab(e) {
            this.standardLogClick(e);
            var { id: i } = (0, t.g)(e);
            this.s({
                selectedSortTypeId: i
            });
            if (i === a.aa.SALE) {
                i = this.saleTabKey;
            }
            this.t('switchSort', {
                id: i
            });
        },
        handleChangeHelpSellTab(a) {
            this.standardLogClick(a);
            var { type: e } = (0, t.g)(a);
            this.t('handleChangeHelpSellTab', {
                type: e
            });
        },
        Dj(a) {
            var { tab: e } = (0, t.g)(a);
            this.$click({
                page_el_sn: 9690474
            });
            this.t('handleSelectCate', {
                id: e.categoryId,
                name: e.categoryName
            });
        },
        showGroupCatePanel() {
            this.$click({
                page_el_sn: e.c.category
            });
            this.t('showGroupCatePanel');
        },
        Dk(a) {
            var { id: e } = (0, t.g)(a);
            this.standardLogClick(a);
            this.s({
                saleTabKey: e
            });
            this.t('switchSort', {
                id: e
            });
        }
    }
});
</script>
<style>
.hlk {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 8px 8px 0 0;
    height: 96rpx;
    margin: 0 auto;
    width: 702rpx;
}
.hlk .tab-wrap {
    align-items: center;
    display: flex;
}
.hlk .tab-wrap.hll .tab-item {
    flex: none;
    width: 112rpx;
}
.hlk .tab-wrap.hll .tab-item:not(:first-child) {
    margin-left: 16rpx;
}
.hlk .tab-wrap .tab-item {
    align-items: center;
    display: flex;
    flex: 1;
    justify-content: center;
}
.hlk .tab-wrap .tab-item .hlm {
    align-items: center;
    display: flex;
    height: 96rpx;
}
.hlk .tab-wrap .tab-item .hlm.a0l::after {
    background: #ff143b !important;
}
.hlk .tab-wrap .tab-item .a1f {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 1;
}
.hlk .tab-wrap .tab-item .a1f .hln {
    height: 32rpx;
    width: 64rpx;
}
.hlk .tab-wrap .tab-item .a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.hlk .tab-wrap .tab-item .a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 2rpx;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.hlo {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    margin: 0 auto;
    width: 702rpx;
}
.hlo,
.hlo .hlp {
    align-items: center;
    display: flex;
}
.hlo .hlp {
    color: #58595b;
    font-size: 28rpx;
    height: 72rpx;
    justify-content: center;
    width: 50%;
}
.hlo .hlp.hlq {
    color: var(--theme-color-green, #07c160);
}
.hlr {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    margin: 0 auto;
    position: relative;
    width: 702rpx !important;
}
.hlr .hls {
    align-items: center;
    display: flex;
    position: absolute;
    right: -2rpx;
    top: 18rpx;
    width: 104rpx;
    z-index: 99;
}
.hlr .hls .hlt {
    background: linear-gradient(270deg, hsla(0, 0%, 100%, 0), #fff);
    height: 60rpx;
    transform: scaleX(-1);
    width: 24rpx;
}
.hlr .hls .byw {
    align-items: center;
    background: #fff;
    display: flex;
    height: 60rpx;
    justify-content: center;
    width: 80rpx;
}
.hlr .hls .byw image {
    height: 32rpx;
    width: 32rpx;
}
.hlr .b6k {
    border: none;
    height: 96rpx;
}
.hlr .hlu {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding-left: 24rpx;
}
.hlr .hlu.gc .hlv {
    background: rgba(123, 78, 255, 0.12) !important;
}
.hlr .hlu .fyt {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    margin-right: 16rpx;
    min-width: 104rpx;
    padding: 0 16rpx;
}
.hlr .hlu .fyt.hlv {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.hlr .hlw {
    flex-shrink: 0;
    height: 60rpx;
    width: 104rpx;
}
</style>
