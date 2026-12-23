<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="listItem" v-if="false">
            <v class="ack">
                <v class="d5p">
                    <v class="hc3">
                        <v class="f1l" v-if="index === 0">
                            <v class="f1m"></v>
                        </v>
                        <v class="f1k" v-else></v>
                    </v>
                </v>
                <v class="cml">
                    <v class="a9s">
                        <v class="a9t">{{ item.operatorNickName }}{{ item.operation }}</v>
                        <v class="a9u" v-if="item.operateTimeStr">{{ item.operateTimeStr }}</v>
                    </v>
                    <v class="a9w" v-if="item.subOperationList.length > 0 || item.imageList.length > 0">
                        <v class="b7" v-if="item.subOperationList.length > 0">
                            <v v-for="(subOperation, index) in item.subOperationList" :key="index">{{ subOperation.operation }}</v>
                        </v>
                        <v class="a9x" v-if="item.imageList.length > 0">
                            <v
                                @tap.native="handleTapImg($event, { url, urlList: item.imageList })"
                                class="e9"
                                :data-url="url"
                                :data-url-list="item.imageList"
                                v-for="(url, index) in item.imageList"
                                :key="index"
                            >
                                <j externalClass="uz" mode="aspectFill" :src="url"></j>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </block>
        <v class="ict" v-if="operationList.length > 0">
            <v class="acj">
                <block v-for="(item, index) in operationList" :key="index">
                    <!-- parse <template is="listItem" :data="item:item,first:index===0,last:index===operationList.length-1" v-if="(!canFold)"></template> -->
                    <block name="listItem" v-if="!canFold">
                        <v class="ack">
                            <v class="d5p">
                                <v class="hc3">
                                    <v class="f1l" v-if="index === 0">
                                        <v class="f1m"></v>
                                    </v>
                                    <v class="f1k" v-else></v>
                                </v>
                            </v>
                            <v class="cml">
                                <v class="a9s">
                                    <v class="a9t">{{ item.operatorNickName }}{{ item.operation }}</v>
                                    <v class="a9u" v-if="item.operateTimeStr">{{ item.operateTimeStr }}</v>
                                </v>
                                <v class="a9w" v-if="item.subOperationList.length > 0 || item.imageList.length > 0">
                                    <v class="b7" v-if="item.subOperationList.length > 0">
                                        <v v-for="(subOperation, index) in item.subOperationList" :key="index">{{ subOperation.operation }}</v>
                                    </v>
                                    <v class="a9x" v-if="item.imageList.length > 0">
                                        <v
                                            @tap.native="handleTapImg($event, { url, urlList: item.imageList })"
                                            class="e9"
                                            :data-url="url"
                                            :data-url-list="item.imageList"
                                            v-for="(url, index) in item.imageList"
                                            :key="index"
                                        >
                                            <j externalClass="uz" mode="aspectFill" :src="url"></j>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </block>

                    <block v-else>
                        <!-- parse <template is="listItem" :data="item:item,first:index===0,last:index===0" v-if="isFold&&index===0"></template> -->
                        <block name="listItem" v-if="false" v-if="isFold && index === 0">
                            <v class="ack">
                                <v class="d5p">
                                    <v class="hc3">
                                        <v class="f1l" v-if="index === 0">
                                            <v class="f1m"></v>
                                        </v>
                                        <v class="f1k" v-else></v>
                                    </v>
                                </v>
                                <v class="cml">
                                    <v class="a9s">
                                        <v class="a9t">{{ item.operatorNickName }}{{ item.operation }}</v>
                                        <v class="a9u" v-if="item.operateTimeStr">{{ item.operateTimeStr }}</v>
                                    </v>
                                    <v class="a9w" v-if="item.subOperationList.length > 0 || item.imageList.length > 0">
                                        <v class="b7" v-if="item.subOperationList.length > 0">
                                            <v v-for="(subOperation, index) in item.subOperationList" :key="index">{{ subOperation.operation }}</v>
                                        </v>
                                        <v class="a9x" v-if="item.imageList.length > 0">
                                            <v
                                                @tap.native="handleTapImg($event, { url, urlList: item.imageList })"
                                                class="e9"
                                                :data-url="url"
                                                :data-url-list="item.imageList"
                                                v-for="(url, index) in item.imageList"
                                                :key="index"
                                            >
                                                <j externalClass="uz" mode="aspectFill" :src="url"></j>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="listItem" :data="item:item,first:index===0,last:index===operationList.length-1" v-else-if="(!isFold)"></template> -->
                        <block name="listItem" v-if="false" v-else-if="!isFold">
                            <v class="ack">
                                <v class="d5p">
                                    <v class="hc3">
                                        <v class="f1l" v-if="index === 0">
                                            <v class="f1m"></v>
                                        </v>
                                        <v class="f1k" v-else></v>
                                    </v>
                                </v>
                                <v class="cml">
                                    <v class="a9s">
                                        <v class="a9t">{{ item.operatorNickName }}{{ item.operation }}</v>
                                        <v class="a9u" v-if="item.operateTimeStr">{{ item.operateTimeStr }}</v>
                                    </v>
                                    <v class="a9w" v-if="item.subOperationList.length > 0 || item.imageList.length > 0">
                                        <v class="b7" v-if="item.subOperationList.length > 0">
                                            <v v-for="(subOperation, index) in item.subOperationList" :key="index">{{ subOperation.operation }}</v>
                                        </v>
                                        <v class="a9x" v-if="item.imageList.length > 0">
                                            <v
                                                @tap.native="handleTapImg($event, { url, urlList: item.imageList })"
                                                class="e9"
                                                :data-url="url"
                                                :data-url-list="item.imageList"
                                                v-for="(url, index) in item.imageList"
                                                :key="index"
                                            >
                                                <j externalClass="uz" mode="aspectFill" :src="url"></j>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </block>
                </block>
            </v>
            <v @tap.native.stop.prevent="uf" class="icu" v-if="canFold && operationList.length > 1">
                {{ isFold ? '展开' : '收起' }}
                <v :class="isFold ? 'hy' : 'x0'"></v>
            </v>
            <v class="s-" v-else></v>
        </v>
    </view>
</template>

<script>
import j from '../../../../../e/b6/b';
import __wtu_imp_a from '../../../../../e/bv/e';
var r = require('../../../../../@babel/runtime/w');
var e = require('../../../../../c');
require('../../../../../n/bh/a');
(0, e.p)({
    p: {
        isB: [2, false],
        canFold: [
            2,
            false,
            function (r) {
                if (r) {
                    this.s({
                        isFold: true
                    });
                } else {
                    this.s({
                        isFold: false
                    });
                }
            }
        ],
        orderSn: [0, ''],
        TRACKING_DATA: [3, {}]
    },
    d: {
        operationList: [],
        isFold: true
    },
    lifetimes: {},
    m: {
        getOperationList: (0, e._)(function () {
            var that = this;
            var { isB: t } = that;
            that.loadMoreMethod = t ? e.fk : e.fl;
            that.loadMoreParams = t
                ? {
                      page_size: 50,
                      page_number: 1
                  }
                : {};
            return (0, e.a8)(that.loadMoreList().catch((r) => {}));
        }),
        loadMoreList: (0, e._)(function () {
            var that = this;
            var { orderSn: i } = that;
            (0, e.i)();
            return (0, e.G)(
                (0, e.o)(
                    function () {
                        return (0, e.f)(
                            that.loadMoreMethod({
                                data: r(
                                    {
                                        parent_order_sn: i
                                    },
                                    that.loadMoreParams
                                )
                            }),
                            function (i) {
                                var a;
                                (0, e.j)();
                                if (i && i.result) {
                                    that.s({
                                        operationList:
                                            ((a = i.result),
                                            a.map((t) =>
                                                r(
                                                    r({}, t),
                                                    {},
                                                    {
                                                        operateTimeStr: e.N.formatTime(t.operateTime / 1000, 'YYYY/MM/dd hh:mm:ss')
                                                    }
                                                )
                                            ))
                                    });
                                }
                            }
                        );
                    },
                    function (r) {
                        (0, e.j)();
                        (0, e.h)({
                            title: r.errorMsg || '系统错误'
                        });
                    }
                )
            );
        }),
        handleTapImg(r) {
            var { url: t, urlList: i } = (0, e.g)(r);
            e.w.previewImage({
                current: t,
                urls: i
            });
        },
        uf() {
            var { isFold: r, canFold: e, TRACKING_DATA: t } = this;
            if (e) {
                if (null == t ? void 0 : t.EXPEND_HISTORY_BTN) {
                    this.$click({
                        page_el_sn: t.EXPEND_HISTORY_BTN
                    });
                }
                this.s({
                    isFold: !r
                });
            }
        }
    }
});
</script>
<style>
.ict {
    background-color: #fff;
}
.ict .s- {
    height: 32rpx;
    width: 100%;
}
.acj {
    padding: 32rpx 32rpx 0;
}
.acj .ack {
    color: #58595b;
    display: flex;
    position: relative;
}
.acj .ack .d5p {
    flex: none;
    margin-right: 24rpx;
}
.acj .ack .d5p,
.acj .ack .d5p .hc3 {
    display: flex;
    justify-content: center;
    width: 32rpx;
}
.acj .ack .d5p .hc3 {
    align-items: center;
    height: 32rpx;
}
.acj .ack .d5p .hc3 .f1k {
    background-color: #d8d8d8;
    border-radius: 50%;
    height: 20rpx;
    position: relative;
    width: 20rpx;
    z-index: 2;
}
.acj .ack .d5p .hc3 .f1l {
    align-items: center;
    background: #93e7bb;
    border-radius: 50%;
    display: flex;
    height: 32rpx;
    justify-content: center;
    position: relative;
    width: 32rpx;
    z-index: 2;
}
.acj .ack .d5p .hc3 .f1l .f1m {
    background: #07c160;
    border-radius: 50%;
    height: 20rpx;
    width: 20rpx;
}
.acj .ack .cml {
    flex-grow: 1;
    overflow: hidden;
}
.acj .ack .a9s .a9t {
    align-items: flex-start;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.acj .ack .a9s .a9u {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.acj .ack .a9w {
    margin-top: 16rpx;
}
.acj .ack .a9w .b7 {
    font-size: 26rpx;
    line-height: 38rpx;
    word-break: break-all;
}
.acj .ack .a9w .a9x {
    column-gap: 8rpx;
    display: flex;
    display: grid;
    flex-wrap: wrap;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 24rpx;
    row-gap: 8rpx;
}
.acj .ack .a9w .a9x .e9 {
    padding-bottom: 100%;
    position: relative;
    width: 100%;
}
.acj .ack .a9w .a9x .e9 .uz {
    border-radius: 4rpx;
    height: 100%;
    overflow: hidden;
    position: absolute;
    width: 100%;
}
.acj .ack:first-child {
    color: #151516;
}
.acj .ack:not(:last-child):before {
    background-color: #d8d8d8;
    content: '';
    height: 100%;
    left: 16rpx;
    position: absolute;
    top: 16rpx;
    transform: translateX(-50%);
    width: 2rpx;
}
.acj .ack:not(:last-child) .cml {
    padding-bottom: 68rpx;
}
.icu {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 1;
    padding: 24rpx 0 32rpx;
}
.icu .hy,
.icu .x0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/44d0.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.icu .x0 {
    transform: rotateZ(180deg);
}
@import '@/packageToB/pages/orderAfterSales/b/a/a.css';
</style>
