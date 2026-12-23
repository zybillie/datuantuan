<template>
    <view>
        <v @tap.native="sN" class="bee" v-if="recLists.length">
            <v class="left">
                <v class="bvj">
                    <e useNew @onImpr="pD">团长其他好货</e>
                </v>
                <v class="abi">
                    <v>超多人正在抢购</v>
                    <v class="h99"></v>
                </v>
            </v>
            <v class="right">
                <v
                    @tap.native.stop.prevent="ad8($event, { activityNo: item.activityNo })"
                    class="uz"
                    :data-activity-no="item.activityNo"
                    v-for="(item, index) in recLists"
                    :key="index"
                >
                    <e useNew @onImpr="handleActivityImpr($event, { activityNo: item.activityNo })" :data-activity-no="item.activityNo">
                        <g lazyLoad externalClass="s7" mode="aspectFill" :quality="50" resizeWidth="180" :src="item.coverImg"></g>
                    </e>

                    <!-- parse <template is="label-base" :data="label:item.showLabelVo.bottomBannerLabelList[0],__preClass:'__tips'" v-if="item.showLabelVo.bottomBannerLabelList&&item.showLabelVo.bottomBannerLabelList[0]"></template> -->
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
        </v>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import e from '../../../../e/b1/b';
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../c');
require('../../../../n/bh/a');
(0, a.p)({
    p: {
        recLists: [4, []],
        captainData: [3, {}],
        isB: [2, false]
    },
    d: {
        total: 0,
        recLists: []
    },
    m: {
        ad8(t) {
            var { activityNo: i } = (0, a.g)(t);
            var { isB: s } = this;
            this.$click({
                page_el_sn: s ? 8302168 : 8302165,
                extParams: {
                    collection_activity_no: i
                }
            });
            (0, a.O)({
                url: s ? a.L.chainDetail : a.L.activity,
                params: {
                    collection_activity_no: i
                }
            });
        },
        sN() {
            var { captainData: t } = this;
            (0, a.O)({
                url: a.L.captain,
                params: {
                    user_no: t.userNo
                }
            });
        },
        pD() {
            var { isB: a } = this;
            this.$impr({
                page_el_sn: a ? 8302166 : 8302164
            });
        },
        handleActivityImpr(t) {
            var { activityNo: i } = (0, a.g)(t);
            var { isB: s } = this;
            this.$impr({
                page_el_sn: s ? 8302168 : 8302165,
                extParams: {
                    collection_activity_no: i
                }
            });
        }
    }
});
</script>
<style>
.bee {
    align-items: center;
    background: #fff;
    border-radius: 12rpx;
    box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(0, 0, 0, 0.09);
    display: flex;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 24rpx;
}
.bvj {
    color: #151516;
    font-size: 30rpx;
}
.abi,
.bvj {
    line-height: 1;
}
.abi {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.h99 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/adcd.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.right {
    align-items: center;
    display: flex;
}
.uz {
    border-radius: 8rpx;
    height: 120rpx;
    margin-right: 16rpx;
    overflow: hidden;
    position: relative;
    width: 120rpx;
}
.uz:last-child {
    margin-right: 0;
}
.s7 {
    border-radius: 8rpx;
    height: 100%;
    width: 100%;
}
.__tips {
    align-items: center;
    background-color: rgba(32, 32, 32, 0.55);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 18rpx;
    height: 32rpx;
    justify-content: center;
    left: 0;
    line-height: 20rpx;
    position: absolute;
    right: 0;
}
@import '@/d/i/a.css';
</style>
