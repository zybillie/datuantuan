<template>
    <view>
        <r style="display: contents">
            <el usePlace title="本团素材"></el>
            <v @touchend.native="$onPageViewTouchEnd" :class="'ee2 ' + (onlyShareBtn && selectTabKey === TAB_MAP.TIMELINE ? 'qz' : '')">
                <v class="gr">
                    <v>素材仅团长可见，批量分享功能需在快团团App使用</v>
                </v>
                <do
                    halfBetween
                    showPop
                    @onTabSelect="handleChangeTab"
                    :height="96"
                    normalFont="ee5"
                    :selectTabKey="selectTabKey"
                    :showCnt="false"
                    :tabs="tabs"
                    :tabsMap="tabsMap"
                    v-if="!isloading && momentsInfoList.length"
                ></do>
                <e useNew log="7436778" v-if="selectTabKey === TAB_MAP.TIMELINE" v-for="(item, index) in momentsInfoList" :key="index">
                    <v class="ch3">
                        <j externalClass="h" :src="item.isSelf ? userInfoVo.avatar : parentUserInfoVo.avatar"></j>
                        <v class="gn">
                            <v class="j2">{{ item.isSelf ? userInfoVo.nickName : parentUserInfoVo.nickName }}</v>
                            <ne
                                :activityNo="activityNo"
                                @sceneTagChange="handleSceneTagChange"
                                :index="index"
                                :item="item.tag"
                                :materialId="item.id"
                                :readonly="false"
                                :unfold="index === 0 && showSceneTagSwitch"
                                :upArrow="index === momentsInfoList.length - 1 && index > 0"
                                writableExternalClass="ee6"
                                v-if="item.isOwner"
                            ></ne>
                            <v @longpress.native="handleCopy($event, { index })" :class="'ee8 ' + (item.showAll || !item.showOpenBtn ? '' : 'ee9')" :data-index="index">
                                <v class="ee7" :style="'width: ' + (widthUtil.calcSceneTagSelectWidth(item.tag) + 8) + 'rpx !important;'" v-if="item.isOwner"></v>
                                <ne
                                    readonly
                                    :activityNo="activityNo"
                                    @sceneTagChange="handleSceneTagChange"
                                    :index="index"
                                    :item="item.tag"
                                    :materialId="item.id"
                                    :upArrow="index === momentsInfoList.length - 1 && index > 0"
                                    v-if="!item.isOwner && !(!item.hasTrans && !item.tag) && item.tag !== 0"
                                ></ne>
                                {{ item.content }}
                                <v
                                    @tap.native="handleCopy($event, { index })"
                                    class="ga"
                                    :data-index="index"
                                    v-if="((item.showOpenBtn && item.showAll) || !item.showOpenBtn) && !!item.content.length"
                                >
                                    复制
                                </v>
                            </v>
                            <v @tap.native="handleShowAll($event, { index })" class="ee_" :data-index="index" v-if="item.showOpenBtn">{{ item.showAll ? '收起' : '全文' }}</v>
                            <nd
                                @handlePreview="handlePreview"
                                @handleSelect="handleSelect"
                                :index="index"
                                :momentsResourceList="item.momentsResourceList"
                                :selectedMap="selectedMap"
                                :showSelect="false"
                            ></nd>
                            <v class="cxm">
                                <v class="left">
                                    <v @tap.native="handleShowOp($event, { index })" class="dlp" :data-index="index" v-if="isOwner"></v>
                                    <bq arrowClass="oe" @close="handleCloseRemove" popoverClass="of" v-if="item.showRemove">
                                        <v @tap.native.stop.prevent="doNothing" class="og">
                                            <v @tap.native.stop.prevent="handleRemove($event, { id: item.id })" class="oh" :data-id="item.id">移除素材</v>
                                        </v>
                                    </bq>
                                </v>
                                <v class="right">
                                    <block v-if="!item.isOwner || !item.isSelf">
                                        <v class="btn efa" v-if="item.hasTrans">已转存至为我的</v>
                                        <v @tap.native="handleTransform($event, { index })" class="btn ee-" :data-index="index" v-else>转存为我的</v>
                                    </block>
                                    <v
                                        @tap.native="handleSave($event, { content: item.content, index })"
                                        class="btn bvv"
                                        :data-content="item.content"
                                        :data-index="index"
                                        v-if="item.momentsResourceList.length"
                                    >
                                        转发到朋友圈
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </e>
                <e useNew log="7436774" v-if="selectTabKey === TAB_MAP.SOCIAL">
                    <v class="acj">
                        <v
                            @tap.native="handleMediaPreview($event, { index, item })"
                            class="d-"
                            :data-index="index"
                            :data-item="item"
                            v-for="(item, index) in mediaUtil.transformMoments2Media(momentsInfoList)"
                            :key="index"
                        >
                            <g
                                lazyLoad
                                :errorSrc="DEFAULT_GOODS_IMGS"
                                :externalClass="index === 0 && !hasImgMaskClicked ? 'k3' : ''"
                                externalStyle="width:100%;height:100%;"
                                mode="aspectFit"
                                resizeWidth="246"
                                :src="item.poster || item.coverUrl || item.url"
                            ></g>

                            <v class="eeh" v-if="item.tag">{{ SCENE_TAG_MAP[item.tag] }}</v>

                            <v class="aod" v-if="item.type === 1"></v>

                            <v class="vl" v-if="item.choose"></v>

                            <v class="efj" v-else-if="item.disable"></v>

                            <v
                                @tap.native.stop.prevent="handleChoose($event, { index, item, log: '5896493' })"
                                class="efi"
                                :data-index="index"
                                :data-item="item"
                                data-log="5896493"
                            >
                                <v class="cto cgx" v-if="selectedMap[item.poster || item.url]">{{ selectedMap[item.poster || item.url].no || 0 }}</v>
                                <v class="cto" v-else></v>
                            </v>
                        </v>
                    </v>
                </e>
            </v>
            <m8
                enableWXPreview
                @close="setDataBooleanChange($event, { path: 'showMediaPreviewer' })"
                :current="previewIndex"
                data-path="showMediaPreviewer"
                :sources="previewMedias"
                v-if="showMediaPreviewer"
            ></m8>
            <v class="ac0" v-if="isloading">
                <v class="aqg"></v>
            </v>
            <v class="ee1" v-if="!isloading && !momentsInfoList.length">
                <bw hintText="暂无素材"></bw>
            </v>
            <v class="tt" v-if="!isloading && !mediaUtil.transformMoments2Media(momentsInfoList).length && selectTabKey === TAB_MAP.SOCIAL && momentsInfoList.length">
                <bw hintText="暂无社群素材"></bw>
            </v>
            <block v-if="(!isloading || activityNo) && !(onlyShareBtn && selectTabKey === TAB_MAP.TIMELINE)">
                <hw
                    @cancel="handleAdd"
                    @confirm="handleSaveImg"
                    cancelClass="ee3"
                    cancelText="添加/修改素材"
                    confirmClass="ee4"
                    :okDisable="!selectedLen"
                    :okText="'分享到微信群(已选' + (selectedLen || 0) + ')'"
                    type="cancel-confirm"
                    v-if="isOwner && selectTabKey === TAB_MAP.SOCIAL && !onlyShareBtn && momentsInfoList.length"
                ></hw>
                <hw
                    @confirm="handleSaveImg"
                    :okDisable="!selectedLen"
                    :okText="'分享到微信群(已选' + (selectedLen || 0) + ')'"
                    type="confirm"
                    v-else-if="(onlyShareBtn && selectTabKey === TAB_MAP.SOCIAL) || !isOwner"
                ></hw>
                <hw @cancel="handleAdd" cancelText="添加/修改素材" type="cancel" v-else></hw>
            </block>
            <c showClose @close="handleSceneTagIntroduceDialogClose" v-if="showSceneTagIntroduceDialog">
                <v class="efb">
                    <v class="t">设置场景标签，更好利用素材内容</v>
                    <a src="wx/2545" vClass="dd"></a>
                    <e useNew log="6691887">
                        <v @tap.native="handleSceneTagIntroduceDialogClick" class="btn">立即查看</v>
                    </e>
                </v>
            </c>
            <c @close="handleSaveSuccessPanelClose" :showClose="false" v-if="showSaveSuccessPanel">
                <v class="efc">
                    <a src="wx/af86" vClass="apm"></a>
                    <v class="t">素材保存成功，快去发朋友圈</v>
                    <v class="a_-">文案已复制，图片已保存至相册</v>
                    <e useNew @tap.native="handleSaveSuccessPanelClose" log="6691887">
                        <v class="btn" slot="body">我知道了</v>
                    </e>
                </v>
            </c>
            <p @close="closePanel" :show="showPanel" title="添加素材" titleStyle="background: #151516;border-bottom:none;">
                <v class="efd" slot="body">
                    <v class="lq">素材仅【团长本人】【团长的帮卖团长】可见，团员不可见</v>
                    <v @tap.native="handleItemTap($event, { idx: index })" class="efe" :data-idx="index" v-for="(item, index) in menuList" :key="index">
                        <v class="eff">
                            <a :src="item.icon" vClass="efg"></a>
                            <v class="dop">
                                <v class="efh">{{ item.name }}</v>
                                <v class="dl">{{ item.desc }}</v>
                            </v>
                        </v>

                        <v class="d"></v>
                    </v>
                    <t></t>
                </v>
            </p>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var n = require('../../$/a1');
var s = require('../../c');
var o = require('../../$/j');
var l = require('../../$/kk');
var r = require('../../$/at');
var c = require('../../$/ha');
var h = require('../../$/hd');
var d = {
    url: '/api/ktt_gateway/moments/remove_parent_moments',
    $c: true,
    $s: true,
    $e: true
};
var m = [
    {
        name: '从本团生成素材',
        icon: (0, a.u)('wx/7110'),
        desc: '从本团内容选择图片和文案生成素材',
        url: a.L.xcAddByActivity,
        track: r.F.FROM_CAPTAIN
    },
    {
        name: '从本地添加',
        icon: (0, a.u)('wx/241e'),
        desc: '从本地直接上传图/文/视频',
        url: a.L.xcAddMaterial,
        track: r.F.UPLOAD_MATERIAL
    }
];
var u = 6543597;
var g = 6543421;
var v = function (e, a) {
    if (void 0 === a) {
        a = {};
    }
    var i = (0, s.f)(e);
    var { content: o } = i;
    return t(
        t({}, i),
        {},
        {
            showOpenBtn: (0, n.g)(o, 96).length !== o.length,
            showAll: false,
            showRemove: false
        },
        a
    );
};
var I = 'timeline';
var f = {
    SOCIAL: {
        formatName: '社群素材',
        tabKey: 'social',
        log: '7436774'
    },
    TIMELINE: {
        formatName: '发朋友圈素材',
        tabKey: I,
        popText: '有文案',
        log: '7436778'
    }
};
(0, i.p)({
    mixins: [a.hh],
    pageProperties: {
        page_sn: '112335',
        page_name: 'ktt_activity_featured_material'
    },
    data: {
        momentsInfoList: [],
        selectedMap: {},
        activityNo: '',
        isOwner: true,
        userInfoVo: {},
        parentUserInfoVo: {},
        isloading: true,
        removeIndex: -1,
        xcSenceTagSettingList: [],
        showSceneTagIntroduceDialog: false,
        showPanel: false,
        menuList: m,
        tabsMap: e(e({}, f.SOCIAL.tabKey, f.SOCIAL), f.TIMELINE.tabKey, f.TIMELINE),
        TAB_MAP: {
            SOCIAL: f.SOCIAL.tabKey,
            TIMELINE: f.TIMELINE.tabKey
        },
        SCENE_TAG_MAP: h.S,
        tabs: [f.SOCIAL.tabKey, f.TIMELINE.tabKey],
        selectTabKey: I,
        DEFAULT_GOODS_IMGS: a.ar,
        hasImgMaskClicked: true
    },
    handleChangeTab(e) {
        var { value: t, log: i } = (0, a.g)(e);
        this.setData({
            selectTabKey: t
        });
        a.w.setStorage({
            key: '1',
            data: t
        });
        this.$click({
            page_el_sn: i
        });
    },
    initHasImgMaskClicked() {
        a.w
            .getStorage({
                key: '2'
            })
            .then((e) => {
                this.setData({
                    hasImgMaskClicked: e
                });
            })
            .catch(() => {
                this.setData({
                    hasImgMaskClicked: false
                });
                a.w.setStorage({
                    key: '2',
                    data: false
                });
            });
    },
    initActiveTab() {
        var { active_tab: e } = this.$query;
        if (e) {
            this.setData({
                selectTabKey: e
            });
            a.w.setStorage({
                key: '1',
                data: e
            });
        } else {
            a.w
                .getStorage({
                    key: '1'
                })
                .then((e) => {
                    this.setData({
                        selectTabKey: (null == e ? void 0 : e.data) || I
                    });
                })
                .catch(() => {
                    this.setData({
                        selectTabKey: I
                    });
                    a.w.setStorage({
                        key: '1',
                        data: I
                    });
                });
        }
    },
    onLoad: (0, a._)(function () {
        var that = this;
        that.initHasImgMaskClicked();
        that.initActiveTab();
        var { collection_activity_no: t, show_create_xc_panel: i, only_share_btn: n } = that.$query;
        that.setData({
            activityNo: t,
            onlyShareBtn: n
        });
        var { init_with_none_material: s } = that.$query;
        that.loadMomentsDetailWithKtt(!!s).then(
            (0, a._)(function (t) {
                var { xcSenceTagSettingList: n = [], momentsInfoList: s = [] } = t;
                if (n.length > 0) {
                    a.w
                        .getStorage({
                            key: 'hasXcSceneTagShown'
                        })
                        .then((t) => {
                            var { data: i } = t;
                            i ||
                                (that.setData({
                                    showSceneTagIntroduceDialog: true
                                }),
                                a.w.setStorage({
                                    key: 'hasXcSceneTagShown',
                                    data: true
                                }));
                        })
                        .catch(() => {
                            that.setData({
                                showSceneTagIntroduceDialog: true
                            });
                            a.w.setStorage({
                                key: 'hasXcSceneTagShown',
                                data: true
                            });
                        });
                }
                return (0, a.D)(function () {
                    if (0 === s.length) {
                        return (0, a.D)(function () {
                            if (i) {
                                return (0, a.A)(c.g, function (t) {
                                    that.setData({
                                        menuList: t,
                                        showPanel: true
                                    });
                                });
                            }
                        });
                    }
                });
            })
        );
        that.$addNextShowCallback(() => {
            var { momentsInfoList: t } = that;
            var a = s && !t.length;
            that.loadMomentsDetailWithKtt(!!a);
            that.initActiveTab();
        });
        return (0, a.f)();
    }),
    closePanel() {
        this.setData({
            showPanel: false
        });
    },
    handleItemTap(e) {
        var { idx: t } = (0, a.g)(e);
        var { menuList: i, activityNo: n } = this;
        var { url: s, track: o } = i[t];
        if (s === a.L.xcTimelineMaterial && this.$currentPage) {
            this.$currentPage.$eventChannel.emitPromise(40, {
                isLibraryStyle: true
            });
        }
        this.$addNextShowCallback(() => {
            var { init_with_none_material: e } = this.$query;
            var { momentsInfoList: t } = this;
            var a = e && !t.length;
            this.loadMomentsDetailWithKtt(!!a);
        });
        this.closePanel();
        (0, a.O)({
            url: s,
            params: {
                collection_activity_no: n
            }
        });
        this.$click({
            page_el_sn: o
        });
    },
    loadMomentsDetailWithKtt: (0, a._)(function (e) {
        if (void 0 === e) {
            e = false;
        }
        var that = this;
        that.setData({
            isloading: true
        });
        return (0, a.f)(
            that
                .$baseRequest(
                    t(
                        t({}, l.q),
                        {},
                        {
                            data: {
                                activityNo: that.activityNo,
                                recursive: false,
                                needParent: true
                            }
                        }
                    )
                )
                .catch(a.e),
            function (t) {
                var { result: a } = t || {};
                that.setData({
                    isloading: false
                });
                if (!a) {
                    return {};
                }
                var { momentsInfoList: n = [], userInfoVo: s = {}, parentGroupMomentsList: l = [], parentUserInfoVo: r = {}, isOwner: c } = a;
                var h =
                    null == n
                        ? void 0
                        : n.map((e) =>
                              v(e, {
                                  isSelf: true
                              })
                          );
                var d =
                    null == l
                        ? void 0
                        : l.map((e) =>
                              v(e, {
                                  isSelf: false
                              })
                          );
                var m = h.filter(o.i);
                var u = h.concat(d);
                that.setData({
                    momentsInfoList: u,
                    xcSenceTagSettingList: m,
                    userInfoVo: s,
                    isOwner: c,
                    parentUserInfoVo: r,
                    showSceneTagSwitch: e && u.length > 0
                });
                return {
                    momentsInfoList: u,
                    xcSenceTagSettingList: m,
                    userInfoVo: s,
                    isOwner: c,
                    parentUserInfoVo: r,
                    showSceneTagSwitch: e && u.length > 0
                };
            }
        );
    }),
    handleShowOp(t) {
        var { index: i } = (0, a.g)(t);
        this.$impr({
            page_el_sn: u
        });
        this.setData(e(e({}, 'momentsInfoList[' + i + '].showRemove', true), 'removeIndex', i));
    },
    handleCloseRemove() {
        var { removeIndex: t } = this;
        t < 0 || this.setData(e(e({}, 'momentsInfoList[' + t + '].showRemove', false), 'removeIndex', -1));
    },
    onPageScroll() {
        this.handleCloseRemove();
    },
    doNothing() {},
    mapMomentsWithKtt: (0, a._)(function (e, i, n) {
        return (0, a.f)(
            this.$baseRequest(
                t(
                    t({}, s.m),
                    {},
                    {
                        noErrorToast: n,
                        data: {
                            activityNo: e,
                            momentsIdList: i
                        }
                    }
                )
            ).catch(a.e),
            function (e) {
                return e || {};
            }
        );
    }),
    handleRemove: (0, a._)(function (e) {
        var that = this;
        that.$click({
            page_el_sn: u
        });
        var { id: n } = (0, a.g)(e);
        var { activityNo: s, momentsInfoList: o } = that;
        var l = o.find((e) => (null == e ? void 0 : e.id) === n);
        var r = o.filter((e) => e.id !== n);
        var c = o.filter((e) => e.id !== n && e.isSelf).map((e) => e.id);
        (0, a.i)();
        var h = null;
        return (0, a.d)(
            function () {
                return (null == l ? void 0 : l.isOwner)
                    ? (0, a.f)(that.mapMomentsWithKtt(s, c), function (e) {
                          h = e;
                      })
                    : (0, a.f)(
                          (function (e, i) {
                              return (0, a.b)(
                                  t(
                                      t({}, d),
                                      {},
                                      {
                                          data: {
                                              parentsMomentsIds: i,
                                              activityNo: e
                                          }
                                      }
                                  )
                              );
                          })(s, [n]),
                          function (e) {
                              h = e;
                          }
                      );
            },
            function () {
                (0, a.j)();
                if (h.success) {
                    that.$showToast({
                        title: '素材已移除'
                    });
                    that.setData({
                        momentsInfoList: r,
                        removeIndex: -1
                    });
                }
            }
        );
    }),
    handleTransform: (0, a._)(function (i) {
        var n;
        var that = this;
        that.$click({
            page_el_sn: 6543596
        });
        var { activityNo: l, momentsInfoList: r } = that;
        var { index: c } = (0, a.g)(i);
        var { id: h, tag: d } = r[c] || {};
        (0, a.i)();
        return (0, a.f)(
            that
                .$baseRequest(
                    t(
                        t({}, s.t),
                        {},
                        {
                            data: {
                                momentsId: h,
                                commitId: (0, a.hH)(),
                                activityNo: l,
                                tag: d
                            }
                        }
                    )
                )
                .catch(a.e),
            function (t) {
                t = t || {};
                return (0, a.D)(function () {
                    if (t.success) {
                        that.setData(e({}, 'momentsInfoList[' + c + '].hasTrans', true));
                        that.$showToast({
                            title: '转存成功，用快团团App一键分享更便捷'
                        });
                        return (0, a.D)(function () {
                            if (that.isOwner && !l) {
                                var i = null === (n = t.result) || void 0 === n ? void 0 : n.momentsId;
                                var s = r
                                    .filter((e) => ((null == e ? void 0 : e.hasMapped) || (null == e ? void 0 : e.isOwner)) && (null == e ? void 0 : e.id) !== h)
                                    .map((e) => (null == e ? void 0 : e.id))
                                    .concat(i ? [i] : []);
                                return (0, a.f)(that.mapMomentsWithKtt(l, s, true), function (t) {
                                    if ((t = t || {}).success) {
                                        that.setData(e(e({}, 'momentsInfoList[' + c + '].hasMapped', true), 'momentsInfoList[' + c + '].newId', i));
                                    }
                                });
                            }
                        });
                    }
                });
            }
        );
    }),
    handleSave(e) {
        this.$click({
            page_el_sn: 6543427
        });
        var { index: t, content: i } = (0, a.g)(e);
        var n = (0, a.k)(this.momentsInfoList, t + '.momentsResourceList') || [];
        (0, a.P)({
            data: i
        }).catch(a.e);
        (0, a.eH)({
            list: n.map((e) => {
                var { url: t, type: a } = e;
                return {
                    url: t,
                    isVideo: 1 === a,
                    needDownload: true
                };
            }),
            successToast: '保存成功，快去发朋友圈吧',
            noSuccessToast: true
        }).then((e) => {
            if (e) {
                this.showSuccessPanel();
            }
        });
    },
    showSuccessPanel() {
        this.setData({
            showSaveSuccessPanel: true
        });
    },
    handleSaveSuccessPanelClose() {
        this.setData({
            showSaveSuccessPanel: false
        });
    },
    handleSelect(e) {
        var { index: t, idx: i } = (0, a.g)(e);
        var { selectedMap: n, momentsInfoList: s } = this;
        var o = (0, a.k)(s, t + '.momentsResourceList.' + i) || {};
        var { url: l } = o;
        n[l] ? delete n[l] : (n[l] = o);
        this.setData({
            selectedMap: n,
            selectedLen: Object.keys(n).length
        });
    },
    handleChoose(e) {
        var { item: t } = (0, a.g)(e);
        var { selectedMap: i } = this;
        var { url: n } = t;
        if (i[n]) {
            var s = i[n].no;
            delete i[n];
            Object.keys(i).forEach((e) => {
                var t = i[e].no;
                i[e].no = t > s ? t - 1 : t;
            });
        } else {
            t.no = Object.keys(i).length + 1;
            i[n] = t;
        }
        this.setData({
            selectedMap: i,
            selectedLen: Object.keys(i).length
        });
    },
    handleSaveImg() {
        var { selectTabKey: e, selectedMap: t } = this;
        switch (e) {
            case f.SOCIAL.tabKey:
                this.$click({
                    page_el_sn: 7436773
                });
                break;
            case f.TIMELINE.tabKey:
                this.$click({
                    page_el_sn: 7436776
                });
                break;
            default:
                this.$click({
                    page_el_sn: 6543426
                });
        }
        var i = Object.keys(t)
            .filter((e) => t[e])
            .map((e) => {
                var { url: a, type: i } = t[e];
                return {
                    url: a,
                    isVideo: 1 === i,
                    needDownload: true
                };
            });
        i.length
            ? (0, a.eH)({
                  list: i,
                  successToast: '图片已保存至相册，快去微信分享吧',
                  androidShow: true
              })
            : this.$showToast({
                  title: '请选择需保存图/视频'
              });
    },
    handleAdd() {
        this.$click({
            page_el_sn: 6543428
        });
        var { momentsInfoList: e, activityNo: t } = this;
        this.$eventChannel.emitPromise(40, {
            timelineMaterialIdList: e
                .filter((e) => (null == e ? void 0 : e.isSelf) || (null == e ? void 0 : e.hasMapped))
                .map((e) => ((null == e ? void 0 : e.hasMapped) && (null == e ? void 0 : e.newId) ? e.newId : e.id)),
            transferMoments: false,
            notRelated: true
        });
        var { init_with_none_material: i } = this.$query;
        this.$addNextShowCallback(() => {
            var { momentsInfoList: e } = this;
            var t = i && !e.length;
            this.loadMomentsDetailWithKtt(!!t);
        });
        (0, a.O)({
            url: a.L.xcTimelineMaterial,
            params: {
                collection_activity_no: t,
                init_with_none_material: i
            }
        });
    },
    handleShowAll(t) {
        this.$click({
            page_el_sn: 6543420
        });
        var { index: i } = (0, a.g)(t);
        this.setData(e({}, 'momentsInfoList[' + i + '].showAll', !this.momentsInfoList[i].showAll));
    },
    handlePreview() {
        this.$click({
            page_el_sn: g
        });
    },
    handleMediaPreview(e) {
        var { item: i } = (0, a.g)(e);
        this.$click({
            page_el_sn: g
        });
        this.setData({
            showMediaPreviewer: true,
            previewIndex: 0,
            previewMedias: [
                t(
                    t({}, i),
                    {},
                    {
                        type: 1 === (null == i ? void 0 : i.type) ? 'video' : 'image',
                        poster: (null == i ? void 0 : i.poster) || (null == i ? void 0 : i.coverUrl)
                    }
                )
            ],
            hasImgMaskClicked: true
        });
        a.w.setStorage({
            key: '2',
            data: true
        });
    },
    handleCopy(e) {
        var { index: t } = (0, a.g)(e);
        (0, a.P)({
            data: this.momentsInfoList[t].content
        });
    },
    handleSceneTagIntroduceDialogClose() {
        this.setData({
            showSceneTagIntroduceDialog: false
        });
    },
    handleSceneTagIntroduceDialogClick(e) {
        this.standardLogClick(e);
        var { init_with_none_material: t } = this.$query;
        (0, a.O)({
            url: a.L.xcSceneTagIntroduce,
            params: {
                go_setting: 1,
                activityNo: this.activityNo,
                init_with_none_material: t
            }
        });
        this.setData({
            showSceneTagIntroduceDialog: false
        });
    },
    handleSceneTagChange(e) {
        var { index: i, tag: n } = (0, a.g)(e);
        var { momentsInfoList: s } = this;
        var o = s.map((e, a) =>
            a === i
                ? t(
                      t({}, e),
                      {},
                      {
                          tag: n
                      }
                  )
                : e
        );
        this.setData({
            momentsInfoList: o
        });
    }
});
</script>
<style>
@charset "UTF-8";
.ga {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    bottom: 4rpx;
    color: #58595b;
    display: inline-block;
    font-size: 24rpx;
    font-weight: 400;
    height: 36rpx;
    line-height: 32rpx;
    position: relative;
    text-align: center;
    width: 72rpx;
}
.ee1,
.tt {
    min-height: 50vh;
    position: relative;
}
.ee1 {
    padding-top: 64rpx;
}
.ee2 {
    padding-bottom: 24rpx;
}
.qz {
    padding-bottom: env(safe-area-inset-bottom) !important;
}
.ee3 {
    width: 272rpx !important;
}
.ee4 {
    width: 406rpx !important;
}
.ee5 {
    color: #58595b !important;
    font-weight: 400 !important;
}
.gr {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
@keyframes loading-animation-activityFeaturedMaterial {
    0% {
        transform: rotateZ(0deg);
    }
    100% {
        transform: rotateZ(1turn);
    }
}
.ac0 {
    align-items: center;
    display: flex;
    justify-content: center;
    width: 100%;
}
.aqg {
    animation: loading-animation-activityFeaturedMaterial 1s linear 0s infinite;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3690.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 60rpx;
    margin: 0.18rpx 0 0.13rpx;
    width: 60rpx;
}
.ch3 {
    align-items: flex-start;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx 0 32rpx 32rpx;
}
.ch3 .h {
    border-radius: 8rpx;
    height: 84rpx;
    width: 84rpx;
}
.ch3 .gn {
    padding-left: 16rpx;
    width: 100%;
}
.ch3 .gn .j2 {
    color: #151516;
    font-size: 34rpx;
    line-height: 44rpx;
    width: 586rpx;
}
.ch3 .gn .ee6 {
    margin-top: 12rpx;
    position: absolute !important;
}
.ch3 .gn .ee7 {
    display: inline-block;
    height: 1rpx;
    width: 130rpx;
}
.ch3 .gn .ee8 {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-bottom: 16rpx;
    margin-top: 12rpx;
    padding-top: 2rpx;
    width: 586rpx;
    word-break: break-all;
}
.ch3 .gn .ee8.ee9 {
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.ch3 .gn .ee_ {
    color: #576b95;
    font-size: 30rpx;
    line-height: 1;
    padding-bottom: 28rpx;
    padding-right: 32rpx;
}
.ch3 .cxm {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 20rpx;
    padding-right: 32rpx;
}
.ch3 .cxm,
.ch3 .cxm .left {
    position: relative;
}
.ch3 .cxm .left .of {
    box-shadow: 0 0 16rpx 0 rgba(0, 0, 0, 0.2);
    left: 50%;
    top: 44rpx;
    transform: translateX(-50%);
}
.ch3 .cxm .left .oe {
    top: -8rpx;
    transform: rotate(-45deg);
}
.ch3 .cxm .left .og {
    background-color: #fff;
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: auto;
    padding: 0;
    position: relative;
    width: 212rpx;
    z-index: 10;
}
.ch3 .cxm .left .og .oh {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 84rpx;
    justify-content: center;
}
.ch3 .cxm .left .og .oh:last-child {
    border-bottom: none;
}
.ch3 .cxm .left .dlp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4cb5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 8rpx;
    height: 40rpx;
    overflow: hidden;
    width: 64rpx;
    z-index: 99;
}
.ch3 .cxm .right {
    align-items: center;
    display: flex;
    top: 4rpx;
}
.ch3 .cxm .btn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 28rpx;
    height: 56rpx;
    padding: 0 16rpx;
}
.ch3 .cxm .ee- {
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.ch3 .cxm .efa {
    border: 1rpx solid #9c9c9c;
    color: #9c9c9c;
}
.ch3 .cxm .bvv {
    background: var(--theme-color-green, #07c160);
    color: #fff;
    margin-left: 16rpx;
}
.efb {
    background: #fff;
    border-radius: 16rpx;
    min-width: 580rpx;
    padding: 48rpx 32rpx;
}
.efb .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
}
.efb .dd {
    border: 1rpx solid hsla(0, 0%, 59%, 0.3);
    border-radius: 8rpx;
    height: 538rpx;
    margin-top: 42rpx;
    padding: 18rpx 24rpx;
    width: 516rpx;
}
.efb .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    justify-content: center;
    margin-top: 28rpx;
    padding: 28rpx 0;
}
.efc {
    background: #fff;
    border-radius: 16rpx;
    max-height: 484rpx;
    min-width: 580rpx;
    padding: 48rpx 32rpx;
}
.efc .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 34rpx;
    margin-bottom: 20rpx;
    text-align: center;
}
.efc .a_- {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 44rpx;
    margin-bottom: 48rpx;
    text-align: center;
}
.efc .apm {
    display: block;
    height: 128rpx;
    margin: 0rpx auto 34rpx;
    width: 128rpx;
}
.efc .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-bottom: 49rpx;
    margin-top: 48rpx;
    padding: 28rpx 0;
}
.efd {
    background: #fff;
    display: flex;
    flex-wrap: wrap;
}
.efd .lq {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    padding: 0 30rpx;
}
.efd .efe,
.efd .lq {
    align-items: center;
    display: flex;
    justify-content: space-between;
    width: 100%;
}
.efd .efe {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 0 8px -1px rgba(0, 0, 0, 0.08);
    height: 176rpx;
    margin: 24rpx 40rpx 0;
    padding: 0 48rpx;
}
.efd .efe:last-of-type {
    margin-bottom: 24rpx;
}
.efd .eff {
    align-items: center;
    display: flex;
    justify-content: center;
}
.efd .eff .efg {
    height: 64rpx;
    margin-right: 28rpx;
    width: 64rpx;
}
.efd .eff .dop .efh {
    font-size: 32rpx;
    line-height: 32rpx;
}
.efd .eff .dop .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 16rpx;
}
.efd .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    width: 24rpx;
}
.acj {
    grid-column-gap: 12rpx;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    padding: 32rpx;
}
.acj .d- {
    border-radius: 8rpx;
    height: 220rpx;
    margin-bottom: 12rpx;
    overflow: hidden;
    position: relative;
    width: 220rpx;
}
.acj .d- .efi {
    height: 72rpx;
    position: absolute;
    right: 8rpx;
    top: 8rpx;
    width: 72rpx;
}
.acj .d- .vl {
    background-color: rgba(0, 0, 0, 0.4);
}
.acj .d- .efj,
.acj .d- .vl {
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.acj .d- .efj {
    background-color: hsla(0, 0%, 100%, 0.8);
}
.acj .d- .aod {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1344.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 74rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 74rpx;
}
.acj .d- .eeh {
    align-items: center;
    background: #07c160;
    border: 2rpx solid #fff;
    border-radius: 8rpx 0 8rpx 0;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    font-weight: 400;
    height: 36rpx;
    justify-content: center;
    left: 0;
    line-height: 24rpx;
    position: absolute;
    top: 0;
    width: 68rpx;
}
.cto {
    background: rgba(0, 0, 0, 0.06);
    border: 1px solid #fff;
    border-radius: 50%;
    height: 40rpx;
    position: absolute;
    right: 4rpx;
    top: 4rpx;
    width: 40rpx;
}
.cto.cgx {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
}
.k3 {
    position: relative;
}
.k3 :before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/419e.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    content: '';
    height: 72rpx;
    left: 75rpx;
    position: absolute;
    top: 34rpx;
    width: 70rpx;
    z-index: 1;
}
.k3 :after {
    align-items: center;
    background: #000;
    border-radius: 8rpx;
    bottom: 0;
    color: #fff;
    content: '点击查看大图后\a长按可分享至微信';
    display: flex;
    font-size: 24rpx;
    font-weight: 400;
    justify-content: center;
    left: 0;
    line-height: 32rpx;
    opacity: 0.5;
    padding-top: 92rpx;
    position: absolute;
    right: 0;
    text-align: center;
    top: 0;
    white-space: pre;
}
</style>
