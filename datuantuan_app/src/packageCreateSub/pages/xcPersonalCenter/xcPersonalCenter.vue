<template>
    <view>
        <r style="display: contents">
            <el :showHeader="false"></el>
            <v class="a2k">
                <v class="ah5"></v>
                <v @tap.native="handleShowXcMaterial" class="egw">素材号是什么</v>
            </v>
            <v class="dy">
                <v class="ur">
                    <j externalClass="h" :src="avatar"></j>
                </v>
                <v class="egx">
                    <v class="egy">
                        <v class="egz">{{ nickName }}</v>
                        <v class="eg0">
                            <a src="wx/7546" vClass="eg1"></a>
                            素材号
                        </v>
                    </v>
                </v>
                <v class="eg2">
                    <n showArrow :content="introduction" expendClass="eg3" :showFolder="false"></n>
                </v>
                <v @tap.native="go2UpdateAlbum" class="eg4" v-if="!hasDownloadAlbum"></v>
            </v>
            <e useNew log="6189218" v-if="isSelf && visibleIndex >= 0">
                <v @tap.native="handleShowSetting($event, { log: '6189218' })" class="eg5" data-log="6189218">
                    <v>{{ visibleSettings[visibleIndex].desc }}·{{ transformSettings[transformIndex].desc }}</v>
                    <v class="cy0">
                        去设置
                        <v class="ev"></v>
                    </v>
                </v>
            </e>
            <v class="egv" v-if="userNo">
                <nj :avatar="avatar" :isSelf="isSelf" :nickName="nickName" :userNo="userNo"></nj>
            </v>
            <i
                @cancel="setDataBooleanChange($event, { path: 'showSetting' })"
                @confirm="confirm($event, { path: 'showSetting' })"
                cancelText="取消"
                confirmText="确认设置"
                contentClass="eg6 eg7"
                data-path="showSetting"
                v-if="showSetting"
            >
                <v class="dd">
                    <v class="t">素材号设置</v>
                    <picker @change="onVisibleChange" :range="visibleSettings" rangeKey="text" :value="cacheVisibleIndex">
                        <v class="des">
                            <v class="bfw">我的素材号对谁可见</v>
                            <v class="dym">
                                <v class="cyy">{{ visibleText }}</v>
                                <v class="d"></v>
                            </v>
                        </v>
                    </picker>
                    <picker @change="onTransformChange" :range="transformSettings" rangeKey="text" :value="cacheTransformIndex">
                        <v class="des p5">
                            <v class="bfw">我帮卖时是否转存供货团长素材</v>
                            <v class="dym">
                                <v class="cyy">{{ transformText }}</v>
                                <v class="d"></v>
                            </v>
                        </v>
                    </picker>
                </v>
            </i>
            <i wxModal id="xc_wxModal">
                <e useNew log="6188532" observerClass="eg8">
                    <v>内容来自「{{ nickName }}」快团团App，素材号仅提供快捷下载/转存功能。</v>
                    <v>更多素材同步、抓取、快捷批量分享等功能请使用【快团团App】。</v>
                </e>
            </i>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var e = require('../../$/a5');
var a = require('../../c');
var i = require('../../$/kq');
var s = require('../../$/ki');
(0, e.p)({
    mixins: [t.gl, t.hh],
    pageProperties: a.l,
    data: {
        showSetting: false,
        nickName: '',
        avatar: '',
        introduction: '',
        userNo: '',
        visibleIndex: -1,
        transformIndex: -1,
        visibleSettings: [
            {
                desc: '仅自己可见',
                text: '仅自己可见',
                backEnd: 0
            },
            {
                desc: '成功帮卖1单可见',
                text: '成功帮卖1单的帮卖团长可见',
                backEnd: 1
            },
            {
                desc: '帮卖团长可见',
                text: '帮卖团长可见',
                backEnd: 2
            }
        ],
        transformSettings: [
            {
                desc: '不转存素材',
                text: '否',
                backEnd: 0
            },
            {
                desc: '转存素材',
                text: '是',
                backEnd: 1
            }
        ],
        ACTION_PROP: t.bJ,
        isSelf: true,
        hasDownloadAlbum: true
    },
    onLoad() {
        var { user_no: e } = this.$query;
        var { transformSettings: a, visibleSettings: s } = this;
        if ((this.$getCurrentProxyUserNo() || (0, t.ae)()) !== e) {
            this.setData({
                isSelf: false,
                userNo: e
            });
        } else {
            this.setData({
                userNo: e
            });
            (0, i.g)({
                data: {
                    settingGroup: 12
                }
            }).then((t) => {
                var {
                    result: { syncSupplyMatToMx: e, mxMaterialModShow: i }
                } = t;
                var n = a.findIndex((t) => t.backEnd === e);
                var r = s.findIndex((t) => t.backEnd === i);
                this.setData({
                    transformIndex: n >= 0 ? n : 0,
                    visibleIndex: r >= 0 ? r : 0
                });
            });
        }
        this.initXcAlbumDownload();
        this.$baseRequest({
            url: '/api/ktt_gateway/moments/query_user_info',
            $c: true,
            $s: true,
            data: {
                showUserNo: e
            }
        }).then((t) => {
            var {
                result: {
                    userInfoVo: { nickName: e, avatar: a, introduction: i }
                }
            } = t;
            this.setData({
                nickName: e,
                avatar: a,
                introduction: i
            });
        });
    },
    initXcAlbumDownload: function () {
        var e;
        var that = this;
        return (0, t.A)(s.c, function (t) {
            if ((null == t ? void 0 : t.result) && !(null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.isDownloadApp)) {
                that.setData({
                    hasDownloadAlbum: false
                });
            }
        });
    },
    handleShowSetting(t) {
        var { visibleIndex: e, transformIndex: a, transformSettings: i, visibleSettings: s } = this;
        this.setData({
            cacheVisibleIndex: e,
            cacheTransformIndex: a,
            transformText: i[a].text,
            visibleText: s[e].desc,
            showSetting: true
        });
        this.standardLogClick(t);
    },
    onVisibleChange(t) {
        var e = parseInt(t.detail.value, 10);
        if (0 !== e) {
            this.$showToast({
                title: '如果快团团App设置了审核可见，需要申请通过'
            });
        }
        this.setData({
            cacheVisibleIndex: e,
            visibleText: this.visibleSettings[e].desc
        });
    },
    onTransformChange(t) {
        var e = t.detail.value;
        this.setData({
            cacheTransformIndex: e,
            transformText: this.transformSettings[e].text
        });
    },
    handleShowXcMaterial() {
        this.$showModal({
            title: '素材号是什么',
            confirmText: '我知道了',
            showCancel: false,
            id: 'xc_wxModal'
        });
    },
    confirm: (0, t._)(function () {
        var that = this;
        var { cacheVisibleIndex: a, cacheTransformIndex: i } = that;
        that.$showLoading();
        return (0, t.f)(
            (0, t.ct)({
                data: {
                    syncSupplyMatToMx: that.transformSettings[i].backEnd,
                    mxMaterialModShow: that.visibleSettings[a].backEnd
                }
            })
                .then(() => {
                    that.setData({
                        visibleIndex: a,
                        transformIndex: i,
                        showSetting: false
                    });
                })
                .catch(t.e),
            function () {
                that.$hideLoading();
            }
        );
    }),
    go2UpdateAlbum() {
        (0, t.T)({
            pageName: 'ktt_update_album'
        });
    }
});
</script>
<style>
.egv {
    background-color: #fff;
}
.a2k {
    height: 320rpx;
    margin-bottom: -32rpx;
    position: relative;
}
.a2k::after {
    background: rgba(0, 0, 0, 0.04);
    bottom: 0;
    content: '';
    left: 0;
    top: 0;
}
.a2k .egw,
.a2k::after {
    position: absolute;
    right: 0;
}
.a2k .egw {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    border-bottom-left-radius: 25rpx;
    border-top-left-radius: 25rpx;
    bottom: 60rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 44rpx;
    padding: 0 8rpx;
    z-index: 1;
}
.a2k .egw::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/574c.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 22rpx;
    margin: 0 6rpx;
    width: 20rpx;
}
.a2k .ah5 {
    background-color: #f0f0f0;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/604f.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 100%;
    width: 100%;
}
.dy {
    background: #fff;
    border-top-left-radius: 24rpx;
    border-top-right-radius: 24rpx;
    margin-bottom: 24rpx;
    min-height: 98rpx;
    padding: 0 32rpx 32rpx;
    position: relative;
}
.dy .ur {
    align-items: center;
    background: #fff;
    box-shadow: 0 4rpx 12rpx 0 rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: center;
    position: absolute;
    top: -34rpx;
}
.dy .ur,
.dy .ur .h {
    border-radius: 12rpx;
    height: 128rpx;
    width: 128rpx;
}
.dy .ur .h {
    border: 4rpx solid #fff;
    overflow: hidden;
}
.dy .egx {
    justify-content: space-between;
    padding: 24rpx 0 22rpx 152rpx;
}
.dy .egx,
.dy .egx .egy {
    align-items: center;
    display: flex;
}
.dy .egx .egy {
    width: 100%;
}
.dy .egx .egz {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 1;
    max-width: 218rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dy .egx .eg0 {
    align-items: center;
    background: linear-gradient(-43deg, #f4cc8d, #f8ead5);
    border-radius: 4rpx;
    color: #744b14;
    display: flex;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 4rpx;
    padding: 4rpx;
}
.dy .egx .eg0 .eg1 {
    height: 24rpx;
    margin-right: 4rpx;
    width: 24rpx;
}
.dy .eg2 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 42rpx;
    margin-top: 32rpx;
    position: relative;
}
.dy .eg2 .eg3 {
    background: linear-gradient(90deg, hsla(0, 0%, 100%, 0), #fff 64rpx, #fff);
    bottom: 0;
    padding-left: 88rpx;
    position: absolute;
    right: 0;
}
.dy .eg4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8841.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 56rpx;
    margin-top: 16rpx;
    width: 686rpx;
}
.eg5 {
    background-color: #fff;
    color: #151516;
    font-size: 30rpx;
    height: 80rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 0 32rpx;
}
.eg5,
.eg5 .cy0 {
    align-items: center;
    display: flex;
}
.eg5 .cy0 {
    color: #9c9c9c;
    font-size: 26rpx;
    justify-content: center;
}
.eg5 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 22rpx;
}
.eg6.eg7 {
    padding: 48rpx 0;
}
.eg6.eg7 .dd {
    color: #000;
    padding: 0 32rpx;
}
.eg6.eg7 .t {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    margin-bottom: 36rpx;
}
.eg6.eg7 .des {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
}
.eg6.eg7 .des.p5 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.eg6.eg7 .des .bfw {
    font-size: 30rpx;
}
.eg6.eg7 .des .dym {
    align-items: center;
    display: flex;
    font-size: 26rpx;
}
.eg8 {
    line-height: 44rpx;
    text-align: left !important;
}
</style>
