<template>
    <view>
        <p slow @close="close" :show="show" title="选择自提点">
            <v class="ico" slot="body">
                <scroll-view scrollY class="scroll-container">
                    <s @loadMore="loadMoreSite" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="#fff" noMoreText="" :rootMargin="100">
                        <v @tap.native="changeSite($event, { index })" class="ads" :data-index="index" v-for="(item, index) in mentionAddressList" :key="index">
                            <v class="j2">
                                <text class="aki">{{ item.siteName }}</text>
                                <text class="y5" v-if="item.orderCnt > 0">({{ showSiteCancelNumber ? item.orderCnt - item.orderCancelNumber : item.orderCnt }})</text>
                            </v>

                            <v v-if="selectAddress.siteNo === item.siteNo">
                                <v class="gu"></v>
                            </v>
                        </v>
                    </s>
                </scroll-view>
                <v class="gr">{{ tips }}</v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../../e/b7/c';
import __wtu_imp_t from '../../../../../e/b4/a/a';
import __wtu_imp_s from '../../../../../e/b4/h/b';
import __wtu_imp_a from '../../../../../e/bv/e';
var t = require('../../../../../c');
require('../../../../../n/bh/a');
var e = require('../../../../c');
export default {
    components: {
        p,
        t,
        s,
        a
    },
    data() {
        return {
            show: false,
            hasMore: false,
            isLoading: false,
            mentionAddressList: [],
            tips: '可查看有管理权限的自提点及其全部订单'
        };
    },
    props: {
        activityNo: {
            type: String,
            default: ''
        },
        show: {
            type: Boolean,
            default: false
        },
        selectAddress: {
            type: Object,
            default: () => ({
                siteNo: ''
            })
        },
        showSiteCancelNumber: {
            type: Boolean,
            default: false
        }
    },
    mounted() {
        // 处理小程序 attached 生命周期
        this.attached();
    },
    methods: {
        attached() {
            this.initData();
        },

        move() {},

        close() {
            this.$emit('close');
        },

        initData: (0, t._)(function () {
            var that = this;
            var i = [
                {
                    siteName: '全部自提点',
                    siteNo: ''
                }
            ];
            that.pageNumber = 1;
            var s = {
                activity_no: that.activityNo,
                page: 1,
                size: 10
            };
            var { showSiteCancelNumber: n } = that;
            if (n) {
                s.aggregate_cancel = true;
            }
            return (0, t.n)(
                (0, t.o)(function () {
                    return (0, t.f)(
                        (0, e.g)({
                            data: s
                        }),
                        function (t) {
                            var s = (t || {}).siteStatsList || [];
                            that.pageNumber++;
                            i = i.concat((0, e.f)(s));
                        }
                    );
                }, t.q),
                function () {
                    that.setData({
                        mentionAddressList: i,
                        hasMore: i.length > 1
                    });
                }
            );
        }),

        loadMoreSite() {
            var { isLoading: t } = this;
            if (!t) {
                this.setData({
                    isLoading: true
                });
                var { activityNo: a, mentionAddressList: i = [], showSiteCancelNumber: s } = this;
                var n = {
                    activity_no: a,
                    page: this.pageNumber,
                    size: 10
                };
                if (s) {
                    n.aggregate_cancel = true;
                }
                (0, e.g)({
                    data: n
                })
                    .then((t) => {
                        var a = (t || {}).siteStatsList || [];
                        a && a.length > 0
                            ? (this.pageNumber++,
                              this.setData({
                                  mentionAddressList: i.concat((0, e.f)(a)),
                                  hasMore: true
                              }))
                            : this.setData({
                                  hasMore: false
                              });
                        this.setData({
                            isLoading: false
                        });
                    })
                    .catch(() => {
                        this.setData({
                            isLoading: false,
                            hasMore: false
                        });
                    });
            }
        },

        changeSite(e, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(e, _dataset);
            /* ---处理dataset end--- */
            var { index: a } = (0, t.g)(e);
            var { mentionAddressList: i } = this;
            var s = i[a];
            if (s) {
                this.$emit('change', {
                    detail: {
                        index: a,
                        site: s
                    }
                });
                this.close();
            }
        }
    },
    created: function () {},
    watch: {
        show: {
            handler: function (e) {
                if (e) {
                    this.firstToast ||
                        ((this.firstToast = true),
                        (0, t.h)({
                            title: this.tips,
                            icon: 'none'
                        }));
                }
            },

            immediate: true
        },

        showSiteCancelNumber: {
            handler: function (t) {
                this.setData({
                    tips: '可查看有管理权限的自提点及其全部' + (t ? '有效' : '') + '订单'
                });
            },

            immediate: true
        }
    }
};
</script>
<style>
.ico {
    background: #fff;
    overflow: hidden;
    width: 100%;
}
.ico .scroll-container {
    height: 50vh;
}
.ico .ads {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 28rpx 40rpx;
    width: 100%;
}
.ico .ads .j2 {
    color: #636466;
    display: flex;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 42rpx;
}
.ico .ads .j2 .aki {
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.ico .ads .j2 .y5 {
    flex-shrink: 0;
}
.ico .ads .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 32rpx;
    width: 32rpx;
}
.ico .gr {
    color: #9c9c9c;
    font-size: 26rpx;
    padding: 24rpx;
    text-align: center;
}
</style>
