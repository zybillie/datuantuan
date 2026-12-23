<template>
    <view>
        <e useNew @onImpr="lc" v-if="total || (isB && collectionActivityNo && waitCopyMaterialNum)">
            <v @tap.native="lb" class="fx">
                <v class="fz">团员晒单</v>
                <v class="hkp" v-if="postOrderInfo.commentsInfo.doc">“{{ postOrderInfo.commentsInfo.doc }}</v>
                <v class="hkq" v-if="postOrderInfo.commentsInfo.doc">”</v>
                <g lazyLoad externalClass="a0n" :resizeWidth="90" :src="postOrderInfo.commentsInfo.elementsInfo[0].url" v-if="postOrderInfo.commentsInfo.elementsInfo[0].url"></g>
                <v class="ev"></v>
            </v>
        </e>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../../../e/b1/b';
import g from '../../../../../e/bz/d';
import __wtu_imp_a from '../../../../../e/bv/e';
var t = require('../../../../../c');
var a = require('../../../../$/ar');
var e = require('../../../../$/a7');
(0, t.p)({
    p: {
        collectionActivityNo: [
            0,
            '',
            function (t) {
                if (t) {
                    this.getCommentsList({
                        activityNo: t
                    });
                }
            }
        ],
        isB: [2, false],
        loadCaptainInfoFinish: [
            2,
            false,
            function (t) {
                if (t) {
                    var { ownerUserNo: a } = this;
                    if (a && 'undefined' !== a) {
                        this.getCommentsList({
                            ownerUserNo: a
                        });
                    } else {
                        this.$infoByBatch({
                            msg: 'captain captainMessageBlock postOrderItem no ownerUserNo'
                        });
                    }
                }
            }
        ],
        ownerUserNo: [0, ''],
        total: [1, 0],
        waitCopyMaterialNum: [1, 0],
        postOrderInfo: [3, {}]
    },
    m: {
        lb() {
            var { isB: e, ownerUserNo: o, waitCopyMaterialNum: r, collectionActivityNo: i } = this;
            this.$click({
                page_el_sn: o ? a.c.postCardEntry : e ? t.a1.postOrderBtnEle : 4863540
            });
            var s = e && i && r;
            this.$addNextShowCallback(() => {
                var { ownerUserNo: t, collectionActivityNo: a } = this;
                if (t || a) {
                    this.getCommentsList({
                        ownerUserNo: t,
                        activityNo: a
                    });
                }
            });
            (0, t.O)({
                url: t.L.postList,
                params: {
                    collection_activity_no: i,
                    owner_user_no: o,
                    tab_key: s ? 'material' : null
                }
            });
        },
        getCommentsList: (0, t._)(function (a) {
            var { activityNo: o = '', ownerUserNo: r = '' } = a;
            var that = this;
            return (0, t.G)(
                (0, t.o)(function () {
                    return (0, t.f)(
                        that.$baseRequest({
                            url: '/api/order_comments/user/comments_entry',
                            $s: true,
                            $c: true,
                            $e: true,
                            logFilter: t.a2,
                            data: {
                                activityNo: o,
                                ownerUserNo: r,
                                showType: r ? t.a3.ALL : t.a3.MULTIPLE
                            }
                        }),
                        function (t) {
                            var { result: a } = t;
                            var { commentsList: o = [], total: r, waitCopyMaterialNum: s = 0, openCommentsMaterial: n = false } = a;
                            that.s({
                                postOrderInfo: o[0] ? (0, e.f)(o[0], true) : null,
                                total: r || 0,
                                waitCopyMaterialNum: n ? s : 0
                            });
                            that.t('cacheCompData', {
                                name: 'postOrderItem',
                                data: {
                                    total: that.total,
                                    waitCopyMaterialNum: that.waitCopyMaterialNum,
                                    postOrderInfo: that.postOrderInfo
                                }
                            });
                        }
                    );
                }, t.q)
            );
        }),
        lc() {
            var { isB: e, ownerUserNo: o } = this;
            this.$impr({
                page_el_sn: o ? a.c.postCard : e ? t.a1.postOrderBtnEle : 4863540
            });
        }
    }
});
</script>
<style>
.fx {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.fx .fz {
    color: #151516;
    font-size: 28rpx;
}
.fx .a0n {
    border-radius: 8rpx;
    height: 60rpx;
    margin-right: 8rpx;
    width: 60rpx;
}
.fx .hkp {
    flex: 1;
    margin-left: 40rpx;
    overflow: hidden;
    text-align: right;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 414rpx;
}
.fx .hkp,
.fx .hkq {
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
}
.fx .hkq {
    display: inline-block;
    margin-right: 12rpx;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 22rpx;
}
</style>
