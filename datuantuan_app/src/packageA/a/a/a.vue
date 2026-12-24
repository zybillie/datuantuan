<template>
    <view>
        <v class="byq">
            <v class="bun">
                <v class="byr">
                    <eg @onSearch="handleSearch" :exClsSearchClass="showCategory ? 'byt' : 'bys'" placeholder="搜索团名称" placeholderStyle="color: #9C9C9C"></eg>
                    <v @tap.native="b3" class="byu" v-if="showCategory">
                        <v class="byv">{{ categoryName }}</v>
                        <v class="byw"></v>
                    </v>
                </v>
                <v class="tab-wrap">
                    <v
                        @tap.native.stop.prevent="handleChangeTab($event, { key: 'activeTab', type: item.type })"
                        :class="'tab-item ' + (activeTab === item.type ? 'a0l' : '')"
                        data-key="activeTab"
                        :data-type="item.type"
                        v-for="(item, index) in TAB_LIST"
                        :key="index"
                    >
                        {{ item.name }}
                    </v>
                </v>
                <v class="second-tab">
                    <v
                        @tap.native.stop.prevent="handleChangeTab($event, { key: 'secondActiveTab', type: item.type })"
                        :class="'byx ' + (secondActiveTab === item.type ? 'lz' : '')"
                        data-key="secondActiveTab"
                        :data-type="item.type"
                        v-for="(item, index) in SECOND_TAB"
                        :key="index"
                    >
                        {{ item.name }}
                    </v>
                </v>
            </v>
            <s @loadMore="loadMoreActivity" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200" v-if="listData.length">
                <gx isPageItem @handleSelectGoods="handleSelectGoods" :isSelected="selectMap[item]" :item="goodsMap[item]" v-for="(item, index) in listData" :key="index"></gx>
            </s>
            <v class="s-">
                <v class="jr">
                    <v @tap.native.stop.prevent="oH" class="left">
                        <v class="dj">
                            已选
                            <text>{{ selectList.length }}</text>
                            个团购
                        </v>
                        <v class="im"></v>
                    </v>
                    <v @tap.native.stop.prevent="handleSubmit" class="btn">确认选择</v>
                </v>
                <t></t>
            </v>
            <t></t>
        </v>
        <v class="tt" v-if="!listData.length && !isLoading">
            <bw hintText="暂无团购"></bw>
        </v>
        <gw
            noShowNum
            :activityCategory="activityCategory"
            :activityCategoryStatList="activityCategoryStatList"
            @close="b3"
            @handleSelectCate="vY"
            :showGroupCatePanel="showGroupCatePanel"
        ></gw>
        <gy @handleMove="handleMove" @handleSelectGoods="handleSelectGoods" @hidePanel="hidePanel" :goodsMap="goodsMap" :selectList="selectList" :showPanel="showPanel"></gy>
    </view>
</template>

<script>
import s from '../../../e/b4/h/b';
import eg from '../../../e/b4/k/b';
import __wtu_imp_t from '../../../e/b4/a/a';
import gw from '../../../mainAsy/a/cc';
import gx from '../b/a';
import gy from '../f/a';
import bw from '../../../e/b4/f/c';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../c');
class s extends a.B {
    constructor(t) {
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_group/activity_feeds/query_for_personal_center_old',
                    $c: true
                },
                t
            ),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'activityNo',
            name: 'GroupGoodsModel'
        });
    }
    formatData(t) {
        var { activityFeeds: e } = t.result;
        return e.map(a.fV);
    }
}
(0, a.p)({
    p: {
        selectList: [
            4,
            [],
            function (t) {
                if (t && t.length) {
                    var e = {};
                    t.forEach((t) => {
                        e[t] = true;
                    });
                    this.s({
                        selectMap: e
                    });
                }
            }
        ],
        maxSelectCnt: [1, i.M]
    },
    b: [a.fT],
    groupGoodsModel: void 0,
    d: {
        playIcon: (0, a.u)('wx/3138'),
        TAB_LIST: [
            {
                name: '跟团中',
                type: 1
            },
            {
                name: '未开始',
                type: 3
            }
        ],
        activeTab: 1,
        SECOND_TAB: a.fU,
        secondActiveTab: -122,
        searchValue: '',
        listData: [],
        selectMap: {},
        goodsMap: {},
        hasMore: false,
        isLoading: true,
        showPanel: false
    },
    lifetimes: {
        attached() {
            this.loadMoreActivity();
            this.getPersonData();
        }
    },
    m: {
        getPersonData: (0, a._)(function () {
            var that = this;
            return (0, a.f)(that.$baseRequest(a.fW), function (e) {
                var i = e.result || {};
                that.b2({
                    activityCategoryStatList: (0, a.k)(i, 'activityCategoryStatList') || [],
                    showCategory: (0, a.k)(i, 'showCategory') || false
                });
            });
        }),
        handleChangeTab(e) {
            var { type: i, key: s } = (0, a.g)(e);
            this.s(t(t({}, s, i), 'isLoading', true));
            this.initData();
        },
        handleSearch(t) {
            var { value: e } = (0, a.g)(t);
            this.s({
                searchValue: e,
                isLoading: true
            });
            this.initData();
        },
        vY(t) {
            var { id: e, name: a } = t.detail;
            this.s({
                categoryName: a,
                activityCategory: e,
                isLoading: true
            });
            this.initData();
        },
        initData() {
            this.getModel().reset();
            this.loadMoreActivity();
        },
        getModel() {
            this.groupGoodsModel || (this.groupGoodsModel = new s());
            return this.groupGoodsModel;
        },
        loadMoreActivity() {
            var t = this.getModel();
            var { searchValue: a, activeTab: i, secondActiveTab: s, activityCategory: o } = this;
            var r = {};
            if (-122 !== s) {
                r.opened_activity_type = s;
            }
            this.s({
                isLoading: true
            });
            t.getNextPage({
                data: e(
                    {
                        keyword: a,
                        query_type: i,
                        activity_category: o >= 0 ? o : void 0
                    },
                    r
                )
            })
                .then((t) => {
                    var { originList: e = [], list: a = [], pageNumber: i, abort: s } = t;
                    if (!s) {
                        var { goodsMap: o, listData: r } = this;
                        var n = a.map((t) => {
                            var { activityNo: e } = t;
                            o[e] = t;
                            return e;
                        });
                        this.s({
                            hasMore: e.length > 0,
                            isLoading: false,
                            listData: 1 === i ? n : r.concat(n),
                            goodsMap: o
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        },
        handleSelectGoods(t) {
            var e;
            var { selectList: i, selectMap: s } = this;
            var { activityNo: o, select: r } = (0, a.g)(t);
            if (r) {
                if (i.length >= this.maxSelectCnt) {
                    return void this.$showToast({
                        title: '团购个数不能超过' + this.maxSelectCnt + '个',
                        icon: 'none'
                    });
                }
                e = i.concat(o);
                s[o] = true;
            } else {
                e = i.filter((t) => t !== o);
                s[o] = false;
            }
            this.s({
                selectList: e,
                selectMap: s
            });
        },
        handleMove(t) {
            var { type: e, index: i } = (0, a.g)(t);
            var { selectList: s } = this;
            var o = s[i];
            'down' === e && i !== s.length - 1
                ? ((s[i] = s[i + 1]), (s[i + 1] = o))
                : 'up' === e && 0 !== i
                ? ((s[i] = s[i - 1]), (s[i - 1] = o))
                : 'top' === e && 0 !== i && (s.splice(i, 1), s.unshift(o));
            this.s({
                selectList: s
            });
        },
        oH: (0, a._)(function () {
            var that = this;
            var { selectList: s, goodsMap: o } = that;
            if (s.length) {
                that.$impr({
                    page_el_sn: 5690260
                });
                var r = s.filter((t) => !o[t]);
                return (0, a.D)(function () {
                    if (r.length) {
                        return (0, a.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, i.q),
                                        {},
                                        {
                                            data: {
                                                activity_no_list: r
                                            }
                                        }
                                    )
                                )
                                .catch(a.e),
                            function (e) {
                                var { result: i } = e || {};
                                var { activityFeeds: s } = i || {};
                                (s || []).forEach((t) => {
                                    var e = (0, a.fV)(t);
                                    var { activityNo: i, activityTitle: s, goodsPicList: r } = e;
                                    e.title = s;
                                    e.displayImageList = r || [];
                                    o[i] = e;
                                });
                                that.s({
                                    goodsMap: o,
                                    showPanel: true
                                });
                            }
                        );
                    }
                    that.s({
                        showPanel: true
                    });
                });
            }
        }),
        hidePanel() {
            this.s({
                showPanel: false
            });
        },
        handleSubmit() {
            var { selectList: t, goodsMap: e } = this;
            var a = (t || []).reduce((t, a) => ((t[a] = e[a]), t), {});
            this.t('onSubmit', {
                selectList: t,
                activityInfo: a
            });
        },
        refresh() {
            this.s({
                activeTab: 1,
                secondActiveTab: -122,
                searchValue: ''
            });
            this.initData();
        },
        checkCloseInnerPanel() {
            var { showGroupCatePanel: t, showPanel: e } = this;
            var a = false;
            t ? (this.b3(), (a = true)) : e && (this.hidePanel(), (a = true));
            return a;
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
.byq {
    padding-bottom: 138rpx;
}
.bun {
    background: #fff;
}
.bun .byr {
    align-items: center;
    display: flex;
}
.bun .bys {
    padding: 24rpx 32rpx !important;
    width: 750rpx;
}
.bun .byt {
    padding: 16rpx 24rpx 16rpx 32rpx !important;
    width: 566rpx;
}
.bun .byu {
    align-items: center;
    display: flex;
}
.bun .byu .byv {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    text-align: center;
    width: 112rpx;
}
.bun .byu .byw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5d43.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.bun .tab-wrap,
.bun .tab-wrap .tab-item {
    align-items: center;
    display: flex;
}
.bun .tab-wrap .tab-item {
    color: #58595b;
    flex: 1;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    position: relative;
}
.bun .tab-wrap .tab-item.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.bun .tab-wrap .tab-item.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 140rpx;
    position: absolute;
    width: 96rpx;
}
.bun .second-tab {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.bun .second-tab .byx {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    height: 58rpx;
    justify-content: center;
    width: 220rpx;
}
.bun .second-tab .byx.lz {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.im {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3efb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.s- {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 11;
}
.s- .jr {
    justify-content: space-between;
}
.s- .jr,
.s- .jr .left {
    align-items: center;
    display: flex;
}
.s- .jr .dj {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.s- .jr .dj text {
    color: var(--theme-color-green, #07c160);
    margin: 0 4rpx;
}
.s- .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 234rpx;
}
</style>
