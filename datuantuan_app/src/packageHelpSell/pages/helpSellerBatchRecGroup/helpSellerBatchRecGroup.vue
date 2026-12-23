<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="!groupId ? '编辑推荐组' : '推荐组'"></el>
            <v class="batch-rec-group">
                <v class="et4">
                    <v class="et5">
                        <v class="t">团长列表</v>
                        <v @tap.native="handleChangeUserNoList" class="dd">
                            <v class="et6">{{ userListString }}</v>
                            <v class="d"></v>
                        </v>
                    </v>
                    <v class="et5">
                        <v class="t">推荐组名称</v>
                        <v class="dd">
                            <f3
                                focus
                                @blur="handleTitleInput"
                                @input="handleTitleInput"
                                :initValue="titleValue"
                                inputType="input"
                                inputareaClass="mz"
                                placeholder="请输入推荐组名称，如母婴Top团长"
                                placeholderStyle="color: #9c9c9c"
                                switchType="typing"
                            ></f3>
                        </v>
                    </v>
                    <v class="et5 adn">
                        <v class="t">推荐语</v>
                        <v class="dd">
                            <f3
                                focus
                                @blur="handleDescInput"
                                @input="handleDescInput"
                                :disableDefaultPadding="$appData.isIOS"
                                :initValue="descValue"
                                inputType="textarea"
                                inputareaClass="dei"
                                maxlength="200"
                                placeholder="为你精选以下供货团长，帮卖立赚丰厚佣金"
                                placeholderStyle="color: #9c9c9c"
                                switchType="typing"
                            ></f3>
                        </v>
                    </v>
                </v>
                <v class="bh1">
                    <v class="bs7">
                        效果预览
                        <v @tap.native="reloadShare" class="et7">预览</v>
                    </v>
                    <scroll-view enableFlex scrollX class="e7">
                        <v class="cuh"></v>
                        <v class="bh1 et8">
                            <v class="et9">{{ preview1Desc }}</v>
                            <a :src="preview1Image" vClass="et_" :webp="false"></a>
                            <a :src="curAvatar" vClass="et-" :webp="false"></a>
                        </v>
                        <v class="bh1 eua">
                            <a :src="preview2Image" vClass="eub"></a>
                        </v>
                        <v class="bh1 euc" v-if="!isFromCircle">
                            <v class="eud">{{ preview3Title }}</v>
                            <a :src="curAvatar" vClass="eue" :webp="false"></a>
                            <v class="euf">
                                {{ curName }}
                                <v class="abm">团长</v>
                            </v>
                            <v class="eug">
                                <v>“{{ preview3Desc }}”</v>
                            </v>
                            <v class="euh"></v>
                        </v>
                        <v class="bh1 eui" v-else></v>
                        <v class="cuh"></v>
                    </scroll-view>
                </v>
                <t deltaHeight="164"></t>
                <v class="ha">
                    <v class="cl5">
                        <v @tap.native="deleteGroup" class="euj" v-if="groupId">
                            <v class="gp"></v>
                            删除
                        </v>
                        <v @tap.native="submitOrEditGroup" class="lf">{{ !groupId ? (isFromCircle ? '保存' : '保存并推荐') : '确认修改' }}</v>
                    </v>
                    <t></t>
                </v>
            </v>
            <an id="_wxModal"></an>
            <i customWXTitleSlot highlightBtn overDialog showClose wxModal id="recGroupCreated">
                <v class="euk">
                    <v class="apm"></v>
                    成功新建分组
                </v>
            </i>
            <eu newVersion @close="hideShare" :shareParams="shareParams" :show="showSharePanel" :type="shareType"></eu>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" :showClose="false" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../../c');
var t = require('../../$/a5');
var a = require('../../c');
var n = '为你精选以下供货团长，帮卖立赚丰厚佣金';
(0, t.p)({
    pageProperties: a.aG,
    mixins: [r.hQ],
    data: {
        groupId: null,
        recOwnerUserInfos: [],
        titleValue: '',
        descValue: '',
        userListString: '',
        preview1Desc: '',
        preview1Image: '',
        preview2Image: '',
        preview3Title: '',
        preview3Desc: '',
        curAvatar: '',
        curName: '',
        shortCurName: '',
        isFromCircle: false,
        showSharePanel: false,
        shareType: null,
        shareParams: {}
    },
    submiting: false,
    deleting: false,
    onLoad() {
        var that = this;
        var { is_from_circle: t } = this.$query;
        this.setData({
            isFromCircle: !!t
        });
        (0, r.g2)();
        this.h().then((e) => {
            var t = (0, r.eK)(e.nickName, 6);
            t = t === e.nickName ? t : t + '…';
            this.setData({
                curAvatar: e.avatar,
                curName: e.nickName,
                shortCurName: t
            });
        });
        this.$eventChannel.on(
            282,
            (0, r._)(function (t) {
                var { groupId: a, groupName: n, groupDesc: s, recOwnerUserInfos: i } = t;
                return (0, r.f)(that.queryOwnerGroupInfo(a).catch(r.e), function (r) {
                    r = r || i;
                    that.setData(
                        {
                            groupId: that.groupId || a || null,
                            titleValue: that.titleValue || n || '',
                            descValue: that.descValue || s || '',
                            recOwnerUserInfos: r,
                            userListString: r.map((e) => e.nickName).join('、')
                        },
                        that.reloadShare
                    );
                });
            })
        );
    },
    onUnload() {
        this.$eventChannel.cancel(282);
    },
    queryOwnerGroupInfo: (0, r._)(function (e) {
        return (0, r.f)(
            this.$baseRequest({
                url: '/api/ktt_gateway/rec_owner_group/query_single_group',
                $c: true,
                $s: true,
                $e: true,
                data: {
                    groupId: e
                }
            }).catch(r.e),
            function (e) {
                if (null == e ? void 0 : e.result) {
                    var { recOwnerUserInfos: r } = e.result;
                    return r;
                }
            }
        );
    }),
    reloadShare: (0, r._)(function () {
        var that = this;
        return (0, r.f)(that.signHelpSellProtocol(), function (t) {
            var { success: a } = t;
            if (a) {
                var { recOwnerUserInfos: s, titleValue: i, descValue: u, shortCurName: o } = that;
                var l = {
                    ownerUserNoList: s.map((e) => e.userNo),
                    recGroupName: i || o + '为你推荐',
                    recGroupDesc: u || n
                };
                return (0, r.f)(
                    that.$prepareShare(
                        {
                            cardMsgFromServer: {
                                shareScene: 62,
                                path: r.L.helpSellerBatchApply,
                                params: l
                            },
                            posterMsgFromServer: {
                                shareScene: 62,
                                path: r.L.helpSellerBatchApply,
                                params: l
                            }
                        },
                        r.gn.normal
                    ),
                    function (r) {
                        var { nextMessage: t, nextPoster: a } = r;
                        that.setData({
                            preview1Desc: u || n,
                            preview1Image: t.imageUrl,
                            preview2Image: a.imageUrl,
                            preview3Title: i || that.shortCurName + '为你推荐',
                            preview3Desc: u || n
                        });
                    }
                );
            }
        });
    }),
    handleChangeUserNoList() {
        this.$eventChannel.cancel(283);
        this.$eventChannel.emitPromise(283, {
            isEditGroup: true,
            selectList: this.recOwnerUserInfos
        });
        (0, r.O)({
            url: r.L.helpSellerBatchRec
        });
    },
    handleTitleInput(e) {
        var { value: t } = (0, r.g)(e);
        this.setData({
            titleValue: t.trim()
        });
    },
    handleDescInput(e) {
        var { value: t } = (0, r.g)(e);
        this.setData({
            descValue: t.trim()
        });
    },
    deleteGroup: (0, r._)(function () {
        var that = this;
        if (!that.deleting) {
            that.deleting = true;
            return (0, r.f)(
                that.$showModal({
                    content: '确定删除这个推荐组吗？',
                    cancelText: '再想想',
                    confirmText: '确定'
                }),
                function (n) {
                    return (0, r.d)(
                        function () {
                            if (n.confirm) {
                                return (0, r.G)(
                                    (0, r.o)(function () {
                                        return (0, r.f)(
                                            that.$baseRequest(
                                                e(
                                                    e({}, a.aH),
                                                    {},
                                                    {
                                                        data: {
                                                            group_id: that.groupId
                                                        }
                                                    }
                                                )
                                            ),
                                            function () {
                                                that.$showToast({
                                                    title: '删除成功'
                                                });
                                                return (0, r.f)((0, r.cP)(1000), function () {
                                                    that.$eventChannel.emit(285);
                                                    (0, r.dy)();
                                                });
                                            }
                                        );
                                    }, r.q)
                                );
                            }
                        },
                        function () {
                            that.deleting = false;
                        }
                    );
                }
            );
        }
    }),
    submitOrEditGroup: (0, r._)(function () {
        var t = false;
        var that = this;
        var { groupId: i, recOwnerUserInfos: u, titleValue: o, descValue: l, shortCurName: c, isFromCircle: h } = that;
        return (0, r.d)(
            function () {
                if (!i) {
                    return (0, r.f)(that.signHelpSellProtocol(), function (e) {
                        var { success: r } = e;
                        r || (t = true);
                    });
                }
            },
            function (p) {
                var d = false;
                if (t) {
                    return p;
                }
                if (o) {
                    if (o.length > 12)
                        that.$showToast({
                            title: '推荐组名称不得超过12字符'
                        });
                    else if (l.length > 36)
                        that.$showToast({
                            title: '推荐语不得超过36字符'
                        });
                    else if (!that.submiting) {
                        that.submiting = true;
                        var f = i ? a.aI : a.a4;
                        var m = !o && !l;
                        return (0, r.n)(
                            (0, r.o)(function () {
                                return (0, r.f)(
                                    that.$baseRequest(
                                        e(
                                            e({}, f),
                                            {},
                                            {
                                                data: {
                                                    group_id: i,
                                                    user_no_list: u.map((e) => e.userNo),
                                                    group_name: o || c + '为你推荐',
                                                    group_desc: l || n,
                                                    is_default: i ? null : m
                                                }
                                            }
                                        )
                                    ),
                                    function (e) {
                                        return (function () {
                                            if (e.success) {
                                                that.$eventChannel.emit(285);
                                                return i
                                                    ? (that.$showToast({
                                                          title: '修改成功'
                                                      }),
                                                      (0, r.f)((0, r.cP)(1000), function () {
                                                          (0, r.dy)();
                                                      }))
                                                    : (0, r.d)(
                                                          function () {
                                                              if (h) {
                                                                  return (0, r.f)(
                                                                      (0, r.aj)({
                                                                          title: '保存成功'
                                                                      }),
                                                                      function () {
                                                                          (0, r.dy)({
                                                                              delta: 2
                                                                          });
                                                                          d = true;
                                                                      }
                                                                  );
                                                              }
                                                          },
                                                          function (t) {
                                                              that.setData({
                                                                  groupId: e.result.groupId
                                                              });
                                                              return (0, r.f)(
                                                                  that.$showModal({
                                                                      id: 'recGroupCreated',
                                                                      confirmText: '立即推荐'
                                                                  }),
                                                                  function (t) {
                                                                      t.confirm
                                                                          ? (that.$addNextShowCallback(() => {
                                                                                (0, r.dy)({
                                                                                    delta: 2
                                                                                });
                                                                            }),
                                                                            that.setData({
                                                                                showSharePanel: true,
                                                                                shareType: 62,
                                                                                shareParams: {
                                                                                    shareScene: 62,
                                                                                    path: r.L.helpSellerBatchApply,
                                                                                    params: {
                                                                                        paramsFromServer: ['ticket'],
                                                                                        ownerUserNoList: u.map((e) => e.userNo),
                                                                                        recGroupId: e.result.groupId
                                                                                    }
                                                                                }
                                                                            }))
                                                                          : (0, r.dy)({
                                                                                delta: 2
                                                                            });
                                                                  }
                                                              );
                                                          }
                                                      );
                                            }
                                        })();
                                    }
                                );
                            }, r.q),
                            function (e) {
                                if (d) {
                                    return e;
                                }
                                that.submiting = false;
                            }
                        );
                    }
                } else {
                    that.$showToast({
                        title: '请输入推荐组名称'
                    });
                }
            }
        );
    }),
    hideShare() {
        this.setData({
            showSharePanel: false,
            shareParams: {}
        });
        (0, r.dy)({
            delta: 2
        });
    },
    onShareAppMessage(e) {
        var { type: t } = (0, r.g)(e);
        return this.$share({
            type: t
        });
    }
});
</script>
<style>
.et4 {
    background-color: #fff;
}
.et4 .et5 {
    align-items: flex-start;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: flex-start;
    padding-top: 32rpx;
}
.et4 .et5.adn {
    height: 140rpx;
}
.et4 .et5 .t {
    flex-shrink: 0;
    height: 100%;
    padding-left: 32rpx;
    width: 222rpx;
}
.et4 .et5 .dd {
    align-items: center;
    display: flex;
    justify-content: flex-start;
    position: relative;
}
.et4 .et5 .dei,
.et4 .et5 .et6,
.et4 .et5 .mz {
    color: #58595b;
    font-size: 30rpx;
    width: 496rpx;
}
.et4 .et5 .et6 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 464rpx;
}
.et4 .et5 .dei {
    height: 84rpx;
}
.bh1 {
    background-color: #fff;
    margin-top: 24rpx;
    padding: 32rpx 0;
}
.bh1 .bs7 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
}
.bh1 .bs7,
.bh1 .bs7 .et7 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.bh1 .bs7 .et7 {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 24rpx;
    font-weight: 400;
    height: 36rpx;
    margin-left: 16rpx;
    width: 64rpx;
}
.bh1 .e7 {
    align-items: flex-start;
    display: flex;
    justify-content: flex-start;
    margin-top: 32rpx;
}
.bh1 .e7 .cuh {
    flex-shrink: 0;
    height: 870rpx;
    width: 128rpx;
}
.bh1 .e7 .bh1 {
    flex-shrink: 0;
    margin: 0 28rpx;
    position: relative;
}
.bh1 .e7 .et8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8649.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 870rpx;
    width: 436rpx;
}
.bh1 .e7 .et8 .et9 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 18rpx;
    height: 40rpx;
    left: 108rpx;
    line-height: 1.2;
    overflow: hidden;
    position: absolute;
    text-overflow: ellipsis;
    top: 182rpx;
    white-space: normal;
    width: 238rpx;
    word-break: break-all;
}
.bh1 .e7 .et8 .et_ {
    height: 188rpx;
    left: 108rpx;
    position: absolute;
    top: 232rpx;
    width: 236rpx;
}
.bh1 .e7 .et8 .et- {
    height: 48rpx;
    left: 368rpx;
    position: absolute;
    top: 136rpx;
    width: 48rpx;
}
.bh1 .e7 .eua {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6590.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 870rpx;
    width: 436rpx;
}
.bh1 .e7 .eua .eub {
    height: 636rpx;
    left: 6rpx;
    position: absolute;
    top: 118rpx;
    width: 424rpx;
}
.bh1 .e7 .euc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a073.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 870rpx;
    width: 436rpx;
}
.bh1 .e7 .euc .eud {
    background-color: #ffed6c;
    border-radius: 4rpx;
    color: #589ac8;
    font-size: 20rpx;
    left: 50%;
    max-width: 400rpx;
    overflow: hidden;
    padding: 0 4rpx;
    text-overflow: ellipsis;
    top: 76rpx;
    white-space: nowrap;
}
.bh1 .e7 .euc .eud,
.bh1 .e7 .euc .eue {
    position: absolute;
    transform: translateX(-50%);
}
.bh1 .e7 .euc .eue {
    border: 2rpx solid #fff;
    border-radius: 4rpx;
    height: 48rpx;
    left: 368rpx;
    left: 50%;
    top: 136rpx;
    top: 232rpx;
    width: 48rpx;
}
.bh1 .e7 .euc .euf {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 16rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    top: 284rpx;
    width: 100%;
}
.bh1 .e7 .euc .euf .abm {
    background-color: rgba(7, 193, 96, 0.1);
    color: var(--theme-color-green, #07c160);
    font-size: 14rpx;
    margin-left: 6rpx;
    padding: 2rpx;
}
.bh1 .e7 .euc .eug {
    background-color: #edfff5;
    border-radius: 8rpx;
    color: #151516;
    font-size: 16rpx;
    left: 50%;
    max-height: 70rpx;
    padding: 14rpx;
    position: absolute;
    top: 314rpx;
    transform: translateX(-50%);
    width: 390rpx;
}
.bh1 .e7 .euc .eug > v,
.bh1 .e7 .euc .eug > view {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.bh1 .e7 .euc .euh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6270.png.slim.png');
    height: 272rpx;
    left: 6rpx;
    position: absolute;
    top: 400rpx;
    width: 424rpx;
}
.bh1 .e7 .euc .euh,
.bh1 .e7 .eui {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.bh1 .e7 .eui {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3d43.png.slim.png');
    height: 856rpx;
    width: 444rpx;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    z-index: 99;
}
.ha .cl5 {
    justify-content: flex-end;
    padding: 24rpx;
}
.ha .cl5,
.ha .cl5 .euj {
    align-items: center;
    display: flex;
}
.ha .cl5 .euj {
    color: #9c9c9c;
    flex-direction: column;
    font-size: 22rpx;
    height: 82rpx;
    justify-content: flex-start;
    margin-right: 16rpx;
    width: 156rpx;
}
.ha .cl5 .euj .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f09f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-bottom: 8rpx;
    width: 48rpx;
}
.ha .cl5 .lf {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: 0;
}
.euk .apm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 54rpx;
    margin-right: 20rpx;
    width: 54rpx;
}
.euk {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
}
</style>
