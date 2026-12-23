<template>
    <view>
        <e useNew :extParams="{activity_no:item.activityNo}" :log="log">
            <v @tap.native="no" class="te">
                <v class="gk">
                    <g externalClass="tf" mode="aspectFill" :src="item.goodsUrl"></g>
                    <v class="tg">
                        <v class="bpo">
                            <v class="t">{{ item.title }}</v>
                            <v class="th">
                                <bt :tagList="item.tagList" tagScene="goods" v-if="item.tagList.length"></bt>
                            </v>
                        </v>
                        <v class="bottom-part">
                            <v class="ti">
                                <g externalClass="tj" mode="aspectFill" :src="item.ownerAvatar"></g>
                                <v class="tk">{{ item.ownerNickName }}</v>
                            </v>
                            <v class="tl">
                                <v class="tm">
                                    <v class="tn">¥</v>
                                    <v class="ep">{{ item.goodsMinPrice }}{{ item.goodsMaxPrice && item.goodsMinPrice !== item.goodsMaxPrice ? '-' + item.goodsMaxPrice : '' }}</v>
                                    <v class="to" v-if="item.participateCount">已团{{ item.participateCount }}</v>
                                </v>
                                <v @tap.native="np" class="btn">跟团</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </e>
    </view>
</template>

<script>
import e from '../../e/b1/b';
import bt from '../../e/x/c/b';
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        idx: [1, 0],
        item: [3, {}],
        log: [0, ''],
        btnLog: [0, '']
    },
    m: {
        no() {
            var { item: i, log: a } = this || {};
            var { activityNo: o } = i || {};
            if (o) {
                if (a) {
                    this.$click({
                        page_el_sn: a,
                        extParams: {
                            activity_no: o
                        }
                    });
                }
                (0, t.bK)(o);
            }
        },
        np() {
            var { item: i, btnLog: a } = this || {};
            var { activityNo: o } = i || {};
            if (o) {
                if (a) {
                    this.$click({
                        page_el_sn: a,
                        extParams: {
                            activity_no: o
                        }
                    });
                }
                (0, t.bK)(o, {
                    activityParams: {
                        scroll_to_goods_or_open_sku: '1'
                    }
                });
            }
        }
    }
});
</script>
<style>
.te {
    background: #fff;
    height: 280rpx;
    padding-left: 32rpx;
}
.gk,
.te {
    position: relative;
    width: 100%;
}
.gk {
    align-items: flex-end;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    height: 100%;
    padding-bottom: 32rpx;
    padding-right: 32rpx;
}
.tf {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 216rpx;
    width: 216rpx;
}
.tg {
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
    margin-left: 16rpx;
    padding-top: 28rpx;
    position: relative;
    width: 100%;
}
.tg .t {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 40rpx;
    max-height: 80rpx;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.tg .t,
.tg .th {
    overflow: hidden;
    width: 100%;
}
.tg .th {
    height: 32rpx;
    margin-top: 8rpx;
}
.tg .ti {
    align-items: center;
    display: flex;
    flex-direction: row;
    margin-top: 26rpx;
    width: 100%;
}
.tg .tj {
    border-radius: 4rpx;
    height: 28rpx;
    width: 28rpx;
}
.tg .tk {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 22rpx;
    margin-left: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 288rpx;
}
.tg .tl {
    justify-content: space-between;
}
.tg .tl,
.tg .tm {
    display: flex;
    flex-direction: row;
}
.tg .tm {
    align-items: flex-end;
    color: #ff6722;
    font-family: ktt-number;
    position: relative;
}
.tg .tm .tn {
    font-size: 28rpx;
    font-weight: 600;
    line-height: 28rpx;
}
.tg .tm .ep {
    font-size: 36rpx;
    height: 36rpx;
    line-height: 36rpx;
    margin-bottom: -4rpx;
    max-width: 244rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.tg .tm .to {
    font-size: 24rpx;
    font-weight: 500;
    line-height: 24rpx;
    margin-left: 12rpx;
}
.tg .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 48rpx;
    justify-content: center;
    width: 84rpx;
}
</style>
