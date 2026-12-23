<template>
    <view>
        <p slow @close="close" :show="show" title="选择商品品类">
            <v class="v8" slot="body">
                <v class="t7">
                    <eg doesLiveSearch @onSearch="handleSearch" placeholder="请输入关键词搜索" placeholderStyle="color: #9C9C9C" :searchValue="searchValue"></eg>
                </v>
                <scroll-view scrollY class="a5l">
                    <v class="do0">
                        <block v-if="searchValue">
                            <block v-for="(mainName, index) in serachCateList" :key="index">
                                <v class="doy">{{ mainName }}</v>

                                <v @tap.native="FE($event, { item })" class="doz" :data-item="item" v-for="(item, index1) in serachCateMap[mainName]" :key="index1">
                                    {{ item.catNameStr }}
                                </v>
                            </block>
                            <bw hintText="暂无搜索结果" type="search" v-if="!serachCateList.length"></bw>
                        </block>
                        <block v-else>
                            <v class="do8" v-if="commonCateList.length">
                                <v class="do9">
                                    <v class="do_">最近使用分类</v>
                                    <v @tap.native="FH" class="xt">清空</v>
                                </v>
                                <v class="do-">
                                    <v @tap.native="FG($event, { index })" class="dpa" :data-index="index" v-for="(item, index) in commonCateList" :key="index">
                                        <block v-for="(catName, catIndex) in item.catNameList" :key="catIndex">
                                            <v class="dpc" v-if="catIndex !== 0">></v>

                                            <v :class="'dpb ' + (catIndex === item.catNameList.length - 1 ? 'dpd' : '')">{{ catName }}</v>
                                        </block>
                                    </v>
                                </v>
                            </v>
                            <v class="bf4"></v>
                            <v class="do1">
                                <block v-for="(item, index) in selectedList" :key="index">
                                    <v @tap.native="FF($event, { index })" :class="'do3 ' + (item.leaf ? 'do4' : '')" :data-index="index">{{ item.catName }}</v>

                                    <v class="do2" v-if="!item.leaf"></v>
                                </block>
                                <v class="do3 do4" v-if="!selectedList.length || !selectedList[selectedList.length - 1].leaf">选择{{ LAYER_TEXT_MAP[curLayer] }}级分类</v>
                            </v>
                            <block v-if="curLayer === 1">
                                <block v-for="(cateName, idx) in mainCateList" :key="idx">
                                    <v @tap.native="FD($event, { name: cateName })" :class="'a-7 ' + (cateName === mainActiveCate ? 'do5' : '')" :data-name="cateName">
                                        <v>{{ cateName }}</v>
                                        <v :class="'hy ' + (cateName === mainActiveCate ? 'x0' : '')"></v>
                                    </v>

                                    <block v-if="cateName === mainActiveCate">
                                        <v @tap.native="selectCategory($event, { index })" class="a-7 do7" :data-index="index" v-for="(item, index) in layerCateList" :key="index">
                                            <v>{{ item.catName }}</v>
                                        </v>
                                    </block>
                                </block>
                            </block>
                            <block v-else>
                                <v
                                    @tap.native="selectCategory($event, { index })"
                                    :class="'a-7 ' + (item.catId === activeCatId ? 'do6' : '')"
                                    :data-index="index"
                                    v-for="(item, index) in layerCateList"
                                    :key="index"
                                >
                                    <v>{{ item.catName }}</v>

                                    <v class="vr" v-if="item.catId === activeCatId && item.leaf"></v>
                                </v>
                            </block>
                        </block>
                    </v>
                </scroll-view>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import eg from '../../../e/b4/k/b';
import bw from '../../../e/b4/f/c';
import __wtu_imp_t from '../../../e/b4/a/a';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
function a(e) {
    var { catId1: a, catId2: r, catId3: i, catId4: c, catName1: s, catName2: n, catName3: o, catName4: u, stapleName: d } = e || {};
    var l = c || i || r || a || '';
    var y = [
        {
            catId: a,
            catName: s
        },
        {
            catId: r,
            catName: n
        },
        {
            catId: i,
            catName: o
        },
        {
            catName: u,
            catId: c
        }
    ]
        .filter((t) => t.catId)
        .map((a) =>
            t(
                t(t({}, e), a),
                {},
                {
                    leaf: l === a.catId,
                    stapleName: d
                }
            )
        );
    return {
        activeCatId: l,
        selectedList: y
    };
}
(0, e.p)({
    p: {
        show: [
            2,
            false,
            (0, e._)(function (t) {
                var r;
                var i;
                var that = this;
                return (0, e.D)(function () {
                    if (t) {
                        that.FC();
                        var { categoryInfo: s } = that;
                        var { activeCatId: n, selectedList: o } = a(s);
                        return (0, e.d)(
                            function () {
                                if (n && n !== that.activeCatId) {
                                    var t = null === (r = o[o.length - 2]) || void 0 === r ? void 0 : r.catId;
                                    return (0, e.d)(
                                        function () {
                                            if (t && !(null === (i = that.otherCateMap[t]) || void 0 === i ? void 0 : i.length)) {
                                                return (0, e.a8)(that.queryGoodsSubCategoryByParentId(t));
                                            }
                                        },
                                        function () {
                                            that.s({
                                                activeCatId: n,
                                                searchValue: '',
                                                curLayer: o.length,
                                                selectedList: o,
                                                layerCateList: that.otherCateMap[t] || []
                                            });
                                        }
                                    );
                                }
                            },
                            function () {
                                that.FB();
                            }
                        );
                    }
                });
            })
        ],
        categoryInfo: [3, {}],
        subActivityType: [1, 0],
        categoryScene: [1, 1]
    },
    mainCateMap: {},
    otherCateMap: {},
    d: {
        mainCateList: [],
        mainActiveCate: '',
        layerCateList: [],
        curLayer: 1,
        selectedList: [],
        activeCatId: '',
        LAYER_TEXT_MAP: {
            1: '一',
            2: '二',
            3: '三',
            4: '四'
        },
        searchValue: '',
        commonCateList: []
    },
    lifetimes: {
        attached() {
            this.mainCateMap = {};
            this.otherCateMap = {};
        }
    },
    m: {
        FB: (0, e._)(function () {
            var that = this;
            var { subActivityType: r, categoryScene: i } = that;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/group_query/category/query_recent_goods_category',
                        $c: true,
                        data: {
                            sub_activity_type: r,
                            scene: i
                        }
                    })
                    .catch(e.e),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { categoryList: r } = e.result;
                        that.s({
                            commonCateList: (r || []).map((e) => {
                                var { catName1: a, catName2: r, catName3: i, catName4: c } = e;
                                return t(
                                    t({}, e),
                                    {},
                                    {
                                        catNameList: [a, r, i, c].filter((t) => !!t)
                                    }
                                );
                            })
                        });
                    }
                }
            );
        }),
        FC: (0, e._)(function () {
            var that = this;
            if (!that.mainCateList.length) {
                var { subActivityType: r, categoryScene: i } = that;
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/group_query/category/query_goods_first_level_category_list',
                            $c: true,
                            data: {
                                sub_activity_type: r,
                                scene: i
                            }
                        })
                        .catch(e.e),
                    function (e) {
                        if (null == e ? void 0 : e.result) {
                            var { categoryList: r } = e.result;
                            var i = [];
                            var c = {};
                            (r || []).forEach((e) => {
                                var { mainCategoryName: a } = e;
                                var r = t(
                                    t({}, e),
                                    {},
                                    {
                                        stapleName: a
                                    }
                                );
                                c[a] ? c[a].push(r) : (i.push(a), (c[a] = [r]));
                            });
                            that.mainCateMap = c;
                            that.s({
                                mainCateList: i
                            });
                        }
                    }
                );
            }
        }),
        FD(t) {
            var { name: a } = (0, e.g)(t);
            var { mainActiveCate: r } = this;
            a !== r
                ? this.s({
                      mainActiveCate: a,
                      layerCateList: this.mainCateMap[a] || []
                  })
                : this.s({
                      mainActiveCate: '',
                      layerCateList: []
                  });
        },
        selectCategory: (0, e.bM)(
            (0, e._)(function (t) {
                var r;
                var that = this;
                var { index: c } = (0, e.g)(t);
                var { layerCateList: s, selectedList: n, curLayer: o } = that;
                var u = s[c] || {};
                var { catId: d, leaf: l } = u;
                if (l) {
                    var { activeCatId: y, selectedList: v } = a(u);
                    that.s({
                        selectedList: v,
                        activeCatId: y
                    });
                    return void that.t('select', {
                        selectedCategory: v[v.length - 1]
                    });
                }
                return (0, e.d)(
                    function () {
                        if (!(null === (r = that.otherCateMap[d]) || void 0 === r ? void 0 : r.length)) {
                            return (0, e.a8)(that.queryGoodsSubCategoryByParentId(d));
                        }
                    },
                    function () {
                        that.s({
                            curLayer: o + 1,
                            layerCateList: that.otherCateMap[d] || [],
                            selectedList: n.concat(u),
                            activeCatId: d
                        });
                    }
                );
            })
        ),
        queryGoodsSubCategoryByParentId: (0, e._)(function (t) {
            var that = this;
            var { subActivityType: r, categoryScene: i } = that;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/group_query/category/query_goods_sub_category_by_parent_id',
                        $c: true,
                        data: {
                            parent_id: t,
                            sub_activity_type: r,
                            scene: i
                        }
                    })
                    .catch(e.e),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { categoryList: r } = e.result;
                        that.otherCateMap[t] = r;
                        return r;
                    }
                }
            );
        }),
        handleSearch: (0, e._)(function (a) {
            var that = this;
            var { value: i } = (0, e.g)(a);
            that.s({
                searchValue: i
            });
            if (i) {
                var { subActivityType: c, categoryScene: s } = that;
                that.$showLoading();
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/group_query/category/query_goods_category_search',
                            $c: true,
                            data: {
                                keyword: i,
                                sub_activity_type: c,
                                scene: s
                            }
                        })
                        .catch(e.e),
                    function (e) {
                        that.$hideLoading();
                        if (null == e ? void 0 : e.result) {
                            var { catInfoV2Lists: a } = e.result;
                            var i = [];
                            var c = {};
                            (a || []).slice(0, 3).forEach((e) => {
                                var { stapleName: a, catName1: r, catName2: s, catName3: n, catName4: o } = e;
                                var u = [r, s, n, o].filter((t) => t).join('>');
                                c[a]
                                    ? c[a].push(
                                          t(
                                              t({}, e),
                                              {},
                                              {
                                                  catNameStr: u
                                              }
                                          )
                                      )
                                    : (i.push(a),
                                      (c[a] = [
                                          t(
                                              t({}, e),
                                              {},
                                              {
                                                  catNameStr: u
                                              }
                                          )
                                      ]));
                            });
                            that.s({
                                serachCateList: i,
                                serachCateMap: c
                            });
                        }
                    }
                );
            }
        }),
        FE(a) {
            var { item: r } = (0, e.g)(a);
            this.t('select', {
                selectedCategory: t(
                    t({}, r),
                    {},
                    {
                        leaf: true
                    }
                )
            });
        },
        FF: (0, e._)(function (t) {
            var a;
            var that = this;
            var { index: i } = (0, e.g)(t);
            var { selectedList: c } = that;
            var { stapleName: s } = c[i] || {};
            return (0, e.D)(function () {
                if (0 !== i) {
                    var { catId: t } = c[i - 1] || {};
                    return (0, e.d)(
                        function () {
                            if (!(null === (a = that.otherCateMap[t]) || void 0 === a ? void 0 : a.length)) {
                                return (0, e.a8)(that.queryGoodsSubCategoryByParentId(t));
                            }
                        },
                        function () {
                            that.s({
                                curLayer: i + 1,
                                layerCateList: that.otherCateMap[t] || [],
                                selectedList: c.slice(0, i),
                                activeCatId: t
                            });
                        }
                    );
                }
                that.s({
                    mainActiveCate: s,
                    layerCateList: that.mainCateMap[s] || [],
                    curLayer: 1,
                    activeCatId: '',
                    selectedList: []
                });
            });
        }),
        close() {
            this.t('close');
        },
        FG(t) {
            var { index: a } = (0, e.g)(t);
            var { commonCateList: r } = this;
            var i = r[a];
            this.t('select', {
                selectedCategory: i
            });
        },
        FH: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that.$showModal({
                    isInPage: true,
                    content: '确认清空最近使用分类吗？',
                    cancelText: '暂不清空',
                    confirmText: '确认清空'
                }),
                function (a) {
                    if (null == a ? void 0 : a.confirm) {
                        return (0, e.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_group/group_query/category/clear_recent_goods_category',
                                    $c: true
                                })
                                .catch(e.e),
                            function (e) {
                                if (null == e ? void 0 : e.result) {
                                    that.$showToast({
                                        title: '已清空'
                                    });
                                    that.s({
                                        commonCateList: []
                                    });
                                }
                            }
                        );
                    }
                }
            );
        })
    }
});
</script>
<style>
.v8 {
    background: #fff;
}
.doy {
    background: rgba(0, 0, 0, 0.03);
    font-weight: 700;
    height: 84rpx;
    line-height: 1;
    padding: 0 32rpx;
}
.doy,
.doz {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
}
.doz {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 42rpx;
    padding: 24rpx 32rpx;
}
.do0 {
    position: relative;
}
.do1 {
    align-items: center;
    background: #fff;
    display: flex;
    padding: 0 32rpx;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
}
.do1 .do2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/044fd8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin: 0 16rpx;
    width: 24rpx;
}
.do1 .do3 {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 96rpx;
    max-width: 160rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.do1 .do3.do4 {
    color: var(--theme-color-green, #07c160);
    flex-shrink: 0;
    font-weight: 700;
    max-width: 200rpx;
    position: relative;
}
.do1 .do3.do4::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.a5l {
    height: 59vh;
    width: 100%;
}
.a5l .a-7 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 32rpx;
    width: 100%;
}
.a5l .a-7.do5 {
    font-weight: 700;
}
.a5l .a-7.do6 {
    color: var(--theme-color-green, #07c160);
}
.a5l .a-7.do7 {
    background: rgba(0, 0, 0, 0.03);
}
.a5l .hy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5848d7.png.slim.png');
}
.a5l .hy,
.a5l .hy.x0 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    width: 32rpx;
}
.a5l .hy.x0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/529d62.png.slim.png');
}
.a5l .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8b4834.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
.bf4 {
    background: rgba(0, 0, 0, 0.03);
    height: 16rpx;
    width: 100%;
}
.do8 {
    padding: 24rpx 0;
}
.do8 .do9 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.do8 .do_ {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.do8 .xt {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    position: relative;
}
.do8 .xt::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.do8 .do- {
    padding-left: 32rpx;
    padding-top: 8rpx;
}
.do8 .dpa {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: inline-flex;
    font-size: 26rpx;
    line-height: 30rpx;
    margin-right: 16rpx;
    margin-top: 16rpx;
    max-width: 686rpx;
    min-height: 64rpx;
    padding: 16rpx;
}
.do8 .dpa .dpb {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.do8 .dpa .dpc,
.do8 .dpa .dpd {
    flex-shrink: 0;
}
</style>
