<template>
    <view>
        <r style="display: contents">
            <v class="ah5">
                <v class="tt" v-if="!listData.length && !loading">
                    <a src="/static/packageOther/pages/revealList/wx/bd48.png" vClass="e_"></a>
                    <v class="d4">暂无投诉处理</v>
                </v>
            </v>
            <el usePlace title="团员投诉处理"></el>
            <v class="fk4" :style="'top: ' + (kttHeader.navBarHeight - 1) + 'px;'">
                <v @tap.native="onTabChange($event, { type: item.type })" class="tab-item" :data-type="item.type" v-for="(item, index) in tabs" :key="index">
                    <v :class="'a98 ' + (item.type === activeTab ? 'lz' : '')">{{ item.title }}</v>
                </v>
            </v>
            <v class="list-container">
                <s @loadMore="loadMore" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading" noMoreText="" :rootMargin="300">
                    <v @tap.native="Qc($event, { item })" class="ack" :data-item="item" v-for="(item, index) in listData" :key="index">
                        <qw :endTime="item.leftTime" :itemData="item" :status="activeTab"></qw>
                    </v>
                </s>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var e = require('../../c');
require('../../../n/bh/a');
var i = [
    {
        title: '待处理',
        type: 'pending',
        status: 3
    },
    {
        title: '已完结',
        type: 'finished',
        status: 1
    }
];
(0, t.f_)({
    pageProperties: e.bu,
    behaviors: [t.Z],
    initProperties: {
        page: 1,
        pageSize: 20
    },
    data: {
        tabs: i,
        activeTab: i[0].type,
        listData: [],
        hasMore: false,
        loading: false,
        loadMoreError: false
    },
    methods: {
        onLoad() {
            this.loadMore();
        },
        onTabChange(a) {
            var e = (0, t.g)(a, 'type');
            this.page = 1;
            this.s({
                activeTab: e,
                listData: [],
                hasMore: true
            });
            this.loadMore();
        },
        loadMore() {
            var a;
            var { activeTab: e, listData: r } = this;
            var s = null === (a = i.find((a) => a.type === e)) || void 0 === a ? void 0 : a.status;
            var { page: o, pageSize: h } = this;
            this.s({
                loading: true
            });
            this.$baseRequest({
                url: '/api/ktt/safe/owner/publish/list',
                $c: true,
                $s: true,
                data: {
                    page: o,
                    pageSize: h,
                    status: s
                }
            })
                .then((a) => {
                    var e = (0, t.k)(a, 'infos') || [];
                    var i = (0, t.k)(a, 'total') || 0;
                    var s = [...(1 === o ? [] : r), ...this.formatListData(e)];
                    var h = i > s.length;
                    this.s({
                        listData: s,
                        hasMore: h,
                        loading: false,
                        loadMoreError: false
                    });
                    this.page += 1;
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        loading: false,
                        loadMoreError: true
                    });
                });
        },
        formatListData(t) {
            return t.map((t) =>
                a(
                    a({}, t),
                    {},
                    {
                        fmtExpiredAt: this.formatDate(t.approveAt)
                    }
                )
            );
        },
        formatDate(a) {
            if (!a || 'number' != typeof a) {
                return '';
            }
            var e = (0, t.dC)();
            return a >= e ? t.N.formatTime(a / 1000, 'hh:mm') : a < e - 86400000 ? t.N.formatTime(a / 1000, 'YYYY/MM/dd') : '昨天';
        },
        Qc(a) {
            var { item: e } = (0, t.g)(a);
            var { complaintId: i } = e;
            this.$addNextShowCallback(() => {
                this.page = 1;
                this.s({
                    listData: [],
                    hasMore: true
                });
                this.loadMore();
            });
            (0, t.T)({
                pageName: 'ktt_complaints_pending',
                params: {
                    ktt_alias: 'ktt_complaints_pending',
                    complaint_id: i
                }
            });
        }
    }
});
</script>
<style>
.ah5 {
    height: 100vh;
    position: fixed;
    width: 100vw;
    z-index: -1;
}
.ah5,
.ah5 .tt {
    align-items: center;
    display: flex;
    justify-content: center;
}
.ah5 .tt {
    flex-direction: column;
}
.ah5 .tt .e_ {
    height: 260rpx;
    width: 260rpx;
}
.ah5 .tt .d4 {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    line-height: 26rpx;
    text-align: center;
}
.fk4 {
    background-color: #fff;
    box-shadow: inset 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    display: flex;
    flex-wrap: nowrap;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
}
.fk4 .tab-item {
    display: flex;
    flex: 1;
    height: 96rpx;
    justify-content: center;
}
.fk4 .tab-item .a98 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 32rpx;
    height: 100%;
    line-height: 32rpx;
}
.fk4 .tab-item .a98.lz {
    border-bottom: 4rpx solid #07c160;
    color: #07c160;
    padding-top: 4rpx;
}
</style>
