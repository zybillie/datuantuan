<template>
    <view>
        <r style="display: contents">
            <v class="ah5">
                <v class="tt" v-if="noAccess || (!listData.length && !loading)">
                    <a src="/static/packageOther/pages/complaintsList/wx/bd48.png" vClass="e_"></a>
                    <v class="d4" v-if="noAccess">
                        无权限处理
                        <a :src="avatar" vClass="h"></a>
                        <v class="j">{{ nickName }}</v>
                        的投诉
                    </v>
                    <v class="d4" v-else>暂无投诉处理</v>
                </v>
            </v>
            <el usePlace title="投诉处理"></el>
            <v class="fk4" :style="'top: ' + (kttHeader.navBarHeight - 1) + 'px;'" v-if="!noAccess && !loading">
                <v @tap.native="onTabChange($event, { type: item.type })" class="tab-item" :data-type="item.type" v-for="(item, index) in tabs" :key="index">
                    <v :class="'a98 ' + (item.type === activeTab ? 'lz' : '')">
                        {{ item.title }}
                        <text class="badge">({{ type2Total[item.type] || 0 }})</text>
                    </v>
                </v>
            </v>
            <v class="list-container" v-if="!noAccess">
                <s @loadMore="loadMore" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading" noMoreText="" :rootMargin="300">
                    <v @tap.native="Qc($event, { item })" class="ack" :data-item="item" v-for="(item, index) in listData" :key="index">
                        <e useNew :extParams="item.extParams" :log="PAGE_EL_SN.listItem">
                            <v class="ah-">
                                <a :src="item.goodsImg" vClass="m4"></a>
                                <v class="dd">
                                    <v class="dl">
                                        <v class="lj">投诉时间：</v>
                                        <v class="d4">{{ item.fmtComplaintAt }}</v>
                                    </v>
                                    <v class="dl">
                                        <v class="lj">投诉原因：</v>
                                        <v class="d4">{{ COMPLAINT_2ND_TYPE_MAP[item.complaintSecondType] || '其他' }}</v>
                                    </v>
                                </v>
                                <block v-if="activeTab === 'processing'">
                                    <v class="abm c8f" v-if="item.appealStatus === APPEAL_STATUS.PENDING">{{ APPEAL_STATUS_MAP[APPEAL_STATUS.PENDING] }}</v>
                                    <v class="abm fk5" v-if="item.appealStatus === APPEAL_STATUS.FAIL">{{ APPEAL_STATUS_MAP[APPEAL_STATUS.FAIL] }}</v>
                                </block>
                            </v>
                            <v class="ak4">
                                <v class="btn as9" v-if="activeTab === 'pending'">
                                    <e useNew :extParams="item.extParams" :log="PAGE_EL_SN.listHandleBtn">去处理</e>
                                </v>
                                <v class="btn as_" v-if="activeTab === 'processing'">处理中</v>
                            </v>
                        </e>
                    </v>
                </s>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var e = require('../../../c');
var s = require('../../c');
var i = [
    {
        title: '待处理',
        type: 'pending',
        status: 0
    },
    {
        title: '处理中',
        type: 'processing',
        status: 1
    },
    {
        title: '已完结',
        type: 'finished',
        status: 2
    }
];
(0, e.f_)({
    pageProperties: s.aq,
    behaviors: [e.Z],
    initProperties: {
        page: 1,
        pageSize: 20
    },
    data: {
        tabs: i,
        activeTab: i[0].type,
        listData: [],
        hasMore: false,
        loading: true,
        loadMoreError: false,
        APPEAL_STATUS: s.ai,
        APPEAL_STATUS_MAP: s.ah,
        COMPLAINT_2ND_TYPE_MAP: s.al,
        PAGE_EL_SN: s.am,
        noAccess: false,
        type2Total: {}
    },
    methods: {
        onLoad() {
            this.Qa();
            this.loadMore();
            this.Qb();
        },
        onTabChange(a) {
            var t = (0, e.g)(a, 'type');
            this.page = 1;
            this.s({
                activeTab: t,
                listData: [],
                hasMore: true
            });
            this.loadMore();
        },
        Qa() {
            this.noAccess ||
                i.forEach((a) => {
                    var { type: s, status: i } = a;
                    this.$baseRequest({
                        url: '/api/ktt_gateway/safe/order/complaint/list',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            page: 1,
                            pageSize: 1,
                            status: i
                        }
                    }).then((a) => {
                        var i = (0, e.k)(a, 'result.total') || 0;
                        this.s(t({}, 'type2Total.' + s, i));
                    }, e.e);
                });
        },
        loadMore() {
            var a;
            var { activeTab: s, listData: r } = this;
            var o = null === (a = i.find((a) => a.type === s)) || void 0 === a ? void 0 : a.status;
            var { page: l, pageSize: n } = this;
            this.s({
                loading: true
            });
            this.$baseRequest({
                url: '/api/ktt_gateway/safe/order/complaint/list',
                $c: true,
                $s: true,
                $e: true,
                data: {
                    page: l,
                    pageSize: n,
                    status: o
                }
            })
                .then((a) => {
                    var i = (0, e.k)(a, 'result.orderComplaints') || [];
                    var o = (0, e.k)(a, 'result.total');
                    var n = [...(1 === l ? [] : r), ...this.formatListData(i)];
                    var p = o > n.length;
                    this.s(
                        t(
                            {
                                listData: n,
                                hasMore: p,
                                loading: false,
                                loadMoreError: false
                            },
                            'type2Total.' + s,
                            o
                        )
                    );
                    this.page += 1;
                })
                .catch((a) => {
                    var t = 40006 === a.errorCode;
                    var e = {
                        hasMore: false,
                        loading: false,
                        loadMoreError: true
                    };
                    if (t) {
                        Object.assign(e, {
                            noAccess: t
                        });
                    }
                    this.s(e);
                });
        },
        Qb: (0, e._)(function () {
            var that = this;
            return (0, e.f)(that.g(), function (t) {
                var { avatar: e, nickName: s } = t;
                that.s({
                    avatar: e,
                    nickName: s
                });
            });
        }),
        formatListData(t) {
            return t.map((t) => {
                var s;
                var { orderComplaintId: r, appealStatus: o } = t;
                var { activeTab: l } = this;
                return a(
                    a({}, t),
                    {},
                    {
                        fmtComplaintAt: t.complaintAt ? e.N.formatTime(t.complaintAt, 'YYYY/MM/dd hh:mm') : '',
                        extParams: {
                            order_complaint_id: r,
                            appeal_status: o,
                            order_complaint_status: null === (s = i.find((a) => a.type === l)) || void 0 === s ? void 0 : s.status
                        }
                    }
                );
            });
        },
        Qc(a) {
            var { item: t } = (0, e.g)(a);
            var { orderComplaintId: i, extParams: r } = t;
            var { activeTab: o } = this;
            this.$click({
                page_el_sn: 'pending' === o ? s.am.listHandleBtn : s.am.listItem,
                extParams: r
            });
            if ('pending' === o) {
                this.$baseRequest({
                    url: '/api/ktt_gateway/safe/order/complaint/deal',
                    $s: true,
                    $e: true,
                    data: {
                        orderComplaintId: i,
                        dealType: s.ap.HANDLE
                    }
                });
            }
            this.$addNextShowCallback(() => {
                this.page = 1;
                this.s({
                    listData: [],
                    hasMore: true
                });
                this.Qa();
                this.loadMore();
            });
            (0, e.O)({
                url: e.L.complaintDetail,
                params: {
                    order_complaint_id: i,
                    order_complaint_role: 'b'
                }
            });
        }
    }
});
</script>
<style>
.ah5 {
    align-items: flex-start;
    background-color: #fff;
    height: 100vh;
    padding-top: 33vh;
    position: fixed;
    width: 100vw;
    z-index: -1;
}
.ah5,
.ah5 .tt {
    display: flex;
    justify-content: center;
}
.ah5 .tt {
    align-items: center;
    flex-direction: column;
}
.ah5 .tt .e_ {
    height: 260rpx;
    width: 260rpx;
}
.ah5 .tt .d4 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-wrap: nowrap;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    justify-content: center;
    line-height: 26rpx;
    max-width: 600rpx;
    text-align: center;
    white-space: nowrap;
}
.ah5 .tt .d4 .h {
    border-radius: 50%;
    flex-shrink: 0;
    height: 38rpx;
    margin: 0 4rpx 0 6rpx;
    width: 38rpx;
}
.ah5 .tt .d4 .j {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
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
.fk4 .tab-item .a98 .badge {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    line-height: 24rpx;
}
.fk4 .tab-item .a98.lz {
    border-bottom: 4rpx solid #07c160;
    color: #07c160;
    padding-top: 4rpx;
}
.fk4 .tab-item .a98.lz .badge {
    color: #07c160;
    margin-left: 4rpx;
}
.list-container .ack {
    background-color: #fff;
    box-shadow: inset 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.list-container .ack .ah- {
    align-items: center;
    display: flex;
    flex-wrap: nowrap;
}
.list-container .ack .ah- .m4 {
    border-radius: 8rpx;
    flex-grow: 0;
    height: 128rpx;
    width: 128rpx;
}
.list-container .ack .ah- .dd {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: center;
    margin-left: 16rpx;
}
.list-container .ack .ah- .dd .dl {
    align-items: center;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    line-height: 36rpx;
}
.list-container .ack .ah- .dd .dl:not(:first-child) {
    margin-top: 8rpx;
}
.list-container .ack .ah- .dd .dl .lj {
    color: #58595b;
}
.list-container .ack .ah- .dd .dl .d4 {
    color: #151516;
}
.list-container .ack .ah- .abm {
    align-items: center;
    border-radius: 30rpx;
    display: flex;
    flex-grow: 0;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    height: 52rpx;
    justify-content: center;
    line-height: 24rpx;
    width: 132rpx;
}
.list-container .ack .ah- .abm.c8f {
    background: rgba(255, 103, 34, 0.12);
    color: #ff6722;
}
.list-container .ack .ah- .abm.fk5 {
    background: rgba(250, 81, 81, 0.12);
    color: #fa5151;
}
.list-container .ack .ak4 {
    display: flex;
    justify-content: flex-end;
}
.list-container .ack .ak4 .btn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 28rpx;
    margin-top: 32rpx;
    width: 144rpx;
}
.list-container .ack .ak4 .btn.as9 {
    background: #07c160;
    color: #fff;
}
.list-container .ack .ak4 .btn.as_ {
    border: 2rpx solid #07c160;
    color: #07c160;
}
</style>
