<template>
    <view>
        <r style="display: contents">
            <el usePlace title="商品编辑"></el>
            <v class="d6z">
                <v class="deb" v-if="rectificationMeasure">
                    <rich-text class="lk" :nodes="rectificationMeasure"></rich-text>
                </v>
                <v class="xe doc">
                    <v class="doh">
                        <v class="boe">
                            商品名称
                            <text class="dok">*</text>
                        </v>
                        <v class="dol">
                            <text>{{ goodsInfo.goodsName.length || 0 }}</text>
                            /120 (建议商品名称不超过28个字)
                        </v>
                    </v>
                    <textarea
                        autoHeight
                        disableDefaultPadding
                        @blur="handleStandardBlur"
                        @input="L"
                        class="d62 cut"
                        :data-maxlength="120"
                        data-maxmessage="名称不能超过120个字符"
                        data-path="goodsInfo.goodsName"
                        maxlength="-1"
                        placeholder="请输入商品名称（商品标题组成：商品描述+规格）"
                        placeholderClass="c"
                        :value="goodsInfo.goodsName"
                    ></textarea>
                </v>
                <li
                    @handleCheck="gw"
                    @select="changeShowSelectCategoryPanel"
                    :canPassQualification="canPassQualification"
                    :checkType="qualificationCheckType"
                    :missingQualificationAuditing="missingQualificationAuditing"
                    :qualificationMsg="qualificationMsg"
                    :showCategoryName="goodsInfo.showCategoryName"
                ></li>
                <lg
                    @changeGoodsPropSelect="gt($event, { tagId: 'goods-property-list' })"
                    :categoryInfo="goodsInfo.categoryInfo"
                    :disabled="goodsInfo.isDroneRegulatedGoods"
                    :goodsPropDataMp="goodsPropDataMp"
                    :goodsPropTemplateList="goodsPropTemplateList"
                    id="goods-property-list"
                ></lg>
                <v @tap.native="handleEditItemClick" class="xe doc">
                    <v class="dog">
                        <v class="doh">
                            <v class="boe">
                                商品图片
                                <text class="dok">*</text>
                            </v>
                            <v class="dol">
                                <text>{{ goodsInfo.galleryUrl.length }}</text>
                                /9 (长按拖拽可调整顺序)
                            </v>
                        </v>
                    </v>
                    <v class="dof">
                        <ee
                            useDefaultUpload
                            @onGalleryUrlChange="handleGalleryUrlChange"
                            :countOneLine="5"
                            :galleryUrl="goodsInfo.galleryUrl"
                            :grap="24"
                            imgClass="doe"
                            itemClass="dod"
                            :itemBorderRadius="6"
                            :itemHeight="118"
                            :itemWidth="118"
                            :length="9"
                            :markInfo="goodsInfo.imageMark"
                        ></ee>
                    </v>
                </v>
                <v @tap.native="handleEditItemClick" class="xe doc">
                    <v class="doh">
                        <v class="boe">商品视频</v>
                        <v class="dol">
                            <text>{{ goodsInfo.videoList.length }}</text>
                            /1
                        </v>
                    </v>
                    <v class="d61">
                        <hv
                            :addHeight="118"
                            :addWidth="118"
                            @add="appendVideoByUnique"
                            @onDelete="handleDeleteVideo"
                            :isPlaying="isPlaying"
                            :itemContent="goodsInfo.videoList[0]"
                            :videoType="2"
                        ></hv>
                    </v>
                </v>
                <v @tap.native="handleEditItemClick" class="xe doc">
                    <v class="doh">
                        <v class="boe">商品描述</v>
                        <v class="dol">
                            <text>{{ goodsInfo.goodsDesc.length || 0 }}</text>
                            /{{ PRODUCT_DES }}
                        </v>
                    </v>
                    <textarea
                        autoHeight
                        disableDefaultPadding
                        @blur="handleStandardBlur"
                        @input="L"
                        class="d62 cut"
                        :data-maxlength="PRODUCT_DES"
                        data-path="goodsInfo.goodsDesc"
                        maxlength="-1"
                        placeholder="请输入商品具体描述"
                        placeholderClass="c"
                        :value="goodsInfo.goodsDesc"
                    ></textarea>
                </v>
            </v>
            <hw @confirm="handleConfirm" okText="确认修改" type="confirm"></hw>
            <lh
                @close="gs"
                @select="gq"
                :categoryInfo="goodsInfo.categoryInfo"
                :categoryScene="categoryScene"
                :show="showSelectCategoryPanel"
                :subActivityType="subActivityType"
            ></lh>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var o = require('../../../c');
var t = require('../../c');
(0, o.f_)({
    pageProperties: t.cL,
    behaviors: [o.s, t.cA],
    initProperties: {},
    data: {
        goodsInfo: {},
        activityType: 0,
        subActivityType: 0,
        collectionActivityNo: '',
        PRODUCT_DES: t.P,
        rectificationMeasure: '',
        categoryScene: 6
    },
    methods: {
        onSign() {
            this.GY();
            this.GX();
        },
        GX() {
            var { violation_id: t, goods_id: i } = this.$query;
            if (t) {
                this.$baseRequest({
                    url: '/api/ktt_gateway/punish/query/punish_list',
                    $c: true,
                    data: {
                        id: t,
                        goods_id: i
                    }
                })
                    .then((t) => {
                        var i = (0, o.k)(t, 'result.punishInfoVolist.0.rectificationMeasure');
                        this.s({
                            rectificationMeasure: i
                        });
                    })
                    .catch(o.e);
            }
        },
        GY: (0, o._)(function () {
            var that = this;
            var { collection_activity_no: e, goods_id: a } = that.$query;
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/violation_governance/blocked_goods_edit/query_edit_info',
                        $c: true,
                        $e: true,
                        data: {
                            activity_no: e,
                            goods_id: a
                        }
                    })
                    .catch(
                        (0, o._)(function (t) {
                            var { errorMsg: i } = t || {};
                            return (0, o.f)(
                                (0, o.aj)({
                                    title: i || '请稍后再试～'
                                }),
                                function () {
                                    (0, o.dy)();
                                }
                            );
                        })
                    ),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { goodsInfoWithSkuVo: a, groupInfo: s } = e.result;
                        console.log('goodsInfoWithSkuVo', a, e.result);
                        var { activityType: d, subActivityType: r, activityNo: n } = s || {};
                        var c = (0, t.p)(a, {
                            isModify: true,
                            activityType: d
                        });
                        that.s({
                            goodsInfo: c,
                            goodsPropDataMp: (0, o.k)(c, 'goodsPropDataMp') || {},
                            activityType: d,
                            subActivityType: r,
                            collectionActivityNo: n
                        });
                        that.gp(null == c ? void 0 : c.categoryInfo);
                    }
                }
            );
        }),
        changeShowSelectCategoryPanel() {
            var { goodsInfo: o } = this;
            o.isDroneRegulatedGoods
                ? this.$showToast({
                      title: '该商品发布后不支持修改品类与基本信息'
                  })
                : this.s({
                      showSelectCategoryPanel: true
                  });
        },
        handleGalleryUrlChange(t) {
            var { galleryUrl: i } = (0, o.g)(t);
            this.s({
                'goodsInfo.galleryUrl': i
            });
        },
        appendVideoByUnique(t) {
            var { url: i, localCover: e, tmpFilePath: a } = (0, o.g)(t);
            this.s({
                'goodsInfo.videoList': [
                    {
                        videoUrl: i,
                        localCover: e,
                        tmpFilePath: a
                    }
                ]
            });
        },
        handleDeleteVideo() {
            this.s({
                'goodsInfo.videoList': [],
                isPlaying: false
            });
        },
        validateGoodsSuccess() {
            var {
                goodsInfo: { goodsName: i, goodsDesc: e, galleryUrl: a, categoryInfo: s },
                activityType: d
            } = this;
            var r = new o.bN();
            r.add('required', i, '请填写商品名称');
            r.add('maxLength', i, 120, '商品名称最大长度不能超过120个字符');
            if (d !== o.cm.DISTRIBUTION_HELPER) {
                r.add('required', null == s ? void 0 : s.catId, '请选择商品品类');
            }
            r.add('required', a.length, '请上传商品图片');
            r.add('maxLength', a, 9, '请最多上传9张商品图片');
            this.gv(r);
            if (e) {
                r.add('maxLength', e, t.P, '商品描述最大不能超过' + t.P + '个字符');
            }
            var n = r.validate();
            return (
                !n ||
                (this.$showToast({
                    title: n
                }),
                false)
            );
        },
        handleConfirm: (0, o._)(function () {
            var that = this;
            if (that.validateGoodsSuccess() && that.validateQualification()) {
                var { goodsInfo: i, collectionActivityNo: e } = that;
                var { goodsId: a, goodsName: s, goodsDesc: d, galleryUrl: r, categoryInfo: n, videoList: c } = i || {};
                if (that.hasEditCategory) {
                    that.gr();
                }
                var l = that.getSubmitGoodsPropertyList();
                that.$showLoading();
                return (0, o.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/violation_governance/blocked_goods_edit/submit_edit',
                            $c: true,
                            $s: true,
                            $e: true,
                            data: {
                                activityNo: e,
                                goodsId: a,
                                goodsName: s,
                                goodsDesc: d,
                                goodsImageUrlList: (r || []).map((o) => o.url),
                                videoList: c,
                                catId: null == n ? void 0 : n.catId,
                                goodsPropertyList: l
                            }
                        })
                        .catch((o) => {
                            var { errorCode: i, errorMsg: e } = o;
                            440002 === i
                                ? that.$showModal({
                                      content: e,
                                      showCancel: false
                                  })
                                : that.$showToast({
                                      title: e
                                  });
                        }),
                    function (i) {
                        var { commitId: d, checkStatus: r, checkMessage: n, failGoodsId: c } = (null == i ? void 0 : i.result) || {};
                        if (d) {
                            return (0, o.f)(
                                that
                                    .batchPollingStatus({
                                        activityNo: e,
                                        goodsId: a,
                                        pollingTimes: 1,
                                        commitId: d
                                    })
                                    .catch(o.e),
                                function () {
                                    that.$hideLoading();
                                }
                            );
                        }
                        that.$hideLoading();
                        if (3 === r) {
                            var l = (0, o.eR)(s, 10);
                            var g = c ? '商品ID：' + c + '，' : '';
                            that.$showModal({
                                content: '【' + g + '商品名称：' + l + '】' + n,
                                showCancel: false
                            });
                        }
                    }
                );
            }
        }),
        batchPollingStatus: (0, o._)(function (t) {
            var { activityNo: i, goodsId: e, commitId: a, pollingTimes: s } = t;
            var that = this;
            var { goodsName: r } = that.goodsInfo || {};
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/violation_governance/blocked_goods_edit/query_status',
                        $c: true,
                        $s: true,
                        data: {
                            activityNo: i,
                            goodsId: e,
                            commitId: a
                        }
                    })
                    .catch(o.e),
                function (t) {
                    if (null == t ? void 0 : t.result) {
                        var { checkStatus: n, checkMessage: c, failGoodsId: l } = t.result;
                        return (0, o.D)(function () {
                            return 1 === n
                                ? (0, o.f)((0, o.cP)(1000), function () {
                                      return (0, o.a8)(
                                          that.batchPollingStatus({
                                              activityNo: i,
                                              goodsId: e,
                                              commitId: a,
                                              pollingTimes: s + 1
                                          })
                                      );
                                  })
                                : (0, o.D)(function () {
                                      if (2 === n) {
                                          that.$hideLoading();
                                          return (0, o.f)(
                                              (0, o.aj)({
                                                  title: '编辑商品审核中，请于两个工作日后查看最新处罚状态'
                                              }),
                                              function () {
                                                  (0, o.dy)();
                                              }
                                          );
                                      }
                                      if (3 === n) {
                                          var t = (0, o.eR)(r, 10);
                                          var i = l ? '商品ID：' + l + '，' : '';
                                          that.$hideLoading();
                                          that.$showModal({
                                              content: '【' + i + '商品名称：' + t + '】' + c,
                                              showCancel: false
                                          });
                                      }
                                  });
                        });
                    }
                    that.$hideLoading();
                }
            );
        })
    }
});
</script>
<style>
.d6z {
    background: #fff;
    margin-bottom: 16rpx;
}
.d6z .deb {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.xe {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
    min-height: 96rpx;
    padding: 24rpx 32rpx;
    position: relative;
}
.xe.doc {
    display: block;
    padding: 32rpx;
}
.xe.doc .dod,
.xe.doc .doe {
    height: 118rpx;
    width: 118rpx;
}
.xe.doc .dof {
    margin-top: 44rpx;
}
.xe.doc .d61 {
    margin-top: 24rpx;
}
.xe .dog {
    justify-content: space-between;
}
.xe .boe,
.xe .dog,
.xe .doh {
    align-items: center;
    display: flex;
}
.xe .boe {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 42rpx;
    width: 176rpx;
}
.xe .boe .dok {
    color: #ff6722;
}
.xe .dol {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.xe .d62,
.xe .dol text {
    color: #58595b;
}
.xe .d62 {
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
    white-space: pre-wrap;
    width: 100%;
    word-break: break-all;
}
.xe .cut {
    max-height: 376rpx;
}
.xe .c {
    color: #9c9c9c;
}
</style>
