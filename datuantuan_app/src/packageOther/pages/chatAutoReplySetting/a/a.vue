<template>
    <view>
        <v class="hu3 aps">
            <v class="hu4">{{ contentTitle }}(必填)</v>
            <v class="ftz">
                <textarea
                    @blur="PN"
                    @input="onInput"
                    class="aq7"
                    maxlength="500"
                    :placeholder="contentPlaceHolder"
                    placeholderClass="b4a"
                    style="min-height: 200rpx"
                    :value="textContent"
                ></textarea>
                <v class="ft0">{{ textContent.length }}/{{ MAX_TEXT_CONTENT_LENGTH }}</v>
            </v>
        </v>
        <v class="hu3 hu7">
            <v class="hu4">
                同时发送常见问题
                <block v-if="currentReplyInfo.faqList.length">
                    <text @tap="PV" class="hu5" v-if="!canDrag">调整排序</text>
                    <v class="hu5" v-else>
                        <text @tap="PW" class="hu6">取消</text>
                        <text @tap="PX">确认</text>
                    </v>
                </block>
            </v>
            <v class="hu-" v-if="currentReplyInfo.faqList.length">
                <v :style="'overflow-x: ' + (overOnePage ? 'hidden' : 'initial')">
                    <v class="item-wrap" :style="'height: ' + itemWrapHeight + 'px;'">
                        <v
                            @longpress.native="PY($event, { faqid: item.data.faqId, index, key: item.key, tagId: 'item' + index })"
                            @tap.native="PU($event, { faqid: item.data.faqId, index, key: item.key, tagId: 'item' + index })"
                            @touchend.native.stop.prevent="touchEnd($event, { faqid: item.data.faqId, index, key: item.key, tagId: 'item' + index })"
                            @touchmove.native.stop.prevent="parseEventDynamicCode($event, canDrag && touch ? 'touchMove' : '')"
                            :class="'item hvc ' + (cur == index ? 'cw-' : '') + ' ' + (curZ == index ? 'hvb' : '') + ' ' + (itemTransition ? 'hva' : '')"
                            :data-faqid="item.data.faqId"
                            :data-index="index"
                            :data-key="item.key"
                            :id="'item' + index"
                            :style="'transform: translate3d(' + (index === cur ? tranX : item.tranX) + 'px, ' + (index === cur ? tranY : item.tranY) + 'px, 0px);width: 100%'"
                            v-for="(item, index) in list"
                            :key="index"
                        >
                            <v class="left">{{ item.data.question }}</v>

                            <v :class="canDrag ? 'hvd' : 'd'"></v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="hu8">
                <v @tap.native="PS" class="ax2">
                    <v class="d21"></v>
                    <text class="c2o">添加常见问题({{ currentReplyInfo.faqList.length || 0 }}/5)</text>
                </v>
                <v
                    @tap.native="parseEventDynamicCode($event, currentReplyInfo.faqList.length ? 'PR' : '')"
                    class="hu9"
                    :style="currentReplyInfo.faqList.length ? '' : 'opacity:0.5;'"
                >
                    <m :select="syncChecked"></m>
                    <text class="hu_">同步问题至{{ replyScene === 1 ? '首句欢迎语' : '离线自动回复' }}</text>
                </v>
            </v>
        </v>
        <v class="hu3 si">
            <v class="hu4">同时发送图片</v>
            <v class="cpq">
                <v class="cpr" v-for="(item, index) in selectImgList" :key="index">
                    <v @tap.native="handlePreview($event, { current: item })" class="e9" :data-current="item">
                        <v @tap.native.stop.prevent="handleDeleteImg($event, { index })" class="bq" :data-index="index"></v>
                        <j externalClass="e_" :src="item"></j>
                    </v>
                </v>
                <v @tap.native="addImgData" class="aei" v-if="selectImgList.length < 3">
                    <v class="u3"></v>
                    <v>添加图片</v>
                </v>
            </v>
        </v>
        <v class="clz">
            <v class="t">附带发送团购商品</v>
            <v class="dl">1.所选团购将随自动回复文案一起发送给团员，可以促进团购买率。</v>
            <v class="dl b5j">2.当所选团状态非正在跟团中时，系统将自动选择正在跟团中，且跟团人次最高的团进行发送。</v>
            <v class="fi9" v-if="activityInfo.activityNo">
                <v class="ef">
                    <v class="hve" v-if="isRecommendedActivity">系统推荐</v>
                    <v class="t" v-if="item.activityInfo.activityTitle">{{ item.activityInfo.activityTitle }}</v>
                    <v :class="'ep ' + (activityInfo.activityStatus === ActivityStatus.STOPPED ? 'hvh' : '')" v-if="activityInfo.goodsMaxPrice">
                        <text>¥</text>
                        {{ activityInfo.fmtPrice }}
                    </v>
                    <v class="fj" v-if="activityInfo.imageList && activityInfo.imageList.length > 0">
                        <v class="e9" v-for="(item, index) in activityInfo.imageList" :key="index">
                            <a lazyLoad mode="aspectFill" :src="item.picUrl" vClass="e_"></a>

                            <a :src="playIcon" vClass="ea" v-if="item.type === FEEDS_IMG_DISPLAY_TYPE.VIDEO_COVER_NO_ICON && item.picUrl"></a>
                        </v>
                    </v>
                    <v class="ei">
                        <text class="hvf" v-if="activityInfo.activityStatus === ActivityStatus.DOING">正在跟团中</text>
                        <text class="hvg" v-else-if="activityInfo.activityStatus === ActivityStatus.NOT_STARTED">未开始</text>
                        <text class="hvh" v-else-if="activityInfo.activityStatus === ActivityStatus.STOPPED || !activityInfo.isShow">已结束</text>
                    </v>
                </v>
                <v class="bnf">
                    <v @tap.native="handleDelete" class="a6o">删除</v>
                    <v @tap.native="handleChange" class="a6o">更换</v>
                </v>
            </v>
            <v class="hu8" v-else>
                <v @tap.native="PO" class="ax2">
                    <v class="d21"></v>
                    <text class="c2o">选择商品</text>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import m from '../../../../e/b4/c/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
var i = require('../../../c');
var a = require('../../../$/aq');
var { setNeedFetch: s, setCurrentReplyInfo: n } = i.y;
var h = (0, e.bI)({
    mapState: (t) => ({
        currentReplyInfo: t.chatAutoReply.currentReplyInfo,
        needFetch: t.chatAutoReply.needFetch
    }),
    mapDispatch: {
        setCurrentReplyInfo: n,
        setNeedFetch: s
    }
});
(0, e.p)({
    b: [
        (0, a.i)(
            {},
            {
                chatAutoReplySet: i.v
            }
        ),
        h,
        i.E
    ],
    p: {
        contentPlaceHolder: [0],
        contentTitle: [0],
        replyScene: [1],
        initData: [
            3,
            void 0,
            function (t) {
                (0, e.aE)(t) || (this.initData(t), t.faqList.length > 0 && this.init());
            }
        ],
        ownerUserNo: [0]
    },
    d: {
        playIcon: (0, e.u)('wx/3138'),
        ActivityStatus: e.M,
        FEEDS_IMG_DISPLAY_TYPE: e.a0,
        REPLY_STATUS: i.F,
        canAutoReply: false,
        textContent: '',
        MAX_TEXT_CONTENT_LENGTH: 500,
        activityInfo: {},
        isRecommendedActivity: false,
        selectImgList: [],
        activityNo: '',
        replyId: '',
        syncChecked: false,
        columns: 1,
        canDrag: false,
        currentReplyInfo: {
            faqList: []
        },
        rawTextContent: '',
        replyStatus: i.F.NONE,
        faqList: [],
        touch: false,
        overOnePage: false,
        list: []
    },
    faqIds: [],
    submitType: 'save',
    startX: 0,
    startY: 0,
    tranX: 0,
    originKey: -1,
    tranY: 0,
    item: {},
    itemWrap: {},
    listData: [],
    windowHeight: 0,
    m: {
        initData(t) {
            var { replyStatus: e, activityNo: a, isRecommendedActivity: s, activityInfo: n, selectImgList: h, replyId: r, textContent: o, faqList: c } = t;
            this.s({
                canAutoReply: e === i.F.ON,
                activityNo: a,
                isRecommendedActivity: s,
                activityInfo: n,
                selectImgList: h,
                replyStatus: e,
                replyId: r,
                textContent: o,
                rawTextContent: o,
                faqList: c
            });
            this.PT(true);
        },
        onInput(t) {
            var { value: e } = t.detail;
            var { MAX_TEXT_CONTENT_LENGTH: i } = this;
            if (e.length > i) {
                return this.showToast('自动回复内容最多不超过少于' + i + '个字符');
            }
            this.s({
                textContent: e
            });
            this.t('emitData', {
                type: this.replyScene,
                key: 'textContent',
                value: e
            });
        },
        PN(t) {
            var { value: e } = t.detail;
            var i = e.replace(/\s*$/g, '');
            this.s({
                textContent: i
            });
            this.t('emitData', {
                type: this.replyScene,
                key: 'textContent',
                value: i
            });
        },
        handlePreview(t) {
            var { current: i } = (0, e.g)(t);
            e.w.previewImage({
                current: i,
                urls: this.selectImgList
            });
        },
        handleDeleteImg(t) {
            var { index: i } = (0, e.g)(t);
            this.selectImgList.splice(i, 1);
            this.s({
                selectImgList: this.selectImgList
            });
        },
        addImgData: (0, e._)(function () {
            var that = this;
            var { selectImgList: i = [] } = that;
            return i.length >= 3
                ? that.$showToast({
                      title: '最多上传3张图片',
                      icon: 'none'
                  })
                : (0, e.f)(
                      (0, e.as)({
                          count: 3 - i.length,
                          sizeType: ['original', 'compressed'],
                          sourceType: ['album', 'camera']
                      }).catch(e.e),
                      function (a) {
                          var { tempFilePaths: s = [] } = a || {};
                          that.$showLoading();
                          return (0, e.n)(
                              (0, e.fv)(s, function (t) {
                                  return (0, e.f)(
                                      (0, e.at)({
                                          filePath: t,
                                          anti: false
                                      }).catch(e.e),
                                      function (t) {
                                          var { originUrl: e = '' } = t || {};
                                          if (e) {
                                              i.push(e);
                                          }
                                      }
                                  );
                              }),
                              function () {
                                  that.$hideLoading();
                                  that.s({
                                      selectImgList: i.slice(0, 3)
                                  });
                              }
                          );
                      }
                  );
        }),
        handleDelete() {
            this.s({
                activityInfo: {},
                activityNo: '',
                isRecommendedActivity: false
            });
            this.t('emitData', {
                type: this.replyScene,
                key: 'activityNo',
                value: ''
            });
        },
        handleChange() {
            this.PO();
        },
        PO() {
            e.J.cancel(182);
            e.J.listen(182, (t) => {
                this.s({
                    activityInfo: t,
                    activityNo: t.activityNo,
                    isRecommendedActivity: false
                });
                this.t('emitData', {
                    type: this.replyScene,
                    key: 'activityNo',
                    value: t.activityNo
                });
            });
            (0, e.O)({
                url: e.L.chatAutoReplyActivityList
            });
        },
        PP: (0, e._)(function () {
            var that = this;
            var { ownerUserNo: s, textContent: n, activityNo: h, selectImgList: r, replyScene: o, syncChecked: c } = that;
            return n
                ? (0, e.G)(
                      (0, e.o)(function () {
                          return (0, e.f)(
                              that.$baseRequest(
                                  t(
                                      t({}, i.H),
                                      {},
                                      {
                                          data: {
                                              hostUserNo: s,
                                              replyScene: o,
                                              textContent: n,
                                              activityNo: h,
                                              imgList: r,
                                              faq_ids: that.faqIds,
                                              syncFaq: c
                                          }
                                      }
                                  )
                              ),
                              function (t) {
                                  var { result: e } = t;
                                  if (e.replyId) {
                                      that.showToast('设置成功', true);
                                      that.setNeedFetch(true);
                                      that.t('emitData', {
                                          type: that.replyScene,
                                          key: 'hadSubmit',
                                          value: true
                                      });
                                  }
                              }
                          );
                      }, e.q)
                  )
                : that.showToast('请设置自动回复内容');
        }),
        handleSubmit(t) {
            var { replyId: i, currentReplyInfo: { faqList: a = [] } = {} } = this;
            (0, e.K)({
                type: 'chat_auto_reply',
                tags: {
                    chatAutoReply: 'setting'
                }
            });
            if ('saveAndStart' === t) {
                this.s({
                    canAutoReply: true
                });
            }
            this.submitType = t;
            var s = a.map((t) => t.faqId);
            this.faqIds = s;
            i ? this.PQ() : this.PP();
        },
        handleStop() {
            this.s({
                canAutoReply: false
            });
            this.handleSubmit('stop');
        },
        PQ: (0, e._)(function () {
            var that = this;
            var { syncChecked: s, activityNo: n, replyId: h, canAutoReply: r, isRecommendedActivity: o, selectImgList: c, rawTextContent: l } = that;
            var { textContent: d } = that;
            if (!d) {
                if ('stop' !== that.submitType) {
                    return that.showToast('请设置自动回复内容');
                }
                d = l;
            }
            return (0, e.G)(
                (0, e.o)(function () {
                    return (0, e.f)(
                        that.$baseRequest(
                            t(
                                t({}, i.w),
                                {},
                                {
                                    data: {
                                        replyStatus: r ? i.F.ON : i.F.OFF,
                                        textContent: d,
                                        activityNo: o ? null : n,
                                        replyId: h,
                                        imgList: c,
                                        faqIds: that.faqIds,
                                        syncFaq: s
                                    }
                                }
                            )
                        ),
                        function (t) {
                            var { success: e } = t;
                            if (e) {
                                that.showToast('设置成功', true);
                                that.setNeedFetch(true);
                                that.t('emitData', {
                                    type: that.replyScene,
                                    key: 'hadSubmit',
                                    value: true
                                });
                            }
                        }
                    );
                }, e.q)
            );
        }),
        PR() {
            this.s({
                syncChecked: !this.syncChecked
            });
        },
        PS() {
            var t;
            null === (t = this.$currentPage) ||
                void 0 === t ||
                t.$addNextShowCallback(() => {
                    this.updateData();
                    var { needFetch: t, replyId: e, currentReplyInfo: { faqList: i = [] } = {} } = this;
                    t && e ? this.$currentPage.init(true) : !e && i.length > 0 && this.init();
                    this.setNeedFetch(false);
                });
            (0, e.O)({
                url: e.L.chatAutoReplyCommonProblem
            });
        },
        PT(e) {
            var { replyId: i, textContent: a, replyStatus: s, faqList: n, currentReplyInfo: { faqList: h } = {} } = this;
            this.setCurrentReplyInfo(
                t(
                    t({}, this.currentReplyInfo),
                    {},
                    {
                        replyStatus: s,
                        replyId: i,
                        textContent: a,
                        faqList: e ? n : h
                    }
                )
            );
        },
        PU(t) {
            var i;
            var { faqid: a } = (0, e.g)(t);
            null === (i = this.$currentPage) ||
                void 0 === i ||
                i.$addNextShowCallback(() => {
                    this.updateData();
                    var { needFetch: t } = this;
                    if (t) {
                        this.init();
                    }
                    this.setNeedFetch(false);
                });
            (0, e.O)({
                url: e.L.chatAutoReplyCommonProblemEdit,
                params: {
                    auto_reply_problem_faq_id: a,
                    show_delete: true
                }
            });
        },
        PV() {
            this.s({
                canDrag: true
            });
        },
        PW() {
            this.init();
            this.s({
                canDrag: false
            });
        },
        PX() {
            var { currentReplyInfo: { faqList: e = [] } = {} } = this;
            this.s({
                canDrag: false
            });
            this.setCurrentReplyInfo(
                t(
                    t({}, this.currentReplyInfo),
                    {},
                    {
                        faqList: this.listData || e
                    }
                )
            );
            this.updateData();
            this.init();
        },
        PY(t) {
            if (this.canDrag) {
                this.s({
                    touch: true
                });
                this.startX = t.changedTouches[0].pageX;
                this.startY = t.changedTouches[0].pageY;
                var e = t.currentTarget.dataset.index;
                1 === this.columns ? (this.tranX = 0) : (this.tranX = this.startX - this.item.width / 2 - this.itemWrap.left);
                this.tranY = this.startY - this.item.height / 2 - this.itemWrap.top;
                this.s({
                    cur: e,
                    curZ: e,
                    tranX: this.tranX,
                    tranY: this.tranY
                });
                uni.vibrateShort({
                    type: ''
                });
            }
        },
        touchMove(t) {
            if (this.touch) {
                var e = t.touches[0].pageX - this.startX + this.tranX;
                var i = t.touches[0].pageY - this.startY + this.tranY;
                if (this.overOnePage) {
                    t.touches[0].clientY > this.windowHeight - this.item.height
                        ? uni.pageScrollTo({
                              scrollTop: t.touches[0].pageY + this.item.height - this.windowHeight,
                              duration: 300
                          })
                        : t.touches[0].clientY < this.item.height &&
                          uni.pageScrollTo({
                              scrollTop: t.touches[0].pageY - this.item.height,
                              duration: 300
                          });
                }
                this.s({
                    tranX: e,
                    tranY: i
                });
                var a = t.currentTarget.dataset.key;
                var s = this.PZ(e, i);
                if (a !== s && this.originKey !== a) {
                    this.originKey = a;
                    this.insert(a, s);
                }
            }
        },
        PZ(t, e) {
            var i = Math.ceil(this.list.length / this.columns) - 1;
            var a = Math.round(t / this.item.width);
            var s = Math.round(e / this.item.height);
            s = (s = s < 0 ? 0 : s) > i ? i : s;
            var n = (a = (a = a > this.columns - 1 ? this.columns - 1 : a) < 0 ? 0 : a) + this.columns * s;
            return n >= this.list.length ? this.list.length - 1 : n;
        },
        insert(t, e) {
            var i;
            t < e
                ? ((i = this.list.map((i) => (i.key > t && i.key <= e ? (i.key = i.key - 1) : i.key === t && (i.key = e), i))), this.getPosition(i))
                : t > e && ((i = this.list.map((i) => (i.key >= e && i.key < t ? (i.key = i.key + 1) : i.key === t && (i.key = e), i))), this.getPosition(i));
        },
        getPosition(t, e) {
            if (void 0 === e) {
                e = true;
            }
            var i = t.map((t) => ((t.tranX = this.item.width * (t.key % this.columns)), (t.tranY = Math.floor(t.key / this.columns) * this.item.height), t));
            this.s({
                list: i
            });
            if (e) {
                this.s({
                    itemTransition: true
                });
                uni.vibrateShort({
                    type: ''
                });
                var a = [];
                i.forEach((t) => {
                    a[t.key] = t.data;
                });
                this.listData = a;
            }
        },
        touchEnd() {
            if (this.touch) {
                this.clearData();
            }
        },
        clearData() {
            this.originKey = -1;
            this.s({
                touch: false,
                cur: -1,
                tranX: 0,
                tranY: 0
            });
            setTimeout(() => {
                this.s({
                    curZ: -1
                });
            }, 300);
        },
        init() {
            this.updateData();
            var { currentReplyInfo: { faqList: t = [] } = {} } = this;
            var e = t.map((t, e) => ({
                key: e,
                tranX: 0,
                tranY: 0,
                data: t
            }));
            this.s(
                {
                    list: e,
                    itemTransition: false
                },
                () => {
                    uni.createSelectorQuery()
                        .in(this)
                        .select('.item')
                        .boundingClientRect((t) => {
                            try {
                                var e = Math.ceil(this.list.length / this.columns);
                                this.item = t;
                                this.getPosition(this.list, false);
                                var i = e * t.height;
                                this.s({
                                    itemWrapHeight: i
                                });
                                uni.createSelectorQuery()
                                    .in(this)
                                    .select('.item-wrap')
                                    .boundingClientRect((t) => {
                                        this.itemWrap = t;
                                        var e = i + t.top > this.windowHeight;
                                        this.s({
                                            overOnePage: e
                                        });
                                    })
                                    .exec();
                            } catch (t) {
                                console.log('CatchClause', t);
                                console.log('CatchClause', t);
                            }
                        })
                        .exec();
                }
            );
            this.windowHeight = uni.getSystemInfoSync().windowHeight;
        }
    }
});
</script>
<style>
.hu3 {
    background: #fff;
    margin-top: 24rpx;
    padding: 32rpx;
}
.hu3 .hu4 {
    color: #151516;
    display: flex;
    font-size: 32rpx;
    justify-content: space-between;
    line-height: 32rpx;
    margin-bottom: 24rpx;
}
.hu3 .hu4 .hu5 {
    color: #07c160;
    font-size: 30rpx;
}
.hu3 .hu4 .hu5 .hu6 {
    margin-right: 24rpx;
}
.hu3:first-of-type {
    margin-top: 0;
}
.aps .ftz {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    font-size: 30rpx;
    line-height: 30rpx;
    min-height: 300rpx;
    padding: 32rpx 24rpx 24rpx;
    position: relative;
    width: 686rpx;
}
.aps .aq7 {
    color: #58595b;
    line-height: 30rpx;
    margin-bottom: 40rpx;
    width: 100%;
}
.aps .b4a,
.aps .ft0 {
    color: #9c9c9c;
}
.aps .ft0 {
    bottom: 24rpx;
    position: absolute;
    right: 24rpx;
}
.hu7 {
    padding-bottom: 18rpx;
}
.hu7 .hu8 {
    height: auto;
    margin-top: 18rpx;
}
.hu7 .hu8 .hu9 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    margin-left: 24rpx;
}
.hu7 .hu8 .hu9 .hu_ {
    padding-left: 12rpx;
}
.hu7 .hu8 .ax2 {
    margin: auto;
}
.hu7 .hu- .item-wrap {
    position: relative;
}
.hu7 .hu- .item-wrap .item {
    position: absolute;
    width: 100%;
    z-index: 1;
}
.hu7 .hu- .item-wrap .item.hva {
    transition: transform 0.3s;
}
.hu7 .hu- .item-wrap .item.hvb {
    z-index: 2;
}
.hu7 .hu- .item-wrap .item.cw- {
    background: #c6c6c6;
    transition: initial;
}
.hu7 .hu- .hvc {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx 0;
}
.hu7 .hu- .hvc .left {
    color: #151516;
    font-size: 28rpx;
}
.hu7 .hu- .hvc .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
}
.hu7 .hu- .hvc .d,
.hu7 .hu- .hvc .hvd {
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 12rpx;
    width: 24rpx;
}
.hu7 .hu- .hvc .hvd {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/467b.png.slim.png');
}
.clz {
    background: #fff;
    margin-top: 24rpx;
    padding: 32rpx 32rpx 24rpx;
}
.clz .t {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.clz .dl {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 16rpx;
}
.clz .dl.b5j {
    margin-top: 8rpx;
}
.hu8 {
    background: #fff;
}
.hu8,
.hu8 .ax2 {
    align-items: center;
    display: flex;
}
.hu8 .ax2 {
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 6rpx;
    height: 60rpx;
    justify-content: center;
    margin-bottom: 8rpx;
    margin-top: 26rpx;
    padding: 0 16rpx;
}
.hu8 .d21 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9d45.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-right: 8rpx;
    width: 24rpx;
}
.hu8 .c2o {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    line-height: 28rpx;
}
.fi9 {
    background: #fff;
    margin-top: 24rpx;
}
.fi9 .ef {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    padding: 24rpx 24rpx 32rpx;
    position: relative;
}
.fi9 .ef .hve {
    align-items: center;
    background-color: rgba(7, 193, 96, 0.12);
    border-radius: 0 16rpx 0 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 24rpx;
    height: 34rpx;
    justify-content: center;
    line-height: 24rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 106rpx;
}
.fi9 .ef .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 32rpx;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fi9 .ef .ep {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 44rpx;
    margin-top: 16rpx;
}
.fi9 .ef .ep text {
    font-size: 28rpx;
    line-height: 28rpx;
    margin-right: 4rpx;
}
.fi9 .ef .fj {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
}
.fi9 .ef .e9 {
    margin-right: 8rpx;
    position: relative;
}
.fi9 .ef .e9:last-child {
    margin-right: 0;
}
.fi9 .ef .e9::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.fi9 .ef .e9 .e_,
.fi9 .ef .e9::after {
    border-radius: 4rpx;
    height: 206rpx;
    width: 206rpx;
}
.fi9 .ef .e9 .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
.fi9 .ef .ei {
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 32rpx;
}
.fi9 .ef .ei .hvf {
    color: var(--theme-color-green, #07c160);
}
.fi9 .ef .ei .hvg {
    color: #ff6722;
}
.fi9 .hvh {
    color: #9c9c9c;
}
.fi9 .bnf {
    justify-content: flex-end;
    margin-top: 32rpx;
}
.fi9 .bnf,
.fi9 .bnf .a6o {
    align-items: center;
    display: flex;
}
.fi9 .bnf .a6o {
    border: 1px solid #58505b;
    border-radius: 4rpx;
    color: #58505b;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 24rpx;
    margin-left: 24rpx;
    width: 72rpx;
}
.si {
    margin-top: 24rpx;
}
.si .cpq,
.si .cpq .cpr {
    display: flex;
}
.si .cpq .cpr .e9 {
    margin-right: 24rpx;
    position: relative;
}
.si .cpq .cpr .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/869b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    position: absolute;
    right: -16rpx;
    top: -16rpx;
    width: 32rpx;
    z-index: 102;
}
.si .cpq .cpr .e_ {
    border-radius: 4rpx;
    height: 152rpx;
    width: 152rpx;
}
.si .cpq .aei {
    border: 2rpx dashed #e6e6e6;
    border-radius: 4rpx;
    display: inline-block;
    height: 152rpx;
    vertical-align: top;
    width: 152rpx;
}
.si .cpq .aei .u3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1d4a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 60rpx;
    margin: 28rpx auto auto;
    width: 60rpx;
}
.si .cpq .aei > v:last-child,
.si .cpq .aei > view:last-child {
    color: #bfbfbf;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 8rpx;
    text-align: center;
}
</style>
