<template>
    <view>
        <v class="ek7 external-class">
            <v class="a9s">
                <j externalClass="h" :src="item.scoreAvatar"></j>
                <v class="czs">
                    <v class="ek8 ek_">
                        <v class="ek9">
                            <v class="j">{{ item.scoreName }}</v>
                            <e useNew :log="tracking.chatIcon" v-if="!item.isAnonymous || isHelpSeller">
                                <a
                                    @tap.native="J4($event, { log: tracking.chatIcon })"
                                    :data-log="tracking.chatIcon"
                                    src="/static/packageHelpSell/c/g/wx/36b8.png"
                                    vClass="e5"
                                    :webp="false"
                                ></a>
                            </e>
                        </v>
                        <v class="ek-">
                            <v :class="'a4a ' + (score < item.totalScore ? 'lz' : '')" v-for="(score, index) in TOTAL_SCORE" :key="index"></v>
                            <text class="dkf">{{ item.totalScore }}分</text>
                        </v>
                    </v>
                    <v class="ek8 ela" v-if="item.totalHelpAmtYuan || item.helpAmtYuan">
                        <v class="dcb">
                            累计帮卖
                            <text>¥{{ item.totalHelpAmtYuan }}</text>
                        </v>
                        <v class="dcb">
                            本团帮卖
                            <text>¥{{ item.helpAmtYuan }}</text>
                        </v>
                    </v>
                </v>
            </v>
            <v class="elb">
                <v class="dd" v-if="item.scoreText">{{ item.scoreText }}</v>
                <v class="a0h" v-if="item.scoreUrl.length">
                    <v class="fs" v-for="(picUrl, index) in item.scoreUrl" :key="index">
                        <j externalClass="uz">
                            <a mode="aspectFill" resizeWidth="222" :src="picUrl" vClass="uz" :webp="false"></a>
                        </j>
                    </v>
                </v>
                <v class="eld">
                    <v class="elc">{{ item.updatedAtStr }}</v>
                    <v @tap.native.stop.prevent="ag7($event, { log: tracking.replyIcon })" class="ele" :data-log="tracking.replyIcon">
                        <a src="/static/packageHelpSell/c/g/wx/094f.png" vClass="elf" :webp="false"></a>
                        评价
                    </v>
                </v>
            </v>
            <v class="elg" v-if="item.replyMessageList && item.replyMessageList.length">
                <block v-if="index < 2 || isExpand || showAllMessage" v-for="(messageItem, index) in item.replyMessageList" :key="index">
                    <v @tap.native="ag8($event, { id: messageItem.id })" class="cl_" :data-id="messageItem.id" v-if="messageItem.isSelfSend">
                        我回复{{ messageItem.toNickName }}：
                        <text>{{ messageItem.message }}</text>
                        <bq arrowClass="oe" @close="ag8" popoverClass="of" v-if="showPopover && currentDelId === messageItem.id">
                            <v @tap.native.stop.prevent="doNothing" class="og">
                                <v @tap.native.stop.prevent="ag9($event, { id: messageItem.id })" class="oh" :data-id="messageItem.id">删除</v>
                            </v>
                        </bq>
                    </v>

                    <v @tap.native="ag7($event, { log: tracking.replyEle })" class="cl_" :data-log="tracking.replyEle" v-else>
                        {{ messageItem.fromNickName }}回复我：
                        <text>{{ messageItem.message }}</text>
                    </v>
                </block>
                <v @tap.native.stop.prevent="handleChangeExpand" class="bn-" v-if="item.replyMessageList.length > 2 && !showAllMessage">
                    <block v-if="isExpand">
                        <text>收起</text>
                        <a src="/static/packageHelpSell/c/g/wx/4a5b.png" vClass="elh" :webp="false"></a>
                    </block>
                    <block v-else>
                        <text>展开剩余{{ item.replyMessageList.length - 2 }}条</text>
                        <a src="/static/packageHelpSell/c/g/wx/be45.png" vClass="elh" :webp="false"></a>
                    </block>
                </v>
            </v>
            <v @tap.native="gotoActivityComments($event, { log: tracking.toActBtn })" class="activity-container" :data-log="tracking.toActBtn" v-if="item.activity">
                <v class="eli">{{ isHelpSeller ? '查看相关团购' : '查看本团全部评价' }}</v>
                <v class="fs">
                    <a mode="aspectFill" resizeWidth="64" :src="item.activity.goodsPicList[0].picUrl || defaultGoodsImg" vClass="uz" :webp="false"></a>
                    <a
                        :src="playIcon"
                        vClass="ea"
                        :webp="false"
                        v-if="item.activity.goodsPicList[0].type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && item.activity.goodsPicList[0].picUrl"
                    ></a>
                </v>
                <a src="/static/packageHelpSell/c/g/wx/3bb8.png" vClass="elj" :webp="false"></a>
            </v>
        </v>
        <nw focus @handleSend="ag_" @hide="aha" :initMessage="saveMessage" v-if="showChat"></nw>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import bq from '../../../e/c6/a';
import __wtu_imp_e from '../../../e/b1/b';
import nw from '../b/a';
import a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var s = require('..');
(0, t.p)({
    externalClasses: ['external-class'],
    b: [t.cd],
    p: {
        item: [3, {}],
        isHelpSeller: [2, false],
        tracking: [3, {}],
        index: [1, 0],
        showAllMessage: [2, false]
    },
    d: {
        TOTAL_SCORE: 5,
        feedsImgDisplayType: t.a0,
        defaultGoodsImg: (0, t.ed)(),
        playIcon: (0, t.u)('wx/3138'),
        showPopover: false,
        currentDelId: '',
        isExpand: false,
        saveMessage: '',
        showChat: false
    },
    m: {
        gotoActivityComments(e) {
            var { isHelpSeller: s, item: a } = this;
            var { scoreActNo: i, activity: o } = a;
            var { activityNo: r, activityType: l } = o || {};
            this.standardLogClick(e);
            if (s) {
                if (l === t.cm.SHRAE_HELP_SELL) {
                    (0, t.O)({
                        url: t.L.activity,
                        params: {
                            collection_activity_no: r
                        }
                    });
                } else {
                    (0, t.O)({
                        url: t.L.chainDetail,
                        params: {
                            collection_activity_no: i
                        }
                    });
                }
            } else {
                if (r) {
                    (0, t.O)({
                        url: t.L.hsActivityComments,
                        params: {
                            collection_activity_no: r
                        }
                    });
                }
            }
        },
        ag7(e) {
            this.standardLogClick(e);
            this.s({
                showChat: true
            });
        },
        ag8(e) {
            var { id: s } = (0, t.g)(e);
            var { showPopover: a } = this;
            this.s({
                showPopover: !a,
                currentDelId: a ? '' : s
            });
        },
        handleChangeExpand() {
            this.s({
                isExpand: !this.isExpand
            });
        },
        doNothing() {},
        ag9(a) {
            var { id: i } = (0, t.g)(a);
            var { index: o, item: r } = this;
            this.$baseRequest(
                e(
                    e({}, s.a),
                    {},
                    {
                        data: {
                            id: i
                        }
                    }
                )
            )
                .then(() => {
                    this.$showToast({
                        title: '删除成功'
                    });
                    var e = (r.replyMessageList || []).filter((e) => e.id !== i);
                    this.t('updateMessageList', {
                        replyMessageList: e,
                        index: o
                    });
                })
                .catch(t.e);
        },
        J4(e) {
            this.standardLogClick(e);
            var { item: s, isHelpSeller: a } = this;
            var { scoreUin: i, actUin: o } = s;
            t.gr.call(this, {
                toUserNo: a ? o : i
            });
        },
        ag_(a) {
            var that = this;
            var { value: o } = (0, t.g)(a);
            if (o) {
                var { index: r, isHelpSeller: l, item: c } = this;
                this.$baseRequest(
                    e(
                        e({}, s.c),
                        {},
                        {
                            data: {
                                content_no: c.contentNo,
                                type: l ? 0 : 1,
                                message: o,
                                is_to_other: true
                            }
                        }
                    )
                )
                    .then(function (e) {
                        var { result: t = {} } = void 0 === e ? {} : e;
                        var s = c.replyMessageList.concat(t);
                        that.t('updateMessageList', {
                            replyMessageList: s,
                            index: r
                        });
                        that.s({
                            saveMessage: '',
                            showChat: false
                        });
                    })
                    .catch(t.e);
            }
        },
        aha(e) {
            var { chatMsg: s } = (0, t.g)(e);
            this.s({
                saveMessage: s,
                showChat: false
            });
        }
    }
});
</script>
<style>
.ek7 {
    background-color: #fff;
    padding: 32rpx 32rpx 24rpx;
}
.a9s {
    align-items: center;
    display: flex;
}
.a9s .h {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 72rpx;
    width: 72rpx;
}
.a9s .czs {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: center;
    margin-left: 16rpx;
}
.a9s .czs .ek8,
.a9s .ek9 {
    align-items: center;
    display: flex;
}
.a9s .ek9 .e5 {
    height: 40rpx;
    margin-left: 4rpx;
    width: 40rpx;
}
.a9s .ek_ {
    justify-content: space-between;
}
.a9s .j {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
    max-width: 280rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a9s .ek- {
    display: flex;
    flex-shrink: 0;
    margin-left: 32rpx;
}
.a9s .ek- .a4a {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b449.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 32rpx 32rpx;
    height: 40rpx;
    width: 40rpx;
}
.a9s .ek- .a4a.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/11a9.png.slim.png');
}
.a9s .ek- .dkf {
    line-height: 40rpx;
    margin-left: 6rpx;
}
.a9s .ek- .dkf,
.a9s .ela {
    color: #9c9c9c;
    font-size: 24rpx;
}
.a9s .ela {
    display: flex;
    line-height: 1;
    margin-top: 8rpx;
}
.a9s .ela .dcb {
    margin-left: 24rpx;
}
.a9s .ela .dcb:first-child {
    margin-left: 0;
}
.a9s .ela .dcb text {
    margin-left: 12rpx;
}
.elb,
.elb > v,
.elb > view {
    margin-top: 24rpx;
}
.elb > v:first-child,
.elb > view:first-child {
    margin-top: 0;
}
.elb .dd {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
    word-break: break-all;
}
.elb .a0h {
    display: flex;
}
.elb .elc {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.elb .fs,
.elb .uz {
    height: 222rpx;
    width: 222rpx;
}
.elb .eld {
    justify-content: space-between;
}
.elb .eld,
.elb .eld .ele {
    align-items: center;
    display: flex;
}
.elb .eld .ele {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
}
.elb .eld .ele .elf {
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.elg {
    background: #f9f9f9;
    border-radius: 8rpx;
    margin-top: 24rpx;
    padding: 24rpx;
    width: 686rpx;
}
.elg .cl_ {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 8rpx;
    position: relative;
    word-break: break-all;
}
.elg .cl_:first-child {
    margin-top: 0;
}
.elg .cl_ text {
    color: #58595b;
}
.elg .cl_ .of {
    bottom: -84rpx;
    box-shadow: 0 0 16rpx 0 rgba(0, 0, 0, 0.2);
    left: 50%;
    transform: translateX(-50%);
}
.elg .cl_ .oe {
    top: -8rpx;
    transform: rotate(-45deg);
}
.elg .cl_ .og {
    background-color: #fff;
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: auto;
    padding: 0;
    position: relative;
    width: 200rpx;
    z-index: 10;
}
.elg .cl_ .og .oh {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 84rpx;
    justify-content: center;
}
.elg .cl_ .og .oh:last-child {
    border-bottom: none;
}
.elg .bn- {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.elg .bn- .elh {
    height: 20rpx;
    margin-left: 4rpx;
    width: 28rpx;
}
.activity-container {
    align-items: center;
    display: flex;
    margin-top: 24rpx;
    padding-top: 24rpx;
    position: relative;
}
.activity-container::before {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 2rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 718rpx;
}
.activity-container .eli {
    color: #58595b;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 1;
}
.activity-container .fs,
.activity-container .uz {
    flex-shrink: 0;
    height: 64rpx;
    width: 64rpx;
}
.activity-container .fs .ea {
    height: 32rpx;
    width: 32rpx;
}
.activity-container .elj {
    height: 48rpx;
    margin-left: 16rpx;
    width: 24rpx;
}
.fs {
    border-radius: 8rpx;
    margin-left: 10rpx;
    overflow: hidden;
    position: relative;
}
.fs:first-child {
    margin-left: 0;
}
.fs .uz {
    border-radius: 8rpx;
}
.fs .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
</style>
