<template>
    <view>
        <p @close="closePanel" bodyClass="br3" :show="showRecordPanel" :showGrayBottomLine="false" title="本场红包记录" titleClass="bk_">
            <v class="kv" slot="body">
                <scroll-view scrollY class="hjy">
                    <s
                        @loadMore="loadListData"
                        :hasMore="hasMore"
                        :loading="isLoading"
                        noMoreBgColor="#f5f5f5"
                        noMoreText="没有更多了"
                        :rootMargin="200"
                        v-if="listData.length || hasMore"
                    >
                        <v :class="'bzt ' + (item.isUsing ? '' : 'ia4')" v-for="(item, index) in listData" :key="index">
                            <v class="c51">
                                <v class="dmo">
                                    <v class="g5">
                                        <text>¥</text>
                                        {{ item.couponAmount }}
                                    </v>
                                    <v class="ko">
                                        <block v-if="item.isNormal">无门槛</block>
                                        <block v-else>满{{ item.couponThreshold }}元可用</block>
                                    </v>
                                </v>
                                <v class="dms">
                                    <v>{{ item.activityNo ? '指定团购可用' : '全部团购可用' }}</v>
                                    <v class="gn">领取后{{ item.couponPeriod }}天内有效</v>
                                    <v class="gn">已领取/券总数：{{ item.sendNum }}/{{ item.totalNum }}</v>
                                </v>
                            </v>

                            <v class="hhm">
                                <v class="d1">{{ item.createdTime }}创建</v>
                                <v
                                    @tap.native="handlePause($event, { eventNo: item.eventNo, index })"
                                    class="btn"
                                    :data-event-no="item.eventNo"
                                    :data-index="index"
                                    v-if="item.isUsing"
                                >
                                    停用
                                </v>
                                <v @tap.native="handleToDetail($event, { eventNo: item.eventNo })" class="btn" :data-event-no="item.eventNo">详情</v>
                            </v>
                        </v>
                    </s>
                </scroll-view>
                <v class="jr">
                    <v @tap.native="handleCreate" class="btn">发红包</v>
                </v>
                <t></t>
            </v>
        </p>
        <g2 @close="wn" :eventNo="curEventNo" :showPacketDetailPanel="showPacketDetailPanel" v-if="showPacketDetailPanel"></g2>
    </view>
</template>

<script>
import p from '../../../../../e/b7/c';
import s from '../../../../../e/b4/h/b';
import __wtu_imp_t from '../../../../../e/b4/a/a';
import bw from '../../../../../e/b4/f/c';
import g2 from '../../../../a/d/a';
import __wtu_imp_a from '../../../../../e/bv/e';
var e = require('../../../../../@babel/runtime/a');
var t = require('../../../../../@babel/runtime/w');
var a = require('../../../../../c');
var i = require('../../../../c');
class s extends a.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_group/live_show/red_packet/query_red_packet_list',
                    $c: true
                },
                e
            ),
            pageSizeKey: 'page_size',
            pageNumberKey: 'page_number',
            pageSize: 10,
            key: 'eventNo',
            name: 'RedPacketListModel'
        });
    }
    formatData(e) {
        var { redPacketVolist: t } = e.result;
        return (t || []).map(i.f);
    }
}
(0, a.p)({
    p: {
        kttShowId: [
            0,
            '',
            function (e) {
                if (e && this.kttShowId !== e) {
                    this.kttShowId = e;
                    this.initData().then(() => {
                        this.t('changeRedPacketRecord', {
                            hasRedPacketRecord: !!this.listData.length
                        });
                    });
                }
            }
        ],
        showRecordPanel: [
            2,
            false,
            function (e) {
                if (e) {
                    this.initData();
                }
            }
        ]
    },
    d: {
        listData: [],
        isLoading: true,
        hasMore: false,
        disableCreateNew: false
    },
    redPacketModel: null,
    kttShowId: '',
    lifetimes: {
        attached() {}
    },
    m: {
        initData() {
            this.getModel().reset();
            return this.loadListData();
        },
        getModel() {
            this.redPacketModel || (this.redPacketModel = new s());
            return this.redPacketModel;
        },
        loadListData() {
            var e = this.getModel();
            this.s({
                isLoading: true
            });
            return e
                .getNextPage({
                    data: {
                        ktt_show_id: this.kttShowId
                    }
                })
                .then((e) => {
                    var { abort: t, list: a = [], pageNumber: i, originList: s = [] } = e;
                    if (!t) {
                        var r = (1 === i ? [] : this.listData).concat(a);
                        this.s({
                            listData: r,
                            hasMore: !!s.length,
                            isLoading: false,
                            disableCreateNew: r.some((e) => e.isUsing)
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isLoading: false
                    });
                });
        },
        handleToDetail(e) {
            var { eventNo: t } = (0, a.g)(e);
            this.s({
                curEventNo: t,
                showPacketDetailPanel: true
            });
        },
        wn() {
            this.s({
                showPacketDetailPanel: false,
                curEventNo: ''
            });
        },
        closePanel() {
            this.t('close');
        },
        handleCreate() {
            this.disableCreateNew
                ? this.$showToast({
                      title: '有正在进行中的红包'
                  })
                : this.t('handleCreateNew');
        },
        handlePause: (0, a._)(function (i) {
            var that = this;
            return (0, a.f)(
                that.$showModal({
                    title: '确认停止发红包吗?',
                    confirmText: '确认',
                    cancelText: '再想想',
                    isInPage: true
                }),
                function (r) {
                    if (null == r ? void 0 : r.confirm) {
                        var { index: o, eventNo: n } = (0, a.g)(i);
                        that.$baseRequest({
                            url: '/api/ktt_group/live_show/red_packet/close',
                            data: {
                                event_no: n
                            }
                        })
                            .then(() => {
                                that.$showToast({
                                    title: '已停止发红包'
                                });
                                var a = that.listData[o];
                                that.s(
                                    e(
                                        e(
                                            {},
                                            'listData[' + o + ']',
                                            t(
                                                t({}, a),
                                                {},
                                                {
                                                    isUsing: false,
                                                    isEnd: true,
                                                    isReceived: false,
                                                    status: 1
                                                }
                                            )
                                        ),
                                        'disableCreateNew',
                                        false
                                    )
                                );
                            })
                            .catch(a.e);
                    }
                }
            );
        })
    }
});
</script>
<style>
.br3 {
    background: #f5f5f5;
}
.bk_ {
    background: #f5f5f5 !important;
}
.hjy {
    height: 60vh;
    width: 100%;
}
.hjy .bzt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5d0b.png.slim.png');
    margin: 0 auto 16rpx;
}
.hjy .bzt,
.hjy .bzt.ia4 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 254rpx;
    width: 686rpx;
}
.hjy .bzt.ia4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/879a.png.slim.png');
}
.hjy .bzt.ia4 .dmo,
.hjy .bzt.ia4 .dms {
    color: #9c9c9c !important;
}
.hjy .c51 {
    align-items: center;
    display: flex;
}
.hjy .c51 .dmo {
    color: #ff6722;
    height: 156rpx;
    padding-top: 28rpx;
    text-align: center;
    width: 200rpx;
}
.hjy .c51 .dmo .g5 {
    font-family: ktt-number;
    font-size: 56rpx;
    line-height: 1;
}
.hjy .c51 .dmo .g5 text {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.hjy .c51 .dmo .ko {
    font-size: 22rpx;
    line-height: 24rpx;
    margin-top: 14rpx;
}
.hjy .c51 .dms {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 24rpx;
}
.hjy .c51 .dms .gn {
    margin-top: 16rpx;
}
.hjy .hhm {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 24rpx;
}
.hjy .hhm .d1 {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 24rpx;
    line-height: 1;
}
.hjy .hhm .btn {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 16rpx;
    width: 100rpx;
}
.jr {
    background: #fff;
    padding: 24rpx;
}
.jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
</style>
