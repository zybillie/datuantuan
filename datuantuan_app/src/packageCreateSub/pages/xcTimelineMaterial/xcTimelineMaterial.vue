<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" :title="isLibraryStyle ? '' : '添加本团素材'">
                <ni style="width: 100%" v-if="isLibraryStyle"></ni>
            </el>
            <v class="bk6">
                <v class="jr" v-if="!isLibraryStyle">
                    <v @tap.native="handleAddByActivity" class="btn" v-if="!isCreateNew">从本团生成素材</v>
                    <v @tap.native="handleAddMaterial($event, { log: '6544636' })" :class="'btn ' + (isCreateNew ? 'dnq' : '')" data-log="6544636">从本地添加</v>
                </v>
                <nj
                    customEmpty
                    @onItemClick="handleItemClick($event, { tagId: 'xcMaterialList' })"
                    @onListChange="handleListChange($event, { tagId: 'xcMaterialList' })"
                    id="xcMaterialList"
                    :initialChooseList="timelineMaterialIdList"
                    :logs="logs"
                    :newMomentsId="newMomentsId"
                    :showPrice="false"
                    :xcNickname="xcNickname"
                    v-if="init"
                >
                    <v class="ecr" slot="stick-top" v-if="!isLibraryStyle">
                        <v class="t">从素材库添加</v>
                        <v @tap.native="handleTipClick" class="lq">素材的作用</v>
                    </v>
                    <v slot="empty-list-desc">
                        <v class="bm2">暂无内容</v>
                        <v class="bm2">请「从本团生成素材」或「本地上传素材」</v>
                    </v>
                </nj>
            </v>
            <v class="ha">
                <v class="arp">
                    <v @tap.native="handleToggleFilterChoose($event, { log: '5511240', path: 'isFilterChoose' })" class="ehc" data-log="5511240" data-path="isFilterChoose">
                        <m :select="isFilterChoose"></m>
                        <v class="dd">只看已选</v>
                    </v>
                    <v @tap.native="handleConfirm($event, { log: '5511249' })" class="ars" data-log="5511249">确认(已选{{ chooseListLength }})</v>
                </v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
            <c @close="setDataBooleanChange($event, { path: 'showTransferMomentsPopup' })" data-path="showTransferMomentsPopup" :showClose="false" v-if="showTransferMomentsPopup">
                <v class="ehd">
                    <e useNew log="5581358">
                        <v class="t">本团购为帮卖团</v>
                        <v class="t">默认使用供货团长的素材</v>
                        <v class="m2">图文已自动转存到您的相册素材库</v>
                        <v @tap.native="handleTransferConfirm" class="uo">知道了</v>
                        <v @tap.native="setDataBooleanChange($event, { path: 'ignoreTransferMoments' })" class="d2n" data-path="ignoreTransferMoments">
                            <m height="28" :select="ignoreTransferMoments" width="28"></m>
                            <v class="d2o">以后不再提醒</v>
                        </v>
                    </e>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var e = require('../../$/a5');
var i = require('../../c');
var a = require('../../$/j');
var s = require('../../$/g9');
(0, e.p)({
    mixins: [t.gl, t.gZ, t.hh, i.p, a.f],
    pageProperties: i.r,
    data: {
        init: false,
        timelineMaterialIdList: [],
        chooseListLength: 0,
        isFilterChoose: false,
        logs: {
            listItemImpr: '5511247',
            btnFilterClick: '5511238'
        },
        freqShowStore: {
            32: false,
            transferMoments: false
        },
        newMomentsId: '',
        notRelated: false,
        isLibraryStyle: false,
        collectionActivityNo: '',
        isCreateNew: false,
        noSceneTagList: []
    },
    staticData: {
        initialList: []
    },
    onLoad() {
        var { collection_activity_no: t, is_create_new: e } = this.$query;
        this.setData({
            collectionActivityNo: t,
            isCreateNew: !!e
        });
        this.$eventChannel.once(40, (t) => {
            var { timelineMaterialIdList: e = [], transferMoments: i, notRelated: a = false, isLibraryStyle: s = false } = t;
            this.staticData.initialList = [...e].sort();
            this.setData({
                timelineMaterialIdList: e,
                init: true,
                notRelated: a,
                isLibraryStyle: s
            });
            if (i) {
                this.checkFrequencyShow('transferMoments').then(() => {
                    if (this.freqShowStore.transferMoments) {
                        this.setData({
                            showTransferMomentsPopup: true
                        });
                    }
                });
            }
        });
    },
    handleUpdateMaterial(t) {
        var e = this.getListControl();
        var { chooseListLength: i, isFilterChoose: a } = this;
        if (e) {
            if (i < s.M) {
                e.handleItemSelect(t, 'unShift');
            }
            if (a) {
                this.setData({
                    isFilterChoose: false
                }),
                    e.hideCustomList();
            }
            e.updateList();
            this.setData({
                newMomentsId: t
            });
        }
    },
    handleTransferConfirm() {
        if (this.ignoreTransferMoments) {
            this.hideFrequencyShow('transferMoments');
        }
        this.setData({
            showTransferMomentsPopup: false
        });
    },
    handleListChange(e) {
        var { isSelectAll: i, chooseListLength: a, goodsListLength: s, needScrollTop: n } = (0, t.g)(e);
        this.setData({
            isSelectAll: i,
            chooseListLength: a,
            goodsListLength: s
        });
        if (n) {
            var o = this.getListControl();
            if (o) {
                o.handleScrollTop();
            }
        }
    },
    getListControl() {
        this.listControl || (this.listControl = this.zpSelectComponent('#xcMaterialList'));
        return this.listControl;
    },
    handleItemClick(e) {
        var { isSelect: i, type: a } = (0, t.g)(e);
        var n = this.getListControl();
        if ('info' === a) {
            this.$click({
                page_el_sn: '5511247'
            });
        } else {
            this.$click({
                page_el_sn: '5511237'
            });
        }
        if (n) {
            if (!i && this.chooseListLength >= s.M) {
                return this.$showToast({
                    title: '最多选' + s.M + '件'
                });
            }
            n.handleToggleChoose(e);
        }
    },
    getChooseTimelineMaterialIdList() {
        if (this.timelineMaterialIdList) {
            return this.timelineMaterialIdList;
        }
        var t = this.getListControl();
        if (t) {
            var e = t.getChooseGoods().chooseList;
            this.timelineMaterialIdList = e;
            return e;
        }
        return this.timelineMaterialIdList;
    },
    isFromAddActivityFeaturedMaterial() {
        var t;
        var e;
        return (null === (e = null === (t = this.$currentPage.$referPage) || void 0 === t ? void 0 : t.pageProperties) || void 0 === e ? void 0 : e.page_name) === i.A.page_name;
    },
    nvAfterFinish() {
        var { collectionActivityNo: e } = this;
        var { init_with_none_material: i } = this.$query;
        this.isFromAddActivityFeaturedMaterial() && e
            ? (0, t.dz)({
                  url: t.L.activityFeaturedMaterial,
                  params: {
                      collection_activity_no: e,
                      active_tab: 'timeline',
                      init_with_none_material: i || ''
                  }
              })
            : (0, t.dy)();
    },
    handleConfirm(t) {
        this.standardLogClick(t);
        var e = this.getChooseTimelineMaterialIdList();
        this.$showLoading();
        return this.updateXcList(e, true).finally(() => {
            this.$hideLoading();
            this.nvAfterFinish();
        });
    },
    updateXcList(e, i) {
        return this.$baseRequest({
            url: '/api/ktt_gateway/moments/map_moments_with_ktt',
            $c: true,
            data: {
                activity_no: this.collectionActivityNo,
                moments_id_list: e
            }
        }).then(() => {
            this.$eventChannel.emit(294, {
                showPanel: true
            });
            this.$eventChannel.emit(22, {
                timelineMaterialIdList: e
            });
            if (!i) {
                (0, t.dy)();
            }
        });
    },
    updateXcListContent(e) {
        var i = e.map((t) => t.id);
        return this.$baseRequest({
            url: '/api/ktt_gateway/moments/map_moments_with_ktt',
            $c: true,
            data: {
                activity_no: this.collectionActivityNo,
                moments_id_list: i
            }
        }).then(() => {
            (0, t.dy)();
        });
    },
    handleAddMaterial(e) {
        this.standardLogClick(e);
        this.$eventChannel.cancel(43);
        this.$eventChannel.cancel(42);
        this.$eventChannel.onceOnShow(42, (t) => {
            var { momentsId: e } = t;
            this.handleUpdateMaterial(e);
        });
        var { init_with_none_material: i } = this.$query;
        (0, t.O)({
            url: t.L.xcAddMaterial,
            params: {
                init_with_none_material: i || ''
            }
        });
    },
    handleToggleFilterChoose(t) {
        this.setDataBooleanChange(t);
        var { isFilterChoose: e } = this;
        var i = this.getListControl();
        if (i) {
            if (e) {
                var { goodsList: a, chooseList: s } = i.getChooseGoods();
                a.some((t) => !t)
                    ? this.$baseRequest({
                          url: '/api/ktt_gateway/moments/batch_query',
                          $c: true,
                          data: {
                              moments_id_list: s
                          }
                      }).then((t) => {
                          var {
                              result: { momentsInfoList: e }
                          } = t;
                          i.setCustomList({
                              momentsInfoList: e
                          });
                      })
                    : i.setCustomList({
                          goodsList: a
                      });
            } else {
                i.hideCustomList();
            }
        }
    },
    handleBack: (0, t._)(function () {
        var e = false;
        var that = this;
        var a = that.getListControl();
        return (0, t.d)(
            function () {
                if (a) {
                    var s = a.getChooseGoods().chooseList;
                    return (function () {
                        if (s.sort().join(' ') !== that.staticData.initialList.join(' ')) {
                            return (0, t.f)(
                                that.$showModal({
                                    content: '您在本页所做修改尚未保存确认直接退出吗？',
                                    confirmText: '留在本页',
                                    cancelText: '仍然退出'
                                }),
                                function (t) {
                                    if (t.confirm) {
                                        e = true;
                                    }
                                }
                            );
                        }
                    })();
                }
            },
            function (i) {
                if (e) {
                    return i;
                }
                (0, t.dy)();
            }
        );
    }),
    handleAddByActivity() {
        this.$click({
            page_el_sn: 6544635
        });
        var { collectionActivityNo: e } = this;
        this.$eventChannel.cancel(42);
        this.$eventChannel.cancel(43);
        this.$eventChannel.onceOnShow(43, (t) => {
            var { momentsId: e } = t;
            this.handleUpdateMaterial(e);
        });
        var { init_with_none_material: i } = this.$query;
        if (e) {
            (0, t.O)({
                url: t.L.xcAddByActivity,
                params: {
                    collection_activity_no: e,
                    not_related: this.notRelated ? 1 : '',
                    init_with_none_material: i || ''
                }
            });
        }
    },
    handleTipClick() {
        var { init_with_none_material: e } = this.$query;
        (0, t.O)({
            url: t.L.addActivityFeaturedMaterialGuide,
            params: {
                init_with_none_material: e || ''
            }
        });
    }
});
</script>
<style>
.bm2 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-bottom: 8rpx;
    text-align: center;
}
.bk6 {
    color: #58595b;
    padding-bottom: 242rpx;
}
.jr {
    background: #fff;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 24rpx 32rpx;
    width: 100%;
}
.jr,
.jr .btn {
    align-items: center;
    display: flex;
}
.jr .btn {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 32rpx;
    height: 90rpx;
    justify-content: center;
    width: 334rpx;
}
.jr .btn image {
    height: 38rpx;
    margin-right: 8rpx;
    width: 38rpx;
}
.jr .btn.dnq {
    width: 686rpx;
}
.ecr {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 112rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 32rpx;
}
.ecr,
.ecr .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 36rpx;
}
.ecr .t {
    font-weight: 700;
}
.ecr .lq {
    color: #07c160;
    font-weight: 400;
    line-height: 28rpx;
}
.ecr .lq,
.ha {
    font-size: 28rpx;
}
.ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    color: #58595b;
    left: 0;
    padding: 24rpx 0;
    position: fixed;
    right: 0;
    z-index: 99;
}
.ha .arp {
    justify-content: space-between;
    padding-right: 32rpx;
}
.ha .arp,
.ha .arp .ehc {
    align-items: center;
    display: flex;
}
.ha .arp .ehc {
    padding-left: 32rpx;
}
.ha .arp .dd {
    margin-left: 16rpx;
}
.ha .arp .ars {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 472rpx;
}
.ehd {
    background: #fff;
    border-radius: 16rpx;
    color: #151516;
    padding: 48rpx 32rpx 40rpx;
    text-align: center;
    width: 580rpx;
}
.ehd .t {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.ehd .m2 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
}
.ehd .uo {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 48rpx;
    text-align: center;
}
.ehd .d2n {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 40rpx;
}
.ehd .d2n .d2o {
    color: #58595b;
    font-size: 26rpx;
    margin-left: 8rpx;
}
</style>
