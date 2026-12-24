<template>
    <view>
        <r style="display: contents">
            <el usePlace title="设置适用门店"></el>
            <v class="tt" v-if="showEmpty">
                <bw hintText="没有可用门店">
                    <b9 @tap.native="handleAdd" exClsButtonClass="edn" text="新增门店"></b9>
                </bw>
            </v>
            <block v-else>
                <v class="axx" v-for="(item, index) in storeList" :key="index">
                    <v>
                        <v class="edo">
                            <v class="axz">{{ item.storeName }}</v>
                            <v class="edp">{{ item.phoneNo }}</v>
                        </v>
                        <v class="edq">{{ item.provinceName }}{{ item.cityName }}{{ item.districtName }}{{ item.shippingAddress }}</v>
                    </v>

                    <v @tap.native="handleEdit($event, { idx: index })" class="zj" :data-idx="index"></v>
                </v>
                <t deltaHeight="138"></t>
                <v class="ha">
                    <v class="z">
                        <v @tap.native="handleAdd" class="bm1 a76">+继续添加</v>
                        <v @tap.native="handleConfirm" class="bm1 uo">确定(共{{ storeList.length }}家)</v>
                    </v>
                    <t></t>
                </v>
            </block>
            <!-- parse <include src="../../$/s.wxml"></include> -->
            <block>
                <d2
                    @close="handleOperatePanelClose($event, { type: operatePanelType })"
                    @onValueChange="handleOperateChange($event, { type: operatePanelType })"
                    :data-type="operatePanelType"
                    :disableScroll="operatePanelDisableScroll"
                    :itemsClass="'__' + itemsClass"
                    :operatePanelTheme="operatePanelTheme"
                    :options="operatePanelOptions"
                    :show="showOperatePanel"
                    :showCancel="operatePanelShowCancel"
                    :showGrayBottomLine="!!operatePanelTitle"
                    :showSelectIcon="operatePanelSelectIcon"
                    :title="operatePanelTitle"
                    :value="operatePanelValue"
                ></d2>
            </block>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../c');
require('../../../n/bh/a');
var i = require('../../$/a5');
var a = require('../../c');
var s = require('../../$/f');
(0, i.p)({
    mixins: [s.a],
    pageProperties: a.dX,
    data: {
        isInit: false,
        storeList: [],
        showEmpty: false
    },
    onLoad() {
        this.$eventChannel.on(26, (e) => {
            var { storeList: t } = e;
            this.setData({
                storeList: t,
                showEmpty: !t.length
            });
        });
    },
    onUnload() {
        this.saveStoreList();
    },
    saveStoreList() {
        var { storeList: e } = this;
        this.$eventChannel.emitPromise(27, {
            storeList: e
        });
    },
    handleOperateChange(i) {
        var {
            value: a,
            option: { editIndex: s }
        } = (0, t.g)(i);
        var { storeList: n } = this;
        var r = n[s];
        if ('del' === a) {
            this.$showModal({
                title: '是否确认删除？',
                cancelText: '确认',
                confirmText: '再想想'
            }).then((e) => {
                if (e.cancel) {
                    n.splice(s, 1);
                    this.setData({
                        storeList: n
                    });
                }
            });
        } else {
            if ('modify' === a) {
                this.$eventChannel.emitPromise(28, {
                    info: r
                });
                this.$eventChannel.cancel(29);
                this.$eventChannel.onceOnShow(29, (t) => {
                    var { info: i } = t;
                    this.setData(e({}, 'storeList[' + s + ']', i));
                });
                (0, t.O)({
                    url: t.L.addStore
                });
            }
        }
    },
    handleAdd() {
        this.$eventChannel.cancel(28);
        this.$eventChannel.cancel(29);
        this.$eventChannel.onceOnShow(29, (t) => {
            var { info: i } = t;
            this.setData(e(e({}, 'storeList[' + this.storeList.length + ']', i), 'showEmpty', false));
        });
        (0, t.O)({
            url: t.L.addStore,
            params: {
                is_create_new: 1
            }
        });
    },
    handleEdit(e) {
        var { idx: i } = (0, t.g)(e);
        this.handleShowOperatePanel({
            options: [
                {
                    key: 'del',
                    title: '删除',
                    editIndex: i
                },
                {
                    key: 'modify',
                    title: '修改',
                    editIndex: i
                }
            ]
        });
    },
    handleConfirm() {
        this.saveStoreList();
        (0, t.dy)();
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
page {
    background-color: #fff;
}
page .edn {
    font-size: 32rpx;
    height: auto;
    margin-top: 40rpx;
    padding: 24rpx 48rpx;
    width: auto;
}
.axx {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 30rpx 92rpx 32rpx 32rpx;
    position: relative;
}
.axx:last-child {
    border: none;
}
.axx .edo {
    align-items: flex-end;
    display: flex;
}
.axx .edo .axz {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.axx .edo .edp {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 30rpx;
    margin-left: 12rpx;
}
.axx .edq {
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
}
.axx .zj {
    height: 90rpx;
    position: absolute;
    right: 30rpx;
    top: 30rpx;
    width: 90rpx;
}
.axx .zj::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6208.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 32rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 32rpx;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
}
.ha .z {
    font-size: 34rpx;
    padding: 24rpx 0;
}
.ha .z,
.ha .z .bm1 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.ha .z .bm1 {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    height: 90rpx;
    width: 340rpx;
}
.ha .z .a76 {
    color: var(--theme-color-green, #07c160);
}
.ha .z .uo {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    margin-left: 22rpx;
}
</style>
