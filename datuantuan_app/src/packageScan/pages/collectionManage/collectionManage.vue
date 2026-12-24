<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="code-template" v-if="false">
            <v class="fpl">
                <v @tap.native.stop.prevent="handleCodeDetail($event, { code: item })" class="d5p" :data-code="item">
                    <v class="cr0">{{ item.codeName || '无名码' }}</v>
                    <v class="d6c" v-if="item.isDefault">默认</v>
                    <v class="fpm" v-if="item.disable">已停用</v>
                    <v class="fpn"></v>
                </v>
                <v class="cml">
                    <v @tap.native.stop.prevent="handleCodeRecords($event, { code: item })" class="fpo" :data-code="item">交易记录</v>
                    <v @tap.native.stop.prevent="handleCodeOperations($event, { code: item })" class="fpp" :data-code="item"></v>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="record-template" v-if="false">
            <v @tap.native.stop.prevent="handleRecordClick($event, { record: item })" class="fpd" :data-record="item">
                <v class="d5p">
                    <j externalClass="h" :src="item.avatar"></j>
                </v>
                <v class="fpe">
                    <v class="fpf">{{ item.nickName }}</v>
                    <v class="eyw">
                        <v class="alo">{{ item.dateTimeStr }}</v>
                        <v class="fpg">({{ item.codeName }})</v>
                    </v>
                </v>
                <v class="cml">+{{ item.orderAmount }}</v>
            </v>
        </block>
        <r style="display: contents">
            <el usePlace title="线下收款"></el>
            <v class="fo1">
                <v class="c96" v-if="limitNotice">
                    <v class="dd">{{ limitNotice }}</v>
                </v>
                <qz :activeTabKey="activeTabKey" @change="handleTabChange" :tabs="tabList"></qz>
                <v class="fo2" v-if="activeTabKey === tabTypes.DAILY_OVERVIEW">
                    <v class="fo3">
                        <v class="fo4">
                            <v class="fo5">￥</v>
                            <v class="fo6">{{ dailyAmount.before }}</v>
                            <v class="fo7" v-if="dailyAmount.after">.{{ dailyAmount.after }}</v>
                            <v @tap.native.stop.prevent="refreshTodayOverView" class="aix">
                                <v class="fo8"></v>
                                <v class="fo9">刷新</v>
                            </v>
                        </v>
                        <v class="fo_">
                            <v class="ffm">共{{ todayOrderNum }}笔,</v>
                            <v @tap.native.stop.prevent="jumpToWithdraw" class="fo-">
                                去提现
                                <v class="ev"></v>
                            </v>
                        </v>
                    </v>
                    <v class="fpa">
                        <v class="fpb">
                            <v class="left">
                                <text class="l4">交易记录</text>
                                <text class="record-date">({{ todayTimeStr }})</text>
                            </v>
                            <v @tap.native.stop.prevent="forwardRecords" class="right">
                                <v class="af2">查看全部</v>
                                <v class="fpc"></v>
                            </v>
                        </v>
                        <v class="b8b">
                            <s
                                @loadMore="loadMoreRecord"
                                :hasMore="hasMoreRecord"
                                :loading="isLoading"
                                noMoreBgColor="#FFFFFF"
                                :noMoreText="recordList.length > 0 ? '没有更多了' : ''"
                                :rootMargin="1000"
                                v-if="recordList.length"
                            >
                                <v class="enu">
                                    <v class="l7" v-for="(item, index) in recordList" :key="index">
                                        <!-- parse <template is="record-template" :data="{record:item}"></template> -->
                                        <block name="record-template">
                                            <v @tap.native.stop.prevent="handleRecordClick($event, { record: item })" class="fpd" :data-record="item">
                                                <v class="d5p">
                                                    <j externalClass="h" :src="item.avatar"></j>
                                                </v>
                                                <v class="fpe">
                                                    <v class="fpf">{{ item.nickName }}</v>
                                                    <v class="eyw">
                                                        <v class="alo">{{ item.dateTimeStr }}</v>
                                                        <v class="fpg">({{ item.codeName }})</v>
                                                    </v>
                                                </v>
                                                <v class="cml">+{{ item.orderAmount }}</v>
                                            </v>
                                        </block>
                                    </v>
                                </v>
                            </s>
                            <v class="tt" v-else>
                                <bw hintText="暂无交易记录" type="default"></bw>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="fph" v-else>
                    <v class="fpi">
                        <s @loadMore="loadMoreCode" :hasMore="hasMoreCode" :loading="isLoading" noMoreText="" :rootMargin="1000" v-if="codeList.length">
                            <v class="enu">
                                <v class="fpj" v-for="(item, index) in codeList" :key="index">
                                    <!-- parse <template is="code-template" :data="{code:item}"></template> -->
                                    <block name="code-template">
                                        <v class="fpl">
                                            <v @tap.native.stop.prevent="handleCodeDetail($event, { code: item })" class="d5p" :data-code="item">
                                                <v class="cr0">{{ item.codeName || '无名码' }}</v>
                                                <v class="d6c" v-if="item.isDefault">默认</v>
                                                <v class="fpm" v-if="item.disable">已停用</v>
                                                <v class="fpn"></v>
                                            </v>
                                            <v class="cml">
                                                <v @tap.native.stop.prevent="handleCodeRecords($event, { code: item })" class="fpo" :data-code="item">交易记录</v>
                                                <v @tap.native.stop.prevent="handleCodeOperations($event, { code: item })" class="fpp" :data-code="item"></v>
                                            </v>
                                        </v>
                                    </block>
                                </v>
                            </v>
                        </s>
                    </v>
                    <v class="fpk">
                        <v class="d_w">
                            <v @tap.native="handleAddCode" class="btn">新增收款码</v>
                        </v>
                        <t></t>
                    </v>
                    <v class="zu">
                        <t></t>
                    </v>
                </v>
            </v>
            <q0 @close="closeCodeDialog" @confirm="handleConfirmCode" :codeName="selectedCode.codeName" v-if="codeDialogVisible"></q0>
            <d2 @cancel="closeCodeOperations" @chooseChange="onChooseCodeOperation" :options="operationList" :show="showCodeOperations"></d2>
            <q1 @close="closeCodeDetailPanel" @modify="handleModifyCode" :codeItem="selectedCode" v-if="showCodeDetailPanel"></q1>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
require('../../../n/bh/a');
require('@ktt/titan-cli');
var o = require('../../c');
var i = [
    {
        tabKey: o.T.DAILY_OVERVIEW,
        tabName: '今日收款概况'
    },
    {
        tabKey: o.T.MY_CODE_LIST,
        tabName: '我的收款码'
    }
];
var d = 'modify';
var s = 'check';
(0, a.p)({
    pageProperties: o.C,
    mixins: [t.h9],
    data: {
        tabList: i,
        tabTypes: o.T,
        activeTabKey: o.T.DAILY_OVERVIEW,
        dailyAmount: (0, o.f)('0'),
        todayOrderNum: 0,
        recordList: [],
        hasMoreRecord: false,
        codeList: [],
        hasMoreCode: false,
        selectedCode: {},
        viewBalance: false
    },
    onSignIn() {
        this.todayTime = (0, o.g)();
        var e = (0, o.a)(this.todayTime, 'YYYY/MM/dd');
        this.setData({
            todayTimeStr: e
        });
        this.recordPageNumber = 1;
        this.codePageNumber = 1;
        this.initData();
        this.getLimitInfo();
        this.queryMyAdminPerm(false, this.updateAdminPermView);
    },
    updateAdminPermView() {
        this.setData({
            viewBalance: this.checkPerm('view_balance', false)
        });
    },
    initData: (0, t._)(function () {
        var that = this;
        var { activeTabKey: a } = that;
        return (0, t.d)(
            function () {
                return a === o.T.DAILY_OVERVIEW ? (0, t.a8)(that.loadDailyOverView()) : (0, t.a8)(that.loadMyCodeData());
            },
            function () {
                that.isChangingTab = false;
            }
        );
    }),
    getLimitInfo: (0, t._)(function () {
        var that = this;
        return (0, t.f)((0, t.bg)().getConfig(), function (a) {
            var o = (0, t.k)(a, 'payCodeLimit') || {};
            if (o && o.notice) {
                var i = o.notice;
                that.setData({
                    limitNotice: i
                });
            }
        });
    }),
    handleTabChange(e) {
        var { tabKey: a } = (0, t.g)(e);
        this.isChangingTab ||
            (this.$click({
                page_el_sn: 5290710,
                extParams: {
                    tab_id: a
                }
            }),
            this.setData(
                {
                    activeTabKey: a
                },
                () => {
                    this.isChangingTab = true;
                    this.initData();
                }
            ));
    },
    refreshTodayOverView() {
        this.$click({
            page_el_sn: 5290697
        });
        this.initData();
    },
    loadDailyOverView: (0, t._)(function () {
        var that = this;
        that.recordPageNumber = 1;
        return (0, t.a8)(Promise.all([that.loadTodayAmount(), that.loadRecordList(true)]));
    }),
    loadMyCodeData: (0, t._)(function () {
        this.codePageNumber = 1;
        return (0, t.a8)(this.loadCodeList(true));
    }),
    loadTodayAmount: (0, t._)(function () {
        var that = this;
        return that
            .$baseRequest(
                e(
                    e({}, o.i),
                    {},
                    {
                        data: {}
                    }
                )
            )
            .then((e) => {
                var a = (e && e.result) || {};
                that.setData({
                    dailyAmount: (0, o.f)(a.receiveAmt || '0'),
                    todayOrderNum: a.receiveCnt || 0
                });
            });
    }),
    loadMoreRecord() {
        this.loadRecordList();
    },
    loadRecordList(a) {
        if (a) {
            this.$showLoading();
        }
        var { isLoading: i } = this;
        i ||
            this.setData({
                isLoading: true
            });
        var d = {
            hasMoreRecord: false,
            isLoading: false
        };
        var s = 1 === this.recordPageNumber;
        return this.$baseRequest(
            e(
                e({}, o.q),
                {},
                {
                    data: {
                        pageSize: 10,
                        pageNumber: this.recordPageNumber,
                        endTime: this.todayTime
                    }
                }
            )
        )
            .then((e) => {
                if (a) {
                    this.$hideLoading();
                }
                var i = (0, t.k)(e, 'result.flowElementVolist') || [];
                if (i && i.length) {
                    this.recordPageNumber++;
                    d.hasMoreRecord = true;
                    i = i.map(o.b);
                    var r = s ? i : this.recordList.concat(i);
                    d.recordList = r;
                }
                this.setData(d);
            })
            .catch(() => {
                if (a) {
                    this.$hideLoading();
                }
                this.setData(d);
            });
    },
    loadMoreCode() {
        this.loadCodeList();
    },
    loadCodeList(a) {
        if (a) {
            this.$showLoading();
        }
        var { isLoading: i } = this;
        i ||
            this.setData({
                isLoading: true
            });
        var d = {
            hasMoreCode: false,
            isLoading: false
        };
        var s = 1 === this.codePageNumber;
        return this.$baseRequest(
            e(
                e({}, o.c),
                {},
                {
                    data: {
                        pageSize: 10,
                        pageNo: this.codePageNumber
                    }
                }
            )
        )
            .then((e) => {
                if (a) {
                    this.$hideLoading();
                }
                var i = (0, t.k)(e, 'result.list') || [];
                if (i && i.length) {
                    this.codePageNumber++;
                    d.hasMoreCode = true;
                    i = i.map(o.d);
                    var r = s ? i : this.codeList.concat(i);
                    d.codeList = r;
                }
                this.setData(d);
            })
            .catch(() => {
                if (a) {
                    this.$hideLoading();
                }
                this.setData(d);
            });
    },
    handleAddCode() {
        this.setData({
            codeDialogVisible: true,
            selectedCode: {}
        });
    },
    closeCodeDialog() {
        this.setData({
            codeDialogVisible: false
        });
    },
    handleCodeDetail: (0, t._)(function (e) {
        var { code: a } = (0, t.g)(e);
        this.toggleCodeDetail(a);
        return (0, t.f)();
    }),
    toggleCodeDetail: (0, t._)(function (a, o) {
        if (void 0 === o) {
            o = true;
        }
        var that = this;
        if (o) {
            that.$showLoading();
        }
        return (0, t.f)(that.queryCodeDetail(a.codeNo), function (t) {
            that.setData({
                selectedCode: e(e({}, a), t),
                showCodeDetailPanel: true
            });
            if (o) {
                that.$hideLoading();
            }
        });
    }),
    closeCodeDetailPanel() {
        this.setData({
            showCodeDetailPanel: false
        });
    },
    handleConfirmCode: (0, t._)(function (e) {
        var that = this;
        var { selectedCode: i, codeList: d, showCodeDetailPanel: s } = that;
        that.$showLoading();
        var r = i && i.codeNo;
        var { codeName: n } = (0, t.g)(e);
        return (0, t.d)(
            function () {
                return r
                    ? (0, t.f)(
                          that.modifyCode({
                              codeNo: i.codeNo,
                              codeName: n
                          }),
                          function (e) {
                              return (0, t.D)(function () {
                                  if (e) {
                                      i.codeName = n;
                                      that.setData({
                                          selectedCode: i
                                      });
                                      that.updateCodeItemInList(i);
                                      return (0, t.d)(
                                          function () {
                                              if (s) {
                                                  return (0, t.a8)(that.toggleCodeDetail(i, false));
                                              }
                                          },
                                          function () {
                                              that.closeCodeDialog();
                                          }
                                      );
                                  }
                              });
                          }
                      )
                    : (0, t.f)(
                          that.addCode({
                              codeName: n
                          }),
                          function (e) {
                              return (0, t.D)(function () {
                                  if (e) {
                                      var i = (0, o.d)(e);
                                      d.splice(1, 0, i);
                                      that.setData({
                                          selectedCode: i,
                                          codeList: d
                                      });
                                      return (0, t.f)(that.toggleCodeDetail(i), function () {
                                          that.closeCodeDialog();
                                      });
                                  }
                              });
                          }
                      );
            },
            function () {
                that.$hideLoading();
            }
        );
    }),
    handleCodeOperations(e) {
        var { code: a } = (0, t.g)(e);
        var o = [
            {
                id: s,
                title: '查看收款码编号'
            },
            {
                id: 'op',
                title: a.disable ? '重新启用' : '停用'
            }
        ];
        a.isDefault ||
            o.unshift({
                id: d,
                title: '修改名称'
            });
        this.setData({
            showCodeOperations: true,
            operationList: o,
            selectedCode: a
        });
    },
    onChooseCodeOperation(e) {
        var { idx: a } = (0, t.g)(e);
        var { operationList: o = [] } = this;
        switch (o[a].id) {
            case d:
                this.handleModifyCode();
                break;
            case s:
                this.checkPayCodeNo();
                break;
            case 'op':
                this.opPayCode();
                break;
            default:
                this.closeCodeOperations();
        }
    },
    closeCodeOperations() {
        this.setData({
            showCodeOperations: false,
            operationList: [],
            selectedCode: {}
        });
    },
    handleModifyCode() {
        this.setData({
            codeDialogVisible: true
        });
    },
    opPayCode() {
        var { selectedCode: e } = this;
        e.disable ? this.startPayCode() : this.stopPayCode();
        this.setData({
            showCodeOperations: false,
            operationList: []
        });
    },
    startPayCode: (0, t._)(function () {
        var that = this;
        var { selectedCode: a } = that;
        return (0, t.f)(
            that.$showModal({
                title: '确定重新开启“' + a.codeName + '”收款码?',
                cancelText: '取消',
                confirmText: '重新开启'
            }),
            function (i) {
                return (0, t.D)(function () {
                    if (i.confirm) {
                        return (0, t.f)(
                            that.opCode({
                                codeNo: a.codeNo,
                                opType: o.P.START
                            }),
                            function (t) {
                                if (t) {
                                    that.$showToast({
                                        title: '开启成功'
                                    });
                                    a.status = o.j.ENABLE;
                                    that.updateCodeItemInList(a);
                                }
                            }
                        );
                    }
                });
            }
        );
    }),
    stopPayCode: (0, t._)(function () {
        var that = this;
        var { selectedCode: a } = that;
        return (0, t.f)(
            that.$showModal({
                title: '确定停用“' + a.codeName + '”收款码?',
                content: '使用后该付款码无法继续使用，已产生的交易不受影响',
                cancelText: '取消',
                confirmText: '确定停用'
            }),
            function (i) {
                return (0, t.D)(function () {
                    if (i.confirm) {
                        return (0, t.f)(
                            that.opCode({
                                codeNo: a.codeNo,
                                opType: o.P.STOP
                            }),
                            function (t) {
                                if (t) {
                                    that.$showToast({
                                        title: '收款码已停用'
                                    });
                                    a.status = o.j.DISABLE;
                                    that.updateCodeItemInList(a);
                                }
                            }
                        );
                    }
                });
            }
        );
    }),
    checkPayCodeNo() {
        var { selectedCode: e } = this;
        this.$showModal({
            title: '收款码编号：' + e.codeNo,
            showCancel: false,
            confirmText: '知道了'
        });
    },
    addCode(t) {
        var { codeName: a } = t;
        return this.$baseRequest(
            e(
                e({}, o.e),
                {},
                {
                    data: {
                        codeName: a
                    }
                }
            )
        ).then((e) => e.result);
    },
    modifyCode(t) {
        var { codeNo: a, codeName: i } = t;
        return this.$baseRequest(
            e(
                e({}, o.m),
                {},
                {
                    data: {
                        codeNo: a,
                        codeName: i
                    }
                }
            )
        ).then((e) => e.result);
    },
    queryCodeDetail(t) {
        return this.$baseRequest(
            e(
                e({}, o.h),
                {},
                {
                    data: {
                        codeNo: t
                    }
                }
            )
        ).then((e) => e.result);
    },
    opCode(t) {
        var { codeNo: a, opType: i } = t;
        return this.$baseRequest(
            e(
                e({}, o.p),
                {},
                {
                    data: {
                        codeNo: a,
                        opType: i
                    }
                }
            )
        ).then((e) => e.result);
    },
    updateCodeItemInList(e) {
        var { codeList: t } = this;
        this.setData({
            codeList: t.map((t) => (t.codeNo === e.codeNo ? (0, o.d)(e) : t))
        });
    },
    handleRecordClick(e) {
        var { record: a } = (0, t.g)(e);
        (0, t.O)({
            url: t.L.payRecordDetail,
            params: {
                order_sn: a.orderSn
            }
        });
    },
    forwardRecords() {
        this.$click({
            page_el_sn: 5290700
        });
        (0, t.O)({
            url: t.L.payRecords
        });
    },
    handleCodeRecords(e) {
        var { code: a } = (0, t.g)(e);
        (0, t.O)({
            url: t.L.payRecords,
            params: {
                code_no: a.codeNo
            }
        });
    },
    jumpToWithdraw() {
        this.$click({
            page_el_sn: 5290698
        });
        this.viewBalance
            ? (0, t.O)({
                  url: t.L.finance
              })
            : this.$showToast({
                  title: '无权限，请联系团长开通',
                  icon: 'none'
              });
    }
});
</script>
<style>
.fo1 {
    line-height: 1;
}
.fo1 .c96 {
    align-items: center;
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    justify-content: space-between;
    padding: 16rpx 32rpx;
}
.fo1 .c96 .dd {
    font-size: 26rpx;
    line-height: 34rpx;
}
.fo1 .zu {
    padding-top: 150rpx;
}
.fo2 .fo3 {
    align-items: center;
    background-color: #fff;
    color: #151516;
    display: flex;
    flex-direction: column;
    margin-bottom: 24rpx;
    padding: 64rpx 0;
}
.fo2 .fo3 .fo4 {
    align-items: flex-end;
    display: flex;
    font-weight: 700;
}
.fo2 .fo3 .fo4 .fo5 {
    font-size: 40rpx;
}
.fo2 .fo3 .fo4 .fo6 {
    font-family: ktt-number;
    font-size: 64rpx;
    position: relative;
    top: 4rpx;
}
.fo2 .fo3 .fo4 .fo7 {
    font-family: ktt-number;
    font-size: 40rpx;
}
.fo2 .fo3 .fo4 .aix {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    display: flex;
    font-weight: 400;
    height: 36rpx;
    justify-content: center;
    margin-left: 8rpx;
    width: 100rpx;
}
.fo2 .fo3 .fo4 .aix .fo8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/feb8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-right: 2rpx;
    margin-top: -2rpx;
    width: 30rpx;
}
.fo2 .fo3 .fo4 .aix .fo9 {
    color: #58595b;
    font-size: 24rpx;
}
.fo2 .fo3 .fo_ {
    align-items: center;
    display: flex;
    font-size: 32rpx;
    margin-top: 36rpx;
}
.fo2 .fo3 .fo_ .ffm {
    color: #58595b;
}
.fo2 .fo3 .fo_ .fo- {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
}
.fo2 .fo3 .fo_ .fo- .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c6d4.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 26rpx;
    margin-left: 4rpx;
    width: 16rpx;
}
.fo2 .fpa {
    background-color: #fff;
    color: #9c9c9c;
    font-size: 28rpx;
    min-height: calc(100vh - 400rpx);
}
.fo2 .fpa .fpb {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 98rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.fo2 .fpa .fpb .left {
    align-items: center;
    display: flex;
    line-height: 48rpx;
}
.fo2 .fpa .fpb .left .l4 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.fo2 .fpa .fpb .right {
    align-items: center;
    display: flex;
    margin-left: 20rpx;
}
.fo2 .fpa .fpb .right .af2 {
    margin-right: 4rpx;
}
.fo2 .fpa .fpb .right .fpc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 24rpx;
    width: 24rpx;
}
.fo2 .fpa .b8b .enu {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.fo2 .fpa .b8b .l7 {
    margin-bottom: 48rpx;
}
.fo2 .fpa .b8b .l7:last-child {
    margin-bottom: 0;
}
.fo2 .fpa .tt {
    min-height: 480px;
    position: relative;
}
.fpd {
    align-items: center;
    display: flex;
    overflow: hidden;
    white-space: nowrap;
}
.fpd .d5p {
    flex-shrink: 0;
    margin-right: 20rpx;
}
.fpd .d5p,
.fpd .d5p .h {
    border-radius: 8rpx;
    height: 80rpx;
    overflow: hidden;
    width: 80rpx;
}
.fpd .fpe {
    flex: 1;
    padding-top: 4rpx;
}
.fpd .fpe,
.fpd .fpe .fpf {
    overflow: hidden;
    white-space: nowrap;
}
.fpd .fpe .fpf {
    color: #151516;
    font-size: 28rpx;
    margin-bottom: 16rpx;
    text-overflow: ellipsis;
}
.fpd .fpe .eyw {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    overflow: hidden;
    white-space: nowrap;
}
.fpd .fpe .eyw .alo {
    margin-right: 6rpx;
}
.fpd .fpe .eyw .fpg {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fpd .cml {
    align-items: center;
    color: #151516;
    display: flex;
    flex-shrink: 0;
    font-family: ktt-number;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: center;
    margin-left: 14rpx;
}
.fph .fpi {
    background-color: #fff;
}
.fph .fpi .fpj {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.fph .fpi .fpj:last-child {
    border-bottom: none;
}
.fph .fpk {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
}
.fph .fpk .d_w {
    display: flex;
    padding: 24rpx 32rpx;
}
.fph .fpk .d_w .btn {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.fph .fpk .d_w .btn,
.fpl {
    align-items: center;
    display: flex;
}
.fpl {
    color: #151516;
    font-size: 28rpx;
    height: 96rpx;
    overflow: hidden;
    padding: 0 32rpx;
    white-space: nowrap;
}
.fpl .d5p {
    align-items: center;
    display: flex;
    flex: 1;
}
.fpl .d5p,
.fpl .d5p .cr0 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fpl .d5p .cr0 {
    color: #151516;
    font-size: 28rpx;
    margin-right: 4rpx;
}
.fpl .d5p .d6c {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.fpl .d5p .d6c,
.fpl .d5p .fpm {
    align-items: center;
    border-radius: 4rpx;
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    padding: 0 8rpx;
}
.fpl .d5p .fpm {
    background: rgba(0, 0, 0, 0.08);
    color: #9c9c9c;
}
.fpl .d5p .fpn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    flex-shrink: 0;
    height: 26rpx;
    margin-left: 8rpx;
    width: 26rpx;
}
.fpl .cml {
    flex-shrink: 0;
    margin-left: 72rpx;
}
.fpl .cml,
.fpl .cml .fpo {
    align-items: center;
    display: flex;
}
.fpl .cml .fpo {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 6rpx;
    font-size: 24rpx;
    height: 48rpx;
    justify-content: center;
    margin-right: 32rpx;
    width: 128rpx;
}
.fpl .cml .fpp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/54bd.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 44rpx;
    width: 44rpx;
}
@import '@/packageScan/pages/collectionManage/collectionManage.css';
</style>
