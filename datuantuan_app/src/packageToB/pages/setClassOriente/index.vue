<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团购分类设置"></el>
            <v class="gvf">
                <v class="d5x">
                    <v class="brf">选择分类样式</v>
                    <v class="eb2">
                        <v @tap.native="handleRadioCheck($event, { type: 1 })" class="bre" :data-type="1">
                            <v class="gvg">
                                <v :class="'gvh ' + (orientaion === 1 ? 'lz' : '')"></v>
                            </v>
                            <v class="setting-preview">
                                <g externalClass="att" :src="imgUtil.getCDNImgURL('wx/bcbb')"></g>
                            </v>
                        </v>
                        <v @tap.native="handleRadioCheck($event, { type: 0 })" class="bre" :data-type="0">
                            <v class="gvg">
                                <v :class="'gvh ' + (orientaion === 0 ? 'lz' : '')"></v>
                            </v>
                            <v class="setting-preview">
                                <g externalClass="att" :src="imgUtil.getCDNImgURL('wx/19eb')"></g>
                            </v>
                        </v>
                    </v>
                    <v class="gvi">
                        *当团购内分类数量超过5个，侧边栏分类设置生效。
                        <block v-if="isAcgCapt">拼谷团购该设置不生效</block>
                    </v>
                </v>
                <v class="bjr">
                    <v @tap.native="submit" class="lf">确认</v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var i = require('../../$/a5');
var n = require('../../c');
(0, i.p)({
    pageProperties: n.dT,
    data: {
        orientaion: 0,
        originOrientaion: 0,
        isAcgCapt: false
    },
    onLoad() {
        var [{ orientaion: i }, n] = [this, parseInt(this.$query.type)];
        if (n !== i) {
            this.setData({
                orientaion: n,
                originOrientaion: n
            });
        }
        this.h().then((t) => {
            this.setData({
                isAcgCapt: !!t.isAcgCapt
            });
        });
        (0, t.g2)();
    },
    handleRadioCheck(t) {
        var [{ orientaion: i }, n] = [this, t.currentTarget.dataset.type];
        if (n !== i) {
            this.setData({
                orientaion: n
            });
        }
    },
    submit: (0, t._)(function () {
        var that = this;
        var { orientaion: e, originOrientaion: r } = that;
        return (0, t.o)(
            function () {
                return (0, t.d)(
                    function () {
                        if (e !== r) {
                            return (0, t.f)(
                                (0, n.dU)({
                                    data: {
                                        sideBarType: e
                                    }
                                }),
                                function (t) {
                                    if (!t || !t.success) {
                                        throw new Error('error customized cause by response success = false');
                                    }
                                    that.setData({
                                        orientaion: e,
                                        originOrientaion: e
                                    });
                                }
                            );
                        }
                    },
                    function (i) {
                        (0, t.h)({
                            title: '设置成功',
                            icon: 'none'
                        });
                        return (0, t.f)((0, t.cP)(1000), function () {
                            (0, t.dy)();
                        });
                    }
                );
            },
            function () {
                (0, t.h)({
                    title: '设置失败',
                    icon: 'none'
                });
            }
        );
    })
});
</script>
<style>
.gvf,
page {
    background-color: #fff;
}
.gvf {
    box-sizing: border-box;
    overflow: hidden;
}
.gvf .d5x .brf {
    color: #151516;
    font-family: PingFangSC-Medium, PingFang SC;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 30rpx;
    padding: 32rpx 40rpx 32rpx 100rpx;
}
.gvf .d5x .eb2 .bre {
    display: flex;
}
.gvf .d5x .eb2 .bre .gvg {
    align-items: center;
    display: flex;
    justify-content: space-around;
    width: 100rpx;
}
.gvf .d5x .eb2 .bre .gvg .gvh {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 50%;
    height: 36rpx;
    position: relative;
    width: 36rpx;
}
.gvf .d5x .eb2 .bre .gvg .gvh.lz {
    background-color: var(--theme-color-green, #07c160);
    border: none;
}
.gvf .d5x .eb2 .bre .gvg .gvh.lz::before {
    background: transparent;
    border: 4rpx solid #fff;
    border-right: none;
    border-top: none;
    content: '';
    height: 6rpx;
    left: 10rpx;
    position: absolute;
    top: 12rpx;
    transform: rotate(-45deg);
    width: 14rpx;
}
.gvf .d5x .eb2 .bre .att {
    display: block;
    height: 388rpx;
    width: 610rpx;
}
.gvf .d5x .eb2 .bre + .bre {
    margin-top: 60rpx;
}
.gvf .d5x .gvi {
    color: #9c9c9c;
    font-family: PingFangSC-Regular, PingFang SC;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
    padding: 24rpx 40rpx 24rpx 100rpx;
}
.gvf .bjr {
    bottom: 0;
    padding: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
    position: fixed;
    width: 100%;
}
.gvf .bjr .lf {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-family: PingFangSC-Regular, PingFang SC;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
