<template>
    <view>
        <p @close="close" :show="show">
            <v class="bl0" slot="body">
                <v class="m7">
                    <v class="h-">
                        <v class="fo">
                            <text class="t">{{ couponType === PROMOTION_TYPE.NEW_COMMER ? '本团首单优惠领取详情' : '惊喜红包领取详情' }}</text>
                        </v>
                        <v @tap.native.stop.prevent="close" class="g0">
                            <g :src="imgUtil.getCDNImgURL('wx/b2e5')"></g>
                        </v>
                    </v>
                    <v class="bl1">
                        共{{ totalNum }}个，已领
                        <text>{{ sendNum }}</text>
                        个
                    </v>
                </v>
                <scroll-view scrollY class="l6" v-if="isReady">
                    <s @loadMore="lF" :hasMore="hasMore" noMoreBgColor="transparent" noMoreText="没有更多了" :rootMargin="200" v-if="receiveList.length">
                        <v class="bl2" v-for="(item, index) in receiveList" :key="index">
                            <v class="h">
                                <g :src="item.avatar"></g>
                                <v class="k3"></v>
                            </v>

                            <v class="bl3">
                                <v class="gn">
                                    <v class="j2">{{ item.nickName }}</v>
                                    <v class="d1">{{ item.receiveTime }}</v>
                                </v>
                                <v class="g5">¥{{ item.couponAmountDesc }}</v>
                            </v>
                        </v>
                    </s>
                    <v class="tt" v-else>
                        <g externalClass="bl4" :src="imgUtil.getCDNImgURL('wx/b2f2')"></g>
                        <v class="acs">暂时无人领取</v>
                        <v @tap.native="lI" class="b-">邀请团员领取</v>
                    </v>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import s from '../../../e/b4/h/b';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.initData();
                }
            }
        ],
        collectionActivityNo: [0, ''],
        couponType: [1]
    },
    pageNum: 1,
    isLoading: false,
    listHelper: null,
    lifetimes: {
        created() {
            this.pageNum = 1;
            this.isLoading = false;
            this.listHelper = null;
        }
    },
    d: {
        receiveList: [],
        hasMore: true,
        sendNum: 0,
        totalNum: 0,
        PROMOTION_TYPE: t.ak,
        isReady: false
    },
    m: {
        initData() {
            this.pageNum = 1;
            this.isLoading = false;
            this.s(
                {
                    hasMore: true,
                    receiveList: [],
                    sendNum: 0,
                    totalNum: 0
                },
                () => {
                    this.listHelper = this.getListHelper();
                    this.listHelper.reset();
                    this.lF();
                }
            );
        },
        lF() {
            var { hasMore: e, couponType: i } = this;
            if (e && !this.isLoading) {
                this.isLoading = true;
                if (i === t.ak.NEW_COMMER) {
                    this.lG();
                } else {
                    this.lH();
                }
            }
        },
        lG() {
            this.$baseRequest({
                url: '/api/ktt_group/mall_coupon/event/coupon_record_list',
                $c: true,
                data: {
                    page_number: this.pageNum,
                    page_size: 20,
                    activity_no: this.collectionActivityNo
                }
            })
                .then((t) => {
                    if (t && t.result) {
                        var { couponReceiveList: e, sendNum: i, totalNum: s } = t.result || {};
                        this.lJ({
                            sendNum: i,
                            totalNum: s,
                            recordList: e
                        });
                    } else {
                        this.s({
                            hasMore: false,
                            isReady: true
                        });
                    }
                    this.isLoading = false;
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isReady: true
                    });
                    this.isLoading = false;
                });
        },
        lH() {
            this.$baseRequest({
                url: '/api/ktt_group/platform_subsidy/v2/packet/receive/list',
                $c: true,
                data: {
                    activity_no: this.collectionActivityNo,
                    page_size: 20,
                    page_number: this.pageNum
                }
            })
                .then((t) => {
                    if (t && t.result) {
                        var { couponReceiveVolist: e, groupRedPacketNumInfo: i } = t.result || {};
                        var { sendNum: s, totalNum: a } = i;
                        this.lJ({
                            sendNum: s,
                            totalNum: a,
                            recordList: e
                        });
                    } else {
                        this.s({
                            hasMore: false,
                            isReady: true
                        });
                    }
                    this.isLoading = false;
                })
                .catch(() => {
                    this.s({
                        hasMore: false
                    });
                    this.isLoading = false;
                });
        },
        close() {
            this.t('close');
        },
        lI() {
            this.t('onShare');
        },
        lJ(t) {
            var { sendNum: e, totalNum: i, recordList: s } = t;
            var a = 1 === this.pageNum;
            var { receiveList: o } = this;
            var l = {
                hasMore: !!s.length,
                isReady: true,
                sendNum: e,
                totalNum: i
            };
            if (s.length) {
                var r = this.listHelper.formatListData(s || []);
                l.receiveList = a ? r : o.concat(r);
                this.pageNum++;
            }
            this.s(l);
        },
        getListHelper() {
            this.listHelper ||
                (this.listHelper = new t.ap({
                    uniqueKey: 'userNo'
                }));
            return this.listHelper;
        }
    }
});
</script>
<style>
.bl0 {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    padding-bottom: env(safe-area-inset-bottom);
    width: 100%;
}
.bl0 .m7 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 144rpx;
    padding: 32rpx;
    position: relative;
}
.bl0 .m7 .g0 {
    border: 26rpx solid transparent;
    position: absolute;
    right: 0;
    top: 0;
}
.bl0 .m7 .g0 image {
    height: 48rpx;
    width: 48rpx;
}
.bl0 .h- {
    justify-content: space-between;
}
.bl0 .h-,
.bl0 .h- .fo {
    align-items: center;
    display: flex;
}
.bl0 .h- .fo .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: bolder;
    letter-spacing: 0;
    line-height: 1;
    margin-right: 12rpx;
}
.bl0 .bl1 {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-top: 10rpx;
}
.bl0 .bl1 text {
    color: #ff6722;
}
.bl0 .l6 {
    max-height: 72vh;
    min-height: 652rpx;
    padding: 0 32rpx;
}
.bl0 .l6 .bl2 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 128rpx;
    padding: 24rpx 0;
}
.bl0 .l6 .bl2 .h {
    border-radius: 4rpx;
    border-radius: 8rpx;
    height: 80rpx;
    overflow: hidden;
    position: relative;
    width: 80rpx;
}
.bl0 .l6 .bl2 .h image {
    height: 100%;
    width: 100%;
}
.bl0 .l6 .bl2 .h .k3 {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.bl0 .l6 .bl2 .bl3 {
    align-items: center;
    flex: 1;
    margin-left: 16rpx;
}
.bl0 .l6 .bl2 .bl3,
.bl0 .l6 .bl2 .bl3 .gn {
    display: flex;
    justify-content: space-between;
}
.bl0 .l6 .bl2 .bl3 .gn {
    flex-direction: column;
    height: 80rpx;
}
.bl0 .l6 .bl2 .bl3 .gn .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.bl0 .l6 .bl2 .bl3 .gn .d1 {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
}
.bl0 .l6 .bl2 .bl3 .g5 {
    color: #ff6722;
    font-size: 36rpx;
    font-weight: bolder;
    line-height: 36rpx;
}
.bl0 .tt {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 96rpx;
}
.bl0 .tt .bl4 {
    height: 260rpx;
    width: 260rpx;
}
.bl0 .tt .acs {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.bl0 .tt .b- {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 48rpx;
    width: 232rpx;
}
</style>
