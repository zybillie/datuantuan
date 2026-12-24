<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleInterceptBack" title="客服通知"></el>
            <v class="b0m">
                <v class="gr">每天可以给团长各发1次群发消息</v>
                <v @tap.native="navToMsgGroupSendLanding" class="gnd">点击了解帮卖群发规则</v>
            </v>
            <v class="gne">
                <v
                    @tap.native="handleSelectCheckbox($event, { item })"
                    :class="'gnf ' + (!item.value || !item.remain ? 'b' : '')"
                    :data-item="item"
                    v-for="(item, index) in informObjectArray"
                    :key="index"
                >
                    <v class="q_">
                        <v class="t">
                            <m :disabled="!item.value || !item.remain" :select="item.checked"></m>
                            <v class="gng">{{ item.label }}({{ item.value }})</v>
                        </v>
                        <v>
                            今日剩余
                            <text class="ll">{{ item.remain }}</text>
                            次通知次数
                        </v>
                    </v>

                    <v
                        @tap.native="goToSelectHelpSellReceiver($event, { idx: index, scene: item.scene })"
                        class="dxh"
                        :data-idx="index"
                        :data-scene="item.scene"
                        v-if="item.checked"
                    >
                        <v>{{ item.helpSellUserNoList.length ? '已选' + item.helpSellUserNoList.length + '人' : '请去选择' + item.label }}</v>
                        <v class="d"></v>
                    </v>
                </v>
            </v>
            <v class="gnh">
                <v class="gni">
                    <textarea
                        @input="handleInputMessage"
                        class="gnj"
                        :maxlength="messageMaxLength + 10"
                        placeholder="消息通知将通过快团团公众号发送，用户可在聊天系统消息内接收信息"
                        placeholderClass="b4a"
                        :value="messageContent"
                    ></textarea>
                    <v class="gnk">{{ messageContent.length || 0 }}/{{ messageMaxLength }}</v>
                </v>
                <v class="gnl">
                    <ee
                        canEdit
                        @addImage="addImage"
                        @changeImage="changeImage"
                        @deleteGallery="deleteGallery"
                        @onGalleryUrlChange="handleGalleryUrlChange"
                        :galleryUrl="galleryUrl"
                        :grap="24"
                        :itemBorderRadius="10"
                        :itemHeight="212"
                        :itemWidth="212"
                        :length="galleryUrlMaxLength"
                    ></ee>
                </v>
                <v class="gnm">
                    <v class="gnn"></v>
                    <v class="gno">{{ '个人主页' }}</v>
                </v>
            </v>
            <v class="gnp">
                <button @tap="handleConfirm" class="gnq">确定</button>
                <t></t>
            </v>
            <i overDialog wxModal @close="close($event, { tagId: 'messageDialog' })" @confirm="parseEventDynamicCode($event, messageDialog.confirm)" id="messageDialog">
                <v class="eza" :style="messageDialog.style || ''">
                    <block v-for="(item, index) in messageDialog.contentList" :key="index">
                        <text class="ll" v-if="item.point">{{ item.text }}</text>

                        <block v-else>{{ item.text }}</block>
                    </block>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var i = require('../../c');
var r = require('../../$/jb');
var n = require('../../$/ji');
var l = [
    {
        label: '已帮卖团长',
        value: 0,
        scene: 1001,
        checked: false,
        helpSellUserNoList: []
    },
    {
        label: '未帮卖团长',
        scene: 1002,
        value: 0,
        checked: false,
        helpSellUserNoList: []
    }
];
(0, a.p)({
    pageProperties: i.bt,
    mixins: [t.gZ],
    data: {
        informObjectArray: [],
        messageMaxLength: 200,
        messageContent: '',
        galleryUrl: [],
        galleryUrlMaxLength: 1,
        alreadyHelpSellNumber: 0,
        canHelpSellNumber: 0,
        title: '',
        messageDialog: {
            contentList: [
                {
                    text: '每天可以给已帮卖和未帮卖团长'
                },
                {
                    text: '各发1次',
                    point: true
                },
                {
                    text: '群发消息'
                }
            ],
            style: 'color: #58595B; width: 430rpx;'
        },
        freqShowStore: {
            msgGroupSendLanding: false
        }
    },
    onLoad() {
        this.initQuery();
        this.initData();
        this.checkFacePopup();
    },
    checkFacePopup: (0, t._)(function () {
        var that = this;
        return (0, t.f)(that.checkFrequencyShow(['msgGroupSendLanding']), function () {
            var { freqShowStore: t } = that;
            if (t.msgGroupSendLanding) {
                that.hideFrequencyShow('msgGroupSendLanding');
                that.setData({
                    messageDialog: {
                        contentList: [
                            {
                                text: '每天可以给已帮卖和未帮卖团长'
                            },
                            {
                                text: '各发1次',
                                point: true
                            },
                            {
                                text: '群发消息'
                            }
                        ],
                        style: 'color: #58595B; width: 430rpx;',
                        confirm: ''
                    }
                });
                that.$showModal({
                    id: 'messageDialog',
                    title: '群发规则更新',
                    showCancel: false,
                    confirmText: '我知道了'
                });
            }
        });
    }),
    initQuery() {
        this.activityNo = this.$query.collection_activity_no;
    },
    initData() {
        this.initInformObjectArray();
        this.loadHelpSellNumber();
        this.initSubmitDataFromStorage();
    },
    initInformObjectArray: (0, t._)(function () {
        var a;
        var that = this;
        try {
            a = uni.getStorageSync('56');
        } catch (a) {
            console.log('CatchClause', a);
            console.log('CatchClause', a);
            that.$error({
                e: a,
                msg: 'initSubmitDataFromStorage StorageKeys.groupSendSubmitData error'
            });
        }
        var { informObjectArray: r = [], collection_activity_no: o } = a;
        var s = r;
        if ((0, t.aE)(r) || that.activityNo !== o) {
            s = (0, t.dB)(l);
        }
        return (0, t.f)(
            Promise.all(
                s.map((t, a) =>
                    that
                        .$baseRequest(
                            e(
                                e({}, n.g),
                                {},
                                {
                                    data: {
                                        scene: t.scene,
                                        activityNo: that.activityNo
                                    }
                                }
                            )
                        )
                        .then((e) => {
                            var {
                                result: { restChance: t }
                            } = e;
                            s[a].remain = t;
                        })
                        .catch(() => {
                            s[a].remain = 0;
                        })
                )
            ),
            function () {
                that.setData({
                    informObjectArray: s
                });
            }
        );
    }),
    loadHelpSellNumber: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            Promise.all([
                (0, i.bu)({
                    data: {
                        activityNo: that.activityNo
                    }
                }).catch(t.e),
                (0, i.bv)({
                    data: {
                        activityNo: that.activityNo,
                        type: 3,
                        sortType: 1,
                        pageNumber: 1,
                        pageSize: 1
                    }
                }).catch(t.e)
            ]),
            function (t) {
                var [a, i] = t;
                if (a && (a || {}).success && i && (i || {}).success) {
                    var { title: r = '' } = a.result || {};
                    var { notHelpSellCnt: n, startHelpSellCnt: l } = i.result || {};
                    that.informObjectArray.forEach((e) => {
                        if (1001 === e.scene) {
                            e.value = l;
                        } else {
                            if (1002 === e.scene) {
                                e.value = n;
                            }
                        }
                    });
                    that.setData({
                        informObjectArray: that.informObjectArray,
                        title: r
                    });
                }
            }
        );
    }),
    initSubmitDataFromStorage() {
        var e;
        try {
            e = uni.getStorageSync('56');
        } catch (e) {
            console.log('CatchClause', e);
            console.log('CatchClause', e);
            this.$error({
                e: e,
                msg: 'initSubmitDataFromStorage StorageKeys.groupSendSubmitData error'
            });
        }
        if (e) {
            var { collection_activity_no: t, messageContent: a = '', galleryUrl: i = [] } = e;
            if (this.activityNo === t) {
                this.setData({
                    messageContent: a,
                    galleryUrl: i
                });
            } else {
                this.clearSubmitData();
            }
        } else {
            this.clearSubmitData();
        }
    },
    handleSelectCheckbox(e) {
        var { item: a } = (0, t.g)(e);
        var { scene: i } = a || {};
        if (a.value && a.remain) {
            var { informObjectArray: r } = this;
            r.forEach((e) => {
                e.checked = false;
                if (i === e.scene && e.value) {
                    e.checked = !e.checked;
                }
            });
            this.setData({
                informObjectArray: r
            });
        }
    },
    handleInputMessage(e) {
        var { value: a = '' } = (0, t.g)(e);
        this.setData({
            messageContent: a
        });
        if (a.length > this.messageMaxLength) {
            (0, t.h)({
                title: '消息通知最多输入个' + this.messageMaxLength + '字',
                icon: 'none'
            });
        }
    },
    changeImage: (0, t._)(function (e) {
        var that = this;
        var { index: i } = (0, t.g)(e);
        var { galleryUrl: r } = that;
        return (0, t.f)(
            (0, t.bH)(1, {
                area: 1048576,
                anti: true,
                isRect: false
            }).catch(t.e),
            function (e) {
                if ((e = e || []) && e[0]) {
                    r.splice(i, 1, e[0]);
                    that.setData({
                        galleryUrl: r
                    });
                }
            }
        );
    }),
    addImage: (0, t._)(function () {
        var that = this;
        var { galleryUrl: a, galleryUrlMaxLength: i } = that;
        return (0, t.a8)(
            (0, t.bH)(i - a.length, {
                anti: true,
                area: 1048576,
                isRect: false,
                onSizeChange: (t) => {
                    var i = [...a, ...t];
                    var r = {
                        galleryUrl: i,
                        showOutChangeHint: i.some((e) => e.showChangeHint)
                    };
                    that.setData(r);
                }
            }).catch(t.e)
        );
    }),
    deleteGallery(e) {
        var { index: a } = (0, t.g)(e);
        var { galleryUrl: i } = this;
        var r = [...i];
        r.splice(a, 1);
        this.setData({
            galleryUrl: r
        });
    },
    handleGalleryUrlChange(e) {
        var { galleryUrl: a } = (0, t.g)(e);
        this.setData({
            galleryUrl: a
        });
    },
    reqSendMsgApi: (0, t._)(function (a) {
        if (void 0 === a) {
            a = {};
        }
        return (0, t.f)(
            this.$baseRequest(
                e(
                    e({}, r.b),
                    {},
                    {
                        data: a
                    }
                )
            ).catch(t.e),
            function (e) {
                if (e && e.success) {
                    return e.result || {};
                }
                (0, t.h)({
                    title: '请稍后重试',
                    icon: 'none'
                });
            }
        );
    }),
    handleConfirm() {
        this.beforeSubmit();
    },
    beforeSubmit() {
        if (this.validateSubmitData()) {
            var e = this.informObjectArray.find((e) => e.checked);
            if (1 === e.remain) {
                var a = this.informObjectArray.find((e) => e.checked);
                this.setData({
                    messageDialog: {
                        contentList: [
                            {
                                text: '今日通知' + a.label + '的次数剩余'
                            },
                            {
                                text: '1',
                                point: true
                            },
                            {
                                text: '次，确认发送'
                            }
                        ],
                        style: 'color: #151516; width: 376rpx;',
                        confirm: 'handleSubmit'
                    }
                });
                this.$showModal({
                    id: 'messageDialog',
                    confirmText: '确认发送'
                });
            } else {
                e.remain > 1
                    ? this.handleSubmit()
                    : (0, t.h)({
                          title: '今日群发次数已用完',
                          icon: 'none'
                      });
            }
        }
    },
    validateSubmitData() {
        var { informObjectArray: e = [], messageContent: a = '', messageMaxLength: i } = this;
        var r = e.find((e) => e.checked);
        return r
            ? a.length
                ? a.length > 200
                    ? ((0, t.h)({
                          title: '消息通知最多输入个' + i + '字',
                          icon: 'none'
                      }),
                      false)
                    : !!r.helpSellUserNoList.length ||
                      ((0, t.h)({
                          title: '请选择' + r.label,
                          icon: 'none'
                      }),
                      false)
                : ((0, t.h)({
                      title: '请输入消息通知',
                      icon: 'none'
                  }),
                  false)
            : ((0, t.h)({
                  title: '无群发对象',
                  icon: 'none'
              }),
              false);
    },
    handleSubmit: (0, t._)(function () {
        var that = this;
        var { informObjectArray: a = [], messageContent: i, galleryUrl: r = [] } = that;
        var { scene: n, value: l, helpSellUserNoList: o } = a.find((e) => e.checked) || {};
        return (0, t.f)(
            that.reqSendMsgApi({
                activityNo: that.activityNo,
                scene: n,
                textMessage: i,
                imageList: r.map((e) => e.url),
                helpSellUserNoList: o
            }),
            function (a) {
                if (a) {
                    that.$click({
                        page_el_sn: 4507294,
                        extParams: {
                            inform_object_scene: n,
                            inform_object_value: l,
                            has_upload_pic: !(!r || !r.length)
                        }
                    });
                    (0, t.h)({
                        title: '发送成功',
                        icon: 'none'
                    });
                    that.clearSubmitData();
                    return (0, t.f)((0, t.cP)(1500), function () {
                        (0, t.dy)();
                    });
                }
            }
        );
    }),
    clearSubmitData() {
        this.setData({
            messageContent: '',
            galleryUrl: []
        });
        uni.removeStorage({
            key: '56'
        });
    },
    handleInterceptBack() {
        var that = this;
        var { messageContent: a, galleryUrl: i, informObjectArray: r } = this;
        var n = r.find((e) => e.checked);
        a || i.length || (0, t.k)(n, 'helpSellUserNoList.length')
            ? t.w
                  .showModal({
                      title: '保留本次编辑',
                      cancelText: '不保留',
                      confirmText: '保留',
                      cancelColor: '#9C9C9C',
                      confirmColor: '#07C160'
                  })
                  .then(
                      (0, t._)(function (a) {
                          return (0, t.D)(function () {
                              return a.confirm
                                  ? (that.saveSubmitDataToStorage(),
                                    (0, t.f)((0, t.cP)(300), function () {
                                        (0, t.dy)();
                                    }))
                                  : (that.clearSubmitData(),
                                    (0, t.f)((0, t.cP)(300), function () {
                                        (0, t.dy)();
                                    }));
                          });
                      })
                  )
            : (0, t.dy)();
    },
    saveSubmitDataToStorage() {
        var { messageContent: e, galleryUrl: t = [], informObjectArray: a } = this;
        uni.setStorage({
            key: '56',
            data: {
                collection_activity_no: this.activityNo,
                messageContent: e,
                galleryUrl: t,
                informObjectArray: a
            }
        });
    },
    navToMsgGroupSendLanding() {
        this.$click({
            page_el_sn: 4714634
        });
        (0, t.O)({
            url: t.L.msgGroupSendLanding
        });
    },
    goToSelectHelpSellReceiver(e) {
        var { scene: a, idx: i } = (0, t.g)(e);
        t.J.cancel(273);
        t.J.listen(273, (e) => {
            var { informObjectArray: t } = this;
            t.find((e) => e.checked).helpSellUserNoList = e;
            this.setData({
                informObjectArray: t
            });
        });
        this.$eventChannel.emitPromise(274, this.informObjectArray[i].helpSellUserNoList);
        (0, t.O)({
            url: t.L.helpSellMessageReceiverSelect,
            params: {
                help_sell_send_scene: a,
                collection_activity_no: this.activityNo
            }
        });
    }
});
</script>
<style>
button,
button::after {
    border: none;
    margin: 0;
}
.b0m {
    align-items: center;
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    line-height: 34rpx;
    padding: 0 24rpx;
    width: 100%;
}
.b0m .gnd {
    color: #9c9c9c;
}
.gne {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding-left: 32rpx;
}
.gnf {
    border-bottom: 1px solid #f4f4f4;
    padding-top: 32rpx;
}
.gnf.b {
    opacity: 0.5;
}
.gnf .q_ {
    color: #9c9c9c;
    font-size: 26rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding-right: 32rpx;
}
.gnf .q_,
.gnf .t {
    align-items: center;
    display: flex;
}
.gnf .t .gng {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    padding-left: 16rpx;
}
.gnf .ll {
    color: #ff6722;
    font-weight: 700;
}
.gnf .dxh {
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: space-between;
    line-height: 28rpx;
    padding-bottom: 32rpx;
    padding-left: 52rpx;
    padding-right: 32rpx;
}
.gnh {
    background-color: #fff;
    padding: 32rpx;
}
.gni {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 4rpx;
    height: 278rpx;
    padding: 24rpx 24rpx 90rpx;
    position: relative;
}
.gni .gnj {
    color: #151516;
    height: 100%;
    width: 100%;
}
.gni .b4a,
.gni .gnj {
    font-size: 28rpx;
    line-height: 40rpx;
}
.gni .b4a,
.gni .gnk {
    color: #9c9c9c;
}
.gni .gnk {
    bottom: 24rpx;
    font-size: 30rpx;
    line-height: 42rpx;
    position: absolute;
    right: 24rpx;
}
.gnl {
    padding-top: 24rpx;
}
.gnm {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 80rpx;
    margin-top: 24rpx;
    position: relative;
}
.gnm .gnn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4042.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin: 16rpx 16rpx 16rpx 24rpx;
    width: 48rpx;
}
.gnm .gno {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 560rpx;
}
.gnp {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    width: 100%;
}
.gnp .gnq {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rp;
    width: 100%;
}
.eza {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin: auto;
    text-align: center;
    width: 376rpx;
}
.eza .ll {
    color: #ff6722;
    font-weight: 700;
}
</style>
