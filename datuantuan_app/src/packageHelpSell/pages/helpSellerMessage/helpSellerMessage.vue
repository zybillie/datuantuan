<template>
    <view>
        <r style="display: contents">
            <el usePlace title="推送帮卖团"></el>
            <v class="ewr">
                <v class="h9 ews">
                    <v class="r_">
                        <v class="ic">推送对象</v>
                        <v class="ee8">快团团将发送客服消息通知用户</v>
                    </v>
                    <v class="aqo">{{ list.length }}人</v>
                </v>
                <v @tap.native="handleToMessage" class="h9">
                    <v class="ic">推送团购</v>
                    <v class="aqo">
                        {{ selectGroupInfo ? '重新选择' : '去选择' }}
                        <v class="d7"></v>
                    </v>
                </v>
                <v class="ef" v-if="selectGroupInfo">
                    <co backgroundColor="#f7f7f7" :item="selectGroupInfo"></co>
                </v>
                <v class="ewv"></v>
                <v class="h9">
                    <v class="ic">
                        补充说明
                        <text class="ewt">(选填)</text>
                    </v>
                </v>
                <v class="ewu">
                    <f3
                        disableDefaultPadding
                        extTyping
                        @blur="handleStandardBlur($event, { maxlength: '200', path: 'remark' })"
                        @input="_handleStandardBlur($event, { maxlength: '200', path: 'remark' })"
                        data-maxlength="200"
                        data-path="remark"
                        inputType="textarea"
                        :inputValue="remark"
                        inputareaClass="a1x"
                        :maxlength="200"
                        placeholder="请补充说明，如帮卖产品独特优势、销量等"
                        placeholderClass="placeholder-text"
                        switchType="external"
                    ></f3>
                    <v class="d9t">
                        <text class="g5">{{ remark.length || 0 }}</text>
                        <text>/200</text>
                    </v>
                </v>
                <v class="h9">
                    <ee
                        noPreview
                        useDefaultUpload
                        @onGalleryUrlChange="handleImgChange"
                        :galleryUrl="imgList"
                        :grap="24"
                        :isRect="false"
                        :itemBorderRadius="4"
                        :itemHeight="212"
                        :itemWidth="212"
                        :length="9"
                    ></ee>
                </v>
            </v>
            <t></t>
            <v class="ha">
                <v @tap.native="handleSendMessage" :class="'footer-container ' + (selectGroupInfo && restChance ? '' : 'ab')">
                    <v class="eww">确定推送</v>
                    <v class="ewx">今天还剩 {{ restChance }} 次机会</v>
                </v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../$/a5');
var a = require('../../c');
(0, t.p)({
    mixins: [e.hm],
    pageProperties: a.b7,
    data: {
        list: [],
        selectGroupInfo: null,
        remark: '',
        restChance: 0,
        imgList: []
    },
    onLoad() {
        this.$eventChannel.once(24, (e) => {
            var { list: t } = e;
            this.setData({
                list: t
            });
        });
    },
    onShow() {
        this.getChance();
    },
    getChance() {
        this.$baseRequest({
            url: '/api/ktt_chat/message/batch_chance/get',
            $c: true,
            data: {
                scene: 1003
            }
        }).then((e) => {
            var {
                result: { restChance: t }
            } = e;
            this.setData({
                restChance: t
            });
        });
    },
    _handleStandardBlur(e) {
        this.$click({
            page_el_sn: 5280734
        });
        this.handleStandardBlur(e);
    },
    handleSendMessage: (0, e._)(function () {
        var that = this;
        var { selectGroupInfo: a, remark: s, imgList: n, list: i, restChance: l } = that;
        that.$click({
            page_el_sn: 5280736
        });
        if (a && l) {
            return (0, e.f)(
                that.$showModal({
                    title: '确认给' + i.length + '人推送帮卖团',
                    content: '快团团公众号将发送通知，用户可在聊天系统消息内接受',
                    cancelText: '再想想',
                    confirmText: '确认推送'
                }),
                function (l) {
                    return (0, e.D)(function () {
                        if (l.confirm) {
                            return (0, e.f)(
                                that
                                    .$baseRequest({
                                        url: '/api/ktt_chat/message/batch/send',
                                        $c: true,
                                        data: {
                                            scene: 1003,
                                            activity_no: a.activityNo,
                                            text_message: s,
                                            image_list: n.map((e) => e.url),
                                            help_sell_user_no_list: i.map((e) => e.userNo)
                                        }
                                    })
                                    .then(() => {
                                        that.$showToast({
                                            title: '推送成功'
                                        });
                                    }),
                                function () {
                                    that.getChance();
                                }
                            );
                        }
                    });
                }
            );
        }
    }),
    handleImgChange(t) {
        var { galleryUrl: a } = (0, e.g)(t);
        this.$click({
            page_el_sn: 5280735
        });
        this.setData({
            imgList: a
        });
    },
    handleToMessage() {
        this.$eventChannel.once(33, (e) => {
            this.setData({
                selectGroupInfo: e
            });
        });
        this.$click({
            page_el_sn: '5280733'
        });
        (0, e.O)({
            url: e.L.helpSellerGroupSelect
        });
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.ewr {
    padding-bottom: 138rpx;
}
.h9 {
    align-items: center;
    background-color: #fff;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 32rpx;
}
.h9.ews {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.h9 .ic {
    color: #151516;
    font-size: 30rpx;
}
.h9 .ewt {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-left: 4rpx;
}
.h9 .ee8 {
    font-size: 26rpx;
    margin-top: 16rpx;
}
.h9 .aqo {
    align-items: center;
    display: flex;
}
.ef {
    background-color: #f7f7f7;
    margin: 0 24rpx 32rpx;
    overflow: hidden;
}
.ef,
.ewu {
    border-radius: 8rpx;
}
.ewu {
    background-color: rgba(0, 0, 0, 0.03);
    height: 272rpx;
    margin: 0 32rpx;
    position: relative;
}
.ewu .a1x {
    border-radius: 8rpx;
    color: #58595b;
    font-size: 30rpx;
    height: 222rpx;
    padding: 24rpx;
    width: 100%;
}
.ewu .d9t {
    bottom: 24rpx;
    color: #9c9c9c;
    font-size: 26rpx;
    position: absolute;
    right: 24rpx;
}
.ewu .d9t .g5 {
    color: #58595b;
}
.ewv {
    background-color: #ededed;
    height: 24rpx;
}
.ha {
    background: #fff;
    bottom: 0;
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 203;
}
.ha .footer-container {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 1;
    padding-top: 12rpx;
    text-align: center;
}
.ha .footer-container.ab {
    opacity: 0.3;
}
.ha .footer-container .eww {
    font-size: 34rpx;
}
.ha .footer-container .ewx {
    font-size: 24rpx;
    margin-top: 10rpx;
}
.d7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3efb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
</style>
