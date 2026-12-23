<template>
    <view>
        <p @close="handleClose" :show="show">
            <v class="uw" slot="body">
                <v @tap.native="handleSwitchTab" class="a1f" v-if="showAutoBg">
                    <v :class="'tab-item ' + (tab === 'auto' ? 'lz' : '')" data-tab="auto">智能背景</v>
                    <v :class="'tab-item ' + (tab === 'custom' ? 'lz' : '')" data-tab="custom">自定义</v>
                    <v @tap.native="handleClose" class="bq"></v>
                </v>
                <v class="a1f" v-else>
                    自定义背景
                    <v @tap.native="handleClose" class="bq"></v>
                </v>
                <v class="a97" v-if="tab === 'auto'">
                    <image src="https://promotion.pddpic.com/promo/ktt/wx/1425.gif" style="width: 100%; height: 588rpx"></image>
                    <v class="d7j">
                        <v class="hbf">
                            <v class="t">
                                开启智能背景
                                <v class="hoa" v-if="!autoBg">推荐</v>
                            </v>
                            <v class="dl">展示您上传的图片及视频，提升商品浏览效率及转化，详细展示细节</v>
                        </v>
                        <switch @change="Gz" :checked="autoBg" color="#07C160"></switch>
                    </v>
                </v>
                <v class="a97" v-else>
                    <scroll-view scrollY class="ux">
                        <v class="arz">
                            <v @tap.native="chooseImg" class="uz u2">
                                <v class="tq">
                                    <v class="u3"></v>
                                    <v class="u4">上传图片</v>
                                    <v class="gr">建议尺寸(750*400)</v>
                                </v>
                            </v>
                            <v @tap.native="GA($event, { index })" class="uz" :data-index="index" v-for="(item, index) in list" :key="index">
                                <image class="u0" mode="aspectFill" :src="item"></image>

                                <v class="dx">
                                    <m v-if="imgIndex === index"></m>
                                </v>
                            </v>
                        </v>
                    </scroll-view>
                    <v class="ha">
                        <v class="z">
                            <v @tap.native="handleConfirm" class="zw">确认使用</v>
                        </v>
                        <t></t>
                    </v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import hw from '../../../$/c0';
import m from '../../../../e/b4/c/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../c');
require('../../../../n/bh/a');
(0, t.p)({
    lastActiveUrl: '',
    customImage: '',
    p: {
        url: [0, ''],
        canChooseImgList: [4, []],
        showAutoBg: [2, false],
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    var { url: s, canChooseImgList: i } = this;
                    var a = (this.customImage ? [this.customImage] : []).concat(i.map((t) => t.url).filter((t) => t !== this.customImage));
                    var h = a.findIndex((t) => t === s);
                    this.lastActiveUrl = s;
                    s && -1 === h
                        ? this.s({
                              list: a,
                              imgIndex: -1,
                              autoBg: false,
                              tab: 'custom'
                          })
                        : this.s({
                              list: a,
                              imgIndex: h,
                              autoBg: !s,
                              tab: s ? 'custom' : 'auto'
                          });
                }
            }
        ]
    },
    d: {
        list: [],
        imgIndex: -1,
        autoBg: false,
        tab: 'auto',
        lastActiveUrl: ''
    },
    m: {
        handleSwitchTab(s) {
            var { tab: i } = (0, t.g)(s);
            if (i) {
                this.s({
                    tab: i
                });
            }
        },
        handleClose() {
            var { url: t } = this;
            if (t !== this.lastActiveUrl) {
                this.t('onConfirm', {
                    url: this.lastActiveUrl
                });
            }
            this.Gy();
        },
        Gy() {
            this.t('onClose');
        },
        handleConfirm() {
            var { list: t, imgIndex: s } = this;
            var i = t[s] || '';
            this.lastActiveUrl = i;
            this.t('onConfirm', {
                url: i
            });
            this.Gy();
        },
        Gz() {
            var { autoBg: t, list: s } = this;
            var i = this.customImage ? 1 : 0;
            var a = t ? s[i] : '';
            t
                ? this.$showToast({
                      title: '已切换为默认背景'
                  })
                : this.$showToast({
                      title: '已开启智能背景'
                  });
            this.lastActiveUrl = a;
            this.s({
                autoBg: !t,
                imgIndex: t ? i : -1
            });
            this.t('onConfirm', {
                url: a
            });
        },
        GA(s) {
            var { index: i } = (0, t.g)(s);
            i !== this.imgIndex ? this._GB(i) : this._GB(-1);
        },
        _GB(t) {
            this.s({
                autoBg: -1 === t,
                imgIndex: t
            });
            this.t('onPreview', {
                url: this.list[t] || ''
            });
        },
        chooseImg() {
            (0, t.bH)(1, {
                isRect: false,
                onSizeChange: (t) => {
                    var [{ url: s }] = t;
                    if (s) {
                        var { list: i } = this;
                        this.customImage = s;
                        this.s({
                            list: [s, ...i]
                        });
                        this._GB(0);
                    }
                }
            });
        }
    }
});
</script>
<style>
.uw {
    background-color: #f5f5f5;
}
.a1f {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    box-shadow: inset 0rpx -1px 0 0 rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 36rpx;
    height: 108rpx;
    padding: 0 32rpx;
    position: relative;
}
.a1f,
.a1f .tab-item {
    align-items: center;
    display: flex;
}
.a1f .tab-item {
    border-bottom: 2px solid transparent;
    height: 100%;
    margin-right: 64rpx;
}
.a1f .tab-item.lz {
    border-color: #07c160;
    color: #07c160;
    font-weight: 500;
}
.a1f .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx;
    height: 108rpx;
    position: absolute;
    right: 0;
    top: 50%;
    transform: translate(0, -50%);
    width: 108rpx;
    z-index: 10;
}
.a97 {
    height: 798rpx;
}
.a97 .d7j {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    justify-content: space-between;
    margin: 0 24rpx;
    padding: 30rpx 24rpx 32rpx;
}
.a97 .d7j .hbf {
    width: 518rpx;
}
.a97 .d7j .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 500;
    height: 34rpx;
    line-height: 30rpx;
}
.a97 .d7j .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 10rpx;
}
.a97 .d7j .hoa {
    align-items: center;
    border: 1px solid rgba(255, 103, 34, 0.4);
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    font-weight: 400;
    height: 32rpx;
    margin-left: 8rpx;
    padding: 0 8rpx;
}
.a97 .ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
}
.a97 .z {
    justify-content: space-between;
    padding: 24rpx;
}
.a97 .z,
.a97 .z .zw {
    align-items: center;
    display: flex;
}
.a97 .z .zw {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.ux {
    background: #fff;
    height: 660rpx;
    overflow: hidden;
}
.ux .arz {
    column-gap: 26rpx;
    display: grid;
    grid-template-columns: 330rpx 330rpx;
    padding: 32rpx 0 32rpx 32rpx;
    row-gap: 24rpx;
}
.ux .uz {
    border-radius: 16rpx;
    display: inline-block;
    position: relative;
}
.ux .uz .u0 {
    border-radius: 16rpx;
    display: block;
    height: 176rpx;
    width: 330rpx;
}
.ux .uz .dx {
    border: 1px solid #fff;
    border-radius: 50%;
    min-height: 40rpx;
    min-width: 40rpx;
    position: absolute;
    right: 16rpx;
    top: 16rpx;
    z-index: 2;
}
.ux .u2 {
    background: rgba(0, 0, 0, 0.03);
    vertical-align: top;
}
.ux .u2 .tq {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 176rpx;
    justify-content: center;
    line-height: 1;
    width: 330rpx;
}
.ux .u2 .u3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4982.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 64rpx;
    width: 64rpx;
}
.ux .u2 .u4 {
    color: #58505b;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 8rpx;
}
.ux .u2 .gr {
    color: #9c9c9c;
    font-size: 20rpx;
    margin-top: 12rpx;
}
</style>
