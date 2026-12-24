<template>
    <view>
        <r style="display: contents">
            <el usePlace title="待审核帮卖"></el>
            <v :class="'esx ' + (groupList.length ? '' : 'esy')">
                <v class="bun">
                    <v class="byr">
                        <eg noBtn @onSearch="handleSearch" exClsSearchAreaClass="epl" exClsSearchClass="bys" placeholder="搜索帮卖团长昵称" placeholderStyle="color: #9C9C9C"></eg>
                    </v>
                    <v @tap.native="handleSetReview" class="bzx">
                        <a src="/static/packageHelpSell/pages/helpSellWaitReview/wx/cbff.png" vClass="b0t" :webp="false"></a>
                        <v class="ebv">
                            审核设置
                            <v class="gt" v-if="freqShowStore.showReviewTextToast">支持设置申请帮卖时展示我的帮卖门槛啦~快来试试</v>
                        </v>
                    </v>
                </v>
                <v class="tab-wrap">
                    <v @tap.native="changeTabType($event, { index })" class="tab-item" :data-index="index" v-for="(item, index) in TAB_LIST" :key="index">
                        <v :class="'a0o ' + (tabIndex === index ? 'ad4' : '')">{{ item.name }}</v>

                        <v class="ad6">
                            <v :class="'ad7 ad8 ' + (tabType === item.up ? 'ad9' : '')"></v>
                            <v :class="'ad7 ad_ ' + (tabType === item.down ? 'ad-' : '')"></v>
                        </v>
                    </v>
                </v>
                <s
                    @loadMore="queryRecHelpSell"
                    :hasMore="hasMore"
                    :loading="loading"
                    noMoreBgColor="transparent"
                    noMoreText="没有更多了～"
                    :rootMargin="200"
                    v-if="groupList.length"
                >
                    <of
                        @handleItem="handleItem"
                        @handlePass="handlePass"
                        @handleReject="handleReject"
                        :isSelected="selectMap[item]"
                        :item="groupMap[item]"
                        :showOperate="batchStep"
                        :showSelect="!batchStep"
                        v-for="(item, index) in groupList"
                        :key="index"
                    ></of>
                </s>
                <v class="aya" v-if="groupList.length">
                    <v class="gv" v-if="!batchStep">
                        <v @tap.native="handleSelectAll" class="db4">
                            <v :class="'vr ' + (allSelected ? 'es2' : '')"></v>
                            <v class="dsz">全选</v>
                        </v>
                        <v class="es0" v-if="selectList.length < BATCH_SIZE">
                            已选
                            <text>{{ selectList.length }}</text>
                            项
                        </v>
                        <v class="es0" v-else>
                            已选
                            <text>{{ selectList.length }}</text>
                            项，达到单次批量审核数量上限
                        </v>
                    </v>
                    <v class="jr">
                        <v @tap.native="handleBatchOp" class="btn" v-if="batchStep">批量通过/驳回</v>
                        <block v-else>
                            <v @tap.native="handleQuitBatch" class="es1">退出操作</v>
                            <v @tap.native="handleBatchModal($event, { type: REVIEW_STATUS.REJECT })" class="btn a39" :data-type="REVIEW_STATUS.REJECT">批量驳回</v>
                            <v @tap.native="handleBatchModal($event, { type: REVIEW_STATUS.PASS })" class="btn esz" :data-type="REVIEW_STATUS.PASS">批量通过</v>
                        </block>
                    </v>
                    <t></t>
                </v>
                <t></t>
            </v>
            <v class="tt" v-if="!groupList.length && !hasMore">
                <bw :hintText="searchValue ? '暂无数据' : '当前没有待审核团长'"></bw>
            </v>
            <p slow @close="handleCloseDialog" :show="showBatchDialog">
                <v class="es3" slot="body">
                    <v class="es4">
                        <v @tap.native="clearSelectData" class="es5">清空选择</v>
                        <v class="bk-">已选{{ selectList.length }}项</v>
                        <v @tap.native="handleCloseDialog" class="bq"></v>
                    </v>
                    <scroll-view scrollY class="arz" style="height: 862rpx">
                        <block v-if="selectList.length">
                            <of isSelected showSelect @handleItem="handleItem" :item="groupMap[item]" :showOperate="false" v-for="(item, index) in selectList" :key="index"></of>
                        </block>
                        <v class="es6" v-else>
                            <bw hintText="暂无数据"></bw>
                        </v>
                    </scroll-view>
                    <v class="lm">
                        <v @tap.native="submit" class="aa">
                            <text v-if="batchReviewFail">继续提交</text>
                            <text v-else>确认{{ reviewType === REVIEW_STATUS.PASS ? '通过' : '驳回' }}</text>
                        </v>
                    </v>
                    <t></t>
                </v>
            </p>
            <c @close="setDataBooleanChange($event, { path: 'rejectDialog.show' })" closeType="inner" data-path="rejectDialog.show" v-if="rejectDialog.show">
                <v class="es7">
                    <v class="t">为什么拒绝申请</v>
                    <v class="dl">您的建议将帮助帮卖团长更快地成长</v>
                    <v class="w">
                        <textarea
                            data-force-render
                            disableDefaultPadding
                            fixed
                            @blur="L"
                            @input="handleStandardBlur"
                            class="y"
                            data-maxlength="40"
                            data-path="rejectDialog.applyText"
                            placeholder="拒绝原因为选填，建议填写帮卖门槛要求或联系方式等，引导帮卖更快成长~"
                            placeholderStyle="color:#9C9C9C"
                            :value="rejectDialog.applyText"
                        ></textarea>
                        <v class="x">{{ rejectDialog.applyText.length }}/40</v>
                    </v>
                    <v class="z">
                        <v @tap.native="setDataBooleanChange($event, { path: 'rejectDialog.show' })" class="btn _" data-path="rejectDialog.show">再想想</v>
                        <v @tap.native="handleRejectConfirm" class="btn aa">确定拒绝</v>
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
var i = {
    MEB_NUM_UP: 1,
    MEB_NUM_DOWN: 2,
    ACTIVITY_UP: 3,
    ACTIVITY_DOWN: 4,
    FOLLOW_UP: 5,
    FOLLOW_DOWN: 6,
    TIME_UP: 7,
    TIME_DOWN: 8
};
var l = [
    {
        up: i.MEB_NUM_UP,
        down: i.MEB_NUM_DOWN,
        name: '团成员数',
        type: 'member',
        tracking: 4961982
    },
    {
        up: i.ACTIVITY_UP,
        down: i.ACTIVITY_DOWN,
        name: '开团次数',
        type: 'activity',
        tracking: 4961983
    },
    {
        up: i.FOLLOW_UP,
        down: i.FOLLOW_DOWN,
        name: '跟团人次',
        type: 'follow',
        tracking: 4961984
    },
    {
        up: i.TIME_UP,
        down: i.TIME_DOWN,
        name: '时间排序',
        type: 'time'
    }
];
var r = {
    PASS: 1,
    REJECT: 2
};
(0, a.p)({
    mixins: [t.gZ, t.hm, t.gl, t.gm],
    pageProperties: s.ar,
    pageNumber: 1,
    data: {
        TAB_TYPE: i,
        TAB_LIST: l,
        BATCH_SIZE: 50,
        REVIEW_STATUS: r,
        tabType: i.MEB_NUM_DOWN,
        tabIndex: 0,
        showBatchDialog: false,
        batchReviewFail: false,
        batchStep: true,
        searchValue: '',
        groupList: [],
        groupMap: {},
        selectList: [],
        selectMap: {},
        rejectDialog: {
            show: false,
            userNo: '',
            applyText: ''
        },
        freqShowStore: {
            showReviewTextToast: false
        },
        hasMore: true,
        allSelected: false
    },
    onLoad() {
        this.queryRecHelpSell();
        this.checkFrequencyShow('showReviewTextToast');
        this.getCloudStorage(76)
            .then((e) => {
                if (e) {
                    this.setData({
                        'rejectDialog.applyText': e
                    });
                }
            })
            .catch(t.e);
    },
    queryRecHelpSell: (0, t._)(function () {
        var that = this;
        var i = that.pageNumber;
        var { tabType: l, searchValue: r } = that;
        that.setData({
            loading: true
        });
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, s.X),
                        {},
                        {
                            data: {
                                page_number: i,
                                page_size: 50,
                                audit_status: 0,
                                keywords: r,
                                sort_type: l
                            }
                        }
                    )
                )
                .catch(t.e),
            function (e) {
                that.setData({
                    loading: false
                });
                if (e && e.result) {
                    that.pageNumber++;
                    var { groupList: s, groupMap: l } = that;
                    var { total: r, recommendHelpSellInfoVolist: c } = e.result;
                    var h = (c || []).map((e) => {
                        var { userNo: a, applyTime: s, followerCnt: i, activityCnt: r, followActivityCnt: c } = e;
                        e.time = (function (e) {
                            var a = Date.now();
                            var s = (0, t.dC)();
                            var i = (0, t.dA)((0, t.cX)(new Date(s)).year, 0, 1);
                            var l = (a - e) / 1000;
                            return e > s
                                ? l <= 60
                                    ? '刚刚'
                                    : (l = Math.ceil(l / 60)) <= 60
                                    ? l + '分钟前'
                                    : (l = Math.ceil(l / 60)) + '小时前'
                                : e > s - 86400000
                                ? '昨天'
                                : e > i
                                ? t.N.formatTime(Math.floor(e / 1000), 'M月d日')
                                : t.N.formatTime(Math.floor(e / 1000), 'YYYY年M月d日');
                        })(s);
                        e.followerCntStr = (0, t.fJ)(i);
                        e.activityCntStr = (0, t.fJ)(r);
                        e.followActivityCntStr = (0, t.fJ)(c);
                        l[a] = e;
                        return a;
                    });
                    that.setData({
                        groupList: 1 === i ? h : s.concat(h),
                        hasMore: h.length > 0,
                        total: r,
                        groupMap: l
                    });
                }
            }
        );
    }),
    handleBatchOp() {
        this.$click({
            page_el_sn: 5214675
        });
        this.setData({
            batchStep: false
        });
    },
    handleSearch(e) {
        this.$click({
            page_el_sn: 4961981
        });
        var { value: a } = (0, t.g)(e);
        this.setData({
            searchValue: a
        });
        this.pageNumber = 1;
        this.queryRecHelpSell();
    },
    handleBatchModal(e) {
        if (this.selectList.length) {
            var { type: a } = (0, t.g)(e);
            this.setData({
                showBatchDialog: true,
                reviewType: a
            });
            this.$click({
                page_el_sn: a === r.REJECT ? 4962314 : 4962313
            });
        } else {
            (0, t.h)({
                title: '请选择待审核团长'
            });
        }
    },
    handleCloseDialog() {
        this.setData({
            showBatchDialog: false,
            batchReviewFail: false
        });
    },
    changeTabType(e) {
        var { index: a } = (0, t.g)(e);
        var { tabIndex: s, tabType: i } = this;
        var r = l[a];
        var c = r.down;
        this.$click({
            page_el_sn: r.tracking
        });
        if (a === s) {
            c = i === r.up ? r.down : r.up;
        }
        this.setData({
            tabIndex: a,
            tabType: c
        });
        this.pageNumber = 1;
        this.queryRecHelpSell();
    },
    handleItem(e) {
        var { batchStep: a, selectMap: s, selectList: i } = this;
        if (!a) {
            var l;
            var { userNo: r } = e.detail;
            if (s[r]) {
                s[r] = false;
                l = i.filter((e) => e !== r);
            } else {
                if (i.length >= 50) {
                    return void (0, t.h)({
                        title: '单次审核最多50名团长'
                    });
                }
                s[r] = true;
                l = i.concat(r);
            }
            this.setData({
                selectMap: s,
                selectList: l
            });
        }
    },
    clearSelectData() {
        this.setData({
            selectList: [],
            selectMap: {}
        });
    },
    handlePass(e) {
        this.$click({
            page_el_sn: 4962050
        });
        var { userNo: a } = (0, t.g)(e);
        this.handleOneReview({
            userNo: a,
            type: r.PASS
        });
    },
    handleReject(e) {
        var { userNo: a } = (0, t.g)(e);
        this.$click({
            page_el_sn: 4962051
        });
        this.setData({
            'rejectDialog.show': true,
            'rejectDialog.isBatch': false,
            'rejectDialog.userNo': a
        });
    },
    handleRejectConfirm() {
        var { userNo: e, applyText: t, isBatch: a } = this.rejectDialog;
        var s = t.trim();
        a
            ? this.handleBatchAudit({
                  text: s
              })
            : this.handleOneReview({
                  userNo: e,
                  type: r.REJECT,
                  text: s
              });
    },
    handleOneReview: (0, t._)(function (a) {
        var { type: i, userNo: l, text: c } = a;
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, s.as),
                        {},
                        {
                            data: {
                                operate_type: i,
                                user_no: l,
                                refuse_reason: c || ''
                            }
                        }
                    )
                )
                .catch(t.e),
            function (e) {
                if (e && e.success) {
                    that.setCloudStorage({
                        scene: 76,
                        data: that.rejectDialog.applyText
                    }).catch(t.e);
                    (0, t.h)({
                        title: i === r.PASS ? '已通过' : '已拒绝'
                    });
                    var a = that.groupList.filter((e) => e !== l);
                    var s = that.selectList.filter((e) => e !== l);
                    var { selectMap: c } = that;
                    c[l] = false;
                    that.setData({
                        groupList: a,
                        selectList: s,
                        'rejectDialog.show': false,
                        selectMap: c
                    });
                }
            }
        );
    }),
    submit: (0, t._)(function () {
        var that = this;
        if (!that.isSubmiting) {
            var { selectList: a, reviewType: s } = that;
            if (a.length) {
                s === r.PASS
                    ? that.handleBatchAudit()
                    : that.setData({
                          'rejectDialog.show': true,
                          'rejectDialog.isBatch': true
                      });
                return (0, t.f)();
            }
            (0, t.h)({
                title: '请选择待审核团长'
            });
        }
    }),
    handleBatchAudit: (0, t._)(function (a) {
        var { text: i } = void 0 === a ? {} : a;
        var that = this;
        var { reviewType: c, selectList: h, selectMap: o, groupList: n } = that;
        that.isSubmiting = true;
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, s.at),
                        {},
                        {
                            data: {
                                user_no_list: h,
                                operate_type: c,
                                refuse_reason: i
                            }
                        }
                    )
                )
                .catch(t.e),
            function (e) {
                that.isSubmiting = false;
                if (e && e.success) {
                    var a = (0, t.k)(e, 'result.resultMap') || {};
                    var s = n.filter((e) => {
                        var t = a[e] && false === a[e].isSuccess;
                        return !o[e] || t;
                    });
                    var i = {};
                    var u = h.filter((e) => {
                        var t = a[e] && false === a[e].isSuccess;
                        if (t) {
                            i[e] = true;
                        }
                        return t;
                    });
                    var p = '审核成功';
                    var g = u.length;
                    if (g) {
                        p = '部分批量' + (c === r.PASS ? '通过' : '驳回') + '成功，有' + g + '项操作失败';
                    }
                    (0, t.h)({
                        title: p
                    });
                    that.setData({
                        groupList: s,
                        selectList: u,
                        selectMap: i,
                        showBatchDialog: !!g,
                        batchReviewFail: !!g,
                        'rejectDialog.show': false
                    });
                }
            }
        );
    }),
    handleSelectAll() {
        var { selectList: e, selectMap: a, groupList: s, allSelected: i } = this;
        if (i)
            this.setData({
                selectList: [],
                selectMap: {},
                allSelected: false
            });
        else if (e.length >= 50) {
            (0, t.h)({
                title: '单次审核最多50名团长'
            });
        } else {
            for (var l = 0; l < s.length; l++) {
                var r = s[l];
                if (!a[r]) {
                    if (e.length >= 50) {
                        (0, t.h)({
                            title: '单次审核最多50名团长'
                        });
                        break;
                    }
                    a[r] = true;
                    e.push(r);
                }
            }
            this.setData({
                selectList: e,
                selectMap: a,
                allSelected: true
            });
            this.$click({
                page_el_sn: 4962312
            });
        }
    },
    handleSetReview() {
        this.$click({
            page_el_sn: 4962311
        });
        this.hideFrequencyShow('showReviewTextToast');
        (0, t.O)({
            url: t.L.helpSellAutoCheck
        });
    },
    handleQuitBatch() {
        this.setData({
            batchStep: true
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
.esx {
    padding-bottom: 196rpx;
}
.esx.esy {
    padding-bottom: 0;
}
.esx .bun {
    align-items: center;
    background: #fff;
    display: flex;
}
.esx .bun .bys {
    padding: 16rpx 32rpx;
}
.esx .bun .epl {
    width: 482rpx;
}
.esx .bun .bzx {
    align-items: center;
    display: flex;
}
.esx .bun .b0t {
    height: 40rpx;
    width: 40rpx;
}
.esx .bun .ebv {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
    margin-left: 2rpx;
    position: relative;
}
.esx .bun .ebv .gt {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 4rpx;
    border-radius: 8rpx;
    bottom: -14rpx;
    color: #fff;
    font-size: 24rpx;
    padding: 8rpx 12rpx;
    position: absolute;
    right: 0;
    text-align: justify;
    transform: translateY(100%);
    width: 312rpx;
}
.esx .bun .ebv .gt::before {
    border-color: transparent transparent rgba(0, 0, 0, 0.8);
    border-style: solid;
    border-width: 0 12rpx 8rpx;
    content: '';
    height: 0;
    position: absolute;
    right: 52rpx;
    top: -8rpx;
    width: 0;
}
.esx .tab-wrap {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.esx .tab-wrap .tab-item {
    align-items: center;
    display: flex;
    flex-grow: 1;
    height: 80rpx;
    justify-content: center;
}
.esx .tab-wrap .a0o {
    color: #58595b;
    font-size: 28rpx;
}
.esx .tab-wrap .a0o.ad4 {
    color: var(--theme-color-green, #07c160);
}
.esx .tab-wrap .ad6 {
    margin-left: 8rpx;
}
.esx .tab-wrap .ad6 .ad7 {
    border-color: transparent;
    border-style: solid;
    border-width: 8rpx 7rpx;
}
.esx .tab-wrap .ad6 .ad7.ad8 {
    border-bottom-color: #ccc;
    border-top: none;
    margin-bottom: 4rpx;
}
.esx .tab-wrap .ad6 .ad7.ad9 {
    border-bottom-color: var(--theme-color-green, #07c160);
}
.esx .tab-wrap .ad6 .ad7.ad_ {
    border-bottom: none;
    border-top-color: #ccc;
}
.esx .tab-wrap .ad6 .ad7.ad- {
    border-top-color: var(--theme-color-green, #07c160);
}
.esx .aya {
    background: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.esx .aya .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.esx .aya .btn.a39 {
    background: #fff;
    border: 2rpx solid #07c160;
    color: var(--theme-color-green, #07c160);
    margin-left: 24rpx;
    width: 260rpx;
}
.esx .aya .btn.esz {
    background: var(--theme-color-green, #07c160);
    color: #fff;
    margin-left: 18rpx;
    width: 260rpx;
}
.esx .aya .gv {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 28rpx;
    height: 86rpx;
    line-height: 1;
    padding-left: 32rpx;
    width: 100%;
}
.esx .aya .gv,
.esx .aya .gv .db4 {
    align-items: center;
    display: flex;
}
.esx .aya .gv .db4 .dsz {
    margin-left: 16rpx;
}
.esx .aya .gv .es0 {
    margin-left: 32rpx;
}
.esx .aya .gv .es0 text {
    color: var(--theme-color-green, #07c160);
}
.esx .aya .jr {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx;
}
.esx .aya .jr .es1 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    padding: 24rpx 14rpx;
}
.vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/514a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.vr.es2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/651b.png.slim.png');
}
.es3 {
    background: #fff;
}
.es3 .es4 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 108rpx;
    justify-content: center;
    position: relative;
}
.es3 .es4 .es5 {
    color: #9c9c9c;
    font-size: 28rpx;
    height: 108rpx;
    left: 34rpx;
    line-height: 108rpx;
    position: absolute;
}
.es3 .es4 .bk- {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.es3 .es4 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx;
    height: 108rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 108rpx;
    z-index: 10;
}
.es3 .es6 {
    height: 862rpx;
    width: 100%;
}
.es3 .lm {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.es3 .lm .aa {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.es7 {
    background: #fff;
    border-radius: 16rpx;
    padding-top: 48rpx;
    width: 580rpx;
}
.es7 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 30rpx;
}
.es7 .dl,
.es7 .t {
    text-align: center;
}
.es7 .dl {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
}
.es7 .w {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    font-size: 30rpx;
    margin: 32rpx auto 48rpx;
    padding: 18rpx 24rpx 42rpx;
    position: relative;
    width: 516rpx;
}
.es7 .w .x {
    bottom: 16rpx;
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    position: absolute;
    right: 16rpx;
}
.es7 .y {
    color: #58595b;
    height: 158rpx;
    width: 100%;
}
.es7 .z {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    width: 100%;
}
.es7 .btn {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 34rpx;
    justify-content: center;
    line-height: 1;
    width: 50%;
}
.es7 .btn._ {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
}
.es7 .btn.aa {
    color: var(--theme-color-green, #07c160);
}
</style>
