<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isFromCodePoster ? '二维码海报' : ''">
                <v @tap.native="toggleHeaderSelect" class="cbt" v-if="!isFromCodePoster">
                    <v class="df7">
                        {{ HEADER_TEXT[centerMenuMod] }}
                        <v class="aor" v-if="isSelf"></v>
                    </v>
                </v>
            </el>
            <v @tap.native.stop.prevent="toggleHeaderSelect" class="aj8" :style="'top: ' + navBarHeight + 'px'" v-if="pageSelectPanelVisible">
                <v class="df8">
                    <v @tap.native.stop.prevent="handlePageSelect($event, { page: item })" class="df9" :data-page="item" v-for="(item, index) in pageList" :key="index">
                        <v class="df_">{{ item.text }}</v>
                    </v>
                </v>
            </v>
            <ej></ej>
            <v :class="'df- ' + (settingValueInited ? 'dgm' : '')" :style="'min-height: calc(100vh - ' + kttHeader.navBarHeightRpx + 'rpx)'">
                <block v-if="centerMenuMod === PAGE_TYPE.CAPTAIN || isFromCodePoster">
                    <block v-if="!isFromCodePoster">
                        <v class="b11">主页设置</v>
                        <v>
                            <v @tap.native="goToPersonalSetting" class="vy">
                                <v class="j2">个人资料</v>
                                <v class="nj">
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetTag" class="vy">
                                <v class="j2">团长标签</v>
                                <v class="nj">
                                    <v class="dl" v-if="tagSelected">已设置</v>
                                    <v class="dgl" v-else>彰显团长实力</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetGroupCate" class="vy">
                                <v class="j2">团购分类</v>
                                <v class="nj">
                                    <v class="dl" v-if="groupCateShowMod == GROUP_CATE_SHOW_TYPE.NO_SHOW">未开启</v>
                                    <v class="dl" v-if="groupCateShowMod == GROUP_CATE_SHOW_TYPE.SHOW_CATE">已设置</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetPrivacy" class="vy">
                                <v class="j2">隐私设置</v>
                                <v class="nj">
                                    <v class="dl">设置</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToErpAuthManage" class="vy">
                                <v class="j2">ERP授权</v>
                                <v class="nj">
                                    <v class="dl">查看</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </v>
                        <v class="dga"></v>
                        <v class="b11">账号管理</v>
                        <v @tap.native="goLicense" class="vy">
                            <v class="j2">主体信息</v>
                            <v class="nj">
                                <v :class="licenseDetail.mallAuditStatus === 4 ? 'dl' : 'dgf'">{{ licenseDetail.licenseStatusText }}</v>
                                <v class="ev" v-if="licenseDetail.mallAuditStatus !== 4"></v>
                            </v>
                        </v>
                        <v @tap.native="goPermitLicence" class="vy">
                            <v class="j2">团长经营许可证</v>
                            <v class="nj">
                                <v class="dl">去添加</v>
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v @tap.native="goAddBrand" class="vy" v-if="$gray.addBrandQualification">
                            <v class="j2">品牌资质</v>
                            <v class="nj">
                                <v class="dl">去添加</v>
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v @tap.native="goToAddressAudit" class="vy" v-if="showAddressAudit && isSelf">
                            <v class="j2">地址核验</v>
                            <v class="nj">
                                <v class="dl dgg" v-if="addressAuditStatus === 1">审核中</v>
                                <v class="dl" v-else-if="addressAuditStatus === 2">已核验</v>
                                <v class="dl dgf" v-else-if="addressAuditStatus === 3">审核驳回</v>
                                <v class="dl dgg" v-else-if="addressAuditStatus === 4 || addressAuditStatus === 5">重新核验</v>
                                <block v-else>
                                    <v class="dl">去核验</v>
                                    <b4 dot pureText externalClass="nl"></b4>
                                </block>
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="dga"></v>
                        <v class="b11">团购设置</v>
                        <v>
                            <v @tap.native="goToSetSkin" class="vy">
                                <v class="j2">主题皮肤</v>
                                <v class="nj">
                                    <v class="dl" v-if="showClassOriention">{{ settingSkinText }}</v>
                                    <b4 dot pureText externalClass="nl" v-if="showSetSkinRedPoint"></b4>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetFeed" class="vy">
                                <v class="j2">卡片皮肤</v>
                                <v class="nj">
                                    <v class="dl" v-if="showClassOriention">{{ feedsTheme }}</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetClassOriente" class="vy">
                                <v class="j2">分类样式</v>
                                <v class="nj">
                                    <v class="dl" v-if="showClassOriention">{{ classOriention === 0 ? '顶部栏' : '侧边栏' }}</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetWaterMark" class="vy">
                                <v class="j2">图片水印</v>
                                <v class="nj">
                                    <v class="dl">{{ waterMarkEnable ? '已设置' : '未设置' }}</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetOrderShareTag" class="vy">
                                <v class="j2">团员跟团后炫耀展示成就</v>
                                <v class="nj">
                                    <v class="dl">{{ payOrderShareTagSet ? '已开启' : '未开启' }}</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="handleToVideoDownloadSetting" class="vy">
                                <v class="j2">视频权限</v>
                                <v class="nj">
                                    <v class="dl">{{ groupVideoDownloadMod ? '' : '不' }}允许下载</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetActivityMallEntrance" class="vy">
                                <v class="j2">店铺设置</v>
                                <v class="nj">
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetNoShipping" class="vy">
                                <v class="j2">不配送地区</v>
                                <v class="nj">
                                    <v class="dl">{{ nonDyRegionText }}</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="navToMpSubscribeSettings" class="vy">
                                <v class="j2">订阅通知</v>
                                <v class="nj">
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </v>
                        <v class="dga"></v>
                        <v class="b11">订单设置</v>
                        <v>
                            <v @tap.native="goToAutoRefundSetting" class="vy" v-if="$gray.autoRefundWhite">
                                <v class="j2">自动退款设置</v>
                                <v class="nj">
                                    <v class="dl">{{ autoRefundSettingText }}</v>
                                    <a src="/static/packageCenter/pages/settingPage/wx/0818.png" vClass="dge"></a>
                                </v>
                            </v>
                            <v @tap.native="openRefundSettingPanel" class="vy">
                                <v class="j2">退款设置</v>
                                <v class="nj">
                                    <v class="dl">{{ REFUND_TEXT_MAP[refundSettingType] }}</v>
                                    <a src="/static/packageCenter/pages/settingPage/wx/0818.png" vClass="dge"></a>
                                </v>
                            </v>
                            <v @tap.native="goToReturnAutoCloseSetting" class="vy">
                                <v class="j2">退货设置</v>
                                <v class="nj">
                                    <v class="dl">{{ RETURN_AUTO_CLOSE_TEXT_MAP[returnAfsCloseOption] }}</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="navToReceiveAddress" class="vy" v-if="isSelf">
                                <v class="j2">收货地址</v>
                                <v class="nj">
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="navToReturnAddress" class="vy">
                                <v class="j2">退货地址</v>
                                <v class="nj">
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetOrderLogistics" class="vy">
                                <v class="j2">物流轨迹</v>
                                <v class="nj">
                                    <v class="dl">{{ expressTraceBizMod ? '已设置' : '未设置' }}</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="navToOrderExportSetting" class="vy" v-if="orderExportSetting">
                                <v class="j2">导出设置</v>
                                <v class="nj">
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </v>
                        <v class="dga"></v>
                        <v class="b11">推广宣传</v>
                        <v>
                            <v @tap.native="goPromoLink" class="vy">
                                <v class="j2">推广链接</v>
                                <v class="nj">
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goRelateWechatPage" class="vy">
                                <v class="j2">团长主页路径</v>
                                <v class="nj">
                                    <v class="dl">可用于插入公众号或小程序</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </v>
                        <v class="dga"></v>
                        <v class="b11">权限设置</v>
                        <v>
                            <v @tap.native="goToSetAdmin" class="vy" v-if="isSelf">
                                <v class="j2">管理员</v>
                                <v class="nj">
                                    <v class="dl">
                                        {{ showAdmin ? adminNumber : 0 }}
                                        <text class="d4">位</text>
                                    </v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetHelpSell" class="vy">
                                <v class="j2">帮卖团长</v>
                                <v class="nj">
                                    <v class="dl">
                                        {{ helpSellGroupOwner ? (showHelpSell ? helpSellNumber : 0) : '*' }}
                                        <text class="d4">位</text>
                                    </v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                            <v @tap.native="goToSetAutoPlan" class="vy" v-if="hasAutoPlanEntry">
                                <v class="j2">批量自动帮卖</v>
                                <v class="nj">
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </v>
                        <v class="dga"></v>
                        <v class="b11">二维码海报</v>
                    </block>
                    <v>
                        <e useNew log="9227839">
                            <v @tap.native="handleStickerPoster" class="vy">
                                <v class="j2">制作寄样贴纸</v>
                                <v class="nj">
                                    <v class="dl">寄样推品必备</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </e>
                        <e useNew log="9227840">
                            <v
                                @tap.native="generateQrCode($event, { canEditScene: ShareScene.PERSONAL_CENTER_EDIT, log: '9227840', scene: ShareScene.CAPTAIN_SELF })"
                                class="vy"
                                :data-can-edit-scene="ShareScene.PERSONAL_CENTER_EDIT"
                                data-log="9227840"
                                :data-scene="ShareScene.CAPTAIN_SELF"
                            >
                                <v class="j2">
                                    主页小程序码
                                    <v class="dgd">热</v>
                                </v>
                                <v class="nj">
                                    <v class="dl">推广主页必备</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </e>
                        <e useNew log="9227841">
                            <v
                                @tap.native="generateQrCode($event, { log: '9227841', scene: ShareScene.VERIFY_SITE_CODE })"
                                class="vy"
                                data-log="9227841"
                                :data-scene="ShareScene.VERIFY_SITE_CODE"
                            >
                                <v class="j2">
                                    商品核销码
                                    <v class="dgd">热</v>
                                </v>
                                <v class="nj">
                                    <v class="dl">团员提货必备</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </e>
                        <e useNew log="9227842">
                            <v
                                @tap.native="generateQrCode($event, { log: '9227842', scene: ShareScene.LOGISTICS })"
                                class="vy"
                                data-log="9227842"
                                :data-scene="ShareScene.LOGISTICS"
                            >
                                <v class="j2">物流查询码</v>
                                <v class="nj">
                                    <v class="dl">用户扫码查询物流</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </e>
                        <e useNew log="9227843">
                            <v
                                @tap.native="generateQrCode($event, { log: '9227843', scene: ShareScene.SUBSCRIPTION_POSTER })"
                                class="vy"
                                data-log="9227843"
                                :data-scene="ShareScene.SUBSCRIPTION_POSTER"
                            >
                                <v class="j2">专属订阅海报</v>
                                <v class="nj">
                                    <v class="dl">用户扫码订阅</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </e>
                        <e useNew log="9227844">
                            <v
                                @tap.native="generateQrCode($event, { canEditScene: ShareScene.HELP_SELL_EDIT, log: '9227844', scene: ShareScene.HELP_SELL })"
                                class="vy"
                                :data-can-edit-scene="ShareScene.HELP_SELL_EDIT"
                                data-log="9227844"
                                :data-scene="ShareScene.HELP_SELL"
                            >
                                <v class="j2">邀请帮卖码</v>
                                <v class="nj">
                                    <v class="dl">邀请更多团长帮卖</v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </e>
                    </v>
                </block>
                <block v-else>
                    <v class="c96" v-if="subscribeTipsBarVisible && showSubscribeGuide">
                        <v class="c97">关注快团团公众号后可开启以下设置</v>
                        <v class="c98">
                            <v @tap.native="handleSubscribeBtn" class="c99">关注</v>
                            <v @tap.native="hideSubscribeTipsBar" class="c9_"></v>
                        </v>
                    </v>
                    <c @close="hideGuideDialog" v-if="guideDialogVisible">
                        <v class="c_e">
                            <v class="t">关注快团团公众号</v>
                            <v class="d4">即可接受每日运营日报，新订单等通知</v>
                            <v @tap.native.stop.prevent="handleForwardArticle" class="btn">立即关注</v>
                        </v>
                    </c>
                    <v>
                        <v @tap.native="goToPersonalSetting" class="vy dgb">
                            <v class="j2">头像</v>
                            <v class="nj">
                                <a :src="avatar" vClass="h"></a>
                                <v class="ev"></v>
                            </v>
                        </v>
                    </v>
                    <v class="dga"></v>
                    <v class="b11">订阅通知</v>
                    <v>
                        <v class="vy dgc" v-for="(item, index) in msgPushList" :key="index">
                            <v class="ct7">
                                <v class="c_a">{{ ownSellRecord.nickname }}</v>
                                <v class="c_b">{{ item.accountDesc }}</v>
                            </v>

                            <switch
                                @change="modifyMsgPushSetting"
                                @tap.stop.prevent="handleSubscribe"
                                :checked="item.needPush"
                                color="#07C160"
                                :data-account-id="item.accountId"
                                :disabled="showSubscribeGuide"
                            ></switch>
                        </v>
                    </v>
                </block>
                <v class="dga"></v>
                <v @tap.native="handleReadProtocol($event, { type: PROTOCOL_TYPE.ktt_privacy })" class="vy" :data-type="PROTOCOL_TYPE.ktt_privacy">
                    <v class="j2">隐私政策</v>
                    <v class="nj">
                        <v class="ev"></v>
                    </v>
                </v>
                <v @tap.native="openWebProtocal($event, { type: PROTOCOL_TYPE.KTT_PRIVACY_POLICY_SUMMARY })" class="vy" :data-type="PROTOCOL_TYPE.KTT_PRIVACY_POLICY_SUMMARY">
                    <v class="j2">隐私政策摘要</v>
                    <v class="nj">
                        <v class="ev"></v>
                    </v>
                </v>
                <v
                    @tap.native="openWebProtocal($event, { type: PROTOCOL_TYPE.KTT_PERSONAL_INFORMATION_COLLECTION_LIST })"
                    class="vy"
                    :data-type="PROTOCOL_TYPE.KTT_PERSONAL_INFORMATION_COLLECTION_LIST"
                >
                    <v class="j2">个人信息收集清单</v>
                    <v class="nj">
                        <v class="ev"></v>
                    </v>
                </v>
                <v
                    @tap.native="handleReadProtocol($event, { type: PROTOCOL_TYPE.KTT_THIRD_PARTY_DATA_SHARING_LIST })"
                    class="vy"
                    :data-type="PROTOCOL_TYPE.KTT_THIRD_PARTY_DATA_SHARING_LIST"
                >
                    <v class="j2">第三方共享个人信息清单</v>
                    <v class="nj">
                        <v class="ev"></v>
                    </v>
                </v>
                <v @tap.native="goToOtherSetting" class="vy" v-if="centerMenuMod !== PAGE_TYPE.CAPTAIN && !isFromCodePoster">
                    <v class="j2">其他设置</v>
                    <v class="nj">
                        <v class="ev"></v>
                    </v>
                </v>
                <v class="c-4" v-if="!isFromCodePoster">
                    <v class="gw">
                        <text @tap="handleReadProtocol" class="dgj" :data-type="item" v-for="(item, index) in protocolList" :key="index">{{ PROTOCOL_NAME[item] }}</text>
                    </v>
                    <v class="dgk">小程序版本V{{ APPCONFIG.version }}</v>
                </v>
                <t></t>
            </v>
            <h @editPoster="editPoster" @save="saveQrCode" :hasEditBtn="hasEditBtn" :shareImage="qrCodeData" :show="showQrCode" :showClose="showClose" v-if="showQrCode"></h>
            <k0 @change="changeRefundSetting" @close="closeRefundSettingPanel" :options="refundSettingList" :selectedType="refundSettingType" :show="showRefundSettingPanel"></k0>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var a = require('../../../c');
var s = require('../../$/a5');
var i = require('../../$/i3');
var r = require('../../c');
var n = require('../../$/kq');
var o = require('../../$/fg');
var u = require('../../$/fb');
require('@ktt/titan-cli');
var l;
var h;
var d = require('../../$/f3');
var g = require('../../$/jz');
var S = require('../../$/r');
var c = {
    setHelpSell: 3100874,
    setAdmin: 3100873,
    setPersonalPage: 3100872,
    setWaterMark: 4362806
};
var p = t(
    t(
        t(
            t(t(t({}, d.R.ALLOW, '允许申请退款'), d.R.BAN, '所有团购均不允许申请退款'), d.R.BAN_AFTER_OVER, '团购结束后不允许申请'),
            d.R.BAN_AFTER_7_DAY,
            '订单确认收货7天后不允许申请'
        ),
        d.R.BAN_AFTER_RECEIVE,
        '订单确认收货15天后不允许申请'
    ),
    d.R.BAN_AFTER_180_DAY,
    '订单支付180天后不允许申请'
);
var T = [d.R.ALLOW, d.R.BAN_AFTER_OVER, d.R.BAN_AFTER_7_DAY, d.R.BAN_AFTER_RECEIVE, d.R.BAN_AFTER_180_DAY].map((e) => ({
    type: e,
    desc: p[e]
}));
var _ = {
    CAPTAIN: 1,
    CUSTOMER: 0
};
var A = t(t({}, _.CAPTAIN, '团长设置'), _.CUSTOMER, '团员设置');
(h = l || (l = {}))[(h.PENDING = 2)] = 'PENDING';
h[(h.PASS = 4)] = 'PASS';
var f = t(t({}, l.PENDING, '审核中'), l.PASS, '已认证');
var { navBarHeight: m } = (0, a.H)();
(0, s.p)(
    e(
        e(
            {
                mixins: [a.gf, S.a, a.h7, a.gZ]
            },
            a.h9
        ),
        {},
        {
            pageProperties: r.d9,
            data: {
                PAGE_TYPE: _,
                HEADER_TEXT: A,
                navBarHeight: m,
                APPCONFIG: a.aI,
                GROUP_CATE_SHOW_TYPE: r.aY,
                REFUND_TEXT_MAP: p,
                ShareScene: {
                    CAPTAIN_SELF: 2,
                    PERSONAL_CENTER_EDIT: '1_1_3',
                    VERIFY_SITE_CODE: 16,
                    LOGISTICS: 28,
                    SUBSCRIPTION_POSTER: 26,
                    HELP_SELL: 6,
                    HELP_SELL_EDIT: '1_1_6'
                },
                adminNumber: 0,
                helpSellNumber: 0,
                classOriention: 0,
                showAdmin: false,
                showHelpSell: false,
                showClassOriention: false,
                PROTOCOL_TYPE: a.a6,
                protocolList: [a.a6.ktt],
                PROTOCOL_NAME: a.cv,
                isSelf: true,
                isChatMessageOpen: true,
                showQrCode: false,
                qrCodeData: null,
                imageTitle: {},
                showClose: false,
                settingSkinText: '',
                showSetSkinRedPoint: false,
                tagSelected: false,
                groupCateShowMod: false,
                homepageSetting: true,
                helpSellGroupOwner: true,
                hasEditBtn: false,
                hasAutoPlanEntry: false,
                supportScenes: [],
                refundSettingList: T,
                refundSettingType: T[0].type,
                showRefundSettingPanel: false,
                pageList: [
                    {
                        type: _.CAPTAIN,
                        text: A[_.CAPTAIN]
                    },
                    {
                        type: _.CUSTOMER,
                        text: A[_.CUSTOMER]
                    }
                ],
                centerMenuMod: _.CAPTAIN,
                avatar: '',
                msgPushList: [],
                subscribeTipsBarVisible: true,
                FANS_STAT_SHOW_MODE: {
                    SHOW: 1,
                    HIDE: 0
                },
                fansStatShowMod: 1,
                showCaptLevelToC: false,
                showCaptLevelEntryInSetting: false,
                settingValueInited: false,
                orderExportSetting: false,
                returnAfsCloseOption: null,
                RETURN_AUTO_CLOSE_TEXT_MAP: r.da,
                isFromCodePoster: false,
                payOrderShareTagSet: false,
                autoRefundSettingText: '未设置',
                $gray: {
                    autoRefundWhite: false,
                    addBrandQualification: false
                },
                licenseDetail: {},
                showAddressAudit: false,
                addressAuditStatus: 0,
                addressAuditSubjectChangeAuditing: false
            },
            onLoad() {
                var { is_from_code_poster: e, show_refund_set: t } = this.$query;
                if (e) {
                    this.setData({
                        isFromCodePoster: !!e
                    });
                } else {
                    this.setData({
                        isSelf: !this.$getCurrentProxyUserNo()
                    });
                    this.initCenterMenuModFromQuery();
                    this.checkMyAdminPerm();
                    this.getSupportScene();
                    this.queryUserDetail();
                    this.loadMsgPushSetting();
                    this.getBUserDataInfo().then((e) => {
                        var t = [...this.protocolList];
                        (0, a.a7)([a.a6.purchase_platform], e).length || t.push(a.a6.purchase_platform);
                        (0, a.a7)([a.a6.ktt_helpsell], e).length || t.push(a.a6.ktt_helpsell);
                        this.setData({
                            protocolList: t
                        });
                    });
                    this.getAutoPlanEntry();
                    this.checkFrequencyShow();
                    if (t) {
                        this.openRefundSettingPanel();
                    }
                    this.getLicenseDetail();
                    this.queryAddressAuditEntry();
                }
            },
            onShow() {
                this.isFromCodePoster || (this.getAdminNum(), this.getSettingData(), this.getCommonSettingData(), this.getSubscribeInfo(), this.$hasShow && this.queryUserDetail());
            },
            getLicenseDetail() {
                this.$baseRequest({
                    url: '/api/purchase/ktt/license/detail',
                    $s: true,
                    $e: true,
                    $c: true
                }).then((t) => {
                    var s = (null == t ? void 0 : t.result) || {};
                    var i = (0, a.k)(t, 'result.mallAuditStatus');
                    var r = f[i] || '未认证';
                    this.setData({
                        licenseDetail: e(
                            e({}, s),
                            {},
                            {
                                licenseStatusText: r
                            }
                        )
                    });
                });
            },
            queryAddressAuditEntry() {
                this.$baseRequest({
                    url: '/api/ktt_gateway/user/mall/address/audit/entry/query',
                    $c: true,
                    $e: true
                })
                    .then((e) => {
                        var { entryVisible: t, auditStatus: a, subjectChangeAuditing: s } = (null == e ? void 0 : e.result) || {};
                        this.setData({
                            showAddressAudit: !!t,
                            addressAuditStatus: a || 0,
                            addressAuditSubjectChangeAuditing: !!s
                        });
                    })
                    .catch(a.e);
            },
            goToAddressAudit() {
                var {
                    licenseDetail: { mallAuditStatus: e },
                    addressAuditSubjectChangeAuditing: t
                } = this;
                return t
                    ? this.$showToast({
                          title: '主体变更审核中，请耐心等待'
                      })
                    : 2 === e
                    ? this.$showToast({
                          title: '入驻审核中，请耐心等待'
                      })
                    : 4 !== e
                    ? this.$showToast({
                          title: '暂未实名，请先完成实名入驻'
                      })
                    : (this.$addNextShowCallback(() => {
                          this.queryAddressAuditEntry();
                      }),
                      void (0, a.O)({
                          url: a.L.setBussinessAddress
                      }));
            },
            initCenterMenuModFromQuery() {
                var e = this.$query.center_menu_mod;
                if (void 0 !== this.$query.center_menu_mod) {
                    e = parseInt(e, 10);
                    this.setData({
                        centerMenuMod: this.isSelf ? e : _.CAPTAIN
                    });
                }
            },
            getSupportScene: (0, a._)(function () {
                var that = this;
                return (0, a.f)((0, r.db)().catch(a.e), function (t) {
                    t = t || {};
                    that.setData({
                        supportScenes: t.supportScenes || []
                    });
                });
            }),
            checkMyAdminPerm() {
                this.queryMyAdminPerm(false, () => {
                    this.setData({
                        homepageSetting: this.checkPerm('homepage_setting', false),
                        helpSellGroupOwner: this.checkPerm('helpsellgroupowner', false),
                        orderExportSetting: this.checkPerm('order_export', false)
                    });
                });
            },
            changeRefundSetting: (0, a._)(function (e) {
                var that = this;
                if (!that.isSettingRefund) {
                    that.isSettingRefund = true;
                    var { type: s } = (0, a.g)(e);
                    return (0, a.n)(
                        (0, a.o)(function () {
                            return (0, a.f)(
                                (0, a.ct)({
                                    data: {
                                        drawbackConstrain: s
                                    }
                                }),
                                function (e) {
                                    if (e) {
                                        (0, a.h)({
                                            title: '修改成功',
                                            icon: 'none'
                                        });
                                        that.setData({
                                            refundSettingType: s,
                                            showRefundSettingPanel: false
                                        });
                                    }
                                }
                            );
                        }, a.q),
                        function () {
                            that.isSettingRefund = false;
                        }
                    );
                }
            }),
            goToAutoRefundSetting() {
                (0, a.O)({
                    url: a.L.autoRefundSetting
                });
            },
            openRefundSettingPanel() {
                this.setData({
                    showRefundSettingPanel: true
                });
            },
            closeRefundSettingPanel() {
                this.setData({
                    showRefundSettingPanel: false
                });
            },
            goToPersonalSetting() {
                var { isSelf: e, homepageSetting: t } = this;
                e || t
                    ? ((0, a.y)({
                          page_el_sn: c.setPersonalPage
                      }),
                      (0, a.O)({
                          url: a.L.personalPageSetting
                      }))
                    : this.$showToast({
                          title: '无权限，请联系团长开通'
                      });
            },
            goToSetAdmin() {
                (0, a.y)({
                    page_el_sn: c.setAdmin
                });
                (0, a.O)({
                    url: a.L.myGroupMember,
                    params: {
                        tab: 'admin'
                    }
                });
            },
            goToSetHelpSell() {
                (0, a.y)({
                    page_el_sn: c.setHelpSell
                });
                (0, a.O)({
                    url: a.L.helpSellerManage,
                    params: {
                        userNo: this.$getCurrentProxyUserNo() || (0, a.ae)(),
                        tab_key: 1
                    }
                });
            },
            editPoster() {
                a.J.listenOnce(250, () => {
                    this.generateQrCode({
                        detail: {
                            scene: this.reGenerateScene,
                            canEditScene: this.canEditScene
                        }
                    });
                });
                (0, a.O)({
                    url: a.L.editPoster,
                    params: {
                        can_edit_scene: this.canEditScene
                    }
                });
            },
            goToSetClassOriente() {
                (0, a.y)({
                    page_el_sn: c.setClassOriente
                });
                (0, a.O)({
                    url: a.L.setClassOriente,
                    params: {
                        type: this.classOriention
                    }
                });
            },
            goToSetActivityMallEntrance() {
                (0, a.O)({
                    url: a.L.setActivityMallEntrance
                });
            },
            goToSetPrivacy() {
                var { fansStatShowMod: e, showCaptLevelToC: t, showCaptLevelEntryInSetting: s } = this;
                this.$eventChannel.cancel(309);
                this.$eventChannel.emitPromise(309, {
                    fansStatShowMod: !!e,
                    showCaptLevelToC: t,
                    showCaptLevelEntryInSetting: s
                });
                (0, a.O)({
                    url: a.L.privacySetting
                });
            },
            getAdminNum: (0, a._)(function () {
                var that = this;
                return (0, a.G)(
                    (0, a.o)(function () {
                        return (0, a.A)(i.g, function (t) {
                            that.setData({
                                adminNumber: t.adminCnt,
                                helpSellNumber: t.helpSellCnt,
                                showAdmin: /^\d+$/.test(t.adminCnt),
                                showHelpSell: /^\d+$/.test(t.helpSellCnt)
                            });
                        });
                    }, a.q)
                );
            }),
            getSettingData: (0, a._)(function () {
                var that = this;
                return (0, a.f)((0, r.dc)().catch(a.e), function (t) {
                    var { sideBarType: a = 0 } = t || {};
                    that.setData({
                        showClassOriention: true,
                        classOriention: a
                    });
                });
            }),
            getCommonSettingData: (0, a._)(function () {
                var that = this;
                return (0, a.G)(
                    (0, a.o)(
                        function () {
                            return (0, a.f)(
                                (0, n.g)({
                                    data: {
                                        settingGroup: 5
                                    }
                                }),
                                function (t) {
                                    t = t || {};
                                    var { centerMenuMod: s = _.CAPTAIN, orderShareShowModal: i } = t.result || {};
                                    var n = (0, a.k)(t || {}, 'result.mallThemeSetting.mallThemeOption') || [];
                                    var o = (0, a.k)(t || {}, 'result.tagSetting.tagSelected') || false;
                                    var u = (0, a.k)(t || {}, 'result.refundSetting.drawbackConstrain') || d.R.ALLOW;
                                    var l = (0, a.k)(t || {}, 'result.groupCateShowMod') || false;
                                    var h = (0, a.k)(t || {}, 'result.expressTraceBizMod') || false;
                                    var g = (0, a.k)(t || {}, 'result.gameplaySetting.feedsTheme') || '';
                                    var S = (0, a.k)(t || {}, 'result.fansStatShowMod');
                                    var c = (0, a.k)(t || {}, 'result.showCaptLevelToC');
                                    var p = (0, a.k)(t || {}, 'result.showCaptLevelEntryInSetting');
                                    var T = (0, a.k)(t || {}, 'result.waterMarkSetting.waterMarkEnable') || false;
                                    var A = (0, a.k)(t || {}, 'result.returnAfsCloseOption') || r.cT.DEFAULT;
                                    var f = (0, a.k)(t || {}, 'result.deliverySetting.nonDyRegionCnt') || 0;
                                    var m = (0, a.k)(t || {}, 'result.autoRefundSetting.isAutoRefund') || false;
                                    var C = a.N.price((0, a.k)(t || {}, 'result.autoRefundSetting.refundAmount') || 0, 100);
                                    var E = n.filter((e) => !!e.selected);
                                    var P = that.getSetSkinStorageInfo();
                                    var O = '';
                                    if (E.length) {
                                        O = '默认皮肤' === E[0].themeName ? '默认' : E[0].themeName;
                                    }
                                    that.setData({
                                        settingValueInited: true,
                                        feedsTheme: g,
                                        waterMarkEnable: T,
                                        settingSkinText: O || '',
                                        showSetSkinRedPoint: '默认' === O && !P,
                                        tagSelected: o,
                                        groupCateShowMod: l,
                                        expressTraceBizMod: h,
                                        refundSettingType: u,
                                        fansStatShowMod: S,
                                        groupVideoDownloadMod: !!(0, a.k)(t, 'result.groupVideoDownloadMod'),
                                        centerMenuMod: that.isSelf ? s : _.CAPTAIN,
                                        nonDyRegionText: f > 0 ? '已设置' : '未设置',
                                        showCaptLevelToC: c,
                                        showCaptLevelEntryInSetting: p,
                                        returnAfsCloseOption: A,
                                        payOrderShareTagSet: 1 === i,
                                        autoRefundSettingText: m ? '订单金额最高' + C + '元' : '未设置'
                                    });
                                }
                            );
                        },
                        function () {
                            that.setData({
                                settingValueInited: true
                            });
                        }
                    )
                );
            }),
            handleToVideoDownloadSetting() {
                var { groupVideoDownloadMod: e } = this;
                (0, a.O)({
                    url: a.L.videoDownloadSetting,
                    params: {
                        is_selected: e ? 1 : ''
                    }
                });
            },
            goToSetWaterMark() {
                (0, a.y)({
                    page_el_sn: c.setWaterMark
                });
                (0, a.O)({
                    url: a.L.setWaterMark
                });
            },
            navToReceiveAddress() {
                (0, a.O)({
                    url: a.L.address,
                    params: {
                        is_ctr_address: true
                    }
                });
            },
            navToReturnAddress() {
                (0, a.O)({
                    url: a.L.addressManage,
                    params: {
                        is_ctr_address: true
                    }
                });
            },
            getRequestConfigByScene(e) {
                switch (e) {
                    case 2:
                    default:
                        this.setData({
                            showClose: false
                        });
                        return {
                            shareScene: 2,
                            shareType: o.S.POSTER
                        };
                    case 16:
                        this.setData({
                            showClose: false
                        });
                        return {
                            shareScene: 16,
                            shareType: o.S.POSTER
                        };
                    case 28:
                        this.setData({
                            showClose: false
                        });
                        return {
                            shareScene: 28,
                            shareType: o.S.POSTER
                        };
                    case 26:
                        this.setData({
                            showClose: true
                        });
                        return {
                            shareScene: 26,
                            shareType: o.S.POSTER
                        };
                    case 19:
                        this.setData({
                            showClose: false
                        });
                        return {
                            shareScene: 19,
                            shareType: o.S.POSTER
                        };
                    case 6:
                        this.setData({
                            showClose: false
                        });
                        return {
                            shareScene: 6,
                            shareType: o.S.POSTER
                        };
                }
            },
            generateQrCode: (0, a._)(function (t) {
                var that = this;
                var { scene: i, canEditScene: r, log: n } = (0, a.g)(t);
                if (n) {
                    that.$click({
                        page_el_sn: n
                    });
                }
                that.canEditScene = r;
                (that.supportScenes || []).includes(r)
                    ? ((that.reGenerateScene = i),
                      that.setData({
                          hasEditBtn: true
                      }))
                    : that.setData({
                          hasEditBtn: false
                      });
                that.$showLoading({
                    title: '图片生成中...'
                });
                var o = that.getRequestConfigByScene(i) || {};
                return (0, a.f)(
                    that
                        .$generalShareTicket(
                            {
                                data: e({}, o)
                            },
                            false
                        )
                        .catch(a.e),
                    function (e) {
                        var t = (e || {}).result;
                        if (t) {
                            var a = t && t.imageUrl ? t.imageUrl : '';
                            that.setData(
                                {
                                    qrCodeData: {
                                        url: a
                                    }
                                },
                                () => {
                                    that.$hideLoading();
                                    that.setData({
                                        showQrCode: true
                                    });
                                }
                            );
                        } else {
                            that.$hideLoading();
                        }
                    }
                );
            }),
            saveQrCode: (0, a._)(function (e) {
                var that = this;
                var { qrCodeData: s } = that;
                var i = (0, a.dJ)(s.url);
                (0, a.Q)(i)
                    .then(() => {
                        that.setData({
                            showQrCode: false
                        });
                    })
                    .catch(a.e);
                return (0, a.f)();
            }),
            goToSetSkin() {
                a.w.setStorageSync('48', true);
                (0, a.O)({
                    url: a.L.settingSkin
                });
            },
            goToSetFeed() {
                (0, a.O)({
                    url: a.L.settingFeed
                });
            },
            goToSetTag() {
                (0, a.O)({
                    url: a.L.areaRankLabelSet
                });
            },
            goToSetNoShipping() {
                (0, a.O)({
                    url: a.L.settingNoShipping
                });
            },
            goPromoLink() {
                (0, a.O)({
                    url: a.L.promoLinkPreview
                });
            },
            getSetSkinStorageInfo() {
                var e;
                try {
                    e = !!a.w.getStorageSync('48');
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                    e = true;
                }
                return e;
            },
            goToSetGroupCate() {
                (0, a.O)({
                    url: a.L.groupCateShowSetting
                });
            },
            goToSetOrderLogistics() {
                (0, a.O)({
                    url: a.L.orderLogisticsSetting
                });
            },
            navToMpSubscribeSettings() {
                (0, a.O)({
                    url: a.L.mpSubscribeSettings
                });
            },
            toggleHeaderSelect() {
                if (this.isSelf) {
                    this.setData({
                        pageSelectPanelVisible: !this.pageSelectPanelVisible
                    });
                }
            },
            handlePageSelect: (0, a._)(function (e) {
                var that = this;
                var { page: s = {} } = (0, a.g)(e);
                if (that.centerMenuMod !== s.type) {
                    return (0, a.f)(
                        (0, a.ct)({
                            data: {
                                centerMenuMod: s.type
                            }
                        }).catch(() => {}),
                        function (e) {
                            if (e) {
                                that.setData({
                                    centerMenuMod: s.type
                                });
                                that.$showToast({
                                    title: '切换成功'
                                });
                                that.toggleHeaderSelect();
                                a.J.cancelEvent(159);
                                a.J.trigger(159);
                            }
                        }
                    );
                }
                that.toggleHeaderSelect();
            }),
            queryUserDetail: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    that.$baseRequest(e({}, g.q)).catch(() => {}),
                    function (e) {
                        if (e && e.success) {
                            var { avatar: a = '' } = e.result || {};
                            that.setData({
                                avatar: a
                            });
                        }
                    }
                );
            }),
            loadMsgPushSetting: (0, a._)(function () {
                var that = this;
                return (0, a.f)(
                    (0, r.c7)().catch(() => {}),
                    function (t) {
                        if (t && t.success) {
                            var { userPushMsgSettingVolist: a = [] } = t.result || {};
                            var s = a.filter((e) => [r.c6.ALL, r.c6.GROUP_MEMBER].includes(e.dimension));
                            that.setData({
                                msgPushList: s
                            });
                        }
                    }
                );
            }),
            handleSubscribeBtn() {
                this.handleSubscribe();
            },
            hideSubscribeTipsBar() {
                this.setData({
                    subscribeTipsBarVisible: false
                });
            },
            handleSubscribe() {
                if (this.showSubscribeGuide) {
                    this.showGuideDialog();
                }
            },
            showGuideDialog() {
                this.setData({
                    guideDialogVisible: true
                });
            },
            hideGuideDialog() {
                this.setData({
                    guideDialogVisible: false
                });
            },
            handleForwardArticle() {
                this.goToMpArticle();
                this.hideGuideDialog();
            },
            goToMpArticle() {
                if (this._bK) {
                    this._bK();
                }
            },
            modifyMsgPushSetting: (0, a._)(function (e) {
                var that = this;
                that.$showLoading({
                    mask: true
                });
                var { accountId: s, value: i = false } = (0, a.g)(e);
                return (0, a.f)(
                    (0, r.c8)({
                        data: {
                            userPushMsgSettingVolist: [
                                {
                                    accountId: s,
                                    needPush: i
                                }
                            ]
                        }
                    }).catch(() => {}),
                    function () {
                        return (0, a.f)(that.loadMsgPushSetting(), function () {
                            that.$hideLoading();
                        });
                    }
                );
            }),
            getSubscribeInfo: (0, a._)(function () {
                var e = this._bI;
                return (0, a.f)(e && this._bI(u.M.PERSON_CENTER_GUIDE), function (e) {}, !e);
            }),
            handleReadProtocol(e) {
                var { type: t } = (0, a.g)(e);
                (0, a.a5)(t);
            },
            handleReadProtocolFile(e) {
                var { type: t } = (0, a.g)(e);
                (0, a.eA)(t);
            },
            openWebProtocal(e) {
                var { type: t } = (0, a.g)(e);
                (0, a.eC)({
                    path: t
                });
            },
            goToErpAuthManage() {
                (0, a.O)({
                    url: a.L.erpAuthManage
                });
            },
            navToOrderExportSetting() {
                (0, a.O)({
                    url: a.L.orderExportSetting
                });
            },
            goToSetAutoPlan() {
                (0, a.O)({
                    url: a.L.autoBatchPlan,
                    params: {
                        close: 1
                    }
                });
            },
            getAutoPlanEntry() {
                this.$baseRequest({
                    url: '/api/ktt_gameplay/star_leader/help_sell/auto/entry/query',
                    $c: true
                }).then((e) => {
                    var {
                        result: { hasEntry: t }
                    } = e;
                    this.setData({
                        hasAutoPlanEntry: t
                    });
                });
            },
            goToReturnAutoCloseSetting() {
                (0, a.O)({
                    url: a.L.returnAutoCloseSetting,
                    params: {
                        is_selected: this.returnAfsCloseOption === r.cT.NO_SHIP_AFTER_7_DAY ? '1' : ''
                    }
                });
            },
            handleStickerPoster() {
                this.$click({
                    page_el_sn: 9227839
                });
                (0, a.O)({
                    url: a.L.createStickerPoster
                });
            },
            goRelateWechatPage() {
                (0, a.T)({
                    pageName: 'ktt_relate_wechat',
                    params: {
                        user_no: (0, a.ae)() || '',
                        link_type: 1
                    }
                });
            },
            goToSetOrderShareTag() {
                (0, a.T)({
                    pageName: 'ktt_set_pay_success_share'
                });
            },
            goLicense() {
                var { licenseDetail: e } = this;
                if (4 !== e.mallAuditStatus) {
                    return 2 === e.mallAuditStatus
                        ? this.$showToast({
                              title: '入驻审核中，请耐心等待'
                          })
                        : void (0, a.O)({
                              url: a.L.finance,
                              params: {
                                  show_auth_modal: 1
                              }
                          });
                }
            },
            goPermitLicence() {
                var { licenseDetail: e } = this;
                return 2 === e.mallAuditStatus
                    ? this.$showToast({
                          title: '入驻审核中，请耐心等待'
                      })
                    : 4 !== e.mallAuditStatus
                    ? this.$showToast({
                          title: '暂未实名，请先完成实名入驻'
                      })
                    : void (0, a.O)({
                          url: a.L.authBusinessLicenseList
                      });
            },
            goAddBrand() {
                var {
                    licenseDetail: { mallAuditStatus: e }
                } = this;
                return 2 === e
                    ? this.$showToast({
                          title: '入驻审核中，请耐心等待'
                      })
                    : 4 !== e
                    ? this.$showToast({
                          title: '暂未实名，请先完成实名入驻'
                      })
                    : void (0, a.O)({
                          url: a.L.brandQualificationsList
                      });
            },
            goToOtherSetting() {
                (0, a.T)({
                    pageName: 'ktt_other_setting'
                });
            }
        }
    )
);
</script>
<style>
.cbt {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    width: 100%;
}
.cbt,
.cbt .df7 {
    position: relative;
}
.cbt .aor {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 22rpx;
    margin-left: 10rpx;
    position: absolute;
    right: -28rpx;
    top: 15rpx;
    transform: rotate(90deg);
    width: 22rpx;
}
.df8 {
    background-color: #fff;
}
.df8 .df9 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 34rpx;
    height: 112rpx;
    justify-content: center;
}
.df8 .df9 .df_ {
    line-height: 1;
    position: relative;
}
.aj8 {
    background-color: rgba(0, 0, 0, 0.5);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 2000;
}
.c96 {
    align-items: center;
    background: #fff9e4;
    display: flex;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 24rpx 0 32rpx;
}
.c96 .c97 {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
}
.c96 .c98 {
    align-items: center;
    display: flex;
}
.c96 .c99 {
    background: var(--theme-color-green, #07c160);
    border-radius: 4rpx;
    color: #fff;
    font-size: 26rpx;
    line-height: 26rpx;
    padding: 10rpx 22rpx;
    position: relative;
}
.c96 .c9_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/954b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 24rpx;
    position: relative;
    width: 26rpx;
}
.c96 .c9_::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.c_e {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: 360rpx;
    padding-top: 48rpx;
    width: 590rpx;
}
.c_e .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.c_e .d4,
.c_e .t {
    line-height: 1;
    margin-bottom: 56rpx;
}
.c_e .d4 {
    color: #58595b;
    font-size: 30rpx;
}
.c_e .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 502rpx;
}
.df- {
    background-color: #f0f0f0;
    position: relative;
}
.df- .b11 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    line-height: 32rpx;
    padding-left: 32rpx;
    width: 100%;
}
.df- .dga {
    height: 24rpx;
    width: 100%;
}
.df- .vy {
    align-items: center;
    background-color: #fff;
    display: flex;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    height: 96rpx;
    justify-content: space-between;
    overflow: hidden;
    padding: 0 32rpx;
    position: relative;
}
.df- .vy:not(:last-of-type)::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    display: block;
    height: 1px;
    left: 32rpx;
    position: absolute;
    width: calc(100% - 32rpx);
}
.df- .vy.dgb {
    height: 112rpx;
}
.df- .vy.dgc {
    height: 136rpx;
}
.df- .vy .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    position: relative;
}
.df- .vy .j2,
.df- .vy .j2 .dgd {
    align-items: center;
    display: flex;
}
.df- .vy .j2 .dgd {
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 18rpx 18rpx 18rpx 0;
    color: #fff;
    font-size: 20rpx;
    height: 36rpx;
    justify-content: center;
    position: absolute;
    right: -40rpx;
    top: -18rpx;
    width: 40rpx;
}
.df- .vy .nj {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.df- .vy .nj .h {
    border-radius: 8rpx;
    display: block;
    height: 64rpx;
    width: 64rpx;
}
.df- .vy .nj .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/43f6.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    position: relative;
    width: 24rpx;
}
.df- .vy .nj .dge {
    height: 24rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.df- .vy .nj .dl {
    color: #9c9c9c;
}
.df- .vy .nj .dgf,
.df- .vy .nj .dgg,
.df- .vy .nj .dl {
    font-size: 30rpx;
    line-height: 30rpx;
}
.df- .vy .nj .dgf .d4,
.df- .vy .nj .dgg .d4,
.df- .vy .nj .dl .d4 {
    margin-left: 4rpx;
}
.df- .vy .nj .dgf {
    color: #fa5151;
}
.df- .vy .nj .dgg {
    color: #ff6722;
}
.df- .ct7 {
    flex: 1;
    text-align: left;
}
.df- .ct7 .c_a {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-bottom: 18rpx;
}
.df- .ct7 .c_b {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.df- .c-4 {
    background-color: #f0f0f0;
    padding: 24rpx 0 48rpx;
    text-align: center;
}
.df- .gw {
    color: var(--theme-color-green, #07c160);
    display: flex;
    flex-wrap: wrap;
    font-size: 26rpx;
    justify-content: center;
    line-height: 40rpx;
    padding: 0 100rpx;
    text-align: center;
}
.df- .dgj {
    white-space: nowrap;
}
.df- .dgk {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 22rpx;
    margin-top: 10rpx;
}
.df- .nl {
    margin-left: 12rpx;
    margin-right: 16rpx;
}
.dgl {
    align-items: center;
    background-color: #ff6722;
    border-radius: 24rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    line-height: 24rpx;
    padding: 0 12rpx;
}
.df- .nj {
    opacity: 0;
}
.df-.dgm .nj {
    opacity: 1;
    transition: opacity 0.1s;
}
</style>
