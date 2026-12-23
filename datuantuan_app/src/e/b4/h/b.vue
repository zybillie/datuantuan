<template>
    <view>
        <v :class="'but ' + (useNewObserver ? (topLoadMore ? 'buv' : 'buu') : '')" :style="styles">
            <v id="infinite-content" v-if="!topLoadMore">
                <slot></slot>
            </v>
            <v class="buw" v-if="hasMore && loading && !(triggerLock || loadMoreError)">
                <view class="ac0" v-if="loading">
                    <v class="aqg"></v>
                    <v class="aqh">正在加载中...</v>
                </view>
            </v>
            <v class="bux ex-cls-no-more-class" :style="'background-color: ' + noMoreBgColor" v-if="noMoreText && !hasMore && !(triggerLock || loadMoreError)">{{ noMoreText }}</v>
            <v class="infiniteList-observer" :style="'background-color: ' + observerBgColor"></v>
            <v class="buy" v-if="triggerLock || loadMoreError">
                <v @tap.native="handleReloadList" class="aqf">重新加载</v>
            </v>
            <v id="infinite-content" v-if="topLoadMore">
                <slot></slot>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../bv/e';
(0, require('../../../c').dY)({
    externalClasses: ['ex-cls-no-more-class'],
    options: {
        virtualHost: true
    },
    properties: {
        rootMargin: {
            type: Number,
            value: 0
        },
        styles: {
            type: String,
            value: ''
        },
        topLoadMore: {
            type: Boolean,
            value: false
        },
        hasMore: {
            type: Boolean,
            value: true,
            observer(e) {
                this.sameComponentHeightAppearCnt = 0;
                this.checkInfiniteContentHeight();
                e ||
                    this.setData({
                        triggerLock: false
                    });
            }
        },
        loading: {
            type: Boolean,
            value: false
        },
        reload: {
            type: Boolean,
            value: false
        },
        noMoreText: {
            type: String,
            value: '已经没有更多了'
        },
        noMoreBgColor: {
            type: String,
            value: '#f0f0f0'
        },
        observerBgColor: {
            type: String,
            value: 'transparent'
        },
        loadMoreError: {
            type: Boolean,
            value: false
        },
        useNewObserver: {
            type: Boolean,
            value: false
        }
    },
    data: {
        triggerLock: false
    },
    pageLifetimes: {
        show: function () {
            if (this.reload) {
                try {
                    this.observer.disconnect();
                    this.observer = null;
                    this.resetObserver();
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                }
            }
        }
    },
    lifetimes: {
        ready() {
            this.currentHeight = 0;
            this.sameComponentHeightAppearCnt = 0;
            this.setTimeoutHandler = null;
            this.sampleRate = 3;
            this.isCheckingHeight = false;
            this.resetObserver();
        },
        detached() {
            if (this.observer) {
                this.observer.disconnect();
            }
            if (this.setTimeoutHandler) {
                clearTimeout(this.setTimeoutHandler);
            }
        }
    },
    methods: {
        onEnter() {
            var { hasMore: e, loading: t, triggerLock: r, loadMoreError: i } = this;
            !e ||
                t ||
                i ||
                (r || this.$emit('loadMore'),
                this.isCheckingHeight || (this.sampleRate--, (this.sampleRate = Math.max(0, this.sampleRate)), this.sampleRate || this.checkInfiniteContentHeight()));
        },
        queryHeight(e) {
            return new Promise((t) => {
                try {
                    var r = uni.createSelectorQuery().in(this);
                    if (e) {
                        r.select(e).boundingClientRect();
                    }
                    r.exec((e) => {
                        var r = (e.pop() || {}).height || 0;
                        t(r);
                    });
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    t(0);
                }
            });
        },
        checkInfiniteContentHeight() {
            var { hasMore: e, triggerLock: t } = this;
            this.sampleRate = 3;
            if (!this.isCheckingHeight && e) {
                this.isCheckingHeight = true;
                this.queryHeight('#infinite-content').then((e) => {
                    this.isCheckingHeight = false;
                    var r = Math.floor(e);
                    if (r !== this.currentHeight) {
                        this.currentHeight = r;
                        this.sameComponentHeightAppearCnt = 0;
                        this.setData({
                            triggerLock: false
                        });
                    } else {
                        if (this.hasMore && !this.loading) {
                            this.sameComponentHeightAppearCnt++;
                            if (this.sameComponentHeightAppearCnt >= 2 && !t) {
                                this.setData({
                                    triggerLock: true
                                }),
                                    this.$emit('onDetactLoadError', {
                                        detail: {
                                            height: this.currentHeight
                                        }
                                    });
                            }
                        }
                    }
                });
            }
        },
        resetObserver() {
            var { topLoadMore: e, rootMargin: t } = this;
            this.observer = this.createIntersectionObserver({});
            var r = e
                ? {
                      top: t
                  }
                : {
                      bottom: t
                  };
            this.observer.relativeToViewport(r).observe('.infiniteList-observer', (e) => {
                var { intersectionRatio: t } = e || {};
                if (t > 0) {
                    this.onEnter();
                    this.observer.disconnect();
                    this.observer = null;
                    this.setTimeoutHandler = setTimeout(() => this.resetObserver(), 300);
                }
            });
        },
        handleReloadList() {
            this.$emit('loadMore');
            this.sampleRate = 3;
            this.sameComponentHeightAppearCnt = 0;
            this.setData({
                triggerLock: false,
                loadMoreError: false
            });
        }
    }
});
</script>
<style></style>
