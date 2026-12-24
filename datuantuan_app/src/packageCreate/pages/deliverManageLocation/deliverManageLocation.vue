<template>
    <view>
        <r style="display: contents">
            <el usePlace title="地区选择"></el>
            <v class="d6i">
                <v class="ck-">
                    <v class="dfm" v-for="(metaId, index) in metaList" :key="index">
                        <v @tap.native="handleTapMeta($event, { metaId })" class="dfn" :data-meta-id="metaId">
                            <v class="r8">
                                <m
                                    :disabled="metaMap[metaId].checkStatus === CheckStatus.DISABLED"
                                    :height="32"
                                    :select="metaMap[metaId].checkStatus !== CheckStatus.UNSELECT"
                                    :width="32"
                                ></m>
                            </v>
                            {{ metaMap[metaId].metaName }}
                        </v>

                        <v class="dfp">
                            <v class="dfq" v-for="(regionId, index1) in metaMap[metaId].metaRegions" :key="index1">
                                <v @tap.native.stop.prevent="handleTapRegion($event, { metaId, regionId })" class="r8" :data-meta-id="metaId" :data-region-id="regionId">
                                    <m
                                        useNewTheme
                                        :disabled="regionMap[regionId].checkStatus === CheckStatus.DISABLED"
                                        :height="32"
                                        :select="regionMap[regionId].checkStatus !== CheckStatus.UNSELECT"
                                        :width="32"
                                    ></m>
                                </v>

                                <v @tap.native.stop.prevent="handleTapRegionName($event, { metaId, regionId })" class="dfr" :data-meta-id="metaId" :data-region-id="regionId">
                                    <v>{{ regionMap[regionId].regionName }}</v>
                                    <block v-if="$gray.useMultiFreight && !noMultiFreight">
                                        <v :class="'d6j __' + tools.getRegionNameCss(regionMap[regionId].regionName)">
                                            ({{ tools.getRegionSelectCityNum(regionMap[regionId], CheckStatus) }}/{{ regionMap[regionId].cityNum }})
                                        </v>
                                        <v class="d6k"></v>
                                    </block>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <t></t>
                <v class="dfs bcp">
                    <v class="bk6">
                        <v @tap.native="handleTapAll" class="b-c">
                            <v class="r8">
                                <m :disabled="disabledAll" :height="32" :select="selectedAll" :width="32"></m>
                            </v>
                            全选
                        </v>
                        <v @tap.native="handleSubmit" class="btn">确认</v>
                    </v>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../$/a5');
var a = require('../../$/hr');
var s = require('../../$/hs');
var n = require('../../$/hp');
var r = require('../../$/hq');
var c = require('../../c');
var o = {
    UNSELECT: 1,
    SELECTED: 2,
    DISABLED: 3
};
var d = function (e) {
    if (void 0 === e) {
        e = [];
    }
    return e.every((e) => e.checkStatus === o.DISABLED) ? o.DISABLED : e.some((e) => e.checkStatus === o.SELECTED) ? o.SELECTED : o.UNSELECT;
};
var l = (e) => {
    var { nextSelect: t, region: i } = e;
    i.checkStatus = t ? o.SELECTED : o.UNSELECT;
    i.cityList = i.cityList.map((e) => (e.checkStatus === o.DISABLED || (e.checkStatus = t ? o.SELECTED : o.UNSELECT), e));
    return i;
};
(0, i.p)({
    selectedRegions: [],
    disabledRegions: [],
    pageProperties: c.cm,
    data: {
        CheckStatus: o,
        mode: 0,
        modeIndex: -1,
        $gray: {
            gangaotai: false,
            useMultiFreight: false
        },
        regionMap: {},
        metaMap: {},
        metaList: [],
        selectedAll: false,
        disabledAll: false,
        noMultiFreight: false
    },
    onLoad(e) {
        t.J.listen(77, (e) => {
            var { mode: i, modeIndex: a, selectedRegions: s, disabledRegions: n, noMultiFreight: r, disableModify: c } = e;
            this.selectedRegions = s;
            this.disabledRegions = n;
            this.disableModify = c;
            this.setData({
                mode: i,
                modeIndex: a,
                noMultiFreight: r
            });
            t.J.cancel(77);
        });
        this.initStatus();
    },
    onUnload() {
        t.J.cancel(77);
    },
    initStatus: (0, t._)(function () {
        var that = this;
        var { gangaotai: c } = that.$gray;
        var l = {};
        return (0, t.f)(t.dH.getRegionsData().catch(t.e), function () {
            that.regionsDatas = t.dH.getRegions();
            if (!that.regionsDatas) {
                that.$showToast({
                    title: '获取地址失败，请稍后重试'
                });
                return void (0, t.dy)();
            }
            c || (that.regionsDatas = that.regionsDatas.filter((e) => r.B.indexOf(e.id) < 0));
            that.regionsDatas.forEach((e) => {
                e.cityNum = e.children.length;
                l[e.id] = e;
            });
            that.setRelateCities(l);
            var h = {};
            that.metaRegions = (0, t.dB)(a.M);
            c
                ? (that.regions = (0, t.dB)(s.R))
                : ((that.regions = (0, t.dB)(s.R).filter((e) => r.B.indexOf(e.regionId) < 0)),
                  n.B.forEach((e) => {
                      delete that.metaRegions[e];
                  }));
            that.regions.forEach((t) => {
                var a = e(
                    e({}, t),
                    {},
                    {
                        cityList: l[t.regionId].children.map((e) => {
                            var t = o.UNSELECT;
                            that.disabledCities.indexOf(e.id) >= 0 ? (t = o.DISABLED) : that.selectedCities.indexOf(e.id) >= 0 && (t = o.SELECTED);
                            return {
                                id: e.id,
                                regionName: e.region_name,
                                checkStatus: t
                            };
                        }),
                        cityNum: l[t.regionId].cityNum
                    }
                );
                a.checkStatus = d(a.cityList);
                h[t.regionId] = a;
            });
            var g = {};
            Object.keys(that.metaRegions).forEach((e) => {
                var t = o.UNSELECT;
                var a = that.metaRegions[e].regions.filter((e) => h[e].checkStatus === o.SELECTED).length;
                that.metaRegions[e].regions.filter((e) => h[e].checkStatus === o.DISABLED).length >= that.metaRegions[e].regions.length
                    ? (t = o.DISABLED)
                    : a > 0 && (t = o.SELECTED);
                g[e] = {
                    metaId: that.metaRegions[e].id,
                    metaName: that.metaRegions[e].name,
                    metaRegions: that.metaRegions[e].regions,
                    checkStatus: t
                };
            });
            that.setData(
                {
                    regionMap: h,
                    metaMap: g,
                    metaList: Object.keys(that.metaRegions)
                },
                () => {
                    that.updateSelectAllStatus();
                }
            );
        });
    }),
    setRelateCities(e) {
        this.disabledCities = this.disabledRegions.reduce((t, i) => {
            var a;
            a = i.allSelect ? e[i.provinceId].children.map((e) => e.id) : i.cityIds;
            return t.concat(a);
        }, []);
        this.selectedCities = this.selectedRegions.reduce((t, i) => {
            var a;
            a = i.allSelect ? e[i.provinceId].children.map((e) => e.id) : i.cityIds;
            return t.concat(a);
        }, []);
    },
    handleTapMeta(e) {
        if (this.disableModify) {
            this.$showToast({
                title: '不可修改'
            });
        } else {
            var { metaId: i } = (0, t.g)(e);
            var { regionMap: a, metaMap: s } = this;
            if (s[i].checkStatus !== o.DISABLED) {
                var n = s[i].checkStatus === o.SELECTED;
                s[i].checkStatus = n ? o.UNSELECT : o.SELECTED;
                s[i].metaRegions.forEach((e) => {
                    if (a[e].checkStatus !== o.DISABLED) {
                        a[e] = l({
                            nextSelect: !n,
                            region: a[e]
                        });
                    }
                });
                this.setData(
                    {
                        regionMap: a,
                        metaMap: s
                    },
                    () => {
                        this.updateSelectAllStatus();
                    }
                );
            }
        }
    },
    handleTapRegion(e) {
        if (this.disableModify) {
            this.$showToast({
                title: '不可修改'
            });
        } else {
            var { regionId: i, metaId: a } = (0, t.g)(e);
            var { regionMap: s, metaMap: n } = this;
            if (s[i].checkStatus !== o.DISABLED) {
                var r = s[i].checkStatus === o.SELECTED;
                s[i] = l({
                    nextSelect: !r,
                    region: s[i]
                });
                var c = n[a].metaRegions.filter((e) => s[e].checkStatus === o.SELECTED).length > 0;
                n[a].checkStatus = c ? o.SELECTED : o.UNSELECT;
                this.setData(
                    {
                        regionMap: s,
                        metaMap: n
                    },
                    () => {
                        this.updateSelectAllStatus();
                    }
                );
            }
        }
    },
    handleTapRegionName(e) {
        if (this.disableModify) {
            this.$showToast({
                title: '不可修改'
            });
        } else {
            var { noMultiFreight: i, $gray: a } = this;
            var { useMultiFreight: s } = a;
            if (s && !i) {
                var { regionId: n, metaId: r } = (0, t.g)(e);
                var { regionMap: c } = this;
                this.$eventChannel.emitPromise(79, {
                    region: c[n]
                });
                this.$eventChannel.cancel(80);
                this.$eventChannel.once(80, (e) => {
                    this.handleReceiveRegionCity(e, r);
                });
                (0, t.O)({
                    url: t.L.deliverManageCity
                });
            } else {
                this.handleTapRegion(e);
            }
        }
    },
    handleReceiveRegionCity(e, t) {
        var { region: i } = e;
        var { regionMap: a, metaMap: s } = this;
        i.checkStatus = d(i.cityList);
        a[i.regionId] = i;
        var n = s[t].metaRegions.filter((e) => a[e].checkStatus === o.SELECTED).length > 0;
        s[t].checkStatus = n ? o.SELECTED : o.UNSELECT;
        this.setData(
            {
                regionMap: a,
                metaMap: s
            },
            () => {
                this.updateSelectAllStatus();
            }
        );
    },
    handleTapAll() {
        if (this.disableModify) {
            this.$showToast({
                title: '不可修改'
            });
        } else {
            var { regionMap: e, metaMap: t } = this;
            var i = Object.keys(e).filter((t) => e[t].checkStatus === o.UNSELECT).length <= 0;
            Object.keys(e).forEach((t) => {
                if (e[t].checkStatus !== o.DISABLED) {
                    e[t] = l({
                        nextSelect: !i,
                        region: e[t]
                    });
                }
            });
            Object.keys(t).forEach((e) => {
                if (t[e].checkStatus !== o.DISABLED) {
                    t[e].checkStatus = i ? o.UNSELECT : o.SELECTED;
                }
            });
            this.setData({
                regionMap: e,
                metaMap: t,
                selectedAll: !i
            });
        }
    },
    updateSelectAllStatus() {
        var { regionMap: e } = this;
        var t = Object.keys(e).map((t) => e[t]);
        this.setData({
            disabledAll: t.filter((e) => e.checkStatus !== o.DISABLED).length <= 0,
            selectedAll: t.filter((e) => e.checkStatus === o.UNSELECT).length <= 0
        });
    },
    handleSubmit() {
        if (this.disableModify) {
            this.$showToast({
                title: '不可修改'
            });
        } else {
            var e = [];
            var { regionMap: i } = this;
            Object.keys(i).forEach((t) => {
                if (i[t].checkStatus === o.SELECTED) {
                    var a = i[t];
                    var s = a.cityList.filter((e) => e.checkStatus === o.SELECTED).map((e) => e.id);
                    var n = s.length === a.cityList.length;
                    var r = {
                        provinceId: a.regionId,
                        allSelect: n,
                        cityIds: n ? [] : s
                    };
                    e.push(r);
                }
            });
            t.J.trigger(78, {
                mode: this.mode,
                modeIndex: this.modeIndex,
                selectedRegions: e
            });
            (0, t.dy)();
        }
    }
});
</script>
<style>
.d6i {
    padding-bottom: 162rpx;
}
.d6i .ck- {
    background-color: #fff;
}
.d6i .ck- .dfm {
    border-top: 2rpx solid #f4f4f4;
    padding: 40rpx 0 16rpx 32rpx;
}
.d6i .ck- .dfm .dfn {
    margin-bottom: 40rpx;
}
.d6i .ck- .dfm .dfn,
.d6i .ck- .dfm .dfp {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.d6i .ck- .dfm .dfp {
    flex-wrap: wrap;
    margin-left: 48rpx;
}
.d6i .ck- .dfm .dfp .dfq {
    align-items: center;
    display: flex;
    justify-content: flex-start;
    margin-bottom: 44rpx;
    min-width: 334rpx;
}
.d6i .ck- .dfm:first-child {
    border-top: 0;
}
.d6i .ck- .r8 {
    margin-right: 16rpx;
}
.d6i .ck- .dfr {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    white-space: nowrap;
}
.d6i .ck- .dfr .d6j {
    font-size: 24rpx;
    width: 96rpx;
}
.d6i .ck- .dfr .d6j.__small {
    width: 90rpx;
}
.d6i .ck- .dfr .d6j.__more-small {
    width: 80rpx;
}
.d6i .ck- .dfr .d6k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f6aa.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 48rpx;
    width: 24rpx;
}
.d6i .dfs {
    background: #fff;
    border-top: 2rpx solid #f4f4f4;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 102;
}
.d6i .dfs .b-c,
.d6i .dfs .bk6 {
    align-items: center;
    display: flex;
    justify-content: flext-start;
}
.d6i .dfs .b-c {
    color: #151516;
    flex-shrink: 0;
    font-size: 28rpx;
    margin-right: 40rpx;
}
.d6i .dfs .b-c .r8 {
    margin-right: 20rpx;
}
.d6i .dfs .btn {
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
