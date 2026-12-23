<template>
    <view>
        <v @tap.native.stop.prevent="ng" class="item">
            <v class="b50">
                <v class="left">
                    <v class="abm">专题</v>
                    <v class="t">{{ '个人主页' }}</v>
                </v>
                <v class="right">
                    <v class="h1">{{ subTitle }}</v>
                </v>
            </v>
            <v class="dd">
                <v class="tr" v-for="(item, index) in fmtActivityFeedList" :key="index">
                    <v class="hlb">
                        <g externalClass="s7" :externalStyle="fmtActivityFeedList.length > 3 ? 'width: 200rpx;' : ''" mode="aspectFill" resizeWidth="318" :src="item.goodsPic"></g>
                        <!-- parse <template is="label-base" :data="label:item.showLabelVo.bottomBannerLabelList[0],__preClass:'__desc'" v-if="item.showLabelVo.bottomBannerLabelList&&item.showLabelVo.bottomBannerLabelList[0]"></template> -->
                        <block name="label-base" v-if="false" v-if="item.showLabelVo.bottomBannerLabelList && item.showLabelVo.bottomBannerLabelList[0]">
                            <br
                                :data="item.showLabelVo.bottomBannerLabelList[0].templateDom"
                                :externalClass="'__feeds-card-prom-tags-item'"
                                v-if="item.showLabelVo.bottomBannerLabelList[0].labelType === 3"
                            />
                            <block v-else-if="item.showLabelVo.bottomBannerLabelList[0].labelType === 2">
                                <a
                                    legalcatchtap
                                    @tap.native.stop.prevent="
                                        cG($event, {
                                            eventData: item.showLabelVo.bottomBannerLabelList[0].eventData,
                                            eventName: item.showLabelVo.bottomBannerLabelList[0].eventName,
                                            log: item.showLabelVo.bottomBannerLabelList[0].log
                                        })
                                    "
                                    :data-event-data="item.showLabelVo.bottomBannerLabelList[0].eventData"
                                    :data-event-name="item.showLabelVo.bottomBannerLabelList[0].eventName"
                                    :data-log="item.showLabelVo.bottomBannerLabelList[0].log"
                                    :externalStyle="item.showLabelVo.bottomBannerLabelList[0].style"
                                    :src="item.showLabelVo.bottomBannerLabelList[0].imgUrl"
                                    :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                                    v-if="item.showLabelVo.bottomBannerLabelList[0].eventName"
                                ></a>
                                <a
                                    :externalStyle="item.showLabelVo.bottomBannerLabelList[0].style"
                                    :src="item.showLabelVo.bottomBannerLabelList[0].imgUrl"
                                    :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                                    v-else
                                ></a>
                            </block>
                            <v
                                :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                :style="(style || '') + item.showLabelVo.bottomBannerLabelList[0].style"
                                v-else-if="item.showLabelVo.bottomBannerLabelList[0].labelType === 1"
                            >
                                {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                            </v>
                        </block>
                    </v>

                    <!-- parse <template is="label-base" :data="label:item.showLabelVo.underBannerLabelList[0],__preClass:'__price-wrap'" v-if="item.showLabelVo.underBannerLabelList&&item.showLabelVo.underBannerLabelList[0]"></template> -->
                    <block name="label-base" v-if="false" v-if="item.showLabelVo.underBannerLabelList && item.showLabelVo.underBannerLabelList[0]">
                        <br
                            :data="item.showLabelVo.bottomBannerLabelList[0].templateDom"
                            :externalClass="'__feeds-card-prom-tags-item'"
                            v-if="item.showLabelVo.bottomBannerLabelList[0].labelType === 3"
                        />
                        <block v-else-if="item.showLabelVo.bottomBannerLabelList[0].labelType === 2">
                            <a
                                legalcatchtap
                                @tap.native.stop.prevent="
                                    cG($event, {
                                        eventData: item.showLabelVo.bottomBannerLabelList[0].eventData,
                                        eventName: item.showLabelVo.bottomBannerLabelList[0].eventName,
                                        log: item.showLabelVo.bottomBannerLabelList[0].log
                                    })
                                "
                                :data-event-data="item.showLabelVo.bottomBannerLabelList[0].eventData"
                                :data-event-name="item.showLabelVo.bottomBannerLabelList[0].eventName"
                                :data-log="item.showLabelVo.bottomBannerLabelList[0].log"
                                :externalStyle="item.showLabelVo.bottomBannerLabelList[0].style"
                                :src="item.showLabelVo.bottomBannerLabelList[0].imgUrl"
                                :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                                v-if="item.showLabelVo.bottomBannerLabelList[0].eventName"
                            ></a>
                            <a
                                :externalStyle="item.showLabelVo.bottomBannerLabelList[0].style"
                                :src="item.showLabelVo.bottomBannerLabelList[0].imgUrl"
                                :vClass="'ns ' + ('__top-tag __base-tag-icon' ? '__top-tag __base-tag-icon' : '')"
                                v-else
                            ></a>
                        </block>
                        <v
                            :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                            :style="(style || '') + item.showLabelVo.bottomBannerLabelList[0].style"
                            v-else-if="item.showLabelVo.bottomBannerLabelList[0].labelType === 1"
                        >
                            {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                        </v>
                    </block>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var i = require('../../../../c');
require('../../../../n/bh/a');
(0, i.p)({
    p: {
        topTopicFeedsData: [
            3,
            {},
            function (t) {
                (0, i.aE)(t) || this.initData(t);
            }
        ],
        isHelpSell: [2, false],
        isB: [2, false]
    },
    d: {
        title: '',
        subTitle: '',
        fmtActivityFeedList: [],
        allHelpSellAct: false
    },
    lifetimes: {
        attached() {}
    },
    m: {
        initData(t) {
            if (void 0 === t) {
                t = {};
            }
            var { subTitle: e, title: c, activityFeedList: a } = t;
            var l =
                null == a
                    ? void 0
                    : a.map((t) => {
                          var { goodsMinCommissionPrice: e, goodsMaxCommissionPrice: c, goodsMinPrice: a, goodsMaxPrice: l, goodsPicList: s, helpSellTag: o, showLabelVo: r } = t;
                          return {
                              commissionPrice: c ? (0, i.gY)(e, c, 100, '-') : '0',
                              fmtPrice: (0, i.gY)(a, l, 100, '-'),
                              goodsPic: (0, i.k)(s || [], '0.picUrl') || (0, i.ed)(),
                              helpSellTag: o,
                              showLabelVo: r
                          };
                      });
            var s =
                null == a ? void 0 : a.every((t) => t.activityType === i.cm.DISTRIBUTION || t.activityType === i.cm.DISTRIBUTION_HELPER || t.activityType === i.cm.SHRAE_HELP_SELL);
            this.s({
                title: c,
                subTitle: e,
                fmtActivityFeedList: l,
                allHelpSellAct: s
            });
        },
        ng() {
            var {
                topTopicFeedsData: { activityTopicNo: t }
            } = this;
            (0, i.O)({
                url: i.L.topicActivity,
                params: {
                    activityTopicNo: t,
                    _x_rec_chain_src: '100002',
                    _x_sub_chain_src: 'help_sell_top'
                }
            });
        }
    }
});
</script>
<style>
.item {
    background-color: #fff;
    border-radius: 0 0 8px 8px;
    line-height: 1;
    padding: 32rpx 0 24rpx 24rpx;
    width: 702rpx;
}
.item .b50 {
    justify-content: space-between;
    margin-bottom: 24rpx;
}
.item .b50,
.item .b50 .left,
.item .b50 .left .abm {
    align-items: center;
    display: flex;
}
.item .b50 .left .abm {
    background-color: #ff6722;
    border-radius: 2px;
    color: #fff;
    font-size: 22rpx;
    height: 34rpx;
    justify-content: center;
    margin-right: 8rpx;
    width: 60rpx;
}
.item .b50 .left .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 316rpx;
}
.item .b50 .right {
    align-items: center;
    display: flex;
    padding-right: 20rpx;
}
.item .b50 .right .h1 {
    color: #58595b;
    font-size: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 192rpx;
}
.item .b50 .right::after {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/84d4.png') no-repeat;
    background-size: 100%auto;
    content: '';
    display: inline-block;
    height: 26rpx;
    margin-left: 12rpx;
    width: 14rpx;
}
.item .dd {
    display: flex;
    overflow-x: scroll;
}
.item .dd .tr {
    align-items: center;
    border-radius: 2px;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    margin-right: 8rpx;
    overflow: hidden;
    padding-bottom: 8rpx;
}
.item .dd .tr .hlb {
    position: relative;
}
.item .dd .tr .s7 {
    border-radius: 8rpx;
    height: 200rpx;
    width: 212rpx;
}
.item .dd .tr .__desc {
    background: rgba(0, 0, 0, 0.4);
    border-radius: 18rpx;
    bottom: 4rpx;
    color: #fff;
    font-size: 20rpx;
    left: 50%;
    line-height: 1;
    overflow: hidden;
    padding: 6rpx 12rpx;
    position: absolute;
    text-align: center;
    text-overflow: ellipsis;
    transform: translateX(-50%);
    white-space: nowrap;
}
.item .dd .tr .__price-wrap {
    align-items: baseline;
    color: #ff6722;
    display: flex;
    font-family: ktt-number;
    font-size: 24rpx;
    margin-top: 16rpx;
}
@import '@/d/i/a.css';
</style>
