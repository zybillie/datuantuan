<template>
    <view>
        <r style="display: contents">
            <el usePlace title="渠道订阅码"></el>
            <block v-if="showPageContent">
                <s @loadMore="loadChannelSubscribeList" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading" noMoreBgColor="transparent" v-if="listData.length > 0">
                    <v @tap.native="goToChannelData($event, { idx: index })" class="eqj" :data-idx="index" v-for="(item, index) in listData" :key="index">
                        <v class="bk6">
                            <g
                                lazyLoad
                                showImgLoading
                                @tap.native.stop.prevent="handlePreviewImg($event, { idx: index })"
                                :data-idx="index"
                                externalClass="att"
                                mode="aspectFill"
                                :quality="50"
                                :resizeMaxWidth="140"
                                :src="item.codeUrl"
                            ></g>
                            <v class="right">
                                <v class="b50">
                                    <v class="e0h">
                                        <text>{{ item.codeName }}</text>
                                        <g
                                            @tap.native.stop.prevent="handleMore($event, { idx: index })"
                                            :data-idx="index"
                                            externalClass="f1"
                                            :src="imgUtil.getCDNImgURL('wx/08b8')"
                                        ></g>
                                    </v>
                                    <v class="fi3">投放页面：{{ item.codeType === 2 ? '专题' : '个人主页' }}</v>
                                    <v class="fi3">{{ item.createStr }}</v>
                                </v>
                                <v @tap.native.stop.prevent="handleSaveSubscribe($event, { idx: index })" class="fi4" :data-idx="index">保存订阅码</v>
                            </v>
                        </v>

                        <v class="s-">
                            <v class="fi5">
                                <text class="fi6" v-for="(item, index1) in item.statList" :key="index1">{{ item }}</text>
                            </v>
                            <v class="d dv7"></v>
                        </v>
                    </v>
                </s>
                <v class="tt" v-else>
                    <bw hintText="暂无渠道订阅码" type="search"></bw>
                </v>
                <t deltaHeight="140"></t>
                <v class="ha">
                    <v class="fi7">
                        <v @tap.native="goToIntro" class="fi8">
                            <g externalClass="gp" :src="imgUtil.getCDNImgURL('wx/96d4')"></g>
                            <text class="t">功能介绍</text>
                        </v>
                        <v @tap.native="goToCreate" class="btn">
                            <g externalClass="a-u" :src="imgUtil.getCDNImgURL('wx/e14a')"></g>
                            新建
                        </v>
                    </v>
                    <t></t>
                </v>
            </block>
            <i wxModal @cancel="cancelDeleteModal" @confirm="confirmDeleteModal" cancelText="取消" confirmText="确定" :show="showDeleteModal">
                <v class="d5h">
                    <v class="t">
                        确定删除“
                        <text style="color: #07c160">{{ deleteName }}</text>
                        ”吗？
                    </v>
                    <v class="dd">删除后，将无法统计该订阅码的订阅和下单数据</v>
                </v>
            </i>
            <d2 @close="switchOperationPanel" @onValueChange="handleOperateChange" :options="operatePanelOptions" :show="showOperatePanel"></d2>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var o = require('../../$/a5');
var i = require('../../$/ld');
var r = require('../../c');
(0, o.p)({
    pageProperties: r.i,
    data: {
        listData: [],
        loading: false,
        hasMore: false,
        showOperatePanel: false,
        operatePanelOptions: [
            {
                key: 0,
                title: '修改名称'
            },
            {
                key: 1,
                title: '删除'
            }
        ],
        showDeleteModal: false,
        loadMoreError: false,
        showPageContent: false
    },
    currentItem: {
        codeNo: '',
        idx: -1
    },
    pagination: {
        pageNumber: 1,
        pageSize: 20
    },
    codeImgMap: {},
    onSignIn: (0, a._)(function () {
        var that = this;
        that.$showLoading();
        return (0, a.f)(that.loadChannelSubscribeList(), function () {
            if (that.listData.length) {
                that.setData({
                    showPageContent: true
                });
            } else {
                (0, a.je)({
                    pageName: 'ktt_channel_subscribe_intro'
                });
            }
            that.$hideLoading();
        });
    }),
    loadChannelSubscribeList: (0, a._)(function () {
        var that = this;
        var { pageNumber: o, pageSize: i } = that.pagination;
        that.setData({
            loading: true,
            loadMoreError: false
        });
        return (0, a.f)(
            that
                .$baseRequest(
                    t(
                        t({}, r.j),
                        {},
                        {
                            data: {
                                page_number: o,
                                page_size: i
                            }
                        }
                    )
                )
                .catch(() => {
                    that.setData({
                        loadMoreError: true
                    });
                }),
            function (t) {
                var { result: i = {} } = t || {};
                var r = that.genStatInfoProcesser(i.stat_info);
                var { codeList: n } = (0, a.gA)(i);
                var s = that.formatCodeList(n, [r]);
                that.setData({
                    listData: 1 === o ? s : that.listData.concat(s),
                    loading: false,
                    hasMore: s.length >= that.pagination.pageSize
                });
                that.pagination.pageNumber += 1;
            }
        );
    }),
    formatCode(e, o) {
        if (void 0 === o) {
            o = [];
        }
        var { creator: i = '', createdTime: r = 0 } = e;
        var n = o.reduce((a, o) => t(t({}, a), o(e)), {});
        return t(
            t(t({}, e), n),
            {},
            {
                createStr: a.N.formatTime(r / 1000, 'YYYY/MM/dd hh:mm') + '由' + i + '创建'
            }
        );
    },
    formatCodeList(e, t) {
        var that = this;
        if (void 0 === e) {
            e = [];
        }
        if (void 0 === t) {
            t = [];
        }
        return e.map(function (e) {
            if (void 0 === e) {
                e = {};
            }
            return that.formatCode(e, t);
        });
    },
    genStatInfoProcesser: function (e) {
        if (void 0 === e) {
            e = {};
        }
        return (t) => {
            var { codeNo: o = '' } = t;
            var { incrSubCnt: i = 0, subCnt: r = 0 } = (0, a.gA)(e[o]) || {};
            return {
                statList: ['昨日新增订阅：' + i, '累计新增订阅：' + r]
            };
        };
    },
    goToCreate() {
        this.$addNextShowCallback(() => {
            this.reset();
            this.loadChannelSubscribeList();
        });
        (0, i.n)({
            url: a.L.createChannelSubscribe
        });
    },
    reset() {
        this.pagination = {
            pageNumber: 1,
            pageSize: 20
        };
    },
    handleMore(e) {
        var { idx: t } = (0, a.g)(e);
        var { listData: o } = this;
        var { codeNo: i } = o[t];
        if (i) {
            this.currentItem = {
                codeNo: i,
                idx: t
            };
            this.setData({
                showOperatePanel: !this.showOperatePanel
            });
        }
    },
    handleOperateChange(o) {
        var { value: i } = (0, a.g)(o);
        var { idx: r } = this.currentItem;
        var { codeName: n, codeNo: s } = this.listData[r];
        switch (i) {
            case 0:
                this.$eventChannel.cancel(289);
                this.$eventChannel.on(289, (a) => {
                    var o = this.formatCode(a);
                    var i = this.listData[r];
                    this.codeImgMap[a.codeNo] = o.codeUrl;
                    this.setData(e({}, 'listData[' + this.currentItem.idx + ']', t(t({}, i), o)));
                });
                (0, a.O)({
                    url: a.L.createChannelSubscribe,
                    params: {
                        code_no: s
                    }
                });
                break;
            case 1:
                if (n) {
                    this.setData({
                        deleteName: n.length > 7 ? n.slice(0, 7) + '...' : n,
                        showDeleteModal: true
                    });
                }
        }
    },
    handlePreviewImg: (0, a._)(function (e) {
        var { idx: t } = (0, a.g)(e);
        var { codeNo: o } = this.listData[t];
        return (0, a.f)(
            this.updateCodeImg({
                codeNo: o,
                idx: t
            }),
            function (e) {
                a.w
                    .previewImage({
                        current: e,
                        urls: [e]
                    })
                    .catch(a.e);
            }
        );
    }),
    updateCodeImg: (0, a._)(function (o) {
        var { codeNo: i = '', idx: n = -1, needUpdate: s = false } = void 0 === o ? {} : o;
        var that = this;
        return !s && i && that.codeImgMap[i]
            ? that.codeImgMap[i]
            : (0, a.f)(
                  that
                      .$baseRequest(
                          t(
                              t({}, r.k),
                              {},
                              {
                                  data: {
                                      code_no: i
                                  }
                              }
                          )
                      )
                      .catch(a.e),
                  function (t) {
                      var { result: { codeInfo: { codeUrl: a = '' } = {} } = {} } = t || {};
                      if (a) {
                          that.codeImgMap[i] = a;
                          if (n >= 0) {
                              that.setData(e({}, 'listData[' + n + '].codeUrl', a));
                          }
                      }
                      return a;
                  }
              );
    }),
    switchOperationPanel() {
        this.setData({
            showOperatePanel: !this.showOperatePanel
        });
    },
    deleteItem: (0, a._)(function () {
        var that = this;
        var { codeNo: o, idx: i } = that.currentItem;
        return (0, a.f)(
            that
                .$baseRequest(
                    t(
                        t({}, r.l),
                        {},
                        {
                            data: {
                                code_no: o
                            }
                        }
                    )
                )
                .catch(a.e),
            function (t) {
                var { success: a = false } = t || {};
                if (a) {
                    var { listData: r } = that;
                    r.splice(i, 1);
                    that.setData({
                        listData: r
                    });
                    delete that.codeImgMap[o];
                    that.$showToast({
                        icon: 'none',
                        title: '删除成功'
                    });
                }
            }
        );
    }),
    cancelDeleteModal() {
        this.setData({
            showDeleteModal: false
        });
    },
    confirmDeleteModal() {
        this.deleteItem();
        this.setData({
            showDeleteModal: false
        });
    },
    goToIntro() {
        (0, a.T)({
            pageName: 'ktt_channel_subscribe_intro'
        });
    },
    handleSaveSubscribe: (0, a._)(function (e) {
        var { idx: t } = (0, a.g)(e);
        var { codeNo: o } = this.listData[t];
        return (0, a.f)(
            this.updateCodeImg({
                codeNo: o,
                idx: t
            }),
            function (e) {
                (0, a.Q)(e, {
                    successToast: '已保存到系统相册'
                }).catch(a.e);
            }
        );
    }),
    goToChannelData(e) {
        var { idx: t } = (0, a.g)(e);
        var { codeNo: o, codeName: i } = this.listData[t];
        (0, a.T)({
            pageName: 'ktt_channel_subscribe_data',
            params: {
                code_no: o,
                code_name: i
            }
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.eqj {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 24rpx;
    padding: 32rpx 24rpx 0;
}
.eqj .bk6 {
    display: flex;
    padding-bottom: 30rpx;
}
.eqj .bk6 .att {
    height: 216rpx;
    width: 140rpx;
}
.eqj .bk6 .right {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
    margin-left: 20rpx;
    padding: 8rpx 0;
}
.eqj .bk6 .right .b50 .e0h {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 500;
    justify-content: space-between;
    line-height: 34rpx;
}
.eqj .bk6 .right .b50 .e0h > text {
    max-width: 454rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eqj .bk6 .right .b50 .e0h .f1 {
    height: 40rpx;
    width: 40rpx;
}
.eqj .bk6 .right .b50 .fi3 {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.eqj .bk6 .right .fi4 {
    background-color: #07c160;
    border-radius: 4px;
    color: #fff;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    width: 172rpx;
}
.eqj .s- {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.031);
    display: flex;
    justify-content: space-between;
    padding: 18rpx 0;
}
.eqj .s- .fi5 {
    color: #58595b;
    font-size: 24rpx;
}
.eqj .s- .fi5 .fi6 {
    margin-right: 32rpx;
}
.eqj .s- .dv7 {
    opacity: 0.8;
}
.d5h .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
    margin-bottom: 20rpx;
}
.d5h .dd {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx 24rpx 24rpx 16rpx;
    position: fixed;
    right: 0;
}
.ha .fi7 {
    display: flex;
}
.ha .fi7 .fi8 {
    align-items: center;
    display: flex;
    flex-direction: column;
    width: 156rpx;
}
.ha .fi7 .fi8 .gp {
    height: 52rpx;
    width: 52rpx;
}
.ha .fi7 .fi8 .t {
    color: #9c9c9c;
    font-size: 22rpx;
}
.ha .fi7 .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-grow: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-left: 16rpx;
}
.ha .fi7 .btn .a-u {
    height: 26rpx;
    margin-right: 9rpx;
    width: 28rpx;
}
</style>
