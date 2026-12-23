<template>
    <view>
        <r style="display: contents">
            <el :backgroundColor="backgroundColor" :showHeader="false" showHeaderTitleColor="#fff" :title="resourceName" titleColor="#fff"></el>
            <g externalClass="bwr" :externalStyle="'background-color:' + backgroundColor" :src="headImageUrl"></g>
            <s @loadMore="loadMore" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading" noMoreText="" :observerBgColor="backgroundColor" :rootMargin="300">
                <v class="b6j" :style="'background-color:' + backgroundColor" v-if="!pageLoading">
                    <v class="item-wrap" v-for="(item, index) in listData" :key="index">
                        <e useNew @onImpr="handleItemImpr($event, { goodsId: item.goodsId })" :data-goods-id="item.goodsId">
                            <vi bottomSize="small" :item="item" :ownerUserNo="ownerUserNo" :tracking="itemTracking" :type="type"></vi>
                        </e>
                    </v>
                </v>
            </s>
            <t :bgColor="backgroundColor" :deltaHeight="type === 'b' ? 140 : 0"></t>
            <v class="ha" v-if="type === 'b'">
                <v class="fi7">
                    <button @tap="rightNowShare" class="btn">一键分享</button>
                </v>
                <t></t>
            </v>
            <eu canShowShortLink externalLink newVersion supportPreview @close="hideShare" :externalLinkData="externalLinkData" :shareParams="shareParams" :show="showShare"></eu>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var r = require('../../$/a5');
var a = require('../../c');
require('../../../n/bh/a');
var o = {
    FIRST_ACCEPT: 0,
    ACCEPTED: 1,
    AUTO_ACCEPTED: 2
};
var t = {
    1: 'b',
    2: 'c'
};
var s = {
    RESOURCE_NO_EXIST: 53001,
    RESOURCE_NO_ONLINE: 53002
};
class i extends e.B {
    constructor() {
        super({
            requestConfig: {
                url: '/api/ktt_local_service/local_service_resource/query_goods_list',
                method: 'POST',
                $c: true,
                $s: true
            },
            pageSize: 20,
            pageNumberKey: 'offset',
            key: 'goodsId',
            initialPageNumber: 0,
            name: 'ResourceGoodsListModel'
        });
    }
    formatList(e) {
        var r;
        var o = null === (r = e.goodsList) || void 0 === r ? void 0 : r.map((e) => (0, a.j)(e));
        this.userRole = e.userRole;
        this.headImageUrl = e.headImageUrl;
        this.offset = e.offset;
        this.backgroundColor = e.backgroundColor;
        this.resourceName = e.resourceName;
        return o || [];
    }
}
(0, r.p)({
    pageProperties: a.W,
    withTicket: true,
    localInviteTicket: '',
    data: {
        tracking: a.X,
        loading: true,
        loadMoreError: false,
        hasMore: false,
        listData: [],
        type: 'c',
        ownerUserNo: '',
        pageLoading: true,
        showShare: false,
        shareParams: {},
        shareLoading: true,
        headImageUrl: '',
        backgroundColor: '',
        resourceName: '',
        itemTracking: {},
        externalLinkData: {
            scene: 14,
            params: {}
        }
    },
    resourceGoodsListModel: null,
    resourceSn: '',
    onLoad() {
        var { owner_user_no: r = '', resource_sn: a, local_service_resource_sn: o = '', ticket: t } = this.$query;
        this.resourceSn = a || o;
        var s = decodeURIComponent(r) || this.$getCurrentUserNo();
        if (!this.resourceSn || !s) {
            this.$showToast({
                title: '缺少必要参数，请稍后重试'
            });
            return (0, e.dy)();
        }
        this.localInviteTicket = this.$sceneTicket ? this.$sceneTicket : t;
        var { externalLinkData: i } = this;
        i.params.owner_user_no = s;
        i.params.resource_sn = this.resourceSn;
        this.setData({
            ownerUserNo: s,
            externalLinkData: i
        });
        this.initData();
    },
    acceptUserInvite: (0, e._)(function () {
        var that = this;
        var a = false;
        return (0, e.o)(
            function () {
                return (0, e.f)(
                    that.$baseRequest({
                        url: '/api/ktt_gateway/user/local_life/accept_follow_invite',
                        $c: true,
                        $e: true,
                        data: {
                            ticket: that.localInviteTicket
                        }
                    }),
                    function (e) {
                        if (null == e ? void 0 : e.result) {
                            var { isAccepted: r } = e.result;
                            a = Object.values(o).includes(r);
                        }
                        return a;
                    }
                );
            },
            function (r) {
                return (
                    400001 === r.errorCode ||
                    (0, e.f)(
                        (0, e.aj)({
                            title: r.errorMsg,
                            duration: 3000
                        }),
                        function () {
                            return a;
                        }
                    )
                );
            }
        );
    }),
    initData: (0, e._)(function () {
        var that = this;
        var a = true;
        return (0, e.d)(
            function () {
                if (that.localInviteTicket) {
                    return (0, e.f)(that.acceptUserInvite(), function (e) {
                        a = e;
                    });
                }
            },
            function () {
                a
                    ? that.loadMore()
                    : (0, e.bk)({
                          url: e.L.index
                      });
            }
        );
    }),
    getResourceGoodsListModel() {
        this.resourceGoodsListModel || (this.resourceGoodsListModel = new i());
        return this.resourceGoodsListModel;
    },
    loadMore: (0, e._)(function () {
        var that = this;
        var o = that.getResourceGoodsListModel();
        that.setData({
            loading: true,
            loadMoreError: false
        });
        var { ownerUserNo: i } = that;
        return (0, e.f)(
            o
                .getNextPage({
                    data: {
                        ownerUserNo: i,
                        resourceSn: that.resourceSn
                    }
                })
                .catch(
                    (0, e._)(function (a) {
                        return (0, e.d)(
                            function () {
                                if ([s.RESOURCE_NO_EXIST, s.RESOURCE_NO_ONLINE].includes(a.errorCode)) {
                                    return (0, e.f)(
                                        (0, e.aj)({
                                            title: '活动已结束',
                                            duration: 3000
                                        }),
                                        function () {
                                            i !== that.$getCurrentUserNo() && i
                                                ? (0, e.dz)({
                                                      url: e.L.captainLocalLivingGoods,
                                                      params: {
                                                          owner_user_no: i
                                                      }
                                                  })
                                                : (0, e.dz)({
                                                      url: e.L.localLivingGoodsLibrary
                                                  });
                                        }
                                    );
                                }
                                60001 === a.errorCode
                                    ? (0, e.bk)({
                                          url: e.L.index
                                      })
                                    : 60002 === a.errorCode &&
                                      (0, e.dz)({
                                          url: e.L.localLivingResourceLand,
                                          params: {
                                              resource_sn: that.resourceSn
                                          }
                                      });
                            },
                            function () {
                                that.setData({
                                    loading: false,
                                    hasMore: false,
                                    loadMoreError: true
                                });
                                return {
                                    abort: true
                                };
                            }
                        );
                    })
                ),
            function (e) {
                var { list: s = [], abort: i, hasMore: n } = e || {};
                if (
                    !i &&
                    ((o.pageNumber = o.offset || 0),
                    that.setData({
                        hasMore: n,
                        loading: false,
                        listData: that.listData.concat(s)
                    }),
                    that.pageLoading)
                ) {
                    if (!o.userRole) {
                        return that.$showToast({
                            title: '用户角色识别失败，请稍后重试'
                        });
                    }
                    var c = t[o.userRole];
                    that.setData({
                        pageLoading: false,
                        type: c,
                        itemTracking: {
                            goodsItem: 'b' === c ? a.X.bGoodsItem : a.X.cGoodsItem
                        },
                        headImageUrl: o.headImageUrl,
                        backgroundColor: o.backgroundColor,
                        resourceName: o.resourceName
                    });
                    if ('b' === that.type) {
                        that.prepareShare();
                    }
                }
            }
        );
    }),
    hideShare() {
        this.setData({
            showShare: false
        });
    },
    prepareShare: (0, e._)(function () {
        var that = this;
        that.setData({
            shareLoading: true
        });
        return (0, e.f)(
            that.$prepareShare(
                {
                    cardMsgFromServer: {
                        path: e.L.localLivingResourceLand,
                        shareScene: 105,
                        params: {
                            owner_user_no: that.$getCurrentUserNo(),
                            local_service_resource_sn: that.resourceSn,
                            paramsFromServer: ['ticket']
                        }
                    }
                },
                105
            ),
            function () {
                that.setData({
                    shareLoading: false
                });
            }
        );
    }),
    onShareAppMessage(r) {
        var a = (0, e.k)(r, 'from');
        return this.$share({
            type: 105,
            extUrlParams: {
                _x_ref_share_src: (0, e.k)(this, 'pageProperties.page_sn') + '_' + (a || 'sharePanel') + '_card'
            },
            defaultShareInfo: e.gx
        });
    },
    rightNowShare() {
        var { shareLoading: r } = this;
        r ||
            (this.setData({
                showShare: true,
                shareParams: {
                    path: e.L.localLivingResourceLand,
                    shareScene: 105,
                    params: {
                        owner_user_no: this.$getCurrentUserNo(),
                        _x_ref_share_src: (0, e.k)(this, 'pageProperties.page_sn') + '_sharePanel_poster',
                        local_service_resource_sn: this.resourceSn
                    },
                    multiShareParams: {
                        shareCard: (0, e.k)(this, '$shareInfoMessageMap.105')
                    }
                }
            }),
            this.$click({
                page_el_sn: a.X.bShareBtn
            }));
    },
    handleItemImpr(r) {
        var { goodsId: o } = (0, e.g)(r);
        var { type: t } = this;
        var s = 'b' === t ? a.X.bGoodsItem : a.X.cGoodsItem;
        this.$impr({
            page_el_sn: s,
            extParams: {
                goods_id: o
            }
        });
    }
});
</script>
<style>
.bwr {
    height: 440rpx;
    width: 100%;
}
.b6j {
    overflow: hidden;
    padding-top: 14rpx;
}
.b6j .item-wrap {
    border-radius: 8px;
    margin: 0 auto 16rpx;
    padding: 32rpx 24rpx;
    width: 702rpx;
}
.b6j .item-wrap,
.ha {
    background-color: #fff;
}
.ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.ha .fi7 {
    display: flex;
}
.ha .fi7 .btn {
    align-items: center;
    background: #ff6722;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-grow: 1;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
}
</style>
