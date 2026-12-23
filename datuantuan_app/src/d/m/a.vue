<template>
    <view>
        <e useNew :log="trackingData.feedCard || ''" observerClass="r5">
            <v class="r6">
                <v class="r7">
                    <v :class="'r8 ' + (isActive ? 'lz' : '')" v-if="isFeedsEditing"></v>
                    <!-- parse <template is="title-label" :data="{item:item,line:2,fontSize:32,lineHeight:44,showTimeSpan:true}"></template> -->
                    <block name="title-label" v-if="false">
                        <v
                            class="on"
                            :style="
                                'font-size: ' +
                                (32 || 32) +
                                'rpx;font-weight: ' +
                                (fontWeight || bold) +
                                ';line-height: ' +
                                (44 || 36) +
                                'rpx; max-height: ' +
                                (2 || 1) * (44 || 36) +
                                'rpx; overflow: hidden;'
                            "
                        >
                            <v class="op" :style="'height: ' + 32 + 'rpx;top: ' + ((44 || 36) + 1 - (32 || 32)) / 2 + 'rpx'" v-if="item.showLabelVo.beforeTitleLabelList.length">
                                <v class="oq">
                                    <!-- parse <template is="label-base" :data="{label:label}" v-for="(label,index) in (item.showLabelVo.beforeTitleLabelList)" :key="index"></template> -->
                                    <block name="label-base" v-if="false" v-for="(label, index) in item.showLabelVo.beforeTitleLabelList" :key="index">
                                        <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                                        <block v-else-if="label.labelType === 2">
                                            <a
                                                legalcatchtap
                                                @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                                :data-event-data="label.eventData"
                                                :data-event-name="label.eventName"
                                                :data-log="label.log"
                                                :externalStyle="label.style"
                                                :src="label.imgUrl"
                                                :vClass="'ns ' + (__imgClass ? __imgClass : '')"
                                                v-if="label.eventName"
                                            ></a>
                                            <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + (__imgClass ? __imgClass : '')" v-else></a>
                                        </block>
                                        <v
                                            :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                            :style="(style || '') + label.style"
                                            v-else-if="label.labelType === 1"
                                        >
                                            {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                                        </v>
                                    </block>
                                </v>
                            </v>
                            {{ item.title }}
                            <v
                                class="or"
                                :style="
                                    'line-height: ' +
                                    (44 || 36) +
                                    'rpx;' +
                                    (backgroundColor ? 'background: linear-gradient(90deg, ' + backgroundColor + ' 0%, ' + backgroundColor + ' 23%)' : '')
                                "
                                v-if="true"
                            >
                                {{ item.timeSpan }}发布
                                <block v-if="canDelete">
                                    <v class="fl"></v>
                                    <a @tap.native.stop.prevent="_overWriteHandleDelete" src="wx/a24e" vClass="os"></a>
                                </block>
                            </v>
                            <v class="oo" :style="'background: ' + '#fff' + '; height: ' + (44 - 32) / 3 + 'rpx'" v-if="'#fff'"></v>
                        </v>
                    </block>
                </v>
            </v>
            <v class="q1" v-if="item.starTagServicePromiseVolist.length">
                <v class="q2">
                    <v class="q3"></v>
                    <v class="d4">服务承诺</v>
                </v>
                <v class="q4">
                    <text v-for="(guarant, index) in item.starTagServicePromiseVolist" :key="index">· {{ guarant.guaranteeName }}</text>
                </v>
            </v>
            <v class="r9">
                <!-- parse <template is="prom-tags" :data="{item:item}"></template> -->
                <block name="prom-tags" v-if="false">
                    <v class="ow" v-if="item.showLabelVo.overPriceLabelList.length">
                        <v class="ox">
                            <!-- parse <template is="label-base" :data="{label:label,__preClass:'__feeds-card-prom-tags-item'}" v-for="(label,index) in (item.showLabelVo.overPriceLabelList)" :key="index"></template> -->
                            <block name="label-base" v-for="(label, index) in item.showLabelVo.overPriceLabelList" :key="index">
                                <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                                <block v-else-if="label.labelType === 2">
                                    <a
                                        legalcatchtap
                                        @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                        :data-event-data="label.eventData"
                                        :data-event-name="label.eventName"
                                        :data-log="label.log"
                                        :externalStyle="label.style"
                                        :src="label.imgUrl"
                                        :vClass="'ns ' + (__imgClass ? __imgClass : '')"
                                        v-if="label.eventName"
                                    ></a>
                                    <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + (__imgClass ? __imgClass : '')" v-else></a>
                                </block>
                                <v
                                    :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                    :style="(style || '') + label.style"
                                    v-else-if="label.labelType === 1"
                                >
                                    {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                                </v>
                            </block>
                        </v>
                    </v>
                </block>
            </v>
            <v class="h9" v-if="!item.isShow || !item.isShare || item.goodsInfo.fmtPrice !== '0'">
                <v class="r_">
                    <v :class="'r- ' + (item.isOver || item.isDelete ? 'sa' : '')" v-if="item.goodsInfo.fmtPrice !== '0'">
                        <text>¥</text>
                        {{ item.goodsInfo.fmtPrice }}
                    </v>
                    <!-- parse <template is="price-tags" :data="{item:item}"></template> -->
                    <block name="price-tags" v-if="false">
                        <v class="ot">
                            <v class="ou" v-for="(label, index) in item.showLabelVo.afterPriceLabelList" :key="index">
                                <v class="ov" v-if="index !== 0 && label.subLabelType !== 'custom'"></v>

                                <!-- parse <template is="label-base" :data="{label:label,__preClass:'__feeds-card-price-tags-item'}"></template> -->
                                <block name="label-base" v-if="false">
                                    <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                                    <block v-else-if="label.labelType === 2">
                                        <a
                                            legalcatchtap
                                            @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                            :data-event-data="label.eventData"
                                            :data-event-name="label.eventName"
                                            :data-log="label.log"
                                            :externalStyle="label.style"
                                            :src="label.imgUrl"
                                            :vClass="'ns ' + (__imgClass ? __imgClass : '')"
                                            v-if="label.eventName"
                                        ></a>
                                        <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + (__imgClass ? __imgClass : '')" v-else></a>
                                    </block>
                                    <v
                                        :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                        :style="(style || '') + label.style"
                                        v-else-if="label.labelType === 1"
                                    >
                                        {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                                    </v>
                                </block>
                            </v>
                        </v>
                    </block>
                </v>
            </v>
            <e useNew @onImpr="nc" observerClass="sc" v-if="item.supplyUserNo && viewSupplyInfo && item.helpSellActRelationType !== HELP_SELL_RELATION_TYPE.NEW_GUIDE_GROUP">
                <v @tap.native.stop.prevent="na" class="sd">
                    <v class="se">供货团长：</v>
                    <bv disable :avatarUrl="item.supplyAvatar" externalClass="sf" :userNo="item.supplyUserNo"></bv>
                    <v class="sg">
                        {{ item.supplyNickname }}
                        <text v-if="item.remark">({{ item.remark }})</text>
                    </v>
                    <v class="sh"></v>
                </v>
            </e>
            <v class="si" v-if="item.goodsInfo.displayImageList && item.goodsInfo.displayImageList.length > 0">
                <v class="sj">
                    <v class="e9" v-for="(imgItem, index) in item.goodsInfo.displayImageList" :key="index">
                        <v class="sk">
                            <j>
                                <a lazyLoad mode="aspectFill" resizeWidth="318" :src="imgItem.picUrl" vClass="e_"></a>
                            </j>
                        </v>

                        <a :src="playIcon" vClass="ea" v-if="imgItem.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && imgItem.picUrl"></a>
                    </v>
                </v>
            </v>
            <v class="sl">
                <v class="ei">
                    <text class="e2" v-if="item.isPreview">未发布</text>
                    <text class="e3" v-else-if="item.isOver">已结束</text>
                    <text class="e3" v-else-if="item.isDelete">已删除</text>
                    <text class="e4" v-else-if="item.notStarted">未开始</text>
                    <block v-else-if="item.subActivityType == SUB_ACTIVITY_TYPE.lottery">
                        <text v-if="item.drawStatus === 0">一群人正在赶来抽奖</text>
                        <text v-else-if="item.drawStatus === 1">已开奖</text>
                    </block>
                    <text v-else>正在{{ '帮卖' }}中</text>
                </v>
                <v @tap.native.stop.prevent="m8" class="sm" v-if="item.isDelete && showRestore">恢复团购</v>
                <v class="right" v-else-if="!isFeedsEditing && showEditControl">
                    <e useNew :log="trackingData.moreBtn" :needObserve="!!trackingData.moreBtn" observerClass="rj">
                        <v @tap.native.stop.prevent="moreOperate" class="f1" v-if="showMoreOperate"></v>
                    </e>
                    <e
                        useNew
                        @tap.native.stop.prevent="nb"
                        class="st"
                        :log="trackingData.commentBtn"
                        :needObserve="!!trackingData.commentBtn"
                        observerClass="btn so"
                        v-if="item.parentSupplyActivityNo"
                    >
                        <v class="sp" v-if="!item.commented"></v>
                        {{ item.commented ? '查看评价' : '去评价' }}
                    </e>
                    <v @tap.native.stop.prevent="onShare" class="ss" v-if="showShare">
                        <e useNew class="st" :extParams="extParams" :log="trackingData.shareBtn" :needObserve="!!trackingData.shareBtn" observerClass="btn b-">
                            <v class="sq" v-if="item.showGuideShareTips"></v>
                            <v class="e1"></v>
                            分享
                        </e>
                    </v>
                </v>
            </v>
            <!-- parse <template is="feedsCardDataRecord" :data="{viewGroupbalance:viewGroupbalance,SUB_ACTIVITY_TYPE:SUB_ACTIVITY_TYPE,activityTypeText:activityTypeText,item:item}"></template> -->
            <block name="feedsCardDataRecord">
                <v class="rx">
                    <v class="ry" v-if="item.subActivityType !== SUB_ACTIVITY_TYPE.ACG_GOODS">
                        <v class="g5">
                            <text>实际收入</text>
                            <block v-if="viewGroupbalance">
                                <text class="r0">￥</text>
                                <text class="azy">{{ item.actualIncome || '' }}</text>
                            </block>
                            <text class="r1" v-else>*</text>
                        </v>
                        <v class="rz">
                            <text>退款金额</text>
                            <block v-if="viewGroupbalance">
                                <text class="r0">￥</text>
                                <text class="azy">{{ item.totalRefundAmount || '' }}</text>
                            </block>
                            <text class="r1" v-else>*</text>
                        </v>
                        <v class="c2f" v-if="item.alreadyHelpSellCount > 0 || item.alreadyHelpSellCount === 0">
                            <text>帮卖人数</text>
                            <text>{{ item.alreadyHelpSellCount }}</text>
                        </v>
                    </v>
                    <v class="r2">
                        <v class="r3">
                            <v>
                                <text>{{ item.subActivityType == SUB_ACTIVITY_TYPE.LOTTERY ? '跟团' : activityTypeText }}人数</text>
                                {{ item.participateCount || 0 }}
                            </v>
                            <v>
                                <text>取消{{ item.subActivityType == SUB_ACTIVITY_TYPE.LOTTERY ? '跟团' : activityTypeText }}</text>
                                {{ item.cancelCount || 0 }}
                            </v>
                            <v>
                                <text>查看人数</text>
                                {{ item.pageViewCount || 0 }}
                            </v>
                        </v>
                        <v class="r4" v-if="item.totalGoodsReplenishRemind">提醒补货 {{ item.totalGoodsReplenishRemind }}人次</v>
                    </v>
                </v>
            </block>
        </e>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import bv from '../../e/n/a';
import e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    p: {
        item: [
            3,
            {},
            function (i) {
                if (i) {
                    var { subActivityType: e } = i;
                    var a = '跟团';
                    if (e === t.S.SIGN_UP) {
                        a = '报名';
                    } else {
                        if (e === t.S.LOTTERY) {
                            a = '抽奖';
                        } else {
                            if (e === t.S.TEST) {
                                a = '测评';
                            }
                        }
                    }
                    this.s({
                        activityTypeText: a
                    });
                }
            }
        ],
        index: [1, 0],
        activityNo: [
            0,
            '',
            function (t) {
                if (t) {
                    this.s({
                        extParams: {
                            activity_no: t
                        }
                    });
                }
            }
        ],
        isActive: [2, false],
        showShare: [2, true],
        isFeedsEditing: [2, false],
        showEditControl: [2, true],
        viewGroupbalance: [2, true],
        viewSupplyInfo: [2, false],
        showRestore: [1, 0],
        trackingData: [3, {}],
        showMoreOperate: [2, true]
    },
    d: {
        playIcon: (0, t.u)('wx/3138'),
        ActivityStatus: t.M,
        ActivitySuggestStatus: {
            SUGGEST_SHARE: 1,
            ALREADY_SHARE: 2,
            SUGGEST_REOPEN: 3,
            ALREADY_REOPEN: 4,
            SUGGEST_EDIT_QUANTITY: 5,
            ALREADY_EDIT_QUANTITY: 6,
            ACT_CLOSE_SOON: 7,
            SUGGEST_OPTIMIZE: 8
        },
        SUB_ACTIVITY_TYPE: t.S,
        feedsImgDisplayType: t.a0,
        showAllCoupon: false,
        shareBtnEle: 2544658,
        createPosterEle: 2544657,
        activityTypeText: '跟团',
        HELP_SELL_RELATION_TYPE: t.cu
    },
    attached() {
        this.na = (0, t.t)(this.na);
    },
    m: {
        m7() {
            this.s({
                showAllCoupon: !this.showAllCoupon
            });
        },
        m8() {
            var { index: t } = this;
            this.t('handleRestoreGroup', {
                index: t
            });
        },
        onShare(t) {
            var {
                trackingData: { shareBtn: i }
            } = this;
            if (i) {
                this.$click({
                    page_el_sn: i
                });
            }
            this.t('handleShare', {
                activityNo: this.activityNo
            });
        },
        moreOperate() {
            var {
                trackingData: { moreBtn: t }
            } = this;
            if (t) {
                this.$click({
                    page_el_sn: t
                });
            }
            this.t('moreOperate');
        },
        m9() {
            var { index: t } = this;
            this.t('onMoveFeedsItem', {
                isMoveUp: true,
                index: t
            });
        },
        m_() {
            var { index: t } = this;
            this.t('onMoveFeedsItem', {
                isMoveUp: false,
                index: t
            });
        },
        na() {
            var { item: i } = this;
            var { supplyUserNo: e } = i || {};
            this.nd();
            if (e) {
                (0, t.O)({
                    url: t.L.captain,
                    params: {
                        user_no: e
                    }
                });
            }
        },
        nb() {
            var { item: i, activityNo: e, index: a } = this;
            var { supplyUserNo: s, parentSupplyActivityNo: n, commented: o } = i || {};
            var {
                trackingData: { commentBtn: p }
            } = this;
            if (p) {
                this.$click({
                    page_el_sn: p,
                    extParams: {
                        commented: o
                    }
                });
            }
            o
                ? (0, t.O)({
                      url: t.L.supplyCommentFeeds,
                      params: {
                          user_no: s,
                          collection_activity_no: e,
                          supply_activity_id: n
                      }
                  })
                : this.t('quickComment', {
                      supplyUserNo: s,
                      activityNo: e,
                      parentSupplyActivityNo: n,
                      index: a
                  });
        },
        nc() {
            this.$impr({
                page_el_sn: 4997911
            });
            var { item: t } = this;
            var { parentSupplyActivityNo: i, commented: e } = t || {};
            if (i) {
                this.$impr({
                    page_el_sn: e ? 5385843 : 5385842
                });
            }
        },
        nd() {
            this.$click({
                page_el_sn: 4997911
            });
        }
    }
});
</script>
<style>
@import '@/d/i/a.css';
</style>
