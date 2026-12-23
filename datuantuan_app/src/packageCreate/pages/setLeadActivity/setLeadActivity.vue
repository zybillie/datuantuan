<template>
    <view class="placeholder">页面模板待修复</view>
    </template> -->
                        <block name="ActivityItem">
                            <v class="tr">
                                <v class="bb-">
                                    <v class="cln">{{ activityTitle }}</v>
                                    <v class="d1">{{ createTimeStr }}</v>
                                </v>
                                <v class="d5y">
                                    <v class="left">
                                        <v class="ep">
                                            <v class="azy">¥</v>
                                            <v class="bzn">{{ goodsPriceRange }}</v>
                                        </v>
                                        <v class="abm" v-if="!isShow">已隐藏</v>
                                    </v>
                                </v>
                                <v class="eby" v-if="goodsPicList && goodsPicList.length">
                                    <v class="abe" v-for="(item, index) in goodsPicList" :key="index">
                                        <j externalClass="fj" :src="item.picUrl"></j>
                                    </v>
                                </v>
                                <v class="ebz" v-if="!true">
                                    <v :class="'ei __' + statusClass">{{ statusText }}</v>
                                </v>
                            </v>
                        </block>
                    </v>
                    <t deltaHeight="162"></t>
                    <v class="dt1">
                        <v class="d54 ha">
                            <v @tap.native="gotoReselect" :class="'lm btn ' + (selectItems.length === maxSelectNum ? 'b' : '')">添加团购</v>
                        </v>
                        <t></t>
                    </v>
                </v>
                <v class="tt" v-else>
                    <bw hintText="去选择您想要展示的团购" type="goods">
                        <v @tap.native="gotoReselect" class="eb4">添加团购</v>
                    </bw>
                </v>
            </block>
            <block v-else>
                <v class="t7">
                    <eg @onSearch="handleSearch" exClsSearchClass="ar4" placeholder="搜索团购标题" placeholderStyle="color: #9c9c9c" :searchValue="searchValue"></eg>
                </v>
                <v class="list-container" v-if="hasMore || activityList.length">
                    <s @loadMore="loadActivityList" :hasMore="hasMore" :loading="loading" noMoreText="没有更多了" :rootMargin="300">
                        <v class="eb1">
                            请选择你要推荐的团购
                            <text class="dl">(最多{{ maxSelectNum }}个)</text>
                        </v>
                        <v @tap.native="handleActivityItemSelect($event, { activity: item })" class="fi" :data-activity="item" v-for="(item, index) in activityList" :key="index">
                            <v class="eb2">
                                <v :class="'ld ' + (selectMap[item.activityNo] ? 'lz' : selectItems.length >= maxSelectNum ? 'b' : '')"></v>
                            </v>

                            <v class="eb3">
                                <!-- parse <template is="ActivityItem" :data="...item"></template> -->
                                <block name="ActivityItem" v-if="false">
                                    <v class="tr">
                                        <v class="bb-">
                                            <v class="cln">{{ activityTitle }}</v>
                                            <v class="d1">{{ createTimeStr }}</v>
                                        </v>
                                        <v class="d5y">
                                            <v class="left">
                                                <v class="ep">
                                                    <v class="azy">¥</v>
                                                    <v class="bzn">{{ goodsPriceRange }}</v>
                                                </v>
                                                <v class="abm" v-if="!isShow">已隐藏</v>
                                            </v>
                                        </v>
                                        <v class="eby" v-if="goodsPicList && goodsPicList.length">
                                            <v class="abe" v-for="(item, index) in goodsPicList" :key="index">
                                                <j externalClass="fj" :src="item.picUrl"></j>
                                            </v>
                                        </v>
                                        <v class="ebz" v-if="!true">
                                            <v :class="'ei __' + statusClass">{{ statusText }}</v>
                                        </v>
                                    </v>
                                </block>
                            </v>
                        </v>
                    </s>
                    <t deltaHeight="162"></t>
                    <v class="dt1">
                        <v class="d54 ha">
                            <v @tap.native="handleSave" class="lm btn">确定</v>
                        </v>
                        <t></t>
                    </v>
                </v>
                <v class="tt" v-else>
                    <bw hintText="暂无可选团购"></bw>
                </v>
            </block>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var i = require('../../../c');
var a = require('../../$/a5');
var s = require('../../$/gk');
var c = require('../../c');
var l = require('../../$/jr');
var o = {
    url: '/api/ktt_group/activity_feeds/query_for_allowed_show_in_group',
    $c: true,
    $s: true,
    $e: true
};
var r = e(
    e(
        e(
            e(
                e({}, i.M.DOING, {
                    text: '正在跟团中',
                    class: 'is-going'
                }),
                i.M.NOT_STARTED,
                {
                    text: '未开始',
                    class: 'will-going'
                }
            ),
            i.M.PREVIEW,
            {
                text: '未发布',
                class: 'will-going'
            }
        ),
        i.M.STOPPED,
        {
            text: '已结束',
            class: 'has-going'
        }
    ),
    i.M.DELETE,
    {
        text: '已删除',
        class: 'has-going'
    }
);
(0, a.p)({
    mixins: [i.gf],
    pageProperties: c.dM,
    pageNumber: 1,
    data: {
        maxSelectNum: 3,
        isSelected: false,
        selectItems: [],
        selectMap: {},
        searchValue: '',
        activityList: [],
        hasMore: true,
        loading: false
    },
    onLoad() {
        var that = this;
        this.collectionActivityNo = this.$query.collection_activity_no;
        this.getLimitSelectNum();
        this.$eventChannel.on(102, function (e) {
            var { activityList: a = [] } = void 0 === e ? {} : e;
            a.length
                ? a.every((t) => t.createdAt)
                    ? that.setData({
                          isSelected: true,
                          selectItems: (0, i.dB)(a)
                      })
                    : that.collectionActivityNo &&
                      (that.setData({
                          isSelected: true
                      }),
                      that.loadSelectedActivityList())
                : that.reloadActivityList();
        });
    },
    loadSelectedActivityList: (0, i._)(function () {
        var that = this;
        (0, i.i)({
            title: '加载中...',
            mask: true
        });
        return (0, i.f)(
            that
                .$baseRequest(
                    t(
                        t({}, l.q),
                        {},
                        {
                            data: {
                                collection_activity_no: that.collectionActivityNo
                            }
                        }
                    )
                )
                .catch(i.e),
            function (t) {
                var a = (0, i.k)(t || {}, 'result.showActivityFeedsList') || [];
                that.setData({
                    selectItems: a.map(that.formatActivity)
                });
                (0, i.j)();
            }
        );
    }),
    handleSelectItemTopSet(t) {
        var { index: e } = (0, i.g)(t);
        var { selectItems: a } = this;
        a.unshift(a.splice(e, 1)[0]);
        this.setData({
            selectItems: a
        });
        this.$eventChannel.emit(103, {
            activityList: (0, i.dB)(this.selectItems)
        });
    },
    showDeleteModal(t) {
        var { index: e } = (0, i.g)(t);
        this.$showModal({
            title: '是否确认删除？',
            content: '若删除当前选择的团购，团详情页面相应的更多团购展示也会被删除',
            cancelText: '确认',
            confirmText: '再想想'
        }).then((t) => {
            if (t.cancel) {
                var { selectItems: a } = this;
                a.splice(e, 1);
                this.setData({
                    selectItems: a
                });
                this.$eventChannel.emit(103, {
                    activityList: (0, i.dB)(this.selectItems)
                });
            }
        });
    },
    gotoReselect() {
        var { maxSelectNum: t, selectItems: e } = this;
        e.length >= t
            ? (0, i.h)({
                  title: '最多可选择' + t + '个团购',
                  icon: 'none'
              })
            : this.setData({
                  isSelected: false,
                  selectMap: e.reduce((t, e) => ((t[e.activityNo] = true), t), {})
              });
    },
    handleSearch(t) {
        var { value: e = '' } = (0, i.g)(t);
        if (this.searchValue !== e) {
            this.reloadActivityList(e);
        }
    },
    reloadActivityList(t) {
        if (void 0 === t) {
            t = '';
        }
        this.pageNumber = 1;
        this.setData({
            isSelected: false,
            hasMore: true,
            searchValue: t
        });
        this.loadActivityList();
    },
    loadActivityList: (0, i._)(function () {
        var that = this;
        var { hasMore: a, loading: s, activityList: c = [], selectItems: l = [], selectMap: r = {}, searchValue: n = '' } = that;
        if (a && !s) {
            that.setData({
                loading: true
            });
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, o),
                            {},
                            {
                                data: {
                                    pageNumber: that.pageNumber,
                                    pageSize: 20,
                                    keyword: n
                                }
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    var a = (0, i.k)(t || {}, 'result.activityFeeds') || [];
                    if (that.collectionActivityNo) {
                        a = a.filter((t) => t.activityNo !== that.collectionActivityNo);
                    }
                    var s = a.map(that.formatActivity);
                    s.forEach((t) => {
                        if (l.find((e) => e.activityNo === t.activityNo)) {
                            r[t.activityNo] = true;
                        }
                    });
                    that.setData({
                        activityList: (1 === that.pageNumber ? [] : c).concat(s),
                        hasMore: !!a.length,
                        loading: false,
                        selectMap: r
                    });
                    if (a.length) {
                        that.pageNumber++;
                    }
                }
            );
        }
    }),
    handleActivityItemSelect(t) {
        var { activity: e } = (0, i.g)(t);
        var { activityNo: a } = e;
        var { selectMap: s, maxSelectNum: c, selectItems: l } = this;
        if (s[a]) {
            delete s[a];
        } else {
            if (l.length >= c) {
                return void (0, i.h)({
                    title: '最多可选择' + c + '个团购',
                    icon: 'none'
                });
            }
            s[a] = true;
        }
        var o = l.findIndex((t) => t.activityNo === a);
        s[a] && o < 0 ? l.push(e) : !s[a] && o >= 0 && l.splice(o, 1);
        this.setData({
            selectMap: s,
            selectItems: l
        });
    },
    gotoSeeGuide() {
        (0, i.eC)({
            path: s.h.activityLeadGuide
        });
    },
    handleSave() {
        var { selectItems: t } = this;
        t.length
            ? (this.$eventChannel.emit(103, {
                  activityList: (0, i.dB)(this.selectItems)
              }),
              (0, i.dy)())
            : (0, i.h)({
                  title: '请先选择团购',
                  icon: 'none'
              });
    },
    formatActivity(t) {
        if (void 0 === t) {
            t = {};
        }
        var { goodsMaxPrice: e, goodsMinPrice: a, activityStatus: s } = t;
        var c = [i.N.price(a, 100), i.N.price(e, 100)];
        var { text: l = '', class: o = '' } = r[s] || {};
        t.goodsPriceRange = e === a ? c[0] : c.join('-');
        t.createTimeStr = (0, i.hc)(t.createdAt);
        t.statusText = l;
        t.statusClass = o;
        return t;
    },
    getLimitSelectNum: (0, i._)(function () {
        var that = this;
        return (0, i.f)((0, i.bg)().getConfig(), function (e) {
            var a = (0, i.k)(e || {}, 'activityFeedsMaxNum.value') || 3;
            that.setData({
                maxSelectNum: a
            });
        });
    })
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
.d54,
.d54 .btn {
    display: flex;
}
.d54 .btn {
    align-items: center;
    background-color: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    flex-grow: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 86rpx;
}
.d54 .btn.b {
    opacity: 0.5;
}
.d54 .btn + .btn {
    margin-left: 24rpx;
}
.d54 .lm {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.t7 {
    position: relative;
}
.t7::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    position: absolute;
    width: 100%;
}
.t7 .ar4 {
    padding: 24rpx 32rpx;
}
.tr {
    line-height: 1;
}
.tr .bb-,
.tr .left,
.tr .right {
    display: flex;
}
.tr .bb- {
    align-items: center;
}
.tr .bb- .cln {
    color: #151516;
    flex-grow: 1;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 48rpx;
    margin-right: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100rpx;
}
.tr .bb- .d1 {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 32rpx;
}
.tr .d5y {
    justify-content: space-between;
    line-height: 1;
    margin-top: 16rpx;
}
.tr .d5y,
.tr .d5y .ep {
    align-items: flex-end;
    display: flex;
}
.tr .d5y .ep {
    color: #ff6722;
    font-weight: 700;
}
.tr .d5y .ep .azy {
    font-size: 28rpx;
    line-height: 32rpx;
    margin-right: 4rpx;
}
.tr .d5y .ep .bzn {
    font-family: ktt-number;
    font-size: 44rpx;
}
.tr .d5y .abm {
    border: 1px solid rgba(0, 0, 0, 0.16);
    color: #58595b;
    font-size: 22rpx;
    line-height: 30rpx;
    margin: 4rpx;
    padding: 0 8rpx;
}
.tr .eby {
    display: flex;
    flex-wrap: nowrap;
    margin-top: 24rpx;
    overflow-x: auto;
    overflow-y: hidden;
}
.tr .eby .abe,
.tr .eby .abe .fj,
.tr .eby .abe image {
    border-radius: 8rpx;
}
.tr .ebz {
    display: flex;
    margin-top: 24rpx;
}
.tr .ebz .ei {
    font-size: 26rpx;
}
.tr .ebz .ei.__is-going {
    color: var(--theme-color-green, #07c160);
}
.tr .ebz .ei.__will-going {
    color: #ff6722;
}
.tr .ebz .ei.__has-going {
    color: #58595b;
}
.ari .de- {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 24rpx 32rpx 0;
}
.ari .de- .eb0 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.ari .de- .eb0 .z {
    display: flex;
}
.ari .de- .eb0 .z .btn {
    border: 1px solid rgba(0, 0, 0, 0.3);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin-left: 24rpx;
    padding: 8rpx 12rpx;
}
.ari .de- .eb0 .z .btn:first-child {
    margin-left: 0;
}
.ari .de- .tr {
    padding: 18rpx 24rpx 24rpx;
}
.ari .de- .cln {
    max-width: 684rpx;
}
.ari .de- .fj {
    height: 206rpx;
    width: 206rpx;
}
.ari .de- .abe + .abe {
    margin-left: 10rpx;
}
.list-container .eb1 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 34rpx;
    height: 104rpx;
    line-height: 34rpx;
    padding: 0 32rpx;
}
.list-container .eb1 .dl {
    color: #9c9c9c;
    font-size: 32rpx;
    margin-left: 4rpx;
}
.list-container .fi {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.list-container .fi .eb2 {
    align-items: center;
    display: flex;
    justify-content: center;
    width: 128rpx;
}
.list-container .fi .eb2 .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/552a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    position: relative;
    width: 36rpx;
}
.list-container .fi .eb2 .ld.b {
    background-image: none;
}
.list-container .fi .eb2 .ld.b::after {
    background-color: #ededed;
    border: 2rpx solid #e5e5e5;
    border-radius: 50%;
    box-sizing: border-box;
    content: '';
    display: block;
    height: 36rpx;
    position: absolute;
    width: 36rpx;
}
.list-container .fi .eb2 .ld.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/49af.png.slim.png');
}
.list-container .fi .eb3 {
    flex-grow: 1;
    padding: 24rpx 32rpx 32rpx 0;
}
.list-container .fi .eb3 .cln {
    max-width: 590rpx;
}
.list-container .fi .eb3 .fj {
    height: 188rpx;
    width: 188rpx;
}
.list-container .fi .eb3 .abe + .abe {
    margin-left: 16rpx;
}
.dt1 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100vw;
}
.dt1 .ha {
    padding: 24rpx;
}
.tt {
    background-color: #fff;
}
.tt .eb4 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 32rpx;
    height: 80rpx;
    line-height: 80rpx;
    margin-top: 48rpx;
    text-align: center;
    width: 192rpx;
}
@import '@/packageCreate/pages/setLeadActivity/setLeadActivity.css';
</style>
