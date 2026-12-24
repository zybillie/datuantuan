<template>
    <view>
        <block v-if="showResource && (starLeaderActivityInfo.starActivityList.length || rankInfo.title)">
            <v class="hr8" v-if="hsellResourceTabIdList.length">
                <e useNew log="5213804" v-if="hsellResourceTabIdList[0] === 1">
                    <v @tap.native="handleToDetail" class="hse">
                        <a
                            :externalStyle="starLeaderActivityInfo.entryIcon.style"
                            :src="starLeaderActivityInfo.entryIcon.img"
                            vClass="evb"
                            v-if="starLeaderActivityInfo.entryIcon && starLeaderActivityInfo.entryIcon.img"
                        ></a>
                        <v class="hsb hsc" v-else>
                            今日上新
                            <text v-if="starLeaderActivityInfo.starTotalNewNum">{{ starLeaderActivityInfo.starTotalNewNum }}</text>
                            <v class="hsf"></v>
                        </v>
                        <scroll-view enableFlex scrollX style="height: 148rpx; white-space: nowrap; position: absolute; top: 120rpx; left: 0">
                            <v class="e75">
                                <v class="hr_" v-for="(item, index) in starLeaderActivityInfo.starActivityList" :key="index">
                                    <j externalClass="hr-">
                                        <a :resizeWidth="148" :src="item.goodsPicUrl || DEFAULT_GOODS_IMG" vClass="hr-" :webp="false"></a>
                                    </j>

                                    <!-- parse <template is="label-base" :data="label:item.showLabelVo.bottomBannerLabelList[0],__preClass:'__bouns'" v-if="item.showLabelVo.bottomBannerLabelList&&item.showLabelVo.bottomBannerLabelList[0]"></template> -->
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
                            </v>
                        </scroll-view>
                    </v>
                </e>
            </v>
        </block>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../../e/b1/b';
import j from '../../../../e/b6/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var r = (0, e.u)('wx/ecb7.jpeg');
(0, e.p)({
    b: [
        e.hN,
        e.cd,
        e.cj,
        (0, e.bI)({
            mapState: {
                starLeaderActivityInfo: e.hO
            }
        })
    ],
    d: {
        hsellResourceTabIdList: [],
        showResource: false,
        freqShowStore: {
            92: false
        },
        DEFAULT_GOODS_IMG: r,
        bubbleList: ['押金保障', '72小时发货', '品牌授权', '售后无忧']
    },
    lifetimes: {
        attached() {
            this.queryResourceConfig();
            this.In();
        }
    },
    m: {
        queryResourceConfig: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_rec/rec_feeds/get_hsell_resource_tab_conf',
                        $c: true,
                        $s: true,
                        $e: true
                    })
                    .catch(e.e),
                function (e) {
                    var { result: t } = e || {};
                    var { hsellResourceTabIdList: s = [] } = t || {};
                    that.s({
                        hsellResourceTabIdList: s,
                        showResource: true
                    });
                }
            );
        }),
        In() {
            this.cC(true);
        },
        Io: (0, e._)(function () {
            var that = this;
            that.$click({
                page_el_sn: 5213804
            });
            return (0, e.f)(that.checkFrequencyShow(92), function () {
                if (that.freqShowStore[92]) {
                    (0, e.O)({
                        url: e.L.todayStarEdu
                    });
                } else {
                    (0, e.O)({
                        url: e.L.todayStarCaptains
                    });
                }
            });
        }),
        getExNextPageParams(r) {
            var { recChainSrc: t, subChainSrc: s } = (0, e.g)(r) || {};
            return (0, e.r)(
                {
                    _x_rec_chain_src: t,
                    _x_sub_chain_src: s
                },
                {
                    clearEmptyString: true
                }
            );
        },
        handleToDetail() {
            var { hsellResourceTabIdList: e } = this;
            if (1 === e[0]) {
                this.Io();
            }
        }
    }
});
</script>
<style>
.hr8 {
    justify-content: space-between;
}
.e75,
.hr8 {
    align-items: center;
    display: flex;
}
.hr8 {
    background: #fff;
    margin: 24rpx;
}
.hr8 .hr_ {
    background-color: #fff;
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 148rpx;
    margin-right: 8rpx;
    overflow: hidden;
    position: relative;
    width: 148rpx;
}
.hr8 .hr_ .__bouns {
    align-items: center;
    background: rgba(0, 0, 0, 0.4);
    border-radius: 16rpx;
    bottom: 4rpx;
    color: #fff;
    display: flex;
    font-size: 20rpx;
    height: 32rpx;
    justify-content: center;
    left: 50%;
    max-width: 148rpx;
    padding: 0 12rpx;
    position: absolute;
    transform: translateX(-50%);
}
.hr8 .hr- {
    border-radius: 8rpx;
    height: 148rpx;
    width: 148rpx;
}
.hr8 .hsb {
    align-items: center;
    color: #a94f00;
    display: flex;
    font-size: 26rpx;
    justify-content: flex-end;
    line-height: 1;
}
.hr8 .hsb.hsc {
    color: #ff7000;
    margin-bottom: 64rpx;
    padding-right: 16rpx;
}
.hr8 .hsb text {
    font-weight: 700;
}
.hr8 .hse {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c24f.png.slim.png');
    height: 294rpx;
    padding: 26rpx 0 0;
    position: relative;
    width: 702rpx;
}
.hr8 .hse,
.hr8 .hse .hsf {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.hr8 .hse .hsf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/62d5.png.slim.png');
    height: 32rpx;
    margin-left: 4rpx;
    width: 16rpx;
}
.hr8 .hse .e75 {
    padding: 0 16rpx;
}
.hr8 .hse .evb {
    position: absolute;
    right: 22rpx;
    top: 22rpx;
}
@import '@/d/i/a.css';
</style>
