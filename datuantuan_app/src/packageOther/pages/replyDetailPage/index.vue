<template>
    <view>
        <r style="display: contents">
            <v class="fnz">
                <el usePlace title="编辑快捷回复"></el>
                <v class="c_a">当前分组：{{ currentGroup.groupName }}</v>
                <v class="etk">
                    <textarea
                        disableDefaultPadding
                        :autoHeight="false"
                        @input="handleTextareaInput"
                        :maxlength="maxDescribeCount"
                        placeholder="亲，您好，很高兴为您服务，请问有什么可以为您效劳的呢？"
                        style="min-height: 140rpx"
                        :value="describe"
                    ></textarea>
                    <text class="etl">{{ describe.length }}/{{ maxDescribeCount }}</text>
                </v>
                <v class="fn0">
                    <v @tap.native="deleteEdit" class="a-i">删除</v>
                    <v @tap.native="addNewMsg" :class="'a-i lz ' + (describe ? '' : 'fn1')">保存</v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../../c');
var t = require('../../$/a5');
var n = require('../../c');
(0, t.p)({
    pageProperties: n.bq,
    mixins: [r.gf],
    data: {
        maxDescribeCount: 200,
        describe: '',
        currentGroup: {},
        currentMsg: {},
        editGroupShow: false
    },
    onLoad() {
        var { currentMsg: e = '', currentGroup: r = '' } = this.$query;
        try {
            e = JSON.parse(e) || {};
            r = JSON.parse(r) || {};
            this.setData({
                currentMsg: e,
                currentGroup: r,
                describe: e.messageContent
            });
        } catch (e) {
            console.log('CatchClause', e);
            console.log('CatchClause', e);
        }
    },
    deleteEdit: (0, r._)(function () {
        var { currentGroup: t = {}, currentMsg: i = {} } = this;
        if (i.messageId) {
            return (0, r.G)(
                (0, r.o)(
                    function () {
                        return (0, r.f)(
                            (0, r.b)(
                                e(
                                    e({}, n.br),
                                    {},
                                    {
                                        data: {
                                            message_id: i.messageId,
                                            group_id: t.groupId
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                if ((e = e || {}).success) {
                                    (0, r.h)({
                                        title: '删除成功',
                                        icon: 'none'
                                    });
                                    (0, r.cP)(2000);
                                    (0, r.dy)();
                                } else {
                                    (0, r.h)({
                                        title: e.errorMsg || '操作失败',
                                        icon: 'none'
                                    });
                                }
                            }
                        );
                    },
                    function (e) {
                        (0, r.h)({
                            title: e.errorMsg || '操作失败',
                            icon: 'none'
                        });
                    }
                )
            );
        }
    }),
    addNewMsg: (0, r._)(function () {
        var { currentGroup: t = {}, describe: i = '', currentMsg: s = {} } = this;
        if (i !== s.messageContent) {
            if (i) {
                var u = '添加成功';
                var o = n.bs;
                if (s.messageId) {
                    u = '更改成功';
                    o = n.bt;
                }
                return (0, r.G)(
                    (0, r.o)(
                        function () {
                            return (0, r.f)(
                                (0, r.b)(
                                    e(
                                        e({}, o),
                                        {},
                                        {
                                            data: {
                                                message_id: s.messageId,
                                                message_content: i,
                                                group_id: t.groupId
                                            }
                                        }
                                    )
                                ),
                                function (e) {
                                    e = e || {};
                                    return (0, r.D)(function () {
                                        if (e.success) {
                                            (0, r.h)({
                                                title: u,
                                                icon: 'none'
                                            });
                                            return (0, r.f)((0, r.cP)(2000), function () {
                                                (0, r.dy)();
                                            });
                                        }
                                        (0, r.h)({
                                            title: e.errorMsg || '操作失败',
                                            icon: 'none'
                                        });
                                    });
                                }
                            );
                        },
                        function (e) {
                            (0, r.h)({
                                title: e.errorMsg || '操作失败',
                                icon: 'none'
                            });
                        }
                    )
                );
            }
        } else {
            (0, r.h)({
                title: '没有信息变更！',
                icon: 'none'
            });
        }
    }),
    handleTextareaInput(e) {
        var t = (0, r.g)(e, 'value') || '';
        this.setData({
            describe: t
        });
    },
    submitEdit() {}
});
</script>
<style>
.fnz {
    background: #fff;
    height: 100vh;
    width: 100%;
}
.fnz .c_a {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    padding: 32rpx;
}
.fnz .etk {
    background: rgba(0, 0, 0, 0.02);
    border-radius: 12rpx;
    margin: 0 32rpx 32rpx;
    min-height: 300rpx;
    padding: 24rpx;
    position: relative;
}
.fnz .etk > textarea {
    font-size: 28rpx;
    line-height: 40rpx;
    margin-bottom: 40rpx;
    width: 100%;
}
.fnz .etk .etl {
    bottom: 16rpx;
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 34rpx;
    position: absolute;
    right: 24rpx;
}
.fnz .fn0 {
    align-items: center;
    display: flex;
    flex-direction: row;
    margin-left: 32rpx;
}
.fnz .a-i {
    background: #fff;
    border: 2rpx solid #07c160;
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 20rpx 20rpx 0 0;
    text-align: center;
    width: 328rpx;
}
.fnz .a-i.lz {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
.fnz .fn1 {
    opacity: 0.5;
}
</style>
