<template>
    <view>
        <v @tap.native="lb" class="fv" v-if="total || (isB && collectionActivityNo && waitCopyMaterialNum)">
            <e useNew @onImpr="lc">
                <v class="fx">
                    <v class="fz">团员晒单</v>
                    <block v-if="total">
                        <v class="f0">({{ total }})</v>
                        <v class="f1">
                            查看全部
                            <v class="f2"></v>
                        </v>
                    </block>
                </v>
                <block v-if="showBody">
                    <v class="f3" v-if="total">
                        <v class="f4" v-for="(item, index) in postOrderList" :key="index">
                            <v class="f5">
                                <j externalClass="h" :src="item.userInfo.avatar"></j>
                                <v class="f6">
                                    <v class="j">{{ item.userInfo.nickName }}</v>
                                    <v class="d1">{{ item.commentTime }}</v>
                                </v>
                            </v>

                            <v class="d3">{{ item.commentsInfo.doc }}</v>
                        </v>
                    </v>
                    <v class="f_" v-else-if="isB && collectionActivityNo && waitCopyMaterialNum">
                        <v class="f-">暂无团员晒单，可选择复制{{ waitCopyMaterialNum }}条其他团员晒单(仅团长可见)</v>
                        <v class="ga">去复制</v>
                    </v>
                </block>
            </e>
        </v>
        <v @tap.native="le" class="fv" v-if="postPicList.length">
            <v class="fx fy">
                <v class="fz">精选晒图</v>
                <v class="f1">
                    查看全部
                    <v class="f2"></v>
                </v>
            </v>
            <v class="gd">
                <v class="ge" v-for="(item, index) in postPicList" :key="index">
                    <g externalClass="gf" mode="aspectFill" resizeWidth="246" :src="item.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON ? item.coverUrl : item.url"></g>

                    <v class="ea" v-if="img.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON"></v>
                </v>
            </v>
        </v>
        <e useNew :log="isB ? 9148477 : 9148475" v-if="labelList.length">
            <v class="fv fw">
                <v @tap.native="ld" class="fx fy">
                    <v class="fz">该团购所属团长主页晒单</v>
                    <v class="f1">
                        查看全部
                        <v class="f2"></v>
                    </v>
                </v>
                <v :class="'gb ' + ($isAcgTheme ? 'gc' : '')">
                    <v class="f9" v-for="(item, index) in labelList" :key="index">{{ item.labelName }} ({{ item.count }})</v>
                </v>
            </v>
        </e>
    </view>
</template>

<script>
import e from '../../e/b1/b';
import j from '../../e/b6/b';
import g from '../../e/bz/d';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../c');
var i = require('../$/a7');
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
        showBody: [2, true],
        captainUserNo: [0, '']
    },
    d: {
        displayLabelList: [],
        postOrderInfo: {},
        total: 0,
        waitCopyMaterialNum: 0,
        labelList: [],
        postOrderList: [],
        postPicList: [],
        feedsImgDisplayType: t.a0
    },
    m: {
        lb() {
            var { isB: i, waitCopyMaterialNum: e, collectionActivityNo: s } = this;
            this.$click({
                page_el_sn: i ? t.a1.postOrderBtnEle : 4863540
            });
            var a = i && s && e;
            this.$addNextShowCallback(() => {
                var { collectionActivityNo: t } = this;
                if (t) {
                    this.getCommentsList({
                        activityNo: t
                    });
                }
            });
            (0, t.O)({
                url: t.L.postList,
                params: {
                    collection_activity_no: s,
                    tab_key: a ? 'material' : null
                }
            });
        },
        getCommentsList: (0, t._)(function (e) {
            var { activityNo: s = '' } = e;
            var that = this;
            var { isB: o } = that;
            return (0, t.G)(
                (0, t.o)(
                    function () {
                        return (0, t.f)(
                            that.$baseRequest({
                                url: '/api/order_comments/user/comments_entry',
                                $s: true,
                                $c: true,
                                $e: true,
                                logFilter: t.a2,
                                data: {
                                    activityNo: s,
                                    showType: t.a3.MULTIPLE
                                }
                            }),
                            function (t) {
                                var { result: e } = t;
                                var {
                                    commentsList: s = [],
                                    total: l,
                                    waitCopyMaterialNum: r = 0,
                                    openCommentsMaterial: n = false,
                                    groupLabelList: c = [],
                                    groupShowUserEntryVo: m = {},
                                    commentsListV2: p,
                                    groupShowCommentsPicList: u
                                } = e;
                                var L = n ? r : 0;
                                var d = (null == m ? void 0 : m.labelList) || [];
                                var y = (p || []).slice(0, 2).map((t) => (0, i.f)(t, true));
                                that.s({
                                    displayLabelList: s[0] ? c : [],
                                    postOrderInfo: s[0] ? (0, i.f)(s[0], true) : null,
                                    total: l || 0,
                                    waitCopyMaterialNum: L,
                                    labelList: d,
                                    postOrderList: y,
                                    postPicList: (u || []).slice(0, 4).map((t) => t.commentsElementsInfo)
                                });
                                that.t('onShowPostOrder', {
                                    visible: !!(l || (o && L) || d.length)
                                });
                            }
                        );
                    },
                    function (t) {
                        that.$error({
                            e: t,
                            msg: 'get comments list fail'
                        });
                    }
                )
            );
        }),
        lc() {
            var { isB: i } = this;
            this.$impr({
                page_el_sn: i ? t.a1.postOrderBtnEle : 4863540
            });
        },
        ld() {
            var { captainUserNo: i, isB: e } = this;
            this.$click({
                page_el_sn: e ? 9148477 : 9148475
            });
            (0, t.O)({
                url: t.L.postList,
                params: {
                    owner_user_no: i
                }
            });
        },
        le() {
            var { collectionActivityNo: i } = this;
            (0, t.O)({
                url: t.L.postFeaturedImage,
                params: {
                    collection_activity_no: i
                }
            });
        }
    }
});
</script>
<style>
.fv {
    background: #fff;
    margin-top: 24rpx;
    width: 100%;
}
.fv.fw {
    padding-bottom: 32rpx;
}
.fv .fx {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
}
.fv .fx.fy {
    justify-content: space-between;
}
.fv .fx .fz {
    color: #151516;
    font-size: calc(32rpx * var(--ktt-font-scale, 1));
}
.fv .fx .f0 {
    color: #151516;
    flex-grow: 1;
    font-size: calc(30rpx * var(--ktt-font-scale, 1));
    margin-right: 4rpx;
}
.fv .fx .f1 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: flex-end;
}
.fv .fx .f1 .f2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    margin-left: 8rpx;
    width: 22rpx;
}
.fv .f3 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.fv .f3 .f4 {
    margin: 0 auto;
    padding: 24rpx 0;
    width: 686rpx;
}
.fv .f3 .f4:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.fv .f3 .f4 .f5 {
    align-items: center;
    display: flex;
}
.fv .f3 .f4 .f5 .h {
    border-radius: 8rpx;
    height: 64rpx;
    width: 64rpx;
}
.fv .f3 .f4 .f5 .f6 {
    margin-left: 16rpx;
}
.fv .f3 .f4 .f5 .f6 .j {
    color: #181818;
    font-size: 30rpx;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 560rpx;
}
.fv .f3 .f4 .f5 .f6 .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.fv .f3 .f4 .d3 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 46rpx;
    margin-top: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 100%;
    word-break: break-all;
}
.fv .f_ {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 0;
    width: 100%;
}
.fv .f_ .f- {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin-bottom: 24rpx;
    text-align: center;
}
.fv .f_ .ga {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    margin: 0 auto;
    width: 128rpx;
}
.fv .f_ .ga,
.fv .gb {
    align-items: center;
    display: flex;
}
.fv .gb {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    flex-wrap: wrap;
    max-height: 144rpx;
    overflow: hidden;
    padding: 8rpx 32rpx 0 16rpx;
}
.fv .gb.gc .f9 {
    background: rgba(123, 78, 255, 0.1) !important;
}
.fv .gb .f9 {
    background: rgba(7, 193, 96, 0.1);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 52rpx;
    margin-left: 16rpx;
    margin-top: 16rpx;
    padding: 0 16rpx;
}
.fv .gb .f9,
.fv .gd {
    align-items: center;
    display: flex;
}
.fv .gd {
    padding-bottom: 24rpx;
    padding-left: 32rpx;
}
.fv .gd .ge,
.fv .gd .gf {
    border-radius: 8rpx;
    height: 164rpx;
    width: 164rpx;
}
.fv .gd .ge {
    margin-right: 10rpx;
    position: relative;
}
.fv .gd .ge .ea {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0844.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 56rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 56rpx;
}
</style>
