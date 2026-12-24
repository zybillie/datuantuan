<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="crowdName"></el>
            <v class="b69">
                <v class="apx">
                    <v class="t">
                        <text>{{ crowdName }}</text>
                        (共{{ crowdCnt }}人)
                    </v>
                    <v class="dl">{{ crowdDesc }}</v>
                </v>
                <s @loadMore="loadMoreList" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200" v-if="listData.length || hasMore">
                    <v
                        @tap.native.stop.prevent="navToDetail($event, { userNo: item.userNo })"
                        class="ctl"
                        :data-user-no="item.userNo"
                        v-for="(item, index) in listData"
                        :key="index"
                    >
                        <j externalClass="h" :src="item.avatar"></j>

                        <v class="gn">
                            <v class="ahj">
                                <v class="j2">{{ ownSellRecord.nickname }}</v>
                                <v class="abm" v-if="item.isSubscribed">订</v>
                            </v>
                            <v class="bbm">
                                <v>帮卖订单数 {{ item.helpSellOrderCnt }}</v>
                                <v>成员 {{ item.memberCnt }}</v>
                                <v>佣金 ¥{{ item.commissionIn }}</v>
                            </v>
                            <v class="bbm">
                                <v>帮卖金额 ¥{{ item.helpSellOrderAmt }}</v>
                                <v>帮卖退款金额 ¥{{ item.helpSellRefundAmt }}</v>
                            </v>
                        </v>

                        <a @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })" :data-user-no="item.userNo" src="wx/8a51" vClass="a13" :webp="false"></a>
                    </v>
                </s>
            </v>
            <v class="tt" v-if="!listData.length && !hasMore && !isLoading">
                <bw hintText="暂无数据"></bw>
            </v>
            <hw @confirm="handleToCreate" okText="创建运营计划"></hw>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../c');
function r(a) {
    var { commissionIn: r, helpSellOrderAmt: s, helpSellRefundAmt: i, userBaseInfoVo: o } = a;
    return e(
        e(e({}, a), o),
        {},
        {
            commissionIn: t.N.price(r, 100),
            helpSellOrderAmt: t.N.price(s, 100),
            helpSellRefundAmt: t.N.price(i, 100)
        }
    );
}
class s extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/business/statistics/help_sell/layer/detail',
                    $c: true,
                    $s: true
                },
                t
            ),
            pageSizeKey: 'page_size',
            pageSize: 20,
            pageNumberKey: 'page_number',
            key: 'userNo',
            name: 'LayerListModel'
        });
    }
    formatData(e) {
        var { helpSellLayerDetailStatVolist: t = [] } = e.result;
        return t.map(r);
    }
}
(0, t.f_)({
    pageProperties: a.b8,
    behaviors: [],
    initProperties: {
        layerModel: null
    },
    data: {
        listData: [],
        hasMore: false,
        isLoading: true,
        crowdId: '',
        crowdName: '',
        crowdCnt: '',
        crowdDesc: ''
    },
    methods: {
        onLoad() {
            this.$eventChannel.on(342, (e) => {
                var { crowdId: t, crowdName: a, crowdCnt: r, desc: s } = e;
                this.s({
                    crowdId: t,
                    crowdName: a,
                    crowdCnt: r,
                    crowdDesc: s
                });
                this.JF().updateRequestParams({
                    data: {
                        type: t
                    }
                });
                this.loadMoreList();
            });
        },
        JF() {
            this.layerModel || (this.layerModel = new s());
            return this.layerModel;
        },
        loadMoreList() {
            this.s({
                isLoading: true
            });
            this.JF()
                .getNextPage()
                .then((e) => {
                    var { abort: t, list: a = [], originList: r = [], pageNumber: s } = e;
                    t ||
                        this.s({
                            hasMore: r.length > 0,
                            listData: 1 === s ? a : this.listData.concat(a),
                            isLoading: false
                        });
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isLoading: false
                    });
                });
        },
        goToChat(e) {
            var { userNo: a } = (0, t.g)(e);
            (0, t.Y)({
                toUserNo: a
            });
        },
        handleToCreate: (0, t.bM)(
            (0, t._)(function () {
                var that = this;
                var { crowdId: a } = that;
                return (0, t.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/crm/query/create/limit',
                            $c: true,
                            data: {
                                user_pkg_sn: a,
                                operation_type: 3
                            }
                        })
                        .catch(t.e),
                    function (a) {
                        (0, t.k)(a, 'result.hasLimit')
                            ? that.$showToast({
                                  title: '您今日已发送过召回了，请明日再来~'
                              })
                            : (0, t.O)({
                                  url: t.L.createOperationPlan
                              });
                    }
                );
            })
        ),
        navToDetail(e) {
            var { userNo: a } = (0, t.g)(e);
            (0, t.O)({
                url: t.L.helpSellDetail,
                params: {
                    help_sell_user_no: a
                }
            });
        }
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
.b69 {
    background: #fff;
}
.b69 .apx {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    padding: 32rpx;
}
.b69 .apx .t {
    margin-bottom: 16rpx;
}
.b69 .apx .t text {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.b69 .ctl {
    align-items: flex-start;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
    position: relative;
}
.b69 .ctl .h {
    border-radius: 8rpx;
    height: 80rpx;
    width: 80rpx;
}
.b69 .ctl .gn {
    margin-left: 24rpx;
}
.b69 .ctl .gn .ahj {
    align-items: center;
    display: flex;
}
.b69 .ctl .gn .ahj .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 40rpx;
    max-width: 430rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.b69 .ctl .gn .ahj .abm {
    background: rgba(7, 193, 96, 0.16);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 20rpx;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 8rpx;
    padding: 0 4rpx;
}
.b69 .ctl .gn .bbm {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.b69 .ctl .gn .bbm v,
.b69 .ctl .gn .bbm view {
    margin-left: 24rpx;
}
.b69 .ctl .gn .bbm v:first-child,
.b69 .ctl .gn .bbm view:first-child {
    margin-left: 0;
}
.b69 .ctl .a13 {
    height: 48rpx;
    position: absolute;
    right: 32rpx;
    top: 28rpx;
    width: 48rpx;
}
</style>
