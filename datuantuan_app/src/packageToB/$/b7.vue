<template>
    <view>
        <v class="list-container list-container-external">
            <v class="tu" v-if="isBlacklist">
                <v class="dd">该团员已被屏蔽，无法查看你的团购</v>
            </v>
            <v class="timeline" v-else-if="orderDates.length">
                <s @loadMore="loadMore" :hasMore="hasMore" noMoreBgColor="transparent" noMoreText="仅保留最近3个月的动态" :rootMargin="250">
                    <v class="tv" v-for="(date, index) in orderDates" :key="index">
                        <v class="tx">{{ date }}</v>

                        <v class="ty" v-for="(item, index1) in store[date]" :key="index1">
                            <v class="d1">{{ item.dynamicTimeStr }}</v>

                            <v class="dd">{{ item.dynamicDesc }}</v>

                            <v class="ly"></v>

                            <v class="h9"></v>
                        </v>
                    </v>
                    <v class="tw"></v>
                </s>
            </v>
            <v class="tz empty-list-external" v-else-if="!loading">
                <v class="t0 tt">
                    <bw hintText="" type="order"></bw>
                </v>
                <v class="t1">暂无动态</v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_s from '../../e/b4/h/b';
import bw from '../../e/b4/f/c';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var a = require('./hz.js');
var r = require('./h0.js');
var s = require('./h1.js');
(0, t.p)({
    nextTs: null,
    externalClasses: ['list-container-external', 'empty-list-external'],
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
        ],
        isBlacklist: [
            2,
            false,
            function (e) {
                if (!e) {
                    this.initData();
                }
            }
        ]
    },
    d: {
        store: {},
        orderDates: [],
        loading: false,
        hasMore: true
    },
    m: {
        initData() {
            var { followerUserNo: e, activeTab: t, isBlacklist: a } = this;
            if (0 === t && e && !a) {
                this.nextTs = null;
                this.loadMore();
            }
        },
        loadMore: (0, t._)(function () {
            var that = this;
            if (!that.loading) {
                that.s({
                    loading: true
                });
                var r = !that.nextTs;
                var s = {};
                if (that.nextTs) {
                    s.lastTs = that.nextTs;
                }
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            return (0, t.f)(
                                that.$baseRequest({
                                    url: '/api/ktt/papeete/follower/dynamic/scroll',
                                    method: 'GET',
                                    $c: true,
                                    $s: true,
                                    data: e(
                                        e(
                                            {
                                                followerUserNo: that.followerUserNo
                                            },
                                            s
                                        ),
                                        {},
                                        {
                                            size: 100
                                        }
                                    )
                                }),
                                function (e) {
                                    var { nextTs: t } = e || {};
                                    that.nextTs = t;
                                    var s = (e || {}).followerDynamicList || [];
                                    var { store: i, orderDates: n } = that.aeW(s);
                                    var { store: o = {}, orderDates: l = [] } = that;
                                    if (s.length) {
                                        if (r) {
                                            that.s({
                                                store: i,
                                                orderDates: n,
                                                hasMore: true,
                                                loading: false
                                            });
                                        } else {
                                            if (n[0] === l[l.length - 1]) {
                                                var c = n[0];
                                                o[c] = o[c].concat(i[c]);
                                                delete i[c];
                                                n.shift();
                                            }
                                            that.s({
                                                store: Object.assign(o, i),
                                                orderDates: l.concat(n),
                                                hasMore: true,
                                                loading: false
                                            });
                                        }
                                    } else {
                                        that.s({
                                            hasMore: false,
                                            loading: false
                                        });
                                    }
                                }
                            );
                        },
                        function () {
                            that.s({
                                hasMore: false,
                                loading: false
                            });
                        }
                    )
                );
            }
        }),
        aeW(e) {
            if (void 0 === e) {
                e = [];
            }
            var i = e.reduce((e, a) => {
                if (!a.dynamicTime) {
                    return e;
                }
                var r = parseInt(a.dynamicTime / 1000, 10);
                var i = {
                    dynamicTimeStr: t.N.formatTime(r, 'hh:mm'),
                    dynamicDesc: a.dynamicDesc
                };
                var n = (0, s.f)(r);
                if (e[n]) {
                    e[n].push(i);
                } else {
                    e[n] = [i];
                }
                return e;
            }, {});
            return {
                store: i,
                orderDates: Object.keys(i).sort((e, t) =>
                    [a.T, r.Y].includes(e) || [a.T, r.Y].includes(t)
                        ? t === a.T || (t === r.Y && e !== a.T)
                            ? 1
                            : -1
                        : t.length < e.length || (e.length === t.length && t > e)
                        ? 1
                        : -1
                )
            };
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
.list-container {
    background-color: #fff;
    min-height: 748rpx;
    padding: 32rpx 32rpx 0;
}
.tu {
    align-items: center;
    display: flex;
    justify-content: center;
    padding: 32rpx 0;
}
.tu .dd {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin: 0 24rpx;
    text-align: center;
}
.tu::after,
.tu::before {
    background: rgba(0, 0, 0, 0.08);
    content: '';
    display: block;
    height: 1px;
    width: 64rpx;
}
.tv + .tv {
    margin-top: 40rpx;
}
.tw {
    height: 28rpx;
}
.tx {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
    margin-bottom: 24rpx;
}
.ty {
    display: flex;
    font-size: 28rpx;
    line-height: 28rpx;
    position: relative;
    width: 100%;
}
.ty .d1 {
    color: #9c9c9c;
    flex-shrink: 0;
    width: 94rpx;
}
.ty .ly {
    border-radius: 50%;
    height: 10rpx;
    left: 94rpx;
    width: 10rpx;
}
.ty .h9,
.ty .ly {
    background-color: #d8d8d8;
    position: absolute;
    top: 10rpx;
}
.ty .h9 {
    height: 60rpx;
    left: 98rpx;
    width: 2rpx;
}
.ty .dd {
    color: #58595b;
    flex-grow: 1;
    margin-left: 5px;
    max-width: 582rpx;
    overflow: hidden;
    padding-left: 24rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ty:last-of-type .h9 {
    display: none;
}
.ty + .ty {
    margin-top: 32rpx;
}
.tz {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 208rpx 0 240rpx;
    width: 100%;
}
.tz .t0 {
    display: block;
    height: 260rpx;
    min-height: 0;
    width: 260rpx;
}
.tz .t1 {
    color: #9c9c9c;
    font-size: 26rpx;
}
</style>
