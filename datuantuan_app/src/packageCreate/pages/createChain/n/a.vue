<template>
    <view>
        <v class="hok">
            <v class="dze">
                <v class="b8-">直播团介绍</v>
            </v>
            <v class="activity-container">
                <v class="d3x">
                    <textarea
                        :autoHeight="true"
                        @blur="GE"
                        @input="GF"
                        class="livestream-title-textarea"
                        cursorSpacing="120"
                        :focus="focus"
                        maxlength="200"
                        placeholder="请输入直播团购活动标题"
                        placeholderClass="c"
                        :value="liveStreamTitle"
                    ></textarea>
                </v>
                <v @tap.native="GG" class="hol">
                    <v class="azt">上传直播封面</v>
                    <v class="av9">
                        <image class="d0f" :src="liveCoverImage" v-if="liveCoverImage"></image>
                        <v class="asx"></v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        liveCoverImage: [0, ''],
        liveSDefaultTitle: [
            0,
            '',
            function (e) {
                this.s({
                    liveStreamTitle: e
                });
            }
        ]
    },
    d: {
        focus: false,
        liveStreamTitle: ''
    },
    m: {
        GE(e) {
            this.t('liveIntroduceMsgChange', {
                liveStreamTitle: e.detail.value
            });
        },
        GF(e) {
            this.s({
                liveStreamTitle: e.detail.value
            });
            this.t('liveIntroduceMsgChange', {
                liveStreamTitle: e.detail.value
            });
        },
        GG() {
            var that = this;
            (0, e.hg)(
                (0, e._)(function () {
                    return (0, e.f)(
                        (0, e.as)({
                            count: 1,
                            sizeType: ['original', 'compressed'],
                            sourceType: ['album', 'camera']
                        }),
                        function (t) {
                            that.$showLoading({
                                title: '上传中'
                            });
                            return (0, e.n)(
                                (0, e.fv)(t.tempFilePaths, function (t) {
                                    return (0, e.f)(
                                        (0, e.at)({
                                            filePath: t
                                        }).catch(e.e),
                                        function (e) {
                                            var { originUrl: t } = e || {};
                                            if (t) {
                                                that.t('liveIntroduceMsgChange', {
                                                    originUrl: t
                                                });
                                            }
                                        }
                                    );
                                }),
                                function () {
                                    that.$hideLoading();
                                }
                            );
                        }
                    );
                })
            );
        }
    }
});
</script>
<style>
.hok {
    border-radius: 16rpx 16rpx;
    overflow: hidden;
}
.hok,
.hok .dze {
    background-color: #fff;
}
.hok .dze {
    align-items: center;
    border-bottom: 2rpx solid #f4f4f4;
    display: flex;
    justify-content: space-between;
    padding: 30rpx 24rpx 24rpx;
}
.hok .dze .b8- {
    color: #151516;
    font-size: 32rpx;
    font-weight: 550;
    line-height: 32rpx;
}
.hok .activity-container {
    overflow: hidden;
    padding: 0 24rpx 0rpx;
}
.hok .activity-container .d3x {
    border-bottom: 2rpx solid #f4f4f4;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 25rpx 0;
}
.hok .activity-container .d3x textarea {
    width: 100%;
}
.hok .activity-container .hol {
    align-items: center;
    display: flex;
    flex-direction: row;
    flex-shrink: 0;
    flex-wrap: nowrap;
    height: 148rpx;
    justify-content: space-between;
}
.hok .activity-container .hol .azt {
    flex-shrink: 0;
}
.hok .activity-container .hol .av9 {
    align-items: center;
    display: flex;
    flex-direction: row;
    flex-shrink: 1;
    justify-content: flex-end;
}
.hok .activity-container .hol .av9 .d0f {
    background-repeat: no-repeat;
    background-size: 100% 100%;
    border-radius: 8rpx;
    height: 100rpx;
    margin-right: 12rpx;
    width: 100rpx;
}
.hok .activity-container .hol .av9 .asx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d0c3.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 12rpx;
    position: relative;
    width: 12rpx;
}
</style>
