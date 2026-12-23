<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="select" v-if="false">
            <v class="gu"></v>
        </block>
        <p slow @close="close" :show="show" title="请选择团购">
            <v class="tp" slot="body">
                <scroll-view scrollY class="scroll-container">
                    <s @loadMore="loadMore" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="#fff" noMoreText="没有更多了" :rootMargin="100">
                        <v class="tq">
                            <v @tap.native="handleClick($event, { item: defaultActivity })" class="tr" :data-item="defaultActivity" v-if="selectedTab === FILTER_TAB_MAP.ALL">
                                <v class="j2">全部团购</v>
                                <v v-if="!selectActivity.activityNo">
                                    <!-- parse <template is="select" data></template> -->
                                    <block name="select">
                                        <v class="gu"></v>
                                    </block>
                                </v>
                            </v>
                            <v @tap.native="handleClick($event, { item })" class="tr" :data-item="item" v-for="(item, index) in activityList" :key="index">
                                <v class="j2">
                                    <v class="l_">{{ item.displayType === DISPLAY_TYPE.mall ? '(店铺)' : '' }}{{ item.activityTitle }}</v>
                                    <v class="d1">{{ item.createAt }}发布</v>
                                </v>

                                <v v-if="item.activityNo === selectActivity.activityNo">
                                    <!-- parse <template is="select" data></template> -->
                                    <block name="select" v-if="false">
                                        <v class="gu"></v>
                                    </block>
                                </v>
                            </v>
                        </v>
                    </s>
                    <t></t>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import __wtu_imp_s from '../../e/b4/h/b';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var i = require('../../c');
var a = function (a) {
    if (void 0 === a) {
        a = {};
    }
    return t(
        t({}, a),
        {},
        {
            createAt: i.N.formatTime(a.activityCreatedAt / 1000, 'YYYY/MM/dd hh:mm')
        }
    );
};
(0, i.p)({
    p: {
        show: [2, false],
        selectActivity: [3, {}],
        onlySupplyChain: [2, false]
    },
    d: {
        DISPLAY_TYPE: i.bG,
        defaultActivity: {
            activityNo: '',
            activityTitle: '全部团购'
        },
        activityList: [],
        hasMore: false,
        isLoading: false
    },
    attached() {
        this.initData();
    },
    m: {
        move() {},
        close() {
            this.t('close');
        },
        _t8() {
            this.s({
                activityList: [],
                hasMore: false,
                isLoading: false
            });
            this.initData();
        },
        getListParams() {
            return t(
                {
                    pageNumber: this.pageNumber,
                    pageSize: 10
                },
                this.onlySupplyChain
                    ? {
                          onlyQuerySupplyChainAct: true,
                          queryType: -1
                      }
                    : {}
            );
        },
        initData: (0, i._)(function (t) {
            var { loading: e = false } = void 0 === t ? {} : t;
            var that = this;
            that.pageNumber = 1;
            that.s({
                isLoading: true
            });
            if (e) {
                (0, i.i)();
            }
            (0, i.cB)({
                data: that.getListParams(),
                noErrorToast: true
            })
                .then((t) => {
                    if (e) {
                        (0, i.j)();
                    }
                    var r = t && t.result;
                    var h = {
                        isLoading: false,
                        activityList: r.map(a)
                    };
                    r && r.length > 0 ? (that.pageNumber++, (h.hasMore = true)) : (h.hasMore = false);
                    that.s(h);
                })
                .catch((t) => {
                    if (e) {
                        (0, i.j)();
                    }
                    (0, i.h)({
                        title: t.erroMsg
                    });
                    that.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
            return (0, i.f)();
        }),
        loadMore() {
            var { isLoading: t } = this;
            t ||
                (this.s({
                    isLoading: true
                }),
                (0, i.cB)({
                    data: this.getListParams()
                })
                    .then((t) => {
                        var i = t && t.result;
                        var { activityList: e = [] } = this;
                        var s = {
                            isLoading: false
                        };
                        if (i && i.length > 0) {
                            this.pageNumber++;
                            var r = i.map(a);
                            s.activityList = e.concat(r);
                            s.hasMore = true;
                        } else {
                            s.hasMore = false;
                        }
                        this.s(s);
                    })
                    .catch(() => {
                        this.s({
                            isLoading: false,
                            hasMore: false
                        });
                    }));
        },
        handleClick(t) {
            var { item: a } = (0, i.g)(t);
            this.t('changeActivity', {
                activity: a
            });
            this.close();
        }
    }
});
</script>
<style>
.tp {
    background: #fff;
    overflow: hidden;
    width: 100%;
}
.tp .scroll-container {
    height: 50vh;
}
.tp .scroll-container .tq {
    padding-left: 32rpx;
}
.tp .tr {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: auto;
    justify-content: space-between;
    padding: 26rpx 0 28rpx;
}
.tp .tr .j2 .l_ {
    color: #151516;
    font-size: 32rpx;
    line-height: 44rpx;
    margin-bottom: 6rpx;
    max-width: 622rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.tp .tr .j2 .d1 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 36rpx;
}
.tp .tr .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 32rpx;
    width: 32rpx;
}
@import '@/packageToB/$/b6.css';
</style>
