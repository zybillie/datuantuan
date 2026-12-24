<template>
    <view>
        <p show @close="closeSetPanel" :title="isPreviewLive ? '预约红包' : '直播红包'">
            <v class="af-" slot="body">
                <scroll-view scrollY class="bzw">
                    <v class="bzx">
                        <v class="aga">
                            <v class="bz0 bz1">红包类型</v>
                            <v @tap.native="v5($event, { type: 'isNormal', value: 1 })" class="bz2 bz3" data-type="isNormal" :data-value="1">
                                <m :select="isNormal"></m>
                                <text>无门槛券</text>
                            </v>
                            <v @tap.native="v5($event, { type: 'isNormal', value: false })" class="bz2" data-type="isNormal" :data-value="false">
                                <m :select="!isNormal"></m>
                                <text>满减券</text>
                            </v>
                        </v>
                        <v class="aga">
                            <v class="bz0">单个金额(元)</v>
                            <input
                                @blur="v6"
                                @input="v6"
                                class="mz bz4"
                                data-type="couponAmount"
                                placeholder="请输入金额"
                                placeholderStyle="color: #9c9c9c;"
                                type="digit"
                                :value="couponAmount"
                                v-if="isNormal"
                            />
                            <block v-else>
                                <v class="bz6">
                                    <text>满</text>
                                    <input
                                        @blur="v6"
                                        @input="v6"
                                        class="mz bz5"
                                        data-type="couponThreshold"
                                        placeholder="请输入"
                                        placeholderStyle="color: #9c9c9c;"
                                        type="digit"
                                        :value="couponThreshold"
                                    />
                                    <text>元</text>
                                </v>
                                <v class="bz6">
                                    <text>减</text>
                                    <input
                                        @blur="v6"
                                        @input="v6"
                                        class="mz bz5"
                                        data-type="couponAmount"
                                        placeholder="请输入"
                                        placeholderStyle="color: #9c9c9c;"
                                        type="digit"
                                        :value="couponAmount"
                                    />
                                    <text>元</text>
                                </v>
                            </block>
                        </v>
                        <v class="aga">
                            <v class="bz0">有效期(天)</v>
                            <input
                                @blur="v6"
                                @input="v6"
                                class="mz"
                                data-type="couponPeriod"
                                placeholder="请输入天数(领取后开始算)"
                                placeholderStyle="color: #9c9c9c;"
                                type="number"
                                :value="couponPeriod"
                            />
                        </v>
                        <v class="aga">
                            <v class="bz0">券总数(张)</v>
                            <input
                                @blur="v6"
                                @input="v6"
                                class="mz"
                                data-type="couponNum"
                                placeholder="请输入数量"
                                placeholderStyle="color: #9c9c9c;"
                                type="number"
                                :value="couponNum"
                            />
                        </v>
                    </v>
                    <v @tap.native="v7" class="bz8" v-if="!isPreviewLive">
                        <v class="bz9">
                            <v class="bz_">需满足时长</v>
                            <v>用户满足设置的观看时长后才可领取红包</v>
                        </v>
                        <v class="bz-">
                            <block v-if="viewDuration && viewDuration !== '0'">{{ viewDuration }}分钟</block>
                            <block v-else>无需满足</block>
                        </v>
                        <v class="by_"></v>
                    </v>
                    <v class="aga bzy" v-if="!isPreviewLive">
                        <v class="bz0 bz1">领取条件</v>
                        <v @tap.native="v5($event, { type: 'needSubscribe', value: 0 })" class="bz2 bz3" data-type="needSubscribe" :data-value="0">
                            <m :select="!needSubscribe"></m>
                            <text>无需订阅</text>
                        </v>
                        <v @tap.native="v5($event, { type: 'needSubscribe', value: 1 })" class="bz2" data-type="needSubscribe" :data-value="1">
                            <m :select="needSubscribe"></m>
                            <text>订阅后可领</text>
                        </v>
                    </v>
                    <v class="aga bzy">
                        <v class="bz0 bz1">适用范围</v>
                        <v @tap.native="v5($event, { type: 'isAllGroup', value: 1 })" class="bz2 bz3" data-type="isAllGroup" :data-value="1">
                            <m :select="isAllGroup"></m>
                            <text>全部团购可用</text>
                        </v>
                        <v @tap.native="v5($event, { type: 'isAllGroup', value: 0 })" class="bz2" data-type="isAllGroup" :data-value="0">
                            <m :select="!isAllGroup"></m>
                            <text>指定团购可用</text>
                        </v>
                    </v>
                    <v class="aga bzz" v-if="!isAllGroup">
                        <v class="bz0">适用团购</v>
                        <v @tap.native="v8" class="bz7">
                            <v class="ek">
                                <block v-if="activityNo">{{ activityTitle }}</block>
                                <text v-else>未选择</text>
                            </v>
                            <v class="by_"></v>
                        </v>
                    </v>
                    <v class="b0a">
                        <g externalClass="b0b" src="https://promotion.pddpic.com/promo/ktt/wx/4f94.png.slim.png"></g>
                        <v class="cz5">
                            <v class="gr">红包成本由团长承担，订单扣除，团员使用优惠券后，你收到的订单金额=原金额-红包金额</v>
                            <v class="gr" v-if="isPreviewLive">预约红包并非直播间专享优惠券，团员领取后即刻生效，可直接在指定范围内的团购中使用</v>
                            <v class="gr" v-else>红包发送后不会立即在直播间生效，会有1-2分钟的延迟，请耐心等待</v>
                        </v>
                    </v>
                </scroll-view>
                <v class="jr">
                    <v @tap.native="handleCreate" class="btn">发红包</v>
                    <t></t>
                </v>
            </v>
        </p>
        <d2
            showGrayBottomLine
            showSelectIcon
            @cancel="v7"
            @onValueChange="onChooseChange"
            :options="operateList"
            :show="showOperatePanel"
            :showCancel="false"
            title="需满足时长"
            :value="viewDuration"
        ></d2>
        <p @close="v_" :customIndex="customIndex" :show="showSelectPanel" title="选择团购">
            <v class="b0c" slot="body">
                <scroll-view scrollY class="b0d">
                    <eg @onSearch="handleSearchActivity" exClsSearchClass="bys" placeholder="搜索团购标题" placeholderStyle="color: #9C9C9C" :searchValue="searchValue"></eg>
                    <s @loadMore="v9" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="#F5F5F5" noMoreText="没有更多了" :rootMargin="200" v-if="listData.length || hasMore">
                        <v @tap.native="handleSelectActivity($event, { index })" class="fi" :data-index="index" v-for="(item, index) in listData" :key="index">
                            <v class="a8x">
                                <m :select="item.activityNo === selectActivityNo"></m>
                                <v class="t">{{ item.activityTitle }}</v>
                            </v>

                            <v class="ag1">
                                <text>¥</text>
                                {{ item.fmtPrice }}
                            </v>

                            <v class="e9">
                                <v class="uz" v-for="(imgItem, index1) in item.goodsPicList" :key="index1">
                                    <j>
                                        <g lazyLoad externalClass="e_" mode="aspectFill" resizeWidth="318" :src="imgItem.picUrl"></g>
                                    </j>

                                    <g externalClass="ea" :src="playIcon" v-if="imgItem.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && imgItem.picUrl"></g>
                                </v>
                            </v>

                            <v class="by2">
                                <text class="e2" v-if="item.isPreview">未发布</text>
                                <text class="e3" v-else-if="item.isOver">已结束</text>
                                <text class="e3" v-else-if="item.isDelete">已删除</text>
                                <text class="e4" v-else-if="item.notStarted">未开始</text>
                                <text v-else>正在跟团中</text>
                            </v>
                        </v>
                    </s>
                    <v class="tt" v-else-if="!isLoading">
                        <bw hintText="暂无团购"></bw>
                    </v>
                </scroll-view>
                <v class="a80">最多可选一个团购</v>
                <v class="jr">
                    <v @tap.native="wa" class="btn">确定</v>
                </v>
                <t></t>
            </v>
        </p>
        <i customWXContentSlot overDialog wxModal contentClass="lt" id="confirmCreatePacket">
            <v class="b0e">
                <v class="b0f" v-if="isPreviewLive">预约红包每场直播只可设置一次且后续无法更改，请确认各项配置</v>
                <v class="b0f" v-else>红包为{{ isNormal ? '无门槛' : '满减' }}券，成本由团长承担</v>
                <v class="b0g">
                    <v class="b0h" v-if="isPreviewLive">
                        <v class="b0i">红包类型</v>
                        {{ isNormal ? '无门槛' : '满减' }}券
                    </v>
                    <v class="b0h">
                        <v class="b0i">单个金额(元)</v>
                        <block v-if="isNormal">{{ couponAmount }}</block>
                        <block v-else>满{{ couponThreshold }}减{{ couponAmount }}</block>
                    </v>
                    <v class="b0h">
                        <v class="b0i">有效期(天)</v>
                        {{ couponPeriod }}
                    </v>
                    <v class="b0h">
                        <v class="b0i">券总数(张)</v>
                        {{ couponNum }}
                    </v>
                    <block v-if="!isPreviewLive">
                        <v class="b0h">
                            <v class="b0i">需满足时长</v>
                            {{ viewDuration && viewDuration !== '0' ? viewDuration + '分钟' : '无需满足' }}
                        </v>
                        <v class="b0h">
                            <v class="b0i">领取条件</v>
                            {{ needSubscribe ? '订阅后可领' : '无需订阅' }}
                        </v>
                    </block>
                    <v class="b0h">
                        <v class="b0i">适用范围</v>
                        <block v-if="isAllGroup">全部团购可用</block>
                        <v class="b0j" v-else>{{ activityTitle }}</v>
                    </v>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import m from '../../../e/b4/c/a';
import __wtu_imp_t from '../../../e/b4/a/a';
import __wtu_imp_i from '../../../e/cl/b';
import d2 from '../../../e/cs/a';
import j from '../../../e/b6/b';
import g from '../../../e/bz/d';
import bw from '../../../e/b4/f/c';
import eg from '../../../e/b4/k/b';
import s from '../../../e/b4/h/b';
import a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
class a extends i.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_group/activity_feeds/query_can_be_coupon_designated_feeds',
                    $c: true,
                    $s: true
                },
                e
            ),
            pageSize: 5,
            key: 'activityNo',
            name: 'GroupListModel'
        });
    }
    formatList(e) {
        return (e.activityFeeds || []).map((e) =>
            t(
                t({}, (0, i.fX)(e)),
                {},
                {
                    createTime: i.N.formatTime(e.createdAt, 'MM月dd日')
                }
            )
        );
    }
}
(0, i.p)({
    p: {
        kttShowId: [0, ''],
        isPreviewLive: [2, false],
        setPreviewRedPacketInfo: [
            3,
            {},
            function (e) {
                if (e && e.couponAmount) {
                    var { couponAmount: t, activityNo: a, couponNum: o, couponPeriod: s, couponThreshold: r, eventType: n, activityTitle: c } = e;
                    var u = 38 === n;
                    this.s({
                        couponAmount: i.N.price(t, 100),
                        activityNo: a,
                        couponNum: o,
                        couponPeriod: s,
                        isNormal: u,
                        couponThreshold: u ? '' : i.N.price(r, 100),
                        isAllGroup: !a,
                        activityTitle: c
                    });
                }
            }
        ]
    },
    groupListModel: null,
    d: {
        operateList: [
            {
                title: '无需满足',
                key: '0',
                justifyContent: 'space-between',
                paddingLeft: 32
            },
            {
                title: '3分钟',
                key: '3',
                justifyContent: 'space-between',
                paddingLeft: 32
            },
            {
                title: '5分钟',
                key: '5',
                justifyContent: 'space-between',
                paddingLeft: 32
            },
            {
                title: '10分钟',
                key: '10',
                justifyContent: 'space-between',
                paddingLeft: 32
            },
            {
                title: '20分钟',
                key: '20',
                justifyContent: 'space-between',
                paddingLeft: 32
            }
        ],
        showOperatePanel: false,
        isNormal: true,
        viewDuration: '0',
        needSubscribe: false,
        couponAmount: '',
        couponThreshold: '',
        couponPeriod: '',
        couponNum: '',
        isAllGroup: true,
        activityNo: '',
        activityTitle: '',
        showSelectPanel: false,
        selectActivityNo: '',
        selectActivityTitle: '',
        listData: [],
        isLoading: true,
        hasMore: false,
        searchValue: '',
        feedsImgDisplayType: i.a0,
        playIcon: (0, i.u)('wx/3138'),
        $gray: {
            liveRedPacketLimit: {
                packetMinAmount: 1,
                packetMaxAmount: 5000,
                maxCouponPeriod: 30,
                maxCouponNum: 1000
            }
        },
        customIndex: {
            'z-index': 10000
        }
    },
    lifetimes: {
        attached() {
            this.v9();
        }
    },
    m: {
        v5(t) {
            var { type: a, value: o } = (0, i.g)(t);
            this.s(e({}, a, !!o));
        },
        v6(t) {
            var { type: a, value: o } = (0, i.g)(t);
            this.s(e({}, a, o));
        },
        v7() {
            this.s({
                showOperatePanel: !this.showOperatePanel
            });
        },
        onChooseChange(e) {
            var { value: t } = (0, i.g)(e);
            this.s({
                viewDuration: t
            });
        },
        v8() {
            this.s({
                showSelectPanel: true,
                selectActivityNo: this.activityNo
            });
        },
        getGroupModel() {
            this.groupListModel || (this.groupListModel = new a());
            return this.groupListModel;
        },
        v9() {
            var e = this.getGroupModel();
            this.s({
                isLoading: true
            });
            return e
                .getNextPage()
                .then((e) => {
                    var { abort: t, list: i = [], pageNumber: a, originList: o = [] } = e;
                    t ||
                        this.s({
                            listData: (1 === a ? [] : this.listData).concat(i),
                            hasMore: !!o.length,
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
        handleSearchActivity: (0, i._)(function (e) {
            var that = this;
            var { value: a } = (0, i.g)(e);
            that.s({
                searchValue: a
            });
            that.$showLoading();
            that.getGroupModel().reset();
            that.getGroupModel().updateRequestParams({
                data: {
                    keyword: a
                }
            });
            return (0, i.f)(that.v9(), function () {
                that.$hideLoading();
            });
        }),
        handleSelectActivity(e) {
            var { index: t } = (0, i.g)(e);
            var { activityNo: a, activityTitle: o } = this.listData[t] || {};
            this.s({
                selectActivityNo: a,
                selectActivityTitle: o
            });
        },
        v_() {
            this.s({
                showSelectPanel: false
            });
        },
        wa() {
            var { selectActivityNo: e, selectActivityTitle: t } = this;
            this.s({
                activityNo: e,
                activityTitle: t,
                showSelectPanel: false
            });
        },
        closeSetPanel() {
            this.t('closeSetPanel');
        },
        handleCreate: (0, i._)(function () {
            var that = this;
            var {
                isNormal: a,
                viewDuration: o,
                needSubscribe: s,
                couponAmount: r,
                couponThreshold: n,
                couponPeriod: c,
                couponNum: u,
                isAllGroup: d,
                activityNo: l,
                kttShowId: p,
                $gray: v,
                isPreviewLive: h,
                activityTitle: m
            } = that;
            var { packetMinAmount: y, packetMaxAmount: g, maxCouponNum: N, maxCouponPeriod: w } = v.liveRedPacketLimit;
            var f = i.N.price(y, 100);
            var P = i.N.price(g, 100);
            var b = new i.bN();
            b.add('required', r, '请输入红包金额');
            b.add('shouldBePrice', r, '请输入正确的红包金额');
            b.add('minValue', r, y / 100, '红包面额不能低于' + f + '元');
            b.add('maxValue', r, g / 100, '红包面额不能高于' + P + '元');
            a ||
                (parseFloat(n) >= 0 && b.add('maxValue', parseFloat(r), parseFloat(n), '红包金额不能大于用券使用门槛'),
                b.add('required', n, '请输入红包使用门槛'),
                b.add('shouldBePrice', n, '请输入正确的红包使用门槛'),
                b.add('maxValue', parseFloat(r) || 0, parseFloat(n), '红包金额不能大于使用门槛'));
            b.add('required', c, '请输入红包有效期');
            b.add('onlyPositiveNumber', c, '请输入正确的红包有效期');
            b.add('maxValue', c, w, '红包有效期不能超过' + w + '天');
            b.add('required', u, '请输入红包个数');
            b.add('onlyPositiveNumber', u, '请输入正确的红包个数');
            b.add('maxValue', u, N, '红包不能超过' + N + '个');
            d || b.add('required', l, '请选择一个团购');
            var T = b.validate();
            if (!T) {
                return (0, i.f)(
                    that.$showModal({
                        title: '确认发送红包?',
                        cancelText: '再想想',
                        confirmText: '确认',
                        id: 'confirmCreatePacket'
                    }),
                    function (v) {
                        if (null == v ? void 0 : v.confirm) {
                            var y = {
                                kttShowId: p,
                                viewDuration: Math.round(60 * parseFloat(o)),
                                needSubscribe: s,
                                eventType: a ? 38 : 39,
                                couponAmount: Math.round(100 * parseFloat(r)),
                                couponPeriod: parseFloat(c),
                                couponNum: parseFloat(u)
                            };
                            a ||
                                Object.assign(y, {
                                    couponThreshold: Math.round(100 * parseFloat(n))
                                });
                            d ||
                                Object.assign(y, {
                                    activityNo: l
                                });
                            h
                                ? that.t('createNewSuccss', {
                                      redPacketInfo: t(
                                          t({}, y),
                                          {},
                                          {
                                              activityTitle: m
                                          }
                                      )
                                  })
                                : that
                                      .$baseRequest({
                                          url: '/api/ktt_group/live_show/red_packet/create',
                                          $c: true,
                                          $s: true,
                                          data: y
                                      })
                                      .then((t) => {
                                          var {
                                              result: { eventNo: i }
                                          } = t;
                                          that.$showToast({
                                              title: '创建成功'
                                          });
                                          that.t('createNewSuccss', {
                                              eventNo: i
                                          });
                                      })
                                      .catch(i.e);
                        }
                    }
                );
            }
            that.$showToast({
                title: T
            });
        })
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
.af- {
    background: #f5f5f5;
}
.af- .bzw {
    height: 60vh;
    width: 100%;
}
.af- .bzx {
    background: #fff;
}
.af- .bzx .aga {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.af- .bzx .aga:first-child {
    border-top: none;
}
.af- .aga {
    align-items: center;
    background: #fff;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
}
.af- .aga.bzy {
    margin-top: 16rpx;
}
.af- .aga.bzz {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.af- .aga .bz0 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    width: 210rpx;
}
.af- .aga .bz0.bz1 {
    font-weight: 700;
}
.af- .aga .bz2 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 96rpx;
    line-height: 1;
}
.af- .aga .bz2.bz3 {
    width: 260rpx;
}
.af- .aga .bz2 text {
    margin-left: 8rpx;
}
.af- .aga .mz {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 80rpx;
    line-height: 1;
    width: 400rpx;
}
.af- .aga .mz.bz4 {
    color: #ff6722;
}
.af- .aga .mz.bz5 {
    color: #ff6722;
    margin: 0 16rpx;
    width: 106rpx;
}
.af- .aga .bz6 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 66rpx;
    line-height: 1;
    padding: 0 16rpx;
    width: 230rpx;
}
.af- .aga .bz6:last-of-type {
    margin-left: 16rpx;
}
.af- .aga .bz7 {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: flex-end;
}
.af- .aga .ek {
    color: #58595b;
    font-size: 30rpx;
    line-height: 36rpx;
    max-width: 448rpx;
    overflow: hidden;
    text-align: end;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.af- .aga .ek text {
    color: #9c9c9c;
}
.af- .bz8 {
    align-items: center;
    background: #fff;
    display: flex;
    height: 136rpx;
    margin-top: 16rpx;
    padding: 0 32rpx;
}
.af- .bz8 .bz9 {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 24rpx;
    line-height: 1;
}
.af- .bz8 .bz9 .bz_ {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 16rpx;
}
.af- .bz8 .bz- {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
}
.af- .by_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e4e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    width: 30rpx;
}
.af- .b0a {
    align-items: flex-start;
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx 48rpx;
}
.af- .b0a .b0b {
    height: 28rpx;
    width: 28rpx;
}
.af- .b0a .gr {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 28rpx;
    width: 646rpx;
}
.af- .b0a .gr:last-child {
    margin-top: 16rpx;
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
.b0c {
    background: #f5f5f5;
}
.b0c .b0d {
    height: 46vh;
    width: 100%;
}
.b0c .b0d .bys {
    padding: 16rpx 32rpx !important;
}
.b0c .fi {
    background: #fff;
    border-radius: 16rpx;
    margin: 16rpx 24rpx;
    padding: 32rpx 24rpx;
    width: 702rpx;
}
.b0c .fi .a8x {
    align-items: center;
    display: flex;
}
.b0c .fi .a8x .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-left: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 604rpx;
}
.b0c .fi .ag1 {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.b0c .fi .ag1 text {
    font-size: 28rpx;
    font-weight: 700;
}
.b0c .fi .e9 {
    align-items: center;
    display: flex;
    margin-top: 24rpx;
}
.b0c .fi .e9 .e_,
.b0c .fi .e9 .uz {
    border-radius: 8rpx;
    height: 212rpx;
    width: 212rpx;
}
.b0c .fi .e9 .uz {
    position: relative;
}
.b0c .fi .e9 .uz:not(:first-child) {
    margin-left: 8rpx;
}
.b0c .fi .e9 .uz .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
.b0c .fi .e9 .by2 {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 22rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 24rpx;
}
.b0c .fi .e9 .by2 .e2,
.b0c .fi .e9 .by2 .e4 {
    color: #ff6722;
}
.b0c .fi .e9 .by2 .e3 {
    color: #9c9c9c;
}
.b0c .a80 {
    align-items: center;
    background: #fff9e4;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: center;
}
.b0e .b0f {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
}
.b0e .b0g {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin: 24rpx auto 0;
    padding: 24rpx;
    width: 500rpx;
}
.b0e .b0g .b0h {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    text-align: left;
}
.b0e .b0g .b0h:not(:first-child) {
    margin-top: 24rpx;
}
.b0e .b0g .b0h .b0i {
    color: #58595b;
    width: 188rpx;
}
.b0e .b0g .b0h .b0j {
    max-width: 260rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.tt {
    min-height: 39vh;
}
</style>
