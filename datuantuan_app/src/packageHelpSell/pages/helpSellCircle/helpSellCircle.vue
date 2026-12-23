<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isEdit ? '编辑主页' : '创建主页'"></el>
            <v class="csa">
                <n9 :list="stepsList"></n9>
            </v>
            <v class="bk6">
                <v class="dah">
                    <v class="eqq">
                        <v class="eqr">
                            加微二维码
                            <text class="b48">*</text>
                        </v>
                        <v class="eqs">引导团长加微/加群交流，便于持续推荐赚佣金</v>
                    </v>
                    <v class="eqt">
                        <cr anti :antiOptions="antiOptions" @onImgChange="handleImgChange" :data="editInfo" itemBorderRadius="8" itemHeight="116" itemWidth="116"></cr>
                    </v>
                </v>
                <v class="dah">
                    <v class="eqq">
                        <v class="eqr">
                            服务承诺
                            <text class="b48">*</text>
                        </v>
                        <v class="eqs">选择标签，如团长红黑榜、代查代搜团</v>
                    </v>
                    <v @tap.native="handleShowAddLabel" class="eqt">
                        <v class="cgx" v-if="promiseLabels.length">已选择</v>
                        <v v-else>未选择</v>
                        <v class="d"></v>
                    </v>
                </v>
                <v class="dah">
                    <v class="eqq">
                        <v class="eqr">个人介绍</v>
                        <v class="eqs">完善个人IP，提升团长信任度</v>
                    </v>
                    <v @tap.native="handleEditPersonIntro" class="eqt">
                        <v class="cgx" v-if="personIntro.length">已填写</v>
                        <v v-else>未填写</v>
                        <v class="d"></v>
                    </v>
                </v>
                <v class="dah">
                    <v class="eqq">
                        <v class="eqr">帮卖必看</v>
                        <v class="eqs">展示帮卖小技巧，助力佣金上涨</v>
                    </v>
                    <v @tap.native="handleEditHelpSellIntro" class="eqt">
                        <v class="cgx" v-if="helpSellIntro.length">已填写</v>
                        <v v-else>未填写</v>
                        <v class="d"></v>
                    </v>
                </v>
            </v>
            <v class="ha">
                <v @tap.native="handleNext" :class="'lm ' + (isEdit ? '' : 'ac7')">下一步</v>
                <t></t>
            </v>
            <h6
                show
                :MediaType="IntroMediaType"
                @close="setDataBooleanChange($event, { path: 'isShowAddLabelDialog' })"
                @onSelected="onUpdateLabel($event, { path: 'isShowAddLabelDialog' })"
                data-path="isShowAddLabelDialog"
                :imageContentList="imageContentList"
                :imageContentMap="imageContentMap"
                scene="1"
                :textLength="6"
                v-if="isShowAddLabelDialog"
            ></h6>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../$/a5');
var n = require('../../c');
var a = require('../../$/gx');
(0, t.p)({
    pageProperties: n.a0,
    mixins: [e.gl],
    data: {
        stepsList: ['基本介绍设置', '推荐团长设置'],
        editInfo: {},
        antiOptions: {
            routeType: e.R.BATCH_CONTENT_CHECK,
            type: e.c.QR_CODE_CHECK
        },
        promiseLabels: [],
        personIntro: [],
        helpSellIntro: [],
        IntroMediaType: a.I,
        imageContentMap: {
            default: {
                type: a.I.LABEL,
                contentList: []
            }
        },
        imageContentList: ['default'],
        isEdit: false
    },
    onLoad() {
        var { is_edit: e } = this.$query;
        this.setData({
            isEdit: !!e
        });
        this.getInfo();
    },
    getInfo() {
        var t = {};
        this.$baseRequest({
            url: '/api/ktt_gateway/rec_owner_group/query_hsell_circle_intro',
            method: 'POST',
            $c: true
        }).then((a) => {
            var {
                result: { helpSellCircleIntroVolist: i }
            } = a;
            i.forEach((a) => {
                var { scene: i, textImg: s } = a;
                if (i === n.a1.CODE) {
                    Object.assign(t, {
                        editInfo: {
                            url: (0, e.k)(s, '[0].contentList[0]') || ''
                        }
                    });
                } else {
                    if (i === n.a1.PROMISE) {
                        Object.assign(t, {
                            promiseLabels: (0, e.k)(s, '[0].contentList') || []
                        });
                    } else {
                        i === n.a1.PERSONAL
                            ? Object.assign(t, {
                                  personIntro: s
                              })
                            : i === n.a1.HELPSELL &&
                              Object.assign(t, {
                                  helpSellIntro: s
                              });
                    }
                }
                this.setData(t);
            });
        });
    },
    handleImgChange: (0, e._)(function (t) {
        var that = this;
        var { url: s } = (0, e.g)(t);
        return (0, e.D)(function () {
            if (s) {
                that.$showLoading();
                return (0, e.f)(
                    that
                        .updateHelpSellCircle(n.a1.CODE, [
                            {
                                type: a.I.CODE,
                                contentList: [s]
                            }
                        ])
                        .then(() => {
                            that.setData({
                                'editInfo.url': s
                            });
                        })
                        .catch(e.e),
                    function () {
                        that.$hideLoading();
                    }
                );
            }
            that.setData({
                'editInfo.url': ''
            });
        });
    }),
    updateHelpSellCircle(e, t) {
        return this.$baseRequest({
            url: '/api/ktt_gateway/rec_owner_group/create_hsell_circle_intro',
            method: 'POST',
            $c: true,
            $s: true,
            data: {
                scene: e,
                textImg: t
            }
        });
    },
    handleShowAddLabel() {
        this.setData({
            isShowAddLabelDialog: true,
            imageContentMap: {
                default: {
                    type: a.I.LABEL,
                    contentList: this.promiseLabels
                }
            }
        });
    },
    onUpdateLabel: (0, e._)(function (t) {
        var that = this;
        var { labelList: s } = (0, e.g)(t);
        return (0, e.D)(function () {
            if (s.length) {
                that.$showLoading();
                return (0, e.f)(
                    that
                        .updateHelpSellCircle(n.a1.PROMISE, [
                            {
                                type: a.I.LABEL,
                                contentList: s
                            }
                        ])
                        .then(() => {
                            that.setData({
                                promiseLabels: s
                            });
                        })
                        .catch(e.e),
                    function () {
                        that.$hideLoading();
                    }
                );
            }
        });
    }),
    handleNext() {
        var { editInfo: t, promiseLabels: n } = this;
        return t.url
            ? n.length
                ? void (0, e.O)({
                      url: e.L.helpSellCircleCenter,
                      params: {
                          is_edit: this.isEdit ? 1 : '',
                          is_b: 1
                      }
                  })
                : this.$showToast({
                      title: '请设置服务承诺'
                  })
            : this.$showToast({
                  title: '请上传二维码'
              });
    },
    handleEditPersonIntro() {
        this.handleToRelationIntroduce(true);
    },
    handleEditHelpSellIntro() {
        this.handleToRelationIntroduce();
    },
    handleToRelationIntroduce(t) {
        if (void 0 === t) {
            t = false;
        }
        var { personIntro: n, helpSellIntro: a } = this;
        this.$eventChannel.cancel(299);
        this.$eventChannel.cancel(298);
        this.$eventChannel.emitPromise(299, {
            textImg: t ? n : a,
            isIntroduce: t
        });
        this.$eventChannel.onceOnShow(298, (e) => {
            var { textImg: n } = e;
            var a = t
                ? {
                      personIntro: n
                  }
                : {
                      helpSellIntro: n
                  };
            this.setData(a);
        });
        (0, e.O)({
            url: e.L.helpSellRelationIntroduce
        });
    }
});
</script>
<style>
@charset "UTF-8";
.csa {
    height: 88rpx;
    justify-content: center;
}
.csa,
.dah {
    align-items: center;
    background-color: #fff;
    display: flex;
}
.dah {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    line-height: 1;
    min-height: 140rpx;
    padding: 24rpx 32rpx;
}
.dah .eqq .eqr {
    color: #151516;
    font-size: 30rpx;
}
.dah .eqq .b48 {
    color: #ff6722;
}
.dah .eqq .eqs {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 16rpx;
}
.dah .eqt {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
}
.dah .eqt .cgx {
    color: #58595b;
}
.dah .eqt .d {
    margin-left: 8rpx;
}
.ha {
    background-color: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.ha .lm {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    position: relative;
}
.ha .lm.ac7::after {
    background: #ff6722;
    border: 1px solid #fff;
    border-radius: 12rpx 24rpx 24rpx 0;
    content: '仅需2步，1分钟创建';
    font-size: 20rpx;
    padding: 2rpx 12rpx 4rpx;
    position: absolute;
    right: 78rpx;
    top: -14rpx;
}
</style>
