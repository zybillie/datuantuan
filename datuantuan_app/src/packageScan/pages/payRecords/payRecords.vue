<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="record-template" v-if="false">
            <v @tap.native.stop.prevent="handleRecordClick($event, { record: item })" class="fpd" :data-record="item">
                <v class="d5p">
                    <j externalClass="h" :src="item.avatar"></j>
                </v>
                <v class="fpe">
                    <v class="fpf">{{ item.nickName }}</v>
                    <v class="eyw">
                        <v class="alo">{{ item.dateTimeStr }}</v>
                        <v class="fpg">({{ item.codeName }})</v>
                    </v>
                </v>
                <v class="cml">+{{ item.orderAmount }}</v>
            </v>
        </block>
        <r style="display: contents">
            <el usePlace title="交易记录"></el>
            <v class="fqe" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                <v class="fqf" id="filter-condition-bar">
                    <v class="left">
                        <picker @change="changeSelectDate" :end="validEndDate" headerText="选择查询日期" mode="date" :value="currentFilterInfo.date">
                            <v class="fqg">
                                <v class="fqh">{{ currentFilterInfo.displayDate }}</v>
                                <v class="fqi"></v>
                            </v>
                        </picker>
                        <v class="b8c">
                            <v class="ddj">收入￥{{ currentFilterInfo.dayReceiveAmt }}</v>
                        </v>
                    </v>
                    <v @tap.native.stop.prevent="handleSelectCode" class="right">
                        <v class="cr0">{{ selectedCode.codeName }}</v>
                        <v class="fpn"></v>
                    </v>
                </v>
            </v>
            <v class="fqj">
                <v class="b8b">
                    <s
                        @loadMore="loadMoreRecord"
                        :hasMore="hasMoreRecord"
                        :loading="isLoading"
                        noMoreBgColor=""
                        :noMoreText="recordList.length > 0 ? '没有更多了' : ''"
                        :rootMargin="1000"
                        v-if="recordList.length"
                    >
                        <v class="enu">
                            <v class="l7" v-for="(item, index) in recordList" :key="index">
                                <v :class="'fqk ' + (index === 0 ? 'a6a' : '')" v-if="item.type">
                                    <v class="fql">
                                        <q2 @enter="handleDayEnter" @leave="handleDayLeave" :record="item" :topHeight="kttHeader.navBarHeightRpx"></q2>
                                    </v>
                                </v>

                                <!-- parse <template is="record-template" :data="{record:item}" v-else></template> -->
                                <block name="record-template" v-else>
                                    <v @tap.native.stop.prevent="handleRecordClick($event, { record: item })" class="fpd" :data-record="item">
                                        <v class="d5p">
                                            <j externalClass="h" :src="item.avatar"></j>
                                        </v>
                                        <v class="fpe">
                                            <v class="fpf">{{ item.nickName }}</v>
                                            <v class="eyw">
                                                <v class="alo">{{ item.dateTimeStr }}</v>
                                                <v class="fpg">({{ item.codeName }})</v>
                                            </v>
                                        </v>
                                        <v class="cml">+{{ item.orderAmount }}</v>
                                    </v>
                                </block>
                            </v>
                        </v>
                    </s>
                    <v class="tt" v-else>
                        <bw hintText="暂无交易记录" type="default"></bw>
                    </v>
                </v>
            </v>
            <q3 @change="changeSelectCode" @close="closeSelectCodePanel" :selectedCode="selectedCode" :show="showSelectCodePanel"></q3>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
require('../../../n/bh/a');
var i = require('../../c');
(0, a.p)({
    pageProperties: i.o,
    mixins: [t.gf],
    data: {
        currentFilterInfo: {
            displayDate: '',
            date: null,
            dayReceiveAmt: 0
        },
        selectedCode: {
            codeName: '全部收款码',
            codeNo: ''
        },
        showSelectCodePanel: false,
        fetchEndTime: null,
        recordList: []
    },
    onLoad() {
        var { code_no: e } = this.$query;
        if (e) {
            this.codeNo = e;
            var { selectedCode: t } = this;
            t.codeNo = e;
            this.setData({
                selectedCode: t
            });
            this.fetchCodeInfo();
        }
        this.dayRecordList = [];
        this.todayDate = (0, i.g)();
        this.setData({
            fetchEndTime: this.todayDate,
            validEndDate: (0, i.a)(this.todayDate, 'YYYY-MM-DD'),
            currentFilterInfo: {
                displayDate: (0, i.a)(this.todayDate),
                date: this.todayDate,
                dayReceiveAmt: 0
            }
        });
        this.initData();
    },
    initData() {
        this.dayRecordList = [];
        this.recordPageNumber = 1;
        this.setData({
            recordList: []
        });
        this.loadRecordList(true);
    },
    fetchCodeInfo() {
        this.$baseRequest(
            e(
                e({}, i.h),
                {},
                {
                    data: {
                        codeNo: this.codeNo
                    }
                }
            )
        ).then((e) => {
            if (e && e.result) {
                var { selectedCode: t } = this;
                t.codeName = e.result.codeName;
                this.setData({
                    selectedCode: t
                });
            }
        });
    },
    getListParams() {
        var { fetchEndTime: e, selectedCode: t, recordList: a } = this;
        var i = a[a.length - 1];
        return {
            endTime: e,
            payCode: t.codeNo,
            lastElementDate: i ? i.date : null
        };
    },
    loadMoreRecord() {
        this.loadRecordList();
    },
    loadRecordList(a) {
        if (a) {
            this.$showLoading();
        }
        var { isLoading: s } = this;
        s ||
            this.setData({
                isLoading: true
            });
        var r = {
            hasMoreRecord: false,
            isLoading: false
        };
        var d = 1 === this.recordPageNumber;
        return this.$baseRequest(
            e(
                e({}, i.r),
                {},
                {
                    data: e(
                        {
                            pageSize: 10,
                            pageNumber: this.recordPageNumber
                        },
                        this.getListParams()
                    )
                }
            )
        )
            .then((e) => {
                if (a) {
                    this.$hideLoading();
                }
                var s = (0, t.k)(e, 'result.flowElementVolist') || [];
                if (s && s.length) {
                    this.recordPageNumber++;
                    r.hasMoreRecord = true;
                    s = s.map(i.b);
                    var o = d ? s : this.recordList.concat(s);
                    r.recordList = o;
                } else {
                    if (d) {
                        r.recordList = [];
                    }
                }
                this.setData(r, () => {
                    if (d) {
                        this.updateFirstRecord();
                    }
                });
            })
            .catch(() => {
                if (a) {
                    this.$hideLoading();
                }
                this.setData(r);
            });
    },
    updateFirstRecord() {
        var { recordList: e } = this;
        if (e && e[0]) {
            var t = e[0];
            this.dayRecordList.push(t);
            this.setData({
                currentFilterInfo: t
            });
        }
    },
    handleDayLeave(e) {
        var { record: a } = (0, t.g)(e);
        if (this.dayRecordList.length > 0) {
            this.dayRecordList.pop();
            var i = this.dayRecordList[this.dayRecordList.length - 1];
            this.setData({
                currentFilterInfo: i
            });
        } else {
            this.setData({
                currentFilterInfo: a
            });
        }
    },
    handleDayEnter(e) {
        var { record: a } = (0, t.g)(e);
        if (this.dayRecordList) {
            this.dayRecordList.push(a);
        }
        this.setData({
            currentFilterInfo: a
        });
    },
    changeSelectDate(e) {
        this.$click({
            page_el_sn: 5290802
        });
        var { value: a } = (0, t.g)(e);
        if (a) {
            var s = (0, t.bW)(a + ' 23:59:59').getTime();
            this.setData(
                {
                    fetchEndTime: s,
                    recordList: [],
                    currentFilterInfo: {
                        displayDate: (0, i.a)(s),
                        date: s,
                        dayReceiveAmt: 0
                    }
                },
                () => {
                    uni.pageScrollTo(0);
                    this.initData();
                }
            );
        }
    },
    handleSelectCode() {
        this.setData({
            showSelectCodePanel: true
        });
    },
    changeSelectCode(e) {
        this.$click({
            page_el_sn: 5290803
        });
        var { currentFilterInfo: a } = this;
        var { code: i } = (0, t.g)(e);
        a.dayReceiveAmt = 0;
        this.setData(
            {
                selectedCode: i,
                recordList: [],
                currentFilterInfo: a
            },
            () => {
                uni.pageScrollTo(0);
                this.initData();
            }
        );
    },
    closeSelectCodePanel() {
        this.setData({
            showSelectCodePanel: false
        });
    },
    handleRecordClick(e) {
        this.$click({
            page_el_sn: 5290805
        });
        var { record: a } = (0, t.g)(e);
        (0, t.O)({
            url: t.L.payRecordDetail,
            params: {
                order_sn: a.orderSn
            }
        });
    }
});
</script>
<style>
page {
    position: relative;
}
.fqe {
    background-color: #fff;
    left: 0;
    line-height: 1;
    position: fixed;
    right: 0;
    width: 100%;
    z-index: 10;
}
.fqe .fqf {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 140rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.fqe .fqf .left {
    flex-shrink: 0;
    white-space: nowrap;
}
.fqe .fqf .left .fqg {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    margin-bottom: 20rpx;
}
.fqe .fqf .left .fqg .fqh {
    margin-right: 6rpx;
}
.fqe .fqf .left .fqg .fqi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0773.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 24rpx;
    width: 30rpx;
}
.fqe .fqf .left .b8c {
    color: #58595b;
    font-size: 24rpx;
}
.fqe .fqf .right {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    margin-left: 24rpx;
    overflow: hidden;
    white-space: nowrap;
}
.fqe .fqf .right .cr0 {
    margin-right: 4rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fqe .fqf .right .fpn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/424a.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 30rpx;
    width: 28rpx;
}
.fqj {
    line-height: 1;
    position: relative;
}
.fqj .b8b .l7 {
    background-color: #fff;
}
.fqj .tt {
    min-height: 480px;
    position: relative;
}
.fqk {
    margin-top: 24rpx;
    padding-bottom: 16rpx;
}
.fqk.a6a {
    margin-top: 0;
}
.fqk .fql {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 140rpx;
}
.fpd {
    align-items: center;
    display: flex;
    overflow: hidden;
    padding: 16rpx 32rpx 32rpx;
    white-space: nowrap;
}
.fpd .d5p {
    flex-shrink: 0;
    margin-right: 20rpx;
}
.fpd .d5p,
.fpd .d5p .h {
    border-radius: 8rpx;
    height: 80rpx;
    overflow: hidden;
    width: 80rpx;
}
.fpd .fpe {
    flex: 1;
    padding-top: 4rpx;
}
.fpd .fpe,
.fpd .fpe .fpf {
    overflow: hidden;
    white-space: nowrap;
}
.fpd .fpe .fpf {
    color: #151516;
    font-size: 28rpx;
    margin-bottom: 16rpx;
    text-overflow: ellipsis;
}
.fpd .fpe .eyw {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    overflow: hidden;
    white-space: nowrap;
}
.fpd .fpe .eyw .alo {
    margin-right: 6rpx;
}
.fpd .fpe .eyw .fpg {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fpd .cml {
    align-items: center;
    color: #151516;
    display: flex;
    flex-shrink: 0;
    font-family: ktt-number;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: center;
    margin-left: 14rpx;
}
@import '@/packageScan/pages/payRecords/payRecords.css';
</style>
