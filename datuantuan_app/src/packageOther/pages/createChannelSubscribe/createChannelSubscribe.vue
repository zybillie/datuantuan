<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="(codeNo ? '修改' : '新建') + '渠道订阅码'"></el>
            <v class="fk6">
                <v class="eqj">
                    <v class="lj">渠道名称</v>
                    <input @input="handleChanngeInput" class="fk7" maxlength="40" placeholder="请输入渠道名称，如1号门店、公众号" placeholderClass="fk8" :value="channelName" />
                </v>
                <v class="eqj">
                    <v class="lj">投放页面</v>
                    <v class="right">
                        <v @tap.native="handleCodeType($event, { type: CODE_TYPE.CAPTAIN })" class="fk9" :data-type="CODE_TYPE.CAPTAIN">
                            <m :disabled="isModify" :select="codeType === CODE_TYPE.CAPTAIN"></m>
                            <text>个人主页</text>
                        </v>
                        <v @tap.native="handleCodeType($event, { type: CODE_TYPE.TOPIC })" class="fk9" :data-type="CODE_TYPE.TOPIC">
                            <m :disabled="isModify" :select="codeType === CODE_TYPE.TOPIC"></m>
                            <text>专题</text>
                        </v>
                    </v>
                </v>
                <v class="eqj" v-if="codeType === CODE_TYPE.TOPIC">
                    <v class="lj">投放的专题</v>
                    <v @tap.native="handleNavToTopic" class="right">
                        <block v-if="activityTopicTitle">{{ activityTopicTitle }}</block>
                        <text class="gu" v-else>请选择</text>
                        <v class="ev"></v>
                    </v>
                </v>
            </v>
            <v class="fk_"></v>
            <v class="fk-">
                <v class="t">效果预览</v>
                <v class="d8v">
                    <a src="wx/30f7" vClass="att"></a>
                    <v class="b50">
                        <a :src="userInfo.avatar" vClass="h"></a>
                        <v class="right">
                            <v class="g4">{{ fmtNickName }}</v>
                            <v class="e0h">{{ channelName }}</v>
                        </v>
                    </v>
                    <a src="/static/packageOther/pages/createChannelSubscribe/wx/6aba.png" vClass="fla"></a>
                </v>
            </v>
            <t deltaHeight="138"></t>
            <v class="ha">
                <v @tap.native="handleConfirm" class="btn">确认</v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
var o = require('../../$/ld');
var n = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
var c = {
    CAPTAIN: 1,
    TOPIC: 2
};
(0, i.p)({
    pageProperties: a.ar,
    data: {
        userInfo: {
            avatar: '',
            nickName: ''
        },
        channelName: '',
        codeNo: '',
        fmtNickName: '',
        activityTopicTitle: '',
        activityTopicNo: '',
        codeType: c.CAPTAIN,
        CODE_TYPE: c,
        isModify: false
    },
    onLoad() {
        var { code_no: e } = this.$query;
        this.setData({
            fmtNickName: this.getMaxStringEmojiByOne(this.userInfo.nickName, 11),
            isModify: !!e
        });
        if (e) {
            this.querySubscribeCodeDetail(e);
        }
    },
    querySubscribeCodeDetail: (0, t._)(function (i) {
        var o;
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.k),
                        {},
                        {
                            data: {
                                code_no: i
                            }
                        }
                    )
                )
                .catch(t.e),
            function (e) {
                if (null === (o = null == e ? void 0 : e.result) || void 0 === o ? void 0 : o.codeInfo) {
                    var { activityTopicTitle: t, activityTopicNo: a, codeName: c, codeType: s } = e.result.codeInfo;
                    that.setData({
                        codeNo: i,
                        activityTopicTitle: t,
                        activityTopicNo: a,
                        channelName: c,
                        codeType: s
                    });
                }
            }
        );
    }),
    getWithEmojiLen(e) {
        var { len: t, emojisLen: i, valMatch: a, value: o } = e;
        var n = t - i;
        if (a && a.length > 0 && o) {
            var c = Array.from(o);
            a.forEach((e) => {
                var i = c.findIndex((t) => t === e);
                c[i] = '';
                if (i + 1 > t) {
                    n--;
                }
            });
        }
        return n + 2 * i;
    },
    getMaxStringEmojiByOne(e, t) {
        var i = e.match(n);
        var a = i ? i.length : 0;
        var o = this.getWithEmojiLen({
            len: t,
            emojisLen: a
        });
        return e.length > o
            ? e.substring(
                  0,
                  this.getWithEmojiLen({
                      len: t - 2,
                      emojisLen: a,
                      valMatch: i,
                      value: e
                  })
              ) + '...'
            : e;
    },
    handleChanngeInput(e) {
        var { value: i = '' } = (0, t.g)(e);
        if (i.length > 15) {
            this.$showToast({
                icon: 'none',
                title: '最多展示15个字符'
            });
        }
        this.setData({
            channelName: (0, t.eK)(i, 15)
        });
    },
    handleConfirm: (0, t._)(function () {
        var that = this;
        var { isModify: n, channelName: s, codeNo: r, activityTopicNo: l, codeType: h } = that;
        if (!s) {
            return that.$showToast({
                icon: 'none',
                title: '渠道名称不能为空'
            });
        }
        if (n || h !== c.TOPIC || l) {
            var v = a.as;
            var d = {
                codeName: s
            };
            n
                ? ((v = a.at),
                  Object.assign(d, {
                      codeNo: r
                  }))
                : Object.assign(d, {
                      codeNo: r,
                      activityTopicNo: l,
                      codeType: h
                  });
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, v),
                            {},
                            {
                                data: d
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    var { success: a = false, result: { codeInfo: c = {} } = {} } = e || {};
                    if (a) {
                        n
                            ? (that.$eventChannel.emit(289, c),
                              that.$showToast({
                                  icon: 'none',
                                  title: '修改成功'
                              }))
                            : that.$showToast({
                                  icon: 'none',
                                  title: '新建成功'
                              });
                        (0, o.n)({
                            url: t.L.channelSubscribe
                        });
                    }
                }
            );
        }
        that.$showToast({
            title: '请选择投放的专题'
        });
    }),
    handleNavToTopic() {
        var { isModify: e, activityTopicNo: i } = this;
        e
            ? (0, t.O)({
                  url: t.L.topicActivity,
                  params: {
                      activityTopicNo: i
                  }
              })
            : (this.$eventChannel.cancel(263),
              this.$eventChannel.emitPromise(263, {
                  isTopicActivity: true,
                  activityNoList: i ? [i] : []
              }),
              this.$eventChannel.cancel(264),
              this.$eventChannel.once(264, (e) => {
                  var { activityList: t = [] } = e;
                  var i = t[0];
                  if (i) {
                      this.setData({
                          activityTopicNo: i.activityTopicNo,
                          activityTopicTitle: i.title
                      });
                  }
              }),
              (0, t.O)({
                  url: t.L.crmSelectActivity
              }));
    },
    handleCodeType(e) {
        var { type: i } = (0, t.g)(e);
        var { isModify: a, codeType: o } = this;
        a ||
            o == i ||
            this.setData({
                codeType: i
            });
    }
});
</script>
<style>
.eqj,
.fk6,
page {
    background: #fff;
}
.eqj {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 32rpx;
}
.eqj:last-child {
    border-bottom: none;
}
.eqj .lj {
    color: #151516;
    font-size: 30rpx;
    height: 44rpx;
}
.eqj .fk7 {
    color: #58595b;
    font-size: 30rpx;
    text-align: right;
    width: 560rpx;
}
.eqj .fk8 {
    color: #9c9c9c;
}
.eqj .fk9,
.eqj .right {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
}
.eqj .fk9 {
    margin-left: 64rpx;
}
.eqj .fk9 text {
    margin-left: 8rpx;
}
.eqj .gu {
    color: #9c9c9c;
}
.eqj .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 6rpx;
    width: 20rpx;
}
.fk_ {
    background-color: #f5f5f5;
    height: 24rpx;
    width: 100%;
}
.fk- {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    padding: 48rpx 0;
}
.fk- .t {
    margin-bottom: 32rpx;
    text-align: center;
}
.fk- .d8v {
    position: relative;
}
.fk- .d8v .att {
    height: 804rpx;
    width: 520rpx;
}
.fk- .d8v .b50 {
    display: flex;
    left: 60rpx;
    position: absolute;
    top: 58rpx;
}
.fk- .d8v .b50 .h {
    height: 80rpx;
    width: 80rpx;
}
.fk- .d8v .b50 .right {
    line-height: 1;
    margin-left: 20rpx;
    padding-top: 8rpx;
}
.fk- .d8v .b50 .right .g4 {
    color: rgba(21, 21, 22, 0.91);
    font-size: 26rpx;
    font-weight: 500;
    margin-bottom: 10rpx;
}
.fk- .d8v .b50 .right .e0h {
    color: rgba(21, 21, 22, 0.91);
    font-size: 20rpx;
}
.fk- .d8v .fla {
    height: 146rpx;
    left: 188rpx;
    position: absolute;
    top: 530rpx;
    width: 146rpx;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.ha .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
</style>
