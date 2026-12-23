<template>
    <view>
        <r style="display: contents">
            <el usePlace title="渠道列表"></el>
            <v class="gr">
                分渠道分享主页可统计不同推广渠道的数据效果，你可在「团长管理-我的供货团长-推荐佣金」中
                <text @tap="Iq" class="a42">查看分渠道推广数据</text>
            </v>
            <v class="eqi">
                <v class="eqj" v-for="(item, index) in channelList" :key="index">
                    <v class="eqk">
                        <v class="j2">{{ item.channelName }}</v>
                        <v @tap.native="handleShare($event, { index })" class="_g" :data-index="index">分享主页</v>
                    </v>

                    <v class="eql" v-if="channelList.length > 1">
                        <v @tap.native="handleDelete($event, { index })" class="c7w eqm" :data-index="index">删除渠道</v>
                        <v @tap.native="handleEdit($event, { index })" class="c7w" :data-index="index">编辑渠道名称</v>
                    </v>
                </v>
                <t></t>
            </v>
            <v class="jr">
                <v @tap.native="handleAdd" class="btn">新增渠道</v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
            <eu newVersion wordPassword @close="u" :shareParams="shareParams" :show="$shareConfig.show"></eu>
            <c @close="Eq" closeType="inner" v-if="showEditDialog">
                <v class="eqn">
                    <v class="t">{{ editIndex > 0 ? '修改' : '填写' }}渠道名称</v>
                    <v class="eqo">
                        <input
                            @blur="L"
                            @input="handleStandardBlur"
                            class="eqp"
                            cursorSpacing="100"
                            data-maxlength="15"
                            data-maxlength-message="最多可以输入15个字符"
                            data-path="inputName"
                            placeholder="请输入渠道名称"
                            placeholderClass="c"
                            type="text"
                            :value="inputName"
                        />
                        <v class="h9">
                            <text>{{ inputName.length }}</text>
                            /15
                        </v>
                    </v>
                    <v @tap.native="onConfirm" class="btn x4">确定</v>
                </v>
            </c>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var a = require('../../../c');
var n = require('../../c');
(0, a.f_)({
    pageProperties: n.$,
    behaviors: [a.s, a.c2],
    initProperties: {},
    data: {
        shareParams: {},
        inputName: '',
        channelList: [],
        editIndex: null,
        showEditDialog: false
    },
    methods: {
        onSign() {
            (0, a.g2)();
            this.Ip();
        },
        Ip: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/rec_channel/query_channel/list',
                        $c: true
                    })
                    .catch(a.e),
                function (a) {
                    if (a && a.result) {
                        var { recChannelBaseVolist: n } = a.result;
                        if (null == n ? void 0 : n.length) {
                            that.s({
                                channelList: n
                            });
                        } else {
                            that.$baseRequest({
                                url: '/api/ktt_gateway/rec_channel/add_or_update',
                                $c: true,
                                data: {
                                    channel_name: '默认渠道'
                                }
                            }).then((a) => {
                                var {
                                    result: { channelId: n }
                                } = a;
                                that.s({
                                    channelList: [
                                        {
                                            channelId: n,
                                            channelName: '默认渠道'
                                        }
                                    ]
                                });
                            });
                        }
                    }
                }
            );
        }),
        handleDelete: (0, a._)(function (e) {
            var that = this;
            var { index: t } = (0, a.g)(e);
            var { channelList: i } = that;
            var { channelName: l, channelId: h } = i[t] || {};
            return (0, a.f)(
                that.$showModal({
                    title: '确定删除「' + l + '」吗？',
                    content: '删除该渠道后无法继续查看该渠道推荐数据，不影响已分享的推广链接和二维码正常使用',
                    confirmText: '删除',
                    cancelText: '再想想'
                }),
                function (e) {
                    if (e.confirm) {
                        that.$baseRequest({
                            url: '/api/ktt_gateway/rec_channel/delete',
                            $c: true,
                            data: {
                                channel_id: h
                            }
                        })
                            .then(() => {
                                that.$showToast({
                                    title: '删除成功'
                                });
                                that.s({
                                    channelList: i.filter((e) => e.channelId !== h)
                                });
                            })
                            .catch(a.e);
                    }
                }
            );
        }),
        handleEdit(e) {
            var { index: n } = (0, a.g)(e);
            var { channelName: t } = this.channelList[n] || {};
            this.s({
                editIndex: n + 1,
                showEditDialog: true,
                inputName: t
            });
        },
        handleAdd() {
            this.s({
                editIndex: null,
                showEditDialog: true,
                inputName: ''
            });
        },
        onConfirm() {
            var { editIndex: n, channelList: t, inputName: i } = this;
            var l = n ? (0, a.k)(t, n - 1 + '.channelId') : null;
            if (i) {
                return this.$baseRequest({
                    url: '/api/ktt_gateway/rec_channel/add_or_update',
                    $c: true,
                    data: {
                        channel_id: l,
                        channel_name: i
                    }
                })
                    .then((a) => {
                        var {
                            result: { channelId: l }
                        } = a;
                        this.$showToast({
                            title: n ? '修改成功' : '添加成功'
                        });
                        n
                            ? this.s(e(e({}, 'channelList[' + (n - 1) + '].channelName', i), 'showEditDialog', false))
                            : this.s({
                                  showEditDialog: false,
                                  channelList: t.concat({
                                      channelId: l,
                                      channelName: i
                                  })
                              });
                    })
                    .catch(a.e);
            }
            this.$showToast({
                title: '请输入渠道名称'
            });
        },
        Iq() {
            (0, a.O)({
                url: a.L.helpSellChannelData
            });
        },
        handleShare: (0, a._)(function (e) {
            var that = this;
            return (0, a.f)(that.signHelpSellProtocol(), function (t) {
                var { success: i } = t;
                if (i) {
                    var { index: l } = (0, a.g)(e);
                    var { channelId: h } = that.channelList[l] || {};
                    that.s({
                        shareParams: {
                            shareScene: 77,
                            path: a.L.helpSellCircleIntro,
                            sharePwdScene: a.f4.PTK,
                            params: {
                                paramsFromServer: ['ticket'],
                                rec_channel_id: h
                            }
                        }
                    });
                    that.$showShare();
                }
            });
        }),
        Eq() {
            this.s({
                showEditDialog: false
            });
        },
        onShareAppMessage() {
            return this.$share({
                type: 77
            });
        }
    }
});
</script>
<style>
page {
    background: #fff;
}
.gr {
    background: #fff9e4;
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.gr .a42 {
    color: var(--theme-color-green, #07c160);
}
.eqi {
    background: #fff;
    padding: 24rpx 32rpx 138rpx;
}
.eqi .eqj {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-bottom: 24rpx;
    width: 686rpx;
}
.eqi .eqj .eqk {
    align-items: center;
    display: flex;
    height: 124rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.eqi .eqj .eqk .j2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 42rpx;
    max-width: 440rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eqi .eqj .eqk ._g {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 144rpx;
}
.eqi .eqj .eql {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.eqi .eqj .eql .c7w {
    align-items: center;
    color: #58595b;
    display: flex;
    flex: 1;
    font-size: 28rpx;
    height: 96rpx;
    justify-content: center;
}
.eqi .eqj .eql .c7w.eqm {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
}
.jr {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 99;
}
.btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.btn.x4 {
    margin-top: 40rpx;
    width: 500rpx;
}
.eqn {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.eqn .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.eqn .eqo {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    justify-content: space-between;
    margin-top: 40rpx;
    padding: 0 24rpx;
    width: 500rpx;
}
.eqn .eqo .eqp {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    height: 90rpx;
    line-height: 90rpx;
    width: 370rpx;
}
.eqn .eqo .c {
    color: #9c9c9c;
    font-weight: 400;
}
.eqn .eqo .h9 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.eqn .eqo .h9 text {
    color: #58595b;
}
</style>
