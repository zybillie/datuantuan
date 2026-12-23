<template>
    <view>
        <scroll-view
            @scroll="sk"
            :enableFlex="enableFlex"
            id="tabs"
            :scrollLeft="scrollLeft"
            :scrollTop="scrollTop"
            :scrollWithAnimation="scrollWithAnimation"
            :scrollX="scrollX"
            :scrollY="scrollY"
            :style="(enableFlex ? 'display: flex;' : '') + wrapStyle"
            :throttle="false"
        >
            <v id="tabs-wrap" :style="(enableFlex ? 'display: flex;' : '') + wrapStyle">
                <slot></slot>
            </v>
        </scroll-view>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var r = {
    width: {
        tabsWrapKey: 'tabsWrapWidth',
        scrollKey: 'scrollLeft',
        lastTabsKey: 'lastTabsHeight'
    },
    height: {
        tabsWrapKey: 'tabsWrapHeight',
        scrollKey: 'scrollTop',
        lastTabsKey: 'lastTabsWidth'
    }
};
(0, e.p)({
    relations: {
        mx: {
            type: 'child',
            linked: function (t) {
                if ('function' == typeof (null == t ? void 0 : t.getSelfTabRect)) {
                    this.tk(t);
                }
            }
        }
    },
    p: {
        scrollXAnchor: [
            2,
            false,
            function (t) {
                if (t) {
                    this.s({
                        scrollX: true
                    });
                }
            }
        ],
        scrollYAnchor: [
            2,
            false,
            function (t) {
                if (t) {
                    this.s({
                        scrollY: true
                    });
                }
            }
        ],
        anchorDelta: [1, 0],
        wrapStyle: [0, ''],
        enableFlex: [2, false],
        scrollX: [2, false],
        scrollY: [2, false],
        scrollWithAnimation: [2, false],
        reCalcDomInfoTrigger: [
            2,
            false,
            (0, e._)(function (t, r) {
                var that = this;
                return (0, e.D)(function () {
                    if (t !== r) {
                        if (that.tabsRect) {
                            var { width: l, height: o } = that.tabsRect;
                            that.lastTabsWidth = l;
                            that.lastTabsHeight = o;
                        }
                        return (0, e.f)(that.ti(), function (t) {
                            that.tabsRect = t;
                            that.tabsWrapWidth = 0;
                            that.tabsWrapHeight = 0;
                            var r = (that.getRelationNodes('./tabItem/tabItem') || []).map((t) => that.tk(t));
                            return (0, e.f)(Promise.all(r), function () {
                                if (that.curSelectKey) {
                                    that.tabScroll(that.curSelectKey);
                                }
                            });
                        });
                    }
                });
            })
        ]
    },
    d: {
        scrollLeft: 0,
        scrollTop: 0
    },
    scrollTop: 0,
    scrollLeft: 0,
    domInfoMap: {},
    tabsRect: void 0,
    lastTabsWidth: 0,
    lastTabsHeight: 0,
    tabsWrapWidth: 0,
    tabsWrapHeight: 0,
    curSelectKey: '',
    lifetimes: {
        attached() {
            this.domInfoMap = {};
            this.scrollTop = 0;
            this.scrollLeft = 0;
            this.sk = (0, e.bV)(this.sk, 200);
        }
    },
    m: {
        tabScroll: (0, e._)(function (t) {
            var r = false;
            var that = this;
            var { anchorDelta: l, scrollXAnchor: o, scrollYAnchor: i } = that;
            if (o || i) {
                return (0, e.d)(
                    function () {
                        if (that.domInfoMap && that.domInfoMap[t]) {
                            var { left: a, top: c, width: n, height: f } = that.domInfoMap[t];
                            return (0, e.d)(
                                function () {
                                    if (!that.tabsRect) {
                                        return (0, e.f)(that.ti(), function (t) {
                                            that.tabsRect = t;
                                        });
                                    }
                                },
                                function () {
                                    if (that.tabsRect) {
                                        var { top: t, left: h, width: u, height: b } = that.tabsRect;
                                        var p = {};
                                        if (o) {
                                            p.scrollLeft = a - h + n / 2 - u / 2 + l;
                                        }
                                        if (i) {
                                            p.scrollTop = c - t + f / 2 - b / 2 + l;
                                        }
                                        (0, e.aE)(p) || that.s(p);
                                    } else {
                                        r = true;
                                    }
                                }
                            );
                        }
                    },
                    function (e) {
                        if (r) {
                            return e;
                        }
                        that.curSelectKey = t;
                    }
                );
            }
        }),
        ti() {
            return new Promise((t) => {
                uni.createSelectorQuery()
                    .in(this)
                    .select('#tabs')
                    .boundingClientRect((e) => {
                        e ? t(e) : t();
                    })
                    .exec();
            });
        },
        tj: (0, e._)(function (t) {
            var that = this;
            var l = that[r[t].scrollKey];
            return that.tabsRect
                ? (0, e.d)(
                      function () {
                          if (that.tabsRect[t] > that[r[t].lastTabsKey]) {
                              var o = r[t].tabsWrapKey;
                              return (0, e.d)(
                                  function () {
                                      if (!that[o]) {
                                          return (0, e.f)(
                                              (0, e.eW)({
                                                  $this: that,
                                                  selector: '#tabs-wrap',
                                                  field: t
                                              }),
                                              function (t) {
                                                  that[o] = t;
                                              }
                                          );
                                      }
                                  },
                                  function () {
                                      var e = that[o] - that.tabsRect[t];
                                      if (that[r[t].scrollKey] > e) {
                                          l = e;
                                      }
                                  }
                              );
                          }
                      },
                      function () {
                          return l;
                      }
                  )
                : l;
        }),
        tk(r) {
            var that = this;
            return new Promise(
                (0, e._)(function (l) {
                    return (0, e.f)(r.getSelfTabRect(), function (r) {
                        var { key: o, left: i, top: a } = r;
                        return (0, e.f)(that.tj('width'), function (c) {
                            return (0, e.f)(that.tj('height'), function (e) {
                                that.domInfoMap[o] = t(
                                    t({}, r),
                                    {},
                                    {
                                        left: i + c,
                                        top: a + e
                                    }
                                );
                                l('done');
                            });
                        });
                    });
                })
            );
        },
        sk(t) {
            var { scrollTop: r, scrollLeft: s } = (0, e.g)(t);
            this.scrollTop = r;
            this.scrollLeft = s;
        }
    }
});
</script>
<style></style>
