<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团管理员"></el>
            <block v-if="groupAdminListTemp.length">
                <v class="be5">
                    <v class="sticky-area" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                        <v class="t7">
                            <eg @onSearch="handleSearch" exClsSearchClass="ar4" placeholder="搜索微信昵称/备注" placeholderStyle="color: #9C9C9C" :searchValue="searchText"></eg>
                        </v>
                    </v>
                    <block v-if="groupAdminList.length">
                        <v class="list-container">
                            <v class="ack" v-for="(item, index) in groupAdminList" :key="index">
                                <v class="d7n">
                                    <j externalClass="h" :src="item.avatar"></j>
                                    <v class="abm d7o" v-if="item.isCaptain">团长</v>
                                    <v class="abm d7p" v-else-if="item.isAdmin">管理员</v>
                                    <v class="abm d7q" v-else-if="item.isGroupAdmin">团管理员</v>
                                </v>

                                <v class="d7r">
                                    <v class="j2 rt">{{ ownSellRecord.nickname }}</v>
                                    <v class="d7s rt" v-if="item.recentVisitStr">
                                        {{ item.recentVisitStr }}前{{ item.activeText || '查看' }}{{ item.recentVisitActivityName || '' }}
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v class="lq">团管理员可以帮助您管理本团，有且只有本团的管理权限</v>
                    </block>
                    <v class="tt" v-else>
                        <a src="/static/packageCreate/pages/groupAdminList/wx/ed1f.png" vClass="bl4"></a>
                        <v class="lq">暂无数据</v>
                    </v>
                </v>
                <t :deltaHeight="162"></t>
                <v class="dt1" v-if="!$isGroupAdmin">
                    <e @onImpr="handleBtnsImpr">
                        <v class="ha">
                            <v @tap.native="gotoGroupAdminSetting" class="agb btn">设置团管理员</v>
                            <button plain class="gx btn" openType="share" v-if="isEdit && !noTicket">邀请团管理员</button>
                            <v @tap.native="handleInviteWithoutAuth" class="gx btn b" v-else>邀请团管理员</v>
                        </v>
                    </e>
                    <t></t>
                </v>
            </block>
            <v class="d7t" v-else>
                <v class="tt">
                    <bw hintText="" type="search">
                        <v class="t">暂未设置团管理员</v>
                        <v class="lq">团管理员可帮助您管理本团，有且只有本团的管理权限</v>
                        <e @onImpr="handleBtnsImpr" v-if="!$isGroupAdmin">
                            <v @tap.native="gotoGroupAdminSetting" class="agb btn">设置团管理员</v>
                            <button plain class="gx btn" openType="share" v-if="isEdit && !noTicket">邀请团管理员</button>
                            <v @tap.native="handleInviteWithoutAuth" class="gx btn b" v-else>邀请团管理员</v>
                        </e>
                    </bw>
                </v>
            </v>
            <v class="d7u" v-if="showInviteToast">
                <a src="/static/packageCreate/pages/groupAdminList/wx/231a.png" vClass="d7v"></a>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var e = require('../../$/a5');
var a = require('../../c');
var r = 4778195;
var s = 4778194;
(0, e.p)({
    mixins: [i.hm, i.gf],
    pageProperties: a.cN,
    organizerInfo: {},
    data: {
        isEdit: false,
        shareTicketInfo: {},
        noTicket: true,
        groupAdminListTemp: [],
        groupAdminList: [],
        searchText: '',
        showInviteToast: false
    },
    onLoad(t) {
        this.setData({
            isEdit: !!t.collection_activity_no && !t.is_create_new
        });
        i.J.listen(98, (t) => {
            var { groupAdminList: e = [], organizerInfo: a } = t || {};
            e.forEach((t) => (t.nickname = t.nickname || t.nickName || t.userName));
            this.setData({
                groupAdminList: e,
                groupAdminListTemp: e
            });
            this.organizerInfo = a || {};
            this.getShareTicket();
            i.J.cancel(98);
        });
    },
    onUnload() {
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
        }
    },
    onShareAppMessage() {
        var { shareTicketInfo: e = {} } = this;
        var { ticket: a = '', imageUrl: r = '', shareText: s = '' } = e;
        var n = {
            imageUrl: r || (0, i.u)('wx/9e42'),
            title: s || this.organizerInfo.userName + '邀请你成为该团管理员~',
            path: i.L.activity,
            params: t(
                t({}, this.k()),
                {},
                {
                    collection_activity_no: this.$query.collection_activity_no,
                    user_no: this.$getCurrentProxyUserNo() || (0, i.ae)(),
                    ticket: a,
                    scene: 37
                }
            )
        };
        return i.gk.call(
            this,
            {},
            {
                scene: 37,
                shareinfo: n
            }
        );
    },
    handleSearch(t) {
        var { value: e = '' } = (0, i.g)(t);
        var a = e.trim();
        this.setData({
            searchText: a,
            groupAdminList: this.groupAdminListTemp.filter((t) => this.isUserMatched(t, a))
        });
    },
    handleInviteWithoutAuth() {
        this.$click({
            page_el_sn: r
        });
        var { isEdit: t, noTicket: e } = this;
        if (t) {
            if (e) {
                (0, i.h)({
                    title: '暂不支持分享，请稍后重试',
                    icon: 'none'
                });
            }
        } else {
            this.setData({
                showInviteToast: true
            });
            if (this.timeoutId) {
                clearTimeout(this.timeoutId);
            }
            this.timeoutId = setTimeout(() => {
                this.setData({
                    showInviteToast: false
                });
            }, 1500);
        }
    },
    handleBtnsImpr() {
        this.$impr({
            page_el_sn: r
        });
        this.$impr({
            page_el_sn: s
        });
    },
    gotoGroupAdminSetting() {
        this.$click({
            page_el_sn: s
        });
        var { collection_activity_no: t } = this.$query;
        i.J.trigger(98, {
            groupAdminList: this.groupAdminListTemp,
            organizerInfo: this.organizerInfo
        });
        (0, i.dz)({
            url: i.L.groupAdminSetting,
            params: {
                collection_activity_no: t
            }
        });
    },
    getShareTicket: (0, i._)(function () {
        var that = this;
        if (that.isEdit && !that.$isGroupAdmin) {
            return (0, i.f)(
                that
                    .$generalShareTicket({
                        data: {
                            shareScene: 37,
                            shareType: 0,
                            collectionActivityNo: that.$query.collection_activity_no
                        }
                    })
                    .catch(i.e),
                function (i) {
                    var e = (i || {}).result || {};
                    that.setData({
                        shareTicketInfo: e,
                        noTicket: !e.ticket
                    });
                }
            );
        }
    }),
    isUserMatched: (t, i) => (t.nickname || '').includes(i) || (t.remark || '').includes(i)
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
.btn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 90rpx;
    width: 340rpx;
}
.btn.b {
    opacity: 0.5;
}
.be5 .list-container {
    background-color: #fff;
}
.be5 .list-container .ack {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    margin: 0 24rpx;
    padding: 24rpx 0;
}
.be5 .list-container .ack .d7n {
    flex-shrink: 0;
    height: 84rpx;
    margin-right: 24rpx;
    position: relative;
    width: 84rpx;
}
.be5 .list-container .ack .d7n .h,
.be5 .list-container .ack .d7n image {
    border-radius: 8rpx;
    display: block;
    height: 100%;
    width: 100%;
}
.be5 .list-container .ack .d7n .abm {
    border-radius: 0 0 8rpx 8rpx;
    bottom: 0;
    color: #fff;
    font-size: 18rpx;
    height: 28rpx;
    left: 0;
    line-height: 28rpx;
    position: absolute;
    text-align: center;
    width: 100%;
}
.be5 .list-container .ack .d7n .abm.d7o,
.be5 .list-container .ack .d7n .abm.d7p {
    background-color: #ff6722;
}
.be5 .list-container .ack .d7n .abm.d7q {
    background-color: #fa9d3b;
}
.be5 .list-container .ack .d7r {
    display: flex;
    flex-flow: 1;
    flex-direction: column;
    justify-content: center;
    margin-top: -6rpx;
}
.be5 .list-container .ack .d7r .rt {
    max-width: 594rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.be5 .list-container .ack .d7r .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 48rpx;
}
.be5 .list-container .ack .d7r .d7s {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 32rpx;
    margin-top: 10rpx;
}
.be5 .lq {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 40rpx;
    padding: 24rpx;
}
.sticky-area {
    background-color: #fff;
    position: -webkit-sticky;
    position: sticky;
    z-index: 1;
}
.sticky-area .t7 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.sticky-area .t7 .ar4 {
    line-height: 80rpx;
    padding: 16rpx 24rpx;
}
.dt1 {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
}
.dt1 .ha {
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.dt1 .ha .agb {
    color: var(--theme-color-green, #07c160);
}
.dt1 .ha .agb,
.dt1 .ha .gx {
    border: 1px solid var(--theme-color-green, #07c160);
}
.dt1 .ha .gx {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.d7t {
    background-color: #fff;
    display: flex;
    flex-direction: column;
    height: 100vh;
    left: 0;
    line-height: 1;
    position: fixed;
    text-align: center;
    top: 0;
    width: 100vw;
}
.d7t button,
.d7t v,
.d7t view {
    margin-top: 32rpx;
}
.d7t .bl4 {
    display: block;
    height: 260rpx;
    width: 260rpx;
}
.d7t .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.d7t .lq {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    width: 494rpx;
}
.d7t .agb {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.d7t .gx {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.d7u {
    left: 50%;
    position: fixed;
    top: 50%;
    transform: translate(-50%, -50%);
}
.d7u .d7v {
    display: block;
    height: 88rpx;
    width: 456rpx;
}
</style>
