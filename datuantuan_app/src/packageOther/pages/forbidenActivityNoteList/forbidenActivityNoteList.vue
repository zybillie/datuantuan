<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isMallForbid ? '店铺封禁通知' : '团购封禁通知'"></el>
            <v class="fmq">
                <v class="fmr">
                    <v class="alw">{{ userInfo.nickName }}团长：</v>
                    <v class="ah-" v-if="btlType === BTL_TYPE.EXPIRED">以下团内容含过期商品信息，请更新保质期图片或者团详内容后重新开团。</v>
                    <v class="ah-" v-else-if="btlType === BTL_TYPE.NO_LICENSE">
                        您好，以下团购已被封禁。请根据通知前往违规信息页面处理。请将团内商品发布至正确品类，若实际售卖预包装食品、散装食品等请及时上传食品相关资质。若售卖非食品，请对您团购商品的描述及商品品类进行自查。
                        <text @tap="handleToViolationList" class="fms">点击此处可立即跳转违规信息页</text>
                    </v>
                    <v class="ah-" v-else>
                        你好，因
                        <text @tap="handleViewBanRule" class="fms">《快团团禁发商品和信息管理规范》</text>
                        ，{{ isMallForbid ? '您的店铺已被封禁，' : '以下团购已被封禁，' }}您可以在小程序或快团团电脑端处理退款。
                        <text :class="isMallForbid ? '' : 'fmt'">后续请确保发布合规团品，否则您的账号将被永久封禁</text>
                        。
                    </v>
                </v>
                <v class="bah">
                    <s @loadMore="loadMore" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="300" v-if="activityList.length">
                        <v @tap.native="handle2ChainDetail($event, { idx: index })" class="tr" :data-idx="index" v-for="(item, index) in activityList" :key="index">
                            <a :src="item.firstGoodsImg" vClass="s7"></a>

                            <v class="bd3">
                                <v class="ek">{{ item.activityTitle }}</v>
                                <v class="fm">
                                    <text class="azy">¥</text>
                                    {{ item.showPrice }}
                                </v>
                            </v>

                            <v class="fmu"></v>
                        </v>
                    </s>
                </v>
            </v>
            <t deltaHeight="138"></t>
            <v class="ha">
                <v @tap.native="forwardToArticle" class="btn">被封禁的{{ isMallForbid ? '店铺' : '团' }}如何处理</v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
(0, i.p)({
    pageProperties: a.aV,
    data: {
        isloading: false,
        hasMore: true,
        activityList: [],
        userInfo: {},
        isMallForbid: false,
        BTL_TYPE: {
            EXPIRED: 8,
            NO_LICENSE: 9
        },
        btlType: null
    },
    pageSize: 20,
    pageNum: 1,
    onLoad() {
        var { isMall: t = '', btl_type: i } = this.$query;
        var a = '1' === t;
        this.setData({
            btlType: i ? parseFloat(i) : null,
            isMallForbid: a
        });
        a || this.loadMore();
    },
    loadMore() {
        var { isloading: i, hasMore: a, activityList: e, btlType: s } = this;
        if (!i && a) {
            this.setData({
                isloading: false
            });
            this.$baseRequest({
                url: '/api/ktt/safe/today_ban/activity/info',
                $c: true,
                $s: true,
                data: {
                    page: this.pageNum,
                    pageSize: this.pageSize,
                    btlType: s
                }
            })
                .then((i) => {
                    var { list: a } = i || {};
                    if (null == a ? void 0 : a.length) {
                        var s = a.map((i) => {
                            var { firstGoodsImg: a } = i;
                            i.firstGoodsImg = a || (0, t.ed)();
                            return i;
                        });
                        this.setData({
                            activityList: 1 === this.pageNum ? s : e.concat(s),
                            isloading: false
                        });
                        this.pageNum++;
                    } else {
                        this.setData({
                            hasMore: false,
                            isloading: false
                        });
                    }
                })
                .catch((t) => {
                    this.setData({
                        isloading: false
                    });
                });
        }
    },
    handleViewBanRule() {
        (0, t.T)({
            pageName: 'ktt_create_chain_ban_rule'
        });
    },
    forwardToArticle: (0, t._)(function () {
        var i = false;
        var that = this;
        var e = '';
        return (0, t.n)(
            (0, t.o)(
                function () {
                    var { activityList: s } = that;
                    return (function () {
                        if (null == s ? void 0 : s.length) {
                            var { activityNo: r } = s[0];
                            return r
                                ? (0, t.f)(
                                      that.n({
                                          collectionActivityNo: r,
                                          keyList: ['risk_management_article']
                                      }),
                                      function (t) {
                                          e = (t = t || {}).riskManagementArticle || {};
                                      }
                                  )
                                : void (i = true);
                        }
                    })();
                },
                function (t) {
                    that.$error({
                        e: t,
                        msg: 'fail: get activity level gray'
                    });
                }
            ),
            function (a) {
                if (i) {
                    return a;
                }
                (0, t.O)({
                    url: t.L.web,
                    params: {
                        src: e || 'https://mp.weixin.qq.com/s/_nclryt0YJywdw35Xn869Q'
                    }
                });
            }
        );
    }),
    handle2ChainDetail(i) {
        var { idx: a } = (0, t.g)(i);
        var { activityNo: e } = this.activityList[a];
        (0, t.O)({
            url: t.L.chainDetail,
            params: {
                collection_activity_no: e
            }
        });
    },
    handleToViolationList() {
        (0, t.T)({
            pageName: 'ktt_violation_list'
        });
    }
});
</script>
<style>
.fmq {
    background-color: #fff;
}
.fmq .fmr {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    padding: 32rpx;
}
.fmq .fmr .alw {
    font-weight: 700;
    margin-bottom: 16rpx;
}
.fmq .fmr .fms {
    color: #07c160;
}
.fmq .fmr .fmt {
    color: #ff6722;
}
.fmq .tr {
    align-items: center;
    display: flex;
    justify-content: flex-start;
    padding: 32rpx 0 32rpx 32rpx;
    position: relative;
}
.fmq .tr:not(:last-child)::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 0;
}
.fmq .tr .s7 {
    border-radius: 8rpx;
    display: block;
    flex-shrink: 0;
    height: 168rpx;
    margin-right: 16rpx;
    width: 168rpx;
}
.fmq .tr .bd3 {
    display: flex;
    flex-direction: column;
    height: 168rpx;
    justify-content: space-between;
    width: 454rpx;
}
.fmq .tr .bd3 .ek {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    color: #58595b;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.fmq .tr .bd3 .azy {
    font-size: 28rpx;
    font-weight: 700;
    line-height: 40rpx;
}
.fmq .tr .bd3 .fm {
    color: #ff6722;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 1;
}
.fmq .tr .fmu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7e8c.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 18rpx;
}
.ha {
    background-color: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.ha .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
</style>
