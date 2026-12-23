<template>
    <view>
        <r style="display: contents">
            <el usePlace title="不配送地区"></el>
            <v class="dfk">
                <v class="dfl">
                    <v class="gp"></v>
                    <v>设置成功后，所有团购均不支持下单配送至所选地区；帮卖团将沿用该供货团长设置的不配送地区</v>
                </v>
                <v class="ck-">
                    <v class="dfm" v-for="(metaId, index) in metaList" :key="index">
                        <v @tap.native="handleTapMeta($event, { metaId })" class="dfn" :data-meta-id="metaId">
                            <v class="r8">
                                <m :select="metaMap[metaId].checkStatus === CheckStatus.SELECTED"></m>
                            </v>
                            <v class="dfo">{{ metaMap[metaId].metaName }}</v>
                        </v>

                        <v class="dfp">
                            <v class="dfq" v-for="(regionId, index1) in metaMap[metaId].metaRegions" :key="index1">
                                <v @tap.native="handleTapRegion($event, { metaId, regionId })" class="r8" :data-meta-id="metaId" :data-region-id="regionId">
                                    <m :select="regionMap[regionId].checkStatus === CheckStatus.SELECTED"></m>
                                </v>

                                <v @tap.native="handleTapRegionDetail($event, { metaId, regionId })" class="dfr" :data-meta-id="metaId" :data-region-id="regionId">
                                    {{ regionMap[regionId].regionName }}({{ regionMap[regionId].selectedCityCount || 0 }}/{{ cityMap[regionId].children.length }})
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="v4" v-if="noShippingText"></v>
                <t></t>
                <v class="dfs bcp">
                    <v :class="'dft ' + (isFold ? 'dfw' : '')" v-if="noShippingText">
                        <scroll-view scrollY class="d4">
                            <v class="dfu">{{ noShippingText }}</v>
                        </scroll-view>
                        <v @tap.native="togggleList" class="dfv"></v>
                    </v>
                    <v class="bk6">
                        <v @tap.native="handleTapAll" class="b-c">
                            <v class="r8">
                                <m :select="isSelectAll"></m>
                            </v>
                            全选
                        </v>
                        <v @tap.native="handleSubmit" class="btn">确定</v>
                    </v>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../$/a5');
var i = require('../../$/kq');
var n = require('../../$/hr');
var c = require('../../$/hs');
var s = require('../../c');
var E = {
    UNSELECT: 1,
    SELECTED: 2,
    DISABLED: 3
};
(0, a.p)({
    pageProperties: s.d6,
    data: {
        CheckStatus: E,
        metaMap: {},
        regionMap: {},
        cityMap: {},
        metaList: [],
        isSelectAll: false,
        isFold: true,
        noShippingCityIdList: [],
        noShippingText: ''
    },
    onLoad: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, i.g)({
                data: {
                    settingGroup: 11
                },
                noErrorToast: true
            }).catch(e.e),
            function (a) {
                var i = (0, e.k)(a, 'result.deliverySetting.nonDyRegion') || [];
                that.initStatus(i);
            }
        );
    }),
    togggleList() {
        this.setData({
            isFold: !this.isFold
        });
    },
    updateStat() {
        var { cityMap: t, metaMap: e, metaList: a, regionMap: i } = this;
        var n = true;
        var c = [];
        var s = [];
        a.forEach((a) => {
            e[a].metaRegions.forEach((e) => {
                var a = t[e].children.filter((t) => t.checkStatus === E.SELECTED) || [];
                s = s.concat(a.map((t) => (t.selectedDistinctCount === t.children.length ? t.id : t.children.filter((t) => t.checkStatus === E.SELECTED).map((t) => t.id))));
                var h = a.length === t[e].children.length;
                h && t[e].children.length > 1
                    ? c.push('全' + i[e].regionName)
                    : a.length > 0 &&
                      c.push(
                          i[e].regionName +
                              '（' +
                              a
                                  .map((t) =>
                                      t.selectedDistinctCount === t.children.length
                                          ? '全' + t.region_name
                                          : '' +
                                            t.region_name +
                                            t.children
                                                .filter((t) => t.checkStatus === E.SELECTED)
                                                .map((t) => t.region_name)
                                                .join('、')
                                  )
                                  .join('，') +
                              '）'
                      );
                n = n && h;
            });
        });
        var h = c.length > 0 ? '已选' + s.length + '个：' + c.join('、') : '';
        this.setData({
            isSelectAll: n,
            noShippingCityIdList: s.reduce((t, e) => t.concat(e), []),
            noShippingText: h
        });
    },
    initStatus: (0, e._)(function (a) {
        if (void 0 === a) {
            a = [];
        }
        var i = false;
        var that = this;
        var h = {};
        return (0, e.d)(
            function () {
                if (!that.regionsDatas) {
                    return (0, e.f)(e.dH.getRegionsData().catch(e.e), function (t) {
                        if (t && t.error_msg) {
                            that.$showToast({
                                title: t.error_msg
                            });
                        }
                        that.regionsDatas = e.dH.getRegions();
                        that.regionsDatas ||
                            (that.$showToast({
                                title: '获取地址失败，请稍后重试'
                            }),
                            (0, e.dy)(),
                            (i = true));
                    });
                }
            },
            function (r) {
                if (i) {
                    return r;
                }
                that.regionsDatas.forEach((t) => {
                    t.children.forEach((t) => {
                        a.indexOf(t.id) >= 0
                            ? ((t.selectedDistinctCount = t.children.length),
                              (t.checkStatus = E.SELECTED),
                              t.children.forEach((e) => {
                                  e.checkStatus = t.checkStatus = E.SELECTED;
                              }))
                            : ((t.selectedDistinctCount = 0),
                              t.children.forEach((e) => {
                                  if (a.indexOf(e.id) >= 0) {
                                      e.checkStatus = t.checkStatus = E.SELECTED;
                                      t.selectedDistinctCount += 1;
                                  }
                              }),
                              (t.checkStatus = t.selectedDistinctCount > 0 ? E.SELECTED : E.UNSELECT));
                    });
                    h[t.id] = t;
                });
                var o = {};
                that.regions = (0, e.dB)(c.R);
                that.regions.forEach((e) => {
                    var a = h[e.regionId].children.filter((t) => t.checkStatus === E.SELECTED).length;
                    o[e.regionId] = t(
                        t({}, e),
                        {},
                        {
                            selectedCityCount: a,
                            checkStatus: a > 0 ? E.SELECTED : E.UNSELECT
                        }
                    );
                });
                var S = {};
                that.metaRegions = (0, e.dB)(n.M);
                Object.keys(that.metaRegions).forEach((t) => {
                    var e = that.metaRegions[t].regions.filter((t) => o[t].checkStatus === E.SELECTED).length;
                    S[t] = {
                        metaId: that.metaRegions[t].id,
                        metaName: that.metaRegions[t].name,
                        metaRegions: that.metaRegions[t].regions,
                        checkStatus: e > 0 ? E.SELECTED : E.UNSELECT
                    };
                });
                that.setData(
                    {
                        regionMap: o,
                        metaMap: S,
                        cityMap: h,
                        metaList: Object.keys(that.metaRegions)
                    },
                    that.updateStat
                );
            }
        );
    }),
    handleTapMeta(t) {
        var { metaId: a } = (0, e.g)(t);
        var { cityMap: i, regionMap: n, metaMap: c } = this;
        var s = c[a].checkStatus === E.SELECTED;
        c[a].metaRegions.forEach((t) => {
            i[t].children.forEach((t) => {
                t.checkStatus = s ? E.UNSELECT : E.SELECTED;
                t.selectedDistinctCount = s ? 0 : t.children.length;
                t.children.forEach((t) => {
                    t.checkStatus = s ? E.UNSELECT : E.SELECTED;
                });
            });
            n[t].selectedCityCount = s ? 0 : i[t].children.length;
            n[t].checkStatus = s ? E.UNSELECT : E.SELECTED;
        });
        c[a].checkStatus = s ? E.UNSELECT : E.SELECTED;
        this.setData(
            {
                cityMap: i,
                regionMap: n,
                metaMap: c
            },
            this.updateStat
        );
    },
    handleTapRegionDetail(t) {
        var { metaId: a, regionId: i } = (0, e.g)(t);
        var { cityMap: n, regionMap: c, metaMap: s } = this;
        this.$eventChannel.clear(259);
        this.$eventChannel.on(259, (t) => {
            n[i].children = t;
            var e = t.filter((t) => t.checkStatus === E.SELECTED).length;
            c[i].selectedCityCount = e;
            c[i].checkStatus = e > 0 ? E.SELECTED : E.UNSELECT;
            s[a].checkStatus = s[a].metaRegions.some((t) => c[t].checkStatus === E.SELECTED) ? E.SELECTED : E.UNSELECT;
            this.setData(
                {
                    cityMap: n,
                    regionMap: c,
                    metaMap: s
                },
                this.updateStat
            );
        });
        this.$eventChannel.emitPromise(258, n[i]);
        (0, e.O)({
            url: e.L.settingNoShippingCity
        });
    },
    handleTapRegion(t) {
        var { metaId: a, regionId: i } = (0, e.g)(t);
        var { cityMap: n, regionMap: c, metaMap: s } = this;
        var h = c[i].checkStatus === E.SELECTED;
        n[i].children.forEach((t) => {
            t.checkStatus = h ? E.UNSELECT : E.SELECTED;
            t.selectedDistinctCount = h ? 0 : t.children.length;
            t.children.forEach((t) => {
                t.checkStatus = h ? E.UNSELECT : E.SELECTED;
            });
        });
        c[i].selectedCityCount = h ? 0 : n[i].children.length;
        c[i].checkStatus = h ? E.UNSELECT : E.SELECTED;
        s[a].checkStatus = s[a].metaRegions.some((t) => c[t].checkStatus === E.SELECTED) ? E.SELECTED : E.UNSELECT;
        this.setData(
            {
                metaMap: s,
                regionMap: c,
                cityMap: n
            },
            this.updateStat
        );
    },
    handleTapAll() {
        var { isSelectAll: t } = this;
        var { cityMap: e, regionMap: a, metaMap: i, metaList: n } = this;
        n.forEach((n) => {
            i[n].metaRegions.forEach((i) => {
                e[i].children.forEach((e) => {
                    e.checkStatus = t ? E.UNSELECT : E.SELECTED;
                    e.selectedDistinctCount = t ? 0 : e.children.length;
                    e.children.forEach((e) => {
                        e.checkStatus = t ? E.UNSELECT : E.SELECTED;
                    });
                });
                a[i].selectedCityCount = t ? 0 : e[i].children.length;
                a[i].checkStatus = t ? E.UNSELECT : E.SELECTED;
            });
            i[n].checkStatus = t ? E.UNSELECT : E.SELECTED;
        });
        this.setData(
            {
                cityMap: e,
                regionMap: a,
                metaMap: i
            },
            this.updateStat
        );
    },
    handleSubmit: (0, e._)(function () {
        var that = this;
        var { noShippingCityIdList: i } = that;
        var n = [];
        i.forEach((t) => {
            n.includes(t) || n.push(t);
        });
        return (0, e.f)(
            that
                .$baseRequest(
                    t(
                        t({}, s.d7),
                        {},
                        {
                            data: {
                                city_list: n
                            }
                        }
                    )
                )
                .catch(e.e),
            function (t) {
                if ((0, e.k)(t, 'result.editResult')) {
                    that.$showToast({
                        title: '设置成功'
                    });
                    (0, e.dy)();
                }
            }
        );
    })
});
</script>
<style>
.dfk {
    padding-bottom: 162rpx;
}
.dfk .dfl {
    align-items: center;
    background-color: #fff;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    margin-bottom: 22rpx;
    padding: 18rpx 32rpx 18rpx 24rpx;
}
.dfk .dfl .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b9fa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 36rpx;
    margin-right: 16rpx;
    width: 36rpx;
}
.dfk .ck- {
    background-color: #fff;
}
.dfk .ck- .dfm {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.dfk .ck- .dfm .dfn {
    align-items: center;
    display: flex;
    font-size: 32rpx;
    height: 112rpx;
    justify-content: flex-start;
}
.dfk .ck- .dfm .dfn .r8 {
    padding-left: 24rpx;
    width: 76rpx;
}
.dfk .ck- .dfm .dfn .dfo {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    flex: 1;
    font-weight: 700;
    height: 100%;
}
.dfk .ck- .dfm .dfn .dfo,
.dfk .ck- .dfm .dfp {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.dfk .ck- .dfm .dfp {
    flex-wrap: wrap;
    margin-left: 76rpx;
    padding: 20rpx 0;
}
.dfk .ck- .dfm .dfp .dfq {
    align-items: center;
    display: flex;
    height: 72rpx;
    justify-content: flex-start;
    min-width: 50%;
}
.dfk .ck- .dfm .dfp .dfq .r8 {
    margin-right: 16rpx;
}
.dfk .ck- .dfm .dfp .dfq .dfr {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: flex-start;
    white-space: nowrap;
}
.dfk .ck- .dfm .dfp .dfq .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f6aa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.dfk .ck- .dfm:first-child {
    border-top: 0;
}
.dfk .v4 {
    height: 70rpx;
    width: 100%;
}
.dfk .dfs {
    background: #fff;
    border-top: 2rpx solid #f4f4f4;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 102;
}
.dfk .dfs .dft {
    align-items: flex-start;
    background-color: #fff9e4;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    left: 0;
    padding: 16rpx 24rpx;
    position: absolute;
    top: 0;
    transform: translateY(-100%);
    width: 100%;
}
.dfk .dfs .dft .d4 {
    max-height: 338rpx;
    overflow: hidden;
}
.dfk .dfs .dft .d4 .dfu {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
}
.dfk .dfs .dft .dfv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f6aa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 40rpx;
    margin-left: 20rpx;
    transform: rotate(-90deg);
    width: 20rpx;
}
.dfk .dfs .dft.dfw {
    height: 70rpx;
}
.dfk .dfs .dft.dfw .dfu {
    white-space: nowrap;
}
.dfk .dfs .dft.dfw .dfv {
    transform: rotate(90deg);
}
.dfk .dfs .b-c,
.dfk .dfs .bk6 {
    align-items: center;
    display: flex;
    justify-content: flext-start;
}
.dfk .dfs .b-c {
    color: #151516;
    font-size: 28rpx;
    margin-right: 40rpx;
    white-space: nowrap;
}
.dfk .dfs .b-c .r8 {
    margin-right: 20rpx;
}
.dfk .dfs .btn {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 554rpx;
}
</style>
