<template>
    <view>
        <r style="display: contents">
            <el usePlace title="邀请推荐人"></el>
            <v class="aea" v-if="!isEmpty">
                <cq
                    backStyle="background-color: rgba(0,0,0,0.03);"
                    @onSearch="handleSearch"
                    customClass="no-margin-search"
                    placeholder="请输入团员昵称"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchValue"
                ></cq>
            </v>
            <v @tap.native="select($event, { idx: index })" class="exa" :data-idx="index" v-for="(item, index) in listData" :key="index">
                <v class="gn">
                    <v class="d_h">
                        <m :disabled="item.disabled" :select="item.select" v-if="isBatchInvite"></m>
                    </v>
                    <v class="h">
                        <j :src="item.avatar"></j>
                    </v>
                    <v class="ah-">
                        <v class="esb">
                            <v class="j2">{{ item.nickName }}</v>
                        </v>
                    </v>
                </v>

                <button @tap.stop.prevent="standardLogClick" class="btn" data-log="8223232" openType="share" v-if="!isBatchInvite">
                    <e useNew log="8223232">邀请TA</e>
                </button>
            </v>
            <bw :hintText="searchValue ? '暂无搜索结果' : '暂无可邀请团员'" :type="searchValue ? 'search' : 'default'" v-if="!listData.length && finishLoading"></bw>
            <t :deltaHeight="144"></t>
            <v class="ha" v-if="!isEmpty">
                <v @tap.native="handleBatchInvite" class="btn" v-if="!isBatchInvite">
                    <v class="t">批量邀请</v>
                    <v class="dl">通过小程序「消息」通知团员，每人1次/天</v>
                </v>
                <v class="eyq" v-else>
                    <v @tap.native="quitBatch" class="es1">退出操作</v>
                    <v @tap.native="handleShowInviteDialog" class="aim" :style="selectCnt === 0 ? 'opacity:0.5' : ''">邀请({{ selectCnt }})</v>
                </v>
                <t></t>
            </v>
            <e7 :pageSn="pageSn"></e7>
            <c @close="closeInviteDialog" closeType="inner" v-if="showInviteDialog">
                <v class="em0">
                    <v class="t">批量邀请团员</v>
                    <v class="dd">将通过小程序「消息」通知团员</v>
                    <v class="eyr">
                        <g lazyLoad externalClass="as-" :src="previewShareImg"></g>
                    </v>
                    <v @tap.native.stop.prevent="handleSendInvite($event, { log: '8223233' })" class="fp" data-log="8223233">
                        <e useNew log="8223233">发送邀请</e>
                    </v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var s = require('../../c');
var i = require('../../$/jb');
(0, a.p)({
    pageProperties: s.bi,
    mixins: [t.hh, t.hu],
    data: {
        listData: [],
        isBatchInvite: false,
        selectUserNoMap: {},
        finishLoading: false,
        searchValue: '',
        showInviteDialog: false,
        pageSn: s.bi.page_sn,
        shareMessage: {},
        userNoMap: {},
        selectCnt: 0,
        previewShareImg: ''
    },
    originListData: [],
    expireTime: 0,
    onLoad() {
        this.handleSendInvite = (0, t.bM)(this.handleSendInvite);
        this.initData();
        this.aC('facePopup');
    },
    initData() {
        this.initShare();
        this.queryPtkList();
        this.getBatchPreviewImg();
    },
    getBatchPreviewImg: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that.$generalShareTicket({
                data: {
                    shareType: 0,
                    shareScene: 106,
                    ownerUserNo: that.$getCurrentUserNo(),
                    params: {
                        chatCard: true
                    }
                }
            }),
            function (a) {
                that.setData({
                    previewShareImg: (0, t.k)(a, 'result.imageUrl')
                });
            }
        );
    }),
    initShare: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that.$prepareShare(
                {
                    cardMsgFromServer: {
                        shareScene: 106,
                        ownerUserNo: that.$getCurrentUserNo(),
                        path: t.L.captain,
                        params: {
                            user_no: that.$getCurrentUserNo(),
                            auto_show_recommend_help_sell_dialog: 1
                        }
                    }
                },
                106
            ),
            function (t) {
                var { nextMessage: a } = t;
                that.setData({
                    shareMessage: a
                });
            }
        );
    }),
    onShareAppMessage() {
        return this.$share({
            type: 106
        });
    },
    queryPtkList: (0, t._)(function () {
        var that = this;
        return (0, t.f)(that.$baseRequest(e({}, s.bj)).catch(t.e), function (e) {
            var { result: { userBaseInfoVolist: s = [] } = {}, success: i } = e || {};
            if (i) {
                that.originListData = s;
                var r = !s.length;
                var n = {
                    listData: s,
                    isEmpty: r,
                    finishLoading: true
                };
                if (!r) {
                    var h = Date.now();
                    var o = t.w.getStorageSync('131') || {};
                    var l = o.expireTime || 0;
                    var c = o.userNoMap || {};
                    that.expireTime = l;
                    if (l < h) {
                        c = {};
                        that.expireTime = 0;
                    }
                    n.userNoMap = c;
                    n.listData.forEach((e) => {
                        var { userNo: t } = e;
                        if (t && c[t]) {
                            e.disabled = true;
                        }
                    });
                }
                that.setData(n);
            }
        });
    }),
    handleBatchInvite() {
        var { listData: e, searchValue: t } = this;
        var a = '';
        var s = e.every((e) => e.disabled);
        if (!e.length && t) {
            a = '暂无搜索结果';
        } else {
            if (s) {
                a = '小程序消息已达邀请上限，每天最多邀20人，每人1次';
            }
        }
        if (a) {
            return this.$showToast({
                title: a
            });
        }
        this.setData({
            isBatchInvite: true
        });
    },
    quitBatch() {
        var { listData: e } = this;
        e.forEach((e) => {
            if (e.select) {
                e.select = false;
            }
        });
        this.setData({
            isBatchInvite: false,
            listData: e,
            selectUserNoMap: {},
            selectCnt: 0
        });
    },
    select(e) {
        var { isBatchInvite: a, listData: s, selectUserNoMap: i } = this;
        var { selectCnt: r } = this;
        if (a) {
            var { idx: n } = (0, t.g)(e);
            var h = s[n];
            h.disabled ||
                ((h.select = !h.select),
                h.userNo && (h.select ? (r++, (i[h.userNo] = 1)) : (delete i[h.userNo], r--)),
                this.setData({
                    listData: s,
                    selectUserNoMap: i,
                    selectCnt: r
                }));
        }
    },
    handleSearch(e) {
        var { value: a } = (0, t.g)(e);
        var s = this.originListData;
        if (a) {
            s = this.originListData.filter((e) => {
                var t;
                return null === (t = e.nickName) || void 0 === t ? void 0 : t.includes(a);
            });
        }
        this.setData({
            listData: s,
            searchValue: a
        });
    },
    handleShowInviteDialog() {
        var { selectUserNoMap: e, previewShareImg: a } = this;
        (0, t.aE)(e) ||
            (a
                ? this.setData({
                      showInviteDialog: true
                  })
                : this.handleSendInvite());
    },
    closeInviteDialog() {
        this.setData({
            showInviteDialog: false
        });
    },
    handleSendInvite: (0, t._)(function (a) {
        var that = this;
        if (a) {
            that.standardLogClick(a);
        }
        var { selectUserNoMap: r, userNoMap: n, listData: h } = that;
        if (!(0, t.aE)(r)) {
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, i.b),
                            {},
                            {
                                data: {
                                    scene: 1008,
                                    help_sell_user_no_list: Object.keys(r)
                                }
                            }
                        )
                    )
                    .catch((e) => {
                        that.$showToast({
                            title: e.error_msg || '发送失败，请重试'
                        });
                    }),
                function (e) {
                    var { success: a } = e || {};
                    if (a) {
                        that.$showToast({
                            title: '发送邀请成功'
                        });
                        h.forEach((e) => {
                            if (e.select) {
                                e.select = false;
                            }
                            if (e.userNo && r[e.userNo]) {
                                e.disabled = true;
                                n[e.userNo] = 1;
                            }
                        });
                        that.setData({
                            selectUserNoMap: {},
                            selectCnt: 0,
                            listData: h,
                            isBatchInvite: false,
                            showInviteDialog: false
                        });
                        var i = {
                            userNoMap: n,
                            expireTime: that.expireTime
                        };
                        if (0 === that.expireTime) {
                            i.expireTime = (0, t.dC)() + 86400000;
                        }
                        t.w.setStorageSync('131', i);
                    }
                }
            );
        }
        that.$showToast({
            title: '请选择推荐人'
        });
    })
});
</script>
<style>
.aea {
    padding: 16rpx 24rpx;
}
.aea,
.exa {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.exa {
    align-items: center;
    display: flex;
    height: 140rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.exa:last-of-type {
    border-bottom: none;
}
.exa .gn {
    align-items: center;
    display: flex;
    height: 76rpx;
    justify-content: flex-start;
}
.exa .gn .d_h {
    margin-right: 24rpx;
}
.exa .gn .h,
.exa .gn .h image {
    height: 76rpx;
    width: 76rpx;
}
.exa .gn .h image {
    border-radius: 8rpx;
}
.exa .gn .ah- {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-left: 16rpx;
}
.exa .gn .ah- .esb {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.exa .gn .ah- .esb .j2 {
    color: #151516;
    font-size: 30rpx;
    max-width: 406rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.exa .btn,
.exa .btn::after {
    border: none;
}
.exa .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 56rpx;
    justify-content: center;
    line-height: 56rpx;
    margin: 0;
    padding: 0 12rpx;
    width: 110rpx;
}
.ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.ha,
.ha .btn {
    background-color: #fff;
}
.ha .btn {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.502);
    border-radius: 4px;
    color: #07c160;
    color: #fff;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
}
.ha .btn .t {
    color: #07c160;
    font-size: 34rpx;
}
.ha .btn .dl {
    color: #9c9c9c;
    font-size: 20rpx;
    margin-top: 8rpx;
}
.ha .eyq {
    display: flex;
    justify-content: space-between;
}
.ha .eyq .aim,
.ha .eyq .es1 {
    border-radius: 4px;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 340rpx;
}
.ha .eyq .es1 {
    border: 1px solid rgba(7, 193, 96, 0.502);
    color: #07c160;
}
.ha .eyq .aim {
    background-color: #07c160;
    color: #fff;
}
.em0 {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 0;
    width: 580rpx;
}
.em0 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
}
.em0 .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 24rpx;
    text-align: center;
    width: 516rpx;
}
.em0 .eyr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b1e8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 542rpx;
    margin-top: 32rpx;
    position: relative;
    width: 500rpx;
}
.em0 .eyr .as- {
    height: 312rpx;
    left: 76rpx;
    position: absolute;
    top: 112rpx;
    width: 312rpx;
}
.em0 .fp {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 48rpx;
    text-align: center;
    width: 516rpx;
}
</style>
