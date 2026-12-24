<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="mark-selector-group" v-if="false">
            <v :class="'d8w ' + (customMarkIds.length ? 'd8x' : '')">
                <v class="d8y">
                    {{ title }}
                    <v
                        @tap.native="handleEditBtnClick"
                        class="rl"
                        v-if="MARK_TYPE.OFFICIAL === MARK_TYPE.CUSTOM && selectedMarkInfo.markId && selectedMarkInfo.markType === MARK_TYPE.CUSTOM"
                    >
                        修改
                    </v>
                </v>
                <v class="d8z">
                    <v
                        @tap.native="handleMarkSelectorChange($event, { markInfo: markMap[item] })"
                        :class="'d80 ' + (item === selectedMarkInfo.markId ? 'h7' : '')"
                        :data-mark-info="markMap[item]"
                        v-for="(item, index) in officialMarkIds"
                        :key="index"
                    >
                        <v class="d81">
                            <ch :defaultThemeInfo="themeMap[markMap[item].defaultThemeId]" :imgWidthRpx="160" :markInfo="markMap[item]"></ch>
                            <v class="ld"></v>
                        </v>

                        <v class="d82">{{ markMap[item].desc }}</v>
                    </v>
                </v>
            </v>
        </block>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" title="图片装饰"></el>
            <v class="sticky-area" :style="'top: ' + navBarHeight + 'px'">
                <v class="d8u">
                    <v class="d8v">
                        <j>
                            <a mode="aspectFill" :src="goodsImg" vClass="fj" v-if="goodsImg"></a>
                        </j>
                        <ch
                            :defaultMarkInfo="markMap[selectedMarkInfo.markId]"
                            :defaultThemeInfo="themeMap[selectedMarkInfo.themeId]"
                            :imgWidthRpx="184"
                            :markInfo="selectedMarkInfo"
                            v-if="selectedMarkInfo.markId"
                        ></ch>
                    </v>
                    <v class="arg">{{ inited ? '真实效果' : '' }}</v>
                </v>
            </v>
            <block v-if="officialMarkIds.length || customMarkIds.length">
                <!-- parse <template is="mark-selector-group" :data="{selectedMarkInfo:selectedMarkInfo,markMap:markMap,markIds:officialMarkIds,markType:MARK_TYPE.OFFICIAL,title:'官方推荐',MARK_TYPE:MARK_TYPE,themeMap:themeMap,hasBottomLine:customMarkIds.length}" v-if="officialMarkIds.length"></template> -->
                <block name="mark-selector-group" v-if="officialMarkIds.length">
                    <v :class="'d8w ' + (customMarkIds.length ? 'd8x' : '')">
                        <v class="d8y">
                            {{ title }}
                            <v
                                @tap.native="handleEditBtnClick"
                                class="rl"
                                v-if="MARK_TYPE.OFFICIAL === MARK_TYPE.CUSTOM && selectedMarkInfo.markId && selectedMarkInfo.markType === MARK_TYPE.CUSTOM"
                            >
                                修改
                            </v>
                        </v>
                        <v class="d8z">
                            <v
                                @tap.native="handleMarkSelectorChange($event, { markInfo: markMap[item] })"
                                :class="'d80 ' + (item === selectedMarkInfo.markId ? 'h7' : '')"
                                :data-mark-info="markMap[item]"
                                v-for="(item, index) in officialMarkIds"
                                :key="index"
                            >
                                <v class="d81">
                                    <ch :defaultThemeInfo="themeMap[markMap[item].defaultThemeId]" :imgWidthRpx="160" :markInfo="markMap[item]"></ch>
                                    <v class="ld"></v>
                                </v>

                                <v class="d82">{{ markMap[item].desc }}</v>
                            </v>
                        </v>
                    </v>
                </block>
                <!-- parse <template is="mark-selector-group" :data="{selectedMarkInfo:selectedMarkInfo,markMap:markMap,markIds:customMarkIds,markType:MARK_TYPE.CUSTOM,title:'自定义',MARK_TYPE:MARK_TYPE,themeMap:themeMap}" v-if="customMarkIds.length"></template> -->
                <block name="mark-selector-group" v-if="(false) && (customMarkIds.length)">
                    <v :class="'d8w ' + (customMarkIds.length ? 'd8x' : '')">
                        <v class="d8y">
                            {{ title }}
                            <v
                                @tap.native="handleEditBtnClick"
                                class="rl"
                                v-if="MARK_TYPE.OFFICIAL === MARK_TYPE.CUSTOM && selectedMarkInfo.markId && selectedMarkInfo.markType === MARK_TYPE.CUSTOM"
                            >
                                修改
                            </v>
                        </v>
                        <v class="d8z">
                            <v
                                @tap.native="handleMarkSelectorChange($event, { markInfo: markMap[item] })"
                                :class="'d80 ' + (item === selectedMarkInfo.markId ? 'h7' : '')"
                                :data-mark-info="markMap[item]"
                                v-for="(item, index) in officialMarkIds"
                                :key="index"
                            >
                                <v class="d81">
                                    <ch :defaultThemeInfo="themeMap[markMap[item].defaultThemeId]" :imgWidthRpx="160" :markInfo="markMap[item]"></ch>
                                    <v class="ld"></v>
                                </v>

                                <v class="d82">{{ markMap[item].desc }}</v>
                            </v>
                        </v>
                    </v>
                </block>
                <v class="d83"></v>
                <t :default="0"></t>
            </block>
            <v class="tt" v-else-if="inited">
                <bw hintText="暂无数据" type="default"></bw>
            </v>
            <v class="ha">
                <v @tap.native="handleSave" class="x4">保存</v>
                <t :default="0"></t>
            </v>
            <an id="_wxModal"></an>
            <ml
                @close="closeCustomDialog"
                @confirm="handleCustomConfirm"
                :goodsImg="goodsImg"
                :markMap="markMap"
                :selectedMarkInfo="customDialog.markInfo"
                :themeIds="themeIds"
                :themeMap="themeMap"
                v-if="customDialog.visible"
            ></ml>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var e = require('../../../c');
var t = require('../../$/a5');
var r = require('../../c');
var i = {
    markId: null,
    markType: null,
    themeId: null,
    markText: ''
};
var { navBarHeight: o } = (0, e.H)();
(0, t.p)({
    pageProperties: r.cT,
    data: {
        MARK_TYPE: e.dW,
        navBarHeight: o,
        inited: false,
        goodsImg: '',
        selectedMarkInfo: i,
        themeIds: [],
        officialMarkIds: [],
        customMarkIds: [],
        themeMap: {},
        markMap: {},
        customDialog: {
            visible: false,
            markInfo: null
        }
    },
    staticData: {},
    onLoad: (0, e._)(function () {
        var that = this;
        return (0, e.f)(that.queryMarkOptions(), function () {
            e.J.listen(194, (e) => {
                that.initSelectedMarkInfo(e);
            });
        });
    }),
    onUnload() {
        e.J.cancel(194);
    },
    handleBack: (0, e._)(function () {
        var that = this;
        return (0, e.D)(function () {
            if (JSON.stringify(that.staticData.preData) !== JSON.stringify(that.getSubmitData())) {
                return (0, e.f)(
                    that.$showModal({
                        content: '您还未保存编辑，退出后本次修改不会保存',
                        showCancel: true,
                        cancelText: '确认退出',
                        confirmText: '返回保存'
                    }),
                    function (a) {
                        a.confirm || (0, e.dy)();
                    }
                );
            }
            (0, e.dy)();
        });
    }),
    initSelectedMarkInfo: (0, e._)(function (a) {
        var that = this;
        var { imgMark: r, goodsImg: o, congressOfficialConfig: s, officialConfig: n, collectionActivityNo: m, goodsId: d } = a || {};
        return (0, e.f)(that.getCongressOfficeMark(m, d), function () {
            var { markId: a, markType: m, themeId: d, markText: c } = r || {};
            var { markMap: f, themeMap: k } = that;
            if (a && (!f[a] || f[a].markType !== m || (d && !k[d]))) {
                that.setData({
                    goodsImg: o || e.ar[0],
                    selectedMarkInfo: i,
                    officialConfig: n
                });
                return void (0, e.h)({
                    icon: 'none',
                    title: '装饰不存在'
                });
            }
            that.setData({
                goodsImg: o || e.ar[0],
                congressOfficialConfig: s,
                selectedMarkInfo: a
                    ? {
                          markId: a,
                          markType: m,
                          themeId: d,
                          markText: c || ''
                      }
                    : i
            });
            that.staticData.preData = that.getSubmitData();
        });
    }),
    getCongressOfficeMark: (0, e._)(function (t, i) {
        var that = this;
        if (t && i) {
            var { officialMarkIds: s, markMap: n } = that;
            return (0, e.f)(
                that
                    .$baseRequest(
                        a(
                            a({}, r.cU),
                            {},
                            {
                                data: {
                                    activity_no: t,
                                    goodsId: i
                                }
                            }
                        )
                    )
                    .catch(e.e),
                function (a) {
                    if (a) {
                        var { congressOfficialConfig: e } = a.result || {};
                        var { imageMarks: t } = e || {};
                        (t || []).forEach((a) => {
                            var { markId: e } = a;
                            s.push(e);
                            n[e] = a;
                        });
                        that.setData({
                            officialMarkIds: s,
                            markMap: n
                        });
                    }
                }
            );
        }
    }),
    queryMarkOptions: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, e.bg)()
                .getConfig()
                .catch(() => {}),
            function (t) {
                var { markConfig: r } = t || {};
                var { colorThemeList: i, officialMarkList: o, customMarkList: s } = r || {};
                var { themeMap: n, themeIds: m } = (i || []).reduce((a, e) => ((a.themeMap[e.themeId] = e), a.themeIds.push(e.themeId), a), {
                    themeMap: {},
                    themeIds: []
                });
                var {
                    officialMarkIds: d,
                    customMarkIds: c,
                    markMap: f
                } = (o || [])
                    .concat(s || [])
                    .reduce((a, t) => ((a.markMap[t.markId] = t), t.markType === e.dW.OFFICIAL ? a.officialMarkIds.push(t.markId) : a.customMarkIds.push(t.markId), a), {
                        officialMarkIds: [],
                        customMarkIds: [],
                        markMap: {}
                    });
                that.setData({
                    inited: true,
                    themeIds: m,
                    themeMap: n,
                    officialMarkIds: d,
                    customMarkIds: c,
                    markMap: f
                });
            }
        );
    }),
    handleMarkSelectorChange(a) {
        var { markId: t, markType: o, defaultThemeId: s } = (0, e.g)(a, 'markInfo') || {};
        var { markId: n, markText: m, themeId: d } = this.selectedMarkInfo || {};
        this.$click({
            page_el_sn: o === e.dW.OFFICIAL ? r.cS.OFFICIAL_MARK_ITEM : r.cS.CUSTOM_MARK_ITEM,
            extParams: {
                id: t
            }
        });
        var c = {};
        if (t === n) {
            c['selectedMarkInfo.markId'] = i.markId;
            c['selectedMarkInfo.markType'] = i.markType;
        } else {
            c.selectedMarkInfo = {
                markId: t,
                markType: o,
                themeId: d || s,
                markText: m || ''
            };
            if (o === e.dW.CUSTOM && !c.selectedMarkInfo.markText) {
                return void this.openCustomDialog(c.selectedMarkInfo);
            }
        }
        this.setData(c);
    },
    handleCustomConfirm(t) {
        var { markInfo: r } = (0, e.g)(t);
        this.setData({
            selectedMarkInfo: a({}, r)
        });
    },
    getSubmitData() {
        var { selectedMarkInfo: t, markMap: r, themeMap: i } = this;
        return t.markType === e.dW.CUSTOM
            ? a(a(a({}, t), r[t.markId]), i[t.themeId])
            : a(
                  a(a({}, t), r[t.markId]),
                  {},
                  {
                      themeId: null,
                      markText: ''
                  }
              );
    },
    handleSave() {
        this.$click({
            page_el_sn: r.cS.SAVE_BTN
        });
        e.J.trigger(196, {
            markInfo: this.getSubmitData()
        });
        (0, e.dy)();
    },
    handleEditBtnClick() {
        this.openCustomDialog();
    },
    openCustomDialog(a) {
        this.setData({
            customDialog: {
                visible: true,
                markInfo: a || this.selectedMarkInfo
            }
        });
    },
    closeCustomDialog() {
        this.setData({
            customDialog: {
                visible: false,
                markInfo: null
            }
        });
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
.sticky-area {
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 10;
}
.d8u {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: column;
    height: 380rpx;
    justify-content: center;
    margin-bottom: 24rpx;
    width: 100%;
}
.d8u .d8v {
    border-radius: 8rpx;
    margin-bottom: 24rpx;
    position: relative;
}
.d8u .d8v,
.d8u .d8v .fj {
    height: 248rpx;
    width: 248rpx;
}
.d8u .d8v .fj {
    display: block;
}
.d8u .arg {
    color: #151516;
    font-size: 28rpx;
    height: 28rpx;
    line-height: 1;
}
.d8w {
    background-color: #fff;
    overflow: hidden;
    padding: 32rpx 32rpx 0;
    width: 100%;
}
.d8w.d8x {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.d8w .d8y {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: space-between;
    line-height: 1;
    margin-bottom: 32rpx;
}
.d8w .d8y .rl {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 1;
    padding-left: 36rpx;
    position: relative;
}
.d8w .d8y .rl:after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0b13.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 28rpx;
    left: 0;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 28rpx;
}
.d8w .d8z {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
}
.d8w .d8z .d80 {
    margin-bottom: 32rpx;
}
.d8w .d8z .d80 .d81 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 160rpx;
    margin-bottom: 16rpx;
    position: relative;
    width: 160rpx;
}
.d8w .d8z .d80 .d81 .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1989.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    bottom: 24rpx;
    height: 36rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 36rpx;
}
.d8w .d8z .d80 .d82 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    text-align: center;
}
.d8w .d8z .d80.h7 .d81 {
    background-color: rgba(7, 193, 96, 0.08);
}
.d8w .d8z .d80.h7 .d81 .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/38d8.png.slim.png');
}
.d83 {
    height: 162rpx;
}
.d83,
.ha {
    width: 100%;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx;
    position: fixed;
}
.ha .x4 {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
@import '@/packageCreate/pages/imgMarkSet/imgMarkSet.css';
</style>
