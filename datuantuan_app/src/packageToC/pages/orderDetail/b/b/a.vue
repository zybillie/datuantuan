<template>
    <view>
        <p show @close="closeDialog" title="操作记录">
            <v class="glm" slot="body">
                <scroll-view scrollY class="list-container">
                    <s @loadMore="loadListData" :hasMore="hasMore" :loading="loading" noMoreBgColor="#fff" noMoreText="" :rootMargin="100">
                        <v class="grl" v-for="(item, index) in logList" :key="index">
                            <v class="idl">
                                <v class="idm">{{ item.operationDesc }}</v>
                                <v class="a9u">{{ item.operationTime }}</v>
                            </v>

                            <v class="idn">
                                <v class="ido" v-if="item.subOperationList[0]">{{ item.subOperationList[0].operation }}</v>
                                <v class="b21" v-if="item.fromRemarkMediaList && item.fromRemarkMediaList.length > 0">
                                    <text class="lj"></text>
                                    <c_ :businessRemarkMediaList="item.fromRemarkMediaList"></c_>
                                </v>
                                <v class="ido" v-if="item.subOperationList[1]">{{ item.subOperationList[1].operation }}</v>
                                <v class="b21" v-if="item.endRemarkMediaList && item.endRemarkMediaList.length > 0">
                                    <c_ :businessRemarkMediaList="item.endRemarkMediaList"></c_>
                                </v>
                            </v>
                        </v>
                    </s>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import s from '../../../../../e/b4/h/b';
import p from '../../../../../e/b7/c';
import c_ from '../../../../../e/s/a';
import __wtu_imp_a from '../../../../../e/bv/e';
var e = require('../../../../../@babel/runtime/w');
var t = require('../../../../../c');
var a = (a) =>
    e(
        e({}, a),
        {},
        {
            operationDesc: '' + a.operatorNickName + a.operation,
            operationTime: t.N.formatTime(a.operateTime, 'YYYY/M/d hh:mm:ss')
        }
    );
(0, t.p)({
    p: {
        orderSn: [0, '']
    },
    d: {
        logList: [],
        loading: false,
        hasMore: false,
        ELEMENTS_INFO_TYPE: t.d4
    },
    firstInited: false,
    pageNumber: 1,
    attached() {
        this.firstInited = false;
        this.pageNumber = 1;
        this.loadListData();
    },
    m: {
        closeDialog() {
            this.t('onClose');
        },
        refresh() {
            this.pageNumber = 1;
            this.s(
                {
                    logList: []
                },
                () => {
                    this.loadListData();
                }
            );
        },
        loadListData() {
            var { loading: e } = this;
            if (!e) {
                this.s({
                    loading: true
                });
                var { logList: t, orderSn: i } = this;
                return this.$baseRequest({
                    url: '/api/order_remark/user/query_operate_log',
                    method: 'GET',
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    data: {
                        parentOrderSn: i,
                        pageNo: this.pageNumber,
                        pageSize: 10
                    }
                })
                    .then((e) => {
                        var { hasMore: i, operateLogList: r = [] } = (null == e ? void 0 : e.result) || {};
                        if (i) {
                            this.pageNumber++;
                        }
                        this.s(
                            {
                                logList: t.concat(r.map(a)),
                                hasMore: i,
                                loading: false
                            },
                            () => {
                                if (!this.firstInited) {
                                    this.firstInited = true;
                                    var e = r.length <= 0;
                                    this.t('onInit', e);
                                }
                            }
                        );
                    })
                    .catch(() => {
                        this.s({
                            loading: false,
                            hasMore: false
                        });
                    });
            }
        }
    }
});
</script>
<style>
.glm {
    background-color: #fff;
    color: #151516;
    height: 812rpx;
}
.glm .list-container {
    font-size: 28rpx;
    height: 732rpx;
    padding-left: 32rpx;
}
.glm .grl {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 28rpx 32rpx 28rpx 0;
}
.glm .grl:first-child {
    border-top: none;
}
.glm .grl .idl {
    display: flex;
    justify-content: space-between;
    line-height: 28rpx;
}
.glm .grl .idl .a9u {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 24rpx;
    margin-left: 32rpx;
    white-space: nowrap;
}
.glm .grl .idl .idm {
    color: #151516;
    font-size: 28rpx;
}
.glm .grl .idn {
    margin-top: 16rpx;
}
.glm .grl .idn .ido {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 10rpx;
    overflow: hidden;
}
.b21 {
    align-items: flex-start;
    display: flex;
}
</style>
