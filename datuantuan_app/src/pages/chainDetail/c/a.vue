<template>
    <view>
        <p overHeader @close="closeDialog" bodyClass="g9b" :bodyOverflow="false" :show="showPanel">
            <v :class="'g9c ' + (showPanel ? 'h4' : '')" slot="body">
                <v class="bne">
                    <v class="t">为您推荐我的更多热销团</v>
                    <g externalClass="bd9" :src="supplyInfo.supplyAvatar"></g>
                    <v class="g9e"></v>
                </v>
                <v @tap.native="closeDialog" class="bq"></v>
                <v class="g9d"></v>
                <scroll-view scrollY @scroll="ac6" class="a61" v-if="activityList.length">
                    <s @loadMore="ac3" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading" noMoreBgColor="transparent" noMoreText="没有更多了">
                        <v
                            @tap.native="ac4($event, { activityNo: item.activityNo })"
                            class="abe"
                            :data-activity-no="item.activityNo"
                            v-for="(item, index) in activityList"
                            :key="index"
                        >
                            <v class="cdm">
                                <g externalClass="fj" :src="item.ActivityCover"></g>
                                <v class="by3" v-if="index < 3">易出单</v>
                            </v>

                            <v class="z_">
                                <v class="_a">{{ item.activityTitle }}</v>
                                <v class="g9f">
                                    <v class="ep">
                                        <text>¥</text>
                                        {{ item.fmtMinPrice }}
                                        <block v-if="item.fmtMaxPrice">
                                            -
                                            <text>¥</text>
                                            {{ item.fmtMaxPrice }}
                                        </block>
                                    </v>
                                    <v class="a4e">佣金¥{{ item.goodsCommissionPrice }}</v>
                                </v>
                                <v class="g9g">
                                    <v class="g9h">
                                        <v class="g9i">
                                            <g externalClass="g9j" :src="item" v-for="(item, index1) in item.defaultParticipateAvatarList" :key="index1"></g>
                                            <g externalClass="g9j" :src="imgUtil.getCDNImgURL('wx/c6d9')"></g>
                                        </v>
                                        <v class="g9k" v-if="item.participateCount">
                                            <text>{{ item.participateCount }}</text>
                                            人已跟团
                                        </v>
                                    </v>
                                    <v
                                        @tap.native.stop.prevent="ac7($event, { activityNo: item.activityNo })"
                                        class="g9l"
                                        :data-activity-no="item.activityNo"
                                        v-if="item.canOneCreateHelpSell"
                                    >
                                        一键帮卖
                                    </v>
                                </v>
                            </v>
                        </v>
                    </s>
                </scroll-view>
                <v class="ha">
                    <v @tap.native="ac5" class="g9m">
                        <m :select="select"></m>
                        <text>7天内不再提示</text>
                    </v>
                    <v @tap.native="sN" class="btn">查看团长首页</v>
                </v>
                <t></t>
            </v>
        </p>
        <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import __wtu_imp_t from '../../../e/b4/a/a';
import m from '../../../e/b4/c/a';
import s from '../../../e/b4/h/b';
import a1 from '../../../mainAsy/a/d';
import g from '../../../e/bz/d';
import a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    b: [t.gu],
    p: {
        supplyInfo: [
            3,
            {},
            function (t) {
                if (t && t.supplyActivityNo) {
                    this.ac3();
                }
            }
        ],
        canCreateModifyGroup: [2, true]
    },
    d: {
        select: false,
        showPanel: false,
        hasMore: true,
        loading: false,
        activityList: []
    },
    pageNum: 1,
    pageSize: 20,
    hasAction: false,
    listId: '',
    requestId: '',
    lifetimes: {
        created() {
            this.pageNum = 1;
            this.pageSize = 20;
            this.hasAction = false;
            this.listId = '';
            this.requestId = '';
        },
        attached() {
            this.$impr({
                page_el_sn: 5490103
            });
        }
    },
    m: {
        ac3() {
            var {
                supplyInfo: { supplyActivityNo: i },
                loading: s
            } = this;
            s ||
                (this.s({
                    loading: true
                }),
                this.$baseRequest({
                    url: '/api/ktt_rec/rec_feeds/query_more_can_help_sell_feeds',
                    $e: true,
                    $c: true,
                    data: {
                        current_supply_activity_no: i,
                        page_size: this.pageSize,
                        list_id: this.listId,
                        previous_request_id: this.requestId
                    }
                })
                    .then((i) => {
                        if (i && i.result) {
                            var { activityFeedList: s = [], hasMore: e, listId: a, requestId: c } = i.result;
                            this.listId = a;
                            this.requestId = c;
                            var r = (s || []).map((i) => {
                                var { goodsMinPrice: s, goodsMaxPrice: e, goodsMaxCommissionPrice: a, feedGoodsList: c, defaultParticipateAvatarList: r = [] } = i;
                                i.ActivityCover = (c || [])[0].goodsCover || (0, t.ed)();
                                i.fmtMinPrice = t.N.price(s, 100);
                                if (e > s) {
                                    i.fmtMaxPrice = t.N.price(e, 100);
                                }
                                i.defaultParticipateAvatarList = r.slice(0, 2);
                                i.goodsCommissionPrice = a ? t.N.price(a, 100) : '';
                                return i;
                            });
                            var o = {
                                hasMore: e,
                                loading: false
                            };
                            1 === this.pageNum ? ((o.activityList = r), (o.showPanel = !!r.length)) : (o.activityList = this.activityList.concat(r));
                            if (e) {
                                this.pageNum++;
                            }
                            this.s(o);
                        }
                    })
                    .catch((i) => {
                        this.s({
                            loading: false,
                            loadMoreError: true
                        });
                        (0, t.h)({
                            title: i.errMsg
                        });
                    }));
        },
        ac4(i) {
            var { activityNo: s } = (0, t.g)(i);
            this.$click({
                page_el_sn: 5514485
            });
            this.hasAction = true;
            (0, t.O)({
                url: t.L.activity,
                params: {
                    collection_activity_no: s,
                    from_recommend_panel: 1,
                    _x_rec_universal_src: '46'
                }
            });
        },
        ac5() {
            this.$click({
                page_el_sn: 5490109
            });
            this.hasAction = true;
            this.s({
                select: !this.select
            });
        },
        ac6() {
            this.hasAction = true;
        },
        closeDialog() {
            var { select: t } = this;
            this.s({
                showPanel: false
            });
            this.t('close', {
                select: t,
                hasAction: this.hasAction
            });
        },
        sN() {
            var {
                supplyInfo: { supplyUserNo: i }
            } = this;
            this.$click({
                page_el_sn: 5490107
            });
            this.hasAction = true;
            (0, t.O)({
                url: t.L.captain,
                params: {
                    user_no: i
                }
            });
        },
        refreshNextShow() {},
        ac7: (0, t._)(function (i) {
            var that = this;
            var { activityNo: e } = (0, t.g)(i) || {};
            that.hasAction = true;
            that.$click({
                page_el_sn: 5490106
            });
            if (e) {
                return that.canCreateModifyGroup
                    ? (0, t.f)(that.signHelpSellProtocol(), function (i) {
                          var { success: a } = i;
                          if (a) {
                              that.ab({
                                  activityNo: e,
                                  params: {
                                      _x_rec_universal_src: '46'
                                  },
                                  afterCreateSuccess: (i) => {
                                      that.$infoByBatch({
                                          msg: 'goods recommend create activity success',
                                          data: {
                                              supplyActivityNo: e,
                                              result: i
                                          }
                                      });
                                      that.refreshNextShow();
                                      t.J.trigger(262);
                                  }
                              }).catch(t.e);
                          }
                      })
                    : that.$showToast({
                          title: '无权限，请联系团长开通'
                      });
            }
        })
    }
});
</script>
<style>
.g9b {
    overflow: initial !important;
}
.g9c {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    overflow: hidden;
    position: relative;
}
.g9c.h4 {
    overflow: inherit;
}
.g9c .bne {
    left: 50%;
    position: absolute;
    top: -43rpx;
    transform: translate(-50%, 0);
}
.g9c .g9d {
    height: 64rpx;
}
.g9c .g9e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2aaa.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 164rpx;
    left: 40rpx;
    position: absolute;
    top: -84rpx;
    width: 368rpx;
}
.g9c .t {
    align-items: center;
    background: #07c160;
    border-radius: 43rpx;
    color: #fff;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    height: 86rpx;
    justify-content: center;
    line-height: 1;
    margin: 0 auto;
    width: 446rpx;
}
.g9c .bd9 {
    border: 4rpx solid #07c160;
    border-radius: 49rpx;
    height: 100rpx;
    left: 50%;
    transform: translate(-50%, -75%);
    width: 100rpx;
}
.g9c .bd9,
.g9c .bq {
    position: absolute;
    top: 0;
}
.g9c .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4530.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    border: 16rpx solid transparent;
    box-sizing: initial;
    height: 48rpx;
    right: 0;
    width: 48rpx;
}
.g9c .a61 {
    height: 740rpx;
    padding: 0 24rpx;
}
.g9c .abe {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 34rpx 0 30rpx;
}
.g9c .abe:first-child {
    padding-top: 0;
}
.g9c .abe:last-child {
    border-bottom: none;
    padding-bottom: 0;
}
.g9c .cdm {
    position: relative;
}
.g9c .cdm,
.g9c .fj {
    height: 170rpx;
    width: 170rpx;
}
.g9c .fj {
    border-radius: 8rpx;
}
.g9c .by3 {
    background: #ff6722;
    border-radius: 4rpx;
    color: #fff;
    font-size: 22rpx;
    left: -4rpx;
    line-height: 1;
    padding: 6rpx 8rpx;
    position: absolute;
    top: 8rpx;
}
.g9c .z_ {
    flex-grow: 1;
    margin-left: 18rpx;
    overflow: hidden;
    padding-top: 10rpx;
}
.g9c ._a {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.g9c .g9f {
    align-items: baseline;
    color: #ff6722;
    display: flex;
    margin-top: 18rpx;
}
.g9c .g9f .ep {
    font-size: 36rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.g9c .g9f text {
    font-size: 28rpx;
    margin-right: 4rpx;
}
.g9c .g9f .a4e {
    color: #ff6722;
    font-size: 24rpx;
    margin-left: 4rpx;
    position: relative;
    top: -1px;
}
.g9c .g9g {
    justify-content: space-between;
    margin-top: 14rpx;
}
.g9c .g9g,
.g9c .g9g .g9h,
.g9c .g9g .g9i {
    align-items: center;
    display: flex;
}
.g9c .g9g .g9j {
    border: 1px solid #fff;
    border-radius: 24rpx;
    height: 48rpx;
    position: relative;
    width: 48rpx;
}
.g9c .g9g .g9j:nth-child(2) {
    left: -12rpx;
}
.g9c .g9g .g9j:last-child {
    left: -24rpx;
}
.g9c .g9g .g9k {
    font-size: 26rpx;
    left: -16rpx;
    position: relative;
}
.g9c .g9g text {
    color: #07c160;
}
.g9c .g9g .g9l {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 28rpx;
    height: 60rpx;
    width: 144rpx;
}
.g9c .g9g .g9l,
.g9c .g9m {
    align-items: center;
    display: flex;
    justify-content: center;
}
.g9c .g9m {
    padding: 32rpx 0;
}
.g9c .g9m text {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.g9c .ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 24rpx;
}
.g9c .ha,
.g9c .ha .btn {
    align-items: center;
    display: flex;
}
.g9c .ha .btn {
    border: 1px solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 490rpx;
}
</style>
