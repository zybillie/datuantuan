<template>
    <view>
        <v class="message-item">
            <v class="fgx">{{ nickName }}</v>
            <v @tap.native="PE" class="k4" v-if="messageItem.type === MESSAGE_TYPE.CARD">
                <v class="fgv"></v>
                <v class="b50">
                    <a src="/static/packageOther/pages/captainChatGroup/a/wx/334f.png" vClass="hux"></a>
                    快团团
                </v>
                <v class="t">{{ messageItem.title }}</v>
                <a :src="messageItem.imgSrc || defaultImgSrc" vClass="hu0"></a>
                <v class="huy">
                    <a src="/static/packageOther/pages/captainChatGroup/a/wx/af4a.png" vClass="huz"></a>
                    小程序
                </v>
            </v>
            <v @tap.native="previewImg" class="fj_" v-if="messageItem.type === MESSAGE_TYPE.IMAGE">
                <a
                    :externalStyle="'height:' + messageItem.adjustHeight + 'px;width:' + messageItem.adjustWidth + 'px'"
                    mode="aspectFill"
                    :src="messageItem.content"
                    vClass="e_"
                ></a>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
var i = require('../../../c');
(0, e.p)({
    p: {
        nickName: [0, ''],
        messageItem: [3, {}]
    },
    d: {
        MESSAGE_TYPE: i.M,
        ADDITIONAL_MSG_TYPE: {
            MERGE_MESSAGE: 4949
        },
        defaultImgSrc: (0, e.u)('wx/0027'),
        imgStyle: '',
        adjustHeight: 0
    },
    m: {
        PE() {
            var { messageItem: t } = this;
            var i = this.formatUrl(t.pagePath);
            var r = e.L.index;
            var a = e.L.activity;
            var n = (0, e.bB)(i) || {};
            var c = n.collectionActivityNo || n.activityNo || n.collection_activity_no;
            if (i.startsWith(r) && c) {
                i = i.replace(r, a);
            }
            (0, e.O)({
                url: i
            });
        },
        formatUrl: (t) => '/' + t.replace('.html', ''),
        previewImg: (0, e._)(function () {
            var r = false;
            var that = this;
            var { messageItem: n } = that;
            var { isBig: c, msgId: s } = n || {};
            return (0, e.d)(
                function () {
                    if (!c) {
                        return (0, e.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, i.g),
                                        {},
                                        {
                                            data: {
                                                msg_id: s
                                            }
                                        }
                                    )
                                )
                                .catch(e.e),
                            function (t) {
                                var {
                                    result: { isBig: e, imageSrc: i }
                                } = t || {};
                                if (!e) {
                                    var c = that.$showToast({
                                        icon: 'none',
                                        title: '暂不支持大图预览，请稍后再试'
                                    });
                                    r = true;
                                    return c;
                                }
                                n.content = i;
                            }
                        );
                    }
                },
                function (t) {
                    if (r) {
                        return t;
                    }
                    e.w.previewImage({
                        current: n.content,
                        urls: [n.content] || []
                    });
                }
            );
        })
    }
});
</script>
<style>
.message-item {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
}
.message-item .fgx {
    color: #9c9c9c;
    font-size: 24rpx;
    height: 30rpx;
    line-height: 30rpx;
    margin-bottom: 8rpx;
    margin-left: 20rpx;
    max-width: 266rpx;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.message-item .k4 {
    align-items: center;
    background-color: #fff;
    border-radius: 8rpx;
    display: flex;
    flex-wrap: wrap;
    font-size: 34rpx;
    line-height: 42rpx;
    margin: 0 24rpx;
    max-width: 420rpx;
    padding: 24rpx 24rpx 0;
    position: relative;
    word-break: break-all;
}
.message-item .k4 .fgv {
    border: 12rpx solid transparent;
    border-right-color: #fff;
    left: -22rpx;
    margin-top: 30rpx;
    position: absolute;
    top: 0rpx;
}
.message-item .k4 .b50 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    margin-bottom: 16rpx;
    width: 100%;
}
.message-item .k4 .b50 .hux {
    height: 40rpx;
    margin-right: 8rpx;
    width: 40rpx;
}
.message-item .k4 .huy {
    align-items: center;
    border-top: 1px solid hsla(300, 5%, 88%, 0.502);
    color: #969296;
    display: flex;
    font-size: 20rpx;
    line-height: 24rpx;
    margin-top: 22rpx;
    padding: 12rpx 0;
    width: 100%;
}
.message-item .k4 .huy .huz {
    height: 22rpx;
    margin-right: 8rpx;
    width: 24rpx;
}
.message-item .k4 .t {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-bottom: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.message-item .k4 .hu0 {
    height: 332rpx;
    width: 420rpx;
}
.message-item .fj_ {
    margin-left: 24rpx;
}
.message-item .fj_ .e_ {
    max-height: 280rpx;
    max-width: 270rpx;
}
</style>
