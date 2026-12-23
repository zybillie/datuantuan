<template>
    <view>
        <r style="display: contents">
            <el usePlace title="选择供货团长"></el>
            <v class="etx">
                <eg @onSearch="handleSearchActivity" exClsSearchClass="bys" placeholder="搜索团长名称" placeholderStyle="color: #9C9C9C" :searchValue="nicknameKeyword"></eg>
                <v class="ad1">
                    <v @tap.native.stop.prevent="changeTab($event, { key: item.key })" class="tab-item" :data-key="item.key" v-for="(item, index) in tabList" :key="index">
                        <a :src="sortField === item.key ? item.activeIcon : item.icon" vClass="a0n" :webp="false"></a>

                        <v :class="'j2 ' + (sortField === item.key ? 'ad4' : '')">{{ item.name }}</v>
                    </v>
                </v>
                <e useNew @onImpr="listImpr">
                    <v class="list-container" v-if="supplyRecoList.length > 0 || mineHasMore">
                        <s @loadMore="IO" :hasMore="mineHasMore" :loading="mineLoading" noMoreText="" :rootMargin="0">
                            <v @tap.native="toggleSelect($event, { supplyInfo: item })" class="ack" :data-supply-info="item" v-for="(item, index) in supplyRecoList" :key="index">
                                <v class="d_h">
                                    <m :select="selectedMap[item.userNo]"></m>
                                </v>

                                <j externalClass="h" :src="item.avatar"></j>

                                <v class="ah-">
                                    <v class="ahj">
                                        <v class="esb">{{ item.nickName }}</v>
                                        <a src="wx/f4d9" vClass="ety" :webp="false" v-if="item.isMarkStar"></a>
                                    </v>
                                    <v class="etz">
                                        <v :class="'et0 ' + (sortField === SORT_FIELD.RATE ? 'et1' : '')" v-if="item.recCommissionRate">
                                            <a
                                                :src="sortField === SORT_FIELD.RATE ? SORT_ICON[SORT_FIELD.RATE].activeIcon : SORT_ICON[SORT_FIELD.RATE].icon"
                                                vClass="dk8"
                                                :webp="false"
                                            ></a>
                                            {{ item.recCommissionRate }}%
                                        </v>
                                        <v :class="'et0 ' + (sortField === SORT_FIELD.AMOUNT ? 'et1' : '')">
                                            <a
                                                :src="sortField === SORT_FIELD.AMOUNT ? SORT_ICON[SORT_FIELD.AMOUNT].activeIcon : SORT_ICON[SORT_FIELD.AMOUNT].icon"
                                                vClass="dk8"
                                                :webp="false"
                                            ></a>
                                            {{ item.totalCommission || 0 }}元
                                        </v>
                                        <v :class="'et0 ' + (sortField === SORT_FIELD.CNT ? 'et1' : '')" v-if="item.orderCnt">
                                            <a
                                                :src="sortField === SORT_FIELD.CNT ? SORT_ICON[SORT_FIELD.CNT].activeIcon : SORT_ICON[SORT_FIELD.CNT].icon"
                                                vClass="dk8"
                                                :webp="false"
                                            ></a>
                                            {{ item.orderCnt }}次
                                        </v>
                                    </v>
                                </v>

                                <v @tap.native.stop.prevent="handleToUserDetail($event, { user: item.userNo })" class="ev" :data-user="item.userNo"></v>
                            </v>
                        </s>
                        <t deltaHeight="138"></t>
                    </v>
                </e>
                <v class="et2">
                    <e useNew @onImpr="bottomImpr">
                        <v class="zt">
                            <v @tap.native="toggleSelectAll" class="bix">
                                <m :select="isSelectAll"></m>
                                <v style="margin-left: 16rpx">选择前{{ maxLen }}个</v>
                            </v>
                            <v class="bq_">
                                <v @tap.native="IM" class="btn et3" v-if="isEditGroup">确定</v>
                                <v @tap.native="IM" class="btn" v-else>补充推荐理由</v>
                            </v>
                        </v>
                    </e>
                    <t></t>
                </v>
            </v>
            <v class="tt" v-if="!supplyRecoList.length && !mineLoading && !mineHasMore">
                <bw hintText="暂无数据"></bw>
            </v>
            <eu newVersion @close="hideShare" :shareParams="shareParams" :shareTrackingInfo="shareTrackingInfo" :show="showSharePanel" :type="shareType"></eu>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../c');
(0, e.f_)({
    pageProperties: t.aA,
    data: {
        nicknameKeyword: '',
        maxLen: 20,
        supplyRecoList: [],
        mineLoading: true,
        mineHasMore: false,
        isSelectAll: false,
        currentSelectCount: 0,
        selectedMap: {},
        showSharePanel: false,
        shareType: '',
        shareParams: null,
        shareTrackingInfo: {
            share: 5545897,
            poster: 5545898
        },
        isEditGroup: false,
        isSelectSupply: false,
        SORT_FIELD: t.aB,
        SORT_ICON: t.aC,
        sortField: null,
        tabList: t.aD
    },
    initProperties: {
        userInfoMap: {},
        recSupplyModel: null
    },
    methods: {
        onLoad() {
            (0, e.g2)();
            this.h().then((t) => {
                var s = (0, e.eK)(t.nickName, 6);
                s = s === t.nickName ? s : s + '…';
                this.s({
                    curAvatar: t.avatar,
                    curName: t.nickName,
                    shortCurName: s
                });
            });
            this.$eventChannel.on(283, (e) => {
                var { isEditGroup: t = false, isSelectSupply: s = false, selectList: a } = e;
                var r = a.reduce((e, t) => {
                    var { userNo: s } = t;
                    this.userInfoMap[s] = t;
                    e[s] = true;
                    return e;
                }, {});
                this.s({
                    isEditGroup: t,
                    isSelectSupply: s,
                    selectedMap: r
                });
            });
            this.IO();
        },
        handleSearchActivity(t) {
            var { value: s } = (0, e.g)(t);
            var a = {
                nicknameKeyword: s,
                sortField: null
            };
            this.s(a);
            var r = this.IN();
            r.reset();
            r.updateRequestParams({
                data: a
            });
            this.IO();
        },
        toggleSelect(t) {
            this.$click({
                page_el_sn: 5545895
            });
            var { supplyInfo: s } = (0, e.g)(t);
            var { selectedMap: a, currentSelectCount: r, maxLen: i } = this;
            var l = !a[s.userNo];
            if (l && r >= i) {
                this.$showToast({
                    title: '最多选择' + i + '个'
                });
            } else {
                a[s.userNo] = l;
                var n = Object.keys(a).filter((e) => a[e]).length;
                this.s({
                    selectedMap: a,
                    currentSelectCount: n,
                    isSelectAll: n >= i
                });
            }
        },
        toggleSelectAll() {
            this.$click({
                page_el_sn: 5545883
            });
            var { selectedMap: e, currentSelectCount: t, supplyRecoList: s, maxLen: a } = this;
            if (t >= a) {
                this.s({
                    selectedMap: {},
                    currentSelectCount: 0,
                    isSelectAll: false
                });
            } else {
                var r = t;
                s.forEach((t) => {
                    if (!(r >= a)) {
                        var s = t.userNo;
                        e[s] || ((e[s] = true), (r += 1));
                    }
                });
                this.s({
                    selectedMap: e,
                    currentSelectCount: r,
                    isSelectAll: r >= a
                });
            }
        },
        onShareAppMessage(t) {
            var { type: s } = (0, e.g)(t);
            return this.$share({
                type: s
            });
        },
        hideShare() {
            this.s({
                showSharePanel: false,
                shareParams: null
            });
            (0, e.dy)();
        },
        IM() {
            var { selectedMap: t, isEditGroup: s, isSelectSupply: a } = this;
            var { is_from_circle: r = '' } = this.$query;
            var i =
                Object.keys(t)
                    .filter((e) => t[e])
                    .map((e) => {
                        var { userNo: t, avatar: s, nickName: a } = this.userInfoMap[e];
                        return {
                            userNo: t,
                            avatar: s,
                            nickName: a,
                            nickname: a
                        };
                    }) || [];
            i.length <= 0
                ? this.$showToast({
                      title: a ? '请选择供货团长' : '请选择要推荐的团长'
                  })
                : (this.$eventChannel.emitPromise(282, {
                      recOwnerUserInfos: i
                  }),
                  s
                      ? (0, e.dy)()
                      : (0, e.O)({
                            url: e.L.helpSellerBatchRecGroup,
                            params: {
                                is_from_circle: r
                            }
                        }));
        },
        listImpr() {
            this.$impr({
                page_el_sn: 5545894
            });
        },
        bottomImpr() {
            this.$impr({
                page_el_sn: 5545881
            });
        },
        IN() {
            this.recSupplyModel ||
                (this.recSupplyModel = new t.aE({
                    data: {
                        sortType: t.aF.DOWN
                    }
                }));
            return this.recSupplyModel;
        },
        IO() {
            var e = this.IN();
            this.s({
                mineLoading: true
            });
            e.getNextPage()
                .then((e) => {
                    var { list: t, pageNumber: s, abort: a, originList: r = [] } = e;
                    a ||
                        (this.s({
                            mineHasMore: r.length > 0,
                            supplyRecoList: 1 === s ? t : this.supplyRecoList.concat(t),
                            mineLoading: false
                        }),
                        null == t ||
                            t.forEach((e) => {
                                this.userInfoMap[e.userNo] = e;
                            }));
                })
                .catch(() => {
                    this.s({
                        mineLoading: false,
                        mineHasMore: false
                    });
                });
        },
        changeTab(t) {
            var { key: s } = (0, e.g)(t);
            this.s({
                sortField: s
            });
            var a = this.IN();
            a.reset();
            a.updateRequestParams({
                data: {
                    sortField: s
                }
            });
            this.IO();
        },
        handleToUserDetail(t) {
            var { user: s } = (0, e.g)(t);
            (0, e.O)({
                url: e.L.helpSellUserDetailToC,
                params: {
                    user_no: s
                }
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
page {
    background: #fff;
    height: 100vh;
}
.bys {
    padding: 16rpx 32rpx !important;
}
.ad1 {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    width: 100%;
}
.ad1,
.ad1 .tab-item {
    align-items: center;
    display: flex;
}
.ad1 .tab-item {
    height: 80rpx;
    justify-content: center;
    width: 250rpx;
}
.ad1 .tab-item .a0n {
    height: 28rpx;
    margin-right: 6rpx;
    width: 28rpx;
}
.ad1 .tab-item .j2 {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    margin-right: 8rpx;
}
.ad1 .tab-item .j2.ad4 {
    color: var(--theme-color-green, #07c160);
}
.etx .ack {
    align-items: flex-start;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx 88rpx 32rpx 32rpx;
    position: relative;
    width: 100%;
}
.etx .ack .d_h {
    margin-right: 24rpx;
    padding: 20rpx 0;
}
.etx .ack .h {
    border-radius: 8rpx;
    height: 76rpx;
    width: 76rpx;
}
.etx .ack .ah- {
    flex-grow: 1;
    margin-left: 24rpx;
    width: 100rpx;
}
.etx .ack .ah- .ahj {
    align-items: center;
    display: flex;
}
.etx .ack .ah- .ahj .ety {
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.etx .ack .ah- .esb {
    color: #151516;
    font-size: 30rpx;
    line-height: 40rpx;
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.etx .ack .ah- .etz {
    align-items: center;
    display: flex;
    margin-top: 8rpx;
}
.etx .ack .ah- .etz .et0 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 24rpx;
}
.etx .ack .ah- .etz .et0 .dk8 {
    height: 28rpx;
    margin-right: 6rpx;
    width: 28rpx;
}
.etx .ack .ah- .etz .et0.et1 {
    color: var(--theme-color-green, #07c160);
}
.etx .ack .ah- .etz .et0:first-child {
    margin-left: 0;
}
.etx .ack .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9eed.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 20rpx 40rpx;
    flex-shrink: 0;
    height: 100%;
    position: absolute;
    right: 0;
    top: 0;
    width: 88rpx;
}
.etx .et2 {
    background-color: #fff;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
}
.etx .et2 .zt {
    justify-content: space-between;
}
.etx .et2 .bix,
.etx .et2 .zt {
    align-items: center;
    display: flex;
}
.etx .et2 .bix {
    color: #58595b;
    font-size: 28rpx;
    justify-content: flex-start;
}
.etx .et2 .bq_ {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.etx .et2 .btn {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 456rpx;
}
.etx .et2 .btn.et3 {
    margin-left: 22rpx;
    position: relative;
    width: 262rpx;
}
</style>
