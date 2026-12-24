<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'设置' + nickname"></el>
            <block v-if="searchKey || categoryList.length || !utils.isEmptyList(mentionHasMore, mentionInfoList, supplyHasMore, supplyInfoList)">
                <v class="eb7">
                    <v class="t7">
                        <eg
                            @onSearch="handleMentionSearch"
                            exClsSearchClass="dw0"
                            :placeholder="'搜索' + nickname + '名称'"
                            placeholderStyle="color: #9C9C9C"
                            :searchValue="searchKey"
                        ></eg>
                    </v>
                    <v class="ck- ecc">
                        <v class="eb8">
                            <v class="eb9">我的{{ nickname }}</v>
                            <v @tap.native="gotoAddMention" class="eb_" v-if="!$isGroupAdmin">
                                <v class="d5s"></v>
                                <v>添加{{ nickname }}</v>
                            </v>
                        </v>
                        <v class="category-tab">
                            <m1
                                @select="handleCategoryClick($event, { tagId: 'category-tab' })"
                                id="category-tab"
                                :selectCategoryId="selectCategoryId"
                                :tabs="categoryList"
                                v-if="categoryList.length > 0"
                            ></m1>
                        </v>
                        <block v-if="!utils.isEmptyList(mentionHasMore, mentionInfoList, supplyHasMore, supplyInfoList)">
                            <v class="eb-">
                                <s @loadMore="loadMentionData" :hasMore="mentionHasMore" :loading="loading" noMoreText="" :rootMargin="200">
                                    <v
                                        @tap.native="handleToggleMentionCheck($event, { siteNo: item.siteNo })"
                                        class="ecd"
                                        :data-site-no="item.siteNo"
                                        v-if="expendAll || index < 3"
                                        v-for="(item, index) in mentionInfoList"
                                        :key="index"
                                    >
                                        <v :class="selectedMention[item.siteNo] ? 'ecf' : 'ece'"></v>

                                        <v class="a-m">
                                            <v class="ecg">
                                                <v class="ech">{{ item.siteName }}</v>
                                                <v class="eci">{{ item.shippingAddress }}</v>
                                                <v class="ecj" v-if="item.receiveName">联系人：{{ item.receiveName }}{{ item.mobile }}</v>
                                                <v class="alu" v-if="item.siteManagerUserNo && (mentionManagerEnabled || showSiteManagerUserNo)">
                                                    <v>自提点管理员：</v>
                                                    <v class="gh">
                                                        <a :resizeWidth="40" :src="item.siteManagerAvatar" vClass="h" :webp="false"></a>
                                                    </v>
                                                    <v class="alw">{{ item.siteManagerNickname }}</v>
                                                </v>
                                                <v class="eck" v-if="item.imageList && item.imageList.length">
                                                    <a
                                                        @tap.native.stop.prevent="previewMentionCover($event, { urlIndex: index, urlList: item.imageList })"
                                                        :data-url-index="index"
                                                        :data-url-list="item.imageList"
                                                        mode="aspectFill"
                                                        :src="imageItem"
                                                        vClass="ecl"
                                                        v-for="(imageItem, index1) in item.imageList"
                                                        :key="index1"
                                                    ></a>
                                                </v>
                                            </v>
                                            <v
                                                @tap.native.stop.prevent="gotoEditMention($event, { siteNo: item.siteNo })"
                                                class="ecm"
                                                :data-site-no="item.siteNo"
                                                v-if="!$isGroupAdmin"
                                            ></v>
                                        </v>
                                    </v>
                                </s>
                            </v>
                            <v
                                @tap.native="setDataBooleanChange($event, { path: 'expendAll' })"
                                :class="'d2q ' + (expendAll ? 'af7' : '')"
                                data-path="expendAll"
                                v-if="mentionInfoList.length > 3 && (isHelpSellDirectOpen || isCopyHelpsell)"
                            >
                                <block v-if="expendAll">收起</block>
                                <block v-else>展开剩余{{ total - 3 }}个</block>
                            </v>
                            <block v-if="isCopyHelpsell || isHelpSellDirectOpen">
                                <v class="eb8" style="border-top: 2rpx solid #f4f4f4">
                                    <v class="eb9">供货团长自提点</v>
                                </v>
                                <v class="eb-">
                                    <v class="mention-info-list">
                                        <s
                                            @loadMore="loadSupplyData"
                                            :hasMore="supplyHasMore"
                                            :loading="helpSellLoading"
                                            noMoreText=""
                                            :rootMargin="200"
                                            v-if="scene !== 'oneClickBatch'"
                                        >
                                            <v
                                                @tap.native="handleToggleMentionCheck($event, { siteNo: item.siteNo })"
                                                class="ecd"
                                                :data-site-no="item.siteNo"
                                                v-for="(item, index) in supplyInfoList"
                                                :key="index"
                                            >
                                                <v :class="selectedMention[item.siteNo] ? 'ecf' : 'ece'"></v>

                                                <v class="a-m">
                                                    <v class="ecg">
                                                        <v class="ech">{{ item.siteName }}</v>
                                                        <v class="eci">{{ item.shippingAddress }}</v>
                                                        <v class="ecj">联系人：{{ item.receiveName }}{{ item.mobile }}</v>
                                                        <v class="eck" v-if="item.imageList">
                                                            <a
                                                                @tap.native.stop.prevent="previewMentionCover($event, { urlIndex: index, urlList: item.imageList })"
                                                                :data-url-index="index"
                                                                :data-url-list="item.imageList"
                                                                mode="aspectFill"
                                                                :src="imageItem"
                                                                vClass="ecl"
                                                                v-for="(imageItem, index1) in item.imageList"
                                                                :key="index1"
                                                            ></a>
                                                        </v>
                                                    </v>
                                                </v>
                                            </v>
                                        </s>
                                        <v
                                            @tap.native="handleChaneChooseParent($event, { path: 'chooseParent' })"
                                            class="ecd"
                                            data-path="chooseParent"
                                            style="padding-bottom: 12rpx"
                                            v-else
                                        >
                                            <v :class="chooseParent ? 'ecf' : 'ece'"></v>
                                            <v class="a-m">
                                                <v class="ecg">
                                                    <v class="ech">使用本专题供货团长设置的自提点</v>
                                                </v>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </block>
                        </block>
                    </v>
                </v>
                <v class="tt" v-if="utils.isEmptyList(mentionHasMore, mentionInfoList, supplyHasMore, supplyInfoList)">
                    <bw hintText="暂无搜索结果" type="search"></bw>
                </v>
                <block v-if="!utils.isEmptyList(mentionHasMore, mentionInfoList, supplyHasMore, supplyInfoList)">
                    <v class="ecn" v-if="(isCopyHelpsell || isHelpSellDirectOpen) && showHelpSellTip"></v>
                    <t deltaHeight="162"></t>
                    <v class="dt1">
                        <v class="eco" v-if="(isCopyHelpsell || isHelpSellDirectOpen) && showHelpSellTip">
                            选择的自提点是团员去取货的自提点哦，别选错了
                            <v @tap.native="handleHelpSellTipClose" class="bq"></v>
                        </v>
                        <v class="c8j">
                            <v class="ecp">
                                <m0
                                    @onClick="handleToggleSelectAllMention"
                                    :chooseParent="chooseParent"
                                    :mentionInfoList="mentionInfoList"
                                    :selectCategoryId="selectCategoryId"
                                    :selectedMention="selectedMention"
                                    :showSelectAll="!isNearbyGroup"
                                    :supplyInfoList="supplyInfoList"
                                ></m0>
                            </v>
                            <v @tap.native="submitData" :class="'lm ' + (confirmDisabled ? 'b' : '')" v-if="isHelpSellDirectOpen">
                                确定并帮卖
                                <v class="lq" v-if="showTip">
                                    已勾选您上次所选自提点
                                    <v @tap.native.stop.prevent="setDataBooleanChange($event, { path: 'showTip' })" class="fp" data-path="showTip"></v>
                                </v>
                            </v>
                            <v @tap.native="submitData" :class="'lm ' + (confirmDisabled ? 'b' : '')" v-else>确定</v>
                        </v>
                        <t></t>
                    </v>
                </block>
            </block>
            <v class="tt" v-else>
                <bw :hintText="'没有可用' + nickname">
                    <v @tap.native="gotoAddMention" class="a1a">添加{{ nickname }}</v>
                </bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var i = require('../../$/jy');
var s = require('../../c');
var o = require('../../$/jl');
class n extends t.B {
    constructor(t) {
        super({
            requestConfig: e(e({}, s.dO), t),
            pageNumberKey: 'pageNo',
            pageSizeKey: 'pageSize',
            key: 'siteNo',
            name: 'SitePageGetModel'
        });
    }
    formatData(e) {
        return e.result.addressInfoVos || [];
    }
}
class l extends t.B {
    constructor(t) {
        super({
            requestConfig: e(e({}, o.g), t),
            pageNumberKey: 'pageNo',
            pageSizeKey: 'pageSize',
            key: 'siteNo',
            name: 'SitePageGetModelV2'
        });
    }
    formatData(e) {
        var t = e.result.addressInfoVos || [];
        this.total = e.result.total;
        this.hasMore = t.length;
        return t;
    }
}
class r extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/activity/site/ext/biz/list/get',
                    $s: true,
                    $c: true
                },
                t
            ),
            pageSizeKey: 'size',
            listIdKey: 'pull_id',
            useListId: true,
            key: 'siteNo',
            name: 'SiteExtBizModel'
        });
    }
    setListId(e) {
        this.listId = e.nxPullId || '';
    }
    setHasMore(e) {
        this.hasMore = !!e.hasMore;
    }
    formatList(e) {
        return e.list || [];
    }
}
var c = {
    categoryId: '',
    categoryName: '全部'
};
var d = {
    categoryId: 0,
    categoryName: '未分类'
};
(0, a.p)({
    pageProperties: s.dP,
    mixins: [t.gf, t.ho, t.gl],
    isPreviewingMentionCover: false,
    collectionSiteList: [],
    data: {
        MENTION_RATE_TYPE: s.bl,
        DISTRIBUTION: s.aL,
        DEFAULT_CATEGORY: c,
        exceptEmptyHeight: 0,
        nickname: '自提点',
        $gray: {
            residentialDistrict: {
                maxSiteNumber: 5
            }
        },
        showSiteManagerUserNo: false,
        mentionManagerEnabled: true,
        isCopyHelpsell: false,
        showHelpSellTip: true,
        confirmDisabled: true,
        showTip: false,
        chooseParent: false,
        scene: '',
        isHelpSellDirectOpen: false,
        oneClickParams: {},
        selectCategoryId: c.categoryId,
        categoryList: [],
        simpleSelfSiteInfoList: [],
        selectedMention: {},
        total: 0,
        searchKey: '',
        loading: false,
        isNearbyGroup: false,
        mentionHasMore: true,
        expendAll: true,
        mentionInfoList: [],
        helpSellLoading: false,
        supplyHasMore: true,
        supplyInfoList: []
    },
    onLoad: (0, t._)(function () {
        var that = this;
        var { kttHeader: a = {}, $appData: i = {} } = that;
        var { sub_activity_type: s } = that.$query;
        var o = parseInt(s, 10) === t.S.COMMUNITY_PUBLIC;
        that.setData({
            exceptEmptyHeight: a.navBarHeightRpx + i.areaBottom + 482,
            isNearbyGroup: o,
            nickname: o ? '服务小区' : '自提点'
        });
        return (0, t.d)(
            function () {
                if (!o) {
                    return (0, t.a8)(that.loadMentionCategory());
                }
            },
            function () {
                if (that.cancelSetCollectionSiteList) {
                    that.cancelSetCollectionSiteList();
                }
                that.cancelSetCollectionSiteList = t.J.listen(61, that.handleOnSetCollectionSiteList.bind(that));
            }
        );
    }),
    onShow() {
        this.isPreviewingMentionCover ? (this.isPreviewingMentionCover = false) : this.hasShow && (this.reloadData(), !this.isNearbyGroup && this.loadMentionCategory());
    },
    onUnload() {
        if (this.cancelSetCollectionSiteList) {
            this.cancelSetCollectionSiteList();
        }
        t.J.cancelEvent(61);
    },
    handleOnSetCollectionSiteList(e) {
        var {
            collectionSiteList: a = [],
            showSiteManagerUserNo: i = false,
            mentionManagerEnabled: s = true,
            setMentionFromCreate: o = false,
            isCopyHelpsell: n = false,
            simpleSelfSiteInfoList: l = [],
            scene: r = '',
            oneClickParams: c = {}
        } = e;
        this.collectionSiteList = a;
        var d = {};
        a.forEach((e) => {
            var { siteNo: t } = e;
            d[t] = true;
        });
        l.forEach((e) => {
            var { siteNo: t } = e;
            d[t] = d[t] || false;
        });
        this.setData({
            showSiteManagerUserNo: i,
            mentionManagerEnabled: s,
            isCopyHelpsell: n,
            selectedMention: d,
            showTip: a.length > 0,
            simpleSelfSiteInfoList: l,
            scene: r,
            expendAll: !r,
            isHelpSellDirectOpen: !!r,
            oneClickParams: c
        });
        this._handleConfirmBtnChange();
        if (!this.isNearbyGroup) {
            this.loadAllMentionNo();
        }
        this.reloadData();
        if (0 === a.length && o && n) {
            (0, t.h)({
                title: '至少选择一个用户自提点才能发布帮卖',
                icon: 'none',
                duration: 3000
            });
        }
    },
    loadAllMentionNo: (0, t._)(function () {
        var that = this;
        return (0, t.G)(
            (0, t.o)(function () {
                return (0, t.f)(
                    that.$baseRequest(
                        e(
                            e({}, s.dQ),
                            {},
                            {
                                data: {
                                    page_num: 1,
                                    page_size: 500
                                }
                            }
                        )
                    ),
                    function (i) {
                        var o = (0, t.k)(i, 'result.simpleSelfSiteInfoList') || [];
                        return (0, t.d)(
                            function () {
                                if (that.isCopyHelpsell) {
                                    return (0, t.f)(
                                        that.$baseRequest(
                                            e(
                                                e({}, s.dR),
                                                {},
                                                {
                                                    data: {
                                                        activity_no: that.$query.collection_activity_no || ''
                                                    }
                                                }
                                            )
                                        ),
                                        function (e) {
                                            var a = (0, t.k)(e, 'result.siteNoList') || [];
                                            if (a.length > 0) {
                                                o = o.concat(
                                                    a.map((e) => ({
                                                        siteNo: e,
                                                        categoryId: ''
                                                    }))
                                                );
                                            }
                                        }
                                    );
                                }
                            },
                            function () {
                                var { selectedMention: e } = that;
                                o.map((t) => {
                                    e[t.siteNo] = e[t.siteNo] || false;
                                });
                                that.setData({
                                    simpleSelfSiteInfoList: o,
                                    selectedMention: e
                                });
                            }
                        );
                    }
                );
            }, t.q)
        );
    }),
    loadMentionCategory: (0, t._)(function () {
        var that = this;
        return (0, t.f)(that.$baseRequest(i.q).catch(t.e), function (a) {
            var i = (0, t.k)(a, 'result') || {};
            if (i.selfSiteCategoryList) {
                var s = [c].concat(i.selfSiteCategoryList).concat([d]);
                that.setData({
                    categoryList: s
                });
            }
        });
    }),
    loadMentionData() {
        var { isNearbyGroup: e } = this;
        var t = this.getSitePageGetModel();
        this.setData({
            loading: true
        });
        t.getNextPage()
            .then((a) => {
                var { abort: i, list: s, pageSize: o, hasMore: n } = a;
                if (!i) {
                    var l = 1 === o ? s : this.mentionInfoList.concat(s);
                    this.setData({
                        mentionInfoList: l,
                        mentionHasMore: n,
                        loading: false,
                        total: t.total || 0
                    });
                    !e || l.length || n || this.hasEmptyForward || ((this.hasEmptyForward = true), this.gotoAddMention());
                }
            })
            .catch(() => {
                this.setData({
                    loading: false
                });
            });
    },
    loadSupplyData() {
        var { isCopyHelpsell: e } = this;
        e
            ? (this.setData({
                  helpSellLoading: true
              }),
              this.getHelpSellSitePageGetModel()
                  .getNextPage()
                  .then((e) => {
                      var { abort: t, list: a, pageSize: i, originList: s } = e;
                      if (!t) {
                          var o = 1 === i ? a : this.supplyInfoList.concat(a);
                          this.setData({
                              supplyInfoList: o,
                              supplyHasMore: !!s.length,
                              helpSellLoading: false
                          });
                      }
                  })
                  .catch(() => {
                      this.setData({
                          helpSellLoading: false
                      });
                  }))
            : this.setData({
                  supplyInfoList: [],
                  supplyHasMore: false
              });
    },
    reloadData() {
        var { searchKey: e, selectCategoryId: t, isCopyHelpsell: a } = this;
        var i = {
            mentionHasMore: true,
            mentionInfoList: [],
            supplyHasMore: false
        };
        this.getSitePageGetModel().reset();
        this.getSitePageGetModel().updateRequestParams({
            data: {
                keyword: e,
                categoryId: t
            }
        });
        this.loadMentionData();
        if (t === c.categoryId && a) {
            Object.assign(i, {
                supplyHasMore: true,
                supplyInfoList: []
            });
            this.getHelpSellSitePageGetModel().reset();
            this.getHelpSellSitePageGetModel().updateRequestParams({
                data: {
                    keyword: e,
                    categoryId: t
                }
            });
            this.loadSupplyData();
        }
        this.setData(i);
    },
    handleMentionSearch(e) {
        var { value: a } = (0, t.g)(e);
        var i = (a || '').trim();
        if (i !== this.searchKey) {
            this.setData({
                searchKey: i
            });
            this.reloadData();
        }
    },
    handleCategoryClick(e) {
        var { category: a } = (0, t.g)(e);
        var { selectCategoryId: i, loading: s } = this;
        s ||
            (a &&
                a.categoryId !== i &&
                (this.setData({
                    selectCategoryId: a.categoryId
                }),
                this.reloadData()));
    },
    handleToggleMentionCheck(a) {
        var { siteNo: i } = (0, t.g)(a);
        var { selectedMention: s, isNearbyGroup: o, $gray: n } = this;
        var l = e({}, s);
        l[i] = !l[i];
        var r = Object.keys(l).filter((e) => l[e]).length;
        (o && r > n.residentialDistrict.maxSiteNumber) ||
            (this.setData({
                selectedMention: l
            }),
            this._handleConfirmBtnChange());
    },
    _handleConfirmBtnChange() {
        var { selectedMention: e, chooseParent: t } = this;
        var a = Object.keys(e).filter((t) => e[t]).length;
        this.setData({
            confirmDisabled: a <= 0 && !t
        });
    },
    handleToggleSelectAllMention(e) {
        var { isAll: a } = (0, t.g)(e);
        var { selectCategoryId: i, simpleSelfSiteInfoList: s, isCopyHelpsell: o, isHelpSellDirectOpen: n, scene: l } = this;
        var r = {};
        if (a) {
            s.forEach((e) => {
                (i !== c.categoryId && i !== e.categoryId) || (r[e.siteNo] = a);
            });
        }
        this.setData({
            selectedMention: r,
            chooseParent: !((!o && !n) || 'oneClickBatch' !== l) && a
        });
        this._handleConfirmBtnChange();
    },
    previewMentionCover(e) {
        this.isPreviewingMentionCover = true;
        var { urlIndex: a = 0, urlList: i = [] } = (0, t.g)(e);
        uni.previewImage({
            current: i[a],
            urls: i
        });
    },
    handleHelpSellTipClose() {
        this.setData({
            showHelpSellTip: false
        });
    },
    handleChaneChooseParent(e) {
        this.setDataBooleanChange(e);
        this._handleConfirmBtnChange();
    },
    submitData() {
        var { selectedMention: a, isCopyHelpsell: i, confirmDisabled: s, scene: o, oneClickParams: n, chooseParent: l } = this;
        if (s) {
            (0, t.h)({
                title: '至少选择一个用户自提点才能发布' + (i ? '帮卖' : '团购'),
                icon: 'none'
            });
        } else {
            var r = Object.keys(a).filter((e) => a[e]);
            r.length || ('oneClickBatch' === o && l)
                ? 'oneClick' === o
                    ? this.ab(
                          e(
                              e({}, n),
                              {},
                              {
                                  requestParams: e(
                                      e({}, n.requestParams),
                                      {},
                                      {
                                          collection_site_nos: r
                                      }
                                  ),
                                  isReload: true
                              }
                          )
                      ).catch(t.e)
                    : 'oneClickBatch' === o
                    ? this.batchCreateHelpSell(
                          e(
                              e({}, n),
                              {},
                              {
                                  addAllParentSite: l,
                                  siteNoList: r,
                                  needNvBack: true
                              }
                          )
                      )
                    : (this.$eventChannel.emit(60, {
                          collectionSiteList: r.map((e) => {
                              if (!i) {
                                  return {
                                      siteNo: e
                                  };
                              }
                              var t = {
                                  siteNo: e
                              };
                              var a = this.collectionSiteList.findIndex((t) => t.siteNo === e);
                              if (a > -1) {
                                  t = this.collectionSiteList[a];
                              }
                              return t;
                          })
                      }),
                      (0, t.dy)())
                : (0, t.h)({
                      title: '请选择自提地址',
                      icon: 'none'
                  });
        }
    },
    gotoAddMention() {
        var { isNearbyGroup: e } = this;
        (0, t.O)({
            url: e ? t.L.communityList : t.L.addMentionAddress,
            params: {
                sub_activity_type: this.$query.sub_activity_type
            }
        });
    },
    gotoEditMention(a) {
        var { siteNo: i } = a.currentTarget.dataset;
        this.$eventChannel.once(15, (t) => {
            var { siteNo: a } = t;
            var { selectedMention: s } = this;
            if (i === a && s[i]) {
                var o = e({}, s);
                o[i] = !o[i];
                this.setData({
                    selectedMention: o
                });
            }
        });
        (0, t.O)({
            url: t.L.addMentionAddress,
            params: {
                collection_site_no: i,
                sub_activity_type: this.$query.sub_activity_type
            }
        });
    },
    getSitePageGetModel() {
        this.sitePageGetModel ||
            (this.sitePageGetModel = this.isNearbyGroup
                ? new r()
                : new l({
                      data: {
                          needTotal: true
                      }
                  }));
        return this.sitePageGetModel;
    },
    getHelpSellSitePageGetModel() {
        this.helpSellSitePageGetModel ||
            (this.helpSellSitePageGetModel = new n({
                data: {
                    collectionActivityNo: this.$query.collection_activity_no || ''
                }
            }));
        return this.helpSellSitePageGetModel;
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
button,
button::after {
    border: none;
    border-radius: 0;
}
.t7 {
    background-color: #fff;
}
.t7 .dw0 {
    padding: 16rpx 32rpx;
}
.eb7 .ck- {
    background-color: #fff;
    margin-top: 24rpx;
}
.eb7 .ck- .eb8 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 104rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.eb7 .ck- .eb8:last-child {
    padding-bottom: 40rpx;
}
.eb7 .ck- .eb8 .eb9 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.eb7 .ck- .eb8 .eb_ {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    padding: 0 10rpx;
}
.eb7 .ck- .eb8 .eb_ .d5s {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fb44.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    width: 30rpx;
}
.eb7 .ecc .ecd {
    align-items: flex-start;
    display: flex;
    justify-content: space-between;
    padding: 0 0 32rpx 32rpx;
}
.eb7 .ecc .ecd .ece,
.eb7 .ecc .ecd .ecf {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin: 32rpx 16rpx 0 0;
    width: 32rpx;
}
.eb7 .ecc .ecd .ece {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9477.png.slim.png');
}
.eb7 .ecc .ecd .ecf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
}
.eb7 .ecc .ecd .a-m {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
    padding: 32rpx 32rpx 0 0;
}
.eb7 .ecc .ecd .a-m .ecg {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.eb7 .ecc .ecd .a-m .ecg .ech {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.eb7 .ecc .ecd .a-m .ecg .ech,
.eb7 .ecc .ecd .a-m .ecg .eci {
    margin-bottom: 24rpx;
    max-width: 470rpx;
    overflow: hidden;
    text-overflow: ellipsis;
}
.eb7 .ecc .ecd .a-m .ecg .eci {
    white-space: nowrap;
}
.eb7 .ecc .ecd .a-m .ecg .ecj {
    max-width: 470rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eb7 .ecc .ecd .a-m .alu {
    align-items: center;
    color: #58595b;
    display: flex;
    margin-top: 18rpx;
}
.eb7 .ecc .ecd .a-m .alu .gh {
    height: 40rpx;
    margin-right: 8rpx;
    width: 40rpx;
}
.eb7 .ecc .ecd .a-m .alu .h {
    border-radius: 50%;
    height: 100%;
    width: 100%;
}
.eb7 .ecc .ecd .a-m .alu .alw {
    color: #151516;
    font-size: 28rpx;
    max-width: 160rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.eb7 .ecc .ecd .a-m .eck {
    margin-top: 18rpx;
}
.eb7 .ecc .ecd .a-m .eck .ecl {
    border-radius: 4rpx;
    display: inline-block;
    height: 118rpx;
    margin-right: 16rpx;
    width: 118rpx;
}
.eb7 .ecc .ecd .ecm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2b1e.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-top: -10rpx;
    width: 48rpx;
}
.eb7 .ecc .ecd:first-child .a-m {
    border-top: 0;
}
.eb7 .ecc .d2q {
    align-items: center;
    color: rgba(88, 89, 91, 0.8);
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 28rpx;
    margin: 8rpx auto 38rpx;
}
.eb7 .ecc .d2q::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cb75.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 20rpx;
    width: 32rpx;
}
.eb7 .ecc .d2q.af7::after {
    transform: rotate(180deg);
}
.ecn {
    height: 76rpx;
}
.dt1,
.ecn {
    width: 100%;
}
.dt1 {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    z-index: 2;
}
.dt1 .eco {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 76rpx;
    line-height: 76rpx;
    padding-left: 24rpx;
    position: relative;
}
.dt1 .eco .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 30rpx;
    height: 76rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 76rpx;
}
.dt1 .c8j {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.dt1 .c8j .ecp {
    flex-grow: 1;
    height: 90rpx;
    margin-right: 24rpx;
}
.dt1 .c8j .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    position: relative;
    text-align: center;
    width: 234rpx;
}
.dt1 .c8j .lm.b {
    background-color: rgba(7, 193, 96, 0.5);
}
.dt1 .c8j .lm .lq {
    align-items: center;
    background: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    padding: 0 8rpx;
    position: absolute;
    right: 0;
    top: -14rpx;
    transform: translateY(-100%);
    white-space: nowrap;
}
.dt1 .c8j .lm .lq::before {
    border-color: rgba(0, 0, 0, 0.8) transparent transparent;
    border-style: solid;
    border-width: 8rpx 12rpx 0;
    bottom: -8rpx;
    content: '';
    height: 0;
    left: 184rpx;
    position: absolute;
    width: 0;
}
.dt1 .c8j .lm .fp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/edbd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 17rpx 17rpx;
    height: 28rpx;
    margin-left: 4rpx;
    width: 28rpx;
}
.tt {
    background-color: #fff;
}
.tt .a1a {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 32rpx;
    height: 80rpx;
    line-height: 80rpx;
    margin-top: 48rpx;
    text-align: center;
    width: 256rpx;
}
</style>
