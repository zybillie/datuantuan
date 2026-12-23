<template>
    <view>
        <v class="list-container">
            <v class="h2u">
                <v
                    @tap.native="handleStatusChange($event, { track: index + 1, value: item.status })"
                    :class="'g7o ' + (activeStatus === item.status ? 'lz' : '')"
                    :data-track="index + 1"
                    :data-value="item.status"
                    v-for="(item, index) in COUPON_STATUS_TAGS"
                    :key="index"
                >
                    {{ item.statusDesc }}
                </v>
            </v>
            <v class="a7y" v-if="list.length">
                <s @loadMore="loadMore" :hasMore="hasMore" :loading="loading" noMoreText="" :rootMargin="250">
                    <vg hideUseBtn :item="item" v-for="(item, index) in list" :key="index"></vg>
                </s>
            </v>
            <v class="tz" v-else-if="!loading">
                <v class="tt">
                    <bw bottomMarginRatio="0" hintText="暂无优惠" type="goods"></bw>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import s from '../../../../e/b4/h/b';
import vg from '../../../$/dq';
import bw from '../../../../e/b4/f/c';
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../c');
var t = require('../../../$/f9');
var e = require('../../../c');
(0, a.p)({
    b: [a.fc],
    p: {
        followerUserNo: [
            0,
            '',
            function () {
                this.initData();
            }
        ],
        activeTab: [
            1,
            -1,
            function () {
                this.initData();
            }
        ]
    },
    pageOffset: 0,
    d: {
        COUPON_STATUS: a.ee,
        COUPON_STATUS_TAGS: t.C,
        activeStatus: a.ee.UNUSED,
        list: [],
        hasMore: true,
        loading: false
    },
    m: {
        initData() {
            var { followerUserNo: a, activeTab: t } = this;
            if (t === e.b9.value && a) {
                this.pageOffset = 0;
                this.loadMore();
            }
        },
        handleStatusChange(t) {
            var { value: s, track: o } = (0, a.g)(t);
            this.$click({
                page_el_sn: e.ba.COUPONS,
                coupon_status: o
            });
            this.s({
                activeStatus: s,
                hasMore: true,
                loading: false
            });
            this.initData();
        },
        loadMore: (0, a._)(function () {
            var that = this;
            var { hasMore: e, loading: s, activeStatus: o, followerUserNo: i } = that;
            if (e && !s) {
                that.s({
                    loading: true
                });
                var r = 0 === that.pageOffset;
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/platform_subsidy/v2/query_user_coupon_list_from_owner',
                            $e: true,
                            $c: true,
                            data: {
                                user_no: i,
                                size: 10,
                                offset: that.pageOffset,
                                coupon_status: o
                            }
                        })
                        .catch(a.e),
                    function (a) {
                        var { couponList: e = [], hasMore: s, offset: i } = (a || {}).result || {};
                        that.s({
                            list: (r ? [] : that.list).concat(e.map((a) => that.formatCoupon(a, o))),
                            hasMore: s,
                            loading: false
                        });
                        that.pageOffset = i;
                    }
                );
            }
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
.tz {
    flex-direction: column;
    padding: 230rpx 0;
    width: 100%;
}
.h2u,
.tz {
    align-items: center;
    display: flex;
}
.h2u {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 20rpx 32rpx;
}
.h2u .g7o {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    font-size: 26rpx;
    height: 58rpx;
    line-height: 58rpx;
    text-align: center;
    width: 218rpx;
}
.h2u .g7o.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.a7y {
    padding: 0 24rpx 24rpx;
}
</style>
