<template>
    <view>
        <r style="display: contents">
            <el usePlace title="设置分类"></el>
            <v class="c44">
                <v class="left">
                    <v class="t">团购分类展示</v>
                    <v class="dl" v-if="groupCateShowType === GROUP_CATE_SHOW_TYPE.SHOW_CATE">已开启，团长主页按以下分类展示给团员</v>
                    <v class="dl" v-else>开启后，团长主页会分类展示给团员</v>
                </v>
                <switch @tap="handleChangeGroupCate" :checked="groupCateShowType === GROUP_CATE_SHOW_TYPE.SHOW_CATE" color="#07C160" style="scale: 0.88"></switch>
            </v>
            <v class="c45" v-if="activityCategoryVolist && activityCategoryVolist.length">
                <v :class="'c46 ' + (isSorting ? 'c48' : '')">
                    <v class="c47">
                        分类管理
                        <v class="c49" v-if="isSorting">长按拖拽可移动顺序</v>
                    </v>
                    <v @tap.native="enterSort" class="c4_" v-if="!isSorting">
                        <v>调整顺序</v>
                    </v>
                    <v @tap.native="handleSortCategories" class="c5a" v-else>完成</v>
                </v>
                <movable-area @touchend="handleTouchEnd" class="c5b" :style="'height: ' + activityCategoryVolist.length * itemHeight + 'px;'">
                    <movable-view
                        @change="handleChange"
                        :class="'a-7 ' + (targetId === item.activityCategoryId && dragging ? 'p0' : '')"
                        :damping="40"
                        direction="vertical"
                        :disabled="!isSorting || !dragging"
                        :style="'height: ' + itemHeight + 'px;'"
                        :y="item.y"
                        v-for="(item, index) in activityCategoryVolist"
                        :key="index"
                    >
                        <v class="c5c">
                            <v class="cate-name">{{ item.activityCategoryName }}</v>
                            <v class="cate-amount">（{{ item.activityCount }}）</v>
                        </v>

                        <v class="c5d">
                            <v class="cpf" v-if="isSorting">
                                <v
                                    @touchstart.native="handleDragStart($event, { id: item.activityCategoryId, index })"
                                    class="cpe"
                                    :data-id="item.activityCategoryId"
                                    :data-index="index"
                                ></v>
                            </v>
                            <block v-else-if="item.activityCategoryId !== 0">
                                <v @tap.native="handleClickDel($event, { cateItem: item })" class="c5e" :data-cate-item="item">
                                    <v class="c5f c5g"></v>
                                    <v class="operation-text">删除</v>
                                </v>
                                <v @tap.native="handleClickModify($event, { cateItem: item })" class="c5e" :data-cate-item="item">
                                    <v class="c5f c5h"></v>
                                    <v class="operation-text">修改</v>
                                </v>
                            </block>
                        </v>
                    </movable-view>
                </movable-area>
            </v>
            <t :deltaHeight="140 + 24"></t>
            <v class="cy5">
                <button @tap="handleClickAdd" :class="'lm ' + (isSorting || activityCategoryVolist.length >= LIST_LIMITED ? 'b' : '')">添加分类</button>
                <t></t>
            </v>
            <j_
                @close="hideEditDialog"
                @confirm="handleEdit"
                :originValue="editStatus === EDIT_STATUS.MODIFY ? curCateItem.activityCategoryName : ''"
                :title="EDIT_STATUS_MAP[editStatus]"
                v-if="editDialogVisible"
            ></j_>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var i = require('../../../@babel/runtime/a');
var e = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
var o = require('../../$/kq');
var s = {
    ADD: 1,
    MODIFY: 2,
    DELETE: 3,
    SORT: 4
};
var n = i(i(i(i({}, s.ADD, 'add'), s.MODIFY, 'modify'), s.DELETE, 'delete'), s.SORT, 'sort');
(0, a.p)({
    pageProperties: r.aX,
    data: {
        LIST_LIMITED: 30,
        EDIT_STATUS_MAP: i(i(i(i({}, s.ADD, '添加'), s.MODIFY, '修改'), s.DELETE, '删除'), s.SORT, '排序'),
        EDIT_STATUS: s,
        GROUP_CATE_SHOW_TYPE: r.aY,
        groupCateShowType: r.aY.NO_SHOW,
        activityCategoryVolist: [],
        editStatus: s.ADD,
        itemHeight: Math.round((0, e.I)(78)),
        lastIndex: 1
    },
    onSignIn() {
        this.queryGroupCateSetting();
        this.loadCategoryList();
    },
    queryGroupCateSetting: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, o.g)({
                data: {
                    settingGroup: 10
                }
            }).catch(e.e),
            function (i) {
                var a = (0, e.k)(i || {}, 'result.groupCateShowMod');
                that.setData({
                    groupCateShowType: a
                });
            }
        );
    }),
    handleChangeGroupCate: (0, e._)(function () {
        var that = this;
        var { groupCateShowType: i } = that;
        return (0, e.G)(
            (0, e.o)(
                function () {
                    var a = i === r.aY.SHOW_CATE ? r.aY.NO_SHOW : r.aY.SHOW_CATE;
                    return (0, e.f)(
                        that.$baseRequest({
                            url: '/api/ktt_gateway/user/setting/common/modify',
                            $s: true,
                            $c: true,
                            $e: true,
                            data: {
                                groupCateShowMod: a
                            }
                        }),
                        function (i) {
                            if (i.success) {
                                that.setData({
                                    groupCateShowType: a
                                });
                                that.$showToast({
                                    title: '设置成功'
                                });
                            }
                        }
                    );
                },
                function () {
                    that.$showToast({
                        title: '设置失败，请稍后重试'
                    });
                }
            )
        );
    }),
    loadCategoryList: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            that.$baseRequest(
                t(
                    t({}, r.aZ),
                    {},
                    {
                        data: {
                            platform: 'xcx'
                        }
                    }
                )
            ),
            function (t) {
                if (t && t.success) {
                    var { activityCategoryVolist: e = [] } = t.result || {};
                    that.setData({
                        activityCategoryVolist: that.getSortList(e)
                    });
                    that.originList = that.getSortList(e);
                }
            }
        );
    }),
    handleEdit: (0, e._)(function (t) {
        if (void 0 === t) {
            t = {};
        }
        var i;
        var a = false;
        var that = this;
        var { inputValue: o } = (0, e.g)(t);
        var { editStatus: u, curCateItem: d } = that;
        var { activityCategoryId: c, activityCategoryName: g, activityCount: l } = d || {};
        return (0, e.n)(
            (0, e.c3)(u, [
                [
                    function () {
                        return s.ADD;
                    },
                    function () {
                        return o
                            ? (0, e.f)(
                                  that.createCate({
                                      name: o
                                  }),
                                  function (t) {
                                      i = t;
                                  }
                              )
                            : (that.$showToast({
                                  title: '请输入分类名称'
                              }),
                              void (a = true));
                    }
                ],
                [
                    function () {
                        return s.MODIFY;
                    },
                    function () {
                        return null == c
                            ? void (a = true)
                            : o
                            ? (0, e.f)(
                                  that.modifyCate({
                                      id: c,
                                      name: o
                                  }),
                                  function (t) {
                                      i = t;
                                  }
                              )
                            : (that.$showToast({
                                  title: '请输入分类名称'
                              }),
                              void (a = true));
                    }
                ],
                [
                    function () {
                        return s.DELETE;
                    },
                    function () {
                        if (null != c) {
                            var t = {};
                            l
                                ? ((t.title = '确定删除“' + g + '”这个分类吗？'), (t.content = '删除后该分类下的团购将会迁移至“未分类”下'))
                                : (t.content = '确定删除“' + g + '”这个分类吗？');
                            return (0, e.f)(that.$showModal(t), function (t) {
                                return (0, e.d)(
                                    function () {
                                        if (t.confirm) {
                                            return (0, e.f)(
                                                that.deleteCate({
                                                    id: c
                                                }),
                                                function (t) {
                                                    i = t;
                                                }
                                            );
                                        }
                                    },
                                    function () {}
                                );
                            });
                        }
                        a = true;
                    }
                ],
                [
                    void 0,
                    function () {
                        a = true;
                    }
                ]
            ]),
            function (t) {
                if (a) {
                    return t;
                }
                that.$eventChannel.emit(275, {
                    type: n[u],
                    activityCategory: {
                        activityCategoryId: i,
                        activityCategoryName: o,
                        activityCount: l
                    }
                });
            }
        );
    }),
    createCate: (0, e._)(function (i) {
        var { name: a } = i;
        var that = this;
        if (a) {
            return (0, e.f)(
                that.$baseRequest(
                    t(
                        t({}, r.a_),
                        {},
                        {
                            data: {
                                platform: 'xcx',
                                activityCategoryName: a
                            }
                        }
                    )
                ),
                function (t) {
                    if (t && t.success) {
                        that.$showToast({
                            title: '添加成功'
                        });
                        that.loadCategoryList();
                        that.hideEditDialog();
                        var { activityCategoryId: i } = t.result || {};
                        return i;
                    }
                }
            );
        }
    }),
    modifyCate: (0, e._)(function (i) {
        var { id: a, name: o } = i;
        var that = this;
        if (null != a && o) {
            return (0, e.f)(
                that.$baseRequest(
                    t(
                        t({}, r.a$),
                        {},
                        {
                            data: {
                                platform: 'xcx',
                                activityCategoryId: a,
                                activityCategoryName: o
                            }
                        }
                    )
                ),
                function (t) {
                    if (t && t.success) {
                        that.$showToast({
                            title: '修改成功'
                        });
                        that.loadCategoryList();
                        that.hideEditDialog();
                        var { activityCategoryId: i } = t.result || {};
                        return i;
                    }
                }
            );
        }
    }),
    deleteCate: (0, e._)(function (i) {
        var { id: a } = i;
        var that = this;
        if (null != a) {
            return (0, e.f)(
                that.$baseRequest(
                    t(
                        t({}, r.b0),
                        {},
                        {
                            data: {
                                platform: 'xcx',
                                activityCategoryId: a
                            }
                        }
                    )
                ),
                function (t) {
                    if (t && t.success) {
                        that.$showToast({
                            title: '删除成功'
                        });
                        that.loadCategoryList();
                        var { activityCategoryId: i } = t.result || {};
                        return i;
                    }
                }
            );
        }
    }),
    showEditDialog() {
        this.setData({
            editDialogVisible: true
        });
    },
    hideEditDialog() {
        this.setData({
            editDialogVisible: false
        });
    },
    handleClickAdd() {
        var { isSorting: t, activityCategoryVolist: i = [] } = this;
        i.length >= 30
            ? this.$showToast({
                  title: '分类已达上限'
              })
            : t ||
              (this.setData({
                  editStatus: s.ADD
              }),
              this.showEditDialog());
    },
    handleClickModify(t) {
        var { cateItem: i } = (0, e.g)(t);
        this.setData({
            editStatus: s.MODIFY,
            curCateItem: i
        });
        this.showEditDialog();
    },
    handleClickDel(t) {
        var { cateItem: i } = (0, e.g)(t);
        this.setData({
            editStatus: s.DELETE,
            curCateItem: i
        });
        this.handleEdit();
    },
    enterSort() {
        this.$click({
            page_el_sn: 5960082
        });
        this.setData({
            isSorting: true
        });
    },
    exitSort() {
        this.setData({
            isSorting: false
        });
    },
    getSortList(i, e) {
        var { keepIndex: a = false } = void 0 === e ? {} : e;
        return i.map((i, e) =>
            t(
                t({}, i),
                {},
                {
                    index: a ? i.index : e,
                    y: e * this.itemHeight
                }
            )
        );
    },
    handleDragStart(t) {
        if (this.isSorting) {
            var { index: i, id: a } = (0, e.g)(t);
            this.dragging ||
                this.setData({
                    targetId: a,
                    targetIndex: i,
                    lastIndex: i,
                    dragging: true
                });
        }
    },
    handleChange(i) {
        var { y: a, source: r } = (0, e.g)(i);
        var { dragging: o, targetIndex: s, lastIndex: n, itemHeight: u } = this;
        if ('touch' === r && o) {
            var d = Math.floor((a + u / 2) / u);
            if (d !== n) {
                var c = (0, e.dB)(this.originList);
                if (d !== s) {
                    var g = c.splice(s, 1)[0];
                    c.splice(d, 0, g);
                }
                var l = this.getSortList(c, {
                    keepIndex: true
                });
                this.setData(
                    t(
                        {
                            lastIndex: d
                        },
                        l.reduce(
                            (t, i, e) =>
                                e !== d
                                    ? ((t['activityCategoryVolist[' + e + ']'] = i), t)
                                    : (Object.keys(i).forEach((a) => {
                                          ['y'].includes(a) || (t['activityCategoryVolist[' + e + '].' + a] = i[a]);
                                      }),
                                      t),
                            {}
                        )
                    )
                );
            }
        }
    },
    handleTouchEnd() {
        if (this.dragging) {
            this.originList = this.getSortList(this.activityCategoryVolist);
            this.setData({
                dragging: false,
                activityCategoryVolist: (0, e.dB)(this.originList)
            });
        }
    },
    handleSortCategories: (0, e._)(function () {
        var that = this;
        var { activityCategoryVolist: a = [] } = that;
        var o = a.map((t) => t.activityCategoryId);
        return (0, e.f)(
            that.$baseRequest(
                t(
                    t({}, r.b1),
                    {},
                    {
                        data: {
                            activityCategoryIdList: o
                        }
                    }
                )
            ),
            function (t) {
                if (t && t.success) {
                    that.exitSort();
                    that.loadCategoryList();
                    that.$eventChannel.emit(275, {
                        type: n[s.SORT]
                    });
                }
            }
        );
    })
});
</script>
<style>
button,
button::after {
    border: none;
}
.c44 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 136rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 0 15rpx 0 32rpx;
    width: 100%;
}
.c44 .left .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.c44 .left .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.c45 {
    line-height: 1;
}
.c46 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 92rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.c46 .c47 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.c46.c48 {
    height: 140rpx !important;
}
.c46 .c49 {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-top: 16rpx;
    text-align: justify;
}
.c46 .c4_,
.c46 .c5a {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    padding: 0 12rpx;
}
.c46 .c5a {
    justify-content: center;
    width: 100rpx;
}
.a-7,
.c5b {
    box-sizing: border-box;
    width: 100%;
}
.a-7 {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    overflow: hidden;
    padding: 0 32rpx;
    z-index: 1;
}
.a-7.p0 {
    box-shadow: 0 4rpx 12rpx 0#f4f4f4;
    z-index: 2;
}
.a-7 .c5c {
    color: #151516;
}
.a-7 .c5c,
.a-7 .c5d {
    align-items: center;
    display: flex;
    font-size: 28rpx;
}
.a-7 .c5d {
    color: #9c9c9c;
}
.a-7 .c5d .c5e {
    align-items: center;
    display: flex;
    margin-left: 18rpx;
}
.a-7 .c5d .c5f {
    margin-right: 4rpx;
}
.a-7 .c5d .c5g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8d4d.png.slim.png');
}
.a-7 .c5d .c5g,
.a-7 .c5d .c5h {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.a-7 .c5d .c5h {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a56f.png.slim.png');
}
.a-7 .c5d .cpe {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c826.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    position: relative;
    width: 36rpx;
}
.a-7 .c5d .cpe::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 40rpx 80rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.a-7 .c5d .cpe {
    margin-right: 20rpx;
}
.a-7 .c5d .cpf {
    display: flex;
    justify-content: flex-end;
    min-width: 240rpx;
}
.cy5 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.cy5 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
}
.cy5 .lm.b {
    opacity: 0.3;
}
</style>
