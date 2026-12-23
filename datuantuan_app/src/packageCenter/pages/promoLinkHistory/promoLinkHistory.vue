<template>
    <view>
        <r style="display: contents">
            <el usePlace title="历史生成记录"></el>
            <v class="daz">
                <v class="da0">
                    <do enableFlex scrollWithAnimation scrollXAnchor wrapStyle="height: 60rpx;">
                        <v style="width: 32rpx"></v>
                        <kt :key="index" v-for="(item, index) in TAB_LIST">
                            <v
                                @tap.native="switchTab($event, { idx: index, tab: item.key, type: item.type, tagId: 'tab' + index })"
                                :class="'tab-item ' + (currentIdx === index ? 'lz' : '')"
                                :data-idx="index"
                                :data-tab="item.key"
                                :data-type="item.type"
                                :id="'tab' + index"
                                :style="index === TAB_LIST.length - 1 ? 'margin-right:0' : ''"
                            >
                                <text>{{ item.text }}</text>
                            </v>
                        </kt>
                        <v style="width: 32rpx"></v>
                    </do>
                </v>
                <v class="a9p" :style="'height: calc(100vh - ' + navBarHeight + 'px - 96rpx);'" v-if="schemeList.length <= 0 && !schemeHasMore">
                    <v class="um"></v>
                    <v class="bl4"></v>
                    <v class="acs">没有可用的{{ type === LINK_TYPE.GROUP_PASSWORD ? '团口令' : '链接' }}</v>
                    <v class="up"></v>
                </v>
                <v class="acj" v-else-if="schemeList.length > 0">
                    <s @loadMore="loadMoreScheme" :hasMore="schemeHasMore" noMoreText="">
                        <ks :schemeData="item" v-for="(item, index) in schemeList" :key="index"></ks>
                    </s>
                    <v class="c7i"></v>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var i = require('../../c');
require('../../../n/bh/a');
var { navBarHeight: r } = (0, t.H)();
var n = [
    {
        index: 0,
        key: i.P.ACTIVITY,
        text: '团购页',
        type: i.a.COMMON
    },
    {
        index: 1,
        key: i.P.CAPTAIN,
        text: '个人主页',
        type: i.a.COMMON
    },
    {
        index: 2,
        key: i.P.WORK_WECHAT,
        text: '添加企微页'
    },
    {
        index: 3,
        key: i.P.ACTIVITY,
        text: 'H5落地页',
        type: i.a.OUT_H5_LINK,
        list: [i.P.CAPTAIN, i.P.ACTIVITY]
    },
    {
        index: 4,
        key: i.P.LOCAL_LIFE,
        type: i.a.GROUP_PASSWORD,
        text: '团口令',
        list: [i.P.CAPTAIN, i.P.ACTIVITY]
    },
    {
        index: 5,
        key: i.P.LOCAL_LIFE,
        text: '本地生活',
        list: [12, 13, 14]
    }
];
(0, a.p)({
    pageProperties: i.cu,
    data: {
        schemeList: [],
        currentTab: i.P.ACTIVITY,
        currentIdx: 0,
        TAB_LIST: n,
        type: 1,
        navBarHeight: r,
        LINK_TYPE: i.a
    },
    page: 1,
    pending: false,
    onLoad() {
        this.initData();
    },
    initData() {
        this.page = 1;
        this.setData(
            {
                schemeList: [],
                totalCount: 0,
                schemeHasMore: true
            },
            this.loadMoreScheme
        );
    },
    loadMoreScheme: (0, t._)(function () {
        var that = this;
        if (!that.pending) {
            var { currentTab: r, currentIdx: s, type: c } = that;
            that.pending = true;
            return (0, t.n)(
                (0, t.o)(
                    function () {
                        var u = 1 === that.page;
                        var h = (0, t.k)(n, s + '.list') || [];
                        var o = {
                            page: that.page,
                            size: 10
                        };
                        if (c) {
                            o.type = c;
                        }
                        if (h.length) {
                            o.scene_list = h;
                        } else {
                            o.scene = r;
                        }
                        return (0, t.f)(
                            that.$baseRequest(
                                e(
                                    e({}, i.cv),
                                    {},
                                    {
                                        data: o
                                    }
                                )
                            ),
                            function (i) {
                                that.page++;
                                var r = (0, t.k)(i, 'result.schemeList') || [];
                                var n = (0, t.k)(i, 'result.totalCount') || 0;
                                var s = (0, t.k)(i, 'result.serverTime') || 0;
                                r.length > 0
                                    ? that.setData({
                                          schemeList: (u ? r : that.schemeList.concat(r)).map((t) =>
                                              e(
                                                  e({}, t),
                                                  {},
                                                  {
                                                      serverTime: s
                                                  }
                                              )
                                          ),
                                          totalCount: n,
                                          schemeHasMore: r.length > 0
                                      })
                                    : that.setData({
                                          schemeHasMore: false
                                      });
                            }
                        );
                    },
                    function () {
                        that.setData({
                            schemeHasMore: false
                        });
                    }
                ),
                function () {
                    that.pending = false;
                }
            );
        }
    }),
    switchTab(e) {
        var { tab: a, idx: i, type: r = 0 } = (0, t.g)(e);
        this.setData(
            {
                currentTab: a,
                currentIdx: i,
                type: r
            },
            this.initData
        );
    }
});
</script>
<style>
.daz {
    background-color: #fff;
    height: 100vh;
}
.da0 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 18rpx 0;
}
.tab-item {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    flex-shrink: 0;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    margin-right: 16rpx;
    padding: 16rpx;
    white-space: nowrap;
}
.tab-item text {
    height: 60rpx;
    line-height: 60rpx;
}
.tab-item.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: #07c160;
}
.c7i {
    background-color: #fff;
    height: 32rpx;
    transform: translateY(-2rpx);
    width: 100%;
}
.a9p {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
}
.a9p .bl4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9098.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 260rpx;
    width: 260rpx;
}
.a9p .acs {
    color: #9c9c9c;
    font-size: 26rpx;
}
.um {
    flex: 1;
}
.up {
    flex: 2;
}
</style>
