<template>
    <view>
        <p slow @close="cancel($event, { path: 'showCard' })" data-path="showCard" :show="showCard" :title="(showEdit ? '创建/编辑加粉' : '加粉') + fansDesc" titleClass="bk_">
            <block v-if="showEdit">
                <v @tap.native.stop.prevent="aeK" class="np" slot="sup-title" v-if="!isFromLive"></v>
                <v class="bkd" slot="body">
                    <v class="bke" v-if="isFromLive">介绍：将微信的二维码、入群码展示在直播间内，直播观众可直接扫码进群或加您微信。</v>
                    <v class="xe">
                        <v class="bfw">微信昵称/QQ昵称/群昵称</v>
                        <input
                            @blur="L"
                            @input="handleStandardBlur"
                            class="a_e bkg"
                            :data-maxlength="10"
                            data-path="editInfo.cardName"
                            :maxlength="-1"
                            placeholder="请输入"
                            placeholderClass="c"
                            placeholderStyle="font-size: 30rpx; color: #9c9c9c"
                            :value="editInfo.cardName"
                        />
                    </v>
                    <v class="xe">
                        <v class="bfw">二维码</v>
                        <cr anti :antiOptions="antiOptions" @onImgChange="handleImgChange" :data="editInfo" :itemHeight="118" :itemWidth="118"></cr>
                    </v>
                    <v class="xe">
                        <v class="bfw">引导话</v>
                        <input
                            @blur="L"
                            @input="handleStandardBlur"
                            class="a_e"
                            :data-maxlength="15"
                            data-path="editInfo.introduction"
                            :maxlength="-1"
                            placeholder="扫码添加，联系我更方便"
                            placeholderClass="c"
                            placeholderStyle="font-size: 30rpx; color: #9c9c9c"
                            :value="editInfo.introduction"
                        />
                    </v>
                    <block v-if="isFromLive">
                        <v class="xe bkf">
                            <v class="bfw">实际效果</v>
                            <v @tap.native="aeT" class="bkh">预览</v>
                        </v>
                        <v class="bk5">开播后不可取消使用挂件，请谨慎操作</v>
                    </block>
                    <v class="bh1" v-else>
                        <v class="bfw">效果预览</v>
                        <v class="bki">
                            <a mode="aspectFill" resizeWidth="120" :src="editInfo.url" vClass="bal" v-if="editInfo.url"></a>
                            <v class="bkk bal" v-else>
                                <v>尚未</v>
                                <v>上传</v>
                            </v>
                            <v class="bkj">
                                <v class="bkl">{{ editInfo.cardName || '昵称' }}</v>
                                <v class="bkm">{{ editInfo.introduction || '扫码添加，联系我更方便' }}</v>
                            </v>
                            <v @tap.native="addWx" class="bkn">添加团长</v>
                        </v>
                    </v>
                    <v class="jr">
                        <v @tap.native="aeP" class="aa bk2">保存</v>
                        <v @tap.native="aeP($event, { key: 'use' })" class="aa bk3" data-key="use">保存并使用</v>
                    </v>
                    <t></t>
                </v>
            </block>
            <block v-else-if="showCard">
                <v @tap.native.stop.prevent="aeK" class="np" slot="sup-title" v-if="!isFromLive"></v>
                <v class="nb" slot="body">
                    <v class="bk5" v-if="isFromLive">开播后不可取消使用挂件，请谨慎操作</v>
                    <v class="bko" v-if="list.length">
                        <v class="bkp">{{ fansDesc }}列表</v>
                        <v @tap.native="aeR" class="bkq">{{ isManage ? '退出管理' : '管理' }}</v>
                    </v>
                    <scroll-view scrollY class="bkr">
                        <s @loadMore="loadMoreList" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="300" v-if="list.length || hasMore">
                            <v class="a30" v-for="(item, index) in list" :key="index">
                                <v class="bks">
                                    <v class="bkt">{{ item.cardName }}</v>
                                    <v @tap.native="aeO($event, { index })" class="bkv" :data-index="index" v-if="!isManage"></v>
                                    <v class="bku" v-else-if="useFansCard.cardId === item.materialCode">使用中</v>
                                </v>

                                <v class="bkw">
                                    <v
                                        @tap.native="handleDelete($event, { index })"
                                        :class="'bkx bky ' + (disabelCancel && useFansCard.cardId === item.materialCode ? 'bk0' : '')"
                                        :data-index="index"
                                        v-if="isManage"
                                    >
                                        删除
                                    </v>
                                    <block v-else>
                                        <v @tap.native="handlePreview($event, { index })" class="bkx bky" :data-index="index" v-if="isFromLive">预览</v>
                                        <v @tap.native="aeS" :class="'bkx bkz ' + (disabelCancel ? 'bk0' : '')" v-if="useFansCard.cardId === item.materialCode">取消使用</v>
                                        <v @tap.native="aeJ($event, { index })" class="bkx" :data-index="index" v-else>使用</v>
                                    </block>
                                </v>
                            </v>
                        </s>
                        <bw hintText="暂无数据" v-else-if="!isLoading"></bw>
                    </scroll-view>
                    <v class="jr" v-if="!isManage">
                        <v @tap.native="aeL" class="aa bk1">
                            <a src="wx/02ac" vClass="bk4"></a>
                            创建新{{ fansDesc }}
                        </v>
                    </v>
                    <t></t>
                </v>
            </block>
        </p>
        <p slow @close="cancel($event, { path: 'showGuide' })" data-path="showGuide" :show="showGuide" title="加粉卡片">
            <v class="acd" slot="body">
                <a src="wx/094a" vClass="bk9" v-if="isAcgChain"></a>
                <block v-else>
                    <v class="bk6">
                        <v class="dl">加粉卡片是包含您二维码的卡片；可以让社群好友关注您的微信/QQ。</v>
                        <v class="bk7">
                            <v>实际效果案例图如下：</v>
                        </v>
                    </v>
                    <a src="wx/1183" vClass="bk8"></a>
                </block>
                <v class="jr">
                    <v @tap.native="aeQ" class="aa">立即创建</v>
                </v>
                <t></t>
            </v>
        </p>
        <f7 @close="aeU" :fansCard="previewFansInfo" v-if="showPreviewDialog"></f7>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import __wtu_imp_t from '../../../e/b4/a/a';
import cr from '../../../e/by/a';
import an from '../../../e/ep/b';
import __wtu_imp_s from '../../../e/b4/h/b';
import bw from '../../../e/b4/f/c';
import f7 from '../2/a';
import p from '../../../e/b7/c';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
class i extends a.B {
    constructor(t) {
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/user/setting/biz_card/material/query',
                    $c: true,
                    $s: true
                },
                t
            ),
            key: 'materialCode',
            name: 'CardModel'
        });
    }
    formatData(t) {
        return t.result.materials || [];
    }
}
(0, a.p)({
    b: [a.s, a.a],
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.aeN();
                } else {
                    this.s({
                        showGuide: false,
                        showCard: false
                    });
                }
            }
        ],
        isFromLive: [
            2,
            false,
            function (t) {
                if (t) {
                    this.s({
                        fansDesc: '挂件'
                    });
                }
            }
        ],
        useFansCard: [3, {}],
        disabelCancel: [2, false],
        subActivityType: [
            1,
            a.S.NORMAL,
            function (t) {
                this.s({
                    isAcgChain: t === a.S.ACG_GOODS
                });
            }
        ]
    },
    d: {
        hasShowAddFansGuide: false,
        showGuide: false,
        showCard: false,
        showEdit: false,
        editIndex: 0,
        editInfo: {},
        list: [],
        hasMore: false,
        isLoading: true,
        antiOptions: {
            routeType: a.R.BATCH_CONTENT_CHECK,
            type: a.c.KTT_HELP_SELL_CYCLE_QR_CODE_CHECK
        },
        fansDesc: '卡片',
        isManage: false,
        showPreviewDialog: false,
        previewFansInfo: {},
        isAcgChain: false
    },
    lifetimes: {
        created() {
            this.cardModel = new i();
        },
        attached() {
            a.w
                .getStorage({
                    key: '8'
                })
                .then(() => {
                    this.s({
                        hasShowAddFansGuide: true
                    });
                })
                .catch(a.e);
        }
    },
    m: {
        _aeI: (t) =>
            (function (t) {
                var { cardName: e, introduction: a, materialCode: i, qrCode: s } = t;
                return {
                    cardName: e,
                    cardDesc: a,
                    cardId: i,
                    cardUrl: s
                };
            })(t),
        aeJ: (0, a._)(function (t) {
            var e = false;
            var that = this;
            var { index: s } = (0, a.g)(t);
            var { list: r, isFromLive: d } = that;
            return (0, a.d)(
                function () {
                    if (d) {
                        return (0, a.f)(
                            that.$showModal({
                                title: '确定使用直播加粉挂件吗？',
                                content: '开播后可更换或编辑挂件，不可取消使用挂件，请谨慎操作',
                                cancelText: '取消',
                                confirmText: '确定'
                            }),
                            function (t) {
                                (null == t ? void 0 : t.confirm) || (e = true);
                            }
                        );
                    }
                },
                function (t) {
                    if (e) {
                        return t;
                    }
                    that.$showToast({
                        title: '使用成功'
                    });
                    that.t('onAdd', {
                        value: that._aeI(r[s])
                    });
                    that.t('cancel');
                }
            );
        }),
        aeK() {
            this.s({
                hasShowAddFansGuide: true,
                showGuide: true
            });
            a.w.setStorage({
                key: '8',
                data: true
            });
        },
        aeL() {
            this.s({
                showEdit: true,
                editInfo: {},
                isManage: false
            });
        },
        aeM() {
            this.cardModel || (this.cardModel = new i());
            return this.cardModel;
        },
        aeN: (0, a._)(function () {
            var that = this;
            var { list: e, hasShowAddFansGuide: i, isFromLive: s } = that;
            return (0, a.d)(
                function () {
                    if (!e.length) {
                        that.$showLoading();
                        that.aeM().reset();
                        return (0, a.f)(that.loadMoreList().catch(a.e), function () {
                            that.$hideLoading();
                        });
                    }
                },
                function () {
                    var e = that.list.length > 0;
                    e || i || s
                        ? that.s({
                              showCard: true,
                              showEdit: !e,
                              isManage: false,
                              editInfo: {}
                          })
                        : that.aeK();
                }
            );
        }),
        loadMoreList() {
            this.s({
                isLoading: true
            });
            return this.aeM()
                .getNextPage()
                .then((t) => {
                    var { abort: e, list: a, originList: i, pageNumber: s } = t;
                    e ||
                        this.s({
                            list: 1 === s ? a : this.list.concat(a),
                            isLoading: false,
                            hasMore: !!i.length
                        });
                });
        },
        handleDelete: (0, a._)(function (t) {
            var that = this;
            var { index: i } = (0, a.g)(t);
            var { disabelCancel: s, list: r, fansDesc: d, useFansCard: n, isFromLive: o } = that;
            var h = r[i];
            if (!o || !s || n.cardId !== h.materialCode) {
                return (0, a.f)(
                    that.$showModal({
                        title: '确定删除此加粉' + d + '吗？',
                        content: '删除后不可恢复，请谨慎操作',
                        cancelText: '取消',
                        confirmText: '确认'
                    }),
                    function (t) {
                        if (t.confirm) {
                            that.$showLoading();
                            that.$baseRequest({
                                url: '/api/ktt_gateway/user/setting/biz_card/material/del',
                                $c: true,
                                data: {
                                    material_code: h.materialCode
                                }
                            })
                                .then(() => {
                                    that.$hideLoading();
                                    r.splice(i, 1);
                                    that.s({
                                        list: r,
                                        showCard: true,
                                        isManage: r.length > 0
                                    });
                                    that.$showToast({
                                        title: '删除成功'
                                    });
                                    if (o && n.cardId === h.materialCode) {
                                        that.t('onAdd', {
                                            value: {}
                                        });
                                    }
                                })
                                .catch(() => {
                                    that.$hideLoading();
                                });
                        }
                    }
                );
            }
            that.$showToast({
                title: '直播中不可删除正在使用的挂件'
            });
        }),
        aeO(t) {
            var { index: i } = (0, a.g)(t);
            var s = this.list[i];
            this.s({
                showEdit: true,
                showCard: true,
                editIndex: i,
                editInfo: e(
                    e({}, s),
                    {},
                    {
                        url: s.qrCode
                    }
                )
            });
        },
        aeP: (0, a._)(function (e) {
            var i = false;
            var that = this;
            var { key: r } = (0, a.g)(e);
            var d = 'use' === r;
            var {
                editInfo: { materialCode: n, cardName: o, url: h, introduction: l = '' },
                editIndex: c,
                list: u,
                isFromLive: w,
                useFansCard: f
            } = that;
            return (0, a.d)(
                function () {
                    if (d && w) {
                        return (0, a.f)(
                            that.$showModal({
                                title: '确定使用直播加粉挂件吗？',
                                content: '开播后可更换或编辑挂件，不可取消使用挂件，请谨慎操作',
                                cancelText: '取消',
                                confirmText: '确定'
                            }),
                            function (t) {
                                (null == t ? void 0 : t.confirm) || (i = true);
                            }
                        );
                    }
                },
                function (e) {
                    if (i) {
                        return e;
                    }
                    if (!that.editLoading) {
                        if (!o) {
                            return (0, a.h)({
                                title: '请输入微信昵称/群名称'
                            });
                        }
                        if (!h) {
                            return (0, a.h)({
                                title: '请上传微信二维码'
                            });
                        }
                        that.editLoading = true;
                        (0, a.i)();
                        (function (t) {
                            var { materialCode: e, cardName: i, url: s, introduction: r = '添加我的微信，直接联系我' } = t;
                            return (0, a.b)({
                                url: e ? '/api/ktt_gateway/user/setting/biz_card/material/modify' : '/api/ktt_gateway/user/setting/biz_card/material/add',
                                convertToCamel: true,
                                data: (0, a.r)({
                                    material_code: e,
                                    card_name: i,
                                    qr_code: s,
                                    introduction: r
                                })
                            }).then((t) => {
                                var { result: a } = t;
                                return {
                                    materialCode: e || a.materialCode,
                                    cardName: i,
                                    qrCode: s,
                                    url: s,
                                    cardUrl: s,
                                    introduction: r
                                };
                            });
                        })({
                            materialCode: n,
                            cardName: o,
                            url: h,
                            introduction: l.trim()
                        })
                            .then((e) => {
                                that.editLoading = false;
                                (0, a.j)();
                                n
                                    ? that.s(t(t(t({}, 'list[' + c + ']', e), 'showEdit', false), 'showCard', true))
                                    : that.s({
                                          list: u.concat(that.aeM().filterList([e])),
                                          showEdit: false,
                                          showCard: true
                                      });
                                d
                                    ? (that.$showToast({
                                          title: '使用成功'
                                      }),
                                      that.t('onAdd', {
                                          value: that._aeI(e)
                                      }),
                                      that.t('cancel'))
                                    : (w &&
                                          n &&
                                          f.cardId === n &&
                                          that.t('onAdd', {
                                              value: that._aeI(e)
                                          }),
                                      that.$showToast({
                                          title: '保存成功'
                                      }));
                            })
                            .catch((t) => {
                                that.editLoading = false;
                                (0, a.j)(true);
                            });
                    }
                }
            );
        }),
        handleImgChange(t) {
            var { url: e } = (0, a.g)(t);
            this.s({
                'editInfo.url': e
            });
        },
        aeQ() {
            this.s({
                showGuide: false,
                showCard: true,
                showEdit: !this.showCard
            });
        },
        cancel(t) {
            this.setDataBooleanChange(t);
            var { showCard: e, showGuide: a } = this;
            e || a || this.t('cancel');
        },
        aeR() {
            this.s({
                isManage: !this.isManage
            });
        },
        aeS() {
            var { isFromLive: t, disabelCancel: e } = this;
            e && t
                ? this.$showToast({
                      title: '直播中不可取消使用挂件'
                  })
                : (this.$showToast({
                      title: '取消成功'
                  }),
                  this.t('onAdd', {
                      value: {}
                  }));
        },
        handlePreview(t) {
            var { index: e } = (0, a.g)(t);
            var i = this.list[e];
            this.s({
                showPreviewDialog: true,
                previewFansInfo: this._aeI(i)
            });
        },
        aeT() {
            var { editInfo: t } = this;
            var { cardName: e, url: a, introduction: i } = t;
            return e
                ? a
                    ? void this.s({
                          showPreviewDialog: true,
                          previewFansInfo: {
                              cardName: e,
                              cardUrl: a,
                              cardDesc: i
                          }
                      })
                    : this.$showToast({
                          title: '请上传微信二维码'
                      })
                : this.$showToast({
                      title: '请输入微信昵称/群名称'
                  });
        },
        aeU() {
            this.s({
                showPreviewDialog: false
            });
        }
    }
});
</script>
<style>
.bkd {
    background-color: #fff;
}
.bkd .bke {
    color: #151516;
    font-size: 28rpx;
    line-height: 44rpx;
    padding: 24rpx 32rpx;
}
.bkd .bke,
.bkd .xe {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.bkd .xe {
    align-items: center;
    display: flex;
    justify-content: space-between;
    min-height: 96rpx;
    padding: 32rpx;
}
.bkd .xe.bkf {
    border-bottom: none;
    padding: 0 32rpx;
}
.bkd .xe .a_e {
    color: #58595b;
    text-align: right;
    width: 400rpx;
}
.bkd .xe .a_e.bkg {
    width: 320rpx;
}
.bkd .xe .bkh {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 100rpx;
}
.bkd .bh1 {
    padding: 32rpx 32rpx 124rpx;
}
.bkd .bh1 .bki {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    font-size: 0;
    margin-top: 24rpx;
    padding: 24rpx;
}
.bkd .bh1 .bki .bkj {
    flex-grow: 1;
    width: 200rpx;
}
.bkd .bh1 .bki .bal {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 80rpx;
    margin-right: 16rpx;
    width: 80rpx;
}
.bkd .bh1 .bki .bkk {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.16);
    color: #fff;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    justify-content: center;
    line-height: 34rpx;
}
.bkd .bh1 .bki .bkl {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
}
.bkd .bh1 .bki .bkl,
.bkd .bh1 .bki .bkm {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bkd .bh1 .bki .bkm {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 38rpx;
}
.bkd .bh1 .bkn {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 60rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 144rpx;
}
.nb {
    background: #fff;
    color: #151516;
}
.nb .bko {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding-left: 32rpx;
    width: 100%;
}
.nb .bko .bkp {
    color: #151516;
    font-weight: 700;
}
.nb .bko .bkp,
.nb .bko .bkq {
    font-size: 30rpx;
    line-height: 1;
}
.nb .bko .bkq {
    color: #9c9c9c;
    padding: 24rpx 32rpx;
}
.nb .bkr {
    height: 718rpx;
    width: 100%;
}
.nb .a30 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.nb .a30:last-child {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.nb .a30 .bks {
    align-items: center;
    display: flex;
}
.nb .a30 .bks .bkt {
    color: #151516;
    font-size: 30rpx;
    line-height: 36rpx;
    max-width: 260rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.nb .a30 .bks .bku {
    align-items: center;
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 8rpx;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    margin-left: 4rpx;
    padding: 0 8rpx;
}
.nb .a30 .bks .bkv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d63f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-left: 8rpx;
    position: relative;
    width: 34rpx;
}
.nb .a30 .bks .bkv::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 16rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.nb .a30 .bkw,
.nb .a30 .bkw .bkx {
    align-items: center;
    display: flex;
}
.nb .a30 .bkw .bkx {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 48rpx;
    justify-content: center;
    margin-left: 24rpx;
    min-width: 100rpx;
    padding: 0 16rpx;
}
.nb .a30 .bkw .bkx.bky {
    background: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
}
.nb .a30 .bkw .bkx.bkz {
    background: #fff;
    border: 1px solid #fa5151;
    color: #fa5151;
}
.nb .a30 .bkw .bkx.bk0 {
    opacity: 0.5;
}
.jr {
    background: #fff;
    padding: 24rpx;
    width: 100%;
}
.jr,
.jr .aa {
    align-items: center;
    display: flex;
}
.jr .aa {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    text-align: center;
    width: 702rpx;
}
.jr .aa.bk1,
.jr .aa.bk2 {
    background-color: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
}
.jr .aa.bk2,
.jr .aa.bk3 {
    width: 340rpx;
}
.jr .aa.bk3 {
    margin-left: 22rpx;
}
.jr .aa .bk4 {
    height: 28rpx;
    margin-right: 12rpx;
    width: 28rpx;
}
.bk5 {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    padding: 0 24rpx;
}
.acd {
    background-color: #fff;
    color: #151516;
}
.acd .bk6 {
    padding: 0 32rpx;
}
.acd .bk6 .dl {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 30rpx;
    line-height: 48rpx;
    padding: 32rpx 0;
}
.acd .bk6 .bk7 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    padding-top: 32rpx;
}
.acd .bk8 {
    height: 489rpx;
    width: 100%;
}
.acd .bk9 {
    height: 984rpx;
    width: 100%;
}
.bk_ {
    align-items: center;
    display: flex;
}
.np {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/533a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    width: 36rpx;
}
</style>
