<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="Ib" :title="isSearchStatus ? '搜索团长' : '团长设置'"></el>
            <v class="byr" v-if="isSearchStatus">
                <eg
                    focus
                    @onSearch="handleSearch"
                    exClsSearchClass="bys"
                    :onBlurSearch="false"
                    placeholder="搜索团长昵称添加星标/隐藏"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchValue"
                ></eg>
            </v>
            <v class="b91" v-else>
                <v class="rr">添加星标团长/隐藏团长</v>
                <v class="e1u">
                    <a src="wx/c426" vClass="dij" :webp="false"></a>
                    <v>
                        <v class="b9t">搜索符合标准可推荐的团长来添加星标或隐藏</v>
                        <v class="b9t">
                            添加/取消星标、隐藏/展示团长后，操作将在
                            <text>次日生效</text>
                        </v>
                    </v>
                </v>
                <v @tap.native="handleFocus" class="ar7">
                    <a src="wx/d6cf" vClass="epk" :webp="false"></a>
                    搜索团长昵称添加星标/隐藏
                </v>
            </v>
            <v class="e1v">
                <block v-if="!isSearchStatus">
                    <v class="ewv"></v>
                    <v class="do0" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                        <v class="tab-wrap">
                            <v
                                @tap.native="changeTab($event, { key: item.key })"
                                :class="'tab-item ' + (tabKey === item.key ? 'a0l' : '')"
                                :data-key="item.key"
                                v-for="(item, index) in tabList"
                                :key="index"
                            >
                                {{ item.name }}
                            </v>
                        </v>
                        <v class="gr">
                            {{
                                tabKey === SET_STATUS.MARK
                                    ? '星标团长默认展示在可推荐供货团长中，最多添加100个星标'
                                    : '团长隐藏后将不展示在可推荐供货团长中，且星标团长隐藏后自动取消星标'
                            }}
                        </v>
                    </v>
                </block>
                <block v-if="(listData.length || hasMore) && showData">
                    <s @loadMore="KE" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="300">
                        <v class="a30" v-for="(item, index) in listData" :key="index">
                            <j externalClass="h" :src="item.avatar"></j>

                            <v class="btm">
                                <v class="ahj">
                                    <v class="j2">{{ item.nickName }}</v>
                                    <v class="abm" v-if="item.nextEffect">次日生效</v>
                                </v>
                                <v class="dl1">
                                    <block v-if="item.recCommissionRate">
                                        <a src="wx/5aa9" vClass="gp" :webp="false"></a>
                                        <v class="bbm">{{ item.recCommissionRate }}%</v>
                                    </block>
                                    <a src="wx/78d5" vClass="gp" :webp="false"></a>
                                    <v class="bbm">{{ item.totalCommission || 0 }}元</v>
                                    <block v-if="item.orderCnt">
                                        <a src="wx/4c1b" vClass="gp" :webp="false"></a>
                                        <v class="bbm">{{ item.orderCnt }}次</v>
                                    </block>
                                </v>
                            </v>

                            <a
                                @tap.native.stop.prevent="KF($event, { index })"
                                :data-index="index"
                                :src="item.isMarkStar ? 'wx/bc43' : 'wx/9c0a'"
                                vClass="b0t ety"
                                :webp="false"
                                v-if="(isSearchStatus && !item.isHide) || tabKey === SET_STATUS.MARK"
                            ></a>

                            <a
                                @tap.native.stop.prevent="KF($event, { index, setHide: 'hide' })"
                                :data-index="index"
                                data-set-hide="hide"
                                :src="item.isHide ? 'wx/98b7' : 'wx/f11e'"
                                vClass="b0t"
                                :webp="false"
                                v-if="isSearchStatus || tabKey === SET_STATUS.HIDE"
                            ></a>
                        </v>
                    </s>
                    <t></t>
                </block>
            </v>
            <block v-if="!listData.length && !isLoading && !hasMore">
                <v class="tt" v-if="searchValue">
                    <bw hintText="暂无满足条件的可推荐供货团长" type="search"></bw>
                </v>
                <v class="tt e1w" v-else-if="!isSearchStatus">
                    <bw hintText="暂无团长"></bw>
                </v>
            </block>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var s = require('../../c');
var r = {
    INIT: 0,
    MARK: 1,
    HIDE: 2
};
function i(e) {
    var { recCommissionRate: a = 0, userBaseInfoVo: s, ptkSetOwnerRecStatus: i, statusEffective: n } = e;
    return t(
        t(t({}, e), s),
        {},
        {
            recCommissionRate: parseFloat((a / 1000).toFixed(1)),
            isMarkStar: i === r.MARK,
            isHide: i === r.HIDE,
            nextEffect: !n && i !== r.INIT,
            effectRecStatus: n ? i : r.INIT
        }
    );
}
class n extends a.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/rec_help_sell/page_query_rec_owner_with_setting',
                    $c: true,
                    $s: true
                },
                e
            ),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 20,
            key: 'userNo',
            name: 'RecOwnerListModel'
        });
    }
    formatData(e) {
        var { canRecOwnerInfoVolist: t = [] } = e.result;
        return t.map(i);
    }
}
(0, a.f_)({
    pageProperties: s.bO,
    behaviors: [a.Z],
    initProperties: {
        recModel: null
    },
    data: {
        searchValue: '',
        isSearchStatus: false,
        listData: [],
        tabKey: r.MARK,
        showData: true,
        tabList: [
            {
                name: '已添加星标团长',
                key: r.MARK
            },
            {
                name: '已隐藏团长',
                key: r.HIDE
            }
        ],
        SET_STATUS: r
    },
    methods: {
        onLoad() {
            this.KE();
        },
        getModel() {
            this.recModel ||
                (this.recModel = new n({
                    data: {
                        ptk_rec_owner_status: this.tabKey
                    }
                }));
            return this.recModel;
        },
        KE() {
            var e = this.getModel();
            this.s({
                isLoading: true
            });
            return e
                .getNextPage()
                .then((e) => {
                    var { list: t, pageNumber: a, abort: s, originList: r = [] } = e;
                    s ||
                        this.s({
                            hasMore: r.length > 0,
                            listData: 1 === a ? t : this.listData.concat(t),
                            isLoading: false
                        });
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        },
        handleFocus() {
            this.s({
                isSearchStatus: true,
                showData: false
            });
        },
        handleSearch: (0, a._)(function (e) {
            var that = this;
            var { value: s = '' } = (0, a.g)(e);
            that.s({
                searchValue: s,
                showData: true
            });
            that.$showLoading({
                title: '加载中...'
            });
            var r = that.getModel();
            r.reset();
            r.updateRequestParams({
                data: {
                    ptk_rec_owner_status: s ? null : that.tabKey,
                    nickname_keyword: s
                }
            });
            return (0, a.f)(that.KE().catch(a.e), function () {
                that.$hideLoading();
            });
        }),
        changeTab: (0, a._)(function (e) {
            var that = this;
            var { key: s } = (0, a.g)(e);
            that.s({
                tabKey: s
            });
            that.$showLoading({
                title: '加载中...'
            });
            var r = that.getModel();
            r.reset();
            r.updateRequestParams({
                data: {
                    ptk_rec_owner_status: s
                }
            });
            return (0, a.f)(that.KE().catch(a.e), function () {
                that.$hideLoading();
            });
        }),
        KF(t) {
            var s;
            var i;
            var { index: n, setHide: o } = (0, a.g)(t);
            var { isMarkStar: u, userNo: c, isHide: h, effectRecStatus: d } = this.listData[n] || {};
            o
                ? ((s = h ? r.INIT : r.HIDE), (i = h ? '已展示团长，次日生效' : '已隐藏团长，次日生效'))
                : ((s = u ? r.INIT : r.MARK), (i = u ? '已取消星标，次日生效' : '已添加星标，次日生效'));
            this.$baseRequest({
                url: '/api/ktt_gateway/user_target_setting/set_ptk_rec_owner_status',
                method: 'POST',
                $c: true,
                data: {
                    target_user_no: c,
                    setting_rec_status: s
                }
            }).then(() => {
                this.$showToast({
                    title: i
                });
                this.s(e(e(e({}, 'listData[' + n + '].isMarkStar', s === r.MARK), 'listData[' + n + '].isHide', s === r.HIDE), 'listData[' + n + '].nextEffect', s !== d));
            });
        },
        Ib() {
            this.isSearchStatus
                ? (this.s({
                      isSearchStatus: false
                  }),
                  this.handleSearch())
                : (0, a.dy)();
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
page {
    background: #fff;
}
.byr {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.byr .bys {
    padding: 16rpx 24rpx !important;
}
.b91 {
    background: #fff;
    padding: 32rpx;
    position: relative;
}
.b91 .rr {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 20rpx;
}
.b91 .e1u {
    align-items: center;
    display: flex;
}
.b91 .e1u .dij {
    height: 84rpx;
    margin-right: 12rpx;
    width: 32rpx;
}
.b91 .e1u .b9t {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.b91 .e1u .b9t:first-child {
    margin-bottom: 26rpx;
}
.b91 .e1u .b9t text {
    color: #ff6722;
}
.b91 .ar7 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    color: #9c9c9c;
    display: flex;
    font-size: 32rpx;
    height: 80rpx;
    justify-content: center;
    margin-top: 24rpx;
    width: 686rpx;
}
.b91 .ar7 .epk {
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.e1v .ewv {
    background: #f5f5f5;
    height: 24rpx;
    width: 100%;
}
.e1v .do0 {
    position: -webkit-sticky;
    position: sticky;
    z-index: 11;
}
.e1v .tab-wrap {
    align-items: center;
    background: #fff;
    display: flex;
    justify-content: space-between;
    padding: 0 106rpx 0 76rpx;
}
.e1v .tab-wrap .tab-item {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
}
.e1v .tab-wrap .tab-item.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.e1v .tab-wrap .tab-item.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.e1v .gr {
    background: #fff9e4;
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.e1v .a30 {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.e1v .a30 .h {
    border-radius: 8rpx;
    height: 76rpx;
    width: 76rpx;
}
.e1v .a30 .btm {
    flex-grow: 1;
    margin-left: 24rpx;
}
.e1v .a30 .btm .ahj,
.e1v .a30 .btm .dl1 {
    align-items: center;
    display: flex;
}
.e1v .a30 .btm .dl1 {
    margin-top: 8rpx;
}
.e1v .a30 .btm .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 40rpx;
    max-width: 320rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.e1v .a30 .btm .abm {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    margin-left: 8rpx;
    padding: 0 8rpx;
}
.e1v .a30 .btm .gp {
    height: 28rpx;
    margin-left: 24rpx;
    width: 28rpx;
}
.e1v .a30 .btm .gp:first-child {
    margin-left: 0;
}
.e1v .a30 .btm .bbm {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 6rpx;
}
.e1v .a30 .b0t {
    height: 44rpx;
    margin-left: 40rpx;
    width: 44rpx;
}
.e1v .a30 .b0t.ety {
    margin-left: 0;
}
.e1w {
    background: #fff;
}
</style>
