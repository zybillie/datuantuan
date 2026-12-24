<template>
    <view>
        <p slow @close="close" :show="show" title="收款码筛选">
            <v class="hx1" slot="body">
                <scroll-view scrollY class="scroll-container">
                    <s @loadMore="loadList" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="#fff" noMoreText="" :rootMargin="200">
                        <v @tap.native="changeCode($event, { code: item })" class="fpj" :data-code="item" v-for="(item, index) in codeList" :key="index">
                            <v class="j2">
                                <v class="cr0">{{ item.codeName }}</v>
                                <v class="d6c" v-if="item.isDefault">默认</v>
                                <v class="hx2" v-if="item.disable">已停用</v>
                            </v>

                            <v v-if="selectedCode.codeNo === item.codeNo">
                                <v class="gu"></v>
                            </v>
                        </v>
                    </s>
                </scroll-view>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import __wtu_imp_s from '../../../../e/b4/h/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var a = require('../../../../c');
require('../../../../n/bh/a');
var t = require('../../../c');
var s = {
    codeNo: '',
    codeName: '全部收款码'
};
(0, a.p)({
    p: {
        show: [
            2,
            false,
            function (e) {
                if (e) {
                    this.firstInit || ((this.firstInit = true), this.loadList());
                }
            }
        ],
        selectedCode: [
            3,
            {
                codeNo: ''
            }
        ]
    },
    d: {
        hasMore: false,
        isLoading: false,
        codeList: []
    },
    attached() {
        this.pageNumber = 1;
    },
    m: {
        move() {},
        close() {
            this.t('close');
        },
        loadList: (0, a._)(function () {
            var that = this;
            var { isLoading: o } = that;
            o ||
                that.s({
                    isLoading: true
                });
            var r = {
                hasMore: false,
                isLoading: false
            };
            var c = 1 === that.pageNumber;
            return that
                .$baseRequest(
                    e(
                        e({}, t.c),
                        {},
                        {
                            data: {
                                pageSize: 10,
                                pageNo: that.pageNumber
                            }
                        }
                    )
                )
                .then((e) => {
                    var o = (0, a.k)(e, 'result.list') || [];
                    if (o && o.length) {
                        that.pageNumber++;
                        r.hasMore = true;
                        o = o.map(t.d);
                        var d = c ? [s, ...o] : that.codeList.concat(o);
                        r.codeList = d;
                    }
                    that.s(r);
                })
                .catch(() => {
                    that.s(r);
                });
        }),
        changeCode(e) {
            var { code: t } = (0, a.g)(e);
            var { selectedCode: s } = this;
            if (t.codeNo !== s.codeNo) {
                this.t('change', {
                    code: t
                });
                this.close();
            }
        }
    }
});
</script>
<style>
.hx1 {
    background: #fff;
    line-height: 1;
    overflow: hidden;
    width: 100%;
}
.hx1 .scroll-container {
    height: 50vh;
}
.hx1 .fpj {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.hx1 .fpj .j2 {
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 400;
}
.hx1 .fpj .j2 .cr0 {
    margin-right: 8rpx;
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.hx1 .fpj .j2 .hx2 {
    background: rgba(0, 0, 0, 0.08);
    color: #9c9c9c;
    padding: 4rpx 8rpx;
}
.hx1 .fpj .j2 .d6c,
.hx1 .fpj .j2 .hx2 {
    border-radius: 4rpx;
    flex-shrink: 0;
    font-size: 24rpx;
}
.hx1 .fpj .j2 .d6c {
    align-items: center;
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
    display: flex;
    height: 32rpx;
    justify-content: center;
    padding: 0 8rpx;
}
.hx1 .fpj .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7861.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 32rpx;
    width: 40rpx;
}
</style>
