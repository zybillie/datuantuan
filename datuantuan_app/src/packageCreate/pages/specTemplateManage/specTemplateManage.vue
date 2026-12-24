<template>
    <view>
        <r style="display: contents">
            <el usePlace title="管理常用规格"></el>
            <v class="ec-">
                <block v-if="!hideDefaultSpecs">
                    <v class="ds9" v-for="(item, index) in predefinedSpecVos" :key="index">
                        <v class="left">
                            <v class="d-_">{{ item.specName }}</v>
                            <v class="ds_">{{ item.specAttrsStr }}</v>
                        </v>

                        <v class="right">
                            <v @tap.native="handleDisabledTap" class="btn dph b">删除</v>
                            <v @tap.native="handleDisabledTap" class="btn cxn b">修改</v>
                        </v>
                    </v>
                </block>
                <v class="ds9" v-for="(item, index) in customizeSpecVos" :key="index">
                    <v class="left">
                        <v class="d-_">{{ item.specName }}</v>
                        <v class="ds_">{{ item.specAttrsStr }}</v>
                    </v>

                    <v class="right">
                        <v @tap.native="handleCustomizeSpecDelete($event, { index })" class="btn dph" :data-index="index">删除</v>
                        <v @tap.native="gotoModifySpec($event, { path: 'customizeSpecVos[' + index + ']' })" class="btn cxn" :data-path="'customizeSpecVos[' + index + ']'">修改</v>
                    </v>
                </v>
            </v>
            <v class="tt" v-if="hasLoadData && !customizeSpecVos.length && (hideDefaultSpecs || !predefinedSpecVos.length)">
                <bw hintText="暂无常用规格"></bw>
            </v>
            <t deltaHeight="162"></t>
            <v class="dt2">
                <v
                    @tap.native="gotoModifySpec($event, { path: 'customizeSpecVos[' + customizeSpecVos.length + ']' })"
                    class="lm"
                    :data-path="'customizeSpecVos[' + customizeSpecVos.length + ']'"
                >
                    添加常用规格
                </v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../$/a5');
var s = require('../../../c');
var a = require('../../c');
(0, t.p)({
    pageProperties: a.dT,
    data: {
        predefinedSpecVos: [],
        customizeSpecVos: [],
        hideDefaultSpecs: false,
        hasLoadData: false
    },
    onLoad() {
        var { hide_default_specs: e } = this.$query;
        this.setData({
            hideDefaultSpecs: !!e
        });
    },
    onShow() {
        this.loadSpecList();
    },
    loadSpecList() {
        this.$baseRequest({
            url: '/api/ktt_group/goods_library/customize_spec/query',
            $c: true
        })
            .then((e) => {
                var { result: t } = e;
                var { predefinedSpecVos: s = [], customizeSpecVos: a = [] } = t;
                this.setData({
                    predefinedSpecVos: s.map(this.formatSpecVo),
                    customizeSpecVos: a.map(this.formatSpecVo),
                    hasLoadData: true
                });
            })
            .catch(s.e);
    },
    formatSpecVo: (t) =>
        e(
            e({}, t),
            {},
            {
                specAttrsStr: t.specAttrs.join('/')
            }
        ),
    handleDisabledTap() {
        this.$showToast({
            title: '系统常用规格暂不支持操作'
        });
    },
    handleCustomizeSpecDelete(e) {
        var { index: t } = (0, s.g)(e);
        var { customizeSpecVos: a } = this;
        this.$showModal({
            title: '确定删除该规格吗？'
        }).then((e) => {
            if (e && e.confirm) {
                (0, s.i)();
                this.$baseRequest({
                    url: '/api/ktt_group/goods_library/customize_spec/delete',
                    $c: true,
                    $s: true,
                    data: {
                        specName: a[t].specName
                    }
                })
                    .then(() => {
                        a.splice(t, 1);
                        this.setData({
                            customizeSpecVos: a
                        });
                        (0, s.j)();
                    })
                    .catch(() => (0, s.j)(true));
            }
        });
    },
    gotoModifySpec(e) {
        var { path: t } = (0, s.g)(e);
        var a = (0, s.k)(this, t);
        this.$eventChannel.cancel(67);
        this.$eventChannel.emitPromise(67, a);
        (0, s.O)({
            url: s.L.addSpecTemplete
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.ec- {
    background-color: #fff;
}
.ec- .ds9 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 26rpx 32rpx;
}
.ec- .ds9:last-child {
    border-bottom: 0;
}
.ec- .ds9 .left {
    word-wrap: break-word;
    flex-grow: 1;
    max-width: 482rpx;
}
.ec- .ds9 .left .d-_ {
    color: #151516;
    font-size: 32rpx;
    line-height: 44rpx;
}
.ec- .ds9 .left .ds_ {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 12rpx;
}
.ec- .ds9 .right {
    display: flex;
    flex-shrink: 0;
    margin-left: 32rpx;
}
.ec- .ds9 .right .btn {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 20rpx;
    width: 76rpx;
}
.ec- .ds9 .right .btn:first-child {
    margin-left: 0;
}
.ec- .ds9 .right .btn.b {
    opacity: 0.5;
}
.dt2 {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
}
.dt2 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    margin: 24rpx;
    text-align: center;
}
</style>
