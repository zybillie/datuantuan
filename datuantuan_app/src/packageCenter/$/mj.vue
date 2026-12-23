<template>
    <view>
        <v @tap.native="handleClick">
            <slot></slot>
        </v>
        <v :class="'x5 ' + (show ? 'h4' : '')">
            <v :class="'x6 ' + (show ? 'yf' : 'yg')">
                <v class="yc">
                    <v @tap.native.stop.prevent="o7" class="yd">取消</v>
                    <v @tap.native.stop.prevent="onChange" class="ye">确认</v>
                </v>
                <picker-view @change="o8" class="x7" indicatorStyle="height: 38px;" :value="editValue">
                    <picker-view-column>
                        <v style="line-height: 38px; text-align: center" v-for="(item, index) in provinces" :key="index">{{ item.regionName }}</v>
                    </picker-view-column>
                    <picker-view-column>
                        <v style="line-height: 38px; text-align: center" v-for="(item, index) in cities" :key="index">{{ item.regionName }}</v>
                    </picker-view-column>
                    <picker-view-column>
                        <v style="line-height: 38px; text-align: center" v-for="(item, index) in districts" :key="index">{{ item.regionName }}</v>
                    </picker-view-column>
                </picker-view>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.addressPicker = void 0;
var e = require('../../@babel/runtime/w');
var i = require('../../c');
var r = (e) => {
    var { id: i, region_name: r } = e;
    return {
        regionId: i,
        regionName: r
    };
};
function t(e) {
    return 'number' == typeof e;
}
exports.addressPicker = (0, i.p)({
    b: ['wx://form-field'],
    p: {
        show: [2, false],
        disabled: [2, false]
    },
    d: {
        provinces: [],
        cities: [],
        districts: [],
        show: false,
        regionsData: {},
        editValue: [0, 0, 0]
    },
    lifetimes: {
        attached: (0, i._)(function () {
            var that = this;
            return (0, i.f)(i.dH.getRegionsData().catch(i.e), function (t) {
                if ((t = t || {}).error_msg) {
                    that.$showToast({
                        title: t.error_msg,
                        icon: 'none'
                    });
                }
                var n = i.dH.getRegions();
                var { map: s, connections: a } = ((e) => {
                    var i = {};
                    var t = {};
                    if (Array.isArray(e)) {
                        e.map((e) =>
                            (function e(n, s) {
                                if (n) {
                                    var { id: a, children: d } = n;
                                    i[a] || (i[a] = r(n));
                                    if ('number' == typeof s) {
                                        t[s] || (t[s] = {});
                                        t[s][a] = 1;
                                    }
                                    if (Array.isArray(d)) {
                                        d.map((i) => e(i, a));
                                    }
                                }
                            })(e)
                        );
                    }
                    return {
                        map: i,
                        connections: t
                    };
                })(n);
                that.addressMap = s;
                that.addressConnections = a;
                that.regionsData = n;
                that.o3();
            });
        }),
        detached: function () {}
    },
    addressMap: {},
    addressConnections: {},
    regionsData: [],
    m: {
        o3() {
            var { regionsData: e } = this;
            var i = (null == e ? void 0 : e.map(r)) || [];
            var t = this.o5();
            var n = this.o6();
            this.s({
                provinces: i,
                cities: t,
                districts: n,
                editValue: this.o4(i, t, n)
            });
        },
        o4(e, r, n) {
            var { value: s } = this;
            var { regionsData: a } = this;
            return Array.isArray(s) && 3 === s.length
                ? s.map((i, t) =>
                      0 === t
                          ? e.findIndex((e) => {
                                var { regionId: r } = e;
                                return r === i;
                            })
                          : 1 === t
                          ? r.findIndex((e) => {
                                var { regionId: r } = e;
                                return r === i;
                            })
                          : 2 === t
                          ? n.findIndex((e) => {
                                var { regionId: r } = e;
                                return r === i;
                            })
                          : void 0
                  )
                : s && t(s.provinceId) && t(s.cityId) && t(s.districtId)
                ? [
                      e.findIndex((e) => {
                          var { regionId: i } = e;
                          return i === s.provinceId;
                      }),
                      r.findIndex((e) => {
                          var { regionId: i } = e;
                          return i === s.cityId;
                      }),
                      n.findIndex((e) => {
                          var { regionId: i } = e;
                          return i === s.districtId;
                      })
                  ]
                : [
                      e.findIndex((e) => {
                          var { regionId: r } = e;
                          return r === (0, i.k)(a, '0.id');
                      }),
                      r.findIndex((e) => {
                          var { regionId: r } = e;
                          return r === (0, i.k)(a, '0.children.0.id');
                      }),
                      n.findIndex((e) => {
                          var { regionId: r } = e;
                          return r === (0, i.k)(a, '0.children.0.children.0.id');
                      })
                  ];
        },
        o5() {
            var { value: e } = this;
            var { regionsData: n } = this;
            return Array.isArray(e) && 'number' == typeof e[0] ? this.o9(e[0]) : e && t(e.provinceId) ? this.o9(e.provinceId) : ((0, i.k)(n, '0.children') || []).map(r);
        },
        o6() {
            var { value: e } = this;
            var { regionsData: n } = this;
            if (Array.isArray(e) && 'number' == typeof e[1]) {
                return this.o9(e[1]);
            }
            if (Array.isArray(e) && 'number' == typeof e[0]) {
                var s = Object.keys(this.addressConnections[e[0]])[0];
                return this.o9(s);
            }
            if (e && t(e.cityId)) {
                return this.o9(e.cityId);
            }
            if (e && t(e.provinceId)) {
                var a = Object.keys(this.addressConnections[e.provinceId])[0];
                return this.o9(a);
            }
            return ((0, i.k)(n, '0.children.0.children') || []).map(r);
        },
        onChange() {
            var { editValue: i, provinces: r, cities: t, districts: n } = this;
            var s = i.reduce(
                (i, s, a) =>
                    0 === a
                        ? e(
                              e({}, i),
                              {},
                              {
                                  provinceId: r[s].regionId,
                                  provinceName: r[s].regionName
                              }
                          )
                        : 1 === a
                        ? e(
                              e({}, i),
                              {},
                              {
                                  cityId: t[s].regionId,
                                  cityName: t[s].regionName
                              }
                          )
                        : 2 === a
                        ? e(
                              e({}, i),
                              {},
                              {
                                  districtId: n[s].regionId,
                                  districtName: n[s].regionName
                              }
                          )
                        : void 0,
                {}
            );
            this.s({
                show: false,
                value: s
            });
            this.t('change', {
                value: s
            });
        },
        o7() {
            this.s({
                show: false
            });
        },
        o8(e) {
            var {
                detail: { value: i }
            } = e;
            var { editValue: r } = this;
            var { provinces: t, cities: n } = this;
            if (i[0] !== r[0]) {
                var s = this.o9(t[i[0]].regionId);
                var a = this.o9(s[0].regionId);
                this.s({
                    editValue: [i[0], 0, 0],
                    cities: s,
                    districts: a
                });
            } else if (i[1] !== r[1]) {
                var d = this.o9(n[i[1]].regionId);
                this.s({
                    editValue: [i[0], i[1], 0],
                    districts: d
                });
            } else {
                this.s({
                    editValue: i
                });
            }
        },
        handleClick() {
            var { show: e, disabled: i } = this;
            i ||
                e ||
                (this.o3(),
                this.s({
                    show: true
                }));
        },
        o9(e) {
            return Object.keys(this.addressConnections[e] || {}).map((e) => this.addressMap[e]);
        }
    }
});
</script>
<style>
.x5 {
    background-color: initial;
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    transform: translateY(100%);
    width: 100%;
    z-index: 0;
}
.x5.h4 {
    background-color: rgba(0, 0, 0, 0.5);
    transform: translateY(0);
    z-index: 10000;
}
.x6 {
    background-color: #fff;
    bottom: -350px;
    position: fixed;
    transition: bottom 0.15s ease-in-out 0.15s;
    width: 100%;
    z-index: 10001;
}
.yf {
    bottom: 0 !important;
}
.yg {
    bottom: -100vh !important;
}
.yc {
    background-color: #f5f5f5;
    overflow: hidden;
    width: 100%;
}
.yc .yd {
    color: #999;
    float: left;
}
.yc .yd,
.yc .ye {
    font-size: 16px;
    padding: 17px 27px;
}
.yc .ye {
    color: #09bb07;
    float: right;
}
.x7 {
    font-size: 34rpx;
    height: 190px;
    width: 100%;
}
</style>
