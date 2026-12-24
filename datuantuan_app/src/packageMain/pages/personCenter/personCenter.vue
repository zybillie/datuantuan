<template>
    <view>
        <r style="display: contents">
            <el
                enableScrollTop
                hideHome
                needResetOnShow
                setHeaderPointerEventNone
                :isFixedTop="false"
                :showHeader="false"
                :title="searchStickied ? '' : '个人中心'"
                :usePlace="false"
            >
                <pp smallSize @changeType="ML" @onSearch="handleSearch" externalClass="e6k" :searchType="searchType" :searchValue="searchValue" v-if="searchStickied"></pp>
            </el>
            <v class="e6l"></v>
            <v class="asn" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                <o5 :message="pushMessage" :show="showPushNoticePop"></o5>
            </v>
            <e @onImpr="M0" observerClass="ca2">
                <v class="e6j" :style="'padding-top: ' + (kttHeader.navBarHeightRpx - 30) + 'rpx;'">
                    <v class="e6v">
                        <v class="m3">
                            <v class="gh">
                                <j @tap.native="MV" :externalClass="'h ' + (userStatisticData.avatarFrame ? 'c01' : '')" :src="userStatisticData.avatar"></j>
                                <g externalClass="qo" :src="userStatisticData.avatarFrame" v-if="userStatisticData.avatarFrame"></g>
                            </v>
                            <v class="gn">
                                <v class="dy">
                                    <v class="amt">
                                        <text class="b__" :style="'max-width: ' + (isMySelf ? 282 : 250) + 'rpx;'">{{ userStatisticData.nickName }}</text>
                                    </v>
                                    <v @tap.native="MH" class="e6w" v-if="proxyList.length > 0">{{ isMySelf ? '创建者' : '管理员' }}</v>
                                    <button @tap="syncUserInfo" class="e6x" formType="submit" lang="zh_CN" v-if="isMySelf">
                                        <v class="e6y"></v>
                                    </button>
                                </v>
                                <v class="s-" v-if="showKouBei || userStatisticData.curLevel || userStatisticData.uin || userStatisticData.isEnterpriseTagUser">
                                    <g externalClass="adj" src="https://promotion.pddpic.com/promo/ktt/wx/297a.png.slim.png" v-if="userStatisticData.isEnterpriseTagUser"></g>
                                    <block v-if="showKouBei">
                                        <e useNew :extParams="trackingExtParams.kouBeiUnLock" log="6832838" observerClass="e61" v-if="kouBeiLevel > 0">
                                            <a
                                                @tap.native="BE($event, { log: '6832838' })"
                                                data-log="6832838"
                                                :mark:logIs_unlock="false"
                                                mode="heightFix"
                                                :src="KOUBEI_LEVEL_IMG[kouBeiLevel]"
                                                vClass="e62"
                                            ></a>
                                        </e>
                                        <e useNew :extParams="trackingExtParams.kouBeiLock" log="6832838" observerClass="e61" v-else>
                                            <a
                                                @tap.native="BE($event, { log: '6832838' })"
                                                data-log="6832838"
                                                :mark:logIs_unlock="false"
                                                mode="heightFix"
                                                src="https://promotion.pddpic.com/promo/ktt/wx/cafd.png.slim.png"
                                                vClass="e62 unlock"
                                            ></a>
                                        </e>
                                    </block>
                                    <a
                                        @tap.native="goToCargoGrade"
                                        mode="heightFix"
                                        :src="LEVEL_TO_ARROW[userStatisticData.curLevel.level]"
                                        vClass="cw7"
                                        v-if="userStatisticData.curLevel"
                                    ></a>
                                </v>
                            </v>
                        </v>
                        <v @tap.native="MN" class="e63">
                            <text class="d4">主页</text>
                            <v class="gp"></v>
                        </v>
                    </v>
                    <v class="e6m">
                        <b8
                            @btnTap="parseEventDynamicCode($event, needAuthPhoneBeforeFinance ? '' : 'jumpToWithdraw')"
                            @getPhoneNumber="Nd"
                            externalClass="e6n"
                            :openType="needAuthPhoneBeforeFinance ? 'getPhoneNumber' : ''"
                            style="display: contents"
                        >
                            <v class="e6o e6p"></v>
                            <v class="bvn e6u">
                                <block v-if="userStatisticData.availableBalance >= 0">
                                    <text class="azy">¥</text>
                                    <text class="ka">{{ userStatisticData.availableBalance }}</text>
                                </block>
                                <text class="ka" v-else>*</text>
                            </v>
                        </b8>
                        <v @tap.native="myGroupMember" class="e6n">
                            <v class="e6o e6q"></v>
                            <v class="bvn">团员</v>
                        </v>
                        <v
                            @tap.native="g8($event, { menuId: ENTRANCE_ID.HELP_SELL_MANAGE, userNo: userStatisticData.userNo })"
                            class="e6n"
                            :data-menu-id="ENTRANCE_ID.HELP_SELL_MANAGE"
                            :data-user-no="userStatisticData.userNo"
                            v-if="hasHelpSellManager"
                        >
                            <v class="e6o e6r"></v>
                            <v class="bvn">团长</v>
                        </v>
                        <v @tap.native="handleToMall" class="e6n">
                            <e @onImpr="MZ">
                                <v class="e6o a2a">
                                    <block v-if="redPointMap[BADGE_ID.PERSONAL_MALL_ENTRY]">
                                        <b4
                                            :content="redPointMap[BADGE_ID.PERSONAL_MALL_ENTRY].value"
                                            externalClass="e6t"
                                            v-if="redPointMap[BADGE_ID.PERSONAL_MALL_ENTRY].type === BADGE_TYPE.RED_TOAST"
                                        ></b4>
                                        <b4 dot externalClass="e6t" v-else></b4>
                                    </block>
                                </v>
                                <v class="bvn">店铺</v>
                            </e>
                        </v>
                        <v @tap.native="MU" class="e6n">
                            <v class="e6o e6s"></v>
                            <v class="bvn">社群</v>
                        </v>
                    </v>
                    <swiper autoplay circular vertical @change="bE" class="nw" duration="1000" easingFunction="linear" :interval="tipsSwiperInterval" v-if="tipsVos.length">
                        <swiper-item @touchmove.stop.prevent="bG" v-for="(item, index) in tipsVos" :key="index">
                            <v @tap.native="bH($event, { item })" class="gr" :data-item="item">
                                <v class="b7m"></v>
                                <v class="vn">
                                    <h5
                                        :content="item.content"
                                        :fontSize="tipsSwiperMarqueeFontSize"
                                        :isActive="tipsSwiperCurrent === index"
                                        :maxWidth="tipsSwiperMarqueeMaxWidth"
                                    ></h5>
                                </v>
                                <v class="e64" v-if="item.url"></v>
                            </v>
                        </swiper-item>
                    </swiper>
                </v>
            </e>
            <e @onImpr="hh" v-if="hasDataCenterEntry">
                <v @tap.native="M1" class="e67">
                    <v class="b4s">
                        <v class="bks">
                            <v v-if="isAcgCapt">
                                <block v-if="showAcgDataEntry">拼谷数据</block>
                                <block v-else>常规数据</block>
                            </v>
                            <v v-else>数据中心</v>
                            <v @tap.native.stop.prevent="he" class="e7c">
                                <v class="e7d">{{ rankTime }}更新</v>
                                <v class="e7e"></v>
                            </v>
                        </v>
                        <v class="bkw">
                            <v @tap.native.stop.prevent="hl" class="e6-" v-if="isAcgCapt">
                                <g src="https://promotion.pddpic.com/promo/ktt/wx/f749.png.slim.png"></g>
                                <text>{{ showAcgDataEntry ? '切换常规数据' : '切换拼谷数据' }}</text>
                            </v>
                            <block v-else>
                                <block v-if="redPointMap[BADGE_ID.DATA_CENTER_NEW].value">
                                    <v class="epa">{{ redPointMap[BADGE_ID.DATA_CENTER_NEW].redPointText }}</v>
                                    <b4 dot pureText externalClass="e7a"></b4>
                                </block>
                                <v class="epa" v-else>查看更多</v>
                            </block>
                            <v class="d7"></v>
                        </v>
                    </v>
                    <block v-if="!showAcgDataEntry">
                        <e @onImpr="hi" v-if="captainRankVisible && viewCaptainRank">
                            <v class="e7t" v-if="isLast2HoursOfThisMonth">
                                <v class="e7u">
                                    <v class="exv">
                                        <v>{{ rankResultNo || '--' }}</v>
                                        <v class="e7i" v-if="rankResultStr">{{ rankResultStr }}</v>
                                    </v>
                                    <v class="e7o">本月{{ locationPrefix }}排名</v>
                                </v>
                                <v class="e7v">
                                    <v class="e7w">为倡导公平公正的氛围,</v>
                                    <v class="e7x">月末最后2小时不更新实时排名</v>
                                </v>
                            </v>
                            <v class="e7f" v-else>
                                <v class="e7g">
                                    <v class="e7h">
                                        <v class="exv">
                                            <v>{{ rankResultNo || '--' }}</v>
                                            <v class="e7i" v-if="rankResultStr">{{ rankResultStr }}</v>
                                        </v>
                                        <v class="cz_">
                                            <text class="e7j">较上月</text>
                                            <text v-if="trendType === RANK_TREND.FAIR">持平</text>
                                            <text v-else-if="!trendType">--</text>
                                            <block v-else>
                                                <v :class="'e7k ' + (trendType === RANK_TREND.UP ? 'e7m' : 'e7n')">{{ differenceCompareToLastMonthNo || '--' }}</v>
                                                <v :class="'e7l ' + (trendType === RANK_TREND.UP ? 'e7m' : 'e7n')" v-if="differenceCompareToLastMonthStr">
                                                    {{ differenceCompareToLastMonthStr }}
                                                </v>
                                                <v :class="'__icon__arrow-' + (trendType === RANK_TREND.UP ? 'up' : 'down')"></v>
                                            </block>
                                        </v>
                                    </v>
                                    <v class="e7o">
                                        本月{{ locationPrefix }}排名
                                        <v @tap.native.stop.prevent="hj" class="e7p"></v>
                                    </v>
                                </v>
                                <v class="e7q">
                                    <v class="e7r">
                                        <text>距前一名还差</text>
                                        <text class="e7s">{{ prevGmvDiff ? '¥' + prevGmvDiff : '--' }}</text>
                                    </v>
                                    <v class="e7r" v-if="gmvNumber > 0 && nextGmvDiff">
                                        <text>距后一名高出</text>
                                        <text class="e7s">{{ nextGmvDiff ? '¥' + nextGmvDiff : '--' }}</text>
                                    </v>
                                </v>
                            </v>
                        </e>
                        <v class="e7y" v-else-if="!hasCaptainRankInit || !hasViewCaptainRankInit">
                            <v class="e7z" v-for="(item, index) in 4" :key="index"></v>
                        </v>
                    </block>
                    <v class="e70">
                        <v class="e71">
                            <v class="e72">
                                <text class="e73">¥</text>
                                <text v-if="showAcgDataEntry">{{ acgRealTimeData.amountYuan }}</text>
                                <text v-else>{{ realTimeData.amountYuan }}</text>
                            </v>
                            <v class="e74">今日订单金额</v>
                        </v>
                        <v class="e71">
                            <v class="e72">
                                <text v-if="showAcgDataEntry">{{ acgRealTimeData.orderCnt }}</text>
                                <text v-else>{{ realTimeData.orderCnt }}</text>
                            </v>
                            <v class="e74">今日订单数</v>
                        </v>
                        <v class="e71">
                            <v class="e72">
                                <text v-if="showAcgDataEntry">{{ acgRealTimeData.orderUserCnt }}</text>
                                <text v-else>{{ realTimeData.orderUserCnt }}</text>
                            </v>
                            <v class="e74">今日下单人数</v>
                        </v>
                    </v>
                </v>
            </e>
            <o9 :displayBanners="topBanners" externalClass="e9j" v-if="topBanners && topBanners.length > 0"></o9>
            <v @tap.native="M4" class="e68" v-if="hasHelpSellActEnter">
                <e @onImpr="M6"></e>
                <v class="b4s">
                    <v class="bks">
                        可帮卖的团
                        <text>(仅团长可见)</text>
                    </v>
                    <v class="bkw">
                        <g
                            externalClass="evb"
                            externalStyle="width: 160rpx;height: 36rpx"
                            src="https://promotion.pddpic.com/promo/ktt/wx/8838.png.slim.png"
                            v-if="starLeaderActivityInfo.hasEntry"
                        ></g>
                        <block v-else>
                            <swiper circular vertical :autoplay="!pageHide" @change="swiperChange" class="p4" :indicatorDots="false" :interval="2000">
                                <swiper-item v-for="(item, index) in helpSellSwiperList" :key="index">
                                    <v class="l0">{{ item }}</v>
                                </swiper-item>
                            </swiper>
                            <v class="d7"></v>
                        </block>
                    </v>
                </v>
                <v>
                    <scroll-view enableFlex scrollX style="width: 702rpx; white-space: nowrap; padding: 0 24rpx" v-if="canHelpSellList.length">
                        <v class="e8h">
                            <v
                                @tap.native.stop.prevent="M4($event, { activityNo: item.activityNo, tagId: activityNo })"
                                class="e8i"
                                :data-activityNo="item.activityNo"
                                :id="activityNo"
                                v-for="(item, index) in canHelpSellList"
                                :key="index"
                            >
                                <j externalClass="e8j">
                                    <g class="e8j" externalClass="e8j" mode="aspectFill" resizeWidth="104" :src="item.feedGoodsInfo.goodsCover"></g>
                                </j>

                                <!-- parse <template is="label-base" :data="label:item.showLabelVo.bottomBannerLabelList[0],__preClass:'__other-bouns'" v-if="item.showLabelVo.bottomBannerLabelList&&item.showLabelVo.bottomBannerLabelList[0]"></template> -->
                                <block name="label-base" v-if="(false) && (item.showLabelVo.bottomBannerLabelList && item.showLabelVo.bottomBannerLabelList[0])">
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

                                <!-- parse <template is="label-base" :data="label:item.showLabelVo.underBannerLabelList[0],__preClass:'__money-tip'" v-if="item.showLabelVo.underBannerLabelList&&item.showLabelVo.underBannerLabelList[0]"></template> -->
                                <block name="label-base" v-if="(false) && (item.showLabelVo.underBannerLabelList && item.showLabelVo.underBannerLabelList[0])">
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
            </v>
            <v @tap.native="Ni" class="e68 e7b" v-if="hasTodayStarActEnter">
                <scroll-view enableFlex scrollX style="width: 702rpx; white-space: nowrap; padding: 0 24rpx" v-if="starLeaderActivityInfo.starActivityList.length">
                    <v class="e8h">
                        <v @tap.native.stop.prevent="Ni" class="e8i" v-for="(item, index) in starLeaderActivityInfo.starActivityList" :key="index">
                            <j externalClass="e8j">
                                <g class="e8j" externalClass="e8j" mode="aspectFill" resizeWidth="104" :src="item.goodsPicUrl"></g>
                            </j>

                            <!-- parse <template is="label-base" :data="label:item.showLabelVo.bottomBannerLabelList[0],__preClass:'__other-bouns'" v-if="item.showLabelVo.bottomBannerLabelList&&item.showLabelVo.bottomBannerLabelList[0]"></template> -->
                            <block name="label-base" v-if="(false) && (item.showLabelVo.bottomBannerLabelList && item.showLabelVo.bottomBannerLabelList[0])">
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

                            <!-- parse <template is="label-base" :data="label:item.showLabelVo.underBannerLabelList[0],__preClass:'__money-tip'" v-if="item.showLabelVo.underBannerLabelList&&item.showLabelVo.underBannerLabelList[0]"></template> -->
                            <block name="label-base" v-if="(false) && (item.showLabelVo.underBannerLabelList && item.showLabelVo.underBannerLabelList[0])">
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
            <v @tap.native="M5" class="e69" v-if="hasOfficeGoodsLibrary">
                <v class="b4s">
                    <v class="bks">多多商品库</v>
                    <v class="bkw">
                        <v class="epa">去开团</v>
                        <v class="d7"></v>
                    </v>
                </v>
                <scroll-view enableFlex scrollX style="width: 702rpx; white-space: nowrap; padding: 0 24rpx" v-if="officeGoodsList.length">
                    <v class="e75">
                        <v class="e76" v-for="(item, index) in officeGoodsList" :key="index">
                            <j externalClass="e77">
                                <g externalClass="e77" mode="aspectFill" resizeWidth="118" :src="item.goodsPic || DEFAULT_GOODS_IMG"></g>
                            </j>

                            <v class="bgq">{{ item.helpSellNum }}人帮卖</v>
                        </v>
                    </v>
                </scroll-view>
            </v>
            <po
                @itemClick="g8"
                @switchMenuMode="M9"
                :isProxy="isProxy"
                :menuList="menuList"
                :redPointMap="redPointMap"
                :userStatisticData="userStatisticData"
                :welfareMenuList="welfareMenuList"
            ></po>
            <pm @M8="M8($event, { tagId: 'limitedRight' })" id="limitedRight" v-if="userStatisticData.userRoleType !== USER_ROLE_TYPE.NONE"></pm>
            <v @tap.native="MK" class="e83" v-if="viewKttRedpacket && userStatisticData.userRoleType !== USER_ROLE_TYPE.NONE">
                <v class="bzu">
                    红包中心
                    <v class="bzl" v-if="expiringBudgetAmount">¥{{ expiringBudgetAmountYuan }}即将到期</v>
                </v>
                <block v-if="$gray.dcRedPacket">
                    <v class="e84"></v>
                    <v class="e85">年中大促优惠券</v>
                </block>
                <block v-else>
                    <v class="e84"></v>
                    <v class="e86">发红包</v>
                </block>
                <v class="e82"></v>
            </v>
            <o9 :displayBanners="bottomBanners" v-if="bottomBanners && bottomBanners.length > 0"></o9>
            <v class="be0">
                <cs :publicNumber="ACTION_PROP.PERSON_CENTER"></cs>
            </v>
            <block
                v-if="hotFeedsListData.length && !isProxy && userStatisticData.centerMenuMod === CENTER_MENU_MOD_TYPE.CUSTOMER && !userInfo.hasOrder && !userInfo.isStrictCaptain"
            >
                <e useNew log="9483694">
                    <v class="e46"></v>
                </e>
                <v class="e47" id="activity-container">
                    <s @loadMore="bs" :hasMore="hotFeedsHasMore" :loading="hotFeedsLoading" noMoreText="没有更多了" :rootMargin="200">
                        <h0
                            enableFeedsHpV1G2
                            showHelpSellSelfGroup
                            @onClick="navToGroupByEvent($event, { listName: 'hotFeedsListData' })"
                            @onShare="bt($event, { listName: 'hotFeedsListData' })"
                            @updateFeedsItemEvent="ci($event, { listName: 'hotFeedsListData' })"
                            data-list-name="hotFeedsListData"
                            :externalClass="index === 0 ? 'e48' : ''"
                            :index="index"
                            :item="item"
                            :trackingInfo="hotTrackingInfo"
                            v-for="(item, index) in hotFeedsListData"
                            :key="index"
                        ></h0>
                    </s>
                </v>
            </block>
            <v @touchend.native="$onPageViewTouchEnd" v-else-if="userStatisticData.userRoleType !== USER_ROLE_TYPE.NONE">
                <v class="e8m">
                    <v class="e8n"></v>
                    <v :class="'search-view-container ' + (searchType === SEARCH_TYPE.goodsId ? 'e8o' : '')">
                        <pp @changeType="ML" @onSearch="handleSearch" :searchType="searchType" :searchValue="searchValue"></pp>
                        <v class="e8p">
                            <v @tap.native="ha" class="e8q"></v>
                            <v class="b9g" v-if="redPointMap[BADGE_ID.SEARCH_BAR_MENU_ICON] && redPointMap[BADGE_ID.SEARCH_BAR_MENU_ICON].type === BADGE_TYPE.BLACK_TOAST">
                                {{ redPointMap[BADGE_ID.SEARCH_BAR_MENU_ICON].value }}
                            </v>
                        </v>
                    </v>
                </v>
                <v class="activity-container" id="activity-container">
                    <v
                        :class="'sticky-act-tab ' + (searchStickied ? 'e88' : '')"
                        :style="'top: ' + (kttHeader.navBarHeightRpx - 2) + 'rpx;'"
                        v-if="activityTabList.length && searchType === SEARCH_TYPE.group"
                    >
                        <pl
                            :activeOpenedActivityTabType="openedActivityType"
                            @onTabSelect="onTabSelect($event, { tagId: 'actTab' })"
                            @updateOpenedActivityTabsConfigs="updateOpenedActivityTabsConfigs($event, { tagId: 'actTab' })"
                            :groupFeedsFixedFilterVisible="groupFeedsFixedFilterVisible"
                            id="actTab"
                            :openedActivityTabsConfigs="openedActivityTabsConfigs"
                            :showCategory="showCategory"
                            :tabs="activityTabList"
                        ></pl>
                        <v @tap.native="b3" class="e89">
                            <v class="byv">{{ categoryName }}</v>
                            <v class="byw"></v>
                        </v>
                    </v>
                    <v @tap.native="Nf" class="e9a" v-if="markGroupNum">
                        <v class="e9b">
                            我标记的团购
                            <text>({{ markGroupNum }})</text>
                        </v>
                        <j externalClass="e9c" :src="item" v-for="(item, index) in markGroupImageList" :key="index"></j>
                        <v class="d7 e9d"></v>
                    </v>
                    <v class="e9e">
                        <v class="bah" v-if="releaseList.length">
                            <s reload @loadMore="loadRelease" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="isLoading" noMoreText="没有更多了" :rootMargin="200">
                                <v
                                    @tap.native="
                                        handleClick($event, {
                                            id: item.goodsInfo.goodsId,
                                            isCoronaGroup: item.isCoronaGroup,
                                            no: item.collectionActivityNo,
                                            participateCount: item.participateCount,
                                            tagId: index === commentableIndex ? 'comment-item' : ''
                                        })
                                    "
                                    :class="'ack ' + (item.sort ? 'p0' : '')"
                                    :data-id="item.goodsInfo.goodsId"
                                    :data-is-corona-group="item.isCoronaGroup"
                                    :data-no="item.collectionActivityNo"
                                    :data-participate-count="item.participateCount"
                                    :id="index === commentableIndex ? 'comment-item' : ''"
                                    v-for="(item, index) in releaseList"
                                    :key="index"
                                >
                                    <hz
                                        :activityNo="item.collectionActivityNo"
                                        @quickComment="showQuickCommentPanel($event, { index, item })"
                                        @handleShare="handleShare($event, { index, item })"
                                        @moreOperate="d5($event, { index, item })"
                                        @onMoveFeedsItem="Ay($event, { index, item })"
                                        :data-index="index"
                                        :data-item="item"
                                        :index="index"
                                        :item="item"
                                        :trackingData="feedTrackingData"
                                        :viewGroupbalance="viewGroupbalance"
                                        :viewSupplyInfo="viewSupplyInfo"
                                    ></hz>
                                </v>
                            </s>
                        </v>
                        <v class="tt" v-else-if="isFinishLoading">
                            <bw
                                :hintText="searchValue ? '暂无搜索结果' : '暂时还没有发布的团购'"
                                :type="searchValue ? 'search' : 'goods'"
                                :url="isAcgCapt ? 'https://promotion.pddpic.com/promo/ktt/wx/bd44.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png'"
                            ></bw>
                        </v>
                        <v @animationend.native="hideSkeletonImg" :class="'acw ' + (releaseList.length || isFinishLoading ? 't6' : '')" v-if="showSkeletonImg && !isFinishLoading">
                            <v class="acy"></v>
                            <v class="acy"></v>
                        </v>
                    </v>
                </v>
            </v>
            <g @tap.native="Nl" externalClass="e9i" src="https://promotion.pddpic.com/promo/ktt/wx/a48a.png.slim.png" v-if="showQuestionnaireIcon"></g>
            <v class="cy5">
                <v
                    :class="'bh2 ' + (showRiskCaptainTip && !showHSProtocolTip ? 'e81' : '')"
                    v-if="
                        showHSProtocolTip || showRiskCaptainTip || showCaptainApplyMaterial || showRealNameTip || showRefuseLicenseTips || showUploadLicenseTips || banActivityTips
                    "
                >
                    <v class="d5t" v-if="banActivityTips">
                        <v class="c76">
                            <v class="e8y"></v>
                            <v class="e8z">
                                <h5 isActive :content="banActivityTips" fontSize="26" maxWidth="556"></h5>
                            </v>
                        </v>
                        <v @tap.native="handleToViolationList" class="btn e80">查看</v>
                    </v>
                    <v class="d5t" v-else-if="showRefuseLicenseTips">
                        <v class="c76">您的经营许可资质被驳回，请修改后提交</v>
                        <v @tap.native="Np" class="btn e80">去查看</v>
                    </v>
                    <v class="d5t" v-else-if="showUploadLicenseTips">
                        <v class="c76">上传商品售卖资质证件通知，请及时操作</v>
                        <v @tap.native="Nq" class="btn e80">去查看</v>
                    </v>
                    <v class="d5t" v-else-if="showHSProtocolTip">
                        <v class="c76 e8x">
                            请尽快签署
                            <v @tap.native="rB" class="ve">快团团帮卖服务协议</v>
                            ，否则可能影响正常帮卖及开团。
                        </v>
                        <v @tap.native="Dc" class="btn">立即签署</v>
                    </v>
                    <v class="d5t" v-else-if="showRealNameTip">
                        <v class="c76">团长需完成实名认证后开团，请及时操作。</v>
                        <v @tap.native="No" class="btn e80">去认证</v>
                    </v>
                    <v class="d5t" v-else-if="showCaptainApplyMaterial">
                        <v class="c76">
                            <v class="e8y"></v>
                            您的提现审核需补充材料，请您尽快填写
                        </v>
                        <v @tap.native="Nj" class="btn e80">
                            <e useNew log="8711859">立即填写</e>
                        </v>
                    </v>
                    <v class="d5t" v-else-if="showRiskCaptainTip">
                        <v class="c76">
                            <v class="e8y"></v>
                            您的店铺存在风险，请提交相关材料进行审核
                        </v>
                        <v @tap.native="riskCaptainReview" class="btn e80">查看</v>
                    </v>
                </v>
            </v>
            <pk @close="vq" @set="handleSet" :proxyList="proxyList" :showProxyListPanel="showProxyListPanel" v-if="wxIfProxySwitchPanel"></pk>
            <eu
                wordPassword
                canShowShortLink
                useWxShareImageMenu
                directWxShareImage
                externalLink
                newVersion
                supportPreview
                showMmpMoments
                :acgPosterShare="subActivityType === 9"
                @close="hideShare"
                @onCustomMessageShare="d1"
                :customMessageShare="needShowGroupGuide"
                :relateInfo="shareRelateInfo"
                :shareParams="shareParams"
                :shareTrackingInfo="shareTrackingInfo"
                :sharedUserNo="userInfo.userNo"
                :show="showShare"
                :type="selectedItem.activityNo"
            ></eu>
            <eu
                canShowShortLink
                externalLink
                newVersion
                @close="bu"
                :shareParams="hotShareParams"
                sharePosition="sharepanelc"
                :show="hotShowShare"
                :type="hotShareParams.shareScene"
            ></eu>
            <fe
                @cancel="closeChooseMask"
                @chooseChange="onChooseChange"
                :disabledMap="groupOptDisabledMap"
                :options="operateList"
                :show="chooseMaskVisible"
                :showBottomArea="false"
            ></fe>
            <e7 :pageSn="pageSn"></e7>
            <cs :publicNumber="ACTION_PROP.PERSON_CENTER_DIALOG"></cs>
            <v @tap.native="scrollToTop" :class="'c16 ' + (showScrollToTop ? 'h4' : '')"></v>
            <cs
                notClose
                @closeDialog="closeSubscribeDialog"
                :publicNumber="operateActivityPublicNumber"
                :refresh="showSubscribeDialog"
                :userNo="userStatisticData.userNo"
                v-if="showSubscribeDialog"
            ></cs>
            <!-- parse <include src="../../../c/bd/a.wxml"></include> -->
            <block><fh @close="d3" @confirm="d2" :groupGuideShareInfo="groupGuideShareInfo" :type="guideType" v-if="showGroupGuideDialog"></fh></block>
            <gw
                :activityCategory="activityCategory"
                :activityCategoryStatList="activityCategoryStatList"
                @close="b3"
                @handleSelectCate="handleSelectCate"
                :showGroupCatePanel="showGroupCatePanel"
            ></gw>
            <i customWXContentSlot overDialog @confirm="hk" confirmText="知道了" contentClass="lt" title="排名规则" v-if="dataRankRulesVisible">
                <v class="e8v">
                    <v>
                        <v class="e8w">
                            1、每月2号之前公布上月排名，系统会
                            <text class="a4t">排除刷单等违规行为</text>
                            带来的销售额，因此可能与每日预测排名存在差别
                        </v>
                        <v class="e8w">
                            2、为促进公平竞争，上月排名公布后，快团团仍然会进行刷单等违规行为检测；并根据严重程度，对有刷单行为的团长进行警告、取消当月排名、甚至永久取消排名资格等措施
                        </v>
                        <v class="e8w">3、若省市排名/排名比较展示“--”，原因可能是您当前销售额为0/上月销售额为0/您上月并未参与排名</v>
                    </v>
                </v>
            </i>
            <pn id="_kttLoading"></pn>
            <an id="_wxModal"></an>
            <!-- parse <include src="../../../e/db/a.wxml"></include> -->
            <block>
                <c2
                    @close="closeProfileDialog"
                    @fail="profileFail"
                    @success="profileSuccess"
                    :isModal="profileDialogIsModal"
                    :scene="profileScene"
                    :text="profileText"
                    :title="profileTitle"
                    v-if="showProfilePickDlg"
                ></c2>
            </block>
            <o_ log="6576562"></o_>
            <d2 @cancel="hc" @chooseChange="hd" :options="editOptions" :show="editOptionsPanelVisible"></d2>
            <os
                @close="hideQuickCommentPanel"
                @commentSucceed="handleQuickCommentSucceed"
                :params="activeCommentConfig"
                :show="showCommentPanel"
                :showBottomArea="false"
                :trackingData="commentTrackingData"
                v-if="wxIfQuickCommentPanel"
            ></os>
            <aa @close="hideAuthPhoneDialog" @success="hideAuthPhoneDialog" :showAuthPhoneInfo="showAuthPhoneInfo" v-if="showAuthPhoneDialog"></aa>
            <ju :activityInfo="operateActivityInfo" @afterChangeCategory="afterChangeCategory" @close="hideChangeCategoryPanel" :show="changeGroupCateVisible"></ju>
            <fj @close="ch" @showSubscribeGuide="showSubscribeGuide" v-if="showSupplyGroupSubscribeDialog"></fj>
            <d8
                @updateLockSubStatus="updateLockSubStatus($event, { tagId: 'subscribeGuide' })"
                :checkTemplate="newGoodsIds"
                :guideSrc="imgUtil.getCDNImgURL('wx/b51b')"
                id="subscribeGuide"
                :triggerSubscribe="triggerSubscribe"
            ></d8>
            <v :class="'d63 ' + (hideSide ? 't6' : '')" v-if="advisorQrcodeUrl">
                <v class="e9h">
                    <g externalClass="cn2 e3p" src="https://promotion.pddpic.com/promo/ktt/wx/e64b.png.slim.png" v-if="hideSide"></g>
                    <g @tap.native="Nk" externalClass="cn2" src="https://promotion.pddpic.com/promo/ktt/wx/e64b.png.slim.png" v-else></g>
                </v>
            </v>
            <c showClose @close="Nk" closeType="act" v-if="showAdvisorQrcodeModal">
                <g showMenuByLongpress externalClass="e9g" :src="advisorQrcodeUrl"></g>
            </c>
            <pq @Nn="Nn" @close="Nm" @refreshIcon="vK" :questionList="questionList" :show="showQuestionModal"></pq>
        </r>
    </view>
</template>

<script>
import b4 from '../../../e/p/a';
import cs from '../../../mainAsy/a/ci';
import pk from '../../../mainAsy/a/cy';
import el from '../../../e/b5/c';
import __wtu_imp_s from '../../../e/b4/h/b';
import bw from '../../../e/b4/f/c';
import hz from '../../../d/m/a';
import eu from '../../../e/dv/d';
import j from '../../../e/b6/b';
import aa from '../../../d/f/a';
import fe from '../../../mainAsy/a/bu';
import d2 from '../../../e/cs/a';
import pl from './a/a';
import e7 from '../../../d/e/c';
import __wtu_imp_e from '../../../e/b1/b';
import o9 from '../../../d/a/a';
import __wtu_imp_g from '../../../e/bz/d';
import an from '../../../e/ep/b';
import h5 from '../../../e/b4/j/a';
import __wtu_imp_i from '../../../e/cl/b';
import gw from '../../../mainAsy/a/cc';
import fh from '../../../mainAsy/a/cd';
import pm from './d/b';
import c2 from '../../../e/db/c';
import os from '../../../mainAsy/a/by';
import ju from '../../../mainAsy/a/e';
import o_ from '../../../mainAsy/a/c0/a';
import o5 from '../../../mainAsy/a/bx';
import pn from '../../../e/b4/i/a';
import b8 from '../../../e/bi/a';
import po from './e/a';
import h0 from '../../../d/j/c';
import fj from '../../../mainAsy/a/ck';
import d8 from '../../../mainAsy/a/cj';
import __wtu_imp_c from '../../../e/b4/e/a';
import pp from './f/a';
import pq from '../../../mainAsy/a/cs/b';
import __wtu_imp_r from '../../../e/c2/a';
import __wtu_imp_a from '../../../e/bv/e';
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.PAGE_LOCATION_SCENE = void 0;
e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
i = require('../../../c');
require('../../../n/bh/a');
var a = {
    url: '/api/ktt_group/activity/group/real_delete',
    $s: true
};
var r = {
    url: '/api/ktt/business/follower/admin/proxy',
    method: 'GET'
};
var s = {
    url: '/api/ktt_group/activity/tab/query',
    $c: true,
    $e: true
};
var n = {
    url: '/api/ktt/papeete/personal/real_data',
    method: 'GET',
    $c: true
};
var o = {
    url: '/api/ktt/papeete/personal/acg_real_data',
    $c: true
};
var c = {
    url: '/api/ktt_gateway/user/personal/rank_monitor',
    $c: true,
    $s: true
};
function l(e) {
    if (void 0 === e) {
        e = {};
    }
    return ((null == this ? void 0 : this.$baseRequest) || i.b)(
        t(
            {
                url: '/api/ktt_gateway/personal_center/menu/query_menu_info/v2',
                convertRequestToSnake: true,
                convertToCamel: true,
                noErrorToast: true
            },
            e
        )
    );
}
var h = (0, i.b$)({
    b: [i.x, i.ic, i.cc],
    d: {
        userStatisticData: {},
        menuList: [],
        welfareMenuList: [],
        hasHelpSellActEnter: false,
        hasTodayStarActEnter: false,
        hasHelpSellManager: false,
        hasOfficeGoodsLibrary: false,
        hasDataCenterEntry: false,
        redPointMap: {}
    },
    m: {
        g3: (0, i._)(function () {
            var that = this;
            var t = i.iW;
            var a = [];
            return (0, i.n)(
                (0, i.o)(function () {
                    var { centerMenuMod: r } = that.userStatisticData || {};
                    var s = r === i.iQ.CAPTAIN ? i.iT.CAPTAIN : i.iT.CUSTOMER;
                    return (0, i.f)(
                        l.call(that, {
                            data: {
                                displayType: s
                            }
                        }),
                        function (e) {
                            var r = (0, i.k)(e, 'result.menuList') || [];
                            a = (0, i.k)(e, 'result.welfareMenuList') || [];
                            if (r.length > 0) {
                                t = r;
                            }
                        }
                    );
                }, i.q),
                function () {
                    var r = t.concat(a);
                    var s = r.some((e) => 16 === e.menuId && e.showAsTopBanner);
                    var n = r.some((e) => 52 === e.menuId && e.showAsTopBanner);
                    var o = r.some((e) => 7 === e.menuId && e.showAsTopBanner);
                    var c = r.some((e) => 2 === e.menuId && e.showAsTopBanner);
                    var l = r.find((e) => 54 === e.menuId && e.showAsTopBanner);
                    if (t.length > 0) {
                        var h = t.filter((e) => !e.showAsTopBanner && i.iR[e.menuId]);
                        var u = a.filter((e) => !e.showAsTopBanner && i.iR[e.menuId]);
                        that.s({
                            menuList: h,
                            welfareMenuList: u,
                            hasHelpSellActEnter: s,
                            hasTodayStarActEnter: n,
                            hasHelpSellManager: o,
                            hasOfficeGoodsLibrary: c,
                            hasDataCenterEntry: !!l
                        });
                        var p = h.concat(u);
                        if (l) {
                            p.push(l);
                        }
                        that.g4(p);
                    }
                }
            );
        }),
        g4: (0, i._)(function (e) {
            if (void 0 === e) {
                e = [];
            }
            var that = this;
            e = e.map((e) => t(t({}, i.iR[e.menuId]), e));
            return (0, i.f)(that.gP((0, i.iU)(e)), function (e) {
                that.s({
                    redPointMap: e
                });
            });
        }),
        g5() {},
        g6() {},
        g7(e) {
            var { operateObj: t } = (0, i.g)(e);
            var a = t.menuId;
            var { elsn: r } = (null == i.iR ? void 0 : i.iR[a]) || {};
            if (r) {
                this.$impr({
                    page_el_sn: r
                });
            }
        },
        g8(e) {
            var a;
            var { menuId: r } = (0, i.g)(e);
            var { menuList: s } = this;
            var n = s.findIndex((e) => '' + e.menuId == '' + r);
            var o = n < 0 ? i.iR[r] : s[n];
            if (o) {
                this._onClickOperateItem(o);
                var { userNo: c } = (0, i.g)(e);
                var l = o.menuId;
                if (12 === i.iR[l].menuId) {
                    c = this.$gray.kttOfficalCustomerServiceUserNo;
                }
                ((null === (a = i.iR[l]) || void 0 === a ? void 0 : a.actions) || []).reduce((e, a) => {
                    if (!e) {
                        return false;
                    }
                    switch (a.type) {
                        case i.iV.MINI:
                        case i.iV.H5:
                            if (/^https?:\/\//.test(o.jumpUrl)) {
                                var r = (0, i.bB)(o.jumpUrl);
                                if (r.ktt_alias) {
                                    var s = r.ktt_alias;
                                    if ('ktt_learning_center' === s) {
                                        this.$addNextShowCallback(() => {
                                            this._overWriteGetPersonData();
                                        });
                                    }
                                    delete r.ktt_alias;
                                    (0, i.T)({
                                        pageName: s,
                                        params: r
                                    });
                                    return true;
                                }
                                (0, i.T)({
                                    pageName: a.pageName
                                });
                            } else if (a.pageName) {
                                if ('ktt-fe-node' === a.project) {
                                    var n = t({}, a.params || {});
                                    if (a.withCenterMenuMod) {
                                        var { userStatisticData: { centerMenuMod: h } = {} } = this;
                                        n.center_menu_mod = h;
                                    }
                                    (0, i.fL)(a.pageName, n);
                                } else {
                                    (0, i.T)({
                                        pageName: a.pageName
                                    });
                                }
                            } else {
                                var u = t(
                                    t({}, a.params),
                                    {},
                                    {
                                        userNo: c
                                    }
                                );
                                if (27 === l) {
                                    i.J.trigger(144, {
                                        pageType: 'c'
                                    });
                                }
                                if (13 === l) {
                                    var { centerMenuMod: p } = this.userStatisticData || {};
                                    Object.assign(u, {
                                        center_menu_mod: p
                                    });
                                }
                                (0, i.O)({
                                    url: o.jumpUrl || a.jumpUrl,
                                    params: u
                                });
                            }
                            break;
                        case i.iV.PERM:
                            if (!this.checkPerm(a.code)) {
                                return false;
                            }
                            break;
                        case i.iV.READ_FILE:
                            (0, i.eA)(o.jumpUrl || a.jumpUrl);
                    }
                    return true;
                }, true);
            }
        },
        _onClickOperateItem(e) {
            this._g9(e);
            this.gQ(e.menuId);
        },
        _g9(e) {
            var t;
            if (void 0 === e) {
                e = {};
            }
            var a = e.menuId;
            var { elsn: r } = i.iR[a] || {};
            if (r) {
                if (10 === a) {
                    var s = !!(null === (t = null == e ? void 0 : e.icon) || void 0 === t ? void 0 : t.match(/.gif$/));
                    this.$click({
                        page_el_sn: r,
                        extParams: {
                            state_id: s ? 2 : 1
                        }
                    });
                } else {
                    this.$click({
                        page_el_sn: r
                    });
                }
            }
        },
        _overWriteGetPersonData() {}
    }
});
var u = '创建专题团(批量分享)';
var p = '批量生成团购链接';
var d = '管理库存不足团购';
var v = (0, i.b$)({
    d: t(
        {},
        {
            openedActivityTabsConfigs: (0, i.dB)(i.fU),
            editOptions: [
                {
                    title: '管理置顶团购',
                    key: 1
                },
                {
                    title: d,
                    key: 6,
                    dotTip: '新'
                },
                {
                    title: u,
                    key: 2
                },
                {
                    title: '批量编辑',
                    key: 3
                },
                {
                    title: p,
                    key: 4
                },
                {
                    title: '前往回收站',
                    key: 5
                }
            ]
        }
    ),
    m: t(
        {},
        {
            handleEnterFeedsEdit() {
                var { activityTabType: e } = this;
                var t = (this.getActiveActivityTab && this.getActiveActivityTab().tabName) || '';
                this.$addNextShowCallback(() => {
                    if (this.initRelease) {
                        this.initRelease();
                    }
                });
                (0, i.O)({
                    url: i.L.batchEditCenterActivity,
                    params: {
                        activity_tab_type: e,
                        active_activity_tab_name: t
                    }
                });
            },
            g_() {
                this.$click({
                    page_el_sn: 7025417
                });
                (0, i.O)({
                    url: i.L.topicActivitySelect,
                    params: {
                        fromPersonCenter: '1'
                    }
                });
            },
            updateOpenedActivityTabsConfigs(e) {
                var { type: t } = (0, i.g)(e);
                var { openedActivityTabsConfigs: a = [] } = this;
                a.forEach((e) => {
                    e.isActive = e.type === t;
                });
                this.setData({
                    openedActivityTabsConfigs: a
                });
            },
            ha() {
                this.$click({
                    page_el_sn: 7025685
                });
                this.$impr({
                    page_el_sn: 7025417
                });
                this._onClickOperateItem({
                    menuId: i.iB.SEARCH_BAR_MENU_ICON
                });
                this.hb();
            },
            hb() {
                this.editOptionsPanelHasImpred ||
                    (this.$impr({
                        page_el_sn: 5591660
                    }),
                    (this.editOptionsPanelHasImpred = true));
                this.setData({
                    editOptionsPanelVisible: true
                });
            },
            hc() {
                this.setData({
                    editOptionsPanelVisible: false
                });
            },
            hd(e) {
                var { type: t } = (0, i.g)(e);
                switch (t) {
                    case u:
                        this.g_();
                        break;
                    case '批量编辑':
                        this.$click({
                            page_el_sn: 5591653
                        });
                        this.handleEnterFeedsEdit();
                        break;
                    case '管理置顶团购':
                        this.$eventChannel.onceOnShow(321, () => {
                            if (this.afterTopOperation) {
                                this.afterTopOperation(1, 1);
                            }
                        });
                        (0, i.O)({
                            url: i.L.groupOrderAdjust
                        });
                        break;
                    case '前往回收站':
                        this.$click({
                            page_el_sn: 5591660
                        });
                        (0, i.O)({
                            url: i.L.recycleBin
                        });
                        break;
                    case p:
                        (0, i.O)({
                            url: i.L.batchPersonCenterActivity
                        });
                        break;
                    case d:
                        (0, i.O)({
                            url: i.L.manageStockActivity
                        });
                }
            }
        }
    )
});
var f = {
    panelBlock: '5890796',
    textarea: '5890804',
    options: '5890803',
    submitBtn: '5890798'
};
var m = (0, i.b$)({
    b: [i.cD],
    d: {
        commentTrackingData: f,
        showCommentPanel: false,
        activeCommentConfig: {},
        wxIfQuickCommentPanel: true
    },
    m: {
        showQuickCommentPanel(e) {
            var { supplyUserNo: t, activityNo: a, parentSupplyActivityNo: r, index: s } = (0, i.g)(e);
            this.s({
                activeCommentConfig: {
                    supplyUserNo: t,
                    activityNo: a,
                    supplyActivityNo: r,
                    index: s
                }
            });
            this.checkAndRetry(i.al.quickCommentPanel, {
                wxIf: 'wxIfQuickCommentPanel',
                showLoading: true,
                showError: true,
                success: () => {
                    this.s({
                        showCommentPanel: true
                    });
                }
            });
            this.$impr({
                page_el_sn: f.panelBlock
            });
        },
        hideQuickCommentPanel() {
            this.s({
                showCommentPanel: false
            });
        },
        handleQuickCommentSucceed() {
            var {
                activeCommentConfig: { index: t }
            } = this;
            this.s(e({}, 'releaseList[' + t + '].commented', true));
            this.hideQuickCommentPanel();
        }
    }
});
var _ = 'MM/dd hh:mm';
var g = (0, i.b$)({
    d: t(
        {},
        {
            RANK_TREND: i.gG,
            rankTime: i.N.formatTime(Date.now(), _),
            showAcgDataEntry: false,
            acgRealTimeData: {
                amountYuan: 0,
                orderUserCnt: 0,
                orderCnt: 0
            }
        }
    ),
    m: t(
        {},
        {
            he: (0, i._)(function () {
                var that = this;
                that.$click({
                    page_el_sn: 5085003
                });
                return (0, i.D)(function () {
                    return that.viewCaptainRank
                        ? (0, i.f)(Promise.all([that.hg(), that.hf()]), function (t) {
                              if (t.every((e) => e)) {
                                  that.$showToast({
                                      title: '更新成功'
                                  });
                              }
                          })
                        : (0, i.f)(that.hf(), function (t) {
                              if (t) {
                                  that.$showToast({
                                      title: '更新成功'
                                  });
                              }
                          });
                });
            }),
            hf: (0, i._)(function () {
                var e = false;
                var that = this;
                var { showAcgDataEntry: a } = that;
                return (0, i.d)(
                    function () {
                        return a
                            ? (0, i.f)(that.$baseRequest(o).catch(i.e), function (a) {
                                  if (a && a.result) {
                                      var { amount: r = 0, orderUserCnt: s = 0, orderCnt: n = 0 } = a.result;
                                      that.setData({
                                          acgRealTimeData: {
                                              amountYuan: i.N.price(r, 100),
                                              orderUserCnt: s,
                                              orderCnt: n
                                          }
                                      });
                                  } else {
                                      e = true;
                                  }
                              })
                            : (0, i.f)(that.$baseRequest(n).catch(i.e), function (a) {
                                  if (a) {
                                      var { amount: r = 0, orderUserCnt: s = 0, orderCnt: n = 0 } = a;
                                      that.setData({
                                          realTimeData: {
                                              amountYuan: i.N.price(r, 100),
                                              orderUserCnt: s,
                                              orderCnt: n
                                          }
                                      });
                                  } else {
                                      e = true;
                                  }
                              });
                    },
                    function (t) {
                        return !e || t;
                    }
                );
            }),
            hg: (0, i._)(function () {
                var e;
                var a;
                var that = this;
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, c),
                                {},
                                {
                                    data: {}
                                }
                            )
                        )
                        .catch(i.e),
                    function (t) {
                        if (t && t.success) {
                            var s = t.result || {};
                            var { rankResultStr: n = '', differenceCompareToLastMonthStr: o = '' } = s;
                            var c = n;
                            var l = '';
                            var h = o;
                            var u = '';
                            var p = new RegExp(/万\+/, 'g');
                            if (p.test(n)) {
                                c = n.replace(p, '');
                                l = (null === (e = n.match(p)) || void 0 === e ? void 0 : e.join('')) || '';
                            }
                            if (p.test(o)) {
                                h = o.replace(p, '');
                                u = (null === (a = o.match(p)) || void 0 === a ? void 0 : a.join('')) || '';
                            }
                            var d = (0, i.gI)(s.serverTime, 0).getTime() - 7200000;
                            that.setData({
                                hasCaptainRankInit: true,
                                captainRankVisible: s.showRank || false,
                                rankResultNo: c,
                                rankResultStr: l,
                                trendType: s.trendType || null,
                                differenceCompareToLastMonthNo: h,
                                differenceCompareToLastMonthStr: u,
                                rankTime: i.N.formatTime(s.serverTime || Date.now(), _),
                                prevGmvDiff: s.prevGmvDiff || '',
                                gmv: s.gmv || '',
                                gmvNumber: parseFloat(String(s.gmv)) || 0,
                                nextGmvDiff: s.nextGmvDiff || '',
                                locationPrefix: s.locationPrefix || '',
                                serverTime: s.serverTime || 0,
                                isLast2HoursOfThisMonth: !s.serverTime || s.serverTime >= d
                            });
                            return true;
                        }
                    }
                );
            }),
            hh() {
                this.$impr({
                    page_el_sn: 4590213
                });
            },
            hi() {
                this.$impr({
                    page_el_sn: 5085000
                });
            },
            hj() {
                this.$click({
                    page_el_sn: 5264471
                });
                this.setData({
                    dataRankRulesVisible: true
                });
            },
            hk() {
                this.setData({
                    dataRankRulesVisible: false
                });
            },
            hl() {
                this.setData({
                    showAcgDataEntry: !this.showAcgDataEntry
                });
                this.hf();
            }
        }
    )
});
var y = (0, i.b$)({
    b: [
        (0, i.bI)({
            mapState: {
                userInfo: i.bL,
                proxyUserInfo: i.iX
            }
        })
    ],
    options: {
        pureDataPattern: /^(userInfo|proxyUserInfo)$/
    },
    observers: {
        'userInfo, proxyUserInfo': function () {
            this.effect(...arguments);
        }
    },
    p: {},
    m: {
        effect: (0, i.t)(function (e, a) {
            if (a || e) {
                var r = !(0, i.k)(a, 'userNo');
                var s = (0, i.k)(a, 'avatar') || (0, i.k)(e, 'avatar');
                var n = (0, i.k)(a, 'nickName') || (0, i.k)(e, 'nickName');
                var o = {
                    userStatisticData: t(
                        t({}, this.userStatisticData),
                        {},
                        {
                            avatar: s,
                            nickName: n
                        }
                    ),
                    isMySelf: r
                };
                this.s(o);
            }
        })
    }
});
var T = (0, i.u)('wx/ecb7.jpeg');
var k = (exports.PAGE_LOCATION_SCENE = {
    UNKNOWN: 0,
    PERSONAL_CENTER_UPSIDE: 1,
    PERSONAL_CENTER_DOWNSIDE: 2
});
(0, i.f_)({
    MAIN_TAB: true,
    withTicket: true,
    pageProperties: i.bD,
    behaviors: [
        (0, i.bI)({
            mapState: {
                starLeaderActivityInfo: i.hO
            }
        }),
        y,
        i.gM,
        i.fT,
        i.iY,
        i.cj,
        i.eg,
        i.ic,
        h,
        i.c1,
        i.Z,
        v,
        m,
        i.g8,
        i.iz,
        i.iZ,
        g,
        i.hN,
        i.cd,
        i.i_,
        i.h2,
        i.a4,
        i.hT,
        i.eb,
        i.iM,
        i.i$,
        i.cD,
        i.j0,
        i.ge
    ],
    initProperties: {
        getPersonDataError: false,
        pageNumber: 1,
        requestChannel: 1,
        showGuideShareTips: true,
        scene: '',
        avatarTapCnt: 0,
        navigatingBackdoor: false,
        limitedRightComponent: void 0,
        searchStickyObserverCancel: void 0,
        currentProxyUserNo: '',
        lastCacheTimestamp: 0,
        scrollTimer: 0,
        isFirstLoad: true,
        showProxyPanelLock: false
    },
    observers: {
        activityBanners: function (e) {
            var t = (e) => Number(e.pageLocationScene) === k.PERSONAL_CENTER_UPSIDE;
            var i = (null == e ? void 0 : e.filter((e) => t(e))) || [];
            var a = (null == e ? void 0 : e.filter((e) => !t(e))) || [];
            this.s({
                topBanners: i,
                bottomBanners: a
            });
        }
    },
    data: {
        topBanners: [],
        bottomBanners: [],
        wxIfProxySwitchPanel: true,
        CENTER_MENU_MOD_TYPE: i.iQ,
        USER_ROLE_TYPE: i.j1,
        OPENED_ACTIVITY_TYPE: {
            ALL: -122
        },
        ACTION_PROP: i.bJ,
        ENTRANCE_MAP: i.iR,
        ENTRANCE_ID: {
            HELP_SELL_MANAGE: 7
        },
        BADGE_ID: i.iB,
        DEFAULT_GOODS_IMG: T,
        BADGE_TYPE: i.iS,
        DEFAULT_CATEGORY: '全部分类',
        NEW_USER_TYPE: i.iN,
        showShareImage: false,
        LEVEL_TO_ARROW: i.hP,
        showKouBei: false,
        kouBeiLevel: 0,
        KOUBEI_LEVEL_IMG: i.j2,
        activityTabType: -1,
        openedActivityType: -122,
        ActivityStatus: i.M,
        shareTrackingInfo: {
            poster: 3137838,
            share: 3137837
        },
        totalFeedsCount: 0,
        releaseList: [],
        hasMore: true,
        isFinishLoading: false,
        isStrictCaptain: false,
        isAcgCapt: false,
        proxyList: [],
        showProxyListPanel: false,
        userStatisticData: {},
        lookMore: true,
        isLoading: false,
        shareParams: {},
        showShare: false,
        shareRelateInfo: {},
        followingCount: 0,
        trackingExtParams: {
            kouBeiLock: {
                is_unlock: false
            },
            kouBeiUnLock: {
                is_unlock: true
            }
        },
        feedTrackingData: {
            feedCard: '5890778',
            moreBtn: '5890781',
            shareBtn: '5890780',
            commentBtn: '5890779',
            batchShareCheckbox: '7025693'
        },
        searchValue: '',
        searchType: i.j3.group,
        SEARCH_TYPE: i.j3,
        $gray: {
            kttOfficalCustomerServiceUserNo: '',
            canShowBackdoor: false,
            dcRedPacket: false
        },
        canShowVip: false,
        activityTabList: [],
        showSubsidyTag: false,
        showSubsidyInfo: false,
        displaySubsidy: false,
        subsidyInfo: {},
        showReceiveSubsidyDlg: false,
        isMySelf: true,
        hasGrowthBenefitEntry: false,
        viewGroupbalance: true,
        viewMembers: true,
        viewKttRedpacket: true,
        viewShopManagement: true,
        SHOP_OPEN_STATUS: {
            BAN: 0,
            CAN: 1,
            HAS: 2
        },
        showSubscribeDialog: false,
        pageSn: i.bD.page_sn,
        showScrollToTop: false,
        operateActivityPublicNumber: t(
            t({}, i.bJ.OPERATE_ACTIVITY),
            {},
            {
                id: 4383459
            }
        ),
        growthBenefitRedpacketAmount: '',
        hasFeePrivilege: false,
        groupFeedsFixedFilterVisible: false,
        realTimeData: {
            amountYuan: 0,
            orderUserCnt: 0,
            orderCnt: 0
        },
        freqShowStore: {
            personCenterCollectTip: false
        },
        FREQUENCY_SHOW_KEY: {
            personCenterCollectTip: 'personCenterCollectTip'
        },
        searchStickied: false,
        isLoadCanHelpSell: true,
        commentableIndex: -1,
        captainRankVisible: false,
        viewCaptainRank: false,
        trendType: null,
        prevGmvDiff: '',
        gmv: '',
        gmvNumber: 0,
        nextGmvDiff: '',
        locationPrefix: '',
        showReceiveRightsDialog: false,
        currentUnreceiveType: -1,
        nextLevelGmvDiff: 0,
        hadLockRights: false,
        isCurCoursePrizeMemeber: false,
        personInfoLoading: false,
        newComerTracking: {
            identitySelectPanel: 7067608,
            newcomerBenefitBar: 7067652
        },
        selectedItem: null,
        isProxy: false,
        needAuthPhoneBeforeFinance: false,
        canHelpSellList: [],
        helpSellSwiperList: [],
        swiperTimer: 0,
        hasCaptainRankInit: false,
        hasViewCaptainRankInit: false,
        showSkeletonImg: false,
        markGroupNum: 0,
        markGroupImageList: [],
        swiperTimes: 0,
        showHSProtocolTip: false,
        showRiskCaptainTip: false,
        showCaptainApplyMaterial: false,
        newGoodsIds: i.h6,
        showAdvisorQrcodeModal: false,
        advisorQrcodeUrl: '',
        hideSide: false,
        questionList: [],
        showQuestionModal: false,
        showQuestionnaireIcon: false,
        showRealNameTip: false,
        showRefuseLicenseTips: false,
        showUploadLicenseTips: false,
        banActivityTips: ''
    },
    methods: {
        MA() {
            return this._overWriteGetPersonData().then(() =>
                this.g3().then(() => {
                    this.s({
                        personInfoLoading: false
                    });
                })
            );
        },
        onSignIn: (0, i._)(function () {
            var that = this;
            if (that.$hasSignInTrigger) {
                that.e({
                    title: '信息更新中'
                });
            }
            that.getLocalCacheData();
            that.s({
                isProxy: !!that.$getCurrentProxyUserNo()
            });
            return (0, i.f)(that.MG(), function () {
                that.MA();
                that.pageNumber = 1;
                that.loadRelease();
                that.MB()
                    .then(() => {
                        that.MS();
                    })
                    .catch(() => {
                        that.MS();
                    });
                that.MT();
                that.EV();
                that.Nh();
                that.hf();
                that.hg();
                (0, i.g2)();
                that.queryGrowthBenefit();
                that.zD();
                that.g5();
                that.queryTips();
                that.queryActivityBanner();
                that.loadOwnerOpenedActivityType();
                that.queryMyAdminPerm(false, that.updateAdminPermView.bind(that));
                if ('true' === that.$query.postion_to_activity_list) {
                    setTimeout(() => {
                        that.MW();
                    }, 600);
                }
                that.M2(true);
                that.f();
                that.M7();
                that.checkFrequencyShow();
                that.Nc();
                that.M3();
                that.m3();
                that.initGetHotSellFeedsData();
                that.vK();
            });
        }),
        onSign() {
            this.syncUserInfo = (0, i.bM)(this.syncUserInfo);
            this.Ay = (0, i.t)(this.Ay);
            this.MX = (0, i.bV)(this.MX, 100);
            var e = this.$query.force_proxy_no;
            if (e && this.isFirstLoad) {
                this.isFirstLoad = false;
                return void this.p(e);
            }
            this.bD({
                fontSize: 24,
                maxWidth: 610
            });
            this.MC();
        },
        MB() {
            var that = this;
            return this.$baseRequest({
                url: '/api/ktt_group/activity/top_activity_limit_pop_up_info',
                $c: true
            }).then(
                (0, i._)(function (t) {
                    var {
                        result: { needsPopUp: a, popUpContent: r }
                    } = t;
                    return (0, i.D)(function () {
                        if (a) {
                            return (0, i.f)(
                                that.$showModal({
                                    content: r,
                                    showCancel: false,
                                    confirmText: '我知道了'
                                }),
                                function (t) {
                                    if (t && t.confirm) {
                                        that.$baseRequest({
                                            url: '/api/ktt_group/activity/top_activity_limit_pop_up_confirm'
                                        });
                                    }
                                }
                            );
                        }
                    });
                })
            );
        },
        updateAdminPermView() {
            this.s({
                viewGroupbalance: this.checkPerm('view_groupbalance', false),
                viewMembers: this.checkPerm('view_members', false),
                viewKttRedpacket: this.checkPerm('ktt_redpacket', false),
                viewShopManagement: this.checkPerm('shop_management', false),
                viewCaptainRank: !this.$getCurrentProxyUserNo() || !this.checkPerm('hidden_personal_rank_data', false, true),
                hasViewCaptainRankInit: true,
                viewSupplyInfo: this.checkPerm('jump_supply_act_in_act', false)
            });
            this.an();
        },
        MC: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.h(), function (t) {
                var { isStrictCaptain: i = false, isAcgCapt: a = false } = t;
                var r = !!a;
                that.s({
                    isStrictCaptain: i,
                    isAcgCapt: a,
                    showAcgDataEntry: r
                });
                if (r) {
                    that.hf();
                }
            });
        }),
        queryTips: (0, i._)(function () {
            var that = this;
            return (0, i.G)(
                (0, i.o)(function () {
                    return (0, i.f)(
                        that.$baseRequest(
                            t(
                                t({}, i.gJ),
                                {},
                                {
                                    data: {
                                        page_id: that.pageProperties.page_sn + ''
                                    }
                                }
                            )
                        ),
                        function (t) {
                            var i = false;
                            var a = false;
                            var r = false;
                            var s = false;
                            var n = false;
                            var o = '';
                            var { tipsVos: c = [] } = t || {};
                            var l = [];
                            (c || []).forEach((e) => {
                                var { tipsType: t, content: c } = e;
                                9 === t
                                    ? (i = true)
                                    : 67 === t
                                    ? (a = true)
                                    : 69 === t
                                    ? (r = true)
                                    : 70 === t
                                    ? (n = true)
                                    : 71 === t
                                    ? (s = true)
                                    : 17 === t
                                    ? (o = c)
                                    : l.push(e);
                            });
                            that.s({
                                tipsVos: that.bF(l, 'tipsType'),
                                showRiskCaptainTip: i,
                                showCaptainApplyMaterial: a,
                                showRealNameTip: r,
                                showUploadLicenseTips: n,
                                showRefuseLicenseTips: s,
                                banActivityTips: o
                            });
                        }
                    );
                }, i.q)
            );
        }),
        onShow() {
            var e;
            this.s({
                pageHide: false
            });
            this.$hasShow ||
                this.checkShowProfileDialog({
                    profileScene: 'personCenterOnShow'
                });
            (0, i.g3)(false);
            null === (e = this.updateStoreRedPoint) || void 0 === e || e.call(this);
            if (this.hasShow) {
                this.loadUnhandledMsg();
                this.EV();
                this.g6();
                this.getPersonDataError ? this.MA() : this.g3();
                this.queryMyAdminPerm(true, this.updateAdminPermView.bind(this));
                this.hg();
                this.M7();
                this.Nc();
                this.checkSettingBackCaptainSubscribe();
            }
        },
        onHide() {
            this.s({
                pageHide: true
            });
            this.Ne();
        },
        MD() {},
        onUnload() {
            i.J.cancel(122);
            i.J.cancel('showOrHideActivity');
            i.J.cancel('deleteActivity');
            if (this.MD) {
                this.MD();
            }
            if (this.searchStickyObserverCancel) {
                this.searchStickyObserverCancel();
            }
            this.Ne();
        },
        syncUserInfo: (0, i._)(function () {
            this.$click({
                page_el_sn: 4676643
            });
            return (0, i.f)(
                this.checkShowProfileDialog({
                    profileScene: 'personCenterSync',
                    notCheckNew: true
                }),
                function (e) {
                    2 === e
                        ? (0, i.h)({
                              title: '系统维护中'
                          })
                        : 3 === e &&
                          (0, i.h)({
                              title: '请升级微信版本'
                          });
                }
            );
        }),
        loadUnhandledMsg() {
            var {
                userStatisticData: { userNo: e = '' }
            } = this;
            if (e) {
                (0, i.i7)(e);
            }
        },
        zD() {
            this.MD = i.J.listen(159, this._overWriteGetPersonData.bind(this));
            this.MF();
            this.LM();
            this.ME();
        },
        LM() {
            i.J.listen('deleteActivity', (e) => {
                this.s({
                    releaseList: (this.releaseList || []).filter((t) => t.collectionActivityNo !== e)
                });
            });
        },
        ME() {
            i.J.listen('showOrHideActivity', (e) => {
                var { activityNo: t, isShow: i } = e;
                return this.queryFeedsActivityLabel(t, {
                    isShow: i
                });
            });
        },
        MF() {
            var that = this;
            i.J.cancel(122);
            i.J.listen(
                122,
                (0, i._)(function (a) {
                    var { collectionActivityNo: r } = a;
                    return (0, i.f)(
                        (0, i.gQ)({
                            data: {
                                activityNo: r
                            }
                        }).catch(() => ({
                            result: []
                        })),
                        function (a) {
                            var { result: s = [] } = a;
                            var {
                                isShow: n = false,
                                isShare: o = false,
                                goodsMinPrice: c = 0,
                                goodsMaxPrice: l = 0,
                                title: h = '',
                                displayImageList: u = [],
                                createdAt: p,
                                informType: d = i.gU.INFORM_ALL
                            } = s[0] || {};
                            var v = i.N.price(Math.min(c), 100);
                            var f = i.N.price(Math.max(l), 100);
                            var m = v === f;
                            var _ = m ? v : v + '-' + f;
                            var { releaseList: g } = that;
                            var y = g.findIndex((e) => e.collectionActivityNo === r);
                            var T = (0, i.hc)(p || '');
                            if (y >= 0) {
                                var k = 'releaseList[' + y + '].';
                                that.s(
                                    e(
                                        e(
                                            e(
                                                e(
                                                    e(
                                                        e(e(e({}, k + '.goodsInfo.fmtPrice', _), k + '.goodsInfo.isOnePrice', m), k + '.goodsInfo.displayImageList', u),
                                                        k + '.title',
                                                        h
                                                    ),
                                                    k + '.isShow',
                                                    n
                                                ),
                                                k + '.isShare',
                                                o
                                            ),
                                            k + '.informType',
                                            d
                                        ),
                                        k + '.timeSpan',
                                        T
                                    )
                                );
                            }
                            that.s({
                                showSubscribeDialog: true
                            });
                        }
                    );
                })
            );
        },
        MG: (0, i._)(function () {
            var that = this;
            var { userInfo: a } = that;
            return (0, i.f)(that.$baseRequest(t({}, r)).catch(i.e), function (t) {
                var r = ((t && t.list) || []).map((t) => {
                    var i = {
                        userNo: t.user_no,
                        avatar: t.avatar,
                        nickname: t.nick_name,
                        type: t.type
                    };
                    i.isActive = i.userNo === (that.$getCurrentProxyUserNo() || a.userNo);
                    return i;
                });
                return (0, i.d)(
                    function () {
                        if (r.filter((e) => e.isActive).length <= 0) {
                            return (0, i.A)(i.iC, function () {
                                r.forEach((e) => {
                                    if (1 === e.type) {
                                        e.isActive = true;
                                    }
                                });
                            });
                        }
                    },
                    function () {
                        that.s({
                            proxyList: r
                        });
                    }
                );
            });
        }),
        MH() {
            this.showProxyPanelLock ||
                (this.$click({
                    page_el_sn: 4676644
                }),
                (this.showProxyPanelLock = true),
                this.checkAndRetry(i.al.proxySwitchPanel, {
                    wxIf: 'wxIfProxySwitchPanel',
                    showLoading: true,
                    showError: true,
                    success: () => {
                        this.s({
                            showProxyListPanel: true
                        });
                        this.showProxyPanelLock = false;
                    },
                    fail: () => {
                        this.showProxyPanelLock = false;
                    }
                }));
        },
        vq() {
            this.s({
                showProxyListPanel: false
            });
        },
        handleSet: (0, i._)(function (e) {
            var t;
            var { detail: a } = e;
            var that = this;
            var s = 1 === a.type;
            var { userNo: n, nickname: o, avatar: c } = a;
            that.vq();
            that.s({
                personInfoLoading: true
            });
            that.$showToast({
                title: s ? '身份切换回自己' : '身份切换到' + o + '(管理员)'
            });
            that.Ne();
            return (0, i.f)(
                (0, i.iC)(s ? '' : n, {
                    userNo: n,
                    nickName: o,
                    avatar: c
                }),
                function () {
                    null === (t = that.updateStoreRedPoint) || void 0 === t || t.call(that);
                    that.MC();
                    that.MG();
                }
            );
        }),
        _overWriteGetPersonData() {
            this.MI();
            return this._MJ();
        },
        MI() {
            this.$baseRequest({
                url: '/api/ktt/papeete/data/central/exrcs_info/v3',
                $c: true,
                $e: true
            })
                .then((e) => {
                    var { result: { hasData: t, womLvl: i } = {} } = e;
                    this.s({
                        showKouBei: !!t,
                        kouBeiLevel: i
                    });
                })
                .catch(() => {
                    this.s({
                        showKouBei: false,
                        kouBeiLevel: 0
                    });
                });
        },
        _MJ: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, i.fW),
                            {},
                            {
                                data: {}
                            }
                        )
                    )
                    .then((t) => ((that.getPersonDataError = false), t))
                    .catch((t) => {
                        throw ((that.getPersonDataError = true), t);
                    }),
                function (t) {
                    var a = t.result || {};
                    var r = (0, i.k)(a, 'advisorToastVo.toastImg') || '';
                    Object.prototype.hasOwnProperty.call(a, 'availableBalance') ? (a.availableBalance = i.N.price(a.availableBalance || 0, 100)) : (a.availableBalance = -1);
                    that.b2({
                        activityCategoryStatList: (0, i.k)(a, 'activityCategoryStatList') || [],
                        showCategory: (0, i.k)(a, 'showCategory') || false,
                        onlyDefaultCategory: (0, i.k)(a, 'onlyDefaultCategory') || false
                    });
                    if (that.isProxy) {
                        a.centerMenuMod = i.iQ.CAPTAIN;
                    }
                    that.s({
                        userStatisticData: a,
                        isMySelf: !that.$getCurrentProxyUserNo(),
                        showHSProtocolTip: a.showPactAlarmTips,
                        advisorQrcodeUrl: r
                    });
                    that.loadUnhandledMsg();
                    if ((0, i.k)(a, 'userRoleType') !== i.j1.NONE && (0, i.k)(a, 'showCategory')) {
                        that.$impr({
                            page_el_sn: 7025685
                        });
                    }
                }
            );
        }),
        EV: (0, i._)(function () {
            var that = this;
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        return (0, i.f)(that.$baseRequest(i.hb), function (t) {
                            var a = t.result || {};
                            var { expiringBudgetAmount: r } = a;
                            that.s({
                                expiringBudgetAmount: r,
                                expiringBudgetAmountYuan: i.N.price(r, 100)
                            });
                        });
                    },
                    function (t) {
                        if (t && 35013 === t.errorCode) {
                            that.s({
                                displaySubsidy: false
                            });
                        }
                    }
                )
            );
        }),
        MK() {
            (0, i.O)({
                url: i.L.redPacket
            });
        },
        ML(e) {
            var { type: t } = (0, i.g)(e);
            this.s({
                searchType: t
            });
        },
        handleSearch(e) {
            var { value: t = '' } = (0, i.g)(e);
            this.$click({
                page_el_sn: 7331188
            });
            this.s({
                searchValue: t
            });
            this.initRelease();
        },
        initRelease(e, t) {
            if (void 0 === e) {
                e = true;
            }
            var i = {
                isFinishLoading: false
            };
            e ? ((this.pageNumber = 1), (i.releaseList = []), (i.showSkeletonImg = true)) : (this.pageNumber = t || 1);
            this.s(i);
            if (e) {
                this.handleTabScroll();
            }
            this.loadRelease();
        },
        loadRelease: (0, i._)(function () {
            var that = this;
            var { releaseList: a = [], isLoading: r, searchValue: s, activityTabType: n, openedActivityType: o, activityCategory: c, searchType: l } = that;
            if (l === i.j3.goodsId && s) that.MM();
            else if (!r) {
                that.s({
                    isLoading: true,
                    loadMoreError: false
                });
                (0, i.i)({
                    title: '加载中',
                    mask: true,
                    delay: 1000
                });
                var h = that.pageNumber;
                return (0, i.o)(
                    function () {
                        var r = {};
                        if (that.groupFeedsFixedFilterVisible && -122 !== o) {
                            Object.assign(r, {
                                opened_activity_type: o
                            });
                        }
                        that.currentProxyUserNo = that.$getCurrentProxyUserNo();
                        return (0, i.f)(
                            (0, i.ga)({
                                data: t(
                                    t(
                                        {
                                            page_number: that.pageNumber,
                                            page_size: 10,
                                            query_type: n,
                                            keyword: s || '',
                                            activity_category: c >= 0 ? c : void 0
                                        },
                                        r
                                    ),
                                    {},
                                    {
                                        referral: i.g9.personalCenter,
                                        need_comment_status: true
                                    }
                                )
                            }),
                            function (r) {
                                var s = that.$getCurrentProxyUserNo();
                                if (that.currentProxyUserNo === s) {
                                    var { total: n = 0, activityFeeds: o } = r.result || {};
                                    var c = ((o || []).map(i.fV) || []).map((e) =>
                                        t(
                                            t({}, e),
                                            {},
                                            {
                                                pageNo: h
                                            }
                                        )
                                    );
                                    that.M_(c);
                                    var l = {};
                                    l.totalFeedsCount = n;
                                    l.isFinishLoading = true;
                                    l.hasMore = c.length > 0;
                                    l.isLoading = false;
                                    (0, i.j)();
                                    if (c.length) {
                                        that.pageNumber++;
                                    }
                                    l.releaseList = (1 === h ? [] : a.slice(0, 10 * (h - 1))).concat(c);
                                    l.commentableIndex = l.releaseList.findIndex((e) => e.parentSupplyActivityNo && !e.commented);
                                    that.s(l, () => {
                                        that.$eventChannel.once(16, () => {
                                            that.MW();
                                        });
                                        i.J.cancel(16);
                                    });
                                }
                            }
                        );
                    },
                    function () {
                        (0, i.h)({
                            title: '网络异常，请稍后重试',
                            icon: 'none'
                        });
                        that.s({
                            isLoading: false,
                            loadMoreError: true,
                            isFinishLoading: true
                        });
                        (0, i.j)();
                    }
                );
            }
        }),
        MM: (0, i._)(function () {
            var that = this;
            var { searchValue: t } = that;
            that.s({
                hasMore: false
            });
            that.$showLoading({
                title: '加载中'
            });
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_feeds/query_for_personal_center_by_goods_old',
                        $c: true,
                        $e: true,
                        data: {
                            goods_id: t
                        }
                    })
                    .catch(i.e),
                function (t) {
                    that.$hideLoading();
                    var { activityFeeds: a } = (null == t ? void 0 : t.result) || {};
                    var r = (a || []).map(i.fV);
                    that.s({
                        releaseList: r,
                        isFinishLoading: true
                    });
                }
            );
        }),
        Ay: (0, i._)(function (e) {
            var that = this;
            var { isMoveUp: r, index: s } = (0, i.g)(e);
            var { releaseList: n = [] } = that;
            var o = {};
            var c = -1;
            var l = -1;
            (0, i.aF)(() => {
                c = r ? s : s + 1;
                l = r ? s - 1 : s;
                Object.assign(o, {
                    toUpActivityNo: n[c].collectionActivityNo,
                    toDownActivityNo: n[l].collectionActivityNo
                });
            }, void 0);
            if (o.toUpActivityNo && o.toDownActivityNo) {
                return (0, i.f)(
                    (function (e) {
                        if (void 0 === e) {
                            e = {};
                        }
                        return (0, i.b)(
                            t(
                                {
                                    url: '/api/ktt_group/activity_operate/up_or_down',
                                    $s: true,
                                    $c: true
                                },
                                e
                            )
                        );
                    })({
                        data: o
                    }).catch(i.e),
                    function (e) {
                        if (e && e.success) {
                            [n[c], n[l]] = [n[l], n[c]];
                            (0, i.h)({
                                title: '操作成功'
                            });
                            that.s({
                                releaseList: n
                            });
                        }
                    }
                );
            }
        }),
        handleClick(e) {
            var { id: t, no: a, isCoronaGroup: r } = (0, i.g)(e);
            if (a) {
                this.$addNextShowCallback(() => {
                    this.updateActivityStatus(a);
                });
                (0, i.O)({
                    url: r ? i.L.signUpCheckout : i.L.chainDetail,
                    params: {
                        collection_activity_no: a,
                        goods_id: t
                    }
                });
            }
        },
        jumpToWithdraw() {
            this.$click({
                page_el_sn: 4676646
            });
            ((this.userStatisticData || {}).availableBalance || -1) < 0
                ? (0, i.h)({
                      title: '无权限，请联系团长开通',
                      icon: 'none'
                  })
                : (0, i.O)({
                      url: i.L.finance
                  });
        },
        MN() {
            var { userStatisticData: e } = this;
            this.$click({
                page_el_sn: 4676645
            });
            if (e.userNo) {
                (0, i.O)({
                    url: i.L.captain,
                    params: {
                        user_no: e.userNo
                    }
                });
            }
        },
        myGroupMember() {
            this.$click({
                page_el_sn: 4676647
            });
            this.viewMembers
                ? (0, i.O)({
                      url: i.L.myGroupMember,
                      params: {
                          total: this.userStatisticData.followerCount
                      }
                  })
                : (0, i.h)({
                      title: '无权限，请联系团长开通',
                      icon: 'none'
                  });
        },
        MO() {
            this.s({
                orderListVisible: true
            });
        },
        MP() {
            this.s({
                orderListVisible: false
            });
        },
        onPullDownRefresh() {
            var that = this;
            this.pageNumber = 1;
            this.e({
                title: '信息更新中'
            });
            this.s(
                {
                    hasMore: true,
                    searchValue: '',
                    isFinishLoading: false,
                    activityCategory: -1,
                    categoryName: '全部分类',
                    showGroupCatePanel: false
                },
                (0, i._)(function () {
                    return (0, i.f)(that.MG(), function () {
                        that.g3();
                        that.loadRelease();
                        that._overWriteGetPersonData();
                        that.queryTips();
                        that.EV();
                        that.Nh();
                        that.queryActivityBanner();
                        that.hf();
                        that.hg();
                        that.queryGrowthBenefit();
                        setTimeout(() => {
                            uni.stopPullDownRefresh();
                            that.f();
                        });
                        that.queryMyAdminPerm(true, that.updateAdminPermView.bind(that));
                        that.M2();
                        that.M7();
                        that.M3();
                    });
                })
            );
        },
        MQ() {
            this.s({
                lookMore: true
            });
        },
        MR() {
            this.s({
                lookMore: false
            });
        },
        jumpToFreeService() {
            if (this.checkPerm('service_charges')) {
                (0, i.T)({
                    pageName: 'ktt_free_charge'
                });
            }
        },
        handleShare: (0, i._)(function (e) {
            var that = this;
            var { activityNo: r } = e.detail;
            var { item: s } = e.target.dataset;
            that.s({
                selectedItem: s,
                guideType: r
            });
            var n = (0, i.k)(s, 'isCoronaGroup');
            var o = (0, i.k)(s, 'subActivityType');
            var c = {
                showEntry: true,
                activityNo: r,
                userNo: s.ownerUserNo || ''
            };
            var l = that.getRefShareSrc(e);
            var h = {
                shareScene: n ? 63 : 9,
                path: n ? i.L.signUpCheckout : i.L.activity,
                collectionActivityNo: r,
                params: t(
                    t({}, that.k()),
                    {},
                    {
                        _x_group_user_no: that.$getCurrentProxyUserNo() || that.userInfo.userNo || '',
                        collectionActivityNo: r,
                        _x_ref_share_src: l
                    }
                )
            };
            var u = t(
                t({}, h),
                {},
                {
                    subActivityType: o
                }
            );
            that.$showLoading({
                delay: 500
            });
            return (0, i.f)(
                that.$prepareShare(
                    {
                        cardMsgFromServer: h
                    },
                    r
                ),
                function (e) {
                    that.$hideLoading();
                    var { nextMessage: i } = e;
                    u = t(t({}, u), i);
                    that.s({
                        showShare: true,
                        shareParams: u,
                        shareRelateInfo: c,
                        subActivityType: o
                    });
                    that.scene = 9;
                }
            );
        }),
        hideShare() {
            this.s({
                showShare: false,
                shareRelateInfo: {}
            });
        },
        getRefShareSrc(e) {
            if (void 0 === e) {
                e = {};
            }
            var { shareWay: t = '' } = (0, i.g)(e);
            var a = t || 'card';
            return (0, i.k)(this, 'pageProperties.page_sn') + '_sharepanelsupportpreview_' + a;
        },
        showShareImage: (0, i._)(function (e) {
            var t;
            var that = this;
            var { collection_activity_no: r } = (0, i.g)(e);
            return (0, i.f)(
                that.$prepareShare(
                    {
                        posterMsgFromServer: {
                            shareScene: 9,
                            path: i.L.index,
                            collectionActivityNo: r,
                            params: {
                                collectionActivityNo: r
                            }
                        }
                    },
                    r
                ),
                function (e) {
                    that.s({
                        showShareImage: true,
                        shareImage: {
                            url: null === (t = null == e ? void 0 : e.nextPoster) || void 0 === t ? void 0 : t.imageUrl
                        }
                    });
                }
            );
        }),
        closeShareImage() {
            this.s({
                showShareImage: false
            });
        },
        onShareAppMessage(e) {
            var { selectedItem: a, $shareInfoMessageMap: r } = this || {};
            var s = (0, i.k)(a, 'isCoronaGroup');
            var n = (0, i.k)(a, 'displayImageList.0.picUrl');
            var o = (0, i.k)(r, (null == a ? void 0 : a.activityNo) + '.wxActivityId');
            (0, i.g3)(!!o, o);
            var { type: c = null == a ? void 0 : a.activityNo } = (0, i.g)(e);
            var l = this.getRefShareSrc(e);
            return 9 === c
                ? this.$share({
                      type: c,
                      extUrlParams: {
                          _x_ref_share_src: (0, i.k)(this, 'pageProperties.page_sn') + '_sharepanelc_card'
                      }
                  })
                : this.$share({
                      type: c,
                      extUrlParams: {
                          _x_ref_share_src: l
                      },
                      defaultShareInfo: {
                          title: null == a ? void 0 : a.title,
                          path: s ? i.L.signUpCheckout : i.L.activity,
                          imageUrl: n || i.et,
                          params: t(
                              t({}, this.k()),
                              {},
                              {
                                  collection_activity_no: (null == a ? void 0 : a.activityNo) || '',
                                  _x_ref_share_src: l,
                                  _x_group_user_no: this.$getCurrentProxyUserNo() || this.userInfo.userNo || ''
                              }
                          )
                      }
                  });
        },
        MS: (0, i._)(function () {
            var e = false;
            var that = this;
            var { auth_phone_user_no: a } = that.$query;
            delete that.$query.auth_phone_user_no;
            return (0, i.d)(
                function () {
                    if (a) {
                        return (0, i.cf)(a)
                            ? (0, i.f)(that.checkAuthPhone(), function (i) {
                                  i
                                      ? that.$showToast({
                                            title: '已授权'
                                        })
                                      : (e = true);
                              })
                            : (0, i.f)(
                                  that
                                      .$baseRequest({
                                          url: '/api/ktt_gateway/user/base_info/scene/query',
                                          $e: true,
                                          noNeedProxy: true,
                                          data: {
                                              user_no: a,
                                              scene: 'AUTH_CONTACT_PROXY'
                                          }
                                      })
                                      .catch(i.e),
                                  function (e) {
                                      var { result: { nickname: i = '' } = {} } = e || {};
                                      if (i) {
                                          that.$showToast({
                                              title: '当前非正确账号授权，请使用' + i + '账号扫码授权',
                                              duration: 3000
                                          });
                                      }
                                  }
                              );
                    }
                },
                function (a) {
                    return e
                        ? a
                        : (0, i.f)(that.checkAddSupplyGroupSubscribeDialog(), function () {
                              that.aC('facePopup');
                          });
                }
            );
        }),
        recoverActivity: (0, i._)(function () {
            var that = this;
            var { operateActivityInfo: a } = that;
            var { activityNo: r } = a;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, i.ha),
                            {},
                            {
                                data: {
                                    collection_activity_no: r
                                }
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    if (t && t.result) {
                        (0, i.h)({
                            title: '恢复团成功',
                            icon: 'none'
                        });
                        that._filterSetData(r);
                    }
                }
            );
        }),
        doRealDeleteActivity: (0, i._)(function () {
            var that = this;
            that.$click({
                page_el_sn: i.j5.realDelete
            });
            return (0, i.f)(
                (0, i.eQ)({
                    content: '确定永久删除该团购活动？',
                    cancelText: '取消',
                    confirmText: '确定'
                }),
                function (r) {
                    if (r.confirm) {
                        var { operateActivityInfo: s } = that;
                        var { activityNo: n } = s;
                        return (0, i.f)(
                            that.$baseRequest(
                                t(
                                    t({}, a),
                                    {},
                                    {
                                        data: {
                                            activityNo: n
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                if (t.success) {
                                    (0, i.h)({
                                        title: '删除成功'
                                    });
                                    that._filterSetData(n);
                                }
                            }
                        );
                    }
                }
            );
        }),
        showOrHideActivity(e) {
            var { operateActivityInfo: t } = this;
            var { activityNo: a = '' } = t;
            this.d4(i.hj, a, e).then(() => {
                this.queryFeedsActivityLabel(a, {
                    isShow: e
                });
            });
        },
        afterTopOperation(e, t) {
            if (e) {
                this.MW();
            }
            this.initRelease(!!e, t);
        },
        MT: (0, i._)(function () {
            var that = this;
            var { activityTabType: a } = that;
            return (0, i.f)(that.$baseRequest(s).catch(i.e), function (i) {
                var r = ((i || {}).result || {}).tabList || [];
                that.s({
                    activityTabList: r.map((e) =>
                        t(
                            {
                                isActive: e.queryType === a
                            },
                            e
                        )
                    )
                });
            });
        }),
        onTabSelect(e) {
            var that = this;
            var { activityTabList: a = [] } = this;
            var { type: r, openedActivityType: s } = (0, i.g)(e);
            if (void 0 !== r) {
                a.forEach((e) => {
                    e.isActive = e.queryType === r;
                });
            }
            this.pageNumber = 1;
            this.handleTabScroll();
            this.s(
                {
                    activityTabType: void 0 === r ? this.activityTabType : r,
                    openedActivityType: void 0 === s ? this.openedActivityType : s,
                    releaseList: [],
                    isFinishLoading: false,
                    activityTabList: a,
                    showSkeletonImg: true
                },
                (0, i._)(function () {
                    return (0, i.a8)(that.loadRelease());
                })
            );
        },
        changeTabType(e) {
            var t = this.zpSelectComponent('#actTab');
            if (t) {
                t.changeTabType(e);
            }
        },
        getActiveActivityTab() {
            var { activityTabType: e, activityTabList: t = [] } = this;
            return t.find((t) => e === t.queryType) || {};
        },
        MU: (0, i._)(function () {
            var that = this;
            that.$click({
                page_el_sn: 2531872
            });
            return (0, i.f)(
                that.checkShowProfileDialog({
                    profileScene: 'navMyGroup'
                }),
                function (t) {
                    if (0 !== t) {
                        var { followingCount: a } = that;
                        (0, i.O)({
                            url: i.L.myJoinGroup,
                            params: {
                                following_count: a
                            }
                        });
                    }
                }
            );
        }),
        MV() {
            if (this.$gray.canShowBackdoor && !this.navigatingBackdoor && (this.avatarTapCnt || (this.avatarTapCnt = 0), this.avatarTapCnt++, this.avatarTapCnt >= 10)) {
                this.navigatingBackdoor = true;
                var e = () => {
                    this.navigatingBackdoor = false;
                    this.avatarTapCnt = 0;
                };
                (0, i.O)({
                    url: i.L.backdoor,
                    success: e,
                    fail: e
                });
            }
        },
        scrollToTop() {
            uni.pageScrollTo({
                scrollTop: 0
            });
        },
        MW() {
            (0, i.gi)(this, '.activity-container', {
                skipNavBar: true
            });
        },
        onPageScroll(e) {
            var { scrollTop: t } = e;
            this.MX(t);
            var { advisorQrcodeUrl: i, hideSide: a } = this;
            if (i) {
                a ||
                    this.s({
                        hideSide: true
                    });
                if (this.scrollTimer) {
                    clearTimeout(this.scrollTimer);
                }
                this.scrollTimer = setTimeout(() => {
                    this.s({
                        hideSide: false
                    });
                }, 2000);
            }
        },
        MX(e) {
            var t = e >= 1800;
            if (t !== this.showScrollToTop) {
                this.s({
                    showScrollToTop: t
                });
            }
        },
        handleToMall() {
            var { personInfoLoading: e } = this;
            if (!e) {
                this.$click({
                    page_el_sn: 4676650
                });
                if (this.viewShopManagement) {
                    var {
                        userStatisticData: { nickName: t, avatar: a, shopStatus: { activityNo: r, shopOpenStatus: s } = {} }
                    } = this;
                    this._onClickOperateItem({
                        menuId: i.iB.PERSONAL_MALL_ENTRY
                    });
                    s
                        ? r
                            ? (0, i.O)({
                                  url: i.L.mallHome,
                                  params: {
                                      collection_activity_no: r
                                  }
                              })
                            : (this.$addNextShowCallback(() => {
                                  this._overWriteGetPersonData();
                              }),
                              (0, i.O)({
                                  url: i.L.mallSetting,
                                  params: {
                                      nick_name: t,
                                      avatar: a
                                  }
                              }))
                        : (0, i.h)({
                              title: '您暂无该功能体验权限'
                          });
                } else {
                    (0, i.h)({
                        title: '无权限，请联系团长开通',
                        icon: 'none'
                    });
                }
            }
        },
        closeSubscribeDialog() {
            this.s({
                showSubscribeDialog: false
            });
        },
        MY() {
            this.$addNextShowCallback(() => {
                this.queryGrowthBenefit();
            });
            this.$click({
                page_el_sn: 4482164
            });
            (0, i.O)({
                url: i.L.growthBenefit
            });
        },
        queryGrowthBenefit() {
            (0, i.h3)()
                .then((e) => {
                    var { hasDetailEntry: t, newbieStage: a } = e || {};
                    var { hasFeePrivilege: r, totalRedPackAmount: s } = a || {};
                    this.s({
                        hasFeePrivilege: r,
                        hasGrowthBenefitEntry: t,
                        growthBenefitRedpacketAmount: s ? i.N.price(s || 0, 100) : ''
                    });
                })
                .catch(i.e);
        },
        MZ() {
            this.$impr({
                page_el_sn: 4676649
            });
        },
        M0() {
            this.$impr({
                page_el_sn: 4676642
            });
        },
        loadOwnerOpenedActivityType: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                (0, i.gF)({
                    data: {
                        queryOpenedTypeList: [-1, 3]
                    }
                }).catch(i.e),
                function (t) {
                    if (t && t.success) {
                        var { hadOpenedTypeList: i = [] } = t.result || {};
                        that.s({
                            groupFeedsFixedFilterVisible: i.every((e) => e)
                        });
                    }
                }
            );
        }),
        M1() {
            var e;
            var t;
            var { redPointMap: a, showAcgDataEntry: r } = this;
            this.$click({
                page_el_sn: 4590216
            });
            r
                ? (0, i.T)({
                      pageName: 'ktt_data_center',
                      params: {
                          is_acg_data: 1
                      }
                  })
                : (null === (e = null == a ? void 0 : a[i.iB.DATA_CENTER_NEW]) || void 0 === e ? void 0 : e.value) &&
                  (null === (t = null == a ? void 0 : a[i.iB.DATA_CENTER_NEW]) || void 0 === t ? void 0 : t.jumpUrl)
                ? (this._onClickOperateItem({
                      menuId: i.iB.DATA_CENTER_NEW
                  }),
                  (0, i.O)({
                      url: a[i.iB.DATA_CENTER_NEW].jumpUrl
                  }))
                : (0, i.T)({
                      pageName: 'ktt_data_center'
                  });
        },
        M2(e) {
            if (void 0 === e) {
                e = false;
            }
            this.cC(e);
            this.s({
                isLoadCanHelpSell: true
            });
            this.$baseRequest({
                url: '/api/ktt_rec/help_sell/rec_feeds/personal_homepage_entrance_help_sell',
                $c: true,
                $e: true,
                data: {
                    page_size: 20,
                    page_number: 1,
                    exclude_not_free_and_zero_commission: true,
                    from_help_sell_entrance: true
                }
            }).then((e) => {
                var {
                    result: { feedList: a = [] }
                } = e;
                var r = a.map((e) => {
                    var {
                        helpSellEntranceTagLabel: a = '',
                        activityInfo: {
                            displayImageList: r = [],
                            goodsMaxCommissionPrice: s,
                            activityNo: n,
                            supplyTypeList: o = [],
                            title: c,
                            feedGoodsList: l = [],
                            showLabelVo: h
                        }
                    } = e;
                    var u = l[0] || {};
                    return {
                        goodsPic: r[0] || {
                            picUrl: T
                        },
                        activityNo: n,
                        goodsMaxCommissionPriceYuan: i.N.price(s, 100),
                        isFreePricing: Array.isArray(o) && o.includes(i.j4.DISTRIBUTION_FREE_PRICING),
                        goodsMaxCommissionPrice: s,
                        activityTitle: c,
                        feedGoodsInfo: t(
                            t({}, u),
                            {},
                            {
                                goodsCover: u.goodsCover || T
                            }
                        ),
                        helpSellEntranceTagLabel: a,
                        showLabelVo: h
                    };
                });
                this.s({
                    canHelpSellList: r,
                    isLoadCanHelpSell: false
                });
            });
        },
        swiperChange() {
            var { swiperTimes: e } = this;
            this.s({
                swiperTimes: e + 1
            });
            if ((e + 1) % 2 == 0) {
                this.m3();
            }
        },
        m3() {
            var e = [Math.floor(500 * Math.random() + 500), Math.floor(300 * Math.random() + 200), Math.floor(5 * Math.random() + 1)];
            var t = [e[0] + '人在1秒前开团', e[1] + '人在' + e[2] + '秒前上新团购'];
            this.s({
                helpSellSwiperList: t
            });
        },
        M3: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_rec/rec_feeds/query_personal_center_supply_chain_resource_pool_feeds',
                        $c: true,
                        $e: true,
                        data: {
                            page_size: 20
                        }
                    })
                    .catch(i.e),
                function (t) {
                    t = t || {};
                    var { dataList: i = [] } = t.result || {};
                    var a = (i || []).map((e) => ({
                        goodsPic: e.brandPicture,
                        helpSellNum: e.helpSellActivityNumStr
                    }));
                    that.s({
                        officeGoodsList: a.slice(0, 8)
                    });
                }
            );
        }),
        M4(e) {
            var t;
            var a;
            this.$click({
                page_el_sn: 5144510
            });
            (0, i.O)({
                url: i.L.helpSellActivity,
                params: {
                    from_help_sell_entrance_activity_no:
                        (null === (a = null === (t = e.currentTarget) || void 0 === t ? void 0 : t.dataset) || void 0 === a ? void 0 : a.activityno) || ''
                }
            });
        },
        M5() {
            (0, i.O)({
                url: i.L.officeGoodsLibrary
            });
        },
        M6() {
            this.$impr({
                page_el_sn: 5144510
            });
        },
        M7() {
            this.limitedRightComponent || (this.limitedRightComponent = this.zpSelectComponent('#limitedRight'));
            if (this.limitedRightComponent) {
                this.limitedRightComponent.initData();
            }
        },
        stickySearchObserve() {
            this.searchStickyObserverCancel = (0, i.gR)({
                target: '.search-view-container',
                context: this,
                slideIn: () => {
                    this.s({
                        searchStickied: false
                    });
                },
                slideOut: () => {
                    this.s({
                        searchStickied: true
                    });
                }
            });
        },
        M8(e) {
            var { currentUnreceiveType: t = -1, nextLevelGmvDiff: i, hadLockRights: a } = e.detail;
            if (t > 0) {
                this.s({
                    showReceiveRightsDialog: true,
                    currentUnreceiveType: t,
                    nextLevelGmvDiff: i,
                    hadLockRights: a
                });
            }
        },
        M9: (0, i._)(function () {
            var that = this;
            that.$click({
                page_el_sn: 5519520
            });
            var { userStatisticData: t = {} } = that;
            var a = t.centerMenuMod === i.iQ.CUSTOMER ? i.iQ.CAPTAIN : i.iQ.CUSTOMER;
            return (0, i.f)(
                (0, i.ct)({
                    data: {
                        centerMenuMod: a
                    }
                }).catch(i.e),
                function (t) {
                    if (t) {
                        if (a === i.iQ.CUSTOMER) {
                            that.initGetHotSellFeedsData();
                        }
                        return (0, i.f)(that.MA(), function () {
                            that.vK();
                            that.$showToast({
                                title: '切换成功'
                            });
                        });
                    }
                }
            );
        }),
        M_(e) {
            var { is_from_growth_progress: t } = this.$query;
            if (t) {
                e.forEach((e) => {
                    if (this.showGuideShareTips) {
                        e.showGuideShareTips = true;
                        this.showGuideShareTips = false;
                    }
                });
            }
        },
        handleTabScroll: (0, i._)(function () {
            var that = this;
            var { searchType: t } = that;
            if (t !== i.j3.goodsId) {
                return (0, i.f)(
                    (0, i.eW)({
                        $this: that,
                        selector: '.sticky-act-tab',
                        field: 'top'
                    }),
                    function (t) {
                        var a = t - that.kttHeader.navBarHeight;
                        return (0, i.D)(function () {
                            if (a <= 0) {
                                return (0, i.f)((0, i.dL)(that, '#activity-container'), function (t) {
                                    uni.pageScrollTo({
                                        duration: 0,
                                        scrollTop: t - that.kttHeader.navBarHeight + 2
                                    });
                                });
                            }
                        });
                    }
                );
            }
        }),
        goToCargoGrade() {
            this.$addNextShowCallback(() => {
                i.J.listenOnce('updateCargoLevel', (e) => {
                    var t = e.level;
                    if (t !== (0, i.k)(this, 'userStatisticData.curLevel.level')) {
                        this.s({
                            'userStatisticData.curLevel.level': t
                        });
                    }
                });
            });
            (0, i.O)({
                url: i.L.cargoGrade
            });
        },
        Na() {
            (0, i.T)({
                pageName: 'ktt_invite_income_center'
            });
        },
        Nb() {
            (0, i.T)({
                pageName: 'ktt_invite_relationship'
            });
        },
        BE(e) {
            this.queryMyAdminPerm(true, () => {
                this.checkPerm('view_praise_info', false)
                    ? (this.standardLogClick(e),
                      (0, i.T)({
                          pageName: 'ktt_help_sell_word_of_mouth',
                          params: {
                              scene: 'person_center'
                          }
                      }))
                    : this.$showToast({
                          title: '暂无帮卖口碑数据权限'
                      });
            });
        },
        Nc() {
            if (!this.$getCurrentProxyUserNo()) {
                var e = (0, i.cx)() || {};
                var { hasAccount: t = true, needAuthContact: a = false } = e;
                var r = !t || a;
                if (r && !this.needAuthPhoneBeforeFinance) {
                    this.$info({
                        msg: 'needAuthPhoneBeforeFinance'
                    });
                }
                this.s({
                    needAuthPhoneBeforeFinance: r
                });
            }
        },
        Nd: (0, i._)(function (e) {
            var that = this;
            that.K(e, i.ca.PC);
            return (0, i.f)(that.F(e), function (e) {
                if (e) {
                    that.s({
                        needAuthPhoneBeforeFinance: false
                    });
                    that.jumpToWithdraw();
                }
            });
        }),
        Ne() {
            var e;
            this._as(
                '116',
                [
                    'activityBanners',
                    'userStatisticData',
                    'proxyList',
                    'hasHelpSellManager',
                    'hasHelpSellActEnter',
                    'hasTodayStarActEnter',
                    'hasDataCenterEntry',
                    'canHelpSellList',
                    'menuList',
                    'welfareMenuList',
                    'activityTabList',
                    'hasCaptainRankInit',
                    'hasViewCaptainRankInit',
                    'rankResultNo',
                    'rankResultStr',
                    'trendType',
                    'differenceCompareToLastMonthNo',
                    'differenceCompareToLastMonthStr',
                    'locationPrefix',
                    'prevGmvDiff',
                    'nextGmvDiff',
                    'captainRankVisible',
                    'viewCaptainRank',
                    'hasOfficeGoodsLibrary',
                    'officeGoodsList'
                ],
                {
                    ownerUserNo: null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$getCurrentUserNo()
                }
            );
        },
        getLocalCacheData() {
            var e;
            var i = this._at('116');
            if (i) {
                var a = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$getCurrentUserNo();
                a && (null == i ? void 0 : i.ownerUserNo) === a ? this.s(t({}, i.renderCache)) : this._au('116');
            }
        },
        hideSkeletonImg() {
            this.s({
                hideSkeletonImg: false
            });
        },
        Nf() {
            this.$addNextShowCallback(() => {
                this.Nh();
            });
            (0, i.O)({
                url: i.L.continueHelpSell,
                params: {
                    is_mark_group: 1
                }
            });
        },
        Ng() {
            (0, i.O)({
                url: i.L.continueHelpSell
            });
        },
        Nh: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_feeds/query_mark_group_entry',
                        $s: true,
                        $c: true,
                        $e: true
                    })
                    .catch(i.e),
                function (t) {
                    if (null == t ? void 0 : t.result) {
                        var { markGroupNum: i, imageList: a } = t.result;
                        that.s({
                            markGroupNum: i,
                            markGroupImageList: a
                        });
                    }
                }
            );
        }),
        markActivity: (0, i._)(function (e) {
            var that = this;
            var { operateActivityInfo: a = {} } = that;
            var { activityNo: r } = a;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_operate/mark',
                        $s: true,
                        $c: true,
                        data: {
                            activityNo: r,
                            mark: e
                        }
                    })
                    .catch(i.e),
                function (a) {
                    return (0, i.D)(function () {
                        if (null == a ? void 0 : a.success) {
                            that.$showToast({
                                title: e > 0 ? '标记成功' : '取消成功'
                            });
                            if (r) {
                                that.queryFeedsActivityLabel(r, {
                                    groupMark: e
                                });
                            }
                            return (0, i.f)((0, i.cP)(1500), function () {
                                that.Nh();
                            });
                        }
                    });
                }
            );
        }),
        rB() {
            (0, i.a5)(i.a6.ktt_helpsell);
        },
        Dc: (0, i._)(function () {
            var that = this;
            that.$showLoading();
            return (0, i.d)(
                function () {
                    return that.$getCurrentProxyUserNo()
                        ? (0, i.a8)(
                              (0, i.aa)({
                                  protocols: [i.a6.ktt_helpsell]
                              })
                          )
                        : (0, i.a8)(
                              (0, i.a9)({
                                  protocols: [i.a6.ktt_helpsell]
                              })
                          );
                },
                function () {
                    that.$hideLoading();
                    that.$showToast({
                        title: '签署成功'
                    });
                    that.s({
                        showHSProtocolTip: false
                    });
                }
            );
        }),
        riskCaptainReview() {
            (0, i.O)({
                url: i.L.riskCaptainReview
            });
        },
        Ni() {
            (0, i.O)({
                url: i.L.todayStarCaptains
            });
        },
        Nj() {
            this.$click({
                page_el_sn: 8711859
            });
            this.$addNextShowCallback(() => {
                this.queryTips();
            });
            (0, i.O)({
                url: i.L.riskCaptainReview,
                params: {
                    is_manual_review: 1
                }
            });
        },
        Nk() {
            var { showAdvisorQrcodeModal: e } = this;
            this.s({
                showAdvisorQrcodeModal: !e
            });
        },
        initGetHotSellFeedsData() {
            var { hasOrder: e, isStrictCaptain: t } = this.userInfo;
            t || e || (this.br().reset(), this.bs());
        },
        navToGroupByEvent(e) {
            var { activityNo: t, displayType: a } = (0, i.g)(e);
            (0, i.bK)(t, {
                displayType: a,
                activityParams: {
                    _x_rec_universal_src: '107'
                }
            });
        },
        Nl() {
            var { userStatisticData: e = {} } = this;
            var t = e.centerMenuMod === i.iQ.CUSTOMER ? i.iQ.CAPTAIN : i.iQ.CUSTOMER;
            if (t === i.iQ.CUSTOMER) {
                (0, i.O)({
                    url: i.L.newComerResearch
                });
            }
            if (t === i.iQ.CAPTAIN) {
                this.s({
                    showQuestionModal: true
                });
            }
        },
        Nm() {
            this.s({
                showQuestionModal: false
            });
        },
        vK() {
            var { userStatisticData: e = {} } = this;
            var t = e.centerMenuMod === i.iQ.CUSTOMER ? 7 : 6;
            this.$baseRequest({
                url: '/api/ktt_gateway/user/new_user/questionnaire/query/v2',
                $c: true,
                $s: true,
                data: {
                    scene: t
                }
            }).then((e) => {
                var { result: i = {} } = e || {};
                var { isFinished: a, questionnaire: r = {}, taskStatus: s } = i;
                var { questions: n = [] } = r;
                this.s({
                    showQuestionnaireIcon: 6 === t ? !a && 3 === s : !a,
                    questionList: n
                });
            });
        },
        Nn() {
            return this.queryActivityBanner();
        },
        No() {
            (0, i.O)({
                url: i.L.finance,
                params: {
                    show_auth_modal: 1
                }
            });
        },
        Np() {
            (0, i.O)({
                url: i.L.authBusinessLicenseList,
                params: {
                    active_Id: 3
                }
            });
        },
        Nq() {
            (0, i.O)({
                url: i.L.addOrEditLicense
            });
        },
        handleToViolationList() {
            (0, i.T)({
                pageName: 'ktt_violation_list'
            });
        }
    }
});
</script>
<style>
@import '@/d/i/a.css';
</style>
