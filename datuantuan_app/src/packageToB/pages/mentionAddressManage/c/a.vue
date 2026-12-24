<template>
    <view>
        <v class="mention-act-page" v-if="siteList.length || isLoading">
            <s @loadMore="Vt" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200">
                <v :class="'h29 ' + (selectSite === siteNo ? 'cn6' : '')" v-for="(siteNo, index) in siteList" :key="index">
                    <v @tap.native.stop.prevent="Vv($event, { siteNo })" class="h2_" :data-site-no="siteNo">
                        <v class="a27">
                            <v class="ec4">{{ siteMap[siteNo].siteName }}</v>
                            <v class="h2-">团购：{{ siteMap[siteNo].activityAmount }}</v>
                        </v>
                        <v @tap.native.stop.prevent="Vx($event, { siteNo })" class="h3a" :data-site-no="siteNo">商品核销</v>
                        <v class="f5a">
                            <v :class="'h3b ' + (selectSite === siteNo ? 'h3c' : '')" v-if="siteMap[siteNo].activityAmount > 0"></v>
                        </v>
                    </v>

                    <v class="bee" v-if="selectSite === siteNo">
                        <v
                            @tap.native.stop.prevent="navToActivity($event, { index: siteNoListIndex, siteNo })"
                            class="tr"
                            :data-index="siteNoListIndex"
                            :data-site-no="siteNo"
                            v-for="(item, siteNoListIndex) in siteMap[siteNo].list"
                            :key="siteNoListIndex"
                        >
                            <v class="t">
                                <v class="cln">{{ item.activityTitle }}</v>
                                <v class="d1">{{ item.createdTime }}</v>
                            </v>

                            <v class="dw8">
                                <v class="ep">
                                    <text class="azy">￥</text>
                                    <text class="ka">{{ item.priceYuan }}</text>
                                </v>
                            </v>

                            <v class="dw9">
                                <a lazyLoad mode="aspectFill" :src="imageItem.picUrl" vClass="h3d" v-for="(imageItem, index) in item.goodsPicList || []" :key="index"></a>
                            </v>

                            <v class="ei">
                                <text class="e2" v-if="item.activityStatus === ActivityStatus.PREVIEW">未发布</text>
                                <text class="e3" v-else-if="item.activityStatus === ActivityStatus.STOPPED">已结束</text>
                                <text class="e4" v-else-if="item.activityStatus === ActivityStatus.NOT_STARTED">未开始</text>
                                <text v-else>正在跟团中</text>
                            </v>
                        </v>
                        <v @tap.native.stop.prevent="Vw" class="dp-" v-if="siteMap[siteNo].list.length && siteMap[siteNo].hasMore">
                            <v class="f1">查看更多</v>
                            <v class="a4u"></v>
                        </v>
                    </v>
                </v>
            </s>
            <t></t>
        </v>
        <v class="tt" v-else>
            <bw hintText="暂无数据" type="default"></bw>
        </v>
    </view>
</template>

<script>
import s from '../../../../e/b4/h/b';
import bw from '../../../../e/b4/f/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/a');
var e = require('../../../../@babel/runtime/w');
var i = require('../../../../c');
var a = require('../../../c');
(0, i.p)({
    d: {
        siteList: [],
        siteMap: {},
        hasMore: true,
        selectSite: '',
        isLoading: true,
        ActivityStatus: i.M
    },
    pageNumber: 1,
    loadCount: 0,
    lifetimes: {
        attached() {
            this.pageNumber = 1;
            this.loadCount = 0;
            this.Vt();
        }
    },
    m: {
        Vt: (0, i._)(function () {
            var that = this;
            var r = that.pageNumber;
            that.s({
                isLoading: true
            });
            return (0, i.f)(
                (0, i.b)(
                    e(
                        e({}, a.bj),
                        {},
                        {
                            data: {
                                page: r,
                                pageSize: 10
                            }
                        }
                    )
                ).catch(() => {
                    that.s({
                        isLoading: false
                    });
                }),
                function (a) {
                    return (0, i.D)(function () {
                        if (null == a ? void 0 : a.result) {
                            that.pageNumber++;
                            var { siteList: o } = that;
                            var { records: n = [] } = a.result || {};
                            var u = {};
                            var c = n.map(
                                (i) => (
                                    Object.assign(
                                        u,
                                        t(
                                            {},
                                            'siteMap.' + i.siteNo,
                                            e(
                                                e({}, i),
                                                {},
                                                {
                                                    activityAmount: i.activityAmount || 0,
                                                    hasMore: true,
                                                    list: [],
                                                    pageNumber: 1
                                                }
                                            )
                                        )
                                    ),
                                    i.siteNo
                                )
                            );
                            var l = 1 === r ? c : o.concat(c);
                            if (1 === l.length) {
                                Object.assign(u, {
                                    selectSite: l[0]
                                });
                            }
                            that.s(
                                e(
                                    {
                                        siteList: l,
                                        hasMore: c.length > 0,
                                        isLoading: false
                                    },
                                    u
                                )
                            );
                            var d = 1 === l.length;
                            return (0, i.f)(d && that.Vu(), function (t) {}, !d);
                        }
                    });
                }
            );
        }),
        Vu: (0, i._)(function () {
            var that = this;
            var { selectSite: r, siteMap: o } = that;
            var { list: n, pageNumber: u, hasMore: c } = o[r] || {};
            if (c && r) {
                that.loadCount || that.$showLoading();
                that.loadCount++;
                return (0, i.f)(
                    (0, i.b)(
                        e(
                            e({}, a.bk),
                            {},
                            {
                                data: {
                                    page_number: u,
                                    page_size: 10,
                                    self_pick_up_site_no: r
                                }
                            }
                        )
                    ).catch(() => {
                        that.loadCount < 3 ? that.Vu() : that.$hideLoading();
                    }),
                    function (a) {
                        if (a && a.result) {
                            var { activityFeeds: o = [], hasMore: c } = a.result || {};
                            var l = (o || []).map((t) => {
                                var { goodsMaxPrice: a = 0, goodsMinPrice: s = 0, createdAt: r } = t;
                                var o = i.N.price(a, 100);
                                var n = i.N.price(s, 100);
                                return e(
                                    e({}, t),
                                    {},
                                    {
                                        priceYuan: a > s ? n + '-' + o : n,
                                        createdTime: (0, i.ao)(r)
                                    }
                                );
                            });
                            var d = 1 === u ? l : n.concat(l);
                            that.s(t(t(t({}, 'siteMap.' + r + '.list', d), 'siteMap.' + r + '.hasMore', c), 'siteMap.' + r + '.pageNumber', u + 1), () => {
                                that.loadCount < 3 && c && !l.length ? that.Vu() : ((that.loadCount = 0), that.$hideLoading());
                            });
                        }
                    }
                );
            }
        }),
        Vv(t) {
            var { siteNo: e } = (0, i.g)(t);
            var { selectSite: a, siteMap: s } = this;
            if (e !== a) {
                var { list: r, activityAmount: o } = s[e] || {};
                if (o) {
                    this.s(
                        {
                            selectSite: e
                        },
                        () => {
                            r.length || this.Vu();
                        }
                    );
                }
            } else {
                this.s({
                    selectSite: ''
                });
            }
        },
        Vw() {
            this.Vu();
        },
        navToActivity(t) {
            var { siteNo: e, index: a } = (0, i.g)(t);
            var { activityNo: s, displayType: r, banStatus: o } = this.siteMap[e].list[a];
            o
                ? (0, i.O)({
                      url: i.L.orderManage,
                      params: {
                          collection_activity_no: s
                      }
                  })
                : (0, i.bK)(s, {
                      displayType: r
                  });
        },
        Vx(t) {
            var e;
            var { siteNo: a } = (0, i.g)(t);
            var { siteMap: s } = this;
            if (a) {
                (0, i.O)({
                    url: i.L.siteOrderManageBySearch,
                    params: {
                        site_no: a,
                        site_name: (null === (e = s[a]) || void 0 === e ? void 0 : e.siteName) || ''
                    }
                });
            }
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
    min-height: 400rpx;
    position: relative;
}
.h29 {
    border-bottom: 1px solid #f7f7f7;
    width: 100%;
}
.h29.cn6,
.h29:last-child {
    border-bottom: none;
}
.h29 .h2_ {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 136rpx;
    overflow: hidden;
    padding: 0 32rpx;
}
.h29 .h2_ .a27 {
    flex-grow: 1;
    overflow: hidden;
}
.h29 .h2_ .a27 .ec4 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h29 .h2_ .a27 .h2- {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.h29 .h2_ .h3a {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    width: 160rpx;
}
.h29 .h2_ .f5a,
.h29 .h2_ .h3a {
    flex-shrink: 0;
    margin-left: 32rpx;
}
.h29 .h2_ .f5a,
.h29 .h2_ .f5a .h3b {
    height: 32rpx;
    width: 32rpx;
}
.h29 .h2_ .f5a .h3b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d943.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.h29 .h2_ .f5a .h3c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5a2b.png.slim.png');
}
.h29 .bee {
    padding-bottom: 24rpx;
}
.h29 .bee .tr {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 24rpx auto 0;
    padding: 40rpx 0;
    width: 702rpx;
}
.h29 .bee .tr .t {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 0 24rpx;
}
.h29 .bee .tr .t .cln {
    color: #151516;
    font-size: 32rpx;
    line-height: 38rpx;
    min-height: 38rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.h29 .bee .tr .t .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
    height: 24rpx;
    line-height: 24rpx;
}
.h29 .bee .tr .dw8 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 12rpx;
    padding: 0 24rpx;
}
.h29 .bee .tr .dw8 .ep {
    color: #ff6722;
    font-weight: 600;
}
.h29 .bee .tr .dw8 .ep .azy {
    font-size: 28rpx;
    line-height: 28rpx;
}
.h29 .bee .tr .dw8 .ep .ka {
    font-size: 44rpx;
    line-height: 40rpx;
}
.h29 .bee .tr .dw9 {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
    padding: 0 24rpx;
}
.h29 .bee .tr .dw9 .h3d {
    border-radius: 8rpx;
    height: 212rpx;
    margin-right: 8rpx;
    width: 212rpx;
}
.h29 .bee .tr .dw9 .h3d:last-child {
    margin-right: 0;
}
.h29 .bee .tr .ei {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    margin-top: 32rpx;
    padding: 0 24rpx;
}
.h29 .bee .tr .ei .e2 {
    color: #ff6722;
}
.h29 .bee .tr .ei .e3 {
    color: #9c9c9c;
}
.h29 .bee .tr .ei .e4 {
    color: #ff6722;
}
.h29 .bee .dp- {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 32rpx;
}
.h29 .bee .dp- .f1 {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 42rpx;
    margin-right: 4rpx;
}
.h29 .bee .dp- .a4u {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d943.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.tt {
    background-color: #fff;
    flex-grow: 1;
    width: 100%;
}
</style>
