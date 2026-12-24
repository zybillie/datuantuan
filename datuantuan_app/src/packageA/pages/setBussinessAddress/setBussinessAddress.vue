<template>
    <view>
        <r style="display: contents">
            <el usePlace title="实际经营地址核验"></el>
            <v class="verify-page">
                <block v-if="isEdit">
                    <v class="b2r">
                        <v class="b2s">核验所需材料以当前页面提示为准</v>
                        <v @tap.native="wL" class="bh3">常见问题</v>
                    </v>
                    <v class="b23">
                        <hu @change="wu" :value="deliveryAddress">
                            <v class="b24">
                                <v class="b26">
                                    所在地区
                                    <text class="b3a">*</text>
                                </v>
                                <v class="ru">
                                    <v :class="'b29 ' + (deliveryAddressText ? '' : 'b2_')">{{ deliveryAddressText || '请选择' }}</v>
                                    <v class="b3h"></v>
                                </v>
                            </v>
                        </hu>
                        <v class="b28"></v>
                        <v class="b24 b25">
                            <v class="b26">
                                详细地址
                                <text class="b3a">*</text>
                            </v>
                            <textarea
                                autoHeight
                                disableDefaultPadding
                                @blur="wv"
                                @input="L"
                                class="b27"
                                data-path="detailAddress"
                                maxlength="100"
                                placeholder="详细地址需具体到路名（村组）、门牌号、楼层、房室号"
                                placeholderClass="b2_"
                                :value="detailAddress"
                            ></textarea>
                        </v>
                    </v>
                    <v class="b3i">
                        <v class="b3j">
                            <v class="b3k">
                                <v class="b3l">
                                    地址使用证明
                                    <text class="b3a">*</text>
                                </v>
                                <v class="b3m">{{ addressUsageProofList.length }}/{{ MAX_IMAGE_COUNT }}</v>
                            </v>
                            <v class="b3n">
                                请上传有效凭证扫描件，如房屋租赁合同、房产证名或其他辅助证明
                                <text @tap="wB" class="b3o" data-type="address">查看示例</text>
                            </v>
                            <v class="b3p">
                                <ee
                                    useDefaultUpload
                                    @onGalleryUrlChange="ww($event, { path: 'addressUsageProofList' })"
                                    :countOneLine="3"
                                    data-path="addressUsageProofList"
                                    :galleryUrl="addressUsageProofList"
                                    :isRect="false"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="MAX_IMAGE_COUNT"
                                    :needAnti="false"
                                ></ee>
                            </v>
                        </v>
                        <v class="b3q"></v>
                        <v class="b3j">
                            <v class="b3k">
                                <v class="b3l">
                                    门头照片
                                    <text class="b3a">*</text>
                                </v>
                                <v class="b3m">{{ storefrontImgList.length }}/{{ MAX_IMAGE_COUNT }}</v>
                            </v>
                            <v class="b3n">请至少上传1张远景门头照片和一张近景门头照片，单张大小不超过5M < text bindtap="wB" class="b3o" data-type="store">查看示例</v>
                            <v class="b3p">
                                <ee
                                    useDefaultUpload
                                    @onGalleryUrlChange="ww($event, { path: 'storefrontImgList' })"
                                    :countOneLine="3"
                                    data-path="storefrontImgList"
                                    :galleryUrl="storefrontImgList"
                                    :isRect="false"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="MAX_IMAGE_COUNT"
                                    :needAnti="false"
                                ></ee>
                            </v>
                        </v>
                        <v class="b3q"></v>
                        <v class="b3j">
                            <v class="b3k">
                                <v class="b3l">
                                    经营场所视频
                                    <text class="b3a">*</text>
                                </v>
                            </v>
                            <v class="b3n">请确保画面清晰、无剪辑，时长建议在1-3分钟，画面内容满足平台要求，不超过100M < text bindtap="wz" class="b3o">查看拍摄内容</v>
                            <v class="b3p">
                                <hv customAdd :addHeight="212" :addWidth="212" @add="wx" @onDelete="wy" :height="212" :itemContent="videoInfo"></hv>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="wE" class="b3r">
                        <v class="b26">
                            定位核验
                            <text class="b3a">*</text>
                        </v>
                        <v class="ru">
                            <v class="b29">
                                <text class="b2_" v-if="!locationCheckStatus">去核验</text>
                                <text v-else-if="locationCheckStatus === LOCATION_CHECK_STATUS.PASS">核验通过</text>
                                <text class="b2-" v-else>核验不通过，重新核验</text>
                            </v>
                            <v class="b3h"></v>
                        </v>
                    </v>
                    <v class="b3s">
                        <v class="b3t">备注</v>
                        <textarea
                            autoHeight
                            disableDefaultPadding
                            @blur="handleStandardBlur"
                            @input="L"
                            class="b3u"
                            data-path="remark"
                            maxlength="500"
                            placeholder="您可对提交的材料内容进行补充说明"
                            placeholderClass="b2_"
                            :value="remark"
                        ></textarea>
                    </v>
                    <hw @confirm="handleSubmit" :okDisable="submitting" okText="提交">
                        <v class="ha" slot="body">
                            <v @tap.native="wF" class="b3v">
                                <m :select="agreed"></m>
                                <v class="s2">
                                    我已阅读并同意
                                    <text @tap.stop.prevent="wK" class="b3b">《实际经营地址承诺函》</text>
                                </v>
                            </v>
                        </v>
                    </hw>
                </block>
                <block v-else>
                    <v class="b2t">
                        <block v-if="auditStatus === VERIFY_STATUS.PASS">
                            <g externalClass="b2u" src="https://promotion.pddpic.com/promo/ktt/wx/611b55.png.slim.png"></g>
                            <v class="b2v">审核通过</v>
                            <v class="b2w">如果店铺主体或地址信息发生变化，需重新核验</v>
                        </block>
                        <block v-else-if="auditStatus === VERIFY_STATUS.CHECKING">
                            <g externalClass="b2u" src="https://promotion.pddpic.com/promo/ktt/wx/27a211.png.slim.png"></g>
                            <v class="b2v">审核中</v>
                            <v class="b2w">您提交的信息进入审核状态，预计3个工作日完成</v>
                        </block>
                        <block v-else-if="auditStatus === VERIFY_STATUS.REJECT">
                            <g externalClass="b2u" src="https://promotion.pddpic.com/promo/ktt/wx/7bc840.png.slim.png"></g>
                            <v class="b2v">审核驳回</v>
                            <v class="b3c" v-if="refuseModules.length">
                                <v class="b3d">驳回原因</v>
                                <v class="b3e" v-for="(item, index) in refuseModules" :key="index">
                                    <v class="b3f" v-if="item.moduleName">{{ item.moduleName }}</v>

                                    <v class="vq" v-for="(reasonItem, index1) in item.checkRefuseReasonList" :key="index1">
                                        <v class="h12">{{ reasonItem.reasonLabel }}</v>

                                        <v class="b3g" v-if="reasonItem.remark">{{ reasonItem.remark }}</v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <block v-else>
                            <g externalClass="b2u" src="https://promotion.pddpic.com/promo/ktt/wx/22f222.png.slim.png"></g>
                            <v class="b2v">重新核验</v>
                            <v class="b2w">因店铺主体或地址信息变化，需重新核验</v>
                        </block>
                    </v>
                    <v class="b2x">
                        <g externalClass="b2y" :src="VERIFY_ICON[auditStatus]" v-if="VERIFY_ICON[auditStatus]"></g>
                        <v class="b2z">经营地址信息</v>
                        <v class="b20">{{ deliveryAddress.provinceName }}{{ deliveryAddress.cityName }}{{ deliveryAddress.districtName }}{{ detailAddress }}</v>
                        <v class="b21">
                            <v class="d-" v-for="(item, index) in storefrontImgList" :key="index">
                                <g externalClass="vj" mode="aspectFill" :src="item.url"></g>
                            </v>
                            <v class="d-" v-for="(item, index) in addressUsageProofList" :key="index">
                                <g externalClass="vj" mode="aspectFill" :src="item.url"></g>
                            </v>
                            <v class="d-" v-if="videoInfo.videoUrl">
                                <g externalClass="vj" mode="aspectFill" :src="videoInfo.cover"></g>
                                <v class="ea"></v>
                            </v>
                        </v>
                        <v class="b22">提交时间：{{ submitTime }}</v>
                    </v>
                    <hw @confirm="wI" okText="撤销核验申请" v-if="auditStatus === VERIFY_STATUS.CHECKING && canCancel"></hw>
                    <hw @confirm="wJ" okText="重新核验" v-else-if="auditStatus !== VERIFY_STATUS.CHECKING"></hw>
                </block>
            </v>
            <p @close="wA" :show="showVideoGuidePanel" title="经营场所视频上传要求">
                <v class="b3y" slot="body">
                    <scroll-view scrollY class="b3w">
                        <v class="b3x">1、请确保画面清晰、内容连贯、无拼接剪辑，时长建议在1-3分钟；</v>
                        <v class="b3x">2、从门店/公司大门外部开始录制，镜头对准门牌号、街道标识或大厦楼层指引牌，停留3-5秒确保标识文字清晰可见；</v>
                        <v class="b3x">3、环绕拍摄周边环境，展示门店/公司所处位置及周边街景；保持拍摄不中断，进入内部办公区/营业区/打包区；</v>
                        <v class="b3x">4、前往营业执照展示处，拍摄营业执照等证件并至少停留5-8秒，确保证件上的“企业名称”及“住所/经营场所”字样清晰可见；</v>
                        <v class="b3x">
                            5、如为大型厂房、园区或仓储中心等场景，无需从大门处开始拍摄，可在就近的楼层指引牌、车间入口或部门门牌前开始录制，镜头先特写该指引牌停留3~5秒，随后走入办公区或生产区拍摄营业执照等证件并至少停留5-8秒，确保证件上的“企业名称”及“住所/经营场所”字样清晰可见；
                        </v>
                        <v class="b3x">
                            6、
                            <text>如为个人店（未上传营业执照）：</text>
                            完成上述第1至3步的外部环境及内部经营区拍摄后，必须前往电脑前或手机前展示快团团团长后台页面。保持镜头不中断，拍摄屏幕并至少停留5-8秒，确保页面上的“团长名称”等字样清晰可见。
                        </v>
                    </scroll-view>
                    <t></t>
                </v>
            </p>
            <p @close="wC" :show="showExamplePanel" :title="exampleTitle">
                <v class="b3y" slot="body">
                    <scroll-view scrollY class="b3z">
                        <v class="b30" v-for="(item, index) in exampleList" :key="index">
                            <g externalClass="a4j" mode="widthFix" :src="item"></g>
                        </v>
                    </scroll-view>
                    <t></t>
                </v>
            </p>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../$/m1');
var i = require('../../$/m2');
var o = require('../../../c');
var s = require('../../c');
var r = {
    CHECKING: 1,
    PASS: 2,
    REJECT: 3,
    INVALID: 4,
    CANCEL: 5
};
var d = {
    PASS: 1,
    FAIL: 2,
    UNKNOWN: 3
};
var a = [
    'https://promotion.pddpic.com/promo/ktt/wx/fae83d.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/f9f9aa.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/d47456.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/f24ab9.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/e548dd.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/e34ea6.png.slim.png'
];
var n = [
    'https://promotion.pddpic.com/promo/ktt/wx/615de7.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/574c37.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/e94f44.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/2c0ce0.png.slim.png'
];
(0, o.f_)({
    pageProperties: s.V,
    behaviors: [o.s],
    initProperties: {
        locationId: '',
        hasLocation: false,
        verifiedAddressKey: '',
        verifying: false
    },
    data: {
        MAX_IMAGE_COUNT: 5,
        VERIFY_STATUS: r,
        VERIFY_ICON: t(
            t(
                t(t({}, r.CHECKING, 'https://promotion.pddpic.com/promo/ktt/wx/532305.png.slim.png'), r.PASS, 'https://promotion.pddpic.com/promo/ktt/wx/7cb9d5.png.slim.png'),
                r.REJECT,
                'https://promotion.pddpic.com/promo/ktt/wx/ed4905.png.slim.png'
            ),
            r.INVALID,
            'https://promotion.pddpic.com/promo/ktt/wx/d80ac5.png.slim.png'
        ),
        LOCATION_CHECK_STATUS: d,
        isEdit: true,
        auditId: 0,
        auditStatus: 0,
        submitTime: '',
        canCancel: false,
        refuseModules: [],
        deliveryAddress: {},
        deliveryAddressText: '',
        detailAddress: '',
        storefrontImgList: [],
        addressUsageProofList: [],
        videoInfo: {},
        showVideoGuidePanel: false,
        showExamplePanel: false,
        exampleTitle: '',
        exampleList: [],
        locationCheckDistance: 0,
        locationCheckStatus: 0,
        locationCheckTime: 0,
        remark: '',
        agreed: false,
        submitting: false
    },
    methods: {
        onSignIn() {
            this.wt();
            this.tryGetLocation();
        },
        wr() {
            var { deliveryAddress: t = {}, detailAddress: e = '' } = this;
            var { provinceId: i, cityId: o, districtId: s } = t;
            return [i, o, s, (e || '').trim()].join('_');
        },
        ur() {
            this.hasLocation = false;
            this.locationId = '';
        },
        ws() {
            this.verifiedAddressKey = '';
            this.ur();
            return (
                !!this.locationCheckStatus &&
                (this.s({
                    locationCheckStatus: 0,
                    locationCheckDistance: 0,
                    locationCheckTime: 0
                }),
                true)
            );
        },
        wt: (0, o._)(function () {
            var that = this;
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/user/mall/address/audit/query',
                        $c: true
                    })
                    .catch(
                        (0, o._)(function (t) {
                            return (0, o.f)(
                                (0, o.aj)({
                                    title: (null == t ? void 0 : t.errorMsg) || '网络异常，请稍后再试～'
                                }),
                                function () {
                                    (0, o.dy)();
                                }
                            );
                        })
                    ),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { auditId: i, auditStatus: s, applyInfo: d, refuseReasonModuleVolist: a, submitTime: n, canCancel: c, businessLicenseRegisterAddress: l } = e.result;
                        if (!i) {
                            return void that.s({
                                detailAddress: l || ''
                            });
                        }
                        var {
                            provinceId: u,
                            cityId: m,
                            districtId: p,
                            provinceName: h,
                            cityName: f,
                            districtName: v,
                            detailAddress: g,
                            storefrontImgList: w,
                            videoUrl: _,
                            videoCoverImgUrl: y,
                            addressUsageProofList: I,
                            remark: k,
                            commitmentSigned: A
                        } = d || {};
                        that.s({
                            auditId: i,
                            auditStatus: s,
                            refuseModules: (a || []).filter((t) => (t.checkRefuseReasonList || []).length),
                            submitTime: n ? o.N.formatTime(n / 1000, 'YYYY/MM/dd hh:mm:ss') : '',
                            canCancel: c,
                            deliveryAddress: {
                                provinceId: u,
                                cityId: m,
                                districtId: p,
                                provinceName: h,
                                cityName: f,
                                districtName: v
                            },
                            deliveryAddressText: [h, f, v].join(''),
                            detailAddress: g || l,
                            storefrontImgList: (w || []).map((t) => ({
                                url: t
                            })),
                            videoInfo: {
                                videoUrl: _,
                                cover: y
                            },
                            addressUsageProofList: (I || []).map((t) => ({
                                url: t
                            })),
                            remark: k,
                            agreed: !!A,
                            isEdit: s === r.CANCEL
                        });
                    }
                }
            );
        }),
        wu(t) {
            var e;
            var { detail: i } = t;
            var o = i.value || {};
            var s = this.deliveryAddress || {};
            var r = ['provinceId', 'cityId', 'districtId'].every((t) => o[t] === s[t]);
            this.s({
                deliveryAddressText: ((e = o), e ? [e.provinceName, e.cityName, e.districtName].join('') : ''),
                deliveryAddress: o
            });
            if (!r && this.ws()) {
                this.$showToast({
                    title: '经营地址已变更，请重新进行定位核验'
                });
            }
        },
        wv(t) {
            this.handleStandardBlur(t);
            if (this.verifiedAddressKey && this.verifiedAddressKey !== this.wr() && this.ws()) {
                this.$showToast({
                    title: '经营地址已变更，请重新进行定位核验'
                });
            }
        },
        ww(e) {
            var { galleryUrl: i, path: s } = (0, o.g)(e);
            this.s(t({}, s, i));
        },
        wx: (0, o._)(function () {
            var that = this;
            return (0, o.f)(
                (0, o.eZ)({
                    sourceType: ['album'],
                    size: 104857600
                }).catch(() => ({})),
                function (e) {
                    if (e.tempFilePath) {
                        return (0, o.f)(
                            (0, s.u)({
                                path: e.tempFilePath,
                                thumbPath: e.thumbTempFilePath
                            }),
                            function (i) {
                                var { url: o, cover: s = '' } = i;
                                if (o) {
                                    that.s({
                                        videoInfo: {
                                            videoUrl: o,
                                            cover: s,
                                            tmpFilePath: e.tempFilePath
                                        }
                                    });
                                }
                            }
                        );
                    }
                }
            );
        }),
        wy() {
            this.s({
                videoInfo: {}
            });
        },
        wz() {
            this.s({
                showVideoGuidePanel: true
            });
        },
        wA() {
            this.s({
                showVideoGuidePanel: false
            });
        },
        wB(t) {
            var { type: e } = (0, o.g)(t);
            var i = 'store' === e;
            this.s({
                showExamplePanel: true,
                exampleTitle: i ? '门头照片示例' : '地址使用证明示例',
                exampleList: i ? n : a
            });
        },
        wC() {
            this.s({
                showExamplePanel: false
            });
        },
        tryGetLocation: (0, o._)(function (t) {
            var { allowAuthorize: e = false } = void 0 === t ? {} : t;
            var that = this;
            that.ur();
            return (0, o.f)((0, o.eU)('scope.userLocation'), function (t) {
                if (false !== t && (e || true === t)) {
                    return (0, o.f)(o.w.getLocation({}).catch(o.e), function (e) {
                        var { latitude: s, longitude: r } = e || {};
                        return (0, o.D)(function () {
                            if (s && r) {
                                that.hasLocation = true;
                                if (true !== t) {
                                    (0, o.g7)();
                                }
                                return (0, o.f)(
                                    (0, o.eV)({
                                        lat: null == e ? void 0 : e.latitude,
                                        lng: null == e ? void 0 : e.longitude,
                                        coord_type: 1,
                                        scene: 'ktt_bussiness_address'
                                    }).catch(o.e),
                                    function (t) {
                                        that.locationId = t || '';
                                    }
                                );
                            }
                        });
                    });
                }
            });
        }),
        wD() {
            var that = this;
            (0, o.g7)();
            this.$addNextShowCallback(
                (0, o._)(function () {
                    that.$showLoading();
                    return (0, o.f)(
                        that
                            .tryGetLocation({
                                allowAuthorize: true
                            })
                            .catch(o.e),
                        function () {
                            that.$hideLoading();
                        }
                    );
                })
            );
            o.w.openSetting();
        },
        wE: (0, o._)(function () {
            var that = this;
            if (!that.verifying) {
                var { deliveryAddress: s, detailAddress: r } = that;
                var { provinceName: a, cityName: n, districtName: c } = s || {};
                if (a) {
                    if (r) {
                        that.verifying = true;
                        return (0, e._)(
                            function () {
                                return (0, o.f)(
                                    that
                                        .tryGetLocation({
                                            allowAuthorize: true
                                        })
                                        .catch(o.e),
                                    function () {
                                        var e = false;
                                        return (0, o.d)(
                                            function () {
                                                if (!that.hasLocation) {
                                                    return (0, o.f)(
                                                        that
                                                            .$showModal({
                                                                content: '请打开定位权限，并确认位于上述经营地址，以完成地址核验',
                                                                cancelText: '取消',
                                                                confirmText: '去打开'
                                                            })
                                                            .catch(o.e),
                                                        function (i) {
                                                            if (null == i ? void 0 : i.confirm) {
                                                                that.wD();
                                                            }
                                                            e = true;
                                                        }
                                                    );
                                                }
                                            },
                                            function (i) {
                                                return e
                                                    ? i
                                                    : (0, o.f)(
                                                          that
                                                              .$showModal({
                                                                  content: '确认位于上述经营地址，以完成地址核验',
                                                                  cancelText: '取消',
                                                                  confirmText: '确认核验'
                                                              })
                                                              .catch(o.e),
                                                          function (e) {
                                                              if (null == e ? void 0 : e.confirm) {
                                                                  if (that.locationId) {
                                                                      that.$showLoading({
                                                                          title: '核验中'
                                                                      });
                                                                      return (0, o.f)(
                                                                          that
                                                                              .$baseRequest({
                                                                                  url: '/api/ktt_gateway/user/mall/address/audit/location/check',
                                                                                  $c: true,
                                                                                  data: {
                                                                                      province_name: a,
                                                                                      city_name: n,
                                                                                      district_name: c,
                                                                                      detail_address: r,
                                                                                      location_id: that.locationId
                                                                                  }
                                                                              })
                                                                              .catch(o.e),
                                                                          function (e) {
                                                                              that.$hideLoading();
                                                                              if (null == e ? void 0 : e.result) {
                                                                                  var { locationCheckStatus: i, distance: s, checkTime: r } = e.result;
                                                                                  that.verifiedAddressKey = that.wr();
                                                                                  that.s({
                                                                                      locationCheckTime: r,
                                                                                      locationCheckStatus: i,
                                                                                      locationCheckDistance: s
                                                                                  });
                                                                                  (i !== d.FAIL && i !== d.UNKNOWN) ||
                                                                                      that
                                                                                          .$showModal({
                                                                                              title: '定位失败',
                                                                                              content: '当前定位距离经营地址较远，请确认已位于经营地址 或 所填经营地址信息是否准确',
                                                                                              showCancel: false,
                                                                                              confirmText: '我知道了'
                                                                                          })
                                                                                          .catch(o.e);
                                                                              }
                                                                          }
                                                                      );
                                                                  }
                                                                  that.$showToast({
                                                                      title: '定位失败，请重试'
                                                                  });
                                                              }
                                                          }
                                                      );
                                            }
                                        );
                                    }
                                );
                            },
                            function (e, o) {
                                that.verifying = false;
                                return (0, i._)(e, o);
                            }
                        );
                    }
                    that.$showToast({
                        title: '请填写详细地址'
                    });
                } else {
                    that.$showToast({
                        title: '请选择所在地区'
                    });
                }
            }
        }),
        wF() {
            this.s({
                agreed: !this.agreed
            });
        },
        wG() {
            var { deliveryAddress: t, detailAddress: e, addressUsageProofList: i, storefrontImgList: s, videoInfo: r, agreed: d, locationCheckStatus: a } = this;
            var n = new o.bN();
            n.add('required', t.provinceName, '请选择所在地区');
            n.add('required', e, '请填写详细地址');
            n.add('required', i.length, '请上传地址使用证明');
            n.add('required', s.length, '请上传门头照片');
            n.add('minLength', s, 2, '请至少上传2张门头照片');
            n.add('required', r.videoUrl, '请上传经营场所视频');
            n.add('required', a, '请定位核验');
            n.add('required', d, '请阅读并同意《实际经营地址承诺函》');
            var c = n.validate();
            return c
                ? (this.$showToast({
                      title: c
                  }),
                  false)
                : this.verifiedAddressKey === this.wr() ||
                      (this.ws(),
                      this.$showToast({
                          title: '经营地址已变更，请重新进行定位核验'
                      }),
                      false);
        },
        wH() {
            var {
                deliveryAddress: t,
                detailAddress: e,
                addressUsageProofList: i,
                storefrontImgList: o,
                videoInfo: s,
                remark: r,
                agreed: d,
                locationCheckDistance: a,
                locationCheckStatus: n,
                locationCheckTime: c
            } = this;
            return {
                province_id: t.provinceId,
                city_id: t.cityId,
                district_id: t.districtId,
                province_name: t.provinceName,
                city_name: t.cityName,
                district_name: t.districtName,
                detail_address: e.trim(),
                storefront_img_list: o.map((t) => t.url).filter(Boolean),
                video_url: s.videoUrl || '',
                video_cover_img_url: s.cover || '',
                address_usage_proof_list: i.map((t) => t.url).filter(Boolean),
                remark: r,
                commitment_signed: d,
                location_check_distance: a || 0,
                location_check_status: n || 0,
                location_check_time: c
            };
        },
        handleSubmit: (0, o._)(function () {
            var that = this;
            if (!that.submitting && that.wG()) {
                var e = that.wH();
                that.s({
                    submitting: true
                });
                that.$showLoading({
                    title: '提交中'
                });
                return (0, o.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/user/mall/address/audit/submit',
                            $c: true,
                            data: {
                                apply_info: e
                            }
                        })
                        .catch(o.e),
                    function (e) {
                        that.$hideLoading();
                        that.s({
                            submitting: false
                        });
                        if (null == e ? void 0 : e.success) {
                            that.$showToast({
                                title: '提交成功'
                            });
                            that.ws();
                            that.s({
                                auditStatus: r.CHECKING,
                                isEdit: false
                            });
                            that.wt();
                        }
                    }
                );
            }
        }),
        wI: (0, o._)(function () {
            var that = this;
            return (0, o.f)(
                that
                    .$showModal({
                        title: '撤销核验申请',
                        content: '撤销后需重新提交核验材料，确认撤销？',
                        confirmText: '确认撤销',
                        cancelText: '再想想'
                    })
                    .catch(o.e),
                function (e) {
                    if (null == e ? void 0 : e.confirm) {
                        that.$showLoading({
                            title: '撤销中'
                        });
                        return (0, o.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_gateway/user/mall/address/audit/cancel',
                                    $c: true,
                                    data: {
                                        audit_id: that.auditId
                                    }
                                })
                                .catch(o.e),
                            function (e) {
                                that.$hideLoading();
                                if (null == e ? void 0 : e.success) {
                                    that.$showToast({
                                        title: '已撤销核验申请'
                                    });
                                    that.ws();
                                    that.s({
                                        isEdit: true,
                                        auditStatus: r.CANCEL
                                    });
                                }
                            }
                        );
                    }
                }
            );
        }),
        wJ: (0, o._)(function () {
            var that = this;
            return (0, o.f)(
                that
                    .$showModal({
                        title: '重新核验',
                        content: '重新核验需重新提交经营地址信息，确认继续？',
                        confirmText: '确认',
                        cancelText: '取消'
                    })
                    .catch(o.e),
                function (e) {
                    if (null == e ? void 0 : e.confirm) {
                        that.ws();
                        that.s({
                            isEdit: true
                        });
                    }
                }
            );
        }),
        wK() {
            (0, o.eA)('https://cd.pddpic.com/upload/ktt/mht/04488c.pdf');
        },
        wL() {
            (0, o.fL)('kttfe_address_verify_faq');
        }
    }
});
</script>
<style>
.b2r {
    align-items: center;
    background: #fff9e4;
    box-sizing: border-box;
    display: flex;
    height: 70rpx;
    justify-content: space-between;
    padding: 14rpx 24rpx;
}
.b2r .b2s {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
}
.b2r .bh3 {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 26rpx;
    width: 136rpx;
}
.b2t {
    background: #fff;
    padding: 40rpx 32rpx;
    text-align: center;
}
.b2t .b2u {
    height: 128rpx;
    margin: 0 auto;
    width: 128rpx;
}
.b2t .b2v {
    color: #151516;
    font-size: 40rpx;
    font-weight: 500;
    line-height: 40rpx;
    margin-top: 40rpx;
}
.b2t .b2w {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 24rpx;
}
.b2x {
    background: #fff;
    margin-top: 26rpx;
    padding: 32rpx;
    position: relative;
}
.b2x .b2y {
    height: 180rpx;
    position: absolute;
    right: -38rpx;
    top: -32rpx;
    width: 180rpx;
}
.b2x .b2z {
    color: #58595b;
    font-size: 30rpx;
    line-height: 30rpx;
}
.b2x .b20 {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 24rpx;
    word-break: break-all;
}
.b2x .b21 {
    column-gap: 26rpx;
    display: flex;
    flex-wrap: wrap;
    margin-top: 24rpx;
    row-gap: 26rpx;
}
.b2x .d- {
    border-radius: 8rpx;
    height: 116rpx;
    overflow: hidden;
    position: relative;
    width: 116rpx;
}
.b2x .d- .ea {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/04dd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 72rpx;
    left: 50%;
    pointer-events: none;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 72rpx;
}
.b2x .vj {
    height: 116rpx;
    width: 116rpx;
}
.b2x .b22 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 24rpx;
}
.b23 {
    background: #fff;
}
.b24 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    min-height: 96rpx;
    padding: 0 32rpx;
}
.b25 {
    align-items: flex-start;
    padding: 26rpx 32rpx;
}
.b26 {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 30rpx;
}
.b25 .b26 {
    margin-right: 40rpx;
}
.b25 .b26,
.b27 {
    line-height: 42rpx;
}
.b27 {
    color: #151516;
    flex: 1;
    font-size: 30rpx;
    min-height: 84rpx;
}
.b28 {
    background-color: rgba(0, 0, 0, 0.08);
    height: 1px;
    margin-left: 32rpx;
}
.ru {
    align-items: center;
    display: flex;
    min-width: 0;
}
.b29 {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
}
.b2_ {
    color: #9c9c9c;
}
.b2-,
.b3a {
    color: #ff6722;
}
.b3b {
    color: #07c160;
}
.b3c {
    background: #fff;
    margin-top: 26rpx;
    padding: 32rpx;
}
.b3c .b3d {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 30rpx;
}
.b3c .b3e {
    margin-top: 24rpx;
}
.b3c .b3f {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
}
.b3c .vq {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 8rpx;
}
.b3c .b3g {
    color: #9c9c9c;
}
.b3h {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.b3i {
    background: #fff;
    margin-top: 24rpx;
}
.b3i .b3j {
    padding: 32rpx;
}
.b3i .b3k {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.b3i .b3l {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.b3i .b3m {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
}
.b3i .b3n {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 16rpx;
}
.b3i .b3o {
    color: var(--theme-color-green, #07c160);
    margin-left: 8rpx;
}
.b3i .b3p {
    margin-top: 24rpx;
}
.b3i .b3q {
    background-color: rgba(0, 0, 0, 0.08);
    height: 1px;
    margin-left: 32rpx;
}
.b3r {
    align-items: center;
    display: flex;
    justify-content: space-between;
    min-height: 96rpx;
    padding: 0 32rpx;
}
.b3r,
.b3s {
    background: #fff;
    margin-top: 24rpx;
}
.b3s {
    margin-bottom: 160rpx;
    padding: 32rpx 32rpx 24rpx;
}
.b3s .b3t {
    line-height: 30rpx;
}
.b3s .b3t,
.b3s .b3u {
    color: #151516;
    font-size: 30rpx;
}
.b3s .b3u {
    line-height: 42rpx;
    margin-top: 16rpx;
    min-height: 96rpx;
    width: 100%;
}
.ha {
    padding: 24rpx 24rpx 0;
}
.ha .b3v {
    align-items: center;
    display: flex;
    justify-content: center;
}
.ha .s2 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-left: 12rpx;
}
.b3w {
    background: #fff;
    box-sizing: border-box;
    height: 60vh;
    padding: 24rpx 32rpx;
}
.b3w .b3x {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
}
.b3w .b3x + .b3x {
    margin-bottom: 24rpx;
}
.b3w .b3x text {
    font-weight: 700;
}
.b3y,
.b3z {
    background: #fff;
}
.b3z {
    box-sizing: border-box;
    height: 70vh;
    padding: 0 32rpx;
}
.b30 {
    margin-top: 24rpx;
}
.b30:last-child {
    padding-bottom: 24rpx;
}
.a4j {
    border-radius: 8rpx;
    width: 100%;
}
</style>
