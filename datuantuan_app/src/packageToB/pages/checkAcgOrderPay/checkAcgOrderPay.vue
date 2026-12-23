<template>
    <view>
        <r style="display: contents">
            <el usePlace title="凭证对账"></el>
            <v class="a93" :style="'top: ' + kttHeader.navBarHeight + 'px'">
                <v class="fk4">
                    <v
                        @tap.native="handleChangeTab($event, { tab: item.type })"
                        :class="'tab-item ' + (currentTab === item.type ? 'lz' : '')"
                        :data-tab="item.type"
                        v-for="(item, index) in orderTabList"
                        :key="index"
                    >
                        <v class="a97">{{ item.title }}{{ item.count !== '' ? '(' + item.count + ')' : '' }}</v>
                    </v>
                </v>
                <b1
                    @showActivityPanel="showActivityPanel"
                    @showTimePanel="showTimePanel"
                    :changeTimePanelVisible="changeTimePanelVisible"
                    :endDateStr="endDateStr"
                    :filterList="['ACTIVITY', 'TIME']"
                    :selectActivity="selectActivity"
                    :startDateStr="startDateStr"
                    tabItemClass="giy"
                    tabsClass="gs-"
                    :timeLabel="timeLabel"
                ></b1>
                <v class="lq" v-if="currentTab === CheckType.error">
                    对账异常的原因有哪些？
                    <v @tap.native="setDataBooleanChange($event, { path: 'showReasonDialog' })" class="giz" data-path="showReasonDialog">查看说明</v>
                </v>
            </v>
            <v class="tt" v-if="!isFetching && !hasMore && !orderList.length">
                <bw hintText="暂无相关订单~" type="order"></bw>
            </v>
            <s @loadMore="loadMoreFunc" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="isFetching" noMoreText="" :rootMargin="1000" v-else>
                <b2
                    @updateListItem="updateListItem"
                    @updateListItemWithData="updateListItemWithData"
                    :index="index"
                    :item="item"
                    itemWrapClass="item-wrap"
                    v-for="(item, index) in orderList"
                    :key="index"
                ></b2>
            </s>
            <hw @confirm="handleConfirm" :okText="currentTab === CheckType.success ? '一键标记为已支付' : '上传账单对账'"></hw>
            <bx
                onlyQueryAcgAct
                @changeActivity="handleChangeActivity($event, { tagId: 'activitySelectPanel' })"
                @close="closeActivityPanel($event, { tagId: 'activitySelectPanel' })"
                id="activitySelectPanel"
                :selectActivity="selectActivity"
                :show="changeActivityPanelVisible"
                :showSelectedTab="false"
                v-if="selectActivityInited"
            ></bx>
            <b3
                @changeTime="onTimeChange($event, { tagId: 'change-time-panel' })"
                @close="e8($event, { tagId: 'change-time-panel' })"
                id="change-time-panel"
                :show="changeTimePanelVisible"
            ></b3>
            <an id="_wxModal"></an>
            <c @close="setDataBooleanChange($event, { path: 'showReasonDialog' })" closeType="inner" data-path="showReasonDialog" v-if="showReasonDialog">
                <v class="blw">
                    <v class="t">对账异常的几种状态</v>
                    <v class="h9">
                        <text class="ll">金额不一致：</text>
                        账单流水金额、凭证总金额与订单总金额只有全部一致才会对账成功。
                    </v>
                    <v class="h9">
                        <text class="ll">流水不在账单中：</text>
                        比如上传了一个月范围内的账单，其中一个付款凭证的流水也在这个时间范围内，但没在账单中，说明流水号有误。
                    </v>
                    <v class="h9">
                        <text class="ll">注意：</text>
                        目前微信智能识别仅支持二维码扫码转账流水号，其他类型如红包，经营码等暂未支持，将会后续加入；
                    </v>
                    <v class="h9">团长可手动再确认一下识别的流水号是否正确，防止因为识别误差导致的流水号判断错误（比如因为不同手机字体原因，7识别成了1之类的误差）。</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var r = require('../../c');
var s = {
    wait: 0,
    success: 1,
    error: 2
};
class n extends a.B {
    constructor() {
        super({
            requestConfig: {
                url: '/api/ktt_order/business/search/acg/search_payment_check_order',
                $c: true,
                $s: true
            },
            useListId: true,
            pageSize: 10,
            key: 'parentOrderSn',
            name: 'SearchAllOrderModel'
        });
        this.total = 0;
    }
    setHasMore(t) {
        var { hasNext: e } = t;
        this.updateHasMore(e);
    }
    formatList(t) {
        var e;
        this.total = t.total;
        return (null === (e = t.list) || void 0 === e ? void 0 : e.map(a.cM)) || [];
    }
}
(0, i.p)({
    pageProperties: r.Y,
    behaviors: [a.cC, a.cD, a.Z, a.a],
    showActivityPanelLock: false,
    listModel: null,
    data: {
        selectActivityInited: false,
        selectActivity: a.cU,
        changeActivityPanelVisible: false,
        orderTabList: [
            {
                title: '待对账',
                type: s.wait,
                count: ''
            },
            {
                title: '对账成功',
                type: s.success,
                count: ''
            },
            {
                title: '对账异常',
                type: s.error,
                count: ''
            }
        ],
        CheckType: s,
        currentTab: s.wait,
        orderList: [],
        hasMore: false,
        isFetching: false,
        loadMoreError: false
    },
    onReady() {
        this.$eventChannel.once(19, this.init.bind(this));
        this.$eventChannel.on(18, (t) => {
            var { selectActivity: e } = t;
            this.setData({
                selectActivity: e,
                currentTab: s.success
            });
            this.reloadOrderList();
        });
        this.selectActivityInited || this.init();
    },
    init(t) {
        var { selectActivity: i, time: r } = void 0 === t ? {} : t;
        this.setData(
            e(
                e({}, r),
                {},
                {
                    selectActivityInited: true,
                    selectActivity: i || a.cU
                }
            )
        );
        r
            ? this.e3({
                  startDate: r.startDateStr,
                  endDate: r.startDateStr,
                  startDateStamp: r.startDate,
                  endDateStamp: r.endDate
              })
            : this.e4(0);
        this.reloadOrderList();
    },
    getListModel() {
        this.listModel || (this.listModel = new n());
        return this.listModel;
    },
    getListParams() {
        var { selectActivity: t, startDate: e, endDate: a, currentTab: i } = this;
        return {
            activity_no: 'all' === t.id ? '' : t.id,
            start_date: e,
            end_date: a,
            aggregate_status: i
        };
    },
    reloadOrderList() {
        a.w.pageScrollTo({
            scrollTop: 0
        });
        this.reloadTab();
        this.getListModel().reset();
        this.loadMoreFunc();
    },
    reloadTab() {
        var { orderTabList: a, currentTab: i } = this;
        a.filter((t) => t.type !== i).forEach((a) => {
            this.$baseRequest({
                url: '/api/ktt_order/business/search/acg/search_payment_check_order',
                method: 'POST',
                $c: true,
                $s: true,
                data: e(
                    e({}, this.getListParams()),
                    {},
                    {
                        aggregate_status: a.type,
                        count_only: true,
                        page_number: 1,
                        page_size: 10
                    }
                )
            })
                .then((e) => {
                    this.setData(t({}, 'orderTabList[' + a.type + '].count', e.result.total));
                })
                .catch(() => {
                    this.setData(t({}, 'orderTabList[' + a.type + '].count', ''));
                });
        });
    },
    loadMoreFunc() {
        this.setData({
            isFetching: true,
            hasMore: true,
            loadMoreError: false
        });
        var e = this.getListParams();
        var a = this.getListModel();
        a.getNextPage({
            data: e
        })
            .then((i) => {
                var { abort: r, list: s, isFirstPage: n, hasMore: o } = i;
                r ||
                    this.setData(
                        t(
                            {
                                orderList: n ? s : this.orderList.concat(s),
                                isFetching: false,
                                hasMore: o
                            },
                            'orderTabList[' + e.aggregate_status + '].count',
                            a.total
                        )
                    );
            })
            .catch(() => {
                this.setData({
                    isFetching: false,
                    hasMore: false,
                    loadMoreError: true
                });
            });
    },
    onTimeChange(t) {
        var e = (0, a.g)(t) || {};
        var { displayLabel: i, startDate: r, endDate: s, startDateStr: n = '', endDateStr: o = '' } = e;
        this.setData({
            timeLabel: i || a.N.formatTime(r, 'YYYY/M/d') + '-' + a.N.formatTime(s, 'YYYY/M/d'),
            startDate: r,
            endDate: s,
            startDateStr: n,
            endDateStr: o
        });
        this.reloadOrderList();
    },
    showActivityPanel() {
        this.showActivityPanelLock ||
            ((this.showActivityPanelLock = true),
            this.checkAndRetry(a.al.activitySelectPanel, {
                wxIf: 'selectActivityInited',
                success: () => {
                    this.setData({
                        changeActivityPanelVisible: true
                    });
                    this.showActivityPanelLock = false;
                },
                fail: () => {
                    this.$showToast({
                        title: '加载失败，请稍后重试',
                        duration: 3000
                    });
                    this.showActivityPanelLock = false;
                },
                showLoading: true
            }));
    },
    handleChangeActivity(t) {
        var { activity: e } = (0, a.g)(t);
        this.setData({
            selectActivity: e
        });
        this.reloadOrderList();
    },
    closeActivityPanel() {
        this.setData({
            changeActivityPanelVisible: false
        });
    },
    handleChangeTab(t) {
        var { tab: e } = (0, a.g)(t);
        this.setData({
            currentTab: e
        });
        this.reloadOrderList();
    },
    handleToUploadByGroup(t, e) {
        if (void 0 === e) {
            e = true;
        }
        (e ? a.dz : a.O)({
            url: a.L.acgOrderBillUpload,
            params: {
                activity_no: t.id
            }
        });
    },
    handleConfirm: (0, a._)(function () {
        var that = this;
        var { currentTab: e, selectActivity: i, startDate: r, endDate: n, orderList: o } = that;
        return (function () {
            if (e === s.success) {
                return o.length
                    ? (0, a.f)(
                          that
                              .$baseRequest({
                                  url: '/api/ktt_order/business/modify/acg/paid_all_check_success',
                                  method: 'POST',
                                  $s: true,
                                  $c: true,
                                  data: {
                                      activity_no: 'all' === i.id ? '' : i.id,
                                      start_date: r,
                                      end_date: n
                                  }
                              })
                              .then(() => {
                                  that.$showToast({
                                      title: '成功改为已支付'
                                  });
                              })
                              .catch(a.e),
                          function () {
                              that.reloadOrderList();
                          }
                      )
                    : that.$showToast({
                          title: '暂无相关订单~"'
                      });
            }
            that.$click({
                page_el_sn: '9889433'
            });
            that.handleToUpload();
        })();
    }),
    handleToUpload() {
        var { selectActivity: t } = this;
        if (t.id === a.jx.ALL) {
            this.$eventChannel.emitPromise(263, {
                ListModel: r.Q,
                onSelect: (t) => {
                    var e = t[0];
                    this.handleToUploadByGroup({
                        activityTitle: e.activityTitle,
                        tagName: e.activityTitle,
                        id: e.activityNo,
                        startAt: e.startAt,
                        endAt: e.endAt,
                        fetchParams: {
                            activityNo: e.activityNo
                        }
                    });
                }
            });
            return (0, a.O)({
                url: a.L.crmSelectActivity
            });
        }
        this.handleToUploadByGroup(t, false);
    },
    fetchSingleOrderItem: (0, a._)(function (t) {
        var i = false;
        var that = this;
        var { parentOrderSn: s } = t;
        return (0, a.n)(
            (0, a.o)(function () {
                return (0, a.f)(
                    that.$baseRequest(
                        e(
                            e({}, a.fq),
                            {},
                            {
                                data: {
                                    parentOrderSn: s
                                }
                            }
                        )
                    ),
                    function (t) {
                        var e = null == t ? void 0 : t.result;
                        if (e) {
                            var r = (0, a.cM)(e);
                            i = true;
                            return r;
                        }
                    }
                );
            }, a.q),
            function (t) {
                return i ? t : {};
            }
        );
    }),
    updateListItem: (0, a._)(function (e) {
        var i;
        var that = this;
        var { index: s } = e.detail;
        var { orderList: n } = that;
        var o = n[s];
        if (o) {
            return (0, a.f)(that.fetchSingleOrderItem(o).catch(a.e), function (e) {
                if ((null == e ? void 0 : e.parentOrderSn) && e.parentOrderSn === (null === (i = n[s]) || void 0 === i ? void 0 : i.parentOrderSn)) {
                    that.setData(t({}, 'orderList[' + s + ']', e));
                }
            });
        }
    }),
    updateListItemWithData(i) {
        var { index: r, updateInfo: s } = (0, a.g)(i);
        var { orderList: n } = this;
        var o = n[r];
        if (o) {
            this.setData(t({}, 'orderList[' + r + ']', e(e({}, o), s)));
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
.giy {
    flex: 1;
}
.a93 {
    position: sticky;
    position: -webkit-sticky;
    z-index: 20;
}
.a93 .fk4 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.a93 .fk4,
.a93 .tab-item {
    display: flex;
    justify-content: center;
}
.a93 .tab-item {
    color: #58595b;
    flex: 1;
    font-size: 32rpx;
    width: 30%;
}
.a93 .tab-item .a97 {
    align-items: center;
    display: flex;
    height: 96rpx;
}
.a93 .tab-item.lz .a97 {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.a93 .tab-item.lz .a97:after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.a93 .lq {
    align-items: center;
    background: #fff9e4;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.a93 .lq .giz {
    color: #9c9c9c;
}
.item-wrap {
    margin: 16rpx 24rpx;
    width: auto !important;
}
.blw,
.item-wrap {
    border-radius: 16rpx;
}
.blw {
    background: #fff;
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 40rpx;
    width: 580rpx;
}
.blw .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
    margin-bottom: 32rpx;
    text-align: center;
}
.blw .h9 {
    margin-top: 16rpx;
}
.blw .ll {
    color: #151516;
    font-weight: 700;
}
</style>
