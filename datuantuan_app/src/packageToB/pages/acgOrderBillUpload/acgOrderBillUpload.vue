<template>
    <view>
        <r style="display: contents">
            <el usePlace title="上传账单对账"></el>
            <v class="apx">
                <v class="t">需对账的团购</v>
                <v class="ghm">
                    <v @tap.native="handleChangeActivity" class="jv">
                        <g externalClass="ghn" mode="aspectFill" :src="activityDetail.goodsPicList[0].picUrl" v-if="activityDetail.goodsPicList[0]"></g>
                        <v class="a1q">{{ activityDetail.activityTitle }}</v>
                        <v class="d"></v>
                    </v>
                    <v>团购时间：{{ activityDetail.time }}</v>
                </v>
            </v>
            <v class="gho">
                <v class="t">上传账单</v>
                <v @tap.native="handleChooseFile($event, { log: '9889435' })" class="ghp" data-log="9889435">
                    <v class="gu">从微信选择文件</v>
                    <v>账单格式支持csv</v>
                </v>
                <v class="lq">微信账单下载方式：【微信】APP右下角“我的”-服务-钱包-账单-右上角“客服中心”-下载账单。</v>
                <v class="lq">支付宝账单下载方式：【支付宝】APP右下角“我的”-账单-右上角“···”选择“开具交易流水证明”。</v>
                <v @tap.native="handleToWechatGuide" class="ghq ghr">微信账单导出办法</v>
                <v @tap.native="handleToZFBGuide" class="ghq ghs">支付宝账单导出办法</v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var e = require('../../$/a5');
var a = require('../../c');
var c = require('../../$/ld');
(0, e.p)({
    pageProperties: a.A,
    behaviors: [i.s, i.cd],
    data: {
        activityDetail: {
            goodsPicList: [],
            activityTitle: '',
            time: '',
            activityNo: ''
        }
    },
    onLoad() {
        var { activity_no: t } = this.$query;
        this.getActivityDetail({
            activityNo: t
        });
    },
    getActivityDetail(t) {
        var { activityNo: e } = t;
        this.$baseRequest({
            url: '/api/ktt_group/activity_feeds/query_feeds_by_no_list',
            method: 'POST',
            $c: true,
            $s: true,
            data: {
                activityNoList: [e]
            }
        }).then((t) => {
            var { result: { activityFeedList: a = [] } = {} } = t;
            var c = a[0];
            if (c) {
                var { activityTitle: r, startAt: s, endAt: o, goodsPicList: n } = c;
                this.setData({
                    activityDetail: {
                        goodsPicList: n || [],
                        activityNo: e,
                        activityTitle: r || '',
                        time: i.N.formatTime(s, 'YYYY/M/d') + '-' + i.N.formatTime(o, 'YYYY/M/d')
                    }
                });
            }
        });
    },
    handleChangeActivity() {
        var {
            activityDetail: { activityNo: t }
        } = this;
        this.$eventChannel.emitPromise(263, {
            ListModel: a.Q,
            activityNoList: t ? [t] : [],
            onSelect: (t) => {
                this.getActivityDetail(t[0]);
                (0, i.dy)();
            }
        });
        return (0, i.O)({
            url: i.L.crmSelectActivity
        });
    },
    handleToWechatGuide() {
        (0, i.O)({
            url: i.L.web,
            params: {
                src: 'https://mp.weixin.qq.com/s/kIbbo-2bGceCR46Nk8w5tA'
            }
        });
    },
    handleToZFBGuide() {
        (0, i.O)({
            url: i.L.web,
            params: {
                src: 'https://mp.weixin.qq.com/s/FbyGG5HrREeZn0BFJjc6qg'
            }
        });
    },
    handleChooseFile(e) {
        var that = this;
        this.standardLogClick(e);
        var s = () => {
            this.$hideLoading();
            this.$showToast({
                title: '没有匹配的账单，请重新选择文件'
            });
        };
        i.w
            .chooseMessageFile({
                count: 1,
                type: 'file',
                extension: ['csv']
            })
            .then(
                (0, i._)(function (e) {
                    var { path: o } = e.tempFiles[0] || {};
                    if (o) {
                        that.$showLoading();
                        return (0, i.f)((0, i.bP)('chain_sell', o).catch(i.e), function (e) {
                            var { url: o = '' } = e || {};
                            if (o) {
                                var {
                                    activityDetail: { activityTitle: n, activityNo: l }
                                } = that;
                                return (0, i.f)(
                                    that
                                        .$baseRequest({
                                            url: '/api/ktt_export/acg/upload_bill',
                                            method: 'POST',
                                            $s: true,
                                            $c: true,
                                            data: {
                                                url: o,
                                                activityNo: l
                                            }
                                        })
                                        .catch(i.e),
                                    function (e) {
                                        var { result: s } = e || {};
                                        return (0, i.D)(function () {
                                            if (null == s ? void 0 : s.ticket) {
                                                var e = false;
                                                return (0, i.G)(
                                                    (0, i.eT)(
                                                        function () {
                                                            return !e;
                                                        },
                                                        void 0,
                                                        function () {
                                                            return (0, i.f)(
                                                                that
                                                                    .$baseRequest(
                                                                        t(
                                                                            t({}, a.j),
                                                                            {},
                                                                            {
                                                                                data: {
                                                                                    ticket: s.ticket
                                                                                }
                                                                            }
                                                                        )
                                                                    )
                                                                    .then((t) => t.result)
                                                                    .catch(i.e),
                                                                function (t) {
                                                                    var { status: a } = t || {};
                                                                    return a === i.js.SUCCEED
                                                                        ? (that.$hideLoading(),
                                                                          that.$eventChannel.emitPromise(18, {
                                                                              selectActivity: {
                                                                                  activityTitle: n,
                                                                                  tagName: n,
                                                                                  id: l,
                                                                                  fetchParams: {
                                                                                      activityNo: l
                                                                                  }
                                                                              }
                                                                          }),
                                                                          (0, c.a)({
                                                                              url: i.L.checkAcgOrderPay
                                                                          }),
                                                                          void (e = true))
                                                                        : a !== i.js.RUNNING
                                                                        ? (that.$hideLoading(),
                                                                          that.$showToast({
                                                                              title: '没有匹配的账单，请重新选择文件'
                                                                          }),
                                                                          void (e = true))
                                                                        : (0, i.a8)((0, i.cP)(2000));
                                                                }
                                                            );
                                                        }
                                                    )
                                                );
                                            }
                                            that.$hideLoading();
                                        });
                                    }
                                );
                            }
                            s();
                        });
                    }
                })
            );
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.apx {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 48rpx;
    padding: 24rpx 32rpx;
}
.apx .t {
    flex-shrink: 0;
    font-weight: 500;
}
.apx .ghm {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 40rpx;
}
.apx .ghm .jv {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 48rpx;
    justify-content: flex-end;
    margin-bottom: 4rpx;
    max-width: 482rpx;
}
.apx .ghm .jv .ghn {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 8rpx;
    width: 48rpx;
}
.apx .ghm .jv .a1q {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.apx .ghm .jv .d {
    flex-shrink: 0;
}
.gho {
    padding: 32rpx;
}
.gho .t {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 30rpx;
    margin-bottom: 24rpx;
}
.gho .ghp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/69c1.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    color: #9c9c9c;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    height: 132rpx;
    justify-content: center;
    line-height: 1;
    margin: auto auto 32rpx;
    padding-left: 248rpx;
    width: 686rpx;
}
.gho .ghp .gu {
    color: #07c160;
    font-size: 32rpx;
    font-weight: 500;
    margin-bottom: 12rpx;
}
.gho .lq {
    color: #58595b;
    font-size: 24rpx;
    line-height: 36rpx;
    margin-top: 12rpx;
}
.gho .ghq {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.08);
    border-radius: 16rpx;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 92rpx;
    margin-bottom: 16rpx;
    padding-left: 192rpx;
}
.gho .ghq::before {
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 40rpx;
    margin-right: 16rpx;
    width: 40rpx;
}
.gho .ghr {
    margin-top: 32rpx;
}
.gho .ghr::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d0fa.png.slim.png');
}
.gho .ghs::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3540.png.slim.png');
}
</style>
