<template>
    <view>
        <r style="display: contents">
            <el usePlace title="创建运营计划"></el>
            <v class="cod eoj">
                <v class="j2">计划名称</v>
                <input @blur="handleStandardBlur" @input="L" class="eok" data-path="planName" type="text" :value="planName" />
            </v>
            <v class="cod">
                <v class="j2">运营人群</v>
                <v class="item">
                    <v class="ka">{{ crowdName }}(共{{ crowdCnt }}人)</v>
                    <v class="eol">{{ crowdDesc }}</v>
                </v>
            </v>
            <v class="dma">
                <v class="t">
                    召回方式
                    <text>(每天只可发送一次，请合理利用)</text>
                </v>
                <v class="dmb">
                    <v @tap.native="HY($event, { type: RECALL_TYPE.TOPIC })" class="dmd" :data-type="RECALL_TYPE.TOPIC">
                        <m :select="recallType === RECALL_TYPE.TOPIC"></m>
                        <v class="dmf">专题团召回</v>
                    </v>
                    <v class="eom" v-if="recallType === RECALL_TYPE.TOPIC">
                        <v class="em8" v-if="recoTopicActivity.activityTopicNo">
                            <ny :item="recoTopicActivity" size="helpsell"></ny>
                            <v class="jr">
                                <v @tap.native.stop.prevent="H1" class="btn b34">删除</v>
                                <v @tap.native.stop.prevent="H0" class="btn">更换</v>
                            </v>
                        </v>
                        <v @tap.native.stop.prevent="H0" class="btn a1a" v-else>
                            <v class="ax3"></v>
                            选择专题团
                        </v>
                    </v>
                </v>
                <v class="h9"></v>
                <v class="dmb">
                    <v @tap.native="HY($event, { type: RECALL_TYPE.HELP })" class="dmd" :data-type="RECALL_TYPE.HELP">
                        <m :select="recallType === RECALL_TYPE.HELP"></m>
                        <v class="dmf">单个团召回</v>
                    </v>
                    <v class="eom" v-if="recallType === RECALL_TYPE.HELP">
                        <block v-if="recoActivity.activityNo">
                            <v class="eon">
                                <v class="eoo">{{ recoActivity.activityTitle }}</v>
                                <v class="ag1">
                                    <v class="ep">
                                        <text>¥</text>
                                        {{ recoActivity.fmtPrice }}
                                    </v>
                                    <v class="d1">{{ recoActivity.createTime }}</v>
                                </v>
                                <v class="e9">
                                    <v class="uz" v-for="(item, index) in recoActivity.goodsPicList" :key="index">
                                        <a mode="aspectFill" :resizeWidth="184" :src="item.picUrl" vClass="o8" :webp="false"></a>

                                        <a :src="ICON_PLAY" vClass="ea" :webp="false" v-if="item.type === FEEDS_IMG_DISPLAY_TYPE.VIDEO_COVER_NO_ICON && item.picUrl"></a>
                                    </v>
                                </v>
                            </v>
                            <v class="jr">
                                <v @tap.native.stop.prevent="H2" class="btn b34">删除</v>
                                <v @tap.native.stop.prevent="fJ" class="btn">更换</v>
                            </v>
                        </block>
                        <v @tap.native.stop.prevent="fJ" class="btn a1a" v-else>
                            <v class="ax3"></v>
                            选择团购
                        </v>
                    </v>
                </v>
                <v class="h9"></v>
                <v class="dmb">
                    <v @tap.native="HY($event, { type: RECALL_TYPE.TEXT })" class="dmd" :data-type="RECALL_TYPE.TEXT">
                        <m :select="recallType === RECALL_TYPE.TEXT"></m>
                        <v class="dmf">文字召回</v>
                    </v>
                </v>
            </v>
            <v class="dma">
                <v class="t">
                    召回渠道
                    <text>(可多选)</text>
                </v>
                <v class="dmb">
                    <v @tap.native="HZ($event, { path: 'informChat', value: informChat })" class="dmd" data-path="informChat" :data-value="informChat">
                        <m :select="informChat"></m>
                        <v class="dmf">消息通知</v>
                    </v>
                    <v class="eom" v-if="informChat">
                        <v class="v1">
                            <textarea
                                disableDefaultPadding
                                @blur="L"
                                @input="handleStandardBlur"
                                class="c5i"
                                cursorSpacing="80"
                                data-maxlength="40"
                                data-maxlength-message="通知内容不能超过40个字"
                                data-path="customMsgContent"
                                placeholder="请输入通知内容"
                                placeholderStyle="color: #9c9c9c"
                                :value="customMsgContent"
                            ></textarea>
                            <v class="eop">{{ customMsgContent.length }}/40</v>
                        </v>
                        <block v-if="fansCard.cardId">
                            <v class="eoq">加粉卡片</v>
                            <v class="eor">
                                <j externalClass="eos" :src="fansCard.cardUrl"></j>
                                <v class="eot">
                                    <v class="bkt">{{ fansCard.cardName }}</v>
                                    <v class="eou">{{ fansCard.cardDesc }}</v>
                                </v>
                            </v>
                            <v class="jr">
                                <v @tap.native.stop.prevent="H3" class="btn b34">删除</v>
                                <v @tap.native.stop.prevent="handleChangeAddFans" class="btn">更换</v>
                            </v>
                        </block>
                        <v @tap.native.stop.prevent="handleChangeAddFans" class="btn a1a" v-else>设置加粉卡片</v>
                    </v>
                </v>
                <v class="h9"></v>
                <v class="dmb">
                    <v @tap.native="HZ($event, { path: 'informNotice', value: informNotice })" class="dmd" data-path="informNotice" :data-value="informNotice">
                        <m :select="informNotice"></m>
                        <v class="dmf">站内信通知</v>
                    </v>
                </v>
            </v>
            <hw
                @cancel="H5"
                @confirm="handleToCreate"
                :cancelDisable="(!informChat && !informNotice) || !recallType"
                cancelText="效果预览"
                :okDisable="(!informChat && !informNotice) || !recallType"
                okText="确定创建"
                type="cancel-confirm"
            ></hw>
            <g0 @cancel="handleChangeAddFans" @onAdd="handleAddFans" :show="showAddFansPanel"></g0>
            <i customWXContentSlot overDialog wxModal id="createConfirmModal">
                <v class="eov">
                    <v class="eow">
                        <v class="eox">
                            运营人群
                            <text>{{ crowdName }}(共{{ crowdCnt }}人)</text>
                        </v>
                        <v class="eox">
                            召回方式
                            <text v-if="recallType === RECALL_TYPE.TOPIC">专题团召回</text>
                            <text v-else-if="recallType === RECALL_TYPE.HELP">单个团召回</text>
                            <text v-else>文字召回</text>
                        </v>
                        <v class="eox">
                            召回渠道
                            <text v-if="informChat && informNotice">消息通知、站内信通知</text>
                            <text v-else-if="informChat">消息通知</text>
                            <text v-else-if="informNotice">站内信通知</text>
                        </v>
                    </v>
                    <v class="eoy">点击确定后将为你发送站内信及消息通知</v>
                </v>
            </i>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../c');
var i = require('../../c');
var a = {
    TOPIC: 1,
    HELP: 2,
    TEXT: 3
};
(0, e.f_)({
    pageProperties: i.o,
    behaviors: [e.s],
    initProperties: {},
    data: {
        crowdId: '',
        crowdName: '',
        crowdCnt: '',
        crowdDesc: '',
        planName: '',
        RECALL_TYPE: a,
        recallType: null,
        informNotice: false,
        informChat: false,
        customMsgContent: '',
        recoTopicActivity: {},
        recoActivity: {},
        ICON_PLAY: (0, e.u)('wx/3138'),
        FEEDS_IMG_DISPLAY_TYPE: e.a0,
        fansCard: {},
        showAddFansPanel: false
    },
    methods: {
        onLoad() {
            this.$eventChannel.on(342, (t) => {
                var { crowdId: i, crowdName: a, crowdCnt: n, desc: o } = t;
                this.s({
                    crowdId: i,
                    crowdName: a,
                    crowdCnt: n,
                    crowdDesc: o,
                    planName: '' + a + e.N.formatTime(Date.now(), 'YYYYMMddhhmmss')
                });
            });
        },
        HY(t) {
            var { type: i } = (0, e.g)(t);
            this.s({
                recallType: i
            });
        },
        HZ(i) {
            var { path: a, value: n } = (0, e.g)(i);
            this.s(t({}, a, !n));
        },
        H0() {
            var { activityTopicNo: t } = this.recoTopicActivity || {};
            this.$eventChannel.cancel(263);
            this.$eventChannel.emitPromise(263, {
                isTopicActivity: true,
                activityNoList: t ? [t] : []
            });
            this.$eventChannel.cancel(264);
            this.$eventChannel.once(264, (t) => {
                var { activityList: e = [] } = t;
                var i = e[0];
                if (i) {
                    this.s({
                        recoTopicActivity: i
                    });
                }
            });
            (0, e.O)({
                url: e.L.crmSelectActivity
            });
        },
        H1() {
            this.$showToast({
                title: '删除成功'
            });
            this.s({
                recoTopicActivity: {}
            });
        },
        H2() {
            this.$showToast({
                title: '删除成功'
            });
            this.s({
                recoActivity: {}
            });
        },
        fJ() {
            var { activityNo: t } = this.recoActivity || {};
            this.$eventChannel.cancel(263);
            this.$eventChannel.emitPromise(263, {
                activityNoList: t ? [t] : [],
                isHelpSellAct: true
            });
            this.$eventChannel.cancel(264);
            this.$eventChannel.once(264, (t) => {
                var { activityList: e = [] } = t;
                var i = e[0];
                if (i) {
                    this.s({
                        recoActivity: i
                    });
                }
            });
            (0, e.O)({
                url: e.L.crmSelectActivity
            });
        },
        handleAddFans(t) {
            var { value: i } = (0, e.g)(t);
            this.s({
                fansCard: i
            });
        },
        H3() {
            this.$showModal({
                content: '确定删除加粉卡片吗？',
                cancelText: '取消',
                confirmText: '确定'
            }).then((t) => {
                var { confirm: e } = t;
                if (e) {
                    this.s({
                        fansCard: {}
                    });
                    this.$showToast({
                        title: '删除成功'
                    });
                }
            });
        },
        handleChangeAddFans() {
            this.s({
                showAddFansPanel: !this.showAddFansPanel
            });
        },
        H4() {
            var {
                planName: t,
                recallType: i,
                informNotice: n,
                informChat: o,
                customMsgContent: r,
                recoTopicActivity: { activityTopicNo: c },
                recoActivity: { activityNo: s }
            } = this;
            var d = new e.bN();
            d.add('required', t, '请输入计划名称');
            d.add('required', !!i, '请选择召回方式');
            if (i === a.TOPIC) {
                d.add('required', !!c, '请选择专题团');
            }
            if (i === a.HELP) {
                d.add('required', !!s, '请选择团购');
            }
            n || o || d.add('required', false, '请选择召回渠道');
            if (o) {
                d.add('required', r, '请输入消息通知内容');
            }
            var l = d.validate();
            return (
                !l ||
                (this.$showToast({
                    title: l
                }),
                false)
            );
        },
        H5: (0, e._)(function () {
            var that = this;
            var { informNotice: i, informChat: a, customMsgContent: n } = that;
            if (that.H4()) {
                return (0, e.f)(that.h(), function (o) {
                    var { nickName: r, avatar: c } = o;
                    that.$eventChannel.cancel(343);
                    that.$eventChannel.emitPromise(343, {
                        informNotice: i,
                        informChat: a,
                        customMsgContent: n,
                        nickName: r,
                        avatar: c
                    });
                    (0, e.O)({
                        url: e.L.helpSellerOperationPreview
                    });
                });
            }
        }),
        handleToCreate: (0, e._)(function () {
            var that = this;
            var {
                crowdId: n,
                planName: o,
                recallType: r,
                informNotice: c,
                informChat: s,
                customMsgContent: d,
                recoTopicActivity: { activityTopicNo: l },
                recoActivity: { activityNo: h },
                fansCard: { cardId: v }
            } = that;
            if (that.H4()) {
                var m = {
                    planName: o,
                    userGroupSn: n,
                    operationType: 3,
                    informType: (c ? [i.r.NOTICE] : []).concat(s ? [i.r.CHAT] : []),
                    userPkgType: 1
                };
                r === a.TOPIC
                    ? Object.assign(m, {
                          promotionActivityNo: l,
                          activityNoType: i.p.TOPIC
                      })
                    : r === a.HELP &&
                      Object.assign(m, {
                          promotionActivityNo: h,
                          activityNoType: i.p.NORMAL
                      });
                if (s) {
                    Object.assign(m, {
                        materialCode: v,
                        customMsgContent: d
                    });
                }
                return (0, e.f)(
                    that.$showModal({
                        id: 'createConfirmModal',
                        title: '确定创建运营计划？',
                        cancelText: '再想想',
                        confirmText: '确定'
                    }),
                    function (i) {
                        if (null == i ? void 0 : i.confirm) {
                            that.$baseRequest({
                                url: '/api/ktt_gateway/crm/create/recall/operation/plan',
                                $c: true,
                                $s: true,
                                data: m
                            }).then(
                                (0, e._)(function (t) {
                                    var {
                                        result: { operationPlanId: i }
                                    } = t;
                                    return (0, e.f)(
                                        (0, e.aj)({
                                            title: '创建成功'
                                        }),
                                        function () {
                                            (0, e.dz)({
                                                url: e.L.operationPlanDetail,
                                                params: {
                                                    operation_plan_id: i
                                                }
                                            });
                                        }
                                    );
                                })
                            );
                        }
                    }
                );
            }
        })
    }
});
</script>
<style>
.cod {
    align-items: flex-start;
    background: #fff;
    display: flex;
    margin-bottom: 24rpx;
    min-height: 96rpx;
    padding: 32rpx;
}
.cod.eoj {
    align-items: center;
    display: flex;
    padding: 0 32rpx;
}
.cod.eoj .eok {
    height: 96rpx;
    line-height: 96rpx;
}
.cod .j2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.cod .eok,
.cod .item {
    color: #58595b;
    flex-grow: 1;
    font-size: 30rpx;
    line-height: 1;
    margin-left: 48rpx;
}
.cod .eol {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.dma {
    background: #fff;
    margin-bottom: 24rpx;
}
.dma .t {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    padding: 0 32rpx;
}
.dma .t text {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    margin-left: 8rpx;
}
.dma .h9 {
    background: rgba(0, 0, 0, 0.03);
    height: 2rpx;
    margin-left: 92rpx;
    width: 658rpx;
}
.dma .dmb {
    padding: 32rpx;
}
.dma .dmb .dmd {
    align-items: center;
    display: flex;
}
.dma .dmb .dmd .dmf {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-left: 24rpx;
}
.dma .dmb .eom {
    padding-left: 60rpx;
}
.dma .dmb .em8,
.dma .dmb .eon {
    margin-top: 32rpx;
}
.dma .dmb .eon {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    padding: 24rpx;
    width: 626rpx;
}
.dma .dmb .eon .eoo {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.dma .dmb .eon .ag1 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
}
.dma .dmb .eon .ag1 .ep {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 42rpx;
}
.dma .dmb .eon .ag1 .ep text {
    font-size: 24rpx;
}
.dma .dmb .eon .ag1 .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.dma .dmb .eon .e9 {
    align-items: center;
    display: flex;
    margin-top: 8rpx;
}
.dma .dmb .eon .e9 .uz {
    height: 184rpx;
    margin-left: 12rpx;
    position: relative;
    width: 184rpx;
}
.dma .dmb .eon .e9 .uz:first-child {
    margin-left: 0;
}
.dma .dmb .eon .e9 .uz .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
.dma .dmb .eon .e9 .o8 {
    border-radius: 8rpx;
    height: 184rpx;
    width: 184rpx;
}
.dma .dmb .v1 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 170rpx;
    margin-top: 24rpx;
    padding: 18rpx 24rpx;
    position: relative;
    width: 626rpx;
}
.dma .dmb .v1 .c5i {
    color: #151516;
    font-size: 30rpx;
    height: 100%;
    line-height: 42rpx;
    width: 578rpx;
}
.dma .dmb .v1 .eop {
    bottom: 24rpx;
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    position: absolute;
    right: 24rpx;
}
.dma .dmb .eoq {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 32rpx;
}
.dma .dmb .eor {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    margin-top: 24rpx;
    padding: 24rpx;
    width: 626rpx;
}
.dma .dmb .eor .eos {
    border-radius: 8rpx;
    height: 76rpx;
    width: 76rpx;
}
.dma .dmb .eor .eot {
    font-size: 26rpx;
    line-height: 38rpx;
    margin-left: 20rpx;
}
.dma .dmb .eor .eot .bkt {
    color: #151516;
    font-weight: 700;
}
.dma .dmb .eor .eot .bkt,
.dma .dmb .eor .eot .eou {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 480rpx;
}
.dma .dmb .eor .eot .eou {
    color: #58595b;
}
.dma .dmb .jr {
    display: flex;
    justify-content: flex-end;
    margin-top: 24rpx;
}
.btn {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    min-width: 100rpx;
}
.btn.a1a {
    margin-top: 24rpx;
    padding: 0 12rpx;
}
.btn.a1a .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/efdc.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-right: 8rpx;
    width: 30rpx;
}
.btn.b34 {
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    color: #151516;
    margin-right: 24rpx;
}
.eov {
    padding-top: 6rpx;
}
.eov .eow {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    padding: 32rpx;
    width: 516rpx;
}
.eov .eow .eox {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 12rpx;
    text-align: left;
}
.eov .eow .eox:first-child {
    margin-top: 0;
}
.eov .eow .eox text {
    color: #151516;
    margin-left: 48rpx;
}
.eov .eoy {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 24rpx;
    text-align: center;
}
</style>
