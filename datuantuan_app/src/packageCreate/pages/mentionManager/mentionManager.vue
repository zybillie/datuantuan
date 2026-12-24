<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="pageHeader" v-if="false">
            <v class="d-r" v-if="showGuide">
                <v class="dh6">
                    <v class="t">什么是自提点管理员</v>
                    <v class="dl">团长可雇佣其他人管理自提点，并根据工作量向自提点管理员支付奖励（自提团开团时设置）</v>
                </v>
            </v>
            <block v-if="address || addressText">
                <v class="d-s">
                    <a src="/static/packageCreate/pages/mentionManager/wx/b468.png" vClass="aoi"></a>
                    <v class="d-a">
                        <v class="j2">{{ address }}</v>
                        <v class="h9" v-if="address && addressText"></v>
                        <v class="d-b">{{ addressText }}</v>
                    </v>
                </v>
                <v class="d-t"></v>
            </block>
        </block>
        <r style="display: contents">
            <el usePlace title="设置自提点管理员"></el>
            <v class="tt" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'" v-if="!hasMore && !followerList.length">
                <v class="d-w">
                    <!-- parse <template is="pageHeader" :data="{showGuide:showGuide,address:address,addressText:addressText}"></template> -->
                    <block name="pageHeader">
                        <v class="d-r" v-if="showGuide">
                            <v class="dh6">
                                <v class="t">什么是自提点管理员</v>
                                <v class="dl">团长可雇佣其他人管理自提点，并根据工作量向自提点管理员支付奖励（自提团开团时设置）</v>
                            </v>
                        </v>
                        <block v-if="address || addressText">
                            <v class="d-s">
                                <a src="/static/packageCreate/pages/mentionManager/wx/b468.png" vClass="aoi"></a>
                                <v class="d-a">
                                    <v class="j2">{{ address }}</v>
                                    <v class="h9" v-if="address && addressText"></v>
                                    <v class="d-b">{{ addressText }}</v>
                                </v>
                            </v>
                            <v class="d-t"></v>
                        </block>
                    </block>
                </v>
                <a src="/static/packageCreate/pages/mentionManager/wx/5c4c.png" vClass="bl4"></a>
                <v class="dl">您还没有设置本自提点管理员</v>
                <button class="c73" openType="share">发送微信邀请</button>
            </v>
            <v class="h2z" v-else>
                <!-- parse <template is="pageHeader" :data="{showGuide:showGuide,address:address,addressText:addressText}"></template> -->
                <block name="pageHeader" v-if="false">
                    <v class="d-r" v-if="showGuide">
                        <v class="dh6">
                            <v class="t">什么是自提点管理员</v>
                            <v class="dl">团长可雇佣其他人管理自提点，并根据工作量向自提点管理员支付奖励（自提团开团时设置）</v>
                        </v>
                    </v>
                    <block v-if="address || addressText">
                        <v class="d-s">
                            <a src="/static/packageCreate/pages/mentionManager/wx/b468.png" vClass="aoi"></a>
                            <v class="d-a">
                                <v class="j2">{{ address }}</v>
                                <v class="h9" v-if="address && addressText"></v>
                                <v class="d-b">{{ addressText }}</v>
                            </v>
                        </v>
                        <v class="d-t"></v>
                    </block>
                </block>
                <v class="t7">
                    <eg @onSearch="handleSearch" exClsSearchClass="aea" placeholder="搜索微信昵称/备注" placeholderStyle="color: #9C9C9C"></eg>
                </v>
                <s @loadMore="getNextPageFollowerList" :hasMore="hasMore" :loading="loading" noMoreBgColor="#f5f5f5" :noMoreText="'没有更多了'" :rootMargin="200">
                    <v class="bsf">
                        <block v-for="(item, index) in followerList" :key="index">
                            <v class="h9" v-if="index !== 0"></v>

                            <v :class="'d-u ' + (index === 0 && 'a6a')">
                                <mt @setManager="handleSetManager" :curUserNo="userInfo.userNo" :index="index" :item="item"></mt>
                            </v>
                        </block>
                    </v>
                </s>
                <block v-if="ticket && !currentManager.userNo">
                    <v class="bis">
                        <t></t>
                    </v>
                    <v class="ha">
                        <button class="c73" openType="share">发送微信邀请给本自提点管理员</button>
                        <t></t>
                    </v>
                </block>
            </v>
            <c useDefaultBg :showClose="false" v-if="showConfirmDialog">
                <v class="div">
                    <block v-if="type === OPTIONS.delete">
                        <v class="br">
                            <v class="d-j">
                                <a mode="widthFix" :resizeWidth="96" :src="currentManager.avatar" vClass="d-k" :webp="false"></a>
                                <v class="g4">{{ currentManager.nickname }}</v>
                            </v>
                        </v>
                        <v class="cj">确认要移除自提点管理员吗？</v>
                        <v class="d-l">当前自提点管理员的记录将清空</v>
                        <v class="blg">
                            <v @tap.native="handleCloseDialog($event, { type: OPTIONS.exchange })" class="a76" :data-type="OPTIONS.exchange">取消</v>
                            <v @tap.native="handleConfirm" class="uo">确认设置</v>
                        </v>
                    </block>
                    <block v-else-if="type === OPTIONS.exchange">
                        <v class="br">
                            <v class="d-j">
                                <a mode="widthFix" :resizeWidth="96" :src="currentManager.avatar" vClass="d-k" :webp="false"></a>
                                <v class="g4">{{ currentManager.nickname }}</v>
                            </v>
                            <a mode="widthFix" src="/static/packageCreate/pages/mentionManager/wx/ff34.png" vClass="d-v"></a>
                            <v class="d-j">
                                <a mode="widthFix" :resizeWidth="96" :src="nextManager.avatar" vClass="d-k" :webp="false"></a>
                                <v class="g4">{{ nextManager.nickname }}</v>
                            </v>
                        </v>
                        <v class="cj">确认要更换自提点管理员吗？</v>
                        <v class="d-l">新自提点管理员可查看对应自提点的全部订单；若该自提点已设置佣金，则之前自提点佣金仍给原自提点管理员</v>
                        <v class="blg">
                            <v @tap.native="handleCloseDialog" class="a76">取消</v>
                            <v @tap.native="handleConfirm" class="uo">确认更换</v>
                        </v>
                    </block>
                    <block v-else>
                        <v class="br">
                            <v class="d-j">
                                <a mode="widthFix" :resizeWidth="96" :src="nextManager.avatar" vClass="d-k" :webp="false"></a>
                                <v class="g4">{{ nextManager.nickname }}</v>
                            </v>
                        </v>
                        <v class="cj">设置TA为自提点管理员吗？</v>
                        <v class="d-l">{{ address }}</v>
                        <v class="blg">
                            <v @tap.native="handleCloseDialog" class="a76">取消</v>
                            <v @tap.native="handleConfirm" class="uo">确认设置</v>
                        </v>
                    </block>
                </v>
            </c>
            <ln
                @close="closeNoSignedDialog"
                @deleteManager="handleDeleteManagerAndInvite"
                :isExchange="type === OPTIONS.exchange"
                :nextManager="nextManager"
                v-if="showNoSignedDialog"
            ></ln>
            <z @close="hideInviteDialog" :nextManager="nextManager" v-if="showInviteDialog"></z>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var i = require('../../$/fo');
var n = require('../../c');
class r extends t.B {
    constructor(t) {
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/business/follow/query_follower_list',
                    $e: true,
                    $c: true
                },
                t
            ),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            key: 'userNo',
            name: 'FollowerListModelV2'
        });
    }
    formatData(a) {
        var { list: n = [] } = (a || {}).result;
        var r = parseInt((0, t.am)() / 1000, 10);
        return n.map((a) =>
            e(
                e({}, a),
                {},
                {
                    recentVisitStr: a.recentVisitAt ? t.N.timeSpan(parseInt(a.recentVisitAt / 1000, 10), r) : '',
                    activeText: i.M[a.activeType] || '查看',
                    orderAmtStr: t.N.price(a.orderAmt, 100)
                }
            )
        );
    }
}
var o = {
    page_sn: '63430',
    page_name: 'ktt_mention_address'
};
var s = {
    exchange: 'exchange',
    delete: 'delete',
    add: 'add',
    event: 'event'
};
(0, a.p)({
    pageProperties: n.dv,
    mixins: [t.gf],
    data: {
        OPTIONS: s,
        loading: false,
        hasMore: true,
        currentManager: {},
        nextManager: {},
        followerList: [],
        showConfirmDialog: false,
        type: '',
        userInfo: {
            userNo: ''
        },
        siteNo: '',
        address: '',
        addressText: '',
        showGuide: false,
        ticket: '',
        imageUrl: '',
        shareText: '',
        showNoSignedDialog: false,
        showInviteDialog: false
    },
    userNo: '',
    onLoadNoLogin() {
        this.handleConfirm = (0, t.t)(this.handleConfirm);
    },
    onLoad() {
        var e = (0, t.ae)();
        t.w
            .getStorage({
                key: '4'
            })
            .catch(() => {
                this.setData({
                    showGuide: true
                });
                t.w.setStorage({
                    key: '4',
                    data: 1
                });
            });
        this.cancelGetmentionManager = t.J.listenOnce(20, (e) => {
            var {
                siteNo: a,
                userNo: i = '',
                avatar: n = '',
                type: r,
                nickname: o,
                address: l,
                provinceName: g = '',
                cityName: d = '',
                districtName: h = '',
                shippingAddress: c = ''
            } = e;
            this.setData({
                siteNo: a,
                address: l,
                addressText: (g + ' ' + d + ' ' + h + ' ' + c).trim(),
                currentManager: {
                    userNo: i,
                    avatar: n,
                    nickname: o
                },
                type: r,
                showConfirmDialog: r === s.delete
            });
            this.getTicket(a, l);
            t.J.cancelEvent(20);
        });
        this.userNo = e;
        this.getNextPageFollowerList();
        (0, t.g2)();
    },
    onReady: function () {},
    onShow: function () {},
    onHide: function () {},
    onUnload: function () {
        if (this.cancelGetmentionManager) {
            this.cancelGetmentionManager();
        }
        if (this.finalEventTrigger) {
            this.finalEventTrigger();
        }
    },
    onPullDownRefresh: function () {},
    onReachBottom: function () {},
    onShareAppMessage: function () {
        var { imageUrl: e, shareText: a, ticket: i } = this;
        if (i) {
            return t.gk.call(
                this,
                {},
                {
                    scene: 15,
                    shareinfo: {
                        imageUrl: e,
                        title: a,
                        path: t.L.captain,
                        params: {
                            user_no: this.userNo,
                            ticket_info: i,
                            share_scene: 15
                        }
                    }
                }
            );
        }
    },
    getTicket(e, a) {
        if (e) {
            this.$generalShareTicket({
                data: {
                    shareScene: 15,
                    shareType: 0,
                    siteNo: e,
                    params: {
                        siteName: a
                    }
                }
            })
                .then((e) => {
                    if (e) {
                        var {
                            result: { ticket: t, imageUrl: a, shareText: i }
                        } = e;
                        this.setData({
                            ticket: t,
                            imageUrl: a,
                            shareText: i
                        });
                    }
                })
                .catch(t.e);
        }
    },
    getNextPageFollowerList() {
        this.setData({
            loading: true
        });
        this.getFollowerListModel()
            .getNextPage()
            .then((e) => {
                var { abort: t, list: a, originList: i, pageNumber: n } = e;
                t ||
                    this.setData({
                        followerList: (1 === n ? [] : this.followerList).concat(a.filter((e) => e.userNo !== this.userNo)),
                        hasMore: !!i.length,
                        loading: false
                    });
            })
            .catch(() => {
                this.setData({
                    loading: false
                });
            });
    },
    getFollowerListModel() {
        this.followerListModel ||
            (this.followerListModel = new r({
                data: {
                    search_key_word: '',
                    type: null
                }
            }));
        return this.followerListModel;
    },
    handleSetManager(e) {
        var { index: a } = (0, t.g)(e);
        var { followerList: i, currentManager: n, type: r } = this;
        var o = i[a];
        if (o) {
            var { userNo: l, avatar: g, nickname: d } = o;
            l === n.userNo
                ? this.$showToast({
                      title: 'TA已经是本自提点的自提点管理员'
                  })
                : this.setData({
                      type: r === s.event ? r : n.userNo ? s.exchange : s.add,
                      showConfirmDialog: true,
                      nextManager: {
                          userNo: l,
                          avatar: g,
                          nickname: d
                      }
                  });
        }
    },
    handleCloseDialog(e) {
        var { type: a } = (0, t.g)(e);
        this.setData({
            showConfirmDialog: false,
            type: a || this.type
        });
    },
    navigate() {
        var e = getCurrentPages();
        var a = e[e.length - 2];
        var {
            siteNo: i,
            nextManager: { userNo: r, avatar: s, nickname: l }
        } = this;
        var g = {
            siteNo: i,
            userNo: r,
            avatar: s,
            nickname: l
        };
        a && a.pageProperties && -1 !== [n.ds.page_sn, o.page_sn, n.af.page_sn].indexOf(a.pageProperties.page_sn)
            ? ((this.finalEventTrigger = () => {
                  t.J.triggerOnce(21, g);
              }),
              (0, t.dy)())
            : ((this.finalEventTrigger = () => {
                  t.J.trigger(21, g);
              }),
              (0, t.dz)({
                  url: t.L.mentionAddressCaptainInfo
              }));
    },
    handleConfirm: (0, t._)(function () {
        var that = this;
        var {
            type: a,
            siteNo: i,
            nextManager: { userNo: n, avatar: r, nickname: o }
        } = that;
        return (0, t.n)(
            (0, t.c3)(a, [
                [
                    function () {
                        return s.event;
                    },
                    function () {
                        that.finalEventTrigger = () => {
                            t.J.triggerOnce(21, {
                                siteNo: i,
                                userNo: n,
                                avatar: r,
                                nickname: o
                            });
                        };
                        return void (0, t.dy)();
                    }
                ],
                [
                    function () {
                        return s.add;
                    },
                    function () {
                        that.$showLoading({
                            delay: 500
                        });
                        return (0, t.a8)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt/user/site/insert_self_site_manager',
                                    $e: true,
                                    data: {
                                        siteNo: i,
                                        managerUserNo: n
                                    }
                                })
                                .then(
                                    (0, t._)(function () {
                                        that.$hideLoading();
                                        return (0, t.f)(
                                            (0, t.aj)({
                                                title: '自提点管理员设置成功'
                                            }),
                                            function () {
                                                that.navigate();
                                            }
                                        );
                                    })
                                )
                                .catch((t) => {
                                    that.$hideLoading();
                                    t && 510010 === t.errorCode && that.ticket
                                        ? that.openNoSignedDialog()
                                        : that.$showToast({
                                              title: t.errorMsg || '请求异常，请稍后重试'
                                          });
                                })
                        );
                    }
                ],
                [
                    function () {
                        return s.delete;
                    },
                    function () {
                        return (0, t.a8)(that.handleDelete());
                    }
                ],
                [
                    function () {
                        return s.exchange;
                    },
                    function () {
                        return (0, t.a8)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt/user/site/modify_self_site_manager',
                                    $e: true,
                                    data: {
                                        siteNo: i,
                                        managerUserNo: n
                                    }
                                })
                                .then(
                                    (0, t._)(function () {
                                        return (0, t.f)(
                                            (0, t.aj)({
                                                title: '自提点管理员设置成功'
                                            }),
                                            function () {
                                                that.navigate();
                                            }
                                        );
                                    })
                                )
                                .catch((t) => {
                                    t && 510010 === t.errorCode && that.ticket
                                        ? that.openNoSignedDialog()
                                        : that.$showToast({
                                              title: t.errorMsg || '请求异常，请稍后重试'
                                          });
                                })
                        );
                    }
                ],
                [void 0, function () {}]
            ]),
            function () {
                that.handleCloseDialog();
            }
        );
    }),
    handleDelete: (0, t._)(function () {
        var that = this;
        var { siteNo: a } = that;
        that.$showLoading();
        return (0, t.o)(
            function () {
                return (0, t.f)(
                    that.$baseRequest({
                        url: '/api/ktt/user/site/delete_self_site_manager',
                        data: {
                            siteNo: a
                        }
                    }),
                    function () {
                        that.$hideLoading();
                        that.finalEventTrigger = () => {
                            t.J.triggerOnce(21, {
                                siteNo: a
                            });
                        };
                        that.setData({
                            currentManager: {},
                            type: s.add
                        });
                        that.$showToast({
                            title: '本自提点管理员移除成功'
                        });
                        return true;
                    }
                );
            },
            function () {
                that.$hideLoading();
                return false;
            }
        );
    }),
    handleSearch(e) {
        var { value: a } = (0, t.g)(e);
        var i = this.getFollowerListModel();
        i.reset();
        i.updateRequestParams({
            data: {
                search_key_word: a
            }
        });
        this.getNextPageFollowerList();
    },
    openNoSignedDialog() {
        this.setData({
            showNoSignedDialog: true
        });
    },
    closeNoSignedDialog() {
        this.setData({
            showNoSignedDialog: false
        });
    },
    showInviteDialog() {
        this.setData({
            showInviteDialog: true
        });
    },
    hideInviteDialog() {
        this.setData({
            showInviteDialog: false
        });
    },
    handleDeleteManagerAndInvite: (0, t._)(function () {
        var that = this;
        return (0, t.f)(that.handleDelete(), function (t) {
            if (t) {
                if (that.ticket) {
                    that.showInviteDialog();
                }
                that.closeNoSignedDialog();
            }
        });
    })
});
</script>
<style>
.d-r {
    background-color: #f5f5f5;
    padding-bottom: 24rpx;
}
.d-r .dh6 {
    background-color: #fff;
    line-height: 1;
    padding: 32rpx;
}
.d-r .dh6 .t {
    color: #151516;
    font-size: 32rpx;
}
.d-r .dh6 .dl {
    color: #58595b;
    font-size: 28rpx;
    line-height: 38rpx;
    margin-top: 16rpx;
}
.d-s {
    align-items: center;
    background-color: #fff;
    color: #151516;
    display: flex;
    line-height: 1;
    min-height: 112rpx;
    padding: 28rpx 24rpx 30rpx;
}
.d-s .aoi {
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.d-s .d-a .j2 {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 40rpx;
}
.d-s .d-a .h9 {
    height: 10rpx;
}
.d-s .d-a .d-b {
    font-size: 30rpx;
    line-height: 34rpx;
}
.d-t {
    background-color: #f5f5f5;
    height: 24rpx;
}
.t7 {
    background-color: #fff;
}
.t7::after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 1px;
}
.bsf {
    background-color: #fff;
    position: relative;
}
.bsf .h9 {
    background: #f5f5f5;
    height: 2rpx;
    margin-left: 32rpx;
    width: 686rpx;
}
.bsf .d-u {
    padding: 18rpx 32rpx;
}
.bis {
    padding-top: 138rpx;
    width: 100%;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.ha .c73 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 36rpx;
    line-height: 90rpx;
}
.ha .c73,
.ha .c73::after {
    border: none;
}
.div {
    border-radius: 16rpx;
    line-height: 1;
    padding-top: 60rpx;
    text-align: center;
}
.div .br {
    align-items: center;
    display: flex;
    justify-content: center;
}
.div .br .d-j {
    color: #151516;
    display: flex;
    flex-direction: column;
    font-size: 28rpx;
}
.div .br .g4 {
    max-width: 200rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.div .br .d-k {
    border-radius: 8rpx;
    height: 96rpx;
    margin-bottom: 16rpx;
    width: 96rpx;
}
.div .br .d-v {
    height: 10rpx;
    margin: 0 62rpx;
    position: relative;
    top: -15rpx;
    width: 34rpx;
}
.div .cj {
    color: #151516;
    font-size: 34rpx;
    margin-top: 48rpx;
}
.div .d-l {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 34rpx;
    margin-top: 20rpx;
    overflow: hidden;
    padding: 0 38rpx;
}
.div .blg {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
    font-size: 34rpx;
    height: 102rpx;
    line-height: 100rpx;
    margin-top: 62rpx;
}
.div .blg .a76 {
    border-right: 1px solid rgba(0, 0, 0, 0.04);
    color: #9c9c9c;
    height: 100%;
    width: 50%;
}
.div .blg .uo {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    height: 100%;
    width: 50%;
}
.tt {
    align-items: center;
    background-color: #fff;
    bottom: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: fixed;
}
.tt,
.tt .d-w {
    left: 0;
    right: 0;
}
.tt .d-w {
    position: absolute;
    top: 0;
}
.tt .bl4 {
    display: block;
    height: 260rpx;
    width: 260rpx;
}
.tt .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.tt .c73 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 32rpx;
    height: 80rpx;
    line-height: 80rpx;
    margin-top: 48rpx;
    text-align: center;
    width: 256rpx;
}
@import '@/packageCreate/pages/mentionManager/mentionManager.css';
</style>
