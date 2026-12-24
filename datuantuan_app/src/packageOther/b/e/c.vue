<template>
    <view>
        <v v-if="!messageItem.hidden">
            <block v-if="messageItem.content === '团详卡片'">
                <v
                    @longpress.native="hD($event, { linkUrl: item.element.linkUrl })"
                    @tap.native="goToActivity($event, { linkUrl: item.element.linkUrl })"
                    :class="'fg3 ' + (isLeft ? 'left' : '')"
                    :data-link-url="item.element.linkUrl"
                    v-for="(item, index) in messageItem.info.templateList"
                    :key="index"
                >
                    <v class="fg5" v-if="isLeft"></v>

                    <v class="ev" v-else></v>

                    <v class="fg4">
                        <v class="e9">
                            <p0 externalClass="e_" mode="aspectFill" :src="item.element.thumbUrl"></p0>
                        </v>
                        <v class="t" v-if="tools.showTitle(item.element.goodsName)">{{ item.element.goodsName }}</v>
                        <v class="ep" v-if="item.element.showPrice">
                            <text>¥</text>
                            {{ item.element.discountTag }}
                        </v>
                    </v>

                    <pz noCopy @handleLongpress="hD" @switchMsgWithdrawOperation="hE" :idx="idx" :messageItem="messageItem" :show="showMessageItemOperator & !isLeft"></pz>
                </v>
            </block>
            <v @longpress.native="hD" :class="'fha ' + (isLeft ? 'left' : '')" v-else-if="messageItem.content === '订单卡片'">
                <v class="fg5" v-if="isLeft"></v>
                <v class="ev" v-else></v>
                <v @tap.native="goToOrder($event, { list: messageItem.info.templateList })" class="fhb" :data-list="messageItem.info.templateList">
                    <v class="a6h" v-if="item.template === 'single_goods_card'" v-for="(item, index) in messageItem.info.templateList" :key="index">
                        <v class="e9">
                            <p0 mode="aspectFill" :src="item.element.thumbUrl"></p0>
                        </v>

                        <v class="adg">
                            <v class="age">
                                <text class="d0">{{ item.element.goodsName }}</text>
                            </v>
                            <v class="dsl">
                                <text class="ep">¥{{ tools.stdFormatPrice(item.element.price) }}</text>
                                <text class="g5">+{{ item.element.count }}</text>
                            </v>
                        </v>
                    </v>
                </v>
                <pz noCopy @handleLongpress="hD" @switchMsgWithdrawOperation="hE" :idx="idx" :messageItem="messageItem" :show="showMessageItemOperator & !isLeft"></pz>
            </v>
            <e @onImpr="onHoverCallImpr" v-else-if="messageItem.content === '晒单卡片'">
                <v @longpress.native="hD" :class="'fha ' + (isLeft ? 'left' : '')">
                    <v class="fg5" v-if="isLeft"></v>
                    <v class="ev" v-else></v>
                    <v @tap.native="Po($event, { list: messageItem.info.templateList })" class="fhc" :data-list="messageItem.info.templateList">
                        <v class="fhd" v-for="(item, index) in messageItem.info.templateList" :key="index">
                            <v v-if="item.template === 'text'">{{ item.element.text }}</v>

                            <v v-if="item.template === 'single_image'">
                                <a :src="item.element.url"></a>
                            </v>
                        </v>
                        <v class="fhe">此消息由机器人发送</v>
                    </v>
                    <pz noCopy @handleLongpress="hD" @switchMsgWithdrawOperation="hE" :idx="idx" :messageItem="messageItem" :show="showMessageItemOperator & !isLeft"></pz>
                </v>
            </e>
            <v class="fg-" v-else-if="messageItem.type === MESSAGE_TYPE.ENTERPRISE_WECHAT && isLeft">
                <v class="fg5"></v>
                <p2 :messageItem="messageItem"></p2>
            </v>
            <e @onImpr="Pp" v-else-if="imgUtil.includes(msgCardTemplate, messageItem.templateName)">
                <v
                    @longpress.native="hD($event, { templateList: messageItem.info.templateList, templateName: messageItem.templateName })"
                    @tap.native="Pr($event, { templateList: messageItem.info.templateList, templateName: messageItem.templateName })"
                    :class="
                        'dct ' +
                        (imgUtil.includes(wholeWidthTemplate, messageItem.templateName) ? 'fhf' : 'fhg') +
                        ' ' +
                        (messageItem.templateName === CARD_METHOD_NAME.KTT_CS_LOCAL_LIFE_CUSTOMER_SERVICE ? 'fhh' : '') +
                        ' ' +
                        (imgUtil.includes(widthArrowCardTemplate, messageItem.templateName) ? 'fhi' : '')
                    "
                    :data-template-list="messageItem.info.templateList"
                    :data-template-name="messageItem.templateName"
                >
                    <block v-if="imgUtil.includes(arrowCardTemplate, messageItem.templateName)">
                        <v class="fg5" v-if="isLeft"></v>
                        <v class="ev" v-else></v>
                    </block>
                    <p3 :messageItem="messageItem" v-if="messageItem.templateName === CARD_METHOD_NAME.KTT_CS_REMIND_ADD_MATERIAL"></p3>
                    <p2
                        :bigCommanderUserNo="bigCommanderUserNo"
                        :messageItem="messageItem"
                        v-else-if="messageItem.templateName === CARD_METHOD_NAME.KTT_CS_LOCAL_LIFE_CUSTOMER_SERVICE"
                    ></p2>
                    <p1 :messageItem="messageItem" v-else-if="messageItem.templateName === CARD_METHOD_NAME.KTT_CS_SEND_EXCLUSIVE_COUPON_DETAIL_CARD"></p1>
                    <block v-else>
                        <block v-for="(item, index) in messageItem.info.templateList" :key="index">
                            <v class="t" v-if="item.template === FLOOR_TEMPLATE_TYPE.TITLE">{{ item.element.text }}</v>

                            <v
                                @tap.native.stop.prevent.capture="Pq($event, { templateItem: item })"
                                class="l_"
                                :data-template-item="item"
                                v-if="item.template === FLOOR_TEMPLATE_TYPE.SHORT_GOODS_CARD"
                            >
                                <v class="e9">
                                    <p0 mode="aspectFill" :src="item.element.thumbUrl"></p0>
                                </v>
                                <v class="dl">
                                    <v class="t">{{ item.element.goodsName }}</v>
                                    <v class="ep">
                                        <v class="fhk">¥</v>
                                        {{ item.element.discountTag }}
                                    </v>
                                </v>
                            </v>

                            <v class="h9" v-if="item.template === FLOOR_TEMPLATE_TYPE.DIVIDER"></v>

                            <v class="l-" v-if="item.template === FLOOR_TEMPLATE_TYPE.DESC_BUTTON">
                                <text class="fhl">{{ item.element.text }}</text>
                                <text @tap.stop.prevent="send" class="fhm" :data-click-action="item.element.button.clickAction">{{ item.element.button.text }}</text>
                            </v>

                            <v @longpress.native="hD" class="fhn" v-if="item.template === FLOOR_TEMPLATE_TYPE.SINGLE_GOODS_CARD">
                                <v class="dd">
                                    <v class="e9">
                                        <p0 mode="aspectFill" :src="item.element.thumbUrl"></p0>
                                    </v>
                                    <v class="adg">
                                        <v class="d0">{{ item.element.goodsName }}</v>
                                        <v class="fho">
                                            <text class="ep">
                                                <text>¥</text>
                                                {{ tools.stdFormatPrice(item.element.price) }}
                                            </text>
                                            <text class="g5">+{{ item.element.count }}件</text>
                                        </v>
                                    </v>
                                </v>
                            </v>

                            <v
                                @tap.native.stop.prevent="send($event, { clickAction: item.element.button.clickAction })"
                                class="fhp"
                                :data-click-action="item.element.button.clickAction"
                                v-if="item.template === FLOOR_TEMPLATE_TYPE.SINGLE_BUTTON"
                            >
                                <text>{{ item.element.button.text }}</text>
                            </v>

                            <v
                                :class="'d4 ' + (messageItem.templateName === 'ktt_cs_share_activity_no_participant' ? 'fhv' : '')"
                                :style="
                                    messageItem.info.templateList[index + 1] && messageItem.info.templateList[index + 1].template === FLOOR_TEMPLATE_TYPE.SINGLE_IMAGE
                                        ? 'font-size: 30rpx;line-height: 42rpx;margin-bottom: 10rpx;'
                                        : ''
                                "
                                v-if="item.template === FLOOR_TEMPLATE_TYPE.TEXT"
                            >
                                {{ item.element.text }}
                            </v>

                            <v
                                :class="messageItem.templateName === 'ktt_cs_share_activity_no_participant' ? 'fhq' : 'fhj'"
                                v-if="item.template === FLOOR_TEMPLATE_TYPE.SINGLE_IMAGE"
                            >
                                <p0
                                    externalClass="e_"
                                    :mode="messageItem.templateName === 'ktt_cs_share_activity_no_participant' ? 'widthFix' : 'aspectFill'"
                                    :src="
                                        item.element.url +
                                        (imgUtil.includes(DOUBLE_CLEAR_CARD_TEMPLATE, messageItem.templateName) ? SINGLE_IMG_COMPRESS.DOUBLE : SINGLE_IMG_COMPRESS.DEFAULT)
                                    "
                                ></p0>
                            </v>

                            <v
                                @tap.native.stop.prevent.capture="Pq($event, { templateItem: item })"
                                class="fhr"
                                :data-template-item="item"
                                v-if="item.template === FLOOR_TEMPLATE_TYPE.FLOAT_LAYER_PICTURE"
                            >
                                <p0 externalClass="b93" mode="aspectFill" :src="item.element.url + '?imageMogr2/thumbnail/!800x800r/quality/100'"></p0>
                                <v class="fhs">
                                    <v class="fht">{{ item.element.left }}</v>
                                    <v class="fhu">￥{{ item.element.right }}</v>
                                </v>
                            </v>
                        </block>
                    </block>
                    <pz noCopy @handleLongpress="hD" @switchMsgWithdrawOperation="hE" :idx="idx" :messageItem="messageItem" :show="showMessageItemOperator & !isLeft"></pz>
                </v>
            </e>
        </v>
    </view>
</template>

<script>
import pz from '../f/a';
import __wtu_imp_e from '../../../e/b1/b';
import p1 from './a/c/a';
import p2 from './a/a/a';
import p3 from './a/b/a';
import p0 from '../c/a';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
var _ = require('../../c');
require('../../../n/bh/a');
var t = {
    TITLE: 'title',
    TEXT: 'text',
    SINGLE_GOODS_CARD: 'single_goods_card',
    SHORT_GOODS_CARD: 'short_goods_card',
    SINGLE_BUTTON: 'single_button',
    DESC_BUTTON: 'desc_button',
    DIVIDER: 'divider',
    FLOAT_LAYER_PICTURE: 'float_layer_picture',
    SINGLE_IMAGE: 'single_image'
};
var a = [
    'ktt_cs_invite_help_sell_card',
    'ktt_cs_batch_supply_group_card',
    'ktt_cs_supply_group_card',
    'ktt_cs_send_exclusive_coupon_card',
    'ktt_cs_remind_add_material',
    'ktt_cs_supply_invite_judge',
    'ktt_cs_invite_bind_new_card',
    'ktt_cs_business_help_sell_recall',
    'ktt_cs_help_sell_topic_activity_recall',
    'ktt_cs_local_life_customer_service',
    'ktt_cs_send_exclusive_coupon_detail_card',
    'ktt_cs_invitation_recommend_helpsell_card',
    'ktt_cs_share_activity_no_participant'
];
var r = ['ktt_visitor_enter_conv_auto_send_order_card', 'ktt_visitor_click_recommend_group', 'ktt_visitor_enter_conv_auto_send_group_card'];
var s = ['ktt_cs_will_lose_help_sell_recall'];
(0, e.p)({
    b: [_.m],
    p: {
        messageItem: [3, {}],
        selfRole: [1, 0],
        isLeft: [2, false],
        showMessageItemOperator: [2, false],
        idx: [1, -1],
        bigCommanderUserNo: [0, '']
    },
    d: {
        CARD_METHOD_NAME: _.C,
        SINGLE_IMG_COMPRESS: {
            DEFAULT: '?imageMogr2/thumbnail/!250x250r',
            DOUBLE: '?imageMogr2/thumbnail/!400x400r'
        },
        MESSAGE_TYPE: _.M,
        msgCardTemplate: r.concat(a).concat(s),
        wholeWidthTemplate: r,
        arrowCardTemplate: a,
        widthArrowCardTemplate: s,
        DOUBLE_CLEAR_CARD_TEMPLATE: ['ktt_cs_will_lose_help_sell_recall'],
        FLOOR_TEMPLATE_TYPE: t
    },
    m: {
        goToActivity(t) {
            var { linkUrl: a } = (0, e.g)(t);
            this.$click({
                page_el_sn: _.T.CLICK_GROUP_CARD
            });
            var { collectionActivityNo: r, displayType: s, activityNo: i, activity_no: l } = JSON.parse(a);
            var {
                selfRole: c,
                messageItem: { templateName: n }
            } = this;
            var o = r || l || i;
            if (o) {
                (0, e.bK)(o, {
                    isSelf: c === _.b,
                    activityParams: (0, e.r)({
                        _x_rec_universal_src: 'ktt_cs_batch_supply_group_card' === n ? '45' : '47'
                    }),
                    displayType: s
                });
            }
        },
        goToOrder(t) {
            this.$click({
                page_el_sn: _.T.CLICK_ORDER_CARD
            });
            var { list: a } = (0, e.g)(t);
            try {
                var r = (0, e.k)(a[0], 'element.linkUrl') || '';
                var s = JSON.parse(r);
                var { selfRole: i } = this;
                (0, e.O)({
                    url: i === _.b ? e.L.orderDetailB : e.L.orderDetail,
                    params: {
                        order_sn: s.parentOrderSn
                    }
                });
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
        },
        Po(t) {
            this.$click({
                page_el_sn: _.T.CLICK_SHARE_ORDER_CARD
            });
            var { list: a } = (0, e.g)(t);
            try {
                var r = ((0, e.k)(a[1], 'element.clickAction.params.search') || '').split('=')[1];
                (0, e.O)({
                    url: e.L.publishShareOrder,
                    params: {
                        order_sn: r
                    }
                });
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                console.log('e', t);
            }
        },
        Pp() {
            var e;
            var t;
            this.$impr({
                page_el_sn: _.T.CLICK_HELP_SALE_CARD,
                extParams: {
                    template_name: null === (t = null === (e = this) || void 0 === e ? void 0 : e.messageItem) || void 0 === t ? void 0 : t.templateName
                }
            });
        },
        send(_) {
            var { clickAction: t } = (0, e.g)(_);
            var a = (0, e.k)(t, 'params.methodName') || '';
            var r = (0, e.k)(t, 'params.methodParam') || '';
            var s = {
                methodName: a,
                methodParam: r,
                additionalParams: JSON.parse(r)
            };
            this.t('send', {
                clickAction: s
            });
        },
        Pq(_) {
            var { templateItem: t } = (0, e.g)(_);
            if ('short_goods_card' === (t = t || {}).template) {
                var a = (0, e.k)(t, 'element.linkUrl');
                if (a) {
                    this.goToActivity({
                        detail: {
                            linkUrl: a
                        }
                    });
                }
            } else {
                var r = (0, e.k)(t, 'element.clickAction.params.webKey');
                var s = (0, e.k)(t, 'element.clickAction.params.search');
                if (r && s) {
                    (0, e.O)({
                        url: r + '?' + s
                    });
                }
            }
        },
        Pr(a) {
            var r;
            var { templateList: s, templateName: i } = (0, e.g)(a);
            var l = (null == s ? void 0 : s.filter((e) => e.template === t.SINGLE_IMAGE)) || [];
            var c = ['ktt_cs_business_help_sell_recall', 'ktt_cs_help_sell_topic_activity_recall'].indexOf(i) > -1;
            if (c) {
                r = (0, e.bB)('?' + (0, e.k)(l, '0.element.clickAction.params.search')).transparent_plan_id;
            }
            if (l.length) {
                var n = (0, e.k)(l[0], 'element.clickAction') || {};
                if ('forward' === n.params.direction) {
                    var { webKey: o = e.L.index, search: p } = n.params || {};
                    var m = {};
                    if (o === e.L.activity) {
                        var d = 'ktt_cs_batch_supply_group_card' === i ? '45' : '47';
                        Object.assign(m, {
                            _x_rec_universal_src: d
                        });
                    }
                    if (c) {
                        Object.assign(m, {
                            _x_rec_chain_src: '47',
                            _x_sub_chain_src: r
                        });
                    }
                    if ('ktt_cs_share_activity_no_participant' === i) {
                        Object.assign(m, {
                            _x_rec_universal_src: '102'
                        });
                    }
                    (0, e.O)({
                        url: o + '?' + p,
                        params: m
                    });
                }
            }
            if ('ktt_cs_invite_help_sell_card' === i || 'ktt_cs_supply_group_card' === i || 'ktt_cs_batch_supply_group_card' === i)
                this.$click({
                    page_el_sn: _.T.CLICK_HELP_SALE_CARD,
                    extParams: {
                        template_name: i
                    }
                });
            else if ('ktt_cs_share_activity_no_participant' === i) {
                this.$click({
                    page_el_sn: _.T.highPotentialUser
                });
            } else {
                var h = {
                    card_name: i
                };
                if (c) {
                    h.plan_id = r;
                }
                this.$click({
                    page_el_sn: _.T.FLOOR_CARD,
                    extParams: h
                });
            }
        },
        onHoverCallImpr() {
            this.$impr({
                page_el_sn: _.T.CLICK_SHARE_ORDER_CARD
            });
        }
    }
});
</script>
<style>
.left {
    left: 24rpx;
}
.fg3 {
    position: relative;
    right: 12rpx;
    width: 456rpx;
}
.fg3 .fg4 {
    background: #fff;
    border-radius: 8rpx;
    padding: 24rpx;
    width: 446rpx;
}
.fg3 .fg4 .e9 {
    border-radius: 4rpx;
    height: 398rpx;
    position: relative;
    width: 398rpx;
}
.fg3 .fg4 .e9::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.fg3 .fg4 .e9 .e_,
.fg3 .fg4 .e9::after {
    height: 398rpx;
    width: 398rpx;
}
.fg3 .fg4 .t {
    color: #151516;
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
    margin-top: 16rpx;
    overflow: hidden;
    width: 400rpx;
}
.fg3 .fg4 .ep {
    color: #ff6722;
    font-size: 36rpx;
    font-weight: 500;
    line-height: 28rpx;
    margin-top: 24rpx;
}
.fg3 .fg4 .ep text {
    font-size: 24rpx;
}
.fg- {
    background-color: #fff;
    border-radius: 4px;
    font-size: 0;
    left: 24rpx;
    padding: 24rpx;
    width: 470rpx;
}
.fg-,
.fha {
    position: relative;
}
.fha {
    right: 12rpx;
    width: 510rpx;
}
.fha .fhb {
    background: #fff;
    border-radius: 8rpx;
    width: 500rpx;
}
.fha .a6h {
    border-top: 2rpx solid #fafafa;
    display: flex;
    padding: 16rpx;
}
.fha .a6h:first-child {
    border: none;
}
.fha .a6h .e9 {
    border-radius: 4rpx;
    height: 132rpx;
    margin-right: 16rpx;
    position: relative;
    width: 132rpx;
}
.fha .a6h .e9::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    height: 132rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 132rpx;
}
.fha .a6h .e9 image {
    border-radius: 4rpx;
    height: 132rpx;
    width: 132rpx;
}
.fha .a6h .adg {
    flex-direction: column;
    width: 316rpx;
}
.fha .a6h .adg,
.fha .a6h .adg .age {
    display: flex;
    justify-content: space-between;
}
.fha .a6h .adg .age {
    align-items: center;
    color: #151516;
    font-size: 28rpx;
    line-height: 36rpx;
}
.fha .a6h .adg .age .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    height: 72rpx;
    max-width: 316rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.fha .a6h .adg .dsl {
    align-items: center;
    display: flex;
    height: 28rpx;
    justify-content: space-between;
    margin-bottom: 2rpx;
}
.fha .a6h .adg .dsl .ep {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 500;
}
.fha .a6h .adg .dsl .g5 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
}
.fha .fhc {
    background: #fff;
    border-radius: 8rpx;
    padding: 16rpx 24rpx 12rpx;
    width: 502rpx;
}
.fha .fhd {
    color: #151516;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 40rpx;
    text-align: justify;
}
.fha .fhd:first-child {
    margin-bottom: 12rpx;
}
.fha .fhd image {
    height: 330rpx;
    width: 456rpx;
}
.fha .fhe {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 20rpx;
    font-weight: 400;
    line-height: 24rpx;
    margin-top: 14rpx;
    padding-top: 10rpx;
}
.dct {
    background: #fff;
}
.dct.fhf {
    border-radius: 12rpx;
    margin: auto;
    padding: 32rpx 24rpx 8rpx;
    width: 710rpx;
}
.dct.fhg {
    border-radius: 8rpx;
    margin: 0 24rpx;
    padding: 24rpx 24rpx 14rpx;
    position: relative;
    width: 446rpx;
}
.dct.fhg.fhh {
    padding-bottom: 24rpx;
    width: 470rpx;
}
.dct.fhi {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 20rpx 24rpx 30rpx;
    width: 470rpx;
}
.dct.fhi .d4 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 420rpx;
    word-break: break-all;
}
.dct.fhi .fhj,
.dct.fhi .fhj .e_,
.dct.fhi .fhj::after {
    height: 336rpx;
    width: 420rpx;
}
.dct.fhi .fhj::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.dct .t {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.dct .l_ {
    display: flex;
    padding: 0rpx 0 24rpx;
}
.dct .l_ .e9 {
    margin-top: 6rpx;
    position: relative;
}
.dct .l_ .e9,
.dct .l_ .e9::after {
    border-radius: 4rpx;
    height: 120rpx;
    width: 120rpx;
}
.dct .l_ .e9::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.dct .l_ .e9 image {
    border-radius: 4rpx;
    height: 120rpx;
    width: 120rpx;
}
.dct .l_ .dl {
    margin-left: 16rpx;
    max-width: 494rpx;
}
.dct .l_ .dl .t {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    height: 84rpx;
    line-height: 42rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.dct .l_ .dl .ep {
    align-items: flex-end;
    color: #ff6722;
    display: flex;
    flex-direction: row;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
    margin-top: 12rpx;
}
.dct .l_ .dl .ep .fhk {
    font-size: 24rpx;
    line-height: 24rpx;
}
.dct .h9 {
    background-color: #f8f8f8;
    height: 1px;
    width: 100%;
}
.dct .l- {
    align-items: center;
    display: flex;
    height: 64rpx;
    justify-content: space-between;
    margin-top: 18rpx;
}
.dct .l- .fhl {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
}
.dct .l- .fhm {
    background: #f1f1f1;
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    font-weight: 500;
    height: 64rpx;
    justify-content: center;
    padding: 0 16rpx;
}
.dct .l- .fhm,
.fhn {
    align-items: center;
    display: flex;
}
.fhn {
    margin: 24rpx 0;
    overflow: hidden;
    position: relative;
}
.fhn .dd {
    align-items: center;
    display: flex;
}
.fhn .e9 {
    border-radius: 8rpx;
    margin-right: 16rpx;
    position: relative;
}
.fhn .e9,
.fhn .e9::after {
    height: 120rpx;
    width: 120rpx;
}
.fhn .e9::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.fhn .e9 image {
    border-radius: 4rpx;
    height: 120rpx;
    width: 120rpx;
}
.fhn .adg {
    width: 502rpx;
}
.fhn .adg .d0 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fhn .adg .fho {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 18rpx;
}
.fhn .adg .fho .ep {
    color: #ff6722;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
}
.fhn .adg .fho .ep text {
    font-size: 24rpx;
    line-height: 24rpx;
}
.fhn .adg .fho .g5 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.fhp {
    display: flex;
    justify-content: flex-end;
    margin-top: 18rpx;
}
.fhp text {
    background: #f1f1f1;
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-weight: 500;
    padding: 12rpx 16rpx;
}
.d4,
.fhp text {
    font-size: 28rpx;
    line-height: 40rpx;
}
.d4 {
    color: #151516;
    margin-top: 10rpx;
    width: 400rpx;
}
.fhq {
    border-radius: 4rpx;
    overflow: hidden;
    position: relative;
    width: 398rpx;
}
.fhq::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.fhj,
.fhq .e_,
.fhq::after {
    height: 398rpx;
    width: 398rpx;
}
.fhj {
    border-radius: 4rpx;
    position: relative;
}
.fhj::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.fhj .e_,
.fhj::after {
    height: 398rpx;
    width: 398rpx;
}
.fg5 {
    border: 20rpx solid transparent;
    border-right-color: #fff;
    left: -36rpx;
}
.ev,
.fg5 {
    height: 0;
    position: absolute;
    top: 24rpx;
    width: 0;
}
.ev {
    border: 20rpx solid transparent;
    border-left-color: #fff;
    right: -24rpx;
}
.fhr {
    margin-bottom: 24rpx;
    position: relative;
}
.fhr .b93 {
    height: 436rpx;
    margin-top: 32rpx;
    width: 100%;
}
.fhr .fhs {
    align-items: center;
    background: rgba(0, 0, 0, 0.7);
    bottom: 0;
    display: flex;
    flex-direction: row;
    height: 64rpx;
    justify-content: space-between;
    left: 0;
    padding: 0 16rpx;
    position: absolute;
    width: 100%;
}
.fhr .fhs .fht {
    color: #fff;
    font-size: 32rpx;
    font-weight: 400;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fhr .fhs .fhu {
    color: #ff6722;
    flex-shrink: 0;
}
.fhv {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
</style>
