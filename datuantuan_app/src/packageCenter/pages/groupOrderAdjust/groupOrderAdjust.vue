<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" :title="enableCheckbox ? '批量取消置顶' : '管理置顶团购'"></el>
            <block v-if="!enableCheckbox && topActivityList.length">
                <v class="c5j">
                    <v class="c5k">
                        已置顶团（{{ topActivityList.length }}）
                        <v class="c49" v-if="enableDrag">长按拖拽可移动顺序</v>
                    </v>
                    <v @tap.native="parseEventDynamicCode($event, enableDrag ? 'handleClickConfirm' : 'setDataBooleanChange')" class="c5l" data-path="enableDrag">
                        {{ enableDrag ? '完成' : '调整顺序' }}
                    </v>
                </v>
                <v @tap.native="handleSwitchTab" class="h6" v-if="enableDrag">
                    <v :class="'a1f ' + (tab === '0' ? 'lz' : '')" data-tab="0">综合</v>
                    <v :class="'a1f ' + (tab === '1' ? 'lz' : '')" data-tab="1">销量</v>
                    <v :class="'a1f ' + (tab === '2' ? 'lz' : '')" data-tab="2">上新</v>
                </v>
                <movable-area @touchend="handleTouchEnd" class="c5m" :style="'height: ' + topActivityList.length * itemHeight + 'px;'">
                    <movable-view
                        @change="handleChange"
                        :class="'c5n ' + (targetId === item.activityNo && dragging ? 'p0' : '')"
                        :damping="40"
                        direction="vertical"
                        :disabled="!dragging || !enableDrag"
                        :style="'height: ' + itemHeight + 'px;'"
                        :y="item.y"
                        v-for="(item, index) in topActivityList"
                        :key="index"
                    >
                        <v @tap.native="handleSelectItem($event, { index })" class="c5o" :data-index="index">
                            <v class="c5p">
                                <v class="c5q">{{ item.title }}</v>
                                <v class="c5r" v-if="item.status === ActivityStatus.STOPPED">已结束</v>
                            </v>
                            <v
                                @touchstart.native="handleDragStart($event, { id: item.activityNo, index })"
                                class="c5s"
                                :data-id="item.activityNo"
                                :data-index="index"
                                v-if="enableDrag"
                            >
                                <v class="c5u">
                                    <v class="cpe"></v>
                                </v>
                            </v>
                            <v class="c5s" v-else-if="!enableCheckbox">
                                <v class="c5u">
                                    <v @tap.native="handleUnTop($event, { index })" class="c5t" :data-index="index">取消置顶</v>
                                </v>
                            </v>
                        </v>
                    </movable-view>
                </movable-area>
            </block>
            <v class="c5m" v-else-if="topActivityList.length">
                <v @change="handleChange" class="c5n" v-if="!showEndActivity || item.status === ActivityStatus.STOPPED" v-for="(item, index) in topActivityList" :key="index">
                    <v @tap.native="handleSelectItem($event, { index })" class="c5o" :data-index="index">
                        <v class="c5p">
                            <v class="ali">
                                <m :select="item.selected"></m>
                            </v>
                            <v class="c5q">{{ item.title }}</v>
                            <v class="c5r" v-if="item.status === ActivityStatus.STOPPED">已结束</v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="tt" v-if="inited && (!topActivityList.length || (enableCheckbox && showEndActivity && tools.getStoppedNum(topActivityList, ActivityStatus) === 0))">
                <bw hintText="暂无置顶团购" type="default"></bw>
            </v>
            <t :deltaHeight="160" v-if="topActivityList.length"></t>
            <v class="cy5" v-if="topActivityList.length">
                <v class="cy6" v-if="enableCheckbox">
                    <v class="aru">
                        <v @tap.native="handleSelectAll" class="b0c">
                            <m :disabled="!topActivityList.length || (showEndActivity && tools.getStoppedNum(topActivityList, ActivityStatus) === 0)" :select="selectAll"></m>
                        </v>
                        <v @tap.native="handleOperatePanelClose" class="cy7">
                            {{ showEndActivity ? '全部已结束团' : '全部置顶团' }}
                            <v class="x0"></v>
                        </v>
                    </v>
                    <v @tap.native="handleBatchUnTopGroup" :class="'lm ' + (selectActivityLength ? '' : 'b')">
                        取消置顶{{ selectActivityLength ? '(已选' + selectActivityLength + ')' : '' }}
                    </v>
                </v>
                <v class="c5v" v-else-if="!enableDrag">
                    <v @tap.native="handleToSetting" class="cy0">
                        <a src="wx/8e45" vClass="c5w"></a>
                        <v>高级设置</v>
                    </v>
                    <v @tap.native="handleEnableCheckbox" class="lm">批量取消置顶</v>
                </v>
                <t></t>
            </v>
            <i customWXContentSlot overDialog wxModal id="untopConfirmModal">
                <v class="c52">
                    <v class="b0j">确定将团购“{{ untopConfirmTitle }}</v>
                    ”取消置顶吗？
                </v>
            </i>
            <d2
                showSelectIcon
                @cancel="handleOperatePanelClose"
                @chooseChange="onChooseChange"
                :options="operatePanelOptions"
                :show="showOperatePanel"
                title="全选范围"
                :value="operatePanelValue"
            ></d2>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../$/a5');
var s = require('../../c');
(0, a.p)({
    mixins: [i.gl],
    data: {
        inited: false,
        topActivityList: [],
        unTopActivityList: [],
        untopNumber: 0,
        untopConfirmTitle: '',
        ActivityStatus: i.M,
        hasConfirmedTopGroupLimit: false,
        itemHeight: Math.round((0, i.I)(96)),
        dragging: false,
        enableDrag: false,
        enableCheckbox: false,
        selectAll: false,
        selectActivityLength: 0,
        tab: '0',
        targetId: '',
        targetIndex: 0,
        lastIndex: 0,
        remainTime: 0,
        maxTopCount: 20,
        operatePanelOptions: [
            {
                key: 'all',
                title: '全部置顶团',
                justifyContent: 'space-between',
                paddingLeft: 32
            },
            {
                key: 'end',
                title: '全部已结束团',
                justifyContent: 'space-between',
                paddingLeft: 32
            }
        ],
        showEndActivity: false,
        showOperatePanel: false,
        operatePanelValue: 'all',
        needBackUpdate: false
    },
    prevList: [],
    onSignIn() {
        this.loadTopGroupList();
    },
    onUnload() {
        if (this.needBackUpdate) {
            this.$eventChannel.emit(321);
        }
    },
    handleToSetting() {
        (0, i.O)({
            url: i.L.orderAdjustSetting
        });
    },
    handleBatchUnTopGroup: (0, i._)(function () {
        var that = this;
        var { topActivityList: e, selectActivityLength: a } = that;
        if (a) {
            var s = e.filter((t) => t.selected).map((t) => t.activityNo);
            return (0, i.f)(
                that.$showModal({
                    content: '确定将你选择的' + s.length + '个团购取消置顶吗？',
                    cancelText: '暂不取消',
                    confirmText: '确定取消'
                }),
                function (i) {
                    if (i && i.confirm) {
                        that.$baseRequest({
                            url: '/api/ktt_group/activity_operate/batch_untop',
                            $c: true,
                            data: {
                                activity_no_list: s
                            }
                        }).then(() => {
                            that.setData({
                                needBackUpdate: true,
                                topActivityList: that.getSortList(e.filter((t) => !t.selected)),
                                selectAll: false,
                                selectActivityLength: 0
                            });
                            that.$showToast({
                                title: '取消成功'
                            });
                        });
                    }
                }
            );
        }
    }),
    handleEnableCheckbox() {
        this.setData({
            enableCheckbox: true,
            topActivityList: this.getSortList(
                this.topActivityList.map((t) =>
                    e(
                        e({}, t),
                        {},
                        {
                            selected: false
                        }
                    )
                )
            ),
            selectActivityLength: 0,
            selectAll: false
        });
    },
    handleSelectItem(e) {
        var { index: a } = (0, i.g)(e);
        var { selectActivityLength: s, topActivityList: n, showEndActivity: o } = this;
        var { selected: l } = n[a];
        var c = s + (l ? -1 : 1);
        var r = o ? n.filter((t) => t.status === i.M.STOPPED) : n;
        this.setData(t(t(t({}, 'topActivityList[' + a + '].selected', !l), 'selectActivityLength', c), 'selectAll', c === r.length));
    },
    handleSelectAll() {
        var { selectAll: t } = this;
        this.doSelectAll(!t);
    },
    doSelectAll(t) {
        if (void 0 === t) {
            t = false;
        }
        var { topActivityList: a, showEndActivity: s } = this;
        var n = a.map((a) =>
            e(
                e({}, a),
                {},
                {
                    selected: t && (!s || a.status === i.M.STOPPED)
                }
            )
        );
        this.setData({
            selectAll: t && n.filter((t) => t.selected).length > 0,
            topActivityList: n,
            selectActivityLength: n.filter((t) => t.selected).length
        });
    },
    loadTopGroupList: (0, i._)(function () {
        var that = this;
        return (0, i.f)(
            that.$baseRequest(
                e(
                    e({}, s.b2),
                    {},
                    {
                        data: {
                            sortType: that.tab
                        }
                    }
                )
            ),
            function (e) {
                var { topActivityList: i = [], hasConfirmedTopGroupLimit: a = false } = e.result || {};
                that.setData({
                    inited: true,
                    topActivityList: that.getSortList(i),
                    hasConfirmedTopGroupLimit: a
                });
            }
        );
    }),
    getSortList(t) {
        return t.map((t, i) =>
            e(
                e({}, t),
                {},
                {
                    index: i,
                    y: i * this.itemHeight
                }
            )
        );
    },
    handleTouchEnd() {
        if (this.dragging) {
            this.setData({
                dragging: false,
                topActivityList: this.getSortList(this.topActivityList)
            });
        }
    },
    handleChange(t) {
        var { y: a, source: s } = (0, i.g)(t);
        var { dragging: n, targetIndex: o, lastIndex: l, itemHeight: c } = this;
        if ('touch' === s && n) {
            var r = Math.floor((a + c / 2) / c);
            if (r !== l) {
                var d = (0, i.dB)(this.prevList);
                if (r !== o) {
                    var h = d.splice(o, 1)[0];
                    d.splice(r, 0, h);
                }
                this.setData(
                    e(
                        {
                            lastIndex: r
                        },
                        this.getSortList(d).reduce(
                            (t, e, i) =>
                                i !== r
                                    ? ((t['topActivityList[' + i + ']'] = e), t)
                                    : (Object.keys(e).forEach((a) => {
                                          ['y'].includes(a) || (t['topActivityList[' + i + '].' + a] = e[a]);
                                      }),
                                      t),
                            {}
                        )
                    )
                );
            }
        }
    },
    handleDragStart(t) {
        var { index: e, id: a } = (0, i.g)(t);
        this.prevList = (0, i.dB)(this.topActivityList);
        this.dragging ||
            this.setData({
                targetId: a,
                targetIndex: e,
                lastIndex: e,
                dragging: true
            });
    },
    handleClickConfirm() {
        this.rerankTopGroup();
    },
    clearRemainTime() {
        if (this.remainTime > 0) {
            setTimeout(() => {
                this.setData({
                    remainTime: this.remainTime - 1
                });
                this.clearRemainTime();
            }, 1000);
        }
    },
    rerankTopGroup: (0, i._)(function () {
        var that = this;
        that.$showLoading({
            title: '加载中...'
        });
        return (0, i.f)(
            that
                .$baseRequest(
                    e(
                        e({}, s.b3),
                        {},
                        {
                            data: {
                                sorted_activity_no_list: that.topActivityList.map((t) => t.activityNo) || []
                            }
                        }
                    )
                )
                .catch(i.e),
            function (e) {
                return (0, i.d)(
                    function () {
                        if (e && e.success) {
                            return (0, i.f)((0, i.cP)(1000), function () {
                                that.$hideLoading();
                                that.setData({
                                    needBackUpdate: true,
                                    enableDrag: false
                                });
                                that._handleSwitchTab('0');
                            });
                        }
                    },
                    function () {
                        that.$hideLoading();
                    }
                );
            }
        );
    }),
    handleBack() {
        var { enableCheckbox: t } = this;
        t
            ? this.setData({
                  enableCheckbox: false
              })
            : (0, i.dy)();
    },
    handleUnTop: (0, i._)(function (t) {
        var that = this;
        var { index: a } = (0, i.g)(t);
        var { topActivityList: s } = that;
        var { activityNo: n, title: o } = s[a];
        that.setData({
            untopConfirmTitle: o
        });
        return (0, i.f)(
            that.$showModal({
                id: 'untopConfirmModal',
                cancelText: '暂不取消',
                confirmText: '确定取消'
            }),
            function (t) {
                if (t && t.confirm) {
                    that.$baseRequest({
                        url: '/api/ktt_group/activity_operate/top',
                        $s: true,
                        $c: true,
                        data: {
                            activityNo: n,
                            isTop: 0
                        }
                    }).then((t) => {
                        var { success: i } = t;
                        if (i) {
                            that.setData({
                                needBackUpdate: true,
                                topActivityList: that.getSortList(that.topActivityList.filter((t) => t.activityNo !== n))
                            });
                        }
                    });
                }
            }
        );
    }),
    handleOperatePanelClose() {
        this.setData({
            showOperatePanel: !this.showOperatePanel
        });
    },
    onChooseChange(t) {
        var { key: a } = (0, i.g)(t);
        var { topActivityList: s, operatePanelValue: n, selectAll: o, selectActivityLength: l } = this;
        this.handleOperatePanelClose();
        if (n !== a) {
            o || 0 === l
                ? (this.setData({
                      showEndActivity: 'end' === a,
                      operatePanelValue: a
                  }),
                  this.doSelectAll(o))
                : this.setData({
                      showEndActivity: 'end' === a,
                      operatePanelValue: a,
                      selectAll: false,
                      topActivityList: s.map((t) =>
                          e(
                              e({}, t),
                              {},
                              {
                                  selected: false
                              }
                          )
                      ),
                      selectActivityLength: 0
                  });
        }
    },
    handleSwitchTab(t) {
        var { tab: e } = (0, i.g)(t);
        this._handleSwitchTab(e);
    },
    _handleSwitchTab(t) {
        if (this.tab !== t) {
            this.setData({
                tab: t
            });
            this.loadTopGroupList();
        }
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
button::after {
    border: none;
}
.h6 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 80rpx;
    text-align: center;
}
.h6 .a1f {
    flex: 1;
}
.h6 .a1f.lz {
    color: var(--theme-color-green, #07c160);
}
.c5j {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    line-height: 1;
    padding: 32rpx 32rpx 34rpx;
    position: relative;
}
.c5j .c5k {
    color: #151516;
    font-size: 30rpx;
}
.c5j .c49 {
    color: #9c9c9c;
    font-size: 24rpx;
    height: 24rpx;
    margin-top: 16rpx;
}
.c5j .c5l {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 6rpx;
    color: #07c160;
    font-size: 26rpx;
    line-height: 26rpx;
    padding: 12rpx;
    position: absolute;
    right: 32rpx;
    top: 50%;
    transform: translateY(-50%);
}
.c5m,
.c5n {
    box-sizing: border-box;
    width: 100%;
}
.c5n {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    overflow: hidden;
    z-index: 1;
}
.c5n:last-child {
    border-bottom: none;
}
.c5n.p0 {
    box-shadow: 0 4rpx 12rpx 0#f4f4f4;
    z-index: 2;
}
.c5n .c5o {
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.c5n .c5o,
.c5n .c5p {
    align-items: center;
    display: flex;
}
.c5n .c5p {
    color: #151516;
    flex: 1;
    font-size: 28rpx;
    height: 30rpx;
    min-width: 0;
}
.c5n .c5p .ali {
    flex-shrink: 0;
    margin-right: 24rpx;
}
.c5n .c5p .c5q {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c5n .c5p .c5r {
    background: rgba(21, 21, 22, 0.08);
    border-radius: 4rpx;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 8rpx;
    padding: 0 8rpx;
}
.c5n .c5p .c5r,
.c5n .c5s {
    color: #9c9c9c;
    flex-shrink: 0;
}
.c5n .c5s {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    height: 100%;
    justify-content: flex-end;
    width: 182rpx;
}
.c5n .c5s .cpe {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c826.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    position: relative;
    width: 28rpx;
}
.c5n .c5s .cpe::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 40rpx 80rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.c5n .c5s .c5t {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
    padding: 6rpx 8rpx;
}
.c5n .c5s .c5u {
    display: flex;
    justify-content: flex-end;
}
.cy5 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.cy5 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.cy5 .cy6 {
    justify-content: space-between;
}
.cy5 .cy6,
.cy5 .cy6 .aru {
    align-items: center;
    display: flex;
}
.cy5 .cy6 .aru .b0c {
    position: relative;
}
.cy5 .cy6 .aru .b0c::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 16rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.cy5 .cy6 .aru .cy7 {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.cy5 .cy6 .aru .x0 {
    border-right: 2rpx solid var(--theme-color-green, #07c160);
    border-top: 2rpx solid var(--theme-color-green, #07c160);
    display: inline-block;
    height: 14rpx;
    margin-bottom: 8rpx;
    margin-left: 8rpx;
    transform: rotate(135deg);
    width: 14rpx;
}
.cy5 .cy6 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 420rpx;
}
.cy5 .cy6 .lm.b {
    opacity: 0.3;
}
.cy5 .c5v {
    align-items: center;
    display: flex;
}
.cy5 .c5v .cy0 {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 1;
    margin-right: 24rpx;
    text-align: center;
    width: 140rpx;
}
.cy5 .c5v .c5w {
    display: block;
    height: 48rpx;
    margin: 0 auto 12rpx;
    width: 48rpx;
}
.cy5 .c5v .lm {
    flex: 1;
}
.c52 .b0j {
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
</style>
