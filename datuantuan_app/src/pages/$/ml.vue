<template>
    <view>
        <v :class="'_5 ' + (isSoldOut ? 'aa-' : '')">
            <v class="buf" v-if="currentDetailType.type !== 'base'">
                <v class="ud">
                    <v class="ue a48" v-for="(item, index) in singleGroupBuyShareData.joinGroupUsers" :key="index">
                        <a :src="item.avatar || DEFAULT_ICON" vClass="uf"></a>
                    </v>
                    <v class="ue" v-for="(item, index) in remainGroupNum || []" :key="index">
                        <a :src="item.avatar || DEFAULT_ICON" vClass="uf"></a>
                    </v>
                </v>
                <v class="bug">再邀{{ remainGroupNum.length }}人即可成团</v>
            </v>
            <v class="buh" v-if="currentDetailType.type == 'needGroup'">
                <cz @onTimeEnd="handleCountDownEnd" :endTime="singleGroupBuyShareData.expireTime" secAccuracy="1"></cz>
                <text>后结束</text>
            </v>
            <v class="u1" v-else>
                <text class="bui">{{ groupParticipantsNum }}</text>
                人成团即可享受拼团价
            </v>
        </v>
    </view>
</template>

<script>
import cz from '../../e/bl/a';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
var t = (0, e.u)('wx/3df1');
var r = (0, e.u)('wx/64f9');
var a = {
    fromShare: {
        type: 'join',
        buttonText: '参与拼团',
        detailText: '好友邀请你一起拼团'
    },
    isSelfCreateGroup: {
        type: 'needGroup',
        buttonText: '邀请好友',
        detailText: '还剩'
    },
    baseText: {
        type: 'base',
        buttonText: '立即拼团',
        detailText: ''
    }
};
(0, e.p)({
    p: {
        singleGroupBuyShareData: [
            3,
            {},
            function (e, u) {
                var i = this.isSoldOut ? r : t;
                if (e && e.goodsId) {
                    var o;
                    o = e.isOthersGroup ? 1 : e.remainGroupNum;
                    for (var s = [], n = 0; n < o; n++) {
                        var p = {
                            avatar: i
                        };
                        s.push(p);
                    }
                    e.isOthersGroup
                        ? this.s({
                              remainGroupNum: s,
                              currentDetailType: a.fromShare,
                              DEFAULT_ICON: i
                          })
                        : this.s({
                              remainGroupNum: s,
                              currentDetailType: a.isSelfCreateGroup,
                              DEFAULT_ICON: i
                          });
                } else {
                    this.s({
                        currentDetailType: a.baseText,
                        DEFAULT_ICON: i
                    });
                }
            }
        ],
        groupParticipantsNum: [1, 0],
        isSoldOut: [2, false]
    },
    observers: {},
    d: {
        currentDetailType: {
            type: 'base',
            buttonText: '立即拼团',
            detailText: ''
        },
        DEFAULT_ICON: t,
        remainGroupNum: []
    },
    m: {
        handleCountDownEnd() {
            setTimeout(() => {
                this.t('onConutDownEnd');
            }, 2000);
        }
    }
});
</script>
<style>
._5 {
    margin-right: 16rpx;
}
._5 .buf {
    justify-content: space-between;
}
._5 .buf,
._5 .ud {
    align-items: center;
    display: flex;
}
._5 .ud {
    margin-right: 8rpx;
}
._5 .ud .ue {
    border-radius: 8rpx;
    height: 48rpx;
    margin-left: -16rpx;
    overflow: hidden;
    width: 48rpx;
}
._5 .ud .ue:first-child {
    margin-left: 0rpx;
}
._5 .ud .ue.a48 {
    border: 1px solid #fff;
}
._5 .ud .uf {
    border-radius: 8rpx;
    height: 100%;
    width: 100%;
}
._5 .bug {
    color: #58595b;
}
._5 .bug,
._5 .buh {
    font-size: 24rpx;
    line-height: 24rpx;
}
._5 .buh {
    color: #ff6722;
    height: 24rpx;
    text-align: right;
}
._5 .u1 {
    color: #58595b;
    font-size: 24rpx;
}
._5 .u1 .bui {
    color: #ff6722;
}
._5.aa- .bug,
._5.aa- .buh,
._5.aa- .u1,
._5.aa- .u1 .bui {
    color: #9c9c9c;
}
</style>
