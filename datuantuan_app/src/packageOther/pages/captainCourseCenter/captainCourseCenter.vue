<template>
    <view>
        <r style="display: contents">
            <el usePlace title="经营技巧"></el>
            <v class="dnm">
                <v class="acj" v-for="(colItem, index) in cols" :key="index">
                    <v
                        @tap.native="hanldePlayVideo($event, { idx: index })"
                        class="ack"
                        :data-idx="index"
                        v-if="item.col === colItem"
                        v-for="(item, index1) in courseInfoList"
                        :key="index1"
                    >
                        <v class="bbw">
                            <v class="ad3">
                                <e useNew @onImpr="handleImpr($event, { idx: index })" :data-idx="index">{{ item.dateStr }}</e>
                            </v>
                            <a src="wx/0f45" vClass="ea"></a>
                            <a mode="aspectFill" :src="item.coverUrl" vClass="iy"></a>
                            <v class="ha">
                                <v class="c7t">{{ item.viewCnt }}人次已学</v>
                                <v class="bzn" v-if="item.duration">{{ item.duration }}</v>
                            </v>
                        </v>

                        <v class="t">{{ item.name }}</v>
                    </v>
                </v>
            </v>
            <video
                @error="handleError"
                @fullscreenchange="handleFullScreenChange"
                @loadedmetadata="onLoadedMetaData"
                class="e-"
                id="my-video"
                objectFit="contain"
                :src="curVideoInfo.videoUrl"
                :title="curVideoInfo.name"
                v-if="showVideoPlayer"
            ></video>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../$/a5');
var a = require('../../c');
var i = 86400000;
(0, t.p)({
    pageProperties: a.h,
    data: {
        videoUrl: '',
        showVideoPlayer: false,
        courseInfoList: [],
        cols: ['l', 'r']
    },
    enterGroupTimeStamp: 0,
    onLoad() {
        var { enter_group_time_stamp: e } = this.$query;
        this.enterGroupTimeStamp = +(e || Date.now());
        this.getCourseList();
    },
    getCourseList: (0, e._)(function () {
        var that = this;
        return (0, e.G)(
            (0, e.o)(
                function () {
                    that.$showLoading();
                    return (0, e.f)(
                        that.$baseRequest({
                            url: '/api/ktt_gateway/ams/captain_learn/training_course_list',
                            $c: true,
                            data: {
                                cat_id: 5
                            }
                        }),
                        function (a) {
                            if (a.result) {
                                var { courseInfoList: r } = a.result;
                                if (r.length) {
                                    var o = (0, e.fE)(new Date(that.enterGroupTimeStamp));
                                    var s = Math.ceil((Date.now() - o) / i);
                                    var n = r.slice(0, s).reverse();
                                    var d = n.length;
                                    null == n ||
                                        n.forEach((a, r) => {
                                            var { courseDesc: s } = a;
                                            a.dateStr = e.N.formatTime(o + (d - r) * i - 1, 'MM/dd');
                                            a.duration = that.getVideoDuration(s || '');
                                            a.col = (r + 1) % 2 == 0 ? 'r' : 'l';
                                        });
                                    that.setData({
                                        courseInfoList: n
                                    });
                                }
                            }
                            that.$hideLoading();
                        }
                    );
                },
                function (e) {
                    console.log('err', e);
                    that.$hideLoading();
                }
            )
        );
    }),
    getVideoDuration(t) {
        try {
            var { duration: a } = JSON.parse(t);
            return e.N.formatTime(Math.ceil(a || 0), 'mm:ss');
        } catch (t) {
            console.log('CatchClause', t);
            console.log('CatchClause', t);
            return 0;
        }
    },
    hanldePlayVideo(t) {
        var { idx: a } = (0, e.g)(t);
        var i = this.courseInfoList[a];
        this.$click({
            page_el_sn: 7908268,
            extParams: {
                video_id: i.id
            }
        });
        this.setData({
            curVideoInfo: i,
            showVideoPlayer: true
        });
        this.$showLoading({
            mask: true,
            title: '加载中'
        });
    },
    play() {
        var e = uni.createVideoContext('my-video', this);
        e.play();
        e.requestFullScreen({
            direction: 0
        });
    },
    onLoadedMetaData(t) {
        var { duration: a } = (0, e.g)(t);
        console.log(a);
        this.$hideLoading();
        this.play();
    },
    handleFullScreenChange(t) {
        var { fullScreen: a } = (0, e.g)(t);
        a || this.end();
    },
    end() {
        this.setData({
            showVideoPlayer: false
        });
    },
    handleImpr(t) {
        var { idx: a } = (0, e.g)(t);
        var { id: i } = this.courseInfoList[a];
        this.$impr({
            page_el_sn: 7908208,
            extParams: {
                video_id: i
            }
        });
    },
    handleError() {
        this.$showToast({
            title: '视频播放出错'
        });
        this.$hideLoading();
        this.end();
    }
});
</script>
<style>
.dnm {
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.acj {
    width: 344rpx;
}
.ack {
    background-color: #fff;
    border-radius: 16rpx;
    margin-bottom: 14rpx;
    overflow: hidden;
}
.ack.ack:nth-child(2n) {
    order: 1;
}
.ack.ack:nth-child(2n + 1) {
    order: 2;
}
.ack .bbw {
    position: relative;
}
.ack .ad3 {
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 16rpx 0 16rpx 0;
    color: #f2f2f2;
    font-size: 24rpx;
    left: 0;
    line-height: 1;
    padding: 6rpx 8rpx;
    position: absolute;
    top: 0;
}
.ack .ea {
    height: 80rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 80rpx;
}
.ack .iy {
    display: block;
    height: 460rpx;
    width: 100%;
}
.ack .ha {
    background-image: linear-gradient(180deg, transparent, #000);
    bottom: 0;
    color: #f2f2f2;
    display: flex;
    font-size: 22rpx;
    justify-content: space-between;
    left: 0;
    padding: 30rpx 16rpx 16rpx;
    position: absolute;
    right: 0;
}
.ack .t {
    color: #181818;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 16rpx;
}
.e- {
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 999;
}
</style>
