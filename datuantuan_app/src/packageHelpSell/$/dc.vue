<template>
    <view>
        <v class="ad0">
            <v class="aea">
                <cq
                    backStyle="background-color: rgba(0,0,0,0.03);"
                    @onSearch="handleSearch"
                    customClass="no-margin-search"
                    placeholder="搜索帮卖团长昵称"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchValue"
                ></cq>
            </v>
            <v class="ad1">
                <v @tap.native.stop.prevent="pP" :class="'tab-item help-amount ' + (showDateSelectorTab ? 'ad2' : '')">
                    <v :class="'j2 ' + (helpActiveTab === HELP_TAB.amountUp || helpActiveTab === HELP_TAB.amountDown ? 'ad4' : '')">帮卖金额</v>
                    <v class="ad6">
                        <v :class="'ad7 ad8 ' + (helpActiveTab === HELP_TAB.amountUp ? 'ad9' : '')"></v>
                        <v :class="'ad7 ad_ ' + (helpActiveTab === HELP_TAB.amountDown ? 'ad-' : '')"></v>
                    </v>
                </v>
                <v class="h9"></v>
                <v @tap.native.stop.prevent="pQ" class="tab-item help-order">
                    <v :class="'j2 ' + (helpActiveTab === HELP_TAB.orderUp || helpActiveTab === HELP_TAB.orderDown ? 'ad4' : '')">帮卖订单数量</v>
                    <v class="ad6">
                        <v :class="'ad7 ad8 ' + (helpActiveTab === HELP_TAB.orderUp ? 'ad9' : '')"></v>
                        <v :class="'ad7 ad_ ' + (helpActiveTab === HELP_TAB.orderDown ? 'ad-' : '')"></v>
                    </v>
                </v>
                <block v-if="showDateSelectorTab">
                    <v class="h9"></v>
                    <v
                        @tap.native.stop.prevent="pQ($event, { sourceType: SOURCE_TYPE.HELP_SELLER_MANAGE })"
                        :class="'tab-item help-order ' + (showDateSelectorTab ? 'ad3' : '')"
                        :data-source-type="SOURCE_TYPE.HELP_SELLER_MANAGE"
                    >
                        <v :class="'j2 ' + (dateRangeVo.displayLabel !== '全部日期' || dateRangeVo.helpSellerType === 1 ? 'ad4' : '')">筛选</v>
                        <v :class="'ad5 ' + (dateRangeVo.displayLabel !== '全部日期' || dateRangeVo.helpSellerType === 1 ? 'lz' : '')"></v>
                    </v>
                </block>
            </v>
        </v>
    </view>
</template>

<script>
import cq from '../../e/dq/a';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var a = require('../../c');
var t = {
    amountUp: 1,
    amountDown: 2,
    orderUp: 3,
    orderDown: 4
};
var r = {
    HELP_SELLER_MANAGE: 'help_seller_manager',
    HELP_SELL_MEMBER: 'help_sell_member'
};
(0, a.p)({
    p: {
        sourceType: [
            0,
            '',
            function (e) {
                this.s({
                    showDateSelectorTab: [r.HELP_SELLER_MANAGE, r.HELP_SELL_MEMBER].includes(e)
                });
            }
        ],
        dateRangeVo: [
            3,
            {
                isCustomDate: false,
                displayLabel: '全部日期'
            }
        ],
        trackingData: [3, {}]
    },
    d: {
        SOURCE_TYPE: r,
        HELP_TAB: t,
        helpActiveTab: t.amountDown,
        searchValue: '',
        showDateSelectorTab: false
    },
    m: {
        handleSearch(e) {
            var { value: a } = e.detail || {};
            var { trackingData: t } = this;
            if (t.searchEle) {
                this.$click({
                    page_el_sn: t.searchEle
                });
            }
            this.query({
                searchValue: a
            });
        },
        pP() {
            var { helpActiveTab: e } = this;
            var { trackingData: a } = this;
            e = e === t.amountDown ? t.amountUp : t.amountDown;
            this.query({
                helpActiveTab: e
            });
            if (a.amountEle) {
                this.$click({
                    page_el_sn: a.amountEle
                });
            }
        },
        pQ(e) {
            var { sourceType: s } = (0, a.g)(e);
            var { trackingData: i } = this;
            if (s !== r.HELP_SELLER_MANAGE) {
                var { helpActiveTab: l } = this;
                l = l === t.orderDown ? t.orderUp : t.orderDown;
                this.query({
                    helpActiveTab: l
                });
                if (i.orderEle) {
                    this.$click({
                        page_el_sn: i.orderEle
                    });
                }
            } else {
                this.query({
                    sourceType: r.HELP_SELLER_MANAGE
                });
            }
        },
        query(a) {
            var { helpActiveTab: t, sourceType: r, searchValue: s } = this;
            this.t('query', {
                setParams: e(
                    {
                        helpActiveTab: t,
                        sourceType: r,
                        searchValue: s
                    },
                    a
                )
            });
            this.s(a);
        }
    }
});
</script>
<style>
.ad0 {
    background-color: #fff;
}
.ad0 .ad1 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    width: 100%;
}
.ad0 .ad1 .h9 {
    background-color: rgba(0, 0, 0, 0.03);
    height: 26rpx;
    width: 2rpx;
}
.ad0 .ad1 .tab-item {
    align-items: center;
    display: flex;
    flex: 1;
    height: 96rpx;
    justify-content: center;
}
.ad0 .ad1 .tab-item.ad2 {
    flex: none;
    width: 228rpx;
}
.ad0 .ad1 .tab-item.ad3 {
    flex: none;
    justify-content: space-between;
    padding-right: 32rpx;
    width: 236rpx;
}
.ad0 .ad1 .tab-item.ad3 .j2 {
    flex: 1;
    flex: 2;
    line-height: 1;
    margin-right: 0;
    text-align: right;
}
.ad0 .ad1 .tab-item .j2 {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    margin-right: 8rpx;
}
.ad0 .ad1 .tab-item .j2.ad4 {
    color: var(--theme-color-green, #07c160);
}
.ad0 .ad1 .tab-item .j2 .ad3 {
    font-size: 24rpx;
}
.ad0 .ad1 .tab-item .ad5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1295.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex: none;
    flex: 1;
    height: 30rpx;
    width: 30rpx;
}
.ad0 .ad1 .tab-item .ad5.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cb5c.png.slim.png');
}
.ad0 .ad1 .tab-item .ad6 .ad7 {
    border-color: transparent;
    border-style: solid;
    border-width: 8rpx 7rpx;
}
.ad0 .ad1 .tab-item .ad6 .ad7.ad8 {
    border-bottom-color: #ccc;
    border-top: none;
    margin-bottom: 4rpx;
}
.ad0 .ad1 .tab-item .ad6 .ad7.ad9 {
    border-bottom-color: var(--theme-color-green, #07c160);
}
.ad0 .ad1 .tab-item .ad6 .ad7.ad_ {
    border-bottom: none;
    border-top-color: #ccc;
}
.ad0 .ad1 .tab-item .ad6 .ad7.ad- {
    border-top-color: var(--theme-color-green, #07c160);
}
.ad0 .aea {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: center;
    width: 100%;
}
</style>
