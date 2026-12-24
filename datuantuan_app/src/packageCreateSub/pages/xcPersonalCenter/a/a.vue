<template>
    <view>
        <v class="ch2">
            <nb @onFilter="handleFilter" @onSearch="handleSearch" :logs="logs" :userNo="userNo"></nb>
        </v>
        <bw :hintText="'未找到“' + keyWords + '”相关素材'" type="search" v-if="keyWords && !loading && !hasMore && !goodsList.length"></bw>
        <s @loadMore="loadMoreData" @onSearch="handleSearch" :hasMore="hasMore" :loading="loading" noMoreBgColor="#ffffff" v-else>
            <v class="abe" v-for="(item, goodsListIndex) in goodsList" :key="goodsListIndex">
                <nc externalClass="h" :src="avatar" width="84"></nc>

                <v @tap.native="handleToDetail($event, { id: item.id, log: '5605578' })" class="hrj" :data-id="item.id" data-log="5605578">
                    <v class="ef6 adg">
                        <v @tap.native.stop.prevent="goToShopHome" class="ait">{{ nickName }}</v>
                        <v class="qb" v-if="item.goodsInfo.maxPriceYuan">
                            <block v-if="item.goodsInfo.minPriceYuan === item.goodsInfo.maxPriceYuan">￥{{ item.goodsInfo.maxPriceYuan }}</block>
                            <block v-else>￥{{ item.goodsInfo.minPriceYuan }}-{{ item.goodsInfo.maxPriceYuan }}</block>
                        </v>
                        <v class="hrk" v-if="item.content">
                            <n :content="item.content" line="7"></n>
                        </v>
                    </v>
                    <nd :momentsResourceList="item.momentsResourceList"></nd>
                    <v class="ef6 hrl">
                        <v>{{ item.publishAtShowTime }}发布</v>
                        <v class="c5z">
                            <v
                                @tap.native.stop.prevent="handleTrans($event, { hasTrans: item.hasTrans, id: item.id, log: '5605574' })"
                                :class="'bm1 hrm ' + (item.hasTrans ? 'b' : '')"
                                :data-has-trans="item.hasTrans"
                                :data-id="item.id"
                                data-log="5605574"
                                v-if="!isSelf"
                            >
                                {{ item.hasTrans ? '已经转存' : '转存相册' }}
                            </v>
                            <v
                                @tap.native.stop.prevent="handleDownload($event, { index: goodsListIndex, log: '5605575' })"
                                class="bm1 hrn"
                                :data-index="goodsListIndex"
                                data-log="5605575"
                            >
                                保存图文
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </s>
    </view>
</template>

<script>
import s from '../../../../e/b4/h/b';
import nc from '../../../$/ci';
import n from '../../../../e/ee/a';
import bw from '../../../../e/b4/f/c';
import nd from '../../../b/b/a';
import nb from '../../../b/h/a';
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../@babel/runtime/a');
var e = require('../../../../c');
var t = require('../../../c');
(0, e.p)({
    b: [t.b, t.k, e.cd],
    p: {
        avatar: [0, ''],
        nickName: [0, ''],
        isSelf: [2, true],
        userNo: [0, '']
    },
    lifetimes: {
        detached() {
            e.J.cancel(37);
        }
    },
    m: {
        _overwriteGetExtModelData() {
            var { isSelf: a, userNo: e } = this;
            return a
                ? {}
                : {
                      userNo: e
                  };
        },
        handleToDetail(a) {
            var { id: t } = (0, e.g)(a);
            this.standardLogClick(a);
            e.J.cancel(37);
            e.J.listenOnce(37, () => {
                this.handleMomentTransSuccess(t);
            });
            (0, e.O)({
                url: e.L.xcMaterialDetail,
                params: {
                    moments_id: t
                }
            });
        },
        handleMomentTransSuccess(e) {
            var t = this.goodsList.findIndex((a) => a.id === e);
            if (t > -1) {
                this.s(a({}, 'goodsList[' + t + '].hasTrans', true));
            }
        },
        handleTrans(a) {
            var { id: t, hasTrans: s } = (0, e.g)(a);
            s ||
                (this.standardLogClick(a),
                this.handleMomentTrans(t).then((a) => {
                    if (a) {
                        this.handleMomentTransSuccess(t);
                    }
                }));
        },
        handleDownload: (0, e._)(function (a) {
            var that = this;
            var { index: s } = (0, e.g)(a);
            var { goodsList: n } = that;
            var { momentsResourceList: i, content: r } = n[s];
            that.standardLogClick(a);
            (0, e.P)({
                data: r
            });
            return (0, e.f)(that.handleMomentDownload(i).catch(e.e), function (a) {
                if (a) {
                    that.$showToast({
                        title: '文案已复制，图片已保存'
                    });
                }
            });
        })
    }
});
</script>
<style>
.ch2 {
    background-color: #fff;
}
.abe,
.ch2 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.abe {
    background: #fff;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    padding: 32rpx 0 32rpx 32rpx;
}
.abe .h {
    flex-grow: 0;
    flex-shrink: 0;
    margin-right: 16rpx;
    overflow: hidden;
}
.abe .hrj {
    flex: 1;
    width: 100rpx;
}
.abe .hrk {
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
}
.abe .ef6 {
    padding-right: 32rpx;
}
.abe .ef6.adg {
    margin-bottom: 16rpx;
}
.abe .ait {
    color: #576b95;
    font-size: 34rpx;
    font-weight: 500;
    height: 44rpx;
    line-height: 44rpx;
    margin-right: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.abe .qb {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 32rpx;
    font-weight: 700;
    height: 32rpx;
    line-height: 32rpx;
    margin-top: 16rpx;
}
.abe .hrl,
.abe .qb {
    align-items: center;
    display: flex;
}
.abe .hrl {
    color: #9c9c9c;
    font-size: 26rpx;
    justify-content: space-between;
    margin-top: 20rpx;
}
.abe .hrl .c5z {
    display: flex;
}
.abe .hrl .bm1 {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    height: 60rpx;
    margin-left: 16rpx;
    padding: 0 16rpx;
}
.abe .hrl .bm1.b {
    opacity: 0.5;
}
.abe .hrl .hrm {
    background-color: #fff;
    color: var(--theme-color-green, #07c160);
}
.abe .hrl .hrn {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
</style>
