<template>
    <view>
        <r style="display: contents">
            <v class="flc">
                <el usePlace title="编辑分组"></el>
                <v class="fld">
                    <v class="fle">已有分组</v>
                    <v @tap.native="showEditGroupAction" class="a1a">
                        <a src="/static/packageOther/pages/editGroup/wx/f2cb.png" vClass="co1"></a>
                        <v class="ezx">添加分组</v>
                    </v>
                </v>
                <v class="flf" v-if="item.groupId" v-for="(item, index) in quickReplyGroupVolist" :key="index">
                    <v class="flg">{{ item.groupName }}</v>

                    <v @tap.native="showEditGroupAction($event, { item })" class="flh" :data-item="item">编辑</v>

                    <v @tap.native="deleteGroup($event, { item })" class="flh" :data-item="item">删除</v>
                </v>
                <t></t>
            </v>
            <j_
                @close="closeEditGroupAction"
                @refreshGroup="refreshGroup"
                @tap.native="closeEditGroupAction"
                :isModify="isModify"
                :selectedGroup="selectedGroup"
                v-if="editGroupShow"
            ></j_>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../$/a5');
require('../../../n/bh/a');
var r = require('../../c');
(0, i.p)({
    pageProperties: r.ay,
    data: {
        selectedGroup: {},
        isModify: false,
        quickReplyGroupVolist: [],
        editGroupShow: false
    },
    onLoad() {
        this.reqQuickReply();
    },
    reqQuickReply: (0, t._)(function () {
        var that = this;
        return (0, t.G)(
            (0, t.o)(function () {
                return (0, t.f)(
                    (0, t.b)(
                        e(
                            e({}, r.a2),
                            {},
                            {
                                data: {}
                            }
                        )
                    ),
                    function (e) {
                        if ((e = (0, t.k)(e || {}, 'result.quickReplyGroupVolist')) && e.length > 1) {
                            that.setData({
                                quickReplyGroupVolist: e
                            });
                            that.setData({
                                selectedGroup: e[1]
                            });
                        }
                    }
                );
            }, t.q)
        );
    }),
    refreshGroup() {
        this.closeEditGroupAction();
        this.reqQuickReply();
    },
    deleteGroup: (0, t._)(function (i) {
        var that = this;
        var { item: u } = (0, t.g)(i);
        return (0, t.f)(
            t.w.showModal({
                title: '',
                content: '确认删除这个分组吗？',
                cancelText: '取消',
                confirmText: '确认',
                confirmColor: '#07C160'
            }),
            function (i) {
                return (0, t.D)(function () {
                    if (i.confirm && u) {
                        return (0, t.G)(
                            (0, t.o)(
                                function () {
                                    return (0, t.f)(
                                        (0, t.b)(
                                            e(
                                                e({}, r.az),
                                                {},
                                                {
                                                    data: {
                                                        group_id: u.groupId
                                                    }
                                                }
                                            )
                                        ),
                                        function (e) {
                                            if (e) {
                                                that.reqQuickReply();
                                                (0, t.h)({
                                                    title: '删除成功',
                                                    icon: 'none'
                                                });
                                            }
                                        }
                                    );
                                },
                                function (e) {
                                    (0, t.h)({
                                        title: e.errorMsg || '操作失败',
                                        icon: 'none'
                                    });
                                }
                            )
                        );
                    }
                });
            }
        );
    }),
    showEditGroupAction(e) {
        var { item: i } = (0, t.g)(e);
        if (i) {
            this.setData({
                selectedGroup: i,
                isModify: true
            });
        } else {
            this.setData({
                selectedGroup: {},
                isModify: false
            });
        }
        this.setData({
            editGroupShow: true
        });
    },
    closeEditGroupAction(e) {
        this.setData({
            editGroupShow: false
        });
    }
});
</script>
<style>
.flc {
    background: #ededed;
    width: 100%;
}
.flc .fld {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    height: 128rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.flc .fld .fle {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    height: 30rpx;
    line-height: 30rpx;
    width: 200rpx;
}
.flc .fld .a1a {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.flc .fld .a1a .ezx {
    color: #07c160;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
    width: 120rpx;
}
.flc .fld .a1a .co1 {
    height: 18rpx;
    margin-right: 8rpx;
    width: 18rpx;
}
.flc .flf {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    height: 128rpx;
    justify-content: space-between;
}
.flc .flf .flg {
    color: #58595b;
    flex: 1;
    font-size: 28rpx;
    overflow: hidden;
    padding-left: 30rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.flc .flf .flg,
.flc .flf .flh {
    font-weight: 400;
    height: 128rpx;
    line-height: 128rpx;
}
.flc .flf .flh {
    color: #9c9c9c;
    flex-grow: 0;
    flex-shrink: 0;
    font-size: 30rpx;
    text-align: center;
    width: 130rpx;
}
</style>
