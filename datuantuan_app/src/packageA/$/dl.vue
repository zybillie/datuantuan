<template>
    <view>
        <v :class="'ah7 h4 ' + (focus ? 'ah8' : '')" :style="'transform: translateY(' + (focus && keyboardHeight > 0 ? '-' + keyboardHeight + 'px) translateY(60rpx' : '0') + ')'">
            <block v-if="curNotice">
                <v class="ah9" v-if="curNotice.actionType === 'A'">
                    <block v-for="(item, index) in curNotice.detail_message" :key="index">
                        <text v-if="item.text_type === 'space'">&nbsp;</text>

                        <text :style="'color: ' + item.font_color + ';'" v-else>{{ util.formatName(item.text) }}</text>
                    </block>
                </v>
                <v class="v1" :data-notice="curNotice" v-else-if="curNotice.actionType === 'B'">
                    <a :src="curNotice.goods_info.thumb_url" vClass="ah_"></a>
                    <v class="ah-">
                        <v class="aia">
                            <block v-for="(item, index) in curNotice.detail_message" :key="index">
                                <text v-if="item.text_type === 'space'">&nbsp;</text>

                                <text :style="'color: ' + item.font_color + ';'" v-else>{{ item.text }}</text>
                            </block>
                        </v>
                        <v class="d0">{{ curNotice.goods_info.goods_name }}</v>
                    </v>
                    <button class="aib" openType="share" v-if="curNotice.type === 'group_open' && curNotice.isMe">去分享</button>
                    <v class="aib" :data-notice="curNotice" v-else-if="curNotice.buy_btn_text">{{ curNotice.buy_btn_text }}</v>
                    <v class="aic" v-if="curNotice.goods_info.goods_order">{{ curNotice.goods_info.goods_order }}</v>
                </v>
                <v class="v1" v-else-if="curNotice.actionType === 'C'">
                    <a :src="curNotice.icon_url" vClass="aid"></a>
                    <v class="aie">
                        <v class="aif">
                            <block v-for="(item, index) in curNotice.detail_message_line1" :key="index">
                                <text v-if="item.text_type === 'space'">&nbsp;</text>

                                <text :style="'color: ' + item.font_color + ';'" v-else>{{ item.text }}</text>
                            </block>
                        </v>
                        <v class="aig">
                            <block v-for="(item, index) in curNotice.detail_message_line2" :key="index">
                                <text v-if="item.text_type === 'space'">&nbsp;</text>

                                <text :style="'color: ' + item.font_color + ';'" v-else>{{ item.text }}</text>
                            </block>
                        </v>
                    </v>
                </v>
                <v class="ah9" v-else-if="curNotice.actionType === 'subscribe' || curNotice.actionType === 'enter'">
                    <text class="ah1">{{ util.formatName(curNotice.nickname) }}</text>
                    <text>&nbsp;</text>
                    <text>{{ curNotice.content }}</text>
                </v>
            </block>
        </v>
        <scroll-view
            scrollWithAnimation
            scrollY
            @scroll="TT"
            @touchmove.stop.prevent="tu"
            class="ahz"
            :scrollTop="scrollTop"
            :style="'transform: translateY(' + (focus && keyboardHeight > 0 ? '-' + keyboardHeight + 'px) translateY(60rpx' : '0') + ')'"
        >
            <v class="item ah0 ah1">
                公告：{{
                    isB
                        ? '快团团倡导绿色直播环境，严禁出现任何违法违规、色情暴力、赌博欺诈、骚扰诋毁等不良行为，违禁者视严重程度处罚。传递正能量，从你我做起！'
                        : '欢迎来到直播间！快团团倡导绿色直播环境，请确认拍下的购买链接与实际商品一致，在右下角“购物袋”选购商品，谨防上当受骗。'
                }}
            </v>
            <v :class="'item __' + item.type" v-for="(item, index) in chatListTotal" :key="index">
                <text class="ah2" v-if="item.type == 'gift'">{{ util.formatName(item.nickname) }} {{ item.chat_message }}</text>

                <block v-else-if="item.type === 'order'">
                    <text class="aih">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                    <text>&nbsp;</text>
                    <v @tap.native="buy($event, { info: item })" class="aii" :data-info="item" v-if="!isB">去购买</v>
                </block>

                <block v-else-if="item.type === 'share'">
                    <text class="ah1">{{ util.formatName(item.nickname) }}</text>
                    <text>{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                    <text>&nbsp;</text>
                    <button class="b-" openType="share">去分享</button>
                </block>

                <v @tap.native="showUser($event, { item })" class="ahy" :data-item="item" v-else>
                    <text class="ah1">{{ util.formatName(item.nickname) }}:</text>
                    <text>{{ item.chat_message }}</text>
                </v>
            </v>
        </scroll-view>
        <v @tap.native.stop.prevent="afp" class="ah3" v-if="!isB">{{ '开始日期' }}</v>
        <v class="ah4" :style="'transform: translateY(' + (focus ? -keyboardHeight + 'px' : 'calc(100rpx + ' + keyboardHeight + 'px)') + ')'" v-if="!isB">
            <input
                :adjustPosition="false"
                @blur="onBlur"
                @confirm="sendMsg"
                @focus="onFocus"
                @input="onInput"
                @keyboardheightchange="handleKeyboardChange"
                class="ah6"
                confirmType="send"
                :focus="focus"
                :placeholder="'开始日期'"
                placeholderClass="xb"
                type="text"
                :value="inputVal"
            />
            <v class="ah5"></v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var i = require('../../c');
var e = require('./k9.js');
var s = require('./la.js');
var a = require('./k8.js');
var h = {};
[
    'live_audience_num',
    'live_chat_notice',
    'live_chat',
    'live_popup',
    'live_realtime_statistic',
    'live_want_promoting',
    'live_activity_popup',
    'live_gift_chat',
    'live_chat_ext',
    'live_share_result_style',
    'live_notice_follow_style'
].forEach((t) => {
    h[t] = t;
});
var r = {};
['single_buy', 'enter_by_share', 'share', 'enter', 'favorite', 'group_buy', 'group_open', 'promoting_goods', 'help_success'].forEach((t) => {
    r[t] = t;
});
(0, i.p)({
    p: {
        chatList: [4, []],
        showId: [0, ''],
        userInfo: [
            3,
            {},
            function (t) {
                if (t && t.uid && !this.userInit) {
                    this.userInit = true;
                    this.aft();
                    this.initListener();
                }
            }
        ],
        isB: [2, false],
        live: [3, {}]
    },
    d: {
        placeholder: '跟主播聊点什么…',
        scrollTop: 0,
        chatListTotal: [],
        announcement: '',
        curNotice: null,
        keyboardHeight: 0,
        focus: false,
        inputVal: ''
    },
    pageLifetimes: {
        show() {
            this.isHidden = false;
            if (this.selfList && this.selfList.length > 0) {
                this.afw({
                    live_chat_notice_list: this.selfList
                });
                this.selfList = [];
            }
            this.afq();
        },
        hide() {
            this.isHidden = true;
            this.afF();
        }
    },
    lifetimes: {
        created() {
            this.noticeList = [];
            this.selfList = [];
        },
        ready() {
            var t = getCurrentPages();
            this.page = t[t.length - 1] || {};
            this.top = 20000;
            this.ready = true;
            this.afo();
            this.afn();
            if (this.isB) {
                this.initListener();
            } else {
                if ('function' == typeof uni.onKeyboardHeightChange) {
                    uni.onKeyboardHeightChange((t) => {
                        var { height: i = 0, inputId: e } = t;
                        var { keyboardHeight: s } = this;
                        s === i ||
                            e ||
                            this.s({
                                keyboardHeight: i
                            });
                    });
                }
            }
        },
        detached() {
            this.offListener();
            this.afF();
        }
    },
    m: {
        showUser(t) {
            var { item: i } = t.currentTarget.dataset;
            if (this.isB) {
                this.t('showuser', i);
            }
        },
        afn() {
            if (this.chatList.length > 0) {
                this.currentIndex = 0;
                this.scroll();
            }
            this.canStartScroll = true;
            this.afq();
        },
        afo: (0, i._)(function () {
            var that = this;
            var { interval: e, quantity: a } = (0, s.t)(() => that.leoData.scrollParams, {});
            that.refreshInterval = e ? 1000 * e : 1000;
            that.refreshQuantity = a || 10;
            that.CACHE_NUM = Math.ceil((1 + 5000 / that.refreshInterval) * that.refreshQuantity) || 5;
            that.chatCacheList = [];
            return (0, i.f)();
        }),
        scroll() {
            var t = this.chatList;
            var i = 2 + Math.round(2 * Math.random());
            var e = t.slice(this.currentIndex, this.currentIndex + i);
            if (e.length) {
                this.top += 100;
                this.s({
                    chatListTotal: this.chatListTotal.concat(e),
                    scrollTop: this.top
                });
                this.currentIndex += i;
                setTimeout(() => {
                    this.scroll();
                }, 1000);
            }
        },
        afp() {
            this.onFocus();
        },
        onFocus() {
            this.s({
                focus: true
            });
        },
        onBlur() {
            this.s({
                focus: false
            });
        },
        sendMsg: (0, i.bM)(
            (0, i._)(function () {
                var that = this;
                if (that.page && that.page.commonTracking) {
                    that.page.commonTracking('click', 2675141);
                }
                return (0, i.o)(
                    function () {
                        var { inputVal: e, showId: a } = that;
                        var h = e.trim();
                        return h
                            ? (0, i.f)(
                                  (0, i.b)(
                                      {
                                          url: '/api/fanta/chat/push',
                                          $e: true
                                      },
                                      {
                                          show_id: a,
                                          message: h
                                      }
                                  ),
                                  function (e) {
                                      (0, i.K)({
                                          type: 'live_chat',
                                          tags: {
                                              liveChat: 'count'
                                          },
                                          fields: {
                                              showId: a
                                          }
                                      });
                                      that.s({
                                          inputVal: ''
                                      });
                                      var { message: h, refuse_reason: r, error_msg: o, is_success: c } = e || {};
                                      h
                                          ? that.dealChat({
                                                live_chat_list: [
                                                    {
                                                        chat_message: h,
                                                        nickname: (0, i.c7)().nickName
                                                    }
                                                ]
                                            })
                                          : that.$error({
                                                e: {
                                                    roomId: (0, s.t)(() => that.roomId),
                                                    uid: (0, s.t)(() => (0, i.e1)()),
                                                    res: JSON.stringify(e || {})
                                                },
                                                msg: 'kttSendMsgFail'
                                            });
                                      c || (!o && !r) || that.toast(o || r);
                                  }
                              )
                            : (that.toast('评论不能为空'),
                              void that.s({
                                  inputVal: ''
                              }));
                    },
                    function (i) {
                        if (i && i.error_msg) {
                            that.toast(i.error_msg);
                        }
                    }
                );
            })
        ),
        onInput(t) {
            var { value: i } = t.detail || {};
            if (i.length > 24) {
                i = i.substring(0, 24);
                this.toast('不能超过24字哦～');
            }
            this.s({
                inputVal: i
            });
        },
        afq() {
            if (this.canStartScroll) {
                this.afF();
                this.timeId = setInterval(() => {
                    this.chatCacheList || (this.chatCacheList = []);
                    var t = {};
                    var i = this.refreshQuantity || 2;
                    var e = this.chatCacheList.splice(0, i);
                    if (e.length) {
                        t.chatListTotal = this.chatListTotal.concat(e);
                        if (t.chatListTotal.length > 250) {
                            (t.chatListTotal = t.chatListTotal.slice(100)), (this.top = 20000);
                        }
                        this.top += 50 * e.length;
                        t.scrollTop = this.top;
                        this.s(t);
                    }
                }, this.refreshInterval || 1000);
            }
        },
        afr(t) {
            if (void 0 === t) {
                t = {};
            }
            var i = this.chatListTotal;
            if (t.chat_message) {
                i = i.concat(t);
            }
            if (i.length > 250) {
                i = i.slice(100);
                this.top = 20000;
            }
            return i;
        },
        TT() {
            this.afq();
        },
        dealChat(t) {
            if (void 0 === t) {
                t = {};
            }
            var { live_chat_list: e = [] } = t;
            var a = e.filter((t) => !this.chatCacheList.find((i) => i.live_msg_id === t.live_msg_id));
            var h = a.length;
            (this.chatCacheList && this.chatCacheList.slice) ||
                (this.$error({
                    e: {
                        roomId: (0, s.t)(() => this.roomId),
                        uid: (0, s.t)(() => (0, i.e1)()),
                        ready: this.ready,
                        data: (0, s.t)(() => JSON.stringify(t))
                    },
                    msg: 'kttChatCacheListError'
                }),
                (this.chatCacheList = []));
            h >= this.CACHE_NUM ? (this.chatCacheList = this.shuffle(a).slice(0, this.CACHE_NUM)) : (this.chatCacheList = this.chatCacheList.slice(h - this.CACHE_NUM).concat(a));
        },
        afs() {
            this.s(
                {
                    curNotice: null
                },
                () => {
                    var t = this.noticeList.shift();
                    if (t) {
                        this.s({
                            curNotice: t
                        });
                        setTimeout(() => {
                            this.afs();
                        }, 2000);
                    }
                }
            );
        },
        aft() {
            var t = this.afD('enter', (0, i.c7)().nickName, '来了');
            this.afz(t);
            this.afB();
        },
        afu(e) {
            var a = [];
            e.forEach((e) => {
                var { live_chat_notice_type: h, live_chat_notice_data: o = {} } = e;
                var c = t(
                    t({}, o),
                    {},
                    {
                        type: h
                    }
                );
                var n = true;
                switch (h) {
                    case r.enter:
                        var { user_list: l } = o;
                        var _ = (0, i.k)(l || [], '0') || {};
                        c = t(
                            t(
                                t(
                                    {
                                        actionType: 'enter'
                                    },
                                    c
                                ),
                                _
                            ),
                            {},
                            {
                                content: '来了'
                            }
                        );
                        break;
                    case r.enter_by_share:
                    case r.share:
                    case r.favorite:
                        c.actionType = 'A';
                        break;
                    case r.single_buy:
                    case r.group_buy:
                    case r.group_open:
                    case r.promoting_goods:
                        c.goods_info = c.goods_info || {};
                        var d = c.goods_info.thumb_url || '';
                        c.isMe = this.isMe(o.user_list);
                        c.goods_info.thumb_url = (0, s.c)({
                            imgUrl: d.substring(0, d.indexOf('?')) || d,
                            width: 100
                        });
                        c.actionType = 'B';
                        break;
                    case r.help_success:
                        c.actionType = 'C';
                        break;
                    default:
                        n = false;
                }
                if (n) {
                    a.push(c);
                }
            });
            return a;
        },
        afv() {},
        afw(t) {
            var { live_chat_notice_list: i = [] } = t;
            i = i.filter((t) => {
                var { live_chat_notice_data: i = {}, live_chat_notice_type: e } = t;
                var { user_list: s = [] } = i;
                return !(this.isMe(s) && ('favorite' === e || 'promoting_goods' === e || 'enter' === e));
            });
            var e = [];
            var s = i.filter((t) => {
                var { live_chat_notice_data: i = {}, is_me: s } = t;
                var { user_list: a = [] } = i;
                var h = this.isMe(a, s);
                if (h) {
                    e.push(t);
                }
                return !h;
            });
            if (this.isHidden) {
                this.selfList = (this.selfList || []).concat(e);
                e = [];
            }
            e.sort((t, i) => i.live_chat_notice_priority - t.live_chat_notice_priority);
            s.sort((t, i) => i.live_chat_notice_priority - t.live_chat_notice_priority);
            e = this.afu(e);
            s = this.afu(s);
            var a = e.concat(s);
            if (a.length > 0) {
                this.afz(a);
                this.afB();
            }
        },
        afx(t) {
            var i = {};
            if (t) {
                var e = {
                    nickname: (0, s.f)(t.nickName),
                    chat_message: t.msg,
                    type: 'gift'
                };
                i.chatListTotal = this.afr(e);
                this.top += 100;
                i.scrollTop = this.top;
            }
            this.s(i);
        },
        afy(t) {
            var { live_chat_ext_list: i = [] } = t;
            var { orderMsgList: e = [], shareMsgList: s = [], subscribeMsgList: h = [] } = (0, a.f)(i);
            var r = e.concat(s);
            var o = r.length;
            o >= this.CACHE_NUM ? (this.chatCacheList = this.shuffle(r).slice(0, this.CACHE_NUM)) : (this.chatCacheList = this.chatCacheList.slice(o - this.CACHE_NUM).concat(r));
            if (h.length) {
                this.afz(h);
                this.afB();
            }
        },
        afz(t) {
            this.noticeList = this.noticeList.concat(t);
            var i = this.noticeList.length;
            if (i > 50) {
                this.noticeList = this.noticeList.slice(i - 50);
            }
        },
        afA: (t) => 0 === Object.keys(t || {}).length,
        initListener() {
            this.socketHandler ||
                ((this.socketHandler = this.isB ? e.b : e.c),
                (this.chatCacheList = []),
                (this.msgHandler = (t) => {
                    t.forEach((t) => {
                        this.afC({
                            type: t.message_type,
                            data: t.message_data
                        });
                    });
                }),
                this.socketHandler.onMulticast(
                    {
                        groupId: this.showId
                    },
                    this.msgHandler
                ));
        },
        offListener() {
            if (this.msgHandler) {
                this.socketHandler.offMulticast(
                    {
                        groupId: this.showId
                    },
                    this.msgHandler
                );
            }
        },
        afB() {
            if (!this.curNotice) {
                this.afs();
            }
        },
        afC(e) {
            var { type: s, data: a = {} } = e;
            switch (s) {
                case h.live_chat_notice:
                    this.afw(a);
                    this.$infoByBatch({
                        msg: 'live_chat_notice',
                        data: a
                    });
                    break;
                case h.live_chat:
                    var { live_chat_list: r = [] } = a;
                    var o = (0, i.e1)();
                    var c = r.filter((t) => t.uid !== o);
                    if (c.length > 0) {
                        var n = t(
                            t({}, a),
                            {},
                            {
                                live_chat_list: c
                            }
                        );
                        this.dealChat(n);
                    }
                    this.$infoByBatch({
                        msg: 'live_chat',
                        data: a
                    });
                    break;
                case h.live_gift_chat:
                    this.afx(a);
                    break;
                case h.live_chat_ext:
                    this.afy(a);
                    this.$infoByBatch({
                        msg: 'live_chat_ext',
                        data: a
                    });
            }
        },
        toast(t) {
            if (this.page && 'function' == typeof this.page.toast) {
                this.page.toast({
                    msg: t,
                    config: {
                        topValueInFixedPosition: '35%'
                    }
                });
            }
        },
        shuffle(t) {
            for (var i, e, s = t.length; 0 !== s; ) {
                e = Math.floor(Math.random() * s);
                i = t[(s -= 1)];
                t[s] = t[e];
                t[e] = i;
            }
            return t;
        },
        isMe: function (t, e) {
            if (void 0 === t) {
                t = [];
            }
            if (void 0 === e) {
                e = false;
            }
            return e || t.some((t) => '' + t.uid == '' + (0, i.e1)());
        },
        afD: (t, i, e) => ({
            actionType: t,
            nickname: i,
            content: e
        }),
        afE(t) {
            if (void 0 === t) {
                t = {};
            }
            var { title: e = '', goodsId: a, image: h, goodsLink: r, order: o } = t;
            return {
                actionType: 'B',
                type: 'promoting_goods',
                live_chat_notice_priority: 3,
                goods_info: {
                    goods_name: (0, s.g)(e, 16),
                    goods_id: a,
                    thumb_url: h,
                    goods_order: o,
                    link_url: r
                },
                detail_message: [
                    {
                        text_type: 'normal',
                        text: (0, i.c7)().nickName,
                        font_color: '#FFCF56'
                    },
                    {
                        text_type: 'space'
                    },
                    {
                        text_type: 'normal',
                        text: '想看讲解',
                        font_color: '#151516'
                    }
                ]
            };
        },
        afF() {
            if (this.timeId) {
                clearInterval(this.timeId);
                this.timeId = null;
            }
        },
        tu: () => false,
        buy(t) {
            var e = t.target.dataset.info;
            var { skuId: s, goodsId: a, skuPrice: h, isSoldOut: r, collectionActivityNo: o } = e || {};
            var c = [
                {
                    skuId: +s,
                    goodsId: +a,
                    skuPrice: h,
                    isSoldOut: r,
                    goodsNum: 1
                }
            ];
            var n = this.isB ? () => {} : () => i.J.trigger('acceptSkus', c);
            this.hasDanmuOrder ||
                ((0, i.K)({
                    type: 'order_filter',
                    tags: {
                        orderFilter: 'danmuOrder'
                    }
                }),
                (this.hasDanmuOrder = true));
            (0, i.O)({
                url: i.L.orderCheckout,
                params: {
                    is_from_live: 1,
                    collection_activity_no: o
                },
                success: n
            });
        },
        handleKeyboardChange(t) {
            var { height: e } = (0, i.g)(t);
            this.s({
                keyboardHeight: e
            });
        }
    }
});
</script>
<style>
.ahy {
    line-height: 36rpx;
}
.ahz {
    bottom: 188rpx;
    left: 24rpx;
    -webkit-mask-image: -webkit-linear-gradient(top, transparent 3%, #000 15%);
    max-height: 380rpx;
    position: absolute;
    transition: transform 0.41s;
    width: 520rpx;
    z-index: 2;
}
.ahz .item {
    word-wrap: break-word;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 28rpx;
    color: #fff;
    font-family: PingFangSC-Medium;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    margin: 8rpx 0;
    max-width: 516rpx;
    padding: 14rpx 16rpx;
    width: -webkit-fit-content;
    width: fit-content;
    word-break: break-all;
}
.ahz .ah0 {
    line-height: 1.5;
}
.ahz .ah1 {
    color: #ffea98;
    padding-right: 8rpx;
}
.ahz .ah2 {
    color: #2ef4ff;
}
.ahz ::-webkit-scrollbar {
    color: transparent;
    display: none;
    height: 0;
    width: 0;
}
.ah3 {
    background: rgba(0, 0, 0, 0.3);
    border-radius: 40rpx;
    bottom: 80rpx;
    color: #fff;
    font-size: 32rpx;
    height: 80rpx;
    left: 24rpx;
    line-height: 80rpx;
    opacity: 0.6;
    padding-left: 24rpx;
    position: absolute;
    width: 494rpx;
    z-index: 2;
}
.ah4 {
    bottom: 0;
    height: 100rpx;
    overflow: visible;
    position: fixed;
    transform: translateY(100rpx);
    transition: all 0.3s linear;
}
.ah4,
.ah5 {
    background: #d0d3da;
    left: 0;
    right: 0;
    z-index: 100;
}
.ah5 {
    height: 50vh;
    top: 100rpx;
}
.ah5,
.ah6 {
    position: absolute;
}
.ah6 {
    background: #fff;
    color: #151516;
    font-size: 32rpx;
    height: 100rpx;
    left: 0;
    line-height: 32rpx;
    padding: 0 24rpx;
    right: 0;
    top: 0;
    z-index: 100;
}
.xb {
    color: #969696;
}
.ah7 {
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    transition: transform 0.41s;
    z-index: 2;
}
.ah7.ah8 {
    z-index: 4;
}
.ah7 .v1 {
    animation: good-fade-out 3.5s forwards;
    background: hsla(0, 0%, 100%, 0.96);
    border-radius: 8rpx;
    height: 112rpx;
    padding-right: 16rpx;
}
.ah7 .ah9,
.ah7 .v1 {
    align-items: center;
    bottom: 580rpx;
    display: flex;
    left: 24rpx;
    position: absolute;
}
.ah7 .ah9 {
    animation: good-fade-out-1 2s forwards;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 30rpx;
    color: #fff;
    font-size: 28rpx;
    font-weight: 700;
    height: 56rpx;
    line-height: 28rpx;
    padding: 16rpx 14rpx;
}
.ah_ {
    border-radius: 4rpx;
    height: 96rpx;
    margin: 0 12rpx 0 8rpx;
    width: 96rpx;
}
.ah9 .ah1 {
    color: #ffea98;
}
.ah7 .ah- {
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.ah7 .aia {
    display: flex;
    font-size: 32rpx;
    height: 32rpx;
    line-height: 32rpx;
}
.ah7 .d0 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 12rpx;
}
.ah7 .aib {
    background-color: #e02e24;
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 56rpx;
    margin-left: 12rpx;
    width: 110rpx;
}
.ah7 .aib,
.b- {
    align-items: center;
    display: flex;
    justify-content: center;
    padding: 0;
}
.b- {
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    font-size: 22rpx;
    height: 30rpx;
    margin: 0;
    width: 90rpx;
}
.ah7 .aic {
    align-items: center;
    background: rgba(254, 115, 45, 0.9);
    border-radius: 4rpx 0 12rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    justify-content: center;
    left: 8rpx;
    line-height: 24rpx;
    min-width: 40rpx;
    padding: 6rpx;
    position: absolute;
    top: 8rpx;
}
@keyframes good-fade-out {
    0% {
        transform: translateX(-140%);
    }
    15% {
        transform: translateX(0);
    }
    85% {
        opacity: 1;
    }
    100% {
        opacity: 0;
    }
}
@keyframes good-fade-out-1 {
    0% {
        transform: translateX(-140%);
    }
    25% {
        transform: translateX(0);
    }
    85% {
        opacity: 1;
    }
    100% {
        opacity: 0;
    }
}
.ah7.h4 {
    visibility: visible;
}
.aid {
    height: 100rpx;
    margin-left: 8rpx;
    width: 80rpx;
}
.aie {
    height: 96rpx;
    margin: 0 12rpx;
    position: relative;
}
.aif {
    color: #151516;
    font-size: 32rpx;
    line-height: 40rpx;
    margin-top: 10rpx;
}
.aig {
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 4rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.item.__order {
    line-height: 1.5;
    padding: 8rpx 16rpx;
}
.item.__share {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    line-height: 36rpx;
}
.aih {
    color: #ffea98;
    padding-right: 10rpx;
}
.aih,
.aii {
    line-height: 36rpx;
}
.aii {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    display: inline-flex;
    font-size: 22rpx;
    height: 30rpx;
    justify-content: center;
    text-align: center;
    width: 90rpx;
}
</style>
