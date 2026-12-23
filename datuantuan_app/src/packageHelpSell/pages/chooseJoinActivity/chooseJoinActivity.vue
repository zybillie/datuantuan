<template>
    <view>
        <r style="display: contents">
            <el usePlace title="不参与龙虎榜的团"></el>
            <v class="byr">
                <eg @onSearch="handleSearch" exClsSearchClass="aea" placeholder="搜索团名称" placeholderStyle="color: #9C9C9C"></eg>
            </v>
            <v class="em8">
                <s @loadMore="HK" :hasMore="hasMore" :loading="isLoading" noMoreText="没有更多了" :rootMargin="200" v-if="listData.length">
                    <v
                        @tap.native.stop.prevent="HL($event, { activityNo: item.activityNo })"
                        class="mw"
                        :data-activity-no="item.activityNo"
                        v-for="(item, index) in listData"
                        :key="index"
                    >
                        <v class="em9">
                            <m :select="selectActMap[item.activityNo]"></m>
                            <v class="t">{{ item.activityTitle }}</v>
                            <v class="d1">{{ item.timeSpan }}</v>
                        </v>

                        <v class="r-">
                            <text>¥</text>
                            {{ item.fmtPrice }}
                        </v>

                        <v class="si" v-if="item.goodsPicList && item.goodsPicList.length > 0">
                            <v class="e9" v-for="(goodsImg, index1) in item.goodsPicList" :key="index1">
                                <j>
                                    <a lazyLoad mode="aspectFill" resizeWidth="424" :src="goodsImg.picUrl" vClass="sk"></a>
                                </j>

                                <a
                                    src="/static/packageHelpSell/pages/chooseJoinActivity/wx/2845.png"
                                    vClass="ea"
                                    :webp="false"
                                    v-if="goodsImg.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && goodsImg.picUrl"
                                ></a>
                            </v>
                        </v>

                        <v class="am6" v-if="item.activityStatus">
                            <text class="e2" v-if="item.activityStatus === ActivityStatus.PREVIEW">未发布</text>
                            <text class="e3" v-else-if="item.activityStatus === ActivityStatus.STOPPED">已结束</text>
                            <text class="e3" v-else-if="item.activityStatus === ActivityStatus.DELETE">已删除</text>
                            <text class="e2" v-else-if="item.activityStatus === ActivityStatus.NOT_STARTED">未开始</text>
                            <text v-else>正在跟团中</text>
                        </v>
                    </v>
                </s>
                <t></t>
                <v class="s-" v-if="listData.length">
                    <v class="jr">
                        <v @tap.native="HN" :class="'em_ ' + (selectSize ? '' : 'b')">
                            不参与的团({{ selectSize }})
                            <v :class="'asx ' + (showSelectedPanel ? 'em-' : '')" v-if="selectSize"></v>
                        </v>
                        <v @tap.native="handleSubmit" class="btn ax2">确定</v>
                    </v>
                    <t></t>
                </v>
            </v>
            <v class="tt" v-if="!isLoading && !listData.length">
                <bw :hintText="searchValue ? '暂无搜索结果' : '暂无数据'" type="search"></bw>
            </v>
            <p @close="HO" bodyClass="ena" :show="showSelectedPanel" :title="'查看不参与的团(' + selectSize + ')'">
                <v slot="body">
                    <scroll-view scrollY style="max-height: 886rpx">
                        <v class="mw enb" :data-activity-no="item.activityNo" v-for="(item, index) in selectedItems" :key="index">
                            <v class="em9">
                                <v class="t">{{ item.activityTitle }}</v>
                                <v class="d1">{{ item.timeSpan }}</v>
                            </v>

                            <v class="r-">
                                <text>¥</text>
                                {{ item.fmtPrice }}
                            </v>

                            <v class="si" v-if="item.goodsPicList && item.goodsPicList.length > 0">
                                <v class="e9" v-for="(goodsImg, index1) in item.goodsPicList" :key="index1">
                                    <j>
                                        <a lazyLoad mode="aspectFill" resizeWidth="444" :src="goodsImg.picUrl" vClass="sk"></a>
                                    </j>

                                    <a
                                        src="/static/packageHelpSell/pages/chooseJoinActivity/wx/2845.png"
                                        vClass="ea"
                                        :webp="false"
                                        v-if="goodsImg.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && goodsImg.picUrl"
                                    ></a>
                                </v>
                            </v>
                        </v>
                    </scroll-view>
                    <v class="jr"></v>
                    <t></t>
                </v>
            </p>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../c');
var a = (i) => {
    var { goodsMaxPrice: a, goodsMinPrice: s, createdAt: c } = i;
    var r = t.N.price(s, 100);
    var n = t.N.price(a, 100);
    return e(
        e({}, i),
        {},
        {
            timeSpan: (0, t.hc)(c),
            fmtPrice: s === a ? r : r + '-' + n
        }
    );
};
class s extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(e({}, i.i), t),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'activityNo',
            name: 'FeedsModel'
        });
    }
    formatData(e) {
        var { activityBaseFeedList: t } = e.result;
        return (t || []).map(a);
    }
}
(0, t.f_)({
    pageProperties: i.h,
    initProperties: {
        feedsModel: null
    },
    data: {
        feedsImgDisplayType: t.a0,
        ActivityStatus: t.M,
        searchValue: '',
        listData: [],
        isLoading: true,
        hasMore: false,
        selectActMap: {},
        selectSize: 0,
        showSelectedPanel: false,
        initSetList: [],
        lastSetList: [],
        selectedItems: []
    },
    methods: {
        onSign() {
            this.$eventChannel.once(249, (e) => {
                var { selectList: t, showLastModal: i } = e;
                t.length ? (this.initSelectData(t), this.HI(t)) : i && this.HJ();
            });
            this.HK();
        },
        initSelectData(e) {
            var t = e.filter((e) => e);
            this.s({
                selectActMap: t.reduce((e, t) => ((e[t] = true), e), {}),
                selectSize: t.length
            });
        },
        HI: (0, t._)(function (e) {
            for (var that = this, s = Math.ceil(e.length / 20), c = [], r = 0; r < s; r++) {
                var n = e.slice(20 * r, 20 * r + 20);
                c.push(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/activity_feeds/query_base_feeds',
                            $c: true,
                            $e: true,
                            data: {
                                activity_no_list: n
                            }
                        })
                        .catch(t.e)
                );
            }
            return (0, t.D)(function () {
                if (c.length) {
                    return (0, t.f)(Promise.all(c).catch(t.e), function (e) {
                        var s = (e || []).map((e) => ((0, t.k)(e || {}, 'result.activityBaseFeedList') || []).map(a)).reduce((e, t) => e.concat(t), []);
                        that.s({
                            initSetList: s
                        });
                    });
                }
            });
        }),
        HJ: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.$baseRequest(i.q).catch(t.e), function (i) {
                var { result: s } = i || {};
                var { activityBaseFeedVolist: c } = s || {};
                return (0, t.D)(function () {
                    if (c && c.length) {
                        return (0, t.f)(
                            that.$showModal({
                                content: '是否选择已设置不参与龙虎榜的团',
                                confirmText: '确认',
                                cancelText: '取消'
                            }),
                            function (t) {
                                if (t.confirm) {
                                    var i = c.map((e) => e.activityNo);
                                    that.initSelectData(i);
                                    that.s({
                                        lastSetList: c.map(a)
                                    });
                                }
                            }
                        );
                    }
                });
            });
        }),
        getModel() {
            this.feedsModel || (this.feedsModel = new s());
            return this.feedsModel;
        },
        HK() {
            var e = this.getModel();
            this.s({
                isLoading: true
            });
            e.getNextPage()
                .then((e) => {
                    var { originList: t = [], list: i, pageNumber: a, abort: s } = e;
                    if (!s) {
                        var c = 1 === a ? i : this.listData.concat(i);
                        var r = t.length > 0;
                        this.s({
                            hasMore: r,
                            listData: c,
                            isLoading: false,
                            selectedItems: c.filter((e) => this.selectActMap[e.activityNo])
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
        handleSearch(e) {
            var { value: i } = (0, t.g)(e);
            this.s({
                searchValue: i,
                isLoading: true
            });
            var a = this.getModel();
            a.reset();
            a.updateRequestParams({
                data: {
                    keyword: i
                }
            });
            this.HK();
        },
        HL(e) {
            var { activityNo: i } = (0, t.g)(e);
            var { selectActMap: a, selectSize: s } = this;
            s >= 100 && !a[i]
                ? this.HM()
                : ((a[i] = !a[i]),
                  this.s({
                      selectActMap: a,
                      selectSize: Object.keys(a).filter((e) => a[e]).length
                  }));
        },
        handleSubmit: (0, t._)(function () {
            var that = this;
            var { selectActMap: i, selectSize: a } = that;
            if (!(a > 100)) {
                var s = Object.keys(i).filter((e) => i[e]);
                return (0, t.f)(
                    that.$showModal({
                        content: '确认选择' + s.length + '个团不参与龙虎榜吗？',
                        confirmText: '确认',
                        cancelText: '取消'
                    }),
                    function (i) {
                        if (i.confirm) {
                            that.$eventChannel.emit(248, {
                                selectList: s
                            });
                            (0, t.dy)();
                        }
                    }
                );
            }
            that.HM();
        }),
        HM() {
            this.$showToast({
                title: '最多只能选择100个团不参与龙虎榜',
                icon: 'none'
            });
        },
        HN() {
            var { selectSize: e, selectActMap: t, listData: i, initSetList: a, lastSetList: s, showSelectedPanel: c } = this;
            if (c) {
                this.HO();
            } else {
                var r = [];
                var n = i.concat(a).concat(s);
                var l = new Map();
                n.forEach((e) => {
                    if (t[e.activityNo] && !l.has(e.activityNo)) {
                        r.push(e);
                        l.set(e.activityNo, true);
                    }
                });
                if (e) {
                    this.s({
                        showSelectedPanel: true,
                        selectedItems: r
                    });
                }
            }
        },
        HO() {
            this.s({
                showSelectedPanel: false,
                selectedItems: []
            });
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
.byr {
    background: #fff;
}
.byr .aea {
    padding: 16rpx 32rpx;
}
.em8 {
    padding-bottom: 138rpx;
}
.mw {
    background: #fff;
    border-radius: 16rpx;
    margin: 24rpx auto 0;
    padding: 24rpx 24rpx 40rpx;
    width: 702rpx;
}
.mw .em9 {
    align-items: center;
    display: flex;
    position: relative;
}
.mw .em9 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 36rpx;
    margin-left: 24rpx;
    max-width: 440rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.mw .em9 .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 36rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.mw .r- {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.mw .r- text {
    font-size: 28rpx;
    margin-right: 4rpx;
}
.mw .si {
    align-items: center;
    display: flex;
    margin-top: 20rpx;
}
.mw .sk {
    border-radius: 4rpx;
    height: 212rpx;
    width: 212rpx;
}
.mw .e9 {
    margin-left: 8rpx;
    position: relative;
}
.mw .e9:first-child {
    margin-left: 0;
}
.mw .ea {
    height: 76rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 76rpx;
    z-index: 10;
}
.mw .am6 {
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    line-height: 1;
    margin-top: 42rpx;
}
.mw .am6 .e2 {
    color: #ff6722;
}
.mw .am6 .e3 {
    color: #9c9c9c;
}
.s- {
    background: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 10000;
}
.jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 138rpx;
    justify-content: space-between;
    padding: 24rpx;
}
.jr,
.jr .em_ {
    align-items: center;
    display: flex;
}
.jr .em_ {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.jr .em_.b {
    color: #9c9c9c;
}
.jr .em_ .asx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.jr .em_ .asx.em- {
    margin-left: 12rpx;
    transform: rotate(90deg);
}
.jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 448rpx;
}
.ena {
    background-color: #fff;
}
.ena .enb {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin: 0 0 0 32rpx;
    padding: 30rpx 0;
    width: 686rpx;
}
.ena .enb:first-child {
    border-top: none;
}
.ena .enb .em9 .t {
    margin-left: 0;
}
.ena .enb .sk {
    height: 222rpx;
    width: 222rpx;
}
.ena .enb .e9 {
    margin-left: 10rpx;
}
.ena .enb .e9:first-child {
    margin-left: 0;
}
</style>
