<template>
    <view>
        <c @close="close">
            <v class="hwk">
                <v class="aq5">{{ isModify ? '编辑分组' : '添加分组' }}</v>
                <v class="item">
                    <v class="dd">
                        <input @input="changeValue" class="y4" cursorSpacing="120" maxlength="8" placeholder="最多8个字哦" :value="groupNameVal" />
                    </v>
                    <v class="hwl">
                        <v class="hwm">{{ groupNameVal.length }}</v>
                        <v class="hwn">/8</v>
                    </v>
                </v>
                <v @tap.native="submit" class="aq8">{{ isModify ? '确定' : '确认添加' }}</v>
            </v>
        </c>
    </view>
</template>

<script>
import __wtu_imp_c from '../../../../e/b4/e/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var r = require('../../../../c');
var o = require('../../../c');
(0, r.p)({
    p: {
        selectedGroup: [
            3,
            {},
            function (e) {
                if (e && e.groupId) {
                    this.s({
                        groupNameVal: e.groupName
                    });
                }
            }
        ],
        isModify: [2, false]
    },
    d: {
        groupNameVal: ''
    },
    m: {
        close() {
            this.t('close');
        },
        changeValue(e) {
            var o = e.detail.value;
            this.s({
                groupNameVal: e.detail.value
            });
            if (o.length >= 8) {
                (0, r.h)({
                    title: '组名最多可输入8个字',
                    icon: 'none'
                });
            }
        },
        submit: (0, r._)(function () {
            var that = this;
            var { selectedGroup: i = {}, groupNameVal: n = '', isModify: u } = that;
            if (n !== i.groupName) {
                var a = '更改成功';
                var c = o.aw;
                u || ((a = '添加成功'), (c = o.ax));
                return (0, r.G)(
                    (0, r.o)(
                        function () {
                            return (0, r.f)(
                                (0, r.b)(
                                    e(
                                        e({}, c),
                                        {},
                                        {
                                            data: {
                                                group_name: n,
                                                group_id: i.groupId
                                            }
                                        }
                                    )
                                ),
                                function (e) {
                                    if ((e = e || {}).success) {
                                        (0, r.h)({
                                            title: a,
                                            icon: 'none'
                                        });
                                        (0, r.cP)(500);
                                        that.t('refreshGroup');
                                    } else {
                                        (0, r.h)({
                                            title: e.errorMsg || '操作失败',
                                            icon: 'none'
                                        });
                                    }
                                }
                            );
                        },
                        function (e) {
                            (0, r.h)({
                                title: e.errorMsg || '操作失败',
                                icon: 'none'
                            });
                        }
                    )
                );
            }
            (0, r.h)({
                title: '没有信息变更！',
                icon: 'none'
            });
        })
    }
});
</script>
<style>
.hwk {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 44rpx;
    width: 590rpx;
}
.hwk .item {
    border-bottom: 1rpx solid #ececec;
    display: flex;
    flex-direction: row;
    padding-bottom: 46rpx;
    padding-top: 38rpx;
    width: 100%;
}
.hwk .item .dd {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    flex-grow: 1;
    padding-bottom: 24rpx;
}
.hwk .item .dd .y4 {
    color: #9c9c9c;
    font-size: 32rpx;
    max-width: 436rpx;
}
.hwk .item .hwl {
    display: flex;
    flex-direction: row;
    font-size: 28rpx;
    font-weight: 400;
    height: 50rpx;
    justify-content: flex-end;
    line-height: 50rpx;
    width: 90rpx;
}
.hwk .item .hwl .hwm {
    color: #58595b;
}
.hwk .item .hwl .hwn {
    color: #9c9c9c;
}
.hwk .aq8 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 502rpx;
}
</style>
