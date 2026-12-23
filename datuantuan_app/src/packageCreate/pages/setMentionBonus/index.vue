<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <v class="aiy">
                <v @tap.native="gotoSelectMentionSites" class="ari">
                    <text class="bfw">选择{{ nickname }}</text>
                    <v class="dym">
                        <text class="cyy" v-if="collectionSiteList.length">已选择{{ collectionSiteList.length }}个</text>
                        <text class="dps" v-else>未选择</text>
                        <v class="d"></v>
                    </v>
                </v>
                <v class="ecq" v-if="showExplain">
                    <v class="ecr">
                        <v class="explain-left">
                            <v>添加{{ nickname }}说明</v>
                            <v class="m2">团员下单时可见，如“满20份起送”</v>
                        </v>
                        <switch disabled @tap="handleSwitchUseExplain" :checked="useExplain" color="#07C160" data-path="useExplain" type="switch" v-if="!isNearbyGroup"></switch>
                    </v>
                    <v class="ecs" v-if="useExplain">
                        <s @loadMore="loadMentionData" :hasMore="mentionHasMore && (isExpended || mentionInfoList.length < 3)" noMoreText="" :rootMargin="200">
                            <v class="ect" v-if="isExpended || index < 3" v-for="(item, index) in mentionInfoList" :key="index">
                                <v class="a0y">
                                    <v class="j2">{{ item.siteName }}</v>
                                </v>

                                <v class="ecv" v-if="isNearbyGroup">
                                    <text>满</text>
                                    <v class="ecw">
                                        <f3
                                            customInput
                                            focus
                                            @blur="handleStandardBlur($event, { maxlength: '4', path: 'localMentionMap.' + item.siteNo + '.startDeliveryNumber' })"
                                            @input="L($event, { maxlength: '4', path: 'localMentionMap.' + item.siteNo + '.startDeliveryNumber' })"
                                            data-maxlength="4"
                                            :data-path="'localMentionMap.' + item.siteNo + '.startDeliveryNumber'"
                                            :inputValue="localMentionMap[item.siteNo] && localMentionMap[item.siteNo].startDeliveryNumber"
                                            inputareaClass="ecx"
                                            type="number"
                                        ></f3>
                                    </v>
                                    <text>件 起送</text>
                                </v>

                                <f3
                                    customInput
                                    focus
                                    @blur="handleStandardBlur($event, { maxlength: '40', path: 'localMentionMap.' + item.siteNo + '.tip' })"
                                    @input="L($event, { maxlength: '40', path: 'localMentionMap.' + item.siteNo + '.tip' })"
                                    data-maxlength="40"
                                    :data-path="'localMentionMap.' + item.siteNo + '.tip'"
                                    :inputValue="localMentionMap[item.siteNo] && localMentionMap[item.siteNo].tip"
                                    inputareaClass="ecu"
                                    :placeholder="isNearbyGroup ? '其他说明：如配送时间' : nickname + '说明，如满多少可以送货上门'"
                                    placeholderStyle="color: #9c9c9c"
                                ></f3>
                            </v>
                        </s>
                        <v @tap.native="setDataBooleanChange($event, { path: 'isExpended' })" class="d15" data-path="isExpended" v-if="mentionInfoList.length > 3">
                            <block v-if="isExpended">
                                收起
                                <v class="a_b"></v>
                            </block>
                            <block v-else>
                                展开全部
                                <v class="hy"></v>
                            </block>
                        </v>
                    </v>
                </v>
            </v>
            <block v-if="!isNearbyGroup">
                <v class="aiy ecy">
                    <v class="b4s">
                        <text class="t">{{ nickname }}佣金发放方式</text>
                    </v>
                    <v class="ctr">
                        <v @tap.native="handleCommissionCheck($event, { value: false })" class="ecz" :data-value="false">
                            <v :class="'ld ' + (!isDelayCommission ? 'lz' : '')"></v>
                            <text class="brf">自动发放</text>
                            <text class="ec0">提货完成，佣金自动到账</text>
                        </v>
                        <v data-value @tap.native="handleCommissionCheck" class="ecz">
                            <v :class="'ld ' + (isDelayCommission ? 'lz' : '')"></v>
                            <text class="brf">手动发放</text>
                            <text class="ec0">需要您在收入统计页面发放</text>
                        </v>
                    </v>
                </v>
                <v class="aiy ec1">
                    <v class="chl">
                        <v @tap.native="handleTabSelect($event, { value: item.value })" class="a1f" :data-value="item.value" v-for="(item, index) in TABLIST" :key="index">
                            <v :class="selectTab === item.value ? 'lz' : ''">{{ item.name }}</v>
                        </v>
                    </v>
                    <v class="ec2" v-if="selectTab === MENTION_RATE_TYPE.MENTION">
                        <block v-if="mentionHasMore || mentionInfoList.length">
                            <v class="ec8" v-if="mentionInfoList.length">
                                <v class="ec9">
                                    <v class="t">佣金比例</v>
                                    <v class="a_-">{{ nickname }}管理员可按您设置的比例，获得佣金</v>
                                </v>
                                <v @tap.native="handleShowSetCommissionRatePopup" class="ec_">批量设置</v>
                            </v>
                            <s @loadMore="loadMentionData" :hasMore="mentionHasMore" noMoreText="" :rootMargin="200">
                                <v class="ec3" v-for="(item, index) in mentionInfoList" :key="index">
                                    <v class="ec4">{{ item.siteName }}</v>

                                    <v class="ecc">
                                        <v class="alu" v-if="item.siteManagerUserNo">
                                            <v>{{ nickname }}管理员：</v>
                                            <v class="gh">
                                                <a :resizeWidth="48" :src="item.siteManagerAvatar" vClass="h" :webp="false"></a>
                                            </v>
                                            <v class="alw">{{ item.siteManagerNickname }}</v>
                                        </v>
                                        <v class="c" v-else>该{{ nickname }}未设置管理员</v>
                                        <v @tap.native="handleInputTab" :class="'ec5 ' + (item.siteManagerUserNo ? '' : 'b')">
                                            比例
                                            <f3
                                                focus
                                                @blur="handleSetCommissionRateBySiteNo($event, { unique: item.siteNo })"
                                                :data-unique="item.siteNo"
                                                :disabled="!canEditCommissionRate || !item.siteManagerUserNo"
                                                :inputValue="commissionRateMap[item.siteNo] || mentionSetShowRate || null"
                                                inputareaClass="ec6"
                                                placeholder="请输入"
                                                placeholderStyle="color: #9c9c9c"
                                            ></f3>
                                            %
                                        </v>
                                    </v>
                                </v>
                            </s>
                        </block>
                    </v>
                    <v class="ec7" v-if="selectTab === MENTION_RATE_TYPE.GOODS">
                        <block v-if="goodsList.length">
                            <v class="ec8">
                                <v class="ec9">
                                    <v class="t">佣金比例</v>
                                    <v class="a_-">{{ nickname }}管理员可按您设置的比例，获得佣金</v>
                                </v>
                                <v @tap.native="handleShowSetCommissionRatePopup" class="ec_">批量设置</v>
                            </v>
                            <s @loadMore="loadCacheMore" :hasMore="loadIndex < goodsList.length" noMoreText="" :rootMargin="200">
                                <v class="abe" v-if="index < loadIndex" v-for="(item, index) in goodsList" :key="index">
                                    <v class="aco">
                                        <a :src="item.goodsImg" vClass="du6"></a>
                                    </v>

                                    <v class="adg">
                                        <v class="du7">
                                            <v class="du8" v-if="item.goodsGroupPurchase"></v>
                                            <v :class="'d0 ' + (item.goodsGroupPurchase ? 'du9' : '')">{{ item.goodsName }}</v>
                                        </v>
                                        <v class="z_">
                                            <v class="ai0" v-if="item.goodsDesc">{{ item.goodsDesc }}</v>
                                            <v class="du_">
                                                <v class="abf dva">
                                                    <text class="azy">￥</text>
                                                    <text class="ka" v-if="item.minPriceInYuan === item.maxPriceInYuan">{{ item.minPriceInYuan }}</text>
                                                    <text class="ka" v-else>{{ item.minPriceInYuan }}-{{ item.maxPriceInYuan }}</text>
                                                </v>
                                                <v class="abf dvb" v-if="item.goodsGroupPurchase">
                                                    <text>拼团价￥</text>
                                                    <text v-if="item.minGroupBuyPriceInYuan === item.maxGroupBuyPriceInYuan">{{ item.minGroupBuyPriceInYuan }}</text>
                                                    <text v-else>{{ item.minGroupBuyPriceInYuan }}-{{ item.maxGroupBuyPriceInYuan }}</text>
                                                </v>
                                            </v>
                                            <v class="dvj">
                                                <v class="bjq">
                                                    <v class="dvo" v-if="item.minPriceInYuan === item.maxPriceInYuan && !item.goodsGroupPurchase">
                                                        <v @tap.native="handleInputTab($event, { disabled: item.disabled })" class="y4" :data-disabled="item.disabled">
                                                            <v class="dvv">佣金</v>
                                                            <f3
                                                                focus
                                                                @blur="handleFixedChange($event, { index, unique: item.unique })"
                                                                :data-index="index"
                                                                :data-unique="item.unique"
                                                                :disabled="item.disabled || !canEditCommissionRate"
                                                                :inputValue="item.minSalary || null"
                                                                inputareaClass="dvq"
                                                                placeholder="请输入"
                                                                placeholderStyle="color: #9c9c9c"
                                                                type="digit"
                                                            ></f3>
                                                            <v class="dvv">元</v>
                                                        </v>
                                                    </v>
                                                    <v class="dvo">
                                                        <v @tap.native="handleInputTab($event, { disabled: item.disabled })" class="y4" :data-disabled="item.disabled">
                                                            <v class="dvv">比例</v>
                                                            <f3
                                                                focus
                                                                @blur="handlePercentChange($event, { index, unique: item.unique })"
                                                                class="dvq"
                                                                :data-index="index"
                                                                :data-unique="item.unique"
                                                                :disabled="item.disabled || !canEditCommissionRate"
                                                                :inputValue="item.showRate || goodsCommissionRate || null"
                                                                placeholder="请输入"
                                                                placeholderStyle="color: #9c9c9c"
                                                                type="digit"
                                                            ></f3>
                                                            <v class="dvv">%</v>
                                                        </v>
                                                    </v>
                                                </v>
                                                <v class="bjq">
                                                    <v class="ddj" v-if="item.minPriceInYuan !== item.maxPriceInYuan || item.goodsGroupPurchase">
                                                        佣金
                                                        <text class="dvn">{{ item.minSalary === item.maxSalary ? item.minSalary : item.minSalary + '-' + item.maxSalary }}</text>
                                                        元
                                                    </v>
                                                </v>
                                                <v class="bjq">
                                                    <v class="ddj" v-if="item.goodsGroupPurchase">
                                                        拼团佣金
                                                        <text class="dvn">
                                                            {{
                                                                item.minGroupBuySalary === item.maxGroupBuySalary
                                                                    ? item.minGroupBuySalary
                                                                    : item.minGroupBuySalary + '-' + item.maxGroupBuySalary
                                                            }}
                                                        </text>
                                                        元
                                                    </v>
                                                </v>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </s>
                        </block>
                    </v>
                </v>
            </block>
            <v class="tt" v-if="selectTab === MENTION_RATE_TYPE.MENTION && !mentionHasMore && !mentionInfoList.length">
                <bw :hintText="'请先选择' + nickname"></bw>
            </v>
            <v class="tt" v-if="selectTab === MENTION_RATE_TYPE.GOODS && !goodsList.length">
                <bw :hintText="collectionSiteList.length ? '请先选择商品' : '请先选择' + nickname" :type="collectionSiteList.length ? 'goods' : 'default'"></bw>
            </v>
            <t deltaHeight="162"></t>
            <v class="dt1">
                <v class="dt2">
                    <v @tap.native="submitData" :class="'lm ' + (confirmDisabled ? 'b' : '')">确定</v>
                </v>
                <t></t>
            </v>
            <lq
                @cancel="handleCloseSetCommissionRatePopup"
                @confirm="handleSetAllRate"
                :maxCommissionRate="maxCommissionRate"
                :selectTab="selectTab"
                v-if="showSetCommissionRatePopup"
            ></lq>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../$/a5');
var o = require('../../c');
var n = (0, i.u)('wx/31ea');
var s = /^\d+(\.\d{0,})?$/;
var l = [
    {
        name: '按自提点管理员发佣金',
        value: o.bl.MENTION
    },
    {
        name: '按商品发佣金',
        value: o.bl.GOODS
    }
];
(0, a.p)({
    pageProperties: o.dS,
    mixins: [i.gf, i.gl, i.hm],
    packageData: {},
    editCommissionRateMsg: '',
    batchIndex: 1,
    staticData: {
        needCheckDelayCommissionValid: true
    },
    data: {
        TABLIST: l,
        loadIndex: 10,
        MENTION_RATE_TYPE: o.bl,
        maxCommissionRate: o.aD,
        canEditCommissionRate: true,
        canModifyCommissionType: false,
        showExplain: false,
        useExplain: false,
        isDelayCommission: false,
        selectTab: null,
        showSetCommissionRatePopup: false,
        isExpended: false,
        mentionHasMore: true,
        mentionInfoList: [],
        simpleSelfSiteInfoList: [],
        mentionInfoMap: {},
        localMentionMap: {},
        nickname: '自提点',
        collectionSiteList: [],
        mentionSetShowRate: 0,
        commissionRateMap: {},
        goodsList: [],
        goodsCommissionRate: 0,
        distributionInfo: {}
    },
    onLoadNoLogin() {
        this.loadMentionData = (0, i.bM)(this.loadMentionData);
    },
    onLoad() {
        var { is_modify: t, is_preview_modify: e, sub_activity_type: a } = this.$query;
        var o = parseInt(a, 10) === i.S.COMMUNITY_PUBLIC;
        var n = {
            canModifyCommissionType: !(t && !e),
            isNearbyGroup: o,
            nickname: o ? '服务小区' : '自提点',
            title: o ? '选择小区' : '自提点佣金设置'
        };
        if (o) {
            Object.assign(n, {
                showExplain: true,
                useExplain: true
            });
        }
        this.setData(n);
        this.$eventChannel.on(15, (t) => {
            var { siteNo: e } = t;
            var { collectionSiteList: i } = this;
            if (i && i.some((t) => t.siteNo === e)) {
                this.handleOnGetCollectionSiteList({
                    collectionSiteList: i.filter((t) => t.siteNo !== e)
                });
            }
        });
        if (this.cancelSetMentionRate) {
            this.cancelSetMentionRate();
        }
        this.cancelSetMentionRate = i.J.listen(89, this.handleOnSetMentionRate.bind(this));
        if (this.cancelGetCollectionSiteList) {
            this.cancelGetCollectionSiteList();
        }
        this.cancelGetCollectionSiteList = i.J.listen(60, this.handleOnGetCollectionSiteList.bind(this));
    },
    onShow() {
        this.loadAllMentionNo();
    },
    onUnload() {
        i.J.cancelEvent(89);
        if (this.cancelSetMentionRate) {
            this.cancelSetMentionRate();
        }
        i.J.cancelEvent(60);
        if (this.cancelGetCollectionSiteList) {
            this.cancelGetCollectionSiteList();
        }
        if (this.loadingLock) {
            clearTimeout(this.loadingLock);
        }
    },
    handleOnSetMentionRate(t) {
        var {
            goodsList: a = [],
            activityType: s,
            distributionType: l,
            collectionSiteList: r = [],
            setMentionFromCreate: m = false,
            maxCommissionRate: c,
            distributionInfo: h,
            selfPickCommissionType: d,
            isDelayCommission: u,
            showSiteManagerUserNo: p = false,
            mentionManagerEnabled: S = true
        } = t;
        var { commissionRateMap: g } = this;
        var M = l === o.aL.COPY_STATIC;
        c ||
            (0, o.V)().then((t) => {
                this.setData({
                    maxCommissionRate: t
                });
            });
        a.sort((t, e) => {
            var i = t.goodsGroupPurchase ? 1 : 0;
            return (e.goodsGroupPurchase ? 1 : 0) - i;
        });
        var f = (a || []).map((t) => {
            var { galleryUrl: e = [], skuList: a } = t;
            t.goodsImg = (e[0] && e[0].url) || n;
            var s = (t.skuList || []).some((t) => {
                var { priceInYuan: e, groupPrice: i } = t;
                return +e < o.aR || !!(i && +i < 100 * o.aR) || void 0;
            });
            var l = [];
            var r = [];
            (a || []).forEach((t) => {
                l.push(Number(t.priceInYuan));
                if (t.groupPrice) {
                    r.push(t.groupPrice);
                }
            });
            var m = Math.min(...l);
            var c = Math.max(...l);
            t.minPriceInYuan = String(m);
            t.maxPriceInYuan = String(c);
            t.minFmtPrice = m;
            t.maxFmtPrice = c;
            t.showRate = +(t.mentionSetShowRate || 0).toFixed(1);
            t.minSalary = +i.N.price((h[t.unique] / 1000 || t.mentionSetShowRate || 0) * m, 100);
            t.maxSalary = +i.N.price((h[t.unique] / 1000 || t.mentionSetShowRate || 0) * c, 100);
            h[t.unique] = +(1000 * (t.mentionSetShowRate || 0)).toFixed(0);
            t.disabled = s;
            if (r.length > 0) {
                t.minGroupBuyPriceInYuan = i.N.price(Math.min(...r), 100);
                t.maxGroupBuyPriceInYuan = i.N.price(Math.max(...r), 100);
                t.minGroupBuySalary = i.N.price((t.mentionSetShowRate || 0) * t.minGroupBuyPriceInYuan, 100);
                t.maxGroupBuySalary = i.N.price((t.mentionSetShowRate || 0) * t.maxGroupBuyPriceInYuan, 100);
            }
            return t;
        });
        Object.assign(this.packageData, {
            showSiteManagerUserNo: p,
            mentionManagerEnabled: S,
            setMentionFromCreate: m
        });
        var R = true;
        this.$scene_activity_no
            ? ((R = false), (this.editCommissionRateMsg = '团管理员不支持修改自提点佣金'))
            : M
            ? ((R = false), (this.editCommissionRateMsg = '已设置复制帮卖团，无法支持自提点佣金'))
            : a.some((t) => t.goodsStepPrice) && ((R = false), (this.editCommissionRateMsg = '阶梯价商品不支持设置自提点佣金'));
        this.staticData.needCheckDelayCommissionValid = l === o.aL.UNSET;
        this.setData(
            e(
                {
                    isDelayCommission: u,
                    goodsList: f,
                    maxCommissionRate: c,
                    distributionInfo: h,
                    commissionRateMap: g,
                    showExplain: l === o.aL.UNSET && s !== i.cm.DISTRIBUTION_HELPER,
                    selectTab: d,
                    canEditCommissionRate: R
                },
                this.handleCollectionSiteListChange(r)
            )
        );
    },
    loadCacheMore() {
        this.setData({
            loadIndex: this.loadIndex + 10
        });
    },
    handleCollectionSiteListChange(t) {
        var { commissionRateMap: e } = this;
        var a = this.useExplain;
        var o = {};
        t.forEach((t) => {
            var { siteNo: n, commissionRate: s, tip: l, startDeliveryNumber: r } = t;
            if (s) {
                e[n] = s / 1000;
            }
            l = void 0 === l ? (0, i.k)(this.localMentionMap, n + '.tip') || '' : l;
            r = (r = void 0 === r ? (0, i.k)(this.localMentionMap, n + '.startDeliveryNumber') || '' : r) > 0 ? r : '';
            o[n] = {
                tip: l,
                startDeliveryNumber: r
            };
            if (l || r) {
                a = true;
            }
        });
        var n = {
            confirmDisabled: t.length <= 0,
            collectionSiteList: t,
            useExplain: a,
            mentionHasMore: !!t.length,
            localMentionMap: o
        };
        if (t.length) {
            Object.assign(n, {
                mentionInfoList: []
            });
        }
        return n;
    },
    handleOnGetCollectionSiteList(t) {
        var { collectionSiteList: e } = t;
        var i = this.handleCollectionSiteListChange(e);
        e.length ? ((this.batchIndex = 1), this.setData(i), this.loadMentionData()) : this.setData(i);
    },
    loadAllMentionNo: (0, i._)(function () {
        var that = this;
        return (0, i.f)(
            that
                .$baseRequest(
                    e(
                        e({}, o.dQ),
                        {},
                        {
                            data: {
                                page_num: 1,
                                page_size: 500
                            }
                        }
                    )
                )
                .catch(i.e),
            function (e) {
                var a = (0, i.k)(e, 'result.simpleSelfSiteInfoList') || [];
                var { mentionInfoMap: o, commissionRateMap: n } = that;
                a.map((t) => {
                    o[t.siteNo] = t;
                    if (t.siteManagerUserNo && !n[t.siteNo] && 0 !== n[t.siteNo]) {
                        n[t.siteNo] = null;
                    }
                });
                that.setData({
                    simpleSelfSiteInfoList: a,
                    mentionInfoMap: o,
                    commissionRateMap: n
                });
            }
        );
    }),
    loadMentionData: (0, i._)(function () {
        var that = this;
        var { mentionInfoList: a = [], collectionSiteList: o = [] } = that;
        that.$showLoading({
            title: '加载中...'
        });
        var n = o.length > 40 * that.batchIndex ? 40 * that.batchIndex : o.length;
        return (0, i.n)(
            (0, i.o)(function () {
                return (0, i.f)(
                    that.$baseRequest(
                        e(
                            e({}, i.ft),
                            {},
                            {
                                data: {
                                    collectionSiteNos: o.slice(40 * (that.batchIndex - 1), n).map((t) => t.siteNo)
                                }
                            }
                        )
                    ),
                    function (e) {
                        var { addressInfoVos: i = [] } = (e || {}).result || {};
                        var n = (1 === that.batchIndex ? [] : a).concat(i);
                        that.setData({
                            mentionInfoList: n,
                            mentionHasMore: n.length < o.length
                        });
                        that.batchIndex++;
                    }
                );
            }, i.q),
            function () {
                that.$hideLoading();
            }
        );
    }),
    handleCommissionCheck(t) {
        if (this.canModifyCommissionType) {
            var { value: e } = (0, i.g)(t);
            this.setData({
                isDelayCommission: !!e
            });
        } else {
            (0, i.h)({
                title: '已发布的团购不允许修改佣金发放方式',
                icon: 'none'
            });
        }
    },
    handleTabSelect(t) {
        var { value: e } = (0, i.g)(t);
        this.setData({
            selectTab: e
        });
    },
    handleShowSetCommissionRatePopup() {
        if (this._commissionRateEditAspect()) {
            this.setData({
                showSetCommissionRatePopup: true
            });
        }
    },
    handleCloseSetCommissionRatePopup() {
        this.setData({
            showSetCommissionRatePopup: false
        });
    },
    handleSetAllRate(t) {
        var { rate: e } = (0, i.g)(t);
        if (e || 0 === e) {
            var { selectTab: a, goodsList: n, distributionInfo: s, commissionRateMap: l } = this;
            var r = {
                showSetCommissionRatePopup: false
            };
            if (a === o.bl.MENTION) {
                var m = Object.keys(l);
                var c = l;
                for (var h of m) {
                    c[h] = e;
                }
                r.mentionSetShowRate = e;
                r.commissionRateMap = c;
            } else {
                if (a === o.bl.GOODS) {
                    n.forEach((t, i) => {
                        this._setGoodsRate(i, e, e);
                    });
                    r.goodsCommissionRate = e;
                    r.goodsList = n;
                    r.distributionInfo = s;
                }
            }
            this.setData(r);
        } else {
            this.setData({
                showSetCommissionRatePopup: false
            });
        }
    },
    handleSetCommissionRateBySiteNo(e) {
        if (this._commissionRateEditAspect()) {
            var { unique: a, value: o } = (0, i.g)(e);
            var n = o || 0;
            var { maxCommissionRate: s } = this;
            parseFloat(n) < s
                ? this.setData(t({}, 'commissionRateMap.' + a, parseFloat(n) || 0))
                : (this.setData(t({}, 'commissionRateMap.' + a, s)),
                  (0, i.h)({
                      title: '佣金比例最高不可超过' + s + '%',
                      icon: 'none'
                  }));
        }
    },
    handleInputTab(t) {
        if (this._commissionRateEditAspect()) {
            var { disabled: e } = (0, i.g)(t);
            if (e) {
                (0, i.h)({
                    title: '团购价低于' + o.aR + '元的商品，暂不支持分佣',
                    icon: 'none'
                });
            }
        }
    },
    handleFixedChange(t) {
        var { goodsList: e, distributionInfo: a, maxCommissionRate: o } = this;
        var { index: n, unique: l, value: r } = (0, i.g)(t);
        var m = (r || '').trim().replace(/(\.)+/g, '.');
        var c = 0;
        var h = 0;
        var d = 0;
        if (m && s.test(m)) {
            c = Math.floor(100 * m) / 100;
            h = Math.floor((m / e[n].minFmtPrice) * 1000) / 10;
            d = Math.floor((m / e[n].minFmtPrice) * 100000) / 1000;
            if (h > o) {
                (c = i.N.price(o * e[n].minFmtPrice, 100)),
                    (h = o),
                    (d = o),
                    (0, i.h)({
                        title: '佣金比例最高不可超过' + o + '%',
                        icon: 'none'
                    });
            }
        }
        e[n].minSalary = c;
        e[n].maxSalary = c;
        e[n].mentionSetShowRate = d;
        e[n].showRate = h;
        a[l] = +(1000 * d).toFixed(0);
        this.setData({
            goodsList: e,
            distributionInfo: a
        });
    },
    handlePercentChange(t) {
        var { goodsList: e, distributionInfo: a, maxCommissionRate: o } = this;
        var { index: n, value: l } = (0, i.g)(t);
        var r = (l || '').trim().replace(/(\.)+/g, '.');
        var m = 0;
        var c = 0;
        if (r && s.test(r)) {
            var h = r.split('');
            if (h.includes('.')) {
                var d = h.indexOf('.');
                var u = +h.slice(0, d).join('');
                m = +('' + u + h.slice(d, d + 2).join(''));
                c = +('' + u + h.slice(d, d + 4).join(''));
            } else {
                m = +r;
                c = +r;
            }
            if (m > o) {
                m = o;
                c = o;
                (0, i.h)({
                    title: '佣金比例最高不可超过' + o + '%',
                    icon: 'none'
                });
            }
        }
        this._setGoodsRate(n, m, c);
        this.setData({
            goodsList: e,
            distributionInfo: a
        });
    },
    gotoSelectMentionSites() {
        var { collectionSiteList: t, simpleSelfSiteInfoList: a } = this;
        i.J.cancelEvent(61);
        i.J.trigger(
            61,
            e(
                e({}, this.packageData),
                {},
                {
                    collectionSiteList: t,
                    simpleSelfSiteInfoList: a
                }
            )
        );
        (0, i.O)({
            url: i.L.setMention,
            params: {
                collection_activity_no: this.$query.collection_activity_no || '',
                sub_activity_type: this.$query.sub_activity_type || ''
            }
        });
    },
    submitData() {
        var {
            distributionInfo: t,
            isDelayCommission: a,
            confirmDisabled: n,
            selectTab: s,
            collectionSiteList: l,
            commissionRateMap: r,
            mentionSetShowRate: m,
            mentionInfoMap: c,
            localMentionMap: h,
            useExplain: d,
            showExplain: u,
            isNearbyGroup: p
        } = this;
        if (n) {
            (0, i.h)({
                title: '至少选择一个用户自提点才能发布团购',
                icon: 'none'
            });
        } else {
            if (this.staticData.needCheckDelayCommissionValid && a && s === o.bl.MENTION) {
                var [S, g] = l.reduce(
                    (t, e) => {
                        var { siteNo: i } = e;
                        if (c[i]) {
                            t[0] = t[0] || c[i].siteManagerUserNo;
                            t[1] = t[1] || m || r[i];
                        }
                        return t;
                    },
                    [false, false]
                );
                if (!S) {
                    return void (0, i.h)({
                        title: '您已改变分佣方式，但未设置自提点管理员',
                        icon: 'none'
                    });
                }
                if (!g) {
                    return void (0, i.h)({
                        title: '您已改变分佣方式，但未设置佣金',
                        icon: 'none'
                    });
                }
            }
            var M = l.map((t) => {
                var { siteNo: e } = t;
                var a = {
                    siteNo: e,
                    tip: (d && (0, i.k)(h, e + '.tip')) || '',
                    startDeliveryNumber: d && p ? (0, i.k)(h, e + '.startDeliveryNumber') : ''
                };
                if (s === o.bl.MENTION) {
                    r[e]
                        ? Object.assign(a, {
                              commissionRate: parseInt(1000 * r[e], 10) || 0
                          })
                        : m &&
                          c[e] &&
                          c[e].siteManagerUserNo &&
                          Object.assign(a, {
                              commissionRate: parseInt(1000 * m, 10) || 0
                          });
                }
                return a;
            });
            if (u && d) {
                if (!p && !M.some((t) => t.tip || t.startDeliveryNumber)) {
                    return this.$showToast({
                        title: '至少填写一个自提点说明'
                    });
                }
                if (
                    M.some((t) => {
                        var { startDeliveryNumber: e } = t;
                        return e && !(e <= 9999 && 1 <= e);
                    })
                ) {
                    return this.$showToast({
                        title: '起送件数范围1~9999'
                    });
                }
            }
            i.J.cancelEvent(90);
            i.J.triggerOnce(90, {
                distributionInfo: t,
                isDelayCommission: a,
                selfPickCommissionType: s,
                collectionSiteList: M.map((t) =>
                    e(
                        e({}, t),
                        {},
                        {
                            startDeliveryNumber: parseInt(t.startDeliveryNumber) || -1
                        }
                    )
                )
            });
            (0, i.dy)();
        }
    },
    _setGoodsRate(t, e, a) {
        var { goodsList: o, distributionInfo: n } = this;
        o[t].minSalary = i.N.price(a * o[t].minFmtPrice, 100);
        o[t].maxSalary = i.N.price(a * o[t].maxFmtPrice, 100);
        o[t].minGroupBuySalary = i.N.price(a * o[t].minGroupBuyPriceInYuan, 100);
        o[t].maxGroupBuySalary = i.N.price(a * o[t].maxGroupBuyPriceInYuan, 100);
        o[t].mentionSetShowRate = a;
        o[t].showRate = e;
        n[o[t].unique] = +(1000 * a).toFixed(0);
    },
    _commissionRateEditAspect() {
        return (
            !this.editCommissionRateMsg ||
            ((0, i.h)({
                title: this.editCommissionRateMsg,
                icon: 'none'
            }),
            false)
        );
    },
    handleSwitchUseExplain() {
        var { useExplain: t, mentionInfoList: e, nickname: i } = this;
        if (!t && !e.length) {
            return this.$showToast({
                title: '请先选择' + i
            });
        }
        this.setData({
            useExplain: !t
        });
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
.aiy {
    background: #fff;
}
.aiy .b4s {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    padding: 0 32rpx;
}
.aiy .b4s .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.aiy .ecq {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    overflow: hidden;
}
.aiy .ecr {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 32rpx;
}
.aiy .ecr .m2 {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 14rpx;
}
.aiy .ecs {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    margin: 0 32rpx 32rpx;
    overflow: hidden;
    padding: 0 24rpx;
}
.aiy .ecs .ect {
    margin-bottom: 32rpx;
    margin-top: 40rpx;
}
.aiy .ecs .a0y {
    align-items: center;
    display: flex;
}
.aiy .ecs .a0y::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3941.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    flex-shrink: 0;
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.aiy .ecs .j2 {
    align-items: center;
    flex: 1;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100rpx;
}
.aiy .ecs .ecu {
    line-height: 76rpx;
    overflow: hidden;
    white-space: nowrap;
}
.aiy .ecs .ecu,
.aiy .ecs .ecv {
    background: #fff;
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 76rpx;
    margin-top: 20rpx;
    padding: 0 24rpx;
}
.aiy .ecs .ecv {
    align-items: center;
    display: flex;
    width: 100%;
}
.aiy .ecs .ecv text {
    flex-shrink: 0;
    line-height: 76rpx;
}
.aiy .ecs .ecv .ecw {
    flex-grow: 1;
}
.aiy .ecs .ecx {
    height: 76rpx;
    line-height: 76rpx;
    overflow: hidden;
    padding: 0 24rpx;
    white-space: nowrap;
}
.aiy .d15 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
    line-height: 1;
    margin-bottom: 32rpx;
    width: 100%;
}
.aiy .d15 .a_b,
.aiy .d15 .hy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1ac6.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 16rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.aiy .d15 .a_b {
    transform: rotate(180deg);
}
.aiy + .aiy {
    margin-top: 24rpx;
}
.ari {
    align-items: center;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.ari .bfw {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.ari .cyy {
    color: #58595b;
    font-size: 26rpx;
}
.ari .dps {
    color: #9c9c9c;
    font-size: 30rpx;
}
.ari .d {
    margin-left: 12rpx;
}
.ecy .ctr {
    padding: 32rpx;
}
.ecy .ecz {
    align-items: center;
    display: flex;
}
.ecy .ecz + .ecz {
    margin-top: 32rpx;
}
.ecy .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/552a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.ecy .ld.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/49af.png.slim.png');
}
.ecy .brf {
    color: #151518;
    font-size: 30rpx;
    margin-left: 16rpx;
}
.ecy .ec0 {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-left: 8rpx;
}
.ec1 .chl {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    height: 96rpx;
}
.ec1 .chl .a1f {
    color: #58595b;
    flex: 1;
    font-size: 30rpx;
    line-height: 96rpx;
    text-align: center;
}
.ec1 .chl .a1f v,
.ec1 .chl .a1f view {
    display: inline-block;
    position: relative;
}
.ec1 .chl .a1f .lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.ec1 .chl .a1f .lz::after {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 2rpx;
    bottom: 2rpx;
    content: '';
    display: inline-block;
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.ec1 .ec2 .ec3 {
    border-top: 2rpx solid rgba(0, 0, 0, 0.03);
    margin-left: 32rpx;
    padding: 32rpx 32rpx 32rpx 0;
}
.ec1 .ec2 .ec3:first-child {
    border-top: 0;
}
.ec1 .ec2 .ec3 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.ec1 .ec2 .ec3 .ec4 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.ec1 .ec2 .ec3 .ecc {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 8rpx;
}
.ec1 .ec2 .ec3 .alu {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
}
.ec1 .ec2 .ec3 .alu .gh {
    height: 48rpx;
    margin-right: 8rpx;
    width: 48rpx;
}
.ec1 .ec2 .ec3 .alu .h {
    border-radius: 4rpx;
    height: 100%;
    width: 100%;
}
.ec1 .ec2 .ec3 .alu .alw {
    color: #151516;
    max-width: 200rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.ec1 .ec2 .ec3 .c {
    color: #9c9c9c;
}
.ec1 .ec2 .ec3 .ec5 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 8rpx;
    display: flex;
    flex-direction: row;
    font-size: 28rpx;
    height: 64rpx;
    padding: 0 16rpx;
}
.ec1 .ec2 .ec3 .ec5 .ec6 {
    color: #ff6722;
    margin: 0 8rpx;
    width: 86rpx;
}
.ec1 .ec2 .ec3 .ec5.b {
    opacity: 0.5;
}
.ec1 .ec7 .abe {
    border-bottom: 2rpx solid #f4f4f4;
    display: flex;
    padding: 24rpx 32rpx;
}
.ec1 .ec7 .du6 {
    border-radius: 8rpx;
    height: 210rpx;
    margin-right: 20rpx;
    width: 210rpx;
}
.ec1 .ec7 .aco {
    height: 210rpx;
}
.ec1 .ec7 .adg {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
}
.ec1 .ec7 .du7 {
    position: relative;
}
.ec1 .ec7 .du8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a66d.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 8rpx;
    position: absolute;
    top: 4rpx;
    width: 62rpx;
}
.ec1 .ec7 .d0 {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.ec1 .ec7 .du9 {
    text-indent: 70rpx;
}
.ec1 .ec7 .ai0 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 8rpx;
    max-width: 456rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.ec1 .ec7 .du_ {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    margin-top: 16rpx;
}
.ec1 .ec7 .abf {
    color: #ff6722;
}
.ec1 .ec7 .abf .azy {
    font-size: 24rpx;
    font-weight: 500;
}
.ec1 .ec7 .abf .ka {
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
}
.ec1 .ec7 .dva {
    margin-right: 12rpx;
}
.ec1 .ec7 .dvb {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
}
.ec1 .ec7 .dvj {
    margin-top: 16rpx;
}
.ec1 .ec7 .dvj .bjq {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.ec1 .ec7 .dvo {
    border: 2rpx solid rgba(0, 0, 0, 0.12);
    border-radius: 8rpx;
    flex: 1;
    margin-left: 16rpx;
    padding: 0 12rpx;
}
.ec1 .ec7 .dvo:nth-of-type(1) {
    margin-left: 0;
}
.ec1 .ec7 .dvo .y4 {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
}
.ec1 .ec7 .dvo .y4 .dvq {
    flex-grow: 1;
    margin: 0 8rpx;
}
.ec1 .ec7 .dvo .y4 .dvv {
    color: #58595b;
    flex-shrink: 0;
}
.ec1 .ec7 .ddj {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 12rpx;
}
.ec1 .ec7 .ddj .dvn {
    color: #ff6722;
    margin: 0 8rpx;
    word-break: break-all;
}
.ec1 .ec8 {
    align-items: center;
    background-color: #fff;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 132rpx;
    padding: 0 32rpx;
}
.ec1 .ec8 .ec9 {
    flex: 1;
}
.ec1 .ec8 .ec9 .t {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.ec1 .ec8 .ec9 .a_- {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.ec1 .ec8 .ec_ {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    font-size: 26rpx;
    height: 46rpx;
    line-height: 42rpx;
    margin-left: 16rpx;
    text-align: center;
    width: 124rpx;
}
.dt1 {
    background-color: #fff;
    border-top: 1px solid #f7f7f7;
    bottom: 0;
    left: 0;
    position: fixed;
    z-index: 2;
}
.dt1 .dt2 {
    padding: 24rpx;
    width: 100vw;
}
.dt1 .dt2 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.dt1 .dt2 .lm.b {
    background-color: rgba(7, 193, 96, 0.5);
}
.tt {
    background-color: #fff;
}
</style>
