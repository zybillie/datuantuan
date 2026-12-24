<template>
    <view>
        <r style="display: contents">
            <el customHomeHandle usePlace @home="handleHome" customHomeText="返回上一页" :title="isB ? (isEdit ? '编辑主页' : '创建主页') : '精选优质供货团长'"></el>
            <v class="gk" :style="'top: ' + $appData.headerInfo.navBarHeight + 'px;'">
                <block v-if="isB">
                    <v class="csa">
                        <n9 current="1" :list="stepsList"></n9>
                    </v>
                    <v @tap.native="handleManageCategory" class="bko">
                        <a src="/static/packageHelpSell/pages/helpSellCircleCenter/wx/8141.png" vClass="d7e" :webp="false"></a>
                        <v class="equ">管理分组</v>
                        <v>支持添加、修改、删除推荐组</v>
                        <a src="/static/packageHelpSell/pages/helpSellCircleCenter/wx/3339.png" vClass="eqv" :webp="false"></a>
                    </v>
                </block>
                <eg @onSearch="handleSearch" exClsSearchClass="aea" placeholder="搜索团长名称" placeholderStyle="color: #9C9C9C" v-if="!isB"></eg>
                <v class="a97" v-if="filterTabList.length">
                    <v
                        @tap.native="handleFilterTab($event, { index, type: item.type })"
                        :class="'tab-item ' + (item.isActive ? 'eqw' : '')"
                        :data-index="index"
                        :data-type="item.type"
                        v-for="(item, index) in filterTabList"
                        :key="index"
                    >
                        {{ item.tabName }}
                    </v>
                </v>
                <!-- parse <template is="multiTabList" :data="tabBarList:tabBarList,selectTabKey:selectTabKey,style:'padding-bottom: '+468+kttHeader.navBarHeightRpx+'rpx'"></template> -->
                <block name="multiTabList">
                    <v class="emm">
                        <mk
                            @onChangeTab="handleChangeTab"
                            :selectTabKey="selectTabKey"
                            :style="'padding-bottom: ' + 468 + kttHeader.navBarHeightRpx + 'rpx'"
                            :tabBarList="tabBarList"
                        ></mk>
                        <t></t>
                    </v>
                </block>
            </v>
            <v class="a61">
                <!-- parse <template is="multiGoodsList" :data="tabGoodsList:tabGoodsList,canSelect:!b2c,showSelect:!isB,selectMap:selectMap,isB:isB"></template> -->
                <block name="multiGoodsList">
                    <v class="abd">
                        <s
                            @loadMore="loadData"
                            :hasMore="tabGoodsList.hasMore"
                            :loadMoreError="tabGoodsList.loadMoreError"
                            :loading="tabGoodsList.loading"
                            noMoreBgColor="#ffffff"
                            noMoreText=""
                        >
                            <!-- parse <template is="goodsCard" :data="{list:tabGoodsList.list,showSelect:showSelect,canSelect:canSelect,selectMap:selectMap,isB:isB}"></template> -->
                            <block name="goodsCard">
                                <v
                                    @tap.native="parseEventDynamicCode($event, !isB ? 'handleCardSelect' : '')"
                                    :class="'r5 ' + (item.hide && isB ? 'emn' : '')"
                                    :data-help-sell="item.isHelpSell || !!b2c"
                                    :data-index="index"
                                    v-for="(item, index) in tabGoodsList.list"
                                    :key="index"
                                >
                                    <v class="left" v-if="!isB">
                                        <m :disabled="item.isHelpSell || !!b2c" :select="selectMap[item.userNo]"></m>
                                    </v>

                                    <v class="right">
                                        <a mode="aspectFill" :src="item.avatar" :vClass="'h ' + (item.isHelpSell || !!b2c ? 'emo' : '')" :webp="false"></a>
                                        <v class="emp">
                                            <v @tap.native.stop.prevent="parseEventDynamicCode($event, isB ? '' : 'handleToUserDetail')" class="ek9" :data-user="item.userNo">
                                                <v class="j2">{{ ownSellRecord.nickname }}</v>
                                                <v @tap.native.stop.prevent="handleShowHide($event, { index })" class="emq" :data-index="index" v-if="isB">
                                                    <v>{{ item.hide ? '已隐藏' : '已展示' }}</v>
                                                    <v :class="'emr ' + (item.hide ? 'ems' : '')"></v>
                                                </v>
                                                <v class="ev" v-else></v>
                                            </v>
                                            <v class="th">
                                                <iy :tagList="item.userTagVolist"></iy>
                                            </v>
                                            <v class="vy">
                                                成员：
                                                <text class="emt">{{ item.desensitiMemberNumStr }}</text>
                                            </v>
                                            <v class="vy">
                                                跟团人次：
                                                <text class="emt">{{ item.desensitiSupplyOrderCntStr }}</text>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </block>
                        </s>
                        <v class="tt" v-if="!tabGoodsList.loading && !tabGoodsList.hasMore && !tabGoodsList.loadMoreError && !tabGoodsList.list.length">
                            <bw hintText="暂无供货团长" type="search"></bw>
                        </v>
                    </v>
                </block>
                <t deltaHeight="230"></t>
            </v>
            <v class="ha">
                <v class="z" v-if="isB">
                    <v @tap.native="setDataBooleanChange($event, { path: 'showPreviewDialog' })" class="bh1" data-path="showPreviewDialog">
                        <a src="/static/packageHelpSell/pages/helpSellCircleCenter/wx/b945.png" vClass="eqy" :webp="false"></a>
                        <v>预览</v>
                    </v>
                    <v @tap.native="handlePreStep" class="zx btn">上一步</v>
                    <v @tap.native="handleConfirm" class="zw btn">完成编辑</v>
                </v>
                <block v-else>
                    <v class="eqz" v-if="!isB && !b2c">一天最多提交{{ applyCntMax }}次帮卖申请，今日已申请（{{ alreadyApplyCnt }}/{{ applyCntMax }}）</v>
                    <v class="jr">
                        <v
                            v-if="
                                !isB &&
                                !b2c &&
                                ((!showSelectAll && selectTabKey === AllTabKey) ||
                                    (selectTabKey !== AllTabKey && (tabGoodsList.loading || tabGoodsList.hasMore || tabGoodsList.loadMoreError)))
                            "
                        ></v>
                        <v @tap.native.stop.prevent="parseEventDynamicCode($event, isB || b2c ? '' : 'handleSelectAll')" class="c3w" v-else>
                            <m :disabled="isB || b2c" :select="isSelectAll"></m>
                            <text>全选</text>
                        </v>
                        <v @tap.native.stop.prevent="handleSendInvite" class="c32">一键申请帮卖(已选{{ selectCount }})</v>
                    </v>
                </block>
                <t></t>
            </v>
            <la
                @add="handleAddCategory($event, { path: 'showAddCategory' })"
                @close="setDataBooleanChange($event, { path: 'showAddCategory' })"
                data-path="showAddCategory"
                v-if="showAddCategory"
            ></la>
            <p @close="setDataBooleanChange($event, { path: 'showPreviewDialog' })" data-path="showPreviewDialog" :show="showPreviewDialog" title="效果预览">
                <v class="eqa" slot="body">
                    <v class="m2">全部团长/推荐分组设置后，将在推广主页对团长展示，团长可批量申请成为帮卖。</v>
                    <video class="eq0" objectFit="cover" src="https://video3.pddpic.com/upload/ktt_video/0582a0ed-7fc5-486d-9151-02cb11e10650.mp4.f40.mp4"></video>
                    <hw @confirm="setDataBooleanChange($event, { path: 'showPreviewDialog' })" data-path="showPreviewDialog" okText="我知道了"></hw>
                </v>
            </p>
            <p
                @close="setDataBooleanChange($event, { path: 'inviteSuccessPanelInfo.show' })"
                data-path="inviteSuccessPanelInfo.show"
                :show="inviteSuccessPanelInfo.show"
                title=" "
                titleClass="eq1"
            >
                <v class="eq2" slot="body">
                    <v class="h-">
                        <m></m>
                        <v class="t">帮卖申请成功</v>
                    </v>
                    <v class="m2">已通过帮卖申请的供货团长数：{{ inviteSuccessPanelInfo.accept }}/{{ inviteSuccessPanelInfo.all }}</v>
                    <v class="c24">为你推荐相关的热销团购</v>
                    <v class="eq3">
                        <block v-if="hasAcceptActivityList.length">
                            <n_ @onShowAuthSignProtocol="W" :item="item" :noFollow="noFollow" v-for="(item, index) in hasAcceptActivityList" :key="index"></n_>
                        </block>
                        <bw hintText="申请审核中，请耐心等待" type="order" v-else></bw>
                    </v>
                    <v @tap.native="handleToHelpSellActivity" class="eq4">
                        <v>前往可帮卖的团</v>
                        <v class="d"></v>
                    </v>
                    <t></t>
                </v>
            </p>
            <d @close="C" :cntLimitNum="cntLimit" :supplyCntNum="supplyCnt" v-if="showSupplyLimitModal"></d>
            <e7 :pageSn="pageSn"></e7>
            <a1 @close="hideAuthSignProtocol" @success="X" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var s = require('../../$/a5');
var i = require('../../c');
var l = require('../../$/ac');
var r = require('../../$/ld');
var o = require('../../$/lc');
class n extends a.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/rec_help_sell/hsell_circle',
                    method: 'POST',
                    $s: true,
                    $c: true,
                    $e: true
                },
                t
            ),
            useListId: true,
            key: 'userNo',
            name: 'HelpSellCircleModel'
        });
        this.alreadyApplyCnt = 0;
        this.applyCntMax = 200;
    }
    formatList(t) {
        this.alreadyApplyCnt = t.alreadyApplyCnt || 0;
        this.applyCntMax = t.applyCntMax || 0;
        return t.hsellCircleVolist.map((t) => (0, i.a2)(t));
    }
}
var c = 'default';
var h = [
    {
        value: '全部',
        tabKey: c
    }
];
var d = {
    data: {
        tabGoodsList: {
            tabKey: 'default',
            list: [],
            hasMore: true,
            loading: false,
            loadMoreError: false
        },
        tabBarList: h,
        AllTabKey: c,
        selectTabKey: c,
        selectCount: 0,
        alreadyApplyCnt: 0,
        disableSelect: false,
        canApplyNum: 200,
        isSelectAll: false,
        showSelectAll: false,
        userNoList: [],
        noLimitSelect: false,
        applyCntMax: 0,
        selectMap: {},
        filterTabList: [],
        showHideData: false
    },
    model: void 0,
    mixins: [l.a],
    loadData: (0, a._)(function () {
        var that = this;
        var e = that.getModel();
        that.$showLoading();
        that.setData({
            'tabGoodsList.hasMore': true,
            'tabGoodsList.loading': true,
            'tabGoodsList.loadMoreError': false
        });
        return (0, a.f)(
            e
                .getNextPage()
                .then((a) => {
                    var { abort: s, list: i, isFirstPage: l, hasMore: r } = a;
                    if (!s) {
                        var { tabGoodsList: o } = that;
                        that.setData({
                            'tabGoodsList.hasMore': r,
                            'tabGoodsList.loading': false,
                            'tabGoodsList.list': l ? i : o.list.concat(i),
                            alreadyApplyCnt: e.alreadyApplyCnt,
                            applyCntMax: e.applyCntMax,
                            canApplyNum: e.applyCntMax - e.alreadyApplyCnt
                        });
                    }
                })
                .catch(
                    (0, a._)(function (e) {
                        var s = false;
                        var { errorCode: i, errorMsg: l } = e || {};
                        return (0, a.d)(
                            function () {
                                if (390003 === i) {
                                    that.$hideLoading();
                                    return (0, a.f)(
                                        (0, a.aj)({
                                            title: l
                                        }),
                                        function () {
                                            (0, a.bk)({
                                                url: a.L.index
                                            });
                                            s = true;
                                        }
                                    );
                                }
                            },
                            function (e) {
                                if (s) {
                                    return e;
                                }
                                that.setData({
                                    'tabGoodsList.hasMore': false,
                                    'tabGoodsList.loading': false,
                                    'tabGoodsList.loadMoreError': true
                                });
                            }
                        );
                    })
                ),
            function () {
                that.$hideLoading();
            }
        );
    }),
    queryAllGroupNo() {
        this.$baseRequest({
            url: '/api/ktt_gateway/rec_help_sell/hsell_circle/query_apply',
            method: 'POST',
            $c: true,
            data: {
                ticket: this.$query.ticket_info || '',
                filter_type_list: this.filterTabList.filter((t) => t.isActive).map((t) => t.type)
            }
        }).then((t) => {
            var {
                result: { userNoList: e }
            } = t;
            this.setData({
                userNoList: e,
                showSelectAll: true
            });
        });
    },
    updateTabBarList(t) {
        this.setData({
            tabBarList: h.concat(t)
        });
        if (this.tabBarList.every((t) => (null == t ? void 0 : t.tabKey) !== this.selectTabKey)) {
            this._handleChangeTab(c);
        }
    },
    handleSelectAll() {
        var { isSelectAll: t, selectTabKey: e, AllTabKey: a, userNoList: s, tabGoodsList: i } = this;
        var l = !t;
        this.setData({
            isSelectAll: l
        });
        e === a
            ? l
                ? this._selectAll(l, s)
                : this.reset()
            : this._selectAll(
                  l,
                  i.list.filter((t) => !t.isHelpSell).map((t) => t.userNo)
              );
    },
    getModel() {
        this.model ||
            (this.model = new n({
                data: {
                    sortType: 0,
                    groupId: 0,
                    ticket: this.$query.ticket_info || '',
                    filterTypeList: [],
                    is_edit: this.showHideData
                }
            }));
        return this.model;
    },
    getSelectUserNoList() {
        var { selectMap: t } = this;
        return Object.keys(t).filter((e) => t[e]);
    },
    _selectAll(t, a) {
        var { selectMap: s, canApplyNum: i, canSupplyCnt: l, selectCount: r } = this;
        var o = e({}, s);
        var n = Math.min(i, l);
        var c = Math.max(n - r, 0);
        if (t) {
            var h = a.filter((t) => !o[t]);
            var d = h.slice(0, c);
            if (h.length > c) {
                this.$showToast({
                    title: '当前最多可申请供货团长' + n + '个'
                });
            }
            d.forEach((t) => {
                o[t] = true;
            });
        } else {
            a.forEach((t) => {
                if (o[t]) {
                    delete o[t];
                }
            });
        }
        this.setData({
            selectMap: o,
            selectCount: Object.values(o).filter((t) => !!t).length
        });
    },
    reset() {
        this.setData({
            selectCount: 0,
            selectMap: {}
        });
    },
    resetSelectAndUpdate() {
        this.reset();
        this.getModel().reset();
        this.loadData();
    },
    _handleChangeTab: (0, a._)(function (t) {
        var that = this;
        return (0, a.D)(function () {
            if (that.selectTabKey !== t) {
                that.setData({
                    selectTabKey: t,
                    'tabGoodsList.list': []
                });
                that.getModel()
                    .reset()
                    .updateRequestParams({
                        data: {
                            groupId: t === c ? '' : t
                        }
                    });
                return (0, a.f)(that.loadData(), function () {
                    that.checkSelectAll();
                });
            }
        });
    }),
    checkSelectAll() {
        var t = this._checkSelectAll();
        if (t !== this.isSelectAll) {
            this.setData({
                isSelectAll: t
            });
        }
    },
    _checkSelectAll() {
        var { selectTabKey: t, canApplyNum: e, selectMap: a, tabGoodsList: s, canSupplyCnt: i, selectCount: l } = this;
        var r = Math.min(e, i) - l;
        return t === c ? !(r > 0) : s.list.every((t) => t.isHelpSell || a[t.userNo]);
    },
    handleChangeTab(t) {
        var { tab: e } = (0, a.g)(t);
        this._handleChangeTab(e);
    },
    handleCardSelect(e) {
        var { index: s, helpSell: i } = (0, a.g)(e);
        var { selectMap: l, tabGoodsList: r, selectCount: o, noLimitSelect: n, canApplyNum: c, canSupplyCnt: h } = this;
        var { userNo: d } = r.list[s];
        var u = !l[r.list[s].userNo];
        var p = Math.min(c, h);
        var y = p - o;
        if (i) {
            return this.$showToast({
                title: '已与该团长建立帮卖关系'
            });
        }
        if (!n && u && y <= 0) {
            return this.$showToast({
                title: '当前最多可申请供货团长' + p + '个'
            });
        }
        var g = o + (u ? 1 : -1);
        this.setData(t(t({}, 'selectMap.' + d, u), 'selectCount', g));
    },
    handleShowHide: (0, a.bM)(
        (0, a._)(function (e) {
            var that = this;
            var { index: i } = (0, a.g)(e);
            var { tabGoodsList: l } = that;
            var { userNo: r, hide: o } = l.list[i];
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/user_target_setting/hide_hsell_circle',
                        data: {
                            owner_user_no: r,
                            op: o ? 0 : 1
                        }
                    })
                    .catch(a.e),
                function (e) {
                    if (null == e ? void 0 : e.success) {
                        that.setData(t({}, 'tabGoodsList.list[' + i + '].hide', !o));
                    }
                }
            );
        })
    )
};
var u = {
    1: '易通过审核团长',
    2: '帮卖口碑团长'
};
(0, s.p)({
    mixins: [d, a.gl, a.gf, a.fZ, a.hu],
    pageProperties: i.a3,
    data: {
        stepsList: ['基本介绍设置', '推荐团长设置'],
        showAddCategory: false,
        isEdit: false,
        showPreviewDialog: false,
        isB: false,
        b2c: false,
        pageSn: i.a3.page_sn,
        sortType: '0',
        hasAcceptActivityList: [],
        inviteSuccessPanelInfo: {
            show: false,
            all: 0,
            accept: 0
        }
    },
    onLoad() {
        var { is_edit: t, is_b: e, b2c: a, group_id: s } = this.$query;
        this.setData({
            isEdit: !!t,
            isB: !!e,
            b2c: !!a,
            disableSelect: !!a,
            noLimitSelect: !!e,
            showHideData: !!e
        });
        if (s) {
            this._handleChangeTab(s);
        }
        this.queryTab();
        this.isB || this.b2c || this.queryAllGroupNo();
        this.isB || this.loadRelaCntWithLimit();
        this.aC('facePopup');
    },
    onShow() {
        if (this.$hasShow) {
            this.loadRelaCntWithLimit(false);
        }
    },
    handleHome() {
        (0, a.bk)({
            url: a.L.helpSellCircleIntro,
            params: {
                ticket: this.$query.ticket_info || ''
            }
        });
    },
    queryTab() {
        return this.$baseRequest({
            url: '/api/ktt_gateway/rec_owner_group/query_hsell_circle_group',
            method: 'POST',
            $c: true,
            data: {
                ticket: this.$query.ticket_info || ''
            }
        }).then((t) => {
            var {
                result: { recOwnerGroupInfos: a, filterTypeList: s }
            } = t;
            this.updateTabBarList(
                (a || []).map((t) =>
                    e(
                        e({}, t),
                        {},
                        {
                            value: t.groupName,
                            tabKey: '' + t.groupId
                        }
                    )
                )
            );
            this.setData({
                filterTabList: (s || []).map((t) => ({
                    type: t,
                    tabName: u[t],
                    isActive: false
                }))
            });
        });
    },
    handleAddCategory: (0, a._)(function (t) {
        var that = this;
        var { value: l } = (0, a.g)(t);
        var r = that.getSelectUserNoList();
        return r.length
            ? (that.$showLoading(),
              (0, a.f)(
                  that
                      .$baseRequest(
                          e(
                              e({}, i.a4),
                              {},
                              {
                                  convertRequestToSnake: true,
                                  data: {
                                      isDefault: false,
                                      groupId: '',
                                      userNoList: r,
                                      groupName: l,
                                      groupDesc: '为你精选以下供货团长，帮卖立赚丰厚佣金'
                                  }
                              }
                          )
                      )
                      .then((t) => {
                          var {
                              result: { groupId: e }
                          } = t;
                          var { tabBarList: a } = that;
                          var i = '' + e;
                          a.splice(2, 0, {
                              value: l,
                              tabKey: i
                          });
                          that.setData({
                              showAddCategory: false,
                              tabBarList: a
                          });
                          that._handleChangeTab(i);
                          that.resetSelectAndUpdate();
                      })
                      .catch(a.e),
                  function () {
                      that.$hideLoading();
                  }
              ))
            : that.$showToast({
                  title: '请选择供货团长'
              });
    }),
    handlePreStep() {
        (0, a.dy)();
    },
    handleConfirm() {
        this.$baseRequest({
            url: '/api/ktt_gateway/rec_owner_group/create_hsell_circle',
            method: 'POST'
        }).then(() => {
            (0, r.n)({
                url: a.L.helpSellCircleIntro,
                params: {
                    is_edit: 1,
                    is_create_new: this.isEdit ? '' : '1'
                }
            });
        });
    },
    handleSendInvite: (0, a._)(function () {
        var that = this;
        var s = that.getSelectUserNoList();
        if (!s.length) {
            return that.$showToast({
                title: '请选择供货团长'
            });
        }
        var { supplyCnt: i, cntLimit: l } = that;
        if (!(l && i >= l)) {
            var r = {
                ownerUserNoList: s,
                ticket: that.$query.ticket_info
            };
            that.$showLoading();
            return (0, a.f)(
                Promise.all([
                    that.$baseRequest({
                        url: '/api/ktt_gateway/rec_help_sell/hsell_circle/create_apply',
                        method: 'POST',
                        $c: true,
                        $s: true,
                        data: r
                    }),
                    (0, a.cP)(3000)
                ]).then(
                    (0, a._)(function () {
                        return (0, a.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_gateway/rec_help_sell/hsell_circle/apply_result',
                                    method: 'POST',
                                    $c: true,
                                    $s: true,
                                    data: r
                                })
                                .then((t) => {
                                    var {
                                        result: { userNoList: e }
                                    } = t;
                                    return e;
                                })
                                .catch(a.e),
                            function (i) {
                                i = i || [];
                                return (0, a.d)(
                                    function () {
                                        if (i.length) {
                                            return (0, a.a8)(
                                                that
                                                    .$baseRequest({
                                                        url: '/api/ktt_gateway/activity/feeds/help_sell_circle',
                                                        method: 'POST',
                                                        $c: true,
                                                        $s: true,
                                                        data: {
                                                            ownerUidList: i
                                                        }
                                                    })
                                                    .then((s) => {
                                                        var {
                                                            result: { list: i }
                                                        } = s;
                                                        that.setData({
                                                            hasAcceptActivityList: i.map((t) =>
                                                                e(
                                                                    e({}, (0, a.fX)(t)),
                                                                    {},
                                                                    {
                                                                        goodsMinPriceYuan: a.N.price(t.goodsMinPrice, 100),
                                                                        goodsMaxPriceYuan: a.N.price(t.goodsMaxPrice, 100)
                                                                    }
                                                                )
                                                            ),
                                                            noFollow: false
                                                        });
                                                    })
                                                    .catch(a.e)
                                            );
                                        }
                                    },
                                    function () {
                                        return (0, a.d)(
                                            function () {
                                                if (!that.hasAcceptActivityList.length) {
                                                    return (0, a.a8)(
                                                        new o.a()
                                                            .getNextPage()
                                                            .then((s) => {
                                                                var { abort: i, list: l } = s;
                                                                i ||
                                                                    that.setData({
                                                                        hasAcceptActivityList:
                                                                            null == l
                                                                                ? void 0
                                                                                : l.slice(0, 3).map((t) =>
                                                                                      e(
                                                                                          e({}, t),
                                                                                          {},
                                                                                          {
                                                                                              goodsMinPriceYuan: a.N.price(t.goodsMinPrice, 100),
                                                                                              goodsMaxPriceYuan: a.N.price(t.goodsMaxPrice, 100)
                                                                                          }
                                                                                      )
                                                                                  ),
                                                                        noFollow: true
                                                                    });
                                                            })
                                                            .catch(a.e)
                                                    );
                                                }
                                            },
                                            function () {
                                                that.setData({
                                                    inviteSuccessPanelInfo: {
                                                        all: s.length,
                                                        show: true,
                                                        accept: i.length
                                                    }
                                                });
                                            }
                                        );
                                    }
                                );
                            }
                        );
                    })
                ),
                function () {
                    that.$hideLoading();
                    that.resetSelectAndUpdate();
                    that.loadRelaCntWithLimit(false);
                }
            );
        }
        that.setData({
            showSupplyLimitModal: true
        });
    }),
    handleSelectAddCategory(t) {
        if (!this.getSelectUserNoList().length) {
            return this.$showToast({
                title: '请选择供货团长'
            });
        }
        this.setDataBooleanChange(t);
    },
    handleChangeSort(t) {
        var { sort: e } = (0, a.g)(t);
        if (e !== this.sortType) {
            this.setData({
                sortType: e
            });
            this.getModel()
                .reset()
                .updateRequestParams({
                    data: {
                        sortType: e
                    }
                });
            this.loadData();
        }
    },
    handleManageCategory() {
        var that = this;
        (0, a.O)({
            url: a.L.groupingManager
        });
        this.$addNextShowCallback(
            (0, a._)(function () {
                return (0, a.f)(that.queryTab(), function () {
                    var { selectTabKey: e, tabBarList: a } = that;
                    a.every((t) => (null == t ? void 0 : t.tabKey) !== e) ? a[0] && that._handleChangeTab(a[0].tabKey) : (that.getModel().reset(), that.loadData());
                });
            })
        );
    },
    handleToHelpSellActivity() {
        (0, a.O)({
            url: a.L.helpSellActivity
        });
    },
    handleSearch(t) {
        var { value: e } = (0, a.g)(t);
        this.getModel()
            .updateRequestParams({
                data: {
                    keyWord: e
                }
            })
            .reset();
        this.loadData();
    },
    handleFilterTab(t) {
        var { index: e } = (0, a.g)(t);
        var { filterTabList: s, isB: i, b2c: l } = this;
        s[e].isActive = !s[e].isActive;
        this.setData({
            filterTabList: s,
            'tabGoodsList.list': []
        });
        this.reset();
        this.getModel()
            .updateRequestParams({
                data: {
                    filterTypeList: s.filter((t) => t.isActive).map((t) => t.type)
                }
            })
            .reset();
        i || l || this.queryAllGroupNo();
        this.loadData();
    },
    handleToUserDetail(t) {
        var { user: e } = (0, a.g)(t);
        (0, a.O)({
            url: a.L.helpSellUserDetailToC,
            params: {
                user_no: e
            }
        });
    }
});
</script>
<style>
@charset "UTF-8";
.emm {
    float: left;
    height: 100vh;
    overflow-y: auto;
    width: 188rpx;
}
.abd {
    background-color: #fff;
    margin-left: 188rpx;
    position: relative;
    z-index: 0;
}
.tt {
    min-height: 60vh;
}
.r5 {
    align-items: flex-start;
    display: flex;
    justify-content: center;
    padding: 24rpx 32rpx 0 24rpx;
}
.r5.emn {
    background: #f6f6f6;
}
.r5 .left {
    flex-shrink: 0;
    padding: 20rpx 12rpx 0 0;
}
.r5 .right {
    align-items: flex-start;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex: 1;
    justify-items: center;
    min-width: 0;
    padding-bottom: 24rpx;
}
.r5 .right .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 76rpx;
    overflow: hidden;
    position: relative;
    width: 76rpx;
}
.r5 .right .h.emo::before {
    background: hsla(0, 0%, 100%, 0.4);
    bottom: 0;
    content: '';
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.r5 .right .h.emo::after {
    background: rgba(0, 0, 0, 0.42);
    bottom: 0;
    color: #fff;
    content: '已是帮卖';
    font-size: 32rpx;
    height: 48rpx;
    left: 0;
    line-height: 48rpx;
    position: absolute;
    text-align: center;
    transform: scale(0.5);
    transform-origin: bottom left;
    width: 200%;
}
.r5 .right .emp {
    flex: 1;
    line-height: 1;
    margin-left: 16rpx;
    min-width: 0;
}
.r5 .right .ek9 {
    align-items: center;
    display: flex;
    margin: -5rpx 0 16rpx;
    width: 100%;
}
.r5 .right .ek9 .emq {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-shrink: 0;
    font-size: 22rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.r5 .right .ek9 .emr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a148.png.slim.png');
    margin-left: 4rpx;
}
.r5 .right .ek9 .emr,
.r5 .right .ek9 .emr.ems {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 18rpx;
    width: 28rpx;
}
.r5 .right .ek9 .emr.ems {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2791.png.slim.png');
}
.r5 .right .ek9 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9eed.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 40rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.r5 .right .j2 {
    color: #151516;
    flex-grow: 1;
    font-size: 30rpx;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.r5 .right .th {
    margin: 16rpx 0;
}
.r5 .right .vy {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 8rpx;
}
.r5 .right .emt {
    color: #58595b;
    font-family: ktt-number;
}
.gk {
    position: -webkit-sticky;
    position: sticky;
    z-index: 1;
}
.gk .aea {
    padding: 16rpx 32rpx;
}
.csa {
    background-color: #fff;
    height: 88rpx;
    justify-content: center;
}
.bko,
.csa {
    align-items: center;
    display: flex;
}
.bko {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 28rpx;
    height: 96rpx;
    line-height: 1;
    padding: 0 32rpx;
}
.bko .d7e {
    height: 30rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.bko .equ {
    color: #151516;
    flex-grow: 1;
    font-size: 30rpx;
}
.bko .eqv {
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.a97 {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 18rpx 32rpx;
}
.a97,
.a97 .tab-item {
    align-items: center;
    display: flex;
}
.a97 .tab-item {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    flex: 1;
    font-size: 26rpx;
    height: 60rpx;
    justify-content: center;
    margin-left: 18rpx;
}
.a97 .tab-item:first-child {
    margin-left: 0;
}
.a97 .tab-item.eqw {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.a97 .tab-item.eqw::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/374a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 32rpx;
    margin-right: 12rpx;
    width: 30rpx;
}
.a61 {
    min-height: 100vh;
}
.a61,
.ha {
    background-color: #fff;
}
.ha {
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 203;
}
.ha .z {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.ha .z .bh1 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    text-align: center;
    width: 142rpx;
}
.ha .z .bh1 .eqy {
    height: 40rpx;
    margin-bottom: 12rpx;
    width: 40rpx;
}
.ha .btn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 24rpx;
    width: 256rpx;
}
.ha .btn text {
    font-size: 26rpx;
}
.ha .zw {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.ha .zx {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.ha .eqz {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.ha .jr {
    justify-content: space-between;
    padding: 24rpx;
}
.ha .jr,
.ha .jr .c3w {
    align-items: center;
    display: flex;
}
.ha .jr .c3w text {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.ha .jr .c32 {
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
.eqa {
    background-color: #fff;
}
.eqa .m2 {
    color: #999;
    font-size: 28rpx;
    padding: 24rpx 32rpx;
}
.eqa .eq0 {
    border-radius: 8rpx;
    display: block;
    height: 846rpx;
    margin: 0 auto 24rpx;
    width: 672rpx;
}
.eq1 {
    border: none !important;
    left: 0;
    position: absolute !important;
    right: 0;
    top: 0;
}
.eq2 {
    background-color: #fff;
    line-height: 1;
    padding: 56rpx 24rpx 0;
    position: relative;
}
.eq2 .h- {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 36rpx;
    justify-content: center;
    padding-bottom: 36rpx;
}
.eq2 .h- .t {
    margin-left: 8rpx;
}
.eq2 .m2 {
    color: #999;
    font-size: 28rpx;
    text-align: center;
}
.eq2 .c24 {
    color: #333;
    font-size: 28rpx;
    margin-top: 40rpx;
}
.eq2 .eq3 {
    min-height: 398rpx;
    position: relative;
}
.eq2 .eq4 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    height: 138rpx;
    justify-content: center;
}
@import '@/packageHelpSell/c/m/a.css';
</style>
