<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="mention-item" v-if="false">
            <v @tap.native="Vm($event, { disabled, siteInfo: item })" :data-disabled="disabled" :data-site-info="item">
                <v class="h22">
                    <v class="lj">自提点:</v>
                    <v class="dd">{{ item.siteName }}</v>
                </v>
                <v class="h22">
                    <v class="lj">详细地址:</v>
                    <v class="dd">{{ item.provinceName + item.cityName + item.districtName + item.shippingAddress }}</v>
                </v>
                <v class="h22" v-if="item.receiveName">
                    <v class="lj">提货联系人:</v>
                    <v class="dd">{{ item.receiveName }}</v>
                </v>
                <v class="h22" v-if="item.mobile">
                    <v class="lj">提货电话:</v>
                    <v class="dd">{{ item.mobile }}</v>
                </v>
                <v class="h22">
                    <v class="lj">分类:</v>
                    <v class="dd">{{ item.categoryName || '未分类' }}</v>
                </v>
                <v class="h22" v-if="item.imageList.length > 0">
                    <v class="lj">图片：</v>
                    <v class="dd">
                        <a
                            @tap.native.stop.prevent="previewMentionCover($event, { urlIndex: index, urlList: item.imageList })"
                            :data-url-index="index"
                            :data-url-list="item.imageList"
                            mode="aspectFill"
                            :src="imageItem"
                            vClass="h23"
                            v-for="(imageItem, index) in item.imageList"
                            :key="index"
                        ></a>
                    </v>
                </v>
            </v>
            <v class="ha">
                <v>
                    <v @tap.native="Vn($event, { index })" class="captian-info-container" :data-index="index" v-if="mentionManagerEnabled && !disabled && item.siteManagerUserNo">
                        <v class="alu">
                            <v class="h24">自提点管理员：</v>
                            <v class="gh">
                                <a :resizeWidth="40" :src="item.siteManagerAvatar" vClass="h"></a>
                            </v>
                            <v class="alw">{{ item.siteManagerNickname }}</v>
                            <a lazyLoad :src="imgUtil.getCDNImgURL('wx/06c4')" vClass="ev"></a>
                        </v>
                    </v>
                </v>
                <v class="pg">
                    <v @tap.native="Vn($event, { index })" :data-index="index" v-if="mentionManagerEnabled && !disabled && !item.siteManagerUserNo">
                        <v class="a1a">
                            <v class="ba4">设置自提点管理员</v>
                        </v>
                    </v>
                    <v @tap.native="Vl($event, { item })" class="enable-address btn" :data-item="item" v-if="disabled">恢复</v>
                    <block v-else>
                        <v @tap.native="Vk($event, { item })" class="disable-address btn" :data-item="item">作废</v>
                        <v @tap.native="Vh($event, { siteNo: item.siteNo })" class="edit-address btn" :data-site-no="item.siteNo">修改</v>
                    </block>
                </v>
            </v>
        </block>
        <v class="h2x">
            <eg @onSearch="handleSearch" exClsSearchClass="aea" placeholder="搜索自提点名称" placeholderStyle="color: #9C9C9C"></eg>
            <v class="category-tab">
                <m1 @forward="Vg" @select="handleCategoryClick" :selectCategoryId="selectCategoryId" :tabs="categoryList" v-if="categoryList.length > 0"></m1>
            </v>
            <v class="h2z" v-if="addressList.length || loading">
                <s @loadMore="loadMentionAddress" :hasMore="hasMore" :loading="loading" noMoreText="" :rootMargin="200">
                    <v>
                        <v class="h20" v-for="(item, index) in addressList" :key="index">
                            <!-- parse <template is="mention-item" :data="(...{item:item,index:index,mentionManagerEnabled:mentionManagerEnabled,disabled:false)+'}'"></template> -->
                            <block name="mention-item">
                                <v @tap.native="Vm($event, { disabled, siteInfo: item })" :data-disabled="disabled" :data-site-info="item">
                                    <v class="h22">
                                        <v class="lj">自提点:</v>
                                        <v class="dd">{{ item.siteName }}</v>
                                    </v>
                                    <v class="h22">
                                        <v class="lj">详细地址:</v>
                                        <v class="dd">{{ item.provinceName + item.cityName + item.districtName + item.shippingAddress }}</v>
                                    </v>
                                    <v class="h22" v-if="item.receiveName">
                                        <v class="lj">提货联系人:</v>
                                        <v class="dd">{{ item.receiveName }}</v>
                                    </v>
                                    <v class="h22" v-if="item.mobile">
                                        <v class="lj">提货电话:</v>
                                        <v class="dd">{{ item.mobile }}</v>
                                    </v>
                                    <v class="h22">
                                        <v class="lj">分类:</v>
                                        <v class="dd">{{ item.categoryName || '未分类' }}</v>
                                    </v>
                                    <v class="h22" v-if="item.imageList.length > 0">
                                        <v class="lj">图片：</v>
                                        <v class="dd">
                                            <a
                                                @tap.native.stop.prevent="previewMentionCover($event, { urlIndex: index, urlList: item.imageList })"
                                                :data-url-index="index"
                                                :data-url-list="item.imageList"
                                                mode="aspectFill"
                                                :src="imageItem"
                                                vClass="h23"
                                                v-for="(imageItem, index) in item.imageList"
                                                :key="index"
                                            ></a>
                                        </v>
                                    </v>
                                </v>
                                <v class="ha">
                                    <v>
                                        <v
                                            @tap.native="Vn($event, { index })"
                                            class="captian-info-container"
                                            :data-index="index"
                                            v-if="mentionManagerEnabled && !disabled && item.siteManagerUserNo"
                                        >
                                            <v class="alu">
                                                <v class="h24">自提点管理员：</v>
                                                <v class="gh">
                                                    <a :resizeWidth="40" :src="item.siteManagerAvatar" vClass="h"></a>
                                                </v>
                                                <v class="alw">{{ item.siteManagerNickname }}</v>
                                                <a lazyLoad :src="imgUtil.getCDNImgURL('wx/06c4')" vClass="ev"></a>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="pg">
                                        <v @tap.native="Vn($event, { index })" :data-index="index" v-if="mentionManagerEnabled && !disabled && !item.siteManagerUserNo">
                                            <v class="a1a">
                                                <v class="ba4">设置自提点管理员</v>
                                            </v>
                                        </v>
                                        <v @tap.native="Vl($event, { item })" class="enable-address btn" :data-item="item" v-if="disabled">恢复</v>
                                        <block v-else>
                                            <v @tap.native="Vk($event, { item })" class="disable-address btn" :data-item="item">作废</v>
                                            <v @tap.native="Vh($event, { siteNo: item.siteNo })" class="edit-address btn" :data-site-no="item.siteNo">修改</v>
                                        </block>
                                    </v>
                                </v>
                            </block>
                        </v>
                    </v>
                </s>
            </v>
            <v class="bcn" v-if="addressList.length && disabledAddressList.length"></v>
            <v class="h21" v-if="disabledAddressList.length > 0">
                <v @tap.native="Vp" class="h28" v-if="!showDisabledAddress">
                    点击查看已作废自提点
                    <a vClass="hy d"></a>
                </v>
                <block v-else>
                    <s @loadMore="Vr" :hasMore="hasMoreDisabledAddress" :loading="loadingDisabled" noMoreText="" :rootMargin="200">
                        <v>
                            <v class="h20 b" v-for="(item, index) in disabledAddressList" :key="index">
                                <!-- parse <template is="mention-item" :data="(...{item:item,index:index,disabled:true)+'}'"></template> -->
                                <block name="mention-item" v-if="false">
                                    <v @tap.native="Vm($event, { disabled, siteInfo: item })" :data-disabled="disabled" :data-site-info="item">
                                        <v class="h22">
                                            <v class="lj">自提点:</v>
                                            <v class="dd">{{ item.siteName }}</v>
                                        </v>
                                        <v class="h22">
                                            <v class="lj">详细地址:</v>
                                            <v class="dd">{{ item.provinceName + item.cityName + item.districtName + item.shippingAddress }}</v>
                                        </v>
                                        <v class="h22" v-if="item.receiveName">
                                            <v class="lj">提货联系人:</v>
                                            <v class="dd">{{ item.receiveName }}</v>
                                        </v>
                                        <v class="h22" v-if="item.mobile">
                                            <v class="lj">提货电话:</v>
                                            <v class="dd">{{ item.mobile }}</v>
                                        </v>
                                        <v class="h22">
                                            <v class="lj">分类:</v>
                                            <v class="dd">{{ item.categoryName || '未分类' }}</v>
                                        </v>
                                        <v class="h22" v-if="item.imageList.length > 0">
                                            <v class="lj">图片：</v>
                                            <v class="dd">
                                                <a
                                                    @tap.native.stop.prevent="previewMentionCover($event, { urlIndex: index, urlList: item.imageList })"
                                                    :data-url-index="index"
                                                    :data-url-list="item.imageList"
                                                    mode="aspectFill"
                                                    :src="imageItem"
                                                    vClass="h23"
                                                    v-for="(imageItem, index) in item.imageList"
                                                    :key="index"
                                                ></a>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="ha">
                                        <v>
                                            <v
                                                @tap.native="Vn($event, { index })"
                                                class="captian-info-container"
                                                :data-index="index"
                                                v-if="mentionManagerEnabled && !disabled && item.siteManagerUserNo"
                                            >
                                                <v class="alu">
                                                    <v class="h24">自提点管理员：</v>
                                                    <v class="gh">
                                                        <a :resizeWidth="40" :src="item.siteManagerAvatar" vClass="h"></a>
                                                    </v>
                                                    <v class="alw">{{ item.siteManagerNickname }}</v>
                                                    <a lazyLoad :src="imgUtil.getCDNImgURL('wx/06c4')" vClass="ev"></a>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="pg">
                                            <v @tap.native="Vn($event, { index })" :data-index="index" v-if="mentionManagerEnabled && !disabled && !item.siteManagerUserNo">
                                                <v class="a1a">
                                                    <v class="ba4">设置自提点管理员</v>
                                                </v>
                                            </v>
                                            <v @tap.native="Vl($event, { item })" class="enable-address btn" :data-item="item" v-if="disabled">恢复</v>
                                            <block v-else>
                                                <v @tap.native="Vk($event, { item })" class="disable-address btn" :data-item="item">作废</v>
                                                <v @tap.native="Vh($event, { siteNo: item.siteNo })" class="edit-address btn" :data-site-no="item.siteNo">修改</v>
                                            </block>
                                        </v>
                                    </v>
                                </block>
                            </v>
                        </v>
                    </s>
                    <v @tap.native="Vq" class="h28">
                        收起已作废自提点
                        <a vClass="x0 d"></a>
                    </v>
                </block>
            </v>
            <v class="tt" v-if="!addressList.length && !disabledAddressList.length && !loading">
                <bw exClsExternalClass="ex0" hintText="暂无数据" type="default"></bw>
            </v>
            <t :deltaHeight="138 + 24"></t>
            <v class="fe">
                <v @tap.native="addMentionAddress" class="h26">
                    <a :src="imgUtil.getCDNImgURL('wx/b58e')" vClass="h27"></a>
                    <text>新增自提点</text>
                </v>
                <t></t>
            </v>
        </v>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import __wtu_imp_s from '../../../../e/b4/h/b';
import bw from '../../../../e/b4/f/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import eg from '../../../../e/b4/k/b';
import an from '../../../../e/ep/b';
import m1 from '../a/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/a');
var t = require('../../../../@babel/runtime/w');
var s = require('../../../../c');
var a = require('../../../c');
var i = require('../../../$/jy');
var r = require('../../../$/jl');
class d extends s.B {
    constructor(e) {
        super({
            requestConfig: t(t({}, r.g), e),
            pageNumberKey: 'pageNo',
            pageSizeKey: 'pageSize',
            key: 'siteNo',
            name: 'SitePageGetModelV2'
        });
    }
    formatData(e) {
        var t;
        return (null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.addressInfoVos) || [];
    }
}
var o = {
    categoryId: '',
    categoryName: '全部'
};
var n = {
    categoryId: 0,
    categoryName: '未分类'
};
(0, s.p)({
    d: {
        addressList: [],
        hasMore: true,
        loading: true,
        mentionManagerEnabled: true,
        searchKey: '',
        showDisabledAddress: false,
        disabledAddressList: [],
        hasMoreDisabledAddress: true,
        loadingDisabled: false,
        categoryList: [o],
        selectCategoryId: ''
    },
    loadTime: 1,
    forwardAddMention: false,
    isFetching: false,
    cancelSetmentionManager: null,
    sitePageGetModel: null,
    disabledSitePageGetModel: null,
    lifetimes: {
        attached() {
            s.J.listen('addMentionSuccess', () => {
                uni.pageScrollTo({
                    scrollTop: 0,
                    duration: 800
                });
            });
            this.cancelSetmentionManager = s.J.listen(21, (t) => {
                var { siteNo: a, userNo: i, avatar: r, nickname: d } = t;
                var { addressList: o } = this;
                var n = o.map((e) => e.siteNo).indexOf(a);
                s.J.cancelEvent(21);
                if (-1 !== n) {
                    this.s(e(e(e({}, 'addressList[' + n + '].nickname', d), 'addressList[' + n + '].userNo', i), 'addressList[' + n + '].avatar', r));
                }
            });
            this.loadMentionCategory();
            this.loadMentionAddress();
            this.Vr();
        },
        detached() {
            s.J.cancel('addMentionSuccess');
            if (this.cancelSetmentionManager) {
                this.cancelSetmentionManager();
            }
        }
    },
    pageLifetimes: {
        show() {
            var e;
            var t;
            if (null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$hasShow) {
                null === (t = this.getSitePageGetModel()) || void 0 === t || t.reset();
                this.loadMentionCategory();
                this.loadMentionAddress();
            }
        }
    },
    m: {
        getSitePageGetModel() {
            this.sitePageGetModel ||
                (this.sitePageGetModel = new d({
                    data: {
                        keyword: this.searchKey,
                        deprecatedSiteStatus: 0
                    }
                }));
            return this.sitePageGetModel;
        },
        Vf() {
            this.disabledSitePageGetModel ||
                (this.disabledSitePageGetModel = new d({
                    data: {
                        keyword: this.searchKey,
                        deprecatedSiteStatus: 2
                    }
                }));
            return this.disabledSitePageGetModel;
        },
        handleCategoryClick(e) {
            var { category: t } = (0, s.g)(e);
            var { selectCategoryId: a, loading: i } = this;
            i ||
                (t &&
                    t.categoryId !== a &&
                    this.s(
                        {
                            selectCategoryId: t.categoryId + '',
                            addressList: []
                        },
                        () => {
                            this.changeCategory(t.categoryId);
                        }
                    ));
        },
        changeCategory(e) {
            this.getSitePageGetModel().reset();
            this.getSitePageGetModel().updateRequestParams({
                data: {
                    categoryId: e
                }
            });
            this.loadMentionAddress();
            this.Vf().reset();
            this.Vf().updateRequestParams({
                data: {
                    categoryId: e
                }
            });
            this.Vr();
        },
        Vg() {
            (0, s.O)({
                url: s.L.mentionCategoryLibrary
            });
        },
        loadMentionCategory: (0, s._)(function () {
            var that = this;
            return (0, s.f)(that.$baseRequest(t({}, i.q)).catch(s.e), function (t) {
                var { result: s = {} } = t || {};
                if (s.selfSiteCategoryList) {
                    that.s({
                        categoryList: [o, ...s.selfSiteCategoryList, n]
                    });
                }
            });
        }),
        loadMentionAddress() {
            var e = this.getSitePageGetModel();
            var { addressList: t } = this;
            this.s({
                loading: true
            });
            e.getNextPage({})
                .then((e) => {
                    var { abort: s, list: a, originList: i, pageNumber: r } = e;
                    s ||
                        this.s({
                            addressList: 1 === r ? a : t.concat(a),
                            hasMore: !!(null == i ? void 0 : i.length),
                            loading: false
                        });
                })
                .catch(() => {
                    this.s({
                        loading: false
                    });
                });
        },
        addMentionAddress() {
            var { selectCategoryId: e } = this;
            (0, s.O)({
                url: s.L.addMentionAddress,
                params: {
                    cur_category: e
                }
            });
        },
        Vh(e) {
            var { siteNo: t } = e.currentTarget.dataset;
            (0, s.O)({
                url: s.L.addMentionAddress,
                params: {
                    collection_site_no: t
                }
            });
        },
        deleteAddress(e) {
            var that = this;
            var { siteNo: r } = e;
            (0, s.i)();
            return (0, s.b)(
                t(
                    t({}, a.bg),
                    {},
                    {
                        noErrorToast: true,
                        data: {
                            collectionSiteNos: [r]
                        }
                    }
                )
            )
                .then((t) => {
                    (0, s.j)();
                    if (null == t ? void 0 : t.success) {
                        this.Vj(e);
                    }
                })
                .catch(
                    (0, s._)(function (t) {
                        (0, s.j)();
                        t = (0, s.gA)(t);
                        return (0, s.D)(function () {
                            if (500012 === t.errorCode) {
                                var { activityTitle: a = '' } = t.result || {};
                                return (0, s.f)(
                                    (0, s.eQ)({
                                        title: '您有团只存在这一个自提点',
                                        content: '作废后该自提点管理员无法看到团“' + (0, s.eK)(a, 36) + '”订单',
                                        showCancel: true,
                                        cancelText: '取消',
                                        confirmText: '继续'
                                    }),
                                    function (t) {
                                        if (t && t.confirm) {
                                            that.Vi(e);
                                        }
                                    }
                                );
                            }
                            (0, s.h)({
                                title: t.errorMsg || '系统错误'
                            });
                        });
                    })
                );
        },
        Vi: (0, s._)(function (e) {
            var that = this;
            var { siteNo: r } = e;
            return (0, s.f)(
                (0, s.b)(
                    t(
                        t({}, a.bg),
                        {},
                        {
                            data: {
                                collectionSiteNos: [r],
                                forceDelete: true
                            }
                        }
                    )
                ).catch(s.e),
                function (t) {
                    if (t && t.success) {
                        that.Vj(e);
                    }
                }
            );
        }),
        Vj(e) {
            var { siteNo: t } = e;
            var { addressList: a, disabledAddressList: i } = this;
            var r = a.filter((e) => e.siteNo !== t);
            var d = [e].concat(i);
            var o = this.getSitePageGetModel();
            var { pageNumber: n } = o;
            this.getSitePageGetModel().updateRequestParams({
                data: {
                    pageNumber: Math.max(n - 1, 1)
                }
            });
            this.s({
                addressList: r,
                disabledAddressList: d
            });
            (0, s.h)({
                title: '作废成功',
                icon: 'none'
            });
        },
        Vk: (0, s._)(function (e) {
            var that = this;
            var { item: a = {} } = (0, s.g)(e);
            return (0, s.f)(
                that.$showModal({
                    title: '确定作废“' + (0, s.eR)(a.siteName, 6) + '”吗？',
                    content: '作废后将无法继续在该自提点下单，若存在自提点管理员将会被同步移除'
                }),
                function (e) {
                    if (e && e.confirm) {
                        that.deleteAddress(a);
                    }
                }
            );
        }),
        Vl: (0, s._)(function (e) {
            var that = this;
            var { item: r } = (0, s.g)(e);
            return (0, s.f)(
                (0, s.b)(
                    t(
                        t({}, a.bh),
                        {},
                        {
                            data: {
                                site_no: r.siteNo
                            }
                        }
                    )
                ),
                function (e) {
                    if (e) {
                        var { addressList: t, disabledAddressList: a } = that;
                        var d = [r].concat(t);
                        var o = a.filter((e) => e.siteNo !== r.siteNo);
                        that.s(
                            {
                                addressList: d,
                                disabledAddressList: o
                            },
                            () => {
                                (0, s.h)({
                                    title: '自提点已恢复',
                                    icon: 'none'
                                });
                            }
                        );
                    }
                }
            );
        }),
        Vm(e) {
            var { siteInfo: t, disabled: a = false } = (0, s.g)(e);
            if (!a) {
                var { siteManagerUserNo: i = '', siteNo: r = '' } = t;
                if (i) {
                    (0, s.O)({
                        url: s.L.mentionAddressCaptainInfo,
                        params: {
                            user_no: i,
                            site_no: r
                        }
                    });
                }
            }
        },
        Vn(e) {
            var { index: a } = (0, s.g)(e);
            var { addressList: i } = this;
            var r = i[a];
            var { siteManagerUserNo: d, siteNo: o, siteName: n } = r;
            d
                ? (0, s.O)({
                      url: s.L.mentionAddressCaptainInfo,
                      params: {
                          user_no: d,
                          site_no: o
                      }
                  })
                : (s.J.trigger(
                      20,
                      t(
                          {
                              type: 'add',
                              address: n
                          },
                          r
                      )
                  ),
                  (0, s.O)({
                      url: s.L.mentionManager
                  }));
        },
        handleSearch(e) {
            var { value: t } = (0, s.g)(e);
            if (t !== this.searchKey) {
                this.s(
                    {
                        searchKey: t
                    },
                    () => {
                        this.Vo(t);
                    }
                );
            }
        },
        Vo(e) {
            this.getSitePageGetModel().reset();
            this.getSitePageGetModel().updateRequestParams({
                data: {
                    keyword: e
                }
            });
            this.loadMentionAddress();
            this.Vf().reset();
            this.Vf().updateRequestParams({
                data: {
                    keyword: e
                }
            });
            this.Vr();
        },
        Vp() {
            this.s({
                showDisabledAddress: true
            });
        },
        Vq() {
            this.s({
                showDisabledAddress: false
            });
        },
        Vr() {
            var e = this.Vf();
            var { disabledAddressList: t } = this;
            this.s({
                loadingDisabled: true
            });
            e.getNextPage()
                .then((e) => {
                    var { abort: s, list: a, originList: i, pageNumber: r } = e;
                    s ||
                        this.s({
                            disabledAddressList: 1 === r ? a : t.concat(a),
                            hasMoreDisabledAddress: !!(null == i ? void 0 : i.length),
                            loadingDisabled: false
                        });
                })
                .catch(() => {
                    this.s({
                        loadingDisabled: false
                    });
                });
        },
        previewMentionCover(e) {
            var { urlIndex: t = 0, urlList: a = [] } = (0, s.g)(e);
            uni.previewImage({
                current: a[t],
                urls: a
            });
        },
        Vs() {
            this.$impr({
                page_el_sn: 4281143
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
    min-height: 400rpx;
    position: relative;
}
.h2x {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    width: 100%;
}
.aea {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 32rpx !important;
}
.h21 .h20,
.h2z .h20 {
    background: #fff;
    padding: 40rpx 32rpx 20rpx;
}
.h21 .h20:not(:last-of-type),
.h2z .h20:not(:last-of-type) {
    margin-bottom: 24rpx;
}
.h21 .h20 .h22,
.h2z .h20 .h22 {
    display: flex;
    margin-bottom: 20rpx;
}
.h21 .h20 .h22 .lj,
.h2z .h20 .h22 .lj {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    width: 168rpx;
}
.h21 .h20 .h22 .dd,
.h2z .h20 .h22 .dd {
    color: #151516;
    font-size: 28rpx;
    line-height: 36rpx;
    overflow: hidden;
    text-align: left;
    width: 486rpx;
}
.h21 .h20 .h22 .dd .h23,
.h2z .h20 .h22 .dd .h23 {
    border-radius: 4rpx;
    display: inline-block;
    height: 118rpx;
    margin-right: 16rpx;
    width: 118rpx;
}
.h21 .h20 .ha,
.h2z .h20 .ha {
    align-items: center;
    border-top: 2rpx solid #f4f4f4;
    display: flex;
    justify-content: space-between;
    margin-top: 32rpx;
    padding-top: 20rpx;
}
.h21 .h20 .ha .a1a,
.h2z .h20 .ha .a1a {
    align-items: center;
    border: 1px solid hsla(0, 0%, 61%, 0.16);
    border-radius: 8rpx;
    display: flex;
    justify-content: center;
    padding: 16rpx;
}
.h21 .h20 .ha .a1a .ba4,
.h2z .h20 .ha .a1a .ba4 {
    color: #151516;
    font-size: 26rpx;
    line-height: 26rpx;
}
.h21 .h20 .ha .alu,
.h2z .h20 .ha .alu {
    align-items: center;
    color: #58595b;
    display: flex;
    justify-content: space-between;
    margin-right: 16rpx;
}
.h21 .h20 .ha .alu .h24,
.h2z .h20 .ha .alu .h24 {
    flex-shrink: 0;
    font-size: 28rpx;
}
.h21 .h20 .ha .alu .gh,
.h2z .h20 .ha .alu .gh {
    height: 56rpx;
    margin-right: 16rpx;
    width: 56rpx;
}
.h21 .h20 .ha .alu .h,
.h2z .h20 .ha .alu .h {
    border-radius: 4rpx;
    height: 100%;
    width: 100%;
}
.h21 .h20 .ha .alu .alw,
.h2z .h20 .ha .alu .alw {
    color: #151516;
    font-size: 28rpx;
    max-width: 160rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.h21 .h20 .ha .alu .ev,
.h2z .h20 .ha .alu .ev {
    height: 24rpx;
    margin-left: 8rpx;
    width: 12rpx;
}
.h21 .h20 .ha .pg,
.h2z .h20 .ha .pg {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    justify-content: center;
}
.h21 .h20 .ha .pg .btn,
.h2z .h20 .ha .pg .btn {
    border: 1px solid hsla(0, 0%, 61%, 0.16);
    border-radius: 8rpx;
    color: #151516;
    font-size: 26rpx;
    line-height: 26rpx;
    padding: 16rpx 30rpx;
}
.h21 .h20 .ha .pg .btn:not(:first-of-type),
.h2z .h20 .ha .pg .btn:not(:first-of-type) {
    margin-left: 16rpx;
}
.bcn {
    height: 24rpx;
}
.bcn,
.fe {
    width: 100%;
}
.fe {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx;
    position: fixed;
}
.fe .h26 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    justify-content: center;
}
.fe .h27 {
    height: 30rpx;
    width: 30rpx;
}
.fe text {
    color: #fff;
    font-size: 36rpx;
    margin-left: 14rpx;
}
.h21 {
    margin: 24rpx 0;
}
.h21 .h28 {
    align-items: center;
    background-color: #fff;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    line-height: 30rpx;
    padding: 40rpx 0;
}
.h21 .h28 .d {
    background-size: cover;
    height: 14rpx;
    margin-left: 16rpx;
    width: 26rpx;
}
.h21 .h28 .d.hy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b583.png.slim.png');
}
.h21 .h28 .d.x0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8277.png.slim.png');
}
.b,
.b .dd,
.b .lj {
    color: #9c9c9c !important;
}
.tt {
    flex-grow: 1;
}
.tt .ex0 {
    background-color: #fff;
}
@import '@/packageToB/pages/mentionAddressManage/b/a.css';
</style>
