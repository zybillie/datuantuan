<template>
    <view>
        <p @close="close" :show="show">
            <v class="gf_" slot="body">
                <v class="t">
                    选择自提点
                    <v @tap.native="close" class="bq">
                        <v class="aqn r_"></v>
                        <v class="aqn aqo"></v>
                    </v>
                </v>
                <v class="t7">
                    <eg @onSearch="handleSearch" exClsSearchClass="aea" placeholder="搜索自提点名称" placeholderStyle="color: #9C9C9C"></eg>
                </v>
                <v class="h76" v-if="searchKey && addressList.length > 0">
                    <v @tap.native="ahP" class="b5g">
                        <v :class="'vr ' + (isCurrentSelectAll ? 'lz' : '')"></v>
                        <v class="a_6">{{ isCurrentSelectAll ? '全部取消' : '全选' }}以下自提点</v>
                    </v>
                </v>
                <v class="list-container">
                    <s @loadMore="getAddress" :hasMore="hasMoreAddress" noMoreText="" :rootMargin="200" v-if="addressList.length">
                        <scroll-view scrollY class="gf-">
                            <v
                                @tap.native="ahQ($event, { index, selfSiteNo: item.selfSiteNo })"
                                class="b5g"
                                :data-index="index"
                                :data-self-site-no="item.selfSiteNo"
                                v-for="(item, index) in addressList"
                                :key="index"
                            >
                                <v :class="'vr ' + (selectAllSite || selectSiteMap[item.selfSiteNo] ? 'lz' : '')"></v>

                                <v class="a_6">{{ item.selfSiteName }}</v>
                            </v>
                        </scroll-view>
                    </s>
                </v>
                <v class="ha">
                    <v @tap.native="ahS" class="c3w">
                        <v :class="'vr ' + (selectAllSite ? 'lz' : '')"></v>
                        全选
                    </v>
                    <v @tap.native="submitAddress" class="lf">
                        <text>确定</text>
                        <text v-if="selectAllSite">(已全选)</text>
                        <text v-else>(已选{{ selectLen }}个)</text>
                    </v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import s from '../../../../e/b4/h/b';
import eg from '../../../../e/b4/k/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../c');
(0, e.p)({
    p: {
        show: [2, false],
        collectionNo: [0, ''],
        selectAllSite: [2, true, function () {}],
        siteNoList: [
            4,
            [],
            function (e) {
                var { selectSiteMap: t = {} } = this;
                e.forEach((e) => {
                    t[e] = true;
                });
                this.s({
                    selectSiteMap: t
                });
            }
        ]
    },
    d: {
        addressPage: 1,
        pageSize: 100,
        hasMoreAddress: false,
        addressList: [],
        selectSiteMap: {},
        selectLen: 0,
        searchKey: '',
        isCurrentSelectAll: false
    },
    lifetimes: {
        attached() {
            this.getAddress();
        }
    },
    m: {
        close() {
            this.t('close');
        },
        ahN() {
            var { selectSiteMap: e } = this;
            var t = Object.keys(e).filter((t) => e[t]);
            this.s({
                selectLen: t.length || 0
            });
        },
        ahO() {
            var { selectSiteMap: e, addressList: t = [], searchKey: s } = this;
            if (s) {
                var i = t.every((t) => e[t.selfSiteNo]);
                this.s({
                    isCurrentSelectAll: i
                });
            }
        },
        ahP() {
            var { addressList: e, isCurrentSelectAll: t, selectSiteMap: s } = this;
            var i = !t;
            if (t) {
                this.s({
                    selectAllSite: false
                });
            }
            e.forEach((e) => {
                s[e.selfSiteNo] = i;
            });
            this.s(
                {
                    isCurrentSelectAll: i,
                    selectSiteMap: s
                },
                () => {
                    this.ahN();
                }
            );
        },
        ahQ(t) {
            var { selfSiteNo: s } = (0, e.g)(t);
            var { selectAllSite: i, selectSiteMap: a } = this;
            if (a[s] || i) {
                this.s({
                    selectAllSite: false
                });
            }
            a[s] = !a[s];
            this.s(
                {
                    selectSiteMap: a
                },
                () => {
                    this.ahN();
                    this.ahO();
                }
            );
        },
        getAddress: (0, e._)(function () {
            var that = this;
            var { addressPage: i, pageSize: a, searchKey: l, collectionNo: r } = that;
            var h = {
                activity_no: r,
                page: i,
                size: a,
                site_name: l
            };
            return (0, e.G)(
                (0, e.o)(function () {
                    return (0, e.f)(
                        (0, t.g)({
                            data: h
                        }),
                        function (e) {
                            var t = e.siteStatsList || [];
                            that.ahR(t);
                            if (1 === i) {
                                that.s({
                                    addressList: t
                                });
                            } else {
                                that.s({
                                    addressList: that.addressList.concat(t)
                                });
                            }
                            if (t.length < a) {
                                that.s({
                                    hasMoreAddress: false
                                });
                            } else {
                                that.s({
                                    hasMoreAddress: true,
                                    addressPage: i + 1
                                });
                            }
                            that.ahO();
                        }
                    );
                }, e.q)
            );
        }),
        ahR(e) {
            var { selectAllSite: t, selectSiteMap: s = {} } = this;
            if (t) {
                e.forEach((e) => {
                    s[e.selfSiteNo] = true;
                });
                this.s(
                    {
                        selectSiteMap: s
                    },
                    () => {
                        this.ahN();
                    }
                );
            }
        },
        ahS() {
            var { selectAllSite: e, selectSiteMap: t, addressList: s = [] } = this;
            var i = t;
            e
                ? (i = {})
                : s.forEach((e) => {
                      i[e.selfSiteNo] = true;
                  });
            this.s(
                {
                    selectSiteMap: i,
                    selectAllSite: !e
                },
                () => {
                    this.ahN();
                    this.ahO();
                }
            );
        },
        handleSearch: (0, e.t)(function (t) {
            var { value: s } = (0, e.g)(t);
            if (s !== this.searchKey) {
                this.s(
                    {
                        searchKey: s,
                        addressPage: 1
                    },
                    () => {
                        this.getAddress();
                    }
                );
            }
        }, 1000),
        submitAddress() {
            var { selectSiteMap: t, selectAllSite: s, addressList: i } = this;
            var a = Object.keys(t).filter((e) => t[e]);
            if (s) {
                this.t('submitAddress', {
                    selectSiteList: [],
                    selectAllSite: s,
                    firstSiteName: ''
                });
            } else {
                if (a.length <= 0) {
                    return void (0, e.h)({
                        title: '请选择自提点',
                        icon: 'none'
                    });
                }
                var l = i.find((e) => e.selfSiteNo === a[0]) || {};
                this.t('submitAddress', {
                    selectSiteList: a,
                    selectAllSite: s,
                    firstSiteName: l.selfSiteName || ''
                });
            }
        }
    }
});
</script>
<style>
.gf_ {
    background: #fff;
}
.gf_ .t {
    background: #fcfcfc;
    box-shadow: 0rpx -1rpx 0rpx 0rpx rgba(0, 0, 0, 0.3);
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    height: 108rpx;
    line-height: 108rpx;
    padding: 0 32rpx;
    position: relative;
    width: 100%;
}
.gf_ .t .bq {
    height: 80rpx;
    position: absolute;
    right: 0rpx;
    top: 10rpx;
    width: 80rpx;
    z-index: 10;
}
.gf_ .t .bq .aqn {
    background: rgba(0, 0, 0, 0.16);
    height: 4rpx;
    left: 25%;
    position: absolute;
    top: 45%;
    transform-origin: center center;
    width: 40rpx;
}
.gf_ .t .bq .aqn.r_ {
    transform: rotate(45deg);
}
.gf_ .t .bq .aqn.aqo {
    transform: rotate(-45deg);
}
.gf_ .h76 {
    color: #58595b;
    font-size: 28rpx;
}
.gf_ .gf-,
.gf_ .list-container {
    height: 448rpx;
}
.gf_ .gf- {
    background-color: #fff;
}
.gf_ .b5g {
    align-items: center;
    border-bottom: 2rpx solid #f4f4f4;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 112rpx;
    line-height: 30rpx;
    padding: 0 32rpx;
    white-space: nowrap;
    width: 100%;
}
.gf_ .b5g .a_6 {
    max-width: 600rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gf_ button,
.gf_ button::after {
    border: none;
    border-radius: 0;
}
.gf_ .ha {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 138rpx;
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
.gf_ .ha .c3w {
    color: #58595b;
    font-size: 28rpx;
}
.gf_ .ha .c3w,
.gf_ .ha .lf {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: center;
}
.gf_ .ha .lf {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    width: 456rpx;
}
.gf_ .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d38b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 16rpx;
    width: 36rpx;
}
.gf_ .lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ed48.png.slim.png');
}
@media only screen and (min-device-height: 812px) {
    .gf_ {
        padding-bottom: 64rpx !important;
    }
}
</style>
