<template>
    <view>
        <r style="display: contents">
            <v class="gk" v-if="$gray.canShowBackdoor">
                <v class="am_">
                    <button @tap="onSetAK" class="fh7">设置access_token</button>
                    <button @tap="onCopyAK" class="fh7">复制access_token</button>
                    <button @tap="onCopyUid" class="fh7">复制uid</button>
                    <button @tap="handleScan" class="fh7">扫码</button>
                    <button @tap="handleForward" class="fh7">跳转特定页面</button>
                    <button @tap="handleForwardEmbedded" class="fh7">打开快团团（体验版）半屏小程序</button>
                    <button @tap="goWebDefault" class="fh7">默认h5页</button>
                    <button @tap="goWeb" class="fh7">自定义h5页</button>
                    <button @tap="traversalPages" class="fh7">遍历页面</button>
                    <button @tap="toggleCloudStorage" class="fh7">清除云存储</button>
                    <button @tap="toggleTitanHttp" class="fh7">长连接灰度：{{ titanHttp ? '开' : '关' }}； 本地禁用：{{ titanHttpDisable ? '开' : '关' }}</button>
                    <v class="dfl">灰度开+本地禁用关=>走长连(但取决于长连状态)</v>
                    <button @tap="onNavWxapp" class="fh7">跳转其他小程序</button>
                </v>
            </v>
            <c :showClose="false" v-if="showAKInput">
                <v class="ba3">
                    <v class="aw2">
                        <v class="t">输入uid</v>
                        <input focus @blur="handleStandardBlur" @input="L" class="ans" data-path="uidInputValue" :value="uidInputValue" />
                        <v class="t">输入access_token</v>
                        <input @blur="handleStandardBlur" @input="L" class="ans" data-path="akInputValue" :value="akInputValue" />
                    </v>
                    <v class="ha">
                        <v @tap.native="cancelAKInput" class="u6">取消</v>
                        <v @tap.native="confirmAKInput" class="lf">确定</v>
                    </v>
                </v>
            </c>
            <c :showClose="false" v-if="showWebInput">
                <v class="ba3">
                    <v class="aw2">
                        <v class="t">输入h5页面路径</v>
                        <input focus @blur="webInputChange" @input="webInputChange" class="ans" placeholder="如abc.html?d=1" :value="webPath" />
                    </v>
                    <v class="ha">
                        <v @tap.native="cancelWebInput" class="u6">取消</v>
                        <v @tap.native="confirmWebInput" class="lf">确定</v>
                    </v>
                </v>
            </c>
            <c :showClose="false" v-if="forwardDialog">
                <v class="ba3">
                    <v class="aw2">
                        <v class="t">输入URL</v>
                        <input focus @blur="handleForwardChange" @input="handleForwardChange" class="ans" maxlength="-1" :value="akInputValue" />
                    </v>
                    <v class="ha">
                        <v @tap.native="handleCancelForward" class="u6">取消</v>
                        <v @tap.native="handleConfirForward" class="lf">确定</v>
                    </v>
                </v>
            </c>
            <c :showClose="false" v-if="forwardEmbeddedDialog">
                <v class="ba3">
                    <v class="aw2">
                        <v class="t">输入URL</v>
                        <input focus @blur="handleForwardEmbeddedChange" @input="handleForwardEmbeddedChange" class="ans" maxlength="-1" :value="akInputValue" />
                    </v>
                    <v class="ha">
                        <v @tap.native="handleCancelForwardEmbedded" class="u6">取消</v>
                        <v @tap.native="handleConfirForwardEmbedded" class="lf">确定</v>
                    </v>
                </v>
            </c>
            <c :showClose="false" v-if="cloudStorageDialog">
                <v class="ba3">
                    <v class="aw2">
                        <v class="t">输入场景值</v>
                        <input focus @blur="handleSceneChange" @input="handleSceneChange" class="ans" :value="cloudStorageScene" />
                    </v>
                    <v class="ha">
                        <v @tap.native="toggleCloudStorage" class="u6">取消</v>
                        <v @tap.native="handleConfirmScene" class="lf">确定</v>
                    </v>
                </v>
            </c>
            <c :showClose="false" v-if="showAppIDInput">
                <v class="ba3">
                    <v class="aw2">
                        <v class="t">输入appid</v>
                        <input focus @blur="appidInputChange" @input="appidInputChange" class="ans" :value="appidInputValue" />
                    </v>
                    <v class="ha">
                        <v @tap.native="hideAppIDInput" class="u6">取消</v>
                        <v @tap.native="confirmAppIDInput" class="lf">确定</v>
                    </v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
(0, require('../../$/a5').p)({
    mixins: [e.hm],
    pageProperties: {
        page_sn: 0,
        page_name: 'ktt_backdoor'
    },
    data: {
        titanHttpDisable: false,
        forwardDialog: false,
        uidInputValue: '',
        $gray: {
            canShowBackdoor: false
        }
    },
    onLoad() {
        this.setData({
            titanHttpDisable: getApp().globalData.$titanHttpLocalDisable
        });
        var t = (0, e.bg)().getConfigSync('titanHttpConfig', {}) || {};
        this.setData({
            titanHttp: t.switch || false
        });
    },
    onSetAK() {
        this.toggleAKInput(true);
    },
    onCopyAK: (0, e._)(function () {
        var { access_token: t } = (0, e.c7)();
        return (0, e.a8)(
            (0, e.P)({
                data: t
            })
        );
    }),
    onCopyUid: (0, e._)(function () {
        var { uid: t } = (0, e.c7)();
        return (0, e.a8)(
            (0, e.P)({
                data: '' + t
            })
        );
    }),
    toggleAKInput(t) {
        this.avatarTapCnt = 0;
        this.setData({
            showAKInput: t,
            akInputValue: '',
            uidInputValue: ''
        });
    },
    cancelAKInput() {
        this.toggleAKInput(false);
    },
    confirmAKInput() {
        this.updateAccessToken();
    },
    updateAccessToken() {
        var { akInputValue: t, uidInputValue: a } = this;
        var n = a.trim();
        var i = t.trim();
        if (n && i) {
            (0, e.bb)({
                access_token: i,
                uid: n
            });
            var o = e.w.getStorageSync('userinfo');
            o.access_token = i;
            o.uid = n;
            e.w.setStorageSync('userinfo', o);
            this.toggleAKInput(false);
        }
    },
    handleScan() {
        uni.scanCode({
            success(t) {
                console.log(t);
                if (t.path) {
                    var { platform: a } = (0, e.b4)();
                    var n = 'android' === a;
                    var i = t.path.split('?')[0];
                    var o = t.path.split('?')[1] || '';
                    if (/^scene=/.test(o)) {
                        o = o.replace(/^scene=/, '');
                        if (n) {
                            o = encodeURIComponent(o);
                        }
                        o = 'scene=' + o;
                    }
                    (0, e.O)({
                        url: '/' + i + '?' + o
                    });
                }
            }
        });
    },
    goWebDefault() {
        this.webPath = 'wdrpplbr.html';
        this.confirmWebInput();
    },
    goWeb() {
        this.toggleWebInput(true);
    },
    traversalPages: (0, e._)(function () {
        var that = this;
        console.log('traversalPages start');
        var a = {};
        var n = 0;
        return (0, e.n)(
            (0, e.eT)(
                function () {
                    return n < Object.values(e.L).length;
                },
                function () {
                    return n++;
                },
                function () {
                    var i = false;
                    var o = Object.values(e.L)[n];
                    var s = o.split('/')[1];
                    if (!a[s]) {
                        a[s] = true;
                        console.log('traversalPages', s, o);
                        (0, e.O)({
                            url: o
                        });
                        return (0, e.G)(
                            (0, e.eT)(
                                function () {
                                    return !i;
                                },
                                void 0,
                                function () {
                                    return (0, e.f)((0, e.cP)(1000), function () {
                                        return (0, e.D)(function () {
                                            if (!that.$visible) {
                                                return (0, e.f)((0, e.cP)(4000), function () {
                                                    (0, e.hC)({
                                                        target: e.L.backdoor
                                                    });
                                                    i = true;
                                                });
                                            }
                                        });
                                    });
                                }
                            )
                        );
                    }
                }
            ),
            function () {
                console.log('traversalPages end');
            }
        );
    }),
    toggleWebInput(t) {
        this.setData({
            showWebInput: t,
            webPath: ''
        });
    },
    webInputChange(t) {
        this.webPath = t.detail.value;
    },
    cancelWebInput() {
        this.toggleWebInput(false);
    },
    confirmWebInput() {
        if (this.webPath) {
            if ('/' === this.webPath[0]) {
                this.webPath = this.webPath.slice(1);
            }
            (0, e.O)({
                url: e.L.web,
                params: {
                    src: this.webPath
                }
            });
            this.toggleWebInput(false);
        }
    },
    handleForward() {
        this.setData({
            forwardDialog: true
        });
    },
    handleForwardEmbedded() {
        if ('test' === e.aC.env) {
            this.setData({
                forwardEmbeddedDialog: true
            });
        } else {
            this.$showToast({
                title: '仅胡桃街可用',
                icon: 'none'
            });
        }
    },
    handleCancelForward() {
        this.setData({
            forwardDialog: false
        });
    },
    handleCancelForwardEmbedded() {
        this.setData({
            forwardEmbeddedDialog: true
        });
    },
    handleForwardChange(t) {
        this.forwardValue = t.detail.value;
    },
    handleForwardEmbeddedChange(t) {
        this.forwardEmbeddedValue = t.detail.value;
    },
    handleConfirForward() {
        (0, e.O)({
            url: this.forwardValue
        });
    },
    handleConfirForwardEmbedded() {
        uni.openEmbeddedMiniProgram({
            appId: 'wx2672757b4553d5d7',
            path: this.forwardEmbeddedValue,
            extraData: {},
            envVersion: 'trial',
            noRelaunchIfPathUnchanged: false
        });
    },
    toggleCloudStorage() {
        this.setData({
            cloudStorageDialog: !this.cloudStorageDialog,
            cloudStorageScene: ''
        });
    },
    handleSceneChange(t) {
        this.cloudStorageScene = t.detail.value;
    },
    handleConfirmScene() {
        if (this.cloudStorageScene) {
            this.$baseRequest(
                t(
                    t({}, e.jd),
                    {},
                    {
                        data: {
                            scene: +this.cloudStorageScene
                        }
                    }
                )
            )
                .then((t) => {
                    if (t && t.success) {
                        this.$showToast({
                            title: '删除成功'
                        });
                        this.toggleCloudStorage();
                    }
                })
                .catch((t) => {});
        } else {
            this.$showToast({
                title: '请输入云存储场景值'
            });
        }
    },
    toggleTitanHttp() {
        if (this.titanHttp) {
            var t = !this.titanHttpDisable;
            try {
                e.w.setStorageSync('88', t);
                getApp().globalData.$titanHttpLocalDisable = t;
                this.setData({
                    titanHttpDisable: t
                });
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
        } else {
            this.$showToast({
                title: '修改灰度key：titan_http_config'
            });
        }
    },
    onNavWxapp() {
        this.setData({
            showAppIDInput: true
        });
    },
    appidInputChange(t) {
        var { value: a } = (0, e.g)(t);
        this.setData({
            appidInputValue: a
        });
    },
    hideAppIDInput() {
        this.setData({
            showAppIDInput: false,
            appidInputValue: ''
        });
    },
    confirmAppIDInput() {
        var { appidInputValue: t } = this;
        e.w
            .navigateToMiniProgram({
                appId: t
            })
            .then(() => {
                this.hideAppIDInput();
            })
            .catch((t) => {
                this.$showToast({
                    title: '跳转失败: ' + (t.errMsg || '未知原因')
                });
            });
    }
});
</script>
<style>
.gk {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.gk .am_ {
    width: 100%;
}
.gk .dfl,
.gk .fh7 {
    margin: 24rpx;
}
.gk .dfl {
    color: #9c9c9c;
    font-size: 28rpx;
    text-align: center;
}
.ba3 {
    background: #fff;
    border-radius: 16rpx;
    padding-top: 56rpx;
    width: 580rpx;
}
.ba3 .aw2 {
    color: #58595b;
    font-family: PingFangSC-Regular, PingFang SC;
    font-size: 28rpx;
    margin: 0 38rpx 38rpx;
    text-align: center;
}
.ba3 .aw2 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 34rpx;
}
.ba3 .ans {
    border: 2rpx solid #f4f4f4;
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 100rpx;
    line-height: 100rpx;
    margin-top: 40rpx;
}
.ba3 .ha {
    border-top: 1rpx solid #f5f5f5;
    font-family: PingFangSC-Medium, PingFang SC;
}
.ba3 .ha .lf,
.ba3 .ha .u6 {
    display: inline-block;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 92rpx;
    padding: 30rpx auto;
    text-align: center;
    width: 50%;
}
.ba3 .ha .lf {
    color: var(--theme-color-green, #07c160);
}
.ba3 .ha .u6 {
    border-right: 1rpx solid #f5f5f5;
    color: #9c9c9c;
}
</style>
