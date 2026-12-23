<template>
    <view>
        <r style="display: contents">
            <el usePlace @showHeaderChange="handleHeaderChange" :showHeader="false">
                <v class="bun">
                    <a src="wx/2b4d" vClass="cob" :webp="false" v-if="showHeader"></a>
                    <a src="wx/6441" vClass="cob" :webp="false" v-else></a>
                </v>
            </el>
            <v class="arn"></v>
            <v class="bk6">
                <v class="eq5">
                    <block v-if="isB">
                        <v>我的推广主页</v>
                        <v class="z">
                            <v @tap.native="handleToGuide" class="btn">使用攻略</v>
                            <v @tap.native="handleEdit" class="btn">编辑主页</v>
                        </v>
                    </block>
                    <block v-else>
                        <v>TA的帮卖圈子</v>
                        <button class="btn eq6" openType="share">推荐给更多好友</button>
                    </block>
                </v>
                <v class="fo">
                    <v class="bb8">
                        <a :src="avatar" vClass="h" :webp="false"></a>
                        <v class="j2">{{ nickname }}</v>
                        <v @tap.native="Iw" class="atx">
                            <a src="wx/fe9e" vClass="fd" :webp="false"></a>
                            加微
                        </v>
                    </v>
                    <v class="ees">
                        <v class="lj" v-for="(item, index) in promiseLabels" :key="index">{{ item }}</v>
                    </v>
                </v>
                <v class="eq7">
                    <v class="t">个人介绍</v>
                    <v @tap.native="handleToRelationIntroduce($event, { introduce: '1' })" class="dl" data-introduce="1">
                        <v class="dac">{{ previewPersonIntro || '暂无描述' }}</v>
                        <v class="d"></v>
                    </v>
                    <v class="eq9">
                        <block v-for="(item, index) in personIntro" :key="index">
                            <a lazyLoad mode="aspectFill" :src="item.contentList[0]" vClass="uz" :webp="false" v-if="item.type === IntroMediaType.POSTER"></a>

                            <block v-else-if="item.type === IntroMediaType.THUMBNAIL">
                                <a lazyLoad mode="aspectFill" :src="thumbnail" vClass="uz" :webp="false" v-for="(thumbnail, index1) in item.contentList" :key="index1"></a>
                            </block>
                        </block>
                    </v>
                </v>
                <v @tap.native="IA" class="bj3">
                    <a src="wx/388e" vClass="aio" :webp="false"></a>
                    <v class="b2s">助你快速玩转快团团！超多运营秘籍在这里</v>
                    <v class="a42">查看</v>
                </v>
                <v class="eq7 eq8">
                    <v @tap.native="Iv" class="eq_">
                        <v class="a5d">{{ shortNickname }}为你精选优质团长</v>
                    </v>
                    <v @tap.native="Iv" class="eq-">
                        <v class="era" v-for="(item, index) in hsellCircleVolist" :key="index">
                            <v class="left">
                                <a lazyLoad mode="aspectFill" :src="item.avatar" vClass="h" :webp="false"></a>
                            </v>

                            <v class="right">
                                <v class="j2">{{ ownSellRecord.nickname }}</v>
                                <v class="ees">
                                    <iy :tagList="item.userTagVolist"></iy>
                                </v>
                                <v class="dy">
                                    <v class="erb">成员：</v>
                                    <v class="y5">{{ item.memberNumStr }}</v>
                                    <v class="erb">跟团人次：</v>
                                    <v class="y5">{{ item.supplyOrderCntStr }}</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="erc">
                        <e longObserver useNew @onEnter="Ir" @onLeave="Is" @tap.native="Iv">查看更多</e>
                    </v>
                </v>
                <v class="eq7">
                    <v class="t">帮卖必看</v>
                    <v @tap.native="handleToRelationIntroduce" class="dl">
                        <v class="dac">{{ previewHelpSellIntro || '暂无描述' }}</v>
                        <v class="d"></v>
                    </v>
                    <v class="eq9">
                        <block v-for="(item, index) in helpSellIntro" :key="index">
                            <a lazyLoad mode="aspectFill" :src="item.contentList[0]" vClass="uz" :webp="false" v-if="item.type === IntroMediaType.POSTER"></a>

                            <block v-else-if="item.type === IntroMediaType.THUMBNAIL">
                                <a lazyLoad mode="aspectFill" :src="thumbnail" vClass="uz" :webp="false" v-for="(thumbnail, index1) in item.contentList" :key="index1"></a>
                            </block>
                        </block>
                    </v>
                </v>
            </v>
            <block v-if="isB">
                <t deltaHeight="138"></t>
                <v class="ha">
                    <v @tap.native="Iy" class="erd" v-if="showMaskBtn"></v>
                    <v @tap.native="Iz" class="btn">
                        分渠道分享主页
                        <v class="ehm">统计不同渠道数据</v>
                    </v>
                    <t></t>
                </v>
            </block>
            <hw @confirm="Iv" okText="查看更多" type="confirm" v-else-if="showCFooter"></hw>
            <t v-else></t>
            <c @close="setDataBooleanChange($event, { path: 'showCodePopup' })" closeType="inner" data-path="showCodePopup" v-if="showCodePopup">
                <v class="ere">
                    <v class="t">加微二维码</v>
                    <v class="dl">扫码加交流群，学习更多帮卖技巧</v>
                    <a noProcessUrl mode="aspectFit" :src="code" vClass="uz" :webp="false"></a>
                    <v @tap.native="saveImage($event, { path: 'showCodePopup' })" class="a71" data-path="showCodePopup">保存图片</v>
                </v>
            </c>
            <h @save="Ix" :shareImage="shareImage" :show="showShareImage"></h>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" :showClose="false" v-if="showAuthSignProtocol"></a1>
            <c
                @close="setDataBooleanChange($event, { path: 'showCreateSuccessDialog' })"
                :canBgClose="false"
                closeType="inner"
                data-path="showCreateSuccessDialog"
                v-if="showCreateSuccessDialog"
            >
                <v class="erf">
                    <v class="t">专属主页创建成功！</v>
                    <v class="dd">你可以再次编辑主页，也可以向帮卖团长分享哦</v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'showCreateSuccessDialog' })" class="uo" data-path="showCreateSuccessDialog">我知道了</v>
                </v>
            </c>
            <e7 :pageSn="pageSn"></e7>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../c');
var s = require('../../$/gx');
(0, e.f_)({
    behaviors: [e.a, e.Z, e.cj, e.c2, e.a, e.c1],
    pageProperties: t.a5,
    data: {
        isB: false,
        showSharePanel: false,
        showCreateSuccessDialog: false,
        pageSn: t.a5.page_sn,
        freqShowStore: {
            helpSellCircleGroup: false
        },
        nickname: '',
        avatar: '',
        code: '',
        showCodePopup: false,
        showCFooter: true,
        shareImage: {
            url: ''
        },
        IntroMediaType: s.I,
        hsellCircleVolist: [],
        showMaskBtn: true,
        ticket: '',
        showHeader: false
    },
    methods: {
        onSign() {
            var t;
            var { is_edit: s, ticket_info: i, ticket: a, scene: r, is_create_new: o } = this.$query;
            (0, e.g2)();
            if (i) {
                t = i;
            } else {
                if (a) {
                    t = a;
                } else {
                    if (r && 't=' === r.slice(0, 2)) {
                        t = r.slice(2);
                    }
                }
            }
            this.s({
                isB: !!s,
                ticket: t,
                ready: true,
                showCreateSuccessDialog: !!o
            });
            this.init();
            this.aC('facePopup');
        },
        init() {
            this.Iu();
            this.It();
            this.checkFrequencyShow(['helpSellCircleGroup']);
        },
        Ir() {
            this.s({
                showCFooter: false
            });
        },
        Is() {
            this.s({
                showCFooter: true
            });
        },
        It() {
            this.$baseRequest({
                url: '/api/ktt_gateway/rec_help_sell/hsell_circle',
                method: 'POST',
                $c: true,
                $e: true,
                data: {
                    ticket: this.ticket || '',
                    group_id: 0,
                    list_id: '',
                    page_size: 5,
                    sort_type: 0
                }
            })
                .then((e) => {
                    var {
                        result: { hsellCircleVolist: s }
                    } = e;
                    this.s({
                        hsellCircleVolist: s.map((e) => (0, t.a2)(e))
                    });
                })
                .catch(
                    (0, e._)(function (t) {
                        var { errorCode: s, errorMsg: i } = t || {};
                        return (0, e.D)(function () {
                            if (390003 === s) {
                                return (0, e.f)(
                                    (0, e.aj)({
                                        title: i
                                    }),
                                    function () {
                                        (0, e.bk)({
                                            url: e.L.index
                                        });
                                    }
                                );
                            }
                        });
                    })
                );
        },
        Iu() {
            this.$baseRequest({
                url: '/api/ktt_gateway/rec_owner_group/query_hsell_circle_intro',
                method: 'POST',
                $c: true,
                $e: true,
                data: {
                    ticket: this.ticket || ''
                }
            }).then((i) => {
                var {
                    result: { helpSellCircleIntroVolist: a, userNo: r, nickname: o, avatar: l }
                } = i;
                var c = this.$getCurrentUserNo() === r;
                var h = {
                    nickname: o,
                    isB: c,
                    shortNickname: (0, e.eR)(o, 6),
                    avatar: l
                };
                if (c) {
                    this.Iy();
                }
                a.forEach((i) => {
                    var { scene: a, textImg: r } = i;
                    a === t.a1.PROMISE
                        ? Object.assign(h, {
                              promiseLabels: (0, e.k)(r, '[0].contentList') || []
                          })
                        : a === t.a1.CODE
                        ? Object.assign(h, {
                              code: (0, e.k)(r, '[0].contentList[0]') || ''
                          })
                        : a === t.a1.PERSONAL
                        ? Object.assign(h, {
                              personIntro: r,
                              previewPersonIntro:
                                  (0, e.k)(
                                      r.filter((e) => e.type === s.I.DESCRIBE),
                                      '0.contentList[0]'
                                  ) || ''
                          })
                        : a === t.a1.HELPSELL &&
                          Object.assign(h, {
                              helpSellIntro: r,
                              previewHelpSellIntro:
                                  (0, e.k)(
                                      r.filter((e) => e.type === s.I.DESCRIBE),
                                      '0.contentList[0]'
                                  ) || ''
                          });
                });
                this.s(h);
            });
        },
        handleToGuide() {
            (0, e.eC)({
                path: 'https://mp.weixin.qq.com/s/jFPrINpT-uYA4qKPA59NCw'
            });
        },
        handleEdit() {
            (0, e.O)({
                url: e.L.helpSellCircle,
                params: {
                    is_edit: 1
                }
            });
            this.$addNextShowCallback(() => {
                this.init();
            });
        },
        Iv() {
            var { ticket: t, isB: s } = this;
            (0, e.O)({
                url: e.L.helpSellCircleCenter,
                params: {
                    ticket_info: t,
                    b2c: s ? '1' : ''
                }
            });
        },
        saveImage() {
            var { code: t } = this;
            (0, e.Q)(t, {
                successToast: '图片已保存至相册'
            }).catch(e.e);
        },
        handleToRelationIntroduce(t) {
            var { introduce: s } = (0, e.g)(t);
            (0, e.O)({
                url: e.L.helpSellRelationIntroduceToC,
                params: {
                    is_introduce: s ? '1' : '',
                    ticket: this.ticket
                }
            });
        },
        Iw() {
            this.s({
                showCodePopup: true
            });
            this.hideFrequencyShow('helpSellCircleGroup');
        },
        Ix() {
            (0, e.Q)(this.shareImage.url, {
                needDownload: false,
                successToast: '图片保存成功，可以去分享啦'
            })
                .then(() => {
                    this.s({
                        showShareImage: false
                    });
                })
                .catch(e.e);
        },
        Iy: (0, e._)(function () {
            var that = this;
            return (0, e.f)(that.signHelpSellProtocol(), function (e) {
                var { success: s } = e;
                that.s({
                    showMaskBtn: !s
                });
            });
        }),
        Iz() {
            (0, e.O)({
                url: e.L.helpSellChannelList
            });
        },
        handleHeaderChange(t) {
            var { show: s } = (0, e.g)(t);
            this.s({
                showHeader: s
            });
        },
        onShareAppMessage() {
            var { ticket: t, nickname: s } = this;
            return this.$share({
                defaultShareInfo: {
                    title: '向你推荐' + (0, e.eR)(s, 6) + '的帮卖圈子，交流帮卖经验一起赚钱！',
                    path: e.L.helpSellCircleIntro,
                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/1449.png.slim.png',
                    params: {
                        ticket_info: t
                    }
                }
            });
        },
        IA() {
            (0, e.T)({
                pageName: 'ktt_learning_center'
            });
        }
    }
});
</script>
<style>
page {
    background-color: #f0f0f0;
    position: relative;
}
.bun {
    align-items: center;
    display: flex;
    justify-content: center;
    width: 100%;
}
.bun .cob {
    height: 44rpx;
    width: 152rpx;
}
.arn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b74a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 428rpx;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    width: 750rpx;
}
.bk6 {
    margin-bottom: 24rpx;
    padding: 30rpx 24rpx 0;
    position: relative;
}
.bk6 .eq5 {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 48rpx;
    font-weight: 700;
    justify-content: space-between;
    line-height: 1;
    padding: 0 8rpx;
}
.bk6 .eq5 .z {
    font-weight: 400;
}
.bk6 .eq5 .btn,
.bk6 .eq5 .z {
    align-items: center;
    display: flex;
    font-size: 26rpx;
}
.bk6 .eq5 .btn {
    background: hsla(0, 0%, 100%, 0.2);
    border: 2rpx solid hsla(0, 0%, 100%, 0.74);
    border-radius: 8rpx;
    color: #fff;
    height: 50rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 136rpx;
}
.bk6 .eq5 .btn.eq6 {
    margin: 0;
    padding: 0;
    width: 214rpx;
}
.bk6 .eq5 .btn.eq6::after {
    content: none;
}
.bk6 .fo {
    backdrop-filter: blur(20px);
    background-image: linear-gradient(0deg, hsla(0, 0%, 100%, 0.8), #fff 65%, hsla(0, 0%, 100%, 0.84));
    border-radius: 20rpx;
    box-shadow: inset 0 1.8px 0 0#fff;
    margin-top: 58rpx;
    padding: 24rpx;
}
.bk6 .fo .bb8 {
    align-items: center;
    display: flex;
    margin-bottom: 30rpx;
}
.bk6 .fo .j2 {
    flex: 1;
    font-size: 32rpx;
    margin-left: 24rpx;
    margin-right: 4rpx;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bk6 .fo .h {
    border: 1px solid #fff;
    border-radius: 8rpx;
    box-shadow: 0rpx 6rpx 8rpx 0rpx rgba(0, 0, 0, 0.13);
    height: 76rpx;
    width: 76rpx;
}
.bk6 .fo .atx {
    align-items: center;
    border: 1px solid rgba(0, 197, 83, 0.32);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    width: 122rpx;
}
.bk6 .fo .fd {
    display: block;
    height: 34rpx;
    margin-right: 4rpx;
    width: 34rpx;
}
.bk6 .fo .ees {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: -8rpx;
}
.bk6 .fo .lj {
    background: rgba(0, 197, 83, 0.1);
    border-radius: 4rpx;
    color: #00c553;
    margin-bottom: 8rpx;
    margin-right: 8rpx;
    padding: 4rpx 8rpx;
}
.bk6 .bj3,
.bk6 .fo .lj {
    font-size: 24rpx;
    line-height: 1;
}
.bk6 .bj3 {
    align-items: center;
    background: #fff9e4;
    border-radius: 16rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    height: 72rpx;
    margin: 16rpx auto 0;
    padding: 0 24rpx;
    width: 702rpx;
}
.bk6 .bj3 .aio {
    height: 32rpx;
    width: 32rpx;
}
.bk6 .bj3 .b2s {
    color: #ff6722;
    flex-grow: 1;
    margin-left: 16rpx;
}
.bk6 .eq7 {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 16rpx 0;
    overflow: hidden;
    padding: 32rpx 24rpx 36rpx;
}
.bk6 .eq7.eq8 {
    padding: 0;
}
.bk6 .eq7 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.bk6 .eq7 .dl {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    justify-content: space-between;
    line-height: 32rpx;
    margin-top: 24rpx;
    min-width: 0;
}
.bk6 .eq7 .dac {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    margin-right: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.bk6 .eq7 .d {
    flex-shrink: 0;
}
.bk6 .eq7 .eq9 {
    display: flex;
    flex-wrap: wrap;
    margin-top: 16rpx;
    max-height: 124rpx;
    overflow: hidden;
}
.bk6 .eq7 .uz {
    border-radius: 8rpx;
    height: 124rpx;
    margin-right: 16rpx;
    width: 124rpx;
}
.bk6 .eq_ {
    align-items: center;
    background-color: #fff;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5289.png.slim.png');
    background-size: cover;
    display: flex;
    height: 106rpx;
    justify-content: space-between;
    margin-bottom: -8rpx;
    padding: 0 32rpx;
    position: relative;
    width: 702rpx;
    z-index: 1;
}
.bk6 .eq_ .a5d {
    font-weight: 700;
}
.bk6 .eq- {
    background-color: #fff;
    padding: 0 0 0 32rpx;
}
.bk6 .eq- .era {
    display: flex;
}
.bk6 .eq- .era:last-child .right {
    border: none;
}
.bk6 .eq- .left {
    align-self: flex-start;
    flex-shrink: 0;
    margin-right: 16rpx;
    padding-top: 24rpx;
}
.bk6 .eq- .h {
    border-radius: 8rpx;
    height: 80rpx;
    width: 80rpx;
}
.bk6 .eq- .right {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    flex: 1;
    padding: 24rpx 0;
}
.bk6 .eq- .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bk6 .eq- .dy,
.bk6 .eq- .ees {
    margin-top: 16rpx;
}
.bk6 .eq- .dy {
    display: flex;
    font-size: 24rpx;
    line-height: 1;
}
.bk6 .eq- .erb {
    color: #9c9c9c;
}
.bk6 .eq- .y5 {
    color: #58595b;
    margin-right: 12rpx;
}
.bk6 .erc {
    align-items: center;
    border: 1px solid #07c160;
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 30rpx;
    height: 72rpx;
    justify-content: center;
    margin: 24rpx auto 40rpx;
    width: 352rpx;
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
.ha .erd {
    height: 114rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
    z-index: 11;
}
.ha .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    position: relative;
    width: 702rpx;
}
.ha .btn .ehm {
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 16rpx 16rpx 16rpx 0;
    color: #fff;
    display: inline-block;
    font-size: 20rpx;
    line-height: 1;
    padding: 8rpx 10rpx;
    position: absolute;
    right: 54rpx;
    top: -18rpx;
}
.ere {
    background-color: #fff;
    border-radius: 16rpx;
    line-height: 1;
    padding: 48rpx 32rpx;
    text-align: center;
    width: 580rpx;
}
.ere .t {
    color: #151516;
    font-size: 34rpx;
}
.ere .dl {
    color: #999;
    font-size: 28rpx;
    margin: 20rpx 0;
}
.ere .uz {
    display: block;
    margin: auto;
    max-height: 782rpx;
    width: 516rpx;
}
.ere .a71 {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 48rpx;
}
.erf {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.erf .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.erf .dd,
.erf .t {
    text-align: center;
}
.erf .dd {
    color: #58595b;
    font-size: 30rpx;
    line-height: 40rpx;
    margin-top: 20rpx;
}
.erf .uo {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 48rpx;
    text-align: center;
}
</style>
