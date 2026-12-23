<template>
    <view>
        <p show slow @close="handleClose" title="审核记录">
            <v class="b7-" slot="body">
                <scroll-view scrollY class="hjy">
                    <s @loadMore="agF" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200" v-if="recordList.length || hasMore">
                        <v class="cq2" v-for="(item, index) in recordList" :key="index">
                            <v class="kx">
                                审核结果：
                                <block v-if="item.updateStatus">
                                    <text v-if="item.updateStatus === UPDATE_STATUS.waiting">资质更新待提交</text>
                                    <text class="cxj" v-else-if="item.updateStatus === UPDATE_STATUS.auditing">资质更新审核中</text>
                                    <text class="hjz" v-else-if="item.updateStatus === UPDATE_STATUS.passed">资质更新审核通过</text>
                                    <text class="f51" v-else-if="item.updateStatus === UPDATE_STATUS.rejected">资质更新审核驳回</text>
                                </block>
                                <block v-else>
                                    <text class="cxj" v-if="item.certifiedStatus === CERTIFIED_STATUS.auditing">审核中</text>
                                    <text class="hjz" v-else-if="item.certifiedStatus === CERTIFIED_STATUS.passed">审核通过</text>
                                    <text class="f51" v-else-if="item.certifiedStatus === CERTIFIED_STATUS.rejected">审核驳回</text>
                                </block>
                            </v>

                            <v class="kx">提交时间：{{ item.submitAtStr }}</v>

                            <v class="kx">审核时间：{{ item.certifiedAtStr }}</v>

                            <v class="kx">
                                审核意见：
                                <text class="dl">{{ item.certifiedDetail || '无' }}</text>
                            </v>
                        </v>
                    </s>
                    <t deltaHeight="32"></t>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import s from '../../../../e/b4/h/b';
import t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var r = require('../../../c');
(0, e.p)({
    p: {
        brandUid: [1, 0]
    },
    d: {
        recordList: [],
        hasMore: false,
        isLoading: false,
        CERTIFIED_STATUS: r.C,
        UPDATE_STATUS: r.U
    },
    recordModel: null,
    lifetimes: {
        attached() {
            this.agF();
        }
    },
    m: {
        getModel() {
            this.recordModel || (this.recordModel = new r.R());
            return this.recordModel;
        },
        agF() {
            var { brandUid: e } = this;
            if (e) {
                var r = this.getModel();
                this.s({
                    isLoading: true
                });
                return r
                    .getNextPage({
                        data: {
                            brand_uid: e
                        }
                    })
                    .then((e) => {
                        var { abort: r, list: t = [], pageNumber: i, originList: s = [] } = e;
                        r ||
                            this.s({
                                recordList: (1 === i ? [] : this.recordList).concat(t),
                                hasMore: !!s.length,
                                isLoading: false
                            });
                    })
                    .catch(() => {
                        this.s({
                            hasMore: false,
                            isLoading: false
                        });
                    });
            }
        },
        handleClose() {
            this.t('close');
        }
    }
});
</script>
<style>
.b7- {
    background: #fff;
}
.b7- .hjy {
    height: 72vh;
    width: 100%;
}
.b7- .cq2 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    margin: 16rpx auto 0;
    padding: 24rpx;
    width: 686rpx;
}
.b7- .cq2:first-child {
    margin-top: 32rpx;
}
.b7- .cq2 .kx {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
}
.b7- .cq2 .kx:not(:first-child) {
    margin-top: 16rpx;
}
.b7- .cq2 .kx .dl {
    color: rgba(0, 0, 0, 0.8);
}
.b7- .cq2 .kx .f51 {
    color: #fa5151;
}
.b7- .cq2 .kx .hjz {
    color: var(--theme-color-green, #07c160);
}
.b7- .cq2 .kx .cxj {
    color: #ff9e1f;
}
</style>
