<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="infoArea" v-if="false">
            <v @tap.native.stop.prevent="gotoCaptain($event, { index: itemIndex })" :class="'gn ' + (true ? '' : 's-')" :data-index="itemIndex">
                <v :class="'h ' + (listData[itemIndex].ownerLiveInfo.status === 1 ? 'bbo' : '')">
                    <v class="ur">
                        <j externalClass="k3" mode="aspectFill" :src="listData[itemIndex].ownerInfo.ownerAvatar"></j>
                    </v>
                    <block v-if="listData[itemIndex].ownerLiveInfo.status === 1">
                        <v class="bbp"></v>
                        <v class="a8p"></v>
                    </block>
                </v>
                <v :class="'j2 ' + (listData[itemIndex].ownerLiveInfo.status === 1 ? 'bbq' : '')">{{ listData[itemIndex].ownerInfo.ownerNickName }}</v>
                <v class="bbr" v-if="listData[itemIndex].ownerLiveInfo.status === 1"></v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="dataArea" v-if="false">
            <v :class="'bbm ' + (true ? 'bbn' : '')" v-if="item.orderCnt || item.visitCnt">
                <v v-if="item.visitCnt">{{ item.visitCnt }}人看过</v>
                <v class="h9" v-if="item.visitCnt && item.orderCnt"></v>
                <v v-if="item.orderCnt">{{ item.orderCnt }}人跟团</v>
            </v>
        </block>
        <v class="apw">
            <v class="acd" v-if="freqShowStore.showDiscoverTip && hasWarnTips">
                <v class="ba0">仅展示已关注团长的团视频和直播</v>
                <v @tap.native.stop.prevent="hideTip" class="ba2"></v>
            </v>
            <v class="bbg">
                <v class="bbh" v-for="(colName, index) in cols" :key="index">
                    <v
                        @tap.native="gotoVideoDetail($event, { index: itemIndex })"
                        class="aiy"
                        :data-index="itemIndex"
                        v-if="item.col === colName"
                        v-for="(item, itemIndex) in infoList"
                        :key="itemIndex"
                    >
                        <e useNew log="8701329" v-if="item.feedTypeCode === 2">
                            <v class="bbi" mark:log="8701329" :style="'background-image: url(' + item.img + ')'">
                                <a mode="widthFix" :src="imgUtil.getCDNImgURL('wx/3707.gif')" vClass="av"></a>
                                <v class="age">
                                    <v class="abe" :mark:sn="goods.sn" v-for="(goods, indexInner) in item.list" :key="indexInner">
                                        <j externalClass="bbj">
                                            <a mode="aspectFill" resizeWidth="225" :src="goods.image" vClass="bbj"></a>
                                        </j>

                                        <v class="ep">{{ goods.content }}</v>

                                        <v class="j2">{{ goods.title }}</v>
                                    </v>
                                </v>
                            </v>
                        </e>

                        <block v-else>
                            <v class="bbw">
                                <j :externalClass="'e_ __' + (STYLE_MAP[item.height] || 'qua')" mode="aspectFill" :src="item.img"></j>
                                <v class="bbx" v-if="showUserInfo"></v>
                                <v class="dy" v-if="listData[itemIndex].type !== VIDEO_TYPE.live && listData[itemIndex].type !== VIDEO_TYPE.playback && showUserInfo">
                                    <!-- parse <template is="infoArea" :data="info:listData[itemIndex].ownerInfo,itemIndex:itemIndex,isOwnerLive:listData[itemIndex].ownerLiveInfo.status===1"></template> -->
                                    <block name="infoArea">
                                        <v @tap.native.stop.prevent="gotoCaptain($event, { index: itemIndex })" :class="'gn ' + (isLive ? '' : 's-')" :data-index="itemIndex">
                                            <v :class="'h ' + (listData[itemIndex].ownerLiveInfo.status === 1 ? 'bbo' : '')">
                                                <v class="ur">
                                                    <j externalClass="k3" mode="aspectFill" :src="listData[itemIndex].ownerInfo.ownerAvatar"></j>
                                                </v>
                                                <block v-if="listData[itemIndex].ownerLiveInfo.status === 1">
                                                    <v class="bbp"></v>
                                                    <v class="a8p"></v>
                                                </block>
                                            </v>
                                            <v :class="'j2 ' + (listData[itemIndex].ownerLiveInfo.status === 1 ? 'bbq' : '')">{{ listData[itemIndex].ownerInfo.ownerNickName }}</v>
                                            <v class="bbr" v-if="listData[itemIndex].ownerLiveInfo.status === 1"></v>
                                        </v>
                                    </block>
                                </v>
                                <v class="bby" v-if="item.showPlayCnt">
                                    <v class="bbz"></v>
                                    <v class="bb0">
                                        <a :src="imgUtil.getCDNImgURL('wx/ce9a')" vClass="ea"></a>
                                        {{ item.playCnt }}
                                    </v>
                                </v>
                                <v class="bbk s7" v-else-if="!showUserInfo"></v>
                            </v>
                            <e @onImpr="handleFeedsImpr($event, { index: itemIndex })" :data-index="itemIndex"></e>
                            <block v-if="listData[itemIndex].type === VIDEO_TYPE.live || listData[itemIndex].type === VIDEO_TYPE.playback">
                                <v class="bbs" v-if="listData[itemIndex].type === VIDEO_TYPE.live">
                                    <a mode="widthFix" src="/static/mainAsy/a/wx/8c8e.gif" vClass="gp"></a>
                                    <v class="d4">直播中</v>
                                </v>
                                <v class="bbt" v-else-if="listData[itemIndex].type === VIDEO_TYPE.playback">
                                    <a mode="widthFix" src="wx/c7ea" vClass="gp"></a>
                                    <v class="d4">回放</v>
                                </v>
                                <v class="bbu">
                                    <!-- parse <template is="infoArea" :data="info:listData[itemIndex].ownerInfo,itemIndex:itemIndex,isLive:true"></template> -->
                                    <block name="infoArea" v-if="false">
                                        <v @tap.native.stop.prevent="gotoCaptain($event, { index: itemIndex })" :class="'gn ' + (true ? '' : 's-')" :data-index="itemIndex">
                                            <v :class="'h ' + (listData[itemIndex].ownerLiveInfo.status === 1 ? 'bbo' : '')">
                                                <v class="ur">
                                                    <j externalClass="k3" mode="aspectFill" :src="listData[itemIndex].ownerInfo.ownerAvatar"></j>
                                                </v>
                                                <block v-if="listData[itemIndex].ownerLiveInfo.status === 1">
                                                    <v class="bbp"></v>
                                                    <v class="a8p"></v>
                                                </block>
                                            </v>
                                            <v :class="'j2 ' + (listData[itemIndex].ownerLiveInfo.status === 1 ? 'bbq' : '')">{{ listData[itemIndex].ownerInfo.ownerNickName }}</v>
                                            <v class="bbr" v-if="listData[itemIndex].ownerLiveInfo.status === 1"></v>
                                        </v>
                                    </block>
                                    <block v-if="item.orderCnt || item.visitCnt">
                                        <v class="bbv"></v>
                                        <!-- parse <template is="dataArea" :data="{data:item,isLive:true}"></template> -->
                                        <block name="dataArea">
                                            <v :class="'bbm ' + (true ? 'bbn' : '')" v-if="item.orderCnt || item.visitCnt">
                                                <v v-if="item.visitCnt">{{ item.visitCnt }}人看过</v>
                                                <v class="h9" v-if="item.visitCnt && item.orderCnt"></v>
                                                <v v-if="item.orderCnt">{{ item.orderCnt }}人跟团</v>
                                            </v>
                                        </block>
                                    </block>
                                </v>
                            </block>
                            <v class="bbl" v-else>
                                <v class="bbk" v-if="showUserInfo"></v>
                                <v :class="'t ' + ($appData.isAndroid ? 'apy' : '')">{{ listData[itemIndex].activityInfo.title || listData[itemIndex].contentInfo.contentDesc }}</v>
                                <!-- parse <template is="dataArea" :data="{data:item}"></template> -->
                                <block name="dataArea" v-if="false">
                                    <v :class="'bbm ' + (true ? 'bbn' : '')" v-if="item.orderCnt || item.visitCnt">
                                        <v v-if="item.visitCnt">{{ item.visitCnt }}人看过</v>
                                        <v class="h9" v-if="item.visitCnt && item.orderCnt"></v>
                                        <v v-if="item.orderCnt">{{ item.orderCnt }}人跟团</v>
                                    </v>
                                </block>
                            </v>
                        </block>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var i = require('../../@babel/runtime/a');
var t = require('../../c');
require('../../n/bh/a');
var o = [344, 460, 564];
var n = i(i({}, o[0], 'qua'), o[1], 'ver');
var l = o[0];
var a = t.ar[0];
(0, t.p)({
    b: [t.cj],
    p: {
        listData: [
            4,
            [],
            function () {
                this.placeItem();
            }
        ],
        hasWarnTips: [2, true],
        feedsItemEle: [1, 0],
        tab: [0, '']
    },
    d: {
        VIDEO_TYPE: t.cs,
        STYLE_MAP: n,
        cols: ['l', 'r'],
        infoList: [],
        showTip: false,
        freqShowStore: {
            showDiscoverTip: false
        },
        showUserInfo: true
    },
    lifetimes: {
        attached() {
            this.vo();
            this.initData();
        }
    },
    index: 0,
    m: {
        initData() {
            var { pageProperties: { page_name: e = '' } = {} } = this.$currentPage || {};
            if ('ktt_captain' === e) {
                this.s({
                    showUserInfo: false
                });
            }
        },
        vo() {
            this.checkFrequencyShow('showDiscoverTip');
        },
        hideTip() {
            this.hideFrequencyShow('showDiscoverTip');
        },
        placeItem() {
            var { listData: e, infoList: i } = this;
            var [n, s] = [0, 0];
            e.forEach((e, v) => {
                var r;
                var d;
                var c;
                var u;
                var h;
                var p;
                var { type: _, activityInfo: f, videoInfo: m, liveInfo: I, liveReplayVo: y, statisticInfo: g, feedTypeCode: w, backGroundImage: b, list: C } = e;
                var P = 2 === w;
                var [k, x, S, $, D, L] = [l, a, 0, 0, 0, false];
                if (P) {
                    k = o[2];
                    x = b;
                } else if (_ === t.cs.live) {
                    k = o[1];
                    x = (null == I ? void 0 : I.cover) || a;
                    S = (null === (r = null == I ? void 0 : I.liveStatisticVo) || void 0 === r ? void 0 : r.orderCnt) || 0;
                    $ = (null === (d = null == I ? void 0 : I.liveStatisticVo) || void 0 === d ? void 0 : d.audienceCnt) || 0;
                } else if (_ === t.cs.playback) {
                    k = o[1];
                    x = (null == y ? void 0 : y.cover) || a;
                    S = (null === (c = null == y ? void 0 : y.liveStatisticVo) || void 0 === c ? void 0 : c.orderCnt) || 0;
                    $ = (null === (u = null == y ? void 0 : y.liveStatisticVo) || void 0 === u ? void 0 : u.audienceCnt) || 0;
                } else {
                    var N = (null == m ? void 0 : m.width) || l;
                    var T = (null == m ? void 0 : m.height) || l;
                    k = this.vp(N, T);
                    x = (null == m ? void 0 : m.videoCover) || a;
                    S = (null == f ? void 0 : f.participateCount) || 0;
                    $ = (null == f ? void 0 : f.visitCount) || 0;
                    D = (null == g ? void 0 : g.videoPv) || 0;
                    L = Object.hasOwnProperty.call(g || {}, 'videoPv');
                }
                var U = k + 16;
                if (_ !== t.cs.live && _ !== t.cs.playback) {
                    U += 224;
                    S || $ || (U -= 40);
                    if (((null === (h = null == f ? void 0 : f.title) || void 0 === h ? void 0 : h.length) || 0) < 12) {
                        U -= 20;
                    }
                }
                n <= s ? ((p = 'l'), (n += U)) : ((p = 'r'), (s += U));
                i[v] =
                    2 !== w
                        ? {
                              img: x,
                              height: k,
                              col: p,
                              orderCnt: S && t.N.sales(S),
                              visitCnt: $ && t.N.sales($),
                              playCnt: D && t.N.sales(D),
                              showPlayCnt: L
                          }
                        : {
                              feedTypeCode: w,
                              img: x,
                              col: p,
                              list: C
                          };
            });
            this.s({
                infoList: i
            });
        },
        vp: (e, i) => ((e || o[0]) / (i || o[0]) < o[0] / o[1] ? o[1] : o[0]),
        gotoCaptain(e) {
            var { index: i } = (0, t.g)(e);
            var o = this.listData[i];
            var { type: n, ownerLiveInfo: l, ownerInfo: a } = o;
            var s = n === t.cs.live;
            this.$click({
                page_el_sn: t.bC.feedsOwnerEle,
                extParams: {
                    is_live: !!s
                }
            });
            if (s) this._gotoLiveRoom(o);
            else if (1 === (null == l ? void 0 : l.status)) {
                var v = (0, t.dB)(o);
                v.type = t.cs.live;
                v.liveInfo = Object.assign(o.liveInfo || {}, (null == o ? void 0 : o.ownerLiveInfo) || {});
                this._gotoLiveRoom(v);
            } else {
                (0, t.O)({
                    url: t.L.captain,
                    params: {
                        user_no: null == a ? void 0 : a.ownerUserNo
                    }
                });
            }
        },
        gotoVideoDetail(i) {
            var { index: o, log: n, sn: l } = (0, t.g)(i);
            this.index = o;
            var a = this.listData[o];
            var { type: s, trackingExtParams: v, activityInfo: r, videoInfo: d, liveInfo: c, liveReplayVo: u, contentInfo: h } = a;
            var p = s === t.cs.live;
            this.$click({
                page_el_sn: n || t.bC.feedsItemEle,
                extParams: e(
                    {
                        is_live: !!p,
                        tab: this.tab,
                        activity_no: (null == r ? void 0 : r.activityNo) || '',
                        video_url: (null == d ? void 0 : d.videoUrl) || '',
                        ktt_idx: o,
                        room_id: null == c ? void 0 : c.roomId,
                        content_no: (null == h ? void 0 : h.contentNo) || '',
                        ktt_show_id: (null == c ? void 0 : c.kttShowId) || (null == u ? void 0 : u.kttShowId)
                    },
                    v
                )
            });
            this._gotoLiveRoom(a, l);
        },
        _gotoLiveRoom(o, n) {
            var l;
            var a;
            var s;
            var v;
            var r;
            var d;
            var c;
            var { pageProperties: { page_name: u = '' } = {} } = this.$currentPage || {};
            var h = {};
            var { listData: p } = this;
            'ktt_index' === u
                ? (null === (l = this.$currentPage) || void 0 === l || l.$eventChannel.cancel(317),
                  null === (a = this.$currentPage) || void 0 === a || a.$eventChannel.emitPromise(317, o, false))
                : 'ktt_captain' === u &&
                  (null === (s = this.$currentPage) || void 0 === s || s.$eventChannel.cancel(327),
                  null === (v = this.$currentPage) ||
                      void 0 === v ||
                      v.$eventChannel.emitPromise(
                          327,
                          {
                              model: this.$currentPage ? this.$currentPage.videoModel : null,
                              listData: p,
                              index: this.index
                          },
                          false
                      ),
                  (h.video_swiper_from = 'captain'));
            return o && 2 === o.feedTypeCode
                ? (0, t.O)({
                      url: t.L.videoSwiper,
                      params: e(
                          e({}, h),
                          {},
                          {
                              entrance_sn: n,
                              entry_type: 'subject',
                              subject_sn: o.subjectSn,
                              _x_rec_universal_src: '100'
                          }
                      )
                  })
                : o.type === t.cs.playback
                ? (0, t.O)({
                      url: t.L.videoBackPlay,
                      params: {
                          ktt_show_id: o.liveReplayVo.kttShowId || '',
                          userno: null === (r = o.ownerInfo) || void 0 === r ? void 0 : r.ownerUserNo,
                          external_source_id: o.liveReplayVo.externalSourceId || ''
                      }
                  })
                : (o.type !== t.cs.live &&
                      (null === (d = this.$currentPage) || void 0 === d || d.$eventChannel.cancel(330),
                      null === (c = this.$currentPage) ||
                          void 0 === c ||
                          c.$eventChannel.on(330, (e) => {
                              var { operateType: t, item: o } = e;
                              var { type: n, contentNo: l, videoUrl: a, activityNo: s, thumbUpCount: v, thumbUpStatus: r, ownerInfo: d } = o;
                              var c = p.findIndex((e) => {
                                  var i;
                                  var t;
                                  var o;
                                  if (e.type === n) {
                                      if (
                                          (1 === n || 2 === n) &&
                                          a === (null === (i = e.videoInfo) || void 0 === i ? void 0 : i.videoUrl) &&
                                          s === (null === (t = e.activityInfo) || void 0 === t ? void 0 : t.activityNo)
                                      ) {
                                          return true;
                                      }
                                      if (4 === n && l === (null === (o = e.contentInfo) || void 0 === o ? void 0 : o.contentNo)) {
                                          return true;
                                      }
                                  }
                              });
                              if (-1 !== c) {
                                  'delete' === t
                                      ? (p.splice(c, 1),
                                        this.s({
                                            listData: p
                                        }))
                                      : 'update' === t &&
                                        this.s(
                                            i(
                                                i(i({}, 'listData[' + c + '].userOperationInfo.thumbUpCount', v), 'listData[' + c + '].userOperationInfo.thumbUpStatus', r),
                                                'listData[' + c + '].ownerInfo',
                                                d
                                            )
                                        );
                              }
                          })),
                  void (0, t.O)({
                      url: t.L.videoSwiper,
                      params: e(
                          e({}, h),
                          {},
                          {
                              _x_rec_universal_src: 'ktt_captain' === u ? '112' : '101'
                          }
                      )
                  }));
        },
        handleFeedsImpr(i) {
            var { index: o } = (0, t.g)(i);
            var n = this.listData[o];
            var { type: l, trackingExtParams: a, activityInfo: s, videoInfo: v, liveInfo: r, liveReplayVo: d, contentInfo: c } = n;
            this.$impr({
                page_el_sn: this.feedsItemEle || t.bC.feedsItemEle,
                extParams: e(
                    {
                        is_live: l === t.cs.live,
                        tab: this.tab,
                        activity_no: (null == s ? void 0 : s.activityNo) || '',
                        video_url: (null == v ? void 0 : v.videoUrl) || '',
                        content_no: (null == c ? void 0 : c.contentNo) || '',
                        ktt_idx: o,
                        room_id: null == r ? void 0 : r.roomId,
                        ktt_show_id: (null == r ? void 0 : r.kttShowId) || (null == d ? void 0 : d.kttShowId)
                    },
                    a
                )
            });
        }
    }
});
</script>
<style>
.apw {
    padding: 0 24rpx;
}
.bbg {
    display: flex;
    justify-content: space-between;
}
.bbg .bbh {
    width: 344rpx;
}
.acd {
    align-items: center;
    background: #fff9e4;
    border-radius: 16rpx;
    display: flex;
    height: 72rpx;
    margin-bottom: 16rpx;
    padding: 0 4rpx 0 12rpx;
    width: 100%;
}
.acd .ba0 {
    color: #ff6722;
    flex-grow: 1;
    font-size: 24rpx;
    overflow: hidden;
    padding-left: 12rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.acd .ba2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4dd7.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    background-size: 26rpx 26rpx;
    flex-shrink: 0;
    height: 72rpx;
    width: 66rpx;
}
.aiy {
    background: #fff;
    border-radius: 16rpx;
    font-size: 0;
    margin-bottom: 16rpx;
    overflow: hidden;
    position: relative;
}
.aiy,
.aiy .e_ {
    width: 100%;
}
.aiy .e_.__qua {
    height: 344rpx;
}
.aiy .e_.__ver {
    height: 460rpx;
}
.aiy .bbi {
    background-repeat: no-repeat;
    background-size: cover;
    height: 564rpx;
    padding: 108rpx 16rpx 0;
    position: relative;
    width: 344rpx;
}
.aiy .bbi .av {
    height: 20rpx;
    left: 20rpx;
    position: absolute;
    top: 68rpx;
    width: 20rpx;
}
.aiy .bbi .age {
    display: grid;
    gap: 12rpx;
    grid-template-columns: 150rpx 150rpx;
}
.aiy .bbi .abe {
    background: #fff;
    background-color: #fff;
    border-radius: 8rpx;
    overflow: hidden;
    position: relative;
    width: 150rpx;
}
.aiy .bbi .ep {
    background: rgba(0, 0, 0, 0.5);
    border-radius: 16rpx;
    color: #fff;
    font-family: ktt-number;
    font-size: 22rpx;
    height: 30rpx;
    left: 50%;
    line-height: 30rpx;
    padding: 0 8rpx;
    position: absolute;
    top: 112rpx;
    transform: translateX(-50%);
    white-space: nowrap;
}
.aiy .bbi .j2 {
    color: #151516;
    font-size: 22rpx;
    height: 40rpx;
    line-height: 40rpx;
    overflow: hidden;
    padding: 0 20rpx;
    text-align: center;
    word-break: break-all;
}
.aiy .bbi .bbj {
    display: block;
    height: 150rpx;
    width: 100%;
}
.aiy .bbk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4b78.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 44rpx;
}
.aiy .bbk.s7 {
    bottom: 15rpx;
    left: 15rpx;
    right: auto;
    top: auto;
}
.aiy .bbl {
    padding: 0 16rpx 24rpx;
}
.aiy .t {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #181818;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.aiy .bbm {
    align-items: center;
    color: rgba(88, 89, 91, 0.8);
    display: flex;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 24rpx;
    margin-top: 24rpx;
}
.aiy .bbm.bbn {
    color: hsla(0, 0%, 100%, 0.9);
    margin-top: 16rpx;
}
.aiy .bbm.bbn .h9 {
    background: hsla(0, 0%, 100%, 0.5);
}
.aiy .bbm .h9 {
    background: #e8e8e8;
    height: 18rpx;
    margin: 0 12rpx;
    width: 2rpx;
}
.aiy .s- {
    margin-bottom: 24rpx;
    margin-top: 16rpx;
}
.aiy .gn {
    align-items: center;
    display: inline-flex;
}
.aiy .gn .h {
    margin-right: 4px;
    position: relative;
}
.aiy .gn .h.bbo {
    margin-right: 8px;
}
.aiy .gn .h .k3,
.aiy .gn .h .ur {
    border-radius: 8rpx;
    overflow: hidden;
}
.aiy .gn .h .k3 {
    height: 32rpx;
    width: 32rpx;
}
.aiy .gn .h .bbp {
    border: 1px solid #ff6722;
    border-radius: 8rpx;
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.aiy .gn .h .a8p {
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 10rpx;
    bottom: -4rpx;
    left: -4rpx;
    position: absolute;
    right: -4rpx;
    top: -4rpx;
}
.aiy .gn .j2 {
    color: hsla(0, 0%, 100%, 0.8);
    font-size: 22rpx;
    line-height: 24rpx;
    max-width: 268rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.aiy .gn .j2.bbq {
    max-width: 164rpx;
}
.aiy .gn .bbr {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/414b.gif');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 6rpx;
    display: inline-block;
    flex-shrink: 0;
    height: 40rpx;
    width: 100rpx;
}
.aiy .bbs {
    align-items: center;
    background: #ff6722;
    border-radius: 8rpx;
    display: flex;
    left: 16rpx;
    padding: 8rpx 16rpx;
    position: absolute;
    top: 16rpx;
}
.aiy .bbs .gp {
    height: 20rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.aiy .bbs .d4 {
    color: #fff;
    font-size: 24rpx;
    line-height: 24rpx;
}
.aiy .bbt {
    align-items: center;
    background: rgba(21, 21, 22, 0.36);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    height: 40rpx;
    justify-content: center;
    left: 16rpx;
    position: absolute;
    top: 16rpx;
    width: 108rpx;
}
.aiy .bbt .gp {
    height: 26rpx;
    margin-right: 4rpx;
    width: 24rpx;
}
.aiy .bbt .d4 {
    font-size: 24rpx;
    line-height: 40rpx;
}
.aiy .bbu {
    background-image: linear-gradient(0deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.077) 86%, transparent);
    bottom: 0;
    padding: 38rpx 16rpx 16rpx;
    position: absolute;
    width: 100%;
}
.aiy .bbu .bbv {
    background-image: linear-gradient(90deg, #fff 2%, #fff);
    height: 2rpx;
    margin-top: 16rpx;
    opacity: 0.24;
    width: 314rpx;
}
.bbw {
    position: relative;
}
.bbw .bbx {
    background-image: linear-gradient(180deg, #000 20%, rgba(0, 0, 0, 0.11) 88%, transparent);
    height: 96rpx;
    opacity: 0.7;
    transform: scaleY(-1);
}
.bbw .bbx,
.bbw .dy {
    bottom: 0;
    position: absolute;
    width: 100%;
}
.bbw .dy .s- {
    margin: 0;
    padding: 0 16rpx 16rpx;
}
.bbw .bby {
    bottom: 15rpx;
    height: 43rpx;
    left: 15rpx;
    position: absolute;
}
.bbw .bby .bbz {
    background-color: #000;
    border: 1px solid hsla(0, 0%, 100%, 0.8);
    border-radius: 22rpx;
    height: 100%;
    opacity: 0.4;
    position: absolute;
    width: 100%;
}
.bbw .bby .bb0 {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 43rpx;
    padding: 0 18rpx;
    position: relative;
    z-index: 1;
}
.bbw .bby .bb0 .ea {
    height: 20rpx;
    margin-right: 8rpx;
    width: 16rpx;
}
@import '@/mainAsy/a/cx.css';
</style>
