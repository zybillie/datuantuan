<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <v class="b9e" v-if="goodsPickType === GOODS_PICK_TYPE.GROUP_BUY_GOODS_SETTING">
                <v class="bt-">选择要设置成拼团的商品</v>
                <v class="bua">已设置秒杀等活动的商品不在以下列表中</v>
            </v>
            <v class="b9e" v-else-if="goodsPickType === GOODS_PICK_TYPE.IGNORE_VIP_DISCOUNT">
                <v class="bt-">选择不参与会员折扣的商品</v>
            </v>
            <!-- parse <include src="../../e/e/a.wxml"></include> -->
            <block>
                <s @loadMore="loadMoreGoods" exClsNoMoreClass="dpj" :hasMore="hasMore" noMoreBgColor="#f0f0f0" noMoreText="没有更多了" :rootMargin="400">
                    <v v-for="(pageList, idx) in allList" :key="idx">
                        <v @tap.native="onGoodsSelected($event, { idx, jdx })" class="a61" :data-idx="idx" :data-jdx="jdx" v-for="(goodsInfo, jdx) in pageList" :key="jdx">
                            <m class="left" :disabled="!canRemove && selectedList[idx * pageSize + jdx]" :select="addedList[idx * pageSize + jdx]"></m>

                            <dp class="right" :goodsInfo="goodsInfo"></dp>

                            <text class="dpi" v-if="!canRemove && selectedList[idx * pageSize + jdx]">已添加</text>
                        </v>
                    </v>
                </s>
            </block>
            <v class="a4-"></v>
            <t></t>
            <v class="s-">
                <v @tap.native="onBtnConfirm" class="zw">确定{{ selectedCnt > 0 ? '(' + selectedCnt + ')' : '' }}</v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../$/a5');
var a = require('../../../c');
var i = require('../../c');
require('../../../n/bh/a');
(0, e.p)({
    mixins: [
        {
            staticData: {
                allGoodsList: [],
                selectedIdxs: [],
                curPage: 0
            },
            data: {
                allList: [],
                addedList: [],
                selectedList: [],
                selectedCnt: 0,
                hasMore: true,
                pageSize: 20,
                canRemove: false
            },
            onLoad() {
                var t = 0;
                var e = [];
                var { can_remove: i } = this.$query;
                this.setData({
                    canRemove: !!i
                });
                if (this.cancelGoodsPicker) {
                    this.cancelGoodsPicker();
                }
                this.cancelGoodsPicker = a.J.listenOnce(this._overWriteGetEventName(), (s) => {
                    for (var { selectedIdxs: o, allGoodsList: r, activityInfo: c, eventName: d, path: n } = s, l = 0; l < r.length; l++) {
                        e.push(r[l]);
                        if (++t >= 20 || l === r.length - 1) {
                            this.allList.push(e);
                            t = 0;
                            e = [];
                        }
                    }
                    this.staticData.eventName = d;
                    this.staticData.path = n;
                    this.staticData.allGoodsList = r;
                    this.staticData.selectedIdxs = o || [];
                    this.staticData.activityInfo = c;
                    var h = new Array(r.length).fill(false);
                    o.forEach((t) => {
                        h[t] = true;
                    });
                    var v = i ? [...h] : new Array(r.length).fill(false);
                    this.setData({
                        selectedList: h,
                        addedList: v,
                        selectedCnt: v.filter((t) => t).length
                    });
                    a.J.cancelEvent(this._overWriteGetEventName());
                });
            },
            onUnload() {
                if (this.cancelGroupBuySetting) {
                    this.cancelGroupBuySetting();
                }
                if (this.cancelGoodsPicker) {
                    this.cancelGoodsPicker();
                }
            },
            loadMoreGoods() {
                var { allList: e } = this;
                var { curPage: a } = this.staticData;
                a >= e.length
                    ? this.setData({
                          hasMore: false
                      })
                    : (this.setData(t({}, 'allList[' + a + ']', e[a])), this.staticData.curPage++);
            },
            onGoodsSelected(e) {
                var { idx: i, jdx: s } = (0, a.g)(e);
                var { addedList: o, selectedList: r, selectedCnt: c, canRemove: d } = this;
                var n = 20 * i + s;
                (r[n] && !d) || this.setData(t(t({}, 'addedList[' + n + ']', !o[n]), 'selectedCnt', c + (o[n] ? -1 : 1)));
            },
            onBtnConfirm() {
                var { addedList: t, selectedList: e } = this;
                var i = [];
                var s = [];
                t.forEach((a, o) => {
                    t[o] && !e[o] ? i.push(o) : e[o] && !t[o] && s.push(o);
                });
                0 !== t.filter((t) => t).length
                    ? this._overWriteOnConfirm(i, s)
                    : (0, a.h)({
                          title: '请选择至少1个商品',
                          icon: 'none'
                      });
            },
            _overWriteGetEventName() {},
            _overWriteOnConfirm(t) {}
        }
    ],
    data: {
        GOODS_PICK_TYPE: i.b2,
        title: '',
        goodsPickType: ''
    },
    onLoad() {
        var { goods_pick_type: t } = this.$query;
        var e = parseInt(t, 10);
        e === i.b2.IGNORE_VIP_DISCOUNT
            ? this.setData({
                  title: '设置会员限价商品',
                  goodsPickType: e
              })
            : e === i.b2.GROUP_BUY_GOODS_SETTING &&
              this.setData({
                  title: '拼团商品设置',
                  goodsPickType: e
              });
    },
    pageProperties: i.cM,
    _overWriteGetEventName: () => 136,
    _overWriteOnConfirm(t, e) {
        a.J.trigger(137, {
            allGoodsList: this.staticData.allGoodsList,
            activityInfo: this.staticData.activityInfo,
            addedIdxs: t,
            deleteIdxs: e
        });
        this.$query.need_back
            ? (0, a.dy)()
            : (0, a.dz)({
                  url: this.staticData.path
              });
    }
});
</script>
<style>
.b9e {
    background-color: #fff;
    padding: 32rpx;
}
.bt- {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
}
.bt-,
.bua {
    line-height: 40rpx;
}
.bua {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 12rpx;
}
.a61 {
    background: #fff;
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx 36rpx 36rpx 32rpx;
    position: relative;
}
.a61 .left {
    margin-top: 74rpx;
}
.a61 .right {
    margin-left: 24rpx;
    width: 622rpx;
}
.a61 .dpi {
    background-color: var(--theme-color-green, #07c160);
    border-bottom-right-radius: 4rpx;
    border-top-left-radius: 4rpx;
    color: #fff;
    font-size: 24rpx;
    height: 32rpx;
    left: 92rpx;
    line-height: 32rpx;
    padding: 0 4rpx;
    position: absolute;
    text-align: center;
    top: 32rpx;
}
.dpj {
    color: #9c9c9c !important;
    font-size: 26rpx !important;
    height: 36rpx !important;
    line-height: 36rpx !important;
    margin: 24rpx 0 28rpx;
    padding: 0 !important;
}
.a4- {
    height: 138rpx;
}
.s- {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
}
.zw {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 90rpx;
    margin: 24rpx;
    text-align: center;
}
</style>
