<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团长经营许可证"></el>
            <v class="cxc">
                <v class="gr">售卖食品、图书等依法应取得经营许可或备案的类目，请务必先上传对应合法有效的经营许可资质</v>
                <scroll-view enableFlex scrollX class="ux">
                    <v class="tab-wrap">
                        <v
                            @tap.native="changeTab($event, { id: item.id })"
                            :class="'tab-item ' + (activeId === item.id ? 'a0l' : '')"
                            :data-id="item.id"
                            v-for="(item, index) in tabList"
                            :key="index"
                        >
                            {{ item.name }}
                        </v>
                        <v class="cxd"></v>
                    </v>
                </scroll-view>
                <s @loadMore="loadMoreListData" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200" v-if="listData.length || hasMore">
                    <v class="cxe" v-for="(item, index) in listData" :key="index">
                        <v class="bww">
                            <v class="cxf">{{ item.brandName }}</v>
                            <v
                                class="cxg"
                                v-if="
                                    item.brandType === BRAND_TYPE.publish ||
                                    item.brandType === BRAND_TYPE.foodBusiness ||
                                    item.brandType === BRAND_TYPE.foodSales ||
                                    item.brandType === BRAND_TYPE.foodProduction ||
                                    item.brandType === BRAND_TYPE.smallWordShop
                                "
                            >
                                <v class="cxh">许可证编号：</v>
                                <v class="cxi">{{ item.brandSn || '无' }}</v>
                            </v>
                            <v class="cxg">
                                <v class="cxh">证照名称：</v>
                                <v>{{ item.brandName }}</v>
                            </v>
                            <v class="cxg">
                                <v class="cxh">有效截止日期：</v>
                                <v class="cxi">{{ item.expireAtStr }}</v>
                                <v class="aka" v-if="item.isExpired">已过期</v>
                                <v class="aka" v-else-if="item.willExpired">即将过期</v>
                            </v>
                            <v class="cxg">
                                <v class="cxh">审核结果：</v>
                                <block v-if="activeId === CERTIFIED_STATUS.expiresSoon">
                                    <text v-if="item.updateStatus === UPDATE_STATUS.waiting">资质更新待提交</text>
                                    <text class="cxj" v-if="item.updateStatus === UPDATE_STATUS.auditing">资质更新审核中</text>
                                    <text class="cxl" v-else-if="item.updateStatus === UPDATE_STATUS.passed">资质更新审核通过</text>
                                    <text class="cxk" v-else-if="item.updateStatus === UPDATE_STATUS.rejected">资质更新审核驳回</text>
                                </block>
                                <block v-else>
                                    <text class="cxj" v-if="item.certifiedStatus === CERTIFIED_STATUS.auditing">审核中</text>
                                    <text class="cxl" v-else-if="item.certifiedStatus === CERTIFIED_STATUS.passed">审核通过</text>
                                    <text class="cxk" v-else-if="item.certifiedStatus === CERTIFIED_STATUS.rejected">审核驳回</text>
                                </block>
                                <text class="cxj" v-if="item.changeAuditing">（修改审核中）</text>
                            </v>
                            <v class="cxg">
                                <v class="cxh">提交时间：</v>
                                <v class="cxi">{{ item.submitAtStr }}</v>
                            </v>
                        </v>

                        <v class="cxm">
                            <v
                                @tap.native="BI($event, { index })"
                                :class="'by1 ' + (item.changeAuditing ? 'cxo' : 'cxn')"
                                :data-index="index"
                                v-if="item.certifiedStatus === CERTIFIED_STATUS.rejected"
                            >
                                修改申请
                            </v>
                            <v
                                @tap.native="BI($event, { index })"
                                :class="'by1 ' + (item.changeAuditing ? 'cxo' : '')"
                                :data-index="index"
                                v-else-if="item.certifiedStatus === CERTIFIED_STATUS.passed && activeId !== CERTIFIED_STATUS.expiresSoon"
                            >
                                修改
                            </v>
                            <v
                                @tap.native="BI($event, { index })"
                                class="by1"
                                :data-index="index"
                                v-else-if="
                                    activeId === CERTIFIED_STATUS.expiresSoon && (!item.updateStatus || item.updateStatus === UPDATE_STATUS.rejected) && !item.changeAuditing
                                "
                            >
                                更新
                            </v>
                            <v @tap.native="handleDelete($event, { index })" :class="'by1 ' + (item.certifiedStatus === CERTIFIED_STATUS.passed ? 'cxo' : '')" :data-index="index">
                                删除
                            </v>
                            <v @tap.native="AJ($event, { index })" class="by1" :data-index="index">审核记录</v>
                        </v>
                    </v>
                </s>
                <v class="aya">
                    <v class="awb">
                        <v @tap.native="BJ" class="cxp">
                            <a src="wx/7dca" vClass="cq9"></a>
                            <v>操作指南</v>
                        </v>
                        <v @tap.native="handleAdd" class="a1a">新增经营许可证</v>
                    </v>
                    <t></t>
                </v>
            </v>
            <v class="tt" v-if="!listData.length && !isLoading && !hasMore">
                <bw hintText="暂无经营许可证"></bw>
            </v>
            <t deltaHeight="138"></t>
            <an id="_wxModal"></an>
            <ji @close="BH" :brandUid="curLicenseinfo.brandUid" v-if="showAuditRecordPanel"></ji>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../c');
(0, e.f_)({
    pageProperties: t.w,
    initProperties: {
        listModel: null
    },
    data: {
        tabList: [
            {
                id: 0,
                name: '全部'
            },
            {
                id: t.C.auditing,
                name: '审核中'
            },
            {
                id: t.C.passed,
                name: '审核通过'
            },
            {
                id: t.C.rejected,
                name: '审核驳回'
            },
            {
                id: t.C.expiresSoon,
                name: '即将过期'
            }
        ],
        activeId: 0,
        listData: [],
        isLoading: false,
        hasMore: false,
        showAuditRecordPanel: false,
        curLicenseinfo: {},
        BRAND_TYPE: t.B,
        CERTIFIED_STATUS: t.C,
        UPDATE_STATUS: t.U,
        certifiedType: 0
    },
    methods: {
        onSign() {
            var { active_id: e, add_license: t } = this.$query;
            if (e) {
                this.s({
                    activeId: Number(e)
                });
            }
            if (t) {
                this.handleAdd();
            }
            this.loadMoreListData();
            this.getLicenseDetail();
        },
        getModel() {
            this.listModel || (this.listModel = new t.x());
            return this.listModel;
        },
        loadMoreListData() {
            var e = this.getModel();
            this.s({
                isLoading: true
            });
            return e
                .getNextPage({
                    data: {
                        certified_status: this.activeId
                    }
                })
                .then((t) => {
                    var { abort: i, list: a = [], pageNumber: s } = t;
                    if (!i) {
                        var d = (1 === s ? [] : this.listData).concat(a);
                        this.s({
                            listData: d,
                            hasMore: e.hasMore,
                            isLoading: false
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isLoading: false
                    });
                });
        },
        changeTab(t) {
            var { id: i } = (0, e.g)(t);
            if (i !== this.activeId) {
                this.s({
                    activeId: i
                });
                this.getModel().reset();
                this.loadMoreListData();
            }
        },
        handleDelete: (0, e._)(function (i) {
            var that = this;
            var { index: s } = (0, e.g)(i);
            var { listData: d } = that;
            var { brandUid: n, certifiedStatus: r } = d[s] || {};
            return r === t.C.passed
                ? that.$showToast({
                      title: '资质已通过，不支持删除，如需变更请直接修改'
                  })
                : (0, e.f)(
                      that.$showModal({
                          content: '资质信息删除后不可恢复，请谨慎操作',
                          cancelText: '我再想想',
                          confirmText: '确认删除'
                      }),
                      function (t) {
                          if (t.confirm) {
                              that.$baseRequest({
                                  url: '/api/activity/permit_licence/delete',
                                  $c: true,
                                  data: {
                                      brand_uid: n
                                  }
                              })
                                  .then(() => {
                                      that.$showToast({
                                          title: '删除成功'
                                      });
                                      that.s({
                                          listData: d.filter((e) => e.brandUid !== n)
                                      });
                                  })
                                  .catch(e.e);
                          }
                      }
                  );
        }),
        AJ(t) {
            var { index: i } = (0, e.g)(t);
            var { listData: a } = this;
            var s = a[i] || {};
            this.s({
                curLicenseinfo: s,
                showAuditRecordPanel: true
            });
        },
        BH() {
            this.s({
                showAuditRecordPanel: false
            });
        },
        BI(i) {
            var { index: a } = (0, e.g)(i);
            var { listData: s } = this;
            var d = s[a] || {};
            d.changeAuditing ||
                (this.s({
                    curLicenseinfo: d
                }),
                this.$addNextShowCallback(() => {
                    this.handleUpdateData();
                }),
                (0, e.O)({
                    url: e.L.addOrEditLicense,
                    params: {
                        brand_uid: d.brandUid,
                        brand_edit_type: this.activeId === t.C.expiresSoon ? t.e.update : d.certifiedStatus === t.C.rejected ? t.e.edit : t.e.change
                    }
                }));
        },
        handleAdd: (0, e._)(function () {
            var t = false;
            var that = this;
            var { certifiedType: a } = that;
            return (0, e.d)(
                function () {
                    if (2 === a) {
                        return (0, e.f)(
                            that.$showModal({
                                title: '温馨提示',
                                content: '仅“个体工商户/企业”主体团长，可提交经营许可证！',
                                cancelText: '取消',
                                confirmText: '去更改实名'
                            }),
                            function (i) {
                                if (i.confirm) {
                                    (0, e.O)({
                                        url: e.L.finance,
                                        params: {
                                            show_auth_modal: 1
                                        }
                                    });
                                }
                                t = true;
                            }
                        );
                    }
                },
                function (a) {
                    if (t) {
                        return a;
                    }
                    that.s({
                        curLicenseinfo: {}
                    });
                    that.$addNextShowCallback(() => {
                        that.handleUpdateData();
                    });
                    (0, e.O)({
                        url: e.L.addOrEditLicense
                    });
                }
            );
        }),
        handleUpdateData() {
            this.getModel().reset();
            this.loadMoreListData();
        },
        BJ() {
            (0, e.O)({
                url: e.L.web,
                params: {
                    src: 'https://mp.weixin.qq.com/s/QDue7YxOU-f9mb_z4zaqxw'
                }
            });
        },
        getLicenseDetail() {
            this.$baseRequest({
                url: '/api/purchase/ktt/license/detail',
                $s: true,
                $e: true,
                $c: true
            }).then((e) => {
                var t = (null == e ? void 0 : e.result) || {};
                var { certifiedType: i, isIndividualBusiness: a } = t;
                var s = a ? 3 : i;
                this.s({
                    certifiedType: s
                });
            });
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
.cxc .gr {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.cxc .ux {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.cxc .ux .tab-wrap {
    align-items: center;
    display: flex;
    padding-left: 32rpx;
}
.cxc .ux .cxd {
    flex-shrink: 0;
    height: 32rpx;
    width: 32rpx;
}
.cxc .ux .tab-item {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-shrink: 0;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 1;
    margin-left: 48rpx;
    position: relative;
}
.cxc .ux .tab-item:first-child {
    margin-left: 0;
}
.cxc .ux .tab-item.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.cxc .ux .tab-item.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.cxe {
    background: #fff;
    margin-bottom: 16rpx;
    width: 100%;
}
.cxe .bww {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 32rpx;
}
.cxe .bww .cxf {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.cxe .bww .cxg {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.cxe .bww .cxg .cxh {
    flex-shrink: 0;
}
.cxe .bww .cxg .cxi {
    color: rgba(0, 0, 0, 0.8);
}
.cxe .bww .cxg .aka {
    align-items: center;
    background: rgba(250, 81, 81, 0.12);
    border-radius: 4rpx;
    color: #fa5151;
    display: flex;
    font-size: 24rpx;
    font-weight: 700;
    height: 32rpx;
    line-height: 1;
    margin-left: 8rpx;
    padding: 0 8rpx;
}
.cxe .bww .cxg .cxj {
    color: #fa9d3b;
}
.cxe .bww .cxg .cxk {
    color: #fa5151;
}
.cxe .bww .cxg .cxl {
    color: var(--theme-color-green, #07c160);
}
.cxe .cxm {
    height: 108rpx;
    justify-content: flex-end;
    padding: 0 32rpx;
}
.cxe .cxm,
.cxe .cxm .by1 {
    align-items: center;
    display: flex;
}
.cxe .cxm .by1 {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #151516;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 16rpx;
    width: 144rpx;
}
.cxe .cxm .by1.cxn {
    background: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
}
.cxe .cxm .by1.cxo {
    border: 1px solid rgba(0, 0, 0, 0.16);
    color: rgba(0, 0, 0, 0.16);
}
.aya {
    background: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.aya .awb {
    justify-content: space-between;
    padding: 24rpx;
}
.aya .awb,
.aya .awb .cxp {
    align-items: center;
    display: flex;
}
.aya .awb .cxp {
    color: #9c9c9c;
    flex-direction: column;
    font-size: 22rpx;
    line-height: 1;
    width: 140rpx;
}
.aya .awb .cxp .cq9 {
    height: 48rpx;
    margin-bottom: 8rpx;
    width: 48rpx;
}
.aya .awb .a1a {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 538rpx;
}
</style>
