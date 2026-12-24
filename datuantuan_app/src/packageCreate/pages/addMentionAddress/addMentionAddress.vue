<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="(isEdit ? '修改' : '新增') + nickname"></el>
            <v :class="'dtk ' + (isCreateNewCommunity ? 'dtl' : '')">
                <v class="bml">
                    <v class="cxx dtn" v-if="isNearbyGroup">
                        <v class="j2">服务小区</v>
                        <v class="a-m" v-if="isCreateNewCommunity">
                            <v class="s_ ab">{{ addressInfoVo.siteName }}</v>
                            <v @tap.native="reChooseCommunity" class="dtm">重新选择</v>
                        </v>
                        <block v-else>
                            <v class="ab s_" v-if="isEdit">{{ addressInfoVo.siteName }}</v>
                            <v @tap.native="handleChooseCommunity" class="c-u dto" v-else>
                                <v class="c-v dtp dtq s_" v-if="addressInfoVo.siteName">{{ addressInfoVo.siteName }}</v>
                                <v class="ev"></v>
                            </v>
                        </block>
                    </v>
                    <v class="cxx" v-else>
                        <v class="j2">
                            {{ nickname }}名称
                            <text class="a4a">*</text>
                        </v>
                        <input
                            @input="changeValue"
                            class="cx1"
                            data-type="siteName"
                            maxlength="42"
                            :placeholder="nickname + '简称'"
                            placeholderClass="c-1"
                            :value="addressInfoVo.siteName"
                        />
                    </v>
                    <v class="h9"></v>
                    <v class="cxx axq">
                        <v class="j2">
                            位置
                            <text class="a4a">*</text>
                        </v>
                        <v class="ab s_" v-if="isCreateNewCommunity || (isNearbyGroup && isEdit)">
                            {{ addressInfoVo.provinceName }}{{ addressInfoVo.cityName }}{{ addressInfoVo.districtName }}
                        </v>
                        <v @tap.native="nearAddressInfo" class="dtx" v-else>
                            <v class="cx1" v-if="addressInfoVo.provinceName">{{ addressInfoVo.provinceName }}{{ addressInfoVo.cityName }}{{ addressInfoVo.districtName }}</v>
                            <v class="cx1 c-1" v-else>{{ nickname }}位置</v>
                            <v class="dty"></v>
                        </v>
                    </v>
                    <v class="h9"></v>
                    <v class="cxx">
                        <v class="j2">
                            详细地址
                            <text class="a4a">*</text>
                        </v>
                        <v class="ab" v-if="isCreateNewCommunity || (isNearbyGroup && isEdit)">{{ addressInfoVo.shippingAddress }}</v>
                        <v class="dtu" v-else>
                            <input
                                @input="changeValue"
                                class="cx1"
                                data-type="shippingAddress"
                                placeholder="详细地址"
                                placeholderClass="c-1"
                                :value="addressInfoVo.shippingAddress"
                            />
                            <v @tap.native="addAddress" class="dtv" v-if="!isNearbyGroup">从微信读取</v>
                        </v>
                    </v>
                    <block v-if="!isNearbyGroup">
                        <v class="dtw"></v>
                        <v class="cxx">
                            <v class="j2">{{ nickname }}联系人</v>
                            <input
                                @input="changeValue"
                                class="cx1"
                                data-type="receiveName"
                                :placeholder="'请输入' + nickname + '联系人'"
                                placeholderClass="c-1"
                                :value="addressInfoVo.receiveName"
                            />
                        </v>
                        <v class="h9"></v>
                        <v class="cxx">
                            <v class="j2">{{ nickname }}电话</v>
                            <input
                                @input="changeValue"
                                class="cx1"
                                data-type="mobile"
                                :placeholder="'请输入' + nickname + '电话'"
                                placeholderClass="c-1"
                                type="digit"
                                :value="addressInfoVo.mobile"
                            />
                        </v>
                        <v class="h9"></v>
                        <v class="cxx">
                            <v class="j2">{{ nickname }}分类</v>
                            <v class="dtz">
                                <picker
                                    @change="onCategoryChange"
                                    :range="categories"
                                    rangeKey="categoryName"
                                    :value="categoryMap[addressInfoVo.categoryId]"
                                    v-if="categories.length > 1"
                                >
                                    <v class="dt0">
                                        <v class="c_d">{{ addressInfoVo.categoryName || '未分类' }}</v>
                                        <v class="ev"></v>
                                    </v>
                                </picker>
                                <v @tap.native="handleNoCategory" class="dt0" v-else>
                                    <v class="c_d">未分类</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </v>
                        <v class="h9"></v>
                        <v class="cxx dtn">
                            <v class="j2">{{ nickname }}管理员</v>
                            <v @tap.native="setOrEditCaptain" class="c-u">
                                <v class="dtr" v-if="addressInfoVo.siteManagerUserNo">
                                    <a :src="addressInfoVo.siteManagerAvatar" vClass="h"></a>
                                    <v class="alw">{{ addressInfoVo.siteManagerNickname }}</v>
                                </v>
                                <v class="c-v dtp" v-else>未设置</v>
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="h9"></v>
                        <v class="cxx dts">
                            <v class="j2">上传图片({{ addressInfoVo.imageList.length }}/{{ ADD_IMAGE_LIMIT }})</v>
                            <v class="dtt">
                                <ee
                                    noPreview
                                    @addImage="addThumbnail"
                                    @deleteGallery="deleteThumbnail"
                                    @onGalleryUrlChange="handleGalleryUrlChange"
                                    @onImgClick="showSelect"
                                    closeClass="bq"
                                    :galleryUrl="addressInfoVo.imageList || []"
                                    :grap="16"
                                    imgClass="doe"
                                    itemClass="dtf"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="3"
                                ></ee>
                            </v>
                        </v>
                    </block>
                </v>
                <t :deltaHeight="138"></t>
            </v>
            <v class="dt1">
                <v class="dt2">
                    <v @tap.native="deleteAddress" class="lf" v-if="isEdit && isNearbyGroup">删除</v>
                    <v @tap.native="submitCreateAddress" class="lf" v-else>确认</v>
                </v>
                <t></t>
            </v>
            <lm @cancel="closeCreateCategoryDialog" @confirm="forwardCreateCategory" v-if="showCreateCategoryDialog"></lm>
            <ln @close="closeNoSignedDialog" :nextManager="metionManagerNoSignDialog.nextManager" v-if="metionManagerNoSignDialog.show"></ln>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var n = require('../../$/jy');
var r = require('../../c');
var s = require('../../$/az');
var o = {
    handleGalleryUrlChange(e) {
        var { galleryUrl: t } = (0, a.g)(e);
        this.setData({
            'addressInfoVo.imageList': t
        });
    },
    deleteThumbnail(e) {
        var { index: t } = (0, a.g)(e);
        var { addressInfoVo: i } = this;
        i.imageList.splice(t, 1);
        this.setData({
            addressInfoVo: i
        });
    },
    addThumbnail: (0, a._)(function (e) {
        var that = this;
        var { addressInfoVo: i } = that;
        if (!(i.imageList.length >= 3)) {
            (0, a.hg)(
                (0, a._)(function () {
                    var e = [];
                    return (0, a.f)(
                        (0, a.as)({
                            count: 3 - i.imageList.length,
                            sizeType: ['original', 'compressed'],
                            sourceType: ['album', 'camera']
                        }),
                        function (n) {
                            that.$showLoading({
                                title: '上传中'
                            });
                            return (0, a.n)(
                                (0, a.fv)(n.tempFilePaths, function (t) {
                                    return (0, a.f)(
                                        (0, a.at)({
                                            filePath: t,
                                            anti: true,
                                            antiOptions: {
                                                type: 1
                                            }
                                        }).catch(a.e),
                                        function (t) {
                                            var { originUrl: a } = t || {};
                                            if (a) {
                                                e.push({
                                                    url: a
                                                });
                                            }
                                        }
                                    );
                                }),
                                function () {
                                    that.$hideLoading();
                                    e = e.filter((e) => e.url);
                                    that.setData({
                                        'addressInfoVo.imageList': i.imageList.concat(e)
                                    });
                                }
                            );
                        }
                    );
                })
            );
            return (0, a.f)();
        }
        (0, a.h)({
            title: '最多只能上传3张图片',
            icon: 'none'
        });
    }),
    showSelect(e) {
        var { imageList: t = [] } = this.addressInfoVo;
        var i = t.map((e) => e.url);
        var { index: n = 0 } = (0, a.g)(e);
        uni.previewImage({
            current: i[n],
            urls: i
        });
    }
};
var d = {
    categoryId: 0,
    categoryName: '未分类'
};
var c = /(^0\d{2,3}(-?)\d{7,8}$)|(^\d{7,8}$)|(^1\d{10}$)|(^400\d?-?\d{3,4}-?\d{3,4}$)/;
var u = {
    siteNo: '',
    siteName: '',
    receiveName: '',
    cityName: '',
    districtName: '',
    mobile: '',
    shippingAddress: '',
    provinceName: '',
    siteManagerUserNo: '',
    siteManagerAvatar: '',
    siteManagerNickname: '',
    categoryName: '',
    categoryId: '',
    imageList: []
};
(0, i.p)(
    t(
        t({}, o),
        {},
        {
            pageProperties: r.af,
            staticData: {},
            data: {
                ADD_IMAGE_LIMIT: 3,
                bizId: '',
                isNearbyGroup: false,
                addressInfoVo: t({}, u),
                collectionSiteNo: '',
                isEdit: false,
                nickname: '自提点',
                categories: [],
                categoryIndex: 0,
                isCreateNewCommunity: false,
                metionManagerNoSignDialog: {
                    show: false,
                    nextManager: {
                        avatar: '',
                        nickname: ''
                    }
                },
                ticket: '',
                imageUrl: '',
                shareText: ''
            },
            onLoad: (0, a._)(function () {
                var that = this;
                var { collection_site_no: t, cur_category: i, sub_activity_type: n } = that.$query;
                var r = parseInt(n, 10) === a.S.COMMUNITY_PUBLIC;
                (0, a.g2)();
                if (r) {
                    that.setData({
                        isNearbyGroup: r,
                        nickname: '服务小区'
                    });
                }
                that.$eventChannel.on(
                    38,
                    (0, a._)(function (t) {
                        var { communityInfo: i, newCommunityInfo: n } = t;
                        if (n) {
                            that.setData({
                                isCreateNewCommunity: true
                            });
                            that.changeCommunity(n);
                        } else {
                            var { communityName: r, bizId: s } = i;
                            var o = i;
                            Object.assign(o, {
                                siteName: r
                            });
                            that.setData({
                                addressInfoVo: o,
                                bizId: s
                            });
                        }
                        return (0, a.f)();
                    })
                );
                a.J.cancelEvent(38);
                that.submitCreateAddress = (0, a.bX)(that.submitCreateAddress, 1000);
                return (0, a.d)(
                    function () {
                        if (!r) {
                            return (0, a.a8)(that.getMentionCategory(i));
                        }
                    },
                    function () {
                        that.cancelSetmentionManager = a.J.listen(21, (t) => {
                            var { siteNo: i, userNo: n = '', avatar: r = '', nickname: s = '' } = t;
                            var { addressInfoVo: o, isEdit: d } = that;
                            (d && o.siteNo !== i) ||
                                that.setData({
                                    'addressInfoVo.siteManagerNickname': s,
                                    'addressInfoVo.siteManagerUserNo': n,
                                    'addressInfoVo.siteManagerAvatar': r
                                });
                            a.J.cancelEvent(21);
                        });
                        return (0, a.f)(that.getMentionAddress(t), function () {
                            return (0, a.D)(function () {
                                if (!t) {
                                    return (0, a.a8)(that.createSiteNumber());
                                }
                            });
                        });
                    }
                );
            }),
            onShow() {
                if (this.$hasShow) {
                    this.getMentionCategory();
                }
            },
            onUnload() {
                if (this.cancelSetmentionManager) {
                    this.cancelSetmentionManager();
                }
            },
            getMentionCategory: (0, a._)(function (e) {
                var that = this;
                return (0, a.G)(
                    (0, a.o)(function () {
                        return (0, a.f)(that.$baseRequest(n.q), function (a) {
                            if (a.result) {
                                var {
                                    result: { selfSiteCategoryList: i = [] }
                                } = a;
                                i.push(d);
                                that.setData({
                                    categories: i,
                                    categoryMap: i.reduce((e, t, a) => ((e[t.categoryId] = a), e), {})
                                });
                                if (e) {
                                    var n = i.find((t) => t.categoryId === +e);
                                    if (n) {
                                        that.setData({
                                            'addressInfoVo.categoryName': n.categoryName,
                                            'addressInfoVo.categoryId': n.categoryId
                                        });
                                    }
                                }
                            }
                        });
                    }, a.q)
                );
            }),
            changeCommunity: (0, a._)(function (e) {
                var that = this;
                that.$showLoading();
                var { address: n, latitude: r, longitude: s, name: o } = e;
                return (0, a.f)(
                    (0, a.eV)({
                        lat: r,
                        lng: s
                    }),
                    function (e) {
                        return (0, a.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_gateway/community/ifo/create',
                                    $c: true,
                                    $s: true,
                                    data: {
                                        locationId: e,
                                        lat: r,
                                        lng: s,
                                        shippingAddress: n,
                                        name: o
                                    }
                                })
                                .then((e) => {
                                    var {
                                        result: { cityName: a, districtName: n, provinceName: r, shippingAddress: s, communityId: d }
                                    } = e;
                                    that.setData({
                                        addressInfoVo: t(
                                            t({}, u),
                                            {},
                                            {
                                                cityName: a,
                                                siteName: o,
                                                districtName: n,
                                                provinceName: r,
                                                shippingAddress: s
                                            }
                                        ),
                                        bizId: d
                                    });
                                })
                                .catch(a.e),
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }
                );
            }),
            reChooseCommunity: (0, a._)(function () {
                var that = this;
                return (0, a.f)((0, r.ag)().catch(a.e), function (t) {
                    if (t) {
                        that.changeCommunity(t);
                    }
                });
            }),
            onCategoryChange(e) {
                var { value: t } = (0, a.g)(e);
                var { categories: i = [] } = this;
                var n = i[t];
                this.setData({
                    'addressInfoVo.categoryName': n.categoryName,
                    'addressInfoVo.categoryId': n.categoryId
                });
            },
            addAddress: (0, a._)(function () {
                var that = this;
                return (0, a.f)(a.w.chooseAddress(), function (a) {
                    that.setData({
                        addressInfoVo: t(
                            t({}, that.addressInfoVo),
                            {},
                            {
                                receiveName: a.userName,
                                cityName: a.cityName,
                                districtName: a.countyName,
                                mobile: a.telNumber,
                                shippingAddress: a.detailInfo,
                                provinceName: a.provinceName,
                                lat: '',
                                lng: ''
                            }
                        )
                    });
                });
            }),
            nearAddressInfo: (0, a._)(function () {
                var that = this;
                return (0, a.f)(a.w.chooseLocation(), function (i) {
                    var { address: n, latitude: s, longitude: o, name: d } = i;
                    return (0, a.f)(
                        (0, r.ah)({
                            lat: s,
                            lng: o
                        }),
                        function (a) {
                            var i = (0, r.ai)(n);
                            (a = a || i).city || (a.city = a.province);
                            var c = i.district && i.other ? '' + (i.other || '') + (d || '') : n;
                            that.setData({
                                addressInfoVo: t(
                                    t({}, that.addressInfoVo),
                                    {},
                                    {
                                        cityName: a.city || '',
                                        districtName: a.district || '',
                                        provinceName: a.province || '',
                                        shippingAddress: c,
                                        lat: '' + s,
                                        lng: '' + o
                                    }
                                )
                            });
                        }
                    );
                });
            }),
            submitCreateAddress() {
                var { addressInfoVo: e, bizId: t, isNearbyGroup: i, nickname: n } = this;
                this.$query.collection_site_no;
                var r = '' + e.provinceName + e.cityName + e.districtName + e.shippingAddress;
                var o = new a.bN();
                o.add('required', e.siteName, '请输入' + n + '名称');
                o.add('required', e.provinceName, '请选择位置信息');
                o.add('maxLength', e.siteName, 42, n + '名称最多42个字');
                if ((0, s.i)(e.siteName)) {
                    (0, a.h)({
                        title: '输入不支持emoji',
                        icon: 'none'
                    });
                } else {
                    if (i) {
                        o.add('required', t, '请选择服务小区');
                    }
                    o.add('maxLength', r, 50, '提货地址不能超过50个字');
                    var d = o.validate();
                    d
                        ? a.w.showModal({
                              content: d,
                              showCancel: false
                          })
                        : !e.mobile || c.test(e.mobile)
                        ? e.receiveName && (0, s.i)(e.receiveName)
                            ? (0, a.h)({
                                  title: '输入不支持emoji',
                                  icon: 'none'
                              })
                            : (this.$query.collection_site_no || this.collectionSiteNo, this.createOrModifyAddress())
                        : (0, a.h)({
                              title: '请输入正确的联系电话',
                              icon: 'none'
                          });
                }
            },
            createSiteNumber: (0, a._)(function () {
                var that = this;
                return (0, a.G)(
                    (0, a.o)(function () {
                        return (0, a.f)(
                            (0, a.b)(
                                t(
                                    t({}, r.aj),
                                    {},
                                    {
                                        data: {}
                                    }
                                )
                            ),
                            function (t) {
                                that.setData({
                                    collectionSiteNo: (t || {}).result || ''
                                });
                            }
                        );
                    }, a.q)
                );
            }),
            createOrModifyAddress: (0, a._)(function () {
                var that = this;
                var { bizId: i, isEdit: n, addressInfoVo: s, collectionSiteNo: o, isNearbyGroup: d } = that;
                var c = r.ak;
                var u = that.$query.collection_site_no || '';
                var g = {
                    addressInfoVo: s,
                    collectionSiteNo: u
                };
                g.addressInfoVo.imageList = (g.addressInfoVo.imageList || []).map((e) => e.url);
                if (d) {
                    Object.assign(g, {
                        extInfo: {
                            communityNo: i
                        }
                    });
                }
                n ||
                    ((c = r.al),
                    Object.assign(g, {
                        collectionSiteNo: o
                    }));
                return (0, a.o)(
                    function () {
                        that.$showLoading({
                            delay: 500
                        });
                        return (0, a.f)(
                            (0, a.b)(
                                t(
                                    t({}, c),
                                    {},
                                    {
                                        data: g
                                    }
                                )
                            ),
                            function (t) {
                                var i = false;
                                if (n) {
                                    that.$hideLoading();
                                    return void (0, a.dy)({
                                        success: () => {
                                            a.J.trigger('addMentionSuccess');
                                        }
                                    });
                                }
                                var { siteCreateSuccess: r, siteManagerStatus: d } = (t && t.result) || {};
                                return (0, a.d)(
                                    function () {
                                        if (r) {
                                            return (0, a.d)(
                                                function () {
                                                    if (2 === d) {
                                                        return (0, a.f)(that.getShareTicket(o, s.siteName), function () {
                                                            that.$hideLoading();
                                                            return (function () {
                                                                if (!that.ticket) {
                                                                    return (0, a.a8)(
                                                                        (0, a.aj)({
                                                                            title: '设置自提点管理员失败，请稍后重试'
                                                                        })
                                                                    );
                                                                }
                                                                that.openNoSignedDialog(() => {
                                                                    (0, a.dy)({
                                                                        success: () => {
                                                                            a.J.trigger('addMentionSuccess');
                                                                        }
                                                                    });
                                                                });
                                                                i = true;
                                                            })();
                                                        });
                                                    }
                                                },
                                                function (t) {
                                                    if (i) {
                                                        return t;
                                                    }
                                                    that.$hideLoading();
                                                    (0, a.dy)({
                                                        success: () => {
                                                            a.J.trigger('addMentionSuccess');
                                                        }
                                                    });
                                                    i = true;
                                                }
                                            );
                                        }
                                    },
                                    function (t) {
                                        if (i) {
                                            return t;
                                        }
                                        that.$showToast({
                                            title: '保存失败，请稍后再试'
                                        });
                                    }
                                );
                            }
                        );
                    },
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            getMentionAddress: (0, a._)(function (e) {
                var that = this;
                if (e) {
                    return (0, a.f)(
                        (0, a.b)(
                            t(
                                t({}, a.ft),
                                {},
                                {
                                    data: {
                                        collectionSiteNos: [e]
                                    }
                                }
                            )
                        ),
                        function (e) {
                            if (e.result && e.result.addressInfoVos && e.result.addressInfoVos[0]) {
                                var t = e.result.addressInfoVos[0];
                                t.imageList = (t.imageList || []).map((e) => ({
                                    url: e
                                }));
                                that.setData({
                                    isEdit: true,
                                    addressInfoVo: t
                                });
                            }
                        }
                    );
                }
            }),
            changeValue(t) {
                var { type: a } = t.currentTarget.dataset;
                this.setData(e({}, 'addressInfoVo.' + a, t.detail.value));
            },
            setOrEditCaptain() {
                var { addressInfoVo: e, isEdit: i } = this;
                var { siteManagerUserNo: n, siteNo: r, siteName: s } = e;
                i
                    ? n
                        ? (0, a.O)({
                              url: a.L.mentionAddressCaptainInfo,
                              params: {
                                  user_no: n,
                                  site_no: r
                              }
                          })
                        : (a.J.trigger(
                              20,
                              t(
                                  {
                                      type: 'add',
                                      siteNo: r,
                                      address: s
                                  },
                                  e
                              )
                          ),
                          (0, a.O)({
                              url: a.L.mentionManager
                          }))
                    : (a.J.trigger(
                          20,
                          t(
                              {
                                  type: 'event',
                                  siteNo: r,
                                  address: s
                              },
                              e
                          )
                      ),
                      (0, a.O)({
                          url: a.L.mentionManager
                      }));
            },
            handleNoCategory() {
                this.setData({
                    showCreateCategoryDialog: true
                });
            },
            forwardCreateCategory() {
                (0, a.O)({
                    url: a.L.mentionCategoryLibrary
                });
                this.closeCreateCategoryDialog();
            },
            closeCreateCategoryDialog() {
                this.setData({
                    showCreateCategoryDialog: false
                });
            },
            handleChooseCommunity() {
                (0, a.O)({
                    url: a.L.communityList,
                    params: {
                        need_back: true
                    }
                });
            },
            deleteAddress: (0, a._)(function (e, t) {
                var that = this;
                that.$showLoading();
                var n = that.$query.collection_site_no;
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/activity/site/delete',
                            $s: true,
                            $c: true,
                            $e: true,
                            data: (0, a.r)({
                                collectionSiteNos: [n],
                                forceDelete: !!t || void 0
                            })
                        })
                        .then((e) => {
                            if (e && e.success) {
                                a.J.triggerOnce(15, {
                                    siteNo: n
                                });
                                (0, a.dy)();
                            }
                        })
                        .catch(
                            (0, a._)(function (e) {
                                that.$hideLoading();
                                e = (0, a.gA)(e);
                                return (0, a.D)(function () {
                                    if (500012 === e.errorCode) {
                                        var { activityTitle: t = '' } = e.result || {};
                                        var { nickname: n } = that;
                                        return (0, a.f)(
                                            (0, a.eQ)({
                                                title: '您有团只存在这一个' + n,
                                                content: '团“' + (0, a.eK)(t, 36) + '”只存在这一个' + n + '，删除后将无法继续在该' + n + '下单',
                                                showCancel: true,
                                                cancelText: '取消',
                                                confirmText: '继续'
                                            }),
                                            function (t) {
                                                if (t && t.confirm) {
                                                    that.deleteAddress(e, true);
                                                }
                                            }
                                        );
                                    }
                                    (0, a.h)({
                                        title: e.errorMsg || '系统错误'
                                    });
                                });
                            })
                        ),
                    function () {
                        that.$hideLoading();
                    }
                );
            }),
            openNoSignedDialog(e) {
                var { addressInfoVo: t } = this;
                this.setData({
                    metionManagerNoSignDialog: {
                        show: true,
                        nextManager: {
                            avatar: t.siteManagerAvatar,
                            nickname: t.siteManagerNickname
                        }
                    }
                });
                this.onNoSignedDialogClose = e;
            },
            closeNoSignedDialog() {
                this.setData({
                    metionManagerNoSignDialog: {
                        show: false,
                        nextManager: {}
                    }
                });
                this.onNoSignedDialogClose();
            },
            getShareTicket(e, t) {
                if (e) {
                    return this.$generalShareTicket({
                        data: {
                            shareScene: 15,
                            shareType: 0,
                            siteNo: e,
                            params: {
                                siteName: t
                            }
                        }
                    })
                        .then((e) => {
                            if (e) {
                                var {
                                    result: { ticket: t, imageUrl: a, shareText: i }
                                } = e;
                                this.setData({
                                    ticket: t,
                                    imageUrl: a,
                                    shareText: i
                                });
                            }
                        })
                        .catch(a.e);
                }
            },
            onShareAppMessage: function () {
                var { imageUrl: e, shareText: t, ticket: i } = this;
                if (i) {
                    return a.gk.call(
                        this,
                        {},
                        {
                            scene: 15,
                            shareinfo: {
                                imageUrl: e,
                                title: t,
                                path: a.L.captain,
                                params: {
                                    user_no: this.userNo,
                                    ticket_info: i,
                                    share_scene: 15
                                }
                            }
                        }
                    );
                }
            }
        }
    )
);
</script>
<style>
page {
    background: #f5f5f5;
}
.dtk {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding-bottom: 150rpx;
}
.dtk.dtl .ab {
    color: #58595b;
    text-align: left;
}
.dtk .ab {
    color: #9c9c9c;
    text-align: right;
}
.dtk .bml {
    background: #fff;
    width: 100%;
}
.dtk .bml .cxx {
    align-items: center;
    display: flex;
    height: 112rpx;
    padding: 0 32rpx;
}
.dtk .bml .cxx .j2 {
    color: #151516;
    flex-shrink: 0;
    font-size: 32rpx;
    height: 112rpx;
    line-height: 112rpx;
    width: 212rpx;
}
.dtk .bml .cxx .a-m {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
}
.dtk .bml .cxx .dtm {
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    height: 50rpx;
    line-height: 50rpx;
    text-align: center;
    width: 128rpx;
}
.dtk .bml .cxx .s_ {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dtk .bml .cxx .ab {
    flex: 1;
    font-size: 30rpx;
    padding-left: 0;
    width: 100rpx;
}
.dtk .bml .cxx .cx1 {
    color: #151516;
    flex-grow: 1;
    font-size: 28rpx;
    height: 112rpx;
    line-height: 112rpx;
    overflow: hidden;
}
.dtk .bml .cxx .c-1 {
    color: #9c9c9c;
    margin-top: 2rpx;
}
.dtk .bml .cxx.dtn {
    justify-content: space-between;
}
.dtk .bml .cxx.dtn .c-u {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: flex-end;
}
.dtk .bml .cxx.dtn .c-u.dto {
    height: 100%;
}
.dtk .bml .cxx.dtn .c-u .c-v {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    font-weight: 400;
    height: 100rpx;
    line-height: 100rpx;
    padding-left: 100rpx;
}
.dtk .bml .cxx.dtn .c-u .c-v.dtp {
    color: #9c9c9c;
}
.dtk .bml .cxx.dtn .c-u .c-v.dtq {
    flex: 1;
    padding-left: 0;
    text-align: right;
    width: 100rpx;
}
.dtk .bml .cxx.dtn .c-u .dtr {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.dtk .bml .cxx.dtn .c-u .h {
    border-radius: 4rpx;
    height: 56rpx;
    width: 56rpx;
}
.dtk .bml .cxx.dtn .c-u .alw {
    font-size: 28rpx;
    max-width: 380rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.dtk .bml .cxx.dts {
    align-items: flex-start;
    flex-direction: column;
    height: auto;
    justify-content: flex-start;
}
.dtk .bml .cxx.dts .j2 {
    width: auto;
}
.dtk .bml .cxx.dts .dtt {
    margin-bottom: 32rpx;
}
.dtk .bml .cxx .dtu {
    align-items: center;
    display: flex;
    flex-grow: 1;
}
.dtk .bml .cxx .dtu .cx1 {
    margin-right: 12rpx;
}
.dtk .bml .cxx .dtu .dtv {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 46rpx;
    justify-content: center;
    line-height: 26rpx;
    white-space: nowrap;
    width: 150rpx;
}
.dtk .bml .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 24rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.dtk .bml .a4a {
    color: #ff6722;
}
.dtk .bml .dtw {
    background: #f0f0f0;
    height: 24rpx;
}
.dtk .bml .h9 {
    background: #f4f4f4;
    height: 2rpx;
    margin-left: 40rpx;
    width: 718rpx;
}
.dtk .bml .axq {
    position: relative;
}
.dtk .bml .axq .dtx {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
}
.dtk .bml .axq .dty {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eb4c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.dtk .dtz {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 28rpx;
    height: 100%;
    justify-content: flex-end;
}
.dtk .dtz,
.dtk .dtz .dt0 {
    align-items: center;
    display: flex;
}
.dtk .dtz .dt0 {
    line-height: 1;
}
.dt1 {
    background-color: #fff;
    border-top: 1px solid #f7f7f7;
    bottom: 0;
    left: 0;
    position: fixed;
    z-index: 2;
}
.dt1 .dt2 {
    padding: 24rpx;
    width: 100vw;
}
.dt1 .dt2 .lf {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
