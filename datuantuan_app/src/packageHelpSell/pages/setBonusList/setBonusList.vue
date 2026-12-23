<template>
    <view>
        <r style="display: contents">
            <el usePlace title="批量设置专属佣金"></el>
            <v class="gk">
                <v class="t-">
                    <v>点击复制链接，前往PC端批量设置佣金更方便~</v>
                    <v class="o5">
                        <v @tap.native="Kv" class="ga">复制链接</v>
                    </v>
                </v>
                <v @tap.native="Kt" class="e0u">
                    <v class="di8">我的帮卖团长</v>
                    <v class="e0v bz0">分组：{{ selectGroupName || '全部分组' }}</v>
                    <v class="eux"></v>
                </v>
                <v v-if="listData.length > 0 || hasMore">
                    <s @loadMore="loadMoreData" :hasMore="hasMore" :loading="isLoading" noMoreText="">
                        <oh
                            showCheckbox
                            @changeSelect="changeSelect"
                            :index="index"
                            :isSelected="selectedMap[item.userNo]"
                            :item="item"
                            v-for="(item, index) in listData"
                            :key="index"
                        ></oh>
                    </s>
                </v>
            </v>
            <v class="tt" v-if="!listData.length && !hasMore && !isLoading">
                <bw hintText="该分组暂无数据"></bw>
            </v>
            <v class="aya">
                <v class="an9">
                    <v @tap.native="handleSelectAll" class="b-c">
                        <m :select="isSelectAll"></m>
                        <text>全选</text>
                    </v>
                    <v @tap.native="handleBatchSet" class="btn aa">批量设置(已选{{ selectedNum }})</v>
                </v>
                <t></t>
            </v>
            <t deltaHeight="138"></t>
            <p slow @close="handleClose" :show="showFilterPanel" title="请选择分组">
                <v class="eem" slot="body">
                    <scroll-view scrollY class="arc">
                        <v @tap.native="Ku($event, { id: null })" class="arl" :data-id="null">
                            <v class="d_e">全部分组</v>
                            <v class="vr" v-if="!selectGroupId"></v>
                        </v>
                        <v @tap.native="Ku($event, { id: item.groupId })" class="arl" :data-id="item.groupId" v-for="(item, index) in groupList" :key="index">
                            <v class="d_e">{{ item.groupName }}</v>

                            <v class="vr" v-if="selectGroupId === item.groupId"></v>
                        </v>
                        <t></t>
                    </scroll-view>
                </v>
            </p>
            <nt
                @close="handleClose($event, { path: 'showBatchSetModal' })"
                @confirm="handleConfirm($event, { path: 'showBatchSetModal' })"
                data-path="showBatchSetModal"
                :inputRate="inputRate"
                :maxExtraRate="maxExtraRate"
                title="批量设置专属佣金比例"
                v-if="showBatchSetModal"
            ></nt>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var s = require('../../c');
var i = require('../../$/j7');
var r = require('../../$/j4');
var l = require('../../$/kd');
function o(e) {
    return t(
        t({}, e),
        {},
        {
            helpSellOrderAmt: a.N.price(e.helpSellOrderAmt, 100),
            extCommAmtYuan: a.N.price(e.extCommAmt, 100),
            extraRate: e.extraSupplyRate / 1000 || ''
        }
    );
}
class h extends a.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(t({}, s.aV), e),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 50,
            key: 'userNo',
            name: 'GroupListModel'
        });
    }
    formatData(e) {
        var { helpSellInfoVolist: t = [] } = e.result;
        return t.map(o);
    }
}
(0, a.f_)({
    pageProperties: s.bH,
    behaviors: [s.aK],
    initProperties: {
        groupModel: null
    },
    data: {
        maxExtraRate: r.M,
        inputRate: '',
        showFilterPanel: false,
        showBatchSetModal: false,
        selectGroupId: null,
        selectGroupName: '',
        isSelectAll: false,
        selectedNum: 0,
        selectedMap: {}
    },
    methods: {
        onLoad() {
            (0, i.g)().then((e) => {
                var { maxExtraRate: t } = e;
                this.s({
                    maxExtraRate: t
                });
            });
            this.loadFollowerGroup();
            this.initData();
        },
        initData: (0, a._)(function () {
            var that = this;
            that.$showLoading({
                title: '数据加载中'
            });
            var t = that.getModel();
            t.reset();
            t.updateRequestParams({
                data: {
                    helpSellOrderType: s.aL.amountDown
                }
            });
            return (0, a.f)(that.fo().catch(a.e), function () {
                that.$hideLoading();
            });
        }),
        getGroupModel() {
            this.groupModel || (this.groupModel = new h());
            return this.groupModel;
        },
        Kr() {
            var e = this.getGroupModel();
            var { selectGroupId: t } = this;
            e.reset();
            e.updateRequestParams({
                data: {
                    groupId: t || void 0
                }
            });
            if (t) {
                this.Ks();
            } else {
                this.initData();
            }
        },
        Ks() {
            this.s({
                isLoading: true
            });
            this.getGroupModel()
                .getNextPage()
                .then((e) => {
                    var { abort: t, list: a = [], originList: s = [], pageNumber: i } = e;
                    t ||
                        this.s({
                            hasMore: s.length > 0,
                            listData: 1 === i ? a : this.listData.concat(a),
                            isLoading: false
                        });
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isLoading: false
                    });
                });
        },
        loadMoreData() {
            var { selectGroupId: e } = this;
            e || 0 === e ? this.Ks() : this.fo();
        },
        changeSelect(t) {
            var { item: s, isSelected: i } = (0, a.g)(t);
            var { selectedNum: r } = this;
            i && r >= 50
                ? this.$showToast({
                      title: '单次最多可选50位团长'
                  })
                : this.s(e(e({}, 'selectedMap.' + s.userNo, i), 'selectedNum', i ? r + 1 : r - 1));
        },
        handleClose() {
            this.s({
                showFilterPanel: false,
                showBatchSetModal: false
            });
        },
        Kt() {
            this.s({
                showFilterPanel: true
            });
        },
        handleBatchSet() {
            var { selectedMap: e } = this;
            Object.keys(e).filter((t) => e[t]).length
                ? this.s({
                      showBatchSetModal: true
                  })
                : this.$showToast({
                      title: '请选择团长'
                  });
        },
        Ku(e) {
            var { id: t } = (0, a.g)(e);
            this.s({
                selectGroupId: t
            });
            this.handleReset();
        },
        changeValue(e) {
            var { value: t } = (0, a.g)(e);
            this.s({
                inputRate: t
            });
        },
        handleReset() {
            var { selectGroupId: e, groupList: t } = this;
            var a =
                t.find((t) => {
                    var { groupId: a } = t;
                    return e === a;
                }) || {};
            this.s({
                showFilterPanel: false,
                selectGroupName: a.groupName || '全部分组',
                selectedMap: {},
                selectedNum: 0,
                isSelectAll: false
            });
            this.Kr();
        },
        handleSelectAll() {
            var { isSelectAll: e, listData: t, selectedMap: a } = this;
            if (e) {
                this.s({
                    selectedMap: {},
                    isSelectAll: false,
                    selectedNum: 0
                });
            } else {
                if (t.length > 50) {
                    this.$showToast({
                        title: '单次最多可选50位团长'
                    });
                }
                var { selectedNum: s } = this;
                s >= 50 ||
                    (t.forEach((e) => {
                        var { userNo: t } = e;
                        s >= 50 || a[t] || ((a[t] = true), s++);
                    }),
                    this.s({
                        selectedNum: s,
                        selectedMap: a,
                        isSelectAll: true
                    }));
            }
        },
        handleConfirm(e) {
            var { rate: s } = (0, a.g)(e);
            var { selectedMap: i, listData: r } = this;
            var o = Math.round(1000 * parseFloat(s));
            this.$baseRequest(
                t(
                    t({}, l.s),
                    {},
                    {
                        data: {
                            extra_supply_list: Object.keys(i)
                                .filter((e) => i[e])
                                .map((e) => ({
                                    extra_supply_rate: o,
                                    user_no: e
                                }))
                        }
                    }
                )
            )
                .then(() => {
                    this.$showToast({
                        title: '设置成功'
                    });
                    this.s({
                        listData: r.map((e) => (i[e.userNo] && (e.extraRate = s), e)),
                        selectedMap: {},
                        inputRate: '',
                        selectedNum: 0,
                        isSelectAll: false,
                        showBatchSetModal: false
                    });
                })
                .catch(a.e);
        },
        Kv() {
            (0, a.P)({
                data: a.aC.pcDomain + '/owners/list/commission_administration'
            }).catch(a.e);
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
.t- {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 24rpx;
}
.t-,
.t- .o5 {
    align-items: center;
    display: flex;
}
.t- .o5 .ga {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    padding: 8rpx 12rpx;
}
.e0u {
    align-items: center;
    background: #fff;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 1;
    padding: 0 32rpx;
    width: 100%;
}
.e0u .di8 {
    flex: 1;
    margin-right: 24rpx;
}
.e0u .e0v {
    color: #58595b;
    flex-shrink: 0;
    font-size: 30rpx;
    overflow: hidden;
    text-align: right;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 360rpx;
}
.e0u .eux {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9e7b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 20rpx;
    margin-left: 4rpx;
    width: 32rpx;
}
.aya,
.tt {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.aya {
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 999;
}
.aya .an9 {
    height: 90rpx;
    justify-content: space-between;
}
.aya .an9,
.aya .an9 .b-c {
    align-items: center;
    display: flex;
}
.aya .an9 .b-c text {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.eem {
    background: #fff;
}
.eem .arc {
    height: 800rpx;
    padding-bottom: 48rpx;
    width: 100%;
}
.eem .arc .arl {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    min-height: 112rpx;
    padding: 28rpx 32rpx;
    width: 100%;
}
.eem .arc .arl:first-child {
    border-top: none;
}
.eem .arc .arl .d_e {
    color: #151516;
    font-size: 32rpx;
    line-height: 44rpx;
    width: 616rpx;
    word-break: break-all;
}
.eem .arc .arl .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/760a.png.slim.png');
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
.btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.btn.aa {
    width: 456rpx;
}
</style>
