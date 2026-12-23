<template>
    <view>
        <r style="display: contents">
            <el usePlace title="已下单用户"></el>
            <e @onImpr="orderUserAnalysisImprLogger" observerClass="ca2">
                <v class="gl5">
                    <v @tap.native="switchTopTab($event, { type: USER_TYPE.NEW })" class="gl6" :data-type="USER_TYPE.NEW">
                        <v :class="'f37 ' + (selectedTab === USER_TYPE.NEW ? 'lz' : '')">新用户</v>
                    </v>
                    <v @tap.native="switchTopTab($event, { type: USER_TYPE.OLD })" class="gl6" :data-type="USER_TYPE.OLD">
                        <v :class="'f37 ' + (selectedTab === USER_TYPE.OLD ? 'lz' : '')">老用户</v>
                    </v>
                    <v @tap.native="switchTopTab($event, { type: USER_TYPE.RETURN })" class="gl6" :data-type="USER_TYPE.RETURN">
                        <v :class="'f37 ' + (selectedTab === USER_TYPE.RETURN ? 'lz' : '')">回流用户</v>
                    </v>
                </v>
            </e>
            <v class="gl7">
                <v class="gl8">{{ userDesc }}</v>
                <s @loadMore="getUsers" :hasMore="hasMore" :loading="pending" noMoreBgColor="transparent" noMoreText="" :rootMargin="200">
                    <v class="ack" v-for="(item, index) in userList" :key="index">
                        <bv :avatarUrl="item.avatar" externalClass="gl9" :userNo="item.userNo"></bv>

                        <v class="fgx">
                            <v class="ahj">
                                <v class="et">
                                    <text class="j2">{{ ownSellRecord.nickname }}</text>
                                    <v class="am0" v-if="item.remark">
                                        <text>(</text>
                                        <text class="am1">{{ item.remark }}</text>
                                        <text>)</text>
                                    </v>
                                </v>
                                <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                                <g
                                    @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })"
                                    :data-user-no="item.userNo"
                                    externalClass="adp"
                                    :src="imgUtil.getCDNImgURL('wx/100e')"
                                ></g>
                            </v>
                            <v class="dl">
                                <text v-if="item.visitCount">
                                    <text>{{ item.activityText }}</text>
                                    <text class="cld">{{ item.visitCount }}</text>
                                    <text>次</text>
                                </text>
                                <v class="fl" v-if="item.visitCount"></v>
                                <text>{{ item.formattedTime }}{{ item.activityText }}</text>
                            </v>
                        </v>
                    </v>
                </s>
            </v>
            <v class="tt" v-if="firstLoaded && !userList.length">
                <bw hintText="暂无数据" type="default"></bw>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var s = require('../../../c');
var t = require('../../$/a5');
var r = require('../../c');
var i = a(a(a({}, r.aO.NEW, '第一次参与跟团用户'), r.aO.OLD, '已多次参与跟团用户'), r.aO.RETURN, '上一次跟团在30天之前的用户');
(0, t.p)({
    pageProperties: r.aP,
    pullId: 1,
    data: {
        pending: false,
        hasMore: true,
        userList: [],
        USER_TYPE: r.aO,
        userDesc: i[r.aO.NEW],
        selectedTab: r.aO.NEW
    },
    onLoad() {
        var { collection_activity_no: e, type: a } = this.$query;
        var s = parseInt(a, 10);
        this.params = {
            type: s,
            collectionActivityNo: e
        };
        this.setData({
            userDesc: i[s],
            selectedTab: s
        });
        this.getUsers();
    },
    switchTopTab(e) {
        var { type: a } = (0, s.g)(e);
        this.pullId = 1;
        this.setData({
            hasMore: true,
            userDesc: i[a],
            selectedTab: a,
            firstLoaded: false
        });
        this.getUsers();
        this.orderUserAnalysisClickLogger(a);
    },
    getUsers: (0, s._)(function () {
        var that = this;
        if (that.pullId && !that.pending) {
            var { collectionActivityNo: t } = that.params || {};
            var { selectedTab: i } = that;
            return t && i
                ? (that.setData({
                      pending: true
                  }),
                  (0, s.f)(
                      that
                          .$baseRequest(
                              e(
                                  e({}, r.aR),
                                  {},
                                  {
                                      convertRequestToSnake: true,
                                      data: {
                                          type: i,
                                          activityNo: t,
                                          pullId: that.pullId,
                                          size: 10
                                      }
                                  }
                              )
                          )
                          .catch(s.e),
                      function (e) {
                          if (e) {
                              var { nxPullId: s, list: t } = e;
                              var i = 1 === that.pullId;
                              that.pullId = s;
                              var l = t.map(r.aQ);
                              that.setData({
                                  hasMore: !!s,
                                  userList: (i ? [] : that.userList).concat(l),
                                  pending: false,
                                  firstLoaded: true
                              });
                          } else {
                              that.setData({
                                  pending: false
                              });
                          }
                      }
                  ))
                : void 0;
        }
    }),
    getOrderUserAnalysisLogParams(e) {
        if (void 0 === e) {
            e = r.aO.NEW;
        }
        var a = 3432421;
        switch (e) {
            case r.aO.NEW:
                a = 3432452;
                break;
            case r.aO.OLD:
                a = 3432451;
                break;
            case r.aO.RETURN:
                a = 3432450;
        }
        return a;
    },
    orderUserAnalysisImprLogger() {
        var { USER_TYPE: e = {} } = this;
        Object.values(e).forEach((e) => {
            this.$impr({
                page_el_sn: this.getOrderUserAnalysisLogParams(e)
            });
        });
    },
    orderUserAnalysisClickLogger(e) {
        if (void 0 === e) {
            e = r.aO.NEW;
        }
        this.$click({
            page_el_sn: this.getOrderUserAnalysisLogParams(e)
        });
    },
    goToChat(e) {
        var { userNo: a } = (0, s.g)(e);
        (0, s.Y)({
            toUserNo: a
        });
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
    background-color: #fff;
}
.gl5 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
}
.gl5,
.gl5 .gl6 {
    align-items: center;
    display: flex;
}
.gl5 .gl6 {
    flex-basis: 33.3333%;
    flex-direction: column;
    height: 100%;
    justify-content: center;
}
.gl5 .gl6 .f37.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    height: 100%;
    line-height: 96rpx;
    position: relative;
}
.gl5 .gl6 .f37.lz:after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    display: block;
    height: 4rpx;
    position: absolute;
    width: 100%;
}
.gl7 .gl8 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    font-size: 26rpx;
    height: 74rpx;
    line-height: 74rpx;
    padding-left: 32rpx;
}
.gl7 .ack {
    align-items: center;
    display: flex;
    padding: 32rpx;
    position: relative;
}
.gl7 .ack::after {
    background: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    display: block;
    height: 1px;
    left: 32rpx;
    position: absolute;
    width: calc(100% - 32rpx);
}
.gl7 .ack .gl9 {
    height: 64rpx;
    width: 64rpx;
}
.gl7 .ack .gl9 image {
    border-radius: 8rpx;
    display: block;
    height: 100%;
    width: 100%;
}
.gl7 .ack .fgx {
    padding-left: 16rpx;
}
.gl7 .ack .fgx .ahj {
    align-items: center;
    display: flex;
    height: 28rpx;
}
.gl7 .ack .fgx .ahj .et {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
}
.gl7 .ack .fgx .ahj .et .j2 {
    line-height: 40rpx;
    max-width: 200rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gl7 .ack .fgx .ahj .et .am0 {
    align-items: center;
    display: flex;
}
.gl7 .ack .fgx .ahj .et .am0 .am1 {
    line-height: 40rpx;
    max-width: 200rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gl7 .ack .fgx .ahj .ado {
    background-repeat: no-repeat;
    background-size: contain;
    flex: none;
    height: 28rpx;
    margin-left: 8rpx;
    width: 50rpx;
}
.gl7 .ack .fgx .ahj .adp {
    display: block;
    height: 40rpx;
    margin-left: 12rpx;
    width: 40rpx;
}
.gl7 .ack .fgx .dl {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 24rpx;
    padding-top: 12rpx;
}
.gl7 .ack .fgx .dl .fl {
    background: rgba(0, 0, 0, 0.06);
    height: 20rpx;
    margin: 0 8rpx;
    width: 2rpx;
}
.gl7 .ack .fgx .dl .cld {
    color: #58595b;
}
.ca2 {
    opacity: 0;
    position: absolute;
    width: 1rpx !important;
}
</style>
