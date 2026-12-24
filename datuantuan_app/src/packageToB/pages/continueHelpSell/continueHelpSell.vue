<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="cancelMark ? '批量取消标记' : isMarkGroup ? '我标记的团购' : '允许团长继续设置帮卖团'"></el>
            <s
                reload
                @loadMore="loadMoreList"
                :hasMore="listHasMore"
                :loadMoreError="listLoadMoreError"
                :loading="listLoading"
                noMoreText="没有更多了"
                :rootMargin="200"
                v-if="list.length || listHasMore || listLoadMoreError"
            >
                <v
                    @tap.native="
                        handleClick($event, {
                            id: item.goodsInfo.goodsId,
                            index,
                            isCoronaGroup: item.isCoronaGroup,
                            no: item.collectionActivityNo,
                            participateCount: item.participateCount
                        })
                    "
                    class="ack"
                    :data-id="item.goodsInfo.goodsId"
                    :data-index="index"
                    :data-is-corona-group="item.isCoronaGroup"
                    :data-no="item.collectionActivityNo"
                    :data-participate-count="item.participateCount"
                    v-for="(item, index) in list"
                    :key="index"
                >
                    <hz
                        :activityNo="item.collectionActivityNo"
                        @moreOperate="d5($event, { item })"
                        :data-item="item"
                        :index="index"
                        :isActive="item.isActive"
                        :isFeedsEditing="cancelMark"
                        :item="item"
                        :showShare="false"
                        :viewGroupbalance="viewGroupbalance"
                        :viewSupplyInfo="viewSupplyInfo"
                    ></hz>
                </v>
            </s>
            <v class="tt" v-else-if="!listLoading">
                <bw hintText="暂无团购"></bw>
            </v>
            <block v-if="isMarkGroup">
                <v class="aya">
                    <v class="jr">
                        <block v-if="cancelMark">
                            <v @tap.native="handleSelectAll" class="b0c">
                                <m :select="selectAll"></m>
                                <text>选择当前页</text>
                            </v>
                            <v @tap.native="handleBatchCancel" :class="'btn ' + (selectNum === 0 ? 'bk0' : '')">
                                取消标记
                                <text v-if="selectNum">(已选{{ selectNum }})</text>
                            </v>
                        </block>
                        <v @tap.native="setDataBooleanChange($event, { path: 'cancelMark' })" class="btn dnp" data-path="cancelMark" v-else>批量取消标记</v>
                    </v>
                    <t></t>
                </v>
                <t deltaHeight="138"></t>
            </block>
            <fe
                @cancel="closeChooseMask"
                @chooseChange="onChooseChange"
                :disabledMap="groupOptDisabledMap"
                :options="operateList"
                :show="chooseMaskVisible"
                :showBottomArea="false"
            ></fe>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../$/a5');
var s = require('../../c');
var r = e(
    {
        data: {
            listHasMore: false,
            listLoading: false,
            listLoadMoreError: false,
            list: []
        }
    },
    {
        loadMoreList() {
            this.setData({
                listLoading: true,
                loadMoreError: false,
                listLoadMoreError: false
            });
            return this._overWriteGetModel()
                .getNextPage()
                .then((t) => {
                    var { list: e = [], isFirstPage: i, abort: a } = t;
                    a ||
                        this.setData({
                            list: i ? e : this.list.concat(e),
                            listHasMore: !!e.length,
                            listLoading: false
                        });
                })
                .catch(() => {
                    this.setData({
                        listLoading: false,
                        listHasMore: false,
                        listLoadMoreError: true
                    });
                });
        }
    }
);
class l extends i.B {
    constructor() {
        super({
            requestConfig: {
                url: '/api/ktt_group/activity_feeds/query_near_close_multi_supply_activity',
                $e: true,
                $c: true,
                $s: true
            },
            pageSize: 10,
            key: 'activityNo',
            name: 'HelpSellModel'
        });
    }
    formatList(t) {
        return t.activityFeeds.map((t) => (0, i.fV)(e({}, t)));
    }
}
class o extends i.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_group/activity_feeds/query_for_personal_center_old',
                    $c: true
                },
                t
            ),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'activityNo',
            name: 'GroupGoodsModel'
        });
    }
    formatData(t) {
        var { activityFeeds: e } = t.result;
        return e.map(i.fV);
    }
}
(0, a.p)({
    pageProperties: s.a2,
    mixins: [i.h9, i.gy, i.hi, r, i.gl],
    model: null,
    data: {
        list: [],
        isMarkGroup: false,
        cancelMark: false,
        selectAll: false,
        selectNum: 0,
        ActivityStatus: i.M
    },
    onLoad() {
        var { is_mark_group: t } = this.$query;
        if (t) {
            this.setData({
                isMarkGroup: true
            });
        }
        this.queryMyAdminPerm(false, this.updateAdminPermView);
        this.loadMoreList();
    },
    _overWriteGetModel() {
        this.model ||
            (this.isMarkGroup
                ? (this.model = new o({
                      data: {
                          only_marked_group: true,
                          sort_type: 5,
                          show_label_scene: 10004,
                          query_type: -1
                      }
                  }))
                : (this.model = new l()));
        return this.model;
    },
    handleClick(a) {
        var { id: s, no: r, isCoronaGroup: l, index: o } = (0, i.g)(a);
        var { list: c = [], cancelMark: n, selectNum: u } = this;
        if (n) {
            var d = c[o] || {};
            this.setData(
                t(
                    t(
                        {},
                        'list[' + o + ']',
                        e(
                            e({}, d),
                            {},
                            {
                                isActive: !d.isActive
                            }
                        )
                    ),
                    'selectNum',
                    d.isActive ? u - 1 : u + 1
                )
            );
        } else {
            (0, i.O)({
                url: l ? i.L.signUpCheckout : i.L.chainDetail,
                params: {
                    collection_activity_no: r,
                    goods_id: s
                },
                events: {
                    acceptDataFromChainDetail: (e) => {
                        var { collectionActivityNo: i, status: a } = e;
                        var s = c.findIndex((t) => t.collectionActivityNo === i);
                        if (s >= 0) {
                            this.setData(t({}, 'list[' + s + '].status', a));
                        }
                    }
                }
            });
        }
    },
    updateAdminPermView() {
        this.setData({
            viewGroupbalance: this.checkPerm('view_groupbalance', false),
            viewSupplyInfo: this.checkPerm('jump_supply_act_in_act', false)
        });
        this.an();
    },
    handleSelectAll() {
        var { selectAll: t, list: e } = this;
        this.setData({
            list: e.map((e) => ((e.isActive = !t), e)),
            selectAll: !t,
            selectNum: t ? 0 : e.length
        });
    },
    handleBatchCancel: (0, i._)(function () {
        var that = this;
        var { list: e } = that;
        var a = e.filter((t) => t.isActive);
        var s = a.length;
        if (!(s < 1)) {
            var r = '确定将你选择的' + s + '个团购取消标记吗？';
            if (1 === s) {
                r = '确定将团购“' + (a[0] || {}).title + '”取消标记吗？';
            }
            return (0, i.f)(
                that.$showModal({
                    content: r,
                    cancelText: '暂不取消',
                    confirmText: '确定取消'
                }),
                function (s) {
                    if (s.confirm) {
                        return (0, i.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/activity_operate/batch_unmark',
                                    $c: true,
                                    $s: true,
                                    data: {
                                        activityNoList: a.map((t) => t.collectionActivityNo)
                                    }
                                })
                                .catch(i.e),
                            function (i) {
                                if (null == i ? void 0 : i.success) {
                                    that.$showToast({
                                        title: '取消成功'
                                    });
                                    that.setData({
                                        list: e.filter((t) => !t.isActive),
                                        selectAll: false,
                                        selectNum: 0
                                    });
                                }
                            }
                        );
                    }
                }
            );
        }
        that.$showToast({
            title: '请选择团购'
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
.ack {
    margin: 16rpx 24rpx;
}
.aya {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.aya .jr {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
.aya .jr .b0c {
    color: #58595b;
    display: flex;
    font-size: 28rpx;
}
.aya .jr .b0c text {
    line-height: 36rpx;
    margin-left: 16rpx;
}
.aya .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 456rpx;
}
.aya .jr .btn.bk0 {
    opacity: 0.3;
}
.aya .jr .btn.dnp {
    width: 702rpx;
}
</style>
