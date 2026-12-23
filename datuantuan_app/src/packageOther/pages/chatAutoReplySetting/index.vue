<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="back" :title="curKey === '1' ? '离线自动回复' : '首句欢迎语'"></el>
            <v class="fjf">
                <p6
                    @emitData="PM($event, { tagId: 'auto-reply' })"
                    contentPlaceHolder="你好，我暂时不在线，一会再和你联系。"
                    contentTitle="离线回复内容"
                    id="auto-reply"
                    :initData="initDataObj[SCENE.AUTO_REPLY]"
                    :ownerUserNo="ownerUserNo"
                    :replyScene="SCENE.AUTO_REPLY"
                    v-if="curKey === '1'"
                ></p6>
                <p6
                    @emitData="PM($event, { tagId: 'first' })"
                    contentPlaceHolder="您好，欢迎光临，客服排队等待中，请耐心等待5min，若联系不到可以添加下方微信二维码。"
                    contentTitle="首句欢迎内容"
                    id="first"
                    :initData="initDataObj[SCENE.FIRST]"
                    :ownerUserNo="ownerUserNo"
                    :replyScene="SCENE.FIRST"
                    v-else-if="curKey === '2'"
                ></p6>
                <v class="hk">
                    <v class="fjg" v-if="initDataObj[curKey].replyStatus === 2">
                        <v @tap.native="handleStop" class="u6">停用</v>
                        <v @tap.native="handleSubmit($event, { type: 'save' })" class="x4" data-type="save">保存</v>
                    </v>
                    <v class="fjg" v-else>
                        <v @tap.native="handleSubmit($event, { type: 'saveAndStart' })" class="x4" data-type="saveAndStart">保存并启用</v>
                    </v>
                    <t :default="16" style="width: 100%"></t>
                </v>
                <t :default="0"></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../c');
require('../../../n/bh/a');
var r = require('../../$/aq');
var n = (0, a.bI)({
    mapState: (t) => ({
        autoReplyInfo: t.chatAutoReply.autoReplyInfo,
        needFetch: t.chatAutoReply.needFetch
    })
});
(0, a.f_)({
    pageProperties: i.I,
    behaviors: [
        (0, r.i)(
            {},
            {
                chatAutoReplySet: i.v
            }
        ),
        n,
        i.E
    ],
    data: {
        ownerUserNo: '',
        curKey: '',
        initDataObj: {},
        newDataObj: {},
        SCENE: i.S
    },
    methods: {
        onSignIn() {
            var { owner_user_no: t = '', auto_reply_cur_key: e } = this.$query;
            this.s(
                {
                    ownerUserNo: decodeURIComponent(t),
                    curKey: e
                },
                () => {
                    this.init();
                }
            );
        },
        PL() {
            if (this.backTimeOut) {
                clearTimeout(this.backTimeOut);
            }
        },
        back() {
            for (var { newDataObj: t, initDataObj: e } = this, i = Object.keys(t), r = 0; r < i.length; r++) {
                var { textContent: n, activityNo: o, canAutoReply: s } = e[i[r]] || {};
                var { hadSubmit: u, textContent: c = n, activityNo: y = o, canAutoReply: l = s } = t[i[r]];
                if (!u && ((n || '') !== c || (o || '') !== y || s !== l)) {
                    return uni.showModal({
                        content: '你有修改的内容尚未保存，确定离开？',
                        confirmText: '离开',
                        success(t) {
                            if (t.confirm) {
                                (0, a.dy)();
                            }
                        }
                    });
                }
            }
            (0, a.dy)();
        },
        init: (0, a._)(function (t) {
            if (void 0 === t) {
                t = false;
            }
            var that = this;
            return (0, a.G)(
                (0, a.o)(
                    function () {
                        var n;
                        return (0, a.d)(
                            function () {
                                if (t || that.needFetch) {
                                    return (0, a.f)(
                                        that.$baseRequest(
                                            e(
                                                e({}, i.J),
                                                {},
                                                {
                                                    data: {
                                                        hostUserNo: that.ownerUserNo
                                                    }
                                                }
                                            )
                                        ),
                                        function (t) {
                                            var { result: e } = t;
                                            n = e;
                                        }
                                    );
                                }
                                n = (0, a.dB)(that.autoReplyInfo);
                            },
                            function () {
                                var { sceneAutoReplyMap: t } = n;
                                var e = {};
                                var a = Object.keys(t);
                                var o = Object.values(i.S);
                                if (a.length < o.length) {
                                    o.forEach((e) => {
                                        t[e] || (t[e] = {});
                                    });
                                }
                                Object.keys(t).forEach((a) => {
                                    var r = t[a] || {};
                                    e[a] = {
                                        canAutoReply: r.replyStatus === i.F.ON,
                                        textContent: r.textContent || '',
                                        activityNo: r.activityNo || '',
                                        replyId: r.replyId || '',
                                        isRecommendedActivity: r.isRecommendedActivity || false,
                                        activityInfo: (0, i.o)(r.activityInfo),
                                        selectImgList: r.imgList || [],
                                        faqList: r.faqList || [],
                                        replyStatus: r.replyStatus || 0
                                    };
                                });
                                that.s({
                                    initDataObj: e
                                });
                            }
                        );
                    },
                    function (t) {
                        that.showToast('系统繁忙，请稍后重试', true);
                        that.$error({
                            e: t,
                            msg: 'query auto reply failed'
                        });
                    }
                )
            );
        }),
        PM(i) {
            var { type: r, key: n, value: o, obj: s } = (0, a.g)(i);
            if (s) {
                this.s({
                    newDataObj: t({}, r, e({}, s))
                });
            } else {
                this.s({
                    newDataObj: t({}, r, t({}, n, o))
                });
            }
        },
        handleSubmit(t) {
            var { type: e } = (0, a.g)(t);
            var i = '1' === this.curKey ? 'auto-reply' : 'first';
            this.zpSelectComponent('#' + i).handleSubmit(e);
        },
        handleStop() {
            var t = '1' === this.curKey ? 'auto-reply' : 'first';
            this.zpSelectComponent('#' + t).handleStop();
        }
    }
});
</script>
<style>
.fjf {
    padding-bottom: 200rpx;
}
.fjf .hk {
    background: #fff;
    bottom: 0;
    display: flex;
    flex-wrap: wrap;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 103;
}
.fjf .hk .fjg {
    display: flex;
    width: 100%;
}
.fjf .hk .fjg .u6,
.fjf .hk .fjg .x4 {
    align-items: center;
    background: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
}
.fjf .hk .fjg .u6 {
    background: #fff;
    flex-grow: 1;
    margin-right: 20rpx;
}
.fjf .hk .fjg .x4 {
    background: var(--theme-color-green, #07c160);
    color: #fff;
    flex-grow: 1;
}
</style>
