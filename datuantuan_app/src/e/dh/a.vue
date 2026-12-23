<template>
    <view>
        <v class="recycle-view">
            <v class="v4" :style="'height: ' + totalHeight + 'px'"></v>
            <v class="item-size" style="position: absolute; z-index: 1; width: 100%; left: 0; top: 0; opacity: 0; visibility: hidden">
                <slot name="itemSize"></slot>
            </v>
            <v id="top-observer" :style="'position:absolute;left: 0;width: 100%;top: 0;height: ' + beforeHeight + 'px;'"></v>
            <v class="aqe" :style="'top: ' + beforeHeight + 'px;max-height: ' + (totalHeight - beforeHeight) + 'px;'">
                <slot></slot>
            </v>
            <v id="bottom-observer" :style="'position:absolute;left: 0;width: 100%;top: ' + endBeforeHeight + 'px;height: ' + (totalHeight - endBeforeHeight) + 'px'"></v>
            <v class="ac0" v-if="isLoading">
                <v class="aqg"></v>
                <v class="aqh">正在加载中...</v>
            </v>
            <v @tap.native="handleReloadList" class="aqf" v-else-if="loadMoreError">重新加载</v>
        </v>
    </view>
</template>

<script>
import a from '../bv/e';
var t = require('../../c');
(0, t.p)({
    tempData: {},
    context: void 0,
    listId: void 0,
    options: {
        multipleSlots: true
    },
    relations: {
        '../dg/a': {
            type: 'child',
            linked(t) {
                if (this.context) {
                    this.context.linkList(t);
                    if (this.context.checkNeedListSize(t.data.index)) {
                        uni.createSelectorQuery()
                            .in(t)
                            .select('.wx-recycle-item')
                            .boundingClientRect((e) => {
                                if (e) {
                                    this.context.setListSize(t, e.height);
                                }
                            })
                            .exec();
                    } else {
                        this.context.linkList(t);
                    }
                }
            },
            unlinked(t) {
                if (this.context) {
                    this.context.unLinkList(t);
                }
            }
        }
    },
    p: {
        batch: [
            2,
            false,
            function () {
                this.batchUpdate();
            }
        ]
    },
    d: {
        beforeHeight: 0,
        totalHeight: 0,
        isLoading: false,
        loadMoreError: false
    },
    m: {
        getData() {
            return Object.assign({}, this, this.tempData);
        },
        setTempData(e) {
            var { beforeHeight: i, isLoading: a, totalHeight: o, endBeforeHeight: n, loadMoreError: s, preLoading: r, afterLoading: d } = e;
            this.tempData || (this.tempData = {});
            Object.assign(
                this.tempData,
                (0, t.r)({
                    beforeHeight: i,
                    endBeforeHeight: n,
                    totalHeight: o,
                    isLoading: a,
                    loadMoreError: s,
                    preLoading: r,
                    afterLoading: d
                })
            );
        },
        init(t) {
            var { listId: e, context: i } = t;
            this.listId = e;
            this.context = i;
        },
        loadNextOriginPage() {
            this.setTempData({
                isLoading: true,
                loadMoreError: false
            });
            this.batchUpdate();
            this.t('loadMore', {
                listId: this.listId
            });
        },
        handleReloadList() {
            this.loadNextOriginPage();
        },
        batchUpdate: (0, t._)(function () {
            var that = this;
            return (0, t.d)(
                function () {
                    if (that.tempData && Object.keys(that.tempData).length) {
                        return (0, t.a8)(that.$setDataAsync(that.tempData));
                    }
                },
                function () {
                    that.tempData = {};
                }
            );
        })
    }
});
</script>
<style></style>
