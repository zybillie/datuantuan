<template>
    <view>
        <p slow @close="close" :show="showActivityDialog" title="请选择您要发送的团购">
            <v class="hv4" slot="body">
                <eg @onSearch="handleSearch" placeholder="搜索团购标题" placeholderStyle="color: #9C9C9C" :searchValue="searchKeyWord"></eg>
                <v class="bah" v-if="activityList.length">
                    <scroll-view scrollY style="height: 816rpx">
                        <s @loadMore="loadMore" :hasMore="hasMore" noMoreBgColor="#fff" noMoreText="" :rootMargin="100">
                            <v :class="'bee ' + (index === 0 ? 'acx' : '')" v-for="(item, index) in activityList" :key="index">
                                <v class="k3">
                                    <a :src="item.thumbUrl" vClass="e_"></a>
                                </v>

                                <v class="ef">
                                    <v class="t">{{ item.title }}</v>
                                    <v class="ei hvf" v-if="item.activityStatus === ActivityStatus.DOING || item.status === ActivityStatus.DOING">正在跟团中</v>
                                    <v class="ei" v-if="item.activityStatus === ActivityStatus.STOPPED || item.status === ActivityStatus.STOPPED">已结束</v>
                                    <v class="ei" v-if="item.activityStatus === ActivityStatus.DELETE || item.status === ActivityStatus.DELETE">已删除</v>
                                    <v class="ei" v-if="item.activityStatus === ActivityStatus.PREVIEW || item.status === ActivityStatus.PREVIEW">预览中</v>
                                    <v class="ei" v-if="item.activityStatus === ActivityStatus.NOT_STARTED || item.status === ActivityStatus.NOT_STARTED">未开始</v>
                                    <v class="ep">
                                        <text>¥</text>
                                        {{ item.priceString }}
                                    </v>
                                    <v @tap.native.stop.prevent="handleSelectActivity($event, { item })" class="aq8" :data-item="item">发送</v>
                                </v>
                            </v>
                        </s>
                        <v class="hv6"></v>
                    </scroll-view>
                </v>
                <v class="bov" v-else>
                    <v class="c8m">
                        <v class="bl4"></v>
                        <v class="hv5">暂无团购</v>
                    </v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import s from '../../../../e/b4/h/b';
import eg from '../../../../e/b4/k/b';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../c');
var i = require('../../../c');
(0, t.p)({
    p: {
        activityList: [4, []],
        hasMore: [2, true],
        showActivityDialog: [2, false],
        isB: [2, false],
        userNo: [0, '']
    },
    d: {
        ActivityStatus: t.M
    },
    m: {
        handleSelectActivity(o) {
            var a;
            var { isB: c, userNo: e } = this;
            var { item: s } = (0, t.g)(o);
            this.close();
            a = c
                ? {
                      methodName: i.C.CS_SEND_GROUP_CARD,
                      methodParam: JSON.stringify({
                          activity_no: s.activityNo || s.collectionActivityNo,
                          visitor_user_no: e
                      }),
                      additionalParams: {
                          activityNo: s.activityNo || s.collectionActivityNo,
                          visitorUserNo: e
                      }
                  }
                : {
                      methodName: i.C.VISITOR_SEND_GROUP_CARD,
                      methodParam: JSON.stringify({
                          activity_no: s.activityNo || s.collectionActivityNo
                      }),
                      additionalParams: {
                          activityNo: s.activityNo || s.collectionActivityNo
                      }
                  };
            this.t('sendActivityCard', {
                clickAction: a
            });
        },
        loadMore() {
            this.t('loadMore');
        },
        close() {
            this.t('close');
        },
        handleSearch(i) {
            var { value: o } = (0, t.g)(i);
            this.t('handleSearchActivity', {
                value: o
            });
        }
    }
});
</script>
<style>
.hv4 {
    width: 750rpx;
}
.hv4 .bah {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    height: 816rpx;
    overflow: scroll;
    padding: 0 0 24rpx;
}
.hv4 .bah,
.hv4 .bah .bee {
    background: #fff;
    width: 100%;
}
.hv4 .bah .bee {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    border-radius: 8rpx;
    display: flex;
    height: 184rpx;
    margin-top: 24rpx;
    padding: 32rpx 0;
}
.hv4 .bah .bee .k3 {
    height: 120rpx;
    margin-left: 32rpx;
    position: relative;
}
.hv4 .bah .bee .k3::after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.hv4 .bah .bee .e_,
.hv4 .bah .bee .k3::after {
    border-radius: 8rpx;
    height: 120rpx;
    width: 120rpx;
}
.hv4 .bah .bee .ef {
    height: 100%;
    margin-left: 16rpx;
    position: relative;
}
.hv4 .bah .bee .ef .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 550rpx;
}
.hv4 .bah .bee .ef .ei {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.hv4 .bah .bee .ef .ei.hvf {
    color: var(--theme-color-green, #07c160);
}
.hv4 .bah .bee .ef .ep {
    color: #ff6722;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    position: absolute;
    top: 88rpx;
}
.hv4 .bah .bee .ef .ep text {
    font-size: 24rpx;
    line-height: 24rpx;
}
.hv4 .bah .bee .ef .aq8 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.05);
    border-radius: 8rpx;
    bottom: 0;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    height: 64rpx;
    justify-content: center;
    line-height: 30rpx;
    position: absolute;
    right: 0;
    width: 112rpx;
}
.hv4 .bah .acx {
    margin-top: 0;
}
.hv4 .bov {
    align-items: center;
    background: #fff;
    display: flex;
    height: 710rpx;
    justify-content: center;
    width: 100%;
}
.hv4 .bov .c8m {
    text-align: center;
}
.hv4 .bov .c8m .bl4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c98a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 216rpx;
    width: 284rpx;
}
.hv4 .bov .c8m .hv5 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
@media only screen and (min-device-height: 812px) {
    .hv6 {
        height: 64rpx !important;
    }
}
</style>
