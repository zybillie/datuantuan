<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团长评价"></el>
            <v @touchend.native="$onPageViewTouchEnd" class="b69">
                <v class="d5t" :style="'top: ' + (kttHeader.navBarHeightRpx - 1) + 'rpx'">
                    <v class="eyc">
                        <v class="bj3">差评率取最近60天评价，系统自动剔除恶意评价跟刷评</v>
                    </v>
                </v>
                <e useNew log="7175128" v-if="supplyNotReadNum">
                    <v @tap.native="handleToReplayMessage($event, { log: '7175128' })" class="cl_" data-log="7175128">
                        <text>{{ supplyNotReadNum }}条新消息</text>
                    </v>
                </e>
                <n0 class="aiy eo6" id="commentList"></n0>
                <hw
                    @cancel="handleInviteComment"
                    @confirm="handleSpecialInvite"
                    cancelText="直接分享邀评"
                    okText="定向专属邀评"
                    type="cancel-confirm"
                    v-if="helpSellList.length"
                ></hw>
                <hw @confirm="handleInviteComment" okText="直接分享邀评" v-else></hw>
            </v>
            <c @close="setDataBooleanChange($event, { path: 'showInviteCommentDialog' })" closeType="inner" data-path="showInviteCommentDialog" v-if="showInviteCommentDialog">
                <v class="eyd">
                    <v class="eye"></v>
                    <v class="aia">
                        <v class="d4" v-if="statData.isTopLvl">请继续保持差评率低于2%，可保持</v>
                        <v class="d4" v-else>差评率低于{{ statData.ngtiveScrRtoThreshold }}%则有机会解锁</v>
                        <v class="d4">
                            认证标签
                            <a mode="heightFix" :src="statData.womLvlIcon || defaultIcon" vClass="eyf" :webp="false"></a>
                        </v>
                    </v>
                    <button @tap="handleShowShare" class="eyg">立即邀请</button>
                    <v class="gr">*系统会自动剔除恶意差评与刷评，请多多邀请帮卖团长评价</v>
                </v>
            </c>
            <eu newVersion @close="u" :shareParams="shareParams" :show="$shareConfig.show"></eu>
            <p slow @close="handleSpecialInvite" :show="showSpecialInvitePanel" title="定向专属邀评" titleClass="bk_">
                <v @tap.native="setDataBooleanChange($event, { path: 'showIntrDialog' })" class="eye" data-path="showIntrDialog" slot="sup-title"></v>
                <v class="dd" slot="body">
                    <v class="eyh">您还差{{ commentsCntDiff }}条评价有机会解锁口碑，以下是60天内未评价的帮卖团长(共{{ noCommentsHsellCnt }}个）</v>
                    <scroll-view scrollY class="vc">
                        <s @loadMore="queryInviteHsellList" :hasMore="hasMore" :loading="isloading" noMoreText="" :rootMargin="200">
                            <v
                                @tap.native="changeSelect($event, { isInvited: item.isInvited, userNo: item.userNo })"
                                class="group-item"
                                :data-is-invited="item.isInvited"
                                :data-user-no="item.userNo"
                                v-for="(item, index) in helpSellList"
                                :key="index"
                            >
                                <m :select="selectMap[item.userNo]"></m>

                                <v class="ur">
                                    <j externalClass="h" :maskClass="item.isInvited ? 'bjb' : ''" :src="item.avatar"></j>
                                    <v class="eyi" v-if="item.isInvited">已邀评</v>
                                </v>

                                <v class="a34">
                                    <v :class="'aiz ' + (item.isInvited ? 'eyj' : '')">{{ ownSellRecord.nickname }}</v>
                                    <v class="elu">
                                        近60天帮卖金额：
                                        <text>¥{{ item.hsellOrderAmt60d }}</text>
                                    </v>
                                </v>
                            </v>
                        </s>
                    </scroll-view>
                    <v class="aya">
                        <v @tap.native="handleAllSelect" class="c3w">
                            <m :select="selectAll"></m>
                            <text>全选</text>
                        </v>
                        <v @tap.native="handleSendInvite" class="awb">定向专属邀评({{ selectSize }}人)</v>
                    </v>
                </v>
            </p>
            <c @close="setDataBooleanChange($event, { path: 'showIntrDialog' })" closeType="inner" data-path="showIntrDialog" v-if="showIntrDialog">
                <v class="byi">
                    <v class="eyk">定向专属邀评</v>
                    <v class="eyl">发送定向专属邀评后，未评价的帮卖团长将收到邀评消息，评价转化率更高哦</v>
                    <a src="/static/packageHelpSell/pages/hsAllComments/wx/0d4c.png" vClass="eym"></a>
                    <v @tap.native="setDataBooleanChange($event, { path: 'showIntrDialog' })" class="eyg" data-path="showIntrDialog">我知道了</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var s = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
var l = require('../../$/jb');
class n extends s.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/business/statistics/invite_comment/help_sell_list',
                    $c: true,
                    $s: true
                },
                e
            ),
            name: 'InviteHelpSellModel',
            key: 'userNo',
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10
        });
        this.commentsCntDiff = 0;
        this.noCommentsHsellCnt = 0;
    }
    formatList(e) {
        var { noCommentsHsellCnt: i, commentsCntDiff: a, helpSellList: l } = e;
        this.noCommentsHsellCnt = i;
        this.commentsCntDiff = a;
        return (l || []).map((e) =>
            t(
                t({}, e),
                {},
                {
                    hsellOrderAmt60d: s.N.price(e.hsellOrderAmt60d, 100)
                }
            )
        );
    }
}
var r = {
    4: s.cp[62].icon,
    1: s.cp[65].icon,
    2: s.cp[64].icon,
    3: s.cp[63].icon
};
(0, i.p)({
    mixins: [s.gl, a.bh, s.gf],
    pageProperties: a.H,
    inviteModel: null,
    data: {
        statData: {},
        shareParams: {},
        showIntrDialog: false,
        showSpecialInvitePanel: false,
        selectMap: {},
        selectSize: 0,
        selectAll: false,
        helpSellList: [],
        isloading: false,
        hasMore: false,
        defaultIcon: s.cp[62].icon
    },
    onLoad() {
        this.loadExrcsInfo();
        this.loadCommentList();
        this.getScoreReplyMsgNum();
        this.queryInviteHsellList();
        (0, s.g2)();
    },
    onPullDownRefresh: (0, s._)(function () {
        this.loadExrcsInfo();
        return (0, s.f)(this.loadCommentList(), function () {
            uni.stopPullDownRefresh();
        });
    }),
    onShareAppMessage(e) {
        var { type: t } = (0, s.g)(e);
        return this.$share({
            type: t || 54
        });
    },
    loadCommentList: (0, s._)(function () {
        var e = this.zpSelectComponent('#commentList');
        return (0, s.f)(e && e.reloadCommentList(), function (e) {}, !e);
    }),
    loadExrcsInfo() {
        var e = this.$getCurrentProxyUserNo() || (0, s.ae)();
        this.$baseRequest({
            url: '/api/supplier/supplier_uid_comment_rate_v2',
            $c: true,
            $s: true,
            $e: true,
            data: {
                supplierActivityUin: e
            }
        })
            .then((e) => {
                if (!e.result) {
                    return this.setData({
                        statData: {}
                    });
                }
                var t;
                var { ngtiveScrRtoThreshold: s, womLvl: i = 0 } = e.result;
                var a = 3 === i;
                var l = a ? i : i + 1;
                var n = {
                    ngtiveScrRtoThreshold: ((t = s), Math.max(+t || 0, 0) || 6),
                    womLvlIcon: r[l],
                    isTopLvl: a
                };
                this.setData({
                    statData: n
                });
            })
            .catch(s.e);
    },
    handleToReplayMessage(e) {
        this.gJ({}, e);
    },
    handleShowShare() {
        var e = this.$getCurrentProxyUserNo() || (0, s.ae)();
        this.setData({
            showInviteCommentDialog: false,
            shareParams: {
                path: s.L.evaluateSingleSupply,
                shareScene: 54,
                params: {
                    user_no: e
                }
            }
        });
        this.$showShare();
    },
    handleInviteComment() {
        this.setData({
            showInviteCommentDialog: true
        });
    },
    handleSpecialInvite() {
        this.setData({
            showSpecialInvitePanel: !this.showSpecialInvitePanel
        });
    },
    getModel() {
        this.inviteModel || (this.inviteModel = new n());
        return this.inviteModel;
    },
    queryInviteHsellList() {
        var e = this.getModel();
        this.setData({
            isloading: true
        });
        return e
            .getNextPage()
            .then((s) => {
                var { list: i = [], isFirstPage: a, abort: l, hasMore: n } = s;
                if (!l) {
                    console.log('hasMore', n);
                    var r = {};
                    if (a) {
                        r = {
                            noCommentsHsellCnt: e.noCommentsHsellCnt,
                            commentsCntDiff: e.commentsCntDiff
                        };
                    }
                    this.setData(
                        t(
                            {
                                isloading: false,
                                helpSellList: (a ? [] : this.helpSellList).concat(i),
                                hasMore: n
                            },
                            r
                        )
                    );
                }
            })
            .catch(() => {
                this.setData({
                    isloading: false,
                    hasMore: false
                });
            });
    },
    changeSelect(t) {
        var { userNo: i, isInvited: a } = (0, s.g)(t);
        var { selectMap: l, selectSize: n } = this;
        if (a) {
            this.$showToast({
                title: '您已向该团长发送过邀评申请'
            });
        } else {
            var r = l[i];
            this.setData(e(e({}, 'selectMap.' + i, !r), 'selectSize', r ? n - 1 : n + 1));
        }
    },
    handleAllSelect() {
        var { selectAll: e, helpSellList: t } = this;
        if (e) {
            this.setData({
                selectMap: {},
                selectSize: 0,
                selectAll: false
            });
        } else {
            var s = t.reduce((e, t) => {
                var { isInvited: s, userNo: i } = t;
                s || (e[i] = true);
                return e;
            }, {});
            this.setData({
                selectMap: s,
                selectSize: Object.keys(s).length,
                selectAll: true
            });
        }
    },
    handleSendInvite: (0, s.bM)(
        (0, s._)(function () {
            var that = this;
            var { selectMap: i, helpSellList: a } = that;
            var n = Object.keys(i).filter((e) => i[e]);
            if (!(n.length <= 0)) {
                return (0, s.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, l.b),
                                {},
                                {
                                    data: {
                                        scene: 1005,
                                        help_sell_user_no_list: n
                                    }
                                }
                            )
                        )
                        .catch(s.e),
                    function (s) {
                        if (null == s ? void 0 : s.success) {
                            that.$showToast({
                                title: '邀评成功'
                            });
                            that.setData({
                                selectMap: {},
                                selectSize: 0,
                                selectAll: false,
                                helpSellList: a.map((e) => {
                                    var { isInvited: s, userNo: a } = e;
                                    return t(
                                        t({}, e),
                                        {},
                                        {
                                            isInvited: s || !!i[a]
                                        }
                                    );
                                })
                            });
                        }
                    }
                );
            }
            that.$showToast({
                title: '请选择团长'
            });
        })
    )
});
</script>
<style>
.b69 {
    flex-direction: column;
    min-height: 100vh;
}
.b69,
.cl_ {
    display: flex;
}
.cl_ {
    align-items: center;
    color: #151516;
    font-size: 26rpx;
    justify-content: center;
    margin: 20rpx auto;
}
.cl_ text {
    border: 2rpx solid rgba(0, 0, 0, 0.12);
    border-radius: 8rpx;
    line-height: 50rpx;
    padding: 0 20rpx;
}
.aiy {
    margin-top: 24rpx;
}
.d5t {
    background-color: #fff9e4;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 42rpx;
    padding: 14rpx 32rpx;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 100;
}
.d5t .eyc {
    overflow: hidden;
    width: 100%;
}
.d5t .bj3 {
    color: #ff6722;
    white-space: nowrap;
    width: 100%;
}
.eo6 {
    flex-grow: 1;
}
.eo6,
.eyd {
    display: flex;
    flex-direction: column;
}
.eyd {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    justify-content: center;
    padding: 0 32rpx;
    text-align: center;
    width: 580rpx;
}
.eyd .eye {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8d48.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 156rpx;
    margin-top: 48rpx;
    width: 156rpx;
}
.eyd .aia {
    align-items: center;
    color: #151516;
    display: flex;
    flex-direction: column;
    font-size: 34rpx;
    line-height: 46rpx;
    margin-top: 24rpx;
}
.eyd .aia > v,
.eyd .aia > view {
    margin-top: 8rpx;
}
.eyd .aia > v:first-child,
.eyd .aia > view:first-child {
    margin-top: 0;
}
.eyd .aia .eyf {
    height: 32rpx;
    width: auto;
}
.eyd .aia .d4 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.eyd .aia .d4 .eyf {
    margin-left: 8rpx;
}
.eyd .gr {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 32rpx;
    padding: 24rpx 0 40rpx;
}
.eyg {
    background-color: var(--theme-color-green, #07c160);
    border: none;
}
.eyg::after {
    content: none;
}
.eyg {
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 48rpx;
    width: 100%;
}
.bk_,
.eyg {
    align-items: center;
    display: flex;
}
.eye {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3999.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 12rpx;
    width: 32rpx;
}
.dd {
    background: #fff;
}
.eyh {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.vc {
    background: #fff;
    height: 782rpx;
}
.vc .group-item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx 32rpx;
}
.vc .group-item .h,
.vc .group-item .ur {
    border-radius: 8rpx;
    height: 92rpx;
    width: 92rpx;
}
.vc .group-item .bjb {
    background: hsla(0, 0%, 100%, 0.4);
}
.vc .group-item .ur {
    margin: 0 24rpx;
    overflow: hidden;
    position: relative;
}
.vc .group-item .ur .eyi {
    align-items: center;
    background: rgba(0, 0, 0, 0.42);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 20rpx;
    height: 32rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    width: 92rpx;
}
.vc .group-item .a34 {
    padding-top: 4rpx;
}
.vc .group-item .a34 .aiz {
    color: #151516;
    font-size: 32rpx;
    line-height: 42rpx;
    max-width: 350rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.vc .group-item .a34 .aiz.eyj {
    color: #9c9c9c;
}
.vc .group-item .a34 .elu {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.vc .group-item .a34 .elu text {
    color: #ff6722;
}
.byi {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.byi .eyk {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.byi .eyl {
    color: #58595b;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-top: 20rpx;
}
.byi .eym {
    height: 436rpx;
    margin-top: 24rpx;
    width: 394rpx;
}
.aya {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 24rpx;
}
.aya,
.aya .c3w {
    align-items: center;
    display: flex;
}
.aya .c3w text {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.aya .awb {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 456rpx;
}
</style>
