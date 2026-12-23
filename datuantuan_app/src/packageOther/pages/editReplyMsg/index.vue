<template>
    <view>
        <r style="display: contents">
            <v class="fli">
                <el usePlace title="编辑快捷回复"></el>
                <v class="flj" :style="'height: calc(100vh - ' + kttHeader.navBarHeightRpx + 'rpx)'">
                    <scroll-view enableFlex scrollY class="fll">
                        <v
                            @tap.native="selectGroupAction($event, { item })"
                            class="flo"
                            :data-item="item"
                            v-if="item.groupId"
                            v-for="(item, index) in quickReplyGroupVolist"
                            :key="index"
                        >
                            <v :class="'flp ' + (item.groupId === selectedGroup.groupId ? 'h7' : '')">{{ item.groupName }}</v>
                        </v>
                        <v @tap.native="jumpToEditGroup" class="flm">
                            <v class="fln">编辑</v>
                            <v class="flk"></v>
                        </v>
                    </scroll-view>
                    <scroll-view enableFlex scrollY class="flq">
                        <v @tap.native="editMsgAction($event, { item })" class="flf" :data-item="item" v-for="(item, index) in selectedGroup.quickReplyMessageVolist" :key="index">
                            <v class="flg">{{ item.messageContent }}</v>

                            <v class="flk"></v>
                        </v>
                        <v @tap.native="editMsgAction" class="a1a">
                            <a src="/static/packageOther/pages/editReplyMsg/wx/f2cb.png" vClass="co1"></a>
                            <v class="ezx">添加快捷回复</v>
                        </v>
                    </scroll-view>
                </v>
            </v>
            <j_ @close="closeEditGroupAction" @tap.native="closeEditGroupAction" v-if="editGroupShow"></j_>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../../c');
var t = require('../../$/a5');
require('../../../n/bh/a');
var i = require('../../c');
(0, t.p)({
    pageProperties: i.aA,
    mixins: [r.gf],
    data: {
        selectedGroup: {},
        quickReplyGroupVolist: []
    },
    onShow() {
        this.reqQuickReply();
    },
    onLoad() {},
    addNewMsg() {},
    jumpToEditGroup() {
        (0, r.O)({
            url: r.L.editGroup,
            params: {}
        });
    },
    reqQuickReply: (0, r._)(function () {
        var that = this;
        return (0, r.G)(
            (0, r.o)(function () {
                return (0, r.f)(
                    (0, r.b)(
                        e(
                            e({}, i.a2),
                            {},
                            {
                                data: {}
                            }
                        )
                    ),
                    function (e) {
                        if ((e = (0, r.k)(e || {}, 'result.quickReplyGroupVolist')) && e.length > 1) {
                            that.setData({
                                quickReplyGroupVolist: e
                            });
                            var { selectedGroup: i = {} } = that;
                            if (i.groupId) {
                                var u = e.find((e) => e.groupId === i.groupId);
                                that.setData({
                                    selectedGroup: u
                                });
                            } else {
                                that.setData({
                                    selectedGroup: e[1]
                                });
                            }
                        }
                    }
                );
            }, r.q)
        );
    }),
    selectGroupAction(e) {
        var { item: t } = (0, r.g)(e);
        this.setData({
            selectedGroup: t
        });
    },
    editMsgAction(e) {
        var { item: t = {} } = (0, r.g)(e);
        var { selectedGroup: i } = this;
        if (i) {
            (0, r.O)({
                url: r.L.replyDetailPage,
                params: {
                    currentMsg: JSON.stringify(t),
                    currentGroup: JSON.stringify(i)
                }
            });
        }
    }
});
</script>
<style>
.fli {
    background: #ededed;
    width: 100%;
}
.fli .flj {
    align-items: stretch;
    display: flex;
    flex-direction: row;
    overflow: hidden;
}
.fli .flj .flk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5886.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.fli .flj .fll {
    align-items: stretch;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    width: 200rpx;
}
.fli .flj .fll .flm {
    align-items: center;
    display: inline-block;
    display: flex;
    flex-direction: row;
    flex-shrink: 0;
    font-size: 32rpx;
    height: 128rpx;
    line-height: 128rpx;
    padding-left: 30rpx;
    width: 200rpx;
}
.fli .flj .fll .flm .fln {
    padding-left: 22rpx;
}
.fli .flj .fll .flo {
    display: inline-block;
    flex-shrink: 0;
    font-size: 32rpx;
    height: 128rpx;
    line-height: 128rpx;
    width: 200rpx;
}
.fli .flj .fll .flo .flp {
    color: #151516;
    height: 128rpx;
    line-height: 128rpx;
    overflow: hidden;
    padding: 0 30rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fli .flj .fll .flo .flp.h7 {
    background: #fff;
    border-left: 4rpx solid #07c160;
    color: #07c160;
}
.fli .flj .flq {
    background: #fff;
    flex-grow: 1;
    width: 550rpx;
}
.fli .flj .flq .flf {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 32rpx 32rpx 32rpx 0rpx;
}
.fli .flj .flq .flf .flg {
    color: #58595b;
    flex: 1;
    font-size: 28rpx;
    font-weight: 400;
    padding-left: 32rpx;
    padding-right: 40rpx;
    word-break: break-all;
}
.fli .a1a {
    align-items: center;
    border: 1px solid #07c160;
    border-radius: 8rpx;
    display: flex;
    height: 56rpx;
    justify-content: center;
    margin: 32rpx;
    width: 242rpx;
}
.fli .a1a .ezx {
    color: #07c160;
    font-size: 28rpx;
}
.fli .a1a .co1 {
    display: block;
    height: 18rpx;
    margin-right: 8rpx;
    width: 18rpx;
}
</style>
